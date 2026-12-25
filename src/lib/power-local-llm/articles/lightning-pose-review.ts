// Lightning Pose Review: MIT code, non-commercial mouse weights
// Slug: lightning-pose-review
// Companion to: label-studio-review, cvat-review, labelme-review, fiftyone-review
// Sources (all read 2026-12-25, no hands-on testing): lightning-pose.readthedocs.io (installation, OS support, FAQ, Mighty Mouse, import),
// GitHub paninski-lab/lightning-pose and lightning-pose-app (README, source, changelog, issues, releases), Hugging Face model card.
// No founder-review badge. Last upstream update 2026-12-22 (release 2.5.2) => no stale warning.
// Free software, no prices, so no currency localisation needed.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://lightning-pose.readthedocs.io/en/latest/',
    nugget: {
      angle: 'MIT code, non-commercial mouse weights',
      fact: 'The code is MIT, but the pre-trained Mighty Mouse weights are published under CC BY-NC 4.0.',
      sourceUrl: 'https://huggingface.co/paninski-lab/mightymouse-v14-base',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose: MIT Code, but Non-Commercial Mouse Weights',
    seoTitle: 'Lightning Pose: MIT Code, but Non-Commercial Mouse Weights',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) is an open-source package and browser app that tracks animal body parts in video: you label frames, train a model and run it on your own computer. This review is based on the project documentation, both GitHub repositories and the Hugging Face model card, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Lightning Pose code is MIT, but its Mighty Mouse weights are CC BY-NC 4.0. The browser app also adds Umami analytics unless you set DO_NOT_TRACK=1.',
    twitterDescription: 'Lightning Pose review: MIT code, non-commercial pre-trained mouse weights, analytics on by default in the app, and what each operating system supports.',
    audience: 'Researchers who track animal poses in video and want to know the licence terms, hardware needs, operating system limits and data flow of Lightning Pose before installing it.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose review',
    targetKeywords: [
      'lightning pose',
      'lightning pose review',
      'lightning pose install',
      'animal pose estimation local',
      'lightning pose windows',
      'lightning pose license',
      'mighty mouse pose model',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Lightning Pose code is MIT-licensed, but its pre-trained mouse model, Mighty Mouse, is published under CC BY-NC 4.0, which rules out commercial use.** **Check that split first if your lab works with a company or sells a product.**',
    quickAnswerTop: {
      en: {
        question: 'Does Lightning Pose run on your own computer?',
        answer: 'Yes. It installs with pip and you use it in a browser at a local address or from the command line. The maintainers recommend Linux or WSL2 with an NVIDIA GPU for training.',
        bullets: [
          'Free to install, with no paid plan found.',
          'Imports labels from DeepLabCut and single-view SLEAP projects.',
          'macOS and native Windows work with limits.',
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
        label: 'What Is Lightning Pose?',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements by System',
        anchor: 'requirements',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Network Use and Licences',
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
            text: 'Lightning Pose is a free tool that trains models to find animal body parts in video on your own hardware.',
          },
          {
            type: 'plain-terms',
            text: 'You mark points on a few video frames, the software learns them, and it then finds those points in the rest of your videos.',
          },
        ],
        items: [
          'Current release: 2.5.2 of the core package on 22 December 2026 (app 2.5.0.2 on 18 December), so no stale-project warning applies.',
          'Ready-made model: Mighty Mouse tracks 42 points on head-fixed mice without labeling or training.',
          'Privacy: the app loads web analytics by default; an environment variable turns this off.',
          'Maintainers: Karan Sikka and Matt Whiteway of Columbia University, per the README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on documentation and source code read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Lightning Pose, so tracking accuracy and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Lightning Pose',
        content: '**Two things the install command does not tell you: which parts are free for commercial work, and what the app sends out.**',
        items: [
          'Easy to miss: unlike the code, the pre-trained weights carry a non-commercial licence, and the DINOv3 licence also applies to the DINOv3-derived parts; the install command mentions neither ([Mighty Mouse guide](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html), [model card](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          'Known limit: the [OS support page](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) lists missing features on macOS and native Windows.',
          'Be careful: the app adds analytics to its page unless DO_NOT_TRACK=1 is set ([app source](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          'Alternatives: [Label Studio](/power-local-llm/label-studio-review), [CVAT](/power-local-llm/cvat-review) or [Labelme](/power-local-llm/labelme-review) if you only need to label images.',
          'What this page adds: licences, per-system limits and network behaviour in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Lightning Pose.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'What Is Lightning Pose?',
        content: [
          '**Lightning Pose is a pose estimation toolkit: it learns where chosen points are on an animal and follows them through video, from one camera or several.** The [core repository](https://github.com/paninski-lab/lightning-pose) holds training and prediction, and the [app repository](https://github.com/paninski-lab/lightning-pose-app) holds the browser interface.',
          'The maintainers describe it as built for multi-view and single-view animal pose estimation with transformer models. Its methods are published in [Nature Methods (2024)](https://rdcu.be/dLP3z) and in a [2026 preprint](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1), which are the authors’ own results.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You install Lightning Pose from a terminal into a Python environment; no desktop installer is offered.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Linux / WSL2 install',
            'How to get it': '`pip install lightning-pose lightning-pose-app` after FFmpeg and a conda environment ([guide](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            Option: 'Start the app',
            'How to get it': '`litpose run_app`, then open the address shown (port 8080 by default)',
          },
          {
            Option: 'Website',
            'How to get it': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; no paid plan found',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No privacy policy page found on the documentation site or in the repositories',
          },
          {
            Option: 'No local NVIDIA GPU',
            'How to get it': 'The README points to a Lightning AI cloud template, which is not a local setup',
          },
        ],
        note: 'Version reviewed: 2.5.2, released on 22 December 2026 per GitHub and PyPI; the app package is 2.5.0.2. The release page carries no downloadable installer.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements by System',
        content: [
          '**Full functionality needs Linux or Windows with WSL2 and an NVIDIA GPU with a CUDA 12 driver.**',
        ],
        columns: [
          'System',
          'What the documentation says',
        ],
        rows: [
          {
            System: 'Linux / WSL2',
            'What the documentation says': 'All features with an NVIDIA GPU; CPU only without one, and no semi-supervised training',
          },
          {
            System: 'macOS',
            'What the documentation says': 'Good for labeling and review; training and prediction run on the CPU, also on Apple Silicon',
          },
          {
            System: 'Windows (native)',
            'What the documentation says': 'No semi-supervised training; some app features, including viewing predictions, do not work yet',
          },
          {
            System: 'GPU memory',
            'What the documentation says': 'At least 8 GB recommended, preferably 16 GB',
          },
          {
            System: 'Videos',
            'What the documentation says': 'mp4 with the h.264 codec',
          },
          {
            System: 'Python',
            'What the documentation says': '3.10 or newer',
          },
        ],
        note: 'The README says Linux or WSL with an NVIDIA GPU is required, while the newer [OS support page](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) lists partial macOS and Windows support; its macOS test machine was an Apple M2 with 8 GB.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**These come from the documentation and repositories; none was tested here.**',
        ],
        items: [
          '**Labeling in the browser.** Extract frames from videos, place keypoints and, with camera calibration, label multiple views with help from 3D triangulation.',
          '**Training options.** Supervised models, temporal context networks, semi-supervised losses that use unlabeled video, and multiview transformers.',
          '**Smoothing.** The separate Ensemble Kalman Smoother combines several models and works with 3D calibration.',
          '**Import.** `litpose convert` brings in DeepLabCut projects and single-view SLEAP exports ([import guide](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** A ready-made model for mouse face, ears, tongue and forelimbs, in a base and a smaller size ([guide](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Network Use and Licences',
        content: [
          '**Lightning Pose App adds an Umami analytics script to the page in your browser unless you start it with `DO_NOT_TRACK=1`.** It prints a notice about this in the terminal at start. The app also asks PyPI for a newer version; per the [upgrade check code](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py), it then stops with an upgrade prompt unless `LP_IGNORE_UPGRADE=1` is set.',
          'The code of both repositories is MIT. The [Mighty Mouse weights](https://huggingface.co/paninski-lab/mightymouse-v14-base) are CC BY-NC 4.0 and download from Hugging Face on first use; after that they are cached and work offline, per the documentation. The documentation says the DINOv3 licence also applies to the DINOv3-derived parts of that model. The app server listens on 127.0.0.1 unless you pass another host.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These points come from reading the source code and model card, not from watching network traffic. Models you train on your own labels are a different case from the pre-trained weights; ask your legal office if commercial use matters.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Neuroscience and behaviour labs** that have video, an NVIDIA GPU and want to train on their own keypoints.',
          '**Multi-camera setups** that need views combined, ideally with camera calibration.',
          '**Teams moving from DeepLabCut or SLEAP** who want to try semi-supervised training on existing labels.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The README says a typical model on about 200 labeled frames trains in about 20 minutes on a T4 GPU; that is the maintainers’ figure.',
          '**The app without internet.** PromptQuorum did not run it offline or inspect its traffic.',
          '**Windows fixes.** Several Windows issues in the [app tracker](https://github.com/paninski-lab/lightning-pose-app/issues) were open on the day of reading.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'What it is',
          'Licence',
          'Pick it when',
        ],
        rows: [
          {
            App: '[Label Studio](/power-local-llm/label-studio-review)',
            'What it is': 'Self-hosted labeling web app for many data types',
            Licence: 'Apache-2.0 (community)',
            'Pick it when': 'You label mixed data and train elsewhere',
          },
          {
            App: '[CVAT](/power-local-llm/cvat-review)',
            'What it is': 'Self-hosted annotation server for images, video and 3D',
            Licence: 'MIT (community)',
            'Pick it when': 'Several people label and review together',
          },
          {
            App: '[Labelme](/power-local-llm/labelme-review)',
            'What it is': 'Desktop image annotation with AI drafting',
            Licence: 'GPL-3.0 package / paid app',
            'Pick it when': 'You want a desktop window, not a server',
          },
        ],
        note: 'These are annotation tools rather than animal pose training pipelines; none was tested against Lightning Pose.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Lightning Pose commercially?',
            a: 'The MIT code allows commercial use under its terms. The pre-trained Mighty Mouse weights are non-commercial, so do not build a commercial workflow on them without separate permission.',
          },
          {
            q: 'Does it work on a Mac?',
            a: 'For labeling and reviewing, yes. The documentation says training there is very slow because the Apple GPU is not used, and Intel Macs were not tested.',
          },
          {
            q: 'Can I use it on animals other than mice?',
            a: 'Yes for models you train yourself, since you name the keypoints. Mighty Mouse is meant for mice and works best on head-fixed ones.',
          },
          {
            q: 'I have no NVIDIA GPU. What are my options?',
            a: 'You can label and view locally, run small jobs on the CPU, or use the cloud template the README links, which sends your data to a third party.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Lightning Pose is an actively updated, research-grade option for labs that want pose training on their own GPU, with documentation that is frank about what fails on macOS and Windows. The catches are a non-commercial licence on the ready-made mouse model, analytics that you must switch off yourself and a real setup in the terminal. Labs without Linux, WSL2 or an NVIDIA card should expect a labeling tool more than a training tool.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation](https://lightning-pose.readthedocs.io/en/latest/) — installation, OS support, FAQ and Mighty Mouse guide, read 25 December 2026.',
          '[lightning-pose on GitHub](https://github.com/paninski-lab/lightning-pose) — README, licence and releases, read 25 December 2026.',
          '[lightning-pose-app on GitHub](https://github.com/paninski-lab/lightning-pose-app) — app source, changelog and issues, read 25 December 2026.',
          '[Mighty Mouse model card](https://huggingface.co/paninski-lab/mightymouse-v14-base) — licence, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Label Studio Review](/power-local-llm/label-studio-review) — self-hosted labeling with model pre-labeling.',
          '[CVAT Review](/power-local-llm/cvat-review) — annotation server for teams.',
          '[Labelme Review](/power-local-llm/labelme-review) — desktop image annotation.',
          '[FiftyOne Review](/power-local-llm/fiftyone-review) — inspect and curate vision datasets.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Lightning Pose: MIT Code, but Non-Commercial Mouse Weights',
      description: 'Lightning Pose code is MIT while its pre-trained mouse weights are CC BY-NC 4.0. Hardware, operating system limits and analytics default.',
      url: 'https://www.promptquorum.com/power-local-llm/lightning-pose-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Researchers tracking animal poses in video',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Lightning Pose',
          url: 'https://lightning-pose.readthedocs.io/en/latest/',
          softwareVersion: '2.5.2',
          operatingSystem: 'Linux, Windows, macOS',
          applicationCategory: 'DeveloperApplication',
          license: 'https://opensource.org/license/mit',
        },
        {
          '@type': 'Thing',
          name: 'Animal pose estimation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/lightning-pose-review',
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
          name: 'Lightning Pose Review',
          item: 'https://www.promptquorum.com/power-local-llm/lightning-pose-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose: MIT-Code, aber Mausmodell nicht kommerziell',
    seoTitle: 'Lightning Pose: MIT-Code, Mausmodell nicht kommerziell',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) ist ein Open-Source-Paket mit Browser-App, das Körperteile von Tieren in Videos verfolgt: Sie markieren Einzelbilder, trainieren ein Modell und führen es auf dem eigenen Rechner aus. Diese Rezension stützt sich auf die Projektdokumentation, beide GitHub-Repositories und die Modellkarte bei Hugging Face, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Der Code von Lightning Pose ist MIT, die Mighty-Mouse-Gewichte sind CC BY-NC 4.0. Die Browser-App lädt Umami-Analyse, außer mit DO_NOT_TRACK=1.',
    twitterDescription: 'Lightning Pose im Überblick: MIT-Code, nicht kommerzielle Mausgewichte, Analyse in der App standardmäßig an und Unterstützung je Betriebssystem.',
    audience: 'Forschende, die Tierposen in Videos verfolgen und vor der Installation Lizenz, Hardwarebedarf, Grenzen je Betriebssystem und Datenfluss von Lightning Pose kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose Rezension',
    targetKeywords: [
      'lightning pose',
      'lightning pose test',
      'lightning pose installieren',
      'posenschätzung tiere lokal',
      'lightning pose windows',
      'lightning pose lizenz',
      'mighty mouse modell',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Der Code von Lightning Pose steht unter MIT-Lizenz, das vortrainierte Mausmodell Mighty Mouse aber unter CC BY-NC 4.0, was eine kommerzielle Nutzung ausschließt.** **Prüfen Sie diese Trennung zuerst, wenn Ihr Labor mit einem Unternehmen arbeitet oder ein Produkt verkauft.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Lightning Pose auf dem eigenen Rechner?',
        answer: 'Ja. Es wird mit pip installiert und im Browser unter einer lokalen Adresse oder über die Kommandozeile bedient. Die Maintainer empfehlen zum Trainieren Linux oder WSL2 mit NVIDIA-GPU.',
        bullets: [
          'Kostenlos installierbar, ein Bezahltarif wurde nicht gefunden.',
          'Importiert Labels aus DeepLabCut und SLEAP-Projekten mit einer Ansicht.',
          'macOS und natives Windows funktionieren mit Einschränkungen.',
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
        label: 'Was ist Lightning Pose?',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen je System',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Netzwerkzugriffe und Lizenzen',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die Software eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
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
        label: 'Weiterführende Artikel',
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
            text: 'Lightning Pose ist ein kostenloses Werkzeug, das auf eigener Hardware Modelle trainiert, die Körperteile von Tieren in Videos finden.',
          },
          {
            type: 'plain-terms',
            text: 'Sie markieren Punkte auf einigen Videobildern, die Software lernt sie und findet sie danach in Ihren übrigen Videos.',
          },
        ],
        items: [
          'Aktueller Stand: Version 2.5.2 des Kernpakets vom 22. Dezember 2026 (App 2.5.0.2 vom 18. Dezember), daher kein Warnhinweis für veraltete Projekte.',
          'Fertiges Modell: Mighty Mouse verfolgt 42 Punkte an kopffixierten Mäusen ohne Labeln oder Training.',
          'Datenschutz: Die App lädt standardmäßig Webanalyse; eine Umgebungsvariable schaltet sie ab.',
          'Maintainer: Karan Sikka und Matt Whiteway von der Columbia University, laut README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Dokumentation und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat Lightning Pose weder installiert noch ausgeführt oder gemessen; Genauigkeit und Tempo werden daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Lightning Pose installieren',
        content: '**Zwei Dinge verrät der Installationsbefehl nicht: was für kommerzielle Arbeit frei ist und was die App nach außen sendet.**',
        items: [
          'Leicht zu übersehen: Anders als der Code haben die vortrainierten Gewichte eine nicht kommerzielle Lizenz, und für die aus DINOv3 abgeleiteten Teile gilt zusätzlich die DINOv3-Lizenz; der Installationsbefehl nennt beides nicht ([Mighty-Mouse-Anleitung](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html), [Modellkarte](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          'Bekannte Grenze: Die [Seite zur Systemunterstützung](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) nennt fehlende Funktionen unter macOS und nativem Windows.',
          'Vorsicht: Die App fügt ihrer Seite Analyse hinzu, sofern DO_NOT_TRACK=1 nicht gesetzt ist ([App-Quellcode](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          'Alternativen: [Label Studio](/de/power-local-llm/label-studio-review), [CVAT](/de/power-local-llm/cvat-review) oder [Labelme](/de/power-local-llm/labelme-review), wenn Sie nur Bilder labeln müssen.',
          'Was diese Seite ergänzt: Lizenzen, Grenzen je System und Netzwerkverhalten an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Lightning Pose nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'Was ist Lightning Pose?',
        content: [
          '**Lightning Pose ist ein Werkzeugkasten zur Posenschätzung: Er lernt, wo gewählte Punkte an einem Tier liegen, und verfolgt sie durch Videos, mit einer oder mehreren Kameras.** Das [Kern-Repository](https://github.com/paninski-lab/lightning-pose) enthält Training und Vorhersage, das [App-Repository](https://github.com/paninski-lab/lightning-pose-app) die Browser-Oberfläche.',
          'Die Maintainer beschreiben es als Werkzeug für Posenschätzung bei Tieren mit einer oder mehreren Ansichten auf Basis von Transformer-Modellen. Die Methoden sind in [Nature Methods (2024)](https://rdcu.be/dLP3z) und in einem [Preprint von 2026](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1) veröffentlicht; das sind Ergebnisse der Autoren selbst.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Lightning Pose wird im Terminal in eine Python-Umgebung installiert; einen Desktop-Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Installation Linux / WSL2',
            Bezug: '`pip install lightning-pose lightning-pose-app` nach FFmpeg und einer conda-Umgebung ([Anleitung](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            Option: 'App starten',
            Bezug: '`litpose run_app`, dann die angezeigte Adresse öffnen (standardmäßig Port 8080)',
          },
          {
            Option: 'Website',
            Bezug: '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos; kein Bezahltarif gefunden',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: 'Weder auf der Dokumentationsseite noch in den Repositories gefunden',
          },
          {
            Option: 'Ohne lokale NVIDIA-GPU',
            Bezug: 'Das README verweist auf eine Cloud-Vorlage bei Lightning AI, also keine lokale Lösung',
          },
        ],
        note: 'Geprüfte Version: 2.5.2, veröffentlicht am 22. Dezember 2026 laut GitHub und PyPI; das App-Paket hat die Version 2.5.0.2. Die Release-Seite enthält keinen Installer zum Herunterladen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen je System',
        content: [
          '**Den vollen Funktionsumfang gibt es unter Linux oder Windows mit WSL2 und einer NVIDIA-GPU mit CUDA-12-Treiber.**',
        ],
        columns: [
          'System',
          'Laut Dokumentation',
        ],
        rows: [
          {
            System: 'Linux / WSL2',
            'Laut Dokumentation': 'Alle Funktionen mit NVIDIA-GPU; ohne nur CPU und kein teilüberwachtes Training',
          },
          {
            System: 'macOS',
            'Laut Dokumentation': 'Gut zum Labeln und Prüfen; Training und Vorhersage auf der CPU, auch auf Apple Silicon',
          },
          {
            System: 'Windows (nativ)',
            'Laut Dokumentation': 'Kein teilüberwachtes Training; manche App-Funktionen, etwa die Anzeige von Vorhersagen, gehen noch nicht',
          },
          {
            System: 'GPU-Speicher',
            'Laut Dokumentation': 'Mindestens 8 GB empfohlen, besser 16 GB',
          },
          {
            System: 'Videos',
            'Laut Dokumentation': 'mp4 mit h.264-Codec',
          },
          {
            System: 'Python',
            'Laut Dokumentation': '3.10 oder neuer',
          },
        ],
        note: 'Das README verlangt Linux oder WSL mit NVIDIA-GPU, während die neuere [Seite zur Systemunterstützung](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) eine teilweise Unterstützung für macOS und Windows nennt; der macOS-Testrechner war ein Apple M2 mit 8 GB.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Angaben stammen aus Dokumentation und Repositories; keine davon wurde hier getestet.**',
        ],
        items: [
          '**Labeln im Browser.** Einzelbilder aus Videos ziehen, Schlüsselpunkte setzen und mit Kamerakalibrierung mehrere Ansichten mithilfe von 3D-Triangulation labeln.',
          '**Trainingsarten.** Überwachte Modelle, zeitliche Kontextnetze, teilüberwachte Verluste, die ungelabelte Videos nutzen, und Multiview-Transformer.',
          '**Glättung.** Der separate Ensemble Kalman Smoother kombiniert mehrere Modelle und arbeitet mit 3D-Kalibrierung.',
          '**Import.** `litpose convert` übernimmt DeepLabCut-Projekte und SLEAP-Exporte mit einer Ansicht ([Importanleitung](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** Ein fertiges Modell für Gesicht, Ohren, Zunge und Vorderbeine von Mäusen in einer Basis- und einer kleineren Größe ([Anleitung](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Netzwerkzugriffe und Lizenzen',
        content: [
          '**Die Lightning Pose App fügt der Seite im Browser ein Umami-Analyseskript hinzu, außer Sie starten sie mit `DO_NOT_TRACK=1`.** Beim Start gibt sie dazu einen Hinweis im Terminal aus. Außerdem fragt die App bei PyPI nach einer neueren Version; laut dem [Code der Update-Prüfung](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py) beendet sie sich dann mit einem Update-Hinweis, sofern `LP_IGNORE_UPGRADE=1` nicht gesetzt ist.',
          'Der Code beider Repositories steht unter MIT. Die [Mighty-Mouse-Gewichte](https://huggingface.co/paninski-lab/mightymouse-v14-base) sind CC BY-NC 4.0 und werden beim ersten Einsatz von Hugging Face geladen; danach liegen sie im Cache und funktionieren laut Dokumentation offline. Laut Dokumentation gilt für die aus DINOv3 abgeleiteten Teile des Modells zusätzlich die DINOv3-Lizenz. Der App-Server lauscht auf 127.0.0.1, sofern Sie keinen anderen Host angeben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Punkte beruhen auf dem Lesen von Quellcode und Modellkarte, nicht auf beobachtetem Netzwerkverkehr. Selbst trainierte Modelle auf eigenen Labels sind ein anderer Fall als die vortrainierten Gewichte; fragen Sie Ihre Rechtsabteilung, wenn kommerzielle Nutzung eine Rolle spielt.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Neurowissenschaftliche und Verhaltenslabore** mit Videos und NVIDIA-GPU, die eigene Schlüsselpunkte trainieren wollen.',
          '**Aufbauten mit mehreren Kameras**, deren Ansichten kombiniert werden sollen, idealerweise mit Kalibrierung.',
          '**Teams, die von DeepLabCut oder SLEAP kommen** und teilüberwachtes Training mit vorhandenen Labels ausprobieren möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Tempo.** Laut README trainiert ein typisches Modell mit rund 200 gelabelten Bildern auf einer T4-GPU in etwa 20 Minuten; das ist eine Angabe der Maintainer.',
          '**Die App ohne Internet.** PromptQuorum hat sie weder offline betrieben noch ihren Datenverkehr untersucht.',
          '**Windows-Korrekturen.** Am Tag der Prüfung waren im [App-Tracker](https://github.com/paninski-lab/lightning-pose-app/issues) mehrere Windows-Probleme offen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Was es ist',
          'Lizenz',
          'Sinnvoll, wenn',
        ],
        rows: [
          {
            App: '[Label Studio](/de/power-local-llm/label-studio-review)',
            'Was es ist': 'Selbst gehostete Labeling-Web-App für viele Datentypen',
            Lizenz: 'Apache-2.0 (Community)',
            'Sinnvoll, wenn': 'Sie gemischte Daten labeln und woanders trainieren',
          },
          {
            App: '[CVAT](/de/power-local-llm/cvat-review)',
            'Was es ist': 'Selbst gehosteter Annotationsserver für Bilder, Video und 3D',
            Lizenz: 'MIT (Community)',
            'Sinnvoll, wenn': 'Mehrere Personen gemeinsam labeln und prüfen',
          },
          {
            App: '[Labelme](/de/power-local-llm/labelme-review)',
            'Was es ist': 'Desktop-Bildannotation mit KI-Vorschlägen',
            Lizenz: 'GPL-3.0-Paket / bezahlte App',
            'Sinnvoll, wenn': 'Sie ein Desktop-Fenster statt eines Servers wollen',
          },
        ],
        note: 'Das sind Annotationswerkzeuge, keine Trainingsketten für Tierposen; keines wurde gegen Lightning Pose getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Darf ich Lightning Pose kommerziell nutzen?',
            a: 'Die MIT-Lizenz des Codes erlaubt kommerzielle Nutzung zu ihren Bedingungen. Die vortrainierten Mighty-Mouse-Gewichte sind nicht kommerziell; bauen Sie ohne gesonderte Erlaubnis keinen kommerziellen Ablauf darauf auf.',
          },
          {
            q: 'Läuft es auf dem Mac?',
            a: 'Zum Labeln und Prüfen ja. Laut Dokumentation ist das Training dort sehr langsam, weil die Apple-GPU nicht genutzt wird; Intel-Macs wurden nicht getestet.',
          },
          {
            q: 'Kann ich es für andere Tiere als Mäuse nutzen?',
            a: 'Ja, für selbst trainierte Modelle, denn die Schlüsselpunkte benennen Sie selbst. Mighty Mouse ist für Mäuse gedacht und funktioniert am besten bei kopffixierten Tieren.',
          },
          {
            q: 'Ich habe keine NVIDIA-GPU. Was geht dann?',
            a: 'Sie können lokal labeln und ansehen, kleine Aufgaben auf der CPU rechnen oder die im README verlinkte Cloud-Vorlage nutzen, womit Ihre Daten an einen Dritten gehen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Lightning Pose ist eine aktiv gepflegte Lösung auf Forschungsniveau für Labore, die Posen auf der eigenen GPU trainieren wollen, mit einer Dokumentation, die offen benennt, was unter macOS und Windows nicht geht. Die Haken: eine nicht kommerzielle Lizenz beim fertigen Mausmodell, Analyse, die man selbst abschalten muss, und eine echte Einrichtung im Terminal. Labore ohne Linux, WSL2 oder NVIDIA-Karte sollten eher ein Labeling- als ein Trainingswerkzeug erwarten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dokumentation](https://lightning-pose.readthedocs.io/en/latest/) — Installation, Systemunterstützung, FAQ und Mighty-Mouse-Anleitung, gelesen am 25. Dezember 2026.',
          '[lightning-pose auf GitHub](https://github.com/paninski-lab/lightning-pose) — README, Lizenz und Releases, gelesen am 25. Dezember 2026.',
          '[lightning-pose-app auf GitHub](https://github.com/paninski-lab/lightning-pose-app) — App-Quellcode, Änderungsprotokoll und Issues, gelesen am 25. Dezember 2026.',
          '[Modellkarte Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) — Lizenz, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Label Studio Rezension](/de/power-local-llm/label-studio-review) — selbst gehostetes Labeln mit Modell-Vorlabeln.',
          '[CVAT Rezension](/de/power-local-llm/cvat-review) — Annotationsserver für Teams.',
          '[Labelme Rezension](/de/power-local-llm/labelme-review) — Bildannotation am Desktop.',
          '[FiftyOne Rezension](/de/power-local-llm/fiftyone-review) — Bilddatensätze prüfen und kuratieren.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose : code MIT, mais modèle souris non commercial',
    seoTitle: 'Lightning Pose : code MIT, modèle souris non commercial',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) est un paquet open source avec application web qui suit les parties du corps d’un animal dans des vidéos : vous annotez des images, entraînez un modèle et l’exécutez sur votre machine. Cet avis repose sur la documentation du projet, les deux dépôts GitHub et la fiche du modèle sur Hugging Face, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Le code de Lightning Pose est sous MIT, les poids Mighty Mouse sous CC BY-NC 4.0. L’application web ajoute l’analyse Umami sauf avec DO_NOT_TRACK=1.',
    twitterDescription: 'Avis Lightning Pose : code MIT, poids souris non commerciaux, analyse activée par défaut dans l’application et prise en charge selon le système.',
    audience: 'Chercheurs qui suivent des poses animales en vidéo et veulent connaître la licence, le matériel, les limites par système et les flux de données avant d’installer Lightning Pose.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose avis',
    targetKeywords: [
      'lightning pose',
      'lightning pose avis',
      'installer lightning pose',
      'estimation de pose animale locale',
      'lightning pose windows',
      'lightning pose licence',
      'modèle mighty mouse',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Le code de Lightning Pose est sous licence MIT, mais le modèle souris préentraîné, Mighty Mouse, est publié sous CC BY-NC 4.0, ce qui exclut tout usage commercial.** **Vérifiez d’abord ce point si votre laboratoire travaille avec une entreprise ou vend un produit.**',
    quickAnswerTop: {
      fr: {
        question: 'Lightning Pose s’exécute-t-il sur votre propre ordinateur ?',
        answer: 'Oui. Il s’installe avec pip et s’utilise dans le navigateur à une adresse locale ou en ligne de commande. Les mainteneurs recommandent Linux ou WSL2 avec un GPU NVIDIA pour l’entraînement.',
        bullets: [
          'Installation gratuite, aucune offre payante trouvée.',
          'Importe les annotations de DeepLabCut et des projets SLEAP à une vue.',
          'macOS et Windows natif fonctionnent avec des limites.',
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
        label: 'Qu’est-ce que Lightning Pose ?',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: 'Où le trouver',
        anchor: 'get-it',
      },
      {
        label: 'Exigences selon le système',
        anchor: 'requirements',
      },
      {
        label: 'Fonctionnalités',
        anchor: 'key-features',
      },
      {
        label: 'Accès réseau et licences',
        anchor: 'privacy',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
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
            text: 'Lightning Pose est un outil gratuit qui entraîne sur votre matériel des modèles repérant les parties du corps d’un animal dans des vidéos.',
          },
          {
            type: 'plain-terms',
            text: 'Vous marquez des points sur quelques images, le logiciel les apprend puis les retrouve dans le reste de vos vidéos.',
          },
        ],
        items: [
          'Version actuelle : 2.5.2 du paquet principal le 22 décembre 2026 (application 2.5.0.2 le 18 décembre), aucun avertissement de projet abandonné ne s’applique.',
          'Modèle prêt à l’emploi : Mighty Mouse suit 42 points sur des souris tête fixée, sans annotation ni entraînement.',
          'Confidentialité : l’application charge par défaut une analyse web ; une variable d’environnement la désactive.',
          'Mainteneurs : Karan Sikka et Matt Whiteway de l’université Columbia, selon le README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après la documentation et le code source lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Lightning Pose ; la précision et la vitesse ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Lightning Pose',
        content: '**La commande d’installation ne dit pas deux choses : ce qui est libre pour un usage commercial et ce que l’application envoie.**',
        items: [
          'Facile à manquer : contrairement au code, les poids préentraînés ont une licence non commerciale, et la licence DINOv3 s’applique aussi aux parties dérivées de DINOv3 ; la commande d’installation ne mentionne ni l’une ni l’autre ([guide Mighty Mouse](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html), [fiche du modèle](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          'Limite connue : la [page de prise en charge des systèmes](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) liste des fonctions absentes sur macOS et Windows natif.',
          'Prudence : l’application ajoute une analyse à sa page sauf si DO_NOT_TRACK=1 est défini ([code de l’application](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          'Alternatives : [Label Studio](/fr/power-local-llm/label-studio-review), [CVAT](/fr/power-local-llm/cvat-review) ou [Labelme](/fr/power-local-llm/labelme-review) si vous devez seulement annoter des images.',
          'Ce que cette page ajoute : licences, limites par système et comportement réseau au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Lightning Pose.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'Qu’est-ce que Lightning Pose ?',
        content: [
          '**Lightning Pose est une boîte à outils d’estimation de pose : elle apprend où se trouvent des points choisis sur un animal et les suit dans la vidéo, avec une ou plusieurs caméras.** Le [dépôt principal](https://github.com/paninski-lab/lightning-pose) contient l’entraînement et la prédiction, le [dépôt de l’application](https://github.com/paninski-lab/lightning-pose-app) l’interface web.',
          'Les mainteneurs le présentent comme conçu pour l’estimation de pose animale à une ou plusieurs vues avec des modèles transformer. Les méthodes sont publiées dans [Nature Methods (2024)](https://rdcu.be/dLP3z) et dans une [prépublication de 2026](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1), qui sont les résultats des auteurs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le trouver',
        content: [
          '**Lightning Pose s’installe depuis un terminal dans un environnement Python ; aucun installeur de bureau n’est proposé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Installation Linux / WSL2',
            'Comment l’obtenir': '`pip install lightning-pose lightning-pose-app` après FFmpeg et un environnement conda ([guide](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            Option: 'Lancer l’application',
            'Comment l’obtenir': '`litpose run_app`, puis ouvrir l’adresse affichée (port 8080 par défaut)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; aucune offre payante trouvée',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Introuvable sur le site de documentation et dans les dépôts',
          },
          {
            Option: 'Sans GPU NVIDIA local',
            'Comment l’obtenir': 'Le README renvoie à un modèle cloud Lightning AI, qui n’est pas une installation locale',
          },
        ],
        note: 'Version examinée : 2.5.2, publiée le 22 décembre 2026 selon GitHub et PyPI ; le paquet de l’application est en 2.5.0.2. La page de version ne contient aucun installeur.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Exigences selon le système',
        content: [
          '**L’ensemble des fonctions exige Linux ou Windows avec WSL2 et un GPU NVIDIA avec un pilote CUDA 12.**',
        ],
        columns: [
          'Système',
          'Selon la documentation',
        ],
        rows: [
          {
            'Système': 'Linux / WSL2',
            'Selon la documentation': 'Tout avec un GPU NVIDIA ; CPU seul sinon, sans entraînement semi-supervisé',
          },
          {
            'Système': 'macOS',
            'Selon la documentation': 'Bon pour annoter et vérifier ; entraînement et prédiction sur CPU, même sur Apple Silicon',
          },
          {
            'Système': 'Windows (natif)',
            'Selon la documentation': 'Pas d’entraînement semi-supervisé ; certaines fonctions, dont l’affichage des prédictions, manquent',
          },
          {
            'Système': 'Mémoire GPU',
            'Selon la documentation': 'Au moins 8 GB recommandés, de préférence 16 GB',
          },
          {
            'Système': 'Vidéos',
            'Selon la documentation': 'mp4 avec le codec h.264',
          },
          {
            'Système': 'Python',
            'Selon la documentation': '3.10 ou plus récent',
          },
        ],
        note: 'Le README exige Linux ou WSL avec un GPU NVIDIA, tandis que la [page plus récente sur les systèmes](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) indique une prise en charge partielle de macOS et Windows ; la machine macOS de test était un Apple M2 de 8 GB.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctionnalités',
        content: [
          '**Ces points viennent de la documentation et des dépôts ; aucun n’a été testé ici.**',
        ],
        items: [
          '**Annotation dans le navigateur.** Extraire des images, placer des points clés et, avec la calibration des caméras, annoter plusieurs vues à l’aide de la triangulation 3D.',
          '**Modes d’entraînement.** Modèles supervisés, réseaux à contexte temporel, pertes semi-supervisées exploitant des vidéos non annotées et transformers multivues.',
          '**Lissage.** L’Ensemble Kalman Smoother, distinct, combine plusieurs modèles et fonctionne avec la calibration 3D.',
          '**Import.** `litpose convert` reprend des projets DeepLabCut et des exports SLEAP à une vue ([guide d’import](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** Un modèle prêt pour la face, les oreilles, la langue et les membres antérieurs de la souris, en taille de base et réduite ([guide](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Accès réseau et licences',
        content: [
          '**L’application Lightning Pose ajoute un script d’analyse Umami à la page affichée dans le navigateur, sauf si vous la lancez avec `DO_NOT_TRACK=1`.** Elle l’annonce au démarrage dans le terminal. Elle demande aussi à PyPI s’il existe une version plus récente ; d’après le [code de vérification](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py), elle s’arrête alors avec une invite de mise à jour, sauf si `LP_IGNORE_UPGRADE=1` est défini.',
          'Le code des deux dépôts est sous MIT. Les [poids Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) sont sous CC BY-NC 4.0 et se téléchargent depuis Hugging Face à la première utilisation ; ensuite ils sont en cache et fonctionnent hors ligne, selon la documentation. Selon la documentation, la licence DINOv3 s’applique aussi aux parties du modèle dérivées de DINOv3. Le serveur de l’application écoute sur 127.0.0.1 sauf autre hôte indiqué.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces points viennent de la lecture du code et de la fiche du modèle, pas d’une observation du trafic. Les modèles que vous entraînez sur vos annotations sont un cas différent des poids préentraînés ; consultez votre service juridique si l’usage commercial compte.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Aux laboratoires de neurosciences et de comportement** qui ont des vidéos, un GPU NVIDIA et veulent entraîner leurs propres points clés.',
          '**Aux dispositifs à plusieurs caméras** dont il faut combiner les vues, idéalement avec calibration.',
          '**Aux équipes venant de DeepLabCut ou SLEAP** qui veulent essayer l’entraînement semi-supervisé sur leurs annotations.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Selon le README, un modèle type sur environ 200 images annotées s’entraîne en 20 minutes environ sur un GPU T4 ; c’est le chiffre des mainteneurs.',
          '**L’application sans internet.** PromptQuorum ne l’a pas exécutée hors ligne ni inspecté son trafic.',
          '**Correctifs Windows.** Plusieurs problèmes Windows du [suivi de l’application](https://github.com/paninski-lab/lightning-pose-app/issues) étaient ouverts le jour de la lecture.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Ce que c’est',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            Application: '[Label Studio](/fr/power-local-llm/label-studio-review)',
            'Ce que c’est': 'Application d’annotation auto-hébergée, nombreux types de données',
            Licence: 'Apache-2.0 (community)',
            'À choisir si': 'Vous annotez des données variées et entraînez ailleurs',
          },
          {
            Application: '[CVAT](/fr/power-local-llm/cvat-review)',
            'Ce que c’est': 'Serveur d’annotation auto-hébergé pour images, vidéo et 3D',
            Licence: 'MIT (community)',
            'À choisir si': 'Plusieurs personnes annotent et relisent',
          },
          {
            Application: '[Labelme](/fr/power-local-llm/labelme-review)',
            'Ce que c’est': 'Annotation d’images de bureau avec pré-tracé par IA',
            Licence: 'Paquet GPL-3.0 / application payante',
            'À choisir si': 'Vous voulez une fenêtre de bureau, pas un serveur',
          },
        ],
        note: 'Ce sont des outils d’annotation, pas des chaînes d’entraînement de pose animale ; aucun n’a été testé face à Lightning Pose.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser Lightning Pose à des fins commerciales ?',
            a: 'La licence MIT du code permet l’usage commercial selon ses conditions. Les poids préentraînés Mighty Mouse sont non commerciaux : ne bâtissez pas un flux commercial dessus sans autorisation distincte.',
          },
          {
            q: 'Fonctionne-t-il sur Mac ?',
            a: 'Pour annoter et vérifier, oui. Selon la documentation, l’entraînement y est très lent car le GPU Apple n’est pas utilisé ; les Mac Intel n’ont pas été testés.',
          },
          {
            q: 'Puis-je l’utiliser sur d’autres animaux que la souris ?',
            a: 'Oui avec vos propres modèles, puisque vous nommez les points clés. Mighty Mouse vise la souris et donne ses meilleurs résultats tête fixée.',
          },
          {
            q: 'Je n’ai pas de GPU NVIDIA. Que faire ?',
            a: 'Vous pouvez annoter et visualiser en local, lancer de petites tâches sur CPU ou utiliser le modèle cloud lié dans le README, ce qui envoie vos données à un tiers.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Lightning Pose est une option de niveau recherche, régulièrement mise à jour, pour les laboratoires qui veulent entraîner sur leur propre GPU, avec une documentation franche sur ce qui échoue sous macOS et Windows. Les réserves : une licence non commerciale pour le modèle souris, une analyse à désactiver soi-même et une vraie installation au terminal. Sans Linux, WSL2 ou carte NVIDIA, attendez-vous surtout à un outil d’annotation.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation](https://lightning-pose.readthedocs.io/en/latest/) — installation, systèmes, FAQ et guide Mighty Mouse, lue le 25 décembre 2026.',
          '[lightning-pose sur GitHub](https://github.com/paninski-lab/lightning-pose) — README, licence et versions, lus le 25 décembre 2026.',
          '[lightning-pose-app sur GitHub](https://github.com/paninski-lab/lightning-pose-app) — code, journal des modifications et tickets, lus le 25 décembre 2026.',
          '[Fiche du modèle Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) — licence, lue le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Label Studio](/fr/power-local-llm/label-studio-review) — annotation auto-hébergée avec pré-annotation par modèle.',
          '[Avis CVAT](/fr/power-local-llm/cvat-review) — serveur d’annotation pour les équipes.',
          '[Avis Labelme](/fr/power-local-llm/labelme-review) — annotation d’images sur ordinateur.',
          '[Avis FiftyOne](/fr/power-local-llm/fiftyone-review) — inspecter et trier des jeux de données de vision.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose: código MIT, pero el modelo de ratón no es comercial',
    seoTitle: 'Lightning Pose: código MIT, modelo de ratón no comercial',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) es un paquete de código abierto con una app en el navegador que sigue partes del cuerpo de animales en vídeo: etiquetas fotogramas, entrenas un modelo y lo ejecutas en tu propio equipo. Este análisis se basa en la documentación del proyecto, los dos repositorios de GitHub y la ficha del modelo en Hugging Face, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'El código de Lightning Pose es MIT, pero los pesos Mighty Mouse son CC BY-NC 4.0. La app web añade analítica Umami salvo si usas DO_NOT_TRACK=1.',
    twitterDescription: 'Análisis de Lightning Pose: código MIT, pesos de ratón no comerciales, analítica activada por defecto en la app y soporte según el sistema.',
    audience: 'Investigadores que siguen posturas animales en vídeo y quieren conocer la licencia, el hardware, los límites por sistema y el flujo de datos antes de instalar Lightning Pose.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose análisis',
    targetKeywords: [
      'lightning pose',
      'lightning pose opiniones',
      'instalar lightning pose',
      'estimación de pose animal local',
      'lightning pose windows',
      'lightning pose licencia',
      'modelo mighty mouse',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**El código de Lightning Pose tiene licencia MIT, pero el modelo de ratón preentrenado, Mighty Mouse, se publica bajo CC BY-NC 4.0, lo que excluye el uso comercial.** **Comprueba primero esta diferencia si tu laboratorio trabaja con una empresa o vende un producto.**',
    quickAnswerTop: {
      es: {
        question: '¿Lightning Pose funciona en tu propio ordenador?',
        answer: 'Sí. Se instala con pip y se usa en el navegador en una dirección local o desde la línea de comandos. Los responsables recomiendan Linux o WSL2 con una GPU NVIDIA para entrenar.',
        bullets: [
          'Instalación gratuita, sin plan de pago encontrado.',
          'Importa etiquetas de DeepLabCut y de proyectos SLEAP de una vista.',
          'macOS y Windows nativo funcionan con limitaciones.',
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
        label: '¿Qué es Lightning Pose?',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos según el sistema',
        anchor: 'requirements',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Uso de red y licencias',
        anchor: 'privacy',
      },
      {
        label: 'A quién le conviene',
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
            text: 'Lightning Pose es una herramienta gratuita que entrena en tu propio hardware modelos que localizan partes del cuerpo de animales en vídeo.',
          },
          {
            type: 'plain-terms',
            text: 'Marcas puntos en algunos fotogramas, el programa los aprende y después los encuentra en el resto de tus vídeos.',
          },
        ],
        items: [
          'Versión actual: 2.5.2 del paquete principal el 22 de diciembre de 2026 (app 2.5.0.2 el 18 de diciembre), así que no aplica el aviso de proyecto abandonado.',
          'Modelo listo: Mighty Mouse sigue 42 puntos en ratones con la cabeza fija, sin etiquetar ni entrenar.',
          'Privacidad: la app carga analítica web por defecto; una variable de entorno la desactiva.',
          'Responsables: Karan Sikka y Matt Whiteway, de la Universidad de Columbia, según el README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación y el código fuente leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Lightning Pose, así que no se evalúan la precisión ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Lightning Pose',
        content: '**Hay dos cosas que el comando de instalación no dice: qué partes son libres para uso comercial y qué envía la app.**',
        items: [
          'Fácil de pasar por alto: a diferencia del código, los pesos preentrenados tienen licencia no comercial, y la licencia DINOv3 también se aplica a las partes derivadas de DINOv3; el comando de instalación no menciona ninguna ([guía de Mighty Mouse](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html), [ficha del modelo](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          'Límite conocido: la [página de soporte por sistema](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) enumera funciones ausentes en macOS y Windows nativo.',
          'Cuidado: la app añade analítica a su página salvo que definas DO_NOT_TRACK=1 ([código de la app](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          'Alternativas: [Label Studio](/es/power-local-llm/label-studio-review), [CVAT](/es/power-local-llm/cvat-review) o [Labelme](/es/power-local-llm/labelme-review) si solo necesitas etiquetar imágenes.',
          'Lo que añade esta página: licencias, límites por sistema y comportamiento de red en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Lightning Pose.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: '¿Qué es Lightning Pose?',
        content: [
          '**Lightning Pose es un conjunto de herramientas de estimación de pose: aprende dónde están los puntos elegidos en un animal y los sigue en el vídeo, con una o varias cámaras.** El [repositorio principal](https://github.com/paninski-lab/lightning-pose) contiene el entrenamiento y la predicción, y el [repositorio de la app](https://github.com/paninski-lab/lightning-pose-app), la interfaz web.',
          'Sus responsables lo describen como pensado para estimar la pose de animales con una o varias vistas mediante modelos transformer. Los métodos están publicados en [Nature Methods (2024)](https://rdcu.be/dLP3z) y en un [preprint de 2026](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1), que son resultados de los propios autores.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Lightning Pose se instala desde un terminal en un entorno de Python; no se ofrece instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Instalación Linux / WSL2',
            'Cómo conseguirlo': '`pip install lightning-pose lightning-pose-app` tras FFmpeg y un entorno conda ([guía](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            'Opción': 'Arrancar la app',
            'Cómo conseguirlo': '`litpose run_app` y abre la dirección mostrada (puerto 8080 por defecto)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis; no se encontró plan de pago',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': 'No se encontró en la documentación ni en los repositorios',
          },
          {
            'Opción': 'Sin GPU NVIDIA local',
            'Cómo conseguirlo': 'El README remite a una plantilla en la nube de Lightning AI, que no es una instalación local',
          },
        ],
        note: 'Versión revisada: 2.5.2, publicada el 22 de diciembre de 2026 según GitHub y PyPI; el paquete de la app es la 2.5.0.2. La página de la versión no incluye instalador.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos según el sistema',
        content: [
          '**Todas las funciones requieren Linux o Windows con WSL2 y una GPU NVIDIA con controlador CUDA 12.**',
        ],
        columns: [
          'Sistema',
          'Qué dice la documentación',
        ],
        rows: [
          {
            Sistema: 'Linux / WSL2',
            'Qué dice la documentación': 'Todo con GPU NVIDIA; sin ella, solo CPU y sin entrenamiento semisupervisado',
          },
          {
            Sistema: 'macOS',
            'Qué dice la documentación': 'Bueno para etiquetar y revisar; entrena y predice en CPU, también en Apple Silicon',
          },
          {
            Sistema: 'Windows (nativo)',
            'Qué dice la documentación': 'Sin entrenamiento semisupervisado; faltan algunas funciones, como ver predicciones',
          },
          {
            Sistema: 'Memoria de GPU',
            'Qué dice la documentación': 'Se recomiendan al menos 8 GB, mejor 16 GB',
          },
          {
            Sistema: 'Vídeos',
            'Qué dice la documentación': 'mp4 con códec h.264',
          },
          {
            Sistema: 'Python',
            'Qué dice la documentación': '3.10 o posterior',
          },
        ],
        note: 'El README dice que se requiere Linux o WSL con GPU NVIDIA, mientras que la [página más reciente sobre sistemas](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) indica soporte parcial para macOS y Windows; el equipo macOS de prueba era un Apple M2 de 8 GB.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Proceden de la documentación y los repositorios; ninguna se ha probado aquí.**',
        ],
        items: [
          '**Etiquetado en el navegador.** Extrae fotogramas, coloca puntos clave y, con calibración de cámaras, etiqueta varias vistas con ayuda de la triangulación 3D.',
          '**Opciones de entrenamiento.** Modelos supervisados, redes de contexto temporal, pérdidas semisupervisadas con vídeo sin etiquetar y transformers multivista.',
          '**Suavizado.** El Ensemble Kalman Smoother, aparte, combina varios modelos y funciona con calibración 3D.',
          '**Importación.** `litpose convert` trae proyectos DeepLabCut y exportaciones SLEAP de una vista ([guía de importación](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** Un modelo listo para cara, orejas, lengua y patas delanteras de ratón, en tamaño base y uno menor ([guía](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Uso de red y licencias',
        content: [
          '**La app Lightning Pose añade un script de analítica Umami a la página del navegador salvo que la inicies con `DO_NOT_TRACK=1`.** Lo avisa en el terminal al arrancar. La app también consulta en PyPI si hay una versión nueva; según el [código de comprobación](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py), en ese caso se detiene con un aviso de actualización, salvo que definas `LP_IGNORE_UPGRADE=1`.',
          'El código de ambos repositorios es MIT. Los [pesos Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) son CC BY-NC 4.0 y se descargan de Hugging Face en el primer uso; después quedan en caché y funcionan sin conexión, según la documentación. Según la documentación, la licencia DINOv3 también se aplica a las partes del modelo derivadas de DINOv3. El servidor de la app escucha en 127.0.0.1 salvo que indiques otro host.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos puntos salen de leer el código y la ficha del modelo, no de observar el tráfico de red. Los modelos que entrenes con tus etiquetas son un caso distinto de los pesos preentrenados; consulta a tu asesoría jurídica si el uso comercial importa.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene',
        items: [
          '**A laboratorios de neurociencia y comportamiento** con vídeo, GPU NVIDIA y ganas de entrenar sus propios puntos clave.',
          '**A montajes con varias cámaras** cuyas vistas hay que combinar, idealmente con calibración.',
          '**A equipos que vienen de DeepLabCut o SLEAP** y quieren probar el entrenamiento semisupervisado con sus etiquetas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Según el README, un modelo típico con unas 200 imágenes etiquetadas se entrena en unos 20 minutos en una GPU T4; es la cifra de los responsables.',
          '**La app sin internet.** PromptQuorum no la ejecutó sin conexión ni inspeccionó su tráfico.',
          '**Correcciones para Windows.** Varios problemas de Windows del [seguimiento de la app](https://github.com/paninski-lab/lightning-pose-app/issues) estaban abiertos el día de la lectura.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Qué es',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            App: '[Label Studio](/es/power-local-llm/label-studio-review)',
            'Qué es': 'App web de etiquetado autoalojada para muchos tipos de datos',
            Licencia: 'Apache-2.0 (community)',
            'Elígela si': 'Etiquetas datos variados y entrenas en otro sitio',
          },
          {
            App: '[CVAT](/es/power-local-llm/cvat-review)',
            'Qué es': 'Servidor de anotación autoalojado para imagen, vídeo y 3D',
            Licencia: 'MIT (community)',
            'Elígela si': 'Varias personas etiquetan y revisan juntas',
          },
          {
            App: '[Labelme](/es/power-local-llm/labelme-review)',
            'Qué es': 'Anotación de imágenes de escritorio con ayuda de IA',
            Licencia: 'Paquete GPL-3.0 / app de pago',
            'Elígela si': 'Quieres una ventana de escritorio y no un servidor',
          },
        ],
        note: 'Son herramientas de anotación, no flujos de entrenamiento de pose animal; ninguna se ha probado frente a Lightning Pose.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Lightning Pose con fines comerciales?',
            a: 'La licencia MIT del código permite el uso comercial según sus condiciones. Los pesos preentrenados Mighty Mouse no son comerciales: no montes un flujo comercial sobre ellos sin un permiso aparte.',
          },
          {
            q: '¿Funciona en un Mac?',
            a: 'Para etiquetar y revisar, sí. Según la documentación, entrenar allí es muy lento porque no se usa la GPU de Apple, y los Mac con Intel no se probaron.',
          },
          {
            q: '¿Sirve para otros animales además de ratones?',
            a: 'Sí con tus propios modelos, ya que tú nombras los puntos clave. Mighty Mouse está pensado para ratones y rinde mejor con la cabeza fija.',
          },
          {
            q: 'No tengo GPU NVIDIA. ¿Qué opciones tengo?',
            a: 'Puedes etiquetar y visualizar en local, lanzar tareas pequeñas en CPU o usar la plantilla en la nube que enlaza el README, lo que envía tus datos a un tercero.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Lightning Pose es una opción de nivel investigador, actualizada con frecuencia, para laboratorios que quieran entrenar en su propia GPU, con una documentación clara sobre lo que falla en macOS y Windows. Los peros: licencia no comercial en el modelo de ratón listo, analítica que debes desactivar tú y una instalación real en terminal. Sin Linux, WSL2 o tarjeta NVIDIA, espera sobre todo una herramienta de etiquetado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación](https://lightning-pose.readthedocs.io/en/latest/) — instalación, sistemas, preguntas frecuentes y guía de Mighty Mouse, leída el 25 de diciembre de 2026.',
          '[lightning-pose en GitHub](https://github.com/paninski-lab/lightning-pose) — README, licencia y versiones, leídos el 25 de diciembre de 2026.',
          '[lightning-pose-app en GitHub](https://github.com/paninski-lab/lightning-pose-app) — código, registro de cambios e incidencias, leídos el 25 de diciembre de 2026.',
          '[Ficha del modelo Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) — licencia, leída el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Label Studio](/es/power-local-llm/label-studio-review) — etiquetado autoalojado con preetiquetado por modelo.',
          '[Análisis de CVAT](/es/power-local-llm/cvat-review) — servidor de anotación para equipos.',
          '[Análisis de Labelme](/es/power-local-llm/labelme-review) — anotación de imágenes de escritorio.',
          '[Análisis de FiftyOne](/es/power-local-llm/fiftyone-review) — inspeccionar y depurar conjuntos de datos de visión.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose: código MIT, mas o modelo de camundongo não é comercial',
    seoTitle: 'Lightning Pose: código MIT, modelo murino não comercial',
    intro: 'O [Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) é um pacote de código aberto com um app no navegador que rastreia partes do corpo de animais em vídeo: você rotula quadros, treina um modelo e o roda no seu próprio computador. Esta análise se baseia na documentação do projeto, nos dois repositórios no GitHub e no cartão do modelo na Hugging Face, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O código do Lightning Pose é MIT, mas os pesos Mighty Mouse são CC BY-NC 4.0. O app web adiciona analytics Umami, salvo se usar DO_NOT_TRACK=1.',
    twitterDescription: 'Análise do Lightning Pose: código MIT, pesos de camundongo não comerciais, analytics ativado por padrão no app e suporte por sistema.',
    audience: 'Pesquisadores que rastreiam poses de animais em vídeo e querem saber a licença, o hardware, os limites por sistema e o fluxo de dados antes de instalar o Lightning Pose.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose análise',
    targetKeywords: [
      'lightning pose',
      'lightning pose análise',
      'instalar lightning pose',
      'estimativa de pose animal local',
      'lightning pose windows',
      'lightning pose licença',
      'modelo mighty mouse',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O código do Lightning Pose tem licença MIT, mas o modelo de camundongo pré-treinado, o Mighty Mouse, é publicado sob CC BY-NC 4.0, o que exclui uso comercial.** **Confira essa diferença primeiro se o seu laboratório trabalha com uma empresa ou vende um produto.**',
    quickAnswerTop: {
      pt: {
        question: 'O Lightning Pose roda no seu próprio computador?',
        answer: 'Sim. Ele é instalado com pip e usado no navegador em um endereço local ou pela linha de comando. Os mantenedores recomendam Linux ou WSL2 com GPU NVIDIA para treinar.',
        bullets: [
          'Instalação gratuita, sem plano pago encontrado.',
          'Importa rótulos do DeepLabCut e de projetos SLEAP de uma vista.',
          'macOS e Windows nativo funcionam com limitações.',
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
        label: 'O que é o Lightning Pose?',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos por sistema',
        anchor: 'requirements',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Uso de rede e licenças',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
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
        label: 'Leitura relacionada',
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
            text: 'O Lightning Pose é uma ferramenta gratuita que treina no seu hardware modelos que encontram partes do corpo de animais em vídeo.',
          },
          {
            type: 'plain-terms',
            text: 'Você marca pontos em alguns quadros, o programa os aprende e depois os encontra no restante dos vídeos.',
          },
        ],
        items: [
          'Versão atual: 2.5.2 do pacote principal em 22 de dezembro de 2026 (app 2.5.0.2 em 18 de dezembro), portanto não há aviso de projeto parado.',
          'Modelo pronto: o Mighty Mouse rastreia 42 pontos em camundongos com a cabeça fixa, sem rotulagem nem treino.',
          'Privacidade: o app carrega análise web por padrão; uma variável de ambiente a desativa.',
          'Mantenedores: Karan Sikka e Matt Whiteway, da Universidade Columbia, segundo o README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base na documentação e no código-fonte lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Lightning Pose, então precisão e velocidade não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Lightning Pose',
        content: '**O comando de instalação não conta duas coisas: o que é livre para uso comercial e o que o app envia.**',
        items: [
          'Fácil de passar despercebido: ao contrário do código, os pesos pré-treinados têm licença não comercial, e a licença DINOv3 também vale para as partes derivadas do DINOv3; o comando de instalação não menciona nenhuma ([guia do Mighty Mouse](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html), [cartão do modelo](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          'Limite conhecido: a [página de suporte por sistema](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) lista recursos ausentes no macOS e no Windows nativo.',
          'Atenção: o app adiciona analytics à sua página, a menos que DO_NOT_TRACK=1 esteja definido ([código do app](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          'Alternativas: [Label Studio](/pt/power-local-llm/label-studio-review), [CVAT](/pt/power-local-llm/cvat-review) ou [Labelme](/pt/power-local-llm/labelme-review) se você só precisa rotular imagens.',
          'O que esta página acrescenta: licenças, limites por sistema e comportamento de rede em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Lightning Pose.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'O que é o Lightning Pose?',
        content: [
          '**O Lightning Pose é um conjunto de ferramentas de estimativa de pose: ele aprende onde ficam os pontos escolhidos em um animal e os acompanha no vídeo, com uma ou várias câmeras.** O [repositório principal](https://github.com/paninski-lab/lightning-pose) traz o treino e a predição, e o [repositório do app](https://github.com/paninski-lab/lightning-pose-app), a interface no navegador.',
          'Os mantenedores o descrevem como feito para estimar poses de animais com uma ou várias vistas usando modelos transformer. Os métodos foram publicados na [Nature Methods (2024)](https://rdcu.be/dLP3z) e em um [preprint de 2026](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1), que são resultados dos próprios autores.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Lightning Pose é instalado pelo terminal em um ambiente Python; não há instalador de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Instalação Linux / WSL2',
            'Como obter': '`pip install lightning-pose lightning-pose-app` após FFmpeg e um ambiente conda ([guia](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            'Opção': 'Iniciar o app',
            'Como obter': '`litpose run_app` e abra o endereço exibido (porta 8080 por padrão)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito; nenhum plano pago encontrado',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Não encontrada no site de documentação nem nos repositórios',
          },
          {
            'Opção': 'Sem GPU NVIDIA local',
            'Como obter': 'O README indica um modelo em nuvem da Lightning AI, que não é uma instalação local',
          },
        ],
        note: 'Versão analisada: 2.5.2, lançada em 22 de dezembro de 2026 segundo o GitHub e o PyPI; o pacote do app é o 2.5.0.2. A página do lançamento não traz instalador.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos por sistema',
        content: [
          '**Todos os recursos exigem Linux ou Windows com WSL2 e uma GPU NVIDIA com driver CUDA 12.**',
        ],
        columns: [
          'Sistema',
          'O que diz a documentação',
        ],
        rows: [
          {
            Sistema: 'Linux / WSL2',
            'O que diz a documentação': 'Tudo com GPU NVIDIA; sem ela, só CPU e sem treino semissupervisionado',
          },
          {
            Sistema: 'macOS',
            'O que diz a documentação': 'Bom para rotular e revisar; treino e predição na CPU, também em Apple Silicon',
          },
          {
            Sistema: 'Windows (nativo)',
            'O que diz a documentação': 'Sem treino semissupervisionado; faltam alguns recursos, como ver predições',
          },
          {
            Sistema: 'Memória de GPU',
            'O que diz a documentação': 'Pelo menos 8 GB recomendados, de preferência 16 GB',
          },
          {
            Sistema: 'Vídeos',
            'O que diz a documentação': 'mp4 com codec h.264',
          },
          {
            Sistema: 'Python',
            'O que diz a documentação': '3.10 ou mais recente',
          },
        ],
        note: 'O README diz que é preciso Linux ou WSL com GPU NVIDIA, enquanto a [página mais recente sobre sistemas](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) indica suporte parcial a macOS e Windows; a máquina macOS de teste era um Apple M2 de 8 GB.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Vêm da documentação e dos repositórios; nenhum foi testado aqui.**',
        ],
        items: [
          '**Rotulagem no navegador.** Extraia quadros, posicione pontos-chave e, com calibração de câmeras, rotule várias vistas com ajuda da triangulação 3D.',
          '**Opções de treino.** Modelos supervisionados, redes de contexto temporal, perdas semissupervisionadas que usam vídeo sem rótulo e transformers multivista.',
          '**Suavização.** O Ensemble Kalman Smoother, separado, combina vários modelos e funciona com calibração 3D.',
          '**Importação.** `litpose convert` traz projetos DeepLabCut e exportações SLEAP de uma vista ([guia de importação](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** Um modelo pronto para rosto, orelhas, língua e patas dianteiras de camundongo, em tamanho base e um menor ([guia](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Uso de rede e licenças',
        content: [
          '**O app Lightning Pose adiciona um script de analytics Umami à página no navegador, a menos que você o inicie com `DO_NOT_TRACK=1`.** Ele avisa isso no terminal ao iniciar. O app também consulta o PyPI em busca de versão nova; segundo o [código da verificação](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py), nesse caso ele encerra com um aviso de atualização, salvo com `LP_IGNORE_UPGRADE=1`.',
          'O código dos dois repositórios é MIT. Os [pesos Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) são CC BY-NC 4.0 e são baixados da Hugging Face no primeiro uso; depois ficam em cache e funcionam offline, segundo a documentação. Segundo a documentação, a licença DINOv3 também vale para as partes do modelo derivadas do DINOv3. O servidor do app escuta em 127.0.0.1, salvo se você informar outro host.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esses pontos vêm da leitura do código e do cartão do modelo, não de observação do tráfego. Modelos treinados com os seus rótulos são um caso diferente dos pesos pré-treinados; consulte o jurídico se o uso comercial importar.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Laboratórios de neurociência e comportamento** com vídeo, GPU NVIDIA e vontade de treinar os próprios pontos-chave.',
          '**Montagens com várias câmeras** cujas vistas precisam ser combinadas, idealmente com calibração.',
          '**Equipes vindas do DeepLabCut ou do SLEAP** que querem testar treino semissupervisionado com rótulos existentes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** Segundo o README, um modelo típico com cerca de 200 quadros rotulados treina em uns 20 minutos em uma GPU T4; é o número dos mantenedores.',
          '**O app sem internet.** A PromptQuorum não o rodou offline nem inspecionou o tráfego.',
          '**Correções no Windows.** Vários problemas de Windows no [rastreador do app](https://github.com/paninski-lab/lightning-pose-app/issues) estavam abertos no dia da leitura.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'O que é',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            App: '[Label Studio](/pt/power-local-llm/label-studio-review)',
            'O que é': 'App web de rotulagem auto-hospedado para vários tipos de dados',
            'Licença': 'Apache-2.0 (community)',
            'Escolha se': 'Você rotula dados variados e treina em outro lugar',
          },
          {
            App: '[CVAT](/pt/power-local-llm/cvat-review)',
            'O que é': 'Servidor de anotação auto-hospedado para imagem, vídeo e 3D',
            'Licença': 'MIT (community)',
            'Escolha se': 'Várias pessoas rotulam e revisam juntas',
          },
          {
            App: '[Labelme](/pt/power-local-llm/labelme-review)',
            'O que é': 'Anotação de imagens no desktop com ajuda de IA',
            'Licença': 'Pacote GPL-3.0 / app pago',
            'Escolha se': 'Você quer uma janela de desktop, não um servidor',
          },
        ],
        note: 'São ferramentas de anotação, não fluxos de treino de pose animal; nenhuma foi testada contra o Lightning Pose.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Lightning Pose comercialmente?',
            a: 'A licença MIT do código permite uso comercial nos termos dela. Os pesos pré-treinados Mighty Mouse não são comerciais: não monte um fluxo comercial com eles sem permissão à parte.',
          },
          {
            q: 'Ele funciona no Mac?',
            a: 'Para rotular e revisar, sim. Segundo a documentação, treinar lá é muito lento porque a GPU da Apple não é usada, e Macs Intel não foram testados.',
          },
          {
            q: 'Posso usar com outros animais além de camundongos?',
            a: 'Sim com modelos próprios, já que você nomeia os pontos-chave. O Mighty Mouse é para camundongos e funciona melhor com a cabeça fixa.',
          },
          {
            q: 'Não tenho GPU NVIDIA. Quais são as opções?',
            a: 'Dá para rotular e visualizar localmente, rodar tarefas pequenas na CPU ou usar o modelo em nuvem indicado no README, o que envia seus dados a terceiros.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Lightning Pose é uma opção de nível de pesquisa, atualizada com frequência, para laboratórios que queiram treinar na própria GPU, com documentação franca sobre o que falha no macOS e no Windows. Os poréns: licença não comercial no modelo de camundongo pronto, analytics que você precisa desligar e uma instalação de verdade no terminal. Sem Linux, WSL2 ou placa NVIDIA, espere mais uma ferramenta de rotulagem.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação](https://lightning-pose.readthedocs.io/en/latest/) — instalação, sistemas, perguntas frequentes e guia do Mighty Mouse, lida em 25 de dezembro de 2026.',
          '[lightning-pose no GitHub](https://github.com/paninski-lab/lightning-pose) — README, licença e lançamentos, lidos em 25 de dezembro de 2026.',
          '[lightning-pose-app no GitHub](https://github.com/paninski-lab/lightning-pose-app) — código, changelog e issues, lidos em 25 de dezembro de 2026.',
          '[Cartão do modelo Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) — licença, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Label Studio](/pt/power-local-llm/label-studio-review) — rotulagem auto-hospedada com pré-rotulagem por modelo.',
          '[Análise do CVAT](/pt/power-local-llm/cvat-review) — servidor de anotação para equipes.',
          '[Análise do Labelme](/pt/power-local-llm/labelme-review) — anotação de imagens no desktop.',
          '[Análise do FiftyOne](/pt/power-local-llm/fiftyone-review) — inspecionar e organizar conjuntos de dados de visão.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning PoseはMIT、マウスモデルは非商用',
    seoTitle: 'Lightning PoseはMIT、マウスモデルは非商用',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/)は、動画内の動物の体の部位を追跡するオープンソースのパッケージとブラウザアプリです。フレームにラベルを付け、モデルを学習させ、自分のコンピューターで実行します。このレビューは、2026年12月25日に読んだプロジェクトの文書、2つのGitHubリポジトリ、Hugging Faceのモデルカードに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Lightning PoseのコードはMITですが、学習済みマウスモデルはCC BY-NC 4.0です。ブラウザアプリはDO_NOT_TRACK=1を指定しないとUmami解析を追加します。',
    twitterDescription: 'Lightning Poseのレビュー。MITのコード、非商用のマウス重み、アプリで既定で有効な解析、OSごとの対応状況。',
    audience: '動画で動物の姿勢を追跡する研究者で、導入前にライセンス、必要なハードウェア、OSごとの制限、データの流れを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose レビュー',
    targetKeywords: [
      'lightning pose',
      'lightning pose レビュー',
      'lightning pose インストール',
      '動物 姿勢推定 ローカル',
      'lightning pose windows',
      'lightning pose ライセンス',
      'mighty mouse モデル',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Lightning PoseのコードはMITライセンスですが、学習済みのマウスモデル「Mighty Mouse」はCC BY-NC 4.0で公開されており、商用利用はできません。** **企業と連携する研究室や製品を販売する場合は、まずこの違いを確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Lightning Poseは自分のPCで動きますか？',
        answer: 'はい。pipでインストールし、ローカルアドレスのブラウザ画面かコマンドラインで使います。学習にはNVIDIA GPUを備えたLinuxまたはWSL2が推奨されています。',
        bullets: [
          '無料でインストールでき、有料プランは見つかりません。',
          'DeepLabCutと単一視点のSLEAPプロジェクトのラベルを取り込めます。',
          'macOSとネイティブWindowsは制限付きで動きます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Lightning Poseとは',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'OSごとの要件',
        anchor: 'requirements',
      },
      {
        label: '機能',
        anchor: 'key-features',
      },
      {
        label: '通信とライセンス',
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
        label: '競合と代替ツール',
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
            text: 'Lightning Poseは、動画内の動物の部位を見つけるモデルを自分のハードウェアで学習させる無料ツールです。',
          },
          {
            type: 'plain-terms',
            text: '数枚のフレームに点を打つとソフトが学習し、残りの動画でも同じ点を見つけます。',
          },
        ],
        items: [
          '最新版：コアは2.5.2（2026年12月22日）、アプリは2.5.0.2（12月18日）で、更新停止の警告は対象外です。',
          '学習済みモデル：Mighty Mouseは、ラベル付けも学習もせずに頭部固定マウスの42点を追跡します。',
          'プライバシー：アプリは既定でウェブ解析を読み込みます。環境変数で無効にできます。',
          '開発者：READMEによればコロンビア大学のKaran Sikka氏とMatt Whiteway氏です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだ文書とソースコードに基づきます。PromptQuorumは導入、実行、測定をしていないため、精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Lightning Poseを入れる前に',
        content: '**インストールコマンドからは分からないことが2つあります。商用で自由に使える範囲と、アプリが送る情報です。**',
        items: [
          '見落としやすい点：コードと違い、学習済みの重みは非商用ライセンスで、DINOv3由来の部分にはDINOv3ライセンスも適用されます。インストールコマンドではどちらも示されません（[Mighty Mouseガイド](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)、[モデルカード](https://huggingface.co/paninski-lab/mightymouse-v14-base)）。',
          '既知の制限：[OS対応ページ](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html)に、macOSとネイティブWindowsで使えない機能が載っています。',
          '注意：DO_NOT_TRACK=1を設定しないと、アプリはページに解析を追加します（[アプリのソース](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)）。',
          '代替：画像のラベル付けだけなら[Label Studio](/ja/power-local-llm/label-studio-review)、[CVAT](/ja/power-local-llm/cvat-review)、[Labelme](/ja/power-local-llm/labelme-review)。',
          'このページの付加価値：ライセンス、OSごとの制限、通信の挙動を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはLightning Poseを導入もテストもしていません。',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'Lightning Poseとは',
        content: [
          '**Lightning Poseは姿勢推定のツール群で、動物の指定した点の位置を学習し、1台または複数のカメラの動画で追跡します。** 学習と推論は[コアのリポジトリ](https://github.com/paninski-lab/lightning-pose)、ブラウザ画面は[アプリのリポジトリ](https://github.com/paninski-lab/lightning-pose-app)にあります。',
          '開発者は、Transformerモデルを使う単一視点・多視点の動物姿勢推定向けと説明しています。手法は[Nature Methods（2024年）](https://rdcu.be/dLP3z)と[2026年のプレプリント](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1)で公表されており、著者自身の結果です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Lightning PoseはターミナルからPython環境にインストールします。デスクトップ用インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Linux / WSL2への導入',
            '入手方法': 'FFmpegとconda環境を用意して`pip install lightning-pose lightning-pose-app`（[ガイド](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html)）',
          },
          {
            '項目': 'アプリの起動',
            '入手方法': '`litpose run_app`を実行し、表示されたアドレスを開きます（既定はポート8080）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose)（MIT）',
          },
          {
            '項目': '価格',
            '入手方法': '無料。有料プランは見つかりません',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '文書サイトとリポジトリに見つかりません',
          },
          {
            '項目': 'NVIDIA GPUがない場合',
            '入手方法': 'READMEはLightning AIのクラウド用テンプレートを案内しています。ローカル実行ではありません',
          },
        ],
        note: '確認した版：2.5.2（GitHubとPyPIによれば2026年12月22日公開）。アプリのパッケージは2.5.0.2です。リリースページにインストーラーはありません。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'OSごとの要件',
        content: [
          '**全機能を使うには、CUDA 12対応ドライバーのNVIDIA GPUがあるLinuxまたはWSL2のWindowsが必要です。**',
        ],
        columns: [
          'OS',
          '文書の記載',
        ],
        rows: [
          {
            OS: 'Linux / WSL2',
            '文書の記載': 'NVIDIA GPUで全機能。なしはCPUのみで半教師あり学習は不可',
          },
          {
            OS: 'macOS',
            '文書の記載': 'ラベル付けと確認向き。学習と推論はApple SiliconでもCPU',
          },
          {
            OS: 'Windows（ネイティブ）',
            '文書の記載': '半教師あり学習は不可。予測の表示など一部機能は未対応',
          },
          {
            OS: 'GPUメモリ',
            '文書の記載': '8 GB以上を推奨、できれば16 GB',
          },
          {
            OS: '動画',
            '文書の記載': 'h.264コーデックのmp4',
          },
          {
            OS: 'Python',
            '文書の記載': '3.10以降',
          },
        ],
        note: 'READMEはNVIDIA GPU付きのLinuxかWSLが必須としていますが、より新しい[OS対応ページ](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html)はmacOSとWindowsの部分対応を示しています。macOSの検証機は8 GBのApple M2でした。',
      },
      features: {
        id: 'key-features',
        title: '機能',
        content: [
          '**以下は文書とリポジトリの記載で、当サイトは検証していません。**',
        ],
        items: [
          '**ブラウザでのラベル付け。** 動画からフレームを抽出してキーポイントを置き、カメラ校正があれば3D三角測量を使って多視点のラベル付けができます。',
          '**学習方式。** 教師ありモデル、時間的コンテキストネットワーク、ラベルなし動画を使う半教師あり損失、多視点Transformerがあります。',
          '**平滑化。** 別ツールのEnsemble Kalman Smootherは複数モデルを組み合わせ、3D校正にも対応します。',
          '**取り込み。** `litpose convert`でDeepLabCutのプロジェクトと単一視点のSLEAPエクスポートを読み込めます（[取り込みガイド](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)）。',
          '**Mighty Mouse。** マウスの顔、耳、舌、前肢向けの学習済みモデルで、基本版と小型版があります（[ガイド](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '通信とライセンス',
        content: [
          '**Lightning Poseのアプリは、`DO_NOT_TRACK=1`を付けて起動しない限り、ブラウザのページにUmami解析スクリプトを追加します。** 起動時にターミナルで告知されます。またアプリはPyPIで新版を確認し、[更新確認のコード](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py)では、新版があると`LP_IGNORE_UPGRADE=1`がない限り更新の案内を表示して終了します。',
          '2つのリポジトリのコードはMITです。[Mighty Mouseの重み](https://huggingface.co/paninski-lab/mightymouse-v14-base)はCC BY-NC 4.0で、初回使用時にHugging Faceから取得されます。文書によれば、その後はキャッシュされオフラインでも使えます。このモデルのDINOv3由来の部分にはDINOv3ライセンスも適用されます。アプリのサーバーは別のホストを指定しない限り127.0.0.1で待ち受けます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはソースコードとモデルカードを読んだ結果で、通信を観測したものではありません。自分のラベルで学習したモデルは学習済みの重みとは別の扱いです。商用利用が関係する場合は法務部門に確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**神経科学・行動研究の研究室**で、動画とNVIDIA GPUがあり、独自のキーポイントで学習したい場合。',
          '**複数カメラの環境**で視点を統合したい場合。校正があれば理想的です。',
          '**DeepLabCutやSLEAPから移る**チームで、既存のラベルで半教師あり学習を試したい場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**精度と速度。** READMEは、約200枚のラベル済みフレームの典型的なモデルがT4 GPUで約20分で学習できるとしています。開発者の数値です。',
          '**オフラインのアプリ。** PromptQuorumはオフラインで実行せず、通信も調べていません。',
          '**Windowsの修正。** 確認日時点で[アプリのIssue](https://github.com/paninski-lab/lightning-pose-app/issues)にWindowsの不具合がいくつか未解決でした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '概要',
          'ライセンス',
          '向く場合',
        ],
        rows: [
          {
            'アプリ': '[Label Studio](/ja/power-local-llm/label-studio-review)',
            '概要': '多様なデータに対応する自己ホスト型ラベリングアプリ',
            'ライセンス': 'Apache-2.0（community）',
            '向く場合': '混在データにラベルを付け学習は別で行う',
          },
          {
            'アプリ': '[CVAT](/ja/power-local-llm/cvat-review)',
            '概要': '画像・動画・3D向けの自己ホスト型アノテーションサーバー',
            'ライセンス': 'MIT（community）',
            '向く場合': '複数人でラベル付けと確認をする',
          },
          {
            'アプリ': '[Labelme](/ja/power-local-llm/labelme-review)',
            '概要': 'AI下書き付きのデスクトップ画像アノテーション',
            'ライセンス': 'GPL-3.0パッケージ / 有料アプリ',
            '向く場合': 'サーバーではなくデスクトップ画面がほしい',
          },
        ],
        note: 'いずれもアノテーション用で、動物姿勢の学習基盤ではありません。Lightning Poseとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Lightning Poseは商用利用できますか？',
            a: 'コードのMITライセンスは条件の範囲で商用利用を認めています。学習済みのMighty Mouseの重みは非商用なので、別途の許可なしに商用の作業に組み込まないでください。',
          },
          {
            q: 'Macで使えますか？',
            a: 'ラベル付けと確認には使えます。文書によると、AppleのGPUを使わないため学習は非常に遅く、Intel Macは検証されていません。',
          },
          {
            q: 'マウス以外の動物にも使えますか？',
            a: '自分で学習したモデルなら可能です。キーポイントの名前は自分で決めます。Mighty Mouseはマウス向けで、頭部固定で最もよく動きます。',
          },
          {
            q: 'NVIDIA GPUがない場合は？',
            a: 'ローカルでのラベル付けと閲覧、小さな処理のCPU実行、READMEで案内されるクラウドテンプレートが選べます。クラウドではデータが第三者に送られます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Lightning Poseは、自分のGPUで姿勢推定を学習したい研究室向けの、更新が活発な研究用ツールで、macOSやWindowsで動かない点も文書に率直に書かれています。注意点は、学習済みマウスモデルが非商用であること、解析を自分で無効にする必要があること、ターミナルでの本格的な設定です。Linux、WSL2、NVIDIAカードがない場合は、学習よりラベル付けの道具と考えてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[公式文書](https://lightning-pose.readthedocs.io/en/latest/) — 導入、OS対応、FAQ、Mighty Mouseガイド（2026年12月25日確認）。',
          '[GitHubのlightning-pose](https://github.com/paninski-lab/lightning-pose) — README、ライセンス、リリース（2026年12月25日確認）。',
          '[GitHubのlightning-pose-app](https://github.com/paninski-lab/lightning-pose-app) — ソース、変更履歴、Issue（2026年12月25日確認）。',
          '[Mighty Mouseのモデルカード](https://huggingface.co/paninski-lab/mightymouse-v14-base) — ライセンス（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Label Studioレビュー](/ja/power-local-llm/label-studio-review) — モデルの事前ラベル付けができる自己ホスト型ツール。',
          '[CVATレビュー](/ja/power-local-llm/cvat-review) — チーム向けアノテーションサーバー。',
          '[Labelmeレビュー](/ja/power-local-llm/labelme-review) — デスクトップの画像アノテーション。',
          '[FiftyOneレビュー](/ja/power-local-llm/fiftyone-review) — 画像データセットの確認と整理。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全一覧。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose：代码 MIT，小鼠模型限非商用',
    seoTitle: 'Lightning Pose：代码 MIT，小鼠模型限非商用',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) 是一个开源软件包和浏览器应用，用于在视频中追踪动物身体部位：你标注画面、训练模型，并在自己的电脑上运行。本评测基于 2026 年 12 月 25 日阅读的项目文档、两个 GitHub 仓库和 Hugging Face 模型卡；PromptQuorum 未安装或测试过它。',
    metaDescription: 'Lightning Pose 代码采用 MIT，但预训练小鼠模型权重为 CC BY-NC 4.0。浏览器应用默认加入 Umami 统计脚本，启动时设置 DO_NOT_TRACK=1 可关闭。',
    twitterDescription: 'Lightning Pose 评测：MIT 代码、非商用小鼠权重、应用默认开启统计，以及各操作系统支持情况。',
    audience: '用视频追踪动物姿态、希望在安装前了解许可、硬件要求、系统限制和数据流向的研究人员。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose 评测',
    targetKeywords: [
      'lightning pose',
      'lightning pose 评测',
      'lightning pose 安装',
      '动物姿态估计 本地',
      'lightning pose windows',
      'lightning pose 许可证',
      'mighty mouse 模型',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Lightning Pose 的代码采用 MIT 许可，但预训练小鼠模型 Mighty Mouse 以 CC BY-NC 4.0 发布，不允许商业使用。** **如果你的实验室与企业合作或销售产品，请先确认这一区别。**',
    quickAnswerTop: {
      zh: {
        question: 'Lightning Pose 能在自己的电脑上运行吗？',
        answer: '可以。它用 pip 安装，在本地地址的浏览器界面或命令行中使用。维护者建议用带 NVIDIA GPU 的 Linux 或 WSL2 进行训练。',
        bullets: [
          '可免费安装，未发现付费套餐。',
          '可导入 DeepLabCut 和单视角 SLEAP 项目的标注。',
          'macOS 和原生 Windows 可用，但有限制。',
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
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 Lightning Pose？',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '各系统要求',
        anchor: 'requirements',
      },
      {
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '网络访问与许可',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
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
        label: '相关阅读',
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
            text: 'Lightning Pose 是一款免费工具，在你自己的硬件上训练模型，识别视频中动物的身体部位。',
          },
          {
            type: 'plain-terms',
            text: '你在少量画面上点出关键点，软件学会后即可在其余视频中找到这些点。',
          },
        ],
        items: [
          '当前版本：核心包 2.5.2（2026 年 12 月 22 日），应用 2.5.0.2（12 月 18 日），因此不适用停更警告。',
          '现成模型：Mighty Mouse 无需标注和训练即可追踪头部固定小鼠的 42 个点。',
          '隐私：应用默认加载网页统计，可用环境变量关闭。',
          '维护者：据 README，为哥伦比亚大学的 Karan Sikka 和 Matt Whiteway。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日阅读的文档和源代码。PromptQuorum 未安装、运行或测量过 Lightning Pose，因此不评价精度和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Lightning Pose 之前',
        content: '**安装命令没有告诉你两件事：哪些部分可以自由商用，以及应用会向外发送什么。**',
        items: [
          '容易忽略：与代码不同，预训练权重采用非商用许可，且源自 DINOv3 的部分还适用 DINOv3 许可；安装命令对两者都没有提示（[Mighty Mouse 指南](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)、[模型卡](https://huggingface.co/paninski-lab/mightymouse-v14-base)）。',
          '已知限制：[系统支持页面](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html)列出了 macOS 和原生 Windows 上缺失的功能。',
          '注意：未设置 DO_NOT_TRACK=1 时，应用会在页面中加入统计脚本（[应用源码](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)）。',
          '替代方案：如果只需标注图片，可用 [Label Studio](/zh/power-local-llm/label-studio-review)、[CVAT](/zh/power-local-llm/cvat-review) 或 [Labelme](/zh/power-local-llm/labelme-review)。',
          '本页补充：把许可、各系统限制和网络行为集中在一处。',
        ],
        note: '阅读于 2026 年 12 月 25 日；PromptQuorum 未安装或测试过 Lightning Pose。',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: '什么是 Lightning Pose？',
        content: [
          '**Lightning Pose 是一套姿态估计工具：它学习动物身上指定点的位置，并在单个或多个摄像头的视频中追踪。** 训练和预测在[核心仓库](https://github.com/paninski-lab/lightning-pose)中，浏览器界面在[应用仓库](https://github.com/paninski-lab/lightning-pose-app)中。',
          '维护者称其面向基于 Transformer 模型的单视角与多视角动物姿态估计。相关方法发表于 [Nature Methods（2024）](https://rdcu.be/dLP3z)和 [2026 年的预印本](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1)，均为作者自己的结果。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Lightning Pose 需在终端中安装到 Python 环境，没有桌面安装程序。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Linux / WSL2 安装',
            '获取方式': '安装 FFmpeg 和 conda 环境后执行 `pip install lightning-pose lightning-pose-app`（[指南](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html)）',
          },
          {
            '项目': '启动应用',
            '获取方式': '运行 `litpose run_app`，打开显示的地址（默认端口 8080）',
          },
          {
            '项目': '官网',
            '获取方式': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            '项目': '源代码',
            '获取方式': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose)（MIT）',
          },
          {
            '项目': '价格',
            '获取方式': '免费；未发现付费套餐',
          },
          {
            '项目': '隐私政策',
            '获取方式': '文档网站和仓库中均未找到',
          },
          {
            '项目': '本地没有 NVIDIA GPU',
            '获取方式': 'README 指向 Lightning AI 的云端模板，这不是本地部署',
          },
        ],
        note: '评测版本：2.5.2，据 GitHub 和 PyPI 于 2026 年 12 月 22 日发布；应用包为 2.5.0.2。发布页没有可下载的安装程序。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '各系统要求',
        content: [
          '**要使用全部功能，需要带 CUDA 12 驱动的 NVIDIA GPU 的 Linux，或带 WSL2 的 Windows。**',
        ],
        columns: [
          '系统',
          '文档说明',
        ],
        rows: [
          {
            '系统': 'Linux / WSL2',
            '文档说明': '有 NVIDIA GPU 功能齐全；否则仅用 CPU，且无半监督训练',
          },
          {
            '系统': 'macOS',
            '文档说明': '适合标注和查看；训练和预测用 CPU，Apple Silicon 也一样',
          },
          {
            '系统': 'Windows（原生）',
            '文档说明': '无半监督训练；部分功能（如查看预测）尚不可用',
          },
          {
            '系统': '显存',
            '文档说明': '建议至少 8 GB，最好 16 GB',
          },
          {
            '系统': '视频',
            '文档说明': 'h.264 编码的 mp4',
          },
          {
            '系统': 'Python',
            '文档说明': '3.10 或更高',
          },
        ],
        note: 'README 称必须使用带 NVIDIA GPU 的 Linux 或 WSL，而更新的[系统支持页面](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html)列出了对 macOS 和 Windows 的部分支持；macOS 测试机为 8 GB 的 Apple M2。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: [
          '**以下内容来自文档和仓库，本站未做测试。**',
        ],
        items: [
          '**浏览器标注。** 从视频中抽取画面、放置关键点；有相机标定时，可借助 3D 三角测量标注多个视角。',
          '**训练方式。** 监督模型、时序上下文网络、利用未标注视频的半监督损失，以及多视角 Transformer。',
          '**平滑处理。** 独立的 Ensemble Kalman Smoother 可组合多个模型，支持 3D 标定。',
          '**导入。** `litpose convert` 可导入 DeepLabCut 项目和单视角 SLEAP 导出文件（[导入指南](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)）。',
          '**Mighty Mouse。** 面向小鼠面部、耳朵、舌头和前肢的现成模型，有基础版和小型版（[指南](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '网络访问与许可',
        content: [
          '**除非用 `DO_NOT_TRACK=1` 启动，Lightning Pose 应用会在浏览器页面中加入 Umami 统计脚本。** 启动时终端会有提示。应用还会向 PyPI 查询新版本；根据[更新检查代码](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py)，若有新版本且未设置 `LP_IGNORE_UPGRADE=1`，它会显示升级提示后退出。',
          '两个仓库的代码均为 MIT。[Mighty Mouse 权重](https://huggingface.co/paninski-lab/mightymouse-v14-base)为 CC BY-NC 4.0，首次使用时从 Hugging Face 下载；据文档，之后会缓存并可离线使用。据文档，该模型中源自 DINOv3 的部分还适用 DINOv3 许可。应用服务器默认监听 127.0.0.1，除非指定其他主机。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自对源代码和模型卡的阅读，而非对网络流量的观察。用自己标注训练的模型与预训练权重是两回事；如涉及商业用途，请咨询法务。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**神经科学和行为学实验室**：有视频和 NVIDIA GPU，想训练自定义关键点。',
          '**多摄像头装置**：需要融合多个视角，最好有相机标定。',
          '**从 DeepLabCut 或 SLEAP 迁移的团队**：想用现有标注尝试半监督训练。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**精度和速度。** README 称典型模型用约 200 张标注画面在 T4 GPU 上约 20 分钟完成训练，这是维护者给出的数字。',
          '**断网运行。** PromptQuorum 未在离线状态运行应用，也未检查其流量。',
          '**Windows 修复。** 查阅当天，[应用问题列表](https://github.com/paninski-lab/lightning-pose-app/issues)中仍有多项 Windows 问题未解决。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '定位',
          '许可',
          '适用场景',
        ],
        rows: [
          {
            '应用': '[Label Studio](/zh/power-local-llm/label-studio-review)',
            '定位': '支持多种数据类型的自托管标注网页应用',
            '许可': 'Apache-2.0（community）',
            '适用场景': '标注混合数据，在别处训练',
          },
          {
            '应用': '[CVAT](/zh/power-local-llm/cvat-review)',
            '定位': '面向图像、视频和 3D 的自托管标注服务器',
            '许可': 'MIT（community）',
            '适用场景': '多人协作标注和审核',
          },
          {
            '应用': '[Labelme](/zh/power-local-llm/labelme-review)',
            '定位': '带 AI 预标的桌面图像标注工具',
            '许可': 'GPL-3.0 包 / 付费应用',
            '适用场景': '想要桌面窗口而非服务器',
          },
        ],
        note: '这些是标注工具，而非动物姿态训练流水线；均未与 Lightning Pose 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '可以将 Lightning Pose 用于商业用途吗？',
            a: '代码的 MIT 许可允许在其条款内商用。预训练的 Mighty Mouse 权重限非商用，未经另行许可请勿据此搭建商业流程。',
          },
          {
            q: '能在 Mac 上使用吗？',
            a: '标注和查看可以。据文档，由于不使用苹果 GPU，训练非常慢，且 Intel Mac 未经测试。',
          },
          {
            q: '能用于小鼠以外的动物吗？',
            a: '自己训练的模型可以，因为关键点由你命名。Mighty Mouse 面向小鼠，头部固定时效果最好。',
          },
          {
            q: '没有 NVIDIA GPU 怎么办？',
            a: '可以本地标注和查看、用 CPU 跑小任务，或使用 README 链接的云端模板，但那会把数据发给第三方。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Lightning Pose 是一款更新活跃的研究级工具，适合想在自己 GPU 上训练姿态模型的实验室，文档也坦率列出了 macOS 和 Windows 上的问题。需注意：现成小鼠模型限非商用、统计脚本要自行关闭、还需要在终端中认真配置。没有 Linux、WSL2 或 NVIDIA 显卡时，应把它看作标注工具而非训练工具。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[官方文档](https://lightning-pose.readthedocs.io/en/latest/) — 安装、系统支持、常见问题和 Mighty Mouse 指南，2026 年 12 月 25 日阅读。',
          '[GitHub 上的 lightning-pose](https://github.com/paninski-lab/lightning-pose) — README、许可和发布记录，2026 年 12 月 25 日阅读。',
          '[GitHub 上的 lightning-pose-app](https://github.com/paninski-lab/lightning-pose-app) — 应用源码、更新日志和问题，2026 年 12 月 25 日阅读。',
          '[Mighty Mouse 模型卡](https://huggingface.co/paninski-lab/mightymouse-v14-base) — 许可，2026 年 12 月 25 日阅读。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Label Studio 评测](/zh/power-local-llm/label-studio-review) — 支持模型预标注的自托管工具。',
          '[CVAT 评测](/zh/power-local-llm/cvat-review) — 团队标注服务器。',
          '[Labelme 评测](/zh/power-local-llm/labelme-review) — 桌面图像标注。',
          '[FiftyOne 评测](/zh/power-local-llm/fiftyone-review) — 检查和整理视觉数据集。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose: الشيفرة بترخيص MIT ونموذج الفأر غير تجاري',
    seoTitle: 'Lightning Pose: شيفرة MIT لكن نموذج الفأر غير تجاري',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/) حزمة مفتوحة المصدر مع تطبيق في المتصفح تتتبع أجزاء أجسام الحيوانات في الفيديو: تضع العلامات على الإطارات وتدرّب نموذجًا وتشغّله على جهازك. تستند هذه المراجعة إلى توثيق المشروع ومستودعي GitHub وبطاقة النموذج على Hugging Face، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum البرنامج ولم تختبره.',
    metaDescription: 'شيفرة Lightning Pose بترخيص MIT، لكن أوزان Mighty Mouse بترخيص CC BY-NC 4.0. يضيف التطبيق تحليلات Umami ما لم تضبط DO_NOT_TRACK=1.',
    twitterDescription: 'مراجعة Lightning Pose: شيفرة MIT وأوزان فأر غير تجارية وتحليلات مفعّلة افتراضيًا في التطبيق ودعم أنظمة التشغيل.',
    audience: 'باحثون يتتبعون وضعيات الحيوانات في الفيديو ويريدون معرفة الترخيص والعتاد وقيود كل نظام ومسار البيانات قبل تثبيت Lightning Pose.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Lightning Pose',
    targetKeywords: [
      'lightning pose',
      'مراجعة lightning pose',
      'تثبيت lightning pose',
      'تقدير وضعية الحيوان محليًا',
      'lightning pose ويندوز',
      'ترخيص lightning pose',
      'نموذج mighty mouse',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**شيفرة Lightning Pose مرخّصة وفق MIT، لكن نموذج الفأر المدرَّب مسبقًا Mighty Mouse منشور وفق CC BY-NC 4.0، ما يستبعد الاستخدام التجاري.** **تحقّق من هذا الفرق أولًا إن كان مختبرك يعمل مع شركة أو يبيع منتجًا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Lightning Pose على جهازك الخاص؟',
        answer: 'نعم. يُثبَّت عبر pip ويُستخدم في المتصفح على عنوان محلي أو من سطر الأوامر. ويوصي القائمون عليه بنظام Linux أو WSL2 مع وحدة GPU من NVIDIA للتدريب.',
        bullets: [
          'التثبيت مجاني ولم نجد خطة مدفوعة.',
          'يستورد العلامات من DeepLabCut ومشاريع SLEAP ذات العرض الواحد.',
          'يعمل على macOS وWindows الأصلي مع قيود.',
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
        label: 'ما هو Lightning Pose؟',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات حسب النظام',
        anchor: 'requirements',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'الاتصال بالشبكة والتراخيص',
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
        label: 'الحكم',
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
            text: 'Lightning Pose أداة مجانية تدرّب على عتادك نماذج تحدد أجزاء أجسام الحيوانات في الفيديو.',
          },
          {
            type: 'plain-terms',
            text: 'تضع نقاطًا على بعض الإطارات فيتعلمها البرنامج ثم يجدها في بقية مقاطعك.',
          },
        ],
        items: [
          'الإصدار الحالي: 2.5.2 للحزمة الأساسية في 22 ديسمبر 2026 (والتطبيق 2.5.0.2 في 18 ديسمبر)، لذا لا ينطبق تحذير المشاريع المتوقفة.',
          'نموذج جاهز: يتتبع Mighty Mouse 42 نقطة على فئران مثبتة الرأس دون وسم أو تدريب.',
          'الخصوصية: يحمّل التطبيق تحليلات ويب افتراضيًا، ويوقفها متغير بيئة.',
          'القائمان على المشروع: Karan Sikka وMatt Whiteway من جامعة كولومبيا، وفق ملف README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى التوثيق والشيفرة المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تشغّله أو تقسه، لذا لا تقيّم الدقة ولا السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Lightning Pose',
        content: '**هناك أمران لا يخبرك بهما أمر التثبيت: ما الذي يجوز استخدامه تجاريًا، وما الذي يرسله التطبيق.**',
        items: [
          'يسهل إغفاله: على خلاف الشيفرة، للأوزان المدرَّبة ترخيص غير تجاري، كما ينطبق ترخيص DINOv3 على الأجزاء المشتقة من DINOv3؛ وأمر التثبيت لا يذكر أيًّا منهما ([دليل Mighty Mouse](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)، [بطاقة النموذج](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          'قيد معروف: تسرد [صفحة دعم الأنظمة](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) ميزات ناقصة على macOS وWindows الأصلي.',
          'تنبيه: يضيف التطبيق تحليلات إلى صفحته ما لم تضبط DO_NOT_TRACK=1 ([شيفرة التطبيق](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          'البدائل: [Label Studio](/ar/power-local-llm/label-studio-review) أو [CVAT](/ar/power-local-llm/cvat-review) أو [Labelme](/ar/power-local-llm/labelme-review) إن كنت تحتاج إلى وسم الصور فقط.',
          'ما تضيفه هذه الصفحة: التراخيص وقيود كل نظام وسلوك الشبكة في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج Lightning Pose ولم تختبره.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'ما هو Lightning Pose؟',
        content: [
          '**Lightning Pose مجموعة أدوات لتقدير الوضعية: تتعلم مواقع نقاط تختارها على الحيوان وتتتبعها في الفيديو، من كاميرا واحدة أو عدة كاميرات.** يضم [المستودع الأساسي](https://github.com/paninski-lab/lightning-pose) التدريب والتنبؤ، ويضم [مستودع التطبيق](https://github.com/paninski-lab/lightning-pose-app) واجهة المتصفح.',
          'يصفه القائمون عليه بأنه مصمم لتقدير وضعية الحيوان بعرض واحد أو عدة عروض باستخدام نماذج Transformer. ونُشرت أساليبه في [Nature Methods (2024)](https://rdcu.be/dLP3z) وفي [مسودة بحثية عام 2026](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1)، وهي نتائج المؤلفين أنفسهم.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُثبَّت Lightning Pose من الطرفية في بيئة Python، ولا يتوفر مثبّت لسطح المكتب.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'التثبيت على Linux / WSL2',
            'طريقة الحصول عليه': '`pip install lightning-pose lightning-pose-app` بعد FFmpeg وبيئة conda ([الدليل](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            'الخيار': 'تشغيل التطبيق',
            'طريقة الحصول عليه': '`litpose run_app` ثم افتح العنوان المعروض (المنفذ 8080 افتراضيًا)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني؛ لم نجد خطة مدفوعة',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نجدها في موقع التوثيق ولا في المستودعات',
          },
          {
            'الخيار': 'دون GPU محلية من NVIDIA',
            'طريقة الحصول عليه': 'يشير README إلى قالب سحابي لدى Lightning AI، وهو ليس إعدادًا محليًا',
          },
        ],
        note: 'الإصدار المراجَع: 2.5.2 الصادر في 22 ديسمبر 2026 وفق GitHub وPyPI؛ وحزمة التطبيق 2.5.0.2. ولا تتضمن صفحة الإصدار مثبّتًا للتنزيل.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات حسب النظام',
        content: [
          '**تتطلب كل الميزات نظام Linux أو Windows مع WSL2 ووحدة GPU من NVIDIA بمشغّل CUDA 12.**',
        ],
        columns: [
          'النظام',
          'ما يقوله التوثيق',
        ],
        rows: [
          {
            'النظام': 'Linux / WSL2',
            'ما يقوله التوثيق': 'كل الميزات مع GPU من NVIDIA؛ وإلا فالمعالج فقط دون تدريب شبه موجَّه',
          },
          {
            'النظام': 'macOS',
            'ما يقوله التوثيق': 'مناسب للوسم والمراجعة؛ التدريب والتنبؤ على المعالج حتى على Apple Silicon',
          },
          {
            'النظام': 'Windows (أصلي)',
            'ما يقوله التوثيق': 'لا تدريب شبه موجَّه؛ وبعض الميزات مثل عرض التنبؤات لا تعمل بعد',
          },
          {
            'النظام': 'ذاكرة GPU',
            'ما يقوله التوثيق': 'يُنصح بـ 8 GB على الأقل، والأفضل 16 GB',
          },
          {
            'النظام': 'الفيديو',
            'ما يقوله التوثيق': 'mp4 بترميز h.264',
          },
          {
            'النظام': 'Python',
            'ما يقوله التوثيق': '3.10 أو أحدث',
          },
        ],
        note: 'يذكر README أن Linux أو WSL مع GPU من NVIDIA مطلوب، بينما تشير [صفحة دعم الأنظمة](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html) الأحدث إلى دعم جزئي لـ macOS وWindows؛ وكان جهاز الاختبار على macOS من نوع Apple M2 بذاكرة 8 GB.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**هذه المعلومات من التوثيق والمستودعات، ولم تُختبر هنا.**',
        ],
        items: [
          '**الوسم في المتصفح.** استخرج الإطارات وضع النقاط المفتاحية، ومع معايرة الكاميرات يمكنك وسم عدة عروض بمساعدة التثليث ثلاثي الأبعاد.',
          '**خيارات التدريب.** نماذج موجَّهة وشبكات السياق الزمني وخسائر شبه موجَّهة تستفيد من فيديو غير موسوم ومحوّلات متعددة العروض.',
          '**التنعيم.** أداة Ensemble Kalman Smoother المنفصلة تجمع عدة نماذج وتعمل مع المعايرة ثلاثية الأبعاد.',
          '**الاستيراد.** ينقل `litpose convert` مشاريع DeepLabCut وصادرات SLEAP ذات العرض الواحد ([دليل الاستيراد](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** نموذج جاهز لوجه الفأر وأذنيه ولسانه وطرفيه الأماميين بحجم أساسي وآخر أصغر ([الدليل](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الاتصال بالشبكة والتراخيص',
        content: [
          '**يضيف تطبيق Lightning Pose نص تحليلات Umami إلى الصفحة في المتصفح ما لم تشغّله مع `DO_NOT_TRACK=1`.** ويطبع تنبيهًا بذلك في الطرفية عند التشغيل. كما يسأل التطبيق PyPI عن إصدار أحدث؛ ووفق [شيفرة فحص التحديث](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py) يتوقف عندئذ مع رسالة تحديث ما لم تضبط `LP_IGNORE_UPGRADE=1`.',
          'شيفرة المستودعين بترخيص MIT. أما [أوزان Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) فبترخيص CC BY-NC 4.0 وتُنزَّل من Hugging Face عند أول استخدام، ثم تُخزَّن وتعمل دون اتصال وفق التوثيق. ووفق التوثيق ينطبق ترخيص DINOv3 أيضًا على أجزاء النموذج المشتقة من DINOv3. ويستمع خادم التطبيق على 127.0.0.1 ما لم تحدد مضيفًا آخر.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه النقاط ناتجة عن قراءة الشيفرة وبطاقة النموذج لا عن مراقبة حركة الشبكة. والنماذج التي تدرّبها على علاماتك حالة مختلفة عن الأوزان المدرَّبة مسبقًا؛ استشر الشؤون القانونية إن كان الاستخدام التجاري مهمًا.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مختبرات علم الأعصاب والسلوك** التي لديها فيديو ووحدة GPU من NVIDIA وتريد التدريب على نقاطها.',
          '**التجهيزات متعددة الكاميرات** التي تحتاج إلى دمج العروض، والأفضل مع المعايرة.',
          '**الفرق المنتقلة من DeepLabCut أو SLEAP** التي تريد تجربة التدريب شبه الموجَّه على علاماتها الحالية.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** يذكر README أن نموذجًا نموذجيًا بنحو 200 إطار موسوم يتدرب في نحو 20 دقيقة على GPU من نوع T4؛ وهذا رقم القائمين على المشروع.',
          '**التطبيق دون إنترنت.** لم تشغّله PromptQuorum دون اتصال ولم تفحص حركته.',
          '**إصلاحات Windows.** كانت عدة مشكلات خاصة بـ Windows في [متتبع التطبيق](https://github.com/paninski-lab/lightning-pose-app/issues) مفتوحة يوم القراءة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'ما هو',
          'الترخيص',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[Label Studio](/ar/power-local-llm/label-studio-review)',
            'ما هو': 'تطبيق وسم ويب مستضاف ذاتيًا لأنواع بيانات كثيرة',
            'الترخيص': 'Apache-2.0 (community)',
            'اختره إذا': 'كنت تسم بيانات متنوعة وتدرّب في مكان آخر',
          },
          {
            'التطبيق': '[CVAT](/ar/power-local-llm/cvat-review)',
            'ما هو': 'خادم وسم مستضاف ذاتيًا للصور والفيديو وثلاثي الأبعاد',
            'الترخيص': 'MIT (community)',
            'اختره إذا': 'كان عدة أشخاص يسمون ويراجعون معًا',
          },
          {
            'التطبيق': '[Labelme](/ar/power-local-llm/labelme-review)',
            'ما هو': 'وسم صور على سطح المكتب بمساعدة الذكاء الاصطناعي',
            'الترخيص': 'حزمة GPL-3.0 / تطبيق مدفوع',
            'اختره إذا': 'أردت نافذة على سطح المكتب لا خادمًا',
          },
        ],
        note: 'هذه أدوات وسم لا خطوط تدريب لوضعية الحيوان؛ ولم تُختبر أي منها مقابل Lightning Pose.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدام Lightning Pose تجاريًا؟',
            a: 'يسمح ترخيص MIT للشيفرة بالاستخدام التجاري وفق شروطه. أما أوزان Mighty Mouse المدرَّبة فغير تجارية، فلا تبنِ عليها سير عمل تجاريًا دون إذن منفصل.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'للوسم والمراجعة نعم. ووفق التوثيق فالتدريب هناك بطيء جدًا لأن GPU من Apple لا تُستخدم، ولم تُختبر أجهزة Intel.',
          },
          {
            q: 'هل يصلح لحيوانات غير الفئران؟',
            a: 'نعم للنماذج التي تدرّبها بنفسك لأنك تسمي النقاط. أما Mighty Mouse فمخصص للفئران ويعمل أفضل مع تثبيت الرأس.',
          },
          {
            q: 'ليست لدي GPU من NVIDIA، فما خياراتي؟',
            a: 'يمكنك الوسم والعرض محليًا أو تشغيل مهام صغيرة على المعالج أو استخدام القالب السحابي المرتبط في README، وعندها تُرسل بياناتك إلى طرف ثالث.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Lightning Pose خيار بمستوى البحث يُحدَّث بانتظام للمختبرات التي تريد تدريب الوضعية على وحدتها الخاصة، وتوثيقه صريح بشأن ما لا يعمل على macOS وWindows. التحفظات: ترخيص غير تجاري لنموذج الفأر الجاهز، وتحليلات عليك إيقافها بنفسك، وإعداد فعلي في الطرفية. ومن دون Linux أو WSL2 أو بطاقة NVIDIA توقّع أداة وسم أكثر من أداة تدريب.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[التوثيق](https://lightning-pose.readthedocs.io/en/latest/) — التثبيت ودعم الأنظمة والأسئلة ودليل Mighty Mouse، قُرئ في 25 ديسمبر 2026.',
          '[lightning-pose على GitHub](https://github.com/paninski-lab/lightning-pose) — ملف README والترخيص والإصدارات، قُرئت في 25 ديسمبر 2026.',
          '[lightning-pose-app على GitHub](https://github.com/paninski-lab/lightning-pose-app) — الشيفرة وسجل التغييرات والمشكلات، قُرئت في 25 ديسمبر 2026.',
          '[بطاقة نموذج Mighty Mouse](https://huggingface.co/paninski-lab/mightymouse-v14-base) — الترخيص، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Label Studio](/ar/power-local-llm/label-studio-review) — وسم مستضاف ذاتيًا مع وسم مسبق بالنماذج.',
          '[مراجعة CVAT](/ar/power-local-llm/cvat-review) — خادم وسم للفرق.',
          '[مراجعة Labelme](/ar/power-local-llm/labelme-review) — وسم الصور على سطح المكتب.',
          '[مراجعة FiftyOne](/ar/power-local-llm/fiftyone-review) — فحص مجموعات بيانات الرؤية وتنظيمها.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Lightning Pose: 코드는 MIT, 마우스 모델은 비상업용',
    seoTitle: 'Lightning Pose: 코드는 MIT, 마우스 모델은 비상업용',
    intro: '[Lightning Pose](https://lightning-pose.readthedocs.io/en/latest/)는 영상 속 동물의 신체 부위를 추적하는 오픈소스 패키지이자 브라우저 앱입니다. 프레임에 라벨을 달고 모델을 학습시켜 자신의 컴퓨터에서 실행합니다. 이 리뷰는 2026년 12월 25일에 읽은 프로젝트 문서, 두 개의 GitHub 저장소, Hugging Face 모델 카드를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Lightning Pose의 코드는 MIT이지만 Mighty Mouse 가중치는 CC BY-NC 4.0입니다. 브라우저 앱은 DO_NOT_TRACK=1 없이는 Umami 분석을 추가합니다.',
    twitterDescription: 'Lightning Pose 리뷰: MIT 코드, 비상업용 마우스 가중치, 앱에서 기본으로 켜진 분석, 운영체제별 지원 범위.',
    audience: '영상으로 동물 자세를 추적하며 설치 전에 라이선스, 하드웨어 요구, 운영체제별 제한, 데이터 흐름을 알고 싶은 연구자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Lightning Pose 리뷰',
    targetKeywords: [
      'lightning pose',
      'lightning pose 리뷰',
      'lightning pose 설치',
      '동물 자세 추정 로컬',
      'lightning pose 윈도우',
      'lightning pose 라이선스',
      'mighty mouse 모델',
    ],
    current_models_mentioned: [
      'Mighty Mouse',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Lightning Pose의 코드는 MIT 라이선스이지만, 사전 학습된 마우스 모델 Mighty Mouse는 CC BY-NC 4.0으로 배포되어 상업적 이용이 허용되지 않습니다.** **기업과 협력하거나 제품을 판매하는 연구실이라면 이 차이를 먼저 확인하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Lightning Pose는 자신의 컴퓨터에서 실행됩니까?',
        answer: '그렇습니다. pip로 설치하며 로컬 주소의 브라우저 화면이나 명령줄에서 사용합니다. 관리자는 학습에 NVIDIA GPU가 있는 Linux 또는 WSL2를 권장합니다.',
        bullets: [
          '무료로 설치할 수 있으며 유료 요금제는 찾지 못했습니다.',
          'DeepLabCut과 단일 시점 SLEAP 프로젝트의 라벨을 가져옵니다.',
          'macOS와 네이티브 Windows는 제한이 있습니다.',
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
        label: '설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Lightning Pose란',
        anchor: 'what-is-lightning-pose',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '시스템별 요구 사항',
        anchor: 'requirements',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '네트워크 사용과 라이선스',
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
        label: '경쟁 도구와 대안',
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
            text: 'Lightning Pose는 영상 속 동물의 신체 부위를 찾는 모델을 자신의 하드웨어에서 학습시키는 무료 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '몇 개의 프레임에 점을 찍으면 프로그램이 이를 학습해 나머지 영상에서도 같은 점을 찾아냅니다.',
          },
        ],
        items: [
          '현재 버전: 핵심 패키지 2.5.2(2026년 12월 22일), 앱 2.5.0.2(12월 18일)이므로 개발 중단 경고 대상이 아닙니다.',
          '바로 쓰는 모델: Mighty Mouse는 라벨링이나 학습 없이 머리를 고정한 마우스의 42개 지점을 추적합니다.',
          '개인정보: 앱은 기본으로 웹 분석을 불러오며 환경 변수로 끌 수 있습니다.',
          '관리자: README에 따르면 컬럼비아 대학교의 Karan Sikka와 Matt Whiteway입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 문서와 소스 코드를 바탕으로 합니다. PromptQuorum은 Lightning Pose를 설치, 실행, 측정하지 않았으므로 정확도와 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Lightning Pose를 설치하기 전에',
        content: '**설치 명령이 알려주지 않는 두 가지가 있습니다. 상업적으로 자유롭게 쓸 수 있는 범위와 앱이 외부로 보내는 정보입니다.**',
        items: [
          '놓치기 쉬운 점: 코드와 달리 사전 학습 가중치는 비상업용 라이선스이며, DINOv3에서 파생된 부분에는 DINOv3 라이선스도 적용됩니다. 설치 명령은 둘 다 알려주지 않습니다([Mighty Mouse 가이드](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html), [모델 카드](https://huggingface.co/paninski-lab/mightymouse-v14-base)).',
          '알려진 제한: [운영체제 지원 페이지](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html)에 macOS와 네이티브 Windows에서 빠진 기능이 정리되어 있습니다.',
          '주의: DO_NOT_TRACK=1을 설정하지 않으면 앱이 페이지에 분석 코드를 추가합니다([앱 소스](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/main.py)).',
          '대안: 이미지 라벨링만 필요하면 [Label Studio](/ko/power-local-llm/label-studio-review), [CVAT](/ko/power-local-llm/cvat-review) 또는 [Labelme](/ko/power-local-llm/labelme-review)를 사용하십시오.',
          '이 페이지가 더하는 것: 라이선스, 시스템별 제한, 네트워크 동작을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 Lightning Pose를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-lightning-pose',
        title: 'Lightning Pose란',
        content: [
          '**Lightning Pose는 자세 추정 도구 모음으로, 동물에서 지정한 지점의 위치를 학습해 한 대 또는 여러 대의 카메라 영상에서 추적합니다.** 학습과 예측은 [핵심 저장소](https://github.com/paninski-lab/lightning-pose)에, 브라우저 인터페이스는 [앱 저장소](https://github.com/paninski-lab/lightning-pose-app)에 있습니다.',
          '관리자는 Transformer 모델을 이용한 단일 시점 및 다중 시점 동물 자세 추정용이라고 설명합니다. 방법론은 [Nature Methods(2024)](https://rdcu.be/dLP3z)와 [2026년 프리프린트](https://www.biorxiv.org/content/10.64898/2026.04.20.719731v1)에 발표되었으며 저자들이 직접 낸 결과입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Lightning Pose는 터미널에서 Python 환경에 설치하며 데스크톱 설치 프로그램은 제공되지 않습니다.**',
        ],
        columns: [
          '항목',
          '방법',
        ],
        rows: [
          {
            '항목': 'Linux / WSL2 설치',
            '방법': 'FFmpeg와 conda 환경을 준비한 뒤 `pip install lightning-pose lightning-pose-app`([가이드](https://lightning-pose.readthedocs.io/en/latest/source/installation_guide.html))',
          },
          {
            '항목': '앱 실행',
            '방법': '`litpose run_app` 실행 후 표시된 주소를 엽니다(기본 포트 8080)',
          },
          {
            '항목': '웹사이트',
            '방법': '[lightning-pose.readthedocs.io](https://lightning-pose.readthedocs.io/en/latest/)',
          },
          {
            '항목': '소스 코드',
            '방법': '[paninski-lab/lightning-pose](https://github.com/paninski-lab/lightning-pose) (MIT)',
          },
          {
            '항목': '가격',
            '방법': '무료, 유료 요금제 없음(확인한 범위)',
          },
          {
            '항목': '개인정보 처리방침',
            '방법': '문서 사이트와 저장소에서 찾지 못했습니다',
          },
          {
            '항목': '로컬 NVIDIA GPU가 없을 때',
            '방법': 'README는 Lightning AI의 클라우드 템플릿을 안내하며 이는 로컬 설치가 아닙니다',
          },
        ],
        note: '검토한 버전: GitHub와 PyPI 기준 2026년 12월 22일에 나온 2.5.2이며 앱 패키지는 2.5.0.2입니다. 릴리스 페이지에는 설치 파일이 없습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '시스템별 요구 사항',
        content: [
          '**모든 기능을 쓰려면 CUDA 12 드라이버를 갖춘 NVIDIA GPU가 있는 Linux 또는 WSL2 환경의 Windows가 필요합니다.**',
        ],
        columns: [
          '시스템',
          '문서 설명',
        ],
        rows: [
          {
            '시스템': 'Linux / WSL2',
            '문서 설명': 'NVIDIA GPU가 있으면 전 기능, 없으면 CPU만 가능하고 준지도 학습 불가',
          },
          {
            '시스템': 'macOS',
            '문서 설명': '라벨링과 검토에 적합, 학습과 예측은 Apple Silicon에서도 CPU 사용',
          },
          {
            '시스템': 'Windows(네이티브)',
            '문서 설명': '준지도 학습 불가, 예측 보기 등 일부 앱 기능은 아직 안 됨',
          },
          {
            '시스템': 'GPU 메모리',
            '문서 설명': '최소 8 GB 권장, 16 GB 선호',
          },
          {
            '시스템': '영상',
            '문서 설명': 'h.264 코덱 mp4',
          },
          {
            '시스템': 'Python',
            '문서 설명': '3.10 이상',
          },
        ],
        note: 'README는 NVIDIA GPU가 있는 Linux 또는 WSL이 필요하다고 하지만, 더 최신인 [운영체제 지원 페이지](https://lightning-pose.readthedocs.io/en/latest/source/os_comparison.html)는 macOS와 Windows의 부분 지원을 안내합니다. macOS 시험 장비는 8 GB Apple M2였습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**아래 내용은 문서와 저장소에 근거하며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**브라우저 라벨링.** 영상에서 프레임을 뽑아 키포인트를 지정하고, 카메라 캘리브레이션이 있으면 3D 삼각측량의 도움으로 여러 시점을 라벨링합니다.',
          '**학습 방식.** 지도 학습 모델, 시간 문맥 네트워크, 라벨 없는 영상을 활용하는 준지도 손실, 다중 시점 Transformer가 있습니다.',
          '**평활화.** 별도 도구인 Ensemble Kalman Smoother는 여러 모델을 결합하며 3D 캘리브레이션과 함께 작동합니다.',
          '**가져오기.** `litpose convert`로 DeepLabCut 프로젝트와 단일 시점 SLEAP 내보내기를 가져옵니다([가져오기 가이드](https://lightning-pose.readthedocs.io/en/latest/source/importing_labeled_data.html)).',
          '**Mighty Mouse.** 마우스의 얼굴, 귀, 혀, 앞다리를 위한 사전 학습 모델로 기본형과 소형이 있습니다([가이드](https://lightning-pose.readthedocs.io/en/latest/source/mighty_mouse.html)).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '네트워크 사용과 라이선스',
        content: [
          '**Lightning Pose 앱은 `DO_NOT_TRACK=1`로 실행하지 않으면 브라우저 페이지에 Umami 분석 스크립트를 추가합니다.** 실행 시 터미널에 안내가 출력됩니다. 앱은 PyPI에서 새 버전도 확인하며, [업데이트 확인 코드](https://github.com/paninski-lab/lightning-pose-app/blob/main/app_server/src/litpose_app/utils/check_for_upgrade.py)에 따르면 새 버전이 있으면 `LP_IGNORE_UPGRADE=1`이 없는 한 업데이트 안내를 띄우고 종료합니다.',
          '두 저장소의 코드는 MIT입니다. [Mighty Mouse 가중치](https://huggingface.co/paninski-lab/mightymouse-v14-base)는 CC BY-NC 4.0이며 처음 사용할 때 Hugging Face에서 내려받고, 문서에 따르면 이후에는 캐시되어 오프라인에서도 작동합니다. 문서에 따르면 이 모델의 DINOv3 파생 부분에는 DINOv3 라이선스도 적용됩니다. 앱 서버는 다른 호스트를 지정하지 않으면 127.0.0.1에서만 수신합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '위 내용은 소스 코드와 모델 카드를 읽은 결과이며 네트워크 트래픽을 관찰한 것이 아닙니다. 직접 라벨링한 데이터로 학습한 모델은 사전 학습 가중치와 다릅니다. 상업적 이용이 중요하다면 법무 담당자에게 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**영상과 NVIDIA GPU가 있고** 직접 정한 키포인트로 학습하려는 신경과학 및 행동 연구실.',
          '**여러 카메라의 시점을 합쳐야 하는 장비**, 가능하면 캘리브레이션이 있는 경우.',
          '**DeepLabCut이나 SLEAP에서 옮겨오는 팀**이 기존 라벨로 준지도 학습을 시험하려는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** README는 약 200장의 라벨 프레임으로 학습하는 일반적인 모델이 T4 GPU에서 약 20분 걸린다고 밝힙니다. 관리자가 제시한 수치입니다.',
          '**인터넷 없는 실행.** PromptQuorum은 앱을 오프라인으로 실행하거나 트래픽을 검사하지 않았습니다.',
          '**Windows 수정 사항.** 확인한 날 [앱 이슈](https://github.com/paninski-lab/lightning-pose-app/issues)에는 Windows 문제가 여러 건 열려 있었습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '설명',
          '라이선스',
          '선택 기준',
        ],
        rows: [
          {
            '앱': '[Label Studio](/ko/power-local-llm/label-studio-review)',
            '설명': '다양한 데이터를 다루는 자체 호스팅 라벨링 웹 앱',
            '라이선스': 'Apache-2.0 (community)',
            '선택 기준': '여러 데이터를 라벨링하고 학습은 따로 할 때',
          },
          {
            '앱': '[CVAT](/ko/power-local-llm/cvat-review)',
            '설명': '이미지·영상·3D용 자체 호스팅 어노테이션 서버',
            '라이선스': 'MIT (community)',
            '선택 기준': '여러 명이 함께 라벨링하고 검토할 때',
          },
          {
            '앱': '[Labelme](/ko/power-local-llm/labelme-review)',
            '설명': 'AI 초안 기능이 있는 데스크톱 이미지 어노테이션',
            '라이선스': 'GPL-3.0 패키지 / 유료 앱',
            '선택 기준': '서버가 아닌 데스크톱 창을 원할 때',
          },
        ],
        note: '이들은 어노테이션 도구이지 동물 자세 학습 파이프라인이 아니며, Lightning Pose와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Lightning Pose를 상업적으로 사용할 수 있습니까?',
            a: '코드의 MIT 라이선스는 조건에 따라 상업적 이용을 허용합니다. 사전 학습된 Mighty Mouse 가중치는 비상업용이므로 별도 허가 없이 상업 작업에 사용하지 마십시오.',
          },
          {
            q: 'Mac에서 작동합니까?',
            a: '라벨링과 검토에는 사용할 수 있습니다. 문서에 따르면 Apple GPU를 쓰지 않아 학습이 매우 느리며 Intel Mac은 시험되지 않았습니다.',
          },
          {
            q: '마우스 외의 동물에도 쓸 수 있습니까?',
            a: '직접 학습한 모델이라면 가능합니다. 키포인트 이름을 직접 정하기 때문입니다. Mighty Mouse는 마우스용이며 머리를 고정했을 때 가장 잘 작동합니다.',
          },
          {
            q: 'NVIDIA GPU가 없으면 어떻게 합니까?',
            a: '로컬에서 라벨링과 보기를 하고 작은 작업은 CPU로 돌리거나, README에 링크된 클라우드 템플릿을 쓸 수 있습니다. 이 경우 데이터가 제3자에게 전달됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Lightning Pose는 자신의 GPU에서 자세 모델을 학습하려는 연구실을 위한, 활발히 갱신되는 연구용 도구이며 macOS와 Windows에서 안 되는 부분을 문서가 솔직하게 밝힙니다. 주의할 점은 사전 학습 마우스 모델의 비상업 라이선스, 직접 꺼야 하는 분석 기능, 터미널에서의 본격적인 설정입니다. Linux, WSL2 또는 NVIDIA 카드가 없다면 학습 도구보다 라벨링 도구로 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[공식 문서](https://lightning-pose.readthedocs.io/en/latest/) — 설치, 운영체제 지원, FAQ, Mighty Mouse 가이드, 2026년 12월 25일 확인.',
          '[GitHub의 lightning-pose](https://github.com/paninski-lab/lightning-pose) — README, 라이선스, 릴리스, 2026년 12월 25일 확인.',
          '[GitHub의 lightning-pose-app](https://github.com/paninski-lab/lightning-pose-app) — 앱 소스, 변경 기록, 이슈, 2026년 12월 25일 확인.',
          '[Mighty Mouse 모델 카드](https://huggingface.co/paninski-lab/mightymouse-v14-base) — 라이선스, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Label Studio 리뷰](/ko/power-local-llm/label-studio-review) — 모델 사전 라벨링이 가능한 자체 호스팅 도구.',
          '[CVAT 리뷰](/ko/power-local-llm/cvat-review) — 팀용 어노테이션 서버.',
          '[Labelme 리뷰](/ko/power-local-llm/labelme-review) — 데스크톱 이미지 어노테이션.',
          '[FiftyOne 리뷰](/ko/power-local-llm/fiftyone-review) — 비전 데이터셋 점검과 정리.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
