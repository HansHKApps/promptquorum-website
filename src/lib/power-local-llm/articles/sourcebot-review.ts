// Sourcebot Review: self-hosted code search and codebase questions
// Slug: sourcebot-review
// Sources (read 2026-12-25, no hands-on testing): docs.sourcebot.dev, sourcebot.dev privacy/terms/pricing,
// github.com/sourcebot-dev/sourcebot (README, CHANGELOG, LICENSE.md, docker-compose.yml, release v6.2.0).
// Vendor-billed USD SaaS price only: canonical currency fallback note in de/fr/es/ja/pt/ko. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    originalSource: 'https://docs.sourcebot.dev',
    nugget: {
      angle: 'free plan needs activation and telemetry stays on',
      fact: 'Since v6 the free Basic plan needs an activation code requested with an email address, and no environment variable switches off product telemetry or the daily service ping.',
      sourceUrl: 'https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide',
      readDate: '2026-12-25',
    },
    title: 'Sourcebot Free Plan: Activation and Telemetry Come First',
    seoTitle: 'Sourcebot Free Plan: Activation and Telemetry Come First',
    intro: 'Sourcebot is a self-hosted tool from Taqla, Inc. that searches code across many repositories and answers questions about it with a language model you configure. This review is based on the [documentation](https://docs.sourcebot.dev), the [privacy policy](https://www.sourcebot.dev/privacy) and the [GitHub repository](https://github.com/sourcebot-dev/sourcebot), read on 25 December 2026; PromptQuorum has not installed or tested Sourcebot.',
    metaDescription: 'Sourcebot is self-hosted code search. Its free plan needs activation by email and telemetry cannot be switched off by variable. Limits and setup.',
    twitterDescription: 'Self-hosted code search with cited answers. Check activation, telemetry and the five-user free limit first.',
    audience: 'Developers and team leads who want one search across many repositories on their own server.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Sourcebot review',
    targetKeywords: [
      'sourcebot review',
      'sourcebot self hosted',
      'sourcebot pricing',
      'sourcebot telemetry',
      'self-hosted code search',
      'sourcebot ollama',
      'sourcebot alternative',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot is a self-hosted code search server: regular-expression search, code navigation and cited answers across your repositories.** **Version 6 requires activation even on the free plan, according to the vendor’s upgrade guide.**',
    quickAnswerTop: {
      en: {
        question: 'Does my code leave my server when I run Sourcebot?',
        answer: 'Not to the vendor, according to the privacy policy: code, queries and AI inputs stay in your deployment, while usage events, a daily status report and the registration email go to Sourcebot. A language model you connect receives what you ask it, so a cloud model changes that picture.',
        bullets: [
          'Basic plan: free, up to five users.',
          'Runs with Docker Compose or a Helm chart.',
          'Self-hosted models connect through a “Custom” provider entry.',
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
        label: 'Before You Install Sourcebot',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Sourcebot?',
        anchor: 'what-is-sourcebot',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What the Documentation Lists',
        anchor: 'key-features',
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
            text: 'Sourcebot indexes your Git repositories on a server you run, so that a whole team can search them in a browser.',
          },
          {
            type: 'plain-terms',
            text: 'It is a search engine for your own code, with an optional chat that points to the lines it used.',
          },
        ],
        items: [
          'Version 6.2.0 of 23 December 2026 is the latest release we found.',
          'Vendor: Taqla, Inc., which says it is based in the United States.',
          'The software is under a proprietary licence agreement.',
          'The pricing page lists Pro at US$20 per user per month.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on vendor documents and the repository, read on 25 December 2026. PromptQuorum has not installed or run Sourcebot, and this is neither a security audit nor legal advice.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Sourcebot',
        content: '**Read the licence and privacy terms before you deploy: the free plan is not an offline, no-contact plan.**',
        items: [
          'Activation: the [upgrade guide](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) says you enter an email address to get a code, and without a valid licence search, chat, the API and MCP are blocked.',
          'Telemetry: the [privacy policy](https://www.sourcebot.dev/privacy) says product telemetry and a daily service ping carry the server’s hostname, and no environment variable turns them off.',
          'Outage rule: the privacy policy says blocking the ping does not affect the free tier, while the [upgrade guide](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) says seven days without reaching the licence server means restricted mode. Ask the vendor before relying on either; the documentation says an offline licence key can be requested.',
          'Network: the [Compose file](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml) publishes port 3000 on all interfaces and has placeholder secret defaults marked CHANGEME. Check that your setup replaced them, and restrict access.',
          'Source code: the public repository we read holds the changelog, deployment files and schemas, but no application source. As we read it, the MIT file there covers that repository’s files, while the product you run comes under the [licence agreement](https://www.sourcebot.dev/terms).',
          'When an alternative fits better: for a single repository that you only want to paste into a model, a packing tool needs no server at all.',
        ],
        note: 'What this page adds to the vendor’s pages: the activation, telemetry and offline statements side by side.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'What Is Sourcebot?',
        content: [
          '**Sourcebot indexes repositories from GitHub, GitLab, Bitbucket, Azure DevOps, Gitea, Gerrit or local Git folders.** Search uses the Zoekt engine; code navigation jumps between definitions and references.',
          'Ask Sourcebot and its generated wiki need a language model that you [configure yourself](https://docs.sourcebot.dev/docs/configuration/language-model-providers), either a hosted service with your key or a self-hosted server such as Ollama or vLLM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You need a machine with Docker; there is no desktop app.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'How to get it': '[Deployment guide](https://docs.sourcebot.dev/docs/deployment/docker-compose): npx setup-sourcebot, then docker compose up',
          },
          {
            Option: 'Kubernetes',
            'How to get it': 'Helm chart from the vendor',
          },
          {
            Option: 'Hardware',
            'How to get it': 'At least 4 GB RAM; disk about 2–3 times the source size',
          },
          {
            Option: 'Basic plan',
            'How to get it': 'Free, up to five users ([pricing](https://www.sourcebot.dev/pricing))',
          },
          {
            Option: 'Pro plan',
            'How to get it': 'US$20 per user per month, 14-day trial',
          },
          {
            Option: 'Website',
            'How to get it': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: 'Permission syncing and analytics are paid features. Prices read on 25 December 2026.',
      },
      features: {
        id: 'key-features',
        title: 'What the Documentation Lists',
        content: [
          '**These points come from the vendor’s documentation; none has been tested.**',
        ],
        items: [
          '**Regex search** across all connected repositories.',
          '**Code navigation** with go-to-definition and find-references.',
          '**Ask Sourcebot.** Answers with inline citations to the code.',
          '**MCP server and REST API**, limited to 10,000 requests per user per day on Basic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[Repomix](/power-local-llm/repomix-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Packs one repository into a file; no server',
          },
          {
            App: '[CocoIndex](/power-local-llm/cocoindex-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Apache-2.0 core, paid edition',
            'Key difference': 'A framework for your own indexing pipeline',
          },
          {
            App: '[Sourcegraph Cody](/power-local-llm/sourcegraph-cody-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Enterprise only',
            'Key difference': 'End of life announced for 31 January 2027',
          },
        ],
        note: 'Check each project’s own page for current terms; none was tested against Sourcebot.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Sourcebot with a local model?',
            a: 'Yes, the documentation says to add Ollama, vLLM or LiteLLM as a Custom provider. Search itself needs no model.',
          },
          {
            q: 'Can people browse without signing in?',
            a: 'No longer. The upgrade guide says anonymous access was removed in version 6.',
          },
          {
            q: 'What happens with more than five users on Basic?',
            a: 'The guide says the deployment stays restricted until five or fewer users are active; nobody is removed automatically.',
          },
          {
            q: 'Is there a hosted version?',
            a: 'The privacy policy describes a cloud deployment at app.sourcebot.dev, where queries and AI inputs are processed by the vendor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Sourcebot suits a team that wants shared code search on its own server and accepts a vendor relationship: activation, usage reporting and a proprietary licence. If you need a tool with no contact to its maker, look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation](https://docs.sourcebot.dev) — features and deployment.',
          '[Upgrade guide v5 to v6](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — activation, limits, restricted mode.',
          '[Privacy policy](https://www.sourcebot.dev/privacy) — telemetry and service ping.',
          '[Licence agreement](https://www.sourcebot.dev/terms) — terms of use.',
          '[Pricing](https://www.sourcebot.dev/pricing) — plans.',
          '[GitHub repository](https://github.com/sourcebot-dev/sourcebot) — releases and Compose file.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Repomix Review](/power-local-llm/repomix-review) — one-file repository packer.',
          '[CocoIndex Review](/power-local-llm/cocoindex-review) — incremental indexing framework.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Sourcebot Free Plan: Activation and Telemetry Come First',
      description: 'Sourcebot is self-hosted code search. Its free plan needs activation by email and telemetry cannot be switched off by variable. Limits and setup.',
      url: 'https://www.promptquorum.com/power-local-llm/sourcebot-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers and teams evaluating self-hosted code search',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Sourcebot',
        },
        {
          '@type': 'Thing',
          name: 'Code search',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted software',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/sourcebot-review',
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
          name: 'Sourcebot Review',
          item: 'https://www.promptquorum.com/power-local-llm/sourcebot-review',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot: Gratisplan nur mit Aktivierung und Telemetrie',
    seoTitle: 'Sourcebot: Gratisplan nur mit Aktivierung und Telemetrie',
    intro: 'Sourcebot ist eine selbst gehostete Software von Taqla, Inc., die Code über viele Repositories durchsucht und Fragen dazu mit einem Sprachmodell beantwortet, das Sie selbst einrichten. Grundlage sind die [Dokumentation](https://docs.sourcebot.dev), die [Datenschutzerklärung](https://www.sourcebot.dev/privacy) und das [GitHub-Repository](https://github.com/sourcebot-dev/sourcebot), gelesen am 25. Dezember 2026; PromptQuorum hat Sourcebot weder installiert noch getestet.',
    metaDescription: 'Sourcebot ist eine selbst gehostete Codesuche. Der Gratisplan braucht Aktivierung per E-Mail, Telemetrie ist nicht per Variable abschaltbar.',
    twitterDescription: 'Selbst gehostete Codesuche mit belegten Antworten. Prüfen Sie zuerst Aktivierung, Telemetrie und die Grenze von fünf Nutzern.',
    audience: 'Entwickler und Teamleitungen, die viele Repositories auf einem eigenen Server durchsuchen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Sourcebot Test',
    targetKeywords: [
      'sourcebot test',
      'sourcebot self hosted',
      'sourcebot preise',
      'sourcebot telemetrie',
      'codesuche selbst hosten',
      'sourcebot ollama',
      'sourcebot alternative',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot ist ein selbst gehosteter Server für Codesuche mit regulären Ausdrücken, Code-Navigation und belegten Antworten über Ihre Repositories.** **Version 6 verlangt laut Upgrade-Anleitung des Anbieters auch im Gratisplan eine Aktivierung.**',
    quickAnswerTop: {
      de: {
        question: 'Verlässt mein Code den Server, wenn ich Sourcebot betreibe?',
        answer: 'Nicht in Richtung Anbieter, so die Datenschutzerklärung: Code, Suchanfragen und KI-Eingaben bleiben in Ihrer Installation; Nutzungsereignisse, eine tägliche Statusmeldung und die Registrierungs-E-Mail gehen an Sourcebot. Ein angebundenes Sprachmodell erhält, was Sie es fragen; mit einem Cloud-Modell ändert sich das Bild.',
        bullets: [
          'Basic-Plan: kostenlos, bis zu fünf Nutzer.',
          'Betrieb mit Docker Compose oder Helm-Chart.',
          'Eigene Modelle werden als „Custom“-Anbieter eingetragen.',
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
        label: 'Bevor Sie Sourcebot installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Sourcebot?',
        anchor: 'what-is-sourcebot',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Dokumentation nennt',
        anchor: 'key-features',
      },
      {
        label: 'Konkurrenten und Alternativen',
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
            text: 'Sourcebot indiziert Ihre Git-Repositories auf einem eigenen Server, damit ein ganzes Team sie im Browser durchsuchen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist eine Suchmaschine für den eigenen Code, mit optionalem Chat, der auf die verwendeten Zeilen verweist.',
          },
        ],
        items: [
          'Version 6.2.0 vom 23. Dezember 2026 ist die neueste Veröffentlichung, die wir gefunden haben.',
          'Anbieter: Taqla, Inc., nach eigenen Angaben in den USA ansässig.',
          'Die Software steht unter einem proprietären Lizenzvertrag.',
          'Die Preisseite nennt Pro mit 20 US-Dollar pro Nutzer und Monat.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Anbieterdokumente und das Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Sourcebot nicht installiert oder ausgeführt; dies ist weder ein Sicherheitsaudit noch eine Rechtsberatung.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Sourcebot installieren',
        content: '**Lesen Sie vor der Installation Lizenz und Datenschutz: Der Gratisplan ist kein Offline-Betrieb ohne Kontakt zum Anbieter.**',
        items: [
          'Aktivierung: Laut [Upgrade-Anleitung](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) geben Sie eine E-Mail-Adresse an und erhalten einen Code; ohne gültige Lizenz sind Suche, Chat, API und MCP gesperrt.',
          'Telemetrie: Laut [Datenschutzerklärung](https://www.sourcebot.dev/privacy) enthalten Produkttelemetrie und ein täglicher Service-Ping den Hostnamen des Servers, und keine Umgebungsvariable schaltet sie ab.',
          'Ausfallregel: Die Datenschutzerklärung sagt, das Blockieren des Pings beeinträchtige den Gratisplan nicht; die [Upgrade-Anleitung](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) nennt nach sieben Tagen ohne Lizenzserver einen eingeschränkten Modus. Fragen Sie den Anbieter, bevor Sie sich auf eine der Aussagen verlassen; laut Dokumentation kann ein Offline-Lizenzschlüssel angefragt werden.',
          'Netzwerk: Die [Compose-Datei](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml) veröffentlicht Port 3000 auf allen Schnittstellen und hat als Standard Platzhalter-Geheimnisse mit dem Vermerk CHANGEME. Prüfen Sie, ob Ihre Einrichtung sie ersetzt hat, und beschränken Sie den Zugriff.',
          'Quellcode: Das von uns gelesene öffentliche Repository enthält Changelog, Deployment-Dateien und Schemas, aber keinen Anwendungsquellcode. Nach unserem Verständnis gilt die dortige MIT-Datei für die Dateien dieses Repositories, während das Produkt unter den [Lizenzvertrag](https://www.sourcebot.dev/terms) fällt.',
          'Wann eine Alternative besser passt: Wer nur ein Repository an ein Modell übergeben will, braucht mit einem Packwerkzeug keinen Server.',
        ],
        note: 'Was diese Seite über die Anbieterseiten hinaus bietet: die Aussagen zu Aktivierung, Telemetrie und Offline-Verhalten nebeneinander.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'Was ist Sourcebot?',
        content: [
          '**Sourcebot indiziert Repositories aus GitHub, GitLab, Bitbucket, Azure DevOps, Gitea, Gerrit oder lokalen Git-Ordnern.** Die Suche nutzt die Engine Zoekt; die Code-Navigation springt zwischen Definitionen und Verweisen.',
          'Ask Sourcebot und das erzeugte Wiki benötigen ein Sprachmodell, das Sie [selbst einrichten](https://docs.sourcebot.dev/docs/configuration/language-model-providers): einen gehosteten Dienst mit eigenem Schlüssel oder einen eigenen Server wie Ollama oder vLLM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Sie brauchen einen Rechner mit Docker; eine Desktop-App gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'So erhalten Sie es': '[Anleitung](https://docs.sourcebot.dev/docs/deployment/docker-compose): npx setup-sourcebot, dann docker compose up',
          },
          {
            Option: 'Kubernetes',
            'So erhalten Sie es': 'Helm-Chart des Anbieters',
          },
          {
            Option: 'Hardware',
            'So erhalten Sie es': 'Mindestens 4 GB RAM; Speicher etwa 2–3-mal Quellcodegröße',
          },
          {
            Option: 'Basic-Plan',
            'So erhalten Sie es': 'Kostenlos, bis fünf Nutzer ([Preise](https://www.sourcebot.dev/pricing))',
          },
          {
            Option: 'Pro-Plan',
            'So erhalten Sie es': '20 US-Dollar pro Nutzer und Monat, 14 Tage Test',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: 'Rechtesynchronisierung und Analysen sind kostenpflichtig. Preise in US-Dollar; die Preise in Deutschland können abweichen. Stand 25. Dezember 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Dokumentation nennt',
        content: [
          '**Diese Punkte stammen aus der Dokumentation des Anbieters; keiner wurde getestet.**',
        ],
        items: [
          '**Regex-Suche** über alle verbundenen Repositories.',
          '**Code-Navigation** mit Sprung zur Definition und Verweissuche.',
          '**Ask Sourcebot.** Antworten mit Belegen direkt im Text.',
          '**MCP-Server und REST-API**, im Basic-Plan auf 10.000 Anfragen pro Nutzer und Tag begrenzt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Repomix](/de/power-local-llm/repomix-review)',
            Plattformen: 'Mac, Windows, Linux, web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Packt ein Repository in eine Datei; kein Server',
          },
          {
            App: '[CocoIndex](/de/power-local-llm/cocoindex-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Apache-2.0-Kern, Bezahlversion',
            'Wichtigster Unterschied': 'Framework für eigene Indexierung',
          },
          {
            App: '[Sourcegraph Cody](/de/power-local-llm/sourcegraph-cody-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Nur Enterprise',
            'Wichtigster Unterschied': 'Ende zum 31. Januar 2027 angekündigt',
          },
        ],
        note: 'Prüfen Sie die aktuellen Bedingungen auf der jeweiligen Projektseite; kein Werkzeug wurde gegen Sourcebot getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich Sourcebot mit einem lokalen Modell nutzen?',
            a: 'Ja, laut Dokumentation tragen Sie Ollama, vLLM oder LiteLLM als „Custom“-Anbieter ein. Die Suche selbst braucht kein Modell.',
          },
          {
            q: 'Kann man ohne Anmeldung stöbern?',
            a: 'Nicht mehr. Laut Upgrade-Anleitung wurde der anonyme Zugriff in Version 6 entfernt.',
          },
          {
            q: 'Was gilt bei mehr als fünf Nutzern im Basic-Plan?',
            a: 'Laut Anleitung bleibt die Installation eingeschränkt, bis höchstens fünf Nutzer aktiv sind; automatisch wird niemand entfernt.',
          },
          {
            q: 'Gibt es eine gehostete Version?',
            a: 'Die Datenschutzerklärung beschreibt einen Cloud-Dienst unter app.sourcebot.dev, bei dem der Anbieter Anfragen und KI-Eingaben verarbeitet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Sourcebot passt zu Teams, die eine gemeinsame Codesuche auf eigenem Server wollen und eine Anbieterbindung akzeptieren: Aktivierung, Nutzungsmeldungen und eine proprietäre Lizenz. Wer keinerlei Kontakt zum Hersteller möchte, sollte sich anderweitig umsehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dokumentation](https://docs.sourcebot.dev) — Funktionen und Betrieb.',
          '[Upgrade-Anleitung v5 auf v6](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — Aktivierung, Grenzen, eingeschränkter Modus.',
          '[Datenschutzerklärung](https://www.sourcebot.dev/privacy) — Telemetrie und Service-Ping.',
          '[Lizenzvertrag](https://www.sourcebot.dev/terms) — Nutzungsbedingungen.',
          '[Preise](https://www.sourcebot.dev/pricing) — Pläne.',
          '[GitHub-Repository](https://github.com/sourcebot-dev/sourcebot) — Releases und Compose-Datei.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Repomix im Test](/de/power-local-llm/repomix-review) — Repository in eine Datei packen.',
          '[CocoIndex im Test](/de/power-local-llm/cocoindex-review) — Framework für inkrementelle Indexierung.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot gratis: activación y telemetría obligatorias',
    seoTitle: 'Sourcebot gratis: activación y telemetría obligatorias',
    intro: 'Sourcebot es un software autoalojado de Taqla, Inc. que busca código en muchos repositorios y responde preguntas con un modelo de lenguaje que tú configuras. Esta reseña se basa en la [documentación](https://docs.sourcebot.dev), la [política de privacidad](https://www.sourcebot.dev/privacy) y el [repositorio de GitHub](https://github.com/sourcebot-dev/sourcebot), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Sourcebot.',
    metaDescription: 'Sourcebot es búsqueda de código autoalojada. El plan gratis exige activación por correo y la telemetría no se apaga con variables. Límites y requisitos.',
    twitterDescription: 'Búsqueda de código autoalojada con respuestas citadas. Revisa antes la activación, la telemetría y el límite de cinco usuarios.',
    audience: 'Desarrolladores y responsables de equipo que quieren buscar en muchos repositorios desde su propio servidor.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Sourcebot',
    targetKeywords: [
      'sourcebot reseña',
      'sourcebot self hosted',
      'sourcebot precio',
      'sourcebot telemetría',
      'búsqueda de código autoalojada',
      'sourcebot ollama',
      'alternativa a sourcebot',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot es un servidor autoalojado de búsqueda de código: expresiones regulares, navegación y respuestas citadas sobre tus repositorios.** **Según la guía de actualización del proveedor, la versión 6 exige activación incluso en el plan gratuito.**',
    quickAnswerTop: {
      es: {
        question: '¿Sale mi código de mi servidor al usar Sourcebot?',
        answer: 'No hacia el proveedor, según la política de privacidad: el código, las consultas y las entradas de IA se quedan en tu instalación; los eventos de uso, un informe diario de estado y el correo de registro van a Sourcebot. Un modelo conectado recibe lo que le preguntas, así que un modelo en la nube cambia la situación.',
        bullets: [
          'Plan Basic: gratis, hasta cinco usuarios.',
          'Funciona con Docker Compose o un chart de Helm.',
          'Los modelos propios se añaden como proveedor «Custom».',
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
        label: 'Antes de instalar Sourcebot',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Sourcebot?',
        anchor: 'what-is-sourcebot',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Lo que recoge la documentación',
        anchor: 'key-features',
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
            text: 'Sourcebot indexa tus repositorios Git en un servidor tuyo para que todo el equipo los busque desde el navegador.',
          },
          {
            type: 'plain-terms',
            text: 'Es un buscador para tu propio código, con un chat opcional que señala las líneas que usó.',
          },
        ],
        items: [
          'La versión 6.2.0 del 23 de diciembre de 2026 es la última que encontramos.',
          'Proveedor: Taqla, Inc., que declara estar en Estados Unidos.',
          'El software se rige por un contrato de licencia propietario.',
          'La página de precios fija Pro en 20 dólares por usuario al mes.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en documentos del proveedor y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Sourcebot; no es una auditoría de seguridad ni asesoramiento legal.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Sourcebot',
        content: '**Lee la licencia y la privacidad antes de desplegarlo: el plan gratuito no es un modo sin conexión con el proveedor.**',
        items: [
          'Activación: la [guía de actualización](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) indica que introduces un correo para recibir un código, y sin licencia válida se bloquean la búsqueda, el chat, la API y MCP.',
          'Telemetría: según la [política de privacidad](https://www.sourcebot.dev/privacy), la telemetría del producto y un ping diario incluyen el nombre del servidor, y ninguna variable de entorno los apaga.',
          'Regla sin conexión: la política dice que bloquear el ping no afecta al plan gratuito, mientras la [guía](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) indica que siete días sin el servidor de licencias llevan al modo restringido. Pregunta al proveedor antes de fiarte de una u otra; según la documentación, se puede solicitar una clave de licencia sin conexión.',
          'Red: el [archivo Compose](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml) publica el puerto 3000 en todas las interfaces y tiene por defecto secretos de ejemplo marcados CHANGEME. Comprueba que tu instalación los haya sustituido y limita el acceso.',
          'Código fuente: el repositorio público que leímos contiene el registro de cambios, archivos de despliegue y esquemas, pero no el código de la aplicación. A nuestro entender, su archivo MIT cubre los archivos de ese repositorio, mientras que el producto se rige por el [contrato de licencia](https://www.sourcebot.dev/terms).',
          'Cuándo conviene otra opción: si solo quieres pasar un repositorio a un modelo, una herramienta de empaquetado no necesita servidor.',
        ],
        note: 'Lo que añade esta página a las del proveedor: las afirmaciones sobre activación, telemetría y uso sin conexión, juntas.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: '¿Qué es Sourcebot?',
        content: [
          '**Sourcebot indexa repositorios de GitHub, GitLab, Bitbucket, Azure DevOps, Gitea, Gerrit o carpetas Git locales.** La búsqueda usa el motor Zoekt; la navegación salta entre definiciones y referencias.',
          'Ask Sourcebot y su wiki generada necesitan un modelo que [configuras tú](https://docs.sourcebot.dev/docs/configuration/language-model-providers): un servicio alojado con tu clave o un servidor propio como Ollama o vLLM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Necesitas un equipo con Docker; no hay aplicación de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Docker Compose',
            'Cómo obtenerlo': '[Guía](https://docs.sourcebot.dev/docs/deployment/docker-compose): npx setup-sourcebot y docker compose up',
          },
          {
            'Opción': 'Kubernetes',
            'Cómo obtenerlo': 'Chart de Helm del proveedor',
          },
          {
            'Opción': 'Hardware',
            'Cómo obtenerlo': 'Al menos 4 GB de RAM; disco 2–3 veces el código',
          },
          {
            'Opción': 'Plan Basic',
            'Cómo obtenerlo': 'Gratis, hasta cinco usuarios ([precios](https://www.sourcebot.dev/pricing))',
          },
          {
            'Opción': 'Plan Pro',
            'Cómo obtenerlo': '20 USD por usuario al mes, 14 días de prueba',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: 'La sincronización de permisos y las analíticas son de pago. Los precios en tu país pueden variar según impuestos locales. Leídos el 25 de diciembre de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Lo que recoge la documentación',
        content: [
          '**Estos puntos vienen de la documentación del proveedor; ninguno se ha probado.**',
        ],
        items: [
          '**Búsqueda con regex** en todos los repositorios conectados.',
          '**Navegación de código** para ir a la definición y ver referencias.',
          '**Ask Sourcebot.** Respuestas con citas al código.',
          '**Servidor MCP y API REST**, limitados a 10.000 peticiones por usuario y día en Basic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Repomix](/es/power-local-llm/repomix-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Empaqueta un repositorio en un archivo; sin servidor',
          },
          {
            App: '[CocoIndex](/es/power-local-llm/cocoindex-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Núcleo Apache-2.0, edición de pago',
            'Diferencia principal': 'Framework para crear tu indexación',
          },
          {
            App: '[Sourcegraph Cody](/es/power-local-llm/sourcegraph-cody-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Solo Enterprise',
            'Diferencia principal': 'Fin anunciado para el 31 de enero de 2027',
          },
        ],
        note: 'Consulta las condiciones actuales en la página de cada proyecto; ninguno se probó frente a Sourcebot.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Sourcebot con un modelo local?',
            a: 'Sí, según la documentación añades Ollama, vLLM o LiteLLM como proveedor «Custom». La búsqueda no necesita modelo.',
          },
          {
            q: '¿Se puede navegar sin iniciar sesión?',
            a: 'Ya no. La guía indica que el acceso anónimo se eliminó en la versión 6.',
          },
          {
            q: '¿Qué pasa con más de cinco usuarios en Basic?',
            a: 'La guía dice que la instalación queda restringida hasta que haya cinco o menos activos; no se elimina a nadie automáticamente.',
          },
          {
            q: '¿Hay versión alojada?',
            a: 'La política de privacidad describe un servicio en la nube en app.sourcebot.dev, donde el proveedor procesa consultas y entradas de IA.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Sourcebot encaja con un equipo que quiere búsqueda de código compartida en su servidor y acepta la relación con el proveedor: activación, informes de uso y licencia propietaria. Si necesitas una herramienta sin contacto con su creador, busca otra.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación](https://docs.sourcebot.dev) — funciones y despliegue.',
          '[Guía de v5 a v6](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — activación, límites, modo restringido.',
          '[Política de privacidad](https://www.sourcebot.dev/privacy) — telemetría y ping.',
          '[Contrato de licencia](https://www.sourcebot.dev/terms) — condiciones de uso.',
          '[Precios](https://www.sourcebot.dev/pricing) — planes.',
          '[Repositorio de GitHub](https://github.com/sourcebot-dev/sourcebot) — versiones y archivo Compose.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Repomix](/es/power-local-llm/repomix-review) — empaquetar un repositorio en un archivo.',
          '[Reseña de CocoIndex](/es/power-local-llm/cocoindex-review) — framework de indexación incremental.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot gratuit : activation et télémétrie imposées',
    seoTitle: 'Sourcebot gratuit : activation et télémétrie imposées',
    intro: 'Sourcebot est un logiciel auto-hébergé de Taqla, Inc. qui cherche dans le code de nombreux dépôts et répond aux questions avec un modèle de langage que vous configurez. Cette fiche s’appuie sur la [documentation](https://docs.sourcebot.dev), la [politique de confidentialité](https://www.sourcebot.dev/privacy) et le [dépôt GitHub](https://github.com/sourcebot-dev/sourcebot), lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Sourcebot.',
    metaDescription: 'Sourcebot est une recherche de code auto-hébergée. L’offre gratuite exige une activation par e-mail et la télémétrie ne se coupe pas. Limites.',
    twitterDescription: 'Recherche de code auto-hébergée avec réponses citées. Vérifiez d’abord l’activation, la télémétrie et la limite de cinq utilisateurs.',
    audience: 'Développeurs et responsables d’équipe qui veulent chercher dans de nombreux dépôts depuis leur propre serveur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Sourcebot',
    targetKeywords: [
      'avis sourcebot',
      'sourcebot auto-hébergé',
      'sourcebot prix',
      'sourcebot télémétrie',
      'recherche de code auto-hébergée',
      'sourcebot ollama',
      'alternative à sourcebot',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot est un serveur de recherche de code auto-hébergé : expressions régulières, navigation et réponses citées sur vos dépôts.** **Selon le guide de mise à niveau de l’éditeur, la version 6 exige une activation même dans l’offre gratuite.**',
    quickAnswerTop: {
      fr: {
        question: 'Mon code quitte-t-il mon serveur avec Sourcebot ?',
        answer: 'Pas vers l’éditeur, selon la politique de confidentialité : le code, les requêtes et les entrées IA restent dans votre installation ; les événements d’usage, un rapport quotidien et l’e-mail d’inscription partent chez Sourcebot. Un modèle connecté reçoit ce que vous lui demandez ; avec un modèle dans le cloud, la situation change.',
        bullets: [
          'Offre Basic : gratuite, jusqu’à cinq utilisateurs.',
          'Fonctionne avec Docker Compose ou un chart Helm.',
          'Vos modèles s’ajoutent comme fournisseur « Custom ».',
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
        label: 'Avant d’installer Sourcebot',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Sourcebot ?',
        anchor: 'what-is-sourcebot',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que cite la documentation',
        anchor: 'key-features',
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
            text: 'Sourcebot indexe vos dépôts Git sur un serveur à vous pour que toute l’équipe les explore dans le navigateur.',
          },
          {
            type: 'plain-terms',
            text: 'C’est un moteur de recherche pour votre propre code, avec un chat facultatif qui indique les lignes utilisées.',
          },
        ],
        items: [
          'La version 6.2.0 du 23 décembre 2026 est la dernière trouvée.',
          'Éditeur : Taqla, Inc., qui se dit basé aux États-Unis.',
          'Le logiciel relève d’un contrat de licence propriétaire.',
          'La page des tarifs affiche Pro à 20 dollars US par utilisateur et par mois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après les documents de l’éditeur et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté Sourcebot ; ce n’est ni un audit de sécurité ni un conseil juridique.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Sourcebot',
        content: '**Lisez la licence et la confidentialité avant de déployer : l’offre gratuite n’est pas un mode hors ligne sans lien avec l’éditeur.**',
        items: [
          'Activation : le [guide de mise à niveau](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) indique qu’un e-mail est requis pour recevoir un code ; sans licence valide, la recherche, le chat, l’API et MCP sont bloqués.',
          'Télémétrie : selon la [politique de confidentialité](https://www.sourcebot.dev/privacy), la télémétrie produit et un ping quotidien transmettent le nom du serveur, et aucune variable d’environnement ne les désactive.',
          'Règle hors ligne : la politique affirme que bloquer le ping n’affecte pas l’offre gratuite, alors que le [guide](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) prévoit un mode restreint après sept jours sans serveur de licences. Interrogez l’éditeur avant de vous fier à l’une ou l’autre ; selon la documentation, une clé de licence hors ligne peut être demandée.',
          'Réseau : le [fichier Compose](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml) publie le port 3000 sur toutes les interfaces et prévoit par défaut des secrets d’exemple marqués CHANGEME. Vérifiez que votre installation les a remplacés et restreignez l’accès.',
          'Code source : le dépôt public que nous avons lu contient le journal des modifications, des fichiers de déploiement et des schémas, mais pas le code de l’application. À notre lecture, son fichier MIT couvre les fichiers de ce dépôt, tandis que le produit relève du [contrat de licence](https://www.sourcebot.dev/terms).',
          'Quand une autre solution convient mieux : pour confier un seul dépôt à un modèle, un outil d’empaquetage se passe de serveur.',
        ],
        note: 'Ce que cette page ajoute à celles de l’éditeur : les affirmations sur l’activation, la télémétrie et le hors ligne, réunies.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'Qu’est-ce que Sourcebot ?',
        content: [
          '**Sourcebot indexe des dépôts GitHub, GitLab, Bitbucket, Azure DevOps, Gitea, Gerrit ou des dossiers Git locaux.** La recherche utilise le moteur Zoekt ; la navigation saute entre définitions et références.',
          'Ask Sourcebot et son wiki généré exigent un modèle que vous [configurez vous-même](https://docs.sourcebot.dev/docs/configuration/language-model-providers) : un service hébergé avec votre clé ou un serveur à vous comme Ollama ou vLLM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Il faut une machine avec Docker ; il n’existe pas d’application de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'Comment l’obtenir': '[Guide](https://docs.sourcebot.dev/docs/deployment/docker-compose) : npx setup-sourcebot puis docker compose up',
          },
          {
            Option: 'Kubernetes',
            'Comment l’obtenir': 'Chart Helm de l’éditeur',
          },
          {
            Option: 'Matériel',
            'Comment l’obtenir': 'Au moins 4 Go de RAM ; disque 2 à 3 fois le code',
          },
          {
            Option: 'Offre Basic',
            'Comment l’obtenir': 'Gratuite, cinq utilisateurs max ([tarifs](https://www.sourcebot.dev/pricing))',
          },
          {
            Option: 'Offre Pro',
            'Comment l’obtenir': '20 $ par utilisateur et par mois, essai de 14 jours',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: 'La synchronisation des droits et les statistiques sont payantes. Prix en dollars US ; les prix en France peuvent varier. Relevés le 25 décembre 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que cite la documentation',
        content: [
          '**Ces points viennent de la documentation de l’éditeur ; aucun n’a été testé.**',
        ],
        items: [
          '**Recherche regex** dans tous les dépôts connectés.',
          '**Navigation dans le code** : aller à la définition, voir les références.',
          '**Ask Sourcebot.** Réponses avec citations du code.',
          '**Serveur MCP et API REST**, limités à 10 000 requêtes par utilisateur et par jour en Basic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Repomix](/fr/power-local-llm/repomix-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Regroupe un dépôt en un fichier ; sans serveur',
          },
          {
            Application: '[CocoIndex](/fr/power-local-llm/cocoindex-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Cœur Apache-2.0, édition payante',
            'Différence principale': 'Framework pour votre propre indexation',
          },
          {
            Application: '[Sourcegraph Cody](/fr/power-local-llm/sourcegraph-cody-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Entreprise uniquement',
            'Différence principale': 'Fin annoncée au 31 janvier 2027',
          },
        ],
        note: 'Vérifiez les conditions actuelles sur la page de chaque projet ; aucun n’a été testé face à Sourcebot.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser Sourcebot avec un modèle local ?',
            a: 'Oui, la documentation indique d’ajouter Ollama, vLLM ou LiteLLM comme fournisseur « Custom ». La recherche elle-même n’a pas besoin de modèle.',
          },
          {
            q: 'Peut-on naviguer sans se connecter ?',
            a: 'Plus maintenant. Selon le guide, l’accès anonyme a été supprimé en version 6.',
          },
          {
            q: 'Que se passe-t-il au-delà de cinq utilisateurs en Basic ?',
            a: 'Le guide indique que l’installation reste restreinte tant que plus de cinq utilisateurs sont actifs ; personne n’est retiré automatiquement.',
          },
          {
            q: 'Existe-t-il une version hébergée ?',
            a: 'La politique de confidentialité décrit un service cloud sur app.sourcebot.dev, où l’éditeur traite les requêtes et les entrées IA.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Sourcebot convient à une équipe qui veut une recherche de code partagée sur son serveur et accepte le lien avec l’éditeur : activation, remontées d’usage et licence propriétaire. Si vous exigez un outil sans aucun contact avec son auteur, cherchez ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation](https://docs.sourcebot.dev) — fonctions et déploiement.',
          '[Guide v5 vers v6](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — activation, limites, mode restreint.',
          '[Politique de confidentialité](https://www.sourcebot.dev/privacy) — télémétrie et ping.',
          '[Contrat de licence](https://www.sourcebot.dev/terms) — conditions d’utilisation.',
          '[Tarifs](https://www.sourcebot.dev/pricing) — offres.',
          '[Dépôt GitHub](https://github.com/sourcebot-dev/sourcebot) — versions et fichier Compose.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Repomix](/fr/power-local-llm/repomix-review) — un dépôt réuni en un fichier.',
          '[Avis CocoIndex](/fr/power-local-llm/cocoindex-review) — framework d’indexation incrémentale.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot無料版は要アクティベーションとテレメトリ',
    seoTitle: 'Sourcebot無料版は要アクティベーションとテレメトリ',
    intro: 'SourcebotはTaqla, Inc.のセルフホスト型ソフトウェアです。多数のリポジトリのコードを検索し、自分で設定した言語モデルで質問に答えます。この記事は[ドキュメント](https://docs.sourcebot.dev)、[プライバシーポリシー](https://www.sourcebot.dev/privacy)、[GitHubリポジトリ](https://github.com/sourcebot-dev/sourcebot)を2026年12月25日に読んでまとめたもので、PromptQuorumはSourcebotをインストールもテストもしていません。',
    metaDescription: 'Sourcebotはセルフホスト型コード検索です。無料版でもメールによる有効化が必要で、テレメトリは環境変数で停止できません。制限と導入方法。',
    twitterDescription: '出典付き回答ができるセルフホスト型コード検索。まず有効化、テレメトリ、無料版の5人制限を確認してください。',
    audience: '自社サーバーで複数リポジトリを横断検索したい開発者とチームリーダー。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Sourcebot レビュー',
    targetKeywords: [
      'sourcebot レビュー',
      'sourcebot セルフホスト',
      'sourcebot 料金',
      'sourcebot テレメトリ',
      'コード検索 セルフホスト',
      'sourcebot ollama',
      'sourcebot 代替',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebotは、正規表現検索、コードナビゲーション、出典付き回答を備えたセルフホスト型のコード検索サーバーです。** **提供元のアップグレードガイドによると、バージョン6は無料版でも有効化が必須です。**',
    quickAnswerTop: {
      ja: {
        question: 'Sourcebotを使うとコードはサーバーの外に出ますか？',
        answer: 'プライバシーポリシーによれば提供元には送られません。コード、検索語、AIへの入力は導入環境内に残り、利用イベント、日次の状態報告、登録用メールアドレスはSourcebotに送られます。接続した言語モデルには質問内容が届くため、クラウドモデルを使う場合は事情が変わります。',
        bullets: [
          'Basicプランは無料で5人まで。',
          'Docker ComposeまたはHelmチャートで動作。',
          '自前のモデルは「Custom」プロバイダーとして登録。',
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
        label: 'Sourcebotをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Sourcebotとは',
        anchor: 'what-is-sourcebot',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ドキュメントに記載の機能',
        anchor: 'key-features',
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
            text: 'Sourcebotは自分のサーバーでGitリポジトリを索引化し、チーム全員がブラウザから検索できるようにします。',
          },
          {
            type: 'plain-terms',
            text: '自分たちのコード専用の検索エンジンで、参照した行を示すチャット機能も任意で使えます。',
          },
        ],
        items: [
          '確認できた最新版は2026年12月23日の6.2.0です。',
          '提供元のTaqla, Inc.は米国拠点と述べています。',
          'ソフトウェアは独自のライセンス契約に基づきます。',
          '料金ページではProは1ユーザー月額20米ドルです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '提供元の文書とリポジトリを2026年12月25日に確認した内容です。PromptQuorumはSourcebotをインストールも実行もしておらず、セキュリティ監査や法律相談ではありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Sourcebotをインストールする前に',
        content: '**導入前にライセンスとプライバシーを確認してください。無料版は提供元と通信しないオフライン版ではありません。**',
        items: [
          '有効化：[アップグレードガイド](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide)によると、メールアドレスを入力してコードを受け取ります。有効なライセンスがないと検索、チャット、API、MCPが使えません。',
          'テレメトリ：[プライバシーポリシー](https://www.sourcebot.dev/privacy)によると、製品テレメトリと日次の通信にはサーバーのホスト名が含まれ、環境変数では停止できません。',
          '通信遮断時の扱い：プライバシーポリシーは通信を遮断しても無料版に影響しないと述べる一方、[ガイド](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide)はライセンスサーバーに7日間接続できないと制限モードになるとしています。どちらかを前提にする前に提供元へ確認してください。ドキュメントによると、オフライン用ライセンスキーを申請できます。',
          'ネットワーク：[Composeファイル](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml)は3000番ポートを全インターフェースに公開し、初期値はCHANGEMEと記された仮の秘密値です。設定で置き換わったか確認し、アクセスを制限してください。',
          'ソースコード：確認した公開リポジトリには変更履歴、配備用ファイル、スキーマはありますが、アプリ本体のソースはありません。当サイトの理解では、そこのMITファイルはそのリポジトリ内のファイルが対象で、製品には[ライセンス契約](https://www.sourcebot.dev/terms)が適用されます。',
          '別の手段が向く場合：1つのリポジトリをモデルに渡したいだけなら、まとめツールのほうがサーバー不要です。',
        ],
        note: 'このページは、有効化、テレメトリ、通信遮断についての提供元の記述を並べて示します。',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'Sourcebotとは',
        content: [
          '**SourcebotはGitHub、GitLab、Bitbucket、Azure DevOps、Gitea、Gerrit、ローカルGitフォルダーのリポジトリを索引化します。** 検索にはZoektを使い、定義と参照の間を移動できます。',
          'Ask Sourcebotと自動生成Wikiには、[自分で設定する](https://docs.sourcebot.dev/docs/configuration/language-model-providers)言語モデルが必要です。APIキーを使うホスト型サービスか、OllamaやvLLMなどの自前サーバーを利用します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Dockerが動くマシンが必要で、デスクトップアプリはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Docker Compose',
            '入手方法': '[手順](https://docs.sourcebot.dev/docs/deployment/docker-compose)：npx setup-sourcebot後にdocker compose up',
          },
          {
            '項目': 'Kubernetes',
            '入手方法': '提供元のHelmチャート',
          },
          {
            '項目': 'ハードウェア',
            '入手方法': 'RAM 4GB以上、ディスクはソースの2〜3倍',
          },
          {
            '項目': 'Basicプラン',
            '入手方法': '無料、5人まで（[料金](https://www.sourcebot.dev/pricing)）',
          },
          {
            '項目': 'Proプラン',
            '入手方法': '1ユーザー月額20米ドル、14日間試用',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: '権限の同期と分析は有料機能です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。2026年12月25日時点。',
      },
      features: {
        id: 'key-features',
        title: 'ドキュメントに記載の機能',
        content: [
          '**以下は提供元ドキュメントの記載で、いずれも未検証です。**',
        ],
        items: [
          '**正規表現検索**：接続した全リポジトリが対象。',
          '**コードナビゲーション**：定義へ移動、参照の一覧。',
          '**Ask Sourcebot**：コードへの引用付きで回答。',
          '**MCPサーバーとREST API**：Basicでは1ユーザー1日1万リクエストまで。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: [
          'ツール',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Repomix](/ja/power-local-llm/repomix-review)',
            '対応環境': 'Mac, Windows, Linux, web',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'リポジトリを1ファイルに。サーバー不要',
          },
          {
            'ツール': '[CocoIndex](/ja/power-local-llm/cocoindex-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格／ライセンス': 'コアはApache-2.0、有料版あり',
            '主な違い': '索引パイプラインを自作する枠組み',
          },
          {
            'ツール': '[Sourcegraph Cody](/ja/power-local-llm/sourcegraph-cody-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格／ライセンス': '法人向けのみ',
            '主な違い': '2027年1月31日の終了を発表',
          },
        ],
        note: '最新の条件は各プロジェクトのページで確認してください。Sourcebotとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルで使えますか？',
            a: 'はい。ドキュメントによるとOllama、vLLM、LiteLLMを「Custom」プロバイダーとして登録します。検索自体にモデルは不要です。',
          },
          {
            q: 'ログインせずに閲覧できますか？',
            a: 'できません。ガイドによると匿名アクセスはバージョン6で廃止されました。',
          },
          {
            q: 'Basicで利用者が5人を超えるとどうなりますか？',
            a: 'ガイドによると、有効な利用者が5人以下になるまで制限モードのままで、自動削除はされません。',
          },
          {
            q: '日本から使う場合、情報はどこで処理されますか？',
            a: 'プライバシーポリシーでは、収集情報は米国で処理されると記載されています。登録メールなどの国外移転を社内の個人情報保護ルールで確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Sourcebotは、自社サーバーで共有のコード検索を使いたく、有効化や利用報告、独自ライセンスという提供元との関係を受け入れるチームに向きます。作者と一切通信しないツールが必要なら別を探してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[ドキュメント](https://docs.sourcebot.dev) — 機能と導入。',
          '[v5からv6へのガイド](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — 有効化、上限、制限モード。',
          '[プライバシーポリシー](https://www.sourcebot.dev/privacy) — テレメトリと日次通信。',
          '[ライセンス契約](https://www.sourcebot.dev/terms) — 利用条件。',
          '[料金](https://www.sourcebot.dev/pricing) — プラン。',
          '[GitHubリポジトリ](https://github.com/sourcebot-dev/sourcebot) — リリースとComposeファイル。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Repomixレビュー](/ja/power-local-llm/repomix-review) — リポジトリを1ファイルにまとめる。',
          '[CocoIndexレビュー](/ja/power-local-llm/cocoindex-review) — 増分インデックスの枠組み。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot grátis: ativação e telemetria obrigatórias',
    seoTitle: 'Sourcebot grátis: ativação e telemetria obrigatórias',
    intro: 'O Sourcebot é um software auto-hospedado da Taqla, Inc. que pesquisa código em muitos repositórios e responde perguntas com um modelo de linguagem que você configura. Esta análise se baseia na [documentação](https://docs.sourcebot.dev), na [política de privacidade](https://www.sourcebot.dev/privacy) e no [repositório no GitHub](https://github.com/sourcebot-dev/sourcebot), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Sourcebot.',
    metaDescription: 'Sourcebot é busca de código auto-hospedada. O plano grátis exige ativação por e-mail e a telemetria não se desliga por variável. Limites e requisitos.',
    twitterDescription: 'Busca de código auto-hospedada com respostas citadas. Confira antes a ativação, a telemetria e o limite de cinco usuários.',
    audience: 'Desenvolvedores e líderes de equipe que querem pesquisar muitos repositórios no próprio servidor.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Sourcebot',
    targetKeywords: [
      'sourcebot análise',
      'sourcebot self hosted',
      'sourcebot preço',
      'sourcebot telemetria',
      'busca de código auto-hospedada',
      'sourcebot ollama',
      'alternativa ao sourcebot',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**O Sourcebot é um servidor auto-hospedado de busca de código: expressões regulares, navegação e respostas citadas nos seus repositórios.** **Segundo o guia de atualização do fornecedor, a versão 6 exige ativação até no plano grátis.**',
    quickAnswerTop: {
      pt: {
        question: 'Meu código sai do meu servidor quando uso o Sourcebot?',
        answer: 'Não para o fornecedor, segundo a política de privacidade: código, consultas e entradas de IA ficam na sua instalação; eventos de uso, um relatório diário de status e o e-mail de cadastro vão para o Sourcebot. Um modelo conectado recebe o que você pergunta, então um modelo na nuvem muda o cenário.',
        bullets: [
          'Plano Basic: grátis, até cinco usuários.',
          'Roda com Docker Compose ou chart Helm.',
          'Modelos próprios entram como provedor “Custom”.',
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
        label: 'Antes de instalar o Sourcebot',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Sourcebot?',
        anchor: 'what-is-sourcebot',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que a documentação lista',
        anchor: 'key-features',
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
            text: 'O Sourcebot indexa seus repositórios Git em um servidor seu para que a equipe toda pesquise pelo navegador.',
          },
          {
            type: 'plain-terms',
            text: 'É um buscador para o seu próprio código, com um chat opcional que aponta as linhas usadas.',
          },
        ],
        items: [
          'A versão 6.2.0, de 23 de dezembro de 2026, é a mais recente que encontramos.',
          'Fornecedor: Taqla, Inc., que declara estar nos Estados Unidos.',
          'O software segue um contrato de licença proprietário.',
          'A página de preços lista o Pro a US$ 20 por usuário por mês.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado em documentos do fornecedor e no repositório, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem executou o Sourcebot; não é auditoria de segurança nem orientação jurídica.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Sourcebot',
        content: '**Leia a licença e a privacidade antes de implantar: o plano grátis não é um modo offline sem contato com o fornecedor.**',
        items: [
          'Ativação: o [guia de atualização](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) diz que você informa um e-mail para receber um código; sem licença válida, busca, chat, API e MCP ficam bloqueados.',
          'Telemetria: segundo a [política de privacidade](https://www.sourcebot.dev/privacy), a telemetria do produto e um ping diário levam o nome do servidor, e nenhuma variável de ambiente os desliga.',
          'Regra offline: a política diz que bloquear o ping não afeta o plano grátis, enquanto o [guia](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) prevê modo restrito após sete dias sem o servidor de licenças. Pergunte ao fornecedor antes de contar com uma ou outra; segundo a documentação, é possível solicitar uma chave de licença offline.',
          'Rede: o [arquivo Compose](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml) publica a porta 3000 em todas as interfaces e tem como padrão segredos de exemplo marcados CHANGEME. Verifique se a sua instalação os substituiu e limite o acesso.',
          'Código-fonte: o repositório público que lemos contém o histórico de mudanças, arquivos de implantação e esquemas, mas não o código do aplicativo. Pelo que entendemos, o arquivo MIT ali cobre os arquivos daquele repositório, enquanto o produto segue o [contrato de licença](https://www.sourcebot.dev/terms).',
          'Quando outra opção serve melhor: se você só quer entregar um repositório a um modelo, uma ferramenta de empacotamento dispensa servidor.',
        ],
        note: 'O que esta página acrescenta às do fornecedor: as afirmações sobre ativação, telemetria e uso offline reunidas.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'O que é o Sourcebot?',
        content: [
          '**O Sourcebot indexa repositórios do GitHub, GitLab, Bitbucket, Azure DevOps, Gitea, Gerrit ou pastas Git locais.** A busca usa o motor Zoekt; a navegação salta entre definições e referências.',
          'O Ask Sourcebot e o wiki gerado precisam de um modelo que você [configura](https://docs.sourcebot.dev/docs/configuration/language-model-providers): um serviço hospedado com sua chave ou um servidor próprio como Ollama ou vLLM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Você precisa de uma máquina com Docker; não há aplicativo de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Docker Compose',
            'Como obter': '[Guia](https://docs.sourcebot.dev/docs/deployment/docker-compose): npx setup-sourcebot e docker compose up',
          },
          {
            'Opção': 'Kubernetes',
            'Como obter': 'Chart Helm do fornecedor',
          },
          {
            'Opção': 'Hardware',
            'Como obter': 'No mínimo 4 GB de RAM; disco 2–3 vezes o código',
          },
          {
            'Opção': 'Plano Basic',
            'Como obter': 'Grátis, até cinco usuários ([preços](https://www.sourcebot.dev/pricing))',
          },
          {
            'Opção': 'Plano Pro',
            'Como obter': 'US$ 20 por usuário por mês, teste de 14 dias',
          },
          {
            'Opção': 'Site',
            'Como obter': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: 'Sincronização de permissões e análises são pagas. Os preços no Brasil podem variar bastante devido a impostos de importação. Lidos em 25 de dezembro de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'O que a documentação lista',
        content: [
          '**Estes pontos vêm da documentação do fornecedor; nenhum foi testado.**',
        ],
        items: [
          '**Busca com regex** em todos os repositórios conectados.',
          '**Navegação de código** para ir à definição e ver referências.',
          '**Ask Sourcebot.** Respostas com citações do código.',
          '**Servidor MCP e API REST**, limitados a 10.000 requisições por usuário por dia no Basic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Repomix](/pt/power-local-llm/repomix-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Junta um repositório em um arquivo; sem servidor',
          },
          {
            App: '[CocoIndex](/pt/power-local-llm/cocoindex-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Núcleo Apache-2.0, edição paga',
            'Principal diferença': 'Framework para sua própria indexação',
          },
          {
            App: '[Sourcegraph Cody](/pt/power-local-llm/sourcegraph-cody-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Somente Enterprise',
            'Principal diferença': 'Fim anunciado para 31 de janeiro de 2027',
          },
        ],
        note: 'Confira os termos atuais na página de cada projeto; nenhum foi testado contra o Sourcebot.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Sourcebot com um modelo local?',
            a: 'Sim, a documentação diz para adicionar Ollama, vLLM ou LiteLLM como provedor “Custom”. A busca não precisa de modelo.',
          },
          {
            q: 'Dá para navegar sem fazer login?',
            a: 'Não mais. O guia informa que o acesso anônimo foi removido na versão 6.',
          },
          {
            q: 'O que acontece com mais de cinco usuários no Basic?',
            a: 'O guia diz que a instalação fica restrita até haver cinco ou menos ativos; ninguém é removido automaticamente.',
          },
          {
            q: 'Existe versão hospedada?',
            a: 'A política de privacidade descreve um serviço em nuvem em app.sourcebot.dev, no qual o fornecedor processa consultas e entradas de IA.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Sourcebot serve a uma equipe que quer busca de código compartilhada no próprio servidor e aceita a relação com o fornecedor: ativação, relatórios de uso e licença proprietária. Se você precisa de uma ferramenta sem contato com o criador, procure outra.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação](https://docs.sourcebot.dev) — recursos e implantação.',
          '[Guia da v5 para a v6](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — ativação, limites, modo restrito.',
          '[Política de privacidade](https://www.sourcebot.dev/privacy) — telemetria e ping.',
          '[Contrato de licença](https://www.sourcebot.dev/terms) — termos de uso.',
          '[Preços](https://www.sourcebot.dev/pricing) — planos.',
          '[Repositório no GitHub](https://github.com/sourcebot-dev/sourcebot) — versões e arquivo Compose.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Repomix](/pt/power-local-llm/repomix-review) — um repositório em um arquivo.',
          '[Análise do CocoIndex](/pt/power-local-llm/cocoindex-review) — framework de indexação incremental.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot المجاني: تفعيل وقياس استخدام إلزاميان للجميع',
    seoTitle: 'Sourcebot المجاني: تفعيل وقياس استخدام إلزاميان للجميع',
    intro: 'Sourcebot برنامج من شركة Taqla, Inc. تشغّله على خادمك، يبحث في الشيفرة عبر مستودعات كثيرة ويجيب عن الأسئلة بنموذج لغوي تضبطه بنفسك. تعتمد هذه المراجعة على [الوثائق](https://docs.sourcebot.dev) و[سياسة الخصوصية](https://www.sourcebot.dev/privacy) و[مستودع GitHub](https://github.com/sourcebot-dev/sourcebot)، وقد قُرئت في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum برنامج Sourcebot ولم يختبره.',
    metaDescription: 'Sourcebot أداة بحث في الشيفرة على خادمك. الخطة المجانية تتطلب تفعيلا بالبريد، ولا يمكن إيقاف القياس بمتغير بيئة. القيود وطريقة التثبيت.',
    twitterDescription: 'بحث في الشيفرة على خادمك مع إجابات موثقة. تحقّق أولا من التفعيل وقياس الاستخدام وحد المستخدمين الخمسة.',
    audience: 'المطورون وقادة الفرق الذين يريدون البحث في مستودعات كثيرة من خادمهم الخاص.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Sourcebot',
    targetKeywords: [
      'مراجعة sourcebot',
      'sourcebot على خادم خاص',
      'أسعار sourcebot',
      'sourcebot telemetry',
      'بحث في الشيفرة',
      'sourcebot ollama',
      'بديل sourcebot',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot خادم للبحث في الشيفرة تديره بنفسك: تعابير نمطية، وتنقل داخل الشيفرة، وإجابات موثقة عبر مستودعاتك.** **بحسب دليل الترقية لدى المورّد، يتطلب الإصدار 6 التفعيل حتى في الخطة المجانية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تغادر شيفرتي خادمي عند استخدام Sourcebot؟',
        answer: 'ليس إلى المورّد، وفق سياسة الخصوصية: تبقى الشيفرة والاستعلامات ومدخلات الذكاء الاصطناعي في تثبيتك، بينما تُرسل أحداث الاستخدام وتقرير حالة يومي وبريد التسجيل إلى Sourcebot. أما النموذج المتصل فيستقبل ما تسأله عنه، فاستخدام نموذج سحابي يغيّر الصورة.',
        bullets: [
          'خطة Basic مجانية حتى خمسة مستخدمين.',
          'يعمل عبر Docker Compose أو Helm.',
          'تُضاف النماذج المستضافة ذاتيا كمزود «Custom».',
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
        label: 'قبل تثبيت Sourcebot',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Sourcebot؟',
        anchor: 'what-is-sourcebot',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تذكره الوثائق',
        anchor: 'key-features',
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
            text: 'يفهرس Sourcebot مستودعات Git على خادم تديره ليبحث فيها الفريق كله من المتصفح.',
          },
          {
            type: 'plain-terms',
            text: 'هو محرك بحث لشيفرتك أنت، مع محادثة اختيارية تشير إلى الأسطر التي استندت إليها.',
          },
        ],
        items: [
          'أحدث إصدار وجدناه هو 6.2.0 بتاريخ 23 ديسمبر 2026.',
          'المورّد Taqla, Inc. ويذكر أنه مقيم في الولايات المتحدة.',
          'يخضع البرنامج لاتفاقية ترخيص مملوكة.',
          'صفحة الأسعار تحدد خطة Pro بمبلغ 20 دولارا أمريكيا لكل مستخدم شهريا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادا إلى وثائق المورّد والمستودع، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يشغّله، وهذا ليس تدقيقا أمنيا ولا استشارة قانونية.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Sourcebot',
        content: '**اقرأ الترخيص والخصوصية قبل النشر: الخطة المجانية ليست وضعا دون اتصال بالمورّد.**',
        items: [
          'التفعيل: يذكر [دليل الترقية](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) أنك تدخل بريدا إلكترونيا لتحصل على رمز، ومن دون ترخيص صالح يُحجب البحث والمحادثة وواجهة API وMCP.',
          'القياس: وفق [سياسة الخصوصية](https://www.sourcebot.dev/privacy) تحمل بيانات استخدام المنتج ورسالة يومية اسم الخادم، ولا يوقفها أي متغير بيئة.',
          'عند انقطاع الاتصال: تقول السياسة إن حجب الرسالة لا يؤثر في الخطة المجانية، بينما ينص [الدليل](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) على الوضع المقيد بعد سبعة أيام دون خادم التراخيص. اسأل المورّد قبل الاعتماد على أي منهما؛ وتذكر الوثائق أنه يمكن طلب مفتاح ترخيص للعمل دون اتصال.',
          'الشبكة: ينشر [ملف Compose](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml) المنفذ 3000 على جميع الواجهات وقيمه الافتراضية أسرار مؤقتة معلّمة بعبارة CHANGEME. تحقّق من أن إعدادك استبدلها وقيّد الوصول.',
          'الشيفرة المصدرية: يضم المستودع العام الذي قرأناه سجل التغييرات وملفات النشر والمخططات، لكنه لا يضم شيفرة التطبيق. وبحسب قراءتنا، يخص ملف MIT هناك ملفات ذلك المستودع، أما المنتج فتحكمه [اتفاقية الترخيص](https://www.sourcebot.dev/terms).',
          'متى يكون البديل أنسب: إن أردت تمرير مستودع واحد إلى نموذج فقط، فأداة تجميع لا تحتاج خادما.',
        ],
        note: 'ما تضيفه هذه الصفحة إلى صفحات المورّد: ما يقوله عن التفعيل والقياس والعمل دون اتصال، في مكان واحد.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'ما هو Sourcebot؟',
        content: [
          '**يفهرس Sourcebot مستودعات GitHub وGitLab وBitbucket وAzure DevOps وGitea وGerrit أو مجلدات Git المحلية.** يعتمد البحث على محرك Zoekt، ويتيح التنقل بين التعريفات والمراجع.',
          'تحتاج ميزة Ask Sourcebot والويكي المولّد إلى نموذج [تضبطه بنفسك](https://docs.sourcebot.dev/docs/configuration/language-model-providers): خدمة مستضافة بمفتاحك أو خادم تديره مثل Ollama أو vLLM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**تحتاج إلى جهاز يعمل عليه Docker، ولا يوجد تطبيق سطح مكتب.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Docker Compose',
            'كيفية الحصول عليه': '[الدليل](https://docs.sourcebot.dev/docs/deployment/docker-compose): ‏npx setup-sourcebot ثم docker compose up',
          },
          {
            'الخيار': 'Kubernetes',
            'كيفية الحصول عليه': 'مخطط Helm من المورّد',
          },
          {
            'الخيار': 'العتاد',
            'كيفية الحصول عليه': 'ذاكرة 4 غيغابايت على الأقل؛ مساحة 2–3 أضعاف الشيفرة',
          },
          {
            'الخيار': 'خطة Basic',
            'كيفية الحصول عليه': 'مجانية حتى خمسة مستخدمين ([الأسعار](https://www.sourcebot.dev/pricing))',
          },
          {
            'الخيار': 'خطة Pro',
            'كيفية الحصول عليه': '20 دولارا للمستخدم شهريا، تجربة 14 يوما',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            'الخيار': 'الخصوصية',
            'كيفية الحصول عليه': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: 'مزامنة الصلاحيات والتحليلات ميزات مدفوعة. قُرئت الأسعار في 25 ديسمبر 2026.',
      },
      features: {
        id: 'key-features',
        title: 'ما تذكره الوثائق',
        content: [
          '**هذه النقاط من وثائق المورّد ولم يُختبر أي منها.**',
        ],
        items: [
          '**بحث بالتعابير النمطية** في جميع المستودعات المتصلة.',
          '**تنقل داخل الشيفرة** إلى التعريف والمراجع.',
          '**Ask Sourcebot:** إجابات مع استشهادات من الشيفرة.',
          '**خادم MCP وواجهة REST** بحد 10,000 طلب لكل مستخدم يوميا في Basic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'الأداة': '[Repomix](/ar/power-local-llm/repomix-review)',
            'المنصات': 'Mac, Windows, Linux, web',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأبرز': 'يجمع المستودع في ملف واحد بلا خادم',
          },
          {
            'الأداة': '[CocoIndex](/ar/power-local-llm/cocoindex-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'نواة Apache-2.0 مع نسخة مدفوعة',
            'الفرق الأبرز': 'إطار لبناء الفهرسة بنفسك',
          },
          {
            'الأداة': '[Sourcegraph Cody](/ar/power-local-llm/sourcegraph-cody-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'للمؤسسات فقط',
            'الفرق الأبرز': 'أُعلن إنهاؤه في 31 يناير 2027',
          },
        ],
        note: 'راجع الشروط الحالية في صفحة كل مشروع؛ لم يُختبر أي منها مقابل Sourcebot.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام Sourcebot مع نموذج محلي؟',
            a: 'نعم، تقول الوثائق إنك تضيف Ollama أو vLLM أو LiteLLM كمزود «Custom». والبحث نفسه لا يحتاج إلى نموذج.',
          },
          {
            q: 'هل يمكن التصفح دون تسجيل الدخول؟',
            a: 'لم يعد ذلك ممكنا. يذكر الدليل أن الوصول المجهول أُزيل في الإصدار 6.',
          },
          {
            q: 'ماذا يحدث مع أكثر من خمسة مستخدمين في Basic؟',
            a: 'يبقى التثبيت مقيدا بحسب الدليل حتى يصبح عدد النشطين خمسة أو أقل، ولا يُحذف أحد تلقائيا.',
          },
          {
            q: 'هل توجد نسخة مستضافة؟',
            a: 'تصف سياسة الخصوصية خدمة سحابية على app.sourcebot.dev يعالج فيها المورّد الاستعلامات ومدخلات الذكاء الاصطناعي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Sourcebot فريقا يريد بحثا مشتركا في الشيفرة على خادمه ويقبل العلاقة مع المورّد: التفعيل وتقارير الاستخدام وترخيصا مملوكا. وإن كنت تحتاج أداة لا تتصل بصانعها إطلاقا فابحث عن غيرها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الوثائق](https://docs.sourcebot.dev) — الميزات والنشر.',
          '[دليل الترقية من v5 إلى v6](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — التفعيل والحدود والوضع المقيد.',
          '[سياسة الخصوصية](https://www.sourcebot.dev/privacy) — القياس والرسالة اليومية.',
          '[اتفاقية الترخيص](https://www.sourcebot.dev/terms) — شروط الاستخدام.',
          '[الأسعار](https://www.sourcebot.dev/pricing) — الخطط.',
          '[مستودع GitHub](https://github.com/sourcebot-dev/sourcebot) — الإصدارات وملف Compose.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Repomix](/ar/power-local-llm/repomix-review) — تجميع المستودع في ملف واحد.',
          '[مراجعة CocoIndex](/ar/power-local-llm/cocoindex-review) — إطار للفهرسة التزايدية.',
          '[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot 免费版：必须激活且无法关闭遥测',
    seoTitle: 'Sourcebot 免费版：必须激活且无法关闭遥测',
    intro: 'Sourcebot 是 Taqla, Inc. 的自托管软件，可跨多个仓库搜索代码，并用你自己配置的语言模型回答问题。本文依据其[文档](https://docs.sourcebot.dev)、[隐私政策](https://www.sourcebot.dev/privacy)和 [GitHub 仓库](https://github.com/sourcebot-dev/sourcebot)撰写，阅读日期为 2026年12月25日；PromptQuorum 未安装或测试过 Sourcebot。',
    metaDescription: 'Sourcebot 是自托管代码搜索工具。免费版也需用邮箱激活，遥测与每日上报无法通过环境变量关闭。本文说明版本限制、部署方式、数据处理、用户数上限与可选的替代工具，供部署前参考。',
    twitterDescription: '带引用回答的自托管代码搜索。部署前先确认激活要求、遥测和免费版五人上限。',
    audience: '希望在自己的服务器上跨仓库搜索代码的开发者和团队负责人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Sourcebot 评测',
    targetKeywords: [
      'sourcebot 评测',
      'sourcebot 自托管',
      'sourcebot 价格',
      'sourcebot 遥测',
      '自托管代码搜索',
      'sourcebot ollama',
      'sourcebot 替代',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot 是自托管代码搜索服务器，提供正则搜索、代码导航和附带引用的回答。** **厂商的升级指南指出，第 6 版即使是免费版也必须激活。**',
    quickAnswerTop: {
      zh: {
        question: '使用 Sourcebot 时，代码会离开我的服务器吗？',
        answer: '隐私政策称不会发给厂商：代码、查询和 AI 输入保留在你的部署中；使用事件、每日状态报告和注册邮箱会发送给 Sourcebot。你接入的语言模型会收到你提问的内容，因此使用云端模型时情况不同。',
        bullets: [
          'Basic 版免费，最多五名用户。',
          '通过 Docker Compose 或 Helm chart 运行。',
          '自建模型以“Custom”提供方接入。',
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
        label: '安装 Sourcebot 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Sourcebot 是什么？',
        anchor: 'what-is-sourcebot',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '文档列出的功能',
        anchor: 'key-features',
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
            text: 'Sourcebot 在你自己的服务器上为 Git 仓库建立索引，让整个团队用浏览器搜索。',
          },
          {
            type: 'plain-terms',
            text: '它是面向自家代码的搜索引擎，还可选用会标出依据代码行的聊天功能。',
          },
        ],
        items: [
          '查到的最新版本是 2026年12月23日的 6.2.0。',
          '厂商 Taqla, Inc. 称其位于美国。',
          '软件受专有许可协议约束。',
          '价格页面将 Pro 定为每用户每月 20 美元。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据厂商文档和仓库，阅读日期为 2026年12月25日。PromptQuorum 未安装或运行 Sourcebot；本文不是安全审计，也不是法律意见。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Sourcebot 之前',
        content: '**部署前请阅读许可和隐私条款：免费版并非与厂商零通信的离线版。**',
        items: [
          '激活：[升级指南](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide)称需填写邮箱获取激活码；没有有效许可时，搜索、聊天、API 和 MCP 都会被阻止。',
          '遥测：[隐私政策](https://www.sourcebot.dev/privacy)称产品遥测和每日上报会带上服务器主机名，且没有任何环境变量可以关闭。',
          '断网规则：隐私政策称屏蔽上报不影响免费版，而[指南](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide)称连续七天无法访问许可服务器会进入受限模式。在依赖任一说法前请向厂商确认；文档称可申请离线许可密钥。',
          '网络：[Compose 文件](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml)在所有网卡上开放 3000 端口，其默认值是标记为 CHANGEME 的占位密钥。请确认安装过程已替换，并限制访问。',
          '源代码：我们读到的公开仓库包含更新日志、部署文件和数据结构定义，但没有应用源码。据我们理解，其中的 MIT 文件针对该仓库内的文件，而产品受[许可协议](https://www.sourcebot.dev/terms)约束。',
          '何时选别的方案：如果只想把单个仓库交给模型，打包工具无需服务器。',
        ],
        note: '本页在厂商页面之外的价值：把激活、遥测和离线方面的说法放在一起对照。',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'Sourcebot 是什么？',
        content: [
          '**Sourcebot 可索引 GitHub、GitLab、Bitbucket、Azure DevOps、Gitea、Gerrit 或本地 Git 目录中的仓库。** 搜索使用 Zoekt 引擎，代码导航可在定义与引用间跳转。',
          'Ask Sourcebot 和自动生成的 Wiki 需要你[自行配置](https://docs.sourcebot.dev/docs/configuration/language-model-providers)语言模型：使用自己密钥的托管服务，或 Ollama、vLLM 等自建服务。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**需要一台能运行 Docker 的机器，没有桌面应用。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Docker Compose',
            '获取方式': '[部署指南](https://docs.sourcebot.dev/docs/deployment/docker-compose)：npx setup-sourcebot 后执行 docker compose up',
          },
          {
            '项目': 'Kubernetes',
            '获取方式': '厂商提供的 Helm chart',
          },
          {
            '项目': '硬件',
            '获取方式': '内存至少 4GB，磁盘约为源码的 2–3 倍',
          },
          {
            '项目': 'Basic 版',
            '获取方式': '免费，最多五人（[价格](https://www.sourcebot.dev/pricing)）',
          },
          {
            '项目': 'Pro 版',
            '获取方式': '每用户每月 20 美元，试用 14 天',
          },
          {
            '项目': '官网',
            '获取方式': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: '权限同步和分析为付费功能。价格读取于 2026年12月25日。',
      },
      features: {
        id: 'key-features',
        title: '文档列出的功能',
        content: [
          '**以下内容来自厂商文档，均未经测试。**',
        ],
        items: [
          '**正则搜索**覆盖所有已连接仓库。',
          '**代码导航**：跳转到定义、查找引用。',
          '**Ask Sourcebot**：回答附带代码引用。',
          '**MCP 服务器与 REST API**：Basic 版每用户每天限 10,000 次请求。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Repomix](/zh/power-local-llm/repomix-review)',
            '平台': 'Mac, Windows, Linux, web',
            '价格／许可证': '免费 / MIT',
            '主要区别': '把仓库打包成单个文件，无需服务器',
          },
          {
            '工具': '[CocoIndex](/zh/power-local-llm/cocoindex-review)',
            '平台': 'Mac, Windows, Linux',
            '价格／许可证': '核心 Apache-2.0，另有付费版',
            '主要区别': '用于自建索引流程的框架',
          },
          {
            '工具': '[Sourcegraph Cody](/zh/power-local-llm/sourcegraph-cody-review)',
            '平台': 'Mac, Windows, Linux',
            '价格／许可证': '仅限企业版',
            '主要区别': '已宣布 2027年1月31日停止服务',
          },
        ],
        note: '最新条款请查阅各项目页面；均未与 Sourcebot 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Sourcebot 能配合本地模型使用吗？',
            a: '可以。文档说明将 Ollama、vLLM 或 LiteLLM 添加为“Custom”提供方。搜索功能本身不需要模型。',
          },
          {
            q: '不登录可以浏览吗？',
            a: '不可以。指南称第 6 版已取消匿名访问。',
          },
          {
            q: 'Basic 版超过五名用户会怎样？',
            a: '指南称部署会保持受限，直到活跃用户不超过五人；不会自动删除任何人。',
          },
          {
            q: '有托管版本吗？',
            a: '隐私政策描述了 app.sourcebot.dev 的云端部署，查询和 AI 输入由厂商处理。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Sourcebot 适合想在自家服务器上共享代码搜索、并接受激活、使用上报和专有许可的团队。如果你需要与开发方毫无通信的工具，请另作选择。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[文档](https://docs.sourcebot.dev) — 功能与部署。',
          '[v5 升级到 v6 指南](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — 激活、上限、受限模式。',
          '[隐私政策](https://www.sourcebot.dev/privacy) — 遥测与每日上报。',
          '[许可协议](https://www.sourcebot.dev/terms) — 使用条款。',
          '[价格](https://www.sourcebot.dev/pricing) — 套餐。',
          '[GitHub 仓库](https://github.com/sourcebot-dev/sourcebot) — 版本发布与 Compose 文件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Repomix 评测](/zh/power-local-llm/repomix-review) — 把仓库打包成单个文件。',
          '[CocoIndex 评测](/zh/power-local-llm/cocoindex-review) — 增量索引框架。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    theme: 'Coding Assistants',
    title: 'Sourcebot 무료 플랜: 활성화와 텔레메트리가 필수',
    seoTitle: 'Sourcebot 무료 플랜: 활성화와 텔레메트리가 필수',
    intro: 'Sourcebot은 Taqla, Inc.의 셀프 호스팅 소프트웨어로, 여러 저장소의 코드를 검색하고 직접 설정한 언어 모델로 질문에 답합니다. 이 리뷰는 [문서](https://docs.sourcebot.dev), [개인정보처리방침](https://www.sourcebot.dev/privacy), [GitHub 저장소](https://github.com/sourcebot-dev/sourcebot)를 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 Sourcebot을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Sourcebot은 셀프 호스팅 코드 검색 도구입니다. 무료 플랜도 이메일 활성화가 필요하고 텔레메트리는 환경 변수로 끌 수 없습니다. 제한과 설치 방법.',
    twitterDescription: '출처가 달린 답변을 주는 셀프 호스팅 코드 검색. 활성화, 텔레메트리, 무료 5인 제한을 먼저 확인하세요.',
    audience: '자체 서버에서 여러 저장소를 검색하려는 개발자와 팀 리더.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Sourcebot 리뷰',
    targetKeywords: [
      'sourcebot 리뷰',
      'sourcebot 셀프 호스팅',
      'sourcebot 가격',
      'sourcebot 텔레메트리',
      '코드 검색 셀프 호스팅',
      'sourcebot ollama',
      'sourcebot 대안',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'CPU',
      '4 GB RAM',
    ],
    leadAnswerBlock: '**Sourcebot은 정규식 검색, 코드 탐색, 출처가 달린 답변을 제공하는 셀프 호스팅 코드 검색 서버입니다.** **공급사의 업그레이드 안내에 따르면 버전 6은 무료 플랜도 활성화가 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Sourcebot을 쓰면 코드가 서버 밖으로 나가나요?',
        answer: '개인정보처리방침에 따르면 공급사로는 가지 않습니다. 코드, 검색어, AI 입력은 설치 환경에 남고, 사용 이벤트, 일일 상태 보고, 등록 이메일은 Sourcebot에 전송됩니다. 연결한 언어 모델은 질문 내용을 받으므로 클라우드 모델을 쓰면 상황이 달라집니다.',
        bullets: [
          'Basic 플랜은 무료, 최대 5명.',
          'Docker Compose 또는 Helm 차트로 실행.',
          '자체 모델은 “Custom” 제공자로 연결.',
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
        label: 'Sourcebot 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Sourcebot란?',
        anchor: 'what-is-sourcebot',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '문서에 나온 기능',
        anchor: 'key-features',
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
            text: 'Sourcebot은 직접 운영하는 서버에서 Git 저장소를 색인해 팀 전체가 브라우저로 검색하게 합니다.',
          },
          {
            type: 'plain-terms',
            text: '우리 코드 전용 검색 엔진이며, 근거가 된 줄을 알려 주는 채팅은 선택 기능입니다.',
          },
        ],
        items: [
          '확인한 최신 버전은 2026년 12월 23일의 6.2.0입니다.',
          '공급사 Taqla, Inc.는 미국에 있다고 밝힙니다.',
          '소프트웨어는 독점 라이선스 계약을 따릅니다.',
          '요금 페이지의 Pro는 사용자당 월 20미국달러입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공급사 문서와 저장소를 2026년 12월 25일에 읽은 내용입니다. PromptQuorum은 Sourcebot을 설치하거나 실행하지 않았으며, 보안 감사나 법률 자문이 아닙니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Sourcebot 설치 전 확인 사항',
        content: '**배포 전에 라이선스와 개인정보 조항을 읽으세요. 무료 플랜은 공급사와 통신하지 않는 오프라인 모드가 아닙니다.**',
        items: [
          '활성화: [업그레이드 안내](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide)에 따르면 이메일을 입력해 코드를 받아야 하며, 유효한 라이선스가 없으면 검색, 채팅, API, MCP가 차단됩니다.',
          '텔레메트리: [개인정보처리방침](https://www.sourcebot.dev/privacy)에 따르면 제품 텔레메트리와 일일 핑에는 서버 호스트 이름이 담기며, 끌 수 있는 환경 변수가 없습니다.',
          '오프라인 규칙: 처리방침은 핑을 차단해도 무료 플랜에 영향이 없다고 하지만, [안내 문서](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide)는 라이선스 서버에 7일간 연결하지 못하면 제한 모드가 된다고 합니다. 어느 쪽이든 의존하기 전에 공급사에 확인하세요. 문서에 따르면 오프라인 라이선스 키를 요청할 수 있습니다.',
          '네트워크: [Compose 파일](https://github.com/sourcebot-dev/sourcebot/blob/main/docker-compose.yml)은 3000 포트를 모든 인터페이스에 열고 기본값은 CHANGEME로 표시된 임시 비밀값입니다. 설정 과정에서 바뀌었는지 확인하고 접근을 제한하세요.',
          '소스 코드: 확인한 공개 저장소에는 변경 기록, 배포 파일, 스키마는 있지만 애플리케이션 소스는 없습니다. 저희가 읽은 바로는 그곳의 MIT 파일은 해당 저장소의 파일에 대한 것이고, 제품에는 [라이선스 계약](https://www.sourcebot.dev/terms)이 적용됩니다.',
          '다른 도구가 나은 경우: 저장소 하나를 모델에 넘기기만 한다면 패키징 도구는 서버가 필요 없습니다.',
        ],
        note: '이 페이지는 활성화, 텔레메트리, 오프라인에 관한 공급사의 설명을 나란히 보여 줍니다.',
      },
      overview: {
        id: 'what-is-sourcebot',
        title: 'Sourcebot란?',
        content: [
          '**Sourcebot은 GitHub, GitLab, Bitbucket, Azure DevOps, Gitea, Gerrit 또는 로컬 Git 폴더의 저장소를 색인합니다.** 검색은 Zoekt 엔진을 사용하고, 정의와 참조 사이를 이동할 수 있습니다.',
          'Ask Sourcebot과 자동 생성 위키에는 [직접 설정하는](https://docs.sourcebot.dev/docs/configuration/language-model-providers) 언어 모델이 필요합니다. 자신의 키를 쓰는 호스팅 서비스나 Ollama, vLLM 같은 자체 서버를 연결합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Docker가 돌아가는 장비가 필요하며 데스크톱 앱은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Docker Compose',
            '받는 방법': '[설치 안내](https://docs.sourcebot.dev/docs/deployment/docker-compose): npx setup-sourcebot 후 docker compose up',
          },
          {
            '항목': 'Kubernetes',
            '받는 방법': '공급사 Helm 차트',
          },
          {
            '항목': '하드웨어',
            '받는 방법': 'RAM 4GB 이상, 디스크는 소스의 2~3배',
          },
          {
            '항목': 'Basic 플랜',
            '받는 방법': '무료, 5명까지 ([요금](https://www.sourcebot.dev/pricing))',
          },
          {
            '항목': 'Pro 플랜',
            '받는 방법': '사용자당 월 20미국달러, 14일 체험',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[sourcebot.dev](https://www.sourcebot.dev)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[sourcebot.dev/privacy](https://www.sourcebot.dev/privacy)',
          },
        ],
        note: '권한 동기화와 분석은 유료 기능입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 2026년 12월 25일 확인.',
      },
      features: {
        id: 'key-features',
        title: '문서에 나온 기능',
        content: [
          '**아래 항목은 공급사 문서에서 가져온 것으로 검증하지 않았습니다.**',
        ],
        items: [
          '**정규식 검색**: 연결된 모든 저장소 대상.',
          '**코드 탐색**: 정의로 이동, 참조 찾기.',
          '**Ask Sourcebot**: 코드 인용이 달린 답변.',
          '**MCP 서버와 REST API**: Basic은 사용자당 하루 1만 건 제한.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Repomix](/ko/power-local-llm/repomix-review)',
            '플랫폼': 'Mac, Windows, Linux, web',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '저장소를 파일 하나로 묶음, 서버 불필요',
          },
          {
            '도구': '[CocoIndex](/ko/power-local-llm/cocoindex-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '핵심은 Apache-2.0, 유료판 있음',
            '주요 차이': '직접 색인 파이프라인을 만드는 프레임워크',
          },
          {
            '도구': '[Sourcegraph Cody](/ko/power-local-llm/sourcegraph-cody-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '엔터프라이즈 전용',
            '주요 차이': '2027년 1월 31일 종료 예고',
          },
        ],
        note: '최신 조건은 각 프로젝트 페이지에서 확인하세요. Sourcebot과 비교 테스트한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델과 함께 쓸 수 있나요?',
            a: '네. 문서에 따르면 Ollama, vLLM, LiteLLM을 “Custom” 제공자로 추가합니다. 검색 자체에는 모델이 필요 없습니다.',
          },
          {
            q: '로그인 없이 둘러볼 수 있나요?',
            a: '이제는 안 됩니다. 안내에 따르면 익명 접근은 버전 6에서 제거되었습니다.',
          },
          {
            q: 'Basic에서 5명을 넘으면 어떻게 되나요?',
            a: '안내에 따르면 활성 사용자가 5명 이하가 될 때까지 제한 상태이며, 자동으로 삭제되지는 않습니다.',
          },
          {
            q: '한국에서 쓰면 정보는 어디에서 처리되나요?',
            a: '개인정보처리방침은 수집 정보가 미국에서 처리된다고 밝힙니다. 등록 이메일 등의 국외 이전을 사내 개인정보 기준으로 확인하세요.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Sourcebot은 자체 서버에서 코드 검색을 공유하면서 활성화, 사용 보고, 독점 라이선스라는 공급사와의 관계를 받아들일 수 있는 팀에 맞습니다. 제작사와 전혀 통신하지 않는 도구가 필요하다면 다른 것을 찾으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[문서](https://docs.sourcebot.dev) — 기능과 배포.',
          '[v5에서 v6 업그레이드 안내](https://docs.sourcebot.dev/docs/upgrade/v5-to-v6-guide) — 활성화, 한도, 제한 모드.',
          '[개인정보처리방침](https://www.sourcebot.dev/privacy) — 텔레메트리와 일일 핑.',
          '[라이선스 계약](https://www.sourcebot.dev/terms) — 이용 조건.',
          '[요금](https://www.sourcebot.dev/pricing) — 플랜.',
          '[GitHub 저장소](https://github.com/sourcebot-dev/sourcebot) — 릴리스와 Compose 파일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Repomix 리뷰](/ko/power-local-llm/repomix-review) — 저장소를 파일 하나로 묶기.',
          '[CocoIndex 리뷰](/ko/power-local-llm/cocoindex-review) — 증분 색인 프레임워크.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
