// LichtFeld Studio Review — 3D Gaussian Splatting workstation (train, edit, export on an NVIDIA GPU)
// Slug: lichtfeld-studio-review. Companion to: modly-review, cozyclay-review, comfyui-review.
// Sources (all read 2026-12-25, no hands-on testing): lichtfeld.io (home, v0.5.5 post, editor guide), portal.lichtfeld.io (home, terms, privacy),
// github.com/MrNeRF/LichtFeld-Studio (README, release v0.5.5, model releases, wiki FAQ, build docs).
// Only price: USD from $30, billed by the vendor through its portal. No founder badge. No hero image (owner rule).

import { authorPerson } from '@/lib/author'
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
    originalSource: 'https://lichtfeld.io',
    nugget: {
      angle: 'NVIDIA only, paid Windows build',
      fact: 'The software needs an NVIDIA GPU, and the official prebuilt Windows binaries are paid access through the portal (from $30 on the home page); building from source is free.',
      sourceUrl: 'https://portal.lichtfeld.io/',
      readDate: '2026-12-25',
    },
    title: 'LichtFeld Studio Review: NVIDIA Only, Paid Windows Build',
    seoTitle: 'LichtFeld Studio Review: NVIDIA Only, Paid Windows Build',
    intro: '[LichtFeld Studio](https://lichtfeld.io) is an open-source desktop application for 3D Gaussian Splatting: it turns photos or video into 3D scenes and lets you edit them on your own NVIDIA GPU. This review is based on the official website, the download portal and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested LichtFeld Studio.',
    metaDescription: 'LichtFeld Studio trains and edits Gaussian splats on your own NVIDIA GPU. Source is free, official Windows builds are paid. Requirements and limits.',
    twitterDescription: 'LichtFeld Studio review: a local 3D Gaussian Splatting workstation. NVIDIA GPU required, free source code, paid Windows binaries.',
    audience: 'Photographers, researchers and 3D artists who want to know what hardware LichtFeld Studio needs, what is free and what is paid, and which AI models it runs locally.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LichtFeld Studio review',
    targetKeywords: [
      'lichtfeld studio review',
      'lichtfeld studio download',
      'gaussian splatting software local',
      'lichtfeld studio requirements',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld Studio is a workstation that trains, edits and exports Gaussian splat scenes on your own computer.** **It needs an NVIDIA graphics card, and the ready-made Windows build is paid while the source code is free.**',
    quickAnswerTop: {
      en: {
        question: 'Is LichtFeld Studio free?',
        answer: 'The source code is free under GPLv3 and you can build it yourself on Windows or Linux. The official prebuilt Windows binaries require a paid portal account; the home page shows a price from $30.',
        bullets: [
          'AMD, Intel and GTX 10-series graphics cards are not supported.',
          'The paid build is a zip file for Windows that you unzip and run.',
          'Training and editing happen on your GPU, according to the project.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LichtFeld Studio?',
        anchor: 'what-is-lichtfeld-studio',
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
        label: 'Features the Project Describes',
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
            text: 'LichtFeld Studio is a GPL-licensed C++ and CUDA application that reconstructs 3D scenes from photos or video as Gaussian splats and edits splat files.',
          },
          {
            type: 'plain-terms',
            text: 'You film or photograph a place or object, the program works out where the camera was and builds a 3D scene you can clean up, view and export.',
          },
        ],
        items: [
          'Version: 0.5.5, released on 23 December 2026, so no stale-project warning applies.',
          'Local models: Depth Anything 3 for depth, AnyCalib for unknown lenses, SAM 2.1 for video masks and text-based object finding.',
          'Price: free source code; official Windows binaries are paid.',
          'Seller: the portal terms name a sole proprietorship in Basel, Switzerland.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review from 25 December 2026. PromptQuorum ran no training or editing, so quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Check the graphics card:** NVIDIA compute capability 7.5 or newer and driver 570 or newer; the prebuilt Windows build needs an RTX 20-series card or newer.',
          '**Know what you pay for:** [portal terms](https://portal.lichtfeld.io/terms/) say payments for activated access are non-refundable unless mandatory law says otherwise.',
          '**Updating from 0.5.4:** the [release notes](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) warn that training results change and that new models are downloaded on first use.',
          '**When an alternative fits:** choose [Modly](/power-local-llm/modly-review) if you want a 3D mesh from one image or a text prompt rather than a captured scene.',
          '**What this page adds:** the free-versus-paid split, the GPU limits and the model downloads in one place.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'What Is LichtFeld Studio?',
        content: [
          '**LichtFeld Studio combines training, a real-time viewer, a splat editor and export in one native program.** It trains from COLMAP datasets, video, 360° footage and Tersus LiDAR captures, and it opens splat files made by other tools.',
          'Gaussian splatting represents a scene as many small coloured 3D blobs; training optimizes them against your pictures on the GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Official Windows binaries come from the paid portal; everyone else builds from source.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            Option: 'Windows binary (paid)',
            'How to get it': '[LichtFeld Portal](https://portal.lichtfeld.io/), from $30 per the home page; a zip, no installer',
          },
          {
            Option: 'Source code (free)',
            'How to get it': '[GitHub repository](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3',
          },
          {
            Option: 'Build instructions',
            'How to get it': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            Option: 'Privacy policy (portal)',
            'How to get it': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'The project says binaries are not published on GitHub Releases. The model files listed there are downloads for the app, not the program itself.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**A recent NVIDIA card is the one hard requirement.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'GPU',
            'What the sources say': 'NVIDIA GTX 16-series, RTX 20-series or newer for source builds; RTX 20 or newer for the prebuilt build',
          },
          {
            Item: 'Driver',
            'What the sources say': 'NVIDIA 570 or newer (CUDA 12.8 or newer)',
          },
          {
            Item: 'Video memory',
            'What the sources say': 'No fixed minimum; the home page recommends 8 GB or more',
          },
          {
            Item: 'System',
            'What the sources say': 'Windows and Linux',
          },
          {
            Item: 'Source build',
            'What the sources say': 'CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ or Visual Studio 2022',
          },
        ],
        note: 'The wiki FAQ says multiple GPUs are not supported and that very slow training usually means the video memory is full.',
      },
      features: {
        id: 'key-features',
        title: 'Features the Project Describes',
        items: [
          '**From video to scene.** Version 0.5.5 adds camera tracking from video, so COLMAP is no longer required for that path.',
          '**Splat editor.** Eight selection tools, floater cleanup, cropping and alignment, with undo.',
          '**Masking.** People or objects can be masked through a clip, also by typing what to look for.',
          '**Formats.** Imports and exports PLY, SOG, SPZ, GLB, USD and more, plus a standalone HTML viewer.',
          '**Automation.** Python plugins and an MCP server let scripts or AI agents control the app.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Reconstruction runs on your own GPU, according to the project.** Model weights such as Depth Anything 3 are downloaded on first use and checked against a hash.',
          'Optional uploads, for example to the online gallery or SuperSplat, send finished scenes to those services. The portal processes account, payment and download data, including IP addresses, according to its privacy policy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum found no statement about telemetry in the desktop app and did not inspect its network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**NVIDIA owners** who capture real places or objects and want one tool from footage to export.',
          '**Researchers and plugin builders** who want open code and scripting.',
          '**Not for Mac, AMD or Intel graphics users.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Output quality and speed.** Benchmark figures in the release notes are the project\'s own.',
          '**Linux binaries.** We found no official prebuilt Linux download.',
          '**Model licences.** The release notes state Apache-2.0 for Depth Anything 3 and AnyCalib; check the licences of the other weights before commercial use.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Modly](/power-local-llm/modly-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Key difference': 'Generates meshes from one image or a prompt, not splat scenes from footage',
          },
          {
            App: '[CozyClay](/power-local-llm/cozyclay-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            License: 'AGPL-3.0',
            'Key difference': '3D previsualization for planning shots, not reconstruction',
          },
          {
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'GPL 3.0',
            'Key difference': 'Node-based generation workflows, a different job',
          },
        ],
        note: 'These solve neighbouring problems; none was tested against LichtFeld Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I edit splats made with another tool?',
            a: 'Yes, the project says you can open PLY, SOG or SPZ files from other apps, delete or crop splats and export them.',
          },
          {
            q: 'Does it run on a Mac?',
            a: 'No Mac build or Apple GPU support is listed; the requirement is an NVIDIA card.',
          },
          {
            q: 'Do I need COLMAP?',
            a: 'Not for video input since 0.5.5, according to the release post; COLMAP datasets are still accepted.',
          },
          {
            q: 'Where can I report bugs?',
            a: 'On GitHub or Discord; paying members can also file reports through the portal, which publishes app reports as public GitHub issues.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LichtFeld Studio is an actively developed option for people with an NVIDIA card who want to train and clean up Gaussian splats locally. Decide first whether you will build from source or pay for the Windows binary, and check your GPU before either.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[lichtfeld.io](https://lichtfeld.io), the [0.5.5 release post](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) and the [editor guide](https://lichtfeld.io/gaussian-splat-editor/), read 25 December 2026.',
          '[GitHub repository](https://github.com/MrNeRF/LichtFeld-Studio) and [release 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[LichtFeld Portal](https://portal.lichtfeld.io/) with [terms](https://portal.lichtfeld.io/terms/) and [privacy policy](https://portal.lichtfeld.io/privacy/).',
          '[Wiki FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Modly Review](/power-local-llm/modly-review) — local image-to-3D generation.',
          '[CozyClay Review](/power-local-llm/cozyclay-review) — open-source 3D previs.',
          '[ComfyUI Review](/power-local-llm/comfyui-review) — node-based local generation.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LichtFeld Studio Review: NVIDIA Only, Paid Windows Build',
      description: 'LichtFeld Studio trains and edits Gaussian splats on your own NVIDIA GPU. Source is free, official Windows builds are paid. Requirements and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/lichtfeld-studio-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who train or edit 3D Gaussian Splatting scenes on their own NVIDIA hardware',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'LichtFeld Studio',
        },
        {
          '@type': 'Thing',
          name: '3D Gaussian Splatting',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'NVIDIA CUDA',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/lichtfeld-studio-review',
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
          name: 'LichtFeld Studio Review',
          item: 'https://www.promptquorum.com/power-local-llm/lichtfeld-studio-review',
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
    title: 'LichtFeld Studio Review: nur NVIDIA, Windows-Build kostet',
    seoTitle: 'LichtFeld Studio Review: nur NVIDIA, Windows-Build kostet',
    intro: '[LichtFeld Studio](https://lichtfeld.io) ist eine quelloffene Desktop-Anwendung für 3D Gaussian Splatting: Sie macht aus Fotos oder Videos 3D-Szenen und bearbeitet sie auf Ihrer eigenen NVIDIA-GPU. Dieses Review stützt sich auf die offizielle Website, das Download-Portal und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat LichtFeld Studio weder installiert noch getestet.',
    metaDescription: 'LichtFeld Studio trainiert und bearbeitet Gaussian Splats auf eigener NVIDIA-GPU. Der Code ist frei, offizielle Windows-Builds kosten. Voraussetzungen.',
    twitterDescription: 'LichtFeld Studio im Review: lokaler Arbeitsplatz für 3D Gaussian Splatting. NVIDIA-GPU nötig, freier Quellcode, kostenpflichtige Windows-Version.',
    audience: 'Fotografen, Forschende und 3D-Artists, die wissen wollen, welche Hardware LichtFeld Studio braucht, was kostenlos und was kostenpflichtig ist und welche KI-Modelle lokal laufen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LichtFeld Studio Review',
    targetKeywords: [
      'lichtfeld studio review',
      'lichtfeld studio download',
      'gaussian splatting software lokal',
      'lichtfeld studio voraussetzungen',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld Studio ist ein Arbeitsplatz, der Gaussian-Splat-Szenen auf dem eigenen Rechner trainiert, bearbeitet und exportiert.** **Nötig ist eine NVIDIA-Grafikkarte; der fertige Windows-Build ist kostenpflichtig, der Quellcode dagegen frei.**',
    quickAnswerTop: {
      de: {
        question: 'Ist LichtFeld Studio kostenlos?',
        answer: 'Der Quellcode steht frei unter GPLv3 und lässt sich unter Windows oder Linux selbst bauen. Die offiziellen fertigen Windows-Programme setzen ein kostenpflichtiges Portalkonto voraus; die Startseite nennt einen Preis ab $30.',
        bullets: [
          'AMD-, Intel- und GTX-10-Grafikkarten werden nicht unterstützt.',
          'Der bezahlte Build ist eine ZIP-Datei für Windows, die man entpackt und startet.',
          'Training und Bearbeitung laufen laut Projekt auf Ihrer GPU.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LichtFeld Studio?',
        anchor: 'what-is-lichtfeld-studio',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Projekt',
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
        label: 'Alternativen im Vergleich',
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
            text: 'LichtFeld Studio ist eine GPL-lizenzierte C++- und CUDA-Anwendung, die aus Fotos oder Videos 3D-Szenen als Gaussian Splats rekonstruiert und Splat-Dateien bearbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie filmen oder fotografieren einen Ort oder Gegenstand, das Programm bestimmt die Kamerapositionen und baut eine 3D-Szene, die Sie säubern, ansehen und exportieren können.',
          },
        ],
        items: [
          'Version: 0.5.5, veröffentlicht am 23. Dezember 2026; ein Hinweis auf ein veraltetes Projekt ist nicht nötig.',
          'Lokale Modelle: Depth Anything 3 für Tiefe, AnyCalib für unbekannte Objektive, SAM 2.1 für Videomasken und Objektsuche per Text.',
          'Preis: Quellcode kostenlos; offizielle Windows-Programme kostenpflichtig.',
          'Verkäufer: Die Portalbedingungen nennen ein Einzelunternehmen in Basel, Schweiz.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasiertes Review vom 25. Dezember 2026. PromptQuorum hat weder trainiert noch bearbeitet, Qualität und Tempo sind daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Grafikkarte prüfen:** NVIDIA mit Compute Capability 7.5 oder neuer und Treiber 570 oder neuer; der fertige Windows-Build braucht mindestens eine RTX-20-Karte.',
          '**Wofür man zahlt:** Laut [Portalbedingungen](https://portal.lichtfeld.io/terms/) werden Zahlungen für freigeschalteten Zugang nicht erstattet, soweit zwingendes Recht nichts anderes vorsieht.',
          '**Umstieg von 0.5.4:** Die [Versionshinweise](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) warnen, dass sich Trainingsergebnisse ändern und beim ersten Gebrauch neue Modelle geladen werden.',
          '**Wann eine Alternative passt:** [Modly](/de/power-local-llm/modly-review), wenn Sie ein 3D-Mesh aus einem Bild oder Textprompt statt einer aufgenommenen Szene wollen.',
          '**Was diese Seite ergänzt:** die Trennung zwischen frei und bezahlt, die GPU-Grenzen und die Modell-Downloads an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'Was ist LichtFeld Studio?',
        content: [
          '**LichtFeld Studio vereint Training, Echtzeit-Viewer, Splat-Editor und Export in einem nativen Programm.** Es trainiert aus COLMAP-Datensätzen, Video, 360°-Material und Tersus-LiDAR-Aufnahmen und öffnet Splat-Dateien anderer Werkzeuge.',
          'Gaussian Splatting stellt eine Szene als viele kleine farbige 3D-Flecken dar; das Training passt sie auf der GPU an Ihre Bilder an.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Offizielle Windows-Programme gibt es über das kostenpflichtige Portal; alle anderen bauen aus dem Quellcode.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Website',
            Bezugsweg: '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            Option: 'Windows-Programm (bezahlt)',
            Bezugsweg: '[LichtFeld Portal](https://portal.lichtfeld.io/), laut Startseite ab $30; ZIP ohne Installer',
          },
          {
            Option: 'Quellcode (kostenlos)',
            Bezugsweg: '[GitHub-Repository](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3',
          },
          {
            Option: 'Bauanleitung',
            Bezugsweg: '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            Option: 'Datenschutzerklärung (Portal)',
            Bezugsweg: '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'Laut Projekt werden keine Programme über GitHub Releases verteilt; die dort liegenden Modelldateien sind Downloads für die App. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Eine aktuelle NVIDIA-Karte ist die eine feste Bedingung.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'GPU',
            'Angaben der Quellen': 'Für den Eigenbau NVIDIA GTX 16, RTX 20 oder neuer; für den fertigen Build RTX 20 oder neuer',
          },
          {
            Punkt: 'Treiber',
            'Angaben der Quellen': 'NVIDIA 570 oder neuer (CUDA 12.8 oder neuer)',
          },
          {
            Punkt: 'Videospeicher',
            'Angaben der Quellen': 'Kein festes Minimum; die Startseite empfiehlt 8 GB oder mehr',
          },
          {
            Punkt: 'System',
            'Angaben der Quellen': 'Windows und Linux',
          },
          {
            Punkt: 'Eigenbau',
            'Angaben der Quellen': 'CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ oder Visual Studio 2022',
          },
        ],
        note: 'Laut Wiki-FAQ werden mehrere GPUs nicht unterstützt; sehr langsames Training bedeute meist, dass der Videospeicher voll ist.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        items: [
          '**Vom Video zur Szene.** Version 0.5.5 bringt Kameraverfolgung aus Videos, COLMAP ist dafür nicht mehr nötig.',
          '**Splat-Editor.** Acht Auswahlwerkzeuge, Entfernen von Floatern, Zuschneiden und Ausrichten, mit Rückgängig.',
          '**Masken.** Personen oder Objekte lassen sich durch einen Clip maskieren, auch per Texteingabe.',
          '**Formate.** Import und Export von PLY, SOG, SPZ, GLB, USD und weiteren, dazu ein eigenständiger HTML-Viewer.',
          '**Automatisierung.** Über Python-Plugins und einen MCP-Server steuern Skripte oder KI-Agenten die App.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Rekonstruktion läuft laut Projekt auf Ihrer eigenen GPU.** Modellgewichte wie Depth Anything 3 werden beim ersten Gebrauch geladen und per Prüfsumme kontrolliert.',
          'Optionale Uploads, etwa in die Online-Galerie oder zu SuperSplat, übertragen fertige Szenen an diese Dienste. Das Portal verarbeitet laut Datenschutzerklärung Konto-, Zahlungs- und Downloaddaten einschließlich IP-Adressen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat keine Aussage zu Telemetrie in der Desktop-App gefunden und den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Besitzer von NVIDIA-Karten,** die Orte oder Objekte aufnehmen und ein Werkzeug vom Material bis zum Export wollen.',
          '**Forschende und Plugin-Entwickler,** die offenen Code und Skripting möchten.',
          '**Nicht für Mac-, AMD- oder Intel-Grafik.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Ergebnisqualität und Tempo.** Die Benchmarkwerte in den Versionshinweisen stammen vom Projekt selbst.',
          '**Linux-Programme.** Einen offiziellen fertigen Linux-Download haben wir nicht gefunden.',
          '**Modelllizenzen.** Die Versionshinweise nennen Apache-2.0 für Depth Anything 3 und AnyCalib; prüfen Sie vor kommerzieller Nutzung die Lizenzen der übrigen Gewichte.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[Modly](/de/power-local-llm/modly-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wesentlicher Unterschied': 'Erzeugt Meshes aus einem Bild oder Prompt, keine Splat-Szenen aus Aufnahmen',
          },
          {
            App: '[CozyClay](/de/power-local-llm/cozyclay-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            Lizenz: 'AGPL-3.0',
            'Wesentlicher Unterschied': '3D-Previsualisierung zur Einstellungsplanung, keine Rekonstruktion',
          },
          {
            App: '[ComfyUI](/de/power-local-llm/comfyui-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'GPL 3.0',
            'Wesentlicher Unterschied': 'Knotenbasierte Generierungs-Workflows, eine andere Aufgabe',
          },
        ],
        note: 'Diese Programme lösen benachbarte Aufgaben; keines wurde gegen LichtFeld Studio getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich Splats aus anderen Programmen bearbeiten?',
            a: 'Ja, laut Projekt lassen sich PLY-, SOG- oder SPZ-Dateien anderer Apps öffnen, bereinigen, zuschneiden und exportieren.',
          },
          {
            q: 'Läuft es auf dem Mac?',
            a: 'Ein Mac-Build oder Unterstützung für Apple-GPUs wird nicht genannt; gefordert ist eine NVIDIA-Karte.',
          },
          {
            q: 'Brauche ich COLMAP?',
            a: 'Für Videoeingaben laut Release-Beitrag seit 0.5.5 nicht mehr; COLMAP-Datensätze werden weiterhin angenommen.',
          },
          {
            q: 'Wo melde ich Fehler?',
            a: 'Auf GitHub oder Discord; zahlende Mitglieder auch über das Portal, das App-Meldungen als öffentliche GitHub-Issues veröffentlicht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LichtFeld Studio ist eine aktiv entwickelte Option für alle mit NVIDIA-Karte, die Gaussian Splats lokal trainieren und säubern wollen. Entscheiden Sie zuerst, ob Sie selbst bauen oder für das Windows-Programm zahlen, und prüfen Sie in beiden Fällen Ihre GPU.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[lichtfeld.io](https://lichtfeld.io), der [Beitrag zu 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) und die [Editor-Anleitung](https://lichtfeld.io/gaussian-splat-editor/), gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/MrNeRF/LichtFeld-Studio) und [Release 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[LichtFeld Portal](https://portal.lichtfeld.io/) mit [Bedingungen](https://portal.lichtfeld.io/terms/) und [Datenschutzerklärung](https://portal.lichtfeld.io/privacy/).',
          '[Wiki-FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Modly Review](/de/power-local-llm/modly-review) — lokale Bild-zu-3D-Erzeugung.',
          '[CozyClay Review](/de/power-local-llm/cozyclay-review) — quelloffene 3D-Previs.',
          '[ComfyUI Review](/de/power-local-llm/comfyui-review) — knotenbasierte lokale Generierung.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'LichtFeld Studio : NVIDIA seulement, build Windows payant',
    seoTitle: 'LichtFeld Studio : NVIDIA seulement, build Windows payant',
    intro: '[LichtFeld Studio](https://lichtfeld.io) est une application de bureau open source pour le 3D Gaussian Splatting : elle transforme photos ou vidéos en scènes 3D et les retouche sur votre propre GPU NVIDIA. Cet avis s’appuie sur le site officiel, le portail de téléchargement et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LichtFeld Studio.',
    metaDescription: 'LichtFeld Studio entraîne et retouche des Gaussian splats sur votre GPU NVIDIA. Code gratuit, binaires Windows officiels payants. Prérequis et limites.',
    twitterDescription: 'Avis sur LichtFeld Studio : atelier local de 3D Gaussian Splatting. GPU NVIDIA requis, code source libre, binaires Windows payants.',
    audience: 'Photographes, chercheurs et artistes 3D qui veulent connaître le matériel requis, ce qui est gratuit ou payant et quels modèles d’IA tournent en local.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis LichtFeld Studio',
    targetKeywords: [
      'lichtfeld studio avis',
      'lichtfeld studio télécharger',
      'logiciel gaussian splatting local',
      'lichtfeld studio configuration',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld Studio est un atelier qui entraîne, retouche et exporte des scènes en Gaussian splats sur votre ordinateur.** **Il faut une carte graphique NVIDIA ; le build Windows prêt à l’emploi est payant, le code source gratuit.**',
    quickAnswerTop: {
      fr: {
        question: 'LichtFeld Studio est-il gratuit ?',
        answer: 'Le code source est libre sous GPLv3 et se compile sous Windows ou Linux. Les binaires Windows officiels exigent un compte payant sur le portail ; la page d’accueil affiche un prix à partir de $30.',
        bullets: [
          'Les cartes AMD, Intel et GTX 10 ne sont pas prises en charge.',
          'La version payante est une archive zip Windows à décompresser puis lancer.',
          'L’entraînement et la retouche s’exécutent sur votre GPU, selon le projet.',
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
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que LichtFeld Studio ?',
        anchor: 'what-is-lichtfeld-studio',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions décrites par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'LichtFeld Studio est une application C++ et CUDA sous GPL qui reconstruit des scènes 3D en Gaussian splats à partir de photos ou vidéos et édite les fichiers splat.',
          },
          {
            type: 'plain-terms',
            text: 'Vous filmez ou photographiez un lieu ou un objet, le programme retrouve les positions de la caméra et construit une scène 3D à nettoyer, visualiser et exporter.',
          },
        ],
        items: [
          'Version : 0.5.5, publiée le 23 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.',
          'Modèles locaux : Depth Anything 3 pour la profondeur, AnyCalib pour les objectifs inconnus, SAM 2.1 pour les masques vidéo et la recherche d’objets par texte.',
          'Prix : code source gratuit ; binaires Windows officiels payants.',
          'Vendeur : les conditions du portail désignent une entreprise individuelle à Bâle, en Suisse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur les sources, daté du 25 décembre 2026. PromptQuorum n’a ni entraîné ni retouché de scène : qualité et vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Vérifiez la carte graphique :** NVIDIA avec capacité de calcul 7.5 ou plus et pilote 570 ou plus ; le build Windows prêt à l’emploi exige une RTX 20 ou plus récente.',
          '**Ce que vous payez :** les [conditions du portail](https://portal.lichtfeld.io/terms/) indiquent que les paiements pour un accès activé ne sont pas remboursés, sauf obligation légale impérative.',
          '**Passage depuis 0.5.4 :** les [notes de version](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) préviennent que les résultats d’entraînement changent et que de nouveaux modèles sont téléchargés à la première utilisation.',
          '**Quand préférer une alternative :** [Modly](/fr/power-local-llm/modly-review) pour un maillage 3D à partir d’une image ou d’un texte plutôt qu’une scène capturée.',
          '**Ce que cette page ajoute :** la séparation gratuit ou payant, les limites GPU et les téléchargements de modèles au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'Qu’est-ce que LichtFeld Studio ?',
        content: [
          '**LichtFeld Studio réunit entraînement, visionneuse temps réel, éditeur de splats et export dans un programme natif.** Il apprend à partir de jeux COLMAP, de vidéos, d’images 360° et de captures LiDAR Tersus, et ouvre les splats produits par d’autres outils.',
          'Le Gaussian Splatting représente une scène par une multitude de petites taches 3D colorées que l’entraînement ajuste sur vos images avec le GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Les binaires Windows officiels passent par le portail payant ; les autres compilent le code.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            Option: 'Binaire Windows (payant)',
            'Comment l’obtenir': '[Portail LichtFeld](https://portal.lichtfeld.io/), à partir de $30 selon la page d’accueil ; zip sans installeur',
          },
          {
            Option: 'Code source (gratuit)',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3',
          },
          {
            Option: 'Compilation',
            'Comment l’obtenir': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            Option: 'Confidentialité (portail)',
            'Comment l’obtenir': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'Selon le projet, les binaires ne sont pas publiés sur GitHub Releases ; les fichiers de modèles qui s’y trouvent sont destinés à l’application. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Une carte NVIDIA récente est la seule condition ferme.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'GPU',
            'Ce que disent les sources': 'NVIDIA GTX 16, RTX 20 ou plus pour la compilation ; RTX 20 ou plus pour le binaire',
          },
          {
            'Élément': 'Pilote',
            'Ce que disent les sources': 'NVIDIA 570 ou plus (CUDA 12.8 ou plus)',
          },
          {
            'Élément': 'Mémoire vidéo',
            'Ce que disent les sources': 'Pas de minimum fixe ; 8 Go ou plus recommandés sur la page d’accueil',
          },
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'Windows et Linux',
          },
          {
            'Élément': 'Compilation',
            'Ce que disent les sources': 'CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ ou Visual Studio 2022',
          },
        ],
        note: 'La FAQ du wiki indique que le multi-GPU n’est pas pris en charge et qu’un entraînement très lent signale en général une mémoire vidéo saturée.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par le projet',
        items: [
          '**De la vidéo à la scène.** La 0.5.5 ajoute le suivi de caméra depuis une vidéo, sans COLMAP pour ce parcours.',
          '**Éditeur de splats.** Huit outils de sélection, suppression des artefacts flottants, recadrage et alignement, avec annulation.',
          '**Masques.** Personnes ou objets masqués sur toute une séquence, y compris à partir d’une description tapée.',
          '**Formats.** Import et export PLY, SOG, SPZ, GLB, USD et autres, plus une visionneuse HTML autonome.',
          '**Automatisation.** Plugins Python et serveur MCP permettent à des scripts ou agents d’IA de piloter l’application.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La reconstruction s’exécute sur votre GPU, selon le projet.** Les poids de modèles comme Depth Anything 3 sont téléchargés à la première utilisation et vérifiés par empreinte.',
          'Les envois facultatifs, vers la galerie en ligne ou SuperSplat par exemple, transmettent les scènes finies à ces services. Le portail traite des données de compte, de paiement et de téléchargement, dont les adresses IP, d’après sa politique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a trouvé aucune mention de télémétrie pour l’application de bureau et n’a pas inspecté son trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les possesseurs de cartes NVIDIA** qui capturent des lieux ou objets et veulent un outil de la prise de vue à l’export.',
          '**Chercheurs et auteurs de plugins** qui veulent du code ouvert et des scripts.',
          '**Pas pour les utilisateurs de Mac ou de graphiques AMD ou Intel.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Les chiffres des notes de version viennent du projet lui-même.',
          '**Binaires Linux.** Nous n’avons trouvé aucun téléchargement Linux officiel prêt à l’emploi.',
          '**Licences des modèles.** Les notes indiquent Apache-2.0 pour Depth Anything 3 et AnyCalib ; vérifiez les autres poids avant tout usage commercial.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Modly](/fr/power-local-llm/modly-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'Différence principale': 'Génère des maillages depuis une image ou un texte, pas des scènes à partir de prises de vue',
          },
          {
            Application: '[CozyClay](/fr/power-local-llm/cozyclay-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Prévisualisation 3D pour préparer des plans, pas de reconstruction',
          },
          {
            Application: '[ComfyUI](/fr/power-local-llm/comfyui-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'GPL 3.0',
            'Différence principale': 'Flux de génération par nœuds, un autre usage',
          },
        ],
        note: 'Ces outils traitent des besoins voisins ; aucun n’a été testé face à LichtFeld Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je retoucher des splats créés ailleurs ?',
            a: 'Oui, selon le projet : on ouvre des fichiers PLY, SOG ou SPZ d’autres applications, on les nettoie puis on les exporte.',
          },
          {
            q: 'Fonctionne-t-il sur Mac ?',
            a: 'Aucun build Mac ni prise en charge des GPU Apple n’est mentionné ; une carte NVIDIA est requise.',
          },
          {
            q: 'Faut-il COLMAP ?',
            a: 'Plus pour la vidéo depuis la 0.5.5 d’après le billet de version ; les jeux COLMAP restent acceptés.',
          },
          {
            q: 'Où signaler un bug ?',
            a: 'Sur GitHub ou Discord ; les membres payants peuvent aussi passer par le portail, qui publie les rapports sur l’application en tickets GitHub publics.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LichtFeld Studio est une option en développement actif pour qui possède une carte NVIDIA et veut entraîner et nettoyer des Gaussian splats en local. Décidez d’abord entre compiler et payer le binaire Windows, et vérifiez votre GPU dans les deux cas.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[lichtfeld.io](https://lichtfeld.io), le [billet 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) et le [guide de l’éditeur](https://lichtfeld.io/gaussian-splat-editor/), lus le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/MrNeRF/LichtFeld-Studio) et [version 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[Portail LichtFeld](https://portal.lichtfeld.io/), ses [conditions](https://portal.lichtfeld.io/terms/) et sa [politique de confidentialité](https://portal.lichtfeld.io/privacy/).',
          '[FAQ du wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Modly](/fr/power-local-llm/modly-review) — génération image vers 3D en local.',
          '[Avis sur CozyClay](/fr/power-local-llm/cozyclay-review) — prévisualisation 3D open source.',
          '[Avis sur ComfyUI](/fr/power-local-llm/comfyui-review) — génération locale par nœuds.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'LichtFeld Studio Review: solo NVIDIA, binario de pago',
    seoTitle: 'LichtFeld Studio Review: solo NVIDIA, binario de pago',
    intro: '[LichtFeld Studio](https://lichtfeld.io) es una aplicación de escritorio de código abierto para 3D Gaussian Splatting: convierte fotos o vídeo en escenas 3D y las edita en tu propia GPU NVIDIA. Este análisis se basa en la web oficial, el portal de descarga y el repositorio de GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LichtFeld Studio.',
    metaDescription: 'LichtFeld Studio entrena y edita Gaussian splats en tu GPU NVIDIA. El código es gratis y los binarios oficiales de Windows son de pago. Requisitos.',
    twitterDescription: 'Análisis de LichtFeld Studio: estación local de 3D Gaussian Splatting. Requiere GPU NVIDIA, código libre y binarios de Windows de pago.',
    audience: 'Fotógrafos, investigadores y artistas 3D que quieren saber qué hardware exige, qué es gratis y qué se paga y qué modelos de IA se ejecutan en local.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis LichtFeld Studio',
    targetKeywords: [
      'lichtfeld studio opiniones',
      'lichtfeld studio descargar',
      'software gaussian splatting local',
      'lichtfeld studio requisitos',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld Studio es una estación de trabajo que entrena, edita y exporta escenas de Gaussian splats en tu propio ordenador.** **Necesita una tarjeta NVIDIA; la versión de Windows lista para usar es de pago y el código fuente es gratuito.**',
    quickAnswerTop: {
      es: {
        question: '¿LichtFeld Studio es gratis?',
        answer: 'El código fuente es libre bajo GPLv3 y puedes compilarlo en Windows o Linux. Los binarios oficiales de Windows requieren una cuenta de pago en el portal; la portada muestra un precio desde $30.',
        bullets: [
          'No admite gráficas AMD, Intel ni GTX 10.',
          'La versión de pago es un zip para Windows que se descomprime y se ejecuta.',
          'El entrenamiento y la edición se hacen en tu GPU, según el proyecto.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es LichtFeld Studio?',
        anchor: 'what-is-lichtfeld-studio',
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
        label: 'Funciones que describe el proyecto',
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
        label: 'Alternativas',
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
            text: 'LichtFeld Studio es una aplicación en C++ y CUDA con licencia GPL que reconstruye escenas 3D como Gaussian splats a partir de fotos o vídeo y edita archivos splat.',
          },
          {
            type: 'plain-terms',
            text: 'Grabas o fotografías un lugar u objeto, el programa calcula dónde estaba la cámara y crea una escena 3D que puedes limpiar, ver y exportar.',
          },
        ],
        items: [
          'Versión: 0.5.5, publicada el 23 de diciembre de 2026, así que no procede aviso de proyecto abandonado.',
          'Modelos locales: Depth Anything 3 para profundidad, AnyCalib para objetivos desconocidos y SAM 2.1 para máscaras de vídeo y búsqueda de objetos por texto.',
          'Precio: código gratuito; binarios oficiales de Windows de pago.',
          'Vendedor: las condiciones del portal señalan una empresa unipersonal en Basilea, Suiza.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes del 25 de diciembre de 2026. PromptQuorum no ha entrenado ni editado escenas, por lo que no valora calidad ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Revisa la gráfica:** NVIDIA con capacidad de cómputo 7.5 o superior y controlador 570 o superior; el binario de Windows exige una RTX 20 o posterior.',
          '**Qué pagas:** las [condiciones del portal](https://portal.lichtfeld.io/terms/) indican que los pagos por acceso activado no son reembolsables salvo que la ley obligue a otra cosa.',
          '**Al venir de 0.5.4:** las [notas de la versión](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) avisan de que cambian los resultados de entrenamiento y de que se descargan modelos nuevos en el primer uso.',
          '**Cuándo conviene otra opción:** [Modly](/es/power-local-llm/modly-review) si quieres una malla 3D a partir de una imagen o un texto en vez de una escena capturada.',
          '**Qué aporta esta página:** lo gratuito frente a lo de pago, los límites de GPU y las descargas de modelos en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: '¿Qué es LichtFeld Studio?',
        content: [
          '**LichtFeld Studio reúne entrenamiento, visor en tiempo real, editor de splats y exportación en un programa nativo.** Entrena con conjuntos COLMAP, vídeo, material 360° y capturas LiDAR de Tersus, y abre splats creados con otras herramientas.',
          'El Gaussian Splatting representa una escena con muchas pequeñas manchas 3D de color que el entrenamiento ajusta a tus imágenes usando la GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los binarios oficiales de Windows salen del portal de pago; el resto compila el código.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            Opción: 'Binario de Windows (de pago)',
            'Cómo conseguirlo': '[Portal LichtFeld](https://portal.lichtfeld.io/), desde $30 según la portada; un zip sin instalador',
          },
          {
            Opción: 'Código fuente (gratis)',
            'Cómo conseguirlo': '[Repositorio de GitHub](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3',
          },
          {
            Opción: 'Compilación',
            'Cómo conseguirlo': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            Opción: 'Privacidad (portal)',
            'Cómo conseguirlo': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'Según el proyecto, no publica binarios en GitHub Releases; los archivos de modelos que hay allí son descargas para la aplicación. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Una tarjeta NVIDIA reciente es la condición imprescindible.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'GPU',
            'Qué dicen las fuentes': 'NVIDIA GTX 16, RTX 20 o posterior para compilar; RTX 20 o posterior para el binario',
          },
          {
            Elemento: 'Controlador',
            'Qué dicen las fuentes': 'NVIDIA 570 o superior (CUDA 12.8 o superior)',
          },
          {
            Elemento: 'Memoria de vídeo',
            'Qué dicen las fuentes': 'Sin mínimo fijo; la portada recomienda 8 GB o más',
          },
          {
            Elemento: 'Sistema',
            'Qué dicen las fuentes': 'Windows y Linux',
          },
          {
            Elemento: 'Compilación',
            'Qué dicen las fuentes': 'CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ o Visual Studio 2022',
          },
        ],
        note: 'Las preguntas frecuentes de la wiki dicen que no admite varias GPU y que un entrenamiento muy lento suele indicar memoria de vídeo llena.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que describe el proyecto',
        items: [
          '**Del vídeo a la escena.** La 0.5.5 añade seguimiento de cámara desde vídeo, sin necesitar COLMAP en ese recorrido.',
          '**Editor de splats.** Ocho herramientas de selección, limpieza de elementos flotantes, recorte y alineación, con deshacer.',
          '**Máscaras.** Personas u objetos enmascarados a lo largo de un clip, también escribiendo qué buscar.',
          '**Formatos.** Importa y exporta PLY, SOG, SPZ, GLB, USD y más, además de un visor HTML independiente.',
          '**Automatización.** Plugins en Python y un servidor MCP permiten que scripts o agentes de IA controlen la aplicación.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La reconstrucción se ejecuta en tu GPU, según el proyecto.** Los pesos de modelos como Depth Anything 3 se descargan en el primer uso y se comprueban con un hash.',
          'Las subidas opcionales, por ejemplo a la galería en línea o a SuperSplat, envían las escenas terminadas a esos servicios. Según su política, el portal trata datos de cuenta, pago y descarga, incluidas direcciones IP.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no encontró ninguna declaración sobre telemetría en la app de escritorio ni inspeccionó su tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen una NVIDIA,** capturan lugares u objetos y quieren una herramienta desde el material hasta la exportación.',
          '**Investigadores y creadores de plugins** que buscan código abierto y scripts.',
          '**No es para usuarios de Mac ni de gráficas AMD o Intel.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** Las cifras de las notas de versión son del propio proyecto.',
          '**Binarios para Linux.** No encontramos una descarga oficial ya compilada.',
          '**Licencias de los modelos.** Las notas citan Apache-2.0 para Depth Anything 3 y AnyCalib; revisa los demás pesos antes de un uso comercial.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Modly](/es/power-local-llm/modly-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Diferencia principal': 'Genera mallas desde una imagen o un texto, no escenas a partir de grabaciones',
          },
          {
            App: '[CozyClay](/es/power-local-llm/cozyclay-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            Licencia: 'AGPL-3.0',
            'Diferencia principal': 'Previsualización 3D para planear tomas, no reconstrucción',
          },
          {
            App: '[ComfyUI](/es/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'GPL 3.0',
            'Diferencia principal': 'Flujos de generación por nodos, otra tarea',
          },
        ],
        note: 'Resuelven necesidades cercanas; ninguna se probó frente a LichtFeld Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo editar splats hechos con otra herramienta?',
            a: 'Sí, según el proyecto: se abren archivos PLY, SOG o SPZ de otras apps, se limpian y se exportan.',
          },
          {
            q: '¿Funciona en Mac?',
            a: 'No se menciona versión para Mac ni soporte de GPU Apple; se exige una tarjeta NVIDIA.',
          },
          {
            q: '¿Necesito COLMAP?',
            a: 'Para vídeo ya no desde la 0.5.5, según la nota de lanzamiento; los conjuntos COLMAP se siguen aceptando.',
          },
          {
            q: '¿Dónde informo de errores?',
            a: 'En GitHub o Discord; los miembros de pago también pueden usar el portal, que publica los informes de la app como incidencias públicas en GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LichtFeld Studio es una opción en desarrollo activo para quien tiene una NVIDIA y quiere entrenar y limpiar Gaussian splats en local. Decide primero si compilarás o pagarás el binario de Windows y comprueba tu GPU en cualquier caso.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[lichtfeld.io](https://lichtfeld.io), la [nota de la 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) y la [guía del editor](https://lichtfeld.io/gaussian-splat-editor/), consultadas el 25 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/MrNeRF/LichtFeld-Studio) y [versión 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[Portal LichtFeld](https://portal.lichtfeld.io/) con sus [condiciones](https://portal.lichtfeld.io/terms/) y [política de privacidad](https://portal.lichtfeld.io/privacy/).',
          '[Preguntas frecuentes de la wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Modly](/es/power-local-llm/modly-review) — generación de imagen a 3D en local.',
          '[Análisis de CozyClay](/es/power-local-llm/cozyclay-review) — previsualización 3D de código abierto.',
          '[Análisis de ComfyUI](/es/power-local-llm/comfyui-review) — generación local por nodos.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'LichtFeld Studio: só NVIDIA e versão Windows é paga',
    seoTitle: 'LichtFeld Studio: só NVIDIA e versão Windows é paga',
    intro: '[LichtFeld Studio](https://lichtfeld.io) é um aplicativo de desktop de código aberto para 3D Gaussian Splatting: transforma fotos ou vídeo em cenas 3D e as edita na sua própria GPU NVIDIA. Esta análise se baseia no site oficial, no portal de download e no repositório do GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o LichtFeld Studio.',
    metaDescription: 'O LichtFeld Studio treina e edita Gaussian splats na sua GPU NVIDIA. O código é gratuito e os binários oficiais para Windows são pagos. Requisitos.',
    twitterDescription: 'Análise do LichtFeld Studio: estação local de 3D Gaussian Splatting. Exige GPU NVIDIA, código livre e binários pagos para Windows.',
    audience: 'Fotógrafos, pesquisadores e artistas 3D que querem saber o hardware exigido, o que é gratuito ou pago e quais modelos de IA rodam localmente.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise LichtFeld Studio',
    targetKeywords: [
      'lichtfeld studio análise',
      'lichtfeld studio baixar',
      'software gaussian splatting local',
      'lichtfeld studio requisitos',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**O LichtFeld Studio é uma estação que treina, edita e exporta cenas em Gaussian splats no seu computador.** **Ele exige placa de vídeo NVIDIA; a versão pronta para Windows é paga e o código-fonte é gratuito.**',
    quickAnswerTop: {
      pt: {
        question: 'O LichtFeld Studio é gratuito?',
        answer: 'O código-fonte é livre sob GPLv3 e pode ser compilado no Windows ou no Linux. Os binários oficiais para Windows exigem conta paga no portal; a página inicial mostra preço a partir de US$ 30.',
        bullets: [
          'Placas AMD, Intel e GTX 10 não são suportadas.',
          'A versão paga é um zip para Windows: descompacte e execute.',
          'Treino e edição rodam na sua GPU, segundo o projeto.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o LichtFeld Studio?',
        anchor: 'what-is-lichtfeld-studio',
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
        label: 'Recursos descritos pelo projeto',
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
        label: 'O que não pudemos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'O LichtFeld Studio é um aplicativo em C++ e CUDA sob GPL que reconstrói cenas 3D como Gaussian splats a partir de fotos ou vídeo e edita arquivos splat.',
          },
          {
            type: 'plain-terms',
            text: 'Você filma ou fotografa um lugar ou objeto, o programa descobre onde a câmera estava e monta uma cena 3D que dá para limpar, ver e exportar.',
          },
        ],
        items: [
          'Versão: 0.5.5, lançada em 23 de dezembro de 2026, portanto não cabe aviso de projeto parado.',
          'Modelos locais: Depth Anything 3 para profundidade, AnyCalib para lentes desconhecidas e SAM 2.1 para máscaras de vídeo e busca de objetos por texto.',
          'Preço: código gratuito; binários oficiais para Windows pagos.',
          'Vendedor: os termos do portal indicam uma empresa individual em Basileia, na Suíça.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, de 25 de dezembro de 2026. O PromptQuorum não treinou nem editou cenas, por isso não avalia qualidade nem velocidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Confira a placa de vídeo:** NVIDIA com capacidade de computação 7.5 ou mais e driver 570 ou mais; o binário para Windows exige RTX 20 ou mais nova.',
          '**O que você paga:** os [termos do portal](https://portal.lichtfeld.io/terms/) dizem que pagamentos por acesso ativado não são reembolsáveis, salvo quando a lei obriga.',
          '**Vindo da 0.5.4:** as [notas da versão](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) avisam que os resultados de treino mudam e que novos modelos são baixados no primeiro uso.',
          '**Quando outra opção serve melhor:** [Modly](/pt/power-local-llm/modly-review) para gerar uma malha 3D de uma imagem ou texto em vez de capturar uma cena.',
          '**O que esta página acrescenta:** o que é grátis ou pago, os limites de GPU e os downloads de modelos num só lugar.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'O que é o LichtFeld Studio?',
        content: [
          '**O LichtFeld Studio junta treino, visualizador em tempo real, editor de splats e exportação num programa nativo.** Ele treina com conjuntos COLMAP, vídeo, material 360° e capturas LiDAR da Tersus, e abre splats feitos em outras ferramentas.',
          'O Gaussian Splatting representa uma cena com muitas pequenas manchas 3D coloridas que o treino ajusta às suas imagens usando a GPU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os binários oficiais para Windows vêm do portal pago; os demais compilam o código.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site',
            'Como obter': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            Opção: 'Binário Windows (pago)',
            'Como obter': '[Portal LichtFeld](https://portal.lichtfeld.io/), a partir de US$ 30 segundo a página inicial; zip sem instalador',
          },
          {
            Opção: 'Código-fonte (grátis)',
            'Como obter': '[Repositório no GitHub](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3',
          },
          {
            Opção: 'Compilação',
            'Como obter': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            Opção: 'Privacidade (portal)',
            'Como obter': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'Segundo o projeto, não há binários no GitHub Releases; os arquivos de modelos lá são downloads para o aplicativo. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Uma placa NVIDIA recente é a condição obrigatória.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'GPU',
            'O que dizem as fontes': 'NVIDIA GTX 16, RTX 20 ou mais nova para compilar; RTX 20 ou mais nova para o binário',
          },
          {
            Item: 'Driver',
            'O que dizem as fontes': 'NVIDIA 570 ou superior (CUDA 12.8 ou superior)',
          },
          {
            Item: 'Memória de vídeo',
            'O que dizem as fontes': 'Sem mínimo fixo; a página inicial recomenda 8 GB ou mais',
          },
          {
            Item: 'Sistema',
            'O que dizem as fontes': 'Windows e Linux',
          },
          {
            Item: 'Compilação',
            'O que dizem as fontes': 'CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ ou Visual Studio 2022',
          },
        ],
        note: 'O FAQ da wiki diz que várias GPUs não são suportadas e que treino muito lento costuma indicar memória de vídeo cheia.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos descritos pelo projeto',
        items: [
          '**Do vídeo à cena.** A 0.5.5 adiciona rastreamento de câmera a partir de vídeo, sem precisar de COLMAP nesse caminho.',
          '**Editor de splats.** Oito ferramentas de seleção, limpeza de artefatos flutuantes, recorte e alinhamento, com desfazer.',
          '**Máscaras.** Pessoas ou objetos mascarados ao longo de um clipe, também digitando o que procurar.',
          '**Formatos.** Importa e exporta PLY, SOG, SPZ, GLB, USD e outros, além de um visualizador HTML independente.',
          '**Automação.** Plugins Python e um servidor MCP permitem que scripts ou agentes de IA controlem o app.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A reconstrução roda na sua GPU, segundo o projeto.** Pesos de modelos como o Depth Anything 3 são baixados no primeiro uso e conferidos por hash.',
          'Envios opcionais, por exemplo para a galeria on-line ou o SuperSplat, mandam as cenas prontas para esses serviços. Segundo a política, o portal trata dados de conta, pagamento e download, inclusive endereços IP.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não encontrou declaração sobre telemetria no app de desktop e não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Donos de placas NVIDIA** que capturam lugares ou objetos e querem uma ferramenta do material à exportação.',
          '**Pesquisadores e autores de plugins** que querem código aberto e scripts.',
          '**Não é para usuários de Mac ou de gráficos AMD ou Intel.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não pudemos verificar',
        items: [
          '**Qualidade e velocidade.** Os números das notas de versão são do próprio projeto.',
          '**Binários para Linux.** Não encontramos download oficial já compilado.',
          '**Licenças dos modelos.** As notas citam Apache-2.0 para Depth Anything 3 e AnyCalib; confira os demais pesos antes de uso comercial.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Modly](/pt/power-local-llm/modly-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'MIT',
            'Principal diferença': 'Gera malhas de uma imagem ou texto, não cenas a partir de filmagens',
          },
          {
            App: '[CozyClay](/pt/power-local-llm/cozyclay-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            Licença: 'AGPL-3.0',
            'Principal diferença': 'Pré-visualização 3D para planejar tomadas, sem reconstrução',
          },
          {
            App: '[ComfyUI](/pt/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'GPL 3.0',
            'Principal diferença': 'Fluxos de geração por nós, outra tarefa',
          },
        ],
        note: 'Resolvem necessidades vizinhas; nenhuma foi testada contra o LichtFeld Studio.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso editar splats feitos em outra ferramenta?',
            a: 'Sim, segundo o projeto: abra arquivos PLY, SOG ou SPZ de outros apps, limpe e exporte.',
          },
          {
            q: 'Roda no Mac?',
            a: 'Não há versão para Mac nem suporte a GPU Apple citado; é exigida uma placa NVIDIA.',
          },
          {
            q: 'Preciso do COLMAP?',
            a: 'Para vídeo não mais desde a 0.5.5, segundo o anúncio; conjuntos COLMAP continuam aceitos.',
          },
          {
            q: 'Onde relato erros?',
            a: 'No GitHub ou Discord; membros pagantes também podem usar o portal, que publica relatos do app como issues públicas no GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O LichtFeld Studio é uma opção em desenvolvimento ativo para quem tem placa NVIDIA e quer treinar e limpar Gaussian splats localmente. Decida primeiro se vai compilar ou pagar pelo binário de Windows e confira sua GPU nos dois casos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[lichtfeld.io](https://lichtfeld.io), o [anúncio da 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) e o [guia do editor](https://lichtfeld.io/gaussian-splat-editor/), lidos em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/MrNeRF/LichtFeld-Studio) e [versão 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[Portal LichtFeld](https://portal.lichtfeld.io/) com [termos](https://portal.lichtfeld.io/terms/) e [política de privacidade](https://portal.lichtfeld.io/privacy/).',
          '[FAQ da wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Modly](/pt/power-local-llm/modly-review) — geração local de imagem para 3D.',
          '[Análise do CozyClay](/pt/power-local-llm/cozyclay-review) — pré-visualização 3D de código aberto.',
          '[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — geração local por nós.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'LichtFeld Studio：NVIDIA専用、Windows版は有料',
    seoTitle: 'LichtFeld Studio：NVIDIA専用、Windows版は有料',
    intro: '[LichtFeld Studio](https://lichtfeld.io)は3D Gaussian Splatting向けのオープンソースのデスクトップアプリで、写真や動画を3Dシーンにし、自分のNVIDIA GPUで編集します。このレビューは2026年12月25日に読んだ公式サイト、ダウンロードポータル、GitHubリポジトリに基づきます。PromptQuorumはLichtFeld Studioを導入も検証もしていません。',
    metaDescription: 'LichtFeld Studioは手元のNVIDIA GPUでGaussian Splatを学習・編集するソフトです。ソースは無料、公式Windows版は有料。必要環境と制限を整理しました。',
    twitterDescription: 'LichtFeld Studioレビュー：手元で動く3D Gaussian Splatting環境。NVIDIA GPU必須、ソースは無料、Windows版バイナリは有料です。',
    audience: '必要なハードウェア、無料と有料の範囲、手元で動くAIモデルを知りたい写真家、研究者、3Dアーティスト向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LichtFeld Studio レビュー',
    targetKeywords: [
      'lichtfeld studio レビュー',
      'lichtfeld studio ダウンロード',
      'gaussian splatting ソフト ローカル',
      'lichtfeld studio 必要環境',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld StudioはGaussian Splatのシーンを自分のPCで学習、編集、書き出しできる作業環境です。** **NVIDIAのグラフィックカードが必要で、すぐ使えるWindows版は有料、ソースコードは無料です。**',
    quickAnswerTop: {
      ja: {
        question: 'LichtFeld Studioは無料ですか。',
        answer: 'ソースコードはGPLv3で公開され、WindowsやLinuxで自分でビルドできます。公式のWindows版バイナリには有料のポータルアカウントが必要で、トップページは$30からと表示しています。',
        bullets: [
          'AMD、Intel、GTX 10世代のGPUには対応していません。',
          '有料版はWindows向けのzipで、展開して実行します。',
          'プロジェクトによれば学習と編集はGPU上で行われます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐに分かる答え',
        anchor: 'quick-answer',
      },
      {
        label: '導入前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'LichtFeld Studioとは',
        anchor: 'what-is-lichtfeld-studio',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: 'プロジェクトが説明する機能',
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
        label: 'ほかの選択肢',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: 'まとめ',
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
            text: 'LichtFeld Studioは、写真や動画からGaussian Splatの3Dシーンを再構成し、splatファイルを編集するGPLライセンスのC++・CUDAアプリです。',
          },
          {
            type: 'plain-terms',
            text: '場所や物を撮影すると、ソフトがカメラ位置を推定して3Dシーンを作り、掃除して確認し、書き出せます。',
          },
        ],
        items: [
          'バージョン：0.5.5（2026年12月23日公開）。更新停止の警告は不要です。',
          'ローカルモデル：深度にDepth Anything 3、未知のレンズにAnyCalib、動画マスクと文字による物体検索にSAM 2.1など。',
          '料金：ソースは無料、公式Windows版は有料。',
          '販売者：ポータル規約はスイス・バーゼルの個人事業を記載しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の資料に基づくレビューです。学習や編集は実行していないため、品質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '導入前の確認',
        items: [
          '**GPUを確認：**NVIDIAのCompute Capability 7.5以上とドライバー570以上が必要です。配布版のWindowsビルドはRTX 20世代以降が条件です。',
          '**支払いの扱い：**[ポータル規約](https://portal.lichtfeld.io/terms/)は、有効化されたアクセスの支払いは強行法規で定める場合を除き返金しないとしています。',
          '**0.5.4からの更新：**[リリースノート](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)は学習結果が変わることと、初回利用時に新モデルを取得することを案内しています。',
          '**別の製品が合う場合：**撮影ではなく画像1枚や文章から3Dメッシュを作るなら[Modly](/ja/power-local-llm/modly-review)。',
          '**このページの付加価値：**無料と有料の区別、GPUの制限、モデル取得を一か所にまとめています。',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'LichtFeld Studioとは',
        content: [
          '**LichtFeld Studioは学習、リアルタイム表示、splat編集、書き出しを1つのネイティブアプリにまとめています。** COLMAPデータ、動画、360°映像、TersusのLiDAR計測から学習でき、他のツールで作ったsplatも開けます。',
          'Gaussian Splattingはシーンを多数の小さな色付き3D点の広がりで表し、学習でGPUを使って画像に合わせます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**公式Windows版は有料ポータルから入手し、それ以外はソースからビルドします。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            '項目': 'Windows版（有料）',
            '入手先': '[LichtFeld Portal](https://portal.lichtfeld.io/)。トップページでは$30から。zipでインストーラーなし',
          },
          {
            '項目': 'ソースコード（無料）',
            '入手先': '[GitHubリポジトリ](https://github.com/MrNeRF/LichtFeld-Studio)、GPLv3',
          },
          {
            '項目': 'ビルド手順',
            '入手先': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            '項目': 'プライバシー（ポータル）',
            '入手先': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'プロジェクトによればGitHub Releasesではアプリ本体を配布していません。置かれているモデルファイルはアプリ用のダウンロードです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要な環境',
        content: [
          '**新しめのNVIDIA GPUが必須条件です。**',
        ],
        columns: [
          '項目',
          '資料の記載',
        ],
        rows: [
          {
            '項目': 'GPU',
            '資料の記載': 'ソースからはNVIDIA GTX 16、RTX 20以降。配布版はRTX 20以降',
          },
          {
            '項目': 'ドライバー',
            '資料の記載': 'NVIDIA 570以上（CUDA 12.8以上）',
          },
          {
            '項目': 'ビデオメモリ',
            '資料の記載': '固定の下限なし。トップページは8GB以上を推奨',
          },
          {
            '項目': 'OS',
            '資料の記載': 'WindowsとLinux',
          },
          {
            '項目': 'ソースビルド',
            '資料の記載': 'CUDA Toolkit 12.8+、CMake 3.30+、vcpkg、GCC 14+またはVisual Studio 2022',
          },
        ],
        note: 'WikiのFAQは複数GPUに非対応とし、学習が極端に遅い場合はビデオメモリ不足が多いと説明しています。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        items: [
          '**動画からシーンへ。** 0.5.5で動画からのカメラ追跡が加わり、この手順ではCOLMAPが不要です。',
          '**splatエディター。** 8種類の選択ツール、浮遊ノイズの除去、切り抜き、位置合わせ、取り消しに対応します。',
          '**マスク。** 人物や物体をクリップ全体でマスクでき、探したいものを文字で指定することもできます。',
          '**形式。** PLY、SOG、SPZ、GLB、USDなどの読み書きと、単体のHTMLビューアー出力。',
          '**自動化。** PythonプラグインとMCPサーバーで、スクリプトやAIエージェントから操作できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによれば再構成は自分のGPUで実行されます。** Depth Anything 3などのモデルは初回に取得し、ハッシュで確認します。',
          'オンラインギャラリーやSuperSplatへの任意のアップロードは、完成シーンをそのサービスに送ります。ポータルはポリシーによれば、アカウント、支払い、ダウンロードの情報（IPアドレスを含む）を扱います。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'デスクトップアプリのテレメトリに関する記載は見つからず、通信内容も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**NVIDIA GPUを持ち、**場所や物を撮影して書き出しまで1つで済ませたい人。',
          '**公開コードとスクリプトを使いたい**研究者やプラグイン開発者。',
          '**Mac、AMD、Intelのグラフィックを使う人には向きません。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**品質と速度。** リリースノートの数値はプロジェクト自身の測定です。',
          '**Linux版バイナリ。** 公式の配布版は見つかりませんでした。',
          '**モデルのライセンス。** Depth Anything 3とAnyCalibはApache-2.0と記載されています。商用利用前に他の重みの条件も確認してください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ほかの選択肢',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Modly](/ja/power-local-llm/modly-review)',
            '対応環境': 'Mac、Windows、Linux',
            'ライセンス': 'MIT',
            '主な違い': '画像1枚や文章からメッシュを生成し、撮影からの再構成はしない',
          },
          {
            'アプリ': '[CozyClay](/ja/power-local-llm/cozyclay-review)',
            '対応環境': 'Mac、Windows、Linux、Web',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'カット設計用の3Dプリビズで、再構成ではない',
          },
          {
            'アプリ': '[ComfyUI](/ja/power-local-llm/comfyui-review)',
            '対応環境': 'Mac、Windows、Linux',
            'ライセンス': 'GPL 3.0',
            '主な違い': 'ノード型の生成ワークフローで用途が異なる',
          },
        ],
        note: '隣接する課題向けの製品で、いずれも比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '他のツールで作ったsplatを編集できますか。',
            a: 'はい。プロジェクトによればPLY、SOG、SPZを開き、不要部分を消して書き出せます。',
          },
          {
            q: 'Macで動きますか。',
            a: 'Mac版やApple GPUへの対応は記載がなく、NVIDIA GPUが必要です。',
          },
          {
            q: 'COLMAPは必要ですか。',
            a: 'リリース記事によれば、動画入力では0.5.5から不要です。COLMAPデータも引き続き使えます。',
          },
          {
            q: '不具合はどこに報告しますか。',
            a: 'GitHubかDiscordです。有料会員はポータルからも送れ、アプリに関する報告は公開のGitHub issueになります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'LichtFeld Studioは、NVIDIA GPUを持ちGaussian Splatを手元で学習・整理したい人向けの、活発に開発されている選択肢です。自分でビルドするかWindows版を買うかを決め、どちらでもまずGPUを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[lichtfeld.io](https://lichtfeld.io)、[0.5.5の公開記事](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/)、[エディター案内](https://lichtfeld.io/gaussian-splat-editor/)（2026年12月25日閲覧）。',
          '[GitHubリポジトリ](https://github.com/MrNeRF/LichtFeld-Studio)と[リリース0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)。',
          '[LichtFeld Portal](https://portal.lichtfeld.io/)の[利用規約](https://portal.lichtfeld.io/terms/)と[プライバシーポリシー](https://portal.lichtfeld.io/privacy/)。',
          '[WikiのFAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Modlyレビュー](/ja/power-local-llm/modly-review) — 手元で画像から3Dを生成。',
          '[CozyClayレビュー](/ja/power-local-llm/cozyclay-review) — オープンソースの3Dプリビズ。',
          '[ComfyUIレビュー](/ja/power-local-llm/comfyui-review) — ノード型のローカル生成。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'LichtFeld Studio 评测：限 NVIDIA 显卡',
    seoTitle: 'LichtFeld Studio 评测：限 NVIDIA 显卡',
    intro: '[LichtFeld Studio](https://lichtfeld.io) 是一款开源的 3D Gaussian Splatting 桌面软件：把照片或视频变成三维场景，并在你自己的 NVIDIA 显卡上编辑。本文依据 2026 年 12 月 25 日读取的官网、下载门户和 GitHub 仓库撰写；PromptQuorum 没有安装或测试过 LichtFeld Studio。',
    metaDescription: 'LichtFeld Studio 在你自己的 NVIDIA 显卡上训练和编辑 Gaussian Splat。源代码免费，官方 Windows 成品收费。本文整理运行要求、模型下载与限制。',
    twitterDescription: 'LichtFeld Studio 评测：本地运行的 3D Gaussian Splatting 工作站。需要 NVIDIA 显卡，源码免费，Windows 成品收费。',
    audience: '想了解硬件要求、哪些免费哪些收费、哪些 AI 模型在本地运行的摄影师、研究者和三维创作者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LichtFeld Studio 评测',
    targetKeywords: [
      'lichtfeld studio 评测',
      'lichtfeld studio 下载',
      '本地 gaussian splatting 软件',
      'lichtfeld studio 配置要求',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld Studio 是一个在自己电脑上训练、编辑和导出 Gaussian Splat 场景的工作站。** **它需要 NVIDIA 显卡；现成的 Windows 版本收费，源代码免费。**',
    quickAnswerTop: {
      zh: {
        question: 'LichtFeld Studio 免费吗？',
        answer: '源代码以 GPLv3 开放，可在 Windows 或 Linux 上自行编译。官方 Windows 成品需要付费的门户账户，首页标示价格为 $30 起。',
        bullets: [
          '不支持 AMD、Intel 和 GTX 10 系列显卡。',
          '付费版是 Windows 的 zip 压缩包，解压即可运行。',
          '据项目介绍，训练和编辑都在你的显卡上进行。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'LichtFeld Studio 是什么？',
        anchor: 'what-is-lichtfeld-studio',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '项目介绍的功能',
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
        label: '其他选择',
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
            text: 'LichtFeld Studio 是采用 GPL 许可证的 C++ 与 CUDA 应用，能从照片或视频重建 Gaussian Splat 三维场景，并编辑 splat 文件。',
          },
          {
            type: 'plain-terms',
            text: '你拍摄一个地点或物体，软件推算相机位置并生成三维场景，然后可以清理、查看和导出。',
          },
        ],
        items: [
          '版本：0.5.5，2026 年 12 月 23 日发布，因此无需停更提示。',
          '本地模型：Depth Anything 3 用于深度，AnyCalib 用于未知镜头，SAM 2.1 用于视频蒙版与按文字查找物体。',
          '价格：源码免费；官方 Windows 成品收费。',
          '销售方：门户条款列明为瑞士巴塞尔的个体企业。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于 2026 年 12 月 25 日的公开资料。PromptQuorum 未做任何训练或编辑，故不评价质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**先查显卡：**需要计算能力 7.5 及以上的 NVIDIA 显卡和 570 及以上驱动；现成的 Windows 版本要求 RTX 20 系列或更新。',
          '**了解付费条款：**[门户条款](https://portal.lichtfeld.io/terms/)称，除强制性法律另有规定外，已开通访问权限的款项不予退还。',
          '**从 0.5.4 升级：**[版本说明](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)提醒训练结果会变化，首次使用时会下载新模型。',
          '**何时选别的：**如果想由单张图片或文字生成三维网格而非重建实景，可选 [Modly](/zh/power-local-llm/modly-review)。',
          '**本页补充：**把免费与收费的区别、显卡限制和模型下载集中说明。',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'LichtFeld Studio 是什么？',
        content: [
          '**LichtFeld Studio 把训练、实时查看器、splat 编辑器和导出整合在一个原生程序里。** 它可用 COLMAP 数据集、视频、360° 素材和 Tersus LiDAR 采集进行训练，也能打开其他工具生成的 splat 文件。',
          'Gaussian Splatting 用大量带颜色的小型三维高斯体表示场景，训练时在显卡上让它们贴合你的图像。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**官方 Windows 成品来自付费门户；其他情况需从源码编译。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': '官网',
            '获取途径': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            '项目': 'Windows 成品（收费）',
            '获取途径': '[LichtFeld 门户](https://portal.lichtfeld.io/)，首页标示 $30 起；zip 包，无安装程序',
          },
          {
            '项目': '源代码（免费）',
            '获取途径': '[GitHub 仓库](https://github.com/MrNeRF/LichtFeld-Studio)，GPLv3',
          },
          {
            '项目': '编译说明',
            '获取途径': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            '项目': '隐私政策（门户）',
            '获取途径': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: '项目称 GitHub Releases 不发布程序成品；那里的模型文件是供应用下载的资源。价格以美元计。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**一张较新的 NVIDIA 显卡是硬性条件。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '显卡',
            '资料说明': '源码编译需 NVIDIA GTX 16、RTX 20 或更新；现成版本需 RTX 20 或更新',
          },
          {
            '项目': '驱动',
            '资料说明': 'NVIDIA 570 及以上（CUDA 12.8 及以上）',
          },
          {
            '项目': '显存',
            '资料说明': '无固定下限；首页建议 8 GB 以上',
          },
          {
            '项目': '系统',
            '资料说明': 'Windows 和 Linux',
          },
          {
            '项目': '源码编译',
            '资料说明': 'CUDA Toolkit 12.8+、CMake 3.30+、vcpkg、GCC 14+ 或 Visual Studio 2022',
          },
        ],
        note: 'Wiki 常见问题称不支持多显卡，训练极慢通常意味着显存已满。',
      },
      features: {
        id: 'key-features',
        title: '项目介绍的功能',
        items: [
          '**从视频到场景。** 0.5.5 加入基于视频的相机跟踪，这一流程不再需要 COLMAP。',
          '**splat 编辑器。** 八种选择工具、清理漂浮噪点、裁剪和对齐，支持撤销。',
          '**蒙版。** 可在整段素材中遮挡人物或物体，也可输入文字指定要找的对象。',
          '**格式。** 导入导出 PLY、SOG、SPZ、GLB、USD 等，并可生成独立 HTML 查看器。',
          '**自动化。** 通过 Python 插件和 MCP 服务器，脚本或 AI 智能体可控制应用。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据项目介绍，重建在你自己的显卡上运行。** Depth Anything 3 等模型权重首次使用时下载，并用哈希校验。',
          '可选的上传（例如在线画廊或 SuperSplat）会把成品场景发送给相应服务。按其隐私政策，门户会处理账户、支付和下载数据，包括 IP 地址。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未找到桌面应用关于遥测的说明，PromptQuorum 也未检查其网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**拥有 NVIDIA 显卡、**拍摄实景或物体并希望一套工具完成到导出的用户。',
          '**需要开源代码和脚本能力的**研究者与插件开发者。',
          '**不适合** Mac 或 AMD、Intel 显卡用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**质量与速度。** 版本说明中的数据是项目自行测得的。',
          '**Linux 成品。** 未找到官方的现成 Linux 下载。',
          '**模型许可。** 版本说明称 Depth Anything 3 和 AnyCalib 为 Apache-2.0；商用前请核对其他权重的许可。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '其他选择',
        columns: [
          '应用',
          '平台',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Modly](/zh/power-local-llm/modly-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'MIT',
            '主要区别': '由单张图片或提示词生成网格，而非从实拍重建场景',
          },
          {
            '应用': '[CozyClay](/zh/power-local-llm/cozyclay-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '许可证': 'AGPL-3.0',
            '主要区别': '用于规划镜头的三维预演，不做重建',
          },
          {
            '应用': '[ComfyUI](/zh/power-local-llm/comfyui-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'GPL 3.0',
            '主要区别': '节点式生成流程，用途不同',
          },
        ],
        note: '这些工具解决相邻问题，均未与 LichtFeld Studio 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能编辑其他工具生成的 splat 吗？',
            a: '可以。据项目介绍，能打开其他应用的 PLY、SOG 或 SPZ 文件，清理后导出。',
          },
          {
            q: '能在 Mac 上运行吗？',
            a: '未提及 Mac 版本或 Apple GPU 支持；要求是 NVIDIA 显卡。',
          },
          {
            q: '还需要 COLMAP 吗？',
            a: '据发布文章，视频输入自 0.5.5 起不再需要；仍接受 COLMAP 数据集。',
          },
          {
            q: '在哪里反馈问题？',
            a: 'GitHub 或 Discord；付费会员也可通过门户提交，关于应用的报告会发布为公开的 GitHub issue。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对拥有 NVIDIA 显卡、想在本地训练和清理 Gaussian Splat 的用户，LichtFeld Studio 是一个开发活跃的选择。先决定自行编译还是购买 Windows 版本，两种情况都要先确认显卡。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[lichtfeld.io](https://lichtfeld.io)、[0.5.5 发布文章](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/)和[编辑器指南](https://lichtfeld.io/gaussian-splat-editor/)，2026 年 12 月 25 日读取。',
          '[GitHub 仓库](https://github.com/MrNeRF/LichtFeld-Studio)和 [0.5.5 版本](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)。',
          '[LichtFeld 门户](https://portal.lichtfeld.io/)及其[条款](https://portal.lichtfeld.io/terms/)和[隐私政策](https://portal.lichtfeld.io/privacy/)。',
          '[Wiki 常见问题](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Modly 评测](/zh/power-local-llm/modly-review) — 本地图片生成三维。',
          '[CozyClay 评测](/zh/power-local-llm/cozyclay-review) — 开源三维预演。',
          '[ComfyUI 评测](/zh/power-local-llm/comfyui-review) — 节点式本地生成。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'مراجعة LichtFeld Studio: لبطاقات NVIDIA، وWindows مدفوع',
    seoTitle: 'مراجعة LichtFeld Studio: لبطاقات NVIDIA، وWindows مدفوع',
    intro: '[LichtFeld Studio](https://lichtfeld.io) تطبيق مكتبي مفتوح المصدر لتقنية 3D Gaussian Splatting: يحوّل الصور أو الفيديو إلى مشاهد ثلاثية الأبعاد ويحررها على بطاقة NVIDIA الخاصة بك. تستند هذه المراجعة إلى الموقع الرسمي وبوابة التنزيل ومستودع GitHub كما قرأناها في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'يدرّب LichtFeld Studio مشاهد Gaussian splats ويحررها على بطاقة NVIDIA لديك. الشيفرة مجانية ونسخة Windows الرسمية مدفوعة. المتطلبات والحدود.',
    twitterDescription: 'مراجعة LichtFeld Studio: محطة عمل محلية لـ 3D Gaussian Splatting. تتطلب بطاقة NVIDIA، والشيفرة مجانية ونسخ Windows الجاهزة مدفوعة.',
    audience: 'المصورون والباحثون وفنانو الأبعاد الثلاثة الراغبون في معرفة العتاد المطلوب، وما هو مجاني وما هو مدفوع، ونماذج الذكاء الاصطناعي التي تعمل محلياً.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LichtFeld Studio',
    targetKeywords: [
      'مراجعة lichtfeld studio',
      'تنزيل lichtfeld studio',
      'برنامج gaussian splatting محلي',
      'متطلبات lichtfeld studio',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**‏LichtFeld Studio محطة عمل تدرّب مشاهد Gaussian splats وتحررها وتصدّرها على حاسوبك.** **تحتاج إلى بطاقة رسوميات NVIDIA؛ ونسخة Windows الجاهزة مدفوعة بينما الشيفرة المصدرية مجانية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل LichtFeld Studio مجاني؟',
        answer: 'الشيفرة المصدرية مجانية برخصة GPLv3 ويمكنك بناؤها على Windows أو Linux. أما ملفات Windows الرسمية الجاهزة فتتطلب حساباً مدفوعاً في البوابة؛ وتعرض الصفحة الرئيسية سعراً يبدأ من $30.',
        bullets: [
          'لا يدعم بطاقات AMD وIntel وسلسلة GTX 10.',
          'النسخة المدفوعة ملف zip لنظام Windows تفك ضغطه وتشغّله.',
          'يجري التدريب والتحرير على بطاقتك الرسومية بحسب المشروع.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو LichtFeld Studio؟',
        anchor: 'what-is-lichtfeld-studio',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات كما يصفها المشروع',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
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
        label: 'البدائل',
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
            text: '‏LichtFeld Studio تطبيق مكتوب بلغة C++ وتقنية CUDA برخصة GPL يعيد بناء مشاهد ثلاثية الأبعاد من الصور أو الفيديو ويحرر ملفات splat.',
          },
          {
            type: 'plain-terms',
            text: 'تصوّر مكاناً أو جسماً، فيحدد البرنامج مواضع الكاميرا ويبني مشهداً ثلاثي الأبعاد يمكنك تنظيفه وعرضه وتصديره.',
          },
        ],
        items: [
          'الإصدار: 0.5.5، صدر في 23 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'النماذج المحلية: Depth Anything 3 للعمق، وAnyCalib للعدسات المجهولة، وSAM 2.1 لأقنعة الفيديو والبحث عن الأجسام بالنص.',
          'السعر: الشيفرة مجانية؛ وملفات Windows الرسمية مدفوعة.',
          'البائع: تذكر شروط البوابة منشأة فردية في بازل بسويسرا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة قائمة على المصادر بتاريخ 25 ديسمبر 2026. لم يجرِ PromptQuorum أي تدريب أو تحرير، لذا لا نقيّم الجودة ولا السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**تحقق من البطاقة:** يلزم عتاد NVIDIA بقدرة حوسبة 7.5 أو أحدث وتعريف 570 أو أحدث؛ وتتطلب نسخة Windows الجاهزة بطاقة RTX 20 أو أحدث.',
          '**ما الذي تدفع ثمنه:** تنص [شروط البوابة](https://portal.lichtfeld.io/terms/) على أن المدفوعات مقابل وصول مفعّل غير قابلة للاسترداد إلا إذا أوجب القانون الإلزامي غير ذلك.',
          '**الترقية من 0.5.4:** تحذر [ملاحظات الإصدار](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) من تغير نتائج التدريب وتنزيل نماذج جديدة عند أول استخدام.',
          '**متى يناسبك بديل:** اختر [Modly](/ar/power-local-llm/modly-review) إن أردت مجسماً من صورة واحدة أو وصف نصي بدلاً من مشهد مصوّر.',
          '**ما تضيفه هذه الصفحة:** الفرق بين المجاني والمدفوع، وحدود البطاقات، وتنزيلات النماذج في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'ما هو LichtFeld Studio؟',
        content: [
          '**يجمع LichtFeld Studio التدريب وعارضاً فورياً ومحرر splat والتصدير في برنامج أصلي واحد.** يتدرب على مجموعات COLMAP والفيديو ومقاطع 360° والتقاطات Tersus LiDAR، ويفتح ملفات splat من أدوات أخرى.',
          'تمثّل تقنية Gaussian Splatting المشهد بعدد كبير من البقع الملونة ثلاثية الأبعاد، ويضبطها التدريب لتطابق صورك باستخدام البطاقة الرسومية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**تأتي ملفات Windows الرسمية من البوابة المدفوعة؛ وغير ذلك يتطلب البناء من المصدر.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            'الخيار': 'نسخة Windows (مدفوعة)',
            'طريقة الحصول': '[بوابة LichtFeld](https://portal.lichtfeld.io/)، من $30 بحسب الصفحة الرئيسية؛ ملف zip دون مثبّت',
          },
          {
            'الخيار': 'الشيفرة المصدرية (مجانية)',
            'طريقة الحصول': '[مستودع GitHub](https://github.com/MrNeRF/LichtFeld-Studio)، GPLv3',
          },
          {
            'الخيار': 'تعليمات البناء',
            'طريقة الحصول': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            'الخيار': 'خصوصية البوابة',
            'طريقة الحصول': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: 'يقول المشروع إنه لا ينشر ملفات البرنامج في GitHub Releases؛ وملفات النماذج هناك تنزيلات يستخدمها التطبيق.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**بطاقة NVIDIA حديثة هي الشرط الأساسي.**',
        ],
        columns: [
          'العنصر',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'العنصر': 'البطاقة الرسومية',
            'ما تقوله المصادر': 'للبناء من المصدر GTX 16 أو RTX 20 أو أحدث؛ وللنسخة الجاهزة RTX 20 أو أحدث',
          },
          {
            'العنصر': 'التعريف',
            'ما تقوله المصادر': 'NVIDIA 570 أو أحدث (CUDA 12.8 أو أحدث)',
          },
          {
            'العنصر': 'ذاكرة الرسوميات',
            'ما تقوله المصادر': 'لا حد أدنى ثابتاً؛ وتوصي الصفحة الرئيسية بـ 8 GB أو أكثر',
          },
          {
            'العنصر': 'النظام',
            'ما تقوله المصادر': 'Windows وLinux',
          },
          {
            'العنصر': 'البناء من المصدر',
            'ما تقوله المصادر': 'CUDA Toolkit 12.8+ وCMake 3.30+ وvcpkg وGCC 14+ أو Visual Studio 2022',
          },
        ],
        note: 'تذكر الأسئلة الشائعة في الويكي أن تعدد البطاقات غير مدعوم، وأن البطء الشديد في التدريب يعني عادة امتلاء ذاكرة الرسوميات.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يصفها المشروع',
        items: [
          '**من الفيديو إلى المشهد.** يضيف الإصدار 0.5.5 تتبع الكاميرا من الفيديو، فلا يلزم COLMAP في هذا المسار.',
          '**محرر splat.** ثماني أدوات تحديد، وإزالة الشوائب العائمة، والقص والمحاذاة، مع التراجع.',
          '**الأقنعة.** حجب أشخاص أو أجسام على امتداد المقطع، حتى بكتابة ما تبحث عنه.',
          '**الصيغ.** استيراد وتصدير PLY وSOG وSPZ وGLB وUSD وغيرها، وعارض HTML مستقل.',
          '**الأتمتة.** تتيح إضافات Python وخادم MCP للنصوص البرمجية أو وكلاء الذكاء الاصطناعي التحكم بالتطبيق.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**تجري إعادة البناء على بطاقتك الرسومية بحسب المشروع.** تُنزّل أوزان مثل Depth Anything 3 عند أول استخدام ويُتحقق منها ببصمة.',
          'وترسل عمليات الرفع الاختيارية، مثل المعرض الإلكتروني أو SuperSplat، المشاهد الجاهزة إلى تلك الخدمات. وتعالج البوابة وفق سياستها بيانات الحساب والدفع والتنزيل، ومنها عناوين IP.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يجد PromptQuorum أي بيان عن القياس عن بُعد في تطبيق سطح المكتب ولم يفحص حركة شبكته.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب بطاقات NVIDIA** الذين يصورون أماكن أو أجساماً ويريدون أداة واحدة حتى التصدير.',
          '**الباحثون ومطورو الإضافات** الراغبون في شيفرة مفتوحة وأتمتة بالنصوص.',
          '**لا يناسب مستخدمي Mac أو رسوميات AMD أو Intel.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** أرقام ملاحظات الإصدار من قياس المشروع نفسه.',
          '**ملفات Linux.** لم نجد تنزيلاً رسمياً جاهزاً لنظام Linux.',
          '**رخص النماذج.** تذكر الملاحظات Apache-2.0 لنموذجي Depth Anything 3 وAnyCalib؛ تحقق من رخص الأوزان الأخرى قبل الاستخدام التجاري.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Modly](/ar/power-local-llm/modly-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'MIT',
            'الفرق الرئيسي': 'يولّد مجسمات من صورة أو وصف، لا مشاهد من تصوير حقيقي',
          },
          {
            'التطبيق': '[CozyClay](/ar/power-local-llm/cozyclay-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'الرخصة': 'AGPL-3.0',
            'الفرق الرئيسي': 'تصور مسبق ثلاثي الأبعاد لتخطيط اللقطات، دون إعادة بناء',
          },
          {
            'التطبيق': '[ComfyUI](/ar/power-local-llm/comfyui-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'GPL 3.0',
            'الفرق الرئيسي': 'مسارات توليد بالعقد، لمهمة مختلفة',
          },
        ],
        note: 'تعالج هذه الأدوات احتياجات مجاورة؛ ولم يُختبر أي منها مقابل LichtFeld Studio.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن تحرير splats من أداة أخرى؟',
            a: 'نعم بحسب المشروع: تفتح ملفات PLY أو SOG أو SPZ من تطبيقات أخرى وتنظفها ثم تصدّرها.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'لا يُذكر إصدار لنظام Mac ولا دعم لرسوميات Apple؛ والمطلوب بطاقة NVIDIA.',
          },
          {
            q: 'هل أحتاج إلى COLMAP؟',
            a: 'لم يعد لازماً لإدخال الفيديو منذ 0.5.5 بحسب إعلان الإصدار؛ ولا تزال مجموعات COLMAP مقبولة.',
          },
          {
            q: 'أين أبلغ عن الأخطاء؟',
            a: 'في GitHub أو Discord؛ ويمكن للأعضاء الدافعين الإبلاغ عبر البوابة التي تنشر بلاغات التطبيق كتذاكر عامة على GitHub.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: '‏LichtFeld Studio خيار نشط التطوير لمن لديه بطاقة NVIDIA ويريد تدريب Gaussian splats وتنظيفها محلياً. قرر أولاً بين البناء من المصدر وشراء نسخة Windows، وتحقق من بطاقتك في الحالتين.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[lichtfeld.io](https://lichtfeld.io) و[إعلان الإصدار 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) و[دليل المحرر](https://lichtfeld.io/gaussian-splat-editor/)، قُرئت في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/MrNeRF/LichtFeld-Studio) و[الإصدار 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[بوابة LichtFeld](https://portal.lichtfeld.io/) مع [الشروط](https://portal.lichtfeld.io/terms/) و[سياسة الخصوصية](https://portal.lichtfeld.io/privacy/).',
          '[الأسئلة الشائعة في الويكي](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Modly](/ar/power-local-llm/modly-review) — توليد أبعاد ثلاثية من الصور محلياً.',
          '[مراجعة CozyClay](/ar/power-local-llm/cozyclay-review) — تصور مسبق ثلاثي الأبعاد مفتوح المصدر.',
          '[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — توليد محلي قائم على العقد.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'LichtFeld Studio 리뷰: NVIDIA 전용',
    seoTitle: 'LichtFeld Studio 리뷰: NVIDIA 전용',
    intro: '[LichtFeld Studio](https://lichtfeld.io)는 3D Gaussian Splatting용 오픈소스 데스크톱 앱으로, 사진이나 영상을 3D 장면으로 만들고 내 NVIDIA GPU에서 편집합니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 웹사이트, 다운로드 포털, GitHub 저장소를 바탕으로 하며, PromptQuorum은 LichtFeld Studio를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'LichtFeld Studio는 내 NVIDIA GPU에서 Gaussian Splat을 학습하고 편집합니다. 소스는 무료, 공식 Windows 실행 파일은 유료입니다. 사양과 한계를 정리했습니다.',
    twitterDescription: 'LichtFeld Studio 리뷰: 로컬에서 돌아가는 3D Gaussian Splatting 작업 환경. NVIDIA GPU 필수, 소스 무료, Windows 실행 파일 유료.',
    audience: '필요한 하드웨어, 무료와 유료의 범위, 로컬에서 실행되는 AI 모델을 알고 싶은 사진가, 연구자, 3D 아티스트를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LichtFeld Studio 리뷰',
    targetKeywords: [
      'lichtfeld studio 리뷰',
      'lichtfeld studio 다운로드',
      '로컬 gaussian splatting 소프트웨어',
      'lichtfeld studio 사양',
    ],
    current_models_mentioned: [
      'Depth Anything 3',
      'SAM 2.1',
      'AnyCalib',
      'LLMDet',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 20-series',
      'NVIDIA GTX 16-series',
    ],
    leadAnswerBlock: '**LichtFeld Studio는 Gaussian Splat 장면을 내 컴퓨터에서 학습, 편집, 내보내는 작업 환경입니다.** **NVIDIA 그래픽 카드가 필요하며, 바로 쓰는 Windows판은 유료이고 소스 코드는 무료입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'LichtFeld Studio는 무료입니까?',
        answer: '소스 코드는 GPLv3로 공개되어 Windows나 Linux에서 직접 빌드할 수 있습니다. 공식 Windows 실행 파일은 유료 포털 계정이 필요하며, 첫 화면에는 $30부터라고 표시됩니다.',
        bullets: [
          'AMD, Intel, GTX 10 시리즈 그래픽은 지원하지 않습니다.',
          '유료판은 Windows용 zip 파일로, 압축을 풀어 실행합니다.',
          '프로젝트에 따르면 학습과 편집은 GPU에서 이뤄집니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'LichtFeld Studio란',
        anchor: 'what-is-lichtfeld-studio',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요 환경',
        anchor: 'requirements',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안 비교',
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
        label: '함께 읽기',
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
            text: 'LichtFeld Studio는 사진이나 영상에서 Gaussian Splat 3D 장면을 복원하고 splat 파일을 편집하는 GPL 라이선스의 C++·CUDA 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '장소나 물체를 촬영하면 프로그램이 카메라 위치를 계산해 3D 장면을 만들고, 정리해서 보고 내보낼 수 있습니다.',
          },
        ],
        items: [
          '버전: 0.5.5, 2026년 12월 23일 출시이므로 방치 경고는 해당하지 않습니다.',
          '로컬 모델: 깊이 추정의 Depth Anything 3, 미상 렌즈의 AnyCalib, 영상 마스크와 텍스트 객체 찾기의 SAM 2.1 등.',
          '가격: 소스 무료, 공식 Windows 실행 파일 유료.',
          '판매자: 포털 약관은 스위스 바젤의 개인 사업체를 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 자료를 바탕으로 한 리뷰입니다. 학습이나 편집을 실행하지 않았으므로 품질과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**그래픽 카드 확인:** NVIDIA Compute Capability 7.5 이상과 드라이버 570 이상이 필요하며, 배포 Windows판은 RTX 20 시리즈 이상이어야 합니다.',
          '**결제 조건:** [포털 약관](https://portal.lichtfeld.io/terms/)은 강행 법규가 달리 정하지 않는 한 활성화된 이용권의 결제는 환불되지 않는다고 밝힙니다.',
          '**0.5.4에서 업그레이드:** [릴리스 노트](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)는 학습 결과가 달라지고 첫 사용 때 새 모델을 내려받는다고 안내합니다.',
          '**대안이 나은 경우:** 촬영 장면 대신 이미지 한 장이나 텍스트로 3D 메시를 만들려면 [Modly](/ko/power-local-llm/modly-review).',
          '**이 페이지의 추가 가치:** 무료와 유료의 구분, GPU 제한, 모델 다운로드를 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-lichtfeld-studio',
        title: 'LichtFeld Studio란',
        content: [
          '**LichtFeld Studio는 학습, 실시간 뷰어, splat 편집기, 내보내기를 하나의 네이티브 프로그램에 담았습니다.** COLMAP 데이터셋, 영상, 360° 영상, Tersus LiDAR 촬영으로 학습하며 다른 도구에서 만든 splat도 엽니다.',
          'Gaussian Splatting은 장면을 수많은 작은 색상 3D 가우시안으로 표현하고, 학습 과정에서 GPU로 이를 이미지에 맞춥니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**공식 Windows 실행 파일은 유료 포털에서 받고, 그 외에는 소스에서 빌드합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '공식 웹사이트',
            '받는 방법': '[lichtfeld.io](https://lichtfeld.io)',
          },
          {
            '항목': 'Windows 실행 파일(유료)',
            '받는 방법': '[LichtFeld 포털](https://portal.lichtfeld.io/), 첫 화면 기준 $30부터. 설치 프로그램 없는 zip',
          },
          {
            '항목': '소스 코드(무료)',
            '받는 방법': '[GitHub 저장소](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3',
          },
          {
            '항목': '빌드 안내',
            '받는 방법': '[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)',
          },
          {
            '항목': '개인정보(포털)',
            '받는 방법': '[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)',
          },
        ],
        note: '프로젝트에 따르면 GitHub Releases에는 프로그램 실행 파일을 올리지 않으며, 그곳의 모델 파일은 앱이 쓰는 다운로드입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '필요 환경',
        content: [
          '**최신 계열의 NVIDIA 카드가 필수 조건입니다.**',
        ],
        columns: [
          '항목',
          '자료의 내용',
        ],
        rows: [
          {
            '항목': 'GPU',
            '자료의 내용': '소스 빌드는 NVIDIA GTX 16, RTX 20 이상. 배포판은 RTX 20 이상',
          },
          {
            '항목': '드라이버',
            '자료의 내용': 'NVIDIA 570 이상(CUDA 12.8 이상)',
          },
          {
            '항목': '비디오 메모리',
            '자료의 내용': '고정 최소치 없음. 첫 화면은 8GB 이상 권장',
          },
          {
            '항목': '운영체제',
            '자료의 내용': 'Windows와 Linux',
          },
          {
            '항목': '소스 빌드',
            '자료의 내용': 'CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ 또는 Visual Studio 2022',
          },
        ],
        note: '위키 FAQ는 다중 GPU를 지원하지 않으며, 학습이 매우 느리면 대개 비디오 메모리가 가득 찬 것이라고 설명합니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        items: [
          '**영상에서 장면으로.** 0.5.5는 영상 기반 카메라 추적을 추가해 이 경로에서는 COLMAP이 필요 없습니다.',
          '**splat 편집기.** 선택 도구 8종, 떠다니는 잡점 제거, 자르기와 정렬, 실행 취소를 지원합니다.',
          '**마스크.** 사람이나 물체를 클립 전체에서 가릴 수 있고, 찾을 대상을 글로 입력할 수도 있습니다.',
          '**형식.** PLY, SOG, SPZ, GLB, USD 등을 가져오고 내보내며 단독 HTML 뷰어도 만듭니다.',
          '**자동화.** Python 플러그인과 MCP 서버로 스크립트나 AI 에이전트가 앱을 제어합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 복원은 내 GPU에서 실행됩니다.** Depth Anything 3 같은 모델 가중치는 첫 사용 때 내려받아 해시로 확인합니다.',
          '온라인 갤러리나 SuperSplat 같은 선택적 업로드는 완성된 장면을 해당 서비스로 보냅니다. 포털은 방침에 따라 IP 주소를 포함한 계정, 결제, 다운로드 정보를 처리합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '데스크톱 앱의 원격 측정에 관한 설명은 찾지 못했고 네트워크 트래픽도 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**NVIDIA 카드를 가지고** 장소나 물체를 촬영해 내보내기까지 한 도구로 하려는 사용자.',
          '**공개 코드와 스크립트를 원하는** 연구자와 플러그인 개발자.',
          '**Mac이나 AMD, Intel 그래픽 사용자에게는 맞지 않습니다.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 릴리스 노트의 수치는 프로젝트가 직접 측정한 값입니다.',
          '**Linux 실행 파일.** 공식 배포본은 찾지 못했습니다.',
          '**모델 라이선스.** 노트는 Depth Anything 3와 AnyCalib이 Apache-2.0이라고 밝힙니다. 상업적 사용 전에 다른 가중치의 조건도 확인하십시오.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안 비교',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Modly](/ko/power-local-llm/modly-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '주요 차이': '이미지 한 장이나 프롬프트로 메시를 생성하며 촬영 장면 복원은 아님',
          },
          {
            '앱': '[CozyClay](/ko/power-local-llm/cozyclay-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '라이선스': 'AGPL-3.0',
            '주요 차이': '촬영 구도를 짜는 3D 프리비즈이며 복원 도구가 아님',
          },
          {
            '앱': '[ComfyUI](/ko/power-local-llm/comfyui-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'GPL 3.0',
            '주요 차이': '노드 기반 생성 워크플로로 용도가 다름',
          },
        ],
        note: '인접한 문제를 다루는 도구들이며 어느 것도 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '다른 도구로 만든 splat을 편집할 수 있습니까?',
            a: '네. 프로젝트에 따르면 PLY, SOG, SPZ 파일을 열어 정리한 뒤 내보낼 수 있습니다.',
          },
          {
            q: 'Mac에서 실행됩니까?',
            a: 'Mac 빌드나 Apple GPU 지원은 언급이 없으며 NVIDIA 카드가 필요합니다.',
          },
          {
            q: 'COLMAP이 필요합니까?',
            a: '발표 글에 따르면 영상 입력은 0.5.5부터 필요 없습니다. COLMAP 데이터셋은 계속 지원합니다.',
          },
          {
            q: '버그는 어디에 알립니까?',
            a: 'GitHub나 Discord입니다. 유료 회원은 포털로도 접수할 수 있으며, 앱 관련 신고는 공개 GitHub 이슈로 게시됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'LichtFeld Studio는 NVIDIA 카드가 있고 Gaussian Splat을 로컬에서 학습하고 정리하려는 사람에게 활발히 개발 중인 선택지입니다. 직접 빌드할지 Windows판을 살지 먼저 정하고, 어느 쪽이든 GPU부터 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[lichtfeld.io](https://lichtfeld.io), [0.5.5 발표 글](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/), [편집기 안내](https://lichtfeld.io/gaussian-splat-editor/)(2026년 12월 25일 확인).',
          '[GitHub 저장소](https://github.com/MrNeRF/LichtFeld-Studio)와 [0.5.5 릴리스](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).',
          '[LichtFeld 포털](https://portal.lichtfeld.io/)의 [약관](https://portal.lichtfeld.io/terms/)과 [개인정보 처리방침](https://portal.lichtfeld.io/privacy/).',
          '[위키 FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Modly 리뷰](/ko/power-local-llm/modly-review) — 로컬 이미지-3D 생성.',
          '[CozyClay 리뷰](/ko/power-local-llm/cozyclay-review) — 오픈소스 3D 프리비즈.',
          '[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — 노드 기반 로컬 생성.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
