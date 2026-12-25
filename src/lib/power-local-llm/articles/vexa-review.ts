// Vexa Review
// Slug: vexa-review
// Companion to: meetily-review, anarlog-review, transcriptionsuite-review
// Sources read 2026-12-25 (no hands-on testing): repository, docs.vexa.ai, vexa.ai. Hosted prices are vendor-billed USD.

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
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://vexa.ai',
    nugget: {
      angle: 'self-hosted, but speech-to-text may not be',
      fact: 'The architecture review says self-hosting the control plane does not by itself make the deployment zero-egress: the quickstart hands out a hosted speech-to-text token.',
      sourceUrl: 'https://docs.vexa.ai/architecture/evaluation',
      readDate: '2026-12-25',
    },
    title: 'Vexa Review: Self-Hosted, but Speech-to-Text May Not Be',
    seoTitle: 'Vexa Review: Self-Hosted, but Speech-to-Text May Not Be',
    intro: '[Vexa](https://vexa.ai) is an open-source meeting bot and transcription API from Vexa.ai Inc. for Google Meet, Microsoft Teams and Zoom. This review covers version 0.12.28 and is based on the repository, the documentation and the website, read on 25 December 2026; PromptQuorum has not installed or tested Vexa.',
    metaDescription: 'Vexa review: open-source meeting bot you can self-host. Where the audio goes by default, what consent you need to handle and what is not built yet.',
    twitterDescription: 'Vexa review: a self-hostable meeting bot and transcription API, with the default audio path and the gaps to check first.',
    audience: 'Developers and IT teams who want to run a meeting bot themselves and need to know where audio goes and which safeguards they must add.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vexa review',
    targetKeywords: [
      'Vexa review',
      'vexa',
      'vexa self hosted',
      'vexa meeting bot',
      'vexa transcription api',
      'vexa privacy',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexa sends a visible bot into Meet, Teams or Zoom calls and returns live transcripts with speaker names through an API.** **To keep audio on your own infrastructure, you also have to run your own speech-to-text service.**',
    quickAnswerTop: {
      en: {
        question: 'Can Vexa run entirely on your own servers?',
        answer: 'The documentation says yes, when you point Vexa at your own transcription unit or endpoint and your own language model. The quickstart instead hands you a hosted transcription token.',
        bullets: [
          'Runs as Docker containers or on Kubernetes.',
          'A hosted service is also sold.',
          'Code is Apache 2.0.',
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
        label: 'Before You Install Vexa',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Vexa?',
        anchor: 'what-is-vexa',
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
        label: 'Features in the Sources',
        anchor: 'key-features',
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
            text: 'Vexa is server software that joins video meetings as a participant and turns what is said into text.',
          },
          {
            type: 'plain-terms',
            text: 'You start it with Docker, give it a meeting link, and a bot joins and writes down who said what.',
          },
        ],
        items: [
          'Maintenance: version 0.12.28 was released on 9 October 2026 and the newest commit is dated 25 December 2026, so no stale-project warning applies.',
          'Scope: meeting bots, transcripts, recordings, an MCP endpoint and, when self-hosted, agents that build Markdown notes.',
          'Licence: Apache 2.0.',
          'Maker: Vexa.ai Inc., a Delaware corporation.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Vexa',
        content: '**The defaults decide where your meeting goes.**',
        items: [
          '**Speech-to-text.** The [architecture review](https://docs.vexa.ai/architecture/evaluation) says self-hosting alone does not stop audio from leaving: the quickstart uses a hosted token. The maker’s [security page](https://vexa.ai/security) says that default runs on Cloudflare Workers AI.',
          '**Hosted service.** The [privacy notice](https://vexa.ai/legal/privacy) says data is stored in the United States and recording is on unless a request turns it off.',
          '**Consent.** The maker states that Vexa has no consent or notice feature. Telling participants, and getting consent where the law requires it, is up to you.',
          '**Agent network access.** The [security notes](https://docs.vexa.ai/security-compliance) say agent containers can reach the internet unless your firewall or cluster stops them.',
          '**Alternatives.** For a desktop tool without a meeting bot, see the table below.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not run Vexa.',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'What Is Vexa?',
        content: [
          '**Vexa runs a browser container per meeting that captures audio and streams a transcript.** The README marks Meet, Teams and Zoom as production and says Jitsi support still needs live validation.',
          'Self-hosted installs also offer agents that file meetings into a git repository of Markdown notes. The [documentation](https://docs.vexa.ai) says the hosted service does not run these agents.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Self-hosting is a command-line setup; the hosted service needs only an account and an API key.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Self-host',
            Details: 'Clone the [repository](https://github.com/Vexa-ai/vexa), then run `make all`',
          },
          {
            Option: 'Single container',
            Details: '`make lite`, described in the README',
          },
          {
            Option: 'Hosted prices',
            Details: '[Pricing](https://vexa.ai/pricing): $12 per seat a month, or $0.30 per bot hour plus $0.20 for transcription',
          },
          {
            Option: 'Website',
            Details: '[vexa.ai](https://vexa.ai)',
          },
          {
            Option: 'Documentation',
            Details: '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            Option: 'Privacy notice',
            Details: '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: 'The pricing page lists self-hosting with no licence fee.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**You need Docker 26 or newer, and a transcription service for any text output.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Software',
            'What the sources say': 'make, git and Docker engine 26 or newer',
          },
          {
            Item: 'Operating system',
            'What the sources say': 'Ubuntu 24.04 for production; Mac with Docker Desktop for trials',
          },
          {
            Item: 'Apple Silicon',
            'What the sources say': 'Treated as experimental: arm64 images are not validated in release checks',
          },
          {
            Item: 'Transcription',
            'What the sources say': 'A separate unit, GPU by default with a CPU compose file',
          },
          {
            Item: 'Agent model',
            'What the sources say': 'Anthropic, or your own model through a compatible gateway',
          },
        ],
        note: 'The project publishes no minimum RAM for self-hosting in the pages read.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**Taken from the README and documentation; none has been tested.**',
        ],
        items: [
          '**Speaker-attributed live transcripts.** The project says a speaker name can be left empty, about 4 to 7 percent of rows under heavy crosstalk.',
          '**REST API and MCP endpoint** for scripts and AI clients.',
          '**Calendar sync** so bots join planned meetings.',
          '**Recordings** stored in your own S3-compatible storage.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers** who want meeting transcripts inside their own product.',
          '**IT teams** that must keep recordings on company servers.',
          '**Not for** people who want a notetaker without any server work.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Transcript accuracy and latency.**',
          '**A fully offline run.** The maker itself says it has never run Vexa on a disconnected network.',
          '**Security certification.** The maker lists no external audit or published penetration test, and encryption at rest for transcripts is not built yet.',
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
            App: '[Meetily](/power-local-llm/meetily-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Desktop app that records locally, no meeting bot',
          },
          {
            App: '[Anarlog](/power-local-llm/anarlog-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Bot-free meeting notepad',
          },
          {
            App: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Local speech-to-text with speaker labels',
          },
        ],
        note: 'Compare current terms on each project’s page; none was tested against Vexa.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does the bot join meetings secretly?',
            a: 'According to the maker, no: it joins as a participant under the name you give it, and Teams or Meet hosts may have to admit it.',
          },
          {
            q: 'Which meeting platforms work?',
            a: 'Google Meet, Microsoft Teams and Zoom are listed as production. Jitsi capture is described as not yet validated live.',
          },
          {
            q: 'Do I need a GPU?',
            a: 'Not for the main stack. The separate transcription unit is built for a GPU, and the repository also ships a CPU variant.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vexa suits developers and IT teams that want a meeting bot and transcription API under a permissive licence on their own servers. Point it at your own speech-to-text before real meetings, decide how participants are informed, and restrict agent network access. If you only want personal meeting notes, a desktop tool is simpler.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Vexa repository](https://github.com/Vexa-ai/vexa): README, transcription unit and releases, read 25 December 2026.',
          '[Architecture review](https://docs.vexa.ai/architecture/evaluation), [security notes](https://docs.vexa.ai/security-compliance) and [deployment](https://docs.vexa.ai/deployment), read 25 December 2026.',
          '[Security page](https://vexa.ai/security), [pricing](https://vexa.ai/pricing), [privacy notice](https://vexa.ai/legal/privacy) and [terms](https://vexa.ai/legal/terms), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Meetily Review](/power-local-llm/meetily-review)',
          '[Anarlog Review](/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review)',
          '[Local LLM Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Vexa Review: Self-Hosted, but Speech-to-Text May Not Be',
      description: 'Vexa review: open-source meeting bot you can self-host. Where the audio goes by default, what consent you need to handle and what is not built yet.',
      url: 'https://www.promptquorum.com/power-local-llm/vexa-review',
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
        audienceType: 'Developers evaluating a self-hosted meeting transcription API',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Vexa',
        },
        {
          '@type': 'Thing',
          name: 'Meeting transcription',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
        {
          '@type': 'Thing',
          name: 'Vexa.ai Inc.',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vexa-review',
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
          name: 'Vexa Review',
          item: 'https://www.promptquorum.com/power-local-llm/vexa-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexa Review: selbst gehostet, Spracherkennung nicht immer',
    seoTitle: 'Vexa Review: selbst gehostet, doch Audio kann rausgehen',
    intro: '[Vexa](https://vexa.ai) ist ein quelloffener Meeting-Bot mit Transkriptions-API der Vexa.ai Inc. für Google Meet, Microsoft Teams und Zoom. Diese Übersicht behandelt Version 0.12.28 und stützt sich auf Repository, Dokumentation und Website, gelesen am 25. Dezember 2026; PromptQuorum hat Vexa weder installiert noch getestet.',
    metaDescription: 'Vexa Review: selbst hostbarer Meeting-Bot. Wohin das Audio standardmäßig geht, was Sie zur Einwilligung regeln müssen und welche Funktionen noch fehlen.',
    twitterDescription: 'Vexa Review: selbst hostbarer Meeting-Bot mit Transkriptions-API, samt Audioweg und offenen Punkten.',
    audience: 'Entwickler und IT-Teams, die einen Meeting-Bot selbst betreiben wollen und wissen müssen, wohin Audio geht und welche Schutzmaßnahmen sie ergänzen müssen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vexa Review',
    targetKeywords: [
      'Vexa Review',
      'vexa',
      'vexa selbst hosten',
      'vexa meeting bot',
      'vexa transkription api',
      'vexa datenschutz',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexa schickt einen sichtbaren Bot in Meet-, Teams- oder Zoom-Termine und liefert Live-Transkripte mit Sprechernamen über eine API.** **Damit das Audio auf Ihrer Infrastruktur bleibt, müssen Sie auch die Spracherkennung selbst betreiben.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Vexa vollständig auf eigenen Servern?',
        answer: 'Laut Dokumentation ja, wenn Sie Vexa auf eine eigene Transkriptionseinheit oder einen eigenen Endpunkt und ein eigenes Sprachmodell richten. Der Schnellstart gibt Ihnen stattdessen ein Token für gehostete Transkription.',
        bullets: [
          'Läuft als Docker-Container oder auf Kubernetes.',
          'Ein gehosteter Dienst wird ebenfalls verkauft.',
          'Der Code steht unter Apache 2.0.',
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
        label: 'Bevor Sie Vexa installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Vexa?',
        anchor: 'what-is-vexa',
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
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Für wen es passt',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Vexa ist Serversoftware, die als Teilnehmer in Videokonferenzen geht und Gesprochenes in Text wandelt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten es mit Docker, geben einen Meeting-Link an, und ein Bot tritt bei und notiert, wer was gesagt hat.',
          },
        ],
        items: [
          'Pflege: Version 0.12.28 erschien am 9. Oktober 2026, der neueste Commit ist vom 25. Dezember 2026; eine Veraltet-Warnung gilt nicht.',
          'Umfang: Meeting-Bots, Transkripte, Aufzeichnungen, ein MCP-Endpunkt und selbst gehostet Agenten, die Markdown-Notizen anlegen.',
          'Lizenz: Apache 2.0.',
          'Hersteller: Vexa.ai Inc., eine Gesellschaft aus Delaware.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Vexa installieren',
        content: '**Die Voreinstellungen entscheiden, wohin Ihr Meeting geht.**',
        items: [
          '**Spracherkennung.** Laut [Architekturprüfung](https://docs.vexa.ai/architecture/evaluation) verhindert Selbsthosting allein nicht, dass Audio nach außen geht: Der Schnellstart nutzt ein gehostetes Token. Laut [Sicherheitsseite](https://vexa.ai/security) des Herstellers läuft diese Vorgabe auf Cloudflare Workers AI.',
          '**Gehosteter Dienst.** Laut [Datenschutzhinweis](https://vexa.ai/legal/privacy) liegen die Daten in den USA, und die Aufzeichnung ist an, sofern eine Anfrage sie nicht abschaltet.',
          '**Einwilligung.** Der Hersteller schreibt, Vexa habe keine Einwilligungs- oder Hinweisfunktion. Die Teilnehmer zu informieren und nötige Einwilligungen einzuholen, liegt bei Ihnen.',
          '**Netzzugriff der Agenten.** Laut [Sicherheitsnotizen](https://docs.vexa.ai/security-compliance) erreichen Agenten-Container das Internet, solange Firewall oder Cluster das nicht verhindern.',
          '**Alternativen.** Für ein Desktop-Werkzeug ohne Meeting-Bot siehe die Tabelle unten.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Vexa nicht ausgeführt.',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'Was ist Vexa?',
        content: [
          '**Vexa startet je Meeting einen Browser-Container, der Audio erfasst und ein Transkript streamt.** Die README führt Meet, Teams und Zoom als produktiv; Jitsi braucht laut README noch eine Live-Prüfung.',
          'Selbst gehostet gibt es außerdem Agenten, die Meetings in einem Git-Repository aus Markdown-Notizen ablegen. Laut [Dokumentation](https://docs.vexa.ai) führt der gehostete Dienst diese Agenten nicht aus.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Selbsthosting ist eine Einrichtung per Kommandozeile; der gehostete Dienst braucht nur Konto und API-Schlüssel.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Selbst hosten',
            Details: '[Repository](https://github.com/Vexa-ai/vexa) klonen, dann `make all` ausführen',
          },
          {
            Option: 'Ein Container',
            Details: '`make lite`, in der README beschrieben',
          },
          {
            Option: 'Preise gehostet',
            Details: '[Preisseite](https://vexa.ai/pricing): $12 je Platz und Monat oder $0.30 je Bot-Stunde plus $0.20 für Transkription',
          },
          {
            Option: 'Website',
            Details: '[vexa.ai](https://vexa.ai)',
          },
          {
            Option: 'Dokumentation',
            Details: '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            Option: 'Datenschutz',
            Details: '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: 'Die Preisseite nennt Selbsthosting ohne Lizenzgebühr. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Sie brauchen Docker ab Version 26 und für jede Textausgabe einen Transkriptionsdienst.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Software',
            'Laut Quellen': 'make, git und Docker Engine 26 oder neuer',
          },
          {
            Punkt: 'Betriebssystem',
            'Laut Quellen': 'Ubuntu 24.04 für den Betrieb; Mac mit Docker Desktop zum Ausprobieren',
          },
          {
            Punkt: 'Apple Silicon',
            'Laut Quellen': 'Gilt als experimentell: arm64-Images werden im Release nicht geprüft',
          },
          {
            Punkt: 'Transkription',
            'Laut Quellen': 'Eigene Einheit, standardmäßig GPU, mit CPU-Compose-Datei',
          },
          {
            Punkt: 'Agentenmodell',
            'Laut Quellen': 'Anthropic oder eigenes Modell über ein kompatibles Gateway',
          },
        ],
        note: 'Auf den gelesenen Seiten nennt das Projekt keinen Mindest-RAM für das Selbsthosting.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Aus README und Dokumentation übernommen; nichts davon wurde getestet.**',
        ],
        items: [
          '**Live-Transkripte mit Sprecherzuordnung.** Laut Projekt kann der Name leer bleiben, bei starkem Durcheinanderreden in etwa 4 bis 7 Prozent der Zeilen.',
          '**REST-API und MCP-Endpunkt** für Skripte und KI-Clients.',
          '**Kalenderabgleich**, damit Bots geplanten Terminen beitreten.',
          '**Aufzeichnungen** in eigenem S3-kompatiblem Speicher.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt',
        items: [
          '**Entwickler**, die Meeting-Transkripte in ein eigenes Produkt einbauen.',
          '**IT-Teams**, die Aufzeichnungen auf Firmenservern halten müssen.',
          '**Nicht geeignet** für alle, die Notizen ohne Serverarbeit wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Genauigkeit und Verzögerung der Transkripte.**',
          '**Ein vollständig abgeschotteter Lauf.** Der Hersteller schreibt selbst, er habe Vexa nie in einem getrennten Netz betrieben.',
          '**Sicherheitszertifizierung.** Der Hersteller nennt kein externes Audit und keinen veröffentlichten Penetrationstest; die Verschlüsselung ruhender Transkripte fehlt noch.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Hauptunterschied: 'Desktop-App mit lokaler Aufnahme, ohne Meeting-Bot',
          },
          {
            App: '[Anarlog](/power-local-llm/anarlog-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Hauptunterschied: 'Meeting-Notizbuch ohne Bot',
          },
          {
            App: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            Hauptunterschied: 'Lokale Spracherkennung mit Sprecherlabels',
          },
        ],
        note: 'Vergleichen Sie die Bedingungen auf den Projektseiten; keines wurde gegen Vexa getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Tritt der Bot Meetings heimlich bei?',
            a: 'Laut Hersteller nein: Er tritt als Teilnehmer unter dem von Ihnen gewählten Namen bei; Gastgeber in Teams oder Meet müssen ihn eventuell zulassen.',
          },
          {
            q: 'Welche Plattformen funktionieren?',
            a: 'Google Meet, Microsoft Teams und Zoom gelten als produktiv. Die Erfassung in Jitsi ist laut Projekt noch nicht live geprüft.',
          },
          {
            q: 'Brauche ich eine GPU?',
            a: 'Für den Hauptstack nicht. Die getrennte Transkriptionseinheit ist auf eine GPU ausgelegt; das Repository liefert auch eine CPU-Variante.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Vexa passt zu Entwicklern und IT-Teams, die Meeting-Bot und Transkriptions-API unter freizügiger Lizenz auf eigenen Servern wollen. Richten Sie vor echten Terminen eine eigene Spracherkennung ein, regeln Sie die Information der Teilnehmer und begrenzen Sie den Netzzugriff der Agenten. Für reine persönliche Notizen ist ein Desktop-Werkzeug einfacher.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Vexa-Repository](https://github.com/Vexa-ai/vexa): README, Transkriptionseinheit und Releases, gelesen am 25. Dezember 2026.',
          '[Architekturprüfung](https://docs.vexa.ai/architecture/evaluation), [Sicherheitsnotizen](https://docs.vexa.ai/security-compliance) und [Deployment](https://docs.vexa.ai/deployment), gelesen am 25. Dezember 2026.',
          '[Sicherheitsseite](https://vexa.ai/security), [Preise](https://vexa.ai/pricing), [Datenschutz](https://vexa.ai/legal/privacy) und [Bedingungen](https://vexa.ai/legal/terms), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Meetily Review](/de/power-local-llm/meetily-review)',
          '[Anarlog Review](/de/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/de/power-local-llm/transcriptionsuite-review)',
          '[Verzeichnis lokaler LLM-Software](/de/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexa : auto-hébergé, mais la transcription peut sortir',
    seoTitle: 'Vexa : auto-hébergé, mais la transcription peut sortir',
    intro: '[Vexa](https://vexa.ai) est un bot de réunion open source avec API de transcription, édité par Vexa.ai Inc. pour Google Meet, Microsoft Teams et Zoom. Cette présentation porte sur la version 0.12.28 et s’appuie sur le dépôt, la documentation et le site, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Vexa.',
    metaDescription: 'Avis Vexa : bot de réunion auto-hébergeable. Où part l’audio par défaut, quel consentement vous devez gérer et les fonctions qui manquent encore à ce jour.',
    twitterDescription: 'Vexa : bot de réunion et API de transcription auto-hébergeables, avec le trajet de l’audio et les manques à connaître.',
    audience: 'Développeurs et équipes informatiques qui veulent exploiter eux-mêmes un bot de réunion et doivent savoir où part l’audio et quelles protections ajouter.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Vexa',
    targetKeywords: [
      'avis Vexa',
      'vexa',
      'vexa auto-hébergé',
      'vexa bot de réunion',
      'vexa api transcription',
      'vexa confidentialité',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexa envoie un bot visible dans les réunions Meet, Teams ou Zoom et fournit par API des transcriptions en direct avec les noms des intervenants.** **Pour que l’audio reste chez vous, vous devez aussi exploiter vous-même la reconnaissance vocale.**',
    quickAnswerTop: {
      fr: {
        question: 'Vexa peut-il tourner entièrement sur vos serveurs ?',
        answer: 'La documentation répond oui, si vous dirigez Vexa vers votre propre unité ou point d’accès de transcription et votre propre modèle. Le démarrage rapide fournit plutôt un jeton de transcription hébergée.',
        bullets: [
          'S’exécute en conteneurs Docker ou sur Kubernetes.',
          'Un service hébergé est aussi vendu.',
          'Le code est sous Apache 2.0.',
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
        label: 'Avant d’installer Vexa',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Vexa ?',
        anchor: 'what-is-vexa',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions selon les sources',
        anchor: 'key-features',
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
            text: 'Vexa est un logiciel serveur qui rejoint des visioconférences comme participant et transforme la parole en texte.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le lancez avec Docker, donnez un lien de réunion, et un bot rejoint et note qui a dit quoi.',
          },
        ],
        items: [
          'Maintenance : la version 0.12.28 date du 9 octobre 2026 et le dernier commit du 25 décembre 2026 ; aucun avertissement d’inactivité.',
          'Périmètre : bots, transcriptions, enregistrements, point d’accès MCP et, en auto-hébergement, des agents qui rédigent des notes Markdown.',
          'Licence : Apache 2.0.',
          'Éditeur : Vexa.ai Inc., société du Delaware.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Vexa',
        content: '**Les réglages par défaut décident où part votre réunion.**',
        items: [
          '**Reconnaissance vocale.** Selon la [revue d’architecture](https://docs.vexa.ai/architecture/evaluation), l’auto-hébergement seul n’empêche pas l’audio de sortir : le démarrage rapide utilise un jeton hébergé. D’après la [page sécurité](https://vexa.ai/security) de l’éditeur, ce réglage passe par Cloudflare Workers AI.',
          '**Service hébergé.** La [notice de confidentialité](https://vexa.ai/legal/privacy) indique que les données sont stockées aux États-Unis et que l’enregistrement est actif sauf demande contraire.',
          '**Consentement.** L’éditeur précise que Vexa n’a aucune fonction de consentement ou d’information. Prévenir les participants et recueillir l’accord exigé par la loi vous revient.',
          '**Accès réseau des agents.** Les [notes de sécurité](https://docs.vexa.ai/security-compliance) signalent que les conteneurs d’agents accèdent à internet sauf blocage par votre pare-feu ou cluster.',
          '**Alternatives.** Pour un outil de bureau sans bot, voir le tableau plus bas.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a pas exécuté Vexa.',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'Qu’est-ce que Vexa ?',
        content: [
          '**Vexa lance un conteneur navigateur par réunion, qui capte l’audio et diffuse une transcription.** Le README classe Meet, Teams et Zoom en production et indique que Jitsi reste à valider en direct.',
          'En auto-hébergement, des agents classent aussi les réunions dans un dépôt git de notes Markdown. La [documentation](https://docs.vexa.ai) précise que le service hébergé ne les exécute pas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**L’auto-hébergement se fait en ligne de commande ; le service hébergé ne demande qu’un compte et une clé API.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Auto-hébergement',
            Détails: 'Cloner le [dépôt](https://github.com/Vexa-ai/vexa), puis lancer `make all`',
          },
          {
            Option: 'Conteneur unique',
            Détails: '`make lite`, décrit dans le README',
          },
          {
            Option: 'Prix hébergé',
            Détails: '[Tarifs](https://vexa.ai/pricing) : $12 par siège et par mois, ou $0.30 par heure de bot plus $0.20 de transcription',
          },
          {
            Option: 'Site',
            Détails: '[vexa.ai](https://vexa.ai)',
          },
          {
            Option: 'Documentation',
            Détails: '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: 'La page tarifs indique un auto-hébergement sans frais de licence. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Il faut Docker 26 ou plus récent et, pour obtenir du texte, un service de transcription.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Logiciels',
            'Selon les sources': 'make, git et Docker Engine 26 ou plus',
          },
          {
            'Élément': 'Système',
            'Selon les sources': 'Ubuntu 24.04 en production ; Mac avec Docker Desktop pour essayer',
          },
          {
            'Élément': 'Apple Silicon',
            'Selon les sources': 'Considéré comme expérimental : images arm64 non validées',
          },
          {
            'Élément': 'Transcription',
            'Selon les sources': 'Unité séparée, GPU par défaut, avec fichier compose CPU',
          },
          {
            'Élément': 'Modèle des agents',
            'Selon les sources': 'Anthropic ou votre modèle via une passerelle compatible',
          },
        ],
        note: 'Les pages consultées n’indiquent aucune RAM minimale pour l’auto-hébergement.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions selon les sources',
        content: [
          '**Tiré du README et de la documentation ; rien n’a été testé.**',
        ],
        items: [
          '**Transcriptions en direct avec intervenants.** Le projet indique qu’un nom peut rester vide, environ 4 à 7 % des lignes en cas de fort chevauchement.',
          '**API REST et point d’accès MCP** pour scripts et clients d’IA.',
          '**Synchronisation d’agenda** pour rejoindre les réunions prévues.',
          '**Enregistrements** dans votre stockage compatible S3.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs** qui veulent des transcriptions dans leur propre produit.',
          '**Équipes informatiques** devant garder les enregistrements en interne.',
          '**Pas adapté** à qui veut des notes sans gérer de serveur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et latence des transcriptions.**',
          '**Un fonctionnement totalement isolé.** L’éditeur dit lui-même n’avoir jamais exécuté Vexa sur un réseau déconnecté.',
          '**Certification de sécurité.** L’éditeur ne cite ni audit externe ni test d’intrusion publié ; le chiffrement au repos des transcriptions n’existe pas encore.',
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
            Application: '[Meetily](/power-local-llm/meetily-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence clé': 'Application de bureau, enregistrement local sans bot',
          },
          {
            Application: '[Anarlog](/power-local-llm/anarlog-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence clé': 'Bloc-notes de réunion sans bot',
          },
          {
            Application: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence clé': 'Reconnaissance vocale locale avec intervenants',
          },
        ],
        note: 'Comparez les conditions sur les pages des projets ; aucun n’a été testé face à Vexa.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le bot rejoint-il les réunions en secret ?',
            a: 'Non, selon l’éditeur : il entre comme participant sous le nom choisi, et que les hôtes Teams ou Meet peuvent devoir l’admettre.',
          },
          {
            q: 'Quelles plateformes fonctionnent ?',
            a: 'Google Meet, Microsoft Teams et Zoom sont annoncés en production. La capture Jitsi n’est pas encore validée en direct.',
          },
          {
            q: 'Faut-il un GPU ?',
            a: 'Pas pour la pile principale. L’unité de transcription séparée vise un GPU, et le dépôt fournit aussi une variante CPU.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Vexa convient aux développeurs et équipes informatiques qui veulent un bot de réunion et une API de transcription sous licence permissive sur leurs serveurs. Avant de vraies réunions, branchez votre propre reconnaissance vocale, décidez comment informer les participants et limitez le réseau des agents. Pour de simples notes personnelles, un outil de bureau est plus simple.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt Vexa](https://github.com/Vexa-ai/vexa) : README, unité de transcription et versions, consultés le 25 décembre 2026.',
          '[Revue d’architecture](https://docs.vexa.ai/architecture/evaluation), [notes de sécurité](https://docs.vexa.ai/security-compliance) et [déploiement](https://docs.vexa.ai/deployment), consultés le 25 décembre 2026.',
          '[Page sécurité](https://vexa.ai/security), [tarifs](https://vexa.ai/pricing), [confidentialité](https://vexa.ai/legal/privacy) et [conditions](https://vexa.ai/legal/terms), consultés le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Meetily Review](/fr/power-local-llm/meetily-review)',
          '[Anarlog Review](/fr/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/fr/power-local-llm/transcriptionsuite-review)',
          '[Répertoire des logiciels LLM locaux](/fr/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexa: autoalojado, pero la transcripción puede salir',
    seoTitle: 'Vexa: autoalojado, pero el audio puede salir fuera',
    intro: '[Vexa](https://vexa.ai) es un bot de reuniones de código abierto con API de transcripción, de Vexa.ai Inc., para Google Meet, Microsoft Teams y Zoom. Este análisis cubre la versión 0.12.28 y se basa en el repositorio, la documentación y la web, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Vexa.',
    metaDescription: 'Análisis de Vexa: bot de reuniones autoalojable. A dónde va el audio por defecto, qué consentimiento debes gestionar y qué funciones faltan todavía.',
    twitterDescription: 'Vexa: bot de reuniones y API de transcripción autoalojables, con la ruta del audio y las carencias a revisar.',
    audience: 'Desarrolladores y equipos de TI que quieren operar un bot de reuniones y necesitan saber a dónde va el audio y qué protecciones añadir.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis Vexa',
    targetKeywords: [
      'análisis Vexa',
      'vexa',
      'vexa autoalojado',
      'vexa bot de reuniones',
      'vexa api transcripción',
      'vexa privacidad',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexa envía un bot visible a reuniones de Meet, Teams o Zoom y entrega por API transcripciones en vivo con los nombres de quienes hablan.** **Para que el audio se quede en tu infraestructura, también debes ejecutar tu propio reconocimiento de voz.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Vexa funcionar por completo en tus servidores?',
        answer: 'La documentación dice que sí, si apuntas Vexa a tu propia unidad o endpoint de transcripción y a tu propio modelo. El inicio rápido te da en cambio un token de transcripción alojada.',
        bullets: [
          'Se ejecuta en contenedores Docker o en Kubernetes.',
          'También se vende un servicio alojado.',
          'El código es Apache 2.0.',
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
        label: 'Antes de instalar Vexa',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Vexa?',
        anchor: 'what-is-vexa',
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
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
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
            text: 'Vexa es un software de servidor que entra en videollamadas como participante y convierte lo dicho en texto.',
          },
          {
            type: 'plain-terms',
            text: 'Lo arrancas con Docker, le das el enlace de la reunión y un bot entra y anota quién dijo qué.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.12.28 salió el 9 de octubre de 2026 y el commit más reciente es del 25 de diciembre de 2026; no hay aviso de inactividad.',
          'Alcance: bots, transcripciones, grabaciones, un endpoint MCP y, autoalojado, agentes que crean notas en Markdown.',
          'Licencia: Apache 2.0.',
          'Fabricante: Vexa.ai Inc., sociedad de Delaware.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Vexa',
        content: '**Los valores por defecto deciden a dónde va tu reunión.**',
        items: [
          '**Reconocimiento de voz.** La [revisión de arquitectura](https://docs.vexa.ai/architecture/evaluation) dice que autoalojar no basta para que el audio no salga: el inicio rápido usa un token alojado. Según la [página de seguridad](https://vexa.ai/security) del fabricante, ese valor por defecto usa Cloudflare Workers AI.',
          '**Servicio alojado.** El [aviso de privacidad](https://vexa.ai/legal/privacy) indica que los datos se guardan en Estados Unidos y que la grabación está activada salvo que la petición la desactive.',
          '**Consentimiento.** El fabricante afirma que Vexa no tiene función de consentimiento ni de aviso. Informar a los participantes y obtener el consentimiento que exija la ley es cosa tuya.',
          '**Red de los agentes.** Las [notas de seguridad](https://docs.vexa.ai/security-compliance) advierten que los contenedores de agentes acceden a internet salvo que tu cortafuegos o clúster lo impida.',
          '**Alternativas.** Para una herramienta de escritorio sin bot, mira la tabla.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha ejecutado Vexa.',
      },
      overview: {
        id: 'what-is-vexa',
        title: '¿Qué es Vexa?',
        content: [
          '**Vexa lanza un contenedor de navegador por reunión que capta el audio y emite la transcripción.** El README marca Meet, Teams y Zoom como producción y dice que Jitsi aún necesita validación en vivo.',
          'Autoalojado incluye además agentes que archivan las reuniones en un repositorio git de notas Markdown. La [documentación](https://docs.vexa.ai) indica que el servicio alojado no los ejecuta.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Autoalojar es una instalación por línea de comandos; el servicio alojado solo pide cuenta y clave de API.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Autoalojar',
            Detalles: 'Clona el [repositorio](https://github.com/Vexa-ai/vexa) y ejecuta `make all`',
          },
          {
            Opción: 'Contenedor único',
            Detalles: '`make lite`, descrito en el README',
          },
          {
            Opción: 'Precios alojados',
            Detalles: '[Precios](https://vexa.ai/pricing): $12 por puesto al mes, o $0.30 por hora de bot más $0.20 de transcripción',
          },
          {
            Opción: 'Web',
            Detalles: '[vexa.ai](https://vexa.ai)',
          },
          {
            Opción: 'Documentación',
            Detalles: '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: 'La página de precios ofrece el autoalojamiento sin cuota de licencia. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Necesitas Docker 26 o posterior y un servicio de transcripción para obtener texto.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Software',
            'Según las fuentes': 'make, git y Docker Engine 26 o posterior',
          },
          {
            Elemento: 'Sistema',
            'Según las fuentes': 'Ubuntu 24.04 en producción; Mac con Docker Desktop para probar',
          },
          {
            Elemento: 'Apple Silicon',
            'Según las fuentes': 'Se considera experimental: imágenes arm64 sin validar',
          },
          {
            Elemento: 'Transcripción',
            'Según las fuentes': 'Unidad aparte, GPU por defecto, con archivo compose para CPU',
          },
          {
            Elemento: 'Modelo de agentes',
            'Según las fuentes': 'Anthropic o tu modelo mediante una pasarela compatible',
          },
        ],
        note: 'Las páginas leídas no indican una RAM mínima para autoalojar.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Tomado del README y la documentación; nada se ha probado.**',
        ],
        items: [
          '**Transcripción en vivo con hablantes.** El proyecto indica que un nombre puede quedar vacío, en torno al 4 a 7 % de las líneas cuando hay mucho solapamiento.',
          '**API REST y endpoint MCP** para scripts y clientes de IA.',
          '**Sincronización de calendario** para entrar en reuniones previstas.',
          '**Grabaciones** en tu propio almacenamiento compatible con S3.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores** que quieren transcripciones en su producto.',
          '**Equipos de TI** que deben conservar las grabaciones en sus servidores.',
          '**No es para** quien quiere notas sin administrar servidores.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y latencia de las transcripciones.**',
          '**Un funcionamiento totalmente aislado.** El propio fabricante dice que nunca ha ejecutado Vexa en una red desconectada.',
          '**Certificación de seguridad.** El fabricante no cita auditoría externa ni prueba de penetración publicada; el cifrado en reposo de las transcripciones aún no existe.',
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
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'App de escritorio con grabación local, sin bot',
          },
          {
            App: '[Anarlog](/power-local-llm/anarlog-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Bloc de reuniones sin bot',
          },
          {
            App: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia clave': 'Voz a texto local con etiquetas de hablante',
          },
        ],
        note: 'Compara las condiciones en la página de cada proyecto; ninguno se ha probado frente a Vexa.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿El bot entra a escondidas?',
            a: 'Según el fabricante, no: entra como participante con el nombre que le pongas y que el anfitrión de Teams o Meet quizá deba admitirlo.',
          },
          {
            q: '¿Qué plataformas funcionan?',
            a: 'Google Meet, Microsoft Teams y Zoom figuran como producción. La captura en Jitsi aún no está validada en vivo.',
          },
          {
            q: '¿Necesito una GPU?',
            a: 'No para la pila principal. La unidad de transcripción aparte está pensada para GPU, y el repositorio incluye también una variante para CPU.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Vexa encaja con desarrolladores y equipos de TI que quieren un bot de reuniones y una API de transcripción con licencia permisiva en sus servidores. Antes de reuniones reales, conecta tu propio reconocimiento de voz, decide cómo informar a los participantes y limita la red de los agentes. Para notas personales es más sencilla una app de escritorio.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de Vexa](https://github.com/Vexa-ai/vexa): README, unidad de transcripción y versiones, leídos el 25 de diciembre de 2026.',
          '[Revisión de arquitectura](https://docs.vexa.ai/architecture/evaluation), [seguridad](https://docs.vexa.ai/security-compliance) y [despliegue](https://docs.vexa.ai/deployment), leídos el 25 de diciembre de 2026.',
          '[Página de seguridad](https://vexa.ai/security), [precios](https://vexa.ai/pricing), [privacidad](https://vexa.ai/legal/privacy) y [términos](https://vexa.ai/legal/terms), leídos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Meetily Review](/es/power-local-llm/meetily-review)',
          '[Anarlog Review](/es/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/es/power-local-llm/transcriptionsuite-review)',
          '[Directorio de software LLM local](/es/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexa: auto-hospedado, mas a transcrição pode sair',
    seoTitle: 'Vexa: auto-hospedado, mas o áudio ainda pode sair',
    intro: '[Vexa](https://vexa.ai) é um bot de reuniões de código aberto com API de transcrição, da Vexa.ai Inc., para Google Meet, Microsoft Teams e Zoom. Esta análise cobre a versão 0.12.28 e se baseia no repositório, na documentação e no site, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Vexa.',
    metaDescription: 'Análise do Vexa: bot de reuniões auto-hospedável. Para onde o áudio vai por padrão, que consentimento você precisa tratar e o que ainda falta.',
    twitterDescription: 'Vexa: bot de reuniões e API de transcrição auto-hospedáveis, com o caminho do áudio e as lacunas a conferir.',
    audience: 'Desenvolvedores e equipes de TI que querem operar um bot de reuniões e precisam saber para onde vai o áudio e quais proteções acrescentar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Vexa',
    targetKeywords: [
      'análise Vexa',
      'vexa',
      'vexa auto-hospedado',
      'vexa bot de reunião',
      'vexa api de transcrição',
      'vexa privacidade',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Vexa envia um bot visível a reuniões do Meet, Teams ou Zoom e entrega por API transcrições ao vivo com os nomes de quem fala.** **Para o áudio ficar na sua infraestrutura, você também precisa rodar o próprio reconhecimento de fala.**',
    quickAnswerTop: {
      pt: {
        question: 'O Vexa pode rodar inteiramente nos seus servidores?',
        answer: 'A documentação diz que sim, se você apontar o Vexa para sua própria unidade ou endpoint de transcrição e seu próprio modelo. O início rápido, porém, entrega um token de transcrição hospedada.',
        bullets: [
          'Roda em contêineres Docker ou no Kubernetes.',
          'Também há um serviço hospedado pago.',
          'O código é Apache 2.0.',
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
        label: 'Antes de instalar o Vexa',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Vexa?',
        anchor: 'what-is-vexa',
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
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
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
        label: 'Veredicto',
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
            text: 'O Vexa é um software de servidor que entra em videochamadas como participante e transforma a fala em texto.',
          },
          {
            type: 'plain-terms',
            text: 'Você o inicia com Docker, informa o link da reunião, e um bot entra e anota quem disse o quê.',
          },
        ],
        items: [
          'Manutenção: a versão 0.12.28 saiu em 9 de outubro de 2026 e o commit mais recente é de 25 de dezembro de 2026; não há aviso de projeto parado.',
          'Escopo: bots, transcrições, gravações, um endpoint MCP e, auto-hospedado, agentes que criam notas em Markdown.',
          'Licença: Apache 2.0.',
          'Fabricante: Vexa.ai Inc., empresa de Delaware.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Vexa',
        content: '**Os padrões decidem para onde vai a sua reunião.**',
        items: [
          '**Reconhecimento de fala.** A [revisão de arquitetura](https://docs.vexa.ai/architecture/evaluation) diz que auto-hospedar não basta para impedir a saída do áudio: o início rápido usa um token hospedado. Segundo a [página de segurança](https://vexa.ai/security) do fabricante, esse padrão roda no Cloudflare Workers AI.',
          '**Serviço hospedado.** O [aviso de privacidade](https://vexa.ai/legal/privacy) informa que os dados ficam nos Estados Unidos e que a gravação vem ligada, salvo se a requisição desligar.',
          '**Consentimento.** O fabricante afirma que o Vexa não tem função de consentimento ou aviso. Avisar os participantes e obter o consentimento exigido em lei é com você.',
          '**Rede dos agentes.** As [notas de segurança](https://docs.vexa.ai/security-compliance) dizem que os contêineres dos agentes acessam a internet, a menos que firewall ou cluster impeçam.',
          '**Alternativas.** Para uma ferramenta de desktop sem bot, veja a tabela.',
        ],
        note: 'Lido em 25 de dezembro de 2026; o PromptQuorum não executou o Vexa.',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'O que é o Vexa?',
        content: [
          '**O Vexa sobe um contêiner de navegador por reunião, que capta o áudio e transmite a transcrição.** O README marca Meet, Teams e Zoom como produção e diz que o Jitsi ainda precisa de validação ao vivo.',
          'Auto-hospedado, há também agentes que arquivam as reuniões em um repositório git de notas Markdown. A [documentação](https://docs.vexa.ai) informa que o serviço hospedado não os executa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Auto-hospedar é uma instalação por linha de comando; o serviço hospedado só pede conta e chave de API.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Auto-hospedar',
            Detalhes: 'Clone o [repositório](https://github.com/Vexa-ai/vexa) e rode `make all`',
          },
          {
            Opção: 'Contêiner único',
            Detalhes: '`make lite`, descrito no README',
          },
          {
            Opção: 'Preços hospedados',
            Detalhes: '[Preços](https://vexa.ai/pricing): $12 por assento ao mês, ou $0.30 por hora de bot mais $0.20 de transcrição',
          },
          {
            Opção: 'Site',
            Detalhes: '[vexa.ai](https://vexa.ai)',
          },
          {
            Opção: 'Documentação',
            Detalhes: '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: 'A página de preços lista a auto-hospedagem sem taxa de licença. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**São necessários Docker 26 ou mais novo e um serviço de transcrição para gerar texto.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Software',
            'Segundo as fontes': 'make, git e Docker Engine 26 ou mais novo',
          },
          {
            Item: 'Sistema',
            'Segundo as fontes': 'Ubuntu 24.04 em produção; Mac com Docker Desktop para testar',
          },
          {
            Item: 'Apple Silicon',
            'Segundo as fontes': 'Tratado como experimental: imagens arm64 sem validação',
          },
          {
            Item: 'Transcrição',
            'Segundo as fontes': 'Unidade separada, GPU por padrão, com compose para CPU',
          },
          {
            Item: 'Modelo dos agentes',
            'Segundo as fontes': 'Anthropic ou seu modelo por um gateway compatível',
          },
        ],
        note: 'As páginas lidas não informam RAM mínima para auto-hospedar.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Extraído do README e da documentação; nada foi testado.**',
        ],
        items: [
          '**Transcrição ao vivo com falantes.** O projeto informa que o nome pode ficar vazio, em cerca de 4 a 7% das linhas com muita fala sobreposta.',
          '**API REST e endpoint MCP** para scripts e clientes de IA.',
          '**Sincronização de calendário** para entrar em reuniões agendadas.',
          '**Gravações** no seu próprio armazenamento compatível com S3.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores** que querem transcrições dentro do próprio produto.',
          '**Equipes de TI** que precisam manter gravações nos servidores da empresa.',
          '**Não serve** para quem quer notas sem cuidar de servidor.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e atraso das transcrições.**',
          '**Uma execução totalmente isolada.** O próprio fabricante diz que nunca rodou o Vexa em rede desconectada.',
          '**Certificação de segurança.** O fabricante não cita auditoria externa nem teste de invasão publicado; a criptografia em repouso das transcrições ainda não existe.',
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
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Meetily](/power-local-llm/meetily-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'App de desktop com gravação local, sem bot',
          },
          {
            App: '[Anarlog](/power-local-llm/anarlog-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'Bloco de notas de reunião sem bot',
          },
          {
            App: '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Diferença principal': 'Fala para texto local com identificação de falantes',
          },
        ],
        note: 'Compare as condições na página de cada projeto; nenhum foi testado contra o Vexa.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O bot entra escondido?',
            a: 'Segundo o fabricante, não: ele entra como participante com o nome que você der, e o anfitrião do Teams ou Meet pode precisar admiti-lo.',
          },
          {
            q: 'Quais plataformas funcionam?',
            a: 'Google Meet, Microsoft Teams e Zoom aparecem como produção. A captura no Jitsi ainda não foi validada ao vivo.',
          },
          {
            q: 'Preciso de GPU?',
            a: 'Não para a pilha principal. A unidade de transcrição separada foi feita para GPU, e o repositório também traz uma variante para CPU.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Vexa serve a desenvolvedores e equipes de TI que querem um bot de reuniões e uma API de transcrição com licença permissiva nos próprios servidores. Antes de reuniões reais, ligue seu próprio reconhecimento de fala, defina como avisar os participantes e restrinja a rede dos agentes. Para notas pessoais, um app de desktop é mais simples.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do Vexa](https://github.com/Vexa-ai/vexa): README, unidade de transcrição e releases, lidos em 25 de dezembro de 2026.',
          '[Revisão de arquitetura](https://docs.vexa.ai/architecture/evaluation), [segurança](https://docs.vexa.ai/security-compliance) e [implantação](https://docs.vexa.ai/deployment), lidos em 25 de dezembro de 2026.',
          '[Página de segurança](https://vexa.ai/security), [preços](https://vexa.ai/pricing), [privacidade](https://vexa.ai/legal/privacy) e [termos](https://vexa.ai/legal/terms), lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Meetily Review](/pt/power-local-llm/meetily-review)',
          '[Anarlog Review](/pt/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/pt/power-local-llm/transcriptionsuite-review)',
          '[Diretório de software de LLM local](/pt/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexaレビュー：自前運用でも音声が外に出る場合あり',
    seoTitle: 'Vexaレビュー：自前運用でも音声が外に出る場合あり',
    intro: '[Vexa](https://vexa.ai)はVexa.ai Inc.のオープンソース会議ボット兼文字起こしAPIで、Google Meet、Microsoft Teams、Zoomに対応します。本記事はバージョン0.12.28を対象に、2026年12月25日に確認したリポジトリ、ドキュメント、公式サイトに基づきます。PromptQuorumはVexaをインストールもテストもしていません。',
    metaDescription: 'Vexaのレビュー。自前運用できる会議ボットで、初期設定の音声の送り先、参加者の同意の扱い、未実装の機能を、公開資料をもとに導入前に確認できます。',
    twitterDescription: 'Vexaは自前運用できる会議ボットと文字起こしAPI。音声の経路と未実装の点を確認しましょう。',
    audience: '会議ボットを自分で運用したい開発者やIT担当者で、音声がどこへ行き、どんな対策を追加すべきかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vexa レビュー',
    targetKeywords: [
      'Vexa レビュー',
      'vexa',
      'vexa セルフホスト',
      'vexa 会議ボット',
      'vexa 文字起こし api',
      'vexa プライバシー',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexaは参加者として見えるボットをMeet、Teams、Zoomの会議に送り、話者名付きのライブ文字起こしをAPIで返します。** **音声を自社の環境内に留めるには、音声認識も自分で運用する必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'Vexaは自社サーバーだけで動かせますか？',
        answer: 'ドキュメントによれば、自前の文字起こしユニットかエンドポイントと自前の言語モデルを指定すれば可能です。クイックスタートではホスト型文字起こしのトークンが案内されます。',
        bullets: [
          'DockerコンテナかKubernetesで動作します。',
          'ホスト型サービスも販売されています。',
          'コードはApache 2.0です。',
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
        label: 'Vexaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Vexaとは',
        anchor: 'what-is-vexa',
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
        label: '情報源に記載された機能',
        anchor: 'key-features',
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
        label: '情報源',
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
            text: 'Vexaはビデオ会議に参加者として入り、発言をテキストにするサーバーソフトです。',
          },
          {
            type: 'plain-terms',
            text: 'Dockerで起動して会議のリンクを渡すと、ボットが参加して誰が何を話したかを記録します。',
          },
        ],
        items: [
          '保守状況：0.12.28は2026年10月9日公開、最新コミットは2026年12月25日で、停滞警告は該当しません。',
          '範囲：会議ボット、文字起こし、録音、MCPエンドポイント。自前運用ではMarkdownノートを作るエージェントも利用可。',
          'ライセンス：Apache 2.0。',
          '開発元：デラウェア州法人のVexa.ai Inc.。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vexaをインストールする前に',
        content: '**初期設定が会議データの行き先を決めます。**',
        items: [
          '**音声認識。** [アーキテクチャ解説](https://docs.vexa.ai/architecture/evaluation)は、自前運用だけでは音声の外部送信は止まらないとします。クイックスタートはホスト型トークンを使い、開発元の[セキュリティページ](https://vexa.ai/security)によればその初期設定はCloudflare Workers AIで処理されます。',
          '**ホスト型サービス。** [プライバシー通知](https://vexa.ai/legal/privacy)では、データは米国に保存され、リクエストで無効にしない限り録音は有効です。',
          '**同意。** 開発元はVexaに同意取得や通知の機能はないと述べています。参加者への告知と法的に必要な同意は利用者の責任です。',
          '**エージェントの通信。** [セキュリティ資料](https://docs.vexa.ai/security-compliance)によると、ファイアウォールやクラスターで制限しない限りエージェントのコンテナはインターネットに接続できます。',
          '**代替案。** ボットなしのデスクトップ型は下の表を参照。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはVexaを実行していません。',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'Vexaとは',
        content: [
          '**Vexaは会議ごとにブラウザーコンテナを起動し、音声を取得して文字起こしを配信します。** READMEはMeet、Teams、Zoomを本番対応とし、Jitsiは実環境での検証待ちとしています。',
          '自前運用では、会議をMarkdownノートのgitリポジトリに整理するエージェントも使えます。[ドキュメント](https://docs.vexa.ai)によるとホスト型サービスではこのエージェントは動きません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**自前運用はコマンドラインでの構築、ホスト型はアカウントとAPIキーだけで使えます。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '自前運用',
            '内容': '[リポジトリ](https://github.com/Vexa-ai/vexa)をクローンして`make all`を実行',
          },
          {
            '項目': '単一コンテナ',
            '内容': 'READMEに記載の`make lite`',
          },
          {
            '項目': 'ホスト型料金',
            '内容': '[料金](https://vexa.ai/pricing)：1席月$12、またはボット1時間$0.30と文字起こし$0.20',
          },
          {
            '項目': '公式サイト',
            '内容': '[vexa.ai](https://vexa.ai)',
          },
          {
            '項目': 'ドキュメント',
            '内容': '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: '料金ページは自前運用をライセンス料なしとしています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Docker 26以降と、テキスト化のための文字起こしサービスが必要です。**',
        ],
        columns: [
          '要件',
          '情報源の記載',
        ],
        rows: [
          {
            '要件': 'ソフトウェア',
            '情報源の記載': 'make、git、Docker Engine 26以降',
          },
          {
            '要件': 'OS',
            '情報源の記載': '本番はUbuntu 24.04、試用はDocker DesktopのMac',
          },
          {
            '要件': 'Apple Silicon',
            '情報源の記載': '実験的扱い：arm64イメージはリリース検証外',
          },
          {
            '要件': '文字起こし',
            '情報源の記載': '別ユニット。標準はGPU、CPU用composeもあり',
          },
          {
            '要件': 'エージェントのモデル',
            '情報源の記載': 'Anthropic、または互換ゲートウェイ経由の自前モデル',
          },
        ],
        note: '確認したページには自前運用の最低RAMは記載されていません。',
      },
      features: {
        id: 'key-features',
        title: '情報源に記載された機能',
        content: [
          '**READMEとドキュメントの記載で、未検証です。**',
        ],
        items: [
          '**話者付きライブ文字起こし。** 発言が激しく重なると約4〜7%の行で話者名が空になると開発側は述べています。',
          '**REST APIとMCPエンドポイント**でスクリプトやAIクライアントと連携。',
          '**カレンダー同期**で予定の会議にボットが参加。',
          '**録音**は自分のS3互換ストレージに保存。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**開発者**：自社製品に会議の文字起こしを組み込みたい方。',
          '**IT部門**：録音を社内サーバーに置く必要がある場合。',
          '**不向き**：サーバー作業なしで議事録が欲しい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**文字起こしの精度と遅延。**',
          '**完全な閉域での動作。** 開発元自身が、切断されたネットワークで動かしたことはないと述べています。',
          '**セキュリティ認証。** 外部監査や公開ペネトレーションテストは挙げられておらず、保存中の文字起こしの暗号化も未実装です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Meetily](/power-local-llm/meetily-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'ボットなしでローカル録音するデスクトップアプリ',
          },
          {
            'アプリ': '[Anarlog](/power-local-llm/anarlog-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'ボット不要の会議ノート',
          },
          {
            'アプリ': '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / GPL-3.0',
            '主な違い': '話者ラベル付きのローカル音声認識',
          },
        ],
        note: '条件は各プロジェクトのページで確認してください。Vexaとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ボットはこっそり参加しますか？',
            a: '開発元によれば、いいえ。指定した名前の参加者として入り、TeamsやMeetではホストの承認が必要な場合があります。',
          },
          {
            q: '対応する会議サービスは？',
            a: 'Google Meet、Microsoft Teams、Zoomが本番対応です。Jitsiの取得は実環境で未検証です。',
          },
          {
            q: 'GPUは必要ですか？',
            a: '本体には不要です。別の文字起こしユニットはGPU向けですが、CPU版もリポジトリにあります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '緩いライセンスの会議ボットと文字起こしAPIを自社サーバーに置きたい開発者やIT部門に向きます。本番の会議の前に自前の音声認識を指定し、参加者への告知方法を決め、エージェントの通信を制限してください。個人の議事録だけならデスクトップアプリが簡単です。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Vexaリポジトリ](https://github.com/Vexa-ai/vexa)：README、文字起こしユニット、リリース（2026年12月25日確認）。',
          '[アーキテクチャ解説](https://docs.vexa.ai/architecture/evaluation)、[セキュリティ資料](https://docs.vexa.ai/security-compliance)、[導入手順](https://docs.vexa.ai/deployment)（2026年12月25日確認）。',
          '[セキュリティ](https://vexa.ai/security)、[料金](https://vexa.ai/pricing)、[プライバシー](https://vexa.ai/legal/privacy)、[利用規約](https://vexa.ai/legal/terms)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Meetily Review](/ja/power-local-llm/meetily-review)',
          '[Anarlog Review](/ja/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/ja/power-local-llm/transcriptionsuite-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexa 评测：自托管会议机器人，音频仍可能外传',
    seoTitle: 'Vexa 评测：自托管会议机器人，音频仍可能外传',
    intro: '[Vexa](https://vexa.ai) 是 Vexa.ai Inc. 的开源会议机器人与转写 API，支持 Google Meet、Microsoft Teams 和 Zoom。本文针对 0.12.28 版本，依据 2026年12月25日 查阅的代码仓库、文档和官网撰写；PromptQuorum 未安装或测试过 Vexa。',
    metaDescription: 'Vexa 评测：可自托管的会议机器人。默认情况下音频发往哪里、参会者同意需要你如何处理、哪些功能尚未实现，部署前请先对照公开资料逐项仔细核对。',
    twitterDescription: 'Vexa 评测：可自托管的会议机器人与转写 API，附音频流向和尚未实现的功能。',
    audience: '希望自行运行会议机器人、需要了解音频流向和应补充哪些保护措施的开发者与 IT 团队。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vexa 评测',
    targetKeywords: [
      'Vexa 评测',
      'vexa',
      'vexa 自托管',
      'vexa 会议机器人',
      'vexa 转写 api',
      'vexa 隐私',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexa 让一个可见的机器人加入 Meet、Teams 或 Zoom 会议，并通过 API 返回带发言人姓名的实时转写。** **要让音频留在自己的基础设施内，语音识别服务也必须由你自己运行。**',
    quickAnswerTop: {
      zh: {
        question: 'Vexa 能完全运行在自己的服务器上吗？',
        answer: '文档称可以：把 Vexa 指向自己的转写单元或端点以及自己的语言模型即可。快速入门则默认提供托管转写令牌。',
        bullets: [
          '以 Docker 容器或 Kubernetes 运行。',
          '同时也出售托管服务。',
          '代码采用 Apache 2.0 许可。',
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
        label: '安装 Vexa 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Vexa 是什么？',
        anchor: 'what-is-vexa',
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
        label: '来源中列出的功能',
        anchor: 'key-features',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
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
            text: 'Vexa 是一种服务器软件，以参会者身份加入视频会议，把发言转成文字。',
          },
          {
            type: 'plain-terms',
            text: '用 Docker 启动后给它会议链接，机器人就会入会并记录谁说了什么。',
          },
        ],
        items: [
          '维护情况：0.12.28 版发布于 2026年10月9日，最新提交为 2026年12月25日，不适用停滞警告。',
          '范围：会议机器人、转写、录音、MCP 端点；自托管时还有生成 Markdown 笔记的智能体。',
          '许可证：Apache 2.0。',
          '开发商：特拉华州公司 Vexa.ai Inc.。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Vexa 之前',
        content: '**默认设置决定会议数据的去向。**',
        items: [
          '**语音识别。** [架构评审文档](https://docs.vexa.ai/architecture/evaluation)指出，仅自托管并不能阻止音频外传：快速入门使用托管令牌。开发商的[安全页面](https://vexa.ai/security)称该默认方式运行在 Cloudflare Workers AI 上。',
          '**托管服务。** [隐私声明](https://vexa.ai/legal/privacy)称数据存储在美国，除非请求中关闭，否则默认录音。',
          '**同意。** 开发商说明 Vexa 没有同意或告知功能。告知参会者并取得法律要求的同意由你负责。',
          '**智能体联网。** [安全说明](https://docs.vexa.ai/security-compliance)称，除非防火墙或集群加以限制，智能体容器可以访问互联网。',
          '**替代方案。** 不需要机器人的桌面工具见下表。',
        ],
        note: '查阅于 2026年12月25日；PromptQuorum 未运行过 Vexa。',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'Vexa 是什么？',
        content: [
          '**Vexa 为每场会议启动一个浏览器容器，采集音频并推送转写。** README 称 Meet、Teams 和 Zoom 已可用于生产，Jitsi 仍待实测验证。',
          '自托管版本还提供智能体，把会议整理进 Markdown 笔记的 git 仓库。[文档](https://docs.vexa.ai)称托管服务不运行这些智能体。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**自托管需要命令行部署；托管服务只需账号和 API 密钥。**',
        ],
        columns: [
          '选项',
          '说明',
        ],
        rows: [
          {
            '选项': '自托管',
            '说明': '克隆[仓库](https://github.com/Vexa-ai/vexa)后运行 `make all`',
          },
          {
            '选项': '单容器',
            '说明': 'README 中介绍的 `make lite`',
          },
          {
            '选项': '托管价格',
            '说明': '[价格页](https://vexa.ai/pricing)：每席位每月 $12，或机器人每小时 $0.30 加转写 $0.20',
          },
          {
            '选项': '官网',
            '说明': '[vexa.ai](https://vexa.ai)',
          },
          {
            '选项': '文档',
            '说明': '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            '选项': '隐私声明',
            '说明': '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: '价格页称自托管无需许可费。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**需要 Docker 26 或更高版本，要得到文字还需要转写服务。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '软件',
            '来源说明': 'make、git、Docker Engine 26 及以上',
          },
          {
            '项目': '系统',
            '来源说明': '生产环境用 Ubuntu 24.04；Mac 配 Docker Desktop 可试用',
          },
          {
            '项目': 'Apple Silicon',
            '来源说明': '视为实验性：arm64 镜像未经发布验证',
          },
          {
            '项目': '转写',
            '来源说明': '独立单元，默认使用 GPU，另有 CPU 版 compose 文件',
          },
          {
            '项目': '智能体模型',
            '来源说明': 'Anthropic，或经兼容网关接入的自有模型',
          },
        ],
        note: '所查页面未给出自托管的最低内存要求。',
      },
      features: {
        id: 'key-features',
        title: '来源中列出的功能',
        content: [
          '**摘自 README 和文档，均未测试。**',
        ],
        items: [
          '**带发言人的实时转写。** 项目称在大量抢话时约 4% 到 7% 的行发言人姓名可能为空。',
          '**REST API 与 MCP 端点**，供脚本和 AI 客户端使用。',
          '**日历同步**，让机器人加入预定会议。',
          '**录音**存入你自己的 S3 兼容存储。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**开发者**：想把会议转写集成进自家产品。',
          '**IT 团队**：必须把录音保存在公司服务器。',
          '**不适合**：不想维护服务器只要会议纪要的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**转写准确率和延迟。**',
          '**完全隔离运行。** 开发商自己表示从未在断网环境中运行过 Vexa。',
          '**安全认证。** 开发商未列出外部审计或公开的渗透测试，转写内容的静态加密也尚未实现。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Meetily](/power-local-llm/meetily-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费增值 / MIT',
            '主要区别': '本地录音的桌面应用，无会议机器人',
          },
          {
            '应用': '[Anarlog](/power-local-llm/anarlog-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费增值 / MIT',
            '主要区别': '无机器人的会议笔记',
          },
          {
            '应用': '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / GPL-3.0',
            '主要区别': '带发言人标签的本地语音识别',
          },
        ],
        note: '请在各项目页面核对条款；本文未与 Vexa 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '机器人会偷偷入会吗？',
            a: '据开发商称不会：它以你指定的名称作为参会者加入，Teams 或 Meet 的主持人可能需要放行。',
          },
          {
            q: '支持哪些会议平台？',
            a: 'Google Meet、Microsoft Teams 和 Zoom 标为生产可用。Jitsi 采集尚未实测验证。',
          },
          {
            q: '需要 GPU 吗？',
            a: '主系统不需要。独立的转写单元面向 GPU，仓库同时提供 CPU 版本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果开发者或 IT 团队想在自有服务器上运行宽松许可的会议机器人和转写 API，Vexa 很合适。正式会议前请接入自己的语音识别、确定如何告知参会者并限制智能体联网。若只是个人记笔记，桌面工具更简单。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Vexa 仓库](https://github.com/Vexa-ai/vexa)：README、转写单元和发布记录，查阅于 2026年12月25日。',
          '[架构评审](https://docs.vexa.ai/architecture/evaluation)、[安全说明](https://docs.vexa.ai/security-compliance)和[部署文档](https://docs.vexa.ai/deployment)，查阅于 2026年12月25日。',
          '[安全页面](https://vexa.ai/security)、[价格](https://vexa.ai/pricing)、[隐私声明](https://vexa.ai/legal/privacy)和[条款](https://vexa.ai/legal/terms)，查阅于 2026年12月25日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Meetily Review](/zh/power-local-llm/meetily-review)',
          '[Anarlog Review](/zh/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/zh/power-local-llm/transcriptionsuite-review)',
          '[本地 LLM 软件目录](/zh/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة Vexa: استضافة ذاتية وقد يغادر الصوت جهازك',
    seoTitle: 'مراجعة Vexa: استضافة ذاتية وقد يغادر الصوت خوادمك',
    intro: '[Vexa](https://vexa.ai) روبوت اجتماعات مفتوح المصدر مع واجهة برمجية للنسخ الصوتي من Vexa.ai Inc.، يدعم Google Meet وMicrosoft Teams وZoom. تتناول هذه المراجعة الإصدار 0.12.28 وتستند إلى المستودع والوثائق والموقع كما قُرئت في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت Vexa أو اختباره.',
    metaDescription: 'مراجعة Vexa: روبوت اجتماعات يمكن استضافته ذاتياً. أين يذهب الصوت افتراضياً، وما موافقة المشاركين المطلوبة منك، وما لم يُنجز بعد.',
    twitterDescription: 'Vexa: روبوت اجتماعات وواجهة نسخ يمكن استضافتهما، مع مسار الصوت والنواقص التي يجب فحصها.',
    audience: 'المطورون وفرق تقنية المعلومات الراغبون في تشغيل روبوت اجتماعات بأنفسهم ومعرفة وجهة الصوت والحماية التي يجب إضافتها.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Vexa',
    targetKeywords: [
      'مراجعة Vexa',
      'vexa',
      'vexa استضافة ذاتية',
      'روبوت اجتماعات vexa',
      'واجهة نسخ vexa',
      'خصوصية vexa',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يرسل Vexa روبوتاً ظاهراً إلى اجتماعات Meet أو Teams أو Zoom ويعيد عبر واجهة برمجية نصاً مباشراً بأسماء المتحدثين.** **لكي يبقى الصوت في بنيتك التحتية، عليك تشغيل خدمة التعرف على الكلام بنفسك أيضاً.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن تشغيل Vexa بالكامل على خوادمك؟',
        answer: 'تقول الوثائق نعم عند توجيهه إلى وحدة أو نقطة نسخ خاصة بك ونموذج لغوي خاص بك. أما البدء السريع فيمنحك رمزاً لنسخ مستضاف.',
        bullets: [
          'يعمل بحاويات Docker أو على Kubernetes.',
          'وتُباع أيضاً خدمة مستضافة.',
          'الشيفرة بترخيص Apache 2.0.',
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
        label: 'قبل تثبيت Vexa',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Vexa؟',
        anchor: 'what-is-vexa',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'المزايا الواردة في المصادر',
        anchor: 'key-features',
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
            text: 'Vexa برنامج خادم ينضم إلى اجتماعات الفيديو كمشارك ويحوّل الكلام إلى نص.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله عبر Docker وتعطيه رابط الاجتماع فينضم روبوت ويدوّن من قال ماذا.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.12.28 في 9 أكتوبر 2026 وأحدث التزام بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير التوقف.',
          'النطاق: روبوتات اجتماعات ونصوص وتسجيلات ونقطة MCP، ومع الاستضافة الذاتية وكلاء يكتبون ملاحظات Markdown.',
          'الترخيص: Apache 2.0.',
          'الشركة: Vexa.ai Inc.، شركة مسجلة في ديلاوير.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Vexa',
        content: '**الإعدادات الافتراضية تحدد وجهة اجتماعك.**',
        items: [
          '**التعرف على الكلام.** تقول [مراجعة البنية](https://docs.vexa.ai/architecture/evaluation) إن الاستضافة الذاتية وحدها لا تمنع خروج الصوت: فالبدء السريع يستخدم رمزاً مستضافاً. وتذكر [صفحة الأمان](https://vexa.ai/security) أن هذا الافتراضي يعمل على Cloudflare Workers AI.',
          '**الخدمة المستضافة.** يفيد [إشعار الخصوصية](https://vexa.ai/legal/privacy) بأن البيانات تُخزَّن في الولايات المتحدة وأن التسجيل مفعّل ما لم يعطله الطلب.',
          '**الموافقة.** تقول الشركة إن Vexa لا يملك ميزة موافقة أو إشعار. إبلاغ المشاركين والحصول على الموافقة التي يقتضيها القانون مسؤوليتك.',
          '**وصول الوكلاء إلى الشبكة.** تفيد [ملاحظات الأمان](https://docs.vexa.ai/security-compliance) بأن حاويات الوكلاء تصل إلى الإنترنت ما لم يمنعها جدار ناري أو عنقود.',
          '**البدائل.** لأداة مكتبية بلا روبوت انظر الجدول أدناه.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم يشغّل PromptQuorum برنامج Vexa.',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'ما هو Vexa؟',
        content: [
          '**يشغّل Vexa حاوية متصفح لكل اجتماع تلتقط الصوت وتبث النص.** ويصنف README منصات Meet وTeams وZoom على أنها إنتاجية، ويقول إن Jitsi ما زال ينتظر التحقق المباشر.',
          'وفي الاستضافة الذاتية يوجد أيضاً وكلاء يرتبون الاجتماعات في مستودع git من ملاحظات Markdown. وتذكر [الوثائق](https://docs.vexa.ai) أن الخدمة المستضافة لا تشغّلهم.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**الاستضافة الذاتية إعداد عبر سطر الأوامر، أما المستضافة فتحتاج حساباً ومفتاح API فقط.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'استضافة ذاتية',
            'التفاصيل': 'انسخ [المستودع](https://github.com/Vexa-ai/vexa) ثم شغّل `make all`',
          },
          {
            'الخيار': 'حاوية واحدة',
            'التفاصيل': '`make lite` الموصوف في README',
          },
          {
            'الخيار': 'أسعار المستضافة',
            'التفاصيل': '[الأسعار](https://vexa.ai/pricing): $12 للمقعد شهرياً، أو $0.30 لساعة الروبوت مع $0.20 للنسخ',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[vexa.ai](https://vexa.ai)',
          },
          {
            'الخيار': 'الوثائق',
            'التفاصيل': '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            'الخيار': 'الخصوصية',
            'التفاصيل': '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: 'تذكر صفحة الأسعار أن الاستضافة الذاتية بلا رسوم ترخيص.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تحتاج إلى Docker 26 أو أحدث، وإلى خدمة نسخ للحصول على أي نص.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'البرامج',
            'ما تقوله المصادر': 'make وgit وDocker Engine 26 أو أحدث',
          },
          {
            'البند': 'النظام',
            'ما تقوله المصادر': 'Ubuntu 24.04 للإنتاج؛ وMac مع Docker Desktop للتجربة',
          },
          {
            'البند': 'Apple Silicon',
            'ما تقوله المصادر': 'تجريبي: صور arm64 غير مُتحقَّق منها في الإصدار',
          },
          {
            'البند': 'النسخ الصوتي',
            'ما تقوله المصادر': 'وحدة منفصلة، GPU افتراضياً مع ملف compose للمعالج',
          },
          {
            'البند': 'نموذج الوكلاء',
            'ما تقوله المصادر': 'Anthropic أو نموذجك عبر بوابة متوافقة',
          },
        ],
        note: 'لا تذكر الصفحات المقروءة حداً أدنى للذاكرة للاستضافة الذاتية.',
      },
      features: {
        id: 'key-features',
        title: 'المزايا الواردة في المصادر',
        content: [
          '**من README والوثائق، ولم يُختبر أي منها.**',
        ],
        items: [
          '**نص مباشر مع المتحدثين.** يقول المشروع إن الاسم قد يبقى فارغاً في نحو 4 إلى 7% من الأسطر عند تداخل الكلام بشدة.',
          '**واجهة REST ونقطة MCP** للبرامج النصية وعملاء الذكاء الاصطناعي.',
          '**مزامنة التقويم** لانضمام الروبوت إلى الاجتماعات المجدولة.',
          '**التسجيلات** في تخزينك المتوافق مع S3.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون** الذين يريدون نصوص الاجتماعات داخل منتجهم.',
          '**فرق تقنية المعلومات** الملزمة بإبقاء التسجيلات على خوادم الشركة.',
          '**لا يناسب** من يريد ملاحظات دون إدارة خادم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**دقة النصوص وزمن تأخرها.**',
          '**تشغيل معزول تماماً.** تقول الشركة نفسها إنها لم تشغّل Vexa قط على شبكة منقطعة.',
          '**شهادات الأمان.** لا تذكر الشركة تدقيقاً خارجياً أو اختبار اختراق منشوراً، ولم يُنجز تشفير النصوص المخزنة بعد.',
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
            'التطبيق': '[Meetily](/power-local-llm/meetily-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'فريميوم / MIT',
            'الفرق الأساسي': 'تطبيق مكتبي يسجّل محلياً دون روبوت',
          },
          {
            'التطبيق': '[Anarlog](/power-local-llm/anarlog-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'فريميوم / MIT',
            'الفرق الأساسي': 'دفتر اجتماعات دون روبوت',
          },
          {
            'التطبيق': '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الأساسي': 'تعرف محلي على الكلام مع تمييز المتحدثين',
          },
        ],
        note: 'قارن الشروط في صفحة كل مشروع؛ ولم يُختبر أي منها مقابل Vexa.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ينضم الروبوت سراً؟',
            a: 'بحسب الشركة لا: ينضم كمشارك بالاسم الذي تختاره، وقد يحتاج مضيف Teams أو Meet إلى قبوله.',
          },
          {
            q: 'ما المنصات المدعومة؟',
            a: 'Google Meet وMicrosoft Teams وZoom مصنفة إنتاجية. أما الالتقاط في Jitsi فلم يُتحقق منه مباشرة.',
          },
          {
            q: 'هل أحتاج إلى GPU؟',
            a: 'ليس للمنظومة الأساسية. وحدة النسخ المنفصلة مصممة لـ GPU، ويتضمن المستودع نسخة للمعالج أيضاً.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Vexa المطورين وفرق التقنية الراغبين في روبوت اجتماعات وواجهة نسخ بترخيص متساهل على خوادمهم. قبل الاجتماعات الحقيقية اربط التعرف على الكلام الخاص بك، وحدّد طريقة إبلاغ المشاركين، وقيّد شبكة الوكلاء. وللملاحظات الشخصية يكون التطبيق المكتبي أبسط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Vexa](https://github.com/Vexa-ai/vexa): README ووحدة النسخ والإصدارات، قُرئت في 25 ديسمبر 2026.',
          '[مراجعة البنية](https://docs.vexa.ai/architecture/evaluation) و[الأمان](https://docs.vexa.ai/security-compliance) و[النشر](https://docs.vexa.ai/deployment)، قُرئت في 25 ديسمبر 2026.',
          '[صفحة الأمان](https://vexa.ai/security) و[الأسعار](https://vexa.ai/pricing) و[الخصوصية](https://vexa.ai/legal/privacy) و[الشروط](https://vexa.ai/legal/terms)، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Meetily Review](/ar/power-local-llm/meetily-review)',
          '[Anarlog Review](/ar/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/ar/power-local-llm/transcriptionsuite-review)',
          '[دليل برامج LLM المحلية](/ar/directory)',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Vexa 리뷰: 직접 호스팅해도 음성이 외부로 갈 수 있음',
    seoTitle: 'Vexa 리뷰: 직접 호스팅해도 음성은 나갈 수 있음',
    intro: '[Vexa](https://vexa.ai)는 Vexa.ai Inc.의 오픈소스 회의 봇 겸 전사 API로 Google Meet, Microsoft Teams, Zoom을 지원합니다. 이 글은 버전 0.12.28을 대상으로 2026년 12월 25일에 확인한 저장소, 문서, 웹사이트를 바탕으로 하며, PromptQuorum은 Vexa를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Vexa 리뷰: 직접 호스팅하는 회의 봇. 기본 설정에서 음성이 어디로 가는지, 참석자 동의와 아직 없는 기능을 도입 전에 확인하세요.',
    twitterDescription: 'Vexa 리뷰: 직접 호스팅하는 회의 봇과 전사 API, 음성 경로와 빠진 기능까지.',
    audience: '회의 봇을 직접 운영하려는 개발자와 IT 팀으로, 음성이 어디로 가고 어떤 보호 조치를 더해야 하는지 알아야 하는 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Vexa 리뷰',
    targetKeywords: [
      'Vexa 리뷰',
      'vexa',
      'vexa 자체 호스팅',
      'vexa 회의 봇',
      'vexa 전사 api',
      'vexa 개인정보',
    ],
    current_models_mentioned: [
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Vexa는 눈에 보이는 봇을 Meet, Teams, Zoom 회의에 보내고 화자 이름이 붙은 실시간 전사를 API로 돌려줍니다.** **음성을 자체 인프라에 남기려면 음성 인식 서비스도 직접 운영해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Vexa를 자체 서버에서만 실행할 수 있습니까?',
        answer: '문서에 따르면 자체 전사 장치나 엔드포인트와 자체 언어 모델을 지정하면 가능합니다. 빠른 시작은 호스팅 전사 토큰을 안내합니다.',
        bullets: [
          'Docker 컨테이너나 Kubernetes에서 실행됩니다.',
          '호스팅 서비스도 판매합니다.',
          '코드는 Apache 2.0입니다.',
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
        label: 'Vexa 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Vexa란?',
        anchor: 'what-is-vexa',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '출처에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 것',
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
            text: 'Vexa는 화상 회의에 참석자로 들어가 발언을 글로 바꾸는 서버 소프트웨어입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Docker로 실행하고 회의 링크를 주면 봇이 들어와 누가 무엇을 말했는지 기록합니다.',
          },
        ],
        items: [
          '유지 관리: 0.12.28은 2026년 10월 9일에 출시되었고 최신 커밋은 2026년 12월 25일이므로 방치 경고 대상이 아닙니다.',
          '범위: 회의 봇, 전사, 녹음, MCP 엔드포인트. 자체 호스팅에서는 Markdown 노트를 만드는 에이전트도 제공됩니다.',
          '라이선스: Apache 2.0.',
          '개발사: 델라웨어 법인 Vexa.ai Inc.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vexa 설치 전에',
        content: '**기본 설정이 회의 데이터의 행선지를 정합니다.**',
        items: [
          '**음성 인식.** [아키텍처 검토 문서](https://docs.vexa.ai/architecture/evaluation)는 직접 호스팅만으로는 음성 반출이 막히지 않는다고 밝힙니다. 빠른 시작은 호스팅 토큰을 쓰며, 개발사의 [보안 페이지](https://vexa.ai/security)에 따르면 이 기본값은 Cloudflare Workers AI에서 처리됩니다.',
          '**호스팅 서비스.** [개인정보 고지](https://vexa.ai/legal/privacy)에 따르면 데이터는 미국에 저장되고, 요청에서 끄지 않으면 녹음이 켜집니다.',
          '**동의.** 개발사는 Vexa에 동의나 고지 기능이 없다고 밝힙니다. 참석자에게 알리고 법이 요구하는 동의를 받는 책임은 사용자에게 있습니다.',
          '**에이전트 네트워크.** [보안 문서](https://docs.vexa.ai/security-compliance)에 따르면 방화벽이나 클러스터로 막지 않으면 에이전트 컨테이너가 인터넷에 접속합니다.',
          '**대안.** 봇 없는 데스크톱 도구는 아래 표를 참고하십시오.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 Vexa를 실행하지 않았습니다.',
      },
      overview: {
        id: 'what-is-vexa',
        title: 'Vexa란?',
        content: [
          '**Vexa는 회의마다 브라우저 컨테이너를 띄워 음성을 수집하고 전사를 전송합니다.** README는 Meet, Teams, Zoom을 운영 수준으로 표시하고 Jitsi는 실환경 검증이 남았다고 합니다.',
          '자체 호스팅에서는 회의를 Markdown 노트 git 저장소로 정리하는 에이전트도 있습니다. [문서](https://docs.vexa.ai)에 따르면 호스팅 서비스는 이 에이전트를 실행하지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**직접 호스팅은 명령줄 설치이며, 호스팅 서비스는 계정과 API 키만 필요합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '직접 호스팅',
            '내용': '[저장소](https://github.com/Vexa-ai/vexa) 복제 후 `make all` 실행',
          },
          {
            '항목': '단일 컨테이너',
            '내용': 'README에 설명된 `make lite`',
          },
          {
            '항목': '호스팅 요금',
            '내용': '[요금](https://vexa.ai/pricing): 좌석당 월 $12, 또는 봇 시간당 $0.30에 전사 $0.20 추가',
          },
          {
            '항목': '웹사이트',
            '내용': '[vexa.ai](https://vexa.ai)',
          },
          {
            '항목': '문서',
            '내용': '[docs.vexa.ai](https://docs.vexa.ai)',
          },
          {
            '항목': '개인정보',
            '내용': '[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)',
          },
        ],
        note: '요금 페이지는 직접 호스팅에 라이선스 비용이 없다고 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Docker 26 이상이 필요하고, 텍스트를 얻으려면 전사 서비스가 있어야 합니다.**',
        ],
        columns: [
          '요건',
          '출처 설명',
        ],
        rows: [
          {
            '요건': '소프트웨어',
            '출처 설명': 'make, git, Docker Engine 26 이상',
          },
          {
            '요건': '운영체제',
            '출처 설명': '운영용은 Ubuntu 24.04, 시험용은 Docker Desktop을 쓰는 Mac',
          },
          {
            '요건': 'Apple Silicon',
            '출처 설명': '실험 단계: arm64 이미지는 릴리스 검증 대상 아님',
          },
          {
            '요건': '전사',
            '출처 설명': '별도 장치. 기본은 GPU이며 CPU용 compose 파일 있음',
          },
          {
            '요건': '에이전트 모델',
            '출처 설명': 'Anthropic 또는 호환 게이트웨이를 통한 자체 모델',
          },
        ],
        note: '확인한 페이지에는 직접 호스팅의 최소 RAM이 나오지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처에 나온 기능',
        content: [
          '**README와 문서의 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**화자 구분 실시간 전사.** 프로젝트에 따르면 발언이 심하게 겹치면 약 4~7%의 줄에서 화자 이름이 비어 있을 수 있습니다.',
          '**REST API와 MCP 엔드포인트**로 스크립트와 AI 클라이언트 연동.',
          '**캘린더 동기화**로 예정된 회의에 봇 참석.',
          '**녹음**은 자체 S3 호환 저장소에 보관.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**개발자**: 자사 제품에 회의 전사를 넣으려는 경우.',
          '**IT 팀**: 녹음을 회사 서버에 두어야 하는 경우.',
          '**부적합**: 서버 작업 없이 회의록만 원하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**전사 정확도와 지연 시간.**',
          '**완전 격리 환경 실행.** 개발사 스스로 연결이 끊긴 네트워크에서 실행해 본 적이 없다고 밝힙니다.',
          '**보안 인증.** 외부 감사나 공개된 침투 테스트가 제시되지 않았고, 저장 전사본의 암호화도 아직 구현되지 않았습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Meetily](/power-local-llm/meetily-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '핵심 차이': '봇 없이 로컬 녹음하는 데스크톱 앱',
          },
          {
            '앱': '[Anarlog](/power-local-llm/anarlog-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '핵심 차이': '봇 없는 회의 노트',
          },
          {
            '앱': '[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '핵심 차이': '화자 라벨이 있는 로컬 음성 인식',
          },
        ],
        note: '조건은 각 프로젝트 페이지에서 확인하십시오. Vexa와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '봇이 몰래 참석합니까?',
            a: '개발사에 따르면 그렇지 않습니다. 지정한 이름의 참석자로 들어가며, Teams나 Meet 주최자의 승인이 필요할 수 있습니다.',
          },
          {
            q: '어떤 회의 플랫폼을 지원합니까?',
            a: 'Google Meet, Microsoft Teams, Zoom이 운영 수준입니다. Jitsi 수집은 실환경 검증 전입니다.',
          },
          {
            q: 'GPU가 필요합니까?',
            a: '본체에는 필요 없습니다. 별도 전사 장치는 GPU용이며 저장소에 CPU 버전도 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '관대한 라이선스의 회의 봇과 전사 API를 자체 서버에 두려는 개발자와 IT 팀에 맞습니다. 실제 회의 전에 자체 음성 인식을 연결하고, 참석자 고지 방법을 정하고, 에이전트의 네트워크를 제한하십시오. 개인 회의록만 필요하면 데스크톱 앱이 더 간단합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Vexa 저장소](https://github.com/Vexa-ai/vexa): README, 전사 장치, 릴리스 (2026년 12월 25일 확인).',
          '[아키텍처 검토](https://docs.vexa.ai/architecture/evaluation), [보안 문서](https://docs.vexa.ai/security-compliance), [배포 문서](https://docs.vexa.ai/deployment) (2026년 12월 25일 확인).',
          '[보안 페이지](https://vexa.ai/security), [요금](https://vexa.ai/pricing), [개인정보](https://vexa.ai/legal/privacy), [약관](https://vexa.ai/legal/terms) (2026년 12월 25일 확인).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Meetily Review](/ko/power-local-llm/meetily-review)',
          '[Anarlog Review](/ko/power-local-llm/anarlog-review)',
          '[TranscriptionSuite Review](/ko/power-local-llm/transcriptionsuite-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
