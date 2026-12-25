// FiftyOne Review: dataset curation on your own machine, and where its labeling stops
// Slug: fiftyone-review
// Companion to: cvat-review, label-studio-review, labelme-review
// Sources (all read 2026-12-25, no hands-on testing): GitHub README and releases (1.22.1), tagged 1.22.1 source and docs, docs.voxel51.com
// (annotation, FAQ, config, installation, CVAT and Label Studio integrations), security advisory, voxel51.com pricing, privacy policy and about page.
// No founder-review badge. Last upstream update 2026-10-17 (code commit on main; release 1.22.1 on 2026-09-29) => no stale warning.
// No retail or shop prices: paid platform plans are "contact sales".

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
    originalSource: 'https://fiftyone.ai',
    nugget: {
      angle: 'in-app labeling is for one-off edits',
      fact: 'The official annotation guide says in-App annotation is currently designed for ad hoc, sample-by-sample metadata editing.',
      sourceUrl: 'https://docs.voxel51.com/user_guide/annotation.html',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/fiftyone-review-hero-en.webp',
    title: 'FiftyOne Review: In-App Labeling Is Made for One-Off Edits',
    seoTitle: 'FiftyOne In-App Labeling Is Made for One-Off Edits',
    intro: 'FiftyOne is an open-source Python tool with a browser app for looking through, cleaning and evaluating computer vision datasets, made by [Voxel51](https://voxel51.com). This review is based on the official documentation, the GitHub repository, the 1.22.1 source files and Voxel51\'s pricing and privacy pages, read on 25 December 2026; PromptQuorum has not installed or tested FiftyOne.',
    metaDescription: 'FiftyOne\'s guide says its in-app labeling is for one-off, sample-by-sample edits. Its FAQ also says anonymous App usage tracking is on by default.',
    twitterDescription: 'FiftyOne review: a dataset curation tool whose own guide describes in-app labeling as made for one-off edits, plus settings to check.',
    audience: 'Computer vision developers who want to inspect and improve datasets on their own machine and are unsure whether it can replace a labeling tool.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'fiftyone review',
    targetKeywords: [
      'fiftyone review',
      'fiftyone labeling',
      'fiftyone vs cvat',
      'fiftyone local install',
      'fiftyone telemetry',
      'voxel51 fiftyone pricing',
      'fiftyone dataset curation',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne is for examining datasets; its own guide says the built-in labeling is designed for ad hoc, sample-by-sample edits.** **For a labeling project, plan on a separate annotation tool or the paid platform.**',
    quickAnswerTop: {
      en: {
        question: 'Can FiftyOne replace a labeling tool?',
        answer: 'Only for small fixes. Larger labeling jobs go to a connected tool such as CVAT or Label Studio, or to the paid Voxel51 platform workflows.',
        bullets: [
          'You install it with pip and open the app in a browser.',
          'It works with image, video and 3D data.',
          'The open-source library is Apache-2.0; the hosted and team platform is sold separately.',
          'It can compare model predictions with ground truth to find failures.',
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
        label: 'What Is FiftyOne?',
        anchor: 'what-is-fiftyone',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Labeling',
        anchor: 'labeling',
      },
      {
        label: 'Data and Privacy',
        anchor: 'data-flow',
      },
      {
        label: 'Editions and Price',
        anchor: 'editions',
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
        label: 'FAQ',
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
            text: 'FiftyOne is a Python library with a visual app for exploring and improving computer vision datasets.',
          },
          {
            type: 'plain-terms',
            text: 'You load your pictures and their labels, look at them in the browser, filter for mistakes and check where a model goes wrong.',
          },
        ],
        items: [
          'License and price: the open-source FiftyOne is Apache-2.0 and free.',
          'Maintenance: version 1.22.1 was released on 29 September 2026 and the app code had a commit on 17 October 2026, so no stale-project warning applies.',
          'Data: the app runs on your computer and by default listens on localhost.',
          'Maker: Voxel51, Inc., Ann Arbor, Michigan, United States.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on documentation and source files read on 25 December 2026. PromptQuorum has not installed, run or benchmarked FiftyOne.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install FiftyOne',
        content: [
          '**Know what the labeling is for, where an annotation backend sends files and what is tracked.**',
        ],
        items: [
          'Easy to miss on the project page: the labeling limit (see [Labeling](#labeling)).',
          'Be careful: the CVAT connection points to a hosted server unless you change it (see [Labeling](#labeling)).',
          'Privacy setting: usage tracking of the app is on by default (see [Data Flow](#data-flow)).',
          'Known problem, now fixed: a [security advisory](https://github.com/voxel51/fiftyone/security/advisories) of medium severity about cross-origin reads of local server data was fixed in 1.17.0, so avoid older versions.',
          'Alternatives: [CVAT](/power-local-llm/cvat-review) or [Label Studio](/power-local-llm/label-studio-review) when labeling is the main job.',
          'What this page adds: the labeling limit and both settings in one place.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'What Is FiftyOne?',
        content: [
          '**FiftyOne turns a folder of samples and labels into a dataset you can search, filter and compare in a visual app.** The [README](https://github.com/voxel51/fiftyone#readme) lists visualizing data, exploring embeddings, evaluating models and finding annotation errors.',
          'It connects to common libraries such as PyTorch, Hugging Face and Ultralytics. The code is on [GitHub](https://github.com/voxel51/fiftyone). The address fiftyone.ai now leads to the Voxel51 documentation, which covers both the open-source tool and the company\'s platform.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Open-source FiftyOne is a Python package, not a desktop installer: it needs Python 3.10 to 3.13.**',
          'For Mac or Linux, a virtual environment keeps it separate. The variable switches tracking off before the first start, and the last command downloads a small sample dataset and opens the app:',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'pip',
            'How to get it': 'pip install fiftyone',
          },
          {
            Option: 'Source',
            'How to get it': 'Clone [voxel51/fiftyone](https://github.com/voxel51/fiftyone) and run the install script',
          },
          {
            Option: 'Hosted platform',
            'How to get it': '[Voxel51 plans](https://voxel51.com/pricing)',
          },
          {
            Option: 'Website',
            'How to get it': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: 'Latest release: 1.22.1. The [installation guide](https://docs.voxel51.com/installation/index.html) covers Windows, which also needs the Visual C++ Redistributable, and lists FFmpeg as required only for video datasets.',
      },
      labeling: {
        id: 'labeling',
        title: 'Labeling: What the App Does and Where It Stops',
        content: [
          '**The [annotation guide](https://docs.voxel51.com/user_guide/annotation.html) says in-App annotation is currently designed for ad hoc, sample-by-sample metadata editing.** You open one sample, edit its labels in the sidebar and the change saves automatically.',
        ],
        items: [
          '**What you can edit:** classifications, boxes, masks, polylines, 3D cuboids and time-span events.',
          '**Larger jobs:** the library can send samples to [CVAT](https://docs.voxel51.com/integrations/cvat.html) or [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html) and load the labels back.',
          '**Team workflows:** the guide points to FiftyOne Enterprise for organizing annotation projects across a team.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'CVAT is the default annotation backend, and the [integration guide](https://docs.voxel51.com/integrations/cvat.html) uses the hosted app.cvat.ai unless you set FIFTYONE_CVAT_URL to your own server. Set it before sending private images.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Data Flow and Privacy',
        content: [
          '**The app is served from your own machine, but it is not silent by default.**',
          'The [FAQ](https://docs.voxel51.com/faq/index.html) says FiftyOne tracks anonymous, UUID-based usage of the App by default. The [configuration guide](https://docs.voxel51.com/user_guide/config.html) says the do_not_track setting, or FIFTYONE_DO_NOT_TRACK, controls usage events for imports and the App. The App also shows a banner where you can allow or disable analytics.',
          'By default the app listens on localhost, port 5151, and stores its database locally using the bundled MongoDB package; you can point it at your own database instead.',
          'We found no stated RAM or disk minimum. Disk use depends on your dataset and on any models you download.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'Editions and Price',
        content: [
          '**The open-source tool is free; team features are part of the Voxel51 platform, which is sold separately.**',
        ],
        columns: [
          'Edition',
          'Price',
          'What differs',
        ],
        rows: [
          {
            Edition: 'Open source',
            Price: 'Free, Apache-2.0',
            'What differs': 'Runs on your machine',
          },
          {
            Edition: 'Voxel51 Free',
            Price: 'Free',
            'What differs': 'Hosted; 3 datasets, 20 GB',
          },
          {
            Edition: 'Team',
            Price: 'Contact sales',
            'What differs': '8 user seats to start, SSO',
          },
          {
            Edition: 'Enterprise',
            Price: 'Contact sales',
            'What differs': 'Air-gapped option, support',
          },
        ],
        note: 'As listed on the [pricing page](https://voxel51.com/pricing), read 25 December 2026. The free hosted plan also has limits on samples, compute hours and model requests; hosted data leaves your machine.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Computer vision developers** who want to find bad labels and weak spots before retraining.',
          '**Researchers** who work in Python and want to inspect datasets visually.',
          '**Teams with an annotation tool** that need a place to review its results.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed on large datasets.** We loaded none.',
          '**Quality of error detection.** We ran no evaluation or model.',
          '**What the usage events contain.** We read the documentation and settings, not the traffic.',
          '**Not a good fit:** anyone who wants a double-click app or a free tool to run a labeling team.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[CVAT](/power-local-llm/cvat-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'MIT / paid plans',
            'Key difference': 'Labeling with roles and review',
          },
          {
            App: '[Label Studio](/power-local-llm/label-studio-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Apache-2.0 / paid plans',
            'Key difference': 'Labels mixed data types',
          },
          {
            App: '[Labelme](/power-local-llm/labelme-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'GPL-3.0 package; paid app',
            'Key difference': 'Desktop image annotation',
          },
        ],
        note: 'These three are annotation tools, so they overlap with FiftyOne only partly. None was tested against it.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which Python versions work?',
            a: 'The README lists Python 3.10 to 3.13.',
          },
          {
            q: 'Do I have to install a database first?',
            a: 'No. pip installs a companion package that supplies MongoDB; connecting your own MongoDB server is optional.',
          },
          {
            q: 'Can it open video datasets?',
            a: 'Yes, but you also need FFmpeg installed.',
          },
          {
            q: 'Can I move to Voxel51\'s platform later?',
            a: 'Voxel51 sells its platform as built on FiftyOne, with a free hosted tier and paid plans; check the current limits on its pricing page.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'FiftyOne is an actively developed, Apache-2.0 way to look hard at a vision dataset on your own computer. Use it to find problems and to check models. For producing many labels, pair it with an annotation tool, point that connection at your own server, and switch tracking off if you prefer.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[FiftyOne README](https://github.com/voxel51/fiftyone#readme) and [releases](https://github.com/voxel51/fiftyone/releases): features, install routes, license and versions, read 25 December 2026.',
          '[Annotation guide](https://docs.voxel51.com/user_guide/annotation.html), [CVAT integration](https://docs.voxel51.com/integrations/cvat.html) and [Label Studio integration](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[FAQ](https://docs.voxel51.com/faq/index.html), [configuration guide](https://docs.voxel51.com/user_guide/config.html) and [installation guide](https://docs.voxel51.com/installation/index.html).',
          '[Security advisories](https://github.com/voxel51/fiftyone/security/advisories).',
          '[Voxel51 pricing](https://voxel51.com/pricing), [privacy policy](https://voxel51.com/privacy-policy) and [about page](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[CVAT Review](/power-local-llm/cvat-review): self-hosted labeling with roles and review.',
          '[Label Studio Review](/power-local-llm/label-studio-review): labeling for mixed data.',
          '[Labelme Review](/power-local-llm/labelme-review): desktop image annotation.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'FiftyOne Review: In-App Labeling Is Made for One-Off Edits',
      description: 'FiftyOne\'s guide says its in-app labeling is for one-off, sample-by-sample edits. Its FAQ also says anonymous App usage tracking is on by default.',
      url: 'https://www.promptquorum.com/power-local-llm/fiftyone-review',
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
        audienceType: 'Computer vision engineers and data scientists curating datasets',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'FiftyOne',
          url: 'https://fiftyone.ai',
          softwareVersion: '1.22.1',
          operatingSystem: 'macOS, Windows, Linux',
          applicationCategory: 'DeveloperApplication',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
        },
        {
          '@type': 'Thing',
          name: 'Dataset curation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/fiftyone-review',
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
          name: 'FiftyOne Review',
          item: 'https://www.promptquorum.com/power-local-llm/fiftyone-review',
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
    heroImage: '/images/fiftyone-review-hero-de.webp',
    title: 'FiftyOne-Test: Labeln in der App für Einzelkorrekturen',
    seoTitle: 'FiftyOne: In-App-Labeln für einzelne Korrekturen',
    intro: 'FiftyOne ist ein quelloffenes Python-Werkzeug mit Browser-App, um Computer-Vision-Datensätze durchzusehen, zu bereinigen und auszuwerten, von [Voxel51](https://voxel51.com). Diese Rezension stützt sich auf die offizielle Dokumentation, das GitHub-Repository, die Quelldateien der Version 1.22.1 sowie die Preis- und Datenschutzseiten von Voxel51, gelesen am 25. Dezember 2026; PromptQuorum hat FiftyOne weder installiert noch getestet.',
    metaDescription: 'Laut Anleitung ist das Labeling in FiftyOne für einzelne Korrekturen Probe für Probe gedacht. Laut FAQ ist anonymes Nutzungs-Tracking ab Werk an.',
    twitterDescription: 'FiftyOne-Test: Ein Kurationswerkzeug, dessen eigene Anleitung das Labeln in der App für Einzelkorrekturen vorsieht, samt Einstellungen.',
    audience: 'Computer-Vision-Entwickler, die Datensätze auf dem eigenen Rechner prüfen und verbessern wollen und nicht wissen, ob es ein Labeling-Werkzeug ersetzt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'fiftyone test',
    targetKeywords: [
      'fiftyone test',
      'fiftyone labeling',
      'fiftyone vs cvat',
      'fiftyone lokal installieren',
      'fiftyone telemetrie',
      'voxel51 fiftyone preise',
      'fiftyone datensatz kuratieren',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne dient dem Untersuchen von Datensätzen; laut eigener Anleitung ist das integrierte Labeln für spontane Korrekturen Probe für Probe gedacht.** **Für ein Labeling-Projekt sollten Sie ein eigenes Annotationswerkzeug oder die Bezahlplattform einplanen.**',
    quickAnswerTop: {
      de: {
        question: 'Kann FiftyOne ein Labeling-Werkzeug ersetzen?',
        answer: 'Nur für kleine Korrekturen. Größere Labeling-Aufgaben gehen an ein angebundenes Werkzeug wie CVAT oder Label Studio oder an die Abläufe der kostenpflichtigen Voxel51-Plattform.',
        bullets: [
          'Installiert wird mit pip, die App öffnet sich im Browser.',
          'Verarbeitet werden Bild-, Video- und 3D-Daten.',
          'Die quelloffene Bibliothek steht unter Apache-2.0; die gehostete Team-Plattform wird separat verkauft.',
          'Modellvorhersagen lassen sich mit der Referenz vergleichen, um Fehler zu finden.',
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
        label: 'Was ist FiftyOne?',
        anchor: 'what-is-fiftyone',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Labeling',
        anchor: 'labeling',
      },
      {
        label: 'Daten und Datenschutz',
        anchor: 'data-flow',
      },
      {
        label: 'Editionen und Preis',
        anchor: 'editions',
      },
      {
        label: 'Für wen es sich eignet',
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
        label: 'FAQ',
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
            text: 'FiftyOne ist eine Python-Bibliothek mit visueller App zum Erkunden und Verbessern von Computer-Vision-Datensätzen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden Bilder und Labels, sehen sie im Browser an, filtern nach Fehlern und prüfen, wo ein Modell danebenliegt.',
          },
        ],
        items: [
          'Lizenz und Preis: Das quelloffene FiftyOne steht unter Apache-2.0 und ist gratis.',
          'Pflege: Version 1.22.1 erschien am 29. September 2026, und der App-Code erhielt am 17. Oktober 2026 einen Commit; eine Warnung vor veralteter Software entfällt daher.',
          'Daten: Die App läuft auf Ihrem Rechner und lauscht standardmäßig nur auf localhost.',
          'Hersteller: Voxel51, Inc., Ann Arbor, Michigan, USA.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf Dokumentation und Quelldateien, gelesen am 25. Dezember 2026. PromptQuorum hat FiftyOne weder installiert noch ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von FiftyOne',
        content: [
          '**Klären Sie, wofür das Labeln gedacht ist, wohin ein Annotations-Backend Dateien sendet und was erfasst wird.**',
        ],
        items: [
          'Auf der Projektseite leicht zu übersehen: die Grenze beim Labeln (siehe [Labeling](#labeling)).',
          'Vorsicht: Die CVAT-Anbindung zeigt auf einen gehosteten Server, solange Sie das nicht ändern (siehe [Labeling](#labeling)).',
          'Datenschutz-Einstellung: Das Nutzungs-Tracking der App ist standardmäßig aktiv (siehe [Datenfluss](#data-flow)).',
          'Behobenes Problem: Ein [Sicherheitshinweis](https://github.com/voxel51/fiftyone/security/advisories) mittlerer Schwere zum ursprungsübergreifenden Lesen lokaler Serverdaten wurde in 1.17.0 behoben; meiden Sie ältere Versionen.',
          'Alternativen: [CVAT](/de/power-local-llm/cvat-review) oder [Label Studio](/de/power-local-llm/label-studio-review), wenn das Labeln die Hauptaufgabe ist.',
          'Was diese Seite ergänzt: die Labeling-Grenze und beide Einstellungen an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'Was ist FiftyOne?',
        content: [
          '**FiftyOne macht aus Proben und Labels einen Datensatz, den Sie in einer visuellen App durchsuchen, filtern und vergleichen.** Das [README](https://github.com/voxel51/fiftyone#readme) nennt Visualisieren, Embeddings erkunden, Modelle auswerten und Annotationsfehler finden.',
          'Es bindet gängige Bibliotheken wie PyTorch, Hugging Face und Ultralytics an. Der Code liegt auf [GitHub](https://github.com/voxel51/fiftyone). Die Adresse fiftyone.ai führt inzwischen zur Voxel51-Dokumentation, die sowohl das quelloffene Werkzeug als auch die Plattform des Unternehmens behandelt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Das quelloffene FiftyOne ist ein Python-Paket, kein Desktop-Installer: Es braucht Python 3.10 bis 3.13.**',
          'Unter Mac oder Linux trennt eine virtuelle Umgebung die Installation. Die Variable schaltet das Tracking vor dem ersten Start ab, der letzte Befehl lädt einen kleinen Beispieldatensatz und öffnet die App:',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'pip',
            'So erhalten Sie es': 'pip install fiftyone',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[voxel51/fiftyone](https://github.com/voxel51/fiftyone) klonen und Installationsskript starten',
          },
          {
            Option: 'Gehostete Plattform',
            'So erhalten Sie es': '[Voxel51-Tarife](https://voxel51.com/pricing)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: 'Neuestes Release: 1.22.1. Die [Installationsanleitung](https://docs.voxel51.com/installation/index.html) behandelt Windows, wo zusätzlich das Visual C++ Redistributable nötig ist; FFmpeg braucht es nur für Videodatensätze.',
      },
      labeling: {
        id: 'labeling',
        title: 'Labeling: Was die App kann und wo Schluss ist',
        content: [
          '**Laut [Annotationsanleitung](https://docs.voxel51.com/user_guide/annotation.html) ist die Annotation in der App derzeit für spontane Bearbeitung von Metadaten Probe für Probe ausgelegt.** Sie öffnen eine Probe, ändern die Labels in der Seitenleiste, und die Änderung wird automatisch gespeichert.',
        ],
        items: [
          '**Bearbeitbar:** Klassifikationen, Boxen, Masken, Polylinien, 3D-Quader und Zeitabschnitte.',
          '**Größere Aufgaben:** Die Bibliothek kann Proben an [CVAT](https://docs.voxel51.com/integrations/cvat.html) oder [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html) senden und die Labels zurückladen.',
          '**Team-Abläufe:** Für die Organisation von Annotationsprojekten im Team verweist die Anleitung auf FiftyOne Enterprise.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'CVAT ist das voreingestellte Annotations-Backend, und die [Integrationsanleitung](https://docs.voxel51.com/integrations/cvat.html) nutzt das gehostete app.cvat.ai, sofern Sie FIFTYONE_CVAT_URL nicht auf den eigenen Server setzen. Tun Sie das, bevor Sie private Bilder senden.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die App läuft auf Ihrem eigenen Rechner, meldet aber standardmäßig etwas nach außen.**',
          'Laut [FAQ](https://docs.voxel51.com/faq/index.html) erfasst FiftyOne standardmäßig die Nutzung der App anonym über eine UUID. Laut [Konfigurationsanleitung](https://docs.voxel51.com/user_guide/config.html) steuert die Einstellung do_not_track beziehungsweise FIFTYONE_DO_NOT_TRACK die Nutzungsereignisse für Importe und die App. Die App zeigt außerdem ein Banner, in dem Sie die Analyse erlauben oder abschalten können.',
          'Standardmäßig lauscht die App auf localhost, Port 5151, und speichert die Datenbank lokal mit dem mitgelieferten MongoDB-Paket; alternativ binden Sie eine eigene Datenbank an.',
          'Eine Mindestangabe zu RAM oder Speicherplatz haben wir nicht gefunden. Der Platzbedarf hängt von Datensatz und geladenen Modellen ab.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'Editionen und Preis',
        content: [
          '**Das quelloffene Werkzeug ist gratis; Teamfunktionen gehören zur separat verkauften Voxel51-Plattform.**',
        ],
        columns: [
          'Edition',
          'Preis',
          'Unterschied',
        ],
        rows: [
          {
            Edition: 'Open Source',
            Preis: 'Gratis, Apache-2.0',
            Unterschied: 'Läuft auf Ihrem Rechner',
          },
          {
            Edition: 'Voxel51 Free',
            Preis: 'Gratis',
            Unterschied: 'Gehostet; 3 Datensätze, 20 GB',
          },
          {
            Edition: 'Team',
            Preis: 'Auf Anfrage',
            Unterschied: 'Ab 8 Nutzerplätzen, SSO',
          },
          {
            Edition: 'Enterprise',
            Preis: 'Auf Anfrage',
            Unterschied: 'Air-Gap möglich, Support',
          },
        ],
        note: 'Laut [Preisseite](https://voxel51.com/pricing), gelesen am 25. Dezember 2026. Der gehostete Gratis-Tarif begrenzt auch Proben, Rechenstunden und Modellanfragen; gehostete Daten verlassen Ihren Rechner.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Computer-Vision-Entwickler**, die vor dem Nachtrainieren fehlerhafte Labels und Schwachstellen finden wollen.',
          '**Forschende**, die in Python arbeiten und Datensätze visuell prüfen möchten.',
          '**Teams mit Annotationswerkzeug**, die einen Ort zur Kontrolle der Ergebnisse brauchen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Tempo bei großen Datensätzen.** Wir haben keinen geladen.',
          '**Güte der Fehlersuche.** Wir haben weder Auswertung noch Modell ausgeführt.',
          '**Inhalt der Nutzungsereignisse.** Wir haben Dokumentation und Einstellungen gelesen, keinen Datenverkehr.',
          '**Weniger geeignet:** für alle, die eine App per Doppelklick oder ein kostenloses Werkzeug zur Leitung eines Labeling-Teams suchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[CVAT](/de/power-local-llm/cvat-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'MIT / Bezahltarife',
            Hauptunterschied: 'Labeln mit Rollen und Review',
          },
          {
            App: '[Label Studio](/de/power-local-llm/label-studio-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Apache-2.0 / Bezahltarife',
            Hauptunterschied: 'Labelt gemischte Datentypen',
          },
          {
            App: '[Labelme](/de/power-local-llm/labelme-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'GPL-3.0-Paket; Bezahl-App',
            Hauptunterschied: 'Bildannotation am Desktop',
          },
        ],
        note: 'Diese drei sind Annotationswerkzeuge und überschneiden sich daher nur teilweise mit FiftyOne. Keines wurde dagegen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Welche Python-Versionen funktionieren?',
            a: 'Das README nennt Python 3.10 bis 3.13.',
          },
          {
            q: 'Muss ich zuerst eine Datenbank installieren?',
            a: 'Nein. pip installiert ein Begleitpaket mit MongoDB; ein eigener MongoDB-Server ist optional.',
          },
          {
            q: 'Kann es Videodatensätze öffnen?',
            a: 'Ja, dafür muss zusätzlich FFmpeg installiert sein.',
          },
          {
            q: 'Kann ich später auf die Voxel51-Plattform wechseln?',
            a: 'Voxel51 bietet seine Plattform als auf FiftyOne aufgebaut an, mit gehostetem Gratis-Tarif und Bezahltarifen; die aktuellen Grenzen stehen auf der Preisseite.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'FiftyOne ist ein aktiv entwickelter Weg unter Apache-2.0, einen Vision-Datensatz auf dem eigenen Rechner genau zu prüfen. Nutzen Sie es, um Probleme zu finden und Modelle zu kontrollieren. Für viele neue Labels koppeln Sie es mit einem Annotationswerkzeug, richten die Verbindung auf Ihren eigenen Server und schalten auf Wunsch das Tracking ab.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[FiftyOne-README](https://github.com/voxel51/fiftyone#readme) und [Releases](https://github.com/voxel51/fiftyone/releases): Funktionen, Installationswege, Lizenz und Versionen, gelesen am 25. Dezember 2026.',
          '[Annotationsanleitung](https://docs.voxel51.com/user_guide/annotation.html), [CVAT-Integration](https://docs.voxel51.com/integrations/cvat.html) und [Label-Studio-Integration](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[FAQ](https://docs.voxel51.com/faq/index.html), [Konfigurationsanleitung](https://docs.voxel51.com/user_guide/config.html) und [Installationsanleitung](https://docs.voxel51.com/installation/index.html).',
          '[Sicherheitshinweise](https://github.com/voxel51/fiftyone/security/advisories).',
          '[Voxel51-Preise](https://voxel51.com/pricing), [Datenschutzerklärung](https://voxel51.com/privacy-policy) und [Über uns](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[CVAT-Test](/de/power-local-llm/cvat-review): selbst gehostetes Labeling mit Rollen und Review.',
          '[Label-Studio-Test](/de/power-local-llm/label-studio-review): Labeling für gemischte Daten.',
          '[Labelme-Test](/de/power-local-llm/labelme-review): Bildannotation am Desktop.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/fiftyone-review-hero-fr.webp',
    title: 'Avis FiftyOne : l’annotation intégrée vise les retouches',
    seoTitle: 'FiftyOne : annotation intégrée pour retouches isolées',
    intro: 'FiftyOne est un outil Python open source avec une application dans le navigateur pour parcourir, nettoyer et évaluer des jeux de données de vision par ordinateur, édité par [Voxel51](https://voxel51.com). Cet avis repose sur la documentation officielle, le dépôt GitHub, les fichiers source de la version 1.22.1 et les pages de prix et de confidentialité de Voxel51, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé FiftyOne.',
    metaDescription: 'Selon son guide, l’annotation dans FiftyOne est conçue pour des retouches ponctuelles, échantillon par échantillon. Le suivi anonyme est actif.',
    twitterDescription: 'Avis FiftyOne : un outil de tri de données dont le guide destine l’annotation intégrée aux retouches ponctuelles, et les réglages à vérifier.',
    audience: 'Développeurs en vision par ordinateur qui veulent inspecter des données sur leur machine et se demandent si FiftyOne remplace un outil d’annotation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis fiftyone',
    targetKeywords: [
      'avis fiftyone',
      'fiftyone annotation',
      'fiftyone vs cvat',
      'installer fiftyone en local',
      'fiftyone télémétrie',
      'prix voxel51 fiftyone',
      'fiftyone curation de données',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne sert à examiner des jeux de données ; selon son propre guide, l’annotation intégrée est conçue pour des retouches ponctuelles, échantillon par échantillon.** **Pour un projet d’annotation, prévoyez un outil dédié ou la plateforme payante.**',
    quickAnswerTop: {
      fr: {
        question: 'FiftyOne remplace-t-il un outil d’annotation ?',
        answer: 'Seulement pour de petites corrections. Les gros travaux passent par un outil connecté comme CVAT ou Label Studio, ou par les flux de la plateforme payante Voxel51.',
        bullets: [
          'Il s’installe avec pip et s’ouvre dans un navigateur.',
          'Il traite des données image, vidéo et 3D.',
          'La bibliothèque open source est sous Apache-2.0 ; la plateforme hébergée pour équipes est vendue à part.',
          'Il compare les prédictions d’un modèle à la vérité terrain pour repérer les échecs.',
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
        label: 'Qu’est-ce que FiftyOne ?',
        anchor: 'what-is-fiftyone',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Annotation',
        anchor: 'labeling',
      },
      {
        label: 'Données et confidentialité',
        anchor: 'data-flow',
      },
      {
        label: 'Éditions et prix',
        anchor: 'editions',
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
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
            text: 'FiftyOne est une bibliothèque Python avec une application visuelle pour explorer et améliorer des jeux de données de vision.',
          },
          {
            type: 'plain-terms',
            text: 'Vous chargez des images et leurs étiquettes, les regardez dans le navigateur, filtrez les erreurs et voyez où un modèle se trompe.',
          },
        ],
        items: [
          'Licence et prix : FiftyOne open source est sous Apache-2.0 et gratuit.',
          'Maintenance : la version 1.22.1 est sortie le 29 septembre 2026 et le code de l’application a reçu un commit le 17 octobre 2026, aucun avertissement de projet délaissé ne s’applique.',
          'Données : l’application tourne sur votre machine et écoute par défaut sur localhost.',
          'Éditeur : Voxel51, Inc., Ann Arbor, Michigan, États-Unis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur la documentation et les fichiers source consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré FiftyOne.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer FiftyOne',
        content: [
          '**Sachez à quoi sert l’annotation, où un backend envoie les fichiers et ce qui est suivi.**',
        ],
        items: [
          'Facile à manquer sur la page du projet : la limite de l’annotation (voir [Annotation](#labeling)).',
          'Prudence : la connexion CVAT vise un serveur hébergé tant que vous ne la changez pas (voir [Annotation](#labeling)).',
          'Réglage de confidentialité : le suivi d’usage de l’application est actif par défaut (voir [Flux de données](#data-flow)).',
          'Problème corrigé : un [avis de sécurité](https://github.com/voxel51/fiftyone/security/advisories) de gravité moyenne sur la lecture inter-origines des données du serveur local est corrigé depuis la 1.17.0 ; évitez les versions antérieures.',
          'Alternatives : [CVAT](/fr/power-local-llm/cvat-review) ou [Label Studio](/fr/power-local-llm/label-studio-review) si l’annotation est la tâche principale.',
          'Ce que cette page ajoute : la limite d’annotation et les deux réglages au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'Qu’est-ce que FiftyOne ?',
        content: [
          '**FiftyOne transforme des échantillons et des étiquettes en un jeu de données que l’on cherche, filtre et compare dans une application visuelle.** Le [README](https://github.com/voxel51/fiftyone#readme) cite la visualisation, l’exploration d’embeddings, l’évaluation de modèles et la recherche d’erreurs d’annotation.',
          'Il se connecte à des bibliothèques courantes comme PyTorch, Hugging Face et Ultralytics. Le code est sur [GitHub](https://github.com/voxel51/fiftyone). L’adresse fiftyone.ai renvoie désormais vers la documentation Voxel51, qui couvre l’outil open source et la plateforme de l’entreprise.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**FiftyOne open source est un paquet Python, pas un installateur de bureau : il demande Python 3.10 à 3.13.**',
          'Sous Mac ou Linux, un environnement virtuel l’isole. La variable coupe le suivi avant le premier lancement, et la dernière commande télécharge un petit jeu d’exemple puis ouvre l’application :',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'pip',
            'Comment l’obtenir': 'pip install fiftyone',
          },
          {
            Option: 'Source',
            'Comment l’obtenir': 'Cloner [voxel51/fiftyone](https://github.com/voxel51/fiftyone) et lancer le script',
          },
          {
            Option: 'Plateforme hébergée',
            'Comment l’obtenir': '[Offres Voxel51](https://voxel51.com/pricing)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: 'Dernière version : 1.22.1. Le [guide d’installation](https://docs.voxel51.com/installation/index.html) couvre Windows, qui exige aussi le Visual C++ Redistributable ; FFmpeg n’est nécessaire que pour les vidéos.',
      },
      labeling: {
        id: 'labeling',
        title: 'Annotation : ce que fait l’application et ses limites',
        content: [
          '**Selon le [guide d’annotation](https://docs.voxel51.com/user_guide/annotation.html), l’annotation dans l’application est actuellement conçue pour une modification ponctuelle des métadonnées, échantillon par échantillon.** Vous ouvrez un échantillon, modifiez ses étiquettes dans la barre latérale et le changement s’enregistre automatiquement.',
        ],
        items: [
          '**Modifiable :** classifications, boîtes, masques, polylignes, cuboïdes 3D et événements temporels.',
          '**Gros travaux :** la bibliothèque peut envoyer des échantillons vers [CVAT](https://docs.voxel51.com/integrations/cvat.html) ou [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html) puis recharger les étiquettes.',
          '**Travail d’équipe :** pour organiser des projets d’annotation à plusieurs, le guide renvoie vers FiftyOne Enterprise.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'CVAT est le backend d’annotation par défaut, et le [guide d’intégration](https://docs.voxel51.com/integrations/cvat.html) utilise app.cvat.ai, hébergé, tant que FIFTYONE_CVAT_URL ne pointe pas vers votre serveur. Réglez-le avant d’envoyer des images privées.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flux de données et confidentialité',
        content: [
          '**L’application est servie depuis votre machine, mais elle n’est pas muette par défaut.**',
          'La [FAQ](https://docs.voxel51.com/faq/index.html) indique que FiftyOne suit par défaut l’usage de l’application de façon anonyme via un UUID. Le [guide de configuration](https://docs.voxel51.com/user_guide/config.html) précise que le réglage do_not_track, ou FIFTYONE_DO_NOT_TRACK, contrôle les événements d’usage liés aux imports et à l’application. Celle-ci affiche aussi un bandeau pour autoriser ou désactiver l’analyse.',
          'Par défaut, elle écoute sur localhost, port 5151, et stocke sa base en local avec le paquet MongoDB fourni ; vous pouvez aussi utiliser votre propre base.',
          'Nous n’avons trouvé aucun minimum de RAM ou de disque. L’espace dépend de vos données et des modèles téléchargés.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'Éditions et prix',
        content: [
          '**L’outil open source est gratuit ; les fonctions d’équipe relèvent de la plateforme Voxel51, vendue à part.**',
        ],
        columns: [
          'Édition',
          'Prix',
          'Différence',
        ],
        rows: [
          {
            'Édition': 'Open source',
            Prix: 'Gratuit, Apache-2.0',
            'Différence': 'Tourne sur votre machine',
          },
          {
            'Édition': 'Voxel51 Free',
            Prix: 'Gratuit',
            'Différence': 'Hébergé ; 3 jeux, 20 Go',
          },
          {
            'Édition': 'Team',
            Prix: 'Sur devis',
            'Différence': 'Dès 8 sièges, SSO',
          },
          {
            'Édition': 'Enterprise',
            Prix: 'Sur devis',
            'Différence': 'Option isolée du réseau, support',
          },
        ],
        note: 'Selon la [page des prix](https://voxel51.com/pricing), lue le 25 décembre 2026. L’offre hébergée gratuite limite aussi échantillons, heures de calcul et requêtes aux modèles ; les données hébergées quittent votre machine.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Développeurs en vision** qui veulent repérer étiquettes fausses et points faibles avant de réentraîner.',
          '**Chercheurs** travaillant en Python et voulant inspecter visuellement des données.',
          '**Équipes déjà équipées** d’un outil d’annotation qui cherchent un lieu de contrôle.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Rapidité sur de grands jeux.** Nous n’en avons chargé aucun.',
          '**Qualité de la détection d’erreurs.** Aucune évaluation ni modèle lancé.',
          '**Contenu des événements d’usage.** Nous avons lu la documentation et les réglages, pas le trafic.',
          '**Peu adapté :** à qui veut une application en double-clic ou un outil gratuit pour piloter une équipe d’annotation.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            Application: '[CVAT](/fr/power-local-llm/cvat-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'MIT / offres payantes',
            'Différence clé': 'Annotation avec rôles, relecture',
          },
          {
            Application: '[Label Studio](/fr/power-local-llm/label-studio-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Apache-2.0 / offres payantes',
            'Différence clé': 'Annote des données variées',
          },
          {
            Application: '[Labelme](/fr/power-local-llm/labelme-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Paquet GPL-3.0 ; app payante',
            'Différence clé': 'Annotation d’images sur bureau',
          },
        ],
        note: 'Ces trois outils servent à annoter et ne recoupent donc FiftyOne qu’en partie. Aucun n’a été comparé par test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles versions de Python conviennent ?',
            a: 'Le README indique Python 3.10 à 3.13.',
          },
          {
            q: 'Faut-il d’abord installer une base de données ?',
            a: 'Non. pip installe un paquet compagnon qui fournit MongoDB ; utiliser votre propre serveur MongoDB est facultatif.',
          },
          {
            q: 'Ouvre-t-il des vidéos ?',
            a: 'Oui, à condition d’installer aussi FFmpeg.',
          },
          {
            q: 'Peut-on passer plus tard à la plateforme Voxel51 ?',
            a: 'Voxel51 présente sa plateforme comme construite sur FiftyOne, avec une offre hébergée gratuite et des offres payantes ; les limites figurent sur la page des prix.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'FiftyOne est un moyen activement développé, sous Apache-2.0, d’examiner de près un jeu de données de vision sur votre ordinateur. Utilisez-le pour trouver les problèmes et contrôler les modèles. Pour produire beaucoup d’étiquettes, associez-le à un outil d’annotation, dirigez la connexion vers votre serveur et coupez le suivi si vous le souhaitez.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README de FiftyOne](https://github.com/voxel51/fiftyone#readme) et [versions](https://github.com/voxel51/fiftyone/releases) : fonctions, installation, licence et versions, lus le 25 décembre 2026.',
          '[Guide d’annotation](https://docs.voxel51.com/user_guide/annotation.html), [intégration CVAT](https://docs.voxel51.com/integrations/cvat.html) et [intégration Label Studio](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[FAQ](https://docs.voxel51.com/faq/index.html), [guide de configuration](https://docs.voxel51.com/user_guide/config.html) et [guide d’installation](https://docs.voxel51.com/installation/index.html).',
          '[Avis de sécurité](https://github.com/voxel51/fiftyone/security/advisories).',
          '[Prix Voxel51](https://voxel51.com/pricing), [politique de confidentialité](https://voxel51.com/privacy-policy) et [page À propos](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis CVAT](/fr/power-local-llm/cvat-review) : annotation auto-hébergée avec rôles et relecture.',
          '[Avis Label Studio](/fr/power-local-llm/label-studio-review) : annotation de données variées.',
          '[Avis Labelme](/fr/power-local-llm/labelme-review) : annotation d’images sur ordinateur.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/fiftyone-review-hero-es.webp',
    title: 'Análisis de FiftyOne: etiquetado pensado para retoques',
    seoTitle: 'FiftyOne: su etiquetado es para retoques puntuales',
    intro: 'FiftyOne es una herramienta Python de código abierto con una aplicación en el navegador para revisar, limpiar y evaluar conjuntos de datos de visión artificial, creada por [Voxel51](https://voxel51.com). Este análisis se basa en la documentación oficial, el repositorio de GitHub, los archivos fuente de la versión 1.22.1 y las páginas de precios y privacidad de Voxel51, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado FiftyOne.',
    metaDescription: 'Según su guía, etiquetar en FiftyOne es para retoques puntuales, muestra a muestra. Según su FAQ, el seguimiento anónimo de uso está activado.',
    twitterDescription: 'Análisis de FiftyOne: una herramienta para depurar datos cuya propia guía describe el etiquetado integrado como pensado para retoques puntuales.',
    audience: 'Desarrolladores de visión artificial que quieren revisar datos en su equipo y no saben si FiftyOne sustituye a una herramienta de etiquetado.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'fiftyone análisis',
    targetKeywords: [
      'fiftyone análisis',
      'fiftyone etiquetado',
      'fiftyone vs cvat',
      'instalar fiftyone en local',
      'fiftyone telemetría',
      'precio voxel51 fiftyone',
      'fiftyone depurar datos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne sirve para examinar conjuntos de datos; su propia guía dice que el etiquetado integrado está pensado para retoques puntuales, muestra a muestra.** **Para un proyecto de etiquetado, prevé una herramienta aparte o la plataforma de pago.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede FiftyOne sustituir a una herramienta de etiquetado?',
        answer: 'Solo para correcciones pequeñas. Los trabajos grandes van a una herramienta conectada como CVAT o Label Studio, o a los flujos de la plataforma de pago de Voxel51.',
        bullets: [
          'Se instala con pip y se abre en el navegador.',
          'Trabaja con datos de imagen, vídeo y 3D.',
          'La biblioteca de código abierto es Apache-2.0; la plataforma alojada para equipos se vende aparte.',
          'Compara las predicciones de un modelo con los datos reales para localizar fallos.',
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
        label: '¿Qué es FiftyOne?',
        anchor: 'what-is-fiftyone',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Etiquetado',
        anchor: 'labeling',
      },
      {
        label: 'Datos y privacidad',
        anchor: 'data-flow',
      },
      {
        label: 'Ediciones y precio',
        anchor: 'editions',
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
            text: 'FiftyOne es una biblioteca de Python con una aplicación visual para explorar y mejorar conjuntos de datos de visión.',
          },
          {
            type: 'plain-terms',
            text: 'Cargas imágenes y etiquetas, las miras en el navegador, filtras errores y compruebas dónde falla un modelo.',
          },
        ],
        items: [
          'Licencia y precio: FiftyOne de código abierto es Apache-2.0 y gratuito.',
          'Mantenimiento: la versión 1.22.1 salió el 29 de septiembre de 2026 y el código de la app recibió un commit el 17 de octubre de 2026, así que no procede ningún aviso de proyecto abandonado.',
          'Datos: la app se ejecuta en tu equipo y por defecto escucha en localhost.',
          'Fabricante: Voxel51, Inc., Ann Arbor, Michigan, Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en documentación y archivos fuente leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido FiftyOne.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar FiftyOne',
        content: [
          '**Ten claro para qué sirve el etiquetado, adónde envía archivos un backend y qué se registra.**',
        ],
        items: [
          'Fácil de pasar por alto en la página del proyecto: el límite del etiquetado (ver [Etiquetado](#labeling)).',
          'Cuidado: la conexión con CVAT apunta a un servidor alojado mientras no la cambies (ver [Etiquetado](#labeling)).',
          'Ajuste de privacidad: el seguimiento de uso de la app está activado por defecto (ver [Flujo de datos](#data-flow)).',
          'Problema ya corregido: un [aviso de seguridad](https://github.com/voxel51/fiftyone/security/advisories) de gravedad media sobre lectura entre orígenes de datos del servidor local se corrigió en 1.17.0; evita versiones anteriores.',
          'Alternativas: [CVAT](/es/power-local-llm/cvat-review) o [Label Studio](/es/power-local-llm/label-studio-review) si etiquetar es la tarea principal.',
          'Lo que añade esta página: el límite del etiquetado y ambos ajustes en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: '¿Qué es FiftyOne?',
        content: [
          '**FiftyOne convierte muestras y etiquetas en un conjunto de datos que puedes buscar, filtrar y comparar en una app visual.** El [README](https://github.com/voxel51/fiftyone#readme) menciona visualizar datos, explorar embeddings, evaluar modelos y encontrar errores de anotación.',
          'Se conecta con bibliotecas habituales como PyTorch, Hugging Face y Ultralytics. El código está en [GitHub](https://github.com/voxel51/fiftyone). La dirección fiftyone.ai lleva ahora a la documentación de Voxel51, que cubre la herramienta abierta y la plataforma de la empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**El FiftyOne de código abierto es un paquete de Python, no un instalador de escritorio: necesita Python 3.10 a 3.13.**',
          'En Mac o Linux, un entorno virtual lo aísla. La variable desactiva el seguimiento antes del primer arranque y la última orden descarga un pequeño conjunto de ejemplo y abre la app:',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'pip',
            'Cómo obtenerlo': 'pip install fiftyone',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': 'Clonar [voxel51/fiftyone](https://github.com/voxel51/fiftyone) y ejecutar el script',
          },
          {
            'Opción': 'Plataforma alojada',
            'Cómo obtenerlo': '[Planes de Voxel51](https://voxel51.com/pricing)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: 'Última versión: 1.22.1. La [guía de instalación](https://docs.voxel51.com/installation/index.html) cubre Windows, que además requiere Visual C++ Redistributable; FFmpeg solo hace falta para vídeos.',
      },
      labeling: {
        id: 'labeling',
        title: 'Etiquetado: qué hace la app y dónde termina',
        content: [
          '**Según la [guía de anotación](https://docs.voxel51.com/user_guide/annotation.html), la anotación en la app está pensada hoy para editar metadatos de forma puntual, muestra a muestra.** Abres una muestra, editas sus etiquetas en la barra lateral y el cambio se guarda solo.',
        ],
        items: [
          '**Se puede editar:** clasificaciones, cajas, máscaras, polilíneas, cuboides 3D y eventos temporales.',
          '**Trabajos grandes:** la biblioteca puede enviar muestras a [CVAT](https://docs.voxel51.com/integrations/cvat.html) o [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html) y recuperar las etiquetas.',
          '**Trabajo en equipo:** para organizar proyectos de anotación entre varias personas, la guía remite a FiftyOne Enterprise.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'CVAT es el backend de anotación por defecto y la [guía de integración](https://docs.voxel51.com/integrations/cvat.html) usa app.cvat.ai, alojado, salvo que FIFTYONE_CVAT_URL apunte a tu servidor. Ajústalo antes de enviar imágenes privadas.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La app se sirve desde tu equipo, pero por defecto no es silenciosa.**',
          'La [FAQ](https://docs.voxel51.com/faq/index.html) dice que FiftyOne registra por defecto el uso de la app de forma anónima mediante un UUID. La [guía de configuración](https://docs.voxel51.com/user_guide/config.html) indica que el ajuste do_not_track, o FIFTYONE_DO_NOT_TRACK, controla los eventos de uso de importaciones y de la app. La app muestra además un aviso para permitir o desactivar la analítica.',
          'Por defecto escucha en localhost, puerto 5151, y guarda la base de datos en local con el paquete de MongoDB incluido; también puedes usar la tuya.',
          'No encontramos un mínimo de RAM ni de disco. El espacio depende de tus datos y de los modelos que descargues.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'Ediciones y precio',
        content: [
          '**La herramienta abierta es gratis; las funciones de equipo pertenecen a la plataforma Voxel51, que se vende aparte.**',
        ],
        columns: [
          'Edición',
          'Precio',
          'Diferencia',
        ],
        rows: [
          {
            'Edición': 'Código abierto',
            Precio: 'Gratis, Apache-2.0',
            Diferencia: 'En tu equipo',
          },
          {
            'Edición': 'Voxel51 Free',
            Precio: 'Gratis',
            Diferencia: 'Alojado; 3 conjuntos, 20 GB',
          },
          {
            'Edición': 'Team',
            Precio: 'Consultar',
            Diferencia: 'Desde 8 usuarios, SSO',
          },
          {
            'Edición': 'Enterprise',
            Precio: 'Consultar',
            Diferencia: 'Opción sin red, soporte',
          },
        ],
        note: 'Según la [página de precios](https://voxel51.com/pricing), leída el 25 de diciembre de 2026. El plan alojado gratuito también limita muestras, horas de cómputo y peticiones a modelos; los datos alojados salen de tu equipo.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores de visión** que quieren hallar etiquetas erróneas y puntos débiles antes de reentrenar.',
          '**Investigadores** que trabajan en Python y quieren inspeccionar datos visualmente.',
          '**Equipos con herramienta de anotación** que necesitan un lugar para revisar resultados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad con conjuntos grandes.** No cargamos ninguno.',
          '**Calidad de la detección de errores.** No ejecutamos evaluación ni modelo.',
          '**Contenido de los eventos de uso.** Leímos documentación y ajustes, no el tráfico.',
          '**Poco adecuado:** para quien busque una app de doble clic o una herramienta gratuita para dirigir un equipo de etiquetado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            'Aplicación': '[CVAT](/es/power-local-llm/cvat-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'MIT / planes de pago',
            'Diferencia clave': 'Etiquetado con roles y revisión',
          },
          {
            'Aplicación': '[Label Studio](/es/power-local-llm/label-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Apache-2.0 / planes de pago',
            'Diferencia clave': 'Etiqueta datos variados',
          },
          {
            'Aplicación': '[Labelme](/es/power-local-llm/labelme-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Paquete GPL-3.0; app de pago',
            'Diferencia clave': 'Anotación de imágenes',
          },
        ],
        note: 'Estas tres son herramientas de anotación, así que coinciden con FiftyOne solo en parte. No se han probado frente a él.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué versiones de Python sirven?',
            a: 'El README indica Python 3.10 a 3.13.',
          },
          {
            q: '¿Tengo que instalar antes una base de datos?',
            a: 'No. pip instala un paquete complementario que aporta MongoDB; conectar tu propio servidor MongoDB es opcional.',
          },
          {
            q: '¿Abre conjuntos de vídeo?',
            a: 'Sí, pero también necesitas FFmpeg instalado.',
          },
          {
            q: '¿Puedo pasar después a la plataforma de Voxel51?',
            a: 'Voxel51 presenta su plataforma como construida sobre FiftyOne, con un plan alojado gratuito y planes de pago; los límites actuales están en la página de precios.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'FiftyOne es una forma desarrollada activamente, con licencia Apache-2.0, de examinar a fondo un conjunto de datos de visión en tu ordenador. Úsala para encontrar problemas y revisar modelos. Para producir muchas etiquetas, combínala con una herramienta de anotación, apunta la conexión a tu propio servidor y desactiva el seguimiento si lo prefieres.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README de FiftyOne](https://github.com/voxel51/fiftyone#readme) y [versiones](https://github.com/voxel51/fiftyone/releases): funciones, instalación, licencia y versiones, leídos el 25 de diciembre de 2026.',
          '[Guía de anotación](https://docs.voxel51.com/user_guide/annotation.html), [integración con CVAT](https://docs.voxel51.com/integrations/cvat.html) e [integración con Label Studio](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[FAQ](https://docs.voxel51.com/faq/index.html), [guía de configuración](https://docs.voxel51.com/user_guide/config.html) y [guía de instalación](https://docs.voxel51.com/installation/index.html).',
          '[Avisos de seguridad](https://github.com/voxel51/fiftyone/security/advisories).',
          '[Precios de Voxel51](https://voxel51.com/pricing), [política de privacidad](https://voxel51.com/privacy-policy) y [página de empresa](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de CVAT](/es/power-local-llm/cvat-review): etiquetado autoalojado con roles y revisión.',
          '[Análisis de Label Studio](/es/power-local-llm/label-studio-review): etiquetado de datos variados.',
          '[Análisis de Labelme](/es/power-local-llm/labelme-review): anotación de imágenes en el escritorio.',
          '[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/fiftyone-review-hero-pt.webp',
    title: 'Análise do FiftyOne: rotulagem interna para ajustes',
    seoTitle: 'FiftyOne: rotulagem interna para ajustes pontuais',
    intro: 'O FiftyOne é uma ferramenta Python de código aberto com um aplicativo no navegador para examinar, limpar e avaliar conjuntos de dados de visão computacional, criada pela [Voxel51](https://voxel51.com). Esta análise se baseia na documentação oficial, no repositório do GitHub, nos arquivos-fonte da versão 1.22.1 e nas páginas de preços e privacidade da Voxel51, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o FiftyOne.',
    metaDescription: 'Segundo o guia, rotular no FiftyOne serve para ajustes pontuais, amostra por amostra. Segundo a FAQ, o rastreamento anônimo de uso vem ligado.',
    twitterDescription: 'Análise do FiftyOne: ferramenta de curadoria cujo próprio guia descreve a rotulagem interna como pensada para ajustes pontuais.',
    audience: 'Desenvolvedores de visão computacional que querem examinar dados no próprio computador e não sabem se o FiftyOne substitui um rotulador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'fiftyone análise',
    targetKeywords: [
      'fiftyone análise',
      'fiftyone rotulagem',
      'fiftyone vs cvat',
      'instalar fiftyone localmente',
      'fiftyone telemetria',
      'preço voxel51 fiftyone',
      'fiftyone curadoria de dados',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O FiftyOne serve para examinar conjuntos de dados; o próprio guia diz que a rotulagem interna é pensada para ajustes pontuais, amostra por amostra.** **Para um projeto de rotulagem, conte com uma ferramenta à parte ou a plataforma paga.**',
    quickAnswerTop: {
      pt: {
        question: 'O FiftyOne substitui uma ferramenta de rotulagem?',
        answer: 'Só para pequenas correções. Trabalhos maiores vão para uma ferramenta conectada como CVAT ou Label Studio, ou para os fluxos da plataforma paga da Voxel51.',
        bullets: [
          'É instalado com pip e aberto no navegador.',
          'Trabalha com dados de imagem, vídeo e 3D.',
          'A biblioteca de código aberto é Apache-2.0; a plataforma hospedada para equipes é vendida à parte.',
          'Compara previsões de um modelo com o gabarito para achar falhas.',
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
        label: 'O que é o FiftyOne?',
        anchor: 'what-is-fiftyone',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Rotulagem',
        anchor: 'labeling',
      },
      {
        label: 'Dados e privacidade',
        anchor: 'data-flow',
      },
      {
        label: 'Edições e preço',
        anchor: 'editions',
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
            text: 'O FiftyOne é uma biblioteca Python com aplicativo visual para explorar e melhorar conjuntos de dados de visão.',
          },
          {
            type: 'plain-terms',
            text: 'Você carrega imagens e rótulos, olha tudo no navegador, filtra erros e vê onde um modelo falha.',
          },
        ],
        items: [
          'Licença e preço: o FiftyOne de código aberto é Apache-2.0 e gratuito.',
          'Manutenção: a versão 1.22.1 saiu em 29 de setembro de 2026 e o código do app recebeu um commit em 17 de outubro de 2026, portanto não cabe aviso de projeto abandonado.',
          'Dados: o app roda no seu computador e, por padrão, escuta em localhost.',
          'Fabricante: Voxel51, Inc., Ann Arbor, Michigan, Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia em documentação e arquivos-fonte lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o FiftyOne.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o FiftyOne',
        content: [
          '**Saiba para que serve a rotulagem, para onde um backend envia arquivos e o que é rastreado.**',
        ],
        items: [
          'Fácil de não ver na página do projeto: o limite da rotulagem (ver [Rotulagem](#labeling)).',
          'Atenção: a conexão com o CVAT aponta para um servidor hospedado até você mudar (ver [Rotulagem](#labeling)).',
          'Ajuste de privacidade: o rastreamento de uso do app vem ligado (ver [Fluxo de dados](#data-flow)).',
          'Problema já corrigido: um [aviso de segurança](https://github.com/voxel51/fiftyone/security/advisories) de gravidade média sobre leitura entre origens de dados do servidor local foi corrigido na 1.17.0; evite versões antigas.',
          'Alternativas: [CVAT](/pt/power-local-llm/cvat-review) ou [Label Studio](/pt/power-local-llm/label-studio-review) quando rotular é a tarefa principal.',
          'O que esta página acrescenta: o limite da rotulagem e os dois ajustes juntos.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'O que é o FiftyOne?',
        content: [
          '**O FiftyOne transforma amostras e rótulos em um conjunto de dados que você busca, filtra e compara num app visual.** O [README](https://github.com/voxel51/fiftyone#readme) cita visualizar dados, explorar embeddings, avaliar modelos e achar erros de anotação.',
          'Ele se conecta a bibliotecas comuns como PyTorch, Hugging Face e Ultralytics. O código está no [GitHub](https://github.com/voxel51/fiftyone). O endereço fiftyone.ai hoje leva à documentação da Voxel51, que cobre a ferramenta aberta e a plataforma da empresa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O FiftyOne de código aberto é um pacote Python, não um instalador de desktop: exige Python 3.10 a 3.13.**',
          'No Mac ou Linux, um ambiente virtual o isola. A variável desliga o rastreamento antes do primeiro início, e o último comando baixa um pequeno conjunto de exemplo e abre o app:',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'pip',
            'Como obter': 'pip install fiftyone',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': 'Clonar [voxel51/fiftyone](https://github.com/voxel51/fiftyone) e rodar o script',
          },
          {
            'Opção': 'Plataforma hospedada',
            'Como obter': '[Planos Voxel51](https://voxel51.com/pricing)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: 'Versão mais recente: 1.22.1. O [guia de instalação](https://docs.voxel51.com/installation/index.html) cobre o Windows, que também exige o Visual C++ Redistributable; o FFmpeg só é preciso para vídeos.',
      },
      labeling: {
        id: 'labeling',
        title: 'Rotulagem: o que o app faz e onde para',
        content: [
          '**Segundo o [guia de anotação](https://docs.voxel51.com/user_guide/annotation.html), a anotação no app hoje é pensada para edição pontual de metadados, amostra por amostra.** Você abre uma amostra, edita os rótulos na barra lateral e a mudança é salva sozinha.',
        ],
        items: [
          '**Dá para editar:** classificações, caixas, máscaras, polilinhas, cuboides 3D e eventos temporais.',
          '**Trabalhos maiores:** a biblioteca envia amostras ao [CVAT](https://docs.voxel51.com/integrations/cvat.html) ou ao [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html) e traz os rótulos de volta.',
          '**Trabalho em equipe:** para organizar projetos de anotação entre várias pessoas, o guia indica o FiftyOne Enterprise.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O CVAT é o backend de anotação padrão e o [guia de integração](https://docs.voxel51.com/integrations/cvat.html) usa o app.cvat.ai, hospedado, a menos que FIFTYONE_CVAT_URL aponte para o seu servidor. Ajuste antes de enviar imagens privadas.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O app é servido pelo seu computador, mas não fica em silêncio por padrão.**',
          'A [FAQ](https://docs.voxel51.com/faq/index.html) diz que o FiftyOne rastreia por padrão o uso do app de forma anônima, por UUID. O [guia de configuração](https://docs.voxel51.com/user_guide/config.html) informa que o ajuste do_not_track, ou FIFTYONE_DO_NOT_TRACK, controla os eventos de uso de importações e do app. O app também mostra um aviso para permitir ou desativar a análise.',
          'Por padrão ele escuta em localhost, porta 5151, e guarda o banco localmente com o pacote MongoDB incluído; você também pode usar o seu.',
          'Não encontramos um mínimo de RAM ou disco. O espaço depende dos dados e dos modelos baixados.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'Edições e preço',
        content: [
          '**A ferramenta aberta é grátis; os recursos de equipe são da plataforma Voxel51, vendida à parte.**',
        ],
        columns: [
          'Edição',
          'Preço',
          'Diferença',
        ],
        rows: [
          {
            'Edição': 'Código aberto',
            'Preço': 'Grátis, Apache-2.0',
            'Diferença': 'No seu computador',
          },
          {
            'Edição': 'Voxel51 Free',
            'Preço': 'Grátis',
            'Diferença': 'Hospedado; 3 conjuntos, 20 GB',
          },
          {
            'Edição': 'Team',
            'Preço': 'Sob consulta',
            'Diferença': 'A partir de 8 usuários, SSO',
          },
          {
            'Edição': 'Enterprise',
            'Preço': 'Sob consulta',
            'Diferença': 'Opção isolada, suporte',
          },
        ],
        note: 'Conforme a [página de preços](https://voxel51.com/pricing), lida em 25 de dezembro de 2026. O plano hospedado gratuito também limita amostras, horas de computação e requisições a modelos; dados hospedados saem do seu computador.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores de visão** que querem achar rótulos errados e pontos fracos antes de retreinar.',
          '**Pesquisadores** que trabalham em Python e querem inspecionar dados visualmente.',
          '**Equipes que já anotam** e precisam de um lugar para revisar os resultados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade em conjuntos grandes.** Não carregamos nenhum.',
          '**Qualidade da detecção de erros.** Não rodamos avaliação nem modelo.',
          '**Conteúdo dos eventos de uso.** Lemos documentação e ajustes, não o tráfego.',
          '**Pouco indicado:** para quem quer um app de duplo clique ou uma ferramenta grátis para conduzir uma equipe de rotulagem.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[CVAT](/pt/power-local-llm/cvat-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'MIT / planos pagos',
            'Principal diferença': 'Rotulagem com funções e revisão',
          },
          {
            Aplicativo: '[Label Studio](/pt/power-local-llm/label-studio-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Apache-2.0 / planos pagos',
            'Principal diferença': 'Rotula dados variados',
          },
          {
            Aplicativo: '[Labelme](/pt/power-local-llm/labelme-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Pacote GPL-3.0; app pago',
            'Principal diferença': 'Anotação de imagens no desktop',
          },
        ],
        note: 'Essas três são ferramentas de anotação e coincidem com o FiftyOne só em parte. Nenhuma foi testada contra ele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais versões do Python funcionam?',
            a: 'O README lista Python 3.10 a 3.13.',
          },
          {
            q: 'Preciso instalar um banco de dados antes?',
            a: 'Não. O pip instala um pacote complementar que fornece o MongoDB; usar seu próprio servidor MongoDB é opcional.',
          },
          {
            q: 'Ele abre conjuntos de vídeo?',
            a: 'Sim, mas o FFmpeg também precisa estar instalado.',
          },
          {
            q: 'Posso migrar depois para a plataforma da Voxel51?',
            a: 'A Voxel51 apresenta a plataforma como construída sobre o FiftyOne, com plano hospedado gratuito e planos pagos; os limites atuais estão na página de preços.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O FiftyOne é uma forma ativamente desenvolvida, sob Apache-2.0, de examinar a fundo um conjunto de dados de visão no seu computador. Use-o para achar problemas e conferir modelos. Para produzir muitos rótulos, combine-o com uma ferramenta de anotação, aponte a conexão para o seu servidor e desligue o rastreamento se preferir.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README do FiftyOne](https://github.com/voxel51/fiftyone#readme) e [versões](https://github.com/voxel51/fiftyone/releases): recursos, instalação, licença e versões, lidos em 25 de dezembro de 2026.',
          '[Guia de anotação](https://docs.voxel51.com/user_guide/annotation.html), [integração com CVAT](https://docs.voxel51.com/integrations/cvat.html) e [integração com Label Studio](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[FAQ](https://docs.voxel51.com/faq/index.html), [guia de configuração](https://docs.voxel51.com/user_guide/config.html) e [guia de instalação](https://docs.voxel51.com/installation/index.html).',
          '[Avisos de segurança](https://github.com/voxel51/fiftyone/security/advisories).',
          '[Preços da Voxel51](https://voxel51.com/pricing), [política de privacidade](https://voxel51.com/privacy-policy) e [página sobre a empresa](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do CVAT](/pt/power-local-llm/cvat-review): rotulagem auto-hospedada com funções e revisão.',
          '[Análise do Label Studio](/pt/power-local-llm/label-studio-review): rotulagem de dados variados.',
          '[Análise do Labelme](/pt/power-local-llm/labelme-review): anotação de imagens no desktop.',
          '[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/fiftyone-review-hero-ja.webp',
    title: 'FiftyOneレビュー：アプリ内ラベル編集は単発修正向け',
    seoTitle: 'FiftyOneのアプリ内ラベル編集は単発修正向け',
    intro: 'FiftyOneは、コンピュータビジョンのデータセットを閲覧、整理、評価するためのオープンソースのPythonツールで、ブラウザで使うアプリを備えます。開発元は[Voxel51](https://voxel51.com)です。このレビューは公式ドキュメント、GitHubリポジトリ、バージョン1.22.1のソース、Voxel51の料金とプライバシーのページを2026年12月25日に読んで作成しました。PromptQuorumはFiftyOneをインストールも試用もしていません。',
    metaDescription: '公式ガイドによると、FiftyOneのアプリ内ラベル編集は1件ずつの単発修正向けです。またFAQでは、匿名の利用追跡が初期設定で有効とされています。',
    twitterDescription: 'FiftyOneレビュー：公式ガイドがアプリ内のラベル編集を単発修正向けとするデータ整理ツールと、確認すべき設定。',
    audience: '手元のパソコンでデータセットを点検したく、ラベル付けツールの代わりになるか知りたいコンピュータビジョン開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'FiftyOne レビュー',
    targetKeywords: [
      'FiftyOne レビュー',
      'FiftyOne ラベル付け',
      'FiftyOne CVAT 比較',
      'FiftyOne ローカル インストール',
      'FiftyOne テレメトリ',
      'Voxel51 FiftyOne 料金',
      'FiftyOne データセット整理',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOneはデータセットを調べるための道具で、公式ガイドは内蔵のラベル編集を1件ずつの単発修正向けとしています。** **本格的なラベル付けには別の注釈ツールか有料プラットフォームを用意してください。**',
    quickAnswerTop: {
      ja: {
        question: 'FiftyOneはラベル付けツールの代わりになりますか？',
        answer: '小さな修正に限られます。大きな作業はCVATやLabel Studioなどの連携ツール、または有料のVoxel51プラットフォームの機能を使います。',
        bullets: [
          'pipで入れてブラウザで開きます。',
          '画像、動画、3Dのデータを扱います。',
          'オープンソース版はApache-2.0で、チーム向けのホスト版は別売りです。',
          'モデルの予測と正解を比べて失敗例を見つけられます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: '導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'FiftyOneとは',
        anchor: 'what-is-fiftyone',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ラベル付け',
        anchor: 'labeling',
      },
      {
        label: 'データとプライバシー',
        anchor: 'data-flow',
      },
      {
        label: 'エディションと価格',
        anchor: 'editions',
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
        label: '競合と代替',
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
            text: 'FiftyOneは、ビジョン用データセットを調べて改善するための、画面操作付きPythonライブラリです。',
          },
          {
            type: 'plain-terms',
            text: '画像とラベルを読み込み、ブラウザで眺めて誤りを絞り込み、モデルが間違える場所を確認します。',
          },
        ],
        items: [
          'ライセンスと価格：オープンソース版はApache-2.0で無料です。',
          '保守状況：バージョン1.22.1は2026年9月29日公開で、アプリのコードには2026年10月17日のコミットがあるため、放置プロジェクトの警告は不要です。',
          'データ：アプリは自分のパソコンで動き、初期設定ではlocalhostのみで待ち受けます。',
          '開発元：Voxel51, Inc.（米国ミシガン州アナーバー）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは2026年12月25日に読んだドキュメントとソースに基づきます。PromptQuorumはFiftyOneのインストール、実行、性能測定をしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'FiftyOneを導入する前に',
        content: [
          '**ラベル編集の用途、注釈バックエンドの送信先、追跡内容を把握しておきましょう。**',
        ],
        items: [
          'プロジェクトページでは見落としやすい点：ラベル編集の限界（[ラベル付け](#labeling)を参照）。',
          '注意：CVAT連携は、変更しない限りホスト型サーバーを指します（[ラベル付け](#labeling)を参照）。',
          'プライバシー設定：アプリの利用追跡は初期設定で有効です（[データの流れ](#data-flow)を参照）。',
          '修正済みの問題：ローカルサーバーのデータを他のオリジンから読めるという深刻度中の[セキュリティ勧告](https://github.com/voxel51/fiftyone/security/advisories)は1.17.0で修正されました。古い版は避けてください。',
          '代替：ラベル付けが主目的なら[CVAT](/ja/power-local-llm/cvat-review)か[Label Studio](/ja/power-local-llm/label-studio-review)。',
          'このページの付加価値：ラベル編集の限界と2つの設定をまとめています。',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'FiftyOneとは',
        content: [
          '**FiftyOneは、サンプルとラベルを検索・絞り込み・比較できるデータセットにし、画面上で扱えるようにします。** [README](https://github.com/voxel51/fiftyone#readme)は、可視化、埋め込みの探索、モデル評価、注釈ミスの発見を挙げています。',
          'PyTorch、Hugging Face、Ultralyticsなどと連携します。コードは[GitHub](https://github.com/voxel51/fiftyone)にあります。fiftyone.aiは現在Voxel51のドキュメントに転送され、オープンソース版と同社プラットフォームの両方を扱っています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**オープンソース版はPythonパッケージで、デスクトップ用インストーラーではありません。Python 3.10〜3.13が必要です。**',
          'MacやLinuxでは仮想環境に分けて入れます。環境変数で初回起動前に追跡を止め、最後のコマンドで小さなサンプルデータを取得してアプリを開きます。',
        ],
        columns: [
          '方法',
          '入手のしかた',
        ],
        rows: [
          {
            '方法': 'pip',
            '入手のしかた': 'pip install fiftyone',
          },
          {
            '方法': 'ソース',
            '入手のしかた': '[voxel51/fiftyone](https://github.com/voxel51/fiftyone)を複製しスクリプトを実行',
          },
          {
            '方法': 'ホスト版',
            '入手のしかた': '[Voxel51の料金プラン](https://voxel51.com/pricing)',
          },
          {
            '方法': '公式サイト',
            '入手のしかた': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手のしかた': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: '最新リリースは1.22.1です。[インストールガイド](https://docs.voxel51.com/installation/index.html)はWindowsも扱っており、Visual C++ Redistributableが必要です。FFmpegは動画データの場合のみ必要です。',
      },
      labeling: {
        id: 'labeling',
        title: 'ラベル付け：アプリでできることと限界',
        content: [
          '**[アノテーションガイド](https://docs.voxel51.com/user_guide/annotation.html)によると、アプリ内の注釈は現在、1件ずつの随時的なメタデータ編集を想定しています。** サンプルを開いてサイドバーでラベルを直すと、自動で保存されます。',
        ],
        items: [
          '**編集できるもの：** 分類、ボックス、マスク、ポリライン、3D直方体、時間区間のイベント。',
          '**大きな作業：** サンプルを[CVAT](https://docs.voxel51.com/integrations/cvat.html)や[Label Studio](https://docs.voxel51.com/integrations/labelstudio.html)へ送り、ラベルを戻せます。',
          '**チーム作業：** 複数人の注釈プロジェクトの管理は、ガイドがFiftyOne Enterpriseを案内しています。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '既定の注釈バックエンドはCVATで、[連携ガイド](https://docs.voxel51.com/integrations/cvat.html)では、FIFTYONE_CVAT_URLを自分のサーバーに設定しない限りホスト型のapp.cvat.aiを使います。非公開の画像を送る前に設定してください。',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'データの流れとプライバシー',
        content: [
          '**アプリは自分のパソコンから配信されますが、初期設定では外部への送信があります。**',
          '[FAQ](https://docs.voxel51.com/faq/index.html)は、FiftyOneが初期設定でアプリの利用状況をUUIDによる匿名方式で追跡すると述べています。[設定ガイド](https://docs.voxel51.com/user_guide/config.html)によると、do_not_trackまたはFIFTYONE_DO_NOT_TRACKが、インポートとアプリの利用イベントを制御します。アプリには分析を許可または無効にするバナーも表示されます。',
          '初期設定ではlocalhostのポート5151で待ち受け、同梱のMongoDBパッケージでデータベースをローカルに保存します。自前のデータベースに接続することもできます。',
          'RAMやディスクの最低要件は見つかりませんでした。必要容量はデータと取得するモデルによります。',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'エディションと価格',
        content: [
          '**オープンソース版は無料で、チーム向け機能は別売りのVoxel51プラットフォームに含まれます。**',
        ],
        columns: [
          '版',
          '価格',
          '違い',
        ],
        rows: [
          {
            '版': 'オープンソース',
            '価格': '無料、Apache-2.0',
            '違い': '自分のPCで動作',
          },
          {
            '版': 'Voxel51 Free',
            '価格': '無料',
            '違い': 'ホスト型、3データセット・20GB',
          },
          {
            '版': 'Team',
            '価格': '要問い合わせ',
            '違い': '8席から、SSO',
          },
          {
            '版': 'Enterprise',
            '価格': '要問い合わせ',
            '違い': '閉域環境に対応、サポート',
          },
        ],
        note: '[料金ページ](https://voxel51.com/pricing)の記載を2026年12月25日に確認しました。無料のホスト版にはサンプル数、計算時間、モデル呼び出しの上限もあり、ホスト版のデータは自分のPCの外に出ます。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**ビジョン開発者**で、再学習の前に誤ったラベルや弱点を見つけたい場合。',
          '**研究者**で、Pythonを使いデータを目で確かめたい場合。',
          '**注釈ツールを使うチーム**で、結果を点検する場が欲しい場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**大規模データでの速度。** データは読み込んでいません。',
          '**誤り検出の質。** 評価もモデルも実行していません。',
          '**利用イベントの中身。** 文書と設定を読んだだけで通信は見ていません。',
          '**向かない人：** ダブルクリックで使うアプリや、無料でラベル付けチームを運営する道具を探す場合。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[CVAT](/ja/power-local-llm/cvat-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'MIT／有料プラン',
            '主な違い': 'ロールとレビュー付き注釈',
          },
          {
            'アプリ': '[Label Studio](/ja/power-local-llm/label-studio-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'Apache-2.0／有料プラン',
            '主な違い': '多様なデータの注釈',
          },
          {
            'アプリ': '[Labelme](/ja/power-local-llm/labelme-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'GPL-3.0版と有料アプリ',
            '主な違い': 'デスクトップの画像注釈',
          },
        ],
        note: 'この3つは注釈ツールのため、FiftyOneとの重なりは一部です。比較試験はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'どのPythonバージョンで動きますか？',
            a: 'READMEはPython 3.10〜3.13としています。',
          },
          {
            q: '先にデータベースを入れる必要はありますか？',
            a: '不要です。pipがMongoDBを含む付属パッケージを入れます。自前のMongoDBサーバーの利用は任意です。',
          },
          {
            q: '動画データも開けますか？',
            a: '開けますが、FFmpegのインストールも必要です。',
          },
          {
            q: '後からVoxel51のプラットフォームに移れますか？',
            a: 'Voxel51は自社プラットフォームをFiftyOneを基盤としたものとし、無料のホスト版と有料プランを提供しています。現在の上限は料金ページで確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'FiftyOneは活発に開発されているApache-2.0のツールで、手元のパソコンでビジョン用データをじっくり点検できます。問題の発見とモデルの確認に使いましょう。大量のラベルを作るなら注釈ツールと組み合わせ、接続先を自分のサーバーにし、必要に応じて追跡を無効にしてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[FiftyOneのREADME](https://github.com/voxel51/fiftyone#readme)と[リリース](https://github.com/voxel51/fiftyone/releases)：機能、導入方法、ライセンス、バージョン。2026年12月25日に確認。',
          '[アノテーションガイド](https://docs.voxel51.com/user_guide/annotation.html)、[CVAT連携](https://docs.voxel51.com/integrations/cvat.html)、[Label Studio連携](https://docs.voxel51.com/integrations/labelstudio.html)。',
          '[FAQ](https://docs.voxel51.com/faq/index.html)、[設定ガイド](https://docs.voxel51.com/user_guide/config.html)、[インストールガイド](https://docs.voxel51.com/installation/index.html)。',
          '[セキュリティ勧告](https://github.com/voxel51/fiftyone/security/advisories)。',
          '[Voxel51の料金](https://voxel51.com/pricing)、[プライバシーポリシー](https://voxel51.com/privacy-policy)、[会社概要](https://voxel51.com/about)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[CVATレビュー](/ja/power-local-llm/cvat-review)：ロールとレビューを備えたセルフホスト型注釈。',
          '[Label Studioレビュー](/ja/power-local-llm/label-studio-review)：多様なデータのラベル付け。',
          '[Labelmeレビュー](/ja/power-local-llm/labelme-review)：デスクトップの画像注釈。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。',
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
    heroImage: '/images/fiftyone-review-hero-zh.webp',
    title: 'FiftyOne 评测：应用内标注面向临时单条修改',
    seoTitle: 'FiftyOne 评测：应用内标注面向临时单条修改',
    intro: 'FiftyOne 是 [Voxel51](https://voxel51.com) 开发的开源 Python 工具，带浏览器应用，用于查看、清理和评估计算机视觉数据集。本评测依据官方文档、GitHub 仓库、1.22.1 版本源代码以及 Voxel51 的价格与隐私页面，于 2026 年 12 月 25 日查阅；PromptQuorum 没有安装或测试过 FiftyOne。',
    metaDescription: '官方指南称，FiftyOne 应用内标注是为逐个样本的临时修改而设计。其常见问题还说明，应用的匿名使用情况追踪默认处于开启状态，用户可按设置关闭。',
    twitterDescription: 'FiftyOne 评测：一款数据整理工具，官方指南称应用内标注仅适合临时修改，以及需要检查的设置。',
    audience: '想在自己电脑上检查数据集、并想知道 FiftyOne 能否替代标注工具的计算机视觉开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'FiftyOne 评测',
    targetKeywords: [
      'FiftyOne 评测',
      'FiftyOne 标注',
      'FiftyOne CVAT 对比',
      'FiftyOne 本地安装',
      'FiftyOne 遥测',
      'Voxel51 FiftyOne 价格',
      'FiftyOne 数据集整理',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne 用于检查数据集；官方指南称其内置标注是为逐个样本的临时修改而设计。** **要做标注项目，请另备专门的标注工具或使用付费平台。**',
    quickAnswerTop: {
      zh: {
        question: 'FiftyOne 能替代标注工具吗？',
        answer: '只适合小范围修正。较大的标注任务应交给 CVAT 或 Label Studio 等对接工具，或使用付费的 Voxel51 平台流程。',
        bullets: [
          '用 pip 安装，在浏览器中打开。',
          '处理图像、视频和 3D 数据。',
          '开源库采用 Apache-2.0；面向团队的托管平台单独销售。',
          '可将模型预测与真实标签对比，找出失败案例。',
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
        label: 'FiftyOne 是什么？',
        anchor: 'what-is-fiftyone',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '标注',
        anchor: 'labeling',
      },
      {
        label: '数据与隐私',
        anchor: 'data-flow',
      },
      {
        label: '版本与价格',
        anchor: 'editions',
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
        label: '同类与替代产品',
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
            text: 'FiftyOne 是一个带可视化应用的 Python 库，用于探索和改进视觉数据集。',
          },
          {
            type: 'plain-terms',
            text: '导入图像和标签，在浏览器里查看、筛选错误，并找出模型在哪里出错。',
          },
        ],
        items: [
          '许可与价格：开源版 FiftyOne 采用 Apache-2.0 许可证且免费。',
          '维护情况：1.22.1 版本于 2026 年 9 月 29 日发布，应用代码在 2026 年 10 月 17 日仍有提交，因此无需停更警告。',
          '数据：应用在您自己的电脑上运行，默认只监听 localhost。',
          '开发商：Voxel51, Inc.，位于美国密歇根州安娜堡。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 2026 年 12 月 25 日查阅的文档和源代码文件。PromptQuorum 没有安装、运行或测量过 FiftyOne。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 FiftyOne 之前',
        content: [
          '**请先弄清标注功能的用途、标注后端把文件发到哪里，以及哪些内容会被追踪。**',
        ],
        items: [
          '项目页面上容易忽略：标注功能的局限（见[标注](#labeling)）。',
          '注意：除非您修改设置，CVAT 对接指向托管服务器（见[标注](#labeling)）。',
          '隐私设置：应用的使用追踪默认开启（见[数据流向](#data-flow)）。',
          '已修复的问题：一条关于跨源读取本地服务器数据的中危[安全公告](https://github.com/voxel51/fiftyone/security/advisories)已在 1.17.0 修复，请勿使用更旧版本。',
          '替代方案：若以标注为主，可选 [CVAT](/zh/power-local-llm/cvat-review) 或 [Label Studio](/zh/power-local-llm/label-studio-review)。',
          '本页补充内容：把标注局限和两项设置汇总在一处。',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'FiftyOne 是什么？',
        content: [
          '**FiftyOne 把样本和标签组织成可在可视化应用中搜索、筛选和比较的数据集。** [README](https://github.com/voxel51/fiftyone#readme) 列出了数据可视化、嵌入探索、模型评估和查找标注错误等功能。',
          '它可对接 PyTorch、Hugging Face、Ultralytics 等常见库。代码托管在 [GitHub](https://github.com/voxel51/fiftyone)。fiftyone.ai 现在指向 Voxel51 文档，其中同时介绍开源工具和公司的平台。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**开源版 FiftyOne 是 Python 软件包，而非桌面安装程序：需要 Python 3.10 至 3.13。**',
          '在 Mac 或 Linux 上建议使用虚拟环境。环境变量在首次启动前关闭追踪，最后一条命令下载一个小型示例数据集并打开应用：',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': 'pip',
            '如何获取': 'pip install fiftyone',
          },
          {
            '方式': '源代码',
            '如何获取': '克隆 [voxel51/fiftyone](https://github.com/voxel51/fiftyone) 并运行安装脚本',
          },
          {
            '方式': '托管平台',
            '如何获取': '[Voxel51 套餐](https://voxel51.com/pricing)',
          },
          {
            '方式': '官网',
            '如何获取': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: '最新版本为 1.22.1。[安装指南](https://docs.voxel51.com/installation/index.html)涵盖 Windows，另需 Visual C++ Redistributable；只有处理视频数据集时才需要 FFmpeg。',
      },
      labeling: {
        id: 'labeling',
        title: '标注：应用能做什么、止步于何处',
        content: [
          '**[标注指南](https://docs.voxel51.com/user_guide/annotation.html)称，应用内标注目前是为临时的、逐个样本的元数据编辑而设计。** 打开一个样本，在侧边栏修改标签，改动会自动保存。',
        ],
        items: [
          '**可编辑内容：** 分类、边界框、掩码、折线、3D 长方体和时间段事件。',
          '**较大任务：** 可将样本发送到 [CVAT](https://docs.voxel51.com/integrations/cvat.html) 或 [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html)，再导回标签。',
          '**团队协作：** 对于多人组织标注项目，指南指向 FiftyOne Enterprise。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'CVAT 是默认的标注后端，除非将 FIFTYONE_CVAT_URL 指向自己的服务器，[对接指南](https://docs.voxel51.com/integrations/cvat.html)使用托管的 app.cvat.ai。发送私有图像前请先设置。',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '数据流向与隐私',
        content: [
          '**应用由您自己的电脑提供服务，但默认情况下并非没有对外通信。**',
          '[常见问题](https://docs.voxel51.com/faq/index.html)称，FiftyOne 默认以基于 UUID 的匿名方式追踪应用使用情况。[配置指南](https://docs.voxel51.com/user_guide/config.html)称，do_not_track 设置或 FIFTYONE_DO_NOT_TRACK 控制导入和应用的使用事件。应用还会显示横幅，可允许或禁用分析。',
          '默认监听 localhost 的 5151 端口，并用附带的 MongoDB 软件包在本地保存数据库；也可以连接自己的数据库。',
          '我们未找到内存或磁盘的最低要求。所需空间取决于数据集和下载的模型。',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: '版本与价格',
        content: [
          '**开源工具免费；团队功能属于单独销售的 Voxel51 平台。**',
        ],
        columns: [
          '版本',
          '价格',
          '区别',
        ],
        rows: [
          {
            '版本': '开源版',
            '价格': '免费，Apache-2.0',
            '区别': '在自己电脑运行',
          },
          {
            '版本': 'Voxel51 Free',
            '价格': '免费',
            '区别': '托管；3 个数据集、20 GB',
          },
          {
            '版本': 'Team',
            '价格': '联系销售',
            '区别': '8 席起，支持 SSO',
          },
          {
            '版本': 'Enterprise',
            '价格': '联系销售',
            '区别': '可隔离部署，含支持',
          },
        ],
        note: '依据[价格页面](https://voxel51.com/pricing)，2026 年 12 月 25 日查阅。免费托管套餐还限制样本数、计算时长和模型请求数；托管数据会离开您的电脑。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '希望在重新训练前找出错误标签和薄弱环节的**视觉开发者**。',
          '使用 Python、希望直观检查数据的**研究人员**。',
          '已有标注工具、需要结果复查场所的**团队**。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**大数据集上的速度。** 我们没有加载任何数据集。',
          '**错误检测质量。** 没有运行评估或模型。',
          '**使用事件包含什么。** 我们阅读的是文档和设置，而非流量。',
          '**不太适合：** 想要双击即用的应用，或想免费管理标注团队的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代产品',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[CVAT](/zh/power-local-llm/cvat-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': 'MIT / 付费套餐',
            '主要区别': '带角色与审核的标注',
          },
          {
            '应用': '[Label Studio](/zh/power-local-llm/label-studio-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': 'Apache-2.0 / 付费套餐',
            '主要区别': '标注多类数据',
          },
          {
            '应用': '[Labelme](/zh/power-local-llm/labelme-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': 'GPL-3.0 包；付费应用',
            '主要区别': '桌面图像标注',
          },
        ],
        note: '这三款是标注工具，与 FiftyOne 仅部分重叠。我们没有做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '支持哪些 Python 版本？',
            a: 'README 列出 Python 3.10 至 3.13。',
          },
          {
            q: '需要先安装数据库吗？',
            a: '不需要。pip 会安装提供 MongoDB 的配套软件包；连接自己的 MongoDB 服务器是可选的。',
          },
          {
            q: '能打开视频数据集吗？',
            a: '可以，但还需安装 FFmpeg。',
          },
          {
            q: '以后能迁移到 Voxel51 平台吗？',
            a: 'Voxel51 称其平台基于 FiftyOne 构建，提供免费托管套餐和付费套餐；当前限制见价格页面。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          'FiftyOne 是一个开发活跃、采用 Apache-2.0 许可的工具，可在自己的电脑上仔细检查视觉数据集。用它发现问题、核对模型。若要产出大量标签，请搭配标注工具，把对接指向自己的服务器，并按需关闭追踪。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[FiftyOne README](https://github.com/voxel51/fiftyone#readme) 与[版本发布](https://github.com/voxel51/fiftyone/releases)：功能、安装方式、许可和版本号，2026 年 12 月 25 日查阅。',
          '[标注指南](https://docs.voxel51.com/user_guide/annotation.html)、[CVAT 对接](https://docs.voxel51.com/integrations/cvat.html)和 [Label Studio 对接](https://docs.voxel51.com/integrations/labelstudio.html)。',
          '[常见问题](https://docs.voxel51.com/faq/index.html)、[配置指南](https://docs.voxel51.com/user_guide/config.html)和[安装指南](https://docs.voxel51.com/installation/index.html)。',
          '[安全公告](https://github.com/voxel51/fiftyone/security/advisories)。',
          '[Voxel51 价格](https://voxel51.com/pricing)、[隐私政策](https://voxel51.com/privacy-policy)和[公司介绍](https://voxel51.com/about)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[CVAT 评测](/zh/power-local-llm/cvat-review)：带角色与审核的自托管标注。',
          '[Label Studio 评测](/zh/power-local-llm/label-studio-review)：多类数据标注。',
          '[Labelme 评测](/zh/power-local-llm/labelme-review)：桌面图像标注。',
          '[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整清单。',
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
    heroImage: '/images/fiftyone-review-hero-ar.webp',
    title: 'مراجعة FiftyOne: الوسم المدمج للتعديلات العارضة',
    seoTitle: 'مراجعة FiftyOne: الوسم داخل التطبيق للتعديلات العارضة',
    intro: 'FiftyOne أداة Python مفتوحة المصدر مع تطبيق في المتصفح لتصفح مجموعات بيانات الرؤية الحاسوبية وتنقيتها وتقييمها، من تطوير [Voxel51](https://voxel51.com). تستند هذه المراجعة إلى التوثيق الرسمي ومستودع GitHub وملفات المصدر للإصدار 1.22.1 وصفحتي الأسعار والخصوصية لدى Voxel51، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum برنامج FiftyOne ولم يختبره.',
    metaDescription: 'يذكر دليل FiftyOne أن الوسم داخل التطبيق للتعديلات العارضة عينةً بعينة. وتفيد الأسئلة الشائعة بأن تتبع الاستخدام المجهول مفعّل افتراضيًا.',
    twitterDescription: 'مراجعة FiftyOne: أداة لتنقية البيانات يصف دليلها الوسم داخل التطبيق بأنه للتعديلات العارضة، مع الإعدادات الواجب فحصها.',
    audience: 'مطورو الرؤية الحاسوبية الذين يريدون فحص البيانات على أجهزتهم ويتساءلون هل تغني الأداة عن أداة وسم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة FiftyOne',
    targetKeywords: [
      'مراجعة FiftyOne',
      'وسم FiftyOne',
      'مقارنة FiftyOne وCVAT',
      'تثبيت FiftyOne محليًا',
      'قياس الاستخدام FiftyOne',
      'أسعار Voxel51 FiftyOne',
      'تنقية البيانات FiftyOne',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne لفحص مجموعات البيانات؛ ودليله يقول إن الوسم المدمج مصمم للتعديلات العارضة عينةً بعينة.** **لمشروع وسم، خطط لأداة وسم منفصلة أو للمنصة المدفوعة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يغني FiftyOne عن أداة وسم؟',
        answer: 'للتصحيحات الصغيرة فقط. أما الأعمال الأكبر فتنتقل إلى أداة متصلة مثل CVAT أو Label Studio، أو إلى مسارات منصة Voxel51 المدفوعة.',
        bullets: [
          'يُثبَّت بواسطة pip ويُفتح في المتصفح.',
          'يتعامل مع بيانات الصور والفيديو والنماذج ثلاثية الأبعاد.',
          'المكتبة المفتوحة بترخيص Apache-2.0، ومنصة الفرق المستضافة تُباع منفصلة.',
          'يقارن تنبؤات النموذج بالبيانات المرجعية لكشف مواضع الفشل.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو FiftyOne؟',
        anchor: 'what-is-fiftyone',
      },
      {
        label: 'طرق الحصول',
        anchor: 'get-it',
      },
      {
        label: 'الوسم',
        anchor: 'labeling',
      },
      {
        label: 'البيانات والخصوصية',
        anchor: 'data-flow',
      },
      {
        label: 'النسخ والأسعار',
        anchor: 'editions',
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
            text: 'FiftyOne مكتبة Python مع تطبيق مرئي لاستكشاف مجموعات بيانات الرؤية وتحسينها.',
          },
          {
            type: 'plain-terms',
            text: 'تحمّل الصور ووسومها، وتعرضها في المتصفح، وترشّح الأخطاء، وترى أين يخطئ النموذج.',
          },
        ],
        items: [
          'الترخيص والسعر: النسخة المفتوحة من FiftyOne بترخيص Apache-2.0 ومجانية.',
          'الصيانة: صدر الإصدار 1.22.1 في 29 سبتمبر 2026 وشهد كود التطبيق تعديلًا في 17 أكتوبر 2026، لذا لا ينطبق تحذير المشروع المهجور.',
          'البيانات: يعمل التطبيق على جهازك ويستمع افتراضيًا على localhost.',
          'الجهة المطورة: Voxel51, Inc.، آن آربر، ميشيغان، الولايات المتحدة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى توثيق وملفات مصدرية قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum برنامج FiftyOne ولم يشغّله ولم يقس أداءه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت FiftyOne',
        content: [
          '**اعرف الغرض من الوسم، وإلى أين ترسل خلفية الوسم الملفات، وما الذي يُتتبَّع.**',
        ],
        items: [
          'يسهل إغفاله في صفحة المشروع: حدود الوسم (انظر [الوسم](#labeling)).',
          'تنبّه: اتصال CVAT يشير إلى خادم مستضاف ما لم تغيّره (انظر [الوسم](#labeling)).',
          'إعداد خصوصية: تتبع استخدام التطبيق مفعّل افتراضيًا (انظر [تدفق البيانات](#data-flow)).',
          'مشكلة عولجت: [تنبيه أمني](https://github.com/voxel51/fiftyone/security/advisories) متوسط الخطورة بشأن قراءة بيانات الخادم المحلي من أصل آخر عولج في 1.17.0، فتجنّب الإصدارات الأقدم.',
          'بدائل: [CVAT](/ar/power-local-llm/cvat-review) أو [Label Studio](/ar/power-local-llm/label-studio-review) إذا كان الوسم هو المهمة الأساسية.',
          'ما تضيفه هذه الصفحة: حدود الوسم والإعدادان في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'ما هو FiftyOne؟',
        content: [
          '**يحوّل FiftyOne العينات ووسومها إلى مجموعة بيانات يمكن البحث فيها وترشيحها ومقارنتها في تطبيق مرئي.** ويذكر [ملف README](https://github.com/voxel51/fiftyone#readme) عرض البيانات واستكشاف التضمينات وتقييم النماذج وكشف أخطاء الوسم.',
          'يتصل بمكتبات شائعة مثل PyTorch وHugging Face وUltralytics. الشيفرة على [GitHub](https://github.com/voxel51/fiftyone). ويحيل العنوان fiftyone.ai الآن إلى توثيق Voxel51 الذي يغطي الأداة المفتوحة ومنصة الشركة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول',
        content: [
          '**النسخة المفتوحة من FiftyOne حزمة Python وليست مثبّتًا لسطح المكتب، وتتطلب Python من 3.10 إلى 3.13.**',
          'في Mac أو Linux تعزلها بيئة افتراضية. يوقف المتغير التتبع قبل أول تشغيل، ويحمّل الأمر الأخير مجموعة أمثلة صغيرة ويفتح التطبيق:',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول',
        ],
        rows: [
          {
            'الخيار': 'pip',
            'كيفية الحصول': 'pip install fiftyone',
          },
          {
            'الخيار': 'المصدر',
            'كيفية الحصول': 'انسخ [voxel51/fiftyone](https://github.com/voxel51/fiftyone) وشغّل نص التثبيت',
          },
          {
            'الخيار': 'منصة مستضافة',
            'كيفية الحصول': '[خطط Voxel51](https://voxel51.com/pricing)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: 'أحدث إصدار: 1.22.1. يغطي [دليل التثبيت](https://docs.voxel51.com/installation/index.html) نظام Windows الذي يحتاج أيضًا إلى Visual C++ Redistributable؛ ولا يلزم FFmpeg إلا لبيانات الفيديو.',
      },
      labeling: {
        id: 'labeling',
        title: 'الوسم: ما يفعله التطبيق وأين يتوقف',
        content: [
          '**وفق [دليل الوسم](https://docs.voxel51.com/user_guide/annotation.html)، صُمم الوسم داخل التطبيق حاليًا لتعديل البيانات الوصفية بشكل عارض عينةً بعينة.** تفتح عينة وتعدّل وسومها في الشريط الجانبي فيُحفظ التغيير تلقائيًا.',
        ],
        items: [
          '**ما يمكن تعديله:** التصنيفات والمربعات والأقنعة والخطوط المتعددة والمكعبات ثلاثية الأبعاد وأحداث الفترات الزمنية.',
          '**الأعمال الأكبر:** تستطيع المكتبة إرسال العينات إلى [CVAT](https://docs.voxel51.com/integrations/cvat.html) أو [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html) ثم استرجاع الوسوم.',
          '**عمل الفرق:** يحيل الدليل إلى FiftyOne Enterprise لتنظيم مشاريع الوسم بين عدة أشخاص.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'CVAT هو خلفية الوسم الافتراضية، ويستخدم [دليل الدمج](https://docs.voxel51.com/integrations/cvat.html) خادم app.cvat.ai المستضاف ما لم تضبط FIFTYONE_CVAT_URL على خادمك. اضبطه قبل إرسال صور خاصة.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يُقدَّم التطبيق من جهازك، لكنه لا يخلو افتراضيًا من الاتصال الخارجي.**',
          'تقول [الأسئلة الشائعة](https://docs.voxel51.com/faq/index.html) إن FiftyOne يتتبع افتراضيًا استخدام التطبيق بشكل مجهول قائم على UUID. ويذكر [دليل الإعداد](https://docs.voxel51.com/user_guide/config.html) أن الإعداد do_not_track أو FIFTYONE_DO_NOT_TRACK يتحكم في أحداث استخدام الاستيراد والتطبيق. ويعرض التطبيق أيضًا شريطًا للسماح بالتحليلات أو تعطيلها.',
          'يستمع افتراضيًا على localhost في المنفذ 5151 ويحفظ قاعدة البيانات محليًا بحزمة MongoDB المرفقة، ويمكنك ربط قاعدتك الخاصة.',
          'لم نجد حدًا أدنى للذاكرة أو القرص. وتعتمد المساحة على بياناتك والنماذج التي تنزّلها.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: 'النسخ والأسعار',
        content: [
          '**الأداة المفتوحة مجانية، أما مزايا الفرق فضمن منصة Voxel51 المبيعة منفصلة.**',
        ],
        columns: [
          'النسخة',
          'السعر',
          'الفرق',
        ],
        rows: [
          {
            'النسخة': 'مفتوحة المصدر',
            'السعر': 'مجانية، Apache-2.0',
            'الفرق': 'تعمل على جهازك',
          },
          {
            'النسخة': 'Voxel51 Free',
            'السعر': 'مجانية',
            'الفرق': 'مستضافة؛ 3 مجموعات و20GB',
          },
          {
            'النسخة': 'Team',
            'السعر': 'بالتواصل',
            'الفرق': 'من 8 مستخدمين مع SSO',
          },
          {
            'النسخة': 'Enterprise',
            'السعر': 'بالتواصل',
            'الفرق': 'نشر معزول ودعم',
          },
        ],
        note: 'وفق [صفحة الأسعار](https://voxel51.com/pricing) التي قُرئت في 25 ديسمبر 2026. تحدّ الخطة المستضافة المجانية أيضًا عدد العينات وساعات الحوسبة وطلبات النماذج، والبيانات المستضافة تغادر جهازك.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطورو الرؤية** الذين يريدون كشف الوسوم الخاطئة ونقاط الضعف قبل إعادة التدريب.',
          '**الباحثون** العاملون بلغة Python ويريدون فحص البيانات بصريًا.',
          '**الفرق التي لديها أداة وسم** وتحتاج مكانًا لمراجعة نتائجها.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة مع البيانات الكبيرة.** لم نحمّل أي مجموعة.',
          '**جودة كشف الأخطاء.** لم ننفّذ تقييمًا ولا نموذجًا.',
          '**محتوى أحداث الاستخدام.** قرأنا التوثيق والإعدادات لا حركة البيانات.',
          '**غير مناسب:** لمن يريد تطبيقًا بنقرتين أو أداة مجانية لإدارة فريق وسم.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[CVAT](/ar/power-local-llm/cvat-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'MIT / خطط مدفوعة',
            'الفرق الأساسي': 'وسم مع أدوار ومراجعة',
          },
          {
            'التطبيق': '[Label Studio](/ar/power-local-llm/label-studio-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'Apache-2.0 / خطط مدفوعة',
            'الفرق الأساسي': 'يسم بيانات متنوعة',
          },
          {
            'التطبيق': '[Labelme](/ar/power-local-llm/labelme-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'حزمة GPL-3.0؛ تطبيق مدفوع',
            'الفرق الأساسي': 'وسم الصور على سطح المكتب',
          },
        ],
        note: 'هذه الثلاثة أدوات وسم فلا تتقاطع مع FiftyOne إلا جزئيًا. ولم يُختبر أي منها مقابله.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما إصدارات Python المدعومة؟',
            a: 'يذكر ملف README الإصدارات من 3.10 إلى 3.13.',
          },
          {
            q: 'هل يجب تثبيت قاعدة بيانات أولًا؟',
            a: 'لا. يثبّت pip حزمة مرافقة توفر MongoDB، وربط خادم MongoDB خاص بك اختياري.',
          },
          {
            q: 'هل يفتح بيانات الفيديو؟',
            a: 'نعم، لكن يلزم أيضًا تثبيت FFmpeg.',
          },
          {
            q: 'هل يمكن الانتقال لاحقًا إلى منصة Voxel51؟',
            a: 'تقدّم Voxel51 منصتها على أنها مبنية على FiftyOne، بخطة مستضافة مجانية وخطط مدفوعة؛ والحدود الحالية في صفحة الأسعار.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: [
          'FiftyOne وسيلة تُطوَّر بنشاط وبترخيص Apache-2.0 للتدقيق في مجموعة بيانات رؤية على حاسوبك. استخدمه لكشف المشكلات ومراجعة النماذج. ولإنتاج وسوم كثيرة اقرنه بأداة وسم، ووجّه الاتصال إلى خادمك، وأوقف التتبع إن شئت.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ملف README الخاص بـ FiftyOne](https://github.com/voxel51/fiftyone#readme) و[الإصدارات](https://github.com/voxel51/fiftyone/releases): المزايا وطرق التثبيت والترخيص وأرقام الإصدارات، قُرئت في 25 ديسمبر 2026.',
          '[دليل الوسم](https://docs.voxel51.com/user_guide/annotation.html) و[الدمج مع CVAT](https://docs.voxel51.com/integrations/cvat.html) و[الدمج مع Label Studio](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[الأسئلة الشائعة](https://docs.voxel51.com/faq/index.html) و[دليل الإعداد](https://docs.voxel51.com/user_guide/config.html) و[دليل التثبيت](https://docs.voxel51.com/installation/index.html).',
          '[التنبيهات الأمنية](https://github.com/voxel51/fiftyone/security/advisories).',
          '[أسعار Voxel51](https://voxel51.com/pricing) و[سياسة الخصوصية](https://voxel51.com/privacy-policy) و[صفحة التعريف](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة CVAT](/ar/power-local-llm/cvat-review): وسم ذاتي الاستضافة بأدوار ومراجعة.',
          '[مراجعة Label Studio](/ar/power-local-llm/label-studio-review): وسم بيانات متنوعة.',
          '[مراجعة Labelme](/ar/power-local-llm/labelme-review): وسم الصور على سطح المكتب.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/fiftyone-review-hero-ko.webp',
    title: 'FiftyOne 리뷰: 앱 내 라벨 편집은 임시 수정용입니다',
    seoTitle: 'FiftyOne의 앱 내 라벨 편집은 임시 수정용입니다',
    intro: 'FiftyOne은 컴퓨터 비전 데이터셋을 살펴보고 정리하고 평가하는 오픈소스 Python 도구로, 브라우저 앱을 제공하며 [Voxel51](https://voxel51.com)이 만듭니다. 이 리뷰는 공식 문서, GitHub 저장소, 1.22.1 버전 소스 파일, Voxel51의 가격 및 개인정보 페이지를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 FiftyOne을 설치하거나 시험하지 않았습니다.',
    metaDescription: '공식 가이드에 따르면 FiftyOne의 앱 내 라벨 편집은 샘플 하나씩의 임시 수정용입니다. FAQ는 익명 사용 추적이 기본으로 켜져 있다고 설명합니다.',
    twitterDescription: 'FiftyOne 리뷰: 공식 가이드가 앱 내 라벨 편집을 임시 수정용으로 안내하는 데이터 정리 도구와 확인할 설정.',
    audience: '내 컴퓨터에서 데이터셋을 점검하려 하며 라벨링 도구를 대신할 수 있는지 궁금한 컴퓨터 비전 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'FiftyOne 리뷰',
    targetKeywords: [
      'FiftyOne 리뷰',
      'FiftyOne 라벨링',
      'FiftyOne CVAT 비교',
      'FiftyOne 로컬 설치',
      'FiftyOne 원격 측정',
      'Voxel51 FiftyOne 가격',
      'FiftyOne 데이터셋 정리',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FiftyOne은 데이터셋을 살펴보는 도구이며, 공식 가이드는 내장 라벨 편집이 샘플 하나씩의 임시 수정을 위한 것이라고 설명합니다.** **라벨링 프로젝트에는 별도의 어노테이션 도구나 유료 플랫폼을 준비하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'FiftyOne이 라벨링 도구를 대신할 수 있습니까?',
        answer: '작은 수정에만 가능합니다. 큰 작업은 CVAT나 Label Studio 같은 연동 도구 또는 유료 Voxel51 플랫폼의 기능을 사용합니다.',
        bullets: [
          'pip로 설치하고 브라우저에서 엽니다.',
          '이미지, 동영상, 3D 데이터를 다룹니다.',
          '오픈소스 라이브러리는 Apache-2.0이며 팀용 호스팅 플랫폼은 별도 판매입니다.',
          '모델 예측을 정답과 비교해 실패 사례를 찾을 수 있습니다.',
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
        label: 'FiftyOne이란 무엇입니까?',
        anchor: 'what-is-fiftyone',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '라벨링',
        anchor: 'labeling',
      },
      {
        label: '데이터와 개인정보',
        anchor: 'data-flow',
      },
      {
        label: '에디션과 가격',
        anchor: 'editions',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 점',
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
            text: 'FiftyOne은 비전 데이터셋을 탐색하고 개선하는 시각화 앱이 있는 Python 라이브러리입니다.',
          },
          {
            type: 'plain-terms',
            text: '이미지와 라벨을 불러와 브라우저에서 보고, 오류를 걸러내고, 모델이 틀리는 지점을 확인합니다.',
          },
        ],
        items: [
          '라이선스와 가격: 오픈소스 FiftyOne은 Apache-2.0이며 무료입니다.',
          '유지보수: 1.22.1 버전이 2026년 9월 29일에 출시되었고 2026년 10월 17일에도 앱 코드 커밋이 있어 방치 경고 대상이 아닙니다.',
          '데이터: 앱은 내 컴퓨터에서 실행되며 기본적으로 localhost에서만 대기합니다.',
          '개발사: Voxel51, Inc., 미국 미시간주 앤아버.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 읽은 문서와 소스 파일에 근거합니다. PromptQuorum은 FiftyOne을 설치, 실행, 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'FiftyOne 설치 전 확인할 점',
        content: [
          '**라벨 편집의 용도, 어노테이션 백엔드가 파일을 보내는 곳, 추적되는 내용을 먼저 파악하십시오.**',
        ],
        items: [
          '프로젝트 페이지에서 놓치기 쉬운 점: 라벨 편집의 한계([라벨링](#labeling) 참고).',
          '주의: CVAT 연동은 바꾸지 않으면 호스팅 서버를 가리킵니다([라벨링](#labeling) 참고).',
          '개인정보 설정: 앱 사용 추적이 기본으로 켜져 있습니다([데이터 흐름](#data-flow) 참고).',
          '해결된 문제: 로컬 서버 데이터를 다른 출처에서 읽을 수 있다는 중간 등급의 [보안 권고](https://github.com/voxel51/fiftyone/security/advisories)는 1.17.0에서 수정되었으니 이전 버전은 피하십시오.',
          '대안: 라벨링이 주 작업이라면 [CVAT](/ko/power-local-llm/cvat-review) 또는 [Label Studio](/ko/power-local-llm/label-studio-review).',
          '이 페이지가 더하는 것: 라벨 편집의 한계와 두 가지 설정을 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-fiftyone',
        title: 'FiftyOne이란 무엇입니까?',
        content: [
          '**FiftyOne은 샘플과 라벨을 시각 앱에서 검색, 필터링, 비교할 수 있는 데이터셋으로 만듭니다.** [README](https://github.com/voxel51/fiftyone#readme)는 데이터 시각화, 임베딩 탐색, 모델 평가, 어노테이션 오류 찾기를 안내합니다.',
          'PyTorch, Hugging Face, Ultralytics 같은 라이브러리와 연동합니다. 코드는 [GitHub](https://github.com/voxel51/fiftyone)에 있습니다. fiftyone.ai 주소는 이제 오픈소스 도구와 회사 플랫폼을 함께 다루는 Voxel51 문서로 연결됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**오픈소스 FiftyOne은 데스크톱 설치 프로그램이 아닌 Python 패키지이며 Python 3.10~3.13이 필요합니다.**',
          'Mac이나 Linux에서는 가상 환경으로 분리합니다. 환경 변수는 첫 실행 전에 추적을 끄고, 마지막 명령은 작은 예제 데이터셋을 받아 앱을 엽니다.',
        ],
        columns: [
          '방식',
          '받는 방법',
        ],
        rows: [
          {
            '방식': 'pip',
            '받는 방법': 'pip install fiftyone',
          },
          {
            '방식': '소스',
            '받는 방법': '[voxel51/fiftyone](https://github.com/voxel51/fiftyone)를 복제해 설치 스크립트 실행',
          },
          {
            '방식': '호스팅 플랫폼',
            '받는 방법': '[Voxel51 요금제](https://voxel51.com/pricing)',
          },
          {
            '방식': '웹사이트',
            '받는 방법': '[fiftyone.ai](https://fiftyone.ai)',
          },
          {
            '방식': '개인정보 처리방침',
            '받는 방법': '[voxel51.com/privacy-policy](https://voxel51.com/privacy-policy)',
          },
        ],
        codeBlock: 'python3 -m venv fiftyone_env\nsource fiftyone_env/bin/activate\npip install fiftyone\nexport FIFTYONE_DO_NOT_TRACK=true\nfiftyone quickstart',
        codeLanguage: 'bash',
        note: '최신 릴리스는 1.22.1입니다. [설치 가이드](https://docs.voxel51.com/installation/index.html)는 Windows도 다루며 Visual C++ Redistributable이 추가로 필요합니다. FFmpeg는 동영상 데이터에만 필요합니다.',
      },
      labeling: {
        id: 'labeling',
        title: '라벨링: 앱이 하는 일과 한계',
        content: [
          '**[어노테이션 가이드](https://docs.voxel51.com/user_guide/annotation.html)에 따르면 앱 내 어노테이션은 현재 샘플 하나씩의 임시 메타데이터 편집을 위해 설계되었습니다.** 샘플을 열고 사이드바에서 라벨을 고치면 자동으로 저장됩니다.',
        ],
        items: [
          '**편집 가능:** 분류, 상자, 마스크, 폴리라인, 3D 직육면체, 시간 구간 이벤트.',
          '**큰 작업:** 샘플을 [CVAT](https://docs.voxel51.com/integrations/cvat.html)나 [Label Studio](https://docs.voxel51.com/integrations/labelstudio.html)로 보내고 라벨을 다시 불러올 수 있습니다.',
          '**팀 작업:** 여러 사람의 어노테이션 프로젝트 관리는 가이드가 FiftyOne Enterprise를 안내합니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '기본 어노테이션 백엔드는 CVAT이며, [연동 가이드](https://docs.voxel51.com/integrations/cvat.html)는 FIFTYONE_CVAT_URL을 자체 서버로 지정하지 않으면 호스팅 서비스인 app.cvat.ai를 사용합니다. 비공개 이미지를 보내기 전에 설정하십시오.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '데이터 흐름과 개인정보',
        content: [
          '**앱은 내 컴퓨터에서 제공되지만 기본 상태에서 외부 통신이 없는 것은 아닙니다.**',
          '[FAQ](https://docs.voxel51.com/faq/index.html)는 FiftyOne이 기본적으로 UUID 기반의 익명 방식으로 앱 사용을 추적한다고 설명합니다. [설정 가이드](https://docs.voxel51.com/user_guide/config.html)에 따르면 do_not_track 설정 또는 FIFTYONE_DO_NOT_TRACK이 가져오기와 앱의 사용 이벤트를 제어합니다. 앱에는 분석을 허용하거나 끄는 배너도 표시됩니다.',
          '기본적으로 localhost 5151 포트에서 대기하며, 함께 설치되는 MongoDB 패키지로 데이터베이스를 로컬에 저장합니다. 자체 데이터베이스를 연결할 수도 있습니다.',
          'RAM이나 디스크의 최소 요구 사항은 찾지 못했습니다. 필요 공간은 데이터셋과 내려받는 모델에 따라 다릅니다.',
        ],
      },
      editions: {
        id: 'editions',
        itemHeadings: true,
        title: '에디션과 가격',
        content: [
          '**오픈소스 도구는 무료이며 팀 기능은 별도로 판매되는 Voxel51 플랫폼에 속합니다.**',
        ],
        columns: [
          '에디션',
          '가격',
          '차이',
        ],
        rows: [
          {
            '에디션': '오픈소스',
            '가격': '무료, Apache-2.0',
            '차이': '내 컴퓨터에서 실행',
          },
          {
            '에디션': 'Voxel51 Free',
            '가격': '무료',
            '차이': '호스팅, 데이터셋 3개·20GB',
          },
          {
            '에디션': 'Team',
            '가격': '영업 문의',
            '차이': '8석부터, SSO',
          },
          {
            '에디션': 'Enterprise',
            '가격': '영업 문의',
            '차이': '망 분리 옵션, 지원',
          },
        ],
        note: '[가격 페이지](https://voxel51.com/pricing) 기준이며 2026년 12월 25일에 확인했습니다. 무료 호스팅 요금제는 샘플 수, 연산 시간, 모델 요청에도 한도가 있고, 호스팅 데이터는 내 컴퓨터 밖으로 나갑니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '재학습 전에 잘못된 라벨과 취약점을 찾으려는 **비전 개발자**.',
          'Python으로 작업하며 데이터를 눈으로 확인하려는 **연구자**.',
          '어노테이션 도구를 쓰며 결과를 검토할 공간이 필요한 **팀**.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**대규모 데이터에서의 속도.** 어떤 데이터셋도 불러오지 않았습니다.',
          '**오류 탐지 품질.** 평가나 모델을 실행하지 않았습니다.',
          '**사용 이벤트의 내용.** 문서와 설정을 읽었을 뿐 트래픽은 보지 않았습니다.',
          '**맞지 않는 경우:** 더블클릭 앱이나 라벨링 팀을 운영할 무료 도구를 찾는 사용자.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[CVAT](/ko/power-local-llm/cvat-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'MIT / 유료 요금제',
            '주요 차이': '역할·검토가 있는 라벨링',
          },
          {
            '앱': '[Label Studio](/ko/power-local-llm/label-studio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'Apache-2.0 / 유료 요금제',
            '주요 차이': '다양한 데이터 라벨링',
          },
          {
            '앱': '[Labelme](/ko/power-local-llm/labelme-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'GPL-3.0 패키지, 유료 앱',
            '주요 차이': '데스크톱 이미지 주석',
          },
        ],
        note: '세 제품은 어노테이션 도구라서 FiftyOne과 일부만 겹칩니다. 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 Python 버전에서 동작합니까?',
            a: 'README는 Python 3.10~3.13을 안내합니다.',
          },
          {
            q: '데이터베이스를 먼저 설치해야 합니까?',
            a: '필요 없습니다. pip가 MongoDB를 제공하는 보조 패키지를 설치하며, 자체 MongoDB 서버 연결은 선택 사항입니다.',
          },
          {
            q: '동영상 데이터셋도 열 수 있습니까?',
            a: '가능하지만 FFmpeg도 설치되어 있어야 합니다.',
          },
          {
            q: '나중에 Voxel51 플랫폼으로 옮길 수 있습니까?',
            a: 'Voxel51은 자사 플랫폼을 FiftyOne 기반으로 소개하며 무료 호스팅 요금제와 유료 요금제를 제공합니다. 현재 한도는 가격 페이지에서 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'FiftyOne은 활발히 개발되는 Apache-2.0 도구로, 내 컴퓨터에서 비전 데이터셋을 꼼꼼히 살펴볼 수 있습니다. 문제를 찾고 모델을 점검하는 데 쓰십시오. 라벨을 많이 만들어야 한다면 어노테이션 도구와 함께 쓰고, 연결 대상을 자체 서버로 지정하며, 원하면 추적을 끄십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[FiftyOne README](https://github.com/voxel51/fiftyone#readme)와 [릴리스](https://github.com/voxel51/fiftyone/releases): 기능, 설치 방법, 라이선스, 버전. 2026년 12월 25일 확인.',
          '[어노테이션 가이드](https://docs.voxel51.com/user_guide/annotation.html), [CVAT 연동](https://docs.voxel51.com/integrations/cvat.html), [Label Studio 연동](https://docs.voxel51.com/integrations/labelstudio.html).',
          '[FAQ](https://docs.voxel51.com/faq/index.html), [설정 가이드](https://docs.voxel51.com/user_guide/config.html), [설치 가이드](https://docs.voxel51.com/installation/index.html).',
          '[보안 권고](https://github.com/voxel51/fiftyone/security/advisories).',
          '[Voxel51 가격](https://voxel51.com/pricing), [개인정보 처리방침](https://voxel51.com/privacy-policy), [회사 소개](https://voxel51.com/about).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[CVAT 리뷰](/ko/power-local-llm/cvat-review): 역할과 검토를 갖춘 셀프 호스팅 라벨링.',
          '[Label Studio 리뷰](/ko/power-local-llm/label-studio-review): 다양한 데이터 라벨링.',
          '[Labelme 리뷰](/ko/power-local-llm/labelme-review): 데스크톱 이미지 주석.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
