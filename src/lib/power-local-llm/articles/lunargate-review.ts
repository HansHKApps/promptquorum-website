// LunarGate Review: self-hosted, OpenAI-compatible AI gateway written in Go (MIT), with an optional hosted Dashboard
// Slug: lunargate-review
// Companion to: litellm-review, clawrouter-review, plano-review
// Sources (all read 2026-12-25, no hands-on testing): lunargate.ai (+ /pricing, /cookie-policy), GitHub lunargate-ai/gateway (README, LICENSE,
// releases, commits, configs), docs.lunargate.ai (quickstart, observability, data_sharing, security, caching, changelog, install script).
// Latest release v0.4.2 and newest commit 2026-11-06. No privacy policy, terms or imprint found, so no HQ flag.
// Paid Dashboard tiers are listed as coming soon, so their prices are not quoted and no currency localisation is needed.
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
    originalSource: 'https://lunargate.ai',
    nugget: {"angle": "self-hosted gateway with one OpenAI-compatible endpoint for local and cloud models", "fact": "LunarGate is a free, self-hosted AI gateway written in Go that gives your apps one OpenAI-compatible endpoint for local and cloud models.", "sourceUrl": "https://docs.lunargate.ai/guides/observability/", "readDate": "2026-12-25"},
    theme: 'Overview & Reference',
    title: 'LunarGate Review: Self-Hosted OpenAI-Compatible Gateway',
    seoTitle: 'LunarGate Review: Self-Hosted OpenAI-Compatible Gateway',
    intro: '[LunarGate](https://lunargate.ai) is an MIT-licensed AI gateway you run yourself: one OpenAI-compatible address in front of local backends such as Ollama and cloud providers. Its optional Dashboard is a hosted service, and according to its documentation one of its settings, remote control, moves request content regardless of the sharing switches. This review is based on the project site, documentation and repository read on 25 December 2026; PromptQuorum has not installed or tested LunarGate.',
    metaDescription: 'LunarGate is a free, MIT-licensed, self-hosted AI gateway written in Go that gives your apps one OpenAI-compatible endpoint for local and cloud models.',
    twitterDescription: 'LunarGate is a free, MIT-licensed, self-hosted AI gateway written in Go that gives your apps one OpenAI-compatible endpoint for local and cloud models.',
    audience: 'Developers and small teams who want one endpoint for local and cloud models and need to know what leaves their server.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LunarGate review',
    targetKeywords: [
      'lunargate review',
      'lunargate gateway',
      'lunargate ai',
      'self-hosted llm gateway',
      'openai compatible gateway ollama',
      'litellm alternative go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate is a free, self-hosted AI gateway written in Go that gives your apps one OpenAI-compatible endpoint for local and cloud models.** **According to its documentation, prompts stay on your infrastructure by default; connecting the hosted Dashboard can change that.**',
    quickAnswerTop: {
      en: {
        question: 'Do prompts leave your server with LunarGate?',
        answer: 'Not to LunarGate by default, according to the [observability guide](https://docs.lunargate.ai/guides/observability/): Dashboard sharing and remote control are both off. Requests still go to whichever model provider you configure, so a cloud provider receives them while a local Ollama keeps them on your machine.',
        bullets: [
          'Binaries for macOS and Linux, plus a container image.',
          'MIT licence for the gateway.',
          'A version check to LunarGate is on by default and can be switched off.',
          'No Windows build is listed.',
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
        label: 'What Is LunarGate?',
        anchor: 'what-is-lunargate',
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
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and the Dashboard',
        anchor: 'privacy',
      },
      {
        label: 'Limits and Open Questions',
        anchor: 'limits',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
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
            text: 'LunarGate sits between your applications and model providers and routes, retries and falls back behind one API.',
          },
          {
            type: 'plain-terms',
            text: 'Your code talks to one address on your own server, and a config file decides which local or cloud model answers.',
          },
        ],
        items: [
          'Maintenance: the latest release, [v0.4.2](https://github.com/lunargate-ai/gateway/releases), and the newest commit we found are both dated 6 November 2026.',
          'Default: the gateway is not connected to the hosted Dashboard.',
          'Local models: Ollama and other OpenAI-compatible backends are supported.',
          'Maturity: the maker says it is under active development and configuration may still change.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the website, documentation and repository read on 25 December 2026. PromptQuorum has not installed, run or benchmarked LunarGate.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Dashboard switches.** Decide on prompt sharing, response sharing and remote control separately; see [Data Flow and the Dashboard](#privacy).',
          '**Access control.** The built-in API-key check is basic, and the [security guide](https://docs.lunargate.ai/guides/security/) says not to expose the gateway to the public internet as a finished multi-user edge.',
          '**No legal pages.** We found a cookie policy but no privacy policy, terms of service or company imprint on lunargate.ai on 25 December 2026, although the site offers accounts.',
          '**Alternatives.** Established gateways may suit you better; see [Competitors and Alternatives](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'What Is LunarGate?',
        content: [
          '**LunarGate is a [Go program](https://github.com/lunargate-ai/gateway) that exposes an OpenAI-compatible API and forwards each request to the provider your configuration selects.** The maker lists OpenAI, Anthropic, Ollama, DeepSeek and other OpenAI-compatible backends.',
          'The gateway is the open-source part. A separate Dashboard at app.lunargate.ai adds request logs and analytics, which the maker describes as hosted in the EU and optional.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**The gateway is free; the hosted Dashboard has a free tier, and paid tiers are listed as coming soon.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            Option: 'Linux',
            'How to get it': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            Option: 'Container',
            'How to get it': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            Option: 'Website',
            'How to get it': '[lunargate.ai](https://lunargate.ai)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            Option: 'Dashboard plans',
            'How to get it': '[Pricing page](https://lunargate.ai/pricing)',
          },
        ],
        note: 'The free Dashboard tier is listed with 1 gateway, 10,000 requests a month and 3-day request retention.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: ['**You need a macOS or Linux machine, or a container host, and at least one model provider.**'],
        columns: ['Item', 'What the sources state'],
        rows: [
          {
            Item: 'Systems',
            'What the sources state': 'macOS and Linux, amd64 and arm64',
          },
          {
            Item: 'Provider',
            'What the sources state': 'A provider key, or a local Ollama',
          },
          {
            Item: 'Configuration',
            'What the sources state': 'A config.yaml you write yourself',
          },
          {
            Item: 'Size',
            'What the sources state': 'Binary about 10 to 12 MB, per the maker',
          },
          {
            Item: 'Model hardware',
            'What the sources state': 'Depends on the backend you connect',
          },
        ],
        note: 'The install script places only the program; it does not create a configuration file.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: ['**Each item comes from the repository or documentation; none has been tested.**'],
        items: [
          '**Routing** by request path and headers, with weighted, round-robin or random target selection.',
          '**Retries, fallback and circuit breakers;** breaker thresholds are fixed in version 0.4.0.',
          '**Automatic tiering** through the model name `lunargate/auto`, which scores request complexity and picks a route.',
          '**Exact-match cache** in memory, off by default; it is not a semantic cache.',
          '**Prometheus metrics** at `/metrics`, available without the Dashboard.',
          '**Streaming, tool calls and embeddings** across supported providers.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and the Dashboard',
        content: [
          '**According to the [data sharing reference](https://docs.lunargate.ai/reference/configuration-data-sharing/), sharing and remote control default to off, so prompt and response bodies are not sent to LunarGate unless you enable it.** With sharing on and both content flags off, the Dashboard receives metadata such as timing, model, route, token counts and optional user or team tags.',
          'Remote control is separate. The documentation says each Dashboard sandbox request and its complete response travel through the control channel, even when prompt and response sharing are off. The README example for connecting the Dashboard sets prompt sharing, response sharing and remote control all to true, so copy it with care.',
          'The documentation also warns that the metadata is not automatically anonymous, and that error text in request logs may repeat parts of a prompt.',
          'A version check to get.lunargate.ai runs by default and sends the version and processor type; `update_check.enabled: false` stops it.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. The gateway source is public, but PromptQuorum has not audited it, inspected traffic or examined the hosted Dashboard.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Questions',
        items: [
          '**Encryption claim.** End-to-end encrypted observability is listed as a roadmap item, not a current feature.',
          '**External login.** External authentication backends are not implemented.',
          '**Platforms.** No Windows release files are listed.',
          '**Operator and performance.** No company name or address is stated in what we read, and we found no independent benchmarks.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Good fit:** developers who want a small MIT gateway with local models and a config file they control.',
          '**Think twice:** teams that need a published privacy policy or data processing terms before sending metadata to a hosted service.',
          '**Not for you:** anyone who wants a public multi-tenant gateway with full access control out of the box.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['Gateway', 'What it is', 'Licence', 'Choose it when'],
        rows: [
          {
            Gateway: '[LiteLLM](/power-local-llm/litellm-review)',
            'What it is': 'Python proxy and SDK',
            Licence: 'MIT, enterprise folder apart',
            'Choose it when': 'You want a widely used gateway',
          },
          {
            Gateway: '[ClawRouter](/power-local-llm/clawrouter-review)',
            'What it is': 'Model router for agents',
            Licence: 'MIT',
            'Choose it when': 'You want routing for agent tools',
          },
          {
            Gateway: '[Plano](/power-local-llm/plano-review)',
            'What it is': 'Envoy-based AI data plane',
            Licence: 'Apache-2.0',
            'Choose it when': 'You want proxy-level guardrails',
          },
        ],
        note: 'PromptQuorum has not compared these gateways in tests.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can LunarGate use only local models?',
            a: 'Yes. The [quickstart](https://docs.lunargate.ai/getting-started/quickstart/) shows a configuration with Ollama at 127.0.0.1 as the only provider.',
          },
          {
            q: 'Do I need a LunarGate account?',
            a: 'Not for the gateway. An account is needed only to create a key for the hosted Dashboard.',
          },
          {
            q: 'Does it replace my OpenAI client library?',
            a: 'No. You keep the client and change its base address to the gateway.',
          },
          {
            q: 'How can I keep metrics without the Dashboard?',
            a: 'Leave data sharing disabled and read the local Prometheus endpoint, which the documentation says stays available.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LunarGate is a young, actively released gateway with a permissive licence and local-first defaults as documented. The main thing to get right is the Dashboard: leave remote control off unless you want request content to pass through it, and do not copy the all-on sample blindly. Teams with compliance duties should ask the maker for privacy terms first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[lunargate.ai](https://lunargate.ai) and [pricing](https://lunargate.ai/pricing): claims and plans; read 25 December 2026.',
          '[GitHub repository](https://github.com/lunargate-ai/gateway): README, licence, releases.',
          '[Observability guide](https://docs.lunargate.ai/guides/observability/) and [data sharing reference](https://docs.lunargate.ai/reference/configuration-data-sharing/): data flow and remote control.',
          '[Security guide](https://docs.lunargate.ai/guides/security/): access control limits.',
          '[Quickstart](https://docs.lunargate.ai/getting-started/quickstart/): installation and Ollama configuration.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM Review](/power-local-llm/litellm-review): the Python gateway and SDK.',
          '[ClawRouter Review](/power-local-llm/clawrouter-review): routing for agent workloads.',
          '[Plano Review](/power-local-llm/plano-review): an Envoy-based AI proxy.',
          '[Local AI Software Directory](/directory): browse more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'LunarGate Review: Self-Hosted OpenAI-Compatible Gateway',
      description: 'LunarGate is a free, MIT-licensed, self-hosted AI gateway written in Go that gives your apps one OpenAI-compatible endpoint for local and cloud models.',
      url: 'https://www.promptquorum.com/power-local-llm/lunargate-review',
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
        audienceType: 'Developers considering a self-hosted LLM gateway',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'LunarGate',
        },
        {
          '@type': 'Thing',
          name: 'LLM gateway',
        },
        {
          '@type': 'Thing',
          name: 'OpenAI-compatible API',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/lunargate-review',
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
          name: 'LunarGate Review',
          item: 'https://www.promptquorum.com/power-local-llm/lunargate-review',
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
    title: 'LunarGate im Check: Self-Hosted-Gateway für KI-Modelle',
    seoTitle: 'LunarGate im Check: Self-Hosted-Gateway für KI-Modelle',
    intro: '[LunarGate](https://lunargate.ai) ist ein KI-Gateway unter MIT-Lizenz, das Sie selbst betreiben: eine OpenAI-kompatible Adresse vor lokalen Backends wie Ollama und Cloud-Anbietern. Das optionale Dashboard ist ein gehosteter Dienst, und laut Dokumentation überträgt eine Einstellung, die Fernsteuerung, Anfrageinhalte unabhängig von den Freigabeschaltern. Dieser Test beruht auf Website, Dokumentation und Repository (Stand 25. Dezember 2026); PromptQuorum hat LunarGate weder installiert noch getestet.',
    metaDescription: 'LunarGate ist ein freies, selbst gehostetes KI-Gateway unter MIT-Lizenz in Go mit einem OpenAI-kompatiblen Endpunkt für lokale und Cloud-Modelle.',
    twitterDescription: 'LunarGate ist ein freies, selbst gehostetes KI-Gateway unter MIT-Lizenz in Go mit einem OpenAI-kompatiblen Endpunkt für lokale und Cloud-Modelle.',
    audience: 'Entwickler und kleine Teams, die eine Adresse für lokale und Cloud-Modelle möchten und wissen müssen, was ihren Server verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LunarGate Test',
    targetKeywords: [
      'lunargate test',
      'lunargate gateway',
      'lunargate ki',
      'selbst gehostetes llm gateway',
      'openai kompatibles gateway ollama',
      'litellm alternative go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate ist ein kostenloses, selbst gehostetes KI-Gateway in Go, das Ihren Apps eine OpenAI-kompatible Adresse für lokale und Cloud-Modelle gibt.** **Laut Dokumentation bleiben Prompts standardmäßig in Ihrer Infrastruktur; das Anbinden des gehosteten Dashboards kann das ändern.**',
    quickAnswerTop: {
      de: {
        question: 'Verlassen Prompts mit LunarGate Ihren Server?',
        answer: 'Laut [Observability-Leitfaden](https://docs.lunargate.ai/guides/observability/) standardmäßig nicht in Richtung LunarGate: Datenfreigabe und Fernsteuerung sind aus. Anfragen gehen weiterhin an den konfigurierten Anbieter; ein Cloud-Anbieter erhält sie, ein lokales Ollama behält sie auf Ihrem Rechner.',
        bullets: [
          'Programme für macOS und Linux sowie ein Container-Image.',
          'MIT-Lizenz für das Gateway.',
          'Eine Versionsprüfung bei LunarGate ist ab Werk an und abschaltbar.',
          'Eine Windows-Version ist nicht aufgeführt.',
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
        label: 'Was ist LunarGate?',
        anchor: 'what-is-lunargate',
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
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Dashboard',
        anchor: 'privacy',
      },
      {
        label: 'Grenzen und offene Fragen',
        anchor: 'limits',
      },
      {
        label: 'Für wen sich das Gateway eignet',
        anchor: 'who-should-use',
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
            text: 'LunarGate sitzt zwischen Anwendungen und Modellanbietern und übernimmt Routing, Wiederholungen und Ausweichziele hinter einer API.',
          },
          {
            type: 'plain-terms',
            text: 'Ihr Code spricht eine Adresse auf Ihrem Server an, und eine Konfigurationsdatei entscheidet, welches lokale oder Cloud-Modell antwortet.',
          },
        ],
        items: [
          'Pflege: Die neueste Version [v0.4.2](https://github.com/lunargate-ai/gateway/releases) und der jüngste gefundene Commit sind vom 6. November 2026.',
          'Voreinstellung: Das Gateway ist nicht mit dem gehosteten Dashboard verbunden.',
          'Lokale Modelle: Ollama und andere OpenAI-kompatible Backends werden unterstützt.',
          'Reife: Laut Hersteller wird aktiv entwickelt, und die Konfiguration kann sich noch ändern.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat LunarGate weder installiert noch ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Dashboard-Schalter.** Entscheiden Sie Prompt-Freigabe, Antwort-Freigabe und Fernsteuerung getrennt, siehe [Datenfluss und Dashboard](#privacy).',
          '**Zugriffsschutz.** Die eingebaute API-Schlüssel-Prüfung ist einfach; laut [Sicherheitsleitfaden](https://docs.lunargate.ai/guides/security/) soll das Gateway nicht wie ein fertiger Mehrbenutzer-Zugang ins öffentliche Internet gestellt werden.',
          '**Keine Rechtsseiten.** Wir fanden am 25. Dezember 2026 auf lunargate.ai eine Cookie-Richtlinie, aber weder Datenschutzerklärung noch Nutzungsbedingungen oder Impressum, obwohl die Seite Konten anbietet.',
          '**Alternativen.** Etablierte Gateways passen eventuell besser, siehe [Wettbewerber und Alternativen](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'Was ist LunarGate?',
        content: [
          '**LunarGate ist ein [Go-Programm](https://github.com/lunargate-ai/gateway), das eine OpenAI-kompatible API bereitstellt und jede Anfrage an den per Konfiguration gewählten Anbieter weiterleitet.** Der Hersteller nennt OpenAI, Anthropic, Ollama, DeepSeek und weitere OpenAI-kompatible Backends.',
          'Quelloffen ist das Gateway. Ein separates Dashboard unter app.lunargate.ai ergänzt Anfrageprotokolle und Auswertungen; laut Hersteller ist es optional und in der EU gehostet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Das Gateway ist kostenlos; das gehostete Dashboard hat eine Gratis-Stufe, bezahlte Stufen sind als demnächst angekündigt.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'macOS',
            Bezug: '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            Option: 'Linux',
            Bezug: '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            Option: 'Container',
            Bezug: '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            Option: 'Website',
            Bezug: '[lunargate.ai](https://lunargate.ai)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            Option: 'Dashboard-Tarife',
            Bezug: '[Preisseite](https://lunargate.ai/pricing)',
          },
        ],
        note: 'Die Gratis-Stufe des Dashboards ist mit 1 Gateway, 10.000 Anfragen pro Monat und 3 Tagen Aufbewahrung angegeben.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen einen Rechner mit macOS oder Linux oder einen Container-Host und mindestens einen Modellanbieter.**',
        ],
        columns: ['Punkt', 'Angabe der Quellen'],
        rows: [
          {
            Punkt: 'Systeme',
            'Angabe der Quellen': 'macOS und Linux, amd64 und arm64',
          },
          {
            Punkt: 'Anbieter',
            'Angabe der Quellen': 'Ein API-Schlüssel oder ein lokales Ollama',
          },
          {
            Punkt: 'Konfiguration',
            'Angabe der Quellen': 'Eine selbst geschriebene config.yaml',
          },
          {
            Punkt: 'Größe',
            'Angabe der Quellen': 'Programm laut Hersteller etwa 10 bis 12 MB',
          },
          {
            Punkt: 'Modell-Hardware',
            'Angabe der Quellen': 'Hängt vom angeschlossenen Backend ab',
          },
        ],
        note: 'Das Installationsskript legt nur das Programm ab und erzeugt keine Konfigurationsdatei.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: ['**Alle Punkte stammen aus Repository oder Dokumentation; nichts davon wurde getestet.**'],
        items: [
          '**Routing** nach Pfad und Headern, mit gewichteter, reihum- oder zufälliger Zielwahl.',
          '**Wiederholungen, Ausweichziele und Schutzschalter;** deren Schwellen sind in Version 0.4.0 fest.',
          '**Automatische Stufung** über den Modellnamen `lunargate/auto`, der die Komplexität bewertet und eine Route wählt.',
          '**Zwischenspeicher für identische Anfragen** im Arbeitsspeicher, standardmäßig aus; kein semantischer Cache.',
          '**Prometheus-Metriken** unter `/metrics`, auch ohne Dashboard.',
          '**Streaming, Tool-Aufrufe und Embeddings** über unterstützte Anbieter.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Dashboard',
        content: [
          '**Laut [Referenz zur Datenfreigabe](https://docs.lunargate.ai/reference/configuration-data-sharing/) sind Freigabe und Fernsteuerung standardmäßig aus, sodass Prompt- und Antworttexte nicht an LunarGate gehen, solange Sie nichts aktivieren.** Ist die Freigabe an, beide Inhaltsschalter aber aus, erhält das Dashboard Metadaten wie Zeiten, Modell, Route, Token-Zahlen und optionale Nutzer- oder Team-Kennungen.',
          'Die Fernsteuerung ist davon getrennt. Laut Dokumentation laufen jede Sandbox-Anfrage aus dem Dashboard und die vollständige Antwort über den Steuerkanal, auch wenn die Freigaben aus sind. Das README-Beispiel zur Dashboard-Anbindung setzt Prompt-Freigabe, Antwort-Freigabe und Fernsteuerung auf true; übernehmen Sie es mit Bedacht.',
          'Die Dokumentation warnt außerdem, dass die Metadaten nicht automatisch anonym sind und Fehlertexte in Protokollen Teile eines Prompts wiederholen können.',
          'Eine Versionsprüfung bei get.lunargate.ai läuft ab Werk und sendet Version und Prozessortyp; `update_check.enabled: false` stoppt sie.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Herstellers. Der Quellcode des Gateways ist öffentlich, PromptQuorum hat ihn aber nicht geprüft, keinen Verkehr beobachtet und das Dashboard nicht untersucht.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Fragen',
        items: [
          '**Verschlüsselung.** Ende-zu-Ende-verschlüsselte Auswertung steht als Vorhaben auf der Roadmap und ist keine aktuelle Funktion.',
          '**Externe Anmeldung.** Externe Authentifizierungsdienste sind nicht implementiert.',
          '**Plattformen.** Windows-Pakete sind nicht aufgeführt.',
          '**Betreiber und Leistung.** In den gelesenen Quellen steht kein Firmenname und keine Anschrift; unabhängige Messungen fanden wir nicht.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich das Gateway eignet',
        items: [
          '**Passt:** Entwickler, die ein kleines MIT-Gateway mit lokalen Modellen und eigener Konfigurationsdatei wollen.',
          '**Genau abwägen:** Teams, die vor der Übermittlung von Metadaten an einen Dienst eine Datenschutzerklärung oder Auftragsverarbeitung benötigen.',
          '**Nicht geeignet:** wer sofort einen öffentlichen Mehrmandanten-Zugang mit vollständiger Zugriffskontrolle braucht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: ['Gateway', 'Was es ist', 'Lizenz', 'Sinnvoll, wenn'],
        rows: [
          {
            Gateway: '[LiteLLM](/de/power-local-llm/litellm-review)',
            'Was es ist': 'Python-Proxy und SDK',
            Lizenz: 'MIT, Enterprise-Ordner separat',
            'Sinnvoll, wenn': 'Sie ein weit verbreitetes Gateway wollen',
          },
          {
            Gateway: '[ClawRouter](/de/power-local-llm/clawrouter-review)',
            'Was es ist': 'Modell-Router für Agenten',
            Lizenz: 'MIT',
            'Sinnvoll, wenn': 'Sie Routing für Agenten brauchen',
          },
          {
            Gateway: '[Plano](/de/power-local-llm/plano-review)',
            'Was es ist': 'KI-Datenebene auf Envoy-Basis',
            Lizenz: 'Apache-2.0',
            'Sinnvoll, wenn': 'Sie Leitplanken auf Proxy-Ebene wollen',
          },
        ],
        note: 'PromptQuorum hat diese Gateways nicht vergleichend getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann LunarGate nur mit lokalen Modellen arbeiten?',
            a: 'Ja. Der [Schnellstart](https://docs.lunargate.ai/getting-started/quickstart/) zeigt eine Konfiguration mit Ollama unter 127.0.0.1 als einzigem Anbieter.',
          },
          {
            q: 'Brauche ich ein LunarGate-Konto?',
            a: 'Für das Gateway nicht. Ein Konto ist nur nötig, um einen Schlüssel für das gehostete Dashboard zu erstellen.',
          },
          {
            q: 'Ersetzt es meine OpenAI-Client-Bibliothek?',
            a: 'Nein. Sie behalten den Client und ändern nur seine Basisadresse auf das Gateway.',
          },
          {
            q: 'Wie erhalte ich Metriken ohne Dashboard?',
            a: 'Lassen Sie die Datenfreigabe aus und lesen Sie den lokalen Prometheus-Endpunkt, der laut Dokumentation verfügbar bleibt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LunarGate ist ein junges Gateway mit aktiven Veröffentlichungen, freizügiger Lizenz und laut Dokumentation lokaler Voreinstellung. Entscheidend ist der richtige Umgang mit dem Dashboard: Lassen Sie die Fernsteuerung aus, wenn keine Anfrageinhalte darüber laufen sollen, und übernehmen Sie das Beispiel mit allen Schaltern nicht ungeprüft. Teams mit Compliance-Pflichten sollten vorher beim Hersteller Datenschutzbedingungen anfragen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[lunargate.ai](https://lunargate.ai) und [Preise](https://lunargate.ai/pricing): Aussagen und Tarife; gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/lunargate-ai/gateway): README, Lizenz, Versionen.',
          '[Observability-Leitfaden](https://docs.lunargate.ai/guides/observability/) und [Datenfreigabe-Referenz](https://docs.lunargate.ai/reference/configuration-data-sharing/): Datenfluss und Fernsteuerung.',
          '[Sicherheitsleitfaden](https://docs.lunargate.ai/guides/security/): Grenzen der Zugriffskontrolle.',
          '[Schnellstart](https://docs.lunargate.ai/getting-started/quickstart/): Installation und Ollama-Konfiguration.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LiteLLM im Test](/de/power-local-llm/litellm-review): das Python-Gateway mit SDK.',
          '[ClawRouter im Test](/de/power-local-llm/clawrouter-review): Routing für Agenten.',
          '[Plano im Test](/de/power-local-llm/plano-review): ein KI-Proxy auf Envoy-Basis.',
          '[Verzeichnis lokaler KI-Software](/de/directory): weitere Werkzeuge für lokale KI.',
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
    title: 'LunarGate: pasarela de IA autoalojada, compatible OpenAI',
    seoTitle: 'LunarGate: pasarela de IA autoalojada, compatible OpenAI',
    intro: '[LunarGate](https://lunargate.ai) es una pasarela de IA con licencia MIT que ejecutas tú: una dirección compatible con OpenAI delante de backends locales como Ollama y de proveedores en la nube. Su panel opcional es un servicio alojado, y, según su documentación, un ajuste, el control remoto, mueve contenido de las peticiones al margen de los interruptores de compartición. Este análisis se basa en la web, la documentación y el repositorio, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LunarGate.',
    metaDescription: 'LunarGate es una pasarela de IA gratuita, autoalojada, con licencia MIT y escrita en Go, que da a tus apps un endpoint compatible con OpenAI para modelos.',
    twitterDescription: 'LunarGate es una pasarela de IA gratuita, autoalojada, con licencia MIT y escrita en Go, que da a tus apps un endpoint compatible con OpenAI para modelos.',
    audience: 'Desarrolladores y equipos pequeños que quieren una sola dirección para modelos locales y en la nube y saber qué sale de su servidor.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LunarGate análisis',
    targetKeywords: [
      'lunargate análisis',
      'lunargate gateway',
      'lunargate ia',
      'pasarela llm autoalojada',
      'gateway compatible openai ollama',
      'alternativa a litellm en go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate es una pasarela de IA gratuita y autoalojada, escrita en Go, que da a tus aplicaciones una dirección compatible con OpenAI para modelos locales y en la nube.** **Según su documentación, los prompts se quedan en tu infraestructura por defecto; conectar el panel alojado puede cambiarlo.**',
    quickAnswerTop: {
      es: {
        question: '¿Salen los prompts de tu servidor con LunarGate?',
        answer: 'Según la [guía de observabilidad](https://docs.lunargate.ai/guides/observability/), por defecto no hacia LunarGate: la compartición con el panel y el control remoto están apagados. Las peticiones siguen yendo al proveedor configurado; uno en la nube las recibe, y un Ollama local las deja en tu equipo.',
        bullets: [
          'Binarios para macOS y Linux, además de una imagen de contenedor.',
          'Licencia MIT para la pasarela.',
          'Por defecto consulta la versión a LunarGate; se puede desactivar.',
          'No figura versión para Windows.',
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
        label: '¿Qué es LunarGate?',
        anchor: 'what-is-lunargate',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y panel',
        anchor: 'privacy',
      },
      {
        label: 'Límites y dudas abiertas',
        anchor: 'limits',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
            text: 'LunarGate se sitúa entre tus aplicaciones y los proveedores de modelos y enruta, reintenta y conmuta tras una sola API.',
          },
          {
            type: 'plain-terms',
            text: 'Tu código habla con una dirección en tu servidor y un archivo de configuración decide qué modelo local o en la nube responde.',
          },
        ],
        items: [
          'Mantenimiento: la última versión, [v0.4.2](https://github.com/lunargate-ai/gateway/releases), y el commit más reciente que hallamos son del 6 de noviembre de 2026.',
          'Por defecto, la pasarela no está conectada al panel alojado.',
          'Modelos locales: admite Ollama y otros backends compatibles con OpenAI.',
          'Madurez: según el autor está en desarrollo activo y la configuración aún puede cambiar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, la documentación y el repositorio consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido LunarGate.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Interruptores del panel.** Decide por separado sobre compartir prompts, compartir respuestas y el control remoto; consulta [Flujo de datos y panel](#privacy).',
          '**Control de acceso.** La comprobación de clave API incluida es básica y la [guía de seguridad](https://docs.lunargate.ai/guides/security/) pide no exponer la pasarela a internet como si fuera un acceso multiusuario terminado.',
          '**Sin páginas legales.** El 25 de diciembre de 2026 hallamos en lunargate.ai una política de cookies, pero ni política de privacidad, ni condiciones de servicio, ni aviso legal, aunque el sitio ofrece cuentas.',
          '**Alternativas.** Puede que te convenga una pasarela consolidada; consulta [Competidores y alternativas](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: '¿Qué es LunarGate?',
        content: [
          '**LunarGate es un [programa en Go](https://github.com/lunargate-ai/gateway) que expone una API compatible con OpenAI y reenvía cada petición al proveedor que elija tu configuración.** El autor cita OpenAI, Anthropic, Ollama, DeepSeek y otros backends compatibles.',
          'La parte de código abierto es la pasarela. Un panel aparte en app.lunargate.ai añade registros y analíticas; según el autor es opcional y está alojado en la UE.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: ['**La pasarela es gratis; el panel alojado tiene un nivel gratuito y los de pago figuran como próximos.**'],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo obtenerlo': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            'Opción': 'Linux',
            'Cómo obtenerlo': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            'Opción': 'Contenedor',
            'Cómo obtenerlo': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[lunargate.ai](https://lunargate.ai)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            'Opción': 'Planes del panel',
            'Cómo obtenerlo': '[Página de precios](https://lunargate.ai/pricing)',
          },
        ],
        note: 'El nivel gratuito del panel indica 1 pasarela, 10.000 peticiones al mes y 3 días de retención.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**Necesitas un equipo con macOS o Linux, o un host de contenedores, y al menos un proveedor de modelos.**'],
        columns: ['Elemento', 'Lo que indican las fuentes'],
        rows: [
          {
            Elemento: 'Sistemas',
            'Lo que indican las fuentes': 'macOS y Linux, amd64 y arm64',
          },
          {
            Elemento: 'Proveedor',
            'Lo que indican las fuentes': 'Una clave de proveedor o un Ollama local',
          },
          {
            Elemento: 'Configuración',
            'Lo que indican las fuentes': 'Un config.yaml que escribes tú',
          },
          {
            Elemento: 'Tamaño',
            'Lo que indican las fuentes': 'Binario de unos 10 a 12 MB, según el autor',
          },
          {
            Elemento: 'Hardware de modelos',
            'Lo que indican las fuentes': 'Depende del backend conectado',
          },
        ],
        note: 'El script de instalación solo coloca el programa; no crea el archivo de configuración.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: ['**Cada punto procede del repositorio o la documentación; nada se ha probado.**'],
        items: [
          '**Enrutado** por ruta y cabeceras, con selección ponderada, por turnos o aleatoria.',
          '**Reintentos, conmutación y cortacircuitos;** sus umbrales son fijos en la versión 0.4.0.',
          '**Niveles automáticos** con el modelo `lunargate/auto`, que puntúa la complejidad y elige ruta.',
          '**Caché de coincidencia exacta** en memoria, desactivada por defecto; no es semántica.',
          '**Métricas Prometheus** en `/metrics`, disponibles sin el panel.',
          '**Streaming, llamadas a herramientas y embeddings** con los proveedores admitidos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y panel',
        content: [
          '**Según la [referencia de compartición](https://docs.lunargate.ai/reference/configuration-data-sharing/), compartir y el control remoto vienen apagados, así que prompts y respuestas no se envían a LunarGate si no lo activas.** Con la compartición activa y ambos contenidos apagados, el panel recibe metadatos como tiempos, modelo, ruta, tokens y etiquetas opcionales de usuario o equipo.',
          'El control remoto va aparte. La documentación dice que cada petición de pruebas del panel y su respuesta completa pasan por el canal de control, aunque compartir prompts y respuestas esté apagado. El ejemplo del README para conectar el panel pone en true compartir prompts, compartir respuestas y control remoto: cópialo con cuidado.',
          'La documentación advierte además de que los metadatos no son anónimos por sí solos y que los textos de error de los registros pueden repetir partes de un prompt.',
          'Por defecto se consulta la versión en get.lunargate.ai, enviando versión y tipo de procesador; `update_check.enabled: false` lo detiene.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del autor. El código de la pasarela es público, pero PromptQuorum no lo ha auditado, no ha observado el tráfico ni examinado el panel.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y dudas abiertas',
        items: [
          '**Cifrado.** La observabilidad cifrada de extremo a extremo figura en la hoja de ruta, no como función actual.',
          '**Acceso externo.** Los sistemas de autenticación externos no están implementados.',
          '**Plataformas.** No figuran paquetes para Windows.',
          '**Responsable y rendimiento.** En lo consultado no consta empresa ni dirección, y no hallamos mediciones independientes.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Encaja:** desarrolladores que quieren una pasarela MIT pequeña, modelos locales y un archivo de configuración propio.',
          '**Piénsalo bien:** equipos que necesitan política de privacidad o contrato de tratamiento antes de enviar metadatos a un servicio.',
          '**No es para ti:** si necesitas ya un acceso público multiinquilino con control completo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Pasarela', 'Qué es', 'Licencia', 'Elígela si'],
        rows: [
          {
            Pasarela: '[LiteLLM](/es/power-local-llm/litellm-review)',
            'Qué es': 'Proxy y SDK en Python',
            Licencia: 'MIT, carpeta empresarial aparte',
            'Elígela si': 'Quieres una pasarela muy usada',
          },
          {
            Pasarela: '[ClawRouter](/es/power-local-llm/clawrouter-review)',
            'Qué es': 'Enrutador para agentes',
            Licencia: 'MIT',
            'Elígela si': 'Buscas enrutado para agentes',
          },
          {
            Pasarela: '[Plano](/es/power-local-llm/plano-review)',
            'Qué es': 'Plano de datos de IA sobre Envoy',
            Licencia: 'Apache-2.0',
            'Elígela si': 'Quieres barreras en el proxy',
          },
        ],
        note: 'PromptQuorum no ha comparado estas pasarelas en pruebas.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede LunarGate usar solo modelos locales?',
            a: 'Sí. La [guía rápida](https://docs.lunargate.ai/getting-started/quickstart/) muestra una configuración con Ollama en 127.0.0.1 como único proveedor.',
          },
          {
            q: '¿Necesito una cuenta de LunarGate?',
            a: 'Para la pasarela no. Solo hace falta para crear una clave del panel alojado.',
          },
          {
            q: '¿Sustituye a mi librería cliente de OpenAI?',
            a: 'No. Mantienes el cliente y cambias su dirección base por la de la pasarela.',
          },
          {
            q: '¿Cómo conservo métricas sin el panel?',
            a: 'Deja la compartición desactivada y lee el punto Prometheus local, que según la documentación sigue disponible.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LunarGate es una pasarela joven, con publicaciones recientes, licencia permisiva y, según su documentación, ajustes locales por defecto. Lo principal es manejar bien el panel: deja apagado el control remoto salvo que quieras que pase contenido por él y no copies sin revisar el ejemplo con todo activado. Los equipos con obligaciones de cumplimiento deberían pedir antes las condiciones de privacidad al autor.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[lunargate.ai](https://lunargate.ai) y [precios](https://lunargate.ai/pricing): afirmaciones y planes; consultado el 25 de diciembre de 2026.',
          '[Repositorio en GitHub](https://github.com/lunargate-ai/gateway): README, licencia, versiones.',
          '[Guía de observabilidad](https://docs.lunargate.ai/guides/observability/) y [referencia de compartición](https://docs.lunargate.ai/reference/configuration-data-sharing/): flujo de datos y control remoto.',
          '[Guía de seguridad](https://docs.lunargate.ai/guides/security/): límites del control de acceso.',
          '[Guía rápida](https://docs.lunargate.ai/getting-started/quickstart/): instalación y configuración con Ollama.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LiteLLM](/es/power-local-llm/litellm-review): la pasarela y SDK en Python.',
          '[Análisis de ClawRouter](/es/power-local-llm/clawrouter-review): enrutado para agentes.',
          '[Análisis de Plano](/es/power-local-llm/plano-review): un proxy de IA sobre Envoy.',
          '[Directorio de software de IA local](/es/directory): más herramientas de IA local.',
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
    title: 'LunarGate : passerelle IA auto-hébergée compatible OpenAI',
    seoTitle: 'LunarGate : passerelle IA auto-hébergée compatible OpenAI',
    intro: '[LunarGate](https://lunargate.ai) est une passerelle IA sous licence MIT que vous hébergez : une adresse compatible OpenAI devant des backends locaux comme Ollama et des fournisseurs cloud. Son tableau de bord facultatif est un service hébergé, et, selon sa documentation, un réglage, le contrôle à distance, fait circuler le contenu des requêtes indépendamment des interrupteurs de partage. Ce test s’appuie sur le site, la documentation et le dépôt lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni essayé LunarGate.',
    metaDescription: 'LunarGate est une passerelle IA gratuite, auto-hébergée, sous MIT et écrite en Go, avec un point d’accès compatible OpenAI pour modèles locaux et cloud.',
    twitterDescription: 'LunarGate est une passerelle IA gratuite, auto-hébergée, sous MIT et écrite en Go, avec un point d’accès compatible OpenAI pour modèles locaux et cloud.',
    audience: 'Développeurs et petites équipes qui veulent une seule adresse pour des modèles locaux et cloud et savoir ce qui sort de leur serveur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test LunarGate',
    targetKeywords: [
      'lunargate avis',
      'lunargate passerelle',
      'lunargate ia',
      'passerelle llm auto-hébergée',
      'passerelle compatible openai ollama',
      'alternative à litellm en go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate est une passerelle IA gratuite et auto-hébergée, écrite en Go, qui donne à vos applications une adresse compatible OpenAI vers des modèles locaux et cloud.** **Selon sa documentation, les prompts restent sur votre infrastructure par défaut ; raccorder le tableau de bord hébergé peut changer cela.**',
    quickAnswerTop: {
      fr: {
        question: 'Les prompts quittent-ils votre serveur avec LunarGate ?',
        answer: 'Selon le [guide d’observabilité](https://docs.lunargate.ai/guides/observability/), pas vers LunarGate par défaut : partage et contrôle à distance sont désactivés. Les requêtes partent toujours vers le fournisseur configuré ; un fournisseur cloud les reçoit, un Ollama local les garde sur votre machine.',
        bullets: [
          'Binaires pour macOS et Linux, plus une image de conteneur.',
          'Licence MIT pour la passerelle.',
          'Une vérification de version auprès de LunarGate est active par défaut et désactivable.',
          'Aucune version Windows n’est indiquée.',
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
        label: 'Qu’est-ce que LunarGate ?',
        anchor: 'what-is-lunargate',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et tableau de bord',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points ouverts',
        anchor: 'limits',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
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
            text: 'LunarGate se place entre vos applications et les fournisseurs de modèles : routage, nouvelles tentatives et bascule derrière une seule API.',
          },
          {
            type: 'plain-terms',
            text: 'Votre code parle à une adresse sur votre serveur, et un fichier de configuration décide quel modèle local ou cloud répond.',
          },
        ],
        items: [
          'Maintenance : la dernière version, [v0.4.2](https://github.com/lunargate-ai/gateway/releases), et le commit le plus récent trouvé datent du 6 novembre 2026.',
          'Par défaut, la passerelle n’est pas reliée au tableau de bord hébergé.',
          'Modèles locaux : Ollama et d’autres backends compatibles OpenAI sont pris en charge.',
          'Maturité : selon l’auteur, le développement est actif et la configuration peut encore évoluer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation et le dépôt lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré LunarGate.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Interrupteurs du tableau de bord.** Décidez séparément du partage des prompts, des réponses et du contrôle à distance ; voir [Flux de données et tableau de bord](#privacy).',
          '**Contrôle d’accès.** La vérification de clé API intégrée est basique et le [guide de sécurité](https://docs.lunargate.ai/guides/security/) déconseille d’exposer la passerelle sur Internet comme un accès multi-utilisateurs abouti.',
          '**Pas de pages légales.** Le 25 décembre 2026, nous avons trouvé sur lunargate.ai une politique de cookies, mais ni politique de confidentialité, ni conditions d’utilisation, ni mentions légales, alors que le site propose des comptes.',
          '**Alternatives.** Une passerelle établie peut mieux convenir ; voir [Concurrents et alternatives](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'Qu’est-ce que LunarGate ?',
        content: [
          '**LunarGate est un [programme en Go](https://github.com/lunargate-ai/gateway) qui expose une API compatible OpenAI et transmet chaque requête au fournisseur choisi par votre configuration.** L’auteur cite OpenAI, Anthropic, Ollama, DeepSeek et d’autres backends compatibles.',
          'La partie open source est la passerelle. Un tableau de bord distinct sur app.lunargate.ai ajoute journaux et analyses ; selon l’auteur, il est facultatif et hébergé dans l’UE.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**La passerelle est gratuite ; le tableau de bord hébergé a une offre gratuite et les offres payantes sont annoncées à venir.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            Option: 'Conteneur',
            'Comment l’obtenir': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[lunargate.ai](https://lunargate.ai) (en anglais)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            Option: 'Offres du tableau de bord',
            'Comment l’obtenir': '[Page des tarifs](https://lunargate.ai/pricing)',
          },
        ],
        note: 'L’offre gratuite du tableau de bord annonce 1 passerelle, 10 000 requêtes par mois et 3 jours de conservation.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: ['**Il faut une machine macOS ou Linux, ou un hôte de conteneurs, et au moins un fournisseur de modèles.**'],
        columns: ['Élément', 'Indication des sources'],
        rows: [
          {
            'Élément': 'Systèmes',
            'Indication des sources': 'macOS et Linux, amd64 et arm64',
          },
          {
            'Élément': 'Fournisseur',
            'Indication des sources': 'Une clé de fournisseur ou un Ollama local',
          },
          {
            'Élément': 'Configuration',
            'Indication des sources': 'Un config.yaml que vous rédigez',
          },
          {
            'Élément': 'Taille',
            'Indication des sources': 'Binaire d’environ 10 à 12 Mo, selon l’auteur',
          },
          {
            'Élément': 'Matériel des modèles',
            'Indication des sources': 'Dépend du backend relié',
          },
        ],
        note: 'Le script d’installation ne pose que le programme ; il ne crée pas de fichier de configuration.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: ['**Chaque point vient du dépôt ou de la documentation ; rien n’a été testé.**'],
        items: [
          '**Routage** selon le chemin et les en-têtes, avec sélection pondérée, tournante ou aléatoire.',
          '**Nouvelles tentatives, bascule et disjoncteurs ;** les seuils sont fixes en version 0.4.0.',
          '**Paliers automatiques** via le modèle `lunargate/auto`, qui note la complexité et choisit la route.',
          '**Cache à correspondance exacte** en mémoire, désactivé par défaut ; il n’est pas sémantique.',
          '**Métriques Prometheus** sur `/metrics`, disponibles sans tableau de bord.',
          '**Streaming, appels d’outils et embeddings** avec les fournisseurs pris en charge.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et tableau de bord',
        content: [
          '**Selon la [référence du partage](https://docs.lunargate.ai/reference/configuration-data-sharing/), partage et contrôle à distance sont désactivés par défaut : prompts et réponses ne partent pas chez LunarGate tant que vous ne les activez pas.** Avec le partage actif et les deux contenus coupés, le tableau de bord reçoit des métadonnées : durées, modèle, route, jetons et étiquettes facultatives d’utilisateur ou d’équipe.',
          'Le contrôle à distance est distinct. La documentation indique que chaque requête d’essai du tableau de bord et sa réponse complète passent par le canal de contrôle, même si le partage des prompts et des réponses est coupé. L’exemple du README pour relier le tableau de bord met à true le partage des prompts, des réponses et le contrôle à distance : copiez-le avec prudence.',
          'La documentation prévient aussi que ces métadonnées ne sont pas automatiquement anonymes et que les messages d’erreur des journaux peuvent reprendre des bouts de prompt.',
          'Une vérification de version sur get.lunargate.ai est active par défaut et envoie la version et le type de processeur ; `update_check.enabled: false` l’arrête.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’auteur. Le code de la passerelle est public, mais PromptQuorum ne l’a pas audité, n’a pas observé le trafic ni examiné le tableau de bord.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Chiffrement.** L’observabilité chiffrée de bout en bout figure sur la feuille de route, pas parmi les fonctions actuelles.',
          '**Connexion externe.** Les services d’authentification externes ne sont pas implémentés.',
          '**Plateformes.** Aucun paquet Windows n’est indiqué.',
          '**Éditeur et performances.** Les sources lues ne donnent ni société ni adresse, et nous n’avons trouvé aucune mesure indépendante.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Adapté :** aux développeurs qui veulent une petite passerelle MIT, des modèles locaux et leur propre fichier de configuration.',
          '**À bien peser :** aux équipes qui exigent une politique de confidentialité ou un contrat de sous-traitance avant d’envoyer des métadonnées à un service.',
          '**Pas pour vous :** si vous voulez d’emblée un accès public multi-clients avec contrôle complet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Passerelle', 'Ce que c’est', 'Licence', 'À choisir si'],
        rows: [
          {
            Passerelle: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            'Ce que c’est': 'Proxy et SDK Python',
            Licence: 'MIT, dossier entreprise à part',
            'À choisir si': 'Vous voulez une passerelle répandue',
          },
          {
            Passerelle: '[ClawRouter](/fr/power-local-llm/clawrouter-review)',
            'Ce que c’est': 'Routeur de modèles pour agents',
            Licence: 'MIT',
            'À choisir si': 'Vous cherchez un routage pour agents',
          },
          {
            Passerelle: '[Plano](/fr/power-local-llm/plano-review)',
            'Ce que c’est': 'Plan de données IA sur Envoy',
            Licence: 'Apache-2.0',
            'À choisir si': 'Vous voulez des garde-fous au proxy',
          },
        ],
        note: 'PromptQuorum n’a pas comparé ces passerelles par des tests.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LunarGate peut-il n’utiliser que des modèles locaux ?',
            a: 'Oui. Le [guide de démarrage](https://docs.lunargate.ai/getting-started/quickstart/) montre une configuration avec Ollama sur 127.0.0.1 comme seul fournisseur.',
          },
          {
            q: 'Faut-il un compte LunarGate ?',
            a: 'Pas pour la passerelle. Il ne sert qu’à créer une clé pour le tableau de bord hébergé.',
          },
          {
            q: 'Remplace-t-il ma bibliothèque cliente OpenAI ?',
            a: 'Non. Vous gardez le client et changez seulement son adresse de base.',
          },
          {
            q: 'Comment garder des métriques sans tableau de bord ?',
            a: 'Laissez le partage désactivé et lisez le point Prometheus local, qui selon la documentation reste disponible.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LunarGate est une passerelle jeune, publiée récemment, à licence permissive et, selon sa documentation, locale par défaut. L’essentiel est de bien gérer le tableau de bord : laissez le contrôle à distance coupé si aucun contenu ne doit y transiter et ne recopiez pas sans vérifier l’exemple où tout est activé. Les équipes soumises à des obligations de conformité devraient d’abord demander les conditions de confidentialité à l’auteur.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[lunargate.ai](https://lunargate.ai) et [tarifs](https://lunargate.ai/pricing) : affirmations et offres ; lu le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/lunargate-ai/gateway) : README, licence, versions.',
          '[Guide d’observabilité](https://docs.lunargate.ai/guides/observability/) et [référence du partage](https://docs.lunargate.ai/reference/configuration-data-sharing/) : flux de données et contrôle à distance.',
          '[Guide de sécurité](https://docs.lunargate.ai/guides/security/) : limites du contrôle d’accès.',
          '[Guide de démarrage](https://docs.lunargate.ai/getting-started/quickstart/) : installation et configuration Ollama.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de LiteLLM](/fr/power-local-llm/litellm-review) : la passerelle et SDK Python.',
          '[Test de ClawRouter](/fr/power-local-llm/clawrouter-review) : routage pour agents.',
          '[Test de Plano](/fr/power-local-llm/plano-review) : un proxy IA sur Envoy.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale.',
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
    title: 'LunarGate：自前運用のOpenAI互換ゲートウェイ',
    seoTitle: 'LunarGate：自前運用のOpenAI互換ゲートウェイ',
    intro: '[LunarGate](https://lunargate.ai)は自分で動かすMITライセンスのAIゲートウェイです。OllamaなどのローカルバックエンドやクラウドのAPIの手前に、OpenAI互換の窓口をひとつ置きます。任意のダッシュボードはホスト型サービスで、ドキュメントによると「リモート制御」を有効にすると共有の設定とは無関係にリクエスト内容が流れます。本レビューは2026年12月25日に読んだ公式サイト、ドキュメント、リポジトリに基づき、PromptQuorumはLunarGateをインストールも試用もしていません。',
    metaDescription: 'LunarGateはGoで書かれた無料のMITライセンスのAIゲートウェイで、アプリにローカルとクラウドのモデル用のOpenAI互換エンドポイントを1つ提供します。',
    twitterDescription: 'LunarGateはGoで書かれた無料のMITライセンスのAIゲートウェイで、アプリにローカルとクラウドのモデル用のOpenAI互換エンドポイントを1つ提供します。',
    audience: 'ローカルとクラウドのモデルを1つの窓口で使いたく、サーバーから何が出るかを知りたい開発者や小規模チーム。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LunarGate レビュー',
    targetKeywords: [
      'lunargate レビュー',
      'lunargate ゲートウェイ',
      'lunargate ai',
      'セルフホスト llm ゲートウェイ',
      'openai互換 ゲートウェイ ollama',
      'litellm 代替 go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGateはGo製の無料セルフホスト型AIゲートウェイで、ローカルとクラウドのモデルをOpenAI互換の窓口ひとつにまとめます。** **ドキュメントによると、プロンプトは標準では自分の環境内に留まりますが、ホスト型ダッシュボードを接続すると変わる場合があります。**',
    quickAnswerTop: {
      ja: {
        question: 'LunarGateを使うとプロンプトはサーバーの外に出ますか？',
        answer: '[可観測性ガイド](https://docs.lunargate.ai/guides/observability/)によると、標準ではLunarGateへは出ません。ダッシュボード共有とリモート制御はオフです。ただしリクエストは設定した提供元に届くため、クラウドなら送信され、ローカルのOllamaなら手元に留まります。',
        bullets: [
          'macOSとLinux向けの実行ファイルとコンテナイメージがあります。',
          'ゲートウェイはMITライセンスです。',
          'LunarGateへのバージョン確認は初期状態でオンで、停止できます。',
          'Windows版の記載はありません。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'LunarGateとは',
        anchor: 'what-is-lunargate',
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
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとダッシュボード',
        anchor: 'privacy',
      },
      {
        label: '制限と未確認の点',
        anchor: 'limits',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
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
        label: '総評',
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
            text: 'LunarGateはアプリとモデル提供元の間に入り、1つのAPIの裏で振り分け、再試行、切り替えを行います。',
          },
          {
            type: 'plain-terms',
            text: 'コードは自分のサーバーの1つの窓口に話しかけ、どのローカルまたはクラウドのモデルが答えるかは設定ファイルが決めます。',
          },
        ],
        items: [
          '保守状況：最新版の[v0.4.2](https://github.com/lunargate-ai/gateway/releases)と確認できた最新のコミットはどちらも2026年11月6日です。',
          '標準ではホスト型ダッシュボードに接続しません。',
          'ローカルモデル：Ollamaなど、OpenAI互換のバックエンドに対応します。',
          '成熟度：開発者によると活発に開発中で、設定は今後変わる可能性があります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、ドキュメント、リポジトリを2026年12月25日に読んだ内容です。PromptQuorumはLunarGateをインストール、実行、測定していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**ダッシュボードの設定。** プロンプト共有、応答共有、リモート制御は別々に判断してください。[データの流れとダッシュボード](#privacy)を参照。',
          '**アクセス制御。** 内蔵のAPIキー確認は基本的なもので、[セキュリティガイド](https://docs.lunargate.ai/guides/security/)は完成した複数利用者向けの窓口のように公開しないよう案内しています。',
          '**法的ページがない。** 2026年12月25日時点でlunargate.aiにはCookieポリシーはあるものの、アカウント登録があるのにプライバシーポリシー、利用規約、運営者情報は見つかりませんでした。',
          '**代替。** 実績のあるゲートウェイが合う場合もあります。[競合と代替ツール](#vs-alternatives)を参照。',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'LunarGateとは',
        content: [
          '**LunarGateは[Go製のプログラム](https://github.com/lunargate-ai/gateway)で、OpenAI互換APIを公開し、各リクエストを設定で選んだ提供元に転送します。** 開発者はOpenAI、Anthropic、Ollama、DeepSeekなどの互換バックエンドを挙げています。',
          'オープンソースなのはゲートウェイです。app.lunargate.aiの別サービスのダッシュボードはログと分析を追加し、開発者は任意でEU内ホストと説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**ゲートウェイは無料です。ホスト型ダッシュボードには無料枠があり、有料枠は近日提供と表示されています。**'],
        columns: ['方法', '入手先'],
        rows: [
          {
            '方法': 'macOS',
            '入手先': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            '方法': 'Linux',
            '入手先': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            '方法': 'コンテナ',
            '入手先': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            '方法': '公式サイト',
            '入手先': '[lunargate.ai](https://lunargate.ai)（英語）',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[GitHub](https://github.com/lunargate-ai/gateway)（MIT）',
          },
          {
            '方法': 'ダッシュボード料金',
            '入手先': '[料金ページ](https://lunargate.ai/pricing)',
          },
        ],
        note: 'ダッシュボードの無料枠はゲートウェイ1台、月1万リクエスト、3日間の保存と記載されています。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        itemHeadings: true,
        content: ['**macOSかLinuxのマシン、またはコンテナ環境と、少なくとも1つのモデル提供元が必要です。**'],
        columns: ['項目', '公開情報の記載'],
        rows: [
          {
            '項目': '対応OS',
            '公開情報の記載': 'macOS、Linux（amd64とarm64）',
          },
          {
            '項目': '提供元',
            '公開情報の記載': 'APIキー、またはローカルのOllama',
          },
          {
            '項目': '設定',
            '公開情報の記載': '自分で書くconfig.yaml',
          },
          {
            '項目': 'サイズ',
            '公開情報の記載': '実行ファイル約10〜12MB（開発者）',
          },
          {
            '項目': 'モデル用の機器',
            '公開情報の記載': '接続するバックエンド次第',
          },
        ],
        note: 'インストールスクリプトはプログラムのみを置き、設定ファイルは作りません。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: ['**以下はリポジトリとドキュメントの説明で、検証はしていません。**'],
        items: [
          '**振り分け：** パスとヘッダーで判定し、重み付き、順番、ランダムで転送先を選びます。',
          '**再試行、切り替え、サーキットブレーカー：** しきい値はバージョン0.4.0では固定です。',
          '**自動の階層分け：** モデル名`lunargate/auto`で複雑さを採点し経路を選びます。',
          '**完全一致キャッシュ：** メモリ内で、標準はオフ。意味検索型ではありません。',
          '**Prometheus指標：** `/metrics`はダッシュボードなしで使えます。',
          '**ストリーミング、ツール呼び出し、埋め込み**に対応します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとダッシュボード',
        content: [
          '**[データ共有の資料](https://docs.lunargate.ai/reference/configuration-data-sharing/)によると、共有もリモート制御も標準はオフで、有効にしない限りプロンプトと応答の本文はLunarGateに送られません。** 共有をオンにして本文共有をオフにすると、時間、モデル、経路、トークン数、任意の利用者やチームのタグなどのメタデータが送られます。',
          'リモート制御は別の経路です。ドキュメントによると、本文共有がオフでも、ダッシュボードのサンドボックスの各リクエストと応答全体が制御チャネルを通ります。READMEのダッシュボード接続例は、プロンプト共有、応答共有、リモート制御をすべてtrueにしているので、そのまま写さないでください。',
          'メタデータは自動的に匿名になるわけではなく、ログのエラー文にプロンプトの一部が含まれる可能性があるとも書かれています。',
          'get.lunargate.aiへのバージョン確認は初期状態でオンで、バージョンとCPU種別を送ります。`update_check.enabled: false`で止まります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'いずれも開発者の説明です。ゲートウェイのソースは公開されていますが、PromptQuorumは監査も通信の観測もしておらず、ダッシュボードも調べていません。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認の点',
        items: [
          '**暗号化。** エンドツーエンド暗号化された可観測性はロードマップ上の予定で、現在の機能ではありません。',
          '**外部認証。** 外部の認証サービスは未実装です。',
          '**対応環境。** Windows向けの配布は記載がありません。',
          '**運営者と性能。** 読んだ資料に会社名や住所はなく、独立した測定も見つかりませんでした。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**向いている：** 小さなMITのゲートウェイで、ローカルモデルと自分の設定ファイルを使いたい開発者。',
          '**慎重に：** メタデータを外部サービスに送る前に、プライバシーポリシーや委託契約が必要なチーム。',
          '**向かない：** すぐに完全なアクセス制御のある公開型の複数テナント窓口が必要な人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['ゲートウェイ', '種類', 'ライセンス', '選ぶ場面'],
        rows: [
          {
            'ゲートウェイ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '種類': 'Pythonのプロキシ兼SDK',
            'ライセンス': 'MIT（企業向けフォルダは別）',
            '選ぶ場面': '広く使われる製品がよい',
          },
          {
            'ゲートウェイ': '[ClawRouter](/ja/power-local-llm/clawrouter-review)',
            '種類': 'エージェント向けルーター',
            'ライセンス': 'MIT',
            '選ぶ場面': 'エージェントの振り分けが目的',
          },
          {
            'ゲートウェイ': '[Plano](/ja/power-local-llm/plano-review)',
            '種類': 'Envoy基盤のAIデータプレーン',
            'ライセンス': 'Apache-2.0',
            '選ぶ場面': 'プロキシ側で防御策がほしい',
          },
        ],
        note: 'PromptQuorumはこれらを比較テストしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルだけで使えますか？',
            a: 'はい。[クイックスタート](https://docs.lunargate.ai/getting-started/quickstart/)には、127.0.0.1のOllamaだけを提供元にする設定例があります。',
          },
          {
            q: 'LunarGateのアカウントは必要ですか？',
            a: 'ゲートウェイには不要です。ホスト型ダッシュボードのキーを作る場合だけ必要です。',
          },
          {
            q: 'OpenAIのクライアントライブラリは置き換わりますか？',
            a: 'いいえ。クライアントはそのままで、接続先アドレスだけをゲートウェイに変えます。',
          },
          {
            q: 'ダッシュボードなしで指標を取るには？',
            a: 'データ共有を無効のままにし、ローカルのPrometheus用エンドポイントを参照します。ドキュメントは利用可能と説明しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'LunarGateは、最近もリリースが続く若いゲートウェイで、寛容なライセンスを持ち、ドキュメント上は標準でローカル重視です。肝心なのはダッシュボードの扱いです。内容を通したくなければリモート制御はオフにし、すべてオンの例をそのまま写さないでください。法令順守が求められるチームは、先に開発者へプライバシー条件を問い合わせるべきです。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[lunargate.ai](https://lunargate.ai)と[料金](https://lunargate.ai/pricing)：説明とプラン（2026年12月25日閲覧）。',
          '[GitHubリポジトリ](https://github.com/lunargate-ai/gateway)：README、ライセンス、リリース。',
          '[可観測性ガイド](https://docs.lunargate.ai/guides/observability/)と[データ共有の資料](https://docs.lunargate.ai/reference/configuration-data-sharing/)：データの流れとリモート制御。',
          '[セキュリティガイド](https://docs.lunargate.ai/guides/security/)：アクセス制御の限界。',
          '[クイックスタート](https://docs.lunargate.ai/getting-started/quickstart/)：導入とOllamaの設定。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLMレビュー](/ja/power-local-llm/litellm-review)：Pythonのゲートウェイ兼SDK。',
          '[ClawRouterレビュー](/ja/power-local-llm/clawrouter-review)：エージェント向けの振り分け。',
          '[Planoレビュー](/ja/power-local-llm/plano-review)：Envoy基盤のAIプロキシ。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    title: 'LunarGate: gateway de IA auto-hospedado, compatível OpenAI',
    seoTitle: 'LunarGate: gateway de IA auto-hospedado, compatível OpenAI',
    intro: 'O [LunarGate](https://lunargate.ai) é um gateway de IA sob licença MIT que você mesmo hospeda: um endereço compatível com OpenAI à frente de backends locais como o Ollama e de provedores na nuvem. O painel opcional é um serviço hospedado, e, segundo a documentação, um ajuste, o controle remoto, trafega conteúdo das requisições independentemente das chaves de compartilhamento. Esta análise se baseia no site, na documentação e no repositório lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o LunarGate.',
    metaDescription: 'LunarGate é um gateway de IA gratuito, auto-hospedado, sob MIT e escrito em Go, com um endpoint compatível com OpenAI para modelos locais e na nuvem.',
    twitterDescription: 'LunarGate é um gateway de IA gratuito, auto-hospedado, sob MIT e escrito em Go, com um endpoint compatível com OpenAI para modelos locais e na nuvem.',
    audience: 'Desenvolvedores e equipes pequenas que querem um só endereço para modelos locais e na nuvem e saber o que sai do servidor.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LunarGate',
    targetKeywords: [
      'lunargate análise',
      'lunargate gateway',
      'lunargate ia',
      'gateway llm auto-hospedado',
      'gateway compatível openai ollama',
      'alternativa ao litellm em go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O LunarGate é um gateway de IA gratuito e auto-hospedado, escrito em Go, que dá aos seus apps um endereço compatível com OpenAI para modelos locais e na nuvem.** **Segundo a documentação, os prompts ficam na sua infraestrutura por padrão; conectar o painel hospedado pode mudar isso.**',
    quickAnswerTop: {
      pt: {
        question: 'Os prompts saem do seu servidor com o LunarGate?',
        answer: 'Segundo o [guia de observabilidade](https://docs.lunargate.ai/guides/observability/), por padrão não vão para o LunarGate: compartilhamento e controle remoto ficam desligados. As requisições seguem para o provedor configurado; um provedor na nuvem as recebe, um Ollama local as mantém na sua máquina.',
        bullets: [
          'Binários para macOS e Linux, além de imagem de contêiner.',
          'Licença MIT para o gateway.',
          'Uma checagem de versão no LunarGate vem ligada e pode ser desligada.',
          'Não há versão para Windows listada.',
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
        label: 'O que é o LunarGate?',
        anchor: 'what-is-lunargate',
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
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e painel',
        anchor: 'privacy',
      },
      {
        label: 'Limites e pontos em aberto',
        anchor: 'limits',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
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
            text: 'O LunarGate fica entre seus apps e os provedores de modelos e faz roteamento, novas tentativas e fallback atrás de uma única API.',
          },
          {
            type: 'plain-terms',
            text: 'Seu código fala com um endereço no seu servidor, e um arquivo de configuração decide qual modelo local ou na nuvem responde.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente, [v0.4.2](https://github.com/lunargate-ai/gateway/releases), e o commit mais novo que achamos são de 6 de novembro de 2026.',
          'Por padrão, o gateway não se conecta ao painel hospedado.',
          'Modelos locais: há suporte a Ollama e outros backends compatíveis com OpenAI.',
          'Maturidade: segundo o autor, o projeto está em desenvolvimento ativo e a configuração ainda pode mudar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, na documentação e no repositório lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o LunarGate.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Chaves do painel.** Decida separadamente sobre compartilhar prompts, compartilhar respostas e o controle remoto; veja [Fluxo de dados e painel](#privacy).',
          '**Controle de acesso.** A verificação de chave de API embutida é básica, e o [guia de segurança](https://docs.lunargate.ai/guides/security/) diz para não expor o gateway na internet como se fosse um acesso multiusuário pronto.',
          '**Sem páginas legais.** Em 25 de dezembro de 2026 achamos no lunargate.ai uma política de cookies, mas nenhuma política de privacidade, termos de serviço ou dados da empresa, embora o site ofereça contas.',
          '**Alternativas.** Um gateway consolidado pode servir melhor; veja [Concorrentes e alternativas](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'O que é o LunarGate?',
        content: [
          '**O LunarGate é um [programa em Go](https://github.com/lunargate-ai/gateway) que expõe uma API compatível com OpenAI e encaminha cada requisição ao provedor escolhido pela configuração.** O autor cita OpenAI, Anthropic, Ollama, DeepSeek e outros backends compatíveis.',
          'A parte de código aberto é o gateway. Um painel separado em app.lunargate.ai acrescenta registros e análises; segundo o autor, é opcional e hospedado na UE.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**O gateway é gratuito; o painel hospedado tem um nível grátis, e os pagos aparecem como em breve.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            'Opção': 'Linux',
            'Como obter': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            'Opção': 'Contêiner',
            'Como obter': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[lunargate.ai](https://lunargate.ai) (em inglês)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            'Opção': 'Planos do painel',
            'Como obter': '[Página de preços](https://lunargate.ai/pricing)',
          },
        ],
        note: 'O nível grátis do painel informa 1 gateway, 10.000 requisições por mês e 3 dias de retenção.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**Você precisa de uma máquina macOS ou Linux, ou de um host de contêineres, e de pelo menos um provedor de modelos.**',
        ],
        columns: ['Item', 'O que as fontes informam'],
        rows: [
          {
            Item: 'Sistemas',
            'O que as fontes informam': 'macOS e Linux, amd64 e arm64',
          },
          {
            Item: 'Provedor',
            'O que as fontes informam': 'Uma chave de provedor ou um Ollama local',
          },
          {
            Item: 'Configuração',
            'O que as fontes informam': 'Um config.yaml escrito por você',
          },
          {
            Item: 'Tamanho',
            'O que as fontes informam': 'Binário de cerca de 10 a 12 MB, segundo o autor',
          },
          {
            Item: 'Hardware dos modelos',
            'O que as fontes informam': 'Depende do backend conectado',
          },
        ],
        note: 'O script de instalação só coloca o programa; não cria o arquivo de configuração.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: ['**Cada item vem do repositório ou da documentação; nada foi testado.**'],
        items: [
          '**Roteamento** por caminho e cabeçalhos, com seleção ponderada, em rodízio ou aleatória.',
          '**Novas tentativas, fallback e disjuntores;** os limites são fixos na versão 0.4.0.',
          '**Níveis automáticos** pelo modelo `lunargate/auto`, que avalia a complexidade e escolhe a rota.',
          '**Cache de correspondência exata** em memória, desligado por padrão; não é semântico.',
          '**Métricas Prometheus** em `/metrics`, disponíveis sem o painel.',
          '**Streaming, chamadas de ferramentas e embeddings** nos provedores suportados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e painel',
        content: [
          '**Segundo a [referência de compartilhamento](https://docs.lunargate.ai/reference/configuration-data-sharing/), compartilhamento e controle remoto vêm desligados, então prompts e respostas não vão ao LunarGate se você não ativar.** Com o compartilhamento ligado e os dois conteúdos desligados, o painel recebe metadados como tempos, modelo, rota, tokens e marcas opcionais de usuário ou equipe.',
          'O controle remoto é separado. A documentação diz que cada requisição de teste do painel e a resposta completa passam pelo canal de controle, mesmo com o compartilhamento de prompts e respostas desligado. O exemplo do README para conectar o painel define como true o compartilhamento de prompts, o de respostas e o controle remoto: copie com cuidado.',
          'A documentação também avisa que os metadados não são anônimos automaticamente e que textos de erro nos registros podem repetir trechos do prompt.',
          'Uma checagem de versão em get.lunargate.ai vem ligada e envia versão e tipo de processador; `update_check.enabled: false` a interrompe.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do autor. O código do gateway é público, mas o PromptQuorum não o auditou, não observou o tráfego nem examinou o painel.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**Criptografia.** A observabilidade com criptografia de ponta a ponta está no roteiro, não entre os recursos atuais.',
          '**Login externo.** Serviços externos de autenticação não estão implementados.',
          '**Plataformas.** Não há pacotes para Windows listados.',
          '**Responsável e desempenho.** Nas fontes lidas não consta empresa nem endereço, e não achamos medições independentes.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Combina:** desenvolvedores que querem um gateway MIT pequeno, modelos locais e um arquivo de configuração próprio.',
          '**Pense bem:** equipes que exigem política de privacidade ou contrato de tratamento antes de enviar metadados a um serviço.',
          '**Não serve:** quem precisa já de um acesso público multiusuário com controle completo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Gateway', 'O que é', 'Licença', 'Escolha se'],
        rows: [
          {
            Gateway: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            'O que é': 'Proxy e SDK em Python',
            'Licença': 'MIT, pasta corporativa à parte',
            'Escolha se': 'Quer um gateway muito usado',
          },
          {
            Gateway: '[ClawRouter](/pt/power-local-llm/clawrouter-review)',
            'O que é': 'Roteador de modelos para agentes',
            'Licença': 'MIT',
            'Escolha se': 'Quer roteamento para agentes',
          },
          {
            Gateway: '[Plano](/pt/power-local-llm/plano-review)',
            'O que é': 'Plano de dados de IA sobre Envoy',
            'Licença': 'Apache-2.0',
            'Escolha se': 'Quer proteções no proxy',
          },
        ],
        note: 'O PromptQuorum não comparou esses gateways em testes.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LunarGate funciona só com modelos locais?',
            a: 'Sim. O [guia rápido](https://docs.lunargate.ai/getting-started/quickstart/) mostra uma configuração com o Ollama em 127.0.0.1 como único provedor.',
          },
          {
            q: 'Preciso de conta no LunarGate?',
            a: 'Para o gateway, não. A conta só serve para criar uma chave do painel hospedado.',
          },
          {
            q: 'Ele substitui minha biblioteca cliente da OpenAI?',
            a: 'Não. Você mantém o cliente e troca apenas o endereço base.',
          },
          {
            q: 'Como ter métricas sem o painel?',
            a: 'Deixe o compartilhamento desligado e leia o endpoint Prometheus local, que segundo a documentação continua disponível.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O LunarGate é um gateway jovem, com versões recentes, licença permissiva e, segundo a documentação, ajustes locais por padrão. O principal é lidar bem com o painel: deixe o controle remoto desligado se não quiser conteúdo passando por ele e não copie sem revisar o exemplo com tudo ligado. Equipes com obrigações de conformidade devem pedir antes os termos de privacidade ao autor.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[lunargate.ai](https://lunargate.ai) e [preços](https://lunargate.ai/pricing): afirmações e planos; lido em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/lunargate-ai/gateway): README, licença, versões.',
          '[Guia de observabilidade](https://docs.lunargate.ai/guides/observability/) e [referência de compartilhamento](https://docs.lunargate.ai/reference/configuration-data-sharing/): fluxo de dados e controle remoto.',
          '[Guia de segurança](https://docs.lunargate.ai/guides/security/): limites do controle de acesso.',
          '[Guia rápido](https://docs.lunargate.ai/getting-started/quickstart/): instalação e configuração com Ollama.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review): o gateway e SDK em Python.',
          '[Análise do ClawRouter](/pt/power-local-llm/clawrouter-review): roteamento para agentes.',
          '[Análise do Plano](/pt/power-local-llm/plano-review): um proxy de IA sobre Envoy.',
          '[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local.',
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
    title: 'LunarGate: بوابة ذكاء اصطناعي ذاتية الاستضافة',
    seoTitle: 'LunarGate: بوابة ذكاء اصطناعي ذاتية الاستضافة',
    intro: '[LunarGate](https://lunargate.ai) بوابة ذكاء اصطناعي برخصة MIT تشغّلها بنفسك: عنوان واحد متوافق مع OpenAI أمام خوادم محلية مثل Ollama ومزودين سحابيين. لوحة التحكم الاختيارية خدمة مستضافة، وفيها بحسب توثيقها إعداد «التحكم عن بُعد» الذي ينقل محتوى الطلبات بصرف النظر عن مفاتيح المشاركة. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum أداة LunarGate ولم يختبرها.',
    metaDescription: 'LunarGate بوابة ذكاء اصطناعي مجانية بترخيص MIT مكتوبة بلغة Go وتُستضاف ذاتيًا، تمنح تطبيقاتك نقطة نهاية متوافقة مع OpenAI للنماذج المحلية والسحابية.',
    twitterDescription: 'LunarGate بوابة ذكاء اصطناعي مجانية بترخيص MIT مكتوبة بلغة Go وتُستضاف ذاتيًا، تمنح تطبيقاتك نقطة نهاية متوافقة مع OpenAI للنماذج المحلية والسحابية.',
    audience: 'المطورون والفرق الصغيرة الذين يريدون عنوانًا واحدًا للنماذج المحلية والسحابية ومعرفة ما يغادر خوادمهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LunarGate',
    targetKeywords: [
      'مراجعة lunargate',
      'بوابة lunargate',
      'lunargate ai',
      'بوابة llm ذاتية الاستضافة',
      'بوابة متوافقة مع openai و ollama',
      'بديل litellm بلغة go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate بوابة ذكاء اصطناعي مجانية ذاتية الاستضافة مكتوبة بلغة Go، تمنح تطبيقاتك عنوانًا واحدًا متوافقًا مع OpenAI للنماذج المحلية والسحابية.** **وبحسب توثيقها تبقى المطالبات في بنيتك افتراضيًا، وقد يتغير ذلك عند ربط لوحة التحكم المستضافة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تغادر المطالبات خادمك مع LunarGate؟',
        answer: 'بحسب [دليل المراقبة](https://docs.lunargate.ai/guides/observability/) لا تُرسل إلى LunarGate افتراضيًا: المشاركة مع اللوحة والتحكم عن بُعد متوقفان. وتظل الطلبات تذهب إلى المزود الذي تضبطه؛ فالسحابي يستلمها، وOllama المحلي يبقيها على جهازك.',
        bullets: [
          'ملفات تنفيذية لنظامي macOS وLinux وصورة حاوية.',
          'البوابة برخصة MIT.',
          'فحص الإصدار لدى LunarGate مفعّل افتراضيًا ويمكن إيقافه.',
          'لا توجد نسخة Windows مذكورة.',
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
        label: 'ما هي LunarGate؟',
        anchor: 'what-is-lunargate',
      },
      {
        label: 'كيفية الحصول عليها',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات ولوحة التحكم',
        anchor: 'privacy',
      },
      {
        label: 'الحدود وما لم يُتحقق منه',
        anchor: 'limits',
      },
      {
        label: 'لمن تناسب',
        anchor: 'who-should-use',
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
            text: 'تقف LunarGate بين تطبيقاتك ومزودي النماذج فتوجّه الطلبات وتعيد المحاولة وتنتقل إلى البديل خلف واجهة واحدة.',
          },
          {
            type: 'plain-terms',
            text: 'يخاطب كودك عنوانًا واحدًا على خادمك، ويقرر ملف إعدادات أي نموذج محلي أو سحابي يجيب.',
          },
        ],
        items: [
          'الصيانة: أحدث إصدار [v0.4.2](https://github.com/lunargate-ai/gateway/releases) وأحدث تعديل وجدناه بتاريخ 6 نوفمبر 2026.',
          'افتراضيًا لا تتصل البوابة بلوحة التحكم المستضافة.',
          'النماذج المحلية: يدعم Ollama وخوادم أخرى متوافقة مع OpenAI.',
          'النضج: يقول المطوّر إن المشروع قيد تطوير نشط وقد تتغير الإعدادات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة LunarGate ولم يشغّلها ولم يقسها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**مفاتيح اللوحة.** قرّر مشاركة المطالبات ومشاركة الردود والتحكم عن بُعد كلٌّ على حدة، راجع [تدفق البيانات ولوحة التحكم](#privacy).',
          '**التحكم في الوصول.** التحقق المدمج من مفتاح API بسيط، وينصح [دليل الأمان](https://docs.lunargate.ai/guides/security/) بعدم كشف البوابة للإنترنت العام كأنها واجهة متعددة المستخدمين مكتملة.',
          '**لا صفحات قانونية.** وجدنا في 25 ديسمبر 2026 على lunargate.ai سياسة ملفات تعريف الارتباط فقط، دون سياسة خصوصية أو شروط خدمة أو بيانات شركة، مع أن الموقع يتيح إنشاء حسابات.',
          '**البدائل.** قد تناسبك بوابة راسخة، راجع [المنافسون والبدائل](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'ما هي LunarGate؟',
        content: [
          '**LunarGate [برنامج بلغة Go](https://github.com/lunargate-ai/gateway) يقدّم واجهة متوافقة مع OpenAI ويمرّر كل طلب إلى المزود الذي تختاره إعداداتك.** يذكر المطوّر OpenAI وAnthropic وOllama وDeepSeek وخوادم متوافقة أخرى.',
          'الجزء المفتوح المصدر هو البوابة. وتضيف لوحة منفصلة على app.lunargate.ai سجلات وتحليلات، ويصفها المطوّر بأنها اختيارية ومستضافة في الاتحاد الأوروبي.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليها',
        content: ['**البوابة مجانية؛ وللوحة المستضافة فئة مجانية، والفئات المدفوعة معلنة على أنها قادمة.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            'الخيار': 'حاوية',
            'طريقة الحصول': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[lunargate.ai](https://lunargate.ai) (بالإنجليزية)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            'الخيار': 'خطط اللوحة',
            'طريقة الحصول': '[صفحة الأسعار](https://lunargate.ai/pricing)',
          },
        ],
        note: 'تذكر الفئة المجانية للوحة بوابة واحدة و10,000 طلب شهريًا واحتفاظًا لمدة 3 أيام.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: ['**تحتاج إلى جهاز macOS أو Linux أو مضيف حاويات، ومزود نماذج واحد على الأقل.**'],
        columns: ['البند', 'ما تذكره المصادر'],
        rows: [
          {
            'البند': 'الأنظمة',
            'ما تذكره المصادر': 'macOS وLinux، amd64 وarm64',
          },
          {
            'البند': 'المزود',
            'ما تذكره المصادر': 'مفتاح مزود أو Ollama محلي',
          },
          {
            'البند': 'الإعداد',
            'ما تذكره المصادر': 'ملف config.yaml تكتبه بنفسك',
          },
          {
            'البند': 'الحجم',
            'ما تذكره المصادر': 'نحو 10 إلى 12 MB بحسب المطوّر',
          },
          {
            'البند': 'عتاد النماذج',
            'ما تذكره المصادر': 'يعتمد على الخادم المتصل',
          },
        ],
        note: 'يضع سكربت التثبيت البرنامج فقط ولا ينشئ ملف الإعدادات.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: ['**كل بند من المستودع أو التوثيق ولم يُختبر.**'],
        items: [
          '**التوجيه** حسب المسار والترويسات، باختيار موزون أو دوري أو عشوائي.',
          '**إعادة المحاولة والانتقال البديل وقاطع الدائرة؛** وعتبات القاطع ثابتة في الإصدار 0.4.0.',
          '**تصنيف تلقائي** عبر اسم النموذج `lunargate/auto` الذي يقيّم تعقيد الطلب ويختار المسار.',
          '**ذاكرة مؤقتة للتطابق التام** في الذاكرة، متوقفة افتراضيًا وليست دلالية.',
          '**مقاييس Prometheus** على `/metrics` متاحة دون اللوحة.',
          '**البث واستدعاء الأدوات والتضمينات** لدى المزودين المدعومين.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات ولوحة التحكم',
        content: [
          '**بحسب [مرجع مشاركة البيانات](https://docs.lunargate.ai/reference/configuration-data-sharing/) المشاركة والتحكم عن بُعد متوقفان افتراضيًا، فلا تُرسل نصوص المطالبات والردود إلى LunarGate ما لم تفعّلها.** وعند تفعيل المشاركة مع إيقاف مفتاحي المحتوى تستلم اللوحة بيانات وصفية مثل الأزمنة والنموذج والمسار وعدد الرموز ووسوم اختيارية للمستخدم أو الفريق.',
          'التحكم عن بُعد مسار مستقل. يذكر التوثيق أن كل طلب تجريبي من اللوحة ورده الكامل يمران عبر قناة التحكم حتى مع إيقاف مشاركة المحتوى. ومثال README لربط اللوحة يضبط مشاركة المطالبات ومشاركة الردود والتحكم عن بُعد كلها على true، فانسخه بحذر.',
          'ويحذر التوثيق أيضًا من أن البيانات الوصفية ليست مجهولة تلقائيًا، وأن نصوص الأخطاء في السجلات قد تكرر أجزاء من المطالبة.',
          'يعمل فحص الإصدار لدى get.lunargate.ai افتراضيًا ويرسل الإصدار ونوع المعالج، ويوقفه `update_check.enabled: false`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر. شيفرة البوابة منشورة، لكن PromptQuorum لم يدققها ولم يراقب الحركة ولم يفحص اللوحة المستضافة.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود وما لم يُتحقق منه',
        items: [
          '**التشفير.** المراقبة المشفرة من طرف إلى طرف مدرجة في خارطة الطريق وليست ميزة حالية.',
          '**المصادقة الخارجية.** خدمات المصادقة الخارجية غير منفذة.',
          '**المنصات.** لا توجد حزم Windows مذكورة.',
          '**المشغّل والأداء.** لا تذكر المصادر المقروءة اسم شركة أو عنوانًا، ولم نجد قياسات مستقلة.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن تناسب',
        items: [
          '**مناسبة:** للمطورين الذين يريدون بوابة MIT صغيرة ونماذج محلية وملف إعدادات خاصًا بهم.',
          '**فكّر جيدًا:** للفرق التي تحتاج سياسة خصوصية أو اتفاقية معالجة قبل إرسال البيانات الوصفية إلى خدمة.',
          '**غير مناسبة:** لمن يحتاج الآن واجهة عامة متعددة المستأجرين بتحكم كامل في الوصول.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['البوابة', 'ما هي', 'الرخصة', 'اخترها إذا'],
        rows: [
          {
            'البوابة': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'ما هي': 'وكيل وSDK بلغة Python',
            'الرخصة': 'MIT، ومجلد المؤسسات منفصل',
            'اخترها إذا': 'أردت بوابة واسعة الاستخدام',
          },
          {
            'البوابة': '[ClawRouter](/ar/power-local-llm/clawrouter-review)',
            'ما هي': 'موجّه نماذج للوكلاء',
            'الرخصة': 'MIT',
            'اخترها إذا': 'أردت التوجيه لأدوات الوكلاء',
          },
          {
            'البوابة': '[Plano](/ar/power-local-llm/plano-review)',
            'ما هي': 'مستوى بيانات ذكاء اصطناعي على Envoy',
            'الرخصة': 'Apache-2.0',
            'اخترها إذا': 'أردت ضوابط على مستوى الوكيل',
          },
        ],
        note: 'لم يقارن PromptQuorum هذه البوابات باختبارات.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام LunarGate مع النماذج المحلية فقط؟',
            a: 'نعم. يعرض [دليل البدء السريع](https://docs.lunargate.ai/getting-started/quickstart/) إعدادًا يكون فيه Ollama على 127.0.0.1 المزود الوحيد.',
          },
          {
            q: 'هل أحتاج إلى حساب LunarGate؟',
            a: 'ليس للبوابة. يلزم الحساب فقط لإنشاء مفتاح للوحة المستضافة.',
          },
          {
            q: 'هل تستبدل مكتبة عميل OpenAI لدي؟',
            a: 'لا. تبقي العميل وتغيّر عنوانه الأساسي إلى البوابة فقط.',
          },
          {
            q: 'كيف أحصل على المقاييس دون اللوحة؟',
            a: 'اترك مشاركة البيانات متوقفة واقرأ نقطة Prometheus المحلية، ويذكر التوثيق أنها تبقى متاحة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'LunarGate بوابة فتية صدرت لها إصدارات حديثة، برخصة متساهلة وإعدادات محلية افتراضيًا بحسب توثيقها. والأهم هو التعامل السليم مع اللوحة: أبقِ التحكم عن بُعد متوقفًا إن لم ترد مرور المحتوى عبرها، ولا تنسخ المثال المفعّل بالكامل دون مراجعة. وعلى الفرق الملزمة بالامتثال أن تطلب شروط الخصوصية من المطوّر أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[lunargate.ai](https://lunargate.ai) و[الأسعار](https://lunargate.ai/pricing): الادعاءات والخطط، قُرئت في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/lunargate-ai/gateway): ملف README والرخصة والإصدارات.',
          '[دليل المراقبة](https://docs.lunargate.ai/guides/observability/) و[مرجع مشاركة البيانات](https://docs.lunargate.ai/reference/configuration-data-sharing/): تدفق البيانات والتحكم عن بُعد.',
          '[دليل الأمان](https://docs.lunargate.ai/guides/security/): حدود التحكم في الوصول.',
          '[البدء السريع](https://docs.lunargate.ai/getting-started/quickstart/): التثبيت وإعداد Ollama.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review): البوابة وSDK بلغة Python.',
          '[مراجعة ClawRouter](/ar/power-local-llm/clawrouter-review): توجيه لأعباء الوكلاء.',
          '[مراجعة Plano](/ar/power-local-llm/plano-review): وكيل ذكاء اصطناعي على Envoy.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي.',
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
    title: 'LunarGate：自托管的 OpenAI 兼容网关',
    seoTitle: 'LunarGate：自托管的 OpenAI 兼容网关',
    intro: '[LunarGate](https://lunargate.ai) 是一款由你自行运行的 MIT 许可 AI 网关：在 Ollama 等本地后端和云端服务商前面提供一个兼容 OpenAI 的地址。可选的仪表板是托管服务，据其文档，其中的“远程控制”一旦开启，请求内容会绕过共享开关传输。本文依据 2026 年 12 月 25 日阅读的官网、文档和代码仓库撰写；PromptQuorum 未安装、未测试 LunarGate。',
    metaDescription: 'LunarGate 是用 Go 编写的免费 MIT 许可自托管 AI 网关，为你的应用提供一个兼容 OpenAI 的端点，同时对接本地与云端模型。',
    twitterDescription: 'LunarGate 是用 Go 编写的免费 MIT 许可自托管 AI 网关，为你的应用提供一个兼容 OpenAI 的端点，同时对接本地与云端模型。',
    audience: '想用一个地址调用本地和云端模型，并需要了解哪些数据离开服务器的开发者和小团队。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LunarGate 评测',
    targetKeywords: ['lunargate 评测', 'lunargate 网关', 'lunargate ai', '自托管 llm 网关', 'openai 兼容网关 ollama', 'litellm 替代 go'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate 是用 Go 编写的免费自托管 AI 网关，让应用通过一个兼容 OpenAI 的地址调用本地和云端模型。** **据其文档，提示词默认留在你的基础设施内；接入托管仪表板后情况可能改变。**',
    quickAnswerTop: {
      zh: {
        question: '使用 LunarGate 时提示词会离开你的服务器吗？',
        answer: '据[可观测性指南](https://docs.lunargate.ai/guides/observability/)，默认不会发往 LunarGate：仪表板共享和远程控制都处于关闭状态。请求仍会发给你配置的服务商：云端服务商会收到，本地 Ollama 则留在本机。',
        bullets: ['提供 macOS 和 Linux 程序以及容器镜像。', '网关采用 MIT 许可证。', '默认向 LunarGate 检查版本，可以关闭。', '未列出 Windows 版本。'],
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
        label: 'LunarGate 是什么',
        anchor: 'what-is-lunargate',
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
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与仪表板',
        anchor: 'privacy',
      },
      {
        label: '限制与未核实事项',
        anchor: 'limits',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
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
            text: 'LunarGate 位于应用与模型服务商之间，在一个 API 后面完成路由、重试和故障切换。',
          },
          {
            type: 'plain-terms',
            text: '你的代码访问自己服务器上的一个地址，由配置文件决定哪个本地或云端模型来回答。',
          },
        ],
        items: [
          '维护情况：最新版本 [v0.4.2](https://github.com/lunargate-ai/gateway/releases) 与查到的最新提交均为 2026年11月6日。',
          '默认设置下网关不连接托管仪表板。',
          '本地模型：支持 Ollama 及其他兼容 OpenAI 的后端。',
          '成熟度：开发者称项目仍在积极开发，配置方式可能变化。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官网、文档和代码仓库，读取于 2026年12月25日。PromptQuorum 未安装、运行或测量 LunarGate。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**仪表板开关。** 提示词共享、回复共享和远程控制请分别决定，见[数据流向与仪表板](#privacy)。',
          '**访问控制。** 内置 API 密钥校验较基础，[安全指南](https://docs.lunargate.ai/guides/security/)建议不要把网关当作成熟的多用户入口直接暴露到公网。',
          '**缺少法律页面。** 2026年12月25日，我们在 lunargate.ai 上只找到 Cookie 政策，未见隐私政策、服务条款或公司信息，而网站提供账号注册。',
          '**替代方案。** 成熟网关可能更合适，见[竞品与替代方案](#vs-alternatives)。',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'LunarGate 是什么',
        content: [
          '**LunarGate 是一个 [Go 程序](https://github.com/lunargate-ai/gateway)，对外提供兼容 OpenAI 的 API，并把请求转发给配置指定的服务商。** 开发者列出 OpenAI、Anthropic、Ollama、DeepSeek 及其他兼容后端。',
          '开源部分是网关。app.lunargate.ai 上的独立仪表板提供请求日志和分析，开发者称其为可选且托管在欧盟。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**网关免费；托管仪表板有免费档，付费档标注为即将推出。**'],
        columns: ['方式', '获取途径'],
        rows: [
          {
            '方式': 'macOS',
            '获取途径': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            '方式': 'Linux',
            '获取途径': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            '方式': '容器',
            '获取途径': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            '方式': '官网',
            '获取途径': '[lunargate.ai](https://lunargate.ai)（英文）',
          },
          {
            '方式': '源代码',
            '获取途径': '[GitHub](https://github.com/lunargate-ai/gateway)（MIT）',
          },
          {
            '方式': '仪表板方案',
            '获取途径': '[价格页面](https://lunargate.ai/pricing)',
          },
        ],
        note: '仪表板免费档标明 1 个网关、每月 1 万次请求、请求保留 3 天。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        itemHeadings: true,
        content: ['**需要一台 macOS 或 Linux 机器，或容器环境，以及至少一个模型服务商。**'],
        columns: ['项目', '公开资料说明'],
        rows: [
          {
            '项目': '系统',
            '公开资料说明': 'macOS 和 Linux，amd64 与 arm64',
          },
          {
            '项目': '服务商',
            '公开资料说明': '服务商密钥或本地 Ollama',
          },
          {
            '项目': '配置',
            '公开资料说明': '自行编写的 config.yaml',
          },
          {
            '项目': '体积',
            '公开资料说明': '程序约 10 至 12 MB（开发者数据）',
          },
          {
            '项目': '模型硬件',
            '公开资料说明': '取决于所接后端',
          },
        ],
        note: '安装脚本只放置程序，不生成配置文件。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: ['**以下内容来自代码仓库或文档，未经测试。**'],
        items: [
          '**路由**：按路径和请求头匹配，可加权、轮询或随机选择目标。',
          '**重试、故障切换与熔断**：0.4.0 版的熔断阈值固定。',
          '**自动分级**：模型名 `lunargate/auto` 按复杂度评分选择路线。',
          '**精确匹配缓存**：内存缓存，默认关闭，并非语义缓存。',
          '**Prometheus 指标**：`/metrics` 无需仪表板即可使用。',
          '支持**流式输出、工具调用和嵌入**。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与仪表板',
        content: [
          '**据[数据共享参考](https://docs.lunargate.ai/reference/configuration-data-sharing/)，共享和远程控制默认关闭，只要不启用，提示词与回复正文不会发给 LunarGate。** 启用共享但关闭两项内容开关时，仪表板会收到耗时、模型、路由、token 数以及可选的用户或团队标签等元数据。',
          '远程控制是另一条通道。文档称，即使内容共享关闭，仪表板沙盒的每个请求及完整回复仍经控制通道传输。README 中接入仪表板的示例把提示词共享、回复共享和远程控制全部设为 true，照抄前请留意。',
          '文档还提醒，元数据并不会自动匿名，日志中的错误文本可能重复提示词片段。',
          '默认向 get.lunargate.ai 检查版本，发送版本号和处理器类型；设置 `update_check.enabled: false` 即可停止。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发者的说法。网关源码公开，但 PromptQuorum 未做审计、未观察流量，也未检查托管仪表板。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '限制与未核实事项',
        items: [
          '**加密。** 端到端加密的可观测性列在路线图上，并非现有功能。',
          '**外部认证。** 尚未实现外部认证服务。',
          '**平台。** 未列出 Windows 发行包。',
          '**运营方与性能。** 所读资料没有公司名称或地址，我们也未找到独立测评。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**适合：** 想要小巧的 MIT 网关、使用本地模型并自己管理配置文件的开发者。',
          '**需权衡：** 向外部服务发送元数据前必须有隐私政策或数据处理协议的团队。',
          '**不适合：** 现在就需要带完整访问控制的公开多租户入口的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['网关', '类型', '许可证', '适用场景'],
        rows: [
          {
            '网关': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '类型': 'Python 代理与 SDK',
            '许可证': 'MIT，企业版目录除外',
            '适用场景': '想用使用广泛的网关',
          },
          {
            '网关': '[ClawRouter](/zh/power-local-llm/clawrouter-review)',
            '类型': '面向代理的模型路由器',
            '许可证': 'MIT',
            '适用场景': '需要为代理做路由',
          },
          {
            '网关': '[Plano](/zh/power-local-llm/plano-review)',
            '类型': '基于 Envoy 的 AI 数据面',
            '许可证': 'Apache-2.0',
            '适用场景': '需要代理层的防护规则',
          },
        ],
        note: 'PromptQuorum 未对这些网关做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '只用本地模型可以吗？',
            a: '可以。[快速上手](https://docs.lunargate.ai/getting-started/quickstart/)给出了仅以 127.0.0.1 上的 Ollama 为服务商的配置。',
          },
          {
            q: '需要 LunarGate 账号吗？',
            a: '网关不需要。只有为托管仪表板创建密钥时才需要账号。',
          },
          {
            q: '它会替换 OpenAI 客户端库吗？',
            a: '不会。客户端保持不变，只需把基础地址指向网关。',
          },
          {
            q: '不用仪表板如何看指标？',
            a: '保持数据共享关闭，读取本地 Prometheus 端点；文档称它仍然可用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'LunarGate 是一款较新、近期持续发版的网关，许可证宽松，文档显示默认偏向本地。关键在于用好仪表板：不想让内容经过它就保持远程控制关闭，也不要未经检查就照抄全部开启的示例。有合规义务的团队应先向开发者索取隐私条款。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[lunargate.ai](https://lunargate.ai) 与[价格页](https://lunargate.ai/pricing)：说明与方案，读取于 2026年12月25日。',
          '[GitHub 仓库](https://github.com/lunargate-ai/gateway)：README、许可证、版本。',
          '[可观测性指南](https://docs.lunargate.ai/guides/observability/)与[数据共享参考](https://docs.lunargate.ai/reference/configuration-data-sharing/)：数据流向与远程控制。',
          '[安全指南](https://docs.lunargate.ai/guides/security/)：访问控制的限制。',
          '[快速上手](https://docs.lunargate.ai/getting-started/quickstart/)：安装与 Ollama 配置。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review)：Python 网关与 SDK。',
          '[ClawRouter 评测](/zh/power-local-llm/clawrouter-review)：代理场景路由。',
          '[Plano 评测](/zh/power-local-llm/plano-review)：基于 Envoy 的 AI 代理。',
          '[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。',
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
    title: 'LunarGate: 자체 호스팅 OpenAI 호환 게이트웨이',
    seoTitle: 'LunarGate: 자체 호스팅 OpenAI 호환 게이트웨이',
    intro: '[LunarGate](https://lunargate.ai)는 직접 운영하는 MIT 라이선스 AI 게이트웨이로, Ollama 같은 로컬 백엔드와 클라우드 제공자 앞에 OpenAI 호환 주소 하나를 둡니다. 선택형 대시보드는 호스팅 서비스이며, 문서에 따르면 ‘원격 제어’ 설정은 공유 스위치와 상관없이 요청 내용을 전달합니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 문서, 저장소를 바탕으로 하며, PromptQuorum은 LunarGate를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'LunarGate는 Go로 작성된 무료 MIT 라이선스 자체 호스팅 AI 게이트웨이로, 앱에 로컬·클라우드 모델용 OpenAI 호환 엔드포인트 하나를 제공합니다.',
    twitterDescription: 'LunarGate는 Go로 작성된 무료 MIT 라이선스 자체 호스팅 AI 게이트웨이로, 앱에 로컬·클라우드 모델용 OpenAI 호환 엔드포인트 하나를 제공합니다.',
    audience: '로컬과 클라우드 모델을 하나의 주소로 쓰려 하고 서버에서 무엇이 나가는지 알아야 하는 개발자와 소규모 팀.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LunarGate 리뷰',
    targetKeywords: [
      'lunargate 리뷰',
      'lunargate 게이트웨이',
      'lunargate ai',
      '셀프호스팅 llm 게이트웨이',
      'openai 호환 게이트웨이 ollama',
      'litellm 대안 go',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**LunarGate는 Go로 작성된 무료 셀프호스팅 AI 게이트웨이로, 로컬과 클라우드 모델을 OpenAI 호환 주소 하나로 연결합니다.** **문서에 따르면 프롬프트는 기본적으로 사용자 인프라에 남지만, 호스팅 대시보드를 연결하면 달라질 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'LunarGate를 쓰면 프롬프트가 서버 밖으로 나갑니까?',
        answer: '[관측 가이드](https://docs.lunargate.ai/guides/observability/)에 따르면 기본 상태에서는 LunarGate로 가지 않습니다. 대시보드 공유와 원격 제어는 꺼져 있습니다. 요청은 설정한 제공자에게는 전달되므로, 클라우드 제공자는 받고 로컬 Ollama는 기기에 남습니다.',
        bullets: [
          'macOS와 Linux용 실행 파일과 컨테이너 이미지가 있습니다.',
          '게이트웨이는 MIT 라이선스입니다.',
          'LunarGate 버전 확인이 기본으로 켜져 있으며 끌 수 있습니다.',
          'Windows 버전은 안내되지 않았습니다.',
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
        label: 'LunarGate란?',
        anchor: 'what-is-lunargate',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 대시보드',
        anchor: 'privacy',
      },
      {
        label: '제한과 미확인 사항',
        anchor: 'limits',
      },
      {
        label: '어떤 사람에게 맞나',
        anchor: 'who-should-use',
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
        label: '총평',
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
            text: 'LunarGate는 앱과 모델 제공자 사이에서 하나의 API 뒤로 라우팅, 재시도, 대체 전환을 처리합니다.',
          },
          {
            type: 'plain-terms',
            text: '코드는 자신의 서버에 있는 주소 하나를 호출하고, 어떤 로컬 또는 클라우드 모델이 답할지는 설정 파일이 정합니다.',
          },
        ],
        items: [
          '유지 관리: 최신 버전 [v0.4.2](https://github.com/lunargate-ai/gateway/releases)와 확인한 최신 커밋 모두 2026년 11월 6일입니다.',
          '기본 상태에서는 호스팅 대시보드에 연결하지 않습니다.',
          '로컬 모델: Ollama 등 OpenAI 호환 백엔드를 지원합니다.',
          '성숙도: 개발자에 따르면 활발히 개발 중이며 설정이 바뀔 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 웹사이트, 문서, 저장소에 근거합니다. PromptQuorum은 LunarGate를 설치, 실행, 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**대시보드 스위치.** 프롬프트 공유, 응답 공유, 원격 제어를 각각 따로 결정하세요. [데이터 흐름과 대시보드](#privacy)를 참고하세요.',
          '**접근 제어.** 내장 API 키 확인은 기본 수준이며, [보안 가이드](https://docs.lunargate.ai/guides/security/)는 완성된 다중 사용자 창구처럼 공개 인터넷에 노출하지 말라고 안내합니다.',
          '**법적 페이지 없음.** 2026년 12월 25일 lunargate.ai에서 쿠키 정책은 있었지만, 계정 가입이 가능한데도 개인정보처리방침, 이용약관, 회사 정보는 찾지 못했습니다.',
          '**대안.** 자리 잡은 게이트웨이가 더 맞을 수 있습니다. [경쟁 제품과 대안](#vs-alternatives)을 참고하세요.',
        ],
      },
      overview: {
        id: 'what-is-lunargate',
        title: 'LunarGate란?',
        content: [
          '**LunarGate는 [Go 프로그램](https://github.com/lunargate-ai/gateway)으로 OpenAI 호환 API를 제공하고, 각 요청을 설정에서 고른 제공자에게 넘깁니다.** 개발자는 OpenAI, Anthropic, Ollama, DeepSeek 등 호환 백엔드를 안내합니다.',
          '오픈소스인 부분은 게이트웨이입니다. app.lunargate.ai의 별도 대시보드가 요청 로그와 분석을 더하며, 개발자는 선택 사항이고 EU에 호스팅된다고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**게이트웨이는 무료입니다. 호스팅 대시보드에는 무료 등급이 있고 유료 등급은 출시 예정으로 표시됩니다.**'],
        columns: ['방법', '받는 곳'],
        rows: [
          {
            '방법': 'macOS',
            '받는 곳': '`brew tap lunargate-ai/tap && brew install lunargate`',
          },
          {
            '방법': 'Linux',
            '받는 곳': '`curl -fsSL https://get.lunargate.ai/install.sh | sh`',
          },
          {
            '방법': '컨테이너',
            '받는 곳': '`ghcr.io/lunargate-ai/gateway`',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[lunargate.ai](https://lunargate.ai) (영어)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/lunargate-ai/gateway) (MIT)',
          },
          {
            '방법': '대시보드 요금제',
            '받는 곳': '[가격 페이지](https://lunargate.ai/pricing)',
          },
        ],
        note: '대시보드 무료 등급은 게이트웨이 1개, 월 1만 건 요청, 3일 보관으로 안내됩니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사양',
        itemHeadings: true,
        content: ['**macOS 또는 Linux 컴퓨터나 컨테이너 환경, 그리고 모델 제공자가 하나 이상 필요합니다.**'],
        columns: ['항목', '공개 자료 설명'],
        rows: [
          {
            '항목': '운영체제',
            '공개 자료 설명': 'macOS와 Linux, amd64·arm64',
          },
          {
            '항목': '제공자',
            '공개 자료 설명': '제공자 키 또는 로컬 Ollama',
          },
          {
            '항목': '설정',
            '공개 자료 설명': '직접 작성하는 config.yaml',
          },
          {
            '항목': '크기',
            '공개 자료 설명': '실행 파일 약 10~12MB(개발자 설명)',
          },
          {
            '항목': '모델 하드웨어',
            '공개 자료 설명': '연결한 백엔드에 따라 다름',
          },
        ],
        note: '설치 스크립트는 프로그램만 놓으며 설정 파일은 만들지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: ['**아래 항목은 저장소나 문서의 설명이며 시험하지 않았습니다.**'],
        items: [
          '**라우팅:** 경로와 헤더로 일치시키고 가중치, 순차, 무작위로 대상을 고릅니다.',
          '**재시도, 대체 전환, 차단기:** 차단기 기준은 0.4.0에서 고정입니다.',
          '**자동 등급:** 모델 이름 `lunargate/auto`가 복잡도를 평가해 경로를 고릅니다.',
          '**정확 일치 캐시:** 메모리 방식이며 기본 꺼짐, 의미 기반이 아닙니다.',
          '**Prometheus 지표:** `/metrics`는 대시보드 없이 사용할 수 있습니다.',
          '**스트리밍, 도구 호출, 임베딩**을 지원합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 대시보드',
        content: [
          '**[데이터 공유 문서](https://docs.lunargate.ai/reference/configuration-data-sharing/)에 따르면 공유와 원격 제어는 기본 꺼짐이라, 켜지 않으면 프롬프트와 응답 본문은 LunarGate로 가지 않습니다.** 공유를 켜고 본문 스위치 두 개를 끄면 시간, 모델, 경로, 토큰 수, 선택적 사용자·팀 태그 같은 메타데이터가 전달됩니다.',
          '원격 제어는 별개입니다. 문서에 따르면 본문 공유가 꺼져 있어도 대시보드 샌드박스의 요청과 전체 응답이 제어 채널을 거칩니다. README의 대시보드 연결 예시는 프롬프트 공유, 응답 공유, 원격 제어를 모두 true로 두므로 그대로 복사하지 마세요.',
          '문서는 메타데이터가 자동으로 익명이 되는 것은 아니며, 로그의 오류 문구에 프롬프트 일부가 반복될 수 있다고도 경고합니다.',
          'get.lunargate.ai 버전 확인이 기본으로 실행되어 버전과 CPU 종류를 보냅니다. `update_check.enabled: false`로 끕니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모두 개발자의 설명입니다. 게이트웨이 소스는 공개되어 있지만 PromptQuorum은 감사하거나 통신을 관찰하지 않았고 대시보드도 살펴보지 않았습니다.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '제한과 미확인 사항',
        items: [
          '**암호화.** 종단 간 암호화 관측은 로드맵 항목이며 현재 기능이 아닙니다.',
          '**외부 인증.** 외부 인증 서비스는 구현되지 않았습니다.',
          '**플랫폼.** Windows용 배포 파일은 안내되지 않았습니다.',
          '**운영자와 성능.** 읽은 자료에 회사명이나 주소가 없고 독립적인 측정도 찾지 못했습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '어떤 사람에게 맞나',
        items: [
          '**적합:** 작은 MIT 게이트웨이로 로컬 모델과 자체 설정 파일을 쓰려는 개발자.',
          '**신중히:** 메타데이터를 서비스에 보내기 전에 개인정보처리방침이나 위탁 계약이 필요한 팀.',
          '**부적합:** 지금 당장 완전한 접근 제어를 갖춘 공개 다중 테넌트 창구가 필요한 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 제품과 대안',
        itemHeadings: true,
        columns: ['게이트웨이', '종류', '라이선스', '선택할 때'],
        rows: [
          {
            '게이트웨이': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '종류': 'Python 프록시 겸 SDK',
            '라이선스': 'MIT, 기업용 폴더 별도',
            '선택할 때': '널리 쓰이는 게이트웨이를 원할 때',
          },
          {
            '게이트웨이': '[ClawRouter](/ko/power-local-llm/clawrouter-review)',
            '종류': '에이전트용 모델 라우터',
            '라이선스': 'MIT',
            '선택할 때': '에이전트 라우팅이 필요할 때',
          },
          {
            '게이트웨이': '[Plano](/ko/power-local-llm/plano-review)',
            '종류': 'Envoy 기반 AI 데이터 플레인',
            '라이선스': 'Apache-2.0',
            '선택할 때': '프록시 수준 보호 규칙을 원할 때',
          },
        ],
        note: 'PromptQuorum은 이 게이트웨이들을 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델만 사용할 수 있습니까?',
            a: '네. [빠른 시작](https://docs.lunargate.ai/getting-started/quickstart/)에 127.0.0.1의 Ollama만 제공자로 둔 설정 예시가 있습니다.',
          },
          {
            q: 'LunarGate 계정이 필요합니까?',
            a: '게이트웨이에는 필요 없습니다. 호스팅 대시보드 키를 만들 때만 필요합니다.',
          },
          {
            q: 'OpenAI 클라이언트 라이브러리를 대체합니까?',
            a: '아니요. 클라이언트는 그대로 두고 기본 주소만 게이트웨이로 바꿉니다.',
          },
          {
            q: '대시보드 없이 지표를 보려면?',
            a: '데이터 공유를 끈 채 로컬 Prometheus 엔드포인트를 읽으면 됩니다. 문서는 계속 사용할 수 있다고 설명합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'LunarGate는 최근까지 릴리스가 이어진 젊은 게이트웨이로, 관대한 라이선스와 문서상 로컬 우선 기본값을 갖췄습니다. 핵심은 대시보드를 제대로 다루는 것입니다. 내용이 거쳐 가길 원치 않으면 원격 제어를 끄고, 모두 켜진 예시를 검토 없이 복사하지 마세요. 준수 의무가 있는 팀은 먼저 개발자에게 개인정보 조건을 요청해야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[lunargate.ai](https://lunargate.ai)와 [가격](https://lunargate.ai/pricing): 설명과 요금제(2026년 12월 25일 확인).',
          '[GitHub 저장소](https://github.com/lunargate-ai/gateway): README, 라이선스, 릴리스.',
          '[관측 가이드](https://docs.lunargate.ai/guides/observability/)와 [데이터 공유 문서](https://docs.lunargate.ai/reference/configuration-data-sharing/): 데이터 흐름과 원격 제어.',
          '[보안 가이드](https://docs.lunargate.ai/guides/security/): 접근 제어의 한계.',
          '[빠른 시작](https://docs.lunargate.ai/getting-started/quickstart/): 설치와 Ollama 설정.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review): Python 게이트웨이 겸 SDK.',
          '[ClawRouter 리뷰](/ko/power-local-llm/clawrouter-review): 에이전트 라우팅.',
          '[Plano 리뷰](/ko/power-local-llm/plano-review): Envoy 기반 AI 프록시.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
