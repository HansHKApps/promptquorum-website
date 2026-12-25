// SDMetrics Review (DataCebo)
// Slug: sdmetrics-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/sdv-dev/SDMetrics (README, pyproject.toml, releases, v0.33.1 source,
// issues #934 and #973), docs.sdv.dev/sdmetrics (installation, quality, diagnostic, privacy, enterprise pages), datacebo.com/privacy-policy/.
// Latest release 0.33.1 (2026-11-25) -> no stale warning. No prices: the library is free; SDV Premium states no price.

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
    originalSource: 'https://docs.sdv.dev/sdmetrics',
    nugget: {
      angle: 'check this before trusting a privacy score',
      fact: 'In 0.33.1 the two DCR privacy metrics also sample the real reference data when num_rows_subsample is set; an open user report (issue #934) says this moves the score towards protected.',
      sourceUrl: 'https://github.com/sdv-dev/SDMetrics/issues/934',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    title: 'SDMetrics: Check This Before Trusting a Privacy Score',
    seoTitle: 'SDMetrics: Check This Before Trusting a Privacy Score',
    intro: 'SDMetrics is an open-source Python library that compares synthetic tabular data with the real data it imitates, maintained by [DataCebo](https://datacebo.com). This review is based on the official documentation, the GitHub repository, the 0.33.1 source files and DataCebo\'s privacy policy, read on 25 December 2026; PromptQuorum has not installed or tested SDMetrics.',
    metaDescription: 'A user report says SDMetrics row subsampling can make copied records look safer in two privacy scores. The docs also list an older Python range.',
    twitterDescription: 'SDMetrics review: what an open user report says about subsampled privacy scores, and what to set before you rely on them.',
    audience: 'Data scientists who generate synthetic data and want to check its quality and privacy on their own machine before sharing it.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'sdmetrics review',
    targetKeywords: [
      'sdmetrics review',
      'sdmetrics privacy metrics',
      'sdmetrics quality report',
      'sdmetrics install',
      'synthetic data evaluation',
      'dcr privacy metric',
      'sdmetrics python version',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Before you rely on an SDMetrics privacy score, leave row subsampling off: an open user report says it can make copied records look safer in two of the metrics.** **The library itself is free, MIT-licensed and runs in your own Python environment.**',
    quickAnswerTop: {
      en: {
        question: 'Can you trust the SDMetrics privacy scores?',
        answer: 'Treat them as statistical indicators, not as proof of safety, and compute the two distance-to-closest-record metrics on the full data.',
        bullets: [
          'Install it with pip or conda; it is a Python library, not a desktop app.',
          'It does not matter which tool generated your synthetic data.',
          'Quality and Diagnostic reports give scores and charts.',
          'A privacy score is not a legal assessment.',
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
        label: 'Before You Install SDMetrics',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SDMetrics?',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Privacy Scores: What Subsampling Changes',
        anchor: 'privacy-score',
      },
      {
        label: 'Reports: What They Cover',
        anchor: 'reports',
      },
      {
        label: 'Data Flow and Cost',
        anchor: 'data-flow',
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
            text: 'SDMetrics is a Python library that scores how closely synthetic data matches real data and how much it may reveal.',
          },
          {
            type: 'plain-terms',
            text: 'You give it your real table, the generated table and a short description of the columns, and it returns scores you can inspect.',
          },
        ],
        items: [
          'License and price: the library is MIT and free to install.',
          'Maintenance: version 0.33.1 was released on 25 November 2026, so no stale-project warning applies.',
          'Maker: DataCebo, Inc., Boston, United States; the project began at MIT in 2016.',
          'Data: it runs in your own Python environment; a privacy score is a statistical indicator, not a guarantee.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SDMetrics',
        content: [
          '**Check the privacy-metric settings, your Python version and what the reports leave out.**',
        ],
        items: [
          'Easy to miss: the subsampling problem described under [Privacy Scores](#privacy-score).',
          'Python: the [installation page](https://docs.sdv.dev/sdmetrics/getting-started/installation) says it was developed and tested on 3.8 to 3.13, while the [0.33.1 package file](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml) requires 3.10 up to 3.14.',
          'Be careful: saved reports are Python pickle files, so only load a report file you trust.',
          'Maturity: the package file still labels the project "Pre-Alpha".',
          'Alternatives: [Kiln](/power-local-llm/kiln-review) if you want to generate and evaluate data in one app.',
          'What this page adds: the privacy-score caveat and the version mismatch next to each other.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'What Is SDMetrics?',
        content: [
          '**SDMetrics measures synthetic data against the real data it is meant to imitate.** The [README](https://github.com/sdv-dev/SDMetrics#readme) describes it as model-agnostic: it does not need to know how the synthetic data was made.',
          'It is part of the Synthetic Data Vault project and is owned by DataCebo. The code is on [GitHub](https://github.com/sdv-dev/SDMetrics); the [documentation](https://docs.sdv.dev/sdmetrics) covers single tables, linked tables and sequences.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**SDMetrics is installed as a Python package. There is no installer and no graphical app.**',
          'A virtual environment keeps its dependencies separate:',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'pip',
            'How to get it': 'pip install sdmetrics',
          },
          {
            Option: 'conda',
            'How to get it': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            Option: 'Source',
            'How to get it': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            Option: 'Website',
            'How to get it': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: 'Latest release: [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). Some metrics need the optional torch or xgboost extras. The project tests on macOS, Linux and Windows in its CI workflows.',
      },
      score: {
        id: 'privacy-score',
        title: 'Privacy Scores: What Subsampling Changes',
        content: [
          '**Two metrics, DCRBaselineProtection and DCROverfittingProtection, check how close synthetic rows sit to real rows.** Both offer num_rows_subsample to save time.',
          'In the [0.33.1 source](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), that setting draws a random sample of the real reference data as well as of the synthetic data. An [open user report](https://github.com/sdv-dev/SDMetrics/issues/934) argues that a copied record can then go unnoticed because its source row was left out, which pushes the score towards "protected". We read the code and the report but did not reproduce the effect, and we saw no maintainer reply on the issue.',
        ],
        items: [
          '**Default:** num_rows_subsample is not set, so all rows are used.',
          '**If the data is too large:** treat a subsampled score as a rough estimate and do not use it to approve a release.',
          '**Scope:** the report concerns these two metrics, not the quality report.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A score near 1.0 does not show that no real record was copied. The [privacy overview](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) says these metrics rest on statistical patterns and leaves the decision to you.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'Reports: What They Cover',
        content: [
          '**The two built-in reports cover validity and statistical similarity; privacy metrics are run separately.**',
        ],
        items: [
          '**[Diagnostic report](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic):** data validity, constraint rules, table structure and relationships. The docs expect 100% here.',
          '**[Quality report](https://docs.sdv.dev/sdmetrics/data-metrics/quality):** column shapes and pair trends, plus cardinality and cross-table trends for linked tables.',
          '**Open question:** a [user report](https://github.com/sdv-dev/SDMetrics/issues/973) says numeric columns are binned separately for real and synthetic data in Column Pair Trends, which can shift that score.',
          '**Metadata matters:** the docs warn that wrong column types lead to the wrong metrics and inaccurate scores.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Data Flow and Cost',
        content: [
          '**SDMetrics works on data frames inside your own Python process.** A text search of the 0.33.1 package for common HTTP and telemetry imports found none; that is a reading of the code, not a network test.',
          'The library is free. DataCebo also describes [domain-specific reports](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports) as part of a paid SDV Premium offering that is still under development. The DataCebo privacy policy covers the company\'s website and services.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Data scientists** who need repeatable quality numbers for synthetic tables.',
          '**Teams comparing generators** on the same real data.',
          '**Developers** who want validity checks in a test pipeline.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Score accuracy.** We ran no metric on any data.',
          '**Speed and memory on large tables.** The sources we read state no requirement.',
          '**Compliance value.** Nothing we read says a score satisfies a data protection law.',
          '**Not a good fit:** anyone who wants a point-and-click tool or a ready-made release decision.',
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
            App: '[Kiln](/power-local-llm/kiln-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free tier / mixed license',
            'Key difference': 'Generates data and runs evals',
          },
          {
            App: '[FiftyOne](/power-local-llm/fiftyone-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Apache-2.0 / paid platform',
            'Key difference': 'Curates vision datasets',
          },
        ],
        note: 'Neither is a drop-in replacement for SDMetrics, and none was tested against it.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need the SDV library to use SDMetrics?',
            a: 'No. The README says it can score synthetic data from any source; you supply the metadata as a Python dictionary.',
          },
          {
            q: 'Can I try it without my own data?',
            a: 'Yes. load_demo() loads sample real and synthetic data that ship inside the package.',
          },
          {
            q: 'Can I save a report and open it later?',
            a: 'Yes, with save() and load(). Because the file is a pickle, never load one from an unknown sender.',
          },
          {
            q: 'Is there a command line?',
            a: 'The package registers an sdmetrics command, but the examples in the README use Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'SDMetrics is a maintained, MIT-licensed way to put numbers on synthetic data inside your own Python environment. Use it to find broken columns and to compare generators. Do not treat a privacy score as clearance: compute it on the full data, read the open issues and add your own checks before you share anything sensitive.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SDMetrics README](https://github.com/sdv-dev/SDMetrics#readme), [release 0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1) and [package file](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml), read 25 December 2026.',
          '[Documentation](https://docs.sdv.dev/sdmetrics): [installation](https://docs.sdv.dev/sdmetrics/getting-started/installation), [quality](https://docs.sdv.dev/sdmetrics/data-metrics/quality), [diagnostic](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) and [privacy](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) pages.',
          '[Privacy metric source files](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), [issue #934](https://github.com/sdv-dev/SDMetrics/issues/934) and [issue #973](https://github.com/sdv-dev/SDMetrics/issues/973), both open user reports.',
          '[DataCebo privacy policy](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Kiln Review](/power-local-llm/kiln-review): data generation and evals in one app.',
          '[FiftyOne Review](/power-local-llm/fiftyone-review): curating vision datasets.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'SDMetrics: Check This Before Trusting a Privacy Score',
      description: 'A user report says SDMetrics row subsampling can make copied records look safer in two privacy scores. The docs also list an older Python range.',
      url: 'https://www.promptquorum.com/power-local-llm/sdmetrics-review',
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
        audienceType: 'Data scientists and developers evaluating tabular synthetic data',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'SDMetrics',
          url: 'https://docs.sdv.dev/sdmetrics',
          softwareVersion: '0.33.1',
          operatingSystem: 'macOS, Windows, Linux',
          applicationCategory: 'DeveloperApplication',
          license: 'https://opensource.org/license/mit',
        },
        {
          '@type': 'Thing',
          name: 'Synthetic data evaluation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/sdmetrics-review',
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
          name: 'SDMetrics Review',
          item: 'https://www.promptquorum.com/power-local-llm/sdmetrics-review',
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
    title: 'SDMetrics: Vor dem Datenschutz-Score genau prüfen',
    seoTitle: 'SDMetrics: Vor dem Datenschutz-Score genau prüfen',
    intro: 'SDMetrics ist eine quelloffene Python-Bibliothek, die synthetische Tabellendaten mit den echten Daten vergleicht, die sie nachbilden; gepflegt wird sie von [DataCebo](https://datacebo.com). Diese Rezension stützt sich auf die offizielle Dokumentation, das GitHub-Repository, die Quelldateien der Version 0.33.1 und die Datenschutzerklärung von DataCebo, gelesen am 25. Dezember 2026; PromptQuorum hat SDMetrics weder installiert noch getestet.',
    metaDescription: 'Laut Nutzerbericht kann Zeilen-Sampling in SDMetrics kopierte Datensätze in zwei Datenschutz-Scores sicherer wirken lassen. Python-Angaben weichen ab.',
    twitterDescription: 'SDMetrics-Test: Was ein offener Nutzerbericht über Datenschutz-Scores mit Sampling sagt und was Sie vorher einstellen sollten.',
    audience: 'Data Scientists, die synthetische Daten erzeugen und Qualität und Datenschutz vor der Weitergabe auf dem eigenen Rechner prüfen wollen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'sdmetrics test',
    targetKeywords: [
      'sdmetrics test',
      'sdmetrics datenschutz metriken',
      'sdmetrics quality report',
      'sdmetrics installieren',
      'synthetische daten bewerten',
      'dcr datenschutz metrik',
      'sdmetrics python version',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Bevor Sie sich auf einen Datenschutz-Score von SDMetrics verlassen, lassen Sie das Zeilen-Sampling ausgeschaltet: Laut einem offenen Nutzerbericht kann es kopierte Datensätze in zwei Metriken sicherer wirken lassen.** **Die Bibliothek selbst ist kostenlos, steht unter MIT-Lizenz und läuft in Ihrer eigenen Python-Umgebung.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man den Datenschutz-Scores von SDMetrics trauen?',
        answer: 'Verstehen Sie sie als statistische Hinweise, nicht als Sicherheitsnachweis, und berechnen Sie die beiden Abstandsmetriken auf den vollständigen Daten.',
        bullets: [
          'Installation per pip oder conda; es ist eine Python-Bibliothek, keine Desktop-App.',
          'Welches Werkzeug die synthetischen Daten erzeugt hat, spielt keine Rolle.',
          'Qualitäts- und Diagnosebericht liefern Werte und Diagramme.',
          'Ein Datenschutz-Score ist keine rechtliche Bewertung.',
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
        label: 'Vor der Installation von SDMetrics',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SDMetrics?',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Datenschutz-Scores: Was Sampling ändert',
        anchor: 'privacy-score',
      },
      {
        label: 'Was die Berichte abdecken',
        anchor: 'reports',
      },
      {
        label: 'Datenfluss und Kosten',
        anchor: 'data-flow',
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
            text: 'SDMetrics ist eine Python-Bibliothek, die bewertet, wie gut synthetische Daten zu echten passen und wie viel sie preisgeben könnten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie übergeben die echte Tabelle, die erzeugte Tabelle und eine kurze Spaltenbeschreibung und erhalten prüfbare Werte.',
          },
        ],
        items: [
          'Lizenz und Preis: Die Bibliothek steht unter MIT und ist kostenlos installierbar.',
          'Pflege: Version 0.33.1 erschien am 25. November 2026, ein Veraltet-Hinweis ist daher nicht nötig.',
          'Anbieter: DataCebo, Inc., Boston, USA; das Projekt begann 2016 am MIT.',
          'Daten: Alles läuft in Ihrer Python-Umgebung; ein Datenschutz-Score ist ein statistischer Hinweis, keine Garantie.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von SDMetrics',
        content: [
          '**Prüfen Sie die Einstellungen der Datenschutz-Metriken, Ihre Python-Version und was die Berichte nicht abdecken.**',
        ],
        items: [
          'Leicht zu übersehen: das Sampling-Problem unter [Datenschutz-Scores](#privacy-score).',
          'Python: Laut [Installationsseite](https://docs.sdv.dev/sdmetrics/getting-started/installation) wurde mit 3.8 bis 3.13 entwickelt und getestet, die [Paketdatei von 0.33.1](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml) verlangt dagegen 3.10 bis 3.14.',
          'Vorsicht: Gespeicherte Berichte sind Python-Pickle-Dateien; laden Sie nur Dateien, denen Sie vertrauen.',
          'Reifegrad: Die Paketdatei führt das Projekt noch als „Pre-Alpha“.',
          'Alternative: [Kiln](/de/power-local-llm/kiln-review), wenn Sie Daten in einer App erzeugen und bewerten möchten.',
          'Was diese Seite ergänzt: den Score-Vorbehalt und die Versionsabweichung nebeneinander.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'Was ist SDMetrics?',
        content: [
          '**SDMetrics misst synthetische Daten an den echten Daten, die sie nachbilden sollen.** Das [README](https://github.com/sdv-dev/SDMetrics#readme) beschreibt die Bibliothek als modellunabhängig: Sie muss nicht wissen, wie die Daten entstanden sind.',
          'Sie ist Teil des Projekts Synthetic Data Vault und gehört DataCebo. Der Code liegt auf [GitHub](https://github.com/sdv-dev/SDMetrics); die [Dokumentation](https://docs.sdv.dev/sdmetrics) behandelt einzelne Tabellen, verknüpfte Tabellen und Sequenzen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**SDMetrics wird als Python-Paket installiert. Es gibt weder Installationsprogramm noch grafische App.**',
          'Eine virtuelle Umgebung hält die Abhängigkeiten getrennt:',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'pip',
            Bezug: 'pip install sdmetrics',
          },
          {
            Option: 'conda',
            Bezug: 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            Option: 'Quellcode',
            Bezug: '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            Option: 'Website',
            Bezug: '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            Option: 'Datenschutz',
            Bezug: '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: 'Neueste Version: [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). Einige Metriken benötigen die optionalen Extras torch oder xgboost. Die CI-Abläufe des Projekts testen unter macOS, Linux und Windows.',
      },
      score: {
        id: 'privacy-score',
        title: 'Datenschutz-Scores: Was Sampling ändert',
        content: [
          '**Zwei Metriken, DCRBaselineProtection und DCROverfittingProtection, prüfen, wie nah synthetische Zeilen an echten liegen.** Beide bieten num_rows_subsample, um Zeit zu sparen.',
          'Im [Quellcode von 0.33.1](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy) zieht diese Einstellung nicht nur aus den synthetischen, sondern auch aus den echten Referenzdaten eine Zufallsstichprobe. Ein [offener Nutzerbericht](https://github.com/sdv-dev/SDMetrics/issues/934) argumentiert, dass eine kopierte Zeile dann unbemerkt bleiben kann, weil ihre Vorlage fehlt, was den Score in Richtung „geschützt“ verschiebt. Wir haben Code und Bericht gelesen, den Effekt aber nicht nachgestellt und keine Antwort der Maintainer im Issue gesehen.',
        ],
        items: [
          '**Standard:** num_rows_subsample ist nicht gesetzt, es werden alle Zeilen verwendet.',
          '**Bei sehr großen Daten:** Werten Sie einen Stichproben-Score nur als grobe Schätzung und nicht als Freigabegrundlage.',
          '**Umfang:** Der Bericht betrifft diese beiden Metriken, nicht den Qualitätsbericht.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ein Wert nahe 1,0 belegt nicht, dass kein echter Datensatz kopiert wurde. Die [Datenschutz-Übersicht](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) sagt, die Metriken beruhten auf statistischen Mustern, und überlässt Ihnen die Entscheidung.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'Was die Berichte abdecken',
        content: [
          '**Die beiden eingebauten Berichte prüfen Gültigkeit und statistische Ähnlichkeit; Datenschutz-Metriken rufen Sie separat auf.**',
        ],
        items: [
          '**[Diagnosebericht](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic):** Gültigkeit, Regeln, Tabellenstruktur und Beziehungen. Laut Dokumentation sind hier 100 % zu erwarten.',
          '**[Qualitätsbericht](https://docs.sdv.dev/sdmetrics/data-metrics/quality):** Spaltenverteilungen und Paarzusammenhänge, bei verknüpften Tabellen auch Kardinalität und tabellenübergreifende Trends.',
          '**Offene Frage:** Laut einem [Nutzerbericht](https://github.com/sdv-dev/SDMetrics/issues/973) werden Zahlenspalten bei Column Pair Trends für echte und synthetische Daten getrennt in Klassen eingeteilt, was den Wert verschieben kann.',
          '**Metadaten zählen:** Die Dokumentation warnt, dass falsche Spaltentypen zu falschen Metriken und ungenauen Werten führen.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Datenfluss und Kosten',
        content: [
          '**SDMetrics arbeitet mit DataFrames in Ihrem eigenen Python-Prozess.** Eine Textsuche im Paket 0.33.1 nach gängigen HTTP- und Telemetrie-Importen ergab keine Treffer; das ist eine Code-Lektüre, kein Netzwerktest.',
          'Die Bibliothek ist kostenlos. DataCebo beschreibt außerdem [domänenspezifische Berichte](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports) als Teil eines kostenpflichtigen SDV-Premium-Angebots, das noch in Entwicklung ist. Die Datenschutzerklärung von DataCebo betrifft Website und Dienste des Unternehmens.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Data Scientists**, die reproduzierbare Qualitätswerte für synthetische Tabellen brauchen.',
          '**Teams, die Generatoren vergleichen**, jeweils auf denselben echten Daten.',
          '**Entwickler**, die Gültigkeitsprüfungen in eine Testpipeline einbauen wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit der Werte.** Wir haben keine Metrik auf Daten ausgeführt.',
          '**Tempo und Speicher bei großen Tabellen.** Die gelesenen Quellen nennen keine Anforderungen.',
          '**Nutzen für Compliance.** Nichts Gelesenes besagt, dass ein Score ein Datenschutzgesetz erfüllt.',
          '**Weniger geeignet:** wer ein Werkzeug zum Klicken oder eine fertige Freigabeentscheidung will.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[Kiln](/de/power-local-llm/kiln-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratisstufe / gemischte Lizenz',
            Unterschied: 'Erzeugt Daten und führt Evals aus',
          },
          {
            App: '[FiftyOne](/de/power-local-llm/fiftyone-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Apache-2.0 / Bezahlplattform',
            Unterschied: 'Kuratiert Bilddatensätze',
          },
        ],
        note: 'Keines ersetzt SDMetrics eins zu eins, und keines wurde dagegen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich die SDV-Bibliothek für SDMetrics?',
            a: 'Nein. Laut README lassen sich synthetische Daten beliebiger Herkunft bewerten; die Metadaten liefern Sie als Python-Dictionary.',
          },
          {
            q: 'Kann ich es ohne eigene Daten ausprobieren?',
            a: 'Ja. load_demo() lädt echte und synthetische Beispieldaten, die im Paket enthalten sind.',
          },
          {
            q: 'Kann ich einen Bericht speichern und später öffnen?',
            a: 'Ja, mit save() und load(). Da die Datei ein Pickle ist, laden Sie keine von unbekannten Absendern.',
          },
          {
            q: 'Gibt es eine Kommandozeile?',
            a: 'Das Paket registriert einen Befehl sdmetrics, die Beispiele im README verwenden jedoch Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'SDMetrics ist ein gepflegtes, MIT-lizenziertes Werkzeug, um synthetische Daten in Ihrer eigenen Python-Umgebung zu beziffern. Nutzen Sie es, um fehlerhafte Spalten zu finden und Generatoren zu vergleichen. Behandeln Sie einen Datenschutz-Score nicht als Freigabe: Rechnen Sie auf den vollständigen Daten, lesen Sie die offenen Issues und ergänzen Sie eigene Prüfungen, bevor Sie Sensibles teilen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[SDMetrics-README](https://github.com/sdv-dev/SDMetrics#readme), [Version 0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1) und [Paketdatei](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml), gelesen am 25. Dezember 2026.',
          '[Dokumentation](https://docs.sdv.dev/sdmetrics): Seiten zu [Installation](https://docs.sdv.dev/sdmetrics/getting-started/installation), [Qualität](https://docs.sdv.dev/sdmetrics/data-metrics/quality), [Diagnose](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) und [Datenschutz](https://docs.sdv.dev/sdmetrics/data-metrics/privacy).',
          '[Quelldateien der Datenschutz-Metriken](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), [Issue #934](https://github.com/sdv-dev/SDMetrics/issues/934) und [Issue #973](https://github.com/sdv-dev/SDMetrics/issues/973), beides offene Nutzerberichte.',
          '[Datenschutzerklärung von DataCebo](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Kiln im Test](/de/power-local-llm/kiln-review): Datenerzeugung und Evals in einer App.',
          '[FiftyOne im Test](/de/power-local-llm/fiftyone-review): Bilddatensätze kuratieren.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der Katalog lokaler KI-Werkzeuge.',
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
    title: 'SDMetrics : vérifiez ceci avant de croire un score',
    seoTitle: 'SDMetrics : vérifiez ceci avant de croire un score',
    intro: 'SDMetrics est une bibliothèque Python open source qui compare des données tabulaires synthétiques aux données réelles qu’elles imitent ; elle est maintenue par [DataCebo](https://datacebo.com). Cet avis repose sur la documentation officielle, le dépôt GitHub, les fichiers source de la version 0.33.1 et la politique de confidentialité de DataCebo, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé SDMetrics.',
    metaDescription: 'Selon un utilisateur, l’échantillonnage dans SDMetrics peut rendre des lignes copiées plus sûres dans deux scores. La version Python citée diffère.',
    twitterDescription: 'Avis SDMetrics : ce que dit un rapport ouvert sur les scores de confidentialité échantillonnés et les réglages à vérifier.',
    audience: 'Data scientists qui génèrent des données synthétiques et veulent vérifier qualité et confidentialité sur leur machine avant de les partager.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis sdmetrics',
    targetKeywords: [
      'avis sdmetrics',
      'sdmetrics confidentialité',
      'sdmetrics rapport de qualité',
      'installer sdmetrics',
      'évaluer données synthétiques',
      'métrique dcr',
      'sdmetrics version python',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Avant de vous fier à un score de confidentialité de SDMetrics, laissez l’échantillonnage des lignes désactivé : selon un rapport ouvert d’un utilisateur, il peut faire paraître des enregistrements copiés plus sûrs dans deux métriques.** **La bibliothèque est gratuite, sous licence MIT, et s’exécute dans votre propre environnement Python.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on se fier aux scores de confidentialité de SDMetrics ?',
        answer: 'Prenez-les comme des indicateurs statistiques, pas comme une preuve de sécurité, et calculez les deux métriques de distance sur les données complètes.',
        bullets: [
          'Installation avec pip ou conda ; c’est une bibliothèque Python, pas une application de bureau.',
          'Peu importe l’outil qui a généré vos données synthétiques.',
          'Les rapports de qualité et de diagnostic donnent des scores et des graphiques.',
          'Un score de confidentialité n’est pas une évaluation juridique.',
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
        label: 'Avant d’installer SDMetrics',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SDMetrics ?',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: 'Téléchargement et installation',
        anchor: 'get-it',
      },
      {
        label: 'Scores de confidentialité et échantillonnage',
        anchor: 'privacy-score',
      },
      {
        label: 'Ce que couvrent les rapports',
        anchor: 'reports',
      },
      {
        label: 'Flux de données et coût',
        anchor: 'data-flow',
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
            text: 'SDMetrics est une bibliothèque Python qui note la ressemblance entre données synthétiques et réelles et ce qu’elles peuvent révéler.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui donnez la table réelle, la table générée et une description des colonnes, et vous obtenez des scores à examiner.',
          },
        ],
        items: [
          'Licence et prix : bibliothèque sous MIT, installation gratuite.',
          'Maintenance : la version 0.33.1 est sortie le 25 novembre 2026, aucun avertissement d’abandon n’est donc nécessaire.',
          'Éditeur : DataCebo, Inc., Boston, États-Unis ; le projet a débuté au MIT en 2016.',
          'Données : tout s’exécute dans votre environnement Python ; un score reste un indicateur statistique, sans garantie.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SDMetrics',
        content: [
          '**Vérifiez les réglages des métriques de confidentialité, votre version de Python et ce que les rapports ne couvrent pas.**',
        ],
        items: [
          'Facile à manquer : le problème d’échantillonnage décrit sous [Scores de confidentialité](#privacy-score).',
          'Python : la [page d’installation](https://docs.sdv.dev/sdmetrics/getting-started/installation) indique un développement et des tests sur 3.8 à 3.13, alors que le [fichier du paquet 0.33.1](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml) exige 3.10 à 3.14.',
          'Prudence : les rapports enregistrés sont des fichiers pickle ; ne chargez qu’un fichier de confiance.',
          'Maturité : le fichier du paquet classe encore le projet en « Pre-Alpha ».',
          'Alternative : [Kiln](/fr/power-local-llm/kiln-review) pour générer et évaluer les données dans une même application.',
          'Apport de cette page : la réserve sur le score et l’écart de version côte à côte.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'Qu’est-ce que SDMetrics ?',
        content: [
          '**SDMetrics mesure des données synthétiques par rapport aux données réelles qu’elles doivent imiter.** Le [README](https://github.com/sdv-dev/SDMetrics#readme) la décrit comme indépendante du modèle : elle n’a pas besoin de savoir comment les données ont été produites.',
          'Elle fait partie du projet Synthetic Data Vault et appartient à DataCebo. Le code est sur [GitHub](https://github.com/sdv-dev/SDMetrics) ; la [documentation](https://docs.sdv.dev/sdmetrics) traite les tables simples, les tables liées et les séquences.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**SDMetrics s’installe comme un paquet Python. Il n’y a ni installateur ni interface graphique.**',
          'Un environnement virtuel isole ses dépendances :',
        ],
        columns: [
          'Option',
          'Obtention',
        ],
        rows: [
          {
            Option: 'pip',
            Obtention: 'pip install sdmetrics',
          },
          {
            Option: 'conda',
            Obtention: 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            Option: 'Code source',
            Obtention: '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            Option: 'Site web',
            Obtention: '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            Option: 'Confidentialité',
            Obtention: '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: 'Dernière version : [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). Certaines métriques nécessitent les extras optionnels torch ou xgboost. L’intégration continue du projet teste sous macOS, Linux et Windows.',
      },
      score: {
        id: 'privacy-score',
        title: 'Scores de confidentialité et échantillonnage',
        content: [
          '**Deux métriques, DCRBaselineProtection et DCROverfittingProtection, vérifient la proximité entre lignes synthétiques et réelles.** Toutes deux proposent num_rows_subsample pour gagner du temps.',
          'Dans le [code de la 0.33.1](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), ce réglage tire un échantillon aléatoire des données réelles de référence, et pas seulement des données synthétiques. Un [rapport ouvert d’un utilisateur](https://github.com/sdv-dev/SDMetrics/issues/934) soutient qu’une ligne copiée peut alors passer inaperçue parce que sa source a été écartée, ce qui pousse le score vers « protégé ». Nous avons lu le code et le rapport sans reproduire l’effet, et n’avons vu aucune réponse des mainteneurs.',
        ],
        items: [
          '**Par défaut :** num_rows_subsample n’est pas défini, toutes les lignes sont utilisées.',
          '**Si les données sont trop grandes :** tenez un score échantillonné pour une estimation grossière, pas pour une validation.',
          '**Portée :** le rapport vise ces deux métriques, pas le rapport de qualité.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Un score proche de 1,0 ne montre pas qu’aucun enregistrement réel n’a été copié. La [page sur la confidentialité](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) indique que ces métriques reposent sur des tendances statistiques et vous laisse décider.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'Ce que couvrent les rapports',
        content: [
          '**Les deux rapports intégrés portent sur la validité et la ressemblance statistique ; les métriques de confidentialité se lancent à part.**',
        ],
        items: [
          '**[Rapport de diagnostic](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) :** validité, règles, structure des tables et relations. La documentation attend ici 100 %.',
          '**[Rapport de qualité](https://docs.sdv.dev/sdmetrics/data-metrics/quality) :** formes des colonnes et tendances par paires, plus la cardinalité et les tendances entre tables liées.',
          '**Question ouverte :** selon un [utilisateur](https://github.com/sdv-dev/SDMetrics/issues/973), Column Pair Trends découpe les colonnes numériques réelles et synthétiques en classes distinctes, ce qui peut déplacer le score.',
          '**Métadonnées :** la documentation prévient que des types de colonnes erronés faussent les métriques.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flux de données et coût',
        content: [
          '**SDMetrics travaille sur des DataFrames dans votre propre processus Python.** Une recherche textuelle des imports HTTP et de télémétrie courants dans le paquet 0.33.1 n’a rien trouvé ; il s’agit d’une lecture du code, pas d’un test réseau.',
          'La bibliothèque est gratuite. DataCebo décrit aussi des [rapports sectoriels](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports) dans une offre payante SDV Premium encore en développement. La politique de confidentialité de DataCebo concerne son site et ses services.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Data scientists** qui veulent des mesures de qualité reproductibles sur des tables synthétiques.',
          '**Équipes comparant des générateurs** sur les mêmes données réelles.',
          '**Développeurs** qui veulent des contrôles de validité dans une chaîne de tests.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Justesse des scores.** Nous n’avons lancé aucune métrique.',
          '**Vitesse et mémoire sur de grandes tables.** Les sources lues n’indiquent aucune exigence.',
          '**Valeur pour la conformité.** Rien de ce que nous avons lu ne dit qu’un score satisfait une loi sur les données.',
          '**Peu adapté :** à qui veut un outil à cliquer ou une décision de diffusion toute faite.',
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
          'Différence',
        ],
        rows: [
          {
            Application: '[Kiln](/fr/power-local-llm/kiln-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Offre gratuite / licence mixte',
            Différence: 'Génère des données et des évaluations',
          },
          {
            Application: '[FiftyOne](/fr/power-local-llm/fiftyone-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Apache-2.0 / plateforme payante',
            Différence: 'Trie des données de vision',
          },
        ],
        note: 'Aucun ne remplace exactement SDMetrics, et aucun n’a été testé face à lui.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il la bibliothèque SDV pour utiliser SDMetrics ?',
            a: 'Non. Selon le README, elle note des données synthétiques de toute origine ; vous fournissez les métadonnées sous forme de dictionnaire Python.',
          },
          {
            q: 'Peut-on l’essayer sans ses propres données ?',
            a: 'Oui. load_demo() charge des données réelles et synthétiques d’exemple livrées avec le paquet.',
          },
          {
            q: 'Peut-on enregistrer un rapport et le rouvrir ?',
            a: 'Oui, avec save() et load(). Le fichier étant un pickle, n’en chargez jamais d’un expéditeur inconnu.',
          },
          {
            q: 'Existe-t-il une ligne de commande ?',
            a: 'Le paquet enregistre une commande sdmetrics, mais les exemples du README utilisent Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'SDMetrics est un outil maintenu, sous MIT, pour chiffrer des données synthétiques dans votre propre environnement Python. Utilisez-le pour repérer des colonnes défaillantes et comparer des générateurs. Ne prenez pas un score de confidentialité pour un feu vert : calculez-le sur toutes les données, lisez les tickets ouverts et ajoutez vos propres contrôles avant de partager des données sensibles.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README de SDMetrics](https://github.com/sdv-dev/SDMetrics#readme), [version 0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1) et [fichier du paquet](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml), lus le 25 décembre 2026.',
          '[Documentation](https://docs.sdv.dev/sdmetrics) : pages [installation](https://docs.sdv.dev/sdmetrics/getting-started/installation), [qualité](https://docs.sdv.dev/sdmetrics/data-metrics/quality), [diagnostic](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) et [confidentialité](https://docs.sdv.dev/sdmetrics/data-metrics/privacy).',
          '[Fichiers source des métriques](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), [ticket #934](https://github.com/sdv-dev/SDMetrics/issues/934) et [ticket #973](https://github.com/sdv-dev/SDMetrics/issues/973), deux rapports ouverts d’utilisateurs.',
          '[Politique de confidentialité de DataCebo](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Kiln](/fr/power-local-llm/kiln-review) : génération de données et évaluations.',
          '[Avis FiftyOne](/fr/power-local-llm/fiftyone-review) : tri de données de vision.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue des outils d’IA locale.',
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
    title: 'SDMetrics: revisa esto antes de fiarte del score',
    seoTitle: 'SDMetrics: revisa esto antes de fiarte del score',
    intro: 'SDMetrics es una biblioteca de Python de código abierto que compara datos tabulares sintéticos con los datos reales que imitan; la mantiene [DataCebo](https://datacebo.com). Esta reseña se basa en la documentación oficial, el repositorio de GitHub, el código de la versión 0.33.1 y la política de privacidad de DataCebo, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado SDMetrics.',
    metaDescription: 'Según un usuario, el muestreo de filas en SDMetrics puede hacer que registros copiados parezcan más seguros en dos scores. El Python indicado difiere.',
    twitterDescription: 'Reseña de SDMetrics: qué dice un informe abierto sobre los scores de privacidad con muestreo y qué ajustar antes de usarlos.',
    audience: 'Científicos de datos que generan datos sintéticos y quieren revisar calidad y privacidad en su equipo antes de compartirlos.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña sdmetrics',
    targetKeywords: [
      'reseña sdmetrics',
      'sdmetrics privacidad',
      'sdmetrics informe de calidad',
      'instalar sdmetrics',
      'evaluar datos sintéticos',
      'métrica dcr',
      'sdmetrics versión de python',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Antes de fiarte de un score de privacidad de SDMetrics, deja desactivado el muestreo de filas: según un informe abierto de un usuario, puede hacer que registros copiados parezcan más seguros en dos métricas.** **La biblioteca es gratuita, tiene licencia MIT y se ejecuta en tu propio entorno de Python.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedes fiarte de los scores de privacidad de SDMetrics?',
        answer: 'Trátalos como indicadores estadísticos, no como prueba de seguridad, y calcula las dos métricas de distancia con los datos completos.',
        bullets: [
          'Se instala con pip o conda; es una biblioteca de Python, no una app de escritorio.',
          'No importa qué herramienta generó tus datos sintéticos.',
          'Los informes de calidad y diagnóstico dan puntuaciones y gráficos.',
          'Un score de privacidad no es una evaluación legal.',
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
        label: 'Antes de instalar SDMetrics',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SDMetrics?',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: 'Descarga e instalación',
        anchor: 'get-it',
      },
      {
        label: 'Scores de privacidad y muestreo',
        anchor: 'privacy-score',
      },
      {
        label: 'Qué cubren los informes',
        anchor: 'reports',
      },
      {
        label: 'Flujo de datos y coste',
        anchor: 'data-flow',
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
            text: 'SDMetrics es una biblioteca de Python que puntúa cuánto se parecen los datos sintéticos a los reales y cuánto podrían revelar.',
          },
          {
            type: 'plain-terms',
            text: 'Le das la tabla real, la tabla generada y una descripción de las columnas, y devuelve puntuaciones que puedes revisar.',
          },
        ],
        items: [
          'Licencia y precio: la biblioteca es MIT y se instala gratis.',
          'Mantenimiento: la versión 0.33.1 salió el 25 de noviembre de 2026, así que no procede un aviso de abandono.',
          'Autor: DataCebo, Inc., Boston, Estados Unidos; el proyecto nació en el MIT en 2016.',
          'Datos: todo se ejecuta en tu entorno de Python; un score de privacidad es un indicador estadístico, no una garantía.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SDMetrics',
        content: [
          '**Revisa los ajustes de las métricas de privacidad, tu versión de Python y lo que los informes no cubren.**',
        ],
        items: [
          'Fácil de pasar por alto: el problema del muestreo explicado en [Scores de privacidad](#privacy-score).',
          'Python: la [página de instalación](https://docs.sdv.dev/sdmetrics/getting-started/installation) dice que se desarrolló y probó con 3.8 a 3.13, pero el [archivo del paquete 0.33.1](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml) exige de 3.10 a 3.14.',
          'Cuidado: los informes guardados son archivos pickle; carga solo archivos en los que confíes.',
          'Madurez: el archivo del paquete aún clasifica el proyecto como «Pre-Alpha».',
          'Alternativa: [Kiln](/es/power-local-llm/kiln-review) si quieres generar y evaluar datos en una misma app.',
          'Qué aporta esta página: la reserva sobre el score y la diferencia de versiones, juntas.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: '¿Qué es SDMetrics?',
        content: [
          '**SDMetrics mide los datos sintéticos frente a los datos reales que deben imitar.** El [README](https://github.com/sdv-dev/SDMetrics#readme) la describe como independiente del modelo: no necesita saber cómo se crearon los datos.',
          'Forma parte del proyecto Synthetic Data Vault y pertenece a DataCebo. El código está en [GitHub](https://github.com/sdv-dev/SDMetrics); la [documentación](https://docs.sdv.dev/sdmetrics) cubre tablas sueltas, tablas relacionadas y secuencias.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Descarga e instalación',
        content: [
          '**SDMetrics se instala como paquete de Python. No hay instalador ni interfaz gráfica.**',
          'Un entorno virtual mantiene separadas las dependencias:',
        ],
        columns: [
          'Opción',
          'Cómo obtenerla',
        ],
        rows: [
          {
            Opción: 'pip',
            'Cómo obtenerla': 'pip install sdmetrics',
          },
          {
            Opción: 'conda',
            'Cómo obtenerla': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            Opción: 'Código',
            'Cómo obtenerla': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            Opción: 'Web',
            'Cómo obtenerla': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            Opción: 'Privacidad',
            'Cómo obtenerla': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: 'Última versión: [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). Algunas métricas necesitan los extras opcionales torch o xgboost. La integración continua del proyecto prueba en macOS, Linux y Windows.',
      },
      score: {
        id: 'privacy-score',
        title: 'Scores de privacidad y muestreo',
        content: [
          '**Dos métricas, DCRBaselineProtection y DCROverfittingProtection, comprueban lo cerca que están las filas sintéticas de las reales.** Ambas ofrecen num_rows_subsample para ahorrar tiempo.',
          'En el [código de la 0.33.1](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), ese ajuste toma una muestra aleatoria de los datos reales de referencia y no solo de los sintéticos. Un [informe abierto de un usuario](https://github.com/sdv-dev/SDMetrics/issues/934) sostiene que así una fila copiada puede pasar inadvertida porque su origen quedó fuera, lo que empuja el score hacia «protegido». Leímos el código y el informe, pero no reprodujimos el efecto ni vimos respuesta de los mantenedores.',
        ],
        items: [
          '**Por defecto:** num_rows_subsample no está definido y se usan todas las filas.',
          '**Si los datos son demasiado grandes:** toma un score muestreado como estimación aproximada, no como aprobación.',
          '**Alcance:** el informe afecta a estas dos métricas, no al informe de calidad.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Un valor cercano a 1,0 no demuestra que no se haya copiado ningún registro real. La [página de privacidad](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) dice que las métricas se basan en patrones estadísticos y deja la decisión en tus manos.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'Qué cubren los informes',
        content: [
          '**Los dos informes integrados miran validez y similitud estadística; las métricas de privacidad se ejecutan aparte.**',
        ],
        items: [
          '**[Informe de diagnóstico](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic):** validez, reglas, estructura de tablas y relaciones. La documentación espera un 100 %.',
          '**[Informe de calidad](https://docs.sdv.dev/sdmetrics/data-metrics/quality):** forma de las columnas y tendencias por pares, además de cardinalidad y tendencias entre tablas relacionadas.',
          '**Cuestión abierta:** según un [usuario](https://github.com/sdv-dev/SDMetrics/issues/973), Column Pair Trends agrupa en intervalos distintos las columnas numéricas reales y sintéticas, lo que puede desplazar la puntuación.',
          '**Metadatos:** la documentación avisa de que tipos de columna erróneos producen métricas equivocadas.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flujo de datos y coste',
        content: [
          '**SDMetrics trabaja con DataFrames dentro de tu propio proceso de Python.** Una búsqueda de texto de importaciones HTTP y de telemetría habituales en el paquete 0.33.1 no halló ninguna; es una lectura del código, no una prueba de red.',
          'La biblioteca es gratuita. DataCebo describe además [informes por sector](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports) dentro de una oferta de pago SDV Premium aún en desarrollo. La política de privacidad de DataCebo se refiere a su web y servicios.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Científicos de datos** que necesitan medidas de calidad repetibles en tablas sintéticas.',
          '**Equipos que comparan generadores** con los mismos datos reales.',
          '**Desarrolladores** que quieren controles de validez en sus pruebas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Exactitud de las puntuaciones.** No ejecutamos ninguna métrica.',
          '**Velocidad y memoria con tablas grandes.** Las fuentes leídas no indican requisitos.',
          '**Valor para el cumplimiento.** Nada de lo leído dice que un score satisfaga una ley de datos.',
          '**No encaja:** quien quiera una herramienta de clics o una decisión de publicación ya tomada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia',
        ],
        rows: [
          {
            App: '[Kiln](/es/power-local-llm/kiln-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Plan gratis / licencia mixta',
            Diferencia: 'Genera datos y ejecuta evaluaciones',
          },
          {
            App: '[FiftyOne](/es/power-local-llm/fiftyone-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Apache-2.0 / plataforma de pago',
            Diferencia: 'Depura datos de visión',
          },
        ],
        note: 'Ninguna sustituye exactamente a SDMetrics y ninguna se probó frente a ella.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito la biblioteca SDV para usar SDMetrics?',
            a: 'No. Según el README, puntúa datos sintéticos de cualquier origen; tú aportas los metadatos como un diccionario de Python.',
          },
          {
            q: '¿Puedo probarla sin datos propios?',
            a: 'Sí. load_demo() carga datos reales y sintéticos de ejemplo incluidos en el paquete.',
          },
          {
            q: '¿Puedo guardar un informe y abrirlo después?',
            a: 'Sí, con save() y load(). Como el archivo es un pickle, no cargues ninguno de un remitente desconocido.',
          },
          {
            q: '¿Hay línea de comandos?',
            a: 'El paquete registra un comando sdmetrics, pero los ejemplos del README usan Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'SDMetrics es una herramienta mantenida y con licencia MIT para poner cifras a los datos sintéticos en tu propio entorno de Python. Úsala para detectar columnas rotas y comparar generadores. No tomes un score de privacidad como visto bueno: calcúlalo con todos los datos, lee las incidencias abiertas y añade tus propios controles antes de compartir información sensible.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README de SDMetrics](https://github.com/sdv-dev/SDMetrics#readme), [versión 0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1) y [archivo del paquete](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml), leídos el 25 de diciembre de 2026.',
          '[Documentación](https://docs.sdv.dev/sdmetrics): páginas de [instalación](https://docs.sdv.dev/sdmetrics/getting-started/installation), [calidad](https://docs.sdv.dev/sdmetrics/data-metrics/quality), [diagnóstico](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) y [privacidad](https://docs.sdv.dev/sdmetrics/data-metrics/privacy).',
          '[Código de las métricas de privacidad](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), [incidencia #934](https://github.com/sdv-dev/SDMetrics/issues/934) e [incidencia #973](https://github.com/sdv-dev/SDMetrics/issues/973), ambas informes abiertos de usuarios.',
          '[Política de privacidad de DataCebo](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Kiln](/es/power-local-llm/kiln-review): generación de datos y evaluaciones.',
          '[Reseña de FiftyOne](/es/power-local-llm/fiftyone-review): depurar datos de visión.',
          '[Directorio de software LLM local](/es/directory): el catálogo de herramientas de IA local.',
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
    title: 'SDMetrics: confira isto antes de confiar no score',
    seoTitle: 'SDMetrics: confira isto antes de confiar no score',
    intro: 'SDMetrics é uma biblioteca Python de código aberto que compara dados tabulares sintéticos com os dados reais que eles imitam; é mantida pela [DataCebo](https://datacebo.com). Esta análise se baseia na documentação oficial, no repositório do GitHub, no código da versão 0.33.1 e na política de privacidade da DataCebo, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o SDMetrics.',
    metaDescription: 'Segundo um usuário, a amostragem de linhas no SDMetrics pode fazer registros copiados parecerem mais seguros em dois scores. O Python também diverge.',
    twitterDescription: 'Análise do SDMetrics: o que um relato aberto diz sobre scores de privacidade com amostragem e o que ajustar antes de usá-los.',
    audience: 'Cientistas de dados que geram dados sintéticos e querem checar qualidade e privacidade na própria máquina antes de compartilhar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'sdmetrics análise',
    targetKeywords: [
      'sdmetrics análise',
      'sdmetrics privacidade',
      'sdmetrics relatório de qualidade',
      'instalar sdmetrics',
      'avaliar dados sintéticos',
      'métrica dcr',
      'sdmetrics versão do python',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Antes de confiar em um score de privacidade do SDMetrics, deixe a amostragem de linhas desligada: segundo um relato aberto de um usuário, ela pode fazer registros copiados parecerem mais seguros em duas métricas.** **A biblioteca é gratuita, tem licença MIT e roda no seu próprio ambiente Python.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para confiar nos scores de privacidade do SDMetrics?',
        answer: 'Trate-os como indicadores estatísticos, não como prova de segurança, e calcule as duas métricas de distância com os dados completos.',
        bullets: [
          'Instalação por pip ou conda; é uma biblioteca Python, não um app de desktop.',
          'Não importa qual ferramenta gerou seus dados sintéticos.',
          'Os relatórios de qualidade e diagnóstico trazem notas e gráficos.',
          'Um score de privacidade não é uma avaliação jurídica.',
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
        label: 'Antes de instalar o SDMetrics',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SDMetrics?',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: 'Download e instalação',
        anchor: 'get-it',
      },
      {
        label: 'Scores de privacidade e amostragem',
        anchor: 'privacy-score',
      },
      {
        label: 'O que os relatórios cobrem',
        anchor: 'reports',
      },
      {
        label: 'Fluxo de dados e custo',
        anchor: 'data-flow',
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
            text: 'SDMetrics é uma biblioteca Python que pontua o quanto dados sintéticos se parecem com os reais e o quanto podem revelar.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega a tabela real, a tabela gerada e uma descrição das colunas, e recebe notas que pode examinar.',
          },
        ],
        items: [
          'Licença e preço: a biblioteca é MIT e a instalação é gratuita.',
          'Manutenção: a versão 0.33.1 saiu em 25 de novembro de 2026, portanto não cabe aviso de abandono.',
          'Autor: DataCebo, Inc., Boston, Estados Unidos; o projeto começou no MIT em 2016.',
          'Dados: tudo roda no seu ambiente Python; um score de privacidade é um indicador estatístico, não uma garantia.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SDMetrics',
        content: [
          '**Confira os ajustes das métricas de privacidade, sua versão do Python e o que os relatórios não cobrem.**',
        ],
        items: [
          'Fácil de passar despercebido: o problema da amostragem descrito em [Scores de privacidade](#privacy-score).',
          'Python: a [página de instalação](https://docs.sdv.dev/sdmetrics/getting-started/installation) diz que o projeto foi desenvolvido e testado em 3.8 a 3.13, mas o [arquivo do pacote 0.33.1](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml) exige de 3.10 a 3.14.',
          'Cuidado: relatórios salvos são arquivos pickle; carregue apenas arquivos de confiança.',
          'Maturidade: o arquivo do pacote ainda classifica o projeto como "Pre-Alpha".',
          'Alternativa: [Kiln](/pt/power-local-llm/kiln-review) se quiser gerar e avaliar dados em um só app.',
          'O que esta página acrescenta: a ressalva do score e a divergência de versões lado a lado.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'O que é o SDMetrics?',
        content: [
          '**O SDMetrics mede dados sintéticos em relação aos dados reais que eles devem imitar.** O [README](https://github.com/sdv-dev/SDMetrics#readme) o descreve como independente de modelo: não precisa saber como os dados foram criados.',
          'Ele faz parte do projeto Synthetic Data Vault e pertence à DataCebo. O código está no [GitHub](https://github.com/sdv-dev/SDMetrics); a [documentação](https://docs.sdv.dev/sdmetrics) trata de tabelas únicas, tabelas relacionadas e sequências.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download e instalação',
        content: [
          '**O SDMetrics é instalado como pacote Python. Não há instalador nem interface gráfica.**',
          'Um ambiente virtual mantém as dependências separadas:',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'pip',
            'Como obter': 'pip install sdmetrics',
          },
          {
            Opção: 'conda',
            'Como obter': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            Opção: 'Site',
            'Como obter': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: 'Versão mais recente: [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). Algumas métricas exigem os extras opcionais torch ou xgboost. A integração contínua do projeto testa em macOS, Linux e Windows.',
      },
      score: {
        id: 'privacy-score',
        title: 'Scores de privacidade e amostragem',
        content: [
          '**Duas métricas, DCRBaselineProtection e DCROverfittingProtection, verificam a proximidade entre linhas sintéticas e reais.** Ambas oferecem num_rows_subsample para economizar tempo.',
          'No [código da 0.33.1](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), esse ajuste sorteia uma amostra também dos dados reais de referência, não só dos sintéticos. Um [relato aberto de um usuário](https://github.com/sdv-dev/SDMetrics/issues/934) argumenta que assim uma linha copiada pode passar despercebida porque a origem ficou de fora, o que empurra o score para "protegido". Lemos o código e o relato, mas não reproduzimos o efeito nem vimos resposta dos mantenedores.',
        ],
        items: [
          '**Padrão:** num_rows_subsample não é definido e todas as linhas são usadas.',
          '**Se os dados forem grandes demais:** veja um score amostrado como estimativa grosseira, não como aprovação.',
          '**Alcance:** o relato trata dessas duas métricas, não do relatório de qualidade.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Um valor próximo de 1,0 não mostra que nenhum registro real foi copiado. A [página de privacidade](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) diz que as métricas se baseiam em padrões estatísticos e deixa a decisão com você.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'O que os relatórios cobrem',
        content: [
          '**Os dois relatórios embutidos avaliam validade e semelhança estatística; as métricas de privacidade são executadas à parte.**',
        ],
        items: [
          '**[Relatório de diagnóstico](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic):** validade, regras, estrutura das tabelas e relacionamentos. A documentação espera 100% aqui.',
          '**[Relatório de qualidade](https://docs.sdv.dev/sdmetrics/data-metrics/quality):** formato das colunas e tendências entre pares, além de cardinalidade e tendências entre tabelas ligadas.',
          '**Questão aberta:** segundo um [usuário](https://github.com/sdv-dev/SDMetrics/issues/973), o Column Pair Trends divide em faixas separadas as colunas numéricas reais e sintéticas, o que pode deslocar a nota.',
          '**Metadados:** a documentação avisa que tipos de coluna errados geram métricas erradas.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Fluxo de dados e custo',
        content: [
          '**O SDMetrics trabalha com DataFrames dentro do seu próprio processo Python.** Uma busca de texto por importações comuns de HTTP e telemetria no pacote 0.33.1 não encontrou nada; é leitura de código, não um teste de rede.',
          'A biblioteca é gratuita. A DataCebo também descreve [relatórios por domínio](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports) dentro de uma oferta paga SDV Premium ainda em desenvolvimento. A política de privacidade da DataCebo trata do site e dos serviços da empresa.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Cientistas de dados** que precisam de medidas de qualidade repetíveis em tabelas sintéticas.',
          '**Equipes comparando geradores** com os mesmos dados reais.',
          '**Desenvolvedores** que querem checagens de validade em um pipeline de testes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão das notas.** Não executamos nenhuma métrica.',
          '**Velocidade e memória em tabelas grandes.** As fontes lidas não informam requisitos.',
          '**Valor para conformidade.** Nada do que lemos diz que um score atende a uma lei de dados.',
          '**Não serve bem:** quem quer uma ferramenta de cliques ou uma decisão de publicação pronta.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença',
        ],
        rows: [
          {
            App: '[Kiln](/pt/power-local-llm/kiln-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Plano grátis / licença mista',
            Diferença: 'Gera dados e roda avaliações',
          },
          {
            App: '[FiftyOne](/pt/power-local-llm/fiftyone-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Apache-2.0 / plataforma paga',
            Diferença: 'Organiza dados de visão',
          },
        ],
        note: 'Nenhum substitui exatamente o SDMetrics, e nenhum foi testado contra ele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso da biblioteca SDV para usar o SDMetrics?',
            a: 'Não. Segundo o README, ele pontua dados sintéticos de qualquer origem; você fornece os metadados como um dicionário Python.',
          },
          {
            q: 'Posso testar sem dados próprios?',
            a: 'Sim. load_demo() carrega dados reais e sintéticos de exemplo incluídos no pacote.',
          },
          {
            q: 'Posso salvar um relatório e abrir depois?',
            a: 'Sim, com save() e load(). Como o arquivo é um pickle, não carregue um de remetente desconhecido.',
          },
          {
            q: 'Existe linha de comando?',
            a: 'O pacote registra um comando sdmetrics, mas os exemplos do README usam Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O SDMetrics é uma ferramenta mantida, com licença MIT, para colocar números em dados sintéticos no seu próprio ambiente Python. Use-o para achar colunas com problema e comparar geradores. Não trate um score de privacidade como liberação: calcule com todos os dados, leia as issues abertas e acrescente suas próprias checagens antes de compartilhar dados sensíveis.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README do SDMetrics](https://github.com/sdv-dev/SDMetrics#readme), [versão 0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1) e [arquivo do pacote](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml), lidos em 25 de dezembro de 2026.',
          '[Documentação](https://docs.sdv.dev/sdmetrics): páginas de [instalação](https://docs.sdv.dev/sdmetrics/getting-started/installation), [qualidade](https://docs.sdv.dev/sdmetrics/data-metrics/quality), [diagnóstico](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) e [privacidade](https://docs.sdv.dev/sdmetrics/data-metrics/privacy).',
          '[Código das métricas de privacidade](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), [issue #934](https://github.com/sdv-dev/SDMetrics/issues/934) e [issue #973](https://github.com/sdv-dev/SDMetrics/issues/973), ambas relatos abertos de usuários.',
          '[Política de privacidade da DataCebo](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Kiln](/pt/power-local-llm/kiln-review): geração de dados e avaliações.',
          '[Análise do FiftyOne](/pt/power-local-llm/fiftyone-review): organizar dados de visão.',
          '[Diretório de software LLM local](/pt/directory): o catálogo de ferramentas de IA local.',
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
    title: 'SDMetrics：プライバシースコアを信じる前に確認',
    seoTitle: 'SDMetrics：プライバシースコアの落とし穴',
    intro: 'SDMetricsは、合成した表データを元の実データと比較するオープンソースのPythonライブラリで、[DataCebo](https://datacebo.com)が保守しています。このレビューは公式ドキュメント、GitHubリポジトリ、バージョン0.33.1のソースコード、DataCeboのプライバシーポリシーを2026年12月25日に読んだ内容に基づきます。PromptQuorumはSDMetricsをインストールもテストもしていません。',
    metaDescription: '利用者の報告では、SDMetricsの行サンプリングで複製された記録が2つのプライバシー指標で安全に見えることがあります。対応Pythonの記載にも差があります。',
    twitterDescription: 'SDMetricsレビュー：サンプリングしたプライバシースコアに関する未解決の利用者報告と、使う前の設定。',
    audience: '合成データを作り、共有前に自分のPCで品質とプライバシーを確認したいデータサイエンティスト。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'sdmetrics レビュー',
    targetKeywords: [
      'sdmetrics レビュー',
      'sdmetrics プライバシー指標',
      'sdmetrics 品質レポート',
      'sdmetrics インストール',
      '合成データ 評価',
      'dcr 指標',
      'sdmetrics python バージョン',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SDMetricsのプライバシースコアを使う前に、行のサンプリングは無効のままにしてください。利用者の未解決の報告では、複製された記録が2つの指標で安全に見える場合があります。** **ライブラリ自体は無料のMITライセンスで、自分のPython環境で動きます。**',
    quickAnswerTop: {
      ja: {
        question: 'SDMetricsのプライバシースコアは信頼できますか？',
        answer: '安全の証明ではなく統計的な目安として扱い、距離を使う2つの指標は全データで計算してください。',
        bullets: [
          'pipまたはcondaで導入します。デスクトップアプリではなくPythonライブラリです。',
          '合成データをどのツールで作ったかは問いません。',
          '品質レポートと診断レポートがスコアとグラフを出します。',
          'プライバシースコアは法的な評価ではありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認事項',
        anchor: 'before-you-install',
      },
      {
        label: 'SDMetricsとは',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: '入手とインストール',
        anchor: 'get-it',
      },
      {
        label: 'サンプリングで変わるプライバシースコア',
        anchor: 'privacy-score',
      },
      {
        label: 'レポートが扱う範囲',
        anchor: 'reports',
      },
      {
        label: 'データの流れと費用',
        anchor: 'data-flow',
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
            text: 'SDMetricsは、合成データが実データにどれだけ近いか、何が漏れ得るかを点数化するPythonライブラリです。',
          },
          {
            type: 'plain-terms',
            text: '実データの表、生成した表、列の説明を渡すと、確認できるスコアが返ります。',
          },
        ],
        items: [
          'ライセンスと価格：MITで、インストールは無料です。',
          '保守状況：2026年11月25日に0.33.1が公開されており、更新停止の警告は不要です。',
          '開発元：DataCebo, Inc.（米国ボストン）。プロジェクトは2016年にMITで始まりました。',
          'データ：自分のPython環境で処理します。スコアは統計的な目安で、保証ではありません。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認事項',
        content: [
          '**プライバシー指標の設定、Pythonのバージョン、レポートが扱わない範囲を確認してください。**',
        ],
        items: [
          '見落としやすい点：[プライバシースコア](#privacy-score)で説明するサンプリングの問題。',
          'Python：[インストールページ](https://docs.sdv.dev/sdmetrics/getting-started/installation)は3.8〜3.13で開発・テストしたと記す一方、[0.33.1のパッケージ設定](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml)は3.10以上3.15未満を要求します。',
          '注意：保存したレポートはpickleファイルです。信頼できるファイルだけを読み込んでください。',
          '成熟度：パッケージ設定ではまだ「Pre-Alpha」に分類されています。',
          '代替：データの生成と評価を1つのアプリで行うなら[Kiln](/ja/power-local-llm/kiln-review)。',
          'このページの付加情報：スコアの注意点とバージョンの食い違いをまとめて掲載。',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'SDMetricsとは',
        content: [
          '**SDMetricsは、合成データを手本となる実データと比べて測定します。** [README](https://github.com/sdv-dev/SDMetrics#readme)はモデルに依存しないと説明しており、データの作り方を知る必要はありません。',
          'Synthetic Data Vaultプロジェクトの一部で、DataCeboが所有しています。コードは[GitHub](https://github.com/sdv-dev/SDMetrics)にあり、[ドキュメント](https://docs.sdv.dev/sdmetrics)は単一テーブル、関連テーブル、時系列を扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手とインストール',
        content: [
          '**SDMetricsはPythonパッケージとして導入します。インストーラーや画面操作のアプリはありません。**',
          '仮想環境を使うと依存関係を分けられます。',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'pip',
            '入手先': 'pip install sdmetrics',
          },
          {
            '方法': 'conda',
            '入手先': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            '方法': 'ソース',
            '入手先': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            '方法': '公式サイト',
            '入手先': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            '方法': 'プライバシー',
            '入手先': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: '最新版：[0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1)。一部の指標は任意の追加パッケージ torch や xgboost が必要です。プロジェクトのCIはmacOS、Linux、Windowsでテストしています。',
      },
      score: {
        id: 'privacy-score',
        title: 'サンプリングで変わるプライバシースコア',
        content: [
          '**DCRBaselineProtectionとDCROverfittingProtectionの2指標は、合成行が実データの行にどれだけ近いかを調べます。** どちらも時間短縮用の num_rows_subsample を持ちます。',
          '[0.33.1のソース](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy)では、この設定は合成データだけでなく参照側の実データからも無作為抽出します。[利用者の未解決の報告](https://github.com/sdv-dev/SDMetrics/issues/934)は、元の行が抽出から外れると複製行が見逃され、スコアが「保護されている」側に寄ると指摘しています。コードと報告は読みましたが、現象は再現しておらず、保守担当者の返信も確認できませんでした。',
        ],
        items: [
          '**初期値：** num_rows_subsample は未設定で、全行を使います。',
          '**データが大きすぎる場合：** 抽出したスコアは大まかな推定とし、公開判断には使わないでください。',
          '**範囲：** 報告はこの2指標が対象で、品質レポートではありません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '1.0に近いスコアは、実データが1件も複製されていないことを示すものではありません。[プライバシー指標の解説](https://docs.sdv.dev/sdmetrics/data-metrics/privacy)は、統計的な傾向に基づく指標であり、判断は利用者に委ねると述べています。',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'レポートが扱う範囲',
        content: [
          '**標準の2つのレポートは妥当性と統計的な類似度が対象です。プライバシー指標は別に実行します。**',
        ],
        items: [
          '**[診断レポート](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic)：** 値の妥当性、制約、表の構造、関連。ドキュメントは100%を期待値としています。',
          '**[品質レポート](https://docs.sdv.dev/sdmetrics/data-metrics/quality)：** 列の分布と列ペアの傾向。関連テーブルではカーディナリティと表をまたぐ傾向も扱います。',
          '**未解決の指摘：** [利用者の報告](https://github.com/sdv-dev/SDMetrics/issues/973)によると、Column Pair Trendsは実データと合成データの数値列を別々に区間分けするため、値がずれることがあります。',
          '**メタデータ：** 列の型が誤っていると、不適切な指標が使われるとドキュメントは注意しています。',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'データの流れと費用',
        content: [
          '**SDMetricsは自分のPythonプロセス内のDataFrameを処理します。** 0.33.1のパッケージを一般的なHTTPやテレメトリーのimportで検索しても見つかりませんでした。これはコードの確認であり、通信テストではありません。',
          'ライブラリは無料です。DataCeboは開発中の有料版SDV Premiumの一部として[分野別レポート](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports)も案内しています。同社のプライバシーポリシーはウェブサイトとサービスが対象です。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**データサイエンティスト**：合成テーブルの品質を繰り返し測りたい場合。',
          '**生成手法を比較するチーム**：同じ実データで比べる場合。',
          '**開発者**：テスト工程に妥当性チェックを組み込みたい場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**スコアの正確さ。** 指標は一切実行していません。',
          '**大きな表での速度とメモリ。** 読んだ資料に要件の記載はありません。',
          '**法令対応への有効性。** スコアがデータ保護法を満たすとする記述は見つかりませんでした。',
          '**不向き：** 画面操作のツールや公開可否の結論を求める人。',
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
          '違い',
        ],
        rows: [
          {
            'アプリ': '[Kiln](/ja/power-local-llm/kiln-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料枠／混合ライセンス',
            '違い': 'データ生成と評価',
          },
          {
            'アプリ': '[FiftyOne](/ja/power-local-llm/fiftyone-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'Apache-2.0／有料版あり',
            '違い': '画像データの整理',
          },
        ],
        note: 'どちらもSDMetricsの完全な代わりではなく、比較テストもしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'SDMetricsを使うのにSDVライブラリは必要ですか？',
            a: '不要です。READMEによると、どこで作った合成データでも評価できます。メタデータはPythonの辞書として渡します。',
          },
          {
            q: '自分のデータがなくても試せますか？',
            a: 'はい。load_demo()でパッケージ同梱の実データと合成データのサンプルを読み込めます。',
          },
          {
            q: 'レポートを保存して後で開けますか？',
            a: 'はい、save()とload()を使います。ファイルはpickleなので、知らない相手のものは読み込まないでください。',
          },
          {
            q: 'コマンドラインはありますか？',
            a: 'パッケージはsdmetricsコマンドを登録しますが、READMEの例はPythonを使っています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'SDMetricsは、合成データを自分のPython環境で数値として確認できる、保守が続くMITライセンスのツールです。壊れた列の発見や生成手法の比較に使ってください。プライバシースコアを公開の許可とは考えず、全データで計算し、未解決の課題を読み、機微な情報を共有する前に独自の確認を加えてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[SDMetricsのREADME](https://github.com/sdv-dev/SDMetrics#readme)、[リリース0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1)、[パッケージ設定](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml)（2026年12月25日閲覧）。',
          '[ドキュメント](https://docs.sdv.dev/sdmetrics)の[インストール](https://docs.sdv.dev/sdmetrics/getting-started/installation)、[品質](https://docs.sdv.dev/sdmetrics/data-metrics/quality)、[診断](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic)、[プライバシー](https://docs.sdv.dev/sdmetrics/data-metrics/privacy)の各ページ。',
          '[プライバシー指標のソース](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy)、[Issue #934](https://github.com/sdv-dev/SDMetrics/issues/934)、[Issue #973](https://github.com/sdv-dev/SDMetrics/issues/973)（いずれも未解決の利用者報告）。',
          '[DataCeboのプライバシーポリシー](https://datacebo.com/privacy-policy/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Kilnレビュー](/ja/power-local-llm/kiln-review)：データ生成と評価を1つのアプリで。',
          '[FiftyOneレビュー](/ja/power-local-llm/fiftyone-review)：画像データセットの整理。',
          '[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールのカタログ。',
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
    title: 'SDMetrics：相信隐私分数之前先看这一点',
    seoTitle: 'SDMetrics：信任隐私分数前，先看抽样问题',
    intro: 'SDMetrics 是一个开源 Python 库，用于把合成表格数据与它所模仿的真实数据进行比较，由 [DataCebo](https://datacebo.com) 维护。本文依据官方文档、GitHub 仓库、0.33.1 版源代码和 DataCebo 隐私政策撰写，阅读日期为 2026年12月25日；PromptQuorum 未安装或测试过 SDMetrics。',
    metaDescription: '有用户报告称，SDMetrics 的行抽样会让两项隐私指标把复制出的记录判得更安全。文档中列出的 Python 版本范围也与软件包要求不一致，使用前请先核对设置。',
    twitterDescription: 'SDMetrics 评测：一份未解决的用户报告指出抽样会影响隐私分数，以及使用前应检查的设置。',
    audience: '生成合成数据、并希望在分享前于本机检查质量与隐私的数据科学家。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'sdmetrics 评测',
    targetKeywords: [
      'sdmetrics 评测',
      'sdmetrics 隐私指标',
      'sdmetrics 质量报告',
      'sdmetrics 安装',
      '合成数据评估',
      'dcr 指标',
      'sdmetrics python 版本',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**在依赖 SDMetrics 的隐私分数之前，请保持行抽样关闭：一份未解决的用户报告称，抽样会让两项指标把复制出的记录判得更安全。** **该库本身免费，采用 MIT 许可证，在你自己的 Python 环境中运行。**',
    quickAnswerTop: {
      zh: {
        question: 'SDMetrics 的隐私分数可信吗？',
        answer: '应把它当作统计指标，而不是安全证明；两项基于距离的指标请用完整数据计算。',
        bullets: [
          '用 pip 或 conda 安装；它是 Python 库，不是桌面应用。',
          '合成数据由什么工具生成并不影响使用。',
          '质量报告和诊断报告给出分数与图表。',
          '隐私分数不等于法律评估。',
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
        label: '安装 SDMetrics 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'SDMetrics 是什么？',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: '获取与安装',
        anchor: 'get-it',
      },
      {
        label: '隐私分数：抽样带来的变化',
        anchor: 'privacy-score',
      },
      {
        label: '两类报告覆盖什么',
        anchor: 'reports',
      },
      {
        label: '数据流向与费用',
        anchor: 'data-flow',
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
        label: '同类与替代工具',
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
            text: 'SDMetrics 是一个 Python 库，为合成数据与真实数据的相似度及可能泄露的信息打分。',
          },
          {
            type: 'plain-terms',
            text: '你提供真实表、生成表和列说明，它返回可供查看的分数。',
          },
        ],
        items: [
          '许可与价格：MIT 许可证，可免费安装。',
          '维护状态：0.33.1 版于 2026年11月25日发布，因此无需停更警告。',
          '开发方：美国波士顿的 DataCebo, Inc.；项目于 2016 年起源于 MIT。',
          '数据：在你自己的 Python 环境中处理；隐私分数只是统计指标，不是保证。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SDMetrics 之前',
        content: [
          '**请检查隐私指标的设置、你的 Python 版本，以及报告未覆盖的内容。**',
        ],
        items: [
          '容易忽略：[隐私分数](#privacy-score)一节所述的抽样问题。',
          'Python：[安装页面](https://docs.sdv.dev/sdmetrics/getting-started/installation)称在 3.8 至 3.13 上开发和测试，而 [0.33.1 软件包配置](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml)要求 3.10 至 3.14。',
          '注意：保存的报告是 pickle 文件，只加载你信任的文件。',
          '成熟度：软件包配置仍将项目标为“Pre-Alpha”。',
          '替代方案：若想在一个应用里生成并评估数据，可看 [Kiln](/zh/power-local-llm/kiln-review)。',
          '本页补充：把分数注意事项和版本差异放在一起说明。',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'SDMetrics 是什么？',
        content: [
          '**SDMetrics 以真实数据为基准衡量合成数据。** [README](https://github.com/sdv-dev/SDMetrics#readme) 称其与模型无关：无需知道数据是如何生成的。',
          '它是 Synthetic Data Vault 项目的一部分，归 DataCebo 所有。代码在 [GitHub](https://github.com/sdv-dev/SDMetrics)，[文档](https://docs.sdv.dev/sdmetrics)涵盖单表、关联表和序列数据。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取与安装',
        content: [
          '**SDMetrics 以 Python 包形式安装，没有安装程序，也没有图形界面。**',
          '使用虚拟环境可隔离依赖：',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'pip',
            '获取途径': 'pip install sdmetrics',
          },
          {
            '方式': 'conda',
            '获取途径': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            '方式': '源代码',
            '获取途径': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            '方式': '官网',
            '获取途径': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: '最新版本：[0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1)。部分指标需要可选依赖 torch 或 xgboost。项目的 CI 在 macOS、Linux 和 Windows 上运行测试。',
      },
      score: {
        id: 'privacy-score',
        title: '隐私分数：抽样带来的变化',
        content: [
          '**DCRBaselineProtection 和 DCROverfittingProtection 两项指标检查合成行与真实行有多接近。** 两者都提供 num_rows_subsample 以节省时间。',
          '在 [0.33.1 源代码](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy)中，该设置不仅从合成数据抽样，也从作为参照的真实数据中随机抽样。一份[未解决的用户报告](https://github.com/sdv-dev/SDMetrics/issues/934)认为，若原始行未被抽中，复制行就可能不被发现，分数会偏向“受保护”。我们阅读了代码和报告，但没有复现该现象，也未看到维护者回复。',
        ],
        items: [
          '**默认：** 未设置 num_rows_subsample，使用全部行。',
          '**数据过大时：** 把抽样分数只当粗略估计，不要据此批准发布。',
          '**范围：** 该报告针对这两项指标，而非质量报告。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '接近 1.0 的分数并不说明没有任何真实记录被复制。[隐私指标说明](https://docs.sdv.dev/sdmetrics/data-metrics/privacy)指出这些指标基于统计规律，是否接受由你决定。',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: '两类报告覆盖什么',
        content: [
          '**内置的两类报告关注有效性和统计相似度；隐私指标需要单独运行。**',
        ],
        items: [
          '**[诊断报告](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic)：** 数据有效性、约束规则、表结构与关联关系。文档认为此处应为 100%。',
          '**[质量报告](https://docs.sdv.dev/sdmetrics/data-metrics/quality)：** 列分布与列对趋势；关联表还包括基数和跨表趋势。',
          '**待解决问题：** 一份[用户报告](https://github.com/sdv-dev/SDMetrics/issues/973)称 Column Pair Trends 对真实与合成数据的数值列分别分箱，可能使分数偏移。',
          '**元数据很重要：** 文档提醒，列类型写错会导致指标选错、分数不准。',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '数据流向与费用',
        content: [
          '**SDMetrics 在你自己的 Python 进程中处理 DataFrame。** 在 0.33.1 软件包中按常见 HTTP 和遥测导入语句做文本搜索，未发现结果；这只是阅读代码，并非网络测试。',
          '该库免费。DataCebo 还介绍了[行业专用报告](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports)，属于仍在开发中的付费 SDV Premium 产品。DataCebo 的隐私政策针对其网站和服务。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**数据科学家：** 需要对合成表进行可重复的质量度量。',
          '**比较生成器的团队：** 在同一真实数据上对比。',
          '**开发者：** 想把有效性检查放进测试流程。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**分数准确性。** 我们没有运行任何指标。',
          '**大表的速度与内存。** 所读资料未给出要求。',
          '**合规价值。** 所读内容没有说明某个分数可满足数据保护法律。',
          '**不太适合：** 想要点击式工具或现成发布结论的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '价格／许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Kiln](/zh/power-local-llm/kiln-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可': '有免费层／混合许可',
            '主要区别': '生成数据并做评测',
          },
          {
            '应用': '[FiftyOne](/zh/power-local-llm/fiftyone-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可': 'Apache-2.0／付费平台',
            '主要区别': '整理视觉数据集',
          },
        ],
        note: '两者都不能直接替代 SDMetrics，也未做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '使用 SDMetrics 需要 SDV 库吗？',
            a: '不需要。README 称任何来源的合成数据都可评分；你以 Python 字典提供元数据即可。',
          },
          {
            q: '没有自己的数据能试用吗？',
            a: '可以。load_demo() 会加载随包附带的真实与合成示例数据。',
          },
          {
            q: '报告能保存后再打开吗？',
            a: '可以，使用 save() 和 load()。文件是 pickle 格式，不要加载来历不明的文件。',
          },
          {
            q: '有命令行吗？',
            a: '软件包注册了 sdmetrics 命令，但 README 的示例使用 Python。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          'SDMetrics 是持续维护、采用 MIT 许可证的工具，可在你自己的 Python 环境中给合成数据打分。可用它发现问题列、比较生成器。不要把隐私分数当作放行依据：请用完整数据计算，阅读未解决的问题，在分享敏感数据前加上自己的检查。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[SDMetrics README](https://github.com/sdv-dev/SDMetrics#readme)、[0.33.1 版本](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1)和[软件包配置](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml)，阅读于 2026年12月25日。',
          '[文档](https://docs.sdv.dev/sdmetrics)中的[安装](https://docs.sdv.dev/sdmetrics/getting-started/installation)、[质量](https://docs.sdv.dev/sdmetrics/data-metrics/quality)、[诊断](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic)和[隐私](https://docs.sdv.dev/sdmetrics/data-metrics/privacy)页面。',
          '[隐私指标源代码](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy)、[Issue #934](https://github.com/sdv-dev/SDMetrics/issues/934) 和 [Issue #973](https://github.com/sdv-dev/SDMetrics/issues/973)（均为未解决的用户报告）。',
          '[DataCebo 隐私政策](https://datacebo.com/privacy-policy/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Kiln 评测](/zh/power-local-llm/kiln-review)：在一个应用里生成数据并评测。',
          '[FiftyOne 评测](/zh/power-local-llm/fiftyone-review)：整理视觉数据集。',
          '[本地 LLM 软件目录](/zh/directory)：本地 AI 工具总览。',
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
    title: 'SDMetrics: تحقّق من هذا قبل الوثوق بدرجة الخصوصية',
    seoTitle: 'SDMetrics: تحقّق من هذا قبل الوثوق بدرجة الخصوصية',
    intro: 'SDMetrics مكتبة Python مفتوحة المصدر تقارن البيانات الجدولية الاصطناعية بالبيانات الحقيقية التي تحاكيها، وتتولى صيانتها شركة [DataCebo](https://datacebo.com). تستند هذه المراجعة إلى الوثائق الرسمية ومستودع GitHub وملفات الإصدار 0.33.1 المصدرية وسياسة خصوصية DataCebo، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum الأداة ولم يختبرها.',
    metaDescription: 'يفيد تقرير مستخدم بأن أخذ عينات الصفوف في SDMetrics قد يُظهر السجلات المنسوخة أكثر أمانًا في درجتين للخصوصية. ونطاق Python في الوثائق مختلف.',
    twitterDescription: 'مراجعة SDMetrics: ما يقوله تقرير مفتوح عن درجات الخصوصية مع أخذ العينات، وما ينبغي ضبطه قبل الاعتماد عليها.',
    audience: 'علماء البيانات الذين يولّدون بيانات اصطناعية ويريدون فحص الجودة والخصوصية على أجهزتهم قبل مشاركتها.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة sdmetrics',
    targetKeywords: [
      'مراجعة sdmetrics',
      'مقاييس الخصوصية sdmetrics',
      'تقرير الجودة sdmetrics',
      'تثبيت sdmetrics',
      'تقييم البيانات الاصطناعية',
      'مقياس dcr',
      'إصدار python لـ sdmetrics',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**قبل الاعتماد على درجة خصوصية من SDMetrics، أبقِ أخذ عينات الصفوف معطّلًا: يفيد تقرير مفتوح من أحد المستخدمين بأنه قد يُظهر السجلات المنسوخة أكثر أمانًا في مقياسين.** **المكتبة نفسها مجانية برخصة MIT وتعمل داخل بيئة Python الخاصة بك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن الوثوق بدرجات الخصوصية في SDMetrics؟',
        answer: 'تعامل معها كمؤشرات إحصائية لا كدليل أمان، واحسب مقياسي المسافة على البيانات كاملة.',
        bullets: [
          'تُثبَّت عبر pip أو conda، وهي مكتبة Python وليست تطبيق سطح مكتب.',
          'لا يهم أي أداة ولّدت بياناتك الاصطناعية.',
          'يقدّم تقريرا الجودة والتشخيص درجات ورسومًا.',
          'درجة الخصوصية ليست تقييمًا قانونيًا.',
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
        label: 'قبل تثبيت SDMetrics',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هي SDMetrics؟',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: 'الحصول عليها وتثبيتها',
        anchor: 'get-it',
      },
      {
        label: 'درجات الخصوصية وأثر أخذ العينات',
        anchor: 'privacy-score',
      },
      {
        label: 'ما تغطيه التقارير',
        anchor: 'reports',
      },
      {
        label: 'تدفق البيانات والتكلفة',
        anchor: 'data-flow',
      },
      {
        label: 'لمن تناسب',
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
        label: 'أسئلة شائعة',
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
        label: 'قراءة ذات صلة',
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
            text: 'SDMetrics مكتبة Python تقيّم مدى تشابه البيانات الاصطناعية مع الحقيقية وما قد تكشفه.',
          },
          {
            type: 'plain-terms',
            text: 'تزوّدها بالجدول الحقيقي والجدول المولَّد ووصف للأعمدة فتعيد درجات يمكنك فحصها.',
          },
        ],
        items: [
          'الرخصة والسعر: المكتبة برخصة MIT وتثبيتها مجاني.',
          'الصيانة: صدر الإصدار 0.33.1 في 25 نوفمبر 2026، فلا حاجة إلى تحذير توقف التطوير.',
          'الجهة المطوّرة: DataCebo, Inc. في بوسطن بالولايات المتحدة، وبدأ المشروع في MIT عام 2016.',
          'البيانات: تجري المعالجة في بيئة Python لديك، ودرجة الخصوصية مؤشر إحصائي لا ضمان.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SDMetrics',
        content: [
          '**افحص إعدادات مقاييس الخصوصية وإصدار Python لديك وما لا تغطيه التقارير.**',
        ],
        items: [
          'أمر يسهل إغفاله: مشكلة أخذ العينات الموضحة في [درجات الخصوصية](#privacy-score).',
          'Python: تقول [صفحة التثبيت](https://docs.sdv.dev/sdmetrics/getting-started/installation) إن التطوير والاختبار على 3.8 إلى 3.13، بينما يشترط [ملف حزمة 0.33.1](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml) من 3.10 إلى 3.14.',
          'تنبيه: التقارير المحفوظة ملفات pickle، فلا تحمّل إلا ملفًا تثق به.',
          'النضج: ما زال ملف الحزمة يصنّف المشروع "Pre-Alpha".',
          'البديل: [Kiln](/ar/power-local-llm/kiln-review) إن أردت توليد البيانات وتقييمها في تطبيق واحد.',
          'ما تضيفه هذه الصفحة: التحفظ على الدرجة واختلاف الإصدارات معًا.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'ما هي SDMetrics؟',
        content: [
          '**تقيس SDMetrics البيانات الاصطناعية مقارنة بالبيانات الحقيقية التي يُفترض أن تحاكيها.** ويصفها ملف [README](https://github.com/sdv-dev/SDMetrics#readme) بأنها مستقلة عن النموذج: لا تحتاج إلى معرفة طريقة توليد البيانات.',
          'وهي جزء من مشروع Synthetic Data Vault وتملكها DataCebo. الشيفرة على [GitHub](https://github.com/sdv-dev/SDMetrics)، وتغطي [الوثائق](https://docs.sdv.dev/sdmetrics) الجداول المفردة والمترابطة والتسلسلات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليها وتثبيتها',
        content: [
          '**تُثبَّت SDMetrics كحزمة Python، ولا يوجد مثبّت ولا واجهة رسومية.**',
          'تعزل البيئة الافتراضية اعتمادياتها:',
        ],
        columns: [
          'الطريقة',
          'المصدر',
        ],
        rows: [
          {
            'الطريقة': 'pip',
            'المصدر': 'pip install sdmetrics',
          },
          {
            'الطريقة': 'conda',
            'المصدر': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            'الطريقة': 'الشيفرة',
            'المصدر': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            'الطريقة': 'الموقع',
            'المصدر': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            'الطريقة': 'الخصوصية',
            'المصدر': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: 'أحدث إصدار: [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). تحتاج بعض المقاييس إلى الإضافتين الاختياريتين torch أو xgboost. وتختبر مسارات CI للمشروع على macOS وLinux وWindows.',
      },
      score: {
        id: 'privacy-score',
        title: 'درجات الخصوصية وأثر أخذ العينات',
        content: [
          '**يفحص مقياسان، DCRBaselineProtection وDCROverfittingProtection، مدى قرب الصفوف الاصطناعية من الحقيقية.** ويوفّر كلاهما num_rows_subsample لتوفير الوقت.',
          'في [شيفرة الإصدار 0.33.1](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy) يسحب هذا الإعداد عينة عشوائية من البيانات الحقيقية المرجعية أيضًا، لا من الاصطناعية وحدها. ويرى [تقرير مفتوح من مستخدم](https://github.com/sdv-dev/SDMetrics/issues/934) أن الصف المنسوخ قد يمر دون اكتشاف لأن أصله استُبعد، مما يدفع الدرجة نحو "محمي". قرأنا الشيفرة والتقرير ولم نُعد إنتاج الأثر، ولم نرَ ردًا من القائمين على المشروع.',
        ],
        items: [
          '**الإعداد الافتراضي:** لا يُضبط num_rows_subsample فتُستخدم كل الصفوف.',
          '**إذا كانت البيانات ضخمة:** اعتبر الدرجة المأخوذة من عينة تقديرًا تقريبيًا، لا موافقة على النشر.',
          '**النطاق:** يخص التقرير هذين المقياسين لا تقرير الجودة.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'الدرجة القريبة من 1.0 لا تثبت أن أي سجل حقيقي لم يُنسخ. وتقول [صفحة الخصوصية](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) إن المقاييس تقوم على أنماط إحصائية وتترك القرار لك.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: 'ما تغطيه التقارير',
        content: [
          '**يغطي التقريران المدمجان الصلاحية والتشابه الإحصائي، أما مقاييس الخصوصية فتُشغَّل منفصلة.**',
        ],
        items: [
          '**[تقرير التشخيص](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic):** صلاحية القيم والقيود وبنية الجداول والعلاقات. وتتوقع الوثائق هنا 100%.',
          '**[تقرير الجودة](https://docs.sdv.dev/sdmetrics/data-metrics/quality):** توزيعات الأعمدة واتجاهات أزواجها، إضافة إلى التعداد والاتجاهات بين الجداول المترابطة.',
          '**مسألة مفتوحة:** يفيد [تقرير مستخدم](https://github.com/sdv-dev/SDMetrics/issues/973) بأن Column Pair Trends يقسّم الأعمدة الرقمية الحقيقية والاصطناعية إلى فئات منفصلة، مما قد يغيّر الدرجة.',
          '**البيانات الوصفية:** تحذّر الوثائق من أن أنواع الأعمدة الخاطئة تؤدي إلى مقاييس غير مناسبة.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'تدفق البيانات والتكلفة',
        content: [
          '**تعمل SDMetrics على DataFrames داخل عملية Python الخاصة بك.** ولم يجد بحث نصي في حزمة 0.33.1 عن استيرادات HTTP والقياس عن بُعد الشائعة أي نتيجة؛ وهذه قراءة للشيفرة لا اختبار للشبكة.',
          'المكتبة مجانية. وتصف DataCebo أيضًا [تقارير متخصصة](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports) ضمن عرض مدفوع باسم SDV Premium ما زال قيد التطوير. وتخص سياسة خصوصية DataCebo موقعها وخدماتها.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن تناسب',
        items: [
          '**علماء البيانات** الذين يحتاجون قياسات جودة قابلة للتكرار للجداول الاصطناعية.',
          '**الفرق التي تقارن أدوات التوليد** على البيانات الحقيقية نفسها.',
          '**المطورون** الذين يريدون فحوص صلاحية ضمن مسار الاختبار.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**دقة الدرجات.** لم نشغّل أي مقياس.',
          '**السرعة والذاكرة مع الجداول الكبيرة.** لا تذكر المصادر المقروءة متطلبات.',
          '**القيمة للامتثال.** لا يقول شيء مما قرأناه إن درجةً تفي بقانون لحماية البيانات.',
          '**لا تناسب:** من يريد أداة بالنقر أو قرار نشر جاهزًا.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'أبرز فرق',
        ],
        rows: [
          {
            'التطبيق': '[Kiln](/ar/power-local-llm/kiln-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'فئة مجانية / رخصة مختلطة',
            'أبرز فرق': 'يولّد البيانات ويقيّمها',
          },
          {
            'التطبيق': '[FiftyOne](/ar/power-local-llm/fiftyone-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'Apache-2.0 / منصة مدفوعة',
            'أبرز فرق': 'ينظّم بيانات الرؤية',
          },
        ],
        note: 'لا يحل أي منهما محل SDMetrics تمامًا، ولم يُختبر أي منهما مقابلها.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى مكتبة SDV لاستخدام SDMetrics؟',
            a: 'لا. وفق README يمكنها تقييم بيانات اصطناعية من أي مصدر، وتقدّم البيانات الوصفية كقاموس Python.',
          },
          {
            q: 'هل يمكن تجربتها دون بيانات خاصة؟',
            a: 'نعم. تحمّل load_demo() بيانات حقيقية واصطناعية تجريبية مرفقة بالحزمة.',
          },
          {
            q: 'هل يمكن حفظ تقرير وفتحه لاحقًا؟',
            a: 'نعم عبر save() وload(). ولأن الملف بصيغة pickle فلا تحمّل ملفًا من مرسل مجهول.',
          },
          {
            q: 'هل توجد أداة سطر أوامر؟',
            a: 'تسجّل الحزمة أمر sdmetrics، لكن أمثلة README تستخدم Python.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'SDMetrics أداة تخضع للصيانة برخصة MIT لقياس البيانات الاصطناعية بالأرقام داخل بيئة Python الخاصة بك. استخدمها لاكتشاف الأعمدة المعيبة ومقارنة أدوات التوليد. ولا تعتبر درجة الخصوصية إذنًا بالنشر: احسبها على البيانات كاملة، واقرأ المشكلات المفتوحة، وأضف فحوصك الخاصة قبل مشاركة أي بيانات حساسة.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ملف README لـ SDMetrics](https://github.com/sdv-dev/SDMetrics#readme) و[الإصدار 0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1) و[ملف الحزمة](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml)، قُرئت في 25 ديسمبر 2026.',
          '[الوثائق](https://docs.sdv.dev/sdmetrics): صفحات [التثبيت](https://docs.sdv.dev/sdmetrics/getting-started/installation) و[الجودة](https://docs.sdv.dev/sdmetrics/data-metrics/quality) و[التشخيص](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic) و[الخصوصية](https://docs.sdv.dev/sdmetrics/data-metrics/privacy).',
          '[ملفات مقاييس الخصوصية المصدرية](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy) و[المشكلة #934](https://github.com/sdv-dev/SDMetrics/issues/934) و[المشكلة #973](https://github.com/sdv-dev/SDMetrics/issues/973)، وكلتاهما تقرير مستخدم مفتوح.',
          '[سياسة خصوصية DataCebo](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة Kiln](/ar/power-local-llm/kiln-review): توليد البيانات وتقييمها.',
          '[مراجعة FiftyOne](/ar/power-local-llm/fiftyone-review): تنظيم بيانات الرؤية.',
          '[دليل برامج LLM المحلية](/ar/directory): فهرس أدوات الذكاء الاصطناعي المحلي.',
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
    title: 'SDMetrics: 개인정보 점수를 믿기 전에 확인할 점',
    seoTitle: 'SDMetrics: 개인정보 점수를 믿기 전에 확인할 점',
    intro: 'SDMetrics는 합성 표 데이터를 그 원본인 실제 데이터와 비교하는 오픈소스 Python 라이브러리이며 [DataCebo](https://datacebo.com)가 유지보수합니다. 이 리뷰는 공식 문서, GitHub 저장소, 0.33.1 버전 소스 파일, DataCebo 개인정보 처리방침을 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 SDMetrics를 설치하거나 테스트하지 않았습니다.',
    metaDescription: '한 사용자 보고에 따르면 SDMetrics의 행 샘플링은 복사된 레코드를 두 개인정보 점수에서 더 안전해 보이게 할 수 있습니다. 문서의 Python 범위도 다릅니다.',
    twitterDescription: 'SDMetrics 리뷰: 샘플링한 개인정보 점수에 대한 미해결 사용자 보고와 사용 전 확인할 설정.',
    audience: '합성 데이터를 생성하고 공유하기 전에 자신의 컴퓨터에서 품질과 개인정보 위험을 점검하려는 데이터 과학자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'sdmetrics 리뷰',
    targetKeywords: [
      'sdmetrics 리뷰',
      'sdmetrics 개인정보 지표',
      'sdmetrics 품질 리포트',
      'sdmetrics 설치',
      '합성 데이터 평가',
      'dcr 지표',
      'sdmetrics python 버전',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SDMetrics의 개인정보 점수를 믿기 전에 행 샘플링은 끈 상태로 두십시오. 미해결 사용자 보고에 따르면 샘플링은 복사된 레코드를 두 지표에서 더 안전해 보이게 할 수 있습니다.** **라이브러리 자체는 무료 MIT 라이선스이며 자신의 Python 환경에서 실행됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'SDMetrics의 개인정보 점수를 믿을 수 있습니까?',
        answer: '안전의 증거가 아니라 통계적 지표로 보고, 거리 기반 두 지표는 전체 데이터로 계산하십시오.',
        bullets: [
          'pip 또는 conda로 설치합니다. 데스크톱 앱이 아니라 Python 라이브러리입니다.',
          '합성 데이터를 어떤 도구로 만들었는지는 상관없습니다.',
          '품질 리포트와 진단 리포트가 점수와 차트를 제공합니다.',
          '개인정보 점수는 법적 평가가 아닙니다.',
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
        label: 'SDMetrics 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'SDMetrics란?',
        anchor: 'what-is-sdmetrics',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '개인정보 점수와 샘플링의 영향',
        anchor: 'privacy-score',
      },
      {
        label: '리포트가 다루는 범위',
        anchor: 'reports',
      },
      {
        label: '데이터 흐름과 비용',
        anchor: 'data-flow',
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
            text: 'SDMetrics는 합성 데이터가 실제 데이터와 얼마나 비슷한지, 무엇이 드러날 수 있는지 점수로 매기는 Python 라이브러리입니다.',
          },
          {
            type: 'plain-terms',
            text: '실제 표, 생성한 표, 열 설명을 넣으면 살펴볼 수 있는 점수가 나옵니다.',
          },
        ],
        items: [
          '라이선스와 가격: MIT 라이선스이며 무료로 설치합니다.',
          '유지보수: 0.33.1 버전이 2026년 11월 25일에 출시되어 개발 중단 경고는 필요하지 않습니다.',
          '개발사: 미국 보스턴의 DataCebo, Inc.이며 프로젝트는 2016년 MIT에서 시작했습니다.',
          '데이터: 자신의 Python 환경에서 처리합니다. 점수는 통계적 지표일 뿐 보장이 아닙니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SDMetrics 설치 전 확인',
        content: [
          '**개인정보 지표 설정, Python 버전, 리포트가 다루지 않는 범위를 확인하십시오.**',
        ],
        items: [
          '놓치기 쉬운 점: [개인정보 점수](#privacy-score)에서 설명하는 샘플링 문제입니다.',
          'Python: [설치 페이지](https://docs.sdv.dev/sdmetrics/getting-started/installation)는 3.8~3.13에서 개발·테스트했다고 하지만 [0.33.1 패키지 설정](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml)은 3.10~3.14를 요구합니다.',
          '주의: 저장한 리포트는 pickle 파일이므로 신뢰하는 파일만 불러오십시오.',
          '성숙도: 패키지 설정은 아직 프로젝트를 "Pre-Alpha"로 분류합니다.',
          '대안: 한 앱에서 데이터를 만들고 평가하려면 [Kiln](/ko/power-local-llm/kiln-review)을 살펴보십시오.',
          '이 페이지가 더하는 것: 점수 주의점과 버전 불일치를 함께 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-sdmetrics',
        title: 'SDMetrics란?',
        content: [
          '**SDMetrics는 합성 데이터를 모방 대상인 실제 데이터와 비교해 측정합니다.** [README](https://github.com/sdv-dev/SDMetrics#readme)는 모델에 의존하지 않는다고 설명하며, 데이터가 어떻게 만들어졌는지 알 필요가 없습니다.',
          'Synthetic Data Vault 프로젝트의 일부이며 DataCebo가 소유합니다. 코드는 [GitHub](https://github.com/sdv-dev/SDMetrics)에 있고 [문서](https://docs.sdv.dev/sdmetrics)는 단일 테이블, 연결된 테이블, 시퀀스를 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**SDMetrics는 Python 패키지로 설치합니다. 설치 프로그램이나 그래픽 화면은 없습니다.**',
          '가상 환경을 쓰면 의존성을 분리할 수 있습니다.',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': 'pip',
            '받는 곳': 'pip install sdmetrics',
          },
          {
            '방법': 'conda',
            '받는 곳': 'conda install -c pytorch -c conda-forge sdmetrics',
          },
          {
            '방법': '소스',
            '받는 곳': '[sdv-dev/SDMetrics](https://github.com/sdv-dev/SDMetrics)',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[docs.sdv.dev/sdmetrics](https://docs.sdv.dev/sdmetrics)',
          },
          {
            '방법': '개인정보 방침',
            '받는 곳': '[datacebo.com/privacy-policy](https://datacebo.com/privacy-policy/)',
          },
        ],
        codeBlock: 'python3 -m venv sdmetrics_env\nsource sdmetrics_env/bin/activate\npip install sdmetrics',
        codeLanguage: 'bash',
        note: '최신 버전: [0.33.1](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1). 일부 지표는 선택 패키지 torch 또는 xgboost가 필요합니다. 프로젝트의 CI는 macOS, Linux, Windows에서 테스트합니다.',
      },
      score: {
        id: 'privacy-score',
        title: '개인정보 점수와 샘플링의 영향',
        content: [
          '**DCRBaselineProtection과 DCROverfittingProtection 두 지표는 합성 행이 실제 행에 얼마나 가까운지 확인합니다.** 둘 다 시간을 줄이는 num_rows_subsample 옵션을 제공합니다.',
          '[0.33.1 소스](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy)에서 이 설정은 합성 데이터뿐 아니라 기준이 되는 실제 데이터에서도 무작위 표본을 뽑습니다. 한 [미해결 사용자 보고](https://github.com/sdv-dev/SDMetrics/issues/934)는 원본 행이 빠지면 복사된 행이 발견되지 않아 점수가 "보호됨" 쪽으로 기운다고 주장합니다. 코드와 보고는 읽었지만 현상을 재현하지 않았고 유지보수자의 답변도 보지 못했습니다.',
        ],
        items: [
          '**기본값:** num_rows_subsample을 설정하지 않으며 모든 행을 사용합니다.',
          '**데이터가 너무 크면:** 표본 점수는 대략적인 추정으로만 보고 배포 승인 근거로 쓰지 마십시오.',
          '**범위:** 보고는 이 두 지표에 관한 것이며 품질 리포트가 아닙니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '1.0에 가까운 점수가 실제 레코드가 하나도 복사되지 않았음을 뜻하지는 않습니다. [개인정보 지표 설명](https://docs.sdv.dev/sdmetrics/data-metrics/privacy)은 통계적 패턴에 근거한 지표이며 판단은 사용자의 몫이라고 말합니다.',
          },
        ],
      },
      reports: {
        id: 'reports',
        title: '리포트가 다루는 범위',
        content: [
          '**기본 제공 리포트 두 가지는 유효성과 통계적 유사성을 다루며, 개인정보 지표는 따로 실행합니다.**',
        ],
        items: [
          '**[진단 리포트](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic):** 값 유효성, 제약 규칙, 테이블 구조와 관계. 문서는 100%를 기대값으로 봅니다.',
          '**[품질 리포트](https://docs.sdv.dev/sdmetrics/data-metrics/quality):** 열 분포와 열 쌍 경향, 연결 테이블의 경우 카디널리티와 테이블 간 경향도 포함합니다.',
          '**미해결 지적:** [사용자 보고](https://github.com/sdv-dev/SDMetrics/issues/973)에 따르면 Column Pair Trends는 실제와 합성 숫자 열을 따로 구간화해 점수가 달라질 수 있습니다.',
          '**메타데이터:** 열 유형이 틀리면 잘못된 지표가 적용된다고 문서는 경고합니다.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '데이터 흐름과 비용',
        content: [
          '**SDMetrics는 자신의 Python 프로세스 안에서 DataFrame을 처리합니다.** 0.33.1 패키지에서 흔한 HTTP·텔레메트리 import를 텍스트로 검색했지만 찾지 못했습니다. 이는 코드 확인이며 네트워크 테스트가 아닙니다.',
          '라이브러리는 무료입니다. DataCebo는 아직 개발 중인 유료 SDV Premium의 일부로 [분야별 리포트](https://docs.sdv.dev/sdmetrics/resources/enterprise/domain-specific-reports)도 소개합니다. DataCebo의 개인정보 처리방침은 회사 웹사이트와 서비스에 관한 것입니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**데이터 과학자:** 합성 테이블의 품질을 반복 측정해야 하는 경우.',
          '**생성기를 비교하는 팀:** 같은 실제 데이터로 비교하는 경우.',
          '**개발자:** 테스트 과정에 유효성 검사를 넣으려는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**점수의 정확성.** 어떤 지표도 실행하지 않았습니다.',
          '**큰 테이블에서의 속도와 메모리.** 읽은 자료에 요구 사항이 없습니다.',
          '**규정 준수 가치.** 점수가 데이터 보호 법률을 충족한다는 내용은 보지 못했습니다.',
          '**적합하지 않음:** 클릭형 도구나 완성된 배포 판단을 원하는 사람.',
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
            '앱': '[Kiln](/ko/power-local-llm/kiln-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 등급 / 혼합 라이선스',
            '주요 차이': '데이터 생성과 평가',
          },
          {
            '앱': '[FiftyOne](/ko/power-local-llm/fiftyone-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'Apache-2.0 / 유료 플랫폼',
            '주요 차이': '비전 데이터셋 정리',
          },
        ],
        note: '둘 다 SDMetrics를 그대로 대체하지는 않으며 비교 테스트도 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'SDMetrics를 쓰려면 SDV 라이브러리가 필요합니까?',
            a: '필요하지 않습니다. README에 따르면 어떤 출처의 합성 데이터도 평가할 수 있으며 메타데이터는 Python 딕셔너리로 전달합니다.',
          },
          {
            q: '내 데이터 없이 시험해 볼 수 있습니까?',
            a: '가능합니다. load_demo()가 패키지에 포함된 실제·합성 예제 데이터를 불러옵니다.',
          },
          {
            q: '리포트를 저장했다가 다시 열 수 있습니까?',
            a: 'save()와 load()로 가능합니다. 파일이 pickle 형식이므로 모르는 사람이 보낸 파일은 불러오지 마십시오.',
          },
          {
            q: '명령줄 도구가 있습니까?',
            a: '패키지는 sdmetrics 명령을 등록하지만 README의 예제는 Python을 사용합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'SDMetrics는 자신의 Python 환경에서 합성 데이터를 수치로 확인할 수 있는, 유지보수 중인 MIT 라이선스 도구입니다. 문제가 있는 열을 찾고 생성기를 비교하는 데 쓰십시오. 개인정보 점수를 배포 허가로 여기지 말고, 전체 데이터로 계산하고 미해결 이슈를 읽은 뒤 민감한 정보를 공유하기 전에 자체 점검을 더하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SDMetrics README](https://github.com/sdv-dev/SDMetrics#readme), [0.33.1 릴리스](https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1), [패키지 설정](https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml), 2026년 12월 25일 확인.',
          '[문서](https://docs.sdv.dev/sdmetrics)의 [설치](https://docs.sdv.dev/sdmetrics/getting-started/installation), [품질](https://docs.sdv.dev/sdmetrics/data-metrics/quality), [진단](https://docs.sdv.dev/sdmetrics/data-metrics/diagnostic), [개인정보](https://docs.sdv.dev/sdmetrics/data-metrics/privacy) 페이지.',
          '[개인정보 지표 소스 파일](https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy), [이슈 #934](https://github.com/sdv-dev/SDMetrics/issues/934), [이슈 #973](https://github.com/sdv-dev/SDMetrics/issues/973)(모두 미해결 사용자 보고).',
          '[DataCebo 개인정보 처리방침](https://datacebo.com/privacy-policy/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Kiln 리뷰](/ko/power-local-llm/kiln-review): 데이터 생성과 평가를 한 앱에서.',
          '[FiftyOne 리뷰](/ko/power-local-llm/fiftyone-review): 비전 데이터셋 정리.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
