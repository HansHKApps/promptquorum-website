// OpenCompass Review. Slug: opencompass-review. Sources read 2026-12-25, no hands-on testing: GitHub README, docs/en, source (code_execution.py, mbpp.py, setup.py, CI workflows), release 0.5.5, commits, issue #2747.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    originalSource: 'https://opencompass.org.cn',
    nugget: {
      angle: 'Code benchmarks run model-written code',
      fact: 'The MBPP evaluator runs code written by the tested model with Python exec, and for multilingual HumanEval-X tests the docs point to a Docker service to avoid running model-generated code in a normal development environment.',
      sourceUrl: 'https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md',
      readDate: '2026-12-25',
    },
    title: 'OpenCompass Review: Code Tests Run Model-Written Code',
    seoTitle: 'OpenCompass Review: Code Tests Run Model-Written Code',
    intro: '[OpenCompass](https://opencompass.org.cn) is an Apache-2.0 Python framework that runs benchmark datasets against local model weights or model APIs and summarizes the scores. The latest release, 0.5.5, is dated 6 November 2026, and the main branch had a code fix on 25 December 2026. This review rests on the repository and its documentation, read on 25 December 2026; PromptQuorum has not installed or tested OpenCompass.',
    metaDescription: 'OpenCompass review: open-source LLM benchmark framework for local and API models. What code tests execute, where data goes and what you must set up.',
    twitterDescription: 'OpenCompass benchmarks local and API models. Code tests execute model output, so isolate them.',
    audience: 'Developers and researchers who want to benchmark language models on their own hardware and need to know what the tool runs and downloads.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass review',
    targetKeywords: [
      'opencompass review',
      'opencompass llm evaluation',
      'opencompass install',
      'llm benchmark framework',
      'evaluate local llm',
      'opencompass local model',
      'opencompass vs promptfoo',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompass can execute code that the model under test has written: its MBPP code evaluator uses Python `exec`, and for multilingual HumanEval-X tests the project documentation points to a Docker service to avoid running model-generated code in a normal development environment.** **It is a command-line benchmark framework for people comfortable with Python, not a chat app.**',
    quickAnswerTop: {
      en: {
        question: 'Does OpenCompass work with local models?',
        answer: 'Yes, according to the project. It loads local open-weight models through Hugging Face, or through the LMDeploy and vLLM backends, and can also call API services.',
        bullets: [
          'Free, Apache-2.0, installed with pip or from source.',
          'Over 100 datasets, according to the project.',
          'Local weights or API models in the same workflow.',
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
        label: 'Before You Install OpenCompass',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is OpenCompass?',
        anchor: 'what-is-opencompass',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Stated by the Project',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits and What We Did Not Verify',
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
            text: 'OpenCompass is a framework that asks language models benchmark questions and calculates how well they answered.',
          },
          {
            type: 'plain-terms',
            text: 'You pick a model and a set of test questions in a configuration file or on the command line. The tool collects the answers, scores them and writes a summary table.',
          },
        ],
        items: [
          'Maintenance: release 0.5.5 on 6 November 2026; main branch commits up to 25 December 2026.',
          'Licence and price: Apache-2.0, free. API providers and hardware cost extra.',
          'Setup: Python 3.9 or later; the docs recommend 3.12.',
          'Care: some code benchmarks run model-written code.',
          'Data: datasets are downloaded; API models receive your prompts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository and documentation. PromptQuorum has not installed or tested OpenCompass, so speed, scores and ease of use are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install OpenCompass',
        content: '**Set up an isolated environment before the first run, and decide where code benchmarks and judge models should run.**',
        items: [
          'Code execution: the [MBPP evaluator](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) runs model-written code with `exec` in a separate process. A separate process is not a security sandbox; the [docs](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) point to a Docker code-evaluation service for HumanEval-X workflows.',
          'Python version: the [installation guide](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) asks for Python 3.9 or later; some code benchmarks need Python 3.10.',
          'Backends: LMDeploy and vLLM may need different PyTorch or CUDA versions, so the docs suggest one environment per backend.',
          'A user report: an [open issue](https://github.com/open-compass/opencompass/issues/2747) says a comparison change rejects some correct MBPP reference solutions. It was still open on 25 December 2026.',
          'Alternatives: [Promptfoo](/power-local-llm/promptfoo-review), [Opik](/power-local-llm/opik-review) or [Agenta](/power-local-llm/agenta-review).',
        ],
        note: 'The issue is a user report with a proposed fix that was waiting for review; check its state before you rely on MBPP scores. This is not legal or security advice.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'What Is OpenCompass?',
        content: [
          '**OpenCompass covers dataset and model configuration, inference, scoring and result summaries in one workflow.** Per the project, its datasets span knowledge, reasoning, coding, science, language, long context and safety, and VLMEvalKit adds vision-language datasets.',
          'Scoring can be rule based or done by a second model as judge. The code is at [open-compass/opencompass](https://github.com/open-compass/opencompass); its makers also run a benchmark hub and a public leaderboard.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**OpenCompass is a free Python package.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Install',
            'How to get it': '`pip install -U opencompass`, per the [installation guide](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)',
          },
          {
            Option: 'From source',
            'How to get it': '[GitHub repository](https://github.com/open-compass/opencompass), then `pip install -e .`',
          },
          {
            Option: 'Release',
            'How to get it': '[Release 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            Option: 'Website',
            'How to get it': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: 'The project states no list of supported operating systems. Its automated checks run on Linux and include one Windows build job.',
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**Features as the project describes them; none was tested here.**',
        ],
        items: [
          '**Many models:** local open-weight models and API services from several providers.',
          '**Over 100 datasets** across language and reasoning areas.',
          '**Backends:** Hugging Face, LMDeploy and vLLM.',
          '**LLM as judge** for answers that rules cannot score.',
          '**Parallel and distributed runs** for large evaluations.',
          '**Result files** with per-sample predictions and CSV or Markdown summaries.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**What leaves your computer depends on your configuration.** Datasets are fetched from sources such as the project\'s storage server, Hugging Face or ModelScope, per the [data guide](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md). With an API model, the benchmark prompts go to that service; with an API judge, the question, reference answer and model output do too, per the [judge guide](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md).',
          'For offline runs, the [FAQ](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md) describes copying a complete cache to the machine and starting with offline variables such as `HF_HUB_OFFLINE=1`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These statements come from the project documentation. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limits and What We Did Not Verify',
        items: [
          '**Scores:** we ran no benchmarks; do not treat our review as a quality measurement.',
          '**Hardware needs:** they depend on the model; the docs give no single minimum.',
          '**Telemetry:** we did not audit the code or its dependencies for it.',
          '**Operating systems:** no supported list is stated.',
          '**Comparability:** results depend on prompts, settings and dataset versions.',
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
            App: '[Promptfoo](/power-local-llm/promptfoo-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'MIT / free, paid enterprise',
            'Key difference': 'Tests your own prompts and runs red teaming',
          },
          {
            App: '[Opik](/power-local-llm/opik-review)',
            Platforms: 'Self-hosted, cloud',
            'Price / license': 'Apache-2.0 / free and paid',
            'Key difference': 'Tracing and evaluation of LLM applications',
          },
          {
            App: '[Agenta](/power-local-llm/agenta-review)',
            Platforms: 'Self-hosted, cloud',
            'Price / license': 'MIT core, separate EE licence / free and paid',
            'Key difference': 'Prompt management with evaluations',
          },
        ],
        note: 'These tools solve partly different problems: they focus on your application, OpenCompass on model benchmarks. We have not compared their results.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is OpenCompass free?',
            a: 'Yes, the framework is Apache-2.0. API providers and hardware are separate costs.',
          },
          {
            q: 'Do I need a GPU?',
            a: 'Not for API models. Local models need hardware that fits the model you choose.',
          },
          {
            q: 'Is there a graphical interface?',
            a: 'The documented workflow is the command line and Python configuration files.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenCompass suits developers and researchers who want repeatable benchmark runs across many models and accept a Python setup. Run code benchmarks in an isolated machine or container. If you want to test your own prompts or application, a prompt-testing or tracing tool is the closer fit.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OpenCompass website](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme) and [release 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[Installation guide](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md), [code evaluation](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) and [data guide](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[Code execution source](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) and [issue 2747](https://github.com/open-compass/opencompass/issues/2747), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Promptfoo Review](/power-local-llm/promptfoo-review) — prompt tests and red teaming.',
          '[Opik Review](/power-local-llm/opik-review) — tracing and evaluation.',
          '[Agenta Review](/power-local-llm/agenta-review) — prompt management and evals.',
          '[Local AI Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenCompass Review: Code Tests Run Model-Written Code',
      description: 'OpenCompass review: open-source LLM benchmark framework for local and API models. What code tests execute, where data goes and what you must set up.',
      url: 'https://www.promptquorum.com/power-local-llm/opencompass-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/author/hans-kuepper',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'OpenCompass',
        },
        {
          '@type': 'Thing',
          name: 'LLM evaluation framework',
        },
        {
          '@type': 'Thing',
          name: 'Model benchmarking',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/opencompass-review',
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
          name: 'OpenCompass Review',
          item: 'https://www.promptquorum.com/power-local-llm/opencompass-review',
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
    title: 'OpenCompass-Test: Code-Tests führen Modellcode aus',
    seoTitle: 'OpenCompass-Test: Code-Tests führen Modellcode aus',
    intro: '[OpenCompass](https://opencompass.org.cn) ist ein Python-Framework unter Apache-2.0, das Benchmark-Datensätze gegen lokale Modellgewichte oder Modell-APIs ausführt und die Ergebnisse zusammenfasst. Die neueste Version 0.5.5 ist vom 6. November 2026, im Hauptzweig gab es am 25. Dezember 2026 eine Code-Korrektur. Grundlage sind Repository und Dokumentation, gelesen am 25. Dezember 2026; PromptQuorum hat OpenCompass weder installiert noch getestet.',
    metaDescription: 'OpenCompass-Test: Open-Source-Benchmark für lokale LLMs und API-Modelle. Welcher Code bei Tests läuft, wohin Daten gehen und was man einrichten muss.',
    twitterDescription: 'OpenCompass testet lokale und API-Modelle. Code-Tests führen Modellausgaben aus, also isolieren.',
    audience: 'Für Entwickler und Forschende, die Sprachmodelle auf eigener Hardware messen wollen und wissen müssen, was das Werkzeug ausführt und lädt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass test',
    targetKeywords: [
      'opencompass test',
      'opencompass llm evaluation',
      'opencompass installieren',
      'llm benchmark framework',
      'lokales llm bewerten',
      'opencompass lokale modelle',
      'opencompass vs promptfoo',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompass kann Code ausführen, den das getestete Modell geschrieben hat: Die MBPP-Code-Auswertung nutzt Python-`exec`, und für mehrsprachige HumanEval-X-Tests verweist die Projektdokumentation auf einen Docker-Dienst, damit erzeugter Code nicht in der normalen Entwicklungsumgebung läuft.** **Es ist ein Benchmark-Framework für die Kommandozeile für Python-Erfahrene, keine Chat-App.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert OpenCompass mit lokalen Modellen?',
        answer: 'Laut Projekt ja. Es lädt offene Modelle lokal über Hugging Face oder die Backends LMDeploy und vLLM und kann auch API-Dienste aufrufen.',
        bullets: [
          'Kostenlos, Apache-2.0, Installation per pip oder aus dem Quellcode.',
          'Laut Projekt über 100 Datensätze.',
          'Lokale Gewichte oder API-Modelle im selben Ablauf.',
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
        label: 'Bevor Sie OpenCompass installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist OpenCompass?',
        anchor: 'what-is-opencompass',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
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
        label: 'Grenzen und Ungeprüftes',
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
            text: 'OpenCompass ist ein Framework, das Sprachmodellen Benchmark-Fragen stellt und berechnet, wie gut sie antworten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen ein Modell und Testfragen in einer Konfigurationsdatei oder auf der Kommandozeile. Das Werkzeug sammelt die Antworten, bewertet sie und schreibt eine Übersicht.',
          },
        ],
        items: [
          'Pflege: Version 0.5.5 vom 6. November 2026; Commits im Hauptzweig bis 25. Dezember 2026.',
          'Lizenz und Preis: Apache-2.0, kostenlos. API-Anbieter und Hardware kosten extra.',
          'Einrichtung: Python 3.9 oder neuer; empfohlen wird 3.12.',
          'Vorsicht: Manche Code-Benchmarks führen Modellcode aus.',
          'Daten: Datensätze werden geladen; API-Modelle erhalten Ihre Prompts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository und Dokumentation. PromptQuorum hat OpenCompass nicht installiert oder getestet; Tempo, Werte und Bedienung sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie OpenCompass installieren',
        content: '**Richten Sie vor dem ersten Lauf eine isolierte Umgebung ein und legen Sie fest, wo Code-Benchmarks und Bewertungsmodelle laufen.**',
        items: [
          'Codeausführung: Die [MBPP-Auswertung](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) führt Modellcode mit `exec` in einem eigenen Prozess aus. Ein eigener Prozess ist keine Sicherheits-Sandbox; die [Doku](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) verweist für HumanEval-X auf einen Docker-Dienst zur Codeauswertung.',
          'Python-Version: Die [Installationsanleitung](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) verlangt Python 3.9 oder neuer; manche Code-Benchmarks brauchen Python 3.10.',
          'Backends: LMDeploy und vLLM können unterschiedliche PyTorch- oder CUDA-Versionen brauchen; die Doku rät zu je einer Umgebung.',
          'Ein Nutzerbericht: Laut [offenem Issue](https://github.com/open-compass/opencompass/issues/2747) weist eine geänderte Vergleichsfunktion manche korrekten MBPP-Referenzlösungen ab. Am 25. Dezember 2026 war es noch offen.',
          'Alternativen: [Promptfoo](/de/power-local-llm/promptfoo-review), [Opik](/de/power-local-llm/opik-review) oder [Agenta](/de/power-local-llm/agenta-review).',
        ],
        note: 'Das Issue ist ein Nutzerbericht mit vorgeschlagener Korrektur, die auf Prüfung wartete. Prüfen Sie den Stand, bevor Sie sich auf MBPP-Werte verlassen. Dies ist keine Rechts- oder Sicherheitsberatung.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'Was ist OpenCompass?',
        content: [
          '**OpenCompass deckt Konfiguration von Datensätzen und Modellen, Inferenz, Bewertung und Zusammenfassung in einem Ablauf ab.** Laut Projekt reichen die Datensätze von Wissen über Schlussfolgern, Programmieren und Wissenschaft bis zu langem Kontext und Sicherheit; VLMEvalKit ergänzt Bild-Text-Datensätze.',
          'Bewertet wird regelbasiert oder durch ein zweites Modell als Richter. Der Code liegt unter [open-compass/opencompass](https://github.com/open-compass/opencompass); die Macher betreiben auch ein Benchmark-Portal und eine öffentliche Rangliste.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**OpenCompass ist ein kostenloses Python-Paket.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Installation',
            'So erhalten Sie es': '`pip install -U opencompass`, laut [Installationsanleitung](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)',
          },
          {
            Option: 'Aus dem Quellcode',
            'So erhalten Sie es': '[GitHub-Repository](https://github.com/open-compass/opencompass), dann `pip install -e .`',
          },
          {
            Option: 'Release',
            'So erhalten Sie es': '[Version 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: 'Das Projekt nennt keine Liste unterstützter Betriebssysteme. Seine automatischen Prüfungen laufen unter Linux und enthalten einen Windows-Build.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Funktionen laut Projekt; hier nicht getestet.**',
        ],
        items: [
          '**Viele Modelle:** lokale offene Modelle und API-Dienste mehrerer Anbieter.',
          '**Über 100 Datensätze** aus Sprache und Schlussfolgern.',
          '**Backends:** Hugging Face, LMDeploy und vLLM.',
          '**LLM als Richter** für Antworten, die Regeln nicht bewerten können.',
          '**Parallele und verteilte Läufe** für große Auswertungen.',
          '**Ergebnisdateien** mit Einzelvorhersagen und Übersichten als CSV oder Markdown.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Was Ihren Rechner verlässt, hängt von der Konfiguration ab.** Datensätze kommen laut [Datenanleitung](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md) etwa vom Speicherserver des Projekts, von Hugging Face oder ModelScope. Bei API-Modellen gehen die Prompts an den Dienst; bei einem API-Richter laut [Anleitung](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md) auch Frage, Referenzantwort und Modellausgabe.',
          'Für Offline-Läufe beschreibt die [FAQ](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md), einen vollständigen Cache auf den Rechner zu kopieren und mit Variablen wie `HF_HUB_OFFLINE=1` zu starten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben stammen aus der Projektdokumentation. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Grenzen und Ungeprüftes',
        items: [
          '**Werte:** Wir haben keine Benchmarks ausgeführt; der Test ist keine Qualitätsmessung.',
          '**Hardwarebedarf:** hängt vom Modell ab; die Doku nennt kein einheitliches Minimum.',
          '**Telemetrie:** Code und Abhängigkeiten haben wir darauf nicht geprüft.',
          '**Betriebssysteme:** Eine Liste wird nicht genannt.',
          '**Vergleichbarkeit:** Ergebnisse hängen von Prompts, Einstellungen und Datensatzversionen ab.',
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
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Promptfoo](/de/power-local-llm/promptfoo-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'MIT / kostenlos, Enterprise bezahlt',
            'Wichtigster Unterschied': 'Testet eigene Prompts und macht Red Teaming',
          },
          {
            App: '[Opik](/de/power-local-llm/opik-review)',
            Plattformen: 'Selbst gehostet, Cloud',
            'Preis / Lizenz': 'Apache-2.0 / gratis und bezahlt',
            'Wichtigster Unterschied': 'Tracing und Bewertung von LLM-Anwendungen',
          },
          {
            App: '[Agenta](/de/power-local-llm/agenta-review)',
            Plattformen: 'Selbst gehostet, Cloud',
            'Preis / Lizenz': 'MIT-Kern, separate EE-Lizenz / gratis und bezahlt',
            'Wichtigster Unterschied': 'Prompt-Verwaltung mit Auswertungen',
          },
        ],
        note: 'Die Werkzeuge lösen teils andere Aufgaben: Sie prüfen Ihre Anwendung, OpenCompass vergleicht Modelle. Die Ergebnisse haben wir nicht verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist OpenCompass kostenlos?',
            a: 'Ja, das Framework steht unter Apache-2.0. API-Anbieter und Hardware kosten extra.',
          },
          {
            q: 'Brauche ich eine GPU?',
            a: 'Für API-Modelle nicht. Lokale Modelle brauchen Hardware passend zum Modell.',
          },
          {
            q: 'Gibt es eine grafische Oberfläche?',
            a: 'Dokumentiert ist der Ablauf über Kommandozeile und Python-Konfigurationsdateien.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'OpenCompass passt, wenn Sie wiederholbare Benchmark-Läufe über viele Modelle wollen und eine Python-Einrichtung nicht scheuen. Führen Sie Code-Benchmarks auf einem isolierten Rechner oder in einem Container aus. Für eigene Prompts oder Anwendungen ist ein Prompt-Test- oder Tracing-Werkzeug passender.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von OpenCompass](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme) und [Version 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[Installation](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md), [Code-Auswertung](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) und [Daten](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[Quellcode der Codeausführung](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) und [Issue 2747](https://github.com/open-compass/opencompass/issues/2747), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Promptfoo im Test](/de/power-local-llm/promptfoo-review) — Prompt-Tests und Red Teaming.',
          '[Opik im Test](/de/power-local-llm/opik-review) — Tracing und Bewertung.',
          '[Agenta im Test](/de/power-local-llm/agenta-review) — Prompt-Verwaltung und Auswertungen.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — weitere lokale KI-Werkzeuge.',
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
    title: 'Test d’OpenCompass : le code du modèle est exécuté',
    seoTitle: 'Test d’OpenCompass : le code du modèle est exécuté',
    intro: '[OpenCompass](https://opencompass.org.cn) est un framework Python sous licence Apache-2.0 qui lance des jeux de benchmarks sur des poids locaux ou des API de modèles et résume les scores. La dernière version, 0.5.5, date du 6 novembre 2026, et la branche principale a reçu un correctif le 25 décembre 2026. Ce test s’appuie sur le dépôt et la documentation, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OpenCompass.',
    metaDescription: 'Test d’OpenCompass : framework open source pour évaluer des LLM locaux ou via API. Quel code s’exécute, où vont les données et quoi configurer.',
    twitterDescription: 'OpenCompass évalue des modèles locaux ou via API. Les tests de code exécutent la sortie du modèle.',
    audience: 'Aux développeurs et chercheurs qui veulent évaluer des modèles sur leur matériel et savoir ce que l’outil exécute et télécharge.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'test opencompass',
    targetKeywords: [
      'test opencompass',
      'évaluation llm opencompass',
      'installer opencompass',
      'framework benchmark llm',
      'évaluer un llm local',
      'opencompass modèle local',
      'opencompass ou promptfoo',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompass peut exécuter du code écrit par le modèle évalué : son évaluateur de code MBPP utilise `exec` de Python, et, pour les tests multilingues HumanEval-X, la documentation renvoie vers un service Docker pour éviter d’exécuter ce code dans un environnement de développement ordinaire.** **C’est un framework de benchmarks en ligne de commande, pour des habitués de Python, pas une application de chat.**',
    quickAnswerTop: {
      fr: {
        question: 'OpenCompass fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui, selon le projet. Il charge des modèles ouverts en local via Hugging Face ou les moteurs LMDeploy et vLLM, et peut aussi appeler des API.',
        bullets: [
          'Gratuit, Apache-2.0, installation avec pip ou depuis les sources.',
          'Plus de 100 jeux de données, selon le projet.',
          'Poids locaux ou modèles par API dans le même flux.',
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
        label: 'Avant d\'installer OpenCompass',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que OpenCompass ?',
        anchor: 'what-is-opencompass',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions annoncées par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points non vérifiés',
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
        label: 'Lectures associées',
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
            text: 'OpenCompass est un framework qui pose des questions de benchmark à des modèles de langage et calcule la qualité de leurs réponses.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un modèle et des questions dans un fichier de configuration ou en ligne de commande. L’outil recueille les réponses, les note et produit un tableau.',
          },
        ],
        items: [
          'Maintenance : version 0.5.5 du 6 novembre 2026 ; commits jusqu’au 25 décembre 2026.',
          'Licence et prix : Apache-2.0, gratuit. API et matériel en sus.',
          'Installation : Python 3.9 ou plus ; la documentation recommande 3.12.',
          'Prudence : certains benchmarks exécutent le code du modèle.',
          'Données : les jeux sont téléchargés ; les API reçoivent vos prompts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt et la documentation. PromptQuorum n’a ni installé ni testé OpenCompass : vitesse, scores et ergonomie ne sont pas évalués.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer OpenCompass',
        content: '**Préparez un environnement isolé avant le premier lancement et décidez où tourneront les benchmarks de code et les modèles juges.**',
        items: [
          'Exécution de code : l’[évaluateur MBPP](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) lance le code du modèle avec `exec` dans un processus séparé. Un processus séparé n’est pas un bac à sable ; la [documentation](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) renvoie, pour HumanEval-X, vers un service d’évaluation sous Docker.',
          'Version de Python : le [guide d’installation](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) demande Python 3.9 ou plus ; certains benchmarks de code exigent Python 3.10.',
          'Moteurs : LMDeploy et vLLM peuvent exiger des versions différentes de PyTorch ou CUDA ; la documentation conseille un environnement par moteur.',
          'Un signalement : un [ticket ouvert](https://github.com/open-compass/opencompass/issues/2747) indique qu’un changement de comparaison rejette des solutions de référence MBPP correctes. Il était ouvert le 25 décembre 2026.',
          'Alternatives : [Promptfoo](/fr/power-local-llm/promptfoo-review), [Opik](/fr/power-local-llm/opik-review) ou [Agenta](/fr/power-local-llm/agenta-review).',
        ],
        note: 'Il s’agit du signalement d’un utilisateur, avec un correctif proposé en attente de relecture. Vérifiez son état avant de vous fier aux scores MBPP. Ceci n’est pas un conseil juridique ni de sécurité.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'Qu\'est-ce que OpenCompass ?',
        content: [
          '**OpenCompass réunit configuration des jeux et des modèles, inférence, notation et synthèse.** Selon le projet, les jeux couvrent connaissances, raisonnement, code, sciences, langues, long contexte et sûreté ; VLMEvalKit ajoute des jeux image et texte.',
          'La notation repose sur des règles ou sur un second modèle juge. Le code se trouve sur [open-compass/opencompass](https://github.com/open-compass/opencompass) ; ses auteurs gèrent aussi un portail de benchmarks et un classement public.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**OpenCompass est un paquet Python gratuit.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Installation',
            'Comment l’obtenir': '`pip install -U opencompass`, selon le [guide d’installation](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)',
          },
          {
            Option: 'Depuis les sources',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/open-compass/opencompass), puis `pip install -e .`',
          },
          {
            Option: 'Version',
            'Comment l’obtenir': '[Version 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            Option: 'Site',
            'Comment l’obtenir': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: 'Le projet ne publie pas de liste de systèmes pris en charge. Ses contrôles automatiques tournent sous Linux, avec une tâche de compilation Windows.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par le projet',
        content: [
          '**Fonctions décrites par le projet ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Nombreux modèles :** modèles ouverts locaux et API de plusieurs fournisseurs.',
          '**Plus de 100 jeux de données** de langue et de raisonnement.',
          '**Moteurs :** Hugging Face, LMDeploy et vLLM.',
          '**Modèle juge** pour les réponses que des règles ne savent pas noter.',
          '**Exécutions parallèles et distribuées** pour les grandes évaluations.',
          '**Fichiers de résultats** avec prédictions détaillées et synthèses CSV ou Markdown.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Ce qui quitte votre ordinateur dépend de la configuration.** Les jeux de données viennent par exemple du serveur de stockage du projet, de Hugging Face ou de ModelScope, selon le [guide des données](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md). Avec un modèle par API, les prompts vont à ce service ; avec un juge par API, la question, la réponse de référence et la sortie aussi, selon le [guide](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md).',
          'Pour travailler hors ligne, la [FAQ](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md) décrit la copie d’un cache complet et le lancement avec des variables comme `HF_HUB_OFFLINE=1`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces indications viennent de la documentation du projet. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites et points non vérifiés',
        items: [
          '**Scores :** nous n’avons lancé aucun benchmark ; ce test n’est pas une mesure de qualité.',
          '**Matériel :** il dépend du modèle ; la documentation ne donne pas de minimum unique.',
          '**Télémétrie :** nous n’avons pas audité le code ni ses dépendances.',
          '**Systèmes :** aucune liste n’est indiquée.',
          '**Comparabilité :** les résultats dépendent des prompts, réglages et versions des jeux.',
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
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Promptfoo](/fr/power-local-llm/promptfoo-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'MIT / gratuit, offre entreprise payante',
            'Différence principale': 'Teste vos prompts et fait du red teaming',
          },
          {
            Application: '[Opik](/fr/power-local-llm/opik-review)',
            Plateformes: 'Auto-hébergé, cloud',
            'Prix / licence': 'Apache-2.0 / gratuit et payant',
            'Différence principale': 'Traçage et évaluation d’applications LLM',
          },
          {
            Application: '[Agenta](/fr/power-local-llm/agenta-review)',
            Plateformes: 'Auto-hébergé, cloud',
            'Prix / licence': 'Cœur MIT, licence EE séparée / gratuit et payant',
            'Différence principale': 'Gestion des prompts avec évaluations',
          },
        ],
        note: 'Ces outils répondent en partie à d’autres besoins : ils visent votre application, OpenCompass les benchmarks de modèles. Nous n’avons pas comparé leurs résultats.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'OpenCompass est-il gratuit ?',
            a: 'Oui, le framework est sous Apache-2.0. Les API et le matériel se paient à part.',
          },
          {
            q: 'Faut-il un GPU ?',
            a: 'Pas pour les modèles par API. Les modèles locaux demandent un matériel adapté.',
          },
          {
            q: 'Existe-t-il une interface graphique ?',
            a: 'Le flux documenté passe par la ligne de commande et des fichiers Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenCompass convient à ceux qui veulent des benchmarks reproductibles sur de nombreux modèles et acceptent une installation Python. Lancez les benchmarks de code sur une machine ou un conteneur isolé. Pour tester vos prompts ou votre application, un outil de test ou de traçage conviendra mieux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’OpenCompass](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme) et [version 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[Installation](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md), [évaluation de code](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) et [données](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[Source d’exécution du code](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) et [ticket 2747](https://github.com/open-compass/opencompass/issues/2747), lus le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de Promptfoo](/fr/power-local-llm/promptfoo-review) — tests de prompts et red teaming.',
          '[Test d’Opik](/fr/power-local-llm/opik-review) — traçage et évaluation.',
          '[Test d’Agenta](/fr/power-local-llm/agenta-review) — gestion des prompts.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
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
    title: 'Análisis de OpenCompass: ejecuta código del modelo',
    seoTitle: 'Análisis de OpenCompass: ejecuta código del modelo',
    intro: '[OpenCompass](https://opencompass.org.cn) es un framework de Python con licencia Apache-2.0 que ejecuta conjuntos de benchmarks sobre pesos locales o API de modelos y resume las puntuaciones. La última versión, 0.5.5, es del 6 de noviembre de 2026, y la rama principal recibió una corrección el 25 de diciembre de 2026. Este análisis se basa en el repositorio y la documentación, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenCompass.',
    metaDescription: 'Análisis de OpenCompass: framework abierto para evaluar LLM locales o por API. Qué código se ejecuta, adónde van los datos y qué hay que configurar.',
    twitterDescription: 'OpenCompass evalúa modelos locales y por API. Las pruebas de código ejecutan la salida del modelo.',
    audience: 'Para desarrolladores e investigadores que quieren medir modelos en su hardware y saber qué ejecuta y descarga la herramienta.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass análisis',
    targetKeywords: [
      'opencompass análisis',
      'evaluación de llm opencompass',
      'instalar opencompass',
      'framework de benchmarks llm',
      'evaluar llm local',
      'opencompass modelo local',
      'opencompass o promptfoo',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompass puede ejecutar código escrito por el modelo evaluado: su evaluador de código MBPP usa `exec` de Python, y, para las pruebas multilingües HumanEval-X, la documentación remite a un servicio Docker para no ejecutar ese código en un entorno de desarrollo normal.** **Es un framework de benchmarks de línea de comandos para quien maneja Python, no una app de chat.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona OpenCompass con modelos locales?',
        answer: 'Sí, según el proyecto. Carga modelos abiertos en local con Hugging Face o con los motores LMDeploy y vLLM, y también puede llamar a API.',
        bullets: [
          'Gratis, Apache-2.0, se instala con pip o desde el código.',
          'Más de 100 conjuntos de datos, según el proyecto.',
          'Pesos locales o modelos por API en el mismo flujo.',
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
        label: 'Antes de instalar OpenCompass',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es OpenCompass?',
        anchor: 'what-is-opencompass',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones que declara el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Límites y lo que no verificamos',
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
            text: 'OpenCompass es un framework que hace preguntas de benchmark a modelos de lenguaje y calcula lo bien que responden.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un modelo y unas preguntas en un archivo de configuración o en la terminal. La herramienta recoge las respuestas, las puntúa y genera una tabla.',
          },
        ],
        items: [
          'Mantenimiento: versión 0.5.5 del 6 de noviembre de 2026; commits hasta el 25 de diciembre de 2026.',
          'Licencia y precio: Apache-2.0, gratis. API y hardware aparte.',
          'Instalación: Python 3.9 o superior; se recomienda 3.12.',
          'Cuidado: algunos benchmarks de código ejecutan código del modelo.',
          'Datos: los conjuntos se descargan; las API reciben tus prompts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio y la documentación. PromptQuorum no ha instalado ni probado OpenCompass; no se valoran velocidad, puntuaciones ni facilidad de uso.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar OpenCompass',
        content: '**Prepara un entorno aislado antes de la primera ejecución y decide dónde correrán los benchmarks de código y los modelos juez.**',
        items: [
          'Ejecución de código: el [evaluador MBPP](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) ejecuta código del modelo con `exec` en un proceso aparte. Un proceso aparte no es un entorno aislado de seguridad; la [documentación](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) remite, para HumanEval-X, a un servicio de evaluación en Docker.',
          'Versión de Python: la [guía de instalación](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) pide Python 3.9 o superior; algunos benchmarks de código necesitan Python 3.10.',
          'Motores: LMDeploy y vLLM pueden requerir versiones distintas de PyTorch o CUDA; la documentación sugiere un entorno por motor.',
          'Un aviso de usuario: una [incidencia abierta](https://github.com/open-compass/opencompass/issues/2747) dice que un cambio en la comparación rechaza soluciones de referencia MBPP correctas. Seguía abierta el 25 de diciembre de 2026.',
          'Alternativas: [Promptfoo](/es/power-local-llm/promptfoo-review), [Opik](/es/power-local-llm/opik-review) o [Agenta](/es/power-local-llm/agenta-review).',
        ],
        note: 'La incidencia es el aviso de un usuario, con una corrección propuesta pendiente de revisión. Comprueba su estado antes de fiarte de las puntuaciones MBPP. Esto no es asesoramiento legal ni de seguridad.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: '¿Qué es OpenCompass?',
        content: [
          '**OpenCompass reúne configuración de datos y modelos, inferencia, puntuación y resumen.** Según el proyecto, los conjuntos abarcan conocimiento, razonamiento, código, ciencia, idiomas, contexto largo y seguridad; VLMEvalKit añade datos de imagen y texto.',
          'La puntuación se hace con reglas o con un segundo modelo como juez. El código está en [open-compass/opencompass](https://github.com/open-compass/opencompass); sus autores también mantienen un portal de benchmarks y una clasificación pública.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**OpenCompass es un paquete de Python gratuito.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Instalación',
            'Cómo conseguirlo': '`pip install -U opencompass`, según la [guía de instalación](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)',
          },
          {
            'Opción': 'Desde el código',
            'Cómo conseguirlo': '[Repositorio de GitHub](https://github.com/open-compass/opencompass) y después `pip install -e .`',
          },
          {
            'Opción': 'Versión',
            'Cómo conseguirlo': '[Versión 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            'Opción': 'Web',
            'Cómo conseguirlo': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: 'El proyecto no publica una lista de sistemas compatibles. Sus comprobaciones automáticas corren en Linux e incluyen una compilación en Windows.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que declara el proyecto',
        content: [
          '**Funciones según el proyecto; ninguna se ha probado aquí.**',
        ],
        items: [
          '**Muchos modelos:** modelos abiertos locales y API de varios proveedores.',
          '**Más de 100 conjuntos de datos** de lenguaje y razonamiento.',
          '**Motores:** Hugging Face, LMDeploy y vLLM.',
          '**LLM como juez** para respuestas que las reglas no pueden puntuar.',
          '**Ejecuciones paralelas y distribuidas** para evaluaciones grandes.',
          '**Archivos de resultados** con predicciones y resúmenes en CSV o Markdown.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Lo que sale de tu equipo depende de la configuración.** Los datos se descargan, por ejemplo, del servidor de almacenamiento del proyecto, de Hugging Face o de ModelScope, según la [guía de datos](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md). Con un modelo por API, los prompts van a ese servicio; con un juez por API, también la pregunta, la respuesta de referencia y la salida, según la [guía](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md).',
          'Para trabajar sin conexión, las [preguntas frecuentes](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md) explican cómo copiar una caché completa y arrancar con variables como `HF_HUB_OFFLINE=1`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas indicaciones proceden de la documentación del proyecto. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Límites y lo que no verificamos',
        items: [
          '**Puntuaciones:** no hemos ejecutado benchmarks; este análisis no mide calidad.',
          '**Hardware:** depende del modelo; la documentación no da un mínimo único.',
          '**Telemetría:** no hemos auditado el código ni sus dependencias.',
          '**Sistemas:** no se indica una lista.',
          '**Comparabilidad:** los resultados dependen de prompts, ajustes y versiones de los datos.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            'Aplicación': '[Promptfoo](/es/power-local-llm/promptfoo-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'MIT / gratis, empresa de pago',
            'Diferencia principal': 'Prueba tus prompts y hace red teaming',
          },
          {
            'Aplicación': '[Opik](/es/power-local-llm/opik-review)',
            Plataformas: 'Autoalojado, nube',
            'Precio / licencia': 'Apache-2.0 / gratis y de pago',
            'Diferencia principal': 'Trazas y evaluación de aplicaciones LLM',
          },
          {
            'Aplicación': '[Agenta](/es/power-local-llm/agenta-review)',
            Plataformas: 'Autoalojado, nube',
            'Precio / licencia': 'Núcleo MIT, licencia EE aparte / gratis y de pago',
            'Diferencia principal': 'Gestión de prompts con evaluaciones',
          },
        ],
        note: 'Estas herramientas resuelven problemas en parte distintos: miran tu aplicación; OpenCompass, los benchmarks de modelos. No hemos comparado sus resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis OpenCompass?',
            a: 'Sí, el framework es Apache-2.0. Las API y el hardware se pagan aparte.',
          },
          {
            q: '¿Necesito una GPU?',
            a: 'No para modelos por API. Los modelos locales necesitan hardware acorde.',
          },
          {
            q: '¿Tiene interfaz gráfica?',
            a: 'El flujo documentado usa la terminal y archivos de configuración en Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'OpenCompass encaja si quieres ejecuciones repetibles con muchos modelos y aceptas una instalación en Python. Ejecuta los benchmarks de código en una máquina o un contenedor aislado. Para probar tus prompts o tu aplicación, encaja mejor una herramienta de pruebas o de trazas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de OpenCompass](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme) y [versión 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[Instalación](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md), [evaluación de código](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) y [datos](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[Código de ejecución](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) e [incidencia 2747](https://github.com/open-compass/opencompass/issues/2747), leídos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Promptfoo](/es/power-local-llm/promptfoo-review) — pruebas de prompts y red teaming.',
          '[Análisis de Opik](/es/power-local-llm/opik-review) — trazas y evaluación.',
          '[Análisis de Agenta](/es/power-local-llm/agenta-review) — gestión de prompts.',
          '[Directorio de software de IA local](/es/directory) — más herramientas de IA local.',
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
    title: 'Análise do OpenCompass: executa código do modelo',
    seoTitle: 'Análise do OpenCompass: executa código do modelo',
    intro: 'O [OpenCompass](https://opencompass.org.cn) é um framework Python com licença Apache-2.0 que roda conjuntos de benchmarks em pesos locais ou APIs de modelos e resume as notas. A versão mais recente, 0.5.5, é de 6 de novembro de 2026, e o ramo principal recebeu uma correção em 25 de dezembro de 2026. Esta análise se baseia no repositório e na documentação, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OpenCompass.',
    metaDescription: 'Análise do OpenCompass: framework aberto para avaliar LLMs locais ou via API. Que código é executado, para onde vão os dados e o que configurar.',
    twitterDescription: 'O OpenCompass avalia modelos locais e via API. Testes de código executam a saída do modelo.',
    audience: 'Para desenvolvedores e pesquisadores que querem medir modelos no próprio hardware e saber o que a ferramenta executa e baixa.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass análise',
    targetKeywords: [
      'opencompass análise',
      'avaliação de llm opencompass',
      'instalar opencompass',
      'framework de benchmark llm',
      'avaliar llm local',
      'opencompass modelo local',
      'opencompass ou promptfoo',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**O OpenCompass pode executar código escrito pelo modelo avaliado: o avaliador de código MBPP usa o `exec` do Python, e, para os testes multilíngues HumanEval-X, a documentação indica um serviço Docker para não executar esse código num ambiente de desenvolvimento comum.** **É um framework de benchmarks de linha de comando para quem domina Python, não um app de chat.**',
    quickAnswerTop: {
      pt: {
        question: 'O OpenCompass funciona com modelos locais?',
        answer: 'Sim, segundo o projeto. Ele carrega modelos abertos localmente pelo Hugging Face ou pelos motores LMDeploy e vLLM, e também chama APIs.',
        bullets: [
          'Grátis, Apache-2.0, instalação com pip ou a partir do código.',
          'Mais de 100 conjuntos de dados, segundo o projeto.',
          'Pesos locais ou modelos via API no mesmo fluxo.',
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
        label: 'Antes de instalar o OpenCompass',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o OpenCompass?',
        anchor: 'what-is-opencompass',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos declarados pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limites e o que não verificamos',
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
        label: 'Leituras relacionadas',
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
            text: 'O OpenCompass é um framework que faz perguntas de benchmark a modelos de linguagem e calcula a qualidade das respostas.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um modelo e perguntas num arquivo de configuração ou na linha de comando. A ferramenta coleta as respostas, dá notas e gera uma tabela.',
          },
        ],
        items: [
          'Manutenção: versão 0.5.5 de 6 de novembro de 2026; commits até 25 de dezembro de 2026.',
          'Licença e preço: Apache-2.0, grátis. APIs e hardware à parte.',
          'Instalação: Python 3.9 ou mais novo; recomenda-se o 3.12.',
          'Atenção: alguns benchmarks de código executam código do modelo.',
          'Dados: os conjuntos são baixados; as APIs recebem seus prompts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório e na documentação. A PromptQuorum não instalou nem testou o OpenCompass; velocidade, notas e facilidade de uso não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o OpenCompass',
        content: '**Prepare um ambiente isolado antes da primeira execução e decida onde rodarão os benchmarks de código e os modelos juízes.**',
        items: [
          'Execução de código: o [avaliador MBPP](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) roda código do modelo com `exec` num processo separado. Um processo separado não é um sandbox de segurança; a [documentação](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) indica, para o HumanEval-X, um serviço de avaliação em Docker.',
          'Versão do Python: o [guia de instalação](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) pede Python 3.9 ou mais novo; alguns benchmarks de código exigem Python 3.10.',
          'Motores: LMDeploy e vLLM podem exigir versões diferentes de PyTorch ou CUDA; a documentação sugere um ambiente para cada um.',
          'Um relato de usuário: uma [issue aberta](https://github.com/open-compass/opencompass/issues/2747) diz que uma mudança na comparação rejeita soluções de referência MBPP corretas. Seguia aberta em 25 de dezembro de 2026.',
          'Alternativas: [Promptfoo](/pt/power-local-llm/promptfoo-review), [Opik](/pt/power-local-llm/opik-review) ou [Agenta](/pt/power-local-llm/agenta-review).',
        ],
        note: 'A issue é o relato de um usuário, com uma correção proposta aguardando revisão. Veja o estado dela antes de confiar nas notas MBPP. Isto não é aconselhamento jurídico nem de segurança.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'O que é o OpenCompass?',
        content: [
          '**O OpenCompass reúne configuração de dados e modelos, inferência, pontuação e resumo.** Segundo o projeto, os conjuntos cobrem conhecimento, raciocínio, código, ciência, idiomas, contexto longo e segurança; o VLMEvalKit acrescenta dados de imagem e texto.',
          'A pontuação usa regras ou um segundo modelo como juiz. O código está em [open-compass/opencompass](https://github.com/open-compass/opencompass); os autores também mantêm um portal de benchmarks e um ranking público.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O OpenCompass é um pacote Python gratuito.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Instalação',
            'Como obter': '`pip install -U opencompass`, conforme o [guia de instalação](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)',
          },
          {
            'Opção': 'A partir do código',
            'Como obter': '[Repositório no GitHub](https://github.com/open-compass/opencompass) e depois `pip install -e .`',
          },
          {
            'Opção': 'Versão',
            'Como obter': '[Versão 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: 'O projeto não publica uma lista de sistemas compatíveis. Suas verificações automáticas rodam no Linux e incluem uma compilação no Windows.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos declarados pelo projeto',
        content: [
          '**Recursos conforme o projeto; nenhum foi testado aqui.**',
        ],
        items: [
          '**Muitos modelos:** modelos abertos locais e APIs de vários provedores.',
          '**Mais de 100 conjuntos de dados** de linguagem e raciocínio.',
          '**Motores:** Hugging Face, LMDeploy e vLLM.',
          '**LLM como juiz** para respostas que regras não conseguem avaliar.',
          '**Execuções paralelas e distribuídas** para avaliações grandes.',
          '**Arquivos de resultados** com previsões e resumos em CSV ou Markdown.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O que sai do seu computador depende da configuração.** Os dados vêm, por exemplo, do servidor de armazenamento do projeto, do Hugging Face ou do ModelScope, segundo o [guia de dados](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md). Com um modelo via API, os prompts vão para esse serviço; com um juiz via API, também a pergunta, a resposta de referência e a saída, segundo o [guia](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md).',
          'Para rodar offline, as [perguntas frequentes](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md) descrevem como copiar um cache completo e iniciar com variáveis como `HF_HUB_OFFLINE=1`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Essas informações vêm da documentação do projeto. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites e o que não verificamos',
        items: [
          '**Notas:** não rodamos benchmarks; esta análise não mede qualidade.',
          '**Hardware:** depende do modelo; a documentação não dá um mínimo único.',
          '**Telemetria:** não auditamos o código nem as dependências.',
          '**Sistemas:** nenhuma lista é informada.',
          '**Comparabilidade:** os resultados dependem de prompts, ajustes e versões dos dados.',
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
            Aplicativo: '[Promptfoo](/pt/power-local-llm/promptfoo-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'MIT / grátis, empresarial pago',
            'Principal diferença': 'Testa seus prompts e faz red teaming',
          },
          {
            Aplicativo: '[Opik](/pt/power-local-llm/opik-review)',
            Plataformas: 'Auto-hospedado, nuvem',
            'Preço / licença': 'Apache-2.0 / grátis e pago',
            'Principal diferença': 'Rastreamento e avaliação de apps LLM',
          },
          {
            Aplicativo: '[Agenta](/pt/power-local-llm/agenta-review)',
            Plataformas: 'Auto-hospedado, nuvem',
            'Preço / licença': 'Núcleo MIT, licença EE separada / grátis e pago',
            'Principal diferença': 'Gestão de prompts com avaliações',
          },
        ],
        note: 'As ferramentas resolvem problemas em parte diferentes: olham para o seu aplicativo; o OpenCompass, para benchmarks de modelos. Não comparamos os resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O OpenCompass é grátis?',
            a: 'Sim, o framework é Apache-2.0. APIs e hardware são custos à parte.',
          },
          {
            q: 'Preciso de GPU?',
            a: 'Não para modelos via API. Modelos locais pedem hardware compatível.',
          },
          {
            q: 'Há interface gráfica?',
            a: 'O fluxo documentado usa linha de comando e arquivos de configuração em Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O OpenCompass serve a quem quer execuções repetíveis com muitos modelos e aceita uma instalação em Python. Rode benchmarks de código numa máquina ou contêiner isolado. Para testar seus prompts ou seu aplicativo, uma ferramenta de testes ou de rastreamento serve melhor.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do OpenCompass](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme) e [versão 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[Instalação](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md), [avaliação de código](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) e [dados](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[Código de execução](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) e [issue 2747](https://github.com/open-compass/opencompass/issues/2747), lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Promptfoo](/pt/power-local-llm/promptfoo-review) — testes de prompts e red teaming.',
          '[Análise do Opik](/pt/power-local-llm/opik-review) — rastreamento e avaliação.',
          '[Análise do Agenta](/pt/power-local-llm/agenta-review) — gestão de prompts.',
          '[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local.',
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
    title: 'OpenCompassレビュー：コード評価はモデルの出力を実行',
    seoTitle: 'OpenCompassレビュー：コード評価はモデル出力を実行',
    intro: '[OpenCompass](https://opencompass.org.cn)はApache-2.0のPythonフレームワークで、ローカルの重みやモデルAPIに対してベンチマークを実行し、スコアをまとめます。最新版0.5.5は2026年11月6日公開で、メインブランチには2026年12月25日にも修正がありました。本記事は同日に確認したリポジトリと文書に基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'OpenCompassはローカルやAPIのLLMを評価するオープンソース基盤です。コード評価で実行されるもの、データの行き先、必要な設定を整理します。',
    twitterDescription: 'OpenCompassはローカルとAPIのモデルを評価します。コード評価は出力を実行するため隔離が必要です。',
    audience: '自分の環境でモデルを評価したい開発者・研究者で、ツールが何を実行し取得するか知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass レビュー',
    targetKeywords: [
      'opencompass レビュー',
      'opencompass llm 評価',
      'opencompass インストール',
      'llm ベンチマーク フレームワーク',
      'ローカルllm 評価',
      'opencompass ローカルモデル',
      'opencompass promptfoo 比較',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompassは評価対象のモデルが書いたコードを実行することがあります。MBPPのコード評価器はPythonの`exec`を使い、多言語のHumanEval-Xについて、文書は生成コードを通常の開発環境で動かさないためのDockerサービスを案内しています。** **チャットアプリではなく、Pythonに慣れた人向けのコマンドライン型ベンチマーク基盤です。**',
    quickAnswerTop: {
      ja: {
        question: 'OpenCompassはローカルモデルで使えますか？',
        answer: 'プロジェクトによれば使えます。Hugging FaceやLMDeploy、vLLMでオープンモデルをローカルに読み込み、APIサービスも呼び出せます。',
        bullets: [
          '無料、Apache-2.0。pipまたはソースから導入。',
          'プロジェクトによれば100以上のデータセット。',
          'ローカルの重みもAPIモデルも同じ流れで扱えます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'OpenCompassをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenCompassとは',
        anchor: 'what-is-opencompass',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
        label: '制限と未確認の点',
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
            text: 'OpenCompassは、言語モデルにベンチマークの問題を解かせ、どれだけ正しく答えたかを計算するフレームワークです。',
          },
          {
            type: 'plain-terms',
            text: '設定ファイルかコマンドラインでモデルと問題集を選びます。ツールが回答を集めて採点し、一覧表を書き出します。',
          },
        ],
        items: [
          '保守状況：0.5.5は2026年11月6日公開、メインブランチは2026年12月25日まで更新。',
          'ライセンスと価格：Apache-2.0で無料。API利用料とハードウェアは別。',
          '環境：Python 3.9以上、推奨は3.12。',
          '注意：一部のコード評価はモデルが書いたコードを実行。',
          'データ：データセットは取得し、APIモデルにはプロンプトが送られます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリと文書に基づきます。PromptQuorumはインストールも検証もしていないため、速度・スコア・使いやすさは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'OpenCompassをインストールする前に',
        content: '**初回実行の前に隔離環境を用意し、コード評価と審査モデルをどこで動かすか決めてください。**',
        items: [
          'コード実行：[MBPP評価器](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py)はモデルが書いたコードを別プロセスの`exec`で実行します。別プロセスはセキュリティ上のサンドボックスではありません。[文書](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md)はHumanEval-X向けにDockerの評価サービスを案内しています。',
          'Pythonの版：[導入ガイド](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)はPython 3.9以上を求め、一部のコード評価には3.10が必要です。',
          'バックエンド：LMDeployとvLLMは必要なPyTorchやCUDAが異なることがあり、文書は環境を分けるよう勧めています。',
          '利用者の報告：[未解決のIssue](https://github.com/open-compass/opencompass/issues/2747)は、比較処理の変更で正しいMBPP参照解の一部が不正解になるとしています。2026年12月25日時点で未解決でした。',
          '代替：[Promptfoo](/ja/power-local-llm/promptfoo-review)、[Opik](/ja/power-local-llm/opik-review)、[Agenta](/ja/power-local-llm/agenta-review)。',
        ],
        note: 'このIssueは利用者の報告で、修正案はレビュー待ちでした。MBPPのスコアを使う前に状況を確認してください。これは法的助言やセキュリティ助言ではありません。',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'OpenCompassとは',
        content: [
          '**OpenCompassはデータセットとモデルの設定、推論、採点、集計を一つの流れで扱います。** プロジェクトによれば知識、推論、コーディング、科学、言語、長文脈、安全性を含み、VLMEvalKitで画像と文章のデータも扱えます。',
          '採点はルールか、審査役の別モデルで行います。コードは[open-compass/opencompass](https://github.com/open-compass/opencompass)にあり、開発元はベンチマーク案内サイトと公開ランキングも運営しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**OpenCompassは無料のPythonパッケージです。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'インストール',
            '入手方法': '`pip install -U opencompass`（[導入ガイド](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)）',
          },
          {
            '項目': 'ソースから',
            '入手方法': '[GitHubリポジトリ](https://github.com/open-compass/opencompass)を取得して`pip install -e .`',
          },
          {
            '項目': 'リリース',
            '入手方法': '[バージョン0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: '対応OSの一覧は示されていません。自動テストはLinuxで実行され、Windowsのビルドが一つあります。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        content: [
          '**機能はプロジェクトの説明によるもので、本記事では検証していません。**',
        ],
        items: [
          '**多くのモデル：**ローカルのオープンモデルと複数社のAPI。',
          '**100以上のデータセット：**言語や推論の分野。',
          '**バックエンド：**Hugging Face、LMDeploy、vLLM。',
          '**LLMによる審査：**ルールで採点できない回答向け。',
          '**並列・分散実行：**大規模な評価向け。',
          '**結果ファイル：**問題ごとの予測とCSVやMarkdownの集計。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**外部へ送られる内容は設定次第です。** データセットは[データガイド](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md)によれば、プロジェクトの保存サーバー、Hugging Face、ModelScopeなどから取得します。APIモデルではプロンプトがそのサービスに送られ、APIの審査モデルでは[ガイド](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md)のとおり問題、模範解答、出力も送られます。',
          'オフライン実行は、完全なキャッシュをコピーして`HF_HUB_OFFLINE=1`などの変数で起動する方法が[FAQ](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md)にあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト文書の記載です。PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '制限と未確認の点',
        items: [
          '**スコア：**ベンチマークは実行していません。本記事は品質の測定ではありません。',
          '**ハードウェア：**モデル次第で、文書に一律の最低要件はありません。',
          '**テレメトリ：**コードと依存関係は監査していません。',
          '**OS：**対応一覧の記載はありません。',
          '**比較可能性：**結果はプロンプト、設定、データの版で変わります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Promptfoo](/ja/power-local-llm/promptfoo-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'MIT／無料、企業向けは有料',
            '主な違い': '自分のプロンプトのテストとレッドチーム',
          },
          {
            'アプリ': '[Opik](/ja/power-local-llm/opik-review)',
            '対応環境': 'セルフホスト、クラウド',
            '価格／ライセンス': 'Apache-2.0／無料と有料',
            '主な違い': 'LLMアプリのトレースと評価',
          },
          {
            'アプリ': '[Agenta](/ja/power-local-llm/agenta-review)',
            '対応環境': 'セルフホスト、クラウド',
            '価格／ライセンス': '本体MIT、EE部分は別ライセンス／無料と有料',
            '主な違い': 'プロンプト管理と評価',
          },
        ],
        note: '目的は一部異なります。これらはアプリ側、OpenCompassはモデルのベンチマークが中心です。結果の比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'OpenCompassは無料ですか？',
            a: 'はい、本体はApache-2.0です。API料金とハードウェアは別です。',
          },
          {
            q: 'GPUは必要ですか？',
            a: 'APIモデルなら不要です。ローカルモデルには見合うハードウェアが必要です。',
          },
          {
            q: '画面操作のUIはありますか？',
            a: '文書の手順はコマンドラインとPythonの設定ファイルです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '多くのモデルで再現できる評価を行いたく、Python環境の準備をいとわない人に向きます。コード評価は隔離したマシンかコンテナで実行してください。自分のプロンプトやアプリを試すなら、テストやトレースのツールが適しています。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[OpenCompass公式サイト](https://opencompass.org.cn)。',
          '[README](https://github.com/open-compass/opencompass#readme)と[バージョン0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)。',
          '[導入](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)、[コード評価](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md)、[データ](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md)。',
          '[コード実行のソース](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py)と[Issue 2747](https://github.com/open-compass/opencompass/issues/2747)、2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Promptfooレビュー](/ja/power-local-llm/promptfoo-review) — プロンプトテストとレッドチーム。',
          '[Opikレビュー](/ja/power-local-llm/opik-review) — トレースと評価。',
          '[Agentaレビュー](/ja/power-local-llm/agenta-review) — プロンプト管理。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。',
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
    title: 'OpenCompass 评测：代码评测会运行模型写出的代码',
    seoTitle: 'OpenCompass 评测：代码评测会运行模型写的代码',
    intro: '[OpenCompass](https://opencompass.org.cn) 是采用 Apache-2.0 许可的 Python 框架，对本地模型权重或模型 API 运行基准数据集并汇总分数。最新版本 0.5.5 发布于 2026 年 11 月 6 日，主分支在 2026 年 12 月 25 日仍有代码修复。本文依据当天查阅的代码仓库和文档撰写；PromptQuorum 未安装也未测试 OpenCompass。',
    metaDescription: 'OpenCompass 评测：开源的大模型评测框架，支持本地模型和 API。本文说明代码评测会执行什么、数据流向何处、安装前需要做哪些准备。',
    twitterDescription: 'OpenCompass 可评测本地和 API 模型；代码评测会执行模型输出，需要隔离。',
    audience: '想在自己的硬件上评测模型，并需要了解工具会运行和下载什么的开发者与研究者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass 评测',
    targetKeywords: [
      'opencompass 评测',
      'opencompass 大模型评测',
      'opencompass 安装',
      'llm 基准测试框架',
      '本地大模型评测',
      'opencompass 本地模型',
      'opencompass promptfoo 对比',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompass 可能执行被测模型写出的代码：其 MBPP 代码评测器使用 Python 的 `exec`，针对多语言的 HumanEval-X 测试，文档指向一个 Docker 服务，以避免在日常开发环境中运行模型生成的代码。** **它是面向熟悉 Python 用户的命令行评测框架，不是聊天应用。**',
    quickAnswerTop: {
      zh: {
        question: 'OpenCompass 支持本地模型吗？',
        answer: '项目方称支持。它可通过 Hugging Face 或 LMDeploy、vLLM 后端在本地加载开放权重模型，也可调用 API 服务。',
        bullets: [
          '免费，Apache-2.0，可用 pip 或源码安装。',
          '项目方称收录 100 多个数据集。',
          '本地权重与 API 模型使用同一流程。',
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
        label: '安装 OpenCompass 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenCompass 是什么？',
        anchor: 'what-is-opencompass',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '项目自述的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '局限与未核实之处',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类产品与替代方案',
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
            text: 'OpenCompass 是一个让语言模型回答基准题目、并计算答题水平的框架。',
          },
          {
            type: 'plain-terms',
            text: '你在配置文件或命令行中选择模型和题目，工具收集回答、打分并生成汇总表。',
          },
        ],
        items: [
          '维护情况：0.5.5 版发布于 2026 年 11 月 6 日，主分支提交持续到 2026 年 12 月 25 日。',
          '许可与价格：Apache-2.0，免费；API 费用和硬件另计。',
          '环境：Python 3.9 或更高，文档推荐 3.12。',
          '注意：部分代码评测会运行模型写出的代码。',
          '数据：数据集需下载；API 模型会收到你的提示词。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据代码仓库和文档。PromptQuorum 未安装也未测试 OpenCompass，因此不评价速度、分数和易用性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 OpenCompass 之前',
        content: '**首次运行前先准备隔离环境，并决定代码评测和评审模型在哪里运行。**',
        items: [
          '代码执行：[MBPP 评测器](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py)在单独进程中用 `exec` 运行模型写的代码。单独进程并非安全沙箱；[文档](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md)针对 HumanEval-X 指向 Docker 代码评测服务。',
          'Python 版本：[安装指南](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)要求 Python 3.9 或更高，部分代码评测需要 3.10。',
          '后端：LMDeploy 和 vLLM 可能需要不同的 PyTorch 或 CUDA 版本，文档建议分别建环境。',
          '用户报告：一条[未关闭的 issue](https://github.com/open-compass/opencompass/issues/2747)称，比较逻辑的改动会把部分正确的 MBPP 参考答案判错。截至 2026 年 12 月 25 日仍未关闭。',
          '替代方案：[Promptfoo](/zh/power-local-llm/promptfoo-review)、[Opik](/zh/power-local-llm/opik-review) 或 [Agenta](/zh/power-local-llm/agenta-review)。',
        ],
        note: '该 issue 为用户报告，提出的修复当时在等待审核。依赖 MBPP 分数前请先查看其状态。本文不构成法律或安全建议。',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'OpenCompass 是什么？',
        content: [
          '**OpenCompass 把数据集与模型配置、推理、打分和汇总放在同一流程中。** 项目方称数据集涵盖知识、推理、编程、科学、语言、长上下文和安全，并通过 VLMEvalKit 支持图文数据集。',
          '打分可基于规则，也可由另一个模型担任评审。代码位于 [open-compass/opencompass](https://github.com/open-compass/opencompass)；开发方还运营基准导航站和公开排行榜。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**OpenCompass 是免费的 Python 软件包。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '安装',
            '获取方法': '`pip install -U opencompass`（见[安装指南](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)）',
          },
          {
            '项目': '源码安装',
            '获取方法': '获取 [GitHub 仓库](https://github.com/open-compass/opencompass)后执行 `pip install -e .`',
          },
          {
            '项目': '版本',
            '获取方法': '[0.5.5 版](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            '项目': '官网',
            '获取方法': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: '项目未列出支持的操作系统。其自动检查在 Linux 上运行，并包含一个 Windows 构建任务。',
      },
      features: {
        id: 'key-features',
        title: '项目自述的功能',
        content: [
          '**功能按项目方描述列出，本文未做测试。**',
        ],
        items: [
          '**模型众多：**本地开放权重模型和多家 API 服务。',
          '**100 多个数据集：**覆盖语言与推理等方向。',
          '**后端：**Hugging Face、LMDeploy、vLLM。',
          '**大模型评审：**用于规则无法判分的回答。',
          '**并行与分布式运行：**适合大规模评测。',
          '**结果文件：**逐题预测以及 CSV 或 Markdown 汇总。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**哪些内容离开你的电脑取决于配置。** 据[数据指南](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md)，数据集可能来自项目的存储服务器、Hugging Face 或 ModelScope。使用 API 模型时，提示词会发给该服务；使用 API 评审时，题目、参考答案和模型输出也会发送，见[评审指南](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md)。',
          '离线运行方面，[常见问题](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md)介绍了复制完整缓存并用 `HF_HUB_OFFLINE=1` 等变量启动的方法。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自项目文档。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '局限与未核实之处',
        items: [
          '**分数：**我们没有运行任何评测，本文不是质量测量。',
          '**硬件：**取决于模型，文档未给出统一的最低要求。',
          '**遥测：**我们未审计代码及其依赖。',
          '**操作系统：**未提供支持列表。',
          '**可比性：**结果受提示词、设置和数据版本影响。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类产品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Promptfoo](/zh/power-local-llm/promptfoo-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': 'MIT／免费，企业版付费',
            '主要区别': '测试自己的提示词并做红队测试',
          },
          {
            '应用': '[Opik](/zh/power-local-llm/opik-review)',
            '平台': '自托管、云端',
            '价格／许可证': 'Apache-2.0／免费和付费',
            '主要区别': 'LLM 应用的追踪与评估',
          },
          {
            '应用': '[Agenta](/zh/power-local-llm/agenta-review)',
            '平台': '自托管、云端',
            '价格／许可证': '核心 MIT，EE 部分另行许可／免费和付费',
            '主要区别': '提示词管理与评估',
          },
        ],
        note: '这些工具解决的问题有所不同：它们侧重你的应用，OpenCompass 侧重模型基准。我们未比较其结果。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'OpenCompass 免费吗？',
            a: '免费，框架采用 Apache-2.0。API 费用和硬件另计。',
          },
          {
            q: '需要 GPU 吗？',
            a: '评测 API 模型不需要；本地模型需要与之匹配的硬件。',
          },
          {
            q: '有图形界面吗？',
            a: '文档给出的流程是命令行和 Python 配置文件。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你要对大量模型做可复现的评测，并能接受 Python 环境配置，OpenCompass 是合适的。代码评测请放在隔离的机器或容器里。若要测试自己的提示词或应用，提示词测试或追踪工具更贴近需求。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[OpenCompass 官网](https://opencompass.org.cn)。',
          '[README](https://github.com/open-compass/opencompass#readme) 与 [0.5.5 版](https://github.com/open-compass/opencompass/releases/tag/0.5.5)。',
          '[安装](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)、[代码评测](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md)和[数据](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md)。',
          '[代码执行源码](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py)和 [issue 2747](https://github.com/open-compass/opencompass/issues/2747)，2026 年 12 月 25 日查阅。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Promptfoo 评测](/zh/power-local-llm/promptfoo-review) — 提示词测试与红队测试。',
          '[Opik 评测](/zh/power-local-llm/opik-review) — 追踪与评估。',
          '[Agenta 评测](/zh/power-local-llm/agenta-review) — 提示词管理。',
          '[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。',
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
    title: 'مراجعة OpenCompass: اختبارات الشيفرة تنفّذ ما يكتبه النموذج',
    seoTitle: 'مراجعة OpenCompass: اختبارات البرمجة تنفّذ شيفرة النموذج',
    intro: '[OpenCompass](https://opencompass.org.cn) إطار عمل بلغة Python برخصة Apache-2.0 يشغّل مجموعات اختبار معيارية على أوزان محلية أو واجهات نماذج ويلخّص الدرجات. أحدث إصدار 0.5.5 بتاريخ 6 نوفمبر 2026، وتلقّى الفرع الرئيسي إصلاحاً في 25 ديسمبر 2026. تستند هذه المراجعة إلى المستودع والتوثيق وقد قُرئا في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum الأداة ولم تختبرها.',
    metaDescription: 'مراجعة OpenCompass: إطار مفتوح المصدر لتقييم النماذج المحلية وعبر API. ما الذي يُنفَّذ، وأين تذهب البيانات، وما يجب إعداده قبل البدء.',
    twitterDescription: 'يقيّم OpenCompass النماذج المحلية وعبر API. اختبارات البرمجة تنفّذ مخرجات النموذج فاعزلها.',
    audience: 'للمطورين والباحثين الراغبين في قياس النماذج على أجهزتهم ومعرفة ما تنفّذه الأداة وتنزّله.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة opencompass',
    targetKeywords: [
      'مراجعة opencompass',
      'تقييم النماذج اللغوية opencompass',
      'تثبيت opencompass',
      'إطار اختبارات llm المعيارية',
      'تقييم نموذج محلي',
      'opencompass نموذج محلي',
      'opencompass مقابل promptfoo',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**قد ينفّذ OpenCompass شيفرة كتبها النموذج قيد الاختبار: يستخدم مقيّم MBPP دالة `exec` في Python، وفي اختبارات HumanEval-X متعددة اللغات يشير التوثيق إلى خدمة Docker لتجنّب تشغيل الشيفرة المولّدة في بيئة التطوير المعتادة.** **إنه إطار اختبارات يعمل من سطر الأوامر لمن يجيد Python، وليس تطبيق محادثة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل OpenCompass مع النماذج المحلية؟',
        answer: 'نعم بحسب المشروع. يحمّل النماذج المفتوحة محلياً عبر Hugging Face أو محرّكي LMDeploy وvLLM، ويمكنه استدعاء واجهات API.',
        bullets: [
          'مجاني برخصة Apache-2.0، ويُثبَّت بـ pip أو من المصدر.',
          'أكثر من 100 مجموعة بيانات بحسب المشروع.',
          'أوزان محلية أو نماذج عبر API في المسار نفسه.',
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
        label: 'قبل تثبيت OpenCompass',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو OpenCompass؟',
        anchor: 'what-is-opencompass',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات كما يذكرها المشروع',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الحدود وما لم نتحقق منه',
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
            text: 'OpenCompass إطار يطرح على النماذج اللغوية أسئلة معيارية ويحسب مدى صحة إجاباتها.',
          },
          {
            type: 'plain-terms',
            text: 'تختار نموذجاً ومجموعة أسئلة في ملف إعداد أو من سطر الأوامر، فتجمع الأداة الإجابات وتقيّمها وتكتب جدولاً ملخصاً.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.5.5 في 6 نوفمبر 2026، وآخر تعديلات الفرع الرئيسي حتى 25 ديسمبر 2026.',
          'الرخصة والسعر: Apache-2.0 ومجاني؛ تكاليف API والعتاد منفصلة.',
          'البيئة: Python 3.9 أو أحدث، ويوصى بـ 3.12.',
          'انتبه: بعض اختبارات البرمجة تشغّل شيفرة كتبها النموذج.',
          'البيانات: تُنزَّل المجموعات، وتستلم نماذج API مطالباتك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى المستودع والتوثيق. لم تثبّت PromptQuorum الأداة ولم تختبرها، لذا لا نقيّم السرعة أو الدرجات أو سهولة الاستخدام.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت OpenCompass',
        content: '**أعدّ بيئة معزولة قبل أول تشغيل، وحدّد أين تعمل اختبارات البرمجة والنماذج الحَكَم.**',
        items: [
          'تنفيذ الشيفرة: يشغّل [مقيّم MBPP](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) شيفرة النموذج بدالة `exec` في عملية منفصلة، وهي ليست صندوقاً رملياً أمنياً؛ ويشير [التوثيق](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) في مسارات HumanEval-X إلى خدمة تقييم عبر Docker.',
          'إصدار Python: يشترط [دليل التثبيت](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) الإصدار 3.9 أو أحدث، وبعض اختبارات البرمجة تحتاج 3.10.',
          'المحرّكات: قد يحتاج LMDeploy وvLLM إلى إصدارات مختلفة من PyTorch أو CUDA، ويقترح التوثيق بيئة لكل منهما.',
          'بلاغ مستخدم: يقول [بلاغ مفتوح](https://github.com/open-compass/opencompass/issues/2747) إن تغييراً في دالة المقارنة يرفض بعض حلول MBPP المرجعية الصحيحة. وكان مفتوحاً في 25 ديسمبر 2026.',
          'البدائل: [Promptfoo](/ar/power-local-llm/promptfoo-review) أو [Opik](/ar/power-local-llm/opik-review) أو [Agenta](/ar/power-local-llm/agenta-review).',
        ],
        note: 'البلاغ رواية مستخدم مع إصلاح مقترح كان ينتظر المراجعة. تحقّق من حالته قبل الاعتماد على درجات MBPP. وهذا ليس استشارة قانونية أو أمنية.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'ما هو OpenCompass؟',
        content: [
          '**يجمع OpenCompass إعداد البيانات والنماذج والاستدلال والتقييم والتلخيص في مسار واحد.** بحسب المشروع تغطي المجموعات المعرفة والاستدلال والبرمجة والعلوم واللغة والسياق الطويل والأمان، ويضيف VLMEvalKit بيانات الصور والنص.',
          'يجري التقييم بقواعد أو بنموذج ثانٍ يعمل حَكَماً. الشيفرة في [open-compass/opencompass](https://github.com/open-compass/opencompass)، ويدير القائمون عليه أيضاً بوابة للاختبارات وقائمة تصنيف عامة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**OpenCompass حزمة Python مجانية.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'التثبيت',
            'كيفية الحصول عليه': '`pip install -U opencompass` بحسب [دليل التثبيت](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)',
          },
          {
            'الخيار': 'من المصدر',
            'كيفية الحصول عليه': 'نزّل [مستودع GitHub](https://github.com/open-compass/opencompass) ثم `pip install -e .`',
          },
          {
            'الخيار': 'الإصدار',
            'كيفية الحصول عليه': '[الإصدار 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: 'لا ينشر المشروع قائمة بأنظمة التشغيل المدعومة. تعمل فحوصه الآلية على Linux وتتضمن مهمة بناء على Windows.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**الميزات كما يصفها المشروع، ولم تُختبر هنا.**',
        ],
        items: [
          '**نماذج كثيرة:** نماذج مفتوحة محلية وواجهات API من عدة مزوّدين.',
          '**أكثر من 100 مجموعة بيانات** في اللغة والاستدلال.',
          '**المحرّكات:** Hugging Face وLMDeploy وvLLM.',
          '**نموذج حَكَم** للإجابات التي لا تقيّمها القواعد.',
          '**تشغيل متوازٍ وموزّع** للتقييمات الكبيرة.',
          '**ملفات نتائج** بتوقعات كل سؤال وملخصات CSV أو Markdown.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**ما يغادر جهازك يتوقف على إعدادك.** تأتي البيانات مثلاً من خادم تخزين المشروع أو Hugging Face أو ModelScope بحسب [دليل البيانات](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md). مع نموذج API تذهب المطالبات إلى تلك الخدمة، ومع حَكَم عبر API يذهب السؤال والإجابة المرجعية ومخرج النموذج أيضاً بحسب [الدليل](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md).',
          'للعمل دون اتصال، تشرح [الأسئلة الشائعة](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md) نسخ ذاكرة مؤقتة كاملة والتشغيل بمتغيرات مثل `HF_HUB_OFFLINE=1`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه المعلومات من توثيق المشروع. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'الحدود وما لم نتحقق منه',
        items: [
          '**الدرجات:** لم نشغّل أي اختبار، وهذه المراجعة ليست قياساً للجودة.',
          '**العتاد:** يتوقف على النموذج، ولا يذكر التوثيق حداً أدنى موحداً.',
          '**القياس عن بُعد:** لم ندقّق الشيفرة ولا اعتمادياتها.',
          '**أنظمة التشغيل:** لا توجد قائمة معلنة.',
          '**قابلية المقارنة:** تتأثر النتائج بالمطالبات والإعدادات وإصدارات البيانات.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Promptfoo](/ar/power-local-llm/promptfoo-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'MIT / مجاني، ونسخة مؤسسية مدفوعة',
            'الفرق الرئيسي': 'اختبار مطالباتك واختبارات الهجوم',
          },
          {
            'التطبيق': '[Opik](/ar/power-local-llm/opik-review)',
            'المنصات': 'استضافة ذاتية وسحابة',
            'السعر / الترخيص': 'Apache-2.0 / مجاني ومدفوع',
            'الفرق الرئيسي': 'تتبّع تطبيقات LLM وتقييمها',
          },
          {
            'التطبيق': '[Agenta](/ar/power-local-llm/agenta-review)',
            'المنصات': 'استضافة ذاتية وسحابة',
            'السعر / الترخيص': 'النواة MIT وجزء EE برخصة منفصلة / مجاني ومدفوع',
            'الفرق الرئيسي': 'إدارة المطالبات مع التقييم',
          },
        ],
        note: 'تحل هذه الأدوات مشكلات مختلفة جزئياً: تركّز على تطبيقك، بينما يركّز OpenCompass على اختبار النماذج. لم نقارن نتائجها.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل OpenCompass مجاني؟',
            a: 'نعم، الإطار برخصة Apache-2.0. تكاليف API والعتاد منفصلة.',
          },
          {
            q: 'هل أحتاج إلى GPU؟',
            a: 'ليس لنماذج API. النماذج المحلية تحتاج عتاداً يناسبها.',
          },
          {
            q: 'هل له واجهة رسومية؟',
            a: 'المسار الموثّق هو سطر الأوامر وملفات إعداد Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب OpenCompass من يريد اختبارات قابلة للتكرار على نماذج كثيرة ويقبل إعداد Python. شغّل اختبارات البرمجة على جهاز أو حاوية معزولة. وإذا أردت اختبار مطالباتك أو تطبيقك فأداة اختبار أو تتبّع أقرب إلى حاجتك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع OpenCompass](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme) و[الإصدار 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[التثبيت](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md) و[تقييم الشيفرة](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md) و[البيانات](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[شيفرة التنفيذ](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py) و[البلاغ 2747](https://github.com/open-compass/opencompass/issues/2747)، قُرئا في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Promptfoo](/ar/power-local-llm/promptfoo-review) — اختبار المطالبات والهجمات.',
          '[مراجعة Opik](/ar/power-local-llm/opik-review) — التتبّع والتقييم.',
          '[مراجعة Agenta](/ar/power-local-llm/agenta-review) — إدارة المطالبات.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — أدوات ذكاء اصطناعي محلي أخرى.',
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
    title: 'OpenCompass 리뷰: 코드 평가는 모델이 쓴 코드를 실행합니다',
    seoTitle: 'OpenCompass 리뷰: 코드 평가는 모델이 쓴 코드를 실행',
    intro: '[OpenCompass](https://opencompass.org.cn)는 Apache-2.0 라이선스의 Python 프레임워크로, 로컬 모델 가중치나 모델 API에 벤치마크를 실행하고 점수를 정리합니다. 최신 버전 0.5.5는 2026년 11월 6일에 공개되었고 메인 브랜치에는 2026년 12월 25일에도 수정이 있었습니다. 이 글은 같은 날 확인한 저장소와 문서를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'OpenCompass 리뷰: 로컬과 API 모델을 평가하는 오픈소스 프레임워크입니다. 무엇이 실행되고 데이터가 어디로 가며 무엇을 준비해야 하는지 정리합니다.',
    twitterDescription: 'OpenCompass는 로컬·API 모델을 평가합니다. 코드 평가는 모델 출력을 실행하므로 격리하세요.',
    audience: '자신의 하드웨어에서 모델을 평가하려 하며 도구가 무엇을 실행하고 내려받는지 알아야 하는 개발자와 연구자.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'opencompass 리뷰',
    targetKeywords: [
      'opencompass 리뷰',
      'opencompass llm 평가',
      'opencompass 설치',
      'llm 벤치마크 프레임워크',
      '로컬 llm 평가',
      'opencompass 로컬 모델',
      'opencompass promptfoo 비교',
    ],
    current_models_mentioned: [
      'Qwen',
      'Llama',
      'DeepSeek',
      'Gemma',
      'Mistral',
    ],
    current_hardware_mentioned: [
      'Linux PC',
      'Windows PC',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**OpenCompass는 평가 대상 모델이 작성한 코드를 실행할 수 있습니다. MBPP 코드 평가기는 Python의 `exec`를 사용하며, 다국어 HumanEval-X 평가에 대해 문서는 생성된 코드를 일반 개발 환경에서 실행하지 않도록 Docker 서비스를 안내합니다.** **채팅 앱이 아니라 Python에 익숙한 사용자를 위한 명령줄 벤치마크 프레임워크입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'OpenCompass는 로컬 모델을 지원하나요?',
        answer: '프로젝트에 따르면 지원합니다. Hugging Face나 LMDeploy, vLLM 백엔드로 공개 가중치 모델을 로컬에서 불러오며 API 서비스도 호출합니다.',
        bullets: [
          '무료, Apache-2.0. pip 또는 소스로 설치.',
          '프로젝트에 따르면 100개 이상의 데이터셋.',
          '로컬 가중치와 API 모델을 같은 흐름에서 사용.',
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
        label: 'OpenCompass 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenCompass란?',
        anchor: 'what-is-opencompass',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '한계와 확인하지 못한 점',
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
            text: 'OpenCompass는 언어 모델에 벤치마크 문제를 풀게 하고 얼마나 잘 답했는지 계산하는 프레임워크입니다.',
          },
          {
            type: 'plain-terms',
            text: '설정 파일이나 명령줄에서 모델과 문제를 고르면 도구가 답을 모아 채점하고 요약표를 만듭니다.',
          },
        ],
        items: [
          '유지 관리: 0.5.5는 2026년 11월 6일 공개, 메인 브랜치 커밋은 2026년 12월 25일까지.',
          '라이선스와 가격: Apache-2.0 무료. API 비용과 하드웨어는 별도.',
          '환경: Python 3.9 이상, 권장은 3.12.',
          '주의: 일부 코드 벤치마크는 모델이 쓴 코드를 실행합니다.',
          '데이터: 데이터셋은 내려받고, API 모델에는 프롬프트가 전송됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소와 문서를 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았으므로 속도, 점수, 사용성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'OpenCompass 설치 전 확인 사항',
        content: '**첫 실행 전에 격리된 환경을 준비하고, 코드 벤치마크와 심사 모델을 어디에서 돌릴지 정하십시오.**',
        items: [
          '코드 실행: [MBPP 평가기](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py)는 모델이 쓴 코드를 별도 프로세스에서 `exec`로 실행합니다. 별도 프로세스는 보안 샌드박스가 아닙니다. [문서](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md)는 HumanEval-X용으로 Docker 코드 평가 서비스를 안내합니다.',
          'Python 버전: [설치 안내](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md)는 3.9 이상을 요구하며 일부 코드 벤치마크는 3.10이 필요합니다.',
          '백엔드: LMDeploy와 vLLM은 서로 다른 PyTorch나 CUDA 버전이 필요할 수 있어 문서는 환경 분리를 권합니다.',
          '사용자 보고: [미해결 이슈](https://github.com/open-compass/opencompass/issues/2747)는 비교 로직 변경으로 올바른 MBPP 참조 해답 일부가 오답 처리된다고 합니다. 2026년 12월 25일 기준 미해결이었습니다.',
          '대안: [Promptfoo](/ko/power-local-llm/promptfoo-review), [Opik](/ko/power-local-llm/opik-review), [Agenta](/ko/power-local-llm/agenta-review).',
        ],
        note: '해당 이슈는 사용자 보고이며 제안된 수정은 검토를 기다리고 있었습니다. MBPP 점수를 믿기 전에 상태를 확인하십시오. 이는 법률 또는 보안 자문이 아닙니다.',
      },
      overview: {
        id: 'what-is-opencompass',
        title: 'OpenCompass란?',
        content: [
          '**OpenCompass는 데이터셋과 모델 설정, 추론, 채점, 요약을 한 흐름에서 처리합니다.** 프로젝트에 따르면 지식, 추론, 코딩, 과학, 언어, 긴 문맥, 안전성을 아우르며 VLMEvalKit으로 이미지·텍스트 데이터도 다룹니다.',
          '채점은 규칙 또는 심사 역할의 두 번째 모델로 합니다. 코드는 [open-compass/opencompass](https://github.com/open-compass/opencompass)에 있으며 개발 측은 벤치마크 안내 사이트와 공개 순위표도 운영합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**OpenCompass는 무료 Python 패키지입니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '설치',
            '받는 방법': '`pip install -U opencompass` ([설치 안내](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md))',
          },
          {
            '항목': '소스 설치',
            '받는 방법': '[GitHub 저장소](https://github.com/open-compass/opencompass)를 받은 뒤 `pip install -e .`',
          },
          {
            '항목': '릴리스',
            '받는 방법': '[버전 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[opencompass.org.cn](https://opencompass.org.cn)',
          },
        ],
        note: '지원 운영체제 목록은 공개되어 있지 않습니다. 자동 검사는 Linux에서 실행되며 Windows 빌드 작업이 하나 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        content: [
          '**프로젝트 설명에 따른 기능이며 이 글에서 시험하지 않았습니다.**',
        ],
        items: [
          '**다양한 모델:** 로컬 공개 모델과 여러 업체의 API.',
          '**100개 이상의 데이터셋:** 언어와 추론 분야.',
          '**백엔드:** Hugging Face, LMDeploy, vLLM.',
          '**LLM 심사:** 규칙으로 채점하기 어려운 답변용.',
          '**병렬·분산 실행:** 대규모 평가용.',
          '**결과 파일:** 문항별 예측과 CSV 또는 Markdown 요약.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**컴퓨터 밖으로 나가는 내용은 설정에 달려 있습니다.** [데이터 안내](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md)에 따르면 데이터셋은 프로젝트 저장 서버, Hugging Face, ModelScope 등에서 내려받습니다. API 모델을 쓰면 프롬프트가 해당 서비스로 가고, API 심사 모델을 쓰면 [안내](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/llm_judge.md)대로 문제, 참조 답, 모델 출력도 전송됩니다.',
          '오프라인 실행은 완전한 캐시를 복사한 뒤 `HF_HUB_OFFLINE=1` 같은 변수로 시작하는 방법이 [FAQ](https://github.com/open-compass/opencompass/blob/main/docs/en/faq/index.md)에 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서의 설명입니다. PromptQuorum은 네트워크 통신을 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '한계와 확인하지 못한 점',
        items: [
          '**점수:** 벤치마크를 실행하지 않았으며 이 글은 품질 측정이 아닙니다.',
          '**하드웨어:** 모델에 따라 다르며 문서에 공통 최소 사양은 없습니다.',
          '**원격 측정:** 코드와 의존성을 감사하지 않았습니다.',
          '**운영체제:** 지원 목록이 없습니다.',
          '**비교 가능성:** 결과는 프롬프트, 설정, 데이터 버전에 따라 달라집니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Promptfoo](/ko/power-local-llm/promptfoo-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'MIT / 무료, 기업용 유료',
            '주요 차이': '직접 만든 프롬프트 테스트와 레드팀',
          },
          {
            '앱': '[Opik](/ko/power-local-llm/opik-review)',
            '플랫폼': '자체 호스팅, 클라우드',
            '가격 / 라이선스': 'Apache-2.0 / 무료 및 유료',
            '주요 차이': 'LLM 앱 추적과 평가',
          },
          {
            '앱': '[Agenta](/ko/power-local-llm/agenta-review)',
            '플랫폼': '자체 호스팅, 클라우드',
            '가격 / 라이선스': '본체 MIT, EE 부분 별도 라이선스 / 무료 및 유료',
            '주요 차이': '프롬프트 관리와 평가',
          },
        ],
        note: '해결하는 문제가 일부 다릅니다. 이 도구들은 애플리케이션, OpenCompass는 모델 벤치마크 중심입니다. 결과는 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'OpenCompass는 무료인가요?',
            a: '예, 프레임워크는 Apache-2.0입니다. API 비용과 하드웨어는 별도입니다.',
          },
          {
            q: 'GPU가 필요한가요?',
            a: 'API 모델에는 필요 없습니다. 로컬 모델은 모델에 맞는 하드웨어가 필요합니다.',
          },
          {
            q: '그래픽 화면이 있나요?',
            a: '문서화된 방식은 명령줄과 Python 설정 파일입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '여러 모델을 반복 가능한 방식으로 평가하려 하고 Python 설정을 감수할 수 있다면 OpenCompass가 맞습니다. 코드 벤치마크는 격리된 컴퓨터나 컨테이너에서 실행하십시오. 자신의 프롬프트나 앱을 시험하려면 프롬프트 테스트나 추적 도구가 더 가깝습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[OpenCompass 웹사이트](https://opencompass.org.cn).',
          '[README](https://github.com/open-compass/opencompass#readme)와 [버전 0.5.5](https://github.com/open-compass/opencompass/releases/tag/0.5.5).',
          '[설치](https://github.com/open-compass/opencompass/blob/main/docs/en/get_started/installation.md), [코드 평가](https://github.com/open-compass/opencompass/blob/main/docs/en/evaluation/code_eval.md), [데이터](https://github.com/open-compass/opencompass/blob/main/docs/en/user_guides/data_and_cache.md).',
          '[코드 실행 소스](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py)와 [이슈 2747](https://github.com/open-compass/opencompass/issues/2747), 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Promptfoo 리뷰](/ko/power-local-llm/promptfoo-review) — 프롬프트 테스트와 레드팀.',
          '[Opik 리뷰](/ko/power-local-llm/opik-review) — 추적과 평가.',
          '[Agenta 리뷰](/ko/power-local-llm/agenta-review) — 프롬프트 관리.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
