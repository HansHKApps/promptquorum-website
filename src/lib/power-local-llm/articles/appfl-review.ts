// APPFL Review (federated learning framework, Argonne National Laboratory)
// Slug: appfl-review. Companion to: llama-factory-review, unsloth-review, kiln-review.
// Sources (all read 2026-12-25, no hands-on testing): appfl.ai docs, APPFL/APPFL README, setup.py, sample configs, issue #489, PyPI.
// Facts file: docs/name-search-facts/appfl.md. No prices (free library), so no currency localisation. No founder badge.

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
    originalSource: 'https://appfl.ai',
    nugget: {
      angle: 'the basic sample has DP and SSL off',
      fact: 'The sample file server_fedavg.yaml sets use_dp: False and use_ssl: False; the communicator guide lists use_ssl and use_authenticator as False by default.',
      sourceUrl: 'https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml',
      readDate: '2026-12-25',
    },
    theme: 'Overview & Reference',
    title: 'APPFL Privacy: the Basic Sample Has DP and SSL Off',
    seoTitle: 'APPFL Privacy: the Basic Sample Has DP and SSL Off',
    intro: '[APPFL](https://appfl.ai) (Advanced Privacy-Preserving Federated Learning) is an open-source Python framework from Argonne National Laboratory. It trains one model across several data holders that do not pool their data. This review is based on the project documentation and repository, checked on 25 December 2026; PromptQuorum has not installed or tested APPFL.',
    metaDescription: 'APPFL is an open-source federated learning framework from Argonne. Its basic FedAvg sample has DP and SSL switched off, and pip installs many packages.',
    twitterDescription: 'APPFL review: what the federated learning framework does, which privacy settings are off in the sample config, and what a pip install pulls in.',
    audience: 'Researchers and engineers who want to know what APPFL needs, which protections are optional and whether it fits their federated learning project.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl review',
    targetKeywords: [
      'appfl review',
      'appfl federated learning',
      'appfl differential privacy',
      'appfl install',
      'appfl argonne',
      'privacy preserving federated learning framework',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL is a free federated learning framework for people who write Python and run experiments.** **Do not read "privacy-preserving" as switched on: the protections are settings you choose.**',
    quickAnswerTop: {
      en: {
        question: 'Is APPFL private out of the box?',
        answer: 'Not by itself. The sample file [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) sets `use_dp: False` and `use_ssl: False`, and the [communicator guide](https://appfl.ai/en/latest/users/communicator.html) lists SSL and the authenticator as off by default.',
        bullets: [
          'Federated learning keeps training data at each site and exchanges model updates.',
          'One codebase covers a single process, MPI, gRPC, Globus Compute and Ray.',
          'The code is published under the MIT License.',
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
        label: 'What Is APPFL?',
        anchor: 'what-is-appfl',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'How It Runs',
        anchor: 'how-it-works',
      },
      {
        label: 'Privacy and Security Settings',
        anchor: 'data-and-security',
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
            text: 'APPFL is an open-source framework for training a shared model across sites whose data stays where it is.',
          },
          {
            type: 'plain-terms',
            text: 'Several computers or institutions each train on their own data, and a server combines what they learned.',
          },
        ],
        items: [
          'Maintenance: version 1.12.0 was released on 23 October 2026 and the latest merged change is dated 16 December 2026, so no stale-project warning applies.',
          'Maker: developed at Argonne National Laboratory, with funding from the U.S. Department of Energy.',
          'Install: `pip install appfl`, on Python 3.8 or later according to the project site.',
          'Scope: a code framework configured in YAML; it is not a desktop app.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official documentation and the repository, checked on 25 December 2026. PromptQuorum has not run APPFL, so accuracy, speed and privacy strength are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install APPFL',
        content: '**Check the dependency size and the security settings before you plan a real deployment.**',
        items: [
          'What the install line does not show: per [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py), even the minimal `pip install appfl` pulls in PyTorch, Ray, Weights & Biases, boto3, Globus SDKs, Opacus and ProxyStore.',
          'Possible change: [issue #489](https://github.com/APPFL/APPFL/issues/489), opened on 15 December 2026, proposes moving to Python 3.11 or later with a legacy line for 3.8 to 3.10. It is a request for comment, not a decision.',
          'Be careful: version 1.12.0 adds a polling mode, and the [changelog](https://appfl.ai/en/latest/changelog/index.html) says clients older than 1.12.0 cannot connect to a server that uses it.',
          'Alternatives: if all your data may sit on one machine, ordinary fine-tuning tools such as [LLaMA-Factory](/power-local-llm/llama-factory-review), [Unsloth](/power-local-llm/unsloth-review) or [Kiln](/power-local-llm/kiln-review) are the simpler route.',
          'What this page adds: the sample defaults and the real dependency list in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'What Is APPFL?',
        content: [
          '**APPFL lets you prototype federated learning on a laptop, simulate it on a cluster and then run it across real institutions.** The project describes six parts you can swap: aggregator, scheduler, trainer, privacy, communicator and compressor.',
          'The documentation names algorithms such as FedAvg, FedAdam, FedAsync, FedBuff and FedCompass, and lossy compressors (SZ2, SZ3, SZx, ZFP) that shrink model updates.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Get It',
        content: [
          '**APPFL is installed with pip or from source; there is no graphical installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'With examples',
            'How to get it': '`pip install "appfl[examples]"`',
          },
          {
            Option: 'With MPI simulation',
            'How to get it': '`pip install "appfl[mpi,examples]"`',
          },
          {
            Option: 'From source',
            'How to get it': '`git clone https://github.com/APPFL/APPFL.git`, then `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            Option: 'Hosted web app (separate)',
            'How to get it': '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): sign-in through Globus',
          },
          {
            Option: 'Website',
            'How to get it': '[appfl.ai](https://appfl.ai)',
          },
          {
            Option: 'Source code',
            'How to get it': '[APPFL/APPFL](https://github.com/APPFL/APPFL), MIT License',
          },
        ],
        note: 'The installation page recommends a fresh conda environment and says PyTorch may need a manual update for CUDA.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'How It Runs',
        content: [
          '**The server and client agents stay the same; changing the communicator moves a simulation to a deployment.**',
        ],
        columns: [
          'Topic',
          'What the sources say',
        ],
        rows: [
          {
            Topic: 'Serial',
            'What the sources say': 'All clients in one process, for debugging',
          },
          {
            Topic: 'MPI',
            'What the sources say': 'One process per client or per batch of clients, on a workstation or HPC cluster',
          },
          {
            Topic: 'gRPC',
            'What the sources say': 'Cross-site training over the network',
          },
          {
            Topic: 'Globus Compute',
            'What the sources say': 'Runs clients on Globus Compute endpoints',
          },
          {
            Topic: 'Ray',
            'What the sources say': 'Runs clients on cloud machines',
          },
          {
            Topic: 'Hardware',
            'What the sources say': 'No minimum RAM or GPU is stated',
          },
        ],
        note: 'What your machines need depends on the model you train.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Privacy and Security Settings',
        content: [
          '**APPFL offers differential privacy, secure aggregation, SSL and client authentication, and each has to be chosen in your configuration.** The communicator guide says the authenticator requires SSL to be on.',
          'The repository also holds separate sample files for Opacus-based differential privacy and for secure aggregation. Logging to Weights & Biases or MLflow is also available. If you switch on an outside logging service, decide first which run data may go there. The [security policy](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md) says only the latest version receives security fixes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Federated learning limits where raw data goes. It does not by itself prove that model updates reveal nothing, and using APPFL does not make a project compliant with any data protection law. This is not legal advice.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Research groups** that want to compare federated learning algorithms in one framework.',
          '**HPC users** who need to simulate many clients before involving real sites.',
          '**Institutions** with engineers who can set up certificates, authentication and privacy parameters.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Privacy strength.** PromptQuorum found no independent security audit and did not test any protection.',
          '**Performance.** No accuracy or speed claim was reproduced here.',
          '**Hardware needs.** The documentation gives no minimum.',
          '**Windows and macOS.** The installation page says the steps apply to any operating system; this was not tried.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[LLaMA-Factory](/power-local-llm/llama-factory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Fine-tunes open LLMs from a web UI or command line; not a federation tool',
          },
          {
            Tool: '[Unsloth](/power-local-llm/unsloth-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0 core, AGPL-3.0 Studio',
            'Key difference': 'Local fine-tuning of LLMs and other models',
          },
          {
            Tool: '[Kiln](/power-local-llm/kiln-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT library, desktop EULA',
            'Key difference': 'Desktop app for evals, synthetic data and fine-tuning',
          },
        ],
        note: 'None of these replaces federated training; they fit when the data can be brought together.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I try APPFL on a single computer?',
            a: 'Yes. The quickstart on the project site runs a serial simulation with five clients on the MNIST example.',
          },
          {
            q: 'Can APPFL be used with large language models?',
            a: 'The publications page lists work on large models, including federated pruning (FedSpaLLM). You supply the model and training code, so check that your case is covered.',
          },
          {
            q: 'Is APPFLx the same thing as APPFL?',
            a: 'No. APPFLx is a web service built on the framework; its tutorial describes signing in with a Globus or organisation account.',
          },
          {
            q: 'Where do I ask questions?',
            a: 'The documentation points to GitHub, a [Discord server](https://discord.gg/bBW56EYGUS) and a YouTube channel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'APPFL is a serious research framework with an active repository and a permissive licence, built for people who already write machine learning code. Its weak spot for newcomers is the gap between the name and the sample settings: privacy and transport security are yours to switch on. Choose it for federated experiments; choose an ordinary fine-tuning tool if your data can sit in one place.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): overview, quickstart, installation and publications, checked 25 December 2026.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README, licence and releases, checked 25 December 2026.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): sample defaults, checked 25 December 2026.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): SSL and authenticator defaults, checked 25 December 2026.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): dependencies and Python requirement, checked 25 December 2026.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): version 1.12.0, checked 25 December 2026.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): proposal on supported Python versions, checked 25 December 2026.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): hosted web app and sign-in, checked 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LLaMA-Factory Review](/power-local-llm/llama-factory-review): web and command-line fine-tuning for open models.',
          '[Unsloth Review](/power-local-llm/unsloth-review): local fine-tuning for LLMs and other models.',
          '[Kiln Review](/power-local-llm/kiln-review): evals, synthetic data and fine-tuning in a desktop app.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'APPFL Privacy: the Basic Sample Has DP and SSL Off',
      description: 'APPFL is an open-source federated learning framework from Argonne. Its basic FedAvg sample has DP and SSL switched off, and pip installs many packages.',
      url: 'https://www.promptquorum.com/power-local-llm/appfl-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Researchers and engineers evaluating federated learning frameworks',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'APPFL',
        },
        {
          '@type': 'Thing',
          name: 'Federated learning',
        },
        {
          '@type': 'Thing',
          name: 'Differential privacy',
        },
        {
          '@type': 'Thing',
          name: 'Argonne National Laboratory',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/appfl-review',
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
          name: 'APPFL Review',
          item: 'https://www.promptquorum.com/power-local-llm/appfl-review',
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
    theme: 'Overview & Reference',
    title: 'APPFL: DP und SSL sind im Basis-Beispiel ausgeschaltet',
    seoTitle: 'APPFL: DP und SSL sind im Basis-Beispiel ausgeschaltet',
    intro: '[APPFL](https://appfl.ai) (Advanced Privacy-Preserving Federated Learning) ist ein Open-Source-Framework in Python vom Argonne National Laboratory. Es trainiert ein gemeinsames Modell über mehrere Datenhalter hinweg, die ihre Daten nicht zusammenlegen. Dieser Beitrag stützt sich auf Dokumentation und Repository, geprüft am 25. Dezember 2026; PromptQuorum hat APPFL weder installiert noch getestet.',
    metaDescription: 'APPFL ist ein Open-Source-Framework für föderiertes Lernen aus Argonne. Im einfachen FedAvg-Beispiel sind DP und SSL aus, und pip lädt viele Pakete.',
    twitterDescription: 'APPFL: was das Framework für föderiertes Lernen kann, welche Schutzfunktionen im Beispiel aus sind und was pip mitinstalliert.',
    audience: 'Forschende und Entwickler, die wissen möchten, was APPFL voraussetzt, welche Schutzfunktionen optional sind und ob es zu ihrem Vorhaben passt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl test',
    targetKeywords: [
      'appfl test',
      'appfl föderiertes lernen',
      'appfl differential privacy',
      'appfl installieren',
      'appfl argonne',
      'framework für föderiertes lernen',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL ist ein kostenloses Framework für föderiertes Lernen, gedacht für Menschen, die in Python programmieren.** **„Privacy-Preserving“ heißt nicht, dass der Schutz eingeschaltet ist: Die Funktionen wählen Sie selbst.**',
    quickAnswerTop: {
      de: {
        question: 'Schützt APPFL die Daten ohne weitere Einstellungen?',
        answer: 'Nicht von allein. Die Beispieldatei [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) setzt `use_dp: False` und `use_ssl: False`, und laut [Communicator-Anleitung](https://appfl.ai/en/latest/users/communicator.html) sind SSL und Authenticator standardmäßig aus.',
        bullets: [
          'Die Trainingsdaten bleiben am jeweiligen Standort; ausgetauscht werden Modell-Updates.',
          'Derselbe Code läuft in einem Prozess, über MPI, gRPC, Globus Compute oder Ray.',
          'Der Quellcode steht unter der MIT-Lizenz.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist APPFL?',
        anchor: 'what-is-appfl',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Betriebsarten',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenschutz- und Sicherheitseinstellungen',
        anchor: 'data-and-security',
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
            text: 'APPFL ist ein quelloffenes Framework, mit dem mehrere Standorte ein Modell trainieren, ohne ihre Daten weiterzugeben.',
          },
          {
            type: 'plain-terms',
            text: 'Mehrere Rechner oder Einrichtungen lernen jeweils aus ihren eigenen Daten, und ein Server führt das Gelernte zusammen.',
          },
        ],
        items: [
          'Pflege: Version 1.12.0 erschien am 23. Oktober 2026, die letzte übernommene Änderung stammt vom 16. Dezember 2026; eine Veraltet-Warnung ist nicht nötig.',
          'Herkunft: entwickelt am Argonne National Laboratory, gefördert vom US-Energieministerium.',
          'Installation: `pip install appfl`, laut Projektseite ab Python 3.8.',
          'Einordnung: ein Code-Framework mit YAML-Konfiguration, keine Desktop-App.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind die offizielle Dokumentation und das Repository, geprüft am 25. Dezember 2026. PromptQuorum hat APPFL nicht ausgeführt; Genauigkeit, Tempo und Schutzwirkung sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie APPFL installieren',
        content: '**Prüfen Sie vor einem echten Einsatz den Umfang der Abhängigkeiten und die Sicherheitseinstellungen.**',
        items: [
          'Was die Installationszeile nicht zeigt: Laut [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py) zieht schon das minimale `pip install appfl` PyTorch, Ray, Weights & Biases, boto3, Globus-SDKs, Opacus und ProxyStore nach.',
          'Mögliche Änderung: [Issue #489](https://github.com/APPFL/APPFL/issues/489) vom 15. Dezember 2026 schlägt Python 3.11 oder neuer vor, mit einem Legacy-Zweig für 3.8 bis 3.10. Es ist eine Diskussionsvorlage, noch kein Beschluss.',
          'Vorsicht: Version 1.12.0 bringt einen Polling-Modus; laut [Changelog](https://appfl.ai/en/latest/changelog/index.html) können sich ältere Clients nicht mit einem Server in diesem Modus verbinden.',
          'Alternativen: Dürfen alle Daten auf einem Rechner liegen, sind Fine-Tuning-Werkzeuge wie [LLaMA-Factory](/de/power-local-llm/llama-factory-review), [Unsloth](/de/power-local-llm/unsloth-review) oder [Kiln](/de/power-local-llm/kiln-review) der einfachere Weg.',
          'Was diese Seite ergänzt: die Beispielwerte und die tatsächliche Abhängigkeitsliste an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'Was ist APPFL?',
        content: [
          '**Mit APPFL entwerfen Sie föderiertes Lernen auf dem Laptop, simulieren es auf einem Cluster und betreiben es danach über echte Einrichtungen hinweg.** Das Projekt beschreibt sechs austauschbare Bausteine: Aggregator, Scheduler, Trainer, Privacy, Communicator und Compressor.',
          'Die Dokumentation nennt Verfahren wie FedAvg, FedAdam, FedAsync, FedBuff und FedCompass sowie verlustbehaftete Kompressoren (SZ2, SZ3, SZx, ZFP), die Modell-Updates verkleinern.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Bezugsquelle',
        content: [
          '**APPFL wird per pip oder aus dem Quellcode installiert; einen grafischen Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mit Beispielen',
            'So erhalten Sie es': '`pip install "appfl[examples]"`',
          },
          {
            Option: 'Mit MPI-Simulation',
            'So erhalten Sie es': '`pip install "appfl[mpi,examples]"`',
          },
          {
            Option: 'Aus dem Quellcode',
            'So erhalten Sie es': '`git clone https://github.com/APPFL/APPFL.git`, dann `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            Option: 'Gehostete Web-App (separat)',
            'So erhalten Sie es': '[APPFLx-Anleitung](https://appfl.ai/en/latest/tutorials/appflx/index.html): Anmeldung über Globus',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[appfl.ai](https://appfl.ai)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[APPFL/APPFL](https://github.com/APPFL/APPFL), MIT-Lizenz',
          },
        ],
        note: 'Die Installationsseite empfiehlt eine neue conda-Umgebung; für CUDA muss PyTorch gegebenenfalls von Hand aktualisiert werden.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Betriebsarten',
        content: [
          '**Server- und Client-Agenten bleiben gleich; wer den Communicator wechselt, macht aus der Simulation einen Verbund.**',
        ],
        columns: [
          'Thema',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Thema: 'Seriell',
            'Was die Quellen sagen': 'Alle Clients in einem Prozess, zum Debuggen',
          },
          {
            Thema: 'MPI',
            'Was die Quellen sagen': 'Ein Prozess je Client oder Client-Gruppe, auf Workstation oder HPC-Cluster',
          },
          {
            Thema: 'gRPC',
            'Was die Quellen sagen': 'Training über Standorte hinweg im Netzwerk',
          },
          {
            Thema: 'Globus Compute',
            'Was die Quellen sagen': 'Clients laufen auf Globus-Compute-Endpunkten',
          },
          {
            Thema: 'Ray',
            'Was die Quellen sagen': 'Clients laufen auf Cloud-Rechnern',
          },
          {
            Thema: 'Hardware',
            'Was die Quellen sagen': 'Kein Mindestwert für RAM oder GPU angegeben',
          },
        ],
        note: 'Der Bedarf hängt vom Modell ab, das Sie trainieren.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Datenschutz- und Sicherheitseinstellungen',
        content: [
          '**APPFL bietet Differential Privacy, sichere Aggregation, SSL und Client-Authentifizierung, und jede Funktion muss in der Konfiguration gewählt werden.** Laut Communicator-Anleitung setzt der Authenticator eingeschaltetes SSL voraus.',
          'Das Repository enthält auch eigene Beispieldateien für Differential Privacy mit Opacus und für sichere Aggregation. Auch Protokollierung mit Weights & Biases oder MLflow ist möglich. Wer einen externen Dienst einschaltet, sollte vorher festlegen, welche Laufdaten dorthin gehen dürfen. Die [Sicherheitsrichtlinie](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md) nennt Sicherheitsfixes nur für die neueste Version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Föderiertes Lernen begrenzt, wohin Rohdaten gelangen. Es belegt allein nicht, dass Modell-Updates nichts preisgeben, und der Einsatz von APPFL macht ein Projekt nicht DSGVO-konform. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Forschungsgruppen**, die Verfahren des föderierten Lernens in einem Framework vergleichen wollen.',
          '**HPC-Nutzer**, die viele Clients simulieren möchten, bevor echte Standorte dazukommen.',
          '**Einrichtungen** mit Fachpersonal für Zertifikate, Authentifizierung und Datenschutzparameter.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Schutzwirkung.** PromptQuorum fand kein unabhängiges Sicherheitsaudit und hat keine Schutzfunktion getestet.',
          '**Leistung.** Angaben zu Genauigkeit oder Tempo wurden hier nicht nachvollzogen.',
          '**Hardwarebedarf.** Die Dokumentation nennt kein Minimum.',
          '**Windows und macOS.** Laut Installationsseite gelten die Schritte für jedes Betriebssystem; ausprobiert wurde das nicht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Tool',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[LLaMA-Factory](/de/power-local-llm/llama-factory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Fine-Tuning offener LLMs per Weboberfläche oder Kommandozeile; kein Verbundwerkzeug',
          },
          {
            Tool: '[Unsloth](/de/power-local-llm/unsloth-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Kern Apache-2.0, Studio AGPL-3.0',
            'Wichtigster Unterschied': 'Lokales Fine-Tuning von LLMs und weiteren Modellen',
          },
          {
            Tool: '[Kiln](/de/power-local-llm/kiln-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Bibliothek MIT, Desktop-EULA',
            'Wichtigster Unterschied': 'Desktop-App für Evals, synthetische Daten und Fine-Tuning',
          },
        ],
        note: 'Keines davon ersetzt föderiertes Training; sie passen, wenn die Daten zusammengeführt werden dürfen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich APPFL auf einem einzelnen Rechner ausprobieren?',
            a: 'Ja. Der Schnellstart auf der Projektseite führt eine serielle Simulation mit fünf Clients am MNIST-Beispiel aus.',
          },
          {
            q: 'Eignet sich APPFL für große Sprachmodelle?',
            a: 'Die Publikationsliste nennt Arbeiten zu großen Modellen, etwa föderiertes Pruning (FedSpaLLM). Modell und Trainingscode bringen Sie selbst mit; prüfen Sie, ob Ihr Fall abgedeckt ist.',
          },
          {
            q: 'Ist APPFLx dasselbe wie APPFL?',
            a: 'Nein. APPFLx ist ein Webdienst auf Basis des Frameworks; laut Anleitung melden Sie sich mit einem Globus- oder Organisationskonto an.',
          },
          {
            q: 'Wo stelle ich Fragen?',
            a: 'Die Dokumentation verweist auf GitHub, einen [Discord-Server](https://discord.gg/bBW56EYGUS) und einen YouTube-Kanal.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'APPFL ist ein ernst zu nehmendes Forschungsframework mit aktivem Repository und freizügiger Lizenz, gemacht für Menschen, die bereits ML-Code schreiben. Für Einsteiger liegt die Falle im Abstand zwischen Name und Beispielwerten: Datenschutz- und Transportschutz schalten Sie selbst ein. Für föderierte Experimente ist es eine passende Wahl; dürfen die Daten an einem Ort liegen, genügt ein gewöhnliches Fine-Tuning-Werkzeug.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): Überblick, Schnellstart, Installation und Publikationen, geprüft am 25. Dezember 2026.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README, Lizenz und Releases, geprüft am 25. Dezember 2026.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): Beispielwerte, geprüft am 25. Dezember 2026.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): Standardwerte für SSL und Authenticator, geprüft am 25. Dezember 2026.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): Abhängigkeiten und Python-Anforderung, geprüft am 25. Dezember 2026.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): Version 1.12.0, geprüft am 25. Dezember 2026.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): Vorschlag zu unterstützten Python-Versionen, geprüft am 25. Dezember 2026.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): gehostete Web-App und Anmeldung, geprüft am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LLaMA-Factory im Test der Quellen](/de/power-local-llm/llama-factory-review): Fine-Tuning offener Modelle per Web und Kommandozeile.',
          '[Unsloth im Test der Quellen](/de/power-local-llm/unsloth-review): lokales Fine-Tuning von LLMs und weiteren Modellen.',
          '[Kiln im Test der Quellen](/de/power-local-llm/kiln-review): Evals, synthetische Daten und Fine-Tuning als Desktop-App.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Overview & Reference',
    title: 'APPFL : DP et SSL désactivés dans l’exemple de base',
    seoTitle: 'APPFL : DP et SSL désactivés dans l’exemple de base',
    intro: '[APPFL](https://appfl.ai) (Advanced Privacy-Preserving Federated Learning) est un framework Python open source du laboratoire national d’Argonne. Il entraîne un modèle commun entre plusieurs détenteurs de données sans les regrouper. Cet avis s’appuie sur la documentation et le dépôt, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé APPFL.',
    metaDescription: 'APPFL est un framework open source d’apprentissage fédéré né à Argonne. L’exemple FedAvg de base désactive DP et SSL, et pip installe beaucoup de paquets.',
    twitterDescription: 'APPFL : ce que fait ce framework d’apprentissage fédéré, les protections désactivées dans l’exemple et ce que pip installe.',
    audience: 'Chercheurs et ingénieurs qui veulent savoir ce qu’exige APPFL, quelles protections sont optionnelles et s’il convient à leur projet.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis appfl',
    targetKeywords: [
      'avis appfl',
      'appfl apprentissage fédéré',
      'appfl confidentialité différentielle',
      'installer appfl',
      'appfl argonne',
      'framework apprentissage fédéré',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL est un framework gratuit d’apprentissage fédéré destiné à ceux qui programment en Python.** **« Privacy-preserving » ne veut pas dire activé : vous choisissez vous-même les protections.**',
    quickAnswerTop: {
      fr: {
        question: 'APPFL protège-t-il les données sans réglage ?',
        answer: 'Pas de lui-même. Le fichier d’exemple [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) fixe `use_dp: False` et `use_ssl: False`, et le [guide du communicator](https://appfl.ai/en/latest/users/communicator.html) indique que SSL et l’authentificateur sont désactivés par défaut.',
        bullets: [
          'Les données d’entraînement restent sur chaque site ; seules les mises à jour du modèle circulent.',
          'Le même code couvre un seul processus, MPI, gRPC, Globus Compute et Ray.',
          'Le code est publié sous licence MIT.',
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
        label: 'Qu’est-ce que APPFL ?',
        anchor: 'what-is-appfl',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Modes d’exécution',
        anchor: 'how-it-works',
      },
      {
        label: 'Réglages de confidentialité et de sécurité',
        anchor: 'data-and-security',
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
        label: 'Alternatives et concurrents',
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
            text: 'APPFL est un framework open source pour entraîner un modèle partagé entre des sites dont les données ne bougent pas.',
          },
          {
            type: 'plain-terms',
            text: 'Plusieurs machines ou établissements apprennent chacun sur leurs données, puis un serveur combine les résultats.',
          },
        ],
        items: [
          'Maintenance : la version 1.12.0 date du 23 octobre 2026 et le dernier changement intégré du 16 décembre 2026 ; aucun avertissement d’abandon ne s’impose.',
          'Origine : développé au laboratoire national d’Argonne avec un financement du Département de l’Énergie des États-Unis.',
          'Installation : `pip install appfl`, à partir de Python 3.8 selon le site du projet.',
          'Nature : un framework configuré en YAML, pas une application de bureau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sources : documentation officielle et dépôt, consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté APPFL ; précision, vitesse et niveau de protection ne sont pas évalués.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer APPFL',
        content: '**Vérifiez le poids des dépendances et les réglages de sécurité avant tout déploiement réel.**',
        items: [
          'Ce que la ligne d’installation ne montre pas : d’après [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py), même `pip install appfl` entraîne PyTorch, Ray, Weights & Biases, boto3, les SDK Globus, Opacus et ProxyStore.',
          'Changement possible : le [ticket #489](https://github.com/APPFL/APPFL/issues/489) du 15 décembre 2026 propose Python 3.11 minimum, avec une branche héritée pour 3.8 à 3.10. C’est une demande d’avis, pas une décision.',
          'Prudence : la version 1.12.0 ajoute un mode polling et, selon le [journal des versions](https://appfl.ai/en/latest/changelog/index.html), les clients plus anciens ne peuvent pas rejoindre un serveur dans ce mode.',
          'Alternatives : si toutes les données peuvent tenir sur une machine, des outils de fine-tuning comme [LLaMA-Factory](/fr/power-local-llm/llama-factory-review), [Unsloth](/fr/power-local-llm/unsloth-review) ou [Kiln](/fr/power-local-llm/kiln-review) sont plus simples.',
          'Ce que cette page ajoute : les valeurs d’exemple et la vraie liste des dépendances au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'Qu’est-ce que APPFL ?',
        content: [
          '**APPFL permet de prototyper l’apprentissage fédéré sur un portable, de le simuler sur un cluster puis de l’exécuter entre de vrais établissements.** Le projet décrit six briques interchangeables : agrégateur, ordonnanceur, entraîneur, confidentialité, communication et compression.',
          'La documentation cite FedAvg, FedAdam, FedAsync, FedBuff et FedCompass, ainsi que des compresseurs avec perte (SZ2, SZ3, SZx, ZFP) qui réduisent les mises à jour.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Où l’obtenir',
        content: [
          '**APPFL s’installe avec pip ou depuis les sources ; il n’existe pas d’installateur graphique.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Avec les exemples',
            'Comment l’obtenir': '`pip install "appfl[examples]"`',
          },
          {
            Option: 'Avec simulation MPI',
            'Comment l’obtenir': '`pip install "appfl[mpi,examples]"`',
          },
          {
            Option: 'Depuis les sources',
            'Comment l’obtenir': '`git clone https://github.com/APPFL/APPFL.git`, puis `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            Option: 'Application web hébergée (distincte)',
            'Comment l’obtenir': '[Tutoriel APPFLx](https://appfl.ai/en/latest/tutorials/appflx/index.html) : connexion via Globus',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[appfl.ai](https://appfl.ai)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[APPFL/APPFL](https://github.com/APPFL/APPFL), licence MIT',
          },
        ],
        note: 'La page d’installation conseille un environnement conda neuf et prévient que PyTorch peut devoir être mis à jour à la main pour CUDA.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Modes d’exécution',
        content: [
          '**Les agents serveur et client restent identiques ; changer de communicator fait passer de la simulation au déploiement.**',
        ],
        columns: [
          'Sujet',
          'Ce que disent les sources',
        ],
        rows: [
          {
            Sujet: 'Série',
            'Ce que disent les sources': 'Tous les clients dans un processus, pour déboguer',
          },
          {
            Sujet: 'MPI',
            'Ce que disent les sources': 'Un processus par client ou lot de clients, sur station ou cluster HPC',
          },
          {
            Sujet: 'gRPC',
            'Ce que disent les sources': 'Entraînement entre sites par le réseau',
          },
          {
            Sujet: 'Globus Compute',
            'Ce que disent les sources': 'Clients exécutés sur des points de terminaison Globus Compute',
          },
          {
            Sujet: 'Ray',
            'Ce que disent les sources': 'Clients exécutés sur des machines cloud',
          },
          {
            Sujet: 'Matériel',
            'Ce que disent les sources': 'Aucun minimum de RAM ou de GPU n’est indiqué',
          },
        ],
        note: 'Le besoin dépend du modèle que vous entraînez.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Réglages de confidentialité et de sécurité',
        content: [
          '**APPFL propose la confidentialité différentielle, l’agrégation sécurisée, SSL et l’authentification des clients, et chaque fonction se choisit dans la configuration.** D’après le guide, l’authentificateur exige SSL.',
          'Le dépôt contient aussi des fichiers d’exemple distincts pour la confidentialité différentielle avec Opacus et pour l’agrégation sécurisée. La journalisation vers Weights & Biases ou MLflow est aussi possible. Avant d’activer un service externe, décidez quelles données d’exécution peuvent y aller. La [politique de sécurité](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md) ne prévoit de correctifs que pour la dernière version.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L’apprentissage fédéré limite la circulation des données brutes. Il ne prouve pas à lui seul que les mises à jour ne révèlent rien, et utiliser APPFL ne rend pas un projet conforme au RGPD. Ceci ne constitue pas un conseil juridique.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Équipes de recherche** qui veulent comparer des algorithmes fédérés dans un même framework.',
          '**Utilisateurs HPC** qui doivent simuler de nombreux clients avant d’impliquer des sites réels.',
          '**Établissements** disposant d’ingénieurs capables de gérer certificats, authentification et paramètres de confidentialité.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Niveau de protection.** PromptQuorum n’a trouvé aucun audit de sécurité indépendant et n’a testé aucune protection.',
          '**Performances.** Aucun chiffre de précision ou de vitesse n’a été reproduit.',
          '**Matériel.** La documentation ne fixe pas de minimum.',
          '**Windows et macOS.** La page d’installation dit que les étapes valent pour tout système ; cela n’a pas été essayé.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Fine-tuning de LLM ouverts par interface web ou ligne de commande ; pas un outil de fédération',
          },
          {
            Outil: '[Unsloth](/fr/power-local-llm/unsloth-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / cœur Apache-2.0, Studio AGPL-3.0',
            'Différence principale': 'Fine-tuning local de LLM et d’autres modèles',
          },
          {
            Outil: '[Kiln](/fr/power-local-llm/kiln-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / bibliothèque MIT, CLUF pour le bureau',
            'Différence principale': 'Application de bureau pour évals, données synthétiques et fine-tuning',
          },
        ],
        note: 'Aucun ne remplace l’entraînement fédéré ; ils conviennent quand les données peuvent être réunies.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je essayer APPFL sur une seule machine ?',
            a: 'Oui. Le démarrage rapide du site lance une simulation en série avec cinq clients sur l’exemple MNIST.',
          },
          {
            q: 'APPFL convient-il aux grands modèles de langage ?',
            a: 'La page des publications cite des travaux sur de grands modèles, dont l’élagage fédéré (FedSpaLLM). Vous fournissez le modèle et le code d’entraînement : vérifiez que votre cas est couvert.',
          },
          {
            q: 'APPFLx et APPFL, est-ce la même chose ?',
            a: 'Non. APPFLx est un service web construit sur le framework ; son tutoriel prévoit une connexion avec un compte Globus ou d’établissement.',
          },
          {
            q: 'Où poser une question ?',
            a: 'La documentation renvoie vers GitHub, un [serveur Discord](https://discord.gg/bBW56EYGUS) et une chaîne YouTube.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'APPFL est un framework de recherche solide, au dépôt actif et à la licence permissive, pensé pour ceux qui écrivent déjà du code d’apprentissage automatique. Le piège pour un débutant tient à l’écart entre le nom et les valeurs d’exemple : confidentialité et chiffrement restent à activer. Choisissez-le pour des expériences fédérées ; si les données peuvent être réunies, un outil de fine-tuning classique suffit.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): présentation, démarrage rapide, installation et publications, consulté le 25 décembre 2026.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README, licence et versions, consulté le 25 décembre 2026.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): valeurs d’exemple, consulté le 25 décembre 2026.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): valeurs par défaut de SSL et de l’authentificateur, consulté le 25 décembre 2026.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): dépendances et version de Python, consulté le 25 décembre 2026.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): version 1.12.0, consulté le 25 décembre 2026.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): proposition sur les versions de Python, consulté le 25 décembre 2026.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): application web hébergée et connexion, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur LLaMA-Factory](/fr/power-local-llm/llama-factory-review): fine-tuning de modèles ouverts par le web ou le terminal.',
          '[Avis sur Unsloth](/fr/power-local-llm/unsloth-review): fine-tuning local de LLM et d’autres modèles.',
          '[Avis sur Kiln](/fr/power-local-llm/kiln-review): évals, données synthétiques et fine-tuning dans une application de bureau.',
          '[Annuaire des logiciels LLM locaux](/fr/directory): le catalogue complet des outils d’IA locale.',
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
    theme: 'Overview & Reference',
    title: 'APPFL: DP y SSL vienen apagados en el ejemplo básico',
    seoTitle: 'APPFL: DP y SSL vienen apagados en el ejemplo básico',
    intro: '[APPFL](https://appfl.ai) (Advanced Privacy-Preserving Federated Learning) es un framework de Python de código abierto del Laboratorio Nacional Argonne. Entrena un modelo común entre varios titulares de datos sin juntarlos. Este análisis se basa en la documentación y el repositorio, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado APPFL.',
    metaDescription: 'APPFL es un framework de código abierto para aprendizaje federado, creado en Argonne. Su ejemplo básico no activa DP ni SSL y pip instala mucho.',
    twitterDescription: 'APPFL: qué hace este framework de aprendizaje federado, qué protecciones vienen apagadas en el ejemplo y qué instala pip.',
    audience: 'Investigadores e ingenieros que quieren saber qué exige APPFL, qué protecciones son opcionales y si encaja en su proyecto.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl análisis',
    targetKeywords: [
      'appfl análisis',
      'appfl aprendizaje federado',
      'appfl privacidad diferencial',
      'instalar appfl',
      'appfl argonne',
      'framework de aprendizaje federado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL es un framework gratuito de aprendizaje federado para quien programa en Python.** **«Privacy-preserving» no significa que esté activado: las protecciones las eliges tú.**',
    quickAnswerTop: {
      es: {
        question: '¿APPFL protege los datos sin configurar nada?',
        answer: 'No por sí solo. El archivo de ejemplo [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) fija `use_dp: False` y `use_ssl: False`, y la [guía del communicator](https://appfl.ai/en/latest/users/communicator.html) indica que SSL y el autenticador están desactivados por defecto.',
        bullets: [
          'Los datos de entrenamiento se quedan en cada sede; viajan las actualizaciones del modelo.',
          'El mismo código funciona en un proceso, con MPI, gRPC, Globus Compute o Ray.',
          'El código se publica con licencia MIT.',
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
        label: '¿Qué es APPFL?',
        anchor: 'what-is-appfl',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Cómo se ejecuta',
        anchor: 'how-it-works',
      },
      {
        label: 'Ajustes de privacidad y seguridad',
        anchor: 'data-and-security',
      },
      {
        label: 'A quién le sirve',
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
            text: 'APPFL es un framework de código abierto para entrenar un modelo compartido entre sedes cuyos datos no se mueven.',
          },
          {
            type: 'plain-terms',
            text: 'Varios equipos o instituciones aprenden cada uno con sus datos y un servidor combina lo aprendido.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.12.0 es del 23 de octubre de 2026 y el último cambio incorporado del 16 de diciembre de 2026, así que no procede aviso de proyecto abandonado.',
          'Origen: desarrollado en el Laboratorio Nacional Argonne con financiación del Departamento de Energía de EE. UU.',
          'Instalación: `pip install appfl`, con Python 3.8 o posterior según la web del proyecto.',
          'Alcance: un framework que se configura en YAML, no una aplicación de escritorio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación oficial y el repositorio, consultados el 25 de diciembre de 2026. PromptQuorum no ha ejecutado APPFL, así que no evalúa precisión, velocidad ni nivel de protección.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar APPFL',
        content: '**Revisa el peso de las dependencias y los ajustes de seguridad antes de planear un despliegue real.**',
        items: [
          'Lo que la línea de instalación no muestra: según [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py), incluso `pip install appfl` arrastra PyTorch, Ray, Weights & Biases, boto3, los SDK de Globus, Opacus y ProxyStore.',
          'Posible cambio: la [incidencia #489](https://github.com/APPFL/APPFL/issues/489) del 15 de diciembre de 2026 propone exigir Python 3.11 o posterior, con una rama heredada para 3.8 a 3.10. Es una consulta, no una decisión.',
          'Cuidado: la versión 1.12.0 añade un modo de sondeo y, según el [registro de cambios](https://appfl.ai/en/latest/changelog/index.html), los clientes anteriores no pueden conectarse a un servidor en ese modo.',
          'Alternativas: si todos los datos pueden estar en un equipo, herramientas de ajuste fino como [LLaMA-Factory](/es/power-local-llm/llama-factory-review), [Unsloth](/es/power-local-llm/unsloth-review) o [Kiln](/es/power-local-llm/kiln-review) son más sencillas.',
          'Lo que aporta esta página: los valores de ejemplo y la lista real de dependencias en un solo sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-appfl',
        title: '¿Qué es APPFL?',
        content: [
          '**APPFL permite crear prototipos de aprendizaje federado en un portátil, simularlos en un clúster y ejecutarlos después entre instituciones reales.** El proyecto describe seis piezas intercambiables: agregador, planificador, entrenador, privacidad, comunicador y compresor.',
          'La documentación cita FedAvg, FedAdam, FedAsync, FedBuff y FedCompass, además de compresores con pérdida (SZ2, SZ3, SZx, ZFP) que reducen las actualizaciones.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Cómo conseguirlo',
        content: [
          '**APPFL se instala con pip o desde el código fuente; no hay instalador gráfico.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Con ejemplos',
            'Cómo conseguirlo': '`pip install "appfl[examples]"`',
          },
          {
            Opción: 'Con simulación MPI',
            'Cómo conseguirlo': '`pip install "appfl[mpi,examples]"`',
          },
          {
            Opción: 'Desde el código',
            'Cómo conseguirlo': '`git clone https://github.com/APPFL/APPFL.git` y luego `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            Opción: 'Aplicación web alojada (aparte)',
            'Cómo conseguirlo': '[Tutorial de APPFLx](https://appfl.ai/en/latest/tutorials/appflx/index.html): acceso con Globus',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[appfl.ai](https://appfl.ai)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[APPFL/APPFL](https://github.com/APPFL/APPFL), licencia MIT',
          },
        ],
        note: 'La página de instalación recomienda un entorno conda nuevo y avisa de que para CUDA puede hacer falta actualizar PyTorch a mano.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Cómo se ejecuta',
        content: [
          '**Los agentes de servidor y cliente no cambian; al cambiar el comunicador se pasa de la simulación al despliegue.**',
        ],
        columns: [
          'Tema',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Tema: 'Serie',
            'Lo que dicen las fuentes': 'Todos los clientes en un proceso, para depurar',
          },
          {
            Tema: 'MPI',
            'Lo que dicen las fuentes': 'Un proceso por cliente o grupo de clientes, en estación de trabajo o clúster HPC',
          },
          {
            Tema: 'gRPC',
            'Lo que dicen las fuentes': 'Entrenamiento entre sedes por la red',
          },
          {
            Tema: 'Globus Compute',
            'Lo que dicen las fuentes': 'Clientes en endpoints de Globus Compute',
          },
          {
            Tema: 'Ray',
            'Lo que dicen las fuentes': 'Clientes en máquinas en la nube',
          },
          {
            Tema: 'Hardware',
            'Lo que dicen las fuentes': 'No se indica un mínimo de RAM ni de GPU',
          },
        ],
        note: 'Lo que necesites depende del modelo que entrenes.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Ajustes de privacidad y seguridad',
        content: [
          '**APPFL ofrece privacidad diferencial, agregación segura, SSL y autenticación de clientes, y cada función hay que elegirla en la configuración.** Según la guía, el autenticador exige SSL activado.',
          'El repositorio incluye además archivos de ejemplo propios para privacidad diferencial con Opacus y para agregación segura. También se puede registrar en Weights & Biases o MLflow. Antes de activar un servicio externo, decide qué datos de ejecución pueden salir. La [política de seguridad](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md) solo ofrece parches para la última versión.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El aprendizaje federado limita adónde van los datos en bruto. Por sí solo no demuestra que las actualizaciones no revelen nada, y usar APPFL no hace que un proyecto cumpla el RGPD. Esto no es asesoramiento legal.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le sirve',
        items: [
          '**Grupos de investigación** que quieren comparar algoritmos federados en un mismo framework.',
          '**Usuarios de HPC** que necesitan simular muchos clientes antes de implicar sedes reales.',
          '**Instituciones** con ingenieros capaces de gestionar certificados, autenticación y parámetros de privacidad.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Nivel de protección.** PromptQuorum no encontró una auditoría de seguridad independiente ni probó ninguna protección.',
          '**Rendimiento.** No se ha reproducido ninguna cifra de precisión o velocidad.',
          '**Hardware.** La documentación no fija un mínimo.',
          '**Windows y macOS.** La página de instalación dice que los pasos valen para cualquier sistema; no se ha comprobado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[LLaMA-Factory](/es/power-local-llm/llama-factory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Ajuste fino de LLM abiertos desde web o terminal; no es una herramienta federada',
          },
          {
            Herramienta: '[Unsloth](/es/power-local-llm/unsloth-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / núcleo Apache-2.0, Studio AGPL-3.0',
            'Diferencia principal': 'Ajuste fino local de LLM y otros modelos',
          },
          {
            Herramienta: '[Kiln](/es/power-local-llm/kiln-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / biblioteca MIT, EULA de escritorio',
            'Diferencia principal': 'App de escritorio para evaluaciones, datos sintéticos y ajuste fino',
          },
        ],
        note: 'Ninguna sustituye el entrenamiento federado; sirven cuando los datos se pueden reunir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo probar APPFL en un solo ordenador?',
            a: 'Sí. La guía rápida de la web ejecuta una simulación en serie con cinco clientes sobre el ejemplo MNIST.',
          },
          {
            q: '¿Sirve APPFL para grandes modelos de lenguaje?',
            a: 'La página de publicaciones recoge trabajos con modelos grandes, como la poda federada (FedSpaLLM). Tú aportas el modelo y el código de entrenamiento, así que comprueba que tu caso esté cubierto.',
          },
          {
            q: '¿APPFLx es lo mismo que APPFL?',
            a: 'No. APPFLx es un servicio web construido sobre el framework; su tutorial describe el acceso con una cuenta de Globus o de tu organización.',
          },
          {
            q: '¿Dónde pregunto?',
            a: 'La documentación remite a GitHub, a un [servidor de Discord](https://discord.gg/bBW56EYGUS) y a un canal de YouTube.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'APPFL es un framework de investigación serio, con repositorio activo y licencia permisiva, pensado para quien ya escribe código de aprendizaje automático. El punto débil para un recién llegado es la distancia entre el nombre y los valores de ejemplo: la privacidad y el cifrado los activas tú. Elígelo para experimentos federados; si los datos pueden estar juntos, basta una herramienta de ajuste fino corriente.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): visión general, guía rápida, instalación y publicaciones, consultado el 25 de diciembre de 2026.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README, licencia y versiones, consultado el 25 de diciembre de 2026.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): valores de ejemplo, consultado el 25 de diciembre de 2026.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): valores por defecto de SSL y autenticador, consultado el 25 de diciembre de 2026.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): dependencias y versión de Python, consultado el 25 de diciembre de 2026.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): versión 1.12.0, consultado el 25 de diciembre de 2026.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): propuesta sobre versiones de Python, consultado el 25 de diciembre de 2026.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): aplicación web alojada y acceso, consultado el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LLaMA-Factory](/es/power-local-llm/llama-factory-review): ajuste fino de modelos abiertos por web o terminal.',
          '[Análisis de Unsloth](/es/power-local-llm/unsloth-review): ajuste fino local de LLM y otros modelos.',
          '[Análisis de Kiln](/es/power-local-llm/kiln-review): evaluaciones, datos sintéticos y ajuste fino en una app de escritorio.',
          '[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    theme: 'Overview & Reference',
    title: 'APPFL: DP e SSL vêm desligados no exemplo básico',
    seoTitle: 'APPFL: DP e SSL vêm desligados no exemplo básico',
    intro: 'O [APPFL](https://appfl.ai) (Advanced Privacy-Preserving Federated Learning) é um framework Python de código aberto do Laboratório Nacional de Argonne. Ele treina um modelo comum entre vários detentores de dados sem juntá-los. Esta análise se baseia na documentação e no repositório, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o APPFL.',
    metaDescription: 'O APPFL é um framework de código aberto para aprendizado federado, criado em Argonne. O exemplo básico não ativa DP nem SSL e o pip instala muito.',
    twitterDescription: 'APPFL: o que faz esse framework de aprendizado federado, quais proteções vêm desligadas no exemplo e o que o pip instala.',
    audience: 'Pesquisadores e engenheiros que querem saber o que o APPFL exige, quais proteções são opcionais e se ele serve ao seu projeto.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl análise',
    targetKeywords: [
      'appfl análise',
      'appfl aprendizado federado',
      'appfl privacidade diferencial',
      'instalar appfl',
      'appfl argonne',
      'framework de aprendizado federado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O APPFL é um framework gratuito de aprendizado federado para quem programa em Python.** **“Privacy-preserving” não quer dizer ligado: é você quem escolhe as proteções.**',
    quickAnswerTop: {
      pt: {
        question: 'O APPFL protege os dados sem configuração?',
        answer: 'Não sozinho. O arquivo de exemplo [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) define `use_dp: False` e `use_ssl: False`, e o [guia do communicator](https://appfl.ai/en/latest/users/communicator.html) informa que SSL e autenticador ficam desligados por padrão.',
        bullets: [
          'Os dados de treino ficam em cada local; o que circula são as atualizações do modelo.',
          'O mesmo código atende um único processo, MPI, gRPC, Globus Compute e Ray.',
          'O código é publicado sob a licença MIT.',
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
        label: 'O que é APPFL?',
        anchor: 'what-is-appfl',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Como ele roda',
        anchor: 'how-it-works',
      },
      {
        label: 'Ajustes de privacidade e segurança',
        anchor: 'data-and-security',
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
            text: 'O APPFL é um framework de código aberto para treinar um modelo compartilhado entre locais cujos dados não saem de onde estão.',
          },
          {
            type: 'plain-terms',
            text: 'Várias máquinas ou instituições aprendem cada uma com os próprios dados e um servidor combina o resultado.',
          },
        ],
        items: [
          'Manutenção: a versão 1.12.0 saiu em 23 de outubro de 2026 e a última alteração incorporada é de 16 de dezembro de 2026; não cabe aviso de projeto parado.',
          'Origem: desenvolvido no Laboratório Nacional de Argonne com financiamento do Departamento de Energia dos EUA.',
          'Instalação: `pip install appfl`, com Python 3.8 ou superior segundo o site do projeto.',
          'Escopo: um framework configurado em YAML, não um aplicativo de desktop.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado na documentação oficial e no repositório, consultados em 25 de dezembro de 2026. A PromptQuorum não executou o APPFL; precisão, velocidade e nível de proteção não foram avaliados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o APPFL',
        content: '**Confira o tamanho das dependências e os ajustes de segurança antes de planejar uma implantação real.**',
        items: [
          'O que a linha de instalação não mostra: segundo o [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py), até o `pip install appfl` puxa PyTorch, Ray, Weights & Biases, boto3, SDKs do Globus, Opacus e ProxyStore.',
          'Possível mudança: a [issue #489](https://github.com/APPFL/APPFL/issues/489), de 15 de dezembro de 2026, propõe exigir Python 3.11 ou superior, com uma linha legada para 3.8 a 3.10. É um pedido de opinião, não uma decisão.',
          'Cuidado: a versão 1.12.0 adiciona um modo de polling e, segundo o [changelog](https://appfl.ai/en/latest/changelog/index.html), clientes anteriores não conseguem se conectar a um servidor nesse modo.',
          'Alternativas: se todos os dados puderem ficar em uma máquina, ferramentas de fine-tuning como [LLaMA-Factory](/pt/power-local-llm/llama-factory-review), [Unsloth](/pt/power-local-llm/unsloth-review) ou [Kiln](/pt/power-local-llm/kiln-review) são mais simples.',
          'O que esta página acrescenta: os valores de exemplo e a lista real de dependências em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'O que é APPFL?',
        content: [
          '**Com o APPFL você faz o protótipo do aprendizado federado no notebook, simula em um cluster e depois executa entre instituições reais.** O projeto descreve seis peças trocáveis: agregador, escalonador, treinador, privacidade, comunicador e compressor.',
          'A documentação cita FedAvg, FedAdam, FedAsync, FedBuff e FedCompass, além de compressores com perda (SZ2, SZ3, SZx, ZFP) que reduzem as atualizações.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'Como obter',
        content: [
          '**O APPFL é instalado com pip ou a partir do código-fonte; não há instalador gráfico.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Com exemplos',
            'Como obter': '`pip install "appfl[examples]"`',
          },
          {
            Opção: 'Com simulação MPI',
            'Como obter': '`pip install "appfl[mpi,examples]"`',
          },
          {
            Opção: 'Pelo código-fonte',
            'Como obter': '`git clone https://github.com/APPFL/APPFL.git` e depois `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            Opção: 'Aplicativo web hospedado (separado)',
            'Como obter': '[Tutorial do APPFLx](https://appfl.ai/en/latest/tutorials/appflx/index.html): login pelo Globus',
          },
          {
            Opção: 'Site',
            'Como obter': '[appfl.ai](https://appfl.ai)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[APPFL/APPFL](https://github.com/APPFL/APPFL), licença MIT',
          },
        ],
        note: 'A página de instalação recomenda um ambiente conda novo e avisa que o PyTorch pode precisar de atualização manual para CUDA.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'Como ele roda',
        content: [
          '**Os agentes de servidor e cliente não mudam; trocar o comunicador leva da simulação à implantação.**',
        ],
        columns: [
          'Tema',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Tema: 'Serial',
            'O que dizem as fontes': 'Todos os clientes em um processo, para depurar',
          },
          {
            Tema: 'MPI',
            'O que dizem as fontes': 'Um processo por cliente ou lote de clientes, em estação ou cluster HPC',
          },
          {
            Tema: 'gRPC',
            'O que dizem as fontes': 'Treino entre locais pela rede',
          },
          {
            Tema: 'Globus Compute',
            'O que dizem as fontes': 'Clientes em endpoints do Globus Compute',
          },
          {
            Tema: 'Ray',
            'O que dizem as fontes': 'Clientes em máquinas na nuvem',
          },
          {
            Tema: 'Hardware',
            'O que dizem as fontes': 'Nenhum mínimo de RAM ou GPU é informado',
          },
        ],
        note: 'A necessidade depende do modelo que você treina.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'Ajustes de privacidade e segurança',
        content: [
          '**O APPFL oferece privacidade diferencial, agregação segura, SSL e autenticação de clientes, e cada recurso precisa ser escolhido na configuração.** Segundo o guia, o autenticador exige SSL ligado.',
          'O repositório também traz arquivos de exemplo próprios para privacidade diferencial com Opacus e para agregação segura. Também há registro em Weights & Biases ou MLflow. Antes de ligar um serviço externo, decida quais dados da execução podem sair. A [política de segurança](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md) só corrige a versão mais recente.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O aprendizado federado limita para onde vão os dados brutos. Sozinho, não prova que as atualizações nada revelam, e usar o APPFL não deixa um projeto em conformidade com a LGPD. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Grupos de pesquisa** que querem comparar algoritmos federados em um mesmo framework.',
          '**Usuários de HPC** que precisam simular muitos clientes antes de envolver locais reais.',
          '**Instituições** com engenheiros capazes de cuidar de certificados, autenticação e parâmetros de privacidade.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Nível de proteção.** A PromptQuorum não encontrou auditoria de segurança independente nem testou proteção alguma.',
          '**Desempenho.** Nenhum número de precisão ou velocidade foi reproduzido.',
          '**Hardware.** A documentação não define mínimo.',
          '**Windows e macOS.** A página de instalação diz que os passos valem para qualquer sistema; isso não foi testado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Fine-tuning de LLMs abertos por web ou terminal; não é ferramenta federada',
          },
          {
            Ferramenta: '[Unsloth](/pt/power-local-llm/unsloth-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / núcleo Apache-2.0, Studio AGPL-3.0',
            'Principal diferença': 'Fine-tuning local de LLMs e outros modelos',
          },
          {
            Ferramenta: '[Kiln](/pt/power-local-llm/kiln-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / biblioteca MIT, EULA no desktop',
            'Principal diferença': 'App de desktop para avaliações, dados sintéticos e fine-tuning',
          },
        ],
        note: 'Nenhuma substitui o treino federado; elas servem quando os dados podem ser reunidos.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Dá para testar o APPFL em um só computador?',
            a: 'Sim. O início rápido do site roda uma simulação serial com cinco clientes no exemplo MNIST.',
          },
          {
            q: 'O APPFL serve para grandes modelos de linguagem?',
            a: 'A página de publicações lista trabalhos com modelos grandes, como a poda federada (FedSpaLLM). Você fornece o modelo e o código de treino, então confira se o seu caso é coberto.',
          },
          {
            q: 'APPFLx é a mesma coisa que APPFL?',
            a: 'Não. O APPFLx é um serviço web construído sobre o framework; o tutorial descreve o login com conta Globus ou da sua organização.',
          },
          {
            q: 'Onde tiro dúvidas?',
            a: 'A documentação indica o GitHub, um [servidor no Discord](https://discord.gg/bBW56EYGUS) e um canal no YouTube.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O APPFL é um framework de pesquisa sério, com repositório ativo e licença permissiva, feito para quem já escreve código de aprendizado de máquina. A armadilha para iniciantes está na distância entre o nome e os valores de exemplo: privacidade e criptografia precisam ser ligadas por você. Escolha-o para experimentos federados; se os dados puderem ficar juntos, uma ferramenta comum de fine-tuning basta.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): visão geral, início rápido, instalação e publicações, consultado em 25 de dezembro de 2026.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README, licença e versões, consultado em 25 de dezembro de 2026.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): valores de exemplo, consultado em 25 de dezembro de 2026.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): padrões de SSL e autenticador, consultado em 25 de dezembro de 2026.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): dependências e versão do Python, consultado em 25 de dezembro de 2026.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): versão 1.12.0, consultado em 25 de dezembro de 2026.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): proposta sobre versões do Python, consultado em 25 de dezembro de 2026.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): aplicativo web hospedado e login, consultado em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do LLaMA-Factory](/pt/power-local-llm/llama-factory-review): fine-tuning de modelos abertos por web ou terminal.',
          '[Análise do Unsloth](/pt/power-local-llm/unsloth-review): fine-tuning local de LLMs e outros modelos.',
          '[Análise do Kiln](/pt/power-local-llm/kiln-review): avaliações, dados sintéticos e fine-tuning em um app de desktop.',
          '[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    theme: 'Overview & Reference',
    title: 'APPFL：基本サンプルではDPもSSLも無効のまま',
    seoTitle: 'APPFL：基本サンプルではDPもSSLも無効のまま',
    intro: '[APPFL](https://appfl.ai)（Advanced Privacy-Preserving Federated Learning）は、米アルゴンヌ国立研究所発のPython製オープンソースフレームワークです。複数のデータ保有者がデータを持ち寄らずに、共通のモデルを学習します。本記事は公式ドキュメントとリポジトリ（2026年12月25日確認）に基づきます。PromptQuorumはAPPFLをインストールもテストもしていません。',
    metaDescription: 'APPFLはアルゴンヌ国立研究所発のオープンソース連合学習フレームワークです。基本のFedAvgサンプルはDPとSSLが無効で、pipでは多くの依存が入ります。',
    twitterDescription: 'APPFLの概要、サンプル設定で無効になっている保護機能、pipで入る依存関係を解説します。',
    audience: 'APPFLに何が必要か、どの保護機能が任意か、自分の連合学習プロジェクトに合うかを知りたい研究者とエンジニア向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl レビュー',
    targetKeywords: [
      'appfl レビュー',
      'appfl 連合学習',
      'appfl 差分プライバシー',
      'appfl インストール',
      'appfl アルゴンヌ',
      '連合学習 フレームワーク',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFLは、Pythonを書ける人向けの無料の連合学習フレームワークです。** **「Privacy-Preserving」という名前でも保護が有効とは限りません。どの機能を使うかは自分で設定します。**',
    quickAnswerTop: {
      ja: {
        question: 'APPFLは設定なしでデータを保護しますか？',
        answer: '自動的には保護しません。サンプルの[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml)は`use_dp: False`と`use_ssl: False`で、[通信ガイド](https://appfl.ai/en/latest/users/communicator.html)でもSSLと認証機能は既定で無効です。',
        bullets: [
          '学習データは各拠点に残り、やり取りするのはモデルの更新です。',
          '同じコードが単一プロセス、MPI、gRPC、Globus Compute、Rayに対応します。',
          'コードはMITライセンスで公開されています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'APPFLとは',
        anchor: 'what-is-appfl',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '実行方式',
        anchor: 'how-it-works',
      },
      {
        label: 'プライバシーとセキュリティの設定',
        anchor: 'data-and-security',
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
        label: '代替ツールとの比較',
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
            text: 'APPFLは、データを移動させずに複数拠点で共有モデルを学習するためのオープンソースフレームワークです。',
          },
          {
            type: 'plain-terms',
            text: '複数のコンピューターや機関がそれぞれのデータで学習し、サーバーがその結果をまとめます。',
          },
        ],
        items: [
          '保守状況：バージョン1.12.0は2026年10月23日公開、直近の取り込みは2026年12月16日のため、更新停止の警告はありません。',
          '開発元：アルゴンヌ国立研究所。米国エネルギー省の支援を受けています。',
          'インストール：`pip install appfl`。公式サイトではPython 3.8以降が必要とされています。',
          '位置づけ：YAMLで設定するコードのフレームワークで、デスクトップアプリではありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式ドキュメントとリポジトリ（2026年12月25日確認）に基づきます。PromptQuorumはAPPFLを実行していないため、精度、速度、保護の強さは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'APPFLをインストールする前に',
        content: '**本番利用を考える前に、依存関係の大きさとセキュリティ設定を確認してください。**',
        items: [
          'インストールの1行では分からない点：[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py)によると、最小の`pip install appfl`でもPyTorch、Ray、Weights & Biases、boto3、Globus SDK、Opacus、ProxyStoreが入ります。',
          '変更の可能性：2026年12月15日の[issue #489](https://github.com/APPFL/APPFL/issues/489)は、Python 3.11以降への引き上げと3.8〜3.10向けの旧系統維持を提案しています。意見募集の段階で、決定ではありません。',
          '注意：1.12.0でポーリングモードが追加され、[変更履歴](https://appfl.ai/en/latest/changelog/index.html)によると旧版クライアントはこのモードのサーバーに接続できません。',
          '代替案：データを1台に集められるなら、[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)、[Unsloth](/ja/power-local-llm/unsloth-review)、[Kiln](/ja/power-local-llm/kiln-review)のようなファインチューニングツールのほうが簡単です。',
          'このページの付加情報：サンプルの既定値と実際の依存関係を1か所にまとめました。',
        ],
        note: '2026年12月25日に確認。日本語の文章データを扱う場合も、モデル、トークナイザー、学習コードは利用者が用意します。',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'APPFLとは',
        content: [
          '**APPFLでは、ノートPCで連合学習を試作し、クラスターでシミュレーションし、その後に実際の機関間で実行できます。** 公式は差し替え可能な6つの部品（アグリゲーター、スケジューラー、トレーナー、プライバシー、通信、圧縮）を説明しています。',
          'ドキュメントにはFedAvg、FedAdam、FedAsync、FedBuff、FedCompassなどの手法と、更新を小さくする非可逆圧縮（SZ2、SZ3、SZx、ZFP）が挙げられています。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '入手方法',
        content: [
          '**APPFLはpipまたはソースから導入します。グラフィカルなインストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'サンプル付き',
            '入手方法': '`pip install "appfl[examples]"`',
          },
          {
            '項目': 'MPIシミュレーション付き',
            '入手方法': '`pip install "appfl[mpi,examples]"`',
          },
          {
            '項目': 'ソースから',
            '入手方法': '`git clone https://github.com/APPFL/APPFL.git`の後に`pip install -e ".[dev,mpi,examples]"`',
          },
          {
            '項目': 'ホスト型Webアプリ（別サービス）',
            '入手方法': '[APPFLxのチュートリアル](https://appfl.ai/en/latest/tutorials/appflx/index.html)：Globusでサインイン',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[appfl.ai](https://appfl.ai)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[APPFL/APPFL](https://github.com/APPFL/APPFL)、MITライセンス',
          },
        ],
        note: 'インストールページは新しいconda環境を推奨し、CUDAを使う場合はPyTorchの手動更新が必要になることがあるとしています。',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '実行方式',
        content: [
          '**サーバーとクライアントのエージェントは同じままで、通信方式を変えるとシミュレーションから実運用に移れます。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'シリアル',
            '情報源の記載': '全クライアントを1プロセスで実行。デバッグ向き',
          },
          {
            '項目': 'MPI',
            '情報源の記載': 'クライアントまたはそのまとまりごとに1プロセス。ワークステーションやHPC',
          },
          {
            '項目': 'gRPC',
            '情報源の記載': 'ネットワーク越しの拠点間学習',
          },
          {
            '項目': 'Globus Compute',
            '情報源の記載': 'Globus Computeのエンドポイントで実行',
          },
          {
            '項目': 'Ray',
            '情報源の記載': 'クラウド上のマシンで実行',
          },
          {
            '項目': 'ハードウェア',
            '情報源の記載': 'RAMやGPUの最低要件の記載なし',
          },
        ],
        note: '必要な性能は学習するモデルによって決まります。',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'プライバシーとセキュリティの設定',
        content: [
          '**APPFLは差分プライバシー、セキュア集約、SSL、クライアント認証を備えますが、いずれも設定で選ぶ必要があります。** 通信ガイドによると、認証機能にはSSLの有効化が必要です。',
          'リポジトリには、Opacusによる差分プライバシー用とセキュア集約用の別のサンプルもあります。Weights & BiasesやMLflowへの記録も使えます。外部サービスを有効にする前に、どの実行データを送ってよいかを決めてください。[セキュリティポリシー](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md)では、修正対象は最新版のみです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '連合学習は生データの移動先を限定します。それだけでモデル更新から何も漏れないと証明されるわけではなく、APPFLの利用が法令順守を保証することもありません。法的助言ではありません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**研究グループ**：1つのフレームワークで連合学習の手法を比較したい場合。',
          '**HPC利用者**：実拠点の参加前に多数のクライアントをシミュレーションしたい場合。',
          '**機関**：証明書、認証、プライバシー設定を扱える技術者がいる場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**保護の強さ。** 独立したセキュリティ監査は見つからず、保護機能もテストしていません。',
          '**性能。** 精度や速度の数値は再現していません。',
          '**必要なハードウェア。** ドキュメントに最低要件はありません。',
          '**WindowsとmacOS。** インストール手順はOSを問わないと書かれていますが、試していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '代替ツールとの比較',
        columns: [
          'ツール',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料／Apache-2.0',
            '主な違い': 'Web UIやCLIでオープンLLMを微調整。連合学習用ではありません',
          },
          {
            'ツール': '[Unsloth](/ja/power-local-llm/unsloth-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料／本体Apache-2.0、StudioはAGPL-3.0',
            '主な違い': 'LLMなどのローカル微調整',
          },
          {
            'ツール': '[Kiln](/ja/power-local-llm/kiln-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': 'フリーミアム／ライブラリMIT、デスクトップはEULA',
            '主な違い': '評価、合成データ、微調整のデスクトップアプリ',
          },
        ],
        note: 'いずれも連合学習の代わりにはなりません。データを1か所に集められる場合に適しています。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '1台のパソコンで試せますか？',
            a: 'はい。公式サイトのクイックスタートは、MNISTの例で5クライアントのシリアルシミュレーションを実行します。',
          },
          {
            q: '大規模言語モデルにも使えますか？',
            a: '論文一覧には連合プルーニング（FedSpaLLM）など大きなモデルの研究があります。モデルと学習コードは自分で用意するため、用途が対象かを確認してください。',
          },
          {
            q: 'APPFLxはAPPFLと同じですか？',
            a: 'いいえ。APPFLxはこのフレームワーク上に作られたWebサービスで、GlobusまたはGlobusに対応する所属機関のアカウントでサインインします。',
          },
          {
            q: '質問はどこでできますか？',
            a: 'ドキュメントはGitHub、[Discordサーバー](https://discord.gg/bBW56EYGUS)、YouTubeチャンネルを案内しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'APPFLは活発なリポジトリと寛容なライセンスを持つ本格的な研究用フレームワークで、機械学習のコードを書ける人向けです。初心者がつまずきやすいのは名前とサンプル設定の差で、プライバシー保護と通信の暗号化は自分で有効にします。連合学習の実験には適していますが、データを集約できるなら通常の微調整ツールで十分です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): 概要、クイックスタート、インストール、論文一覧, 2026年12月25日に確認.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README、ライセンス、リリース, 2026年12月25日に確認.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): サンプルの値, 2026年12月25日に確認.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): SSLと認証の既定値, 2026年12月25日に確認.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): 依存関係とPythonの要件, 2026年12月25日に確認.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): バージョン1.12.0, 2026年12月25日に確認.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): 対応Pythonの変更提案, 2026年12月25日に確認.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): ホスト型Webアプリとサインイン, 2026年12月25日に確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LLaMA-Factoryレビュー](/ja/power-local-llm/llama-factory-review): WebとCLIでオープンモデルを微調整。',
          '[Unslothレビュー](/ja/power-local-llm/unsloth-review): LLMなどのローカル微調整。',
          '[Kilnレビュー](/ja/power-local-llm/kiln-review): 評価、合成データ、微調整を行うデスクトップアプリ。',
          '[ローカルLLMソフトウェア一覧](/ja/directory): ローカルAIツールの総合カタログ.',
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
    theme: 'Overview & Reference',
    title: 'APPFL：基础示例默认关闭 DP 与 SSL 加密',
    seoTitle: 'APPFL：基础示例默认关闭 DP 与 SSL 加密',
    intro: '[APPFL](https://appfl.ai)（Advanced Privacy-Preserving Federated Learning）是美国阿贡国家实验室的开源 Python 框架，让多个数据持有方在不汇集数据的情况下训练同一个模型。本文依据官方文档和代码仓库撰写（2026年12月25日查阅）；PromptQuorum 未安装或测试 APPFL。',
    metaDescription: 'APPFL 是源自美国阿贡国家实验室的开源联邦学习框架。仓库的基础 FedAvg 示例未开启差分隐私和 SSL，pip 安装还会带入大量依赖。使用前请先检查这些设置。',
    twitterDescription: 'APPFL 评测：这个联邦学习框架能做什么、示例配置关闭了哪些保护、pip 会装些什么。',
    audience: '想了解 APPFL 需要什么、哪些保护是可选项、是否适合自己联邦学习项目的研究人员和工程师。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl 评测',
    targetKeywords: [
      'appfl 评测',
      'appfl 联邦学习',
      'appfl 差分隐私',
      'appfl 安装',
      'appfl 阿贡',
      '联邦学习框架',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL 是面向会写 Python 的用户的免费联邦学习框架。** **名称里的“隐私保护”不等于已经开启：保护功能需要你自己选择。**',
    quickAnswerTop: {
      zh: {
        question: 'APPFL 不做设置就能保护数据吗？',
        answer: '不能自动做到。示例文件 [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) 设为 `use_dp: False` 和 `use_ssl: False`，[通信器指南](https://appfl.ai/en/latest/users/communicator.html)也说明 SSL 和身份验证器默认关闭。',
        bullets: [
          '训练数据留在各站点，传输的是模型更新。',
          '同一套代码支持单进程、MPI、gRPC、Globus Compute 和 Ray。',
          '代码以 MIT 许可证发布。',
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
        label: 'APPFL 是什么',
        anchor: 'what-is-appfl',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行方式',
        anchor: 'how-it-works',
      },
      {
        label: '隐私与安全设置',
        anchor: 'data-and-security',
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
        label: '替代方案对比',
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
            text: 'APPFL 是一个开源框架，让数据不离开原地的多个站点共同训练模型。',
          },
          {
            type: 'plain-terms',
            text: '多台计算机或多家机构各自用自己的数据学习，再由服务器汇总结果。',
          },
        ],
        items: [
          '维护情况：1.12.0 版发布于 2026年10月23日，最近一次合并为 2026年12月16日，因此无需停更警告。',
          '开发方：阿贡国家实验室，获美国能源部资助。',
          '安装：`pip install appfl`，官网称需要 Python 3.8 或更高版本。',
          '定位：用 YAML 配置的代码框架，并非桌面应用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官方文档和代码仓库（2026年12月25日查阅）。PromptQuorum 未运行 APPFL，因此不评价其精度、速度和保护强度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 APPFL 之前',
        content: '**规划正式部署前，请先确认依赖体积和安全设置。**',
        items: [
          '安装命令没有告诉你的事：根据 [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py)，即使是最小安装 `pip install appfl`，也会装上 PyTorch、Ray、Weights & Biases、boto3、Globus SDK、Opacus 和 ProxyStore。',
          '可能的变化：2026年12月15日提交的 [issue #489](https://github.com/APPFL/APPFL/issues/489) 建议将最低版本提高到 Python 3.11，并为 3.8 至 3.10 保留旧分支。目前只是征求意见。',
          '注意：1.12.0 新增轮询模式，[更新日志](https://appfl.ai/en/latest/changelog/index.html)称旧版客户端无法连接处于该模式的服务器。',
          '替代方案：如果数据可以集中到一台机器上，[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)、[Unsloth](/zh/power-local-llm/unsloth-review) 或 [Kiln](/zh/power-local-llm/kiln-review) 这类微调工具更简单。',
          '本页补充内容：把示例默认值和实际依赖清单放在一处。',
        ],
        note: '查阅于 2026年12月25日。',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'APPFL 是什么',
        content: [
          '**APPFL 可以在笔记本上做联邦学习原型，在集群上模拟，再部署到真实机构之间。** 项目介绍了六个可替换组件：聚合器、调度器、训练器、隐私、通信器和压缩器。',
          '文档列出了 FedAvg、FedAdam、FedAsync、FedBuff、FedCompass 等算法，以及缩小模型更新的有损压缩器（SZ2、SZ3、SZx、ZFP）。',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '获取方式',
        content: [
          '**APPFL 通过 pip 或源码安装，没有图形化安装程序。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': '含示例',
            '获取方式': '`pip install "appfl[examples]"`',
          },
          {
            '选项': '含 MPI 模拟',
            '获取方式': '`pip install "appfl[mpi,examples]"`',
          },
          {
            '选项': '源码安装',
            '获取方式': '`git clone https://github.com/APPFL/APPFL.git`，然后 `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            '选项': '托管网页应用（独立服务）',
            '获取方式': '[APPFLx 教程](https://appfl.ai/en/latest/tutorials/appflx/index.html)：通过 Globus 登录',
          },
          {
            '选项': '官网',
            '获取方式': '[appfl.ai](https://appfl.ai)',
          },
          {
            '选项': '源代码',
            '获取方式': '[APPFL/APPFL](https://github.com/APPFL/APPFL)，MIT 许可证',
          },
        ],
        note: '安装页面建议使用新的 conda 环境，并提醒使用 CUDA 时可能需要手动更新 PyTorch。',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '运行方式',
        content: [
          '**服务器和客户端代理保持不变，更换通信器即可从模拟切换到部署。**',
        ],
        columns: [
          '主题',
          '来源的说法',
        ],
        rows: [
          {
            '主题': '串行',
            '来源的说法': '所有客户端在一个进程内运行，便于调试',
          },
          {
            '主题': 'MPI',
            '来源的说法': '每个或每批客户端一个进程，适用于工作站或 HPC 集群',
          },
          {
            '主题': 'gRPC',
            '来源的说法': '通过网络进行跨站点训练',
          },
          {
            '主题': 'Globus Compute',
            '来源的说法': '在 Globus Compute 端点上运行客户端',
          },
          {
            '主题': 'Ray',
            '来源的说法': '在云端机器上运行客户端',
          },
          {
            '主题': '硬件',
            '来源的说法': '未给出内存或 GPU 最低要求',
          },
        ],
        note: '实际需求取决于你训练的模型。',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: '隐私与安全设置',
        content: [
          '**APPFL 提供差分隐私、安全聚合、SSL 和客户端身份验证，每一项都要在配置中选择。** 通信器指南说明，身份验证器要求开启 SSL。',
          '仓库中另有使用 Opacus 实现差分隐私和安全聚合的示例文件。也可以把日志记录到 Weights & Biases 或 MLflow。启用外部服务前，请先确定哪些运行数据可以发送。[安全政策](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md)只为最新版本提供安全修复。',
        ],
        callouts: [
          {
            type: 'note',
            text: '联邦学习限制了原始数据的流向，但本身并不能证明模型更新不泄露任何信息，使用 APPFL 也不代表项目符合数据保护法规。本文不构成法律建议。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**研究团队**：希望在同一框架内比较联邦学习算法。',
          '**HPC 用户**：需要在真实站点加入前模拟大量客户端。',
          '**机构**：有工程师能处理证书、身份验证和隐私参数。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**保护强度。** PromptQuorum 未找到独立安全审计，也未测试任何保护功能。',
          '**性能。** 未复现任何精度或速度数据。',
          '**硬件需求。** 文档没有给出最低配置。',
          '**Windows 和 macOS。** 安装页面称步骤适用于任何操作系统，本文未做尝试。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '替代方案对比',
        columns: [
          '工具',
          '支持平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '通过网页界面或命令行微调开源 LLM，不是联邦学习工具',
          },
          {
            '工具': '[Unsloth](/zh/power-local-llm/unsloth-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / 核心 Apache-2.0，Studio 为 AGPL-3.0',
            '主要区别': '本地微调 LLM 及其他模型',
          },
          {
            '工具': '[Kiln](/zh/power-local-llm/kiln-review)',
            '支持平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / 库为 MIT，桌面版为 EULA',
            '主要区别': '用于评测、合成数据和微调的桌面应用',
          },
        ],
        note: '这些工具都不能替代联邦训练，适用于数据可以集中的情况。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能在一台电脑上试用吗？',
            a: '可以。官网快速入门用 MNIST 示例运行 5 个客户端的串行模拟。',
          },
          {
            q: 'APPFL 能用于大语言模型吗？',
            a: '论文页面列有大模型相关研究，例如联邦剪枝（FedSpaLLM）。模型和训练代码需自行提供，请确认你的场景是否覆盖。',
          },
          {
            q: 'APPFLx 和 APPFL 是一回事吗？',
            a: '不是。APPFLx 是基于该框架的网页服务，教程说明需用 Globus 或所属机构账户登录。',
          },
          {
            q: '在哪里提问？',
            a: '文档指向 GitHub、[Discord 服务器](https://discord.gg/bBW56EYGUS)和 YouTube 频道。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'APPFL 是一个仓库活跃、许可宽松的研究型框架，适合已经会写机器学习代码的用户。新手容易忽略名称与示例设置之间的差距：隐私保护和传输加密要自己开启。做联邦学习实验可以选它；如果数据能集中存放，普通的微调工具就够了。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): 概览、快速入门、安装和论文列表, 2026年12月25日查阅.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README、许可证和版本发布, 2026年12月25日查阅.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): 示例默认值, 2026年12月25日查阅.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): SSL 与身份验证默认值, 2026年12月25日查阅.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): 依赖项和 Python 要求, 2026年12月25日查阅.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): 1.12.0 版, 2026年12月25日查阅.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): 关于支持的 Python 版本的提议, 2026年12月25日查阅.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): 托管网页应用及登录, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[LLaMA-Factory 评测](/zh/power-local-llm/llama-factory-review): 通过网页和命令行微调开源模型。',
          '[Unsloth 评测](/zh/power-local-llm/unsloth-review): 本地微调 LLM 及其他模型。',
          '[Kiln 评测](/zh/power-local-llm/kiln-review): 在桌面应用中做评测、合成数据和微调。',
          '[本地 LLM 软件目录](/zh/directory): 本地 AI 工具完整目录.',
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
    theme: 'Overview & Reference',
    title: 'APPFL: المثال الأساسي يوقف الخصوصية DP وتشفير SSL',
    seoTitle: 'APPFL: المثال الأساسي يوقف الخصوصية DP وتشفير SSL',
    intro: '[APPFL](https://appfl.ai) (Advanced Privacy-Preserving Federated Learning) إطار Python مفتوح المصدر من مختبر أرغون الوطني الأمريكي، يدرّب نموذجًا مشتركًا بين عدة جهات دون أن تجمع بياناتها. تستند هذه المراجعة إلى التوثيق والمستودع كما اطُّلع عليهما في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة APPFL ولم تختبرها.',
    metaDescription: 'APPFL إطار مفتوح المصدر للتعلم الاتحادي من مختبر أرغون. مثاله الأساسي FedAvg لا يفعّل الخصوصية التفاضلية ولا SSL، وتثبيته عبر pip يجلب حزمًا كثيرة.',
    twitterDescription: 'مراجعة APPFL: ما يقدمه إطار التعلم الاتحادي، وأي الحمايات معطلة في الإعداد النموذجي، وما الذي يثبته pip.',
    audience: 'الباحثون والمهندسون الذين يريدون معرفة ما يتطلبه APPFL وأي الحمايات اختيارية وهل يناسب مشروعهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة appfl',
    targetKeywords: [
      'مراجعة appfl',
      'appfl التعلم الاتحادي',
      'appfl الخصوصية التفاضلية',
      'تثبيت appfl',
      'appfl أرغون',
      'إطار التعلم الاتحادي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL إطار مجاني للتعلم الاتحادي لمن يبرمج بلغة Python.** **عبارة «الحفاظ على الخصوصية» لا تعني أن الحماية مفعّلة: أنت من يختار وسائلها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يحمي APPFL البيانات دون أي إعداد؟',
        answer: 'ليس من تلقاء نفسه. الملف النموذجي [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml) يضبط `use_dp: False` و`use_ssl: False`، ويذكر [دليل وحدة الاتصال](https://appfl.ai/en/latest/users/communicator.html) أن SSL وأداة المصادقة معطلان افتراضيًا.',
        bullets: [
          'تبقى بيانات التدريب في كل موقع، وما ينتقل هو تحديثات النموذج.',
          'الشيفرة نفسها تعمل في عملية واحدة أو عبر MPI أو gRPC أو Globus Compute أو Ray.',
          'الشيفرة منشورة برخصة MIT.',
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
        label: 'ما هو APPFL؟',
        anchor: 'what-is-appfl',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'طرق التشغيل',
        anchor: 'how-it-works',
      },
      {
        label: 'إعدادات الخصوصية والأمان',
        anchor: 'data-and-security',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نستطع التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل والمنافسون',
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
            text: 'APPFL إطار مفتوح المصدر لتدريب نموذج مشترك بين مواقع تبقى بياناتها في مكانها.',
          },
          {
            type: 'plain-terms',
            text: 'تتعلم عدة حواسيب أو مؤسسات كل منها من بياناتها، ثم يجمع خادمٌ ما تعلمته.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.12.0 في 23 أكتوبر 2026، وآخر تغيير مدمج بتاريخ 16 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.',
          'الجهة المطورة: مختبر أرغون الوطني، بتمويل من وزارة الطاقة الأمريكية.',
          'التثبيت: `pip install appfl`، ويتطلب Python 3.8 أو أحدث وفق موقع المشروع.',
          'طبيعته: إطار برمجي يُضبط بملفات YAML وليس تطبيق سطح مكتب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى التوثيق الرسمي والمستودع كما اطُّلع عليهما في 25 ديسمبر 2026. لم تشغّل PromptQuorum أداة APPFL، فلا تقيّم دقتها ولا سرعتها ولا قوة حمايتها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت APPFL',
        content: '**تحقق من حجم الاعتماديات وإعدادات الأمان قبل التخطيط لنشر فعلي.**',
        items: [
          'ما لا يظهره أمر التثبيت: وفق [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py)، حتى `pip install appfl` يجلب PyTorch وRay وWeights & Biases وboto3 وحزم Globus وOpacus وProxyStore.',
          'تغيير محتمل: تقترح [المسألة #489](https://github.com/APPFL/APPFL/issues/489) المؤرخة 15 ديسمبر 2026 اشتراط Python 3.11 أو أحدث مع فرع قديم للإصدارات 3.8 إلى 3.10. وهي طلب آراء لا قرار.',
          'تنبيه: يضيف الإصدار 1.12.0 وضع الاستطلاع، ويذكر [سجل التغييرات](https://appfl.ai/en/latest/changelog/index.html) أن العملاء الأقدم لا يستطيعون الاتصال بخادم يعمل بهذا الوضع.',
          'البدائل: إذا أمكن جمع البيانات على جهاز واحد، فأدوات الضبط الدقيق مثل [LLaMA-Factory](/ar/power-local-llm/llama-factory-review) أو [Unsloth](/ar/power-local-llm/unsloth-review) أو [Kiln](/ar/power-local-llm/kiln-review) أبسط.',
          'ما تضيفه هذه الصفحة: القيم النموذجية وقائمة الاعتماديات الفعلية في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'ما هو APPFL؟',
        content: [
          '**يتيح APPFL بناء نموذج أولي للتعلم الاتحادي على حاسوب محمول، ومحاكاته على عنقود، ثم تشغيله بين مؤسسات حقيقية.** ويصف المشروع ستة مكونات قابلة للاستبدال: المجمّع والمجدول والمدرّب والخصوصية ووحدة الاتصال والضاغط.',
          'يذكر التوثيق خوارزميات مثل FedAvg وFedAdam وFedAsync وFedBuff وFedCompass، وضواغط مع فقد (SZ2 وSZ3 وSZx وZFP) تقلص تحديثات النموذج.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: 'طرق الحصول عليه',
        content: [
          '**يُثبَّت APPFL عبر pip أو من الشيفرة المصدرية، ولا يوجد مثبّت رسومي.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'مع الأمثلة',
            'طريقة الحصول عليه': '`pip install "appfl[examples]"`',
          },
          {
            'الخيار': 'مع محاكاة MPI',
            'طريقة الحصول عليه': '`pip install "appfl[mpi,examples]"`',
          },
          {
            'الخيار': 'من المصدر',
            'طريقة الحصول عليه': '`git clone https://github.com/APPFL/APPFL.git` ثم `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            'الخيار': 'تطبيق ويب مستضاف (منفصل)',
            'طريقة الحصول عليه': '[دليل APPFLx](https://appfl.ai/en/latest/tutorials/appflx/index.html): تسجيل الدخول عبر Globus',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[appfl.ai](https://appfl.ai)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[APPFL/APPFL](https://github.com/APPFL/APPFL)، رخصة MIT',
          },
        ],
        note: 'توصي صفحة التثبيت ببيئة conda جديدة، وتنبه إلى أن PyTorch قد يحتاج إلى تحديث يدوي لدعم CUDA.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: 'طرق التشغيل',
        content: [
          '**تبقى وكلاء الخادم والعميل كما هي، وتغيير وحدة الاتصال ينقلك من المحاكاة إلى النشر.**',
        ],
        columns: [
          'الموضوع',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'الموضوع': 'تسلسلي',
            'ما تقوله المصادر': 'كل العملاء في عملية واحدة، لتتبع الأخطاء',
          },
          {
            'الموضوع': 'MPI',
            'ما تقوله المصادر': 'عملية لكل عميل أو مجموعة عملاء، على محطة عمل أو عنقود HPC',
          },
          {
            'الموضوع': 'gRPC',
            'ما تقوله المصادر': 'تدريب بين المواقع عبر الشبكة',
          },
          {
            'الموضوع': 'Globus Compute',
            'ما تقوله المصادر': 'تشغيل العملاء على نقاط Globus Compute',
          },
          {
            'الموضوع': 'Ray',
            'ما تقوله المصادر': 'تشغيل العملاء على أجهزة سحابية',
          },
          {
            'الموضوع': 'العتاد',
            'ما تقوله المصادر': 'لا يُذكر حد أدنى للذاكرة أو GPU',
          },
        ],
        note: 'تعتمد المتطلبات على النموذج الذي تدرّبه.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: 'إعدادات الخصوصية والأمان',
        content: [
          '**يوفر APPFL الخصوصية التفاضلية والتجميع الآمن وSSL ومصادقة العملاء، وعليك اختيار كل منها في الإعدادات.** ويشترط دليل الاتصال تفعيل SSL لاستخدام المصادقة.',
          'ويتضمن المستودع أيضًا ملفات نموذجية منفصلة للخصوصية التفاضلية عبر Opacus وللتجميع الآمن. يمكن أيضًا التسجيل في Weights & Biases أو MLflow. قبل تفعيل خدمة خارجية حدّد ما يجوز إرساله من بيانات التشغيل. وتقصر [سياسة الأمان](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md) الإصلاحات على أحدث إصدار.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يحدّ التعلم الاتحادي من انتقال البيانات الخام، لكنه لا يثبت وحده أن تحديثات النموذج لا تكشف شيئًا، واستخدام APPFL لا يجعل المشروع متوافقًا مع أنظمة حماية البيانات. لا يُعد هذا استشارة قانونية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مجموعات البحث** التي تريد مقارنة خوارزميات التعلم الاتحادي ضمن إطار واحد.',
          '**مستخدمو HPC** الذين يحتاجون إلى محاكاة عملاء كثيرين قبل إشراك مواقع حقيقية.',
          '**المؤسسات** التي لديها مهندسون يديرون الشهادات والمصادقة ومعاملات الخصوصية.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نستطع التحقق منه',
        items: [
          '**قوة الحماية.** لم تعثر PromptQuorum على تدقيق أمني مستقل ولم تختبر أي حماية.',
          '**الأداء.** لم يُعَد إنتاج أي رقم للدقة أو السرعة.',
          '**العتاد.** لا يحدد التوثيق حدًا أدنى.',
          '**Windows وmacOS.** تقول صفحة التثبيت إن الخطوات تصلح لأي نظام، ولم يُجرَّب ذلك.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل والمنافسون',
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'ضبط دقيق لنماذج LLM المفتوحة عبر الويب أو سطر الأوامر، وليس أداة اتحادية',
          },
          {
            'الأداة': '[Unsloth](/ar/power-local-llm/unsloth-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / النواة Apache-2.0 وStudio برخصة AGPL-3.0',
            'الفرق الرئيسي': 'ضبط دقيق محلي لنماذج LLM وغيرها',
          },
          {
            'الأداة': '[Kiln](/ar/power-local-llm/kiln-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / المكتبة MIT وتطبيق المكتب باتفاقية EULA',
            'الفرق الرئيسي': 'تطبيق مكتبي للتقييم والبيانات الاصطناعية والضبط الدقيق',
          },
        ],
        note: 'لا تغني أي منها عن التدريب الاتحادي، لكنها تناسب الحالات التي يمكن فيها جمع البيانات.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن تجربة APPFL على حاسوب واحد؟',
            a: 'نعم. يشغّل دليل البدء السريع في الموقع محاكاة تسلسلية بخمسة عملاء على مثال MNIST.',
          },
          {
            q: 'هل يصلح APPFL للنماذج اللغوية الكبيرة؟',
            a: 'تضم صفحة المنشورات أعمالًا على نماذج كبيرة مثل التقليم الاتحادي (FedSpaLLM). أنت توفر النموذج وشيفرة التدريب، فتأكد من أن حالتك مشمولة.',
          },
          {
            q: 'هل APPFLx هو APPFL نفسه؟',
            a: 'لا. APPFLx خدمة ويب مبنية على الإطار، ويصف دليلها تسجيل الدخول بحساب Globus أو حساب المؤسسة.',
          },
          {
            q: 'أين أطرح الأسئلة؟',
            a: 'يحيل التوثيق إلى GitHub و[خادم Discord](https://discord.gg/bBW56EYGUS) وقناة على YouTube.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'APPFL إطار بحثي جاد بمستودع نشط ورخصة متساهلة، موجّه لمن يكتب شيفرة التعلم الآلي أصلًا. وما قد يفاجئ المبتدئ هو الفارق بين الاسم والقيم النموذجية: الخصوصية وتشفير الاتصال تفعّلهما أنت. اختره للتجارب الاتحادية، وإن أمكن جمع البيانات في مكان واحد فتكفي أداة ضبط دقيق عادية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): النظرة العامة والبدء السريع والتثبيت والمنشورات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[APPFL repository](https://github.com/APPFL/APPFL): ملف README والرخصة والإصدارات, اطُّلع عليه في 25 ديسمبر 2026.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): القيم النموذجية, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): القيم الافتراضية لـSSL والمصادقة, اطُّلع عليه في 25 ديسمبر 2026.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): الاعتماديات ومتطلبات Python, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): الإصدار 1.12.0, اطُّلع عليه في 25 ديسمبر 2026.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): مقترح إصدارات Python المدعومة, اطُّلع عليه في 25 ديسمبر 2026.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): تطبيق الويب المستضاف وتسجيل الدخول, اطُّلع عليه في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LLaMA-Factory](/ar/power-local-llm/llama-factory-review): ضبط دقيق للنماذج المفتوحة عبر الويب أو الطرفية.',
          '[مراجعة Unsloth](/ar/power-local-llm/unsloth-review): ضبط دقيق محلي لنماذج LLM وغيرها.',
          '[مراجعة Kiln](/ar/power-local-llm/kiln-review): التقييم والبيانات الاصطناعية والضبط الدقيق في تطبيق مكتبي.',
          '[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Overview & Reference',
    title: 'APPFL: 기본 예제는 DP와 SSL이 꺼져 있음',
    seoTitle: 'APPFL: 기본 예제는 DP와 SSL이 꺼져 있음',
    intro: '[APPFL](https://appfl.ai)(Advanced Privacy-Preserving Federated Learning)은 미국 아르곤 국립연구소의 오픈소스 Python 프레임워크입니다. 여러 데이터 보유 기관이 데이터를 한곳에 모으지 않고 하나의 모델을 학습합니다. 이 글은 공식 문서와 저장소(2026년 12월 25일 확인)를 바탕으로 하며, PromptQuorum은 APPFL을 설치하거나 시험하지 않았습니다.',
    metaDescription: 'APPFL은 아르곤 국립연구소의 오픈소스 연합학습 프레임워크입니다. 기본 FedAvg 예제는 DP와 SSL이 꺼져 있고, pip 설치 시 의존성이 많이 함께 깔립니다.',
    twitterDescription: 'APPFL 리뷰: 연합학습 프레임워크의 기능, 예제 설정에서 꺼진 보호 기능, pip가 설치하는 항목을 정리했습니다.',
    audience: 'APPFL에 무엇이 필요한지, 어떤 보호 기능이 선택 사항인지, 연합학습 프로젝트에 맞는지 알고 싶은 연구자와 엔지니어를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'appfl 리뷰',
    targetKeywords: [
      'appfl 리뷰',
      'appfl 연합학습',
      'appfl 차등 개인정보보호',
      'appfl 설치',
      'appfl 아르곤',
      '연합학습 프레임워크',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**APPFL은 Python을 다루는 사용자를 위한 무료 연합학습 프레임워크입니다.** **이름에 ‘개인정보 보호’가 있어도 켜져 있다는 뜻은 아니며, 보호 기능은 직접 선택해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'APPFL은 별도 설정 없이 데이터를 보호합니까?',
        answer: '자동으로 보호하지는 않습니다. 예제 파일 [server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml)은 `use_dp: False`, `use_ssl: False`이며, [통신 모듈 가이드](https://appfl.ai/en/latest/users/communicator.html)에도 SSL과 인증 기능은 기본적으로 꺼져 있다고 되어 있습니다.',
        bullets: [
          '학습 데이터는 각 거점에 남고 모델 업데이트만 오갑니다.',
          '같은 코드가 단일 프로세스, MPI, gRPC, Globus Compute, Ray를 지원합니다.',
          '코드는 MIT 라이선스로 공개되어 있습니다.',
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
        label: 'APPFL란',
        anchor: 'what-is-appfl',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '실행 방식',
        anchor: 'how-it-works',
      },
      {
        label: '개인정보 보호와 보안 설정',
        anchor: 'data-and-security',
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
            text: 'APPFL은 데이터가 제자리에 있는 여러 거점이 공유 모델을 학습하도록 돕는 오픈소스 프레임워크입니다.',
          },
          {
            type: 'plain-terms',
            text: '여러 컴퓨터나 기관이 각자의 데이터로 학습하고 서버가 그 결과를 합칩니다.',
          },
        ],
        items: [
          '유지보수: 1.12.0 버전은 2026년 10월 23일에 나왔고 최근 병합은 2026년 12월 16일이므로 방치 경고 대상이 아닙니다.',
          '개발: 아르곤 국립연구소이며 미국 에너지부의 지원을 받습니다.',
          '설치: `pip install appfl`, 공식 사이트 기준 Python 3.8 이상입니다.',
          '성격: YAML로 설정하는 코드 프레임워크이며 데스크톱 앱이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 문서와 저장소(2026년 12월 25일 확인)를 근거로 합니다. PromptQuorum은 APPFL을 실행하지 않았으므로 정확도, 속도, 보호 수준은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'APPFL 설치 전에 확인할 점',
        content: '**실제 배포를 계획하기 전에 의존성 규모와 보안 설정을 확인하십시오.**',
        items: [
          '설치 명령에 드러나지 않는 점: [setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py)에 따르면 최소 설치인 `pip install appfl`도 PyTorch, Ray, Weights & Biases, boto3, Globus SDK, Opacus, ProxyStore를 함께 설치합니다.',
          '변경 가능성: 2026년 12월 15일의 [이슈 #489](https://github.com/APPFL/APPFL/issues/489)는 Python 3.11 이상으로 올리고 3.8~3.10용 레거시 라인을 두자고 제안합니다. 의견 수렴 단계이며 결정은 아닙니다.',
          '주의: 1.12.0에 폴링 모드가 추가되었고, [변경 기록](https://appfl.ai/en/latest/changelog/index.html)에 따르면 이전 버전 클라이언트는 이 모드의 서버에 접속할 수 없습니다.',
          '대안: 데이터를 한 대에 모을 수 있다면 [LLaMA-Factory](/ko/power-local-llm/llama-factory-review), [Unsloth](/ko/power-local-llm/unsloth-review), [Kiln](/ko/power-local-llm/kiln-review) 같은 파인튜닝 도구가 더 간단합니다.',
          '이 페이지의 추가 정보: 예제 기본값과 실제 의존성 목록을 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 한국어 데이터를 다루는 경우에도 모델, 토크나이저, 학습 코드는 사용자가 준비해야 합니다.',
      },
      overview: {
        id: 'what-is-appfl',
        title: 'APPFL란',
        content: [
          '**APPFL로 노트북에서 연합학습을 시제품으로 만들고, 클러스터에서 모의 실행한 뒤 실제 기관 사이에서 돌릴 수 있습니다.** 프로젝트는 교체 가능한 여섯 요소(집계기, 스케줄러, 트레이너, 개인정보 보호, 통신기, 압축기)를 설명합니다.',
          '문서에는 FedAvg, FedAdam, FedAsync, FedBuff, FedCompass 같은 알고리즘과 업데이트 크기를 줄이는 손실 압축기(SZ2, SZ3, SZx, ZFP)가 나와 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        itemHeadings: true,
        title: '설치 방법',
        content: [
          '**APPFL은 pip 또는 소스로 설치하며 그래픽 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': '예제 포함',
            '설치 방법': '`pip install "appfl[examples]"`',
          },
          {
            '항목': 'MPI 모의 실행 포함',
            '설치 방법': '`pip install "appfl[mpi,examples]"`',
          },
          {
            '항목': '소스에서 설치',
            '설치 방법': '`git clone https://github.com/APPFL/APPFL.git` 후 `pip install -e ".[dev,mpi,examples]"`',
          },
          {
            '항목': '호스팅 웹앱(별도 서비스)',
            '설치 방법': '[APPFLx 튜토리얼](https://appfl.ai/en/latest/tutorials/appflx/index.html): Globus로 로그인',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[appfl.ai](https://appfl.ai)',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[APPFL/APPFL](https://github.com/APPFL/APPFL), MIT 라이선스',
          },
        ],
        note: '설치 페이지는 새 conda 환경을 권장하며, CUDA를 쓰려면 PyTorch를 직접 업데이트해야 할 수 있다고 안내합니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        itemHeadings: true,
        title: '실행 방식',
        content: [
          '**서버와 클라이언트 에이전트는 그대로 두고 통신기만 바꾸면 모의 실행에서 배포로 넘어갑니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '직렬',
            '출처의 설명': '모든 클라이언트를 한 프로세스에서 실행, 디버깅용',
          },
          {
            '항목': 'MPI',
            '출처의 설명': '클라이언트 또는 묶음마다 한 프로세스, 워크스테이션이나 HPC',
          },
          {
            '항목': 'gRPC',
            '출처의 설명': '네트워크를 통한 거점 간 학습',
          },
          {
            '항목': 'Globus Compute',
            '출처의 설명': 'Globus Compute 엔드포인트에서 실행',
          },
          {
            '항목': 'Ray',
            '출처의 설명': '클라우드 장비에서 실행',
          },
          {
            '항목': '하드웨어',
            '출처의 설명': 'RAM이나 GPU 최소 사양 명시 없음',
          },
        ],
        note: '필요한 성능은 학습하는 모델에 따라 달라집니다.',
      },
      dataAndSecurity: {
        id: 'data-and-security',
        title: '개인정보 보호와 보안 설정',
        content: [
          '**APPFL은 차등 개인정보보호, 보안 집계, SSL, 클라이언트 인증을 제공하지만 모두 설정에서 선택해야 합니다.** 통신 가이드에 따르면 인증 기능은 SSL을 켜야 쓸 수 있습니다.',
          '저장소에는 Opacus 기반 차등 개인정보보호와 보안 집계용 예제 파일도 따로 있습니다. Weights & Biases나 MLflow 로깅도 가능합니다. 외부 서비스를 켜기 전에 어떤 실행 데이터를 보낼 수 있는지 정하십시오. [보안 정책](https://github.com/APPFL/APPFL/blob/main/.github/SECURITY.md)은 최신 버전만 수정 대상으로 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '연합학습은 원본 데이터의 이동 범위를 줄이지만, 그것만으로 모델 업데이트에서 아무것도 새지 않는다고 증명되지는 않으며 APPFL 사용이 개인정보 보호법 준수를 보장하지도 않습니다. 법률 자문이 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**연구 그룹**: 한 프레임워크에서 연합학습 알고리즘을 비교하려는 경우.',
          '**HPC 사용자**: 실제 거점이 참여하기 전에 많은 클라이언트를 모의 실행하려는 경우.',
          '**기관**: 인증서, 인증, 개인정보 보호 매개변수를 다룰 엔지니어가 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 점',
        items: [
          '**보호 수준.** 독립 보안 감사를 찾지 못했고 어떤 보호 기능도 시험하지 않았습니다.',
          '**성능.** 정확도나 속도 수치를 재현하지 않았습니다.',
          '**하드웨어.** 문서에 최소 사양이 없습니다.',
          '**Windows와 macOS.** 설치 페이지는 운영체제와 무관하다고 하지만 직접 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안 비교',
        columns: [
          '도구',
          '지원 플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)',
            '지원 플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '웹 UI나 CLI로 오픈 LLM 파인튜닝. 연합학습 도구는 아님',
          },
          {
            '도구': '[Unsloth](/ko/power-local-llm/unsloth-review)',
            '지원 플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / 코어 Apache-2.0, Studio AGPL-3.0',
            '주요 차이': 'LLM 등의 로컬 파인튜닝',
          },
          {
            '도구': '[Kiln](/ko/power-local-llm/kiln-review)',
            '지원 플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / 라이브러리 MIT, 데스크톱 EULA',
            '주요 차이': '평가, 합성 데이터, 파인튜닝용 데스크톱 앱',
          },
        ],
        note: '어느 것도 연합학습을 대신하지 않으며, 데이터를 모을 수 있을 때 적합합니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '컴퓨터 한 대에서 시험할 수 있습니까?',
            a: '가능합니다. 공식 사이트의 빠른 시작은 MNIST 예제로 클라이언트 5개의 직렬 모의 실행을 합니다.',
          },
          {
            q: '대규모 언어 모델에도 쓸 수 있습니까?',
            a: '논문 목록에는 연합 가지치기(FedSpaLLM) 같은 대형 모델 연구가 있습니다. 모델과 학습 코드는 직접 준비해야 하므로 사용 사례가 지원되는지 확인하십시오.',
          },
          {
            q: 'APPFLx와 APPFL은 같은 것입니까?',
            a: '아닙니다. APPFLx는 이 프레임워크로 만든 웹 서비스이며 Globus 또는 소속 기관 계정으로 로그인합니다.',
          },
          {
            q: '질문은 어디에 합니까?',
            a: '문서는 GitHub, [Discord 서버](https://discord.gg/bBW56EYGUS), YouTube 채널을 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'APPFL은 저장소가 활발하고 라이선스가 관대한 본격 연구용 프레임워크로, 이미 머신러닝 코드를 작성하는 사용자에게 맞습니다. 초보자가 놓치기 쉬운 부분은 이름과 예제 설정의 차이이며, 개인정보 보호와 전송 암호화는 직접 켜야 합니다. 연합학습 실험에는 적합하지만 데이터를 한곳에 둘 수 있다면 일반 파인튜닝 도구로 충분합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[APPFL documentation](https://appfl.ai/en/latest/): 개요, 빠른 시작, 설치, 논문 목록, 2026년 12월 25일 확인.',
          '[APPFL repository](https://github.com/APPFL/APPFL): README, 라이선스, 릴리스, 2026년 12월 25일 확인.',
          '[server_fedavg.yaml](https://github.com/APPFL/APPFL/blob/main/examples/resources/configs/mnist/server_fedavg.yaml): 예제 기본값, 2026년 12월 25일 확인.',
          '[Communicator guide](https://appfl.ai/en/latest/users/communicator.html): SSL과 인증 기본값, 2026년 12월 25일 확인.',
          '[setup.py](https://github.com/APPFL/APPFL/blob/main/setup.py): 의존성과 Python 요구 사항, 2026년 12월 25일 확인.',
          '[Changelog](https://appfl.ai/en/latest/changelog/index.html): 1.12.0 버전, 2026년 12월 25일 확인.',
          '[Issue #489](https://github.com/APPFL/APPFL/issues/489): 지원 Python 버전 제안, 2026년 12월 25일 확인.',
          '[APPFLx tutorial](https://appfl.ai/en/latest/tutorials/appflx/index.html): 호스팅 웹앱과 로그인, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LLaMA-Factory 리뷰](/ko/power-local-llm/llama-factory-review): 웹과 CLI로 하는 오픈 모델 파인튜닝.',
          '[Unsloth 리뷰](/ko/power-local-llm/unsloth-review): LLM 등의 로컬 파인튜닝.',
          '[Kiln 리뷰](/ko/power-local-llm/kiln-review): 평가, 합성 데이터, 파인튜닝을 하는 데스크톱 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
