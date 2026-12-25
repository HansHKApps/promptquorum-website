// FeatureAppPost review: New API (QuantumNous). Source-based, not tested by PromptQuorum. Facts read 2026-12-25.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.newapi.ai',
    nugget: {
      angle: 'Compose file ships the password 123456',
      fact: 'The repository\'s docker-compose.yml uses the sample password 123456 for PostgreSQL and Redis and publishes port 3000 on all interfaces; the README says to replace the passwords.',
      sourceUrl: 'https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'New API Review: The Compose File Ships Password 123456',
    seoTitle: 'New API Review: The Compose File Ships Password 123456',
    intro: 'New API is an open-source, self-hosted AI gateway from QuantumNous: your apps send requests to it, and it passes them on to the providers or local model servers you set up. This review is based on the official website, the documentation, the repository, its security advisories and the issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested New API.',
    metaDescription: 'New API\'s Compose file uses the sample password 123456 and opens port 3000. An AGPL gateway for cloud and local models, with its security advisories.',
    twitterDescription: 'New API review: a self-hosted AGPL gateway for cloud and local models. Change the sample passwords in the Compose file before you start it.',
    audience: 'People or teams who want one address, with keys and usage logs, in front of several AI providers and local model servers.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api review',
    targetKeywords: [
      'new api review',
      'newapi',
      'new-api gateway',
      'quantumnous new api',
      'new api docker',
      'new api vs litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API is a free AGPL gateway that puts many AI providers and your own model servers behind one address, with users, keys, quotas and logs.** **Its Compose file ships with sample passwords, so edit it before the first start.**',
    quickAnswerTop: {
      en: {
        question: 'Can New API be used with local AI?',
        answer: 'Yes. It has an [Ollama channel](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama), and the [v1.0.0-rc.53 notes](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) mention preset channels for vLLM and SGLang. The models run on those servers, not inside New API.',
        bullets: [
          'A request goes wherever the channel you configured points, local or cloud.',
          'Channels have priorities and weights, and failed calls can be retried on another one.',
          'The default database is SQLite; MySQL and PostgreSQL also work.',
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
        label: 'What New API Is',
        anchor: 'what-is-new-api',
      },
      {
        label: 'Get New API',
        anchor: 'get-it',
      },
      {
        label: 'Features in the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data and Accounts',
        anchor: 'privacy',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'New API is a gateway server that gives your apps one API address and forwards each request to a configured provider or model server.',
          },
          {
            type: 'plain-terms',
            text: 'You keep the real provider keys in one place and hand out your own keys, then see who used what.',
          },
        ],
        items: [
          'Release: v1.0.0-rc.53, published 17 December 2026 on [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53), with code changes up to 24 December, so no stale-project warning applies.',
          'APIs: OpenAI, Anthropic Messages and Gemini formats on the client side.',
          'Licence: AGPL-3.0 with added attribution terms; the maker offers a commercial licence on request.',
          'Cost: the software is free; you pay your own providers or run your own hardware.',
          'Origin: it is developed from [One API](https://github.com/songquanpeng/one-api), according to the README.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review. PromptQuorum has not run New API, so speed, reliability and billing accuracy are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        content: '**Read the Compose file before you run it: it is a template, not a finished setup.**',
        items: [
          'Passwords: [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) uses 123456 for PostgreSQL and Redis. The README says to replace them and to set a random `SESSION_SECRET`.',
          'Port: the same file publishes port 3000 on all interfaces. The single-container command in the [README](https://github.com/QuantumNous/new-api) binds to 127.0.0.1 only.',
          'Security history: advisories published during 2026 include [negative charges through an integer overflow](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) (critical, fixed from 1.0.0-rc.18) and [a user list that exposed the root access token](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57) (critical, fixed in 1.0.0-rc.7). Stay on a current release.',
          'Codex channel: this optional channel type takes a [ChatGPT account sign-in token](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex) instead of an API key. The README requires lawful accounts and compliance with provider terms; passing a personal subscription on to others may breach them.',
          'Alternatives: [LiteLLM](/power-local-llm/litellm-review) for a wide set of provider APIs, [Olla](/power-local-llm/olla-review) for balancing your own model servers, [Inference Gateway](/power-local-llm/inference-gateway-review) for a smaller gateway.',
        ],
        note: 'What this page adds: the sample passwords, the port binding, the advisories and the account caveat in one place. Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'What New API Is',
        content: [
          '**New API is written in Go, with a web console for channels, models, users and usage.** The project describes itself as intended for lawful, authorised use: personal, team or company deployments.',
          'The [website](https://www.newapi.ai) and the [documentation](https://docs.newapi.ai/en/docs) belong to the project, which is developed openly on [GitHub](https://github.com/QuantumNous/new-api). A public or resale service needs filings, licences and upstream authorisation first, the README warns.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get New API',
        content: [
          '**Docker is the documented route; the release page also has plain server programs.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Docker',
            'How to get it': '[Single command in the README](https://github.com/QuantumNous/new-api), image `calciumion/new-api`',
          },
          {
            Option: 'Docker Compose',
            'How to get it': '[Compose file](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) with PostgreSQL and Redis',
          },
          {
            Option: 'Binaries',
            'How to get it': '[Windows, macOS, Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            Option: 'Website',
            'How to get it': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found on the website',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api), AGPL-3.0',
          },
        ],
        note: 'After the first start, a setup wizard creates the administrator account, according to the README.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**These points come from the README and release notes; none was tested.**',
        ],
        items: [
          '**Routing.** Model mappings, channel priorities and weights, retries and several keys per upstream.',
          '**Costs.** Quotas, usage logs, cache accounting and price rules per user tier.',
          '**Access.** Users, groups, API key limits, single sign-on, passkeys and two-factor login.',
          '**Media tasks.** JavaScript plugins for image and video jobs.',
          '**Console languages.** English, Simplified and Traditional Chinese, French, Japanese, Russian and Vietnamese.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data and Accounts',
        content: [
          '**Every prompt and reply passes through your New API server and then goes to the upstream you chose.** With only an Ollama or vLLM channel, the model traffic stays on your own servers; a cloud channel sends it to that provider.',
          'The server keeps usage logs and stores your upstream keys in its database, so protect and back up that database. Under the [AGPL notice](https://github.com/QuantumNous/new-api/blob/main/NOTICE), modified versions must also keep the author attribution and a link to the project.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and billing accuracy.** Nothing was run or measured here.',
          '**Outbound connections.** Whether the server itself contacts other services was not inspected.',
          '**Open user reports.** [Issue 3389](https://github.com/QuantumNous/new-api/issues/3389) reports higher token use for Codex CLI through New API than direct, and [issue 4543](https://github.com/QuantumNous/new-api/issues/4543) an error with Claude Code against a DeepSeek upstream. Neither was reproduced.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Gateway for 100+ provider APIs with cost tracking',
          },
          {
            App: '[Olla](/power-local-llm/olla-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Balances your own model servers, no user billing',
          },
          {
            App: '[LLM Router](/power-local-llm/llm-router-review)',
            Platforms: 'Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Smaller gateway for Ollama, vLLM and cloud APIs',
          },
        ],
        note: 'Check each project\'s current release before choosing; none of these was tested against New API.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does New API run models itself?',
            a: 'No. It forwards requests to providers or to a model server such as Ollama.',
          },
          {
            q: 'Is it free for company use?',
            a: 'The AGPL allows it if you meet its duties; for organisations that cannot use AGPL software, the README offers a commercial licence. This is not legal advice.',
          },
          {
            q: 'Why do the version numbers say rc?',
            a: 'The releases are still labelled as release candidates, so read the upgrade notes and back up before updating.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'New API fits people who want user accounts, keys, quotas and logs in front of several AI services, local ones included. Replace the sample passwords, keep it off the open network until it is secured, and update often. For simple balancing of your own servers it is more than you need. It was not tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[newapi.ai](https://www.newapi.ai) and the [documentation](https://docs.newapi.ai/en/docs) — project description, read 25 December 2026.',
          '[README](https://github.com/QuantumNous/new-api), [Compose file](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) and [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — setup, terms and licence.',
          '[Release v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — published 17 December 2026.',
          'Security advisories [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) and [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          'Issues [3389](https://github.com/QuantumNous/new-api/issues/3389) and [4543](https://github.com/QuantumNous/new-api/issues/4543) — open reports.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM Review](/power-local-llm/litellm-review) — one gateway for many model APIs.',
          '[Olla Review](/power-local-llm/olla-review) — a proxy for your own model servers.',
          '[LLM Router Review](/power-local-llm/llm-router-review) — a self-hosted gateway.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'New API Review: The Compose File Ships Password 123456',
      description: 'New API\'s Compose file uses the sample password 123456 and opens port 3000. An AGPL gateway for cloud and local models, with its security advisories.',
      url: 'https://www.promptquorum.com/power-local-llm/new-api-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Operators of self-hosted AI gateways',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'New API',
        },
        {
          '@type': 'Thing',
          name: 'AI gateway',
        },
        {
          '@type': 'Thing',
          name: 'LLM proxy',
        },
        {
          '@type': 'Thing',
          name: 'GNU Affero General Public License',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/new-api-review',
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
          name: 'New API Review',
          item: 'https://www.promptquorum.com/power-local-llm/new-api-review',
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
    title: 'New API im Test: Compose-Datei mit Passwort 123456',
    seoTitle: 'New API im Test: Compose-Datei mit Passwort 123456',
    intro: 'New API ist ein quelloffenes, selbst betriebenes KI-Gateway von QuantumNous: Ihre Programme schicken Anfragen dorthin, und es reicht sie an die eingerichteten Anbieter oder lokalen Modellserver weiter. Grundlage dieses Beitrags sind die offizielle Website, die Dokumentation, das Repository, dessen Sicherheitshinweise und der Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat New API nicht installiert oder getestet.',
    metaDescription: 'Die Compose-Datei von New API nutzt das Beispielpasswort 123456 und öffnet Port 3000. AGPL-Gateway für Cloud- und lokale Modelle, mit Sicherheitshinweisen.',
    twitterDescription: 'New API anhand der Quellen: selbst betriebenes AGPL-Gateway für Cloud- und lokale Modelle. Vor dem Start die Beispielpasswörter ändern.',
    audience: 'Alle, die vor mehreren KI-Anbietern und lokalen Modellservern eine gemeinsame Adresse mit Schlüsseln und Nutzungsprotokollen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api test',
    targetKeywords: [
      'new api test',
      'newapi',
      'new-api gateway',
      'quantumnous new api',
      'new api docker',
      'new api vs litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API ist ein kostenloses AGPL-Gateway, das viele KI-Anbieter und eigene Modellserver hinter einer Adresse bündelt, mit Nutzern, Schlüsseln, Kontingenten und Protokollen.** **Die Compose-Datei enthält Beispielpasswörter; passen Sie sie vor dem ersten Start an.**',
    quickAnswerTop: {
      de: {
        question: 'Lässt sich New API mit lokaler KI nutzen?',
        answer: 'Ja. Es gibt einen [Ollama-Kanal](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama), und die [Notizen zu v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) nennen voreingestellte Kanäle für vLLM und SGLang. Die Modelle laufen auf diesen Servern, nicht in New API.',
        bullets: [
          'Eine Anfrage geht dorthin, wohin der eingerichtete Kanal zeigt, lokal oder in die Cloud.',
          'Kanäle haben Prioritäten und Gewichte; fehlgeschlagene Aufrufe lassen sich auf einem anderen wiederholen.',
          'Standarddatenbank ist SQLite; MySQL und PostgreSQL gehen auch.',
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
        label: 'Was New API ist',
        anchor: 'what-is-new-api',
      },
      {
        label: 'New API beziehen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Daten und Konten',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen',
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
            text: 'New API ist ein Gateway-Server, der Ihren Programmen eine API-Adresse gibt und jede Anfrage an einen eingerichteten Anbieter oder Modellserver weiterleitet.',
          },
          {
            type: 'plain-terms',
            text: 'Die echten Anbieterschlüssel liegen an einer Stelle, Sie vergeben eigene Schlüssel und sehen, wer was genutzt hat.',
          },
        ],
        items: [
          'Version: v1.0.0-rc.53, veröffentlicht am 17. Dezember 2026 auf [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53), mit Codeänderungen bis 24. Dezember; eine Warnung wegen veralteter Pflege ist daher nicht nötig.',
          'APIs: Auf der Client-Seite die Formate von OpenAI, Anthropic Messages und Gemini.',
          'Lizenz: AGPL-3.0 mit zusätzlichen Regeln zur Namensnennung; eine kommerzielle Lizenz gibt es auf Anfrage.',
          'Kosten: Die Software ist kostenlos; Anbieter oder eigene Hardware bezahlen Sie selbst.',
          'Herkunft: Laut README baut es auf [One API](https://github.com/songquanpeng/one-api) auf.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Beitrag auf Quellenbasis. PromptQuorum hat New API nicht ausgeführt; Tempo, Zuverlässigkeit und Abrechnungsgenauigkeit sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        content: '**Lesen Sie die Compose-Datei vor dem Start: Sie ist eine Vorlage, keine fertige Einrichtung.**',
        items: [
          'Passwörter: [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) verwendet 123456 für PostgreSQL und Redis. Die README verlangt, sie zu ersetzen und ein zufälliges `SESSION_SECRET` zu setzen.',
          'Port: Dieselbe Datei veröffentlicht Port 3000 auf allen Schnittstellen. Der Ein-Container-Befehl in der [README](https://github.com/QuantumNous/new-api) bindet nur an 127.0.0.1.',
          'Sicherheitsverlauf: Zu den 2026 veröffentlichten Hinweisen zählen [negative Abbuchungen durch einen Ganzzahlüberlauf](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) (kritisch, behoben ab 1.0.0-rc.18) und [eine Benutzerliste, die das Root-Zugriffstoken preisgab](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57) (kritisch, behoben in 1.0.0-rc.7). Bleiben Sie auf einer aktuellen Version.',
          'Codex-Kanal: Dieser optionale Kanaltyp nimmt statt eines API-Schlüssels ein [Anmeldetoken eines ChatGPT-Kontos](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex). Die README verlangt rechtmäßige Konten und die Einhaltung der Anbieterbedingungen; ein persönliches Abo an andere weiterzureichen, kann dagegen verstoßen.',
          'Alternativen: [LiteLLM](/de/power-local-llm/litellm-review) für viele Anbieter-APIs, [Olla](/de/power-local-llm/olla-review) zur Lastverteilung auf eigene Modellserver, [Inference Gateway](/de/power-local-llm/inference-gateway-review) als kleineres Gateway.',
        ],
        note: 'Was diese Seite ergänzt: Beispielpasswörter, Port-Bindung, Sicherheitshinweise und der Konten-Vorbehalt an einer Stelle. Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'Was New API ist',
        content: [
          '**New API ist in Go geschrieben und hat eine Weboberfläche für Kanäle, Modelle, Nutzer und Verbrauch.** Das Projekt ist nach eigener Beschreibung für rechtmäßige, autorisierte Nutzung gedacht: privat, im Team oder im Unternehmen.',
          'Die [Website](https://www.newapi.ai) und die [Dokumentation](https://docs.newapi.ai/en/docs) gehören zum Projekt, das offen auf [GitHub](https://github.com/QuantumNous/new-api) entwickelt wird. Für einen öffentlichen Dienst oder Weiterverkauf sind laut README vorher Anmeldungen, Lizenzen und die Erlaubnis der Anbieter nötig.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'New API beziehen',
        content: [
          '**Der dokumentierte Weg ist Docker; auf der Release-Seite liegen zusätzlich einfache Serverprogramme.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Docker',
            Bezugsweg: '[Ein Befehl in der README](https://github.com/QuantumNous/new-api), Image `calciumion/new-api`',
          },
          {
            Option: 'Docker Compose',
            Bezugsweg: '[Compose-Datei](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) mit PostgreSQL und Redis',
          },
          {
            Option: 'Programmdateien',
            Bezugsweg: '[Windows, macOS, Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            Option: 'Website',
            Bezugsweg: '[newapi.ai](https://www.newapi.ai)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsweg: 'Auf der Website nicht gefunden',
          },
          {
            Option: 'Quellcode',
            Bezugsweg: '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api), AGPL-3.0',
          },
        ],
        note: 'Nach dem ersten Start legt laut README ein Einrichtungsassistent das Administratorkonto an.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Diese Punkte stammen aus README und Release-Notizen; keiner wurde getestet.**',
        ],
        items: [
          '**Routing.** Modellzuordnungen, Kanalprioritäten und -gewichte, Wiederholungen und mehrere Schlüssel je Anbieter.',
          '**Kosten.** Kontingente, Nutzungsprotokolle, Cache-Abrechnung und Preisregeln je Nutzerstufe.',
          '**Zugriff.** Nutzer, Gruppen, Schlüsselbeschränkungen, Single Sign-on, Passkeys und Zwei-Faktor-Anmeldung.',
          '**Medienaufträge.** JavaScript-Plugins für Bild- und Videojobs.',
          '**Sprachen der Oberfläche.** Englisch, vereinfachtes und traditionelles Chinesisch, Französisch, Japanisch, Russisch und Vietnamesisch; Deutsch ist nicht aufgeführt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Daten und Konten',
        content: [
          '**Jeder Prompt und jede Antwort läuft durch Ihren New-API-Server und von dort zum gewählten Ziel.** Mit nur einem Ollama- oder vLLM-Kanal bleibt der Modellverkehr auf Ihren Servern; ein Cloud-Kanal schickt ihn an den Anbieter.',
          'Der Server führt Nutzungsprotokolle und speichert die Anbieterschlüssel in seiner Datenbank; schützen und sichern Sie diese. Laut [AGPL-Hinweis](https://github.com/QuantumNous/new-api/blob/main/NOTICE) müssen geänderte Versionen außerdem die Urhebernennung und einen Link zum Projekt behalten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Tempo und Abrechnung.** Hier wurde nichts ausgeführt oder gemessen.',
          '**Ausgehende Verbindungen.** Ob der Server selbst andere Dienste kontaktiert, wurde nicht untersucht.',
          '**Offene Nutzermeldungen.** [Issue 3389](https://github.com/QuantumNous/new-api/issues/3389) berichtet von höherem Tokenverbrauch der Codex CLI über New API als direkt, [Issue 4543](https://github.com/QuantumNous/new-api/issues/4543) von einem Fehler mit Claude Code gegen ein DeepSeek-Ziel. Beides wurde nicht nachgestellt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Gateway für 100+ Anbieter-APIs mit Kostenverfolgung',
          },
          {
            App: '[Olla](/de/power-local-llm/olla-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Unterschied: 'Verteilt Last auf eigene Modellserver, ohne Nutzerabrechnung',
          },
          {
            App: '[LLM Router](/de/power-local-llm/llm-router-review)',
            Plattformen: 'Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Unterschied: 'Kleineres Gateway für Ollama, vLLM und Cloud-APIs',
          },
        ],
        note: 'Prüfen Sie vor der Wahl den aktuellen Stand jedes Projekts; keines wurde gegen New API getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Führt New API selbst Modelle aus?',
            a: 'Nein. Es leitet Anfragen an Anbieter oder einen Modellserver wie Ollama weiter.',
          },
          {
            q: 'Darf ein Unternehmen es kostenlos nutzen?',
            a: 'Die AGPL erlaubt das, wenn ihre Pflichten erfüllt werden; für Organisationen, die keine AGPL-Software einsetzen dürfen, bietet die README eine kommerzielle Lizenz an. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Warum steht rc in der Versionsnummer?',
            a: 'Die Releases sind noch als Release Candidates gekennzeichnet; lesen Sie vor Updates die Hinweise und sichern Sie die Daten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'New API passt, wenn Sie vor mehreren KI-Diensten, auch lokalen, Benutzerkonten, Schlüssel, Kontingente und Protokolle brauchen. Ersetzen Sie die Beispielpasswörter, halten Sie es bis zur Absicherung aus dem offenen Netz und aktualisieren Sie oft. Nur zur Lastverteilung auf eigene Server ist es mehr als nötig. Getestet wurde es hier nicht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[newapi.ai](https://www.newapi.ai) und die [Dokumentation](https://docs.newapi.ai/en/docs) — Projektbeschreibung, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/QuantumNous/new-api), [Compose-Datei](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) und [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — Einrichtung, Bedingungen und Lizenz.',
          '[Release v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — veröffentlicht am 17. Dezember 2026.',
          'Sicherheitshinweise [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) und [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          'Issues [3389](https://github.com/QuantumNous/new-api/issues/3389) und [4543](https://github.com/QuantumNous/new-api/issues/4543) — offene Meldungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LiteLLM im Test](/de/power-local-llm/litellm-review) — ein Gateway für viele Modell-APIs.',
          '[Olla im Test](/de/power-local-llm/olla-review) — ein Proxy für eigene Modellserver.',
          '[LLM Router im Test](/de/power-local-llm/llm-router-review) — ein selbst betriebenes Gateway.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — alle Werkzeuge für lokale KI.',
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
    title: 'New API: su archivo Compose trae la contraseña 123456',
    seoTitle: 'New API: su archivo Compose trae la contraseña 123456',
    intro: 'New API es una pasarela de IA autoalojada y de código abierto de QuantumNous: tus aplicaciones le envían las peticiones y ella las pasa a los proveedores o servidores de modelos locales que configures. Este análisis se basa en la web oficial, la documentación, el repositorio, sus avisos de seguridad y el registro de incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado New API.',
    metaDescription: 'El archivo Compose de New API usa la contraseña de ejemplo 123456 y abre el puerto 3000. Pasarela AGPL para modelos locales y en la nube, con sus avisos.',
    twitterDescription: 'New API según sus fuentes: pasarela AGPL autoalojada para modelos en la nube y locales. Cambia las contraseñas de ejemplo antes de arrancar.',
    audience: 'Quien quiera una sola dirección, con claves y registros de uso, delante de varios proveedores de IA y servidores de modelos locales.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api análisis',
    targetKeywords: [
      'new api análisis',
      'newapi',
      'pasarela new-api',
      'quantumnous new api',
      'new api docker',
      'new api vs litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API es una pasarela AGPL gratuita que reúne muchos proveedores de IA y tus propios servidores de modelos en una dirección, con usuarios, claves, cuotas y registros.** **Su archivo Compose trae contraseñas de ejemplo: edítalo antes del primer arranque.**',
    quickAnswerTop: {
      es: {
        question: '¿Sirve New API para IA local?',
        answer: 'Sí. Tiene un [canal para Ollama](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama), y las [notas de la v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) mencionan canales preparados para vLLM y SGLang. Los modelos se ejecutan en esos servidores, no dentro de New API.',
        bullets: [
          'Cada petición va a donde apunte el canal configurado, local o en la nube.',
          'Los canales tienen prioridades y pesos, y una llamada fallida puede reintentarse en otro.',
          'La base de datos por defecto es SQLite; también funcionan MySQL y PostgreSQL.',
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
        label: 'Qué es New API',
        anchor: 'what-is-new-api',
      },
      {
        label: 'Cómo obtener New API',
        anchor: 'get-it',
      },
      {
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Datos y cuentas',
        anchor: 'privacy',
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
            text: 'New API es un servidor pasarela que da a tus aplicaciones una sola dirección de API y reenvía cada petición a un proveedor o servidor de modelos configurado.',
          },
          {
            type: 'plain-terms',
            text: 'Guardas las claves reales en un solo sitio, repartes claves propias y ves quién ha usado qué.',
          },
        ],
        items: [
          'Versión: v1.0.0-rc.53, publicada el 17 de diciembre de 2026 en [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53), con cambios de código hasta el 24 de diciembre, así que no hace falta aviso de abandono.',
          'APIs: formatos de OpenAI, Anthropic Messages y Gemini del lado del cliente.',
          'Licencia: AGPL-3.0 con condiciones añadidas de atribución; hay licencia comercial bajo petición.',
          'Coste: el software es gratis; pagas a tus proveedores o pones tu propio hardware.',
          'Origen: según el README, parte de [One API](https://github.com/songquanpeng/one-api).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes. PromptQuorum no ha ejecutado New API: no se valoran velocidad, fiabilidad ni exactitud de la facturación.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Lee el archivo Compose antes de ejecutarlo: es una plantilla, no una instalación terminada.**',
        items: [
          'Contraseñas: [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) usa 123456 para PostgreSQL y Redis. El README pide cambiarlas y fijar un `SESSION_SECRET` aleatorio.',
          'Puerto: el mismo archivo publica el puerto 3000 en todas las interfaces. El comando de un solo contenedor del [README](https://github.com/QuantumNous/new-api) se limita a 127.0.0.1.',
          'Historial de seguridad: entre los avisos publicados en 2026 están [cargos negativos por un desbordamiento de enteros](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) (crítico, corregido desde 1.0.0-rc.18) y [una lista de usuarios que exponía el token de acceso root](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57) (crítico, corregido en 1.0.0-rc.7). Mantente en una versión reciente.',
          'Canal Codex: este tipo de canal opcional usa un [token de inicio de sesión de una cuenta ChatGPT](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex) en lugar de una clave de API. El README exige cuentas legítimas y cumplir las condiciones del proveedor; pasar una suscripción personal a otras personas puede incumplirlas.',
          'Alternativas: [LiteLLM](/es/power-local-llm/litellm-review) para muchas APIs de proveedores, [Olla](/es/power-local-llm/olla-review) para repartir carga entre tus servidores, [Inference Gateway](/es/power-local-llm/inference-gateway-review) como pasarela más pequeña.',
        ],
        note: 'Lo que añade esta página: contraseñas de ejemplo, puerto, avisos de seguridad y la cuestión de las cuentas en un solo lugar. Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'Qué es New API',
        content: [
          '**New API está escrita en Go y tiene una consola web para canales, modelos, usuarios y consumo.** El proyecto se declara pensado para un uso legal y autorizado: personal, de equipo o de empresa.',
          'La [web](https://www.newapi.ai) y la [documentación](https://docs.newapi.ai/en/docs) son del proyecto, que se desarrolla en abierto en [GitHub](https://github.com/QuantumNous/new-api). El README advierte de que un servicio público o de reventa exige antes trámites, licencias y autorización del proveedor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtener New API',
        content: [
          '**La vía documentada es Docker; la página de versiones ofrece además programas de servidor sueltos.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerla',
        ],
        rows: [
          {
            Opción: 'Docker',
            'Cómo obtenerla': '[Un comando en el README](https://github.com/QuantumNous/new-api), imagen `calciumion/new-api`',
          },
          {
            Opción: 'Docker Compose',
            'Cómo obtenerla': '[Archivo Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) con PostgreSQL y Redis',
          },
          {
            Opción: 'Binarios',
            'Cómo obtenerla': '[Windows, macOS, Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerla': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerla': 'No encontrada en la web',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerla': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api), AGPL-3.0',
          },
        ],
        note: 'Tras el primer arranque, un asistente crea la cuenta de administrador, según el README.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Estos puntos salen del README y de las notas de versión; no se ha probado ninguno.**',
        ],
        items: [
          '**Enrutamiento.** Asignación de modelos, prioridades y pesos por canal, reintentos y varias claves por proveedor.',
          '**Costes.** Cuotas, registros de uso, contabilidad de caché y reglas de precio por nivel de usuario.',
          '**Acceso.** Usuarios, grupos, límites de claves, inicio de sesión único, passkeys y doble factor.',
          '**Tareas multimedia.** Plugins en JavaScript para trabajos de imagen y vídeo.',
          '**Idiomas de la consola.** Inglés, chino simplificado y tradicional, francés, japonés, ruso y vietnamita; el español no figura.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datos y cuentas',
        content: [
          '**Cada petición y respuesta pasa por tu servidor New API y sigue hasta el destino que elijas.** Con solo un canal de Ollama o vLLM, el tráfico del modelo se queda en tus servidores; un canal en la nube lo envía al proveedor.',
          'El servidor guarda registros de uso y las claves de los proveedores en su base de datos: protégela y haz copias. Según el [aviso de la AGPL](https://github.com/QuantumNous/new-api/blob/main/NOTICE), las versiones modificadas deben conservar además la atribución y un enlace al proyecto.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y facturación.** Aquí no se ejecutó ni midió nada.',
          '**Conexiones salientes.** No se inspeccionó si el servidor contacta por su cuenta con otros servicios.',
          '**Informes abiertos de usuarios.** La [incidencia 3389](https://github.com/QuantumNous/new-api/issues/3389) indica más consumo de tokens con Codex CLI a través de New API que en directo, y la [4543](https://github.com/QuantumNous/new-api/issues/4543) un error con Claude Code contra un destino DeepSeek. No se reprodujeron.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Pasarela para más de 100 APIs con control de costes',
          },
          {
            App: '[Olla](/es/power-local-llm/olla-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia principal': 'Reparte carga entre tus servidores, sin facturar usuarios',
          },
          {
            App: '[LLM Router](/es/power-local-llm/llm-router-review)',
            Plataformas: 'Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia principal': 'Pasarela más pequeña para Ollama, vLLM y la nube',
          },
        ],
        note: 'Comprueba la versión actual de cada proyecto antes de elegir; ninguno se probó frente a New API.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿New API ejecuta modelos?',
            a: 'No. Reenvía las peticiones a proveedores o a un servidor de modelos como Ollama.',
          },
          {
            q: '¿Puede usarla gratis una empresa?',
            a: 'La AGPL lo permite si se cumplen sus obligaciones; para las organizaciones que no pueden usar software AGPL, el README ofrece una licencia comercial. Esto no es asesoramiento legal.',
          },
          {
            q: '¿Por qué la versión lleva rc?',
            a: 'Las publicaciones siguen marcadas como candidatas: lee las notas y haz copia de seguridad antes de actualizar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'New API encaja si necesitas cuentas, claves, cuotas y registros delante de varios servicios de IA, incluidos los locales. Cambia las contraseñas de ejemplo, no la expongas hasta asegurarla y actualiza a menudo. Para solo repartir carga entre tus servidores es más de lo necesario. Aquí no se probó.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[newapi.ai](https://www.newapi.ai) y la [documentación](https://docs.newapi.ai/en/docs) — descripción del proyecto, leídas el 25 de diciembre de 2026.',
          '[README](https://github.com/QuantumNous/new-api), [archivo Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) y [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — instalación, condiciones y licencia.',
          '[Versión v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — publicada el 17 de diciembre de 2026.',
          'Avisos de seguridad [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) y [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          'Incidencias [3389](https://github.com/QuantumNous/new-api/issues/3389) y [4543](https://github.com/QuantumNous/new-api/issues/4543) — informes abiertos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LiteLLM](/es/power-local-llm/litellm-review) — una pasarela para muchas APIs de modelos.',
          '[Análisis de Olla](/es/power-local-llm/olla-review) — un proxy para tus servidores de modelos.',
          '[Análisis de LLM Router](/es/power-local-llm/llm-router-review) — una pasarela autoalojada.',
          '[Directorio de software de IA local](/es/directory) — todas las herramientas de IA local.',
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
    title: 'New API : mot de passe 123456 dans le fichier Compose',
    seoTitle: 'New API : mot de passe 123456 dans le fichier Compose',
    intro: 'New API est une passerelle d\'IA open source et auto-hébergée de QuantumNous : vos applications lui envoient leurs requêtes, qu\'elle transmet aux fournisseurs ou aux serveurs de modèles locaux configurés. Cette analyse s\'appuie sur le site officiel, la documentation, le dépôt, ses avis de sécurité et le suivi des tickets, consultés le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé New API.',
    metaDescription: 'Le fichier Compose de New API utilise le mot de passe d\'exemple 123456 et ouvre le port 3000. Passerelle AGPL pour modèles cloud et locaux, et ses alertes.',
    twitterDescription: 'New API d\'après ses sources : passerelle AGPL auto-hébergée pour modèles cloud et locaux. Changez les mots de passe d\'exemple avant de démarrer.',
    audience: 'Ceux qui veulent une seule adresse, avec clés et journaux d\'usage, devant plusieurs fournisseurs d\'IA et serveurs de modèles locaux.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api avis',
    targetKeywords: [
      'new api avis',
      'newapi',
      'passerelle new-api',
      'quantumnous new api',
      'new api docker',
      'new api vs litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API est une passerelle AGPL gratuite qui réunit de nombreux fournisseurs d\'IA et vos serveurs de modèles à une seule adresse, avec utilisateurs, clés, quotas et journaux.** **Son fichier Compose contient des mots de passe d\'exemple : modifiez-le avant le premier démarrage.**',
    quickAnswerTop: {
      fr: {
        question: 'New API convient-elle à l\'IA locale ?',
        answer: 'Oui. Elle propose un [canal Ollama](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama), et les [notes de la v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) mentionnent des canaux préconfigurés pour vLLM et SGLang. Les modèles tournent sur ces serveurs, pas dans New API.',
        bullets: [
          'Une requête part là où pointe le canal configuré, en local ou dans le cloud.',
          'Les canaux ont des priorités et des poids ; un appel en échec peut être relancé sur un autre.',
          'La base par défaut est SQLite ; MySQL et PostgreSQL fonctionnent aussi.',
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
        label: 'Avant d\'installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que New API',
        anchor: 'what-is-new-api',
      },
      {
        label: 'Obtenir New API',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions selon les sources',
        anchor: 'key-features',
      },
      {
        label: 'Données et comptes',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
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
            text: 'New API est un serveur passerelle qui donne à vos applications une seule adresse d\'API et relaie chaque requête vers un fournisseur ou un serveur de modèles configuré.',
          },
          {
            type: 'plain-terms',
            text: 'Vous gardez les vraies clés au même endroit, distribuez les vôtres et voyez qui a consommé quoi.',
          },
        ],
        items: [
          'Version : v1.0.0-rc.53, publiée le 17 décembre 2026 sur [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53), avec des changements de code jusqu\'au 24 décembre ; aucun avertissement d\'abandon n\'est donc nécessaire.',
          'API : formats OpenAI, Anthropic Messages et Gemini côté client.',
          'Licence : AGPL-3.0 avec des clauses d\'attribution ajoutées ; licence commerciale sur demande.',
          'Coût : le logiciel est gratuit ; vous payez vos fournisseurs ou fournissez le matériel.',
          'Origine : selon le README, elle est issue de [One API](https://github.com/songquanpeng/one-api).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Analyse fondée sur les sources. PromptQuorum n\'a pas exécuté New API : vitesse, fiabilité et exactitude de la facturation ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer',
        content: '**Lisez le fichier Compose avant de le lancer : c\'est un modèle, pas une installation finie.**',
        items: [
          'Mots de passe : [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) utilise 123456 pour PostgreSQL et Redis. Le README demande de les remplacer et de définir un `SESSION_SECRET` aléatoire.',
          'Port : le même fichier publie le port 3000 sur toutes les interfaces. La commande à un seul conteneur du [README](https://github.com/QuantumNous/new-api) se limite à 127.0.0.1.',
          'Historique de sécurité : parmi les avis publiés en 2026 figurent [des débits négatifs dus à un dépassement d\'entier](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) (critique, corrigé à partir de 1.0.0-rc.18) et [une liste d\'utilisateurs qui exposait le jeton d\'accès root](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57) (critique, corrigé en 1.0.0-rc.7). Restez sur une version récente.',
          'Canal Codex : ce type de canal facultatif prend un [jeton de connexion d\'un compte ChatGPT](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex) au lieu d\'une clé d\'API. Le README exige des comptes légitimes et le respect des conditions du fournisseur ; céder un abonnement personnel à d\'autres peut les enfreindre.',
          'Alternatives : [LiteLLM](/fr/power-local-llm/litellm-review) pour de nombreuses API de fournisseurs, [Olla](/fr/power-local-llm/olla-review) pour répartir la charge entre vos serveurs, [Inference Gateway](/fr/power-local-llm/inference-gateway-review) pour une passerelle plus réduite.',
        ],
        note: 'L\'apport de cette page : mots de passe d\'exemple, port, avis de sécurité et question des comptes réunis. Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'Qu\'est-ce que New API',
        content: [
          '**New API est écrite en Go et dispose d\'une console web pour les canaux, les modèles, les utilisateurs et la consommation.** Le projet se dit destiné à un usage licite et autorisé : personnel, en équipe ou en entreprise.',
          'Le [site](https://www.newapi.ai) et la [documentation](https://docs.newapi.ai/en/docs) sont ceux du projet, développé ouvertement sur [GitHub](https://github.com/QuantumNous/new-api). Selon le README, un service public ou de revente exige au préalable des déclarations, des licences et l\'autorisation du fournisseur.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir New API',
        content: [
          '**La voie documentée est Docker ; la page des versions propose aussi des programmes serveur simples.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Docker',
            'Comment l\'obtenir': '[Une commande dans le README](https://github.com/QuantumNous/new-api), image `calciumion/new-api`',
          },
          {
            Option: 'Docker Compose',
            'Comment l\'obtenir': '[Fichier Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) avec PostgreSQL et Redis',
          },
          {
            Option: 'Binaires',
            'Comment l\'obtenir': '[Windows, macOS, Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l\'obtenir': 'Introuvable sur le site',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api), AGPL-3.0',
          },
        ],
        note: 'Au premier démarrage, un assistant crée le compte administrateur, selon le README.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions selon les sources',
        content: [
          '**Ces points viennent du README et des notes de version ; aucun n\'a été testé.**',
        ],
        items: [
          '**Routage.** Correspondance des modèles, priorités et poids des canaux, nouvelles tentatives et plusieurs clés par fournisseur.',
          '**Coûts.** Quotas, journaux d\'usage, comptabilité du cache et règles tarifaires par niveau d\'utilisateur.',
          '**Accès.** Utilisateurs, groupes, limites de clés, authentification unique, passkeys et double facteur.',
          '**Tâches média.** Extensions JavaScript pour les travaux d\'image et de vidéo.',
          '**Langues de la console.** Anglais, chinois simplifié et traditionnel, français, japonais, russe et vietnamien.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Données et comptes',
        content: [
          '**Chaque requête et chaque réponse passe par votre serveur New API puis vers la destination choisie.** Avec un seul canal Ollama ou vLLM, le trafic du modèle reste sur vos serveurs ; un canal cloud l\'envoie au fournisseur.',
          'Le serveur tient des journaux d\'usage et stocke les clés des fournisseurs dans sa base : protégez-la et sauvegardez-la. D\'après la [mention AGPL](https://github.com/QuantumNous/new-api/blob/main/NOTICE), les versions modifiées doivent aussi conserver l\'attribution et un lien vers le projet.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Vitesse et facturation.** Rien n\'a été exécuté ni mesuré ici.',
          '**Connexions sortantes.** Nous n\'avons pas vérifié si le serveur contacte lui-même d\'autres services.',
          '**Signalements ouverts.** Le [ticket 3389](https://github.com/QuantumNous/new-api/issues/3389) rapporte une consommation de tokens plus élevée avec Codex CLI via New API qu\'en direct, et le [4543](https://github.com/QuantumNous/new-api/issues/4543) une erreur avec Claude Code vers DeepSeek. Ni l\'un ni l\'autre n\'a été reproduit.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Passerelle pour plus de 100 API avec suivi des coûts',
          },
          {
            Application: '[Olla](/fr/power-local-llm/olla-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Répartit la charge entre vos serveurs, sans facturation',
          },
          {
            Application: '[LLM Router](/fr/power-local-llm/llm-router-review)',
            Plateformes: 'Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Passerelle plus réduite pour Ollama, vLLM et le cloud',
          },
        ],
        note: 'Vérifiez la version actuelle de chaque projet avant de choisir ; aucun n\'a été testé face à New API.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'New API exécute-t-elle des modèles ?',
            a: 'Non. Elle relaie les requêtes vers des fournisseurs ou un serveur de modèles comme Ollama.',
          },
          {
            q: 'Une entreprise peut-elle l\'utiliser gratuitement ?',
            a: 'L\'AGPL le permet si ses obligations sont remplies ; pour les organisations qui ne peuvent pas utiliser de logiciel AGPL, le README propose une licence commerciale. Ceci ne constitue pas un conseil juridique.',
          },
          {
            q: 'Pourquoi la version porte-t-elle rc ?',
            a: 'Les publications sont encore étiquetées versions candidates : lisez les notes et sauvegardez avant toute mise à jour.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'New API convient si vous voulez des comptes, des clés, des quotas et des journaux devant plusieurs services d\'IA, locaux compris. Remplacez les mots de passe d\'exemple, ne l\'exposez pas avant de l\'avoir sécurisée et mettez à jour souvent. Pour répartir la charge entre vos serveurs seulement, c\'est plus que nécessaire. Elle n\'a pas été testée ici.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[newapi.ai](https://www.newapi.ai) et la [documentation](https://docs.newapi.ai/en/docs) — description du projet, consultées le 25 décembre 2026.',
          '[README](https://github.com/QuantumNous/new-api), [fichier Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) et [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — installation, conditions et licence.',
          '[Version v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — publiée le 17 décembre 2026.',
          'Avis de sécurité [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) et [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          'Tickets [3389](https://github.com/QuantumNous/new-api/issues/3389) et [4543](https://github.com/QuantumNous/new-api/issues/4543) — signalements ouverts.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Analyse de LiteLLM](/fr/power-local-llm/litellm-review) — une passerelle pour de nombreuses API.',
          '[Analyse d\'Olla](/fr/power-local-llm/olla-review) — un proxy pour vos serveurs de modèles.',
          '[Analyse de LLM Router](/fr/power-local-llm/llm-router-review) — une passerelle auto-hébergée.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) — tous les outils d\'IA locale.',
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
    title: 'New API：Composeに123456のパスワード',
    seoTitle: 'New API：Composeに123456のパスワード',
    intro: 'New APIは、QuantumNousが公開している自前運用型のオープンソースAIゲートウェイです。アプリからのリクエストを受け取り、設定した事業者やローカルのモデルサーバーに渡します。本記事は公式サイト、ドキュメント、リポジトリ、セキュリティアドバイザリ、Issueを2026年12月25日に確認してまとめました。PromptQuorumはNew APIをインストールもテストもしていません。',
    metaDescription: 'New APIのComposeファイルはサンプルのパスワード123456を使い、3000番ポートを公開します。クラウドとローカルのモデル向けAGPLゲートウェイと脆弱性情報を整理します。',
    twitterDescription: 'New APIを公開情報から確認。クラウドとローカルのモデル向けの自前運用AGPLゲートウェイです。起動前にサンプルのパスワードを変更してください。',
    audience: '複数のAI事業者とローカルのモデルサーバーの前に、キーと利用ログを備えた一つの窓口を置きたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api 使い方',
    targetKeywords: [
      'new api 使い方',
      'newapi',
      'new-api ゲートウェイ',
      'quantumnous new api',
      'new api docker',
      'new api litellm 比較',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New APIは、多数のAI事業者と自分のモデルサーバーを一つのアドレスにまとめる無料のAGPLゲートウェイで、ユーザー、キー、利用枠、ログを管理できます。** **Composeファイルにはサンプルのパスワードが入っているため、初回起動の前に書き換えてください。**',
    quickAnswerTop: {
      ja: {
        question: 'New APIはローカルAIで使えますか？',
        answer: '使えます。[Ollama用チャネル](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama)があり、[v1.0.0-rc.53のリリースノート](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)にはvLLMとSGLangのプリセットチャネルも記載されています。モデルはそれらのサーバーで動き、New APIの中では動きません。',
        bullets: [
          'リクエストの送り先は、設定したチャネル次第でローカルにもクラウドにもなります。',
          'チャネルには優先度と重みがあり、失敗した呼び出しは別のチャネルで再試行できます。',
          '標準のデータベースはSQLiteで、MySQLとPostgreSQLも使えます。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'New APIとは',
        anchor: 'what-is-new-api',
      },
      {
        label: 'New APIの入手方法',
        anchor: 'get-it',
      },
      {
        label: '公開情報にある機能',
        anchor: 'key-features',
      },
      {
        label: 'データとアカウント',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '代替ツール',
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
            text: 'New APIは、アプリに一つのAPIアドレスを提供し、各リクエストを設定済みの事業者やモデルサーバーに転送するゲートウェイサーバーです。',
          },
          {
            type: 'plain-terms',
            text: '本物のAPIキーは一か所に置き、自分で発行したキーを配って、誰が何を使ったかを確認できます。',
          },
        ],
        items: [
          'バージョン：v1.0.0-rc.53は2026年12月17日に[GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)で公開され、コード変更は12月24日まで続いているため、更新停止の警告は不要です。',
          'API：クライアント側はOpenAI、Anthropic Messages、Geminiの各形式に対応します。',
          'ライセンス：帰属表示の追加条項があるAGPL-3.0です。商用ライセンスは問い合わせで提供されます。',
          '費用：ソフトは無料で、事業者の利用料や自前のハードウェアは別途必要です。',
          '由来：READMEによると[One API](https://github.com/songquanpeng/one-api)をもとに開発されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開情報にもとづく記事です。PromptQuorumはNew APIを実行していないため、速度、安定性、課金の正確さは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        content: '**Composeファイルは実行前に必ず読んでください。完成した設定ではなくひな形です。**',
        items: [
          'パスワード：[docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml)はPostgreSQLとRedisに123456を使います。READMEは置き換えと、ランダムな`SESSION_SECRET`の設定を求めています。',
          'ポート：同じファイルは3000番ポートを全インターフェースに公開します。[README](https://github.com/QuantumNous/new-api)の単一コンテナ用コマンドは127.0.0.1だけに割り当てます。',
          'セキュリティの経緯：2026年公開のアドバイザリには、[整数オーバーフローで請求がマイナスになる問題](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr)（重大、1.0.0-rc.18以降で修正）と、[ユーザー一覧からrootのアクセストークンが漏れる問題](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57)（重大、1.0.0-rc.7で修正）があります。新しい版を使ってください。',
          'Codexチャネル：この任意のチャネルは、APIキーではなく[ChatGPTアカウントのサインイントークン](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex)を使います。READMEは正当なアカウントと事業者の規約の順守を求めています。個人の契約を他人に使わせると規約違反になる可能性があります。',
          '代替：多くの事業者APIには[LiteLLM](/ja/power-local-llm/litellm-review)、自分のサーバー間の負荷分散には[Olla](/ja/power-local-llm/olla-review)、小さめのゲートウェイには[Inference Gateway](/ja/power-local-llm/inference-gateway-review)があります。',
        ],
        note: 'このページの役割：サンプルのパスワード、ポート、アドバイザリ、アカウントの注意点を一か所にまとめています。2026年12月25日確認。',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'New APIとは',
        content: [
          '**New APIはGoで書かれ、チャネル、モデル、ユーザー、利用量を扱うWebコンソールを備えています。** プロジェクトは、個人、チーム、企業での適法かつ許可された利用を想定していると説明しています。',
          '[公式サイト](https://www.newapi.ai)と[ドキュメント](https://docs.newapi.ai/en/docs)はプロジェクトのもので、開発は[GitHub](https://github.com/QuantumNous/new-api)で公開されています。READMEは、一般公開サービスや再販には事前の届け出、許認可、事業者の承諾が必要だと注意しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'New APIの入手方法',
        content: [
          '**ドキュメントの基本手順はDockerです。リリースページには単体のサーバープログラムもあります。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'Docker',
            '入手先': '[READMEの1行コマンド](https://github.com/QuantumNous/new-api)、イメージは`calciumion/new-api`',
          },
          {
            '方法': 'Docker Compose',
            '入手先': 'PostgreSQLとRedisを含む[Composeファイル](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml)',
          },
          {
            '方法': '実行ファイル',
            '入手先': '[Windows、macOS、Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            '方法': '公式サイト',
            '入手先': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': '公式サイトでは見つかりませんでした',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api)、AGPL-3.0',
          },
        ],
        note: 'READMEによると、初回起動後にセットアップウィザードで管理者アカウントを作成します。',
      },
      features: {
        id: 'key-features',
        title: '公開情報にある機能',
        content: [
          '**以下はREADMEとリリースノートの内容で、いずれもテストしていません。**',
        ],
        items: [
          '**ルーティング。** モデルの対応付け、チャネルの優先度と重み、再試行、事業者ごとの複数キー。',
          '**コスト管理。** 利用枠、利用ログ、キャッシュの計上、ユーザー区分ごとの料金ルール。',
          '**アクセス管理。** ユーザー、グループ、キー制限、シングルサインオン、パスキー、二要素認証。',
          '**メディア処理。** 画像や動画のジョブ向けJavaScriptプラグイン。',
          '**コンソールの言語。** READMEの一覧に日本語があり、英語、中国語（簡体・繁体）、フランス語、ロシア語、ベトナム語にも対応します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データとアカウント',
        content: [
          '**すべての入力と応答はNew APIのサーバーを通り、選んだ送り先に届きます。** OllamaやvLLMのチャネルだけなら、モデルとの通信は自分のサーバー内に収まります。クラウドのチャネルは事業者に送ります。',
          'サーバーは利用ログを記録し、事業者のキーをデータベースに保存するため、保護とバックアップが必要です。[AGPLの追加表示](https://github.com/QuantumNous/new-api/blob/main/NOTICE)によると、改変版は作者の帰属表示とプロジェクトへのリンクも残す必要があります。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**速度と課金の正確さ。** 本記事では実行も計測もしていません。',
          '**外部への通信。** サーバー自体がほかのサービスに接続するかは調べていません。',
          '**未解決の利用者報告。** [Issue 3389](https://github.com/QuantumNous/new-api/issues/3389)はCodex CLIをNew API経由にすると直接より多くトークンを消費すると、[Issue 4543](https://github.com/QuantumNous/new-api/issues/4543)はDeepSeek向けのClaude Codeでエラーが出ると報告しています。どちらも再現していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': 'Freemium / MIT',
            '主な違い': '100以上の事業者API向けでコスト追跡あり',
          },
          {
            'アプリ': '[Olla](/ja/power-local-llm/olla-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / Apache 2.0',
            '主な違い': '自分のサーバーの負荷分散が中心で利用者課金なし',
          },
          {
            'アプリ': '[LLM Router](/ja/power-local-llm/llm-router-review)',
            '対応OS': 'Linux',
            '価格／ライセンス': '無料 / Apache 2.0',
            '主な違い': 'Ollama、vLLM、クラウド向けの小さめのゲートウェイ',
          },
        ],
        note: '選ぶ前に各プロジェクトの最新版を確認してください。New APIとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'New APIはモデルを実行しますか？',
            a: 'いいえ。事業者や、Ollamaなどのモデルサーバーにリクエストを転送します。',
          },
          {
            q: '会社で無料で使えますか？',
            a: 'AGPLの義務を満たせば利用できます。AGPLのソフトを使えない組織向けに、READMEは商用ライセンスを案内しています。これは法的助言ではありません。',
          },
          {
            q: 'バージョンにrcが付くのはなぜですか？',
            a: 'リリースはまだリリース候補の扱いです。更新前にノートを読み、バックアップを取ってください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'New APIは、ローカルを含む複数のAIサービスの前に、アカウント、キー、利用枠、ログが必要な人に向いています。サンプルのパスワードを置き換え、安全を確保するまで外部に公開せず、こまめに更新してください。自分のサーバーの負荷分散だけなら過剰です。本記事ではテストしていません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[newapi.ai](https://www.newapi.ai)と[ドキュメント](https://docs.newapi.ai/en/docs) — プロジェクトの説明（2026年12月25日確認）。',
          '[README](https://github.com/QuantumNous/new-api)、[Composeファイル](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml)、[NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — 導入、条件、ライセンス。',
          '[リリースv1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — 2026年12月17日公開。',
          'セキュリティアドバイザリ[GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr)と[GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57)。',
          'Issue [3389](https://github.com/QuantumNous/new-api/issues/3389)と[4543](https://github.com/QuantumNous/new-api/issues/4543) — 未解決の報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review) — 多くのモデルAPIをまとめるゲートウェイ。',
          '[Ollaレビュー](/ja/power-local-llm/olla-review) — 自分のモデルサーバー向けプロキシ。',
          '[LLM Routerレビュー](/ja/power-local-llm/llm-router-review) — 自前運用のゲートウェイ。',
          '[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総覧。',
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
    title: 'New API: o arquivo Compose vem com a senha 123456',
    seoTitle: 'New API: o arquivo Compose vem com a senha 123456',
    intro: 'O New API é um gateway de IA de código aberto e auto-hospedado da QuantumNous: seus aplicativos enviam as requisições a ele, que as repassa aos provedores ou servidores de modelos locais que você configurar. Esta análise se baseia no site oficial, na documentação, no repositório, nos alertas de segurança e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o New API.',
    metaDescription: 'O arquivo Compose do New API usa a senha de exemplo 123456 e abre a porta 3000. Gateway AGPL para modelos na nuvem e locais, com seus alertas de segurança.',
    twitterDescription: 'New API segundo as fontes: gateway AGPL auto-hospedado para modelos na nuvem e locais. Troque as senhas de exemplo antes de iniciar.',
    audience: 'Quem quer um só endereço, com chaves e logs de uso, na frente de vários provedores de IA e servidores de modelos locais.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api análise',
    targetKeywords: [
      'new api análise',
      'newapi',
      'gateway new-api',
      'quantumnous new api',
      'new api docker',
      'new api vs litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**O New API é um gateway AGPL gratuito que reúne muitos provedores de IA e seus próprios servidores de modelos em um endereço, com usuários, chaves, cotas e logs.** **O arquivo Compose vem com senhas de exemplo: edite antes da primeira inicialização.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar o New API com IA local?',
        answer: 'Sim. Há um [canal para Ollama](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama), e as [notas da v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) citam canais prontos para vLLM e SGLang. Os modelos rodam nesses servidores, não dentro do New API.',
        bullets: [
          'Cada requisição vai para onde o canal configurado apontar, local ou na nuvem.',
          'Os canais têm prioridades e pesos, e uma chamada com falha pode ser repetida em outro.',
          'O banco de dados padrão é o SQLite; MySQL e PostgreSQL também funcionam.',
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
        label: 'O que é o New API',
        anchor: 'what-is-new-api',
      },
      {
        label: 'Como obter o New API',
        anchor: 'get-it',
      },
      {
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
      },
      {
        label: 'Dados e contas',
        anchor: 'privacy',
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
            text: 'O New API é um servidor gateway que dá aos seus aplicativos um único endereço de API e encaminha cada requisição a um provedor ou servidor de modelos configurado.',
          },
          {
            type: 'plain-terms',
            text: 'Você guarda as chaves verdadeiras em um lugar só, distribui chaves próprias e vê quem usou o quê.',
          },
        ],
        items: [
          'Versão: v1.0.0-rc.53, publicada em 17 de dezembro de 2026 no [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53), com mudanças no código até 24 de dezembro; por isso não há aviso de projeto parado.',
          'APIs: formatos OpenAI, Anthropic Messages e Gemini do lado do cliente.',
          'Licença: AGPL-3.0 com termos adicionais de atribuição; há licença comercial sob consulta.',
          'Custo: o software é gratuito; você paga seus provedores ou usa seu próprio hardware.',
          'Origem: segundo o README, ele parte do [One API](https://github.com/songquanpeng/one-api).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes. A PromptQuorum não executou o New API: velocidade, confiabilidade e exatidão da cobrança não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Leia o arquivo Compose antes de executar: ele é um modelo, não uma instalação pronta.**',
        items: [
          'Senhas: o [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) usa 123456 para PostgreSQL e Redis. O README pede para trocá-las e definir um `SESSION_SECRET` aleatório.',
          'Porta: o mesmo arquivo publica a porta 3000 em todas as interfaces. O comando de contêiner único do [README](https://github.com/QuantumNous/new-api) fica restrito a 127.0.0.1.',
          'Histórico de segurança: entre os alertas publicados em 2026 estão [cobranças negativas por estouro de inteiro](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) (crítico, corrigido a partir da 1.0.0-rc.18) e [uma lista de usuários que expunha o token de acesso root](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57) (crítico, corrigido na 1.0.0-rc.7). Fique em uma versão recente.',
          'Canal Codex: esse tipo de canal opcional usa um [token de login de uma conta ChatGPT](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex) em vez de uma chave de API. O README exige contas legítimas e respeito aos termos do provedor; repassar uma assinatura pessoal a outras pessoas pode violá-los.',
          'Alternativas: [LiteLLM](/pt/power-local-llm/litellm-review) para muitas APIs de provedores, [Olla](/pt/power-local-llm/olla-review) para balancear seus servidores, [Inference Gateway](/pt/power-local-llm/inference-gateway-review) como gateway menor.',
        ],
        note: 'O que esta página acrescenta: senhas de exemplo, porta, alertas de segurança e a questão das contas em um só lugar. Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'O que é o New API',
        content: [
          '**O New API é escrito em Go e tem um console web para canais, modelos, usuários e consumo.** O projeto se descreve como voltado ao uso legal e autorizado: pessoal, em equipe ou em empresa.',
          'O [site](https://www.newapi.ai) e a [documentação](https://docs.newapi.ai/en/docs) são do projeto, desenvolvido abertamente no [GitHub](https://github.com/QuantumNous/new-api). O README avisa que um serviço público ou de revenda exige antes registros, licenças e autorização do provedor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o New API',
        content: [
          '**O caminho documentado é o Docker; a página de versões também traz programas de servidor avulsos.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Docker',
            'Como obter': '[Um comando no README](https://github.com/QuantumNous/new-api), imagem `calciumion/new-api`',
          },
          {
            Opção: 'Docker Compose',
            'Como obter': '[Arquivo Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) com PostgreSQL e Redis',
          },
          {
            Opção: 'Binários',
            'Como obter': '[Windows, macOS, Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            Opção: 'Site',
            'Como obter': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': 'Não encontrada no site',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api), AGPL-3.0',
          },
        ],
        note: 'Após a primeira inicialização, um assistente cria a conta de administrador, segundo o README.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Estes pontos vêm do README e das notas de versão; nenhum foi testado.**',
        ],
        items: [
          '**Roteamento.** Mapeamento de modelos, prioridades e pesos por canal, novas tentativas e várias chaves por provedor.',
          '**Custos.** Cotas, logs de uso, contabilidade de cache e regras de preço por nível de usuário.',
          '**Acesso.** Usuários, grupos, limites de chave, login único, passkeys e dois fatores.',
          '**Tarefas de mídia.** Plugins em JavaScript para trabalhos de imagem e vídeo.',
          '**Idiomas do console.** Inglês, chinês simplificado e tradicional, francês, japonês, russo e vietnamita; o português não aparece.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Dados e contas',
        content: [
          '**Cada prompt e resposta passa pelo seu servidor New API e segue para o destino escolhido.** Só com um canal Ollama ou vLLM, o tráfego do modelo fica nos seus servidores; um canal na nuvem o envia ao provedor.',
          'O servidor mantém logs de uso e guarda as chaves dos provedores no banco de dados: proteja e faça backup. Pelo [aviso da AGPL](https://github.com/QuantumNous/new-api/blob/main/NOTICE), versões modificadas também precisam manter a atribuição e um link para o projeto.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e cobrança.** Nada foi executado ou medido aqui.',
          '**Conexões de saída.** Não verificamos se o servidor contata outros serviços por conta própria.',
          '**Relatos abertos de usuários.** A [issue 3389](https://github.com/QuantumNous/new-api/issues/3389) relata mais consumo de tokens com o Codex CLI via New API do que direto, e a [4543](https://github.com/QuantumNous/new-api/issues/4543) um erro com o Claude Code em um destino DeepSeek. Nenhum foi reproduzido.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Gateway para mais de 100 APIs com controle de custos',
          },
          {
            App: '[Olla](/pt/power-local-llm/olla-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Gratuito / Apache 2.0',
            'Principal diferença': 'Balanceia seus servidores, sem cobrança de usuários',
          },
          {
            App: '[LLM Router](/pt/power-local-llm/llm-router-review)',
            Plataformas: 'Linux',
            'Preço / licença': 'Gratuito / Apache 2.0',
            'Principal diferença': 'Gateway menor para Ollama, vLLM e nuvem',
          },
        ],
        note: 'Confira a versão atual de cada projeto antes de escolher; nenhum foi testado contra o New API.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O New API executa modelos?',
            a: 'Não. Ele repassa as requisições a provedores ou a um servidor de modelos como o Ollama.',
          },
          {
            q: 'Uma empresa pode usar de graça?',
            a: 'A AGPL permite, desde que as obrigações sejam cumpridas; para organizações que não podem usar software AGPL, o README oferece licença comercial. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'Por que a versão tem rc?',
            a: 'As publicações ainda são marcadas como candidatas: leia as notas e faça backup antes de atualizar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O New API serve a quem precisa de contas, chaves, cotas e logs na frente de vários serviços de IA, inclusive locais. Troque as senhas de exemplo, não o exponha antes de protegê-lo e atualize com frequência. Só para balancear seus próprios servidores é mais do que o necessário. Não foi testado aqui.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[newapi.ai](https://www.newapi.ai) e a [documentação](https://docs.newapi.ai/en/docs) — descrição do projeto, lidas em 25 de dezembro de 2026.',
          '[README](https://github.com/QuantumNous/new-api), [arquivo Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) e [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — instalação, termos e licença.',
          '[Versão v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — publicada em 17 de dezembro de 2026.',
          'Alertas de segurança [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) e [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          'Issues [3389](https://github.com/QuantumNous/new-api/issues/3389) e [4543](https://github.com/QuantumNous/new-api/issues/4543) — relatos abertos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — um gateway para muitas APIs de modelos.',
          '[Análise do Olla](/pt/power-local-llm/olla-review) — um proxy para seus servidores de modelos.',
          '[Análise do LLM Router](/pt/power-local-llm/llm-router-review) — um gateway auto-hospedado.',
          '[Diretório de software de IA local](/pt/directory) — todas as ferramentas de IA local.',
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
    title: 'مراجعة New API: ملف Compose يأتي بكلمة مرور 123456',
    seoTitle: 'مراجعة New API: ملف Compose يأتي بكلمة مرور 123456',
    intro: 'New API بوابة ذكاء اصطناعي مفتوحة المصدر وذاتية الاستضافة من QuantumNous: ترسل إليها تطبيقاتك الطلبات فتمررها إلى المزودين أو خوادم النماذج المحلية التي تعدّها. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والمستودع وتنبيهاته الأمنية وقائمة المشكلات، وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة New API ولم تختبرها.',
    metaDescription: 'يستخدم ملف Compose في New API كلمة مرور تجريبية 123456 ويفتح المنفذ 3000. بوابة AGPL للنماذج السحابية والمحلية، مع تنبيهاتها الأمنية.',
    twitterDescription: 'New API وفق مصادرها: بوابة AGPL ذاتية الاستضافة للنماذج السحابية والمحلية. غيّر كلمات المرور التجريبية قبل التشغيل.',
    audience: 'من يريد عنواناً واحداً بمفاتيح وسجلات استخدام أمام عدة مزودي ذكاء اصطناعي وخوادم نماذج محلية.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة new api',
    targetKeywords: [
      'مراجعة new api',
      'newapi',
      'بوابة new-api',
      'quantumnous new api',
      'new api docker',
      'new api مقابل litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API بوابة AGPL مجانية تجمع كثيراً من مزودي الذكاء الاصطناعي وخوادم نماذجك خلف عنوان واحد، مع مستخدمين ومفاتيح وحصص وسجلات.** **ملف Compose يأتي بكلمات مرور تجريبية، فعدّله قبل التشغيل الأول.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تصلح New API للذكاء الاصطناعي المحلي؟',
        answer: 'نعم. فيها [قناة Ollama](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama)، وتذكر [ملاحظات الإصدار v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) قنوات جاهزة لـ vLLM وSGLang. تعمل النماذج على تلك الخوادم لا داخل New API.',
        bullets: [
          'يذهب الطلب إلى حيث تشير القناة التي أعددتها، محلياً أو سحابياً.',
          'للقنوات أولويات وأوزان، ويمكن إعادة المحاولة على قناة أخرى عند الفشل.',
          'قاعدة البيانات الافتراضية SQLite، وتعمل MySQL وPostgreSQL أيضاً.',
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
        label: 'ما هي New API',
        anchor: 'what-is-new-api',
      },
      {
        label: 'الحصول على New API',
        anchor: 'get-it',
      },
      {
        label: 'الميزات وفق المصادر',
        anchor: 'key-features',
      },
      {
        label: 'البيانات والحسابات',
        anchor: 'privacy',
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
            text: 'New API خادم بوابة يمنح تطبيقاتك عنوان API واحداً ويمرر كل طلب إلى مزود أو خادم نماذج مُعد.',
          },
          {
            type: 'plain-terms',
            text: 'تحتفظ بالمفاتيح الحقيقية في مكان واحد وتوزع مفاتيحك الخاصة وترى من استخدم ماذا.',
          },
        ],
        items: [
          'الإصدار: v1.0.0-rc.53، نُشر في 17 ديسمبر 2026 على [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)، مع تغييرات في الشيفرة حتى 24 ديسمبر، لذا لا حاجة إلى تحذير من توقف المشروع.',
          'الواجهات: صيغ OpenAI وAnthropic Messages وGemini من جهة العميل.',
          'الرخصة: AGPL-3.0 مع شروط إضافية لنسبة العمل، وتُتاح رخصة تجارية عند الطلب.',
          'التكلفة: البرنامج مجاني، وتدفع أنت للمزودين أو توفر عتادك.',
          'الأصل: يذكر ملف README أنها مطورة انطلاقاً من [One API](https://github.com/songquanpeng/one-api).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر. لم تشغّل PromptQuorum أداة New API، لذا لم تُقيَّم السرعة ولا الموثوقية ولا دقة الفوترة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: '**اقرأ ملف Compose قبل تشغيله: إنه قالب وليس إعداداً جاهزاً.**',
        items: [
          'كلمات المرور: يستخدم [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) القيمة 123456 لكل من PostgreSQL وRedis. يطلب README استبدالها وتعيين `SESSION_SECRET` عشوائي.',
          'المنفذ: ينشر الملف نفسه المنفذ 3000 على كل الواجهات. أما أمر الحاوية الواحدة في [README](https://github.com/QuantumNous/new-api) فيقتصر على 127.0.0.1.',
          'السجل الأمني: من التنبيهات المنشورة خلال 2026 [رسوم سالبة بسبب تجاوز في الأعداد الصحيحة](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) (حرج، أُصلح بدءاً من 1.0.0-rc.18) و[قائمة مستخدمين كشفت رمز وصول root](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57) (حرج، أُصلح في 1.0.0-rc.7). ابقَ على إصدار حديث.',
          'قناة Codex: يأخذ هذا النوع الاختياري من القنوات [رمز تسجيل دخول لحساب ChatGPT](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex) بدلاً من مفتاح API. يشترط README حسابات مشروعة والالتزام بشروط المزود، وتمرير اشتراك شخصي إلى آخرين قد يخالفها.',
          'البدائل: [LiteLLM](/ar/power-local-llm/litellm-review) لواجهات مزودين كثيرة، و[Olla](/ar/power-local-llm/olla-review) لموازنة خوادمك، و[Inference Gateway](/ar/power-local-llm/inference-gateway-review) بوابةً أصغر.',
        ],
        note: 'ما تضيفه هذه الصفحة: كلمات المرور التجريبية والمنفذ والتنبيهات الأمنية ومسألة الحسابات في مكان واحد. قُرئت المصادر في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'ما هي New API',
        content: [
          '**كُتبت New API بلغة Go ولها لوحة ويب للقنوات والنماذج والمستخدمين والاستهلاك.** ويقول المشروع إنه مخصص للاستخدام المشروع والمصرح به: شخصياً أو ضمن فريق أو شركة.',
          '[الموقع](https://www.newapi.ai) و[التوثيق](https://docs.newapi.ai/en/docs) تابعان للمشروع الذي يُطوَّر علناً على [GitHub](https://github.com/QuantumNous/new-api). وينبه README إلى أن الخدمة العامة أو إعادة البيع تتطلب أولاً تسجيلات وتراخيص وإذن المزود.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على New API',
        content: [
          '**الطريقة الموثقة هي Docker، وتضم صفحة الإصدارات أيضاً برامج خادم منفردة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '[أمر واحد في README](https://github.com/QuantumNous/new-api)، الصورة `calciumion/new-api`',
          },
          {
            'الخيار': 'Docker Compose',
            'طريقة الحصول عليه': '[ملف Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) مع PostgreSQL وRedis',
          },
          {
            'الخيار': 'ملفات تنفيذية',
            'طريقة الحصول عليه': '[Windows وmacOS وLinux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نعثر عليها في الموقع',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api)، رخصة AGPL-3.0',
          },
        ],
        note: 'بعد التشغيل الأول ينشئ معالج الإعداد حساب المسؤول، وفق README.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات وفق المصادر',
        content: [
          '**هذه النقاط مأخوذة من README وملاحظات الإصدار، ولم يُختبر أي منها.**',
        ],
        items: [
          '**التوجيه.** ربط النماذج وأولويات القنوات وأوزانها وإعادة المحاولة وعدة مفاتيح لكل مزود.',
          '**التكاليف.** حصص وسجلات استخدام واحتساب التخزين المؤقت وقواعد تسعير حسب فئة المستخدم.',
          '**الوصول.** مستخدمون ومجموعات وقيود على المفاتيح وتسجيل دخول موحد ومفاتيح مرور وتحقق بخطوتين.',
          '**مهام الوسائط.** إضافات JavaScript لأعمال الصور والفيديو.',
          '**لغات اللوحة.** الإنجليزية والصينية المبسطة والتقليدية والفرنسية واليابانية والروسية والفيتنامية، ولا ترد العربية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'البيانات والحسابات',
        content: [
          '**يمر كل طلب ورد عبر خادم New API ثم إلى الوجهة التي تختارها.** مع قناة Ollama أو vLLM فقط تبقى حركة النموذج على خوادمك، أما القناة السحابية فترسلها إلى المزود.',
          'يحتفظ الخادم بسجلات الاستخدام ويخزن مفاتيح المزودين في قاعدة بياناته، فاحمها وانسخها احتياطياً. ووفق [إشعار AGPL](https://github.com/QuantumNous/new-api/blob/main/NOTICE) يجب أن تحتفظ النسخ المعدلة بنسبة العمل ورابط المشروع.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة والفوترة.** لم يُشغَّل شيء ولم يُقَس هنا.',
          '**الاتصالات الخارجة.** لم نفحص ما إذا كان الخادم يتصل بخدمات أخرى من تلقاء نفسه.',
          '**بلاغات مفتوحة من مستخدمين.** تذكر [المشكلة 3389](https://github.com/QuantumNous/new-api/issues/3389) استهلاكاً أعلى للرموز مع Codex CLI عبر New API مقارنة بالاتصال المباشر، وتذكر [المشكلة 4543](https://github.com/QuantumNous/new-api/issues/4543) خطأ في Claude Code مع وجهة DeepSeek. لم نُعِد إنتاج أي منهما.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'Freemium / MIT',
            'الفرق الرئيسي': 'بوابة لأكثر من 100 واجهة مزود مع تتبع التكلفة',
          },
          {
            'التطبيق': '[Olla](/ar/power-local-llm/olla-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'توازن الحمل بين خوادمك دون فوترة مستخدمين',
          },
          {
            'التطبيق': '[LLM Router](/ar/power-local-llm/llm-router-review)',
            'المنصات': 'Linux',
            'السعر / الرخصة': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'بوابة أصغر لـ Ollama وvLLM والسحابة',
          },
        ],
        note: 'تحقق من الإصدار الحالي لكل مشروع قبل الاختيار؛ لم يُختبر أي منها مقابل New API.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تشغّل New API النماذج بنفسها؟',
            a: 'لا. إنها تمرر الطلبات إلى المزودين أو إلى خادم نماذج مثل Ollama.',
          },
          {
            q: 'هل يمكن لشركة استخدامها مجاناً؟',
            a: 'تسمح رخصة AGPL بذلك إذا استوفيت التزاماتها، وللمنظمات التي لا تستطيع استخدام برمجيات AGPL يعرض README رخصة تجارية. وهذا ليس استشارة قانونية.',
          },
          {
            q: 'لماذا يحمل رقم الإصدار rc؟',
            a: 'لا تزال الإصدارات موسومة بأنها مرشحة للإطلاق، فاقرأ الملاحظات وخذ نسخة احتياطية قبل التحديث.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'تناسب New API من يحتاج إلى حسابات ومفاتيح وحصص وسجلات أمام عدة خدمات ذكاء اصطناعي، منها المحلية. استبدل كلمات المرور التجريبية، ولا تعرضها على الشبكة قبل تأمينها، وحدّثها كثيراً. أما لمجرد موازنة خوادمك فهي أكثر مما تحتاج. لم تُختبر هنا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[newapi.ai](https://www.newapi.ai) و[التوثيق](https://docs.newapi.ai/en/docs) — وصف المشروع، قُرئا في 25 ديسمبر 2026.',
          '[README](https://github.com/QuantumNous/new-api) و[ملف Compose](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) و[NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — الإعداد والشروط والرخصة.',
          '[الإصدار v1.0.0-rc.53](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — نُشر في 17 ديسمبر 2026.',
          'التنبيهان الأمنيان [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) و[GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          'المشكلتان [3389](https://github.com/QuantumNous/new-api/issues/3389) و[4543](https://github.com/QuantumNous/new-api/issues/4543) — بلاغات مفتوحة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — بوابة لواجهات نماذج كثيرة.',
          '[مراجعة Olla](/ar/power-local-llm/olla-review) — وسيط لخوادم نماذجك.',
          '[مراجعة LLM Router](/ar/power-local-llm/llm-router-review) — بوابة ذاتية الاستضافة.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — كل أدوات الذكاء الاصطناعي المحلي.',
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
    title: 'New API 评测：Compose 默认密码123456',
    seoTitle: 'New API 评测：Compose 默认密码123456',
    intro: 'New API 是 QuantumNous 的开源自托管 AI 网关：应用把请求发给它，它再转给您配置的服务商或本地模型服务器。本文依据官网、文档、代码仓库、安全公告和问题列表撰写，查阅日期为2026年12月25日；PromptQuorum 没有安装或测试过 New API。',
    metaDescription: 'New API 的 Compose 文件使用示例密码 123456，并对外开放 3000 端口。本文介绍这款面向云端与本地模型的 AGPL 网关、部署前应改的设置及安全公告。',
    twitterDescription: '根据公开资料介绍 New API：面向云端与本地模型的自托管 AGPL 网关。启动前请先改掉示例密码。',
    audience: '希望在多个 AI 服务商和本地模型服务器前放一个带密钥与用量日志的统一入口的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api 评测',
    targetKeywords: [
      'new api 评测',
      'newapi',
      'new-api 网关',
      'quantumnous new api',
      'new api docker 部署',
      'new api 对比 litellm',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API 是免费的 AGPL 网关，把众多 AI 服务商和您自己的模型服务器集中到一个地址，并提供用户、密钥、额度和日志管理。** **它的 Compose 文件带有示例密码，首次启动前请先修改。**',
    quickAnswerTop: {
      zh: {
        question: 'New API 能用于本地 AI 吗？',
        answer: '可以。它有 [Ollama 渠道](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama)，[v1.0.0-rc.53 的发布说明](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)还提到 vLLM 和 SGLang 的预设渠道。模型运行在这些服务器上，而不是在 New API 内部。',
        bullets: [
          '请求发往哪里取决于您配置的渠道，可以是本地也可以是云端。',
          '渠道支持优先级和权重，失败的调用可换渠道重试。',
          '默认数据库是 SQLite，也支持 MySQL 和 PostgreSQL。',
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
        label: 'New API 是什么',
        anchor: 'what-is-new-api',
      },
      {
        label: '如何获取 New API',
        anchor: 'get-it',
      },
      {
        label: '资料中的功能',
        anchor: 'key-features',
      },
      {
        label: '数据与账户',
        anchor: 'privacy',
      },
      {
        label: '我们无法核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '替代方案',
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
            text: 'New API 是一个网关服务器，为应用提供统一的 API 地址，并把每个请求转发给已配置的服务商或模型服务器。',
          },
          {
            type: 'plain-terms',
            text: '真实的服务商密钥集中保管，您另发自己的密钥，并能看到谁用了什么。',
          },
        ],
        items: [
          '版本：v1.0.0-rc.53 于2026年12月17日在 [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) 发布，代码改动持续到12月24日，因此无需停更警告。',
          'API：客户端侧支持 OpenAI、Anthropic Messages 和 Gemini 格式。',
          '许可证：AGPL-3.0 并附加署名条款；可申请商业许可。',
          '费用：软件免费；服务商费用或自有硬件由您承担。',
          '来源：据 README，它基于 [One API](https://github.com/songquanpeng/one-api) 开发。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于公开资料。PromptQuorum 没有运行过 New API，因此未评估速度、稳定性和计费准确性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**运行前先读一遍 Compose 文件：它只是模板，并非可直接上线的配置。**',
        items: [
          '密码：[docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) 为 PostgreSQL 和 Redis 设置了 123456。README 要求替换，并设置随机的 `SESSION_SECRET`。',
          '端口：同一文件把 3000 端口发布到所有网络接口。[README](https://github.com/QuantumNous/new-api) 中的单容器命令只绑定 127.0.0.1。',
          '安全记录：2026年发布的公告包括[整数溢出导致负数扣费](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr)（严重，1.0.0-rc.18 起修复）和[用户列表泄露 root 访问令牌](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57)（严重，1.0.0-rc.7 修复）。请使用较新的版本。',
          'Codex 渠道：这种可选渠道使用 [ChatGPT 账户的登录令牌](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex)而非 API 密钥。README 要求账户来源合法并遵守服务商条款；把个人订阅转给他人使用可能违反条款。',
          '替代方案：需要大量服务商接口可看 [LiteLLM](/zh/power-local-llm/litellm-review)，在自有服务器间做负载均衡可看 [Olla](/zh/power-local-llm/olla-review)，想要更小的网关可看 [Inference Gateway](/zh/power-local-llm/inference-gateway-review)。',
        ],
        note: '本页补充：把示例密码、端口绑定、安全公告和账户问题放在一处。资料查阅于2026年12月25日。',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'New API 是什么',
        content: [
          '**New API 用 Go 编写，带有管理渠道、模型、用户和用量的网页控制台。** 项目称其面向合法授权的个人、团队或企业内部使用。',
          '[官网](https://www.newapi.ai)和[文档](https://docs.newapi.ai/en/docs)属于该项目，开发过程公开在 [GitHub](https://github.com/QuantumNous/new-api)。README 提醒：对外提供服务或转售前，需先完成备案、许可和上游授权。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取 New API',
        content: [
          '**文档推荐用 Docker；发布页面另提供单独的服务器程序。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'Docker',
            '获取途径': '[README 中的单条命令](https://github.com/QuantumNous/new-api)，镜像 `calciumion/new-api`',
          },
          {
            '方式': 'Docker Compose',
            '获取途径': '含 PostgreSQL 和 Redis 的 [Compose 文件](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml)',
          },
          {
            '方式': '可执行文件',
            '获取途径': '[Windows、macOS、Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            '方式': '官网',
            '获取途径': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '官网上未找到',
          },
          {
            '方式': '源代码',
            '获取途径': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api)，AGPL-3.0',
          },
        ],
        note: '据 README，首次启动后通过设置向导创建管理员账户。',
      },
      features: {
        id: 'key-features',
        title: '资料中的功能',
        content: [
          '**以下内容来自 README 和发布说明，均未经测试。**',
        ],
        items: [
          '**路由。** 模型映射、渠道优先级与权重、重试，以及每个上游多个密钥。',
          '**成本。** 额度、用量日志、缓存计费和按用户层级的定价规则。',
          '**访问控制。** 用户、分组、密钥限制、单点登录、通行密钥和双重验证。',
          '**媒体任务。** 用于图像和视频任务的 JavaScript 插件。',
          '**控制台语言。** 简体与繁体中文、英语、法语、日语、俄语和越南语。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据与账户',
        content: [
          '**每条提示词和回复都会经过您的 New API 服务器，再发往所选目标。** 只配置 Ollama 或 vLLM 渠道时，模型流量留在您自己的服务器上；云端渠道则会发给服务商。',
          '服务器记录用量日志，并把上游密钥存入数据库，请做好保护和备份。根据 [AGPL 附加声明](https://github.com/QuantumNous/new-api/blob/main/NOTICE)，修改版还须保留作者署名和项目链接。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**速度与计费。** 本文没有运行或测量。',
          '**对外连接。** 未检查服务器本身是否会连接其他服务。',
          '**未解决的用户报告。** [Issue 3389](https://github.com/QuantumNous/new-api/issues/3389) 称经 New API 使用 Codex CLI 比直连消耗更多 token，[Issue 4543](https://github.com/QuantumNous/new-api/issues/4543) 称 Claude Code 对接 DeepSeek 上游时报错。两者均未复现。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': 'Freemium / MIT',
            '主要区别': '覆盖100多个服务商接口并跟踪成本',
          },
          {
            '应用': '[Olla](/zh/power-local-llm/olla-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '侧重自有服务器负载均衡，不做用户计费',
          },
          {
            '应用': '[LLM Router](/zh/power-local-llm/llm-router-review)',
            '平台': 'Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '面向 Ollama、vLLM 和云端的更小网关',
          },
        ],
        note: '选择前请查看各项目的当前版本；它们均未与 New API 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'New API 自己运行模型吗？',
            a: '不运行。它把请求转给服务商或 Ollama 这类模型服务器。',
          },
          {
            q: '企业可以免费使用吗？',
            a: '在履行 AGPL 义务的前提下可以；对无法使用 AGPL 软件的组织，README 提供商业许可。本文不构成法律建议。',
          },
          {
            q: '版本号里为什么有 rc？',
            a: '目前的发布仍标为候选版本，更新前请阅读说明并备份。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'New API 适合需要在多个 AI 服务（含本地服务）前设置账户、密钥、额度和日志的人。请换掉示例密码，做好防护前不要对外开放，并经常更新。如果只是在自有服务器间做负载均衡，它就显得过重。本文未做测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[newapi.ai](https://www.newapi.ai) 与[文档](https://docs.newapi.ai/en/docs) — 项目说明，查阅于2026年12月25日。',
          '[README](https://github.com/QuantumNous/new-api)、[Compose 文件](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) 和 [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — 部署、条款与许可证。',
          '[v1.0.0-rc.53 版本](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — 2026年12月17日发布。',
          '安全公告 [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr) 和 [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57)。',
          'Issue [3389](https://github.com/QuantumNous/new-api/issues/3389) 和 [4543](https://github.com/QuantumNous/new-api/issues/4543) — 未解决的报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review) — 汇集多种模型接口的网关。',
          '[Olla 评测](/zh/power-local-llm/olla-review) — 面向自有模型服务器的代理。',
          '[LLM Router 评测](/zh/power-local-llm/llm-router-review) — 自托管网关。',
          '[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具。',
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
    title: 'New API 리뷰: Compose 기본 비밀번호 123456',
    seoTitle: 'New API 리뷰: Compose 기본 비밀번호 123456',
    intro: 'New API는 QuantumNous가 만드는 오픈 소스 자체 호스팅 AI 게이트웨이입니다. 앱이 요청을 보내면 설정해 둔 제공업체나 로컬 모델 서버로 전달합니다. 이 글은 2026년 12월 25일에 공식 웹사이트, 문서, 저장소, 보안 권고, 이슈를 읽고 작성했으며, PromptQuorum은 New API를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'New API의 Compose 파일은 예시 비밀번호 123456을 쓰고 3000번 포트를 엽니다. 클라우드와 로컬 모델용 AGPL 게이트웨이의 설정 주의점과 보안 권고를 정리했습니다.',
    twitterDescription: '공개 자료로 본 New API: 클라우드와 로컬 모델을 위한 자체 호스팅 AGPL 게이트웨이입니다. 실행 전에 예시 비밀번호를 바꾸십시오.',
    audience: '여러 AI 제공업체와 로컬 모델 서버 앞에 키와 사용 로그를 갖춘 하나의 주소를 두려는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'new api 리뷰',
    targetKeywords: [
      'new api 리뷰',
      'newapi',
      'new-api 게이트웨이',
      'quantumnous new api',
      'new api docker',
      'new api litellm 비교',
      'new api ollama',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**New API는 여러 AI 제공업체와 직접 운영하는 모델 서버를 하나의 주소로 묶는 무료 AGPL 게이트웨이로, 사용자, 키, 할당량, 로그를 관리합니다.** **Compose 파일에는 예시 비밀번호가 들어 있으니 처음 실행하기 전에 수정하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'New API를 로컬 AI에 쓸 수 있습니까?',
        answer: '가능합니다. [Ollama 채널](https://github.com/QuantumNous/new-api/tree/main/relay/channel/ollama)이 있고, [v1.0.0-rc.53 릴리스 노트](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)에는 vLLM과 SGLang용 프리셋 채널도 언급되어 있습니다. 모델은 그 서버에서 실행되며 New API 안에서 돌지 않습니다.',
        bullets: [
          '요청은 설정한 채널이 가리키는 로컬 또는 클라우드로 전달됩니다.',
          '채널에는 우선순위와 가중치가 있으며, 실패한 호출은 다른 채널에서 다시 시도할 수 있습니다.',
          '기본 데이터베이스는 SQLite이며 MySQL과 PostgreSQL도 지원합니다.',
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
        label: 'New API란',
        anchor: 'what-is-new-api',
      },
      {
        label: 'New API 받는 방법',
        anchor: 'get-it',
      },
      {
        label: '자료에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터와 계정',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 내용',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안',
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
            text: 'New API는 앱에 하나의 API 주소를 제공하고 각 요청을 설정된 제공업체나 모델 서버로 전달하는 게이트웨이 서버입니다.',
          },
          {
            type: 'plain-terms',
            text: '실제 API 키는 한곳에 두고, 직접 발급한 키를 나눠 준 뒤 누가 무엇을 썼는지 확인합니다.',
          },
        ],
        items: [
          '버전: v1.0.0-rc.53은 2026년 12월 17일 [GitHub](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)에 공개되었고 12월 24일까지 코드가 변경되어, 업데이트 중단 경고는 필요하지 않습니다.',
          'API: 클라이언트 쪽에서 OpenAI, Anthropic Messages, Gemini 형식을 지원합니다.',
          '라이선스: 저작자 표시 조항이 추가된 AGPL-3.0이며, 상용 라이선스는 요청 시 제공됩니다.',
          '비용: 소프트웨어는 무료이고 제공업체 요금이나 하드웨어는 직접 부담합니다.',
          '기원: README에 따르면 [One API](https://github.com/songquanpeng/one-api)를 바탕으로 개발되었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자료를 바탕으로 한 리뷰입니다. PromptQuorum은 New API를 실행하지 않았으므로 속도, 안정성, 과금 정확도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: '**실행 전에 Compose 파일을 읽으십시오. 완성된 설정이 아니라 견본입니다.**',
        items: [
          '비밀번호: [docker-compose.yml](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml)은 PostgreSQL과 Redis에 123456을 사용합니다. README는 이를 바꾸고 임의의 `SESSION_SECRET`을 설정하라고 안내합니다.',
          '포트: 같은 파일은 3000번 포트를 모든 네트워크 인터페이스에 공개합니다. [README](https://github.com/QuantumNous/new-api)의 단일 컨테이너 명령은 127.0.0.1에만 바인딩합니다.',
          '보안 이력: 2026년에 공개된 권고에는 [정수 오버플로로 인한 음수 과금](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr)(치명적, 1.0.0-rc.18부터 수정)과 [root 액세스 토큰이 노출되는 사용자 목록](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57)(치명적, 1.0.0-rc.7에서 수정)이 있습니다. 최신 버전을 유지하십시오.',
          'Codex 채널: 이 선택형 채널은 API 키 대신 [ChatGPT 계정의 로그인 토큰](https://github.com/QuantumNous/new-api/tree/main/relay/channel/codex)을 사용합니다. README는 정당한 계정과 제공업체 약관 준수를 요구합니다. 개인 구독을 다른 사람에게 넘겨 쓰게 하면 약관 위반이 될 수 있습니다.',
          '대안: 많은 제공업체 API에는 [LiteLLM](/ko/power-local-llm/litellm-review), 자체 서버 간 부하 분산에는 [Olla](/ko/power-local-llm/olla-review), 더 작은 게이트웨이로는 [Inference Gateway](/ko/power-local-llm/inference-gateway-review)가 있습니다.',
        ],
        note: '이 페이지가 더하는 점: 예시 비밀번호, 포트, 보안 권고, 계정 관련 주의를 한곳에 모았습니다. 2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-new-api',
        title: 'New API란',
        content: [
          '**New API는 Go로 작성되었고 채널, 모델, 사용자, 사용량을 관리하는 웹 콘솔을 갖추고 있습니다.** 프로젝트는 개인, 팀, 기업의 합법적이고 승인된 사용을 전제로 한다고 설명합니다.',
          '[웹사이트](https://www.newapi.ai)와 [문서](https://docs.newapi.ai/en/docs)는 프로젝트의 것이며 개발은 [GitHub](https://github.com/QuantumNous/new-api)에서 공개적으로 진행됩니다. README는 공개 서비스나 재판매를 하려면 먼저 신고, 허가, 제공업체의 승인이 필요하다고 경고합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'New API 받는 방법',
        content: [
          '**문서가 안내하는 방법은 Docker이며, 릴리스 페이지에는 단독 서버 프로그램도 있습니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': 'Docker',
            '받는 곳': '[README의 명령 한 줄](https://github.com/QuantumNous/new-api), 이미지 `calciumion/new-api`',
          },
          {
            '방법': 'Docker Compose',
            '받는 곳': 'PostgreSQL과 Redis가 포함된 [Compose 파일](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml)',
          },
          {
            '방법': '실행 파일',
            '받는 곳': '[Windows, macOS, Linux](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53)',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[newapi.ai](https://www.newapi.ai)',
          },
          {
            '방법': '개인정보 처리방침',
            '받는 곳': '웹사이트에서 찾지 못했습니다',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[github.com/QuantumNous/new-api](https://github.com/QuantumNous/new-api), AGPL-3.0',
          },
        ],
        note: 'README에 따르면 처음 실행한 뒤 설정 마법사에서 관리자 계정을 만듭니다.',
      },
      features: {
        id: 'key-features',
        title: '자료에 나온 기능',
        content: [
          '**아래 내용은 README와 릴리스 노트에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**라우팅.** 모델 매핑, 채널 우선순위와 가중치, 재시도, 제공업체당 여러 키.',
          '**비용.** 할당량, 사용 로그, 캐시 정산, 사용자 등급별 요금 규칙.',
          '**접근 관리.** 사용자, 그룹, 키 제한, 통합 로그인, 패스키, 2단계 인증.',
          '**미디어 작업.** 이미지와 영상 작업용 JavaScript 플러그인.',
          '**콘솔 언어.** 영어, 중국어(간체와 번체), 프랑스어, 일본어, 러시아어, 베트남어이며 README 목록에 한국어는 없습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터와 계정',
        content: [
          '**모든 프롬프트와 응답은 New API 서버를 거쳐 선택한 대상으로 전달됩니다.** Ollama나 vLLM 채널만 쓰면 모델 트래픽이 자체 서버 안에 머물고, 클라우드 채널은 해당 업체로 보냅니다.',
          '서버는 사용 로그를 남기고 제공업체 키를 데이터베이스에 저장하므로 보호하고 백업하십시오. [AGPL 추가 고지](https://github.com/QuantumNous/new-api/blob/main/NOTICE)에 따르면 수정 버전은 저작자 표시와 프로젝트 링크도 유지해야 합니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**속도와 과금.** 이 글에서는 실행하거나 측정하지 않았습니다.',
          '**외부 연결.** 서버가 스스로 다른 서비스에 접속하는지는 살펴보지 않았습니다.',
          '**해결되지 않은 사용자 보고.** [이슈 3389](https://github.com/QuantumNous/new-api/issues/3389)는 New API를 거친 Codex CLI가 직접 연결보다 토큰을 더 쓴다고, [이슈 4543](https://github.com/QuantumNous/new-api/issues/4543)는 DeepSeek 대상의 Claude Code에서 오류가 난다고 보고합니다. 둘 다 재현하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'Freemium / MIT',
            '주요 차이': '100개 이상의 제공업체 API와 비용 추적',
          },
          {
            '앱': '[Olla](/ko/power-local-llm/olla-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '자체 서버 부하 분산 중심, 사용자 과금 없음',
          },
          {
            '앱': '[LLM Router](/ko/power-local-llm/llm-router-review)',
            '플랫폼': 'Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': 'Ollama, vLLM, 클라우드용의 더 작은 게이트웨이',
          },
        ],
        note: '선택하기 전에 각 프로젝트의 최신 버전을 확인하십시오. New API와 비교 테스트한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'New API가 직접 모델을 실행합니까?',
            a: '아닙니다. 제공업체나 Ollama 같은 모델 서버로 요청을 전달합니다.',
          },
          {
            q: '회사에서 무료로 쓸 수 있습니까?',
            a: 'AGPL의 의무를 지키면 가능합니다. AGPL 소프트웨어를 쓸 수 없는 조직을 위해 README는 상용 라이선스를 안내합니다. 이는 법률 자문이 아닙니다.',
          },
          {
            q: '버전에 rc가 붙는 이유는 무엇입니까?',
            a: '릴리스가 아직 출시 후보로 표시되어 있습니다. 업데이트 전에 노트를 읽고 백업하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'New API는 로컬을 포함한 여러 AI 서비스 앞에 계정, 키, 할당량, 로그가 필요한 경우에 맞습니다. 예시 비밀번호를 바꾸고, 보안을 갖추기 전에는 외부에 열지 말며, 자주 업데이트하십시오. 자체 서버의 부하 분산만 필요하다면 과합니다. 이 글에서는 테스트하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[newapi.ai](https://www.newapi.ai)와 [문서](https://docs.newapi.ai/en/docs) — 프로젝트 설명, 2026년 12월 25일 확인.',
          '[README](https://github.com/QuantumNous/new-api), [Compose 파일](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml), [NOTICE](https://github.com/QuantumNous/new-api/blob/main/NOTICE) — 설치, 조건, 라이선스.',
          '[v1.0.0-rc.53 릴리스](https://github.com/QuantumNous/new-api/releases/tag/v1.0.0-rc.53) — 2026년 12월 17일 공개.',
          '보안 권고 [GHSA-8r8v-xf7q-rcpr](https://github.com/QuantumNous/new-api/security/advisories/GHSA-8r8v-xf7q-rcpr)와 [GHSA-6x2c-phff-wx57](https://github.com/QuantumNous/new-api/security/advisories/GHSA-6x2c-phff-wx57).',
          '이슈 [3389](https://github.com/QuantumNous/new-api/issues/3389)와 [4543](https://github.com/QuantumNous/new-api/issues/4543) — 미해결 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 모델 API를 위한 게이트웨이.',
          '[Olla 리뷰](/ko/power-local-llm/olla-review) — 자체 모델 서버용 프록시.',
          '[LLM Router 리뷰](/ko/power-local-llm/llm-router-review) — 자체 호스팅 게이트웨이.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 모든 로컬 AI 도구.',
        ],
      },
    },
  },
}
