// Kokon Review: free open-source local AI photo editor (GabrieleLozupone/kokon)
// Slug: kokon-review
// Companion to: comfyui-review, draw-things-review, invokeai-review, krita-ai-diffusion-review
// Sources (all read 2026-12-25, no hands-on testing): kokon.app (home, FAQ, requirements), github.com/GabrieleLozupone/kokon (README raw, AGPL-3.0, Releases v0.14.0 published 2026-12-21).
// See docs/name-search-facts/kokon.md. The app is free; no prices are stated, so no currency localisation. No founder badge. No compare block: kokon is not listed in the photo-editing segment tools.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    originalSource: 'https://kokon.app/',
    nugget: {
      angle: 'free app, but images from the default model are non-commercial',
      fact: 'The home page presents Kokon as free with no limits, while the README FAQ says the default Qwen-Image 2.1 model is under the Qwen Research License, which allows research and evaluation only, so images made with it may not be used commercially, even though the app code is AGPL-3.0.',
      sourceUrl: 'https://github.com/GabrieleLozupone/kokon',
      readDate: '2026-12-25',
    },
    title: 'Kokon: Free Local AI Photo Editor, Non-Commercial Images',
    seoTitle: 'Kokon: Free Local AI Photo Editor, Non-Commercial Images',
    intro: 'Kokon is a free, open-source app that edits photos from a short text description on your own computer, made by one developer, Gabriele Lozupone, and described on its [official site](https://kokon.app/). Per the maker, it installs with one installer, downloads an image model and keeps photos on your machine. The [README](https://github.com/GabrieleLozupone/kokon) adds a limit the home page leads with less: images from the default model are for non-commercial use. This review is based on the site and the repository, read on 25 December 2026; PromptQuorum has not installed or tested Kokon.',
    metaDescription: 'Kokon is a free open-source AI photo editor that runs on your own GPU. Its default model allows non-commercial use only, so check the licence first.',
    twitterDescription: 'Kokon edits photos from a text description on your own GPU, free and open source. Its default model is licensed for non-commercial images only.',
    audience: 'People with a recent GPU or Apple Silicon Mac who want local AI photo editing and need to know the requirements, the image licence and what leaves the computer.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kokon review',
    targetKeywords: [
      'kokon',
      'kokon review',
      'kokon ai photo editor',
      'local ai photo editor',
      'offline nano banana alternative',
      'qwen-image local',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon is a free, open-source app that edits photos from a text description on your own computer, using the Qwen-Image 2.1 Turbo model; it runs on Windows, with Mac and Linux builds still marked beta.** **Its default model allows non-commercial use of the images only, so check the licence before using results for work.**',
    quickAnswerTop: {
      en: {
        question: 'Does Kokon edit photos locally?',
        answer: 'Yes, per the maker: editing, the gallery, the MCP server and the API only talk to 127.0.0.1, and the app goes online for the first-run model download and an optional daily update check. No account is needed.',
        bullets: [
          'Needs a GPU in the 12 GB class (6 to 8 GB in beta) or an Apple Silicon Mac with 16 GB or more.',
          'The app code is AGPL-3.0; images from the default model are for non-commercial use.',
          'About 12 GB of models download on first run.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install Kokon',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Kokon?',
        anchor: 'what-is-kokon',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon is a free, open-source desktop app that edits photos from a typed description with a local image model, without an account or an upload.',
          },
          {
            type: 'plain-terms',
            text: 'You open a photo, brush the area you want changed, type what should be there, and the model on your graphics card makes the edit.',
          },
        ],
        items: [
          'Maintenance: version 0.14.0 was [released](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) on 21 December 2026, so no stale-project warning applies.',
          'Engine: stable-diffusion.cpp with Qwen-Image 2.1 Turbo; Qwen3-VL writes the detailed prompt, per the site.',
          'Licence: code under AGPL-3.0; the default image model is under the Qwen Research License, non-commercial.',
          'Maker: one developer, Gabriele Lozupone; no company name or country is stated.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the Kokon site and its repository. PromptQuorum has not run Kokon, so edit quality, speed and ease of use are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Kokon',
        content: [
          '**Check the image licence and your graphics card before you install; both limit what you get.**',
        ],
        items: [
          'What the home page leads with less: the [README FAQ](https://github.com/GabrieleLozupone/kokon) says the default model allows research and evaluation only, so images made with it are not for commercial use; commercial use needs a licence from the Qwen team.',
          'Limit: Windows is the main target; Mac (Apple Silicon, macOS 15 or later) and Linux builds are marked beta, and the Mac build is not notarized by Apple, so macOS blocks it on first launch.',
          'Be careful: expect about 12 GB of model downloads on first run plus about 15 GB of free disk, and a GPU in the 12 GB class; 6 to 8 GB cards are beta.',
          'Alternatives: [ComfyUI](/power-local-llm/comfyui-review), [Draw Things](/power-local-llm/draw-things-review) or [InvokeAI](/power-local-llm/invokeai-review), compared below.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Kokon.',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'What Is Kokon?',
        content: [
          '**Kokon is a desktop app that edits and creates images from a description: you brush an area of a photo, type what you want, and a local model redraws it.** Per the [home page](https://kokon.app/), it covers removing objects, changing colours and clothing, expanding an image and upscaling, and a layers feature splits an image into editable layers for export to PSD.',
          'The site describes it as a simple, local alternative to cloud editors and to node-based tools such as ComfyUI. The maker says it was built with the help of Claude Code and is independent of the model makers. The app runs in seven interface languages, and prompts can be written in any language. It also has an MCP server and a local HTTP API, so AI agents on the same computer can call it.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Kokon is a free download from its site and GitHub; there is no phone app, but you can open it from a phone browser on your network.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': '[Download Kokon](https://kokon.app/), installer, Windows 10 or 11, no admin rights',
          },
          {
            Option: 'Mac',
            'How to get it': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, beta, not notarized',
          },
          {
            Option: 'Linux',
            'How to get it': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb and .rpm, x86-64, beta',
          },
          {
            Option: 'Docker',
            'How to get it': '[Docker image for NVIDIA](https://github.com/GabrieleLozupone/kokon), server mode',
          },
          {
            Option: 'Website',
            'How to get it': '[kokon.app](https://kokon.app/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0',
          },
          {
            Option: 'Phone',
            'How to get it': 'No store app; open it in a phone browser on the same network',
          },
        ],
        note: 'The latest release is [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), published on 21 December 2026. The README lists one known issue in it: flash attention on AMD RX 6000 cards.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Kokon needs a graphics card with a lot of memory or a recent Apple Silicon Mac, plus space for the models.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 or 11 with an NVIDIA GPU, 12 GB class; 6 to 8 GB is beta',
          },
          {
            Item: 'AMD and Intel',
            'What the sources say': 'AMD 8 GB or more and Intel Arc 12 GB or more, through Vulkan, beta',
          },
          {
            Item: 'Mac',
            'What the sources say': 'Apple Silicon, macOS 15 or later, 16 GB unified memory or more, beta; no Intel Macs',
          },
          {
            Item: 'Memory',
            'What the sources say': '16 GB of system RAM or more',
          },
          {
            Item: 'Disk space',
            'What the sources say': 'About 15 GB; about 12 GB of models download on first run',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For setup downloads and an optional daily update check; not for editing',
          },
        ],
        note: 'The README gives about one minute per new 1-megapixel image on an M2 Pro with its own Mac engine; the site and README differ slightly on the beta GPU floor, so check the current page.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the site or the README; none has been tested here.**',
        ],
        items: [
          '**Edit by description.** Brush an area, type the change, and get the edit; Select picks an object with one click.',
          '**Prompt+.** Qwen3-VL turns a few words, in any language, into a detailed prompt and looks at your photo for edits.',
          '**Layers.** A layers lab splits an image into layers and exports them to PSD.',
          '**Object removal and expansion.** Remove objects, expand an image and upscale it with the bundled upscalers.',
          '**For agents and phones.** An MCP server and a local HTTP API on 127.0.0.1, and a server mode that a phone can open in a browser on the same network.',
          '**AI marking and private mode.** Every image carries IPTC metadata and an invisible watermark saying it was made with AI; private mode saves no gallery, files or history.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the [README privacy section](https://github.com/GabrieleLozupone/kokon#privacy), Kokon makes only two kinds of network request.** The first is setup: the engine from github.com and the models from huggingface.co. The second is an update check at most once a day, which fetches a small file with the newest version number and sends nothing about you or your images; it can be turned off.',
          'Creating, editing, the gallery, the MCP server and the API only use 127.0.0.1, according to the site. The README says there is no account and no telemetry. Using Kokon from a phone means switching on server mode, which makes the app reachable on your local network.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, not audit results. PromptQuorum has not inspected the app\'s network traffic. The site has no privacy policy page or imprint, and names no company address or country.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People with a 12 GB NVIDIA card or an Apple Silicon Mac with 16 GB or more** who want private photo edits without subscriptions or daily limits.',
          '**Hobbyists and researchers** who can work within a non-commercial image licence.',
          '**Users who run AI agents locally** and want an image editor that an agent can call over MCP or HTTP.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Edit quality and speed.** The comparisons on the site are the maker\'s own; PromptQuorum edited no photos.',
          '**Commercial use.** The README says the default model is non-commercial; a licence question for your own use is for you or a lawyer to settle.',
          '**Network traffic.** The claim that nothing leaves the computer was not checked by inspecting traffic.',
          '**Mac and Linux.** Both builds are beta, and the README says in-app testing was on Windows with NVIDIA.',
          '**Maker and location.** One developer is named; no company or country is stated, so no country is assigned.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[ComfyUI](/power-local-llm/comfyui-review)',
            'What it is': 'Node-based image workflow tool, many models',
            'Choose it when': 'you want full control and build workflows yourself',
          },
          {
            Tool: '[Draw Things](/power-local-llm/draw-things-review)',
            'What it is': 'Image generation app for Mac, iPhone and iPad',
            'Choose it when': 'you work on Apple devices, including a phone',
          },
          {
            Tool: '[InvokeAI](/power-local-llm/invokeai-review)',
            'What it is': 'Open-source image creation studio with a canvas',
            'Choose it when': 'you want a canvas-style studio and several models',
          },
        ],
        note: 'Check current price, licence and platforms on each project\'s own page; none of these was tested against Kokon.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Kokon free?',
            a: 'The app is free and open source under AGPL-3.0, with no usage limits beyond your hardware. The default image model is separately licensed for non-commercial use only; the maker accepts support via Ko-fi.',
          },
          {
            q: 'Can I use Kokon images commercially?',
            a: 'Not with the default model, per the README: Qwen-Image 2.1 is under the Qwen Research License, which allows research and evaluation only. For commercial use, ask the Qwen team for a licence.',
          },
          {
            q: 'Does it run on a Mac?',
            a: 'Yes, in beta, on Apple Silicon with macOS 15 or later and 16 GB of memory or more; Intel Macs are not supported. The Mac build is not notarized by Apple, so macOS asks you to allow it under Privacy & Security.',
          },
          {
            q: 'Does it work offline?',
            a: 'After setup, yes, per the site: the engine and about 12 GB of models download once from GitHub and Hugging Face, and editing then runs on your computer. The daily update check can be switched off.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kokon is a recent, actively updated, open-source take on private photo editing with a local model, with clear requirements and a plain statement of its image licence in the README. Against that, the default model allows non-commercial use only, Mac and Linux are beta, the setup needs about 12 GB of downloads and a strong GPU, and PromptQuorum tested none of it. It suits hobbyists with a suitable GPU who accept the licence; anyone who needs commercial images should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kokon site](https://kokon.app/), product description, requirements, privacy and FAQ, read 25 December 2026.',
          '[Kokon repository](https://github.com/GabrieleLozupone/kokon), README (requirements, privacy, FAQ, responsible use, licence).',
          '[Release 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 December 2026.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), linked from the README FAQ.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[ComfyUI Review](/power-local-llm/comfyui-review), a node-based image tool.',
          '[Draw Things Review](/power-local-llm/draw-things-review), image generation on Apple devices.',
          '[InvokeAI Review](/power-local-llm/invokeai-review), an open-source image studio.',
          '[Local AI Software Directory](/directory), more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Kokon: Free Local AI Photo Editor, Non-Commercial Images',
      description: 'Kokon is a free open-source AI photo editor that runs on your own GPU. Its default model allows non-commercial use only, so check the licence first.',
      url: 'https://www.promptquorum.com/power-local-llm/kokon-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who want to edit photos with local AI on their own GPU',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Kokon',
        },
        {
          '@type': 'Thing',
          name: 'Local AI photo editor',
        },
        {
          '@type': 'Thing',
          name: 'Qwen-Image',
        },
        {
          '@type': 'Thing',
          name: 'stable-diffusion.cpp',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/kokon-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Kokon Review',
          item: 'https://www.promptquorum.com/power-local-llm/kokon-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon: Kostenloser lokaler KI-Fotoeditor, Bilder nur nicht-kommerziell',
    seoTitle: 'Kokon: Lokaler KI-Fotoeditor, Bilder nur nicht-kommerziell',
    intro: 'Kokon ist eine kostenlose, quelloffene App, die Fotos auf Ihrem eigenen Rechner nach einer kurzen Textbeschreibung bearbeitet. Sie stammt von einem Entwickler, Gabriele Lozupone, und ist auf der [offiziellen Website](https://kokon.app/) beschrieben. Laut Hersteller genügt ein Installer; die App lädt ein Bildmodell herunter und lässt die Fotos auf Ihrem Gerät. Die [README](https://github.com/GabrieleLozupone/kokon) nennt eine Einschränkung, die die Startseite weniger betont: Bilder des Standardmodells sind nur für nicht-kommerzielle Nutzung gedacht. Diese Rezension stützt sich auf die Website und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Kokon weder installiert noch getestet.',
    metaDescription: 'Kokon ist ein kostenloser, quelloffener KI-Fotoeditor für Ihre Grafikkarte. Das Standardmodell erlaubt nur nicht-kommerzielle Nutzung; Lizenz prüfen.',
    twitterDescription: 'Kokon bearbeitet Fotos per Textbeschreibung auf Ihrer eigenen Grafikkarte, kostenlos und quelloffen. Das Standardmodell erlaubt Bilder nur nicht-kommerziell.',
    audience: 'Menschen mit aktueller Grafikkarte oder Apple-Silicon-Mac, die Fotos lokal mit KI bearbeiten möchten und Voraussetzungen, Bildlizenz und Datenfluss kennen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kokon Rezension',
    targetKeywords: [
      'kokon',
      'kokon rezension',
      'kokon ki fotoeditor',
      'lokaler ki fotoeditor',
      'offline nano banana alternative',
      'qwen-image lokal',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon ist eine kostenlose, quelloffene App, die Fotos auf Ihrem Rechner per Textbeschreibung bearbeitet, mit dem Modell Qwen-Image 2.1 Turbo; sie läuft unter Windows, Mac- und Linux-Versionen gelten noch als Beta.** **Das Standardmodell erlaubt Bilder nur für nicht-kommerzielle Nutzung, prüfen Sie die Lizenz also, bevor Sie Ergebnisse beruflich verwenden.**',
    quickAnswerTop: {
      de: {
        question: 'Bearbeitet Kokon Fotos lokal?',
        answer: 'Ja, laut Hersteller: Bearbeitung, Galerie, MCP-Server und API sprechen nur mit 127.0.0.1; online geht die App für den Modell-Download beim ersten Start und eine optionale tägliche Update-Prüfung. Ein Konto ist nicht nötig.',
        bullets: [
          'Braucht eine Grafikkarte der 12-GB-Klasse (6 bis 8 GB als Beta) oder einen Apple-Silicon-Mac mit mindestens 16 GB.',
          'Der App-Code steht unter AGPL-3.0; Bilder des Standardmodells sind nur nicht-kommerziell nutzbar.',
          'Beim ersten Start werden etwa 12 GB Modelle geladen.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Bevor Sie Kokon installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Kokon?',
        anchor: 'what-is-kokon',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterlesen',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon ist eine kostenlose, quelloffene Desktop-App, die Fotos nach einer getippten Beschreibung mit einem lokalen Bildmodell bearbeitet, ohne Konto und ohne Upload.',
          },
          {
            type: 'plain-terms',
            text: 'Sie öffnen ein Foto, malen den zu ändernden Bereich aus, tippen, was dort sein soll, und das Modell auf Ihrer Grafikkarte erzeugt die Änderung.',
          },
        ],
        items: [
          'Pflege: Version 0.14.0 wurde am 21. Dezember 2026 [veröffentlicht](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0); eine Warnung vor einem veralteten Projekt entfällt.',
          'Engine: laut Website stable-diffusion.cpp mit Qwen-Image 2.1 Turbo; Qwen3-VL schreibt den ausführlichen Prompt.',
          'Lizenz: Code unter AGPL-3.0; das Standard-Bildmodell steht unter der Qwen Research License, nicht-kommerziell.',
          'Hersteller: ein Entwickler, Gabriele Lozupone; Firmenname und Land werden nicht genannt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alles hier stammt von der Kokon-Website und dem Repository. PromptQuorum hat Kokon nicht ausgeführt, daher werden Bildqualität, Tempo und Bedienbarkeit nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Kokon installieren',
        content: [
          '**Prüfen Sie vor der Installation die Bildlizenz und Ihre Grafikkarte; beides begrenzt, was Sie bekommen.**',
        ],
        items: [
          'Was die Startseite weniger betont: Die [README-FAQ](https://github.com/GabrieleLozupone/kokon) sagt, das Standardmodell erlaube nur Forschung und Evaluierung, Bilder daraus seien nicht für kommerzielle Nutzung; dafür braucht es eine Lizenz des Qwen-Teams.',
          'Einschränkung: Hauptziel ist Windows; Mac (Apple Silicon, ab macOS 15) und Linux sind als Beta markiert, und die Mac-Version ist nicht von Apple notarisiert, sodass macOS sie beim ersten Start blockiert.',
          'Vorsicht: Rechnen Sie mit etwa 12 GB Modell-Downloads beim ersten Start, rund 15 GB freiem Speicher und einer Grafikkarte der 12-GB-Klasse; Karten mit 6 bis 8 GB sind Beta.',
          'Alternativen: [ComfyUI](/de/power-local-llm/comfyui-review), [Draw Things](/de/power-local-llm/draw-things-review) oder [InvokeAI](/de/power-local-llm/invokeai-review), unten verglichen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Kokon weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'Was ist Kokon?',
        content: [
          '**Kokon ist eine Desktop-App, die Bilder nach einer Beschreibung bearbeitet und erzeugt: Sie malen einen Bereich eines Fotos aus, tippen den Wunsch, und ein lokales Modell zeichnet ihn neu.** Laut [Startseite](https://kokon.app/) deckt sie das Entfernen von Objekten, geänderte Farben und Kleidung, das Erweitern eines Bildes und das Hochskalieren ab; eine Ebenen-Funktion zerlegt ein Bild in bearbeitbare Ebenen für den PSD-Export.',
          'Die Website beschreibt sie als einfache, lokale Alternative zu Cloud-Editoren und zu knotenbasierten Werkzeugen wie ComfyUI. Der Hersteller sagt, er habe sie mit Hilfe von Claude Code gebaut und sie sei unabhängig von den Modellherstellern. Die Oberfläche gibt es in sieben Sprachen, Prompts können in jeder Sprache stehen. Ein MCP-Server und eine lokale HTTP-API erlauben, dass KI-Agenten auf demselben Rechner die App aufrufen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Kokon ist ein kostenloser Download von der Website und von GitHub; eine Handy-App gibt es nicht, Sie können sie aber im Browser eines Handys im selben Netz öffnen.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Windows',
            'So bekommen Sie es': '[Kokon herunterladen](https://kokon.app/), Installer, Windows 10 oder 11, ohne Adminrechte',
          },
          {
            Option: 'Mac',
            'So bekommen Sie es': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, Beta, nicht notarisiert',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb und .rpm, x86-64, Beta',
          },
          {
            Option: 'Docker',
            'So bekommen Sie es': '[Docker-Image für NVIDIA](https://github.com/GabrieleLozupone/kokon), Servermodus',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[kokon.app](https://kokon.app/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0',
          },
          {
            Option: 'Handy',
            'So bekommen Sie es': 'Keine Store-App; im Browser eines Handys im selben Netzwerk öffnen',
          },
        ],
        note: 'Die neueste Version ist [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), veröffentlicht am 21. Dezember 2026. Die README nennt dazu ein bekanntes Problem: Flash Attention auf AMD-RX-6000-Karten.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Kokon braucht eine Grafikkarte mit viel Speicher oder einen aktuellen Apple-Silicon-Mac sowie Platz für die Modelle.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Windows',
            'Laut Quellen': 'Windows 10 oder 11 mit NVIDIA-Grafikkarte, 12-GB-Klasse; 6 bis 8 GB sind Beta',
          },
          {
            Punkt: 'AMD und Intel',
            'Laut Quellen': 'AMD ab 8 GB und Intel Arc ab 12 GB über Vulkan, Beta',
          },
          {
            Punkt: 'Mac',
            'Laut Quellen': 'Apple Silicon, ab macOS 15, mindestens 16 GB Unified Memory, Beta; keine Intel-Macs',
          },
          {
            Punkt: 'Speicher',
            'Laut Quellen': 'Mindestens 16 GB Arbeitsspeicher',
          },
          {
            Punkt: 'Festplatte',
            'Laut Quellen': 'Etwa 15 GB; rund 12 GB Modelle werden beim ersten Start geladen',
          },
          {
            Punkt: 'Internet',
            'Laut Quellen': 'Für Setup-Downloads und eine optionale tägliche Update-Prüfung; nicht für die Bearbeitung',
          },
        ],
        note: 'Die README nennt rund eine Minute pro neuem 1-Megapixel-Bild auf einem M2 Pro mit der eigenen Mac-Engine; Website und README weichen bei der Beta-Untergrenze der Grafikkarte leicht ab, prüfen Sie daher die aktuelle Seite.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website oder der README; keiner wurde hier getestet.**',
        ],
        items: [
          '**Bearbeiten per Beschreibung.** Bereich ausmalen, Änderung tippen, Ergebnis erhalten; mit Auswahl markieren Sie ein Objekt per Klick.',
          '**Prompt+.** Qwen3-VL macht aus wenigen Wörtern in beliebiger Sprache einen ausführlichen Prompt und schaut sich dafür Ihr Foto an.',
          '**Ebenen.** Ein Ebenen-Labor zerlegt ein Bild in Ebenen und exportiert sie als PSD.',
          '**Objekte entfernen und erweitern.** Objekte entfernen, ein Bild erweitern und mit den mitgelieferten Upscalern vergrößern.',
          '**Für Agenten und Handys.** Ein MCP-Server und eine lokale HTTP-API auf 127.0.0.1 sowie ein Servermodus, den ein Handy im Browser im selben Netz öffnen kann.',
          '**KI-Kennzeichnung und Privatmodus.** Jedes Bild trägt IPTC-Metadaten und ein unsichtbares Wasserzeichen, dass es mit KI erstellt wurde; der Privatmodus speichert weder Galerie noch Dateien oder Verlauf.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [README-Abschnitt Datenschutz](https://github.com/GabrieleLozupone/kokon#privacy) macht Kokon nur zwei Arten von Netzwerkanfragen.** Die erste ist das Setup: die Engine von github.com und die Modelle von huggingface.co. Die zweite ist eine Update-Prüfung höchstens einmal täglich, die eine kleine Datei mit der neuesten Versionsnummer holt und nichts über Sie oder Ihre Bilder sendet; sie lässt sich abschalten.',
          'Erstellen, Bearbeiten, Galerie, MCP-Server und API nutzen laut Website nur 127.0.0.1. Die README sagt, es gebe kein Konto und keine Telemetrie. Wer Kokon vom Handy nutzen will, schaltet den Servermodus ein, wodurch die App in Ihrem lokalen Netz erreichbar wird.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. Die Website hat weder eine Datenschutzerklärung noch ein Impressum und nennt keine Firmenadresse und kein Land.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Menschen mit einer 12-GB-NVIDIA-Karte oder einem Apple-Silicon-Mac ab 16 GB**, die private Fotobearbeitung ohne Abo und Tageslimits möchten.',
          '**Hobbyanwender und Forschende**, die mit einer nicht-kommerziellen Bildlizenz leben können.',
          '**Nutzer, die KI-Agenten lokal betreiben** und einen Bildeditor wünschen, den ein Agent per MCP oder HTTP aufrufen kann.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Bildqualität und Tempo.** Die Vergleiche auf der Website stammen vom Hersteller; PromptQuorum hat keine Fotos bearbeitet.',
          '**Kommerzielle Nutzung.** Die README nennt das Standardmodell nicht-kommerziell; eine Lizenzfrage zu Ihrer Nutzung klären Sie selbst oder mit einer Rechtsberatung.',
          '**Netzwerkverkehr.** Die Aussage, nichts verlasse den Rechner, wurde nicht durch Verkehrsanalyse geprüft.',
          '**Mac und Linux.** Beide Versionen sind Beta, und laut README wurde in der App vor allem unter Windows mit NVIDIA getestet.',
          '**Hersteller und Standort.** Genannt ist ein Entwickler; Firma und Land fehlen, daher wird kein Land zugeordnet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Werkzeug',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Werkzeug: '[ComfyUI](/de/power-local-llm/comfyui-review)',
            'Was es ist': 'Knotenbasiertes Bild-Werkzeug, viele Modelle',
            'Wählen Sie es, wenn': 'Sie volle Kontrolle möchten und Workflows selbst bauen',
          },
          {
            Werkzeug: '[Draw Things](/de/power-local-llm/draw-things-review)',
            'Was es ist': 'Bildgenerierungs-App für Mac, iPhone und iPad',
            'Wählen Sie es, wenn': 'Sie auf Apple-Geräten arbeiten, auch auf dem Handy',
          },
          {
            Werkzeug: '[InvokeAI](/de/power-local-llm/invokeai-review)',
            'Was es ist': 'Quelloffenes Bildstudio mit Leinwand',
            'Wählen Sie es, wenn': 'Sie ein Studio mit Leinwand und mehreren Modellen wollen',
          },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen jeweils auf der Seite des Projekts; keines dieser Werkzeuge wurde gegen Kokon getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Kokon kostenlos?',
            a: 'Die App ist kostenlos und quelloffen unter AGPL-3.0, ohne Nutzungslimits außer Ihrer Hardware. Das Standard-Bildmodell hat eine eigene Lizenz, nur nicht-kommerziell; der Hersteller nimmt Unterstützung über Ko-fi an.',
          },
          {
            q: 'Darf ich Kokon-Bilder kommerziell nutzen?',
            a: 'Mit dem Standardmodell nicht, laut README: Qwen-Image 2.1 steht unter der Qwen Research License, die nur Forschung und Evaluierung erlaubt. Für kommerzielle Nutzung fragen Sie das Qwen-Team nach einer Lizenz.',
          },
          {
            q: 'Läuft es auf einem Mac?',
            a: 'Ja, als Beta auf Apple Silicon ab macOS 15 mit mindestens 16 GB Speicher; Intel-Macs werden nicht unterstützt. Die Mac-Version ist nicht von Apple notarisiert, daher erlauben Sie sie unter Datenschutz & Sicherheit.',
          },
          {
            q: 'Funktioniert es offline?',
            a: 'Nach dem Setup ja, laut Website: Engine und rund 12 GB Modelle werden einmal von GitHub und Hugging Face geladen, danach läuft die Bearbeitung auf Ihrem Rechner. Die tägliche Update-Prüfung lässt sich abschalten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Kokon ist ein aktueller, aktiv gepflegter, quelloffener Ansatz für private Fotobearbeitung mit lokalem Modell, mit klaren Voraussetzungen und einer offenen Aussage zur Bildlizenz in der README. Dagegen erlaubt das Standardmodell nur nicht-kommerzielle Nutzung, Mac und Linux sind Beta, das Setup braucht rund 12 GB Downloads und eine starke Grafikkarte, und PromptQuorum hat nichts davon getestet. Geeignet für Hobbyanwender mit passender Grafikkarte, die die Lizenz akzeptieren; wer kommerzielle Bilder braucht, sollte anderswo suchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kokon-Website](https://kokon.app/), Produktbeschreibung, Voraussetzungen, Datenschutz und FAQ, gelesen am 25. Dezember 2026.',
          '[Kokon-Repository](https://github.com/GabrieleLozupone/kokon), README (Voraussetzungen, Datenschutz, FAQ, verantwortungsvolle Nutzung, Lizenz).',
          '[Release 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21. Dezember 2026.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), in der README-FAQ verlinkt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[ComfyUI Rezension](/de/power-local-llm/comfyui-review), ein knotenbasiertes Bild-Werkzeug.',
          '[Draw Things Rezension](/de/power-local-llm/draw-things-review), Bildgenerierung auf Apple-Geräten.',
          '[InvokeAI Rezension](/de/power-local-llm/invokeai-review), ein quelloffenes Bildstudio.',
          '[Verzeichnis lokaler KI-Software](/de/directory), weitere lokale KI-Werkzeuge.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon: editor de fotos con IA local y gratis, imágenes no comerciales',
    seoTitle: 'Kokon: editor de fotos con IA local, uso no comercial',
    intro: 'Kokon es una app gratuita y de código abierto que edita fotos en tu propio equipo a partir de una breve descripción de texto. La hace un desarrollador, Gabriele Lozupone, y se describe en su [sitio oficial](https://kokon.app/es/). Según el creador, basta un instalador; la app descarga un modelo de imágenes y mantiene las fotos en tu máquina. El [README](https://github.com/GabrieleLozupone/kokon) añade un límite que la página de inicio destaca menos: las imágenes del modelo por defecto son solo para uso no comercial. Esta reseña se basa en el sitio y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kokon.',
    metaDescription: 'Kokon es un editor de fotos con IA gratuito y de código abierto que usa tu GPU. Su modelo por defecto solo permite uso no comercial; revisa la licencia.',
    twitterDescription: 'Kokon edita fotos desde una descripción en tu propia GPU, gratis y de código abierto. Su modelo por defecto solo permite imágenes no comerciales.',
    audience: 'Personas con una GPU reciente o un Mac con Apple Silicon que quieren editar fotos con IA local y necesitan conocer los requisitos, la licencia de las imágenes y lo que sale del equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Kokon',
    targetKeywords: [
      'kokon',
      'reseña kokon',
      'kokon editor de fotos ia',
      'editor de fotos ia local',
      'alternativa offline a nano banana',
      'qwen-image local',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon es una app gratuita y de código abierto que edita fotos en tu equipo a partir de una descripción, con el modelo Qwen-Image 2.1 Turbo; funciona en Windows y las versiones de Mac y Linux siguen en beta.** **Su modelo por defecto solo permite usar las imágenes sin fines comerciales, así que revisa la licencia antes de usar los resultados para trabajar.**',
    quickAnswerTop: {
      es: {
        question: '¿Kokon edita las fotos en local?',
        answer: 'Sí, según el creador: la edición, la galería, el servidor MCP y la API solo hablan con 127.0.0.1, y la app se conecta a internet para descargar los modelos al primer arranque y para una comprobación diaria opcional de actualizaciones. No hace falta cuenta.',
        bullets: [
          'Necesita una GPU de la clase de 12 GB (6 a 8 GB en beta) o un Mac con Apple Silicon y 16 GB o más.',
          'El código de la app es AGPL-3.0; las imágenes del modelo por defecto son solo no comerciales.',
          'Al primer arranque se descargan unos 12 GB de modelos.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar Kokon',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Kokon?',
        anchor: 'what-is-kokon',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon es una app de escritorio gratuita y de código abierto que edita fotos a partir de una descripción escrita con un modelo de imágenes local, sin cuenta ni subida.',
          },
          {
            type: 'plain-terms',
            text: 'Abres una foto, pintas la zona que quieres cambiar, escribes qué debe haber y el modelo de tu tarjeta gráfica hace la edición.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.14.0 se [publicó](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) el 21 de diciembre de 2026, así que no aplica el aviso de proyecto abandonado.',
          'Motor: stable-diffusion.cpp con Qwen-Image 2.1 Turbo, según el sitio; Qwen3-VL redacta el prompt detallado.',
          'Licencia: código bajo AGPL-3.0; el modelo de imágenes por defecto usa la Qwen Research License, no comercial.',
          'Creador: un desarrollador, Gabriele Lozupone; no se indica empresa ni país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo lo de aquí viene del sitio de Kokon y de su repositorio. PromptQuorum no ha ejecutado Kokon, así que no se valoran la calidad de las ediciones, la velocidad ni la facilidad de uso.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Kokon',
        content: [
          '**Revisa la licencia de las imágenes y tu tarjeta gráfica antes de instalar; ambas limitan lo que obtienes.**',
        ],
        items: [
          'Lo que la página de inicio destaca menos: las [preguntas frecuentes del README](https://github.com/GabrieleLozupone/kokon) dicen que el modelo por defecto solo permite investigación y evaluación, por lo que sus imágenes no son para uso comercial; para eso hace falta una licencia del equipo de Qwen.',
          'Límite: el objetivo principal es Windows; Mac (Apple Silicon, macOS 15 o posterior) y Linux figuran como beta, y la versión de Mac no está notarizada por Apple, así que macOS la bloquea al abrirla por primera vez.',
          'Ten cuidado: cuenta con unos 12 GB de descargas de modelos al primer arranque, unos 15 GB libres en disco y una GPU de la clase de 12 GB; las de 6 a 8 GB están en beta.',
          'Alternativas: [ComfyUI](/es/power-local-llm/comfyui-review), [Draw Things](/es/power-local-llm/draw-things-review) o [InvokeAI](/es/power-local-llm/invokeai-review), comparadas abajo.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kokon.',
      },
      overview: {
        id: 'what-is-kokon',
        title: '¿Qué es Kokon?',
        content: [
          '**Kokon es una app de escritorio que edita y crea imágenes a partir de una descripción: pintas una zona de una foto, escribes lo que quieres y un modelo local la redibuja.** Según la [página de inicio](https://kokon.app/es/), cubre quitar objetos, cambiar colores y ropa, ampliar una imagen y escalarla, y una función de capas separa una imagen en capas editables para exportarlas a PSD.',
          'El sitio la presenta como una alternativa sencilla y local a los editores en la nube y a las herramientas por nodos como ComfyUI. El creador dice que la construyó con ayuda de Claude Code y que es independiente de los fabricantes de modelos. La interfaz está en siete idiomas y los prompts pueden escribirse en cualquier idioma. Un servidor MCP y una API HTTP local permiten que agentes de IA del mismo equipo la usen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Kokon se descarga gratis desde su sitio y GitHub; no hay app para móvil, pero puedes abrirla desde el navegador de un móvil en tu red.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[Descargar Kokon](https://kokon.app/es/), instalador, Windows 10 u 11, sin permisos de administrador',
          },
          {
            'Opción': 'Mac',
            'Cómo obtenerlo': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, beta, sin notarizar',
          },
          {
            'Opción': 'Linux',
            'Cómo obtenerlo': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb y .rpm, x86-64, beta',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '[Imagen Docker para NVIDIA](https://github.com/GabrieleLozupone/kokon), modo servidor',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[kokon.app](https://kokon.app/es/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0',
          },
          {
            'Opción': 'Móvil',
            'Cómo obtenerlo': 'Sin app de tienda; se abre en el navegador de un móvil de la misma red',
          },
        ],
        note: 'La última versión es la [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), publicada el 21 de diciembre de 2026. El README indica un problema conocido en ella: flash attention en tarjetas AMD RX 6000.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Kokon necesita una tarjeta gráfica con mucha memoria o un Mac con Apple Silicon reciente, además de espacio para los modelos.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Windows',
            'Según las fuentes': 'Windows 10 u 11 con GPU NVIDIA, clase de 12 GB; de 6 a 8 GB es beta',
          },
          {
            Elemento: 'AMD e Intel',
            'Según las fuentes': 'AMD desde 8 GB e Intel Arc desde 12 GB mediante Vulkan, beta',
          },
          {
            Elemento: 'Mac',
            'Según las fuentes': 'Apple Silicon, macOS 15 o posterior, 16 GB de memoria unificada o más, beta; sin Mac Intel',
          },
          {
            Elemento: 'Memoria',
            'Según las fuentes': '16 GB de RAM del sistema o más',
          },
          {
            Elemento: 'Disco',
            'Según las fuentes': 'Unos 15 GB; se descargan unos 12 GB de modelos al primer arranque',
          },
          {
            Elemento: 'Internet',
            'Según las fuentes': 'Para las descargas de configuración y una comprobación diaria opcional; no para editar',
          },
        ],
        note: 'El README indica cerca de un minuto por imagen nueva de 1 megapíxel en un M2 Pro con su propio motor para Mac; el sitio y el README difieren un poco en el mínimo de GPU en beta, así que revisa la página actual.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto viene del sitio o del README; ninguno se ha probado aquí.**',
        ],
        items: [
          '**Editar con una descripción.** Pinta una zona, escribe el cambio y obtén la edición; Seleccionar elige un objeto con un clic.',
          '**Prompt+.** Qwen3-VL convierte unas pocas palabras, en cualquier idioma, en un prompt detallado y mira tu foto para las ediciones.',
          '**Capas.** Un laboratorio de capas separa una imagen en capas y las exporta a PSD.',
          '**Quitar objetos y ampliar.** Quita objetos, amplía una imagen y escálala con los escaladores incluidos.',
          '**Para agentes y móviles.** Un servidor MCP y una API HTTP local en 127.0.0.1, y un modo servidor que un móvil puede abrir en el navegador de la misma red.',
          '**Marcado de IA y modo privado.** Cada imagen lleva metadatos IPTC y una marca de agua invisible que indican que se hizo con IA; el modo privado no guarda galería, archivos ni historial.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la [sección de privacidad del README](https://github.com/GabrieleLozupone/kokon#privacy), Kokon solo hace dos tipos de solicitudes de red.** La primera es la configuración: el motor desde github.com y los modelos desde huggingface.co. La segunda es una comprobación de actualizaciones como máximo una vez al día, que obtiene un archivo pequeño con el número de la última versión y no envía nada sobre ti ni tus imágenes; se puede desactivar.',
          'Crear, editar, la galería, el servidor MCP y la API solo usan 127.0.0.1, según el sitio. El README dice que no hay cuenta ni telemetría. Para usar Kokon desde un móvil se activa el modo servidor, que hace accesible la app en tu red local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app. El sitio no tiene página de política de privacidad ni aviso legal, y no indica dirección de empresa ni país.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas con una NVIDIA de 12 GB o un Mac con Apple Silicon de 16 GB o más** que quieren editar fotos en privado sin suscripciones ni límites diarios.',
          '**Aficionados e investigadores** que pueden trabajar con una licencia de imágenes no comercial.',
          '**Usuarios que ejecutan agentes de IA en local** y quieren un editor de imágenes al que un agente pueda llamar por MCP o HTTP.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de edición.** Las comparaciones del sitio son del propio creador; PromptQuorum no editó ninguna foto.',
          '**Uso comercial.** El README indica que el modelo por defecto es no comercial; una duda de licencia sobre tu uso la resuelves tú o un abogado.',
          '**Tráfico de red.** La afirmación de que nada sale del equipo no se comprobó inspeccionando el tráfico.',
          '**Mac y Linux.** Ambas versiones están en beta y el README indica que las pruebas dentro de la app fueron en Windows con NVIDIA.',
          '**Creador y ubicación.** Se nombra a un desarrollador; no se indica empresa ni país, así que no se asigna ninguno.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígela cuando',
        ],
        rows: [
          {
            Herramienta: '[ComfyUI](/es/power-local-llm/comfyui-review)',
            'Qué es': 'Herramienta de imágenes por nodos, muchos modelos',
            'Elígela cuando': 'quieres control total y montar los flujos tú mismo',
          },
          {
            Herramienta: '[Draw Things](/es/power-local-llm/draw-things-review)',
            'Qué es': 'App de generación de imágenes para Mac, iPhone y iPad',
            'Elígela cuando': 'trabajas en dispositivos Apple, también en el móvil',
          },
          {
            Herramienta: '[InvokeAI](/es/power-local-llm/invokeai-review)',
            'Qué es': 'Estudio de imágenes de código abierto con lienzo',
            'Elígela cuando': 'quieres un estudio con lienzo y varios modelos',
          },
        ],
        note: 'Revisa el precio, la licencia y las plataformas actuales en la página de cada proyecto; ninguna de estas herramientas se probó frente a Kokon.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Kokon es gratis?',
            a: 'La app es gratuita y de código abierto bajo AGPL-3.0, sin límites de uso aparte de tu hardware. El modelo de imágenes por defecto tiene una licencia aparte, solo no comercial; el creador acepta apoyo por Ko-fi.',
          },
          {
            q: '¿Puedo usar las imágenes de Kokon con fines comerciales?',
            a: 'Con el modelo por defecto no, según el README: Qwen-Image 2.1 usa la Qwen Research License, que solo permite investigación y evaluación. Para uso comercial, pide una licencia al equipo de Qwen.',
          },
          {
            q: '¿Funciona en un Mac?',
            a: 'Sí, en beta, con Apple Silicon, macOS 15 o posterior y 16 GB de memoria o más; los Mac Intel no son compatibles. La versión de Mac no está notarizada por Apple, así que permítela en Privacidad y seguridad.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Tras la configuración, sí, según el sitio: el motor y unos 12 GB de modelos se descargan una vez de GitHub y Hugging Face, y luego la edición se ejecuta en tu equipo. La comprobación diaria de actualizaciones se puede desactivar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Kokon es una propuesta reciente, con actualizaciones activas y de código abierto para editar fotos en privado con un modelo local, con requisitos claros y una indicación directa de la licencia de las imágenes en el README. En contra, el modelo por defecto solo permite uso no comercial, Mac y Linux están en beta, la configuración exige unos 12 GB de descargas y una GPU potente, y PromptQuorum no probó nada. Encaja con aficionados con una GPU adecuada que acepten la licencia; quien necesite imágenes comerciales debería buscar otra opción.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Kokon](https://kokon.app/es/), descripción, requisitos, privacidad y preguntas frecuentes, leído el 25 de diciembre de 2026.',
          '[Repositorio de Kokon](https://github.com/GabrieleLozupone/kokon), README (requisitos, privacidad, preguntas frecuentes, uso responsable, licencia).',
          '[Versión 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 de diciembre de 2026.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), enlazada desde las preguntas frecuentes del README.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de ComfyUI](/es/power-local-llm/comfyui-review), una herramienta de imágenes por nodos.',
          '[Reseña de Draw Things](/es/power-local-llm/draw-things-review), generación de imágenes en dispositivos Apple.',
          '[Reseña de InvokeAI](/es/power-local-llm/invokeai-review), un estudio de imágenes de código abierto.',
          '[Directorio de software de IA local](/es/directory), más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon : retouche photo IA locale gratuite, images non commerciales',
    seoTitle: 'Kokon : retouche photo IA locale, images non commerciales',
    intro: 'Kokon est une application gratuite et open source qui retouche des photos sur votre propre ordinateur à partir d\'une courte description écrite. Elle est conçue par un développeur, Gabriele Lozupone, et décrite sur son [site officiel](https://kokon.app/fr/). Selon le créateur, un seul installateur suffit ; l\'application télécharge un modèle d\'images et garde les photos sur votre machine. Le [README](https://github.com/GabrieleLozupone/kokon) ajoute une limite que la page d\'accueil met moins en avant : les images du modèle par défaut sont réservées à un usage non commercial. Cet avis repose sur le site et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Kokon.',
    metaDescription: 'Kokon est un éditeur photo IA gratuit et open source qui utilise votre carte graphique. Son modèle par défaut n\'autorise que l\'usage non commercial.',
    twitterDescription: 'Kokon retouche les photos d\'après une description sur votre carte graphique, gratuit et open source. Son modèle par défaut n\'autorise que des images non commerciales.',
    audience: 'Personnes disposant d\'une carte graphique récente ou d\'un Mac Apple Silicon qui veulent retoucher des photos avec une IA locale et connaître la configuration requise, la licence des images et ce qui quitte l\'ordinateur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Kokon',
    targetKeywords: [
      'kokon',
      'avis kokon',
      'kokon éditeur photo ia',
      'éditeur photo ia local',
      'alternative nano banana hors ligne',
      'qwen-image en local',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon est une application gratuite et open source qui retouche des photos sur votre ordinateur à partir d\'une description, avec le modèle Qwen-Image 2.1 Turbo ; elle tourne sous Windows, les versions Mac et Linux restant en bêta.** **Son modèle par défaut n\'autorise les images qu\'à un usage non commercial : vérifiez la licence avant d\'utiliser les résultats pour le travail.**',
    quickAnswerTop: {
      fr: {
        question: 'Kokon retouche-t-il les photos en local ?',
        answer: 'Oui, selon le créateur : la retouche, la galerie, le serveur MCP et l\'API ne communiquent qu\'avec 127.0.0.1, et l\'application se connecte à internet pour le téléchargement des modèles au premier lancement et pour une vérification quotidienne facultative des mises à jour. Aucun compte n\'est nécessaire.',
        bullets: [
          'Il faut une carte graphique de la classe 12 Go (6 à 8 Go en bêta) ou un Mac Apple Silicon avec 16 Go ou plus.',
          'Le code de l\'application est sous AGPL-3.0 ; les images du modèle par défaut sont à usage non commercial.',
          'Environ 12 Go de modèles sont téléchargés au premier lancement.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d\'installer Kokon',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Kokon ?',
        anchor: 'what-is-kokon',
      },
      {
        label: 'L\'obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s\'adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon est une application de bureau gratuite et open source qui retouche des photos d\'après une description saisie avec un modèle d\'images local, sans compte ni envoi.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ouvrez une photo, pinceautez la zone à modifier, tapez ce qui doit s\'y trouver, et le modèle de votre carte graphique réalise la retouche.',
          },
        ],
        items: [
          'Maintenance : la version 0.14.0 a été [publiée](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) le 21 décembre 2026, donc aucun avertissement de projet abandonné ne s\'applique.',
          'Moteur : stable-diffusion.cpp avec Qwen-Image 2.1 Turbo, selon le site ; Qwen3-VL rédige le prompt détaillé.',
          'Licence : code sous AGPL-3.0 ; le modèle d\'images par défaut relève de la Qwen Research License, non commerciale.',
          'Créateur : un développeur, Gabriele Lozupone ; ni société ni pays ne sont indiqués.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout ce qui suit provient du site de Kokon et de son dépôt. PromptQuorum n\'a pas exécuté Kokon : la qualité des retouches, la vitesse et la facilité d\'usage ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Kokon',
        content: [
          '**Vérifiez la licence des images et votre carte graphique avant d\'installer ; les deux limitent ce que vous obtenez.**',
        ],
        items: [
          'Ce que la page d\'accueil met moins en avant : la [FAQ du README](https://github.com/GabrieleLozupone/kokon) indique que le modèle par défaut n\'autorise que la recherche et l\'évaluation, donc pas l\'usage commercial des images ; il faut pour cela une licence de l\'équipe Qwen.',
          'Limite : la cible principale est Windows ; Mac (Apple Silicon, macOS 15 ou plus récent) et Linux sont en bêta, et la version Mac n\'est pas notarisée par Apple, si bien que macOS la bloque au premier lancement.',
          'Attention : prévoyez environ 12 Go de modèles à télécharger au premier lancement, environ 15 Go d\'espace libre et une carte graphique de la classe 12 Go ; les cartes de 6 à 8 Go sont en bêta.',
          'Alternatives : [ComfyUI](/fr/power-local-llm/comfyui-review), [Draw Things](/fr/power-local-llm/draw-things-review) ou [InvokeAI](/fr/power-local-llm/invokeai-review), comparés ci-dessous.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Kokon.',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'Qu\'est-ce que Kokon ?',
        content: [
          '**Kokon est une application de bureau qui retouche et crée des images d\'après une description : vous pinceautez une zone d\'une photo, tapez ce que vous voulez, et un modèle local la redessine.** Selon la [page d\'accueil](https://kokon.app/fr/), elle permet de supprimer des objets, de changer couleurs et vêtements, d\'étendre une image et de l\'agrandir ; une fonction de calques sépare une image en calques modifiables exportables en PSD.',
          'Le site la présente comme une alternative simple et locale aux éditeurs en ligne et aux outils à nœuds comme ComfyUI. Le créateur dit l\'avoir construite avec l\'aide de Claude Code et être indépendant des éditeurs de modèles. L\'interface existe en sept langues et les prompts peuvent être écrits dans n\'importe quelle langue. Un serveur MCP et une API HTTP locale permettent à des agents IA du même ordinateur de l\'appeler.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'L\'obtenir',
        content: [
          '**Kokon se télécharge gratuitement depuis son site et GitHub ; il n\'y a pas d\'application mobile, mais vous pouvez l\'ouvrir depuis le navigateur d\'un téléphone sur votre réseau.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l\'obtenir': '[Télécharger Kokon](https://kokon.app/fr/), installateur, Windows 10 ou 11, sans droits d\'administrateur',
          },
          {
            Option: 'Mac',
            'Comment l\'obtenir': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, bêta, non notarisé',
          },
          {
            Option: 'Linux',
            'Comment l\'obtenir': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb et .rpm, x86-64, bêta',
          },
          {
            Option: 'Docker',
            'Comment l\'obtenir': '[Image Docker pour NVIDIA](https://github.com/GabrieleLozupone/kokon), mode serveur',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[kokon.app](https://kokon.app/fr/)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0',
          },
          {
            Option: 'Téléphone',
            'Comment l\'obtenir': 'Pas d\'application de boutique ; ouverture dans le navigateur d\'un téléphone du même réseau',
          },
        ],
        note: 'La dernière version est la [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), publiée le 21 décembre 2026. Le README y signale un problème connu : flash attention sur les cartes AMD RX 6000.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Kokon exige une carte graphique avec beaucoup de mémoire ou un Mac Apple Silicon récent, ainsi que de la place pour les modèles.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Windows',
            'Selon les sources': 'Windows 10 ou 11 avec une carte NVIDIA, classe 12 Go ; 6 à 8 Go en bêta',
          },
          {
            'Élément': 'AMD et Intel',
            'Selon les sources': 'AMD dès 8 Go et Intel Arc dès 12 Go via Vulkan, bêta',
          },
          {
            'Élément': 'Mac',
            'Selon les sources': 'Apple Silicon, macOS 15 ou plus récent, 16 Go de mémoire unifiée ou plus, bêta ; pas de Mac Intel',
          },
          {
            'Élément': 'Mémoire',
            'Selon les sources': '16 Go de RAM ou plus',
          },
          {
            'Élément': 'Disque',
            'Selon les sources': 'Environ 15 Go ; environ 12 Go de modèles téléchargés au premier lancement',
          },
          {
            'Élément': 'Internet',
            'Selon les sources': 'Pour les téléchargements d\'installation et une vérification quotidienne facultative ; pas pour retoucher',
          },
        ],
        note: 'Le README indique environ une minute par nouvelle image d\'1 mégapixel sur un M2 Pro avec son propre moteur Mac ; le site et le README diffèrent un peu sur le seuil de carte graphique en bêta, consultez donc la page actuelle.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient du site ou du README ; aucun n\'a été testé ici.**',
        ],
        items: [
          '**Retoucher par description.** Pinceautez une zone, tapez le changement et obtenez la retouche ; Sélectionner choisit un objet d\'un clic.',
          '**Prompt+.** Qwen3-VL transforme quelques mots, dans n\'importe quelle langue, en prompt détaillé et regarde votre photo pour les retouches.',
          '**Calques.** Un laboratoire de calques sépare une image en calques et les exporte en PSD.',
          '**Suppression et extension.** Supprimez des objets, étendez une image et agrandissez-la avec les outils d\'agrandissement fournis.',
          '**Pour les agents et les téléphones.** Un serveur MCP et une API HTTP locale sur 127.0.0.1, et un mode serveur qu\'un téléphone ouvre dans son navigateur sur le même réseau.',
          '**Marquage IA et mode privé.** Chaque image porte des métadonnées IPTC et un filigrane invisible indiquant qu\'elle a été faite avec une IA ; le mode privé n\'enregistre ni galerie, ni fichiers, ni historique.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la [section confidentialité du README](https://github.com/GabrieleLozupone/kokon#privacy), Kokon n\'émet que deux types de requêtes réseau.** La première est l\'installation : le moteur depuis github.com et les modèles depuis huggingface.co. La seconde est une vérification des mises à jour au plus une fois par jour, qui récupère un petit fichier avec le numéro de la dernière version et n\'envoie rien sur vous ni sur vos images ; elle peut être désactivée.',
          'Selon le site, la création, la retouche, la galerie, le serveur MCP et l\'API n\'utilisent que 127.0.0.1. Le README dit qu\'il n\'y a ni compte ni télémétrie. Utiliser Kokon depuis un téléphone suppose d\'activer le mode serveur, qui rend l\'application accessible sur votre réseau local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du créateur, pas des résultats d\'audit. PromptQuorum n\'a pas inspecté le trafic réseau de l\'application. Le site n\'a ni page de politique de confidentialité ni mentions légales, et n\'indique ni adresse de société ni pays.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s\'adresse',
        items: [
          '**Les personnes avec une carte NVIDIA de 12 Go ou un Mac Apple Silicon de 16 Go ou plus** qui veulent retoucher leurs photos en privé, sans abonnement ni limite quotidienne.',
          '**Les amateurs et chercheurs** qui s\'accommodent d\'une licence d\'images non commerciale.',
          '**Les utilisateurs d\'agents IA en local** qui veulent un éditeur d\'images qu\'un agent peut appeler via MCP ou HTTP.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité et vitesse de retouche.** Les comparaisons du site sont celles du créateur ; PromptQuorum n\'a retouché aucune photo.',
          '**Usage commercial.** Le README indique que le modèle par défaut est non commercial ; une question de licence sur votre usage relève de vous ou d\'un juriste.',
          '**Trafic réseau.** L\'affirmation que rien ne quitte l\'ordinateur n\'a pas été vérifiée en inspectant le trafic.',
          '**Mac et Linux.** Les deux versions sont en bêta, et le README précise que les tests dans l\'application ont été faits sous Windows avec NVIDIA.',
          '**Créateur et lieu.** Un développeur est nommé ; ni société ni pays ne sont indiqués, donc aucun pays n\'est attribué.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c\'est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[ComfyUI](/fr/power-local-llm/comfyui-review)',
            'Ce que c\'est': 'Outil d\'images à nœuds, nombreux modèles',
            'À choisir si': 'vous voulez un contrôle total et construire vos flux',
          },
          {
            Outil: '[Draw Things](/fr/power-local-llm/draw-things-review)',
            'Ce que c\'est': 'Application de génération d\'images pour Mac, iPhone et iPad',
            'À choisir si': 'vous travaillez sur appareils Apple, y compris le téléphone',
          },
          {
            Outil: '[InvokeAI](/fr/power-local-llm/invokeai-review)',
            'Ce que c\'est': 'Studio d\'images open source avec canevas',
            'À choisir si': 'vous voulez un studio à canevas et plusieurs modèles',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes actuels sur la page de chaque projet ; aucun de ces outils n\'a été testé face à Kokon.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Kokon est-il gratuit ?',
            a: 'L\'application est gratuite et open source sous AGPL-3.0, sans limite d\'usage autre que votre matériel. Le modèle d\'images par défaut a sa propre licence, uniquement non commerciale ; le créateur accepte un soutien via Ko-fi.',
          },
          {
            q: 'Puis-je utiliser les images de Kokon à titre commercial ?',
            a: 'Pas avec le modèle par défaut, selon le README : Qwen-Image 2.1 relève de la Qwen Research License, qui n\'autorise que la recherche et l\'évaluation. Pour un usage commercial, demandez une licence à l\'équipe Qwen.',
          },
          {
            q: 'Fonctionne-t-il sur Mac ?',
            a: 'Oui, en bêta, sur Apple Silicon avec macOS 15 ou plus récent et 16 Go de mémoire ou plus ; les Mac Intel ne sont pas pris en charge. La version Mac n\'est pas notarisée par Apple : autorisez-la dans Confidentialité et sécurité.',
          },
          {
            q: 'Fonctionne-t-il hors ligne ?',
            a: 'Après l\'installation, oui, selon le site : le moteur et environ 12 Go de modèles se téléchargent une fois depuis GitHub et Hugging Face, puis la retouche tourne sur votre ordinateur. La vérification quotidienne des mises à jour peut être désactivée.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kokon est une approche récente, activement mise à jour et open source de la retouche photo privée avec un modèle local, avec des exigences claires et une mention franche de la licence des images dans le README. En revanche, le modèle par défaut n\'autorise que l\'usage non commercial, Mac et Linux sont en bêta, l\'installation demande environ 12 Go de téléchargements et une carte graphique puissante, et PromptQuorum n\'a rien testé. Il convient aux amateurs dotés d\'une carte adaptée qui acceptent la licence ; qui a besoin d\'images commerciales doit chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Kokon](https://kokon.app/fr/), description, configuration requise, confidentialité et FAQ, lus le 25 décembre 2026.',
          '[Dépôt de Kokon](https://github.com/GabrieleLozupone/kokon), README (configuration requise, confidentialité, FAQ, usage responsable, licence).',
          '[Version 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 décembre 2026.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), liée depuis la FAQ du README.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis ComfyUI](/fr/power-local-llm/comfyui-review), un outil d\'images à nœuds.',
          '[Avis Draw Things](/fr/power-local-llm/draw-things-review), génération d\'images sur appareils Apple.',
          '[Avis InvokeAI](/fr/power-local-llm/invokeai-review), un studio d\'images open source.',
          '[Répertoire des logiciels d\'IA locale](/fr/directory), d\'autres outils d\'IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon：無料のローカルAI写真編集、画像は非商用のみ',
    seoTitle: 'Kokon：ローカルAI写真編集、画像は非商用のみ',
    intro: 'Kokonは、短い文章で指示するだけで自分のパソコン上で写真を編集できる、無料のオープンソースアプリです。開発者はGabriele Lozupone氏の個人で、[公式サイト](https://kokon.app/)で紹介されています。作者によると、インストーラーひとつで導入でき、画像モデルをダウンロードし、写真は手元のマシンに残ります。[README](https://github.com/GabrieleLozupone/kokon)には、トップページでは目立たない制限があり、標準モデルで作った画像は非商用に限られます。本レビューは2026年12月25日に確認したサイトとリポジトリに基づいており、PromptQuorumはKokonをインストールも検証もしていません。',
    metaDescription: 'Kokonは自分のGPUで動く無料のオープンソースAI写真編集アプリ。2026年12月にバージョン0.14.0が公開されましたが、標準モデルは非商用利用のみ可能です。',
    twitterDescription: 'Kokonは文章の指示で写真を自分のGPU上で編集する無料のオープンソースアプリ。標準モデルの画像は非商用に限られます。',
    audience: '最近のGPUまたはApple Siliconを搭載したMacで、ローカルAIによる写真編集を試したく、動作環境、画像のライセンス、外部に出るデータを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kokon レビュー',
    targetKeywords: [
      'kokon',
      'kokon レビュー',
      'kokon AI写真編集',
      'ローカルAI 写真編集',
      'オフライン Nano Banana 代替',
      'qwen-image ローカル',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokonは、Qwen-Image 2.1 Turboモデルを使い、文章の指示で写真を自分のパソコン上で編集する無料のオープンソースアプリです。Windowsで動作し、MacとLinux版はまだベータ版です。** **標準モデルで作った画像は非商用利用に限られるため、仕事で使う前にライセンスを確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Kokonは写真をローカルで編集しますか？',
        answer: '作者によると、はい。編集、ギャラリー、MCPサーバー、APIは127.0.0.1とだけ通信し、初回のモデルのダウンロードと、任意の1日1回の更新確認のときだけインターネットに接続します。アカウントは不要です。',
        bullets: [
          '12GBクラスのGPU（6〜8GBはベータ）、または16GB以上のApple Silicon搭載Macが必要です。',
          'アプリのコードはAGPL-3.0で、標準モデルの画像は非商用に限られます。',
          '初回起動時に約12GBのモデルをダウンロードします。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Kokonをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Kokonとは',
        anchor: 'what-is-kokon',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: '出典で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替候補',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokonは、入力した文章の指示に従い、ローカルの画像モデルで写真を編集する無料のオープンソースのデスクトップアプリで、アカウントもアップロードも不要です。',
          },
          {
            type: 'plain-terms',
            text: '写真を開き、変えたい部分を塗って、そこに何を置きたいかを入力すると、グラフィックボード上のモデルが編集を行います。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.14.0は2026年12月21日に[公開](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)されており、更新停止の警告は不要です。',
          'エンジン：サイトによるとstable-diffusion.cppとQwen-Image 2.1 Turboで、詳しいプロンプトはQwen3-VLが作成します。',
          'ライセンス：コードはAGPL-3.0、標準の画像モデルは非商用のQwen Research Licenseです。',
          '作者：個人開発者のGabriele Lozupone氏で、会社名や国は記載されていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'ここに書いた内容はKokonのサイトとリポジトリに基づきます。PromptQuorumはKokonを動かしていないため、編集の品質、速度、使いやすさは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kokonをインストールする前に',
        content: [
          '**インストール前に画像のライセンスとグラフィックボードを確認してください。どちらも得られる結果を左右します。**',
        ],
        items: [
          'トップページでは目立たない点：[READMEのFAQ](https://github.com/GabrieleLozupone/kokon)によると、標準モデルは研究と評価のみ許可しており、作った画像は商用利用できません。商用には、Qwenチームのライセンスが必要です。',
          '制限：主な対象はWindowsで、Mac（Apple Silicon、macOS 15以降）とLinuxはベータ版です。Mac版はAppleの公証を受けていないため、初回起動時にmacOSがブロックします。',
          '注意：初回起動時に約12GBのモデルのダウンロード、約15GBの空きディスク、12GBクラスのGPUが必要です。6〜8GBのカードはベータ版です。',
          '代替：[ComfyUI](/ja/power-local-llm/comfyui-review)、[Draw Things](/ja/power-local-llm/draw-things-review)、[InvokeAI](/ja/power-local-llm/invokeai-review)を下で比較します。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはKokonをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'Kokonとは',
        content: [
          '**Kokonは、文章の指示で画像を編集・作成するデスクトップアプリです。写真の一部を塗り、やりたいことを入力すると、ローカルのモデルが描き直します。** [トップページ](https://kokon.app/)によると、物体の削除、色や服の変更、画像の拡張、拡大に対応し、レイヤー機能で画像を編集可能なレイヤーに分けてPSDで書き出せます。',
          'サイトは、クラウドの編集サービスやComfyUIのようなノード型ツールに代わる、シンプルでローカルな選択肢として紹介しています。作者はClaude Codeの助けを借りて作ったこと、モデル開発元とは無関係であることを述べています。インターフェースは英語、イタリア語、スペイン語、フランス語、ロシア語、簡体字・繁体字中国語の7言語で、日本語の画面はサイトの一覧にありませんが、プロンプトは日本語を含むどの言語でも書けます。MCPサーバーとローカルHTTP APIがあり、同じパソコン上のAIエージェントから呼び出せます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**KokonはサイトとGitHubから無料でダウンロードできます。スマホ用アプリはありませんが、同じネットワークのスマホのブラウザから開けます。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手先': '[Kokonをダウンロード](https://kokon.app/)、インストーラー、Windows 10または11、管理者権限不要',
          },
          {
            '項目': 'Mac',
            '入手先': '[Releases](https://github.com/GabrieleLozupone/kokon/releases)、DMG、Apple Silicon、ベータ版、公証なし',
          },
          {
            '項目': 'Linux',
            '入手先': '[Releases](https://github.com/GabrieleLozupone/kokon/releases)、.debと.rpm、x86-64、ベータ版',
          },
          {
            '項目': 'Docker',
            '入手先': '[NVIDIA用Dockerイメージ](https://github.com/GabrieleLozupone/kokon)、サーバーモード',
          },
          {
            '項目': '公式サイト',
            '入手先': '[kokon.app](https://kokon.app/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon)、AGPL-3.0',
          },
          {
            '項目': 'スマートフォン',
            '入手先': 'ストアアプリなし。同じネットワークのスマホのブラウザで開きます',
          },
        ],
        note: '最新版は2026年12月21日公開の[0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)です。READMEは、AMD RX 6000カードでのflash attentionに既知の問題があると記しています。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Kokonには、メモリの多いグラフィックボードまたは最近のApple Silicon搭載Macと、モデル用の空き容量が必要です。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'Windows',
            '出典の記載': 'NVIDIA GPU搭載のWindows 10または11、12GBクラス。6〜8GBはベータ版',
          },
          {
            '項目': 'AMDとIntel',
            '出典の記載': 'VulkanでAMDは8GB以上、Intel Arcは12GB以上、ベータ版',
          },
          {
            '項目': 'Mac',
            '出典の記載': 'Apple Silicon、macOS 15以降、ユニファイドメモリ16GB以上、ベータ版。Intel Macは非対応',
          },
          {
            '項目': 'メモリ',
            '出典の記載': 'システムRAM 16GB以上',
          },
          {
            '項目': 'ディスク容量',
            '出典の記載': '約15GB。初回起動時に約12GBのモデルをダウンロード',
          },
          {
            '項目': 'インターネット',
            '出典の記載': 'セットアップのダウンロードと任意の1日1回の更新確認に使用。編集には不要',
          },
        ],
        note: 'READMEによると、独自のMacエンジンを使うM2 Proでは新しい1メガピクセル画像1枚に約1分です。ベータ版のGPU下限はサイトとREADMEで少し異なるため、最新のページを確認してください。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できた機能',
        content: [
          '**以下はすべてサイトまたはREADMEの記載で、ここでは検証していません。**',
        ],
        items: [
          '**文章で編集。** 範囲を塗り、変更内容を入力すると編集されます。「選択」はクリックひとつで物体を選びます。',
          '**Prompt+。** Qwen3-VLが、どの言語で書いた短い言葉も詳しいプロンプトに変換し、編集のために写真も確認します。',
          '**レイヤー。** レイヤー機能で画像をレイヤーに分け、PSDに書き出します。',
          '**物体の削除と拡張。** 物体の削除、画像の拡張、付属のアップスケーラーによる拡大ができます。',
          '**エージェントとスマホ向け。** 127.0.0.1上のMCPサーバーとローカルHTTP API、同じネットワークのスマホのブラウザで開けるサーバーモードがあります。',
          '**AI表示とプライベートモード。** すべての画像にAI生成を示すIPTCメタデータと見えない透かしが付きます。プライベートモードではギャラリー、ファイル、履歴を保存しません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[READMEのプライバシー欄](https://github.com/GabrieleLozupone/kokon#privacy)によると、Kokonのネットワーク通信は2種類だけです。** 1つはセットアップで、github.comからエンジン、huggingface.coからモデルを取得します。もう1つは1日1回までの更新確認で、最新バージョン番号の小さなファイルを取得するだけで、利用者や画像の情報は送りません。オフにできます。',
          'サイトによると、作成、編集、ギャラリー、MCPサーバー、APIは127.0.0.1だけを使います。READMEにはアカウントもテレメトリーもないとあります。スマホから使うにはサーバーモードをオンにする必要があり、アプリがローカルネットワークから届く状態になります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは作者の説明であり、監査結果ではありません。PromptQuorumはアプリのネットワーク通信を調べていません。サイトにはプライバシーポリシーのページも運営者情報もなく、会社の住所や国も記載されていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**12GBのNVIDIAカード、または16GB以上のApple Silicon搭載Macを持つ人**で、サブスクや1日の上限なしに写真を非公開で編集したい方。',
          '**非商用の画像ライセンスの範囲で使える趣味の利用者や研究者。**',
          '**AIエージェントをローカルで動かし**、MCPやHTTPで呼び出せる画像エディターが欲しい方。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**編集の品質と速度。** サイトの比較は作者自身のものです。PromptQuorumは写真を編集していません。',
          '**商用利用。** READMEは標準モデルを非商用としています。ご自身の用途がライセンスに合うかは、ご自身か専門家が確認してください。',
          '**ネットワーク通信。** データがパソコンの外に出ないという説明は、通信を調べて確認していません。',
          '**MacとLinux。** どちらもベータ版で、READMEによるとアプリ内のテストはWindowsとNVIDIAで行われました。',
          '**作者と所在地。** 個人開発者の名前はありますが、会社や国の記載がないため国は設定していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[ComfyUI](/ja/power-local-llm/comfyui-review)',
            '概要': 'ノード型の画像ツール、多数のモデル',
            '選ぶ場面': '完全に制御し、ワークフローを自分で組みたいとき',
          },
          {
            'ツール': '[Draw Things](/ja/power-local-llm/draw-things-review)',
            '概要': 'Mac、iPhone、iPad用の画像生成アプリ',
            '選ぶ場面': 'スマホを含むAppleデバイスで使いたいとき',
          },
          {
            'ツール': '[InvokeAI](/ja/power-local-llm/invokeai-review)',
            '概要': 'キャンバス付きのオープンソース画像スタジオ',
            '選ぶ場面': 'キャンバス型で複数モデルのスタジオが欲しいとき',
          },
        ],
        note: '価格、ライセンス、対応プラットフォームは各プロジェクトのページで最新を確認してください。これらのツールをKokonと比べて検証してはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Kokonは無料ですか？',
            a: 'アプリは無料のオープンソースでAGPL-3.0です。使用回数の上限はハードウェアの性能次第です。標準の画像モデルには別のライセンスがあり、非商用のみです。作者はKo-fiでの支援を受け付けています。',
          },
          {
            q: 'Kokonの画像を商用に使えますか？',
            a: 'READMEによると、標準モデルでは使えません。Qwen-Image 2.1はQwen Research Licenseで、研究と評価のみ許可されています。商用利用にはQwenチームにライセンスを問い合わせてください。',
          },
          {
            q: 'Macで動きますか？',
            a: 'はい、ベータ版として、macOS 15以降でメモリ16GB以上のApple Siliconで動きます。Intel Macは非対応です。Mac版はAppleの公証を受けていないため、「プライバシーとセキュリティ」で許可してください。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'サイトによると、セットアップ後は使えます。エンジンと約12GBのモデルをGitHubとHugging Faceから一度ダウンロードすると、編集はパソコン上で動きます。1日1回の更新確認はオフにできます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Kokonは、ローカルのモデルで写真を非公開のまま編集する、最近更新されたオープンソースのアプリで、動作要件が明確で、READMEが画像のライセンスをはっきり記しています。一方で、標準モデルは非商用のみ、MacとLinuxはベータ版、セットアップには約12GBのダウンロードと高性能なGPUが必要で、PromptQuorumは何も検証していません。適したGPUがありライセンスに納得できる趣味の利用者向けで、商用の画像が必要な方は別の選択肢を探してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Kokonサイト](https://kokon.app/)、製品説明、動作環境、プライバシー、FAQ。2026年12月25日に確認。',
          '[Kokonリポジトリ](https://github.com/GabrieleLozupone/kokon)、README（動作環境、プライバシー、FAQ、責任ある利用、ライセンス）。',
          '[リリース0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)、2026年12月21日。',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)、READMEのFAQからリンク。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ComfyUIレビュー](/ja/power-local-llm/comfyui-review)、ノード型の画像ツール。',
          '[Draw Thingsレビュー](/ja/power-local-llm/draw-things-review)、Appleデバイスでの画像生成。',
          '[InvokeAIレビュー](/ja/power-local-llm/invokeai-review)、オープンソースの画像スタジオ。',
          '[ローカルAIソフトウェア一覧](/ja/directory)、その他のローカルAIツール。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon: editor de fotos com IA local e grátis, imagens não comerciais',
    seoTitle: 'Kokon: editor de fotos com IA local, uso não comercial',
    intro: 'O Kokon é um app gratuito e de código aberto que edita fotos no seu próprio computador a partir de uma breve descrição em texto. Ele é feito por um desenvolvedor, Gabriele Lozupone, e descrito no [site oficial](https://kokon.app/). Segundo o criador, basta um instalador; o app baixa um modelo de imagens e mantém as fotos na sua máquina. O [README](https://github.com/GabrieleLozupone/kokon) traz um limite que a página inicial destaca menos: as imagens do modelo padrão são só para uso não comercial. Esta análise se baseia no site e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kokon.',
    metaDescription: 'O Kokon é um editor de fotos com IA gratuito e de código aberto que usa sua GPU. O modelo padrão só permite uso não comercial; confira a licença.',
    twitterDescription: 'O Kokon edita fotos a partir de uma descrição na sua própria GPU, grátis e de código aberto. O modelo padrão só permite imagens não comerciais.',
    audience: 'Pessoas com uma GPU recente ou um Mac com Apple Silicon que querem editar fotos com IA local e precisam conhecer os requisitos, a licença das imagens e o que sai do computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Kokon',
    targetKeywords: [
      'kokon',
      'análise kokon',
      'kokon editor de fotos ia',
      'editor de fotos ia local',
      'alternativa offline ao nano banana',
      'qwen-image local',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Kokon é um app gratuito e de código aberto que edita fotos no seu computador a partir de uma descrição, com o modelo Qwen-Image 2.1 Turbo; roda no Windows, e as versões para Mac e Linux ainda estão em beta.** **O modelo padrão só permite usar as imagens sem fins comerciais, então confira a licença antes de usar os resultados no trabalho.**',
    quickAnswerTop: {
      pt: {
        question: 'O Kokon edita as fotos localmente?',
        answer: 'Sim, segundo o criador: a edição, a galeria, o servidor MCP e a API só falam com 127.0.0.1, e o app vai à internet para baixar os modelos na primeira execução e para uma verificação diária opcional de atualizações. Não é preciso conta.',
        bullets: [
          'Precisa de uma GPU da classe de 12 GB (6 a 8 GB em beta) ou de um Mac com Apple Silicon e 16 GB ou mais.',
          'O código do app é AGPL-3.0; as imagens do modelo padrão são só não comerciais.',
          'Na primeira execução são baixados cerca de 12 GB de modelos.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar o Kokon',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Kokon?',
        anchor: 'what-is-kokon',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leia também',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Kokon é um app de desktop gratuito e de código aberto que edita fotos a partir de uma descrição digitada, com um modelo de imagens local, sem conta nem envio.',
          },
          {
            type: 'plain-terms',
            text: 'Você abre uma foto, pinta a área que quer mudar, digita o que deve aparecer ali e o modelo da sua placa de vídeo faz a edição.',
          },
        ],
        items: [
          'Manutenção: a versão 0.14.0 foi [lançada](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) em 21 de dezembro de 2026, então não se aplica o aviso de projeto abandonado.',
          'Motor: stable-diffusion.cpp com Qwen-Image 2.1 Turbo, segundo o site; o Qwen3-VL escreve o prompt detalhado.',
          'Licença: código sob AGPL-3.0; o modelo de imagens padrão usa a Qwen Research License, não comercial.',
          'Criador: um desenvolvedor, Gabriele Lozupone; não há empresa nem país informados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo aqui vem do site do Kokon e do repositório. A PromptQuorum não executou o Kokon, então qualidade das edições, velocidade e facilidade de uso não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Kokon',
        content: [
          '**Confira a licença das imagens e a sua placa de vídeo antes de instalar; ambas limitam o que você recebe.**',
        ],
        items: [
          'O que a página inicial destaca menos: o [FAQ do README](https://github.com/GabrieleLozupone/kokon) diz que o modelo padrão só permite pesquisa e avaliação, então as imagens não servem para uso comercial; para isso é preciso uma licença da equipe Qwen.',
          'Limite: o alvo principal é o Windows; Mac (Apple Silicon, macOS 15 ou posterior) e Linux estão em beta, e a versão para Mac não é notarizada pela Apple, então o macOS a bloqueia na primeira abertura.',
          'Cuidado: conte com cerca de 12 GB de modelos baixados na primeira execução, uns 15 GB livres no disco e uma GPU da classe de 12 GB; placas de 6 a 8 GB são beta.',
          'Alternativas: [ComfyUI](/pt/power-local-llm/comfyui-review), [Draw Things](/pt/power-local-llm/draw-things-review) ou [InvokeAI](/pt/power-local-llm/invokeai-review), comparados abaixo.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kokon.',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'O que é o Kokon?',
        content: [
          '**O Kokon é um app de desktop que edita e cria imagens a partir de uma descrição: você pinta uma área da foto, digita o que quer e um modelo local a redesenha.** Segundo a [página inicial](https://kokon.app/), ele cobre remover objetos, mudar cores e roupas, expandir uma imagem e ampliá-la, e um recurso de camadas separa a imagem em camadas editáveis para exportar em PSD.',
          'O site o descreve como uma alternativa simples e local aos editores na nuvem e às ferramentas por nós, como o ComfyUI. O criador diz que o construiu com a ajuda do Claude Code e que é independente dos fabricantes de modelos. A interface está em sete idiomas, e os prompts podem ser escritos em qualquer idioma. Um servidor MCP e uma API HTTP local permitem que agentes de IA do mesmo computador o chamem.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Kokon é um download gratuito no site e no GitHub; não há app para celular, mas você pode abri-lo no navegador de um celular na sua rede.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows',
            'Como obter': '[Baixar o Kokon](https://kokon.app/), instalador, Windows 10 ou 11, sem direitos de administrador',
          },
          {
            'Opção': 'Mac',
            'Como obter': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, beta, sem notarização',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb e .rpm, x86-64, beta',
          },
          {
            'Opção': 'Docker',
            'Como obter': '[Imagem Docker para NVIDIA](https://github.com/GabrieleLozupone/kokon), modo servidor',
          },
          {
            'Opção': 'Site',
            'Como obter': '[kokon.app](https://kokon.app/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0',
          },
          {
            'Opção': 'Celular',
            'Como obter': 'Sem app de loja; abra no navegador de um celular na mesma rede',
          },
        ],
        note: 'A versão mais recente é a [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), publicada em 21 de dezembro de 2026. O README lista um problema conhecido nela: flash attention em placas AMD RX 6000.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Kokon exige uma placa de vídeo com bastante memória ou um Mac com Apple Silicon recente, além de espaço para os modelos.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Windows',
            'Segundo as fontes': 'Windows 10 ou 11 com GPU NVIDIA, classe de 12 GB; 6 a 8 GB é beta',
          },
          {
            Item: 'AMD e Intel',
            'Segundo as fontes': 'AMD a partir de 8 GB e Intel Arc a partir de 12 GB via Vulkan, beta',
          },
          {
            Item: 'Mac',
            'Segundo as fontes': 'Apple Silicon, macOS 15 ou posterior, 16 GB de memória unificada ou mais, beta; sem Mac Intel',
          },
          {
            Item: 'Memória',
            'Segundo as fontes': '16 GB de RAM ou mais',
          },
          {
            Item: 'Disco',
            'Segundo as fontes': 'Cerca de 15 GB; cerca de 12 GB de modelos baixados na primeira execução',
          },
          {
            Item: 'Internet',
            'Segundo as fontes': 'Para os downloads de instalação e uma verificação diária opcional; não para editar',
          },
        ],
        note: 'O README informa cerca de um minuto por imagem nova de 1 megapixel em um M2 Pro com o motor próprio para Mac; site e README diferem um pouco no mínimo de GPU em beta, então confira a página atual.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do site ou do README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Editar por descrição.** Pinte uma área, digite a mudança e receba a edição; Selecionar escolhe um objeto com um clique.',
          '**Prompt+.** O Qwen3-VL transforma poucas palavras, em qualquer idioma, num prompt detalhado e olha a sua foto para as edições.',
          '**Camadas.** Um laboratório de camadas separa a imagem em camadas e as exporta em PSD.',
          '**Remover objetos e expandir.** Remova objetos, expanda uma imagem e amplie-a com os ampliadores incluídos.',
          '**Para agentes e celulares.** Um servidor MCP e uma API HTTP local em 127.0.0.1, e um modo servidor que um celular abre no navegador na mesma rede.',
          '**Marcação de IA e modo privado.** Toda imagem leva metadados IPTC e uma marca d\'água invisível indicando que foi feita com IA; o modo privado não guarda galeria, arquivos nem histórico.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a [seção de privacidade do README](https://github.com/GabrieleLozupone/kokon#privacy), o Kokon faz só dois tipos de requisição de rede.** A primeira é a configuração: o motor de github.com e os modelos de huggingface.co. A segunda é uma verificação de atualização no máximo uma vez por dia, que busca um arquivo pequeno com o número da versão mais recente e não envia nada sobre você nem suas imagens; pode ser desligada.',
          'Criar, editar, a galeria, o servidor MCP e a API usam só 127.0.0.1, segundo o site. O README diz que não há conta nem telemetria. Usar o Kokon pelo celular significa ligar o modo servidor, que torna o app acessível na sua rede local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app. O site não tem página de política de privacidade nem aviso legal, e não informa endereço de empresa nem país.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Pessoas com uma NVIDIA de 12 GB ou um Mac com Apple Silicon de 16 GB ou mais** que querem editar fotos em privado, sem assinatura nem limite diário.',
          '**Entusiastas e pesquisadores** que conseguem trabalhar com uma licença de imagens não comercial.',
          '**Usuários que rodam agentes de IA localmente** e querem um editor de imagens que um agente possa chamar por MCP ou HTTP.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade das edições.** As comparações do site são do próprio criador; a PromptQuorum não editou nenhuma foto.',
          '**Uso comercial.** O README diz que o modelo padrão é não comercial; uma dúvida de licença sobre o seu uso cabe a você ou a um advogado.',
          '**Tráfego de rede.** A afirmação de que nada sai do computador não foi checada inspecionando o tráfego.',
          '**Mac e Linux.** Ambas as versões são beta, e o README diz que os testes dentro do app foram no Windows com NVIDIA.',
          '**Criador e local.** Um desenvolvedor é citado; não há empresa nem país informados, então nenhum país é atribuído.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[ComfyUI](/pt/power-local-llm/comfyui-review)',
            'O que é': 'Ferramenta de imagens por nós, muitos modelos',
            'Escolha quando': 'você quer controle total e montar os fluxos',
          },
          {
            Ferramenta: '[Draw Things](/pt/power-local-llm/draw-things-review)',
            'O que é': 'App de geração de imagens para Mac, iPhone e iPad',
            'Escolha quando': 'você trabalha em dispositivos Apple, inclusive no celular',
          },
          {
            Ferramenta: '[InvokeAI](/pt/power-local-llm/invokeai-review)',
            'O que é': 'Estúdio de imagens de código aberto com tela',
            'Escolha quando': 'você quer um estúdio com tela e vários modelos',
          },
        ],
        note: 'Confira preço, licença e plataformas atuais na página de cada projeto; nenhuma destas ferramentas foi testada contra o Kokon.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Kokon é grátis?',
            a: 'O app é gratuito e de código aberto sob AGPL-3.0, sem limites de uso além do seu hardware. O modelo de imagens padrão tem licença própria, só não comercial; o criador aceita apoio pelo Ko-fi.',
          },
          {
            q: 'Posso usar as imagens do Kokon comercialmente?',
            a: 'Com o modelo padrão não, segundo o README: o Qwen-Image 2.1 usa a Qwen Research License, que só permite pesquisa e avaliação. Para uso comercial, peça uma licença à equipe Qwen.',
          },
          {
            q: 'Funciona em um Mac?',
            a: 'Sim, em beta, em Apple Silicon com macOS 15 ou posterior e 16 GB de memória ou mais; Macs Intel não são suportados. A versão para Mac não é notarizada pela Apple, então permita-a em Privacidade e Segurança.',
          },
          {
            q: 'Funciona offline?',
            a: 'Depois da configuração, sim, segundo o site: o motor e cerca de 12 GB de modelos são baixados uma vez do GitHub e do Hugging Face, e depois a edição roda no seu computador. A verificação diária de atualizações pode ser desligada.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Kokon é uma proposta recente, com atualizações ativas e de código aberto para edição de fotos privada com modelo local, com requisitos claros e uma indicação direta da licença das imagens no README. Em contrapartida, o modelo padrão só permite uso não comercial, Mac e Linux estão em beta, a configuração exige cerca de 12 GB de downloads e uma GPU forte, e a PromptQuorum não testou nada. Serve a entusiastas com uma GPU adequada que aceitem a licença; quem precisa de imagens comerciais deve procurar outra opção.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Kokon](https://kokon.app/), descrição, requisitos, privacidade e FAQ, lidos em 25 de dezembro de 2026.',
          '[Repositório do Kokon](https://github.com/GabrieleLozupone/kokon), README (requisitos, privacidade, FAQ, uso responsável, licença).',
          '[Versão 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 de dezembro de 2026.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), linkada no FAQ do README.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do ComfyUI](/pt/power-local-llm/comfyui-review), uma ferramenta de imagens por nós.',
          '[Análise do Draw Things](/pt/power-local-llm/draw-things-review), geração de imagens em dispositivos Apple.',
          '[Análise do InvokeAI](/pt/power-local-llm/invokeai-review), um estúdio de imagens de código aberto.',
          '[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon: محرر صور مجاني بالذكاء الاصطناعي المحلي، والصور غير تجارية',
    seoTitle: 'Kokon: محرر صور محلي بالذكاء الاصطناعي، الصور غير تجارية',
    intro: 'Kokon تطبيق مجاني ومفتوح المصدر يحرّر الصور على حاسوبك من وصف نصي قصير. صنعه مطوّر واحد هو Gabriele Lozupone، ويُعرض في [الموقع الرسمي](https://kokon.app/). بحسب صانعه يكفي مثبّت واحد، ثم ينزّل التطبيق نموذج صور وتبقى الصور على جهازك. ويضيف [README](https://github.com/GabrieleLozupone/kokon) قيدًا لا تبرزه الصفحة الرئيسية: صور النموذج الافتراضي للاستخدام غير التجاري فقط. تستند هذه المراجعة إلى الموقع والمستودع اللذين قُرئا في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Kokon ولم تختبره.',
    metaDescription: 'Kokon محرر صور مجاني ومفتوح المصدر بالذكاء الاصطناعي يعمل على بطاقتك الرسومية. نموذجه الافتراضي يسمح بالاستخدام غير التجاري فقط.',
    twitterDescription: 'يحرّر Kokon الصور من وصف نصي على بطاقتك الرسومية، مجانًا وبمصدر مفتوح. نموذجه الافتراضي يسمح بصور غير تجارية فقط.',
    audience: 'من لديهم بطاقة رسومية حديثة أو جهاز Mac بمعالج Apple Silicon ويريدون تحرير الصور بذكاء اصطناعي محلي، ويحتاجون إلى معرفة المتطلبات وترخيص الصور وما يغادر الحاسوب.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Kokon',
    targetKeywords: [
      'kokon',
      'مراجعة kokon',
      'kokon محرر صور بالذكاء الاصطناعي',
      'محرر صور محلي بالذكاء الاصطناعي',
      'بديل Nano Banana دون اتصال',
      'qwen-image محليًا',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon تطبيق مجاني ومفتوح المصدر يحرّر الصور على حاسوبك من وصف نصي باستخدام نموذج Qwen-Image 2.1 Turbo؛ يعمل على Windows، وما زالت نسختا Mac وLinux تجريبيتين.** **نموذجه الافتراضي يسمح باستخدام الصور لأغراض غير تجارية فقط، فتحقق من الترخيص قبل استخدام النتائج في العمل.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يحرّر Kokon الصور محليًا؟',
        answer: 'نعم بحسب صانعه: التحرير والمعرض وخادم MCP وواجهة API لا تتصل إلا بالعنوان 127.0.0.1، ويتصل التطبيق بالإنترنت لتنزيل النماذج عند أول تشغيل ولفحص اختياري يومي للتحديثات. لا حاجة إلى حساب.',
        bullets: [
          'يحتاج إلى بطاقة رسومية من فئة 12 GB (من 6 إلى 8 GB تجريبية) أو جهاز Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر.',
          'شيفرة التطبيق بترخيص AGPL-3.0؛ وصور النموذج الافتراضي غير تجارية فقط.',
          'ينزّل نحو 12 GB من النماذج عند أول تشغيل.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت Kokon',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Kokon؟',
        anchor: 'what-is-kokon',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات المؤكدة من المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon تطبيق مكتبي مجاني ومفتوح المصدر يحرّر الصور من وصف مكتوب بنموذج صور محلي، دون حساب ودون رفع.',
          },
          {
            type: 'plain-terms',
            text: 'تفتح صورة وتطلي المنطقة التي تريد تغييرها وتكتب ما يجب أن يظهر هناك، فيجري النموذج على بطاقتك الرسومية التعديل.',
          },
        ],
        items: [
          'الصيانة: [صدر](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) الإصدار 0.14.0 في 21 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'المحرك: stable-diffusion.cpp مع Qwen-Image 2.1 Turbo بحسب الموقع؛ ويكتب Qwen3-VL الوصف التفصيلي.',
          'الترخيص: الشيفرة بترخيص AGPL-3.0؛ ونموذج الصور الافتراضي بترخيص Qwen Research License غير التجاري.',
          'الصانع: مطوّر واحد هو Gabriele Lozupone؛ ولم يُذكر اسم شركة ولا بلد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما هنا مأخوذ من موقع Kokon ومستودعه. لم تشغّل PromptQuorum التطبيق، لذلك لا تُقيَّم جودة التعديل ولا السرعة ولا سهولة الاستخدام.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Kokon',
        content: [
          '**تحقق من ترخيص الصور وبطاقتك الرسومية قبل التثبيت؛ كلاهما يحدّ مما تحصل عليه.**',
        ],
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تقول [الأسئلة الشائعة في README](https://github.com/GabrieleLozupone/kokon) إن النموذج الافتراضي يسمح بالبحث والتقييم فقط، فلا تُستخدم صوره تجاريًا؛ والاستخدام التجاري يتطلب ترخيصًا من فريق Qwen.',
          'قيد: الهدف الرئيسي هو Windows؛ نسختا Mac (Apple Silicon وmacOS 15 أو أحدث) وLinux تجريبيتان، ونسخة Mac غير موثّقة من Apple فيحجبها macOS عند أول تشغيل.',
          'انتبه: توقّع نحو 12 GB من تنزيلات النماذج عند أول تشغيل، ونحو 15 GB من المساحة الحرة، وبطاقة رسومية من فئة 12 GB؛ والبطاقات من 6 إلى 8 GB تجريبية.',
          'البدائل: [ComfyUI](/ar/power-local-llm/comfyui-review) أو [Draw Things](/ar/power-local-llm/draw-things-review) أو [InvokeAI](/ar/power-local-llm/invokeai-review)، مقارنة أدناه.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Kokon ولم تختبره.',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'ما هو Kokon؟',
        content: [
          '**Kokon تطبيق مكتبي يحرّر الصور وينشئها من وصف: تطلي منطقة من الصورة وتكتب ما تريد، فيعيد نموذج محلي رسمها.** بحسب [الصفحة الرئيسية](https://kokon.app/) يشمل ذلك إزالة الأجسام وتغيير الألوان والملابس وتوسيع الصورة وتكبيرها، وتقسّم ميزة الطبقات الصورة إلى طبقات قابلة للتحرير للتصدير إلى PSD.',
          'يصفه الموقع بأنه بديل بسيط ومحلي لمحررات السحابة وللأدوات القائمة على العقد مثل ComfyUI. ويقول صانعه إنه بُني بمساعدة Claude Code وإنه مستقل عن مطوّري النماذج. الواجهة بسبع لغات، ويمكن كتابة الأوصاف بأي لغة. وفيه خادم MCP وواجهة HTTP API محلية، فيمكن لوكلاء الذكاء الاصطناعي على الحاسوب نفسه استدعاؤه.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**ينزَّل Kokon مجانًا من موقعه ومن GitHub؛ لا يوجد تطبيق للهاتف، لكن يمكن فتحه من متصفح هاتف على شبكتك.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[تنزيل Kokon](https://kokon.app/)، مثبّت، Windows 10 أو 11، دون صلاحيات المسؤول',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول': '[Releases](https://github.com/GabrieleLozupone/kokon/releases)، DMG، Apple Silicon، تجريبي، غير موثّق',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[Releases](https://github.com/GabrieleLozupone/kokon/releases)، ‏.deb و.rpm، ‏x86-64، تجريبي',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': '[صورة Docker لبطاقات NVIDIA](https://github.com/GabrieleLozupone/kokon)، وضع الخادم',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[kokon.app](https://kokon.app/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon)، ‏AGPL-3.0',
          },
          {
            'الخيار': 'الهاتف',
            'طريقة الحصول': 'لا يوجد تطبيق متجر؛ يُفتح في متصفح هاتف على الشبكة نفسها',
          },
        ],
        note: 'أحدث إصدار هو [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) الصادر في 21 ديسمبر 2026. ويذكر README مشكلة معروفة فيه: flash attention على بطاقات AMD RX 6000.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Kokon إلى بطاقة رسومية ذات ذاكرة كبيرة أو جهاز Mac حديث بمعالج Apple Silicon، ومساحة للنماذج.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10 أو 11 مع بطاقة NVIDIA من فئة 12 GB؛ من 6 إلى 8 GB تجريبي',
          },
          {
            'البند': 'AMD وIntel',
            'ما تقوله المصادر': 'عبر Vulkan: AMD من 8 GB وIntel Arc من 12 GB، تجريبي',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'Apple Silicon، وmacOS 15 أو أحدث، وذاكرة موحدة 16 GB أو أكثر، تجريبي؛ لا يدعم أجهزة Intel',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'ذاكرة نظام 16 GB أو أكثر',
          },
          {
            'البند': 'مساحة القرص',
            'ما تقوله المصادر': 'نحو 15 GB؛ وينزَّل نحو 12 GB من النماذج عند أول تشغيل',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'لتنزيلات الإعداد ولفحص يومي اختياري للتحديثات؛ لا للتحرير',
          },
        ],
        note: 'يذكر README نحو دقيقة لكل صورة جديدة بحجم ميغابكسل واحد على M2 Pro بمحرك Mac الخاص به؛ ويختلف الموقع وREADME قليلًا في الحد الأدنى للبطاقة التجريبية، فراجع الصفحة الحالية.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات المؤكدة من المصادر',
        content: [
          '**كل بند أدناه مأخوذ من الموقع أو README، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**التحرير بالوصف.** تطلي منطقة وتكتب التغيير فتحصل على التعديل؛ ويحدّد «Select» جسمًا بنقرة واحدة.',
          '**Prompt+.** يحوّل Qwen3-VL كلمات قليلة بأي لغة إلى وصف تفصيلي وينظر إلى صورتك من أجل التعديل.',
          '**الطبقات.** يقسّم مختبر الطبقات الصورة إلى طبقات ويصدّرها إلى PSD.',
          '**إزالة الأجسام والتوسيع.** يمكن إزالة الأجسام وتوسيع الصورة وتكبيرها بأدوات التكبير المرفقة.',
          '**للوكلاء والهواتف.** خادم MCP وواجهة HTTP API محلية على 127.0.0.1، ووضع خادم يفتحه الهاتف في المتصفح على الشبكة نفسها.',
          '**وسم الذكاء الاصطناعي والوضع الخاص.** تحمل كل صورة بيانات IPTC وعلامة مائية غير مرئية تفيد بأنها صُنعت بالذكاء الاصطناعي؛ والوضع الخاص لا يحفظ معرضًا ولا ملفات ولا سجلًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب [قسم الخصوصية في README](https://github.com/GabrieleLozupone/kokon#privacy) لا يجري Kokon سوى نوعين من الطلبات الشبكية.** الأول الإعداد: المحرك من github.com والنماذج من huggingface.co. والثاني فحص التحديثات مرة واحدة يوميًا على الأكثر، ويجلب ملفًا صغيرًا برقم أحدث إصدار ولا يرسل شيئًا عنك أو عن صورك؛ ويمكن إيقافه.',
          'بحسب الموقع تستخدم عمليات الإنشاء والتحرير والمعرض وخادم MCP وواجهة API العنوان 127.0.0.1 فقط. ويقول README إنه لا يوجد حساب ولا تتبّع. واستخدام Kokon من الهاتف يعني تشغيل وضع الخادم، ما يجعل التطبيق متاحًا على شبكتك المحلية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق. ليس للموقع صفحة سياسة خصوصية ولا بيانات قانونية، ولا يذكر عنوان شركة ولا بلدًا.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب بطاقة NVIDIA بسعة 12 GB أو جهاز Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر** ممن يريدون تحرير الصور بخصوصية دون اشتراك ودون حدود يومية.',
          '**الهواة والباحثون** القادرون على العمل بترخيص صور غير تجاري.',
          '**من يشغّلون وكلاء الذكاء الاصطناعي محليًا** ويريدون محرر صور يستدعيه الوكيل عبر MCP أو HTTP.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة التعديل وسرعته.** مقارنات الموقع من الصانع نفسه؛ ولم تحرّر PromptQuorum أي صورة.',
          '**الاستخدام التجاري.** يقول README إن النموذج الافتراضي غير تجاري؛ وسؤال الترخيص عن استخدامك تحسمه أنت أو محامٍ.',
          '**حركة الشبكة.** لم يُتحقق من القول إن شيئًا لا يغادر الحاسوب بفحص حركة الشبكة.',
          '**Mac وLinux.** كلتاهما تجريبية، ويقول README إن الاختبار داخل التطبيق جرى على Windows مع NVIDIA.',
          '**الصانع والموقع.** يُذكر مطوّر واحد؛ ولا شركة ولا بلد، لذلك لا يُسنَد بلد.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اخترها عندما',
        ],
        rows: [
          {
            'الأداة': '[ComfyUI](/ar/power-local-llm/comfyui-review)',
            'ما هي': 'أداة صور بالعقد، نماذج كثيرة',
            'اخترها عندما': 'تريد تحكمًا كاملًا وبناء سير العمل بنفسك',
          },
          {
            'الأداة': '[Draw Things](/ar/power-local-llm/draw-things-review)',
            'ما هي': 'تطبيق توليد صور لأجهزة Mac وiPhone وiPad',
            'اخترها عندما': 'تعمل على أجهزة Apple ومنها الهاتف',
          },
          {
            'الأداة': '[InvokeAI](/ar/power-local-llm/invokeai-review)',
            'ما هي': 'استوديو صور مفتوح المصدر بلوحة رسم',
            'اخترها عندما': 'تريد استوديو بلوحة رسم ونماذج متعددة',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات الحالية في صفحة كل مشروع؛ ولم تُختبر هذه الأدوات مقابل Kokon.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Kokon مجاني؟',
            a: 'التطبيق مجاني ومفتوح المصدر بترخيص AGPL-3.0، دون حدود استخدام سوى عتادك. ولنموذج الصور الافتراضي ترخيص مستقل غير تجاري فقط؛ ويقبل الصانع الدعم عبر Ko-fi.',
          },
          {
            q: 'هل يمكنني استخدام صور Kokon تجاريًا؟',
            a: 'ليس مع النموذج الافتراضي بحسب README: يخضع Qwen-Image 2.1 لترخيص Qwen Research License الذي يسمح بالبحث والتقييم فقط. للاستخدام التجاري اطلب ترخيصًا من فريق Qwen.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'نعم، تجريبيًا، على Apple Silicon مع macOS 15 أو أحدث وذاكرة 16 GB أو أكثر؛ ولا تُدعم أجهزة Intel. ونسخة Mac غير موثّقة من Apple، فاسمح بها من «الخصوصية والأمان».',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'بعد الإعداد نعم بحسب الموقع: ينزَّل المحرك ونحو 12 GB من النماذج مرة واحدة من GitHub وHugging Face، ثم يعمل التحرير على حاسوبك. ويمكن إيقاف فحص التحديثات اليومي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Kokon محاولة حديثة ومفتوحة المصدر ومحدَّثة بنشاط لتحرير الصور بخصوصية بنموذج محلي، بمتطلبات واضحة وبيان صريح لترخيص الصور في README. في المقابل يسمح النموذج الافتراضي بالاستخدام غير التجاري فقط، ونسختا Mac وLinux تجريبيتان، ويتطلب الإعداد نحو 12 GB من التنزيلات وبطاقة رسومية قوية، ولم تختبر PromptQuorum شيئًا منه. يناسب الهواة الذين لديهم بطاقة مناسبة ويقبلون الترخيص؛ ومن يحتاج صورًا تجارية فليبحث عن خيار آخر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Kokon](https://kokon.app/)، وصف المنتج والمتطلبات والخصوصية والأسئلة الشائعة، قُرئ في 25 ديسمبر 2026.',
          '[مستودع Kokon](https://github.com/GabrieleLozupone/kokon)، ملف README (المتطلبات والخصوصية والأسئلة الشائعة والاستخدام المسؤول والترخيص).',
          '[الإصدار 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)، 21 ديسمبر 2026.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)، مرتبط من الأسئلة الشائعة في README.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review)، أداة صور بالعقد.',
          '[مراجعة Draw Things](/ar/power-local-llm/draw-things-review)، توليد الصور على أجهزة Apple.',
          '[مراجعة InvokeAI](/ar/power-local-llm/invokeai-review)، استوديو صور مفتوح المصدر.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon：免费本地AI修图应用，图片仅限非商业使用',
    seoTitle: 'Kokon：本地AI修图应用，图片仅限非商业使用',
    intro: 'Kokon 是一款免费开源的应用，可在你自己的电脑上根据简短的文字描述编辑照片。它由个人开发者 Gabriele Lozupone 制作，[官方网站](https://kokon.app/zh-hans/)有介绍。据开发者称，一个安装包即可安装，应用会下载图像模型，照片留在本机。[README](https://github.com/GabrieleLozupone/kokon)还写明了首页不那么突出的一项限制：默认模型生成的图片仅限非商业使用。本评测基于2026年12月25日查阅的网站和代码仓库；PromptQuorum 未安装也未测试 Kokon。',
    metaDescription: 'Kokon 是在自己显卡上运行的免费开源AI修图应用，支持按文字描述编辑照片。默认模型生成的图片只允许非商业使用，商用前请先核对许可，并确认你的显卡满足要求。',
    twitterDescription: 'Kokon 在你自己的显卡上按文字描述修图，免费开源。默认模型生成的图片仅限非商业使用。',
    audience: '拥有较新显卡或 Apple Silicon Mac、想用本地AI修图，并需要了解配置要求、图片许可和数据流向的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kokon 评测',
    targetKeywords: [
      'kokon',
      'kokon 评测',
      'kokon AI修图',
      '本地AI修图',
      '离线 Nano Banana 替代',
      'qwen-image 本地',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon 是一款免费开源的应用，使用 Qwen-Image 2.1 Turbo 模型，在你的电脑上按文字描述编辑照片；可在 Windows 上运行，Mac 和 Linux 版本仍为测试版。** **默认模型生成的图片仅限非商业使用，用于工作前请先核对许可。**',
    quickAnswerTop: {
      zh: {
        question: 'Kokon 会在本地编辑照片吗？',
        answer: '据开发者称是的：编辑、图库、MCP 服务器和 API 只与 127.0.0.1 通信，只有首次运行下载模型和可选的每日更新检查才会联网。无需账号。',
        bullets: [
          '需要12 GB级显卡（6到8 GB为测试版），或16 GB及以上内存的 Apple Silicon Mac。',
          '应用代码采用 AGPL-3.0；默认模型生成的图片仅限非商业使用。',
          '首次运行会下载约12 GB的模型。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Kokon 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Kokon 是什么？',
        anchor: 'what-is-kokon',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '延伸阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon 是一款免费开源的桌面应用，用本地图像模型按输入的文字描述编辑照片，无需账号，也无需上传。',
          },
          {
            type: 'plain-terms',
            text: '打开照片，涂出想修改的区域，输入那里应该出现什么，显卡上的模型就会完成编辑。',
          },
        ],
        items: [
          '维护：0.14.0版于2026年12月21日[发布](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)，因此无需“项目停更”警告。',
          '引擎：据网站介绍为 stable-diffusion.cpp 加 Qwen-Image 2.1 Turbo；详细提示词由 Qwen3-VL 撰写。',
          '许可：代码为 AGPL-3.0；默认图像模型为 Qwen Research License，仅限非商业。',
          '开发者：个人开发者 Gabriele Lozupone，未注明公司名称或国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这里的内容全部来自 Kokon 网站及其代码仓库。PromptQuorum 未运行 Kokon，因此不评估编辑质量、速度和易用性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Kokon 之前',
        content: [
          '**安装前请先核对图片许可和你的显卡，两者都会限制你能得到的结果。**',
        ],
        items: [
          '首页不那么突出的一点：[README 常见问题](https://github.com/GabrieleLozupone/kokon)写明，默认模型只允许研究和评估，其生成的图片不得商用；商用需向 Qwen 团队申请许可。',
          '限制：主要面向 Windows；Mac（Apple Silicon，macOS 15或更高）和 Linux 为测试版，Mac 版未经 Apple 公证，首次启动时 macOS 会拦截。',
          '注意：首次运行约需下载12 GB模型，另需约15 GB可用磁盘和12 GB级显卡；6到8 GB显卡为测试版。',
          '替代方案：[ComfyUI](/zh/power-local-llm/comfyui-review)、[Draw Things](/zh/power-local-llm/draw-things-review)或[InvokeAI](/zh/power-local-llm/invokeai-review)，见下方对比。',
        ],
        note: '阅读于2026年12月25日；PromptQuorum 未安装也未测试 Kokon。',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'Kokon 是什么？',
        content: [
          '**Kokon 是一款桌面应用，按文字描述编辑和生成图像：你在照片上涂出一块区域，输入想要的效果，本地模型就会重新绘制。** 据[首页](https://kokon.app/zh-hans/)介绍，它支持移除物体、更改颜色和服装、扩展图像和放大，图层功能可把图像拆成可编辑的图层并导出为 PSD。',
          '网站把它描述为云端编辑器和 ComfyUI 等节点式工具之外的简单本地选择。开发者表示借助 Claude Code 制作，与各模型厂商无关。界面提供七种语言，提示词可用任何语言书写。它带有 MCP 服务器和本地 HTTP API，同一台电脑上的AI智能体可以调用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Kokon 可从网站和 GitHub 免费下载；没有手机应用，但可在同一网络的手机浏览器中打开。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': 'Windows',
            '获取途径': '[下载 Kokon](https://kokon.app/zh-hans/)，安装程序，Windows 10或11，无需管理员权限',
          },
          {
            '项目': 'Mac',
            '获取途径': '[Releases](https://github.com/GabrieleLozupone/kokon/releases)，DMG，Apple Silicon，测试版，未公证',
          },
          {
            '项目': 'Linux',
            '获取途径': '[Releases](https://github.com/GabrieleLozupone/kokon/releases)，.deb 和 .rpm，x86-64，测试版',
          },
          {
            '项目': 'Docker',
            '获取途径': '[NVIDIA 版 Docker 镜像](https://github.com/GabrieleLozupone/kokon)，服务器模式',
          },
          {
            '项目': '官方网站',
            '获取途径': '[kokon.app](https://kokon.app/zh-hans/)',
          },
          {
            '项目': '源代码',
            '获取途径': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon)，AGPL-3.0',
          },
          {
            '项目': '手机',
            '获取途径': '无商店应用；在同一网络的手机浏览器中打开',
          },
        ],
        note: '最新版本是2026年12月21日发布的[0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)。README 列出该版本的一个已知问题：AMD RX 6000 显卡上的 flash attention。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Kokon 需要大显存显卡或较新的 Apple Silicon Mac，并需要为模型预留空间。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Windows',
            '来源说明': 'Windows 10或11，NVIDIA 显卡，12 GB级；6到8 GB为测试版',
          },
          {
            '项目': 'AMD 和 Intel',
            '来源说明': '通过 Vulkan：AMD 8 GB起、Intel Arc 12 GB起，测试版',
          },
          {
            '项目': 'Mac',
            '来源说明': 'Apple Silicon，macOS 15或更高，统一内存16 GB及以上，测试版；不支持 Intel Mac',
          },
          {
            '项目': '内存',
            '来源说明': '系统内存16 GB及以上',
          },
          {
            '项目': '磁盘空间',
            '来源说明': '约15 GB；首次运行下载约12 GB模型',
          },
          {
            '项目': '互联网',
            '来源说明': '用于安装下载和可选的每日更新检查；编辑时不需要',
          },
        ],
        note: 'README 称，在 M2 Pro 上使用自带的 Mac 引擎，生成一张新的100万像素图片约需一分钟；测试版的显卡下限在网站和 README 中略有差异，请查看最新页面。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下每项都来自网站或 README，此处均未测试。**',
        ],
        items: [
          '**按描述编辑。** 涂出区域，输入修改内容即可得到编辑结果；“选择”可一键选中物体。',
          '**Prompt+。** Qwen3-VL 把任意语言的几个词变成详细提示词，并查看你的照片以辅助编辑。',
          '**图层。** 图层功能把图像拆成图层，并导出为 PSD。',
          '**移除物体与扩展。** 可移除物体、扩展图像，并用内置放大工具放大。',
          '**面向智能体和手机。** 127.0.0.1 上的 MCP 服务器和本地 HTTP API，以及可在同一网络的手机浏览器中打开的服务器模式。',
          '**AI标识与隐私模式。** 每张图片都带有 IPTC 元数据和不可见水印，表明由AI生成；隐私模式不保存图库、文件或历史记录。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 [README 隐私部分](https://github.com/GabrieleLozupone/kokon#privacy)，Kokon 只发出两类网络请求。** 一类是安装设置：从 github.com 获取引擎，从 huggingface.co 获取模型。另一类是每天最多一次的更新检查，只获取包含最新版本号的小文件，不发送任何关于你或你的图片的信息，可以关闭。',
          '据网站介绍，创建、编辑、图库、MCP 服务器和 API 只使用 127.0.0.1。README 称没有账号，也没有遥测。要在手机上使用 Kokon，需要开启服务器模式，这会让应用在你的本地网络中可被访问。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 未检查应用的网络流量。网站没有隐私政策页面或运营者信息，也未注明公司地址或国家。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**拥有12 GB NVIDIA 显卡或16 GB及以上 Apple Silicon Mac 的用户**，希望不订阅、无每日限额、私密地修图。',
          '**能接受非商业图片许可的爱好者和研究人员。**',
          '**在本地运行AI智能体的用户**，想要一个智能体可通过 MCP 或 HTTP 调用的图像编辑器。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**编辑质量与速度。** 网站上的对比出自开发者本人；PromptQuorum 未编辑任何照片。',
          '**商业使用。** README 称默认模型为非商业；你的用途是否符合许可，需由你自己或律师判断。',
          '**网络流量。** “没有数据离开电脑”的说法未通过抓包检查来验证。',
          '**Mac 和 Linux。** 两者均为测试版，README 称应用内测试是在 Windows 加 NVIDIA 上进行的。',
          '**开发者与所在地。** 仅提到一名开发者，未注明公司或国家，因此不标注国家。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '定位',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[ComfyUI](/zh/power-local-llm/comfyui-review)',
            '定位': '节点式图像工具，支持多种模型',
            '适用场景': '想完全掌控并自己搭建工作流时',
          },
          {
            '工具': '[Draw Things](/zh/power-local-llm/draw-things-review)',
            '定位': '适用于 Mac、iPhone 和 iPad 的图像生成应用',
            '适用场景': '在 Apple 设备（含手机）上使用时',
          },
          {
            '工具': '[InvokeAI](/zh/power-local-llm/invokeai-review)',
            '定位': '带画布的开源图像工作室',
            '适用场景': '想要带画布、支持多种模型的工作室时',
          },
        ],
        note: '请在各项目自己的页面核对当前价格、许可和平台；这些工具均未与 Kokon 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Kokon 免费吗？',
            a: '应用免费开源，采用 AGPL-3.0，除硬件外没有使用次数限制。默认图像模型另有许可，仅限非商业；开发者接受通过 Ko-fi 的支持。',
          },
          {
            q: '可以商用 Kokon 生成的图片吗？',
            a: '据 README，默认模型不可以：Qwen-Image 2.1 采用 Qwen Research License，只允许研究和评估。商用请向 Qwen 团队申请许可。',
          },
          {
            q: '能在 Mac 上运行吗？',
            a: '可以，为测试版，需要 Apple Silicon、macOS 15或更高和16 GB及以上内存；不支持 Intel Mac。Mac 版未经 Apple 公证，请在“隐私与安全性”中允许打开。',
          },
          {
            q: '可以离线使用吗？',
            a: '据网站介绍，设置完成后可以：引擎和约12 GB模型从 GitHub 和 Hugging Face 一次性下载，之后编辑在你的电脑上运行。每日更新检查可以关闭。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Kokon 是一款近期更新、开源的私密修图应用，使用本地模型，配置要求清楚，README 也直接写明了图片许可。另一方面，默认模型仅限非商业使用，Mac 和 Linux 仍为测试版，设置需要约12 GB下载和高性能显卡，PromptQuorum 未测试其中任何一项。它适合拥有合适显卡并接受许可的爱好者；需要商用图片的用户应另寻他法。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Kokon 网站](https://kokon.app/zh-hans/)，产品介绍、配置要求、隐私和常见问题，阅读于2026年12月25日。',
          '[Kokon 代码仓库](https://github.com/GabrieleLozupone/kokon)，README（配置要求、隐私、常见问题、负责任使用、许可）。',
          '[0.14.0版本](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)，2026年12月21日。',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)，README 常见问题中链接。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[ComfyUI 评测](/zh/power-local-llm/comfyui-review)，节点式图像工具。',
          '[Draw Things 评测](/zh/power-local-llm/draw-things-review)，Apple 设备上的图像生成。',
          '[InvokeAI 评测](/zh/power-local-llm/invokeai-review)，开源图像工作室。',
          '[本地AI软件目录](/zh/directory)，更多本地AI工具。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'Kokon: 무료 로컬 AI 사진 편집기, 이미지는 비상업용만',
    seoTitle: 'Kokon: 로컬 AI 사진 편집기, 이미지는 비상업용만',
    intro: 'Kokon은 짧은 글 설명만으로 내 컴퓨터에서 사진을 편집하는 무료 오픈소스 앱입니다. 개발자 Gabriele Lozupone 한 명이 만들었고 [공식 사이트](https://kokon.app/)에서 소개합니다. 제작자에 따르면 설치 파일 하나로 설치되고, 이미지 모델을 내려받으며, 사진은 내 컴퓨터에 남습니다. [README](https://github.com/GabrieleLozupone/kokon)에는 첫 화면에서 덜 강조되는 제한이 있습니다. 기본 모델로 만든 이미지는 비상업용으로만 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 읽은 사이트와 저장소를 바탕으로 하며, PromptQuorum은 Kokon을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Kokon은 내 GPU에서 실행되는 무료 오픈소스 AI 사진 편집기입니다. 기본 모델은 비상업용만 허용하므로 쓰기 전에 라이선스를 확인하세요.',
    twitterDescription: 'Kokon은 글 설명으로 내 GPU에서 사진을 편집하는 무료 오픈소스 앱입니다. 기본 모델의 이미지는 비상업용만 가능합니다.',
    audience: '최신 GPU나 Apple Silicon Mac으로 로컬 AI 사진 편집을 해 보고 싶고, 요구 사양과 이미지 라이선스, 외부로 나가는 데이터를 알아야 하는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Kokon 리뷰',
    targetKeywords: [
      'kokon',
      'kokon 리뷰',
      'kokon AI 사진 편집',
      '로컬 AI 사진 편집',
      '오프라인 Nano Banana 대안',
      'qwen-image 로컬',
      'kokon mcp',
    ],
    current_models_mentioned: [
      'Qwen-Image 2.1 Turbo',
      'Qwen3-VL',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Kokon은 Qwen-Image 2.1 Turbo 모델로 글 설명에 따라 내 컴퓨터에서 사진을 편집하는 무료 오픈소스 앱입니다. Windows에서 실행되며 Mac과 Linux 버전은 아직 베타입니다.** **기본 모델의 이미지는 비상업용만 허용되므로, 업무에 쓰기 전에 라이선스를 확인하세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Kokon은 사진을 로컬에서 편집합니까?',
        answer: '제작자에 따르면 그렇습니다. 편집, 갤러리, MCP 서버, API는 127.0.0.1하고만 통신하고, 첫 실행 때 모델을 내려받을 때와 선택 사항인 하루 한 번의 업데이트 확인 때만 인터넷에 연결합니다. 계정은 필요 없습니다.',
        bullets: [
          '12GB급 GPU(6~8GB는 베타) 또는 16GB 이상의 Apple Silicon Mac이 필요합니다.',
          '앱 코드는 AGPL-3.0이며, 기본 모델의 이미지는 비상업용만 가능합니다.',
          '첫 실행 때 약 12GB의 모델을 내려받습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Kokon을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Kokon이란?',
        anchor: 'what-is-kokon',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kokon은 입력한 글 설명에 따라 로컬 이미지 모델로 사진을 편집하는 무료 오픈소스 데스크톱 앱이며, 계정도 업로드도 필요 없습니다.',
          },
          {
            type: 'plain-terms',
            text: '사진을 열고 바꾸고 싶은 영역을 칠한 뒤 무엇이 있어야 하는지 입력하면, 그래픽카드의 모델이 편집을 수행합니다.',
          },
        ],
        items: [
          '유지보수: 0.14.0 버전이 2026년 12월 21일에 [공개](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)되어 방치 프로젝트 경고는 해당되지 않습니다.',
          '엔진: 사이트에 따르면 stable-diffusion.cpp와 Qwen-Image 2.1 Turbo이며, 상세 프롬프트는 Qwen3-VL이 작성합니다.',
          '라이선스: 코드는 AGPL-3.0이고, 기본 이미지 모델은 비상업용인 Qwen Research License입니다.',
          '제작자: 개인 개발자 Gabriele Lozupone이며 회사 이름이나 국가는 밝혀져 있지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '여기 내용은 모두 Kokon 사이트와 저장소에서 가져왔습니다. PromptQuorum은 Kokon을 실행하지 않았으므로 편집 품질, 속도, 사용 편의성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kokon을 설치하기 전에',
        content: [
          '**설치 전에 이미지 라이선스와 그래픽카드를 확인하세요. 둘 다 얻을 수 있는 결과를 제한합니다.**',
        ],
        items: [
          '첫 화면에서 덜 강조되는 점: [README FAQ](https://github.com/GabrieleLozupone/kokon)에 따르면 기본 모델은 연구와 평가만 허용하므로 그 이미지는 상업적으로 쓸 수 없습니다. 상업적 사용에는 Qwen 팀의 라이선스가 필요합니다.',
          '제한: 주 대상은 Windows이며 Mac(Apple Silicon, macOS 15 이상)과 Linux는 베타입니다. Mac 버전은 Apple 공증을 받지 않아 처음 실행할 때 macOS가 차단합니다.',
          '주의: 첫 실행 때 약 12GB의 모델 다운로드, 약 15GB의 여유 디스크 공간, 12GB급 GPU가 필요하며 6~8GB 카드는 베타입니다.',
          '대안: [ComfyUI](/ko/power-local-llm/comfyui-review), [Draw Things](/ko/power-local-llm/draw-things-review), [InvokeAI](/ko/power-local-llm/invokeai-review)를 아래에서 비교합니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Kokon을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-kokon',
        title: 'Kokon이란?',
        content: [
          '**Kokon은 글 설명으로 이미지를 편집하고 만드는 데스크톱 앱입니다. 사진의 영역을 칠하고 원하는 내용을 입력하면 로컬 모델이 다시 그려 줍니다.** [첫 화면](https://kokon.app/)에 따르면 물체 제거, 색상과 옷 변경, 이미지 확장, 확대를 지원하고, 레이어 기능은 이미지를 편집 가능한 레이어로 나눠 PSD로 내보냅니다.',
          '사이트는 클라우드 편집기와 ComfyUI 같은 노드형 도구의 대안으로 간단한 로컬 도구라고 소개합니다. 제작자는 Claude Code의 도움으로 만들었고 모델 제작사와는 무관하다고 밝힙니다. 화면은 영어, 이탈리아어, 스페인어, 프랑스어, 러시아어, 중국어 간체와 번체의 7개 언어이고 한국어 화면은 사이트 목록에 없지만, 프롬프트는 한국어를 포함해 어떤 언어로든 쓸 수 있습니다. MCP 서버와 로컬 HTTP API가 있어 같은 컴퓨터의 AI 에이전트가 호출할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Kokon은 사이트와 GitHub에서 무료로 내려받습니다. 휴대폰 앱은 없지만 같은 네트워크의 휴대폰 브라우저에서 열 수 있습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Windows',
            '받는 방법': '[Kokon 내려받기](https://kokon.app/), 설치 파일, Windows 10 또는 11, 관리자 권한 불필요',
          },
          {
            '항목': 'Mac',
            '받는 방법': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, 베타, 공증 없음',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb와 .rpm, x86-64, 베타',
          },
          {
            '항목': 'Docker',
            '받는 방법': '[NVIDIA용 Docker 이미지](https://github.com/GabrieleLozupone/kokon), 서버 모드',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[kokon.app](https://kokon.app/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0',
          },
          {
            '항목': '휴대폰',
            '받는 방법': '스토어 앱 없음, 같은 네트워크의 휴대폰 브라우저에서 열기',
          },
        ],
        note: '최신 버전은 2026년 12월 21일에 공개된 [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)입니다. README는 이 버전의 알려진 문제로 AMD RX 6000 카드의 flash attention을 적었습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Kokon에는 메모리가 큰 그래픽카드 또는 최신 Apple Silicon Mac과 모델용 저장 공간이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Windows',
            '출처 내용': 'NVIDIA GPU가 있는 Windows 10 또는 11, 12GB급, 6~8GB는 베타',
          },
          {
            '항목': 'AMD와 Intel',
            '출처 내용': 'Vulkan 기준 AMD 8GB 이상, Intel Arc 12GB 이상, 베타',
          },
          {
            '항목': 'Mac',
            '출처 내용': 'Apple Silicon, macOS 15 이상, 통합 메모리 16GB 이상, 베타, Intel Mac 미지원',
          },
          {
            '항목': '메모리',
            '출처 내용': '시스템 RAM 16GB 이상',
          },
          {
            '항목': '디스크 공간',
            '출처 내용': '약 15GB, 첫 실행 때 약 12GB 모델 다운로드',
          },
          {
            '항목': '인터넷',
            '출처 내용': '설치 다운로드와 선택 사항인 하루 한 번의 업데이트 확인용, 편집에는 불필요',
          },
        ],
        note: 'README에 따르면 자체 Mac 엔진을 쓰는 M2 Pro에서 1메가픽셀 새 이미지 한 장에 약 1분이 걸립니다. 베타 GPU 하한은 사이트와 README가 조금 다르므로 최신 페이지를 확인하세요.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래는 모두 사이트나 README의 내용이며 여기서 테스트한 것은 없습니다.**',
        ],
        items: [
          '**설명으로 편집.** 영역을 칠하고 바꿀 내용을 입력하면 편집됩니다. 선택 기능은 클릭 한 번으로 물체를 고릅니다.',
          '**Prompt+.** Qwen3-VL이 어떤 언어든 몇 단어를 상세 프롬프트로 바꾸고 편집을 위해 사진을 살펴봅니다.',
          '**레이어.** 레이어 기능이 이미지를 레이어로 나눠 PSD로 내보냅니다.',
          '**물체 제거와 확장.** 물체를 지우고 이미지를 확장하며 내장 업스케일러로 확대합니다.',
          '**에이전트와 휴대폰용.** 127.0.0.1의 MCP 서버와 로컬 HTTP API, 같은 네트워크의 휴대폰이 브라우저로 여는 서버 모드가 있습니다.',
          '**AI 표시와 비공개 모드.** 모든 이미지에 AI로 만들었음을 알리는 IPTC 메타데이터와 보이지 않는 워터마크가 들어갑니다. 비공개 모드는 갤러리, 파일, 기록을 저장하지 않습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[README 개인정보 항목](https://github.com/GabrieleLozupone/kokon#privacy)에 따르면 Kokon의 네트워크 요청은 두 종류뿐입니다.** 하나는 설정 단계로, github.com에서 엔진을, huggingface.co에서 모델을 받습니다. 다른 하나는 하루 한 번 이하의 업데이트 확인으로, 최신 버전 번호가 든 작은 파일만 가져오며 사용자나 이미지에 대한 정보는 보내지 않습니다. 끌 수 있습니다.',
          '사이트에 따르면 생성, 편집, 갤러리, MCP 서버, API는 127.0.0.1만 사용합니다. README는 계정도 원격 측정도 없다고 합니다. 휴대폰에서 쓰려면 서버 모드를 켜야 하며, 그러면 앱이 로컬 네트워크에서 접근 가능해집니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 설명일 뿐 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았습니다. 사이트에는 개인정보 처리방침 페이지나 운영자 정보가 없고 회사 주소나 국가도 나와 있지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**12GB NVIDIA 카드나 16GB 이상 Apple Silicon Mac이 있는 사용자**로, 구독이나 일일 한도 없이 사진을 비공개로 편집하려는 분.',
          '**비상업용 이미지 라이선스 범위에서 쓸 수 있는 취미 사용자와 연구자.**',
          '**AI 에이전트를 로컬로 돌리며** MCP나 HTTP로 호출할 수 있는 이미지 편집기를 원하는 분.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**편집 품질과 속도.** 사이트의 비교는 제작자 본인의 것이며 PromptQuorum은 사진을 편집하지 않았습니다.',
          '**상업적 사용.** README는 기본 모델이 비상업용이라고 합니다. 본인 용도가 라이선스에 맞는지는 직접 또는 전문가와 확인하세요.',
          '**네트워크 트래픽.** 데이터가 컴퓨터 밖으로 나가지 않는다는 설명은 트래픽을 조사해 확인하지 않았습니다.',
          '**Mac과 Linux.** 둘 다 베타이며 README에 따르면 앱 내 테스트는 Windows와 NVIDIA에서 이루어졌습니다.',
          '**제작자와 위치.** 개발자 한 명이 언급되지만 회사나 국가가 없어 국가는 지정하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '도구',
          '무엇인가',
          '선택할 때',
        ],
        rows: [
          {
            '도구': '[ComfyUI](/ko/power-local-llm/comfyui-review)',
            '무엇인가': '노드형 이미지 도구, 다양한 모델',
            '선택할 때': '완전한 제어와 워크플로 직접 구성을 원할 때',
          },
          {
            '도구': '[Draw Things](/ko/power-local-llm/draw-things-review)',
            '무엇인가': 'Mac, iPhone, iPad용 이미지 생성 앱',
            '선택할 때': '휴대폰을 포함한 Apple 기기에서 쓸 때',
          },
          {
            '도구': '[InvokeAI](/ko/power-local-llm/invokeai-review)',
            '무엇인가': '캔버스가 있는 오픈소스 이미지 스튜디오',
            '선택할 때': '캔버스형에 여러 모델을 쓰는 스튜디오가 필요할 때',
          },
        ],
        note: '현재 가격, 라이선스, 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요. 이 도구들은 Kokon과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Kokon은 무료입니까?',
            a: '앱은 AGPL-3.0의 무료 오픈소스이며 하드웨어 외에는 사용 한도가 없습니다. 기본 이미지 모델은 별도 라이선스이며 비상업용만 가능합니다. 제작자는 Ko-fi 후원을 받습니다.',
          },
          {
            q: 'Kokon 이미지를 상업적으로 써도 됩니까?',
            a: 'README에 따르면 기본 모델로는 안 됩니다. Qwen-Image 2.1은 연구와 평가만 허용하는 Qwen Research License입니다. 상업적 사용은 Qwen 팀에 라이선스를 문의하세요.',
          },
          {
            q: 'Mac에서 실행됩니까?',
            a: '네, 베타로 Apple Silicon에서 macOS 15 이상, 메모리 16GB 이상이 필요하며 Intel Mac은 지원하지 않습니다. Mac 버전은 Apple 공증을 받지 않았으므로 개인정보 보호 및 보안에서 허용하세요.',
          },
          {
            q: '오프라인으로 쓸 수 있습니까?',
            a: '사이트에 따르면 설정 후에는 가능합니다. 엔진과 약 12GB 모델을 GitHub와 Hugging Face에서 한 번 내려받으면 편집은 내 컴퓨터에서 실행됩니다. 하루 한 번의 업데이트 확인은 끌 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Kokon은 로컬 모델로 사진을 비공개 편집하는, 최근 업데이트된 오픈소스 앱으로 요구 사양이 분명하고 README가 이미지 라이선스를 솔직하게 밝힙니다. 반면 기본 모델은 비상업용만 허용하고, Mac과 Linux는 베타이며, 설정에는 약 12GB 다운로드와 강한 GPU가 필요하고, PromptQuorum은 아무것도 테스트하지 않았습니다. 알맞은 GPU가 있고 라이선스를 받아들이는 취미 사용자에게 맞으며, 상업용 이미지가 필요한 분은 다른 선택지를 찾아야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Kokon 사이트](https://kokon.app/), 제품 설명, 요구 사양, 개인정보, FAQ. 2026년 12월 25일에 확인.',
          '[Kokon 저장소](https://github.com/GabrieleLozupone/kokon), README(요구 사양, 개인정보, FAQ, 책임 있는 사용, 라이선스).',
          '[릴리스 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 2026년 12월 21일.',
          '[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), README FAQ에서 링크.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review), 노드형 이미지 도구.',
          '[Draw Things 리뷰](/ko/power-local-llm/draw-things-review), Apple 기기의 이미지 생성.',
          '[InvokeAI 리뷰](/ko/power-local-llm/invokeai-review), 오픈소스 이미지 스튜디오.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory), 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
