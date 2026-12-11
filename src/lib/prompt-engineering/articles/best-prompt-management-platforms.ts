// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: best-prompt-management-platforms
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from '@/lib/blog/blogContent';

import type { PEArticle } from '@/lib/prompt-engineering/types';

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-en.webp',
    title: 'Best Prompt Management Platforms 2026: Version, Store, Share',
    seoTitle: 'Best Prompt Management Tools & Platforms 2026',
    metaDescription: 'Compare prompt management tools 2026: PromptHub, PromptLayer, LangSmith, Langfuse and Portkey on versioning, review, release control and listed prices.',
    intro: '**Prompt management platforms solve three problems: where to store prompts, how to version them, and how to release them to production.** PromptHub offers Git-style review, PromptLayer pairs a prompt registry with request logging, LangSmith ties prompt versions to tracing, and Langfuse is the open-source option. Portkey is now part of Palo Alto Networks, and Vellum’s public website now presents a personal assistant. This guide compares them by workflow.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'prompt management platforms',
    aboutTopics: [
      'prompt versioning',
      'prompt storage',
      'team collaboration',
      'deployment',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**A prompt management platform stores, versions and releases AI prompts for teams. Pick PromptHub for merge-request review, PromptLayer for release labels plus request logs, LangSmith if you already trace with it, and Langfuse if you need to self-host.**',
    toc: [
      {
        label: 'Key Takeaways',
        anchor: 'key-takeaways',
      },
      {
        label: 'What is Prompt Management?',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: Git-Style Review',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: Current Status',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: Registry and Logging',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: Versions and Tracing',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: Gateway',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: Open Source',
        anchor: 'langfuse-open-source',
      },
      {
        label: 'Build vs Buy',
        anchor: 'build-vs-buy',
      },
      {
        label: 'Comparison Table',
        anchor: 'comparison-table',
      },
      {
        label: 'How to Choose',
        anchor: 'how-to-choose',
      },
      {
        label: 'Common Mistakes',
        anchor: 'common-mistakes',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: Git-style versioning with branches and merge requests for team review',
          'PromptLayer: prompt registry with release labels such as prod and staging, plus request logging',
          'LangSmith: prompt commits, tags and staging/production environments next to tracing',
          'Langfuse: open-source prompt versioning with labels; can be self-hosted',
          'Portkey: gateway with prompt versions; renamed Prisma AIRS AI Gateway under Palo Alto Networks',
          'Vellum: confirm in writing that the developer platform is still sold before starting a new project on it',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: 'What is Prompt Management?',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Prompt management is treating prompts as versioned production assets — stored outside application code, reviewed before release, and monitored after it — rather than as strings pasted into a codebase.',
          },
          {
            type: 'in-plain-terms',
            text: 'It is source control for the sentences that drive your product. Without it, nobody can say which wording is live, who changed it, or what the last version did — and a one-word edit ships straight to customers unreviewed.',
          },
        ],
        content: '**Prompt management platforms answer the question "where do our prompts live?"** Without one, teams often edit prompts in notebooks or application code, lose track of which version is live, and cannot roll back quickly. A management platform adds version history, team review, controlled releases (staging, then production) and, in many products, logging of usage and cost.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: Git-Style Versioning and Review',
        content: '**[PromptHub](https://www.prompthub.us) treats prompts like code: versions, branches and merge requests.** After editing a prompt you open a merge request so colleagues can review the change before it is deployed. An API fetches or runs the latest prompt from a branch, and evaluator pipelines can run on commits and merges.',
        numberedItems: [
          'Fits teams that want a code-review-style workflow for prompts',
          'The free plan covers public prompts only; private prompts need a paid plan',
          'Pricing: Free; Pro $12/mo; Team $20/user/mo',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: Check the Current Status First',
        content: '**Vellum’s public website now presents a personal AI assistant, not a prompt platform.** Its [pricing page](https://www.vellum.ai/pricing) lists only assistant plans, while the [developer documentation](https://docs.vellum.ai) for Prompts, Workflows and Deployments, including release tags, is still online. Vellum has also [announced the shutdown of its hosted Personal Assistant Platform](https://www.vellum.ai/vellum-assistant-platform-shutdown), with cloud data deleted on December 13, 2026; that notice does not mention the developer platform.',
        numberedItems: [
          'Existing customers: ask Vellum in writing about the future of your deployments and export your prompts',
          'New projects: compare the other tools here first',
          'Pricing: we found no public price for the developer platform',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: Prompt Registry and Request Logging',
        content: '**[PromptLayer](https://www.promptlayer.com) combines a prompt registry with request logging.** The [registry](https://docs.promptlayer.com/features/prompt-registry/overview) keeps versions with commit messages and diffs. Release labels such as prod or staging decide which version your application loads, so a prompt can change without a code deploy. Important labels can be protected with approval flows.',
        numberedItems: [
          'Fits teams that want prompt releases and request logs in one product',
          'Check the plan: the pricing page lists deployment approvals under Enterprise',
          'Pricing: Free; Pro $49/mo; Team $500/mo',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: Prompt Versions Next to Tracing',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts) versions prompts and traces the application that uses them.** Every saved change creates a commit, tags point to specific commits, and staging and production environments let you promote or [roll back a version](https://docs.langchain.com/langsmith/prompt-engineering-concepts) without changing code.',
        numberedItems: [
          'Fits teams already using LangChain or LangSmith tracing',
          'Prompt Hub and Playground are listed on every plan',
          'Pricing: Developer $0/seat; Plus $39/seat/mo (usage billed on top)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: Gateway, Now Prisma AIRS AI Gateway',
        content: '**Portkey is a gateway that routes requests to many LLM providers and also versions prompts.** Its [prompt versioning](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning) keeps immutable versions that you publish and tag with labels such as production or staging. [Palo Alto Networks completed its acquisition of Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) on May 29, 2026, and Portkey’s docs now say it is Prisma AIRS AI Gateway.',
        numberedItems: [
          'Fits teams that need multi-provider routing and fallbacks along with prompt versions',
          'Confirm which entity holds your contract and support agreement',
          'Pricing: no public list price found; the old pricing page redirects to Palo Alto Networks',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: Open-Source Prompt Management',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview) is an open-source platform that stores and versions prompts and links them to traces.** Labels manage releases across environments, and SDKs cache prompts on the client side. [ClickHouse acquired Langfuse](https://langfuse.com/blog/joining-clickhouse) in January 2026; the announcement states no planned licensing changes and continued support for self-hosting.',
        numberedItems: [
          'Fits teams that want to run prompt management on their own infrastructure',
          'Non-developers can edit prompts in the web UI',
          'Pricing: open source to self-host; see the vendor site for cloud plans',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: 'Build vs Buy: Should You Build Your Own?',
        content: '**For most teams, using an existing tool is less work than building one.** A home-grown system needs a prompt store, versioning, an API, permissions, audit logs and a UI, and someone has to maintain them. Build only if you have requirements no tool covers; if data residency is the issue, look at a self-hosted tool such as Langfuse first. If a few developers own all prompts, plain files in Git can be enough.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content: '**Feature overview, based on each vendor’s own documentation:**',
        columns: [
          'Platform',
          'Versioning',
          'Release control',
          'Best fit',
          'Listed price',
        ],
        rows: [
          {
            Platform: 'PromptHub',
            Versioning: 'Branches, commits',
            'Release control': 'Merge requests',
            'Best fit': 'Team review',
            'Listed price': 'Free / $12/mo / $20/user/mo',
          },
          {
            Platform: 'PromptLayer',
            Versioning: 'Versions, diffs',
            'Release control': 'Release labels, approvals',
            'Best fit': 'Releases plus logs',
            'Listed price': 'Free / $49/mo / $500/mo',
          },
          {
            Platform: 'LangSmith',
            Versioning: 'Commits, tags',
            'Release control': 'Staging and production',
            'Best fit': 'Tracing users',
            'Listed price': '$0 / $39/seat/mo',
          },
          {
            Platform: 'Langfuse',
            Versioning: 'Versions',
            'Release control': 'Labels',
            'Best fit': 'Self-hosting',
            'Listed price': 'Open source; cloud plans',
          },
          {
            Platform: 'Portkey',
            Versioning: 'Immutable versions',
            'Release control': 'Publish, labels',
            'Best fit': 'Multi-provider routing',
            'Listed price': 'No public list price',
          },
          {
            Platform: 'Vellum',
            Versioning: 'Per its docs',
            'Release control': 'Release tags',
            'Best fit': 'Existing customers',
            'Listed price': 'No public price found',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'How to Choose Your Stack',
        content: '**Start from your biggest problem.** Need non-developers and developers to review changes: PromptHub. Need to switch live versions without a deploy, with logs: PromptLayer. Already tracing with LangSmith: use its prompts. Must self-host: Langfuse. Need routing and fallbacks across providers: a gateway such as Portkey. One tool is usually enough to start.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          'Keeping prompts in spreadsheets or chat threads: nobody can tell which version is live. Put them in one versioned place.',
          'Releasing prompt changes without a test set: collect real inputs with expected results and run them before each release.',
          'Overwriting the live prompt directly: use labels or environments so you can roll back to the previous version.',
          'Not checking vendor status: several tools in this market changed owners or direction. Keep an export of your prompts. [Humanloop](https://humanloop.com), for example, has announced it is sunsetting its platform.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LangSmith vs Helicone vs Langfuse vs PromptLayer (2026)](/prompt-engineering/langsmith-vs-helicone-vs-langfuse) — production tracing and cost monitoring, once a prompt ships',
          '[Best Prompt Engineering Tools 2026: Ranked by Use Case](/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Best Prompt Optimization Tools for Teams 2026](/prompt-engineering/best-prompt-optimization-tools-for-teams)',
          '[Best Prompt Testing & Evaluation Tools 2026](/prompt-engineering/best-prompt-testing-evaluation-tools)',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo: Which to Use?](/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Manual vs Automated Prompt Optimization 2026](/prompt-engineering/manual-vs-automated-prompt-optimization)',
          '[Prompt Engineering vs Fine-Tuning: How to Decide](/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is prompt management?',
            a: 'Prompt management means storing prompts outside application code, versioning every change, reviewing changes and controlling which version runs in production.',
          },
          {
            q: 'Why do I need a prompt management platform?',
            a: 'As soon as several people edit prompts, you need to know who changed what, which version is live and how to go back. A platform provides that history and release control.',
          },
          {
            q: 'Which prompt management tools support approval workflows?',
            a: 'PromptHub uses merge requests for team review and approval. PromptLayer lets you protect release labels with approval flows; its pricing page lists deployment approvals under the Enterprise plan.',
          },
          {
            q: 'How do I roll back to a previous prompt version?',
            a: 'Point the production label, tag or environment back to the earlier version. PromptLayer, LangSmith, Langfuse and Portkey all let your application load prompts by version or label.',
          },
          {
            q: 'Is there an open-source prompt management tool?',
            a: 'Yes. Langfuse is open source, can be self-hosted, and includes prompt versioning with labels.',
          },
          {
            q: 'Is Vellum still a prompt management platform?',
            a: 'Vellum’s developer documentation for prompt deployments is still online, but its public website and pricing page now present a personal AI assistant. Ask Vellum about the current offer before relying on it.',
          },
          {
            q: 'What happened to Portkey?',
            a: 'Palo Alto Networks completed its acquisition of Portkey on May 29, 2026. Portkey now appears as Prisma AIRS AI Gateway.',
          },
          {
            q: 'Should I build a prompt database instead?',
            a: 'Only if existing tools cannot meet a specific requirement. Otherwise you would maintain versioning, permissions and audit logs yourself.',
          },
          {
            q: 'Is prompt management the same as AI-search (AEO) prompt tracking?',
            a: 'No. Prompt management controls the prompts your own application sends to a model. AEO prompt tracking watches how AI assistants answer questions about your brand, which these tools are not built for.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[PromptHub: prompt versioning](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: pricing](https://www.prompthub.us/pricing)',
          '[PromptLayer: prompt registry documentation](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: pricing](https://www.promptlayer.com/pricing)',
          '[LangSmith: manage prompts](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: pricing](https://www.langchain.com/pricing)',
          '[Langfuse: prompt management](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: joining ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: acquisition of Portkey completed](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: prompt versioning documentation](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: Personal Assistant Platform shutdown notice](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: developer documentation](https://docs.vellum.ai)',
        ],
      },
    },
  },
  de: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-de.webp',
    title: 'Die besten Prompt-Management-Plattformen 2026: Versioning, Speicherung, Freigabe',
    seoTitle: 'Beste Prompt-Management-Tools 2026 im Vergleich',
    metaDescription: 'Prompt-Management-Tools 2026 im Vergleich: PromptHub, PromptLayer, LangSmith, Langfuse und Portkey – Versionierung, Review, Release-Steuerung und Preise.',
    intro: '**Prompt-Management-Plattformen lösen drei Probleme: Wo Prompts gespeichert werden, wie man sie versioniert und wie man sie produktiv ausrollt.** PromptHub bietet Review im Git-Stil, PromptLayer verbindet eine Prompt-Registry mit Request-Logging, LangSmith verknüpft Prompt-Versionen mit Tracing, und Langfuse ist die Open-Source-Option. Portkey gehört inzwischen zu Palo Alto Networks, und die öffentliche Website von Vellum bewirbt heute einen persönlichen Assistenten. Dieser Leitfaden vergleicht die Tools nach Arbeitsablauf.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Prompt-Management-Plattformen',
    aboutTopics: [
      'Prompt-Versionierung',
      'Prompt-Speicherung',
      'Team-Zusammenarbeit',
      'Deployment',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Eine Prompt-Management-Plattform speichert, versioniert und veröffentlicht KI-Prompts für Teams. Wählen Sie PromptHub für Reviews per Merge Request, PromptLayer für Release-Labels plus Request-Logs, LangSmith, wenn Sie dort bereits tracen, und Langfuse, wenn Sie selbst hosten müssen.**',
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'key-takeaways',
      },
      {
        label: 'Was ist Prompt-Management?',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: Review im Git-Stil',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: aktueller Stand',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: Registry und Logging',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: Versionen und Tracing',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: Gateway',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: Open Source',
        anchor: 'langfuse-open-source',
      },
      {
        label: 'Bauen oder kaufen',
        anchor: 'build-vs-buy',
      },
      {
        label: 'Vergleichstabelle',
        anchor: 'comparison-table',
      },
      {
        label: 'Die richtige Wahl',
        anchor: 'how-to-choose',
      },
      {
        label: 'Häufige Fehler',
        anchor: 'common-mistakes',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: Versionierung im Git-Stil mit Branches und Merge Requests für Team-Reviews',
          'PromptLayer: Prompt-Registry mit Release-Labels wie prod und staging sowie Request-Logging',
          'LangSmith: Prompt-Commits, Tags und Staging-/Production-Umgebungen neben dem Tracing',
          'Langfuse: Open-Source-Prompt-Versionierung mit Labels, selbst hostbar',
          'Portkey: Gateway mit Prompt-Versionen; unter Palo Alto Networks in Prisma AIRS AI Gateway umbenannt',
          'Vellum: vor einem neuen Projekt schriftlich bestätigen lassen, dass die Entwicklerplattform noch angeboten wird',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: 'Was ist Prompt-Management?',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Prompt-Management behandelt Prompts als versionierte Produktionsartefakte — außerhalb des Anwendungscodes gespeichert, vor dem Release geprüft und danach überwacht — statt als Strings, die in eine Codebasis eingefügt werden.',
          },
          {
            type: 'in-plain-terms',
            text: 'Es ist Versionsverwaltung für die Sätze, die Ihr Produkt steuern. Ohne sie kann niemand sagen, welche Formulierung live ist, wer sie geändert hat oder was die vorige Version tat — und eine Änderung von einem Wort geht ungeprüft an Kundinnen und Kunden.',
          },
        ],
        content: '**Prompt-Management-Plattformen beantworten die Frage „Wo liegen unsere Prompts?“** Ohne sie bearbeiten Teams Prompts oft in Notebooks oder im Anwendungscode, verlieren den Überblick, welche Version live ist, und können nicht schnell zurückrollen. Eine Plattform ergänzt Versionsverlauf, Team-Review, kontrollierte Releases (erst Staging, dann Production) und in vielen Produkten das Logging von Nutzung und Kosten.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: Versionierung und Review im Git-Stil',
        content: '**[PromptHub](https://www.prompthub.us) behandelt Prompts wie Code: Versionen, Branches und Merge Requests.** Nach einer Änderung eröffnen Sie einen Merge Request, damit Kolleginnen und Kollegen sie vor dem Deployment prüfen. Eine API ruft den neuesten Prompt eines Branches ab oder führt ihn aus, und Evaluator-Pipelines können bei Commits und Merges laufen.',
        numberedItems: [
          'Passt zu Teams, die einen code-review-ähnlichen Ablauf für Prompts wollen',
          'Der kostenlose Tarif deckt nur öffentliche Prompts ab; private Prompts erfordern einen Bezahltarif',
          'Preise: kostenlos; Pro 12 $/Monat; Team 20 $/Nutzer/Monat',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: zuerst den aktuellen Stand prüfen',
        content: '**Die öffentliche Website von Vellum zeigt heute einen persönlichen KI-Assistenten, keine Prompt-Plattform.** Die [Preisseite](https://www.vellum.ai/pricing) listet nur Assistenten-Tarife, die [Entwicklerdokumentation](https://docs.vellum.ai) zu Prompts, Workflows und Deployments samt Release-Tags ist jedoch weiterhin online. Vellum hat außerdem [die Einstellung seiner gehosteten Personal Assistant Platform angekündigt](https://www.vellum.ai/vellum-assistant-platform-shutdown); Cloud-Daten werden am 13. Dezember 2026 gelöscht. Die Mitteilung erwähnt die Entwicklerplattform nicht.',
        numberedItems: [
          'Bestandskunden: schriftlich nach der Zukunft Ihrer Deployments fragen und Prompts exportieren',
          'Neue Projekte: zuerst die anderen Tools hier vergleichen',
          'Preise: Wir haben keinen öffentlichen Preis für die Entwicklerplattform gefunden',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: Prompt-Registry und Request-Logging',
        content: '**[PromptLayer](https://www.promptlayer.com) kombiniert eine Prompt-Registry mit Request-Logging.** Die [Registry](https://docs.promptlayer.com/features/prompt-registry/overview) hält Versionen mit Commit-Nachrichten und Diffs fest. Release-Labels wie prod oder staging bestimmen, welche Version Ihre Anwendung lädt, sodass sich ein Prompt ohne Code-Deployment ändern lässt. Wichtige Labels lassen sich mit Freigabe-Abläufen schützen.',
        numberedItems: [
          'Passt zu Teams, die Prompt-Releases und Request-Logs in einem Produkt wollen',
          'Tarif prüfen: Die Preisseite führt Deployment-Freigaben unter Enterprise auf',
          'Preise: kostenlos; Pro 49 $/Monat; Team 500 $/Monat',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: Prompt-Versionen neben dem Tracing',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts) versioniert Prompts und tract die Anwendung, die sie nutzt.** Jede gespeicherte Änderung erzeugt einen Commit, Tags verweisen auf bestimmte Commits, und mit Staging- und Production-Umgebungen lassen sich Versionen ohne Codeänderung [befördern oder zurückrollen](https://docs.langchain.com/langsmith/prompt-engineering-concepts).',
        numberedItems: [
          'Passt zu Teams, die bereits LangChain oder LangSmith-Tracing nutzen',
          'Prompt Hub und Playground sind in allen Tarifen aufgeführt',
          'Preise: Developer 0 $/Seat; Plus 39 $/Seat/Monat (Nutzung wird zusätzlich abgerechnet)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: Gateway, jetzt Prisma AIRS AI Gateway',
        content: '**Portkey ist ein Gateway, das Anfragen an viele LLM-Anbieter weiterleitet und auch Prompts versioniert.** Die [Prompt-Versionierung](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning) speichert unveränderliche Versionen, die Sie veröffentlichen und mit Labels wie production oder staging versehen. [Palo Alto Networks hat die Übernahme von Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) am 29. Mai 2026 abgeschlossen; laut Portkey-Dokumentation heißt das Produkt jetzt Prisma AIRS AI Gateway.',
        numberedItems: [
          'Passt zu Teams, die Routing und Fallbacks über mehrere Anbieter zusammen mit Prompt-Versionen brauchen',
          'Klären Sie, welche Rechtseinheit Ihren Vertrag und Support verantwortet',
          'Preise: kein öffentlicher Listenpreis gefunden; die alte Preisseite leitet zu Palo Alto Networks weiter',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: Prompt-Management als Open Source',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview) ist eine Open-Source-Plattform, die Prompts speichert, versioniert und mit Traces verknüpft.** Labels steuern Releases über Umgebungen hinweg, und die SDKs cachen Prompts clientseitig. [ClickHouse hat Langfuse übernommen](https://langfuse.com/blog/joining-clickhouse) (Januar 2026); laut Ankündigung sind keine Lizenzänderungen geplant, und Self-Hosting wird weiter unterstützt.',
        numberedItems: [
          'Passt zu Teams, die Prompt-Management auf eigener Infrastruktur betreiben wollen',
          'Auch Nicht-Entwickler können Prompts in der Web-Oberfläche bearbeiten',
          'Preise: Open Source zum Selbsthosten; Cloud-Tarife siehe Anbieterseite',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: 'Bauen oder kaufen: lohnt sich eine Eigenentwicklung?',
        content: '**Für die meisten Teams ist ein vorhandenes Tool weniger Arbeit als eine Eigenentwicklung.** Ein eigenes System braucht Prompt-Speicher, Versionierung, API, Berechtigungen, Audit-Logs und Oberfläche – und jemanden, der das pflegt. Bauen Sie nur bei Anforderungen, die kein Tool abdeckt; geht es um Datenresidenz, prüfen Sie zuerst ein selbst gehostetes Tool wie Langfuse. Verantworten wenige Entwickler alle Prompts, können Dateien in Git genügen.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content: '**Funktionsüberblick nach den Dokumentationen der Anbieter:**',
        columns: [
          'Plattform',
          'Versionierung',
          'Release-Steuerung',
          'Passt zu',
          'Listenpreis',
        ],
        rows: [
          {
            Plattform: 'PromptHub',
            Versionierung: 'Branches, Commits',
            'Release-Steuerung': 'Merge Requests',
            'Passt zu': 'Team-Review',
            Listenpreis: 'Kostenlos / 12 $ / 20 $/Nutzer',
          },
          {
            Plattform: 'PromptLayer',
            Versionierung: 'Versionen, Diffs',
            'Release-Steuerung': 'Release-Labels, Freigaben',
            'Passt zu': 'Releases plus Logs',
            Listenpreis: 'Kostenlos / 49 $ / 500 $/Monat',
          },
          {
            Plattform: 'LangSmith',
            Versionierung: 'Commits, Tags',
            'Release-Steuerung': 'Staging und Production',
            'Passt zu': 'Tracing-Nutzer',
            Listenpreis: '0 $ / 39 $/Seat/Monat',
          },
          {
            Plattform: 'Langfuse',
            Versionierung: 'Versionen',
            'Release-Steuerung': 'Labels',
            'Passt zu': 'Self-Hosting',
            Listenpreis: 'Open Source; Cloud-Tarife',
          },
          {
            Plattform: 'Portkey',
            Versionierung: 'Feste Versionen',
            'Release-Steuerung': 'Publish, Labels',
            'Passt zu': 'Multi-Anbieter-Routing',
            Listenpreis: 'Kein öffentlicher Preis',
          },
          {
            Plattform: 'Vellum',
            Versionierung: 'Laut Doku',
            'Release-Steuerung': 'Release-Tags',
            'Passt zu': 'Bestandskunden',
            Listenpreis: 'Kein öffentlicher Preis',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Die richtige Wahl für Ihr Team',
        content: '**Gehen Sie vom größten Problem aus.** Entwickler und Nicht-Entwickler sollen Änderungen prüfen: PromptHub. Live-Versionen ohne Deployment wechseln, mit Logs: PromptLayer. Sie tracen bereits mit LangSmith: dessen Prompts nutzen. Self-Hosting ist Pflicht: Langfuse. Routing und Fallbacks über Anbieter: ein Gateway wie Portkey. Zum Start reicht meist ein Tool.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          'Prompts in Tabellen oder Chatverläufen ablegen: Niemand weiß, welche Version live ist. Nutzen Sie einen zentralen, versionierten Ort.',
          'Änderungen ohne Testset ausrollen: Sammeln Sie echte Eingaben mit erwarteten Ergebnissen und prüfen Sie sie vor jedem Release.',
          'Den Live-Prompt direkt überschreiben: Mit Labels oder Umgebungen können Sie zur vorigen Version zurück.',
          'Den Anbieterstatus nicht prüfen: Mehrere Tools in diesem Markt haben Eigentümer oder Ausrichtung gewechselt. Halten Sie einen Export Ihrer Prompts bereit. [Humanloop](https://humanloop.com) etwa hat die Einstellung seiner Plattform angekündigt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Ressourcen',
        items: [
          '[Die besten Prompt Engineering Tools 2026: Nach Use Case bewertet](/de/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Die besten Prompt Optimization Tools für Teams 2026](/de/prompt-engineering/best-prompt-optimization-tools-for-teams)',
          '[Die besten Prompt Testing & Evaluation Tools 2026](/de/prompt-engineering/best-prompt-testing-evaluation-tools)',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo: Welches sollte ich wählen?](/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Manuelle vs Automatisierte Prompt Optimization 2026](/de/prompt-engineering/manual-vs-automated-prompt-optimization)',
          '[Prompt Engineering vs Fine-Tuning: Wie wähle ich?](/de/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Was ist Prompt-Management?',
            a: 'Prompt-Management heißt, Prompts außerhalb des Anwendungscodes zu speichern, jede Änderung zu versionieren, Änderungen zu prüfen und zu steuern, welche Version in der Produktion läuft.',
          },
          {
            q: 'Warum brauche ich eine Prompt-Management-Plattform?',
            a: 'Sobald mehrere Personen Prompts bearbeiten, müssen Sie wissen, wer was geändert hat, welche Version live ist und wie Sie zurückkehren. Eine Plattform liefert Verlauf und Release-Steuerung.',
          },
          {
            q: 'Welche Prompt-Management-Tools unterstützen Freigabe-Workflows?',
            a: 'PromptHub nutzt Merge Requests für Review und Freigabe. Bei PromptLayer lassen sich Release-Labels mit Freigabe-Abläufen schützen; die Preisseite führt Deployment-Freigaben im Enterprise-Tarif auf.',
          },
          {
            q: 'Wie kehre ich zu einer früheren Prompt-Version zurück?',
            a: 'Setzen Sie das Production-Label, den Tag oder die Umgebung wieder auf die frühere Version. Bei PromptLayer, LangSmith, Langfuse und Portkey kann Ihre Anwendung Prompts per Version oder Label laden.',
          },
          {
            q: 'Gibt es ein Open-Source-Tool für Prompt-Management?',
            a: 'Ja. Langfuse ist Open Source, selbst hostbar und bietet Prompt-Versionierung mit Labels.',
          },
          {
            q: 'Ist Vellum noch eine Prompt-Management-Plattform?',
            a: 'Die Entwicklerdokumentation zu Prompt-Deployments ist noch online, doch Website und Preisseite zeigen heute einen persönlichen KI-Assistenten. Fragen Sie Vellum nach dem aktuellen Angebot, bevor Sie darauf bauen.',
          },
          {
            q: 'Was ist mit Portkey passiert?',
            a: 'Palo Alto Networks hat die Übernahme von Portkey am 29. Mai 2026 abgeschlossen. Portkey tritt jetzt als Prisma AIRS AI Gateway auf.',
          },
          {
            q: 'Sollte ich stattdessen eine eigene Prompt-Datenbank bauen?',
            a: 'Nur wenn vorhandene Tools eine konkrete Anforderung nicht erfüllen. Sonst pflegen Sie Versionierung, Berechtigungen und Audit-Logs selbst.',
          },
          {
            q: 'Ist Prompt-Management dasselbe wie Prompt-Tracking für KI-Suche (AEO)?',
            a: 'Nein. Prompt-Management steuert die Prompts, die Ihre eigene Anwendung an ein Modell sendet. AEO-Tracking beobachtet, wie KI-Assistenten Fragen zu Ihrer Marke beantworten; dafür sind diese Tools nicht gebaut.',
          },
          {
            q: 'Muss ich bei Prompt-Management-Tools die DSGVO beachten?',
            a: 'Wenn Prompts oder Logs personenbezogene Daten enthalten, gilt die DSGVO; bei einem Cloud-Anbieter brauchen Sie in der Regel einen Auftragsverarbeitungsvertrag nach Art. 28. Self-Hosting kann die Datenflüsse vereinfachen, erfüllt die Pflichten aber nicht automatisch. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Sind diese Tools für den deutschen Mittelstand geeignet?',
            a: 'Das hängt von Team und Datenlage ab. Kostenlose Einstiegstarife eignen sich zum Testen; prüfen Sie vorab Datenverarbeitungsort, Vertrag und Sicherheitsnachweise des Anbieters, etwa nach BSI C5.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[PromptHub: Prompt-Versionierung](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: Preise](https://www.prompthub.us/pricing)',
          '[PromptLayer: Dokumentation zur Prompt-Registry](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: Preise](https://www.promptlayer.com/pricing)',
          '[LangSmith: Prompts verwalten](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: Preise](https://www.langchain.com/pricing)',
          '[Langfuse: Prompt-Management](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: Zusammenschluss mit ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: Übernahme von Portkey abgeschlossen](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: Dokumentation zur Prompt-Versionierung](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: Mitteilung zur Einstellung der Personal Assistant Platform](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: Entwicklerdokumentation](https://docs.vellum.ai)',
        ],
      },
    },
  },
  es: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-es.webp',
    title: 'Mejores plataformas de gestión de prompts 2026: versiona, almacena, comparte',
    seoTitle: 'Mejores herramientas de gestión de prompts 2026',
    metaDescription: 'Herramientas de gestión de prompts 2026: compara PromptHub, PromptLayer, LangSmith, Langfuse y Portkey en versiones, revisión, despliegue y precios.',
    intro: '**Las plataformas de gestión de prompts resuelven tres problemas: dónde guardar los prompts, cómo versionarlos y cómo llevarlos a producción.** PromptHub ofrece revisión al estilo Git, PromptLayer une un registro de prompts con el logging de peticiones, LangSmith vincula las versiones con el tracing y Langfuse es la opción de código abierto. Portkey ahora pertenece a Palo Alto Networks, y la web pública de Vellum hoy presenta un asistente personal. Esta guía las compara según tu flujo de trabajo. Ojo: no son herramientas de seguimiento AEO de lo que responden los asistentes de IA sobre tu marca.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'plataformas de gestión de prompts',
    aboutTopics: [
      'versionado de prompts',
      'almacenamiento de prompts',
      'colaboración en equipo',
      'despliegue',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Una plataforma de gestión de prompts almacena, versiona y publica prompts de IA para equipos. Elige PromptHub para revisar con merge requests, PromptLayer para etiquetas de publicación y logs, LangSmith si ya lo usas para tracing y Langfuse si necesitas alojarlo tú.**',
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'key-takeaways',
      },
      {
        label: '¿Qué es la gestión de prompts?',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: revisión tipo Git',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: situación actual',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: registro y logs',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: versiones y tracing',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: gateway',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: código abierto',
        anchor: 'langfuse-open-source',
      },
      {
        label: 'Construir o comprar',
        anchor: 'build-vs-buy',
      },
      {
        label: 'Tabla comparativa',
        anchor: 'comparison-table',
      },
      {
        label: 'Cómo elegir',
        anchor: 'how-to-choose',
      },
      {
        label: 'Errores comunes',
        anchor: 'common-mistakes',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: versionado al estilo Git con ramas y merge requests para revisión en equipo',
          'PromptLayer: registro de prompts con etiquetas como prod y staging, más logging de peticiones',
          'LangSmith: commits, tags y entornos de staging y producción junto al tracing',
          'Langfuse: versionado de prompts de código abierto con etiquetas; se puede autoalojar',
          'Portkey: gateway con versiones de prompts; con Palo Alto Networks pasa a llamarse Prisma AIRS AI Gateway',
          'Vellum: confirma por escrito que la plataforma para desarrolladores sigue a la venta antes de empezar un proyecto',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: '¿Qué es la gestión de prompts?',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'La gestión de prompts consiste en tratarlos como activos de producción versionados — guardados fuera del código de la aplicación, revisados antes del lanzamiento y monitorizados después — en lugar de como cadenas pegadas en el repositorio.',
          },
          {
            type: 'in-plain-terms',
            text: 'Es control de versiones para las frases que gobiernan tu producto. Sin él, nadie sabe qué redacción está en producción, quién la cambió ni qué hacía la versión anterior, y un cambio de una palabra llega a los clientes sin revisar.',
          },
        ],
        content: '**Las plataformas de gestión de prompts responden a la pregunta «¿dónde viven nuestros prompts?»** Sin una, los equipos suelen editarlos en notebooks o en el código, pierden de vista qué versión está activa y no pueden revertir con rapidez. La plataforma añade historial de versiones, revisión en equipo, publicaciones controladas (primero staging, luego producción) y, en muchos productos, registro de uso y coste.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: versionado y revisión tipo Git',
        content: '**[PromptHub](https://www.prompthub.us) trata los prompts como código: versiones, ramas y merge requests.** Tras editar un prompt abres un merge request para que tu equipo revise el cambio antes de desplegarlo. Una API obtiene o ejecuta el último prompt de una rama, y los pipelines de evaluación pueden ejecutarse en cada commit o merge.',
        numberedItems: [
          'Encaja en equipos que quieren un flujo parecido a la revisión de código',
          'El plan gratuito solo cubre prompts públicos; los privados requieren un plan de pago',
          'Precios: Gratis; Pro $12/mes; Team $20/usuario/mes',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: comprueba primero su situación',
        content: '**La web pública de Vellum presenta hoy un asistente personal de IA, no una plataforma de prompts.** Su [página de precios](https://www.vellum.ai/pricing) solo muestra planes del asistente, aunque la [documentación para desarrolladores](https://docs.vellum.ai) sobre Prompts, Workflows y Deployments, incluidas las etiquetas de versión, sigue en línea. Vellum también ha [anunciado el cierre de su Personal Assistant Platform alojada](https://www.vellum.ai/vellum-assistant-platform-shutdown), con borrado de los datos en la nube el 13 de diciembre de 2026; el aviso no menciona la plataforma para desarrolladores.',
        numberedItems: [
          'Clientes actuales: pregunta por escrito por el futuro de tus despliegues y exporta tus prompts',
          'Proyectos nuevos: compara antes las demás herramientas',
          'Precios: no encontramos un precio público de la plataforma para desarrolladores',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: registro de prompts y logging',
        content: '**[PromptLayer](https://www.promptlayer.com) combina un registro de prompts con el logging de peticiones.** El [registro](https://docs.promptlayer.com/features/prompt-registry/overview) guarda versiones con mensajes de commit y diffs. Etiquetas como prod o staging deciden qué versión carga tu aplicación, así que puedes cambiar un prompt sin desplegar código. Las etiquetas importantes se pueden proteger con flujos de aprobación.',
        numberedItems: [
          'Encaja en equipos que quieren publicaciones y logs en un solo producto',
          'Revisa el plan: la página de precios sitúa las aprobaciones de despliegue en Enterprise',
          'Precios: Gratis; Pro $49/mes; Team $500/mes',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: versiones junto al tracing',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts) versiona prompts y traza la aplicación que los usa.** Cada cambio guardado crea un commit, los tags apuntan a commits concretos y los entornos de staging y producción permiten [promover o revertir una versión](https://docs.langchain.com/langsmith/prompt-engineering-concepts) sin tocar el código.',
        numberedItems: [
          'Encaja en equipos que ya usan LangChain o el tracing de LangSmith',
          'Prompt Hub y Playground figuran en todos los planes',
          'Precios: Developer $0/seat; Plus $39/seat/mes (el uso se factura aparte)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: gateway, ahora Prisma AIRS AI Gateway',
        content: '**Portkey es un gateway que dirige peticiones a muchos proveedores de LLM y también versiona prompts.** Su [versionado de prompts](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning) guarda versiones inmutables que publicas y etiquetas como production o staging. [Palo Alto Networks completó la adquisición de Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) el 29 de mayo de 2026, y la documentación indica que ahora es Prisma AIRS AI Gateway.',
        numberedItems: [
          'Encaja en equipos que necesitan enrutado entre proveedores y fallbacks además de versiones',
          'Confirma qué entidad gestiona tu contrato y soporte',
          'Precios: sin precio público; la antigua página de precios redirige a Palo Alto Networks',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: gestión de prompts de código abierto',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview) es una plataforma de código abierto que guarda y versiona prompts y los vincula con las trazas.** Las etiquetas gestionan publicaciones entre entornos y los SDK almacenan los prompts en caché en el cliente. [ClickHouse adquirió Langfuse](https://langfuse.com/blog/joining-clickhouse) en enero de 2026; el anuncio indica que no hay cambios de licencia previstos y que el autoalojamiento sigue soportado.',
        numberedItems: [
          'Encaja en equipos que quieren gestionar prompts en su propia infraestructura',
          'Los no desarrolladores pueden editar prompts en la interfaz web',
          'Precios: código abierto para autoalojar; consulta los planes cloud en la web del proveedor',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: 'Construir o comprar',
        content: '**Para la mayoría de equipos, usar una herramienta existente da menos trabajo que construirla.** Un sistema propio necesita almacén de prompts, versionado, API, permisos, registros de auditoría e interfaz, y alguien que lo mantenga. Construye solo si tienes requisitos que ninguna herramienta cubre; si el problema es la residencia de datos, mira antes una opción autoalojada como Langfuse. Si pocos desarrolladores gestionan todos los prompts, archivos en Git pueden bastar.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content: '**Resumen de funciones según la documentación de cada proveedor:**',
        columns: [
          'Plataforma',
          'Versionado',
          'Publicación',
          'Encaja en',
          'Precio',
        ],
        rows: [
          {
            Plataforma: 'PromptHub',
            Versionado: 'Ramas, commits',
            'Publicación': 'Merge requests',
            'Encaja en': 'Revisión en equipo',
            Precio: 'Gratis / $12/mes / $20/usuario',
          },
          {
            Plataforma: 'PromptLayer',
            Versionado: 'Versiones, diffs',
            'Publicación': 'Etiquetas, aprobaciones',
            'Encaja en': 'Publicación y logs',
            Precio: 'Gratis / $49/mes / $500/mes',
          },
          {
            Plataforma: 'LangSmith',
            Versionado: 'Commits, tags',
            'Publicación': 'Staging y producción',
            'Encaja en': 'Usuarios de tracing',
            Precio: '$0 / $39/seat/mes',
          },
          {
            Plataforma: 'Langfuse',
            Versionado: 'Versiones',
            'Publicación': 'Etiquetas',
            'Encaja en': 'Autoalojamiento',
            Precio: 'Código abierto; planes cloud',
          },
          {
            Plataforma: 'Portkey',
            Versionado: 'Versiones inmutables',
            'Publicación': 'Publicar, etiquetas',
            'Encaja en': 'Varios proveedores',
            Precio: 'Sin precio público',
          },
          {
            Plataforma: 'Vellum',
            Versionado: 'Según su documentación',
            'Publicación': 'Etiquetas de versión',
            'Encaja en': 'Clientes actuales',
            Precio: 'Sin precio público',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Cómo elegir',
        content: '**Empieza por tu mayor problema.** Desarrolladores y no desarrolladores deben revisar cambios: PromptHub. Cambiar la versión activa sin desplegar, con logs: PromptLayer. Ya trazas con LangSmith: usa sus prompts. Tienes que autoalojar: Langfuse. Enrutado y fallbacks entre proveedores: un gateway como Portkey. Para empezar suele bastar una herramienta.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          'Guardar prompts en hojas de cálculo o chats: nadie sabe qué versión está activa. Usa un único lugar con versiones.',
          'Publicar cambios sin conjunto de pruebas: reúne entradas reales con resultados esperados y ejecútalas antes de cada publicación.',
          'Sobrescribir el prompt activo: usa etiquetas o entornos para poder volver a la versión anterior.',
          'No vigilar la situación del proveedor: varias herramientas han cambiado de dueño o de rumbo. Conserva una exportación de tus prompts. [Humanloop](https://humanloop.com), por ejemplo, anunció el cierre de su plataforma.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores herramientas de prompt engineering 2026: clasificadas por caso de uso](/es/prompt-engineering/best-prompt-engineering-tools-2026) — clasificación completa que incluye herramientas de gestión, testing y evaluación',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)](/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Mejores herramientas de testing y evaluación de prompts 2026](/es/prompt-engineering/best-prompt-testing-evaluation-tools) — Promptfoo vs Braintrust vs DeepEval comparados',
          '[Cómo evaluar la calidad de prompts: un framework práctico](/es/prompt-engineering/how-to-evaluate-prompt-quality) — frameworks sistemáticos para medir la calidad del output',
          '[PromptLayer vs Mirascope vs PromptPerfect (2026)](/es/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect) — tres herramientas de gestión de prompts más pequeñas comparadas',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es la gestión de prompts?',
            a: 'Es guardar los prompts fuera del código, versionar cada cambio, revisarlos y controlar qué versión se ejecuta en producción.',
          },
          {
            q: '¿Necesito una plataforma de gestión de prompts?',
            a: 'En cuanto varias personas editan prompts necesitas saber quién cambió qué, qué versión está activa y cómo volver atrás. La plataforma aporta ese historial y control.',
          },
          {
            q: '¿Qué herramientas de gestión de prompts admiten flujos de aprobación?',
            a: 'PromptHub usa merge requests para revisar y aprobar. PromptLayer permite proteger etiquetas con flujos de aprobación; su página de precios sitúa las aprobaciones de despliegue en el plan Enterprise.',
          },
          {
            q: '¿Cómo vuelvo a una versión anterior de un prompt?',
            a: 'Apunta de nuevo la etiqueta, el tag o el entorno de producción a la versión anterior. En PromptLayer, LangSmith, Langfuse y Portkey tu aplicación puede cargar prompts por versión o etiqueta.',
          },
          {
            q: '¿Hay una herramienta de gestión de prompts de código abierto?',
            a: 'Sí. Langfuse es de código abierto, se puede autoalojar e incluye versionado con etiquetas.',
          },
          {
            q: '¿Vellum sigue siendo una plataforma de gestión de prompts?',
            a: 'Su documentación sobre despliegue de prompts sigue en línea, pero la web y la página de precios presentan hoy un asistente personal de IA. Pregunta a Vellum por la oferta actual antes de depender de ella.',
          },
          {
            q: '¿Qué pasó con Portkey?',
            a: 'Palo Alto Networks completó la adquisición de Portkey el 29 de mayo de 2026. Ahora aparece como Prisma AIRS AI Gateway.',
          },
          {
            q: '¿Debería crear mi propia base de datos de prompts?',
            a: 'Solo si ninguna herramienta cumple un requisito concreto. Si no, tendrás que mantener tú el versionado, los permisos y la auditoría.',
          },
          {
            q: '¿La gestión de prompts es lo mismo que el seguimiento de prompts AEO?',
            a: 'No. La gestión de prompts controla lo que tu aplicación envía a un modelo. El seguimiento AEO observa cómo responden los asistentes de IA sobre tu marca, y estas herramientas no están pensadas para eso.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[PromptHub: versionado de prompts](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: precios](https://www.prompthub.us/pricing)',
          '[PromptLayer: documentación del registro de prompts](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: precios](https://www.promptlayer.com/pricing)',
          '[LangSmith: gestionar prompts](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: precios](https://www.langchain.com/pricing)',
          '[Langfuse: gestión de prompts](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: unión a ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: adquisición de Portkey completada](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: documentación de versionado](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: aviso de cierre de Personal Assistant Platform](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: documentación para desarrolladores](https://docs.vellum.ai)',
        ],
      },
    },
  },
  ar: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-ar.webp',
    title: 'أفضل منصات إدارة البرومبت 2026: الإصدار والتخزين والمشاركة',
    seoTitle: 'أفضل أدوات إدارة البرومبت 2026: مقارنة المنصات',
    metaDescription: 'مقارنة أدوات إدارة البرومبت 2026: ‏PromptHub وPromptLayer وLangSmith وLangfuse وPortkey من حيث الإصدارات والمراجعة والنشر والأسعار المعلنة.',
    intro: '**تحل منصات إدارة البرومبت ثلاث مشكلات: أين تُخزَّن البرومبتات، وكيف تُدار إصداراتها، وكيف تُنشر في بيئة الإنتاج.** يقدّم PromptHub مراجعة على طريقة Git، ويجمع PromptLayer بين سجل للبرومبتات وتسجيل الطلبات، ويربط LangSmith الإصدارات بالتتبّع، وLangfuse هو الخيار مفتوح المصدر. أصبح Portkey تابعاً لشركة Palo Alto Networks، وموقع Vellum العام يعرض اليوم مساعداً شخصياً.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'منصات إدارة البرومبت',
    aboutTopics: [
      'إصدار البرومبت',
      'تخزين البرومبت',
      'التعاون الجماعي',
      'النشر',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**منصة إدارة البرومبت تخزّن برومبتات الفرق وتدير إصداراتها ونشرها. اختر PromptHub للمراجعة عبر merge requests، وPromptLayer لوسوم النشر مع السجلات، وLangSmith إن كنت تستخدمه للتتبّع، وLangfuse إن احتجت إلى الاستضافة الذاتية.**',
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'key-takeaways',
      },
      {
        label: 'ما هي إدارة البرومبت؟',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: مراجعة على طريقة Git',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: الوضع الحالي',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: السجل والتتبّع',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: الإصدارات والتتبّع',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: البوابة',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: مفتوح المصدر',
        anchor: 'langfuse-open-source',
      },
      {
        label: 'البناء أم الشراء',
        anchor: 'build-vs-buy',
      },
      {
        label: 'جدول المقارنة',
        anchor: 'comparison-table',
      },
      {
        label: 'كيف تختار',
        anchor: 'how-to-choose',
      },
      {
        label: 'أخطاء شائعة',
        anchor: 'common-mistakes',
      },
      {
        label: 'مقالات ذات صلة',
        anchor: 'related-reading',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: إدارة إصدارات على طريقة Git مع فروع وطلبات دمج لمراجعة الفريق',
          'PromptLayer: سجل برومبتات بوسوم مثل prod وstaging مع تسجيل الطلبات',
          'LangSmith: ‏commits ووسوم وبيئتا staging وproduction إلى جانب التتبّع',
          'Langfuse: إدارة إصدارات مفتوحة المصدر مع وسوم، ويمكن استضافتها ذاتياً',
          'Portkey: بوابة مع إصدارات للبرومبت، وأصبح اسمه Prisma AIRS AI Gateway لدى Palo Alto Networks',
          'Vellum: احصل على تأكيد كتابي بأن منصة المطورين ما زالت متاحة قبل بدء مشروع جديد عليها',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: 'ما هي إدارة البرومبت؟',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'إدارة البرومبت تعني التعامل مع البرومبتات بوصفها أصولاً إنتاجية مُدارة بالإصدارات — تُخزَّن خارج شيفرة التطبيق، وتُراجَع قبل الإطلاق وتُراقَب بعده — لا مجرد نصوص تُلصق داخل الشيفرة.',
          },
          {
            type: 'in-plain-terms',
            text: 'إنها إدارة إصدارات للجُمل التي تُشغّل منتجك. من دونها لا يعرف أحد أي صياغة تعمل الآن، ولا من غيّرها، ولا ماذا كانت تفعل النسخة السابقة، ويصل تعديل من كلمة واحدة إلى العملاء دون مراجعة.',
          },
        ],
        content: '**تجيب منصات إدارة البرومبت عن سؤال: أين توجد برومبتاتنا؟** من دونها تعدّل الفرق البرومبتات غالباً في دفاتر العمل أو داخل الشيفرة، ولا تعرف أي إصدار يعمل حالياً، ولا تستطيع التراجع بسرعة. تضيف المنصة سجلاً للإصدارات ومراجعة جماعية ونشراً منضبطاً (staging ثم production)، وفي كثير من المنتجات تسجيلاً للاستخدام والتكلفة.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: الإصدارات والمراجعة على طريقة Git',
        content: '**يتعامل [PromptHub](https://www.prompthub.us) مع البرومبت كأنه شيفرة: إصدارات وفروع وطلبات دمج.** بعد التعديل تفتح طلب دمج ليراجعه زملاؤك قبل النشر. وتتيح واجهة API جلب أحدث برومبت من فرع أو تشغيله، ويمكن تشغيل مسارات التقييم مع كل commit أو دمج.',
        numberedItems: [
          'يناسب الفرق التي تريد مسار مراجعة يشبه مراجعة الشيفرة',
          'الخطة المجانية للبرومبتات العامة فقط، والبرومبتات الخاصة تتطلب خطة مدفوعة',
          'الأسعار: مجاني؛ Pro بـ 12 $ شهرياً؛ Team بـ 20 $ لكل مستخدم شهرياً',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: تحقّق من الوضع الحالي أولاً',
        content: '**يعرض موقع Vellum العام اليوم مساعداً شخصياً بالذكاء الاصطناعي لا منصة برومبت.** تعرض [صفحة الأسعار](https://www.vellum.ai/pricing) خطط المساعد فقط، بينما لا تزال [وثائق المطورين](https://docs.vellum.ai) الخاصة بـ Prompts وWorkflows وDeployments ووسوم الإصدار متاحة. كما [أعلنت Vellum إيقاف منصة المساعد الشخصي المستضافة](https://www.vellum.ai/vellum-assistant-platform-shutdown) مع حذف البيانات السحابية في 13 ديسمبر 2026، ولا يذكر الإعلان منصة المطورين.',
        numberedItems: [
          'العملاء الحاليون: اسألوا كتابياً عن مستقبل عمليات النشر لديكم وصدّروا البرومبتات',
          'المشاريع الجديدة: قارنوا الأدوات الأخرى أولاً',
          'الأسعار: لم نعثر على سعر معلن لمنصة المطورين',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: سجل البرومبت وتسجيل الطلبات',
        content: '**يجمع [PromptLayer](https://www.promptlayer.com) بين سجل للبرومبتات وتسجيل الطلبات.** يحفظ [السجل](https://docs.promptlayer.com/features/prompt-registry/overview) الإصدارات مع رسائل commit والفروقات. وتحدد وسوم مثل prod أو staging الإصدار الذي يحمّله تطبيقك، فيتغير البرومبت دون نشر شيفرة. ويمكن حماية الوسوم المهمة بمسارات موافقة.',
        numberedItems: [
          'يناسب الفرق التي تريد النشر والسجلات في منتج واحد',
          'راجع الخطة: تضع صفحة الأسعار موافقات النشر ضمن Enterprise',
          'الأسعار: مجاني؛ Pro بـ 49 $ شهرياً؛ Team بـ 500 $ شهرياً',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: الإصدارات إلى جانب التتبّع',
        content: '**يدير [LangSmith](https://docs.langchain.com/langsmith/manage-prompts) إصدارات البرومبت ويتتبّع التطبيق الذي يستخدمها.** كل تغيير محفوظ ينشئ commit، وتشير الوسوم إلى commits محددة، وتتيح بيئتا staging وproduction [ترقية إصدار أو التراجع عنه](https://docs.langchain.com/langsmith/prompt-engineering-concepts) دون تعديل الشيفرة.',
        numberedItems: [
          'يناسب الفرق التي تستخدم LangChain أو تتبّع LangSmith',
          'يظهر Prompt Hub وPlayground في جميع الخطط',
          'الأسعار: Developer بـ 0 $ للمقعد؛ Plus بـ 39 $ للمقعد شهرياً (ويُحتسب الاستخدام إضافياً)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: بوابة أصبحت Prisma AIRS AI Gateway',
        content: '**Portkey بوابة توجّه الطلبات إلى مزودي LLM متعددين وتدير إصدارات البرومبت أيضاً.** تحفظ [إدارة الإصدارات](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning) نسخاً ثابتة تنشرها وتضع عليها وسوماً مثل production أو staging. وقد [أتمّت Palo Alto Networks استحواذها على Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) في 29 مايو 2026، وتذكر الوثائق أن اسمه الآن Prisma AIRS AI Gateway.',
        numberedItems: [
          'يناسب الفرق التي تحتاج إلى التوجيه بين المزودين والبدائل عند الفشل مع الإصدارات',
          'تأكد من الجهة القانونية المسؤولة عن عقدك ودعمك',
          'الأسعار: لا يوجد سعر معلن؛ صفحة الأسعار القديمة تحيل إلى Palo Alto Networks',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: إدارة برومبت مفتوحة المصدر',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview) منصة مفتوحة المصدر تخزّن البرومبتات وتدير إصداراتها وتربطها بالتتبّعات.** تنظّم الوسوم النشر بين البيئات، وتخزّن حزم SDK البرومبتات مؤقتاً لدى العميل. وقد [استحوذت ClickHouse على Langfuse](https://langfuse.com/blog/joining-clickhouse) في يناير 2026، ويذكر الإعلان عدم وجود تغييرات مخططة على الترخيص واستمرار دعم الاستضافة الذاتية.',
        numberedItems: [
          'يناسب الفرق التي تريد إدارة البرومبت على بنيتها التحتية',
          'يستطيع غير المطورين تعديل البرومبتات من الواجهة',
          'الأسعار: مفتوح المصدر للاستضافة الذاتية، وخطط السحابة في موقع المزود',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: 'البناء أم الشراء',
        content: '**بالنسبة لمعظم الفرق، استخدام أداة جاهزة أقل جهداً من البناء.** يحتاج النظام الخاص إلى تخزين وإدارة إصدارات وAPI وصلاحيات وسجلات تدقيق وواجهة، ومن يصونها. ابنِ فقط إذا كان لديك متطلب لا تغطيه أي أداة، وإن كانت المسألة موقع البيانات فانظر أولاً في أداة تُستضاف ذاتياً مثل Langfuse. وإذا كان عدد قليل من المطورين يدير كل البرومبتات فقد تكفي ملفات في Git.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content: '**نظرة على الميزات وفق وثائق كل مزود:**',
        columns: [
          'المنصة',
          'الإصدارات',
          'التحكم بالنشر',
          'تناسب',
          'السعر المعلن',
        ],
        rows: [
          {
            'المنصة': 'PromptHub',
            'الإصدارات': 'فروع وcommits',
            'التحكم بالنشر': 'طلبات دمج',
            'تناسب': 'مراجعة الفريق',
            'السعر المعلن': 'مجاني / 12 $ / 20 $ للمستخدم',
          },
          {
            'المنصة': 'PromptLayer',
            'الإصدارات': 'إصدارات وفروقات',
            'التحكم بالنشر': 'وسوم وموافقات',
            'تناسب': 'النشر مع السجلات',
            'السعر المعلن': 'مجاني / 49 $ / 500 $ شهرياً',
          },
          {
            'المنصة': 'LangSmith',
            'الإصدارات': 'commits ووسوم',
            'التحكم بالنشر': 'staging وproduction',
            'تناسب': 'مستخدمو التتبّع',
            'السعر المعلن': '0 $ / 39 $ للمقعد شهرياً',
          },
          {
            'المنصة': 'Langfuse',
            'الإصدارات': 'إصدارات',
            'التحكم بالنشر': 'وسوم',
            'تناسب': 'الاستضافة الذاتية',
            'السعر المعلن': 'مفتوح المصدر؛ خطط سحابية',
          },
          {
            'المنصة': 'Portkey',
            'الإصدارات': 'إصدارات ثابتة',
            'التحكم بالنشر': 'نشر ووسوم',
            'تناسب': 'تعدد المزودين',
            'السعر المعلن': 'لا سعر معلن',
          },
          {
            'المنصة': 'Vellum',
            'الإصدارات': 'حسب وثائقها',
            'التحكم بالنشر': 'وسوم إصدار',
            'تناسب': 'العملاء الحاليون',
            'السعر المعلن': 'لا سعر معلن',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'كيف تختار',
        content: '**ابدأ من أكبر مشكلة لديك.** مراجعة التغييرات بين المطورين وغيرهم: PromptHub. تبديل الإصدار النشط دون نشر مع سجلات: PromptLayer. تستخدم تتبّع LangSmith: استخدم برومبتاته. تحتاج إلى استضافة ذاتية: Langfuse. التوجيه بين المزودين: بوابة مثل Portkey. أداة واحدة تكفي عادة للبداية.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة',
        items: [
          'حفظ البرومبتات في جداول أو محادثات: لا أحد يعرف الإصدار النشط. اجمعها في مكان واحد بإصدارات.',
          'النشر دون مجموعة اختبار: اجمع مدخلات حقيقية ونتائج متوقعة وشغّلها قبل كل نشر.',
          'الكتابة فوق البرومبت النشط: استخدم الوسوم أو البيئات لتتمكن من التراجع.',
          'إهمال متابعة المزود: تغيّر مالك عدة أدوات أو اتجاهها. احتفظ بنسخة مصدّرة من برومبتاتك. فقد أعلنت [Humanloop](https://humanloop.com) مثلاً إيقاف منصتها.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل أدوات هندسة البرومبت 2026: مصنّفة حسب حالة الاستخدام](/ar/prompt-engineering/best-prompt-engineering-tools-2026) — تصنيف شامل يشمل أدوات الإدارة والاختبار والتقييم',
          '[Braintrust مقابل PromptHub مقابل Vellum مقابل Promptfoo (2026)](/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[أفضل أدوات اختبار وتقييم البرومبت 2026](/ar/prompt-engineering/best-prompt-testing-evaluation-tools) — مقارنة Promptfoo وBraintrust وDeepEval',
          '[كيفية تقييم جودة البرومبت: إطار عملي](/ar/prompt-engineering/how-to-evaluate-prompt-quality) — أطر منهجية لقياس جودة المخرجات',
          '[PromptLayer مقابل Mirascope مقابل PromptPerfect (2026)](/ar/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect) — مقارنة بين ثلاث أدوات أصغر لإدارة البرومبت',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هي إدارة البرومبت؟',
            a: 'هي حفظ البرومبتات خارج شيفرة التطبيق، وإدارة إصدار لكل تغيير، ومراجعته، والتحكم في الإصدار العامل في الإنتاج.',
          },
          {
            q: 'لماذا أحتاج إلى منصة لإدارة البرومبت؟',
            a: 'حين يعدّل عدة أشخاص البرومبتات تحتاج إلى معرفة من غيّر ماذا، وأي إصدار يعمل، وكيف تتراجع.',
          },
          {
            q: 'ما الأدوات التي تدعم مسارات الموافقة؟',
            a: 'يستخدم PromptHub طلبات الدمج للمراجعة والموافقة. ويتيح PromptLayer حماية الوسوم بموافقات، وتضع صفحة أسعاره موافقات النشر ضمن خطة Enterprise.',
          },
          {
            q: 'كيف أعود إلى إصدار سابق من البرومبت؟',
            a: 'أعد توجيه وسم الإنتاج أو البيئة إلى الإصدار السابق. في PromptLayer وLangSmith وLangfuse وPortkey يستطيع تطبيقك تحميل البرومبت برقم الإصدار أو الوسم.',
          },
          {
            q: 'هل توجد أداة مفتوحة المصدر لإدارة البرومبت؟',
            a: 'نعم، Langfuse مفتوح المصدر ويمكن استضافته ذاتياً ويتضمن إدارة إصدارات مع وسوم.',
          },
          {
            q: 'هل ما زالت Vellum منصة لإدارة البرومبت؟',
            a: 'وثائق نشر البرومبت ما زالت متاحة، لكن الموقع وصفحة الأسعار يعرضان اليوم مساعداً شخصياً. اسأل Vellum عن العرض الحالي قبل الاعتماد عليه.',
          },
          {
            q: 'ماذا حدث لـ Portkey؟',
            a: 'أتمّت Palo Alto Networks استحواذها عليه في 29 مايو 2026، ويظهر الآن باسم Prisma AIRS AI Gateway.',
          },
          {
            q: 'هل أبني قاعدة بيانات برومبت خاصة بي؟',
            a: 'فقط إذا لم تلبِّ أي أداة متطلباً محدداً، وإلا فستصون الإصدارات والصلاحيات والتدقيق بنفسك.',
          },
          {
            q: 'هل إدارة البرومبت هي نفسها تتبّع البرومبت لأغراض AEO؟',
            a: 'لا. إدارة البرومبت تتحكم فيما يرسله تطبيقك إلى النموذج، أما تتبّع AEO فيراقب كيف تجيب المساعدات الذكية عن علامتك، وهذه الأدوات لم تُصمم لذلك.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[PromptHub: إدارة إصدارات البرومبت](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: الأسعار](https://www.prompthub.us/pricing)',
          '[PromptLayer: وثائق سجل البرومبت](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: الأسعار](https://www.promptlayer.com/pricing)',
          '[LangSmith: إدارة البرومبت](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: الأسعار](https://www.langchain.com/pricing)',
          '[Langfuse: إدارة البرومبت](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: الانضمام إلى ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: إتمام الاستحواذ على Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: وثائق إدارة الإصدارات](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: إعلان إيقاف منصة المساعد الشخصي](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: وثائق المطورين](https://docs.vellum.ai)',
        ],
      },
    },
  },
  pt: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-pt.webp',
    title: 'Melhores plataformas de gestão de prompts 2026: versione, armazene, compartilhe',
    seoTitle: 'Melhores ferramentas de gestão de prompts em 2026',
    metaDescription: 'Ferramentas de gestão de prompts 2026: compare PromptHub, PromptLayer, LangSmith, Langfuse e Portkey em versões, revisão, publicação e preços.',
    intro: '**Plataformas de gestão de prompts resolvem três problemas: onde guardar os prompts, como versioná-los e como colocá-los em produção.** O PromptHub oferece revisão no estilo Git, o PromptLayer junta um registro de prompts ao logging de requisições, o LangSmith liga versões ao tracing e o Langfuse é a opção de código aberto. O Portkey agora pertence à Palo Alto Networks, e o site público da Vellum hoje apresenta um assistente pessoal.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'plataformas de gestão de prompts',
    aboutTopics: [
      'versionamento de prompts',
      'armazenamento de prompts',
      'colaboração em equipe',
      'deploy',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Uma plataforma de gestão de prompts armazena, versiona e publica prompts de IA para equipes. Escolha o PromptHub para revisar com merge requests, o PromptLayer para rótulos de publicação e logs, o LangSmith se você já o usa para tracing e o Langfuse se precisa hospedar por conta própria.**',
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'key-takeaways',
      },
      {
        label: 'O que é gestão de prompts?',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: revisão estilo Git',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: situação atual',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: registro e logs',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: versões e tracing',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: gateway',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: código aberto',
        anchor: 'langfuse-open-source',
      },
      {
        label: 'Construir ou comprar',
        anchor: 'build-vs-buy',
      },
      {
        label: 'Tabela comparativa',
        anchor: 'comparison-table',
      },
      {
        label: 'Como escolher',
        anchor: 'how-to-choose',
      },
      {
        label: 'Erros comuns',
        anchor: 'common-mistakes',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: versionamento no estilo Git com branches e merge requests para revisão em equipe',
          'PromptLayer: registro de prompts com rótulos como prod e staging, além de logging de requisições',
          'LangSmith: commits, tags e ambientes de staging e produção junto do tracing',
          'Langfuse: versionamento de prompts de código aberto com rótulos; pode ser auto-hospedado',
          'Portkey: gateway com versões de prompts; na Palo Alto Networks passou a se chamar Prisma AIRS AI Gateway',
          'Vellum: confirme por escrito que a plataforma para desenvolvedores ainda é vendida antes de um projeto novo',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: 'O que é gestão de prompts?',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Gestão de prompts é tratá-los como ativos de produção versionados — guardados fora do código da aplicação, revisados antes do lançamento e monitorados depois — em vez de strings coladas na base de código.',
          },
          {
            type: 'in-plain-terms',
            text: 'É controle de versão para as frases que comandam o seu produto. Sem isso, ninguém sabe qual redação está no ar, quem mudou nem o que a versão anterior fazia, e uma alteração de uma palavra chega aos clientes sem revisão.',
          },
        ],
        content: '**Plataformas de gestão de prompts respondem à pergunta "onde ficam os nossos prompts?"** Sem uma, as equipes costumam editá-los em notebooks ou no código, perdem a noção de qual versão está no ar e não conseguem reverter rápido. A plataforma adiciona histórico de versões, revisão em equipe, publicações controladas (primeiro staging, depois produção) e, em muitos produtos, registro de uso e custo.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: versionamento e revisão estilo Git',
        content: '**O [PromptHub](https://www.prompthub.us) trata prompts como código: versões, branches e merge requests.** Depois de editar um prompt, você abre um merge request para a equipe revisar antes do deploy. Uma API busca ou executa o prompt mais recente de um branch, e pipelines de avaliação podem rodar em cada commit ou merge.',
        numberedItems: [
          'Indicado para equipes que querem um fluxo parecido com code review',
          'O plano gratuito cobre apenas prompts públicos; prompts privados exigem plano pago',
          'Preços: Grátis; Pro $12/mês; Team $20/usuário/mês',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: verifique primeiro a situação atual',
        content: '**O site público da Vellum hoje apresenta um assistente pessoal de IA, não uma plataforma de prompts.** A [página de preços](https://www.vellum.ai/pricing) lista só planos do assistente, mas a [documentação para desenvolvedores](https://docs.vellum.ai) sobre Prompts, Workflows e Deployments, incluindo tags de versão, continua no ar. A Vellum também [anunciou o encerramento da Personal Assistant Platform hospedada](https://www.vellum.ai/vellum-assistant-platform-shutdown), com exclusão dos dados na nuvem em 13 de dezembro de 2026; o aviso não menciona a plataforma para desenvolvedores.',
        numberedItems: [
          'Clientes atuais: pergunte por escrito sobre o futuro dos seus deployments e exporte seus prompts',
          'Projetos novos: compare antes as outras ferramentas',
          'Preços: não encontramos preço público da plataforma para desenvolvedores',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: registro de prompts e logging',
        content: '**O [PromptLayer](https://www.promptlayer.com) combina um registro de prompts com o logging de requisições.** O [registro](https://docs.promptlayer.com/features/prompt-registry/overview) guarda versões com mensagens de commit e diffs. Rótulos como prod ou staging definem qual versão sua aplicação carrega, então um prompt muda sem deploy de código. Rótulos importantes podem ser protegidos com fluxos de aprovação.',
        numberedItems: [
          'Indicado para equipes que querem publicações e logs em um só produto',
          'Confira o plano: a página de preços coloca as aprovações de deploy no Enterprise',
          'Preços: Grátis; Pro $49/mês; Team $500/mês',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: versões junto do tracing',
        content: '**O [LangSmith](https://docs.langchain.com/langsmith/manage-prompts) versiona prompts e rastreia a aplicação que os usa.** Cada alteração salva cria um commit, tags apontam para commits específicos e os ambientes de staging e produção permitem [promover ou reverter uma versão](https://docs.langchain.com/langsmith/prompt-engineering-concepts) sem mudar o código.',
        numberedItems: [
          'Indicado para equipes que já usam LangChain ou o tracing do LangSmith',
          'Prompt Hub e Playground aparecem em todos os planos',
          'Preços: Developer $0/assento; Plus $39/assento/mês (uso cobrado à parte)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: gateway, agora Prisma AIRS AI Gateway',
        content: '**O Portkey é um gateway que direciona requisições a vários provedores de LLM e também versiona prompts.** O [versionamento de prompts](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning) guarda versões imutáveis que você publica e rotula como production ou staging. A [Palo Alto Networks concluiu a aquisição do Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) em 29 de maio de 2026, e a documentação informa que ele agora é o Prisma AIRS AI Gateway.',
        numberedItems: [
          'Indicado para equipes que precisam de roteamento entre provedores e fallbacks além das versões',
          'Confirme qual entidade responde pelo seu contrato e suporte',
          'Preços: sem preço público; a antiga página de preços redireciona para a Palo Alto Networks',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: gestão de prompts de código aberto',
        content: '**O [Langfuse](https://langfuse.com/docs/prompt-management/overview) é uma plataforma de código aberto que armazena e versiona prompts e os liga aos traces.** Rótulos controlam publicações entre ambientes, e os SDKs mantêm os prompts em cache no cliente. A [ClickHouse adquiriu o Langfuse](https://langfuse.com/blog/joining-clickhouse) em janeiro de 2026; o anúncio informa que não há mudanças de licença planejadas e que a auto-hospedagem continua suportada.',
        numberedItems: [
          'Indicado para equipes que querem gerenciar prompts na própria infraestrutura',
          'Quem não é desenvolvedor pode editar prompts na interface web',
          'Preços: código aberto para auto-hospedar; veja os planos cloud no site do fornecedor',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: 'Construir ou comprar',
        content: '**Para a maioria das equipes, usar uma ferramenta pronta dá menos trabalho do que construir.** Um sistema próprio precisa de armazenamento, versionamento, API, permissões, logs de auditoria e interface, além de alguém para manter. Construa só se houver um requisito que nenhuma ferramenta atende; se a questão for residência de dados, veja antes uma opção auto-hospedada como o Langfuse. Se poucos desenvolvedores cuidam de todos os prompts, arquivos no Git podem bastar.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content: '**Visão geral dos recursos conforme a documentação de cada fornecedor:**',
        columns: [
          'Plataforma',
          'Versionamento',
          'Publicação',
          'Indicado para',
          'Preço',
        ],
        rows: [
          {
            Plataforma: 'PromptHub',
            Versionamento: 'Branches, commits',
            'Publicação': 'Merge requests',
            'Indicado para': 'Revisão em equipe',
            'Preço': 'Grátis / $12/mês / $20/usuário',
          },
          {
            Plataforma: 'PromptLayer',
            Versionamento: 'Versões, diffs',
            'Publicação': 'Rótulos, aprovações',
            'Indicado para': 'Publicação e logs',
            'Preço': 'Grátis / $49/mês / $500/mês',
          },
          {
            Plataforma: 'LangSmith',
            Versionamento: 'Commits, tags',
            'Publicação': 'Staging e produção',
            'Indicado para': 'Quem usa tracing',
            'Preço': '$0 / $39/assento/mês',
          },
          {
            Plataforma: 'Langfuse',
            Versionamento: 'Versões',
            'Publicação': 'Rótulos',
            'Indicado para': 'Auto-hospedagem',
            'Preço': 'Código aberto; planos cloud',
          },
          {
            Plataforma: 'Portkey',
            Versionamento: 'Versões imutáveis',
            'Publicação': 'Publicar, rótulos',
            'Indicado para': 'Vários provedores',
            'Preço': 'Sem preço público',
          },
          {
            Plataforma: 'Vellum',
            Versionamento: 'Segundo a documentação',
            'Publicação': 'Tags de versão',
            'Indicado para': 'Clientes atuais',
            'Preço': 'Sem preço público',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Como escolher',
        content: '**Comece pelo seu maior problema.** Desenvolvedores e não desenvolvedores precisam revisar mudanças: PromptHub. Trocar a versão ativa sem deploy, com logs: PromptLayer. Já usa o tracing do LangSmith: use os prompts dele. Precisa auto-hospedar: Langfuse. Roteamento e fallbacks entre provedores: um gateway como o Portkey. Para começar, uma ferramenta costuma bastar.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          'Guardar prompts em planilhas ou chats: ninguém sabe qual versão está no ar. Use um único lugar versionado.',
          'Publicar sem conjunto de testes: reúna entradas reais com resultados esperados e rode-as antes de cada publicação.',
          'Sobrescrever o prompt ativo: use rótulos ou ambientes para poder voltar à versão anterior.',
          'Não acompanhar o fornecedor: várias ferramentas mudaram de dono ou de rumo. Mantenha uma exportação dos seus prompts. A [Humanloop](https://humanloop.com), por exemplo, anunciou o encerramento da plataforma.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhores ferramentas de prompt engineering 2026: classificadas por caso de uso](/pt/prompt-engineering/best-prompt-engineering-tools-2026) — classificação completa que inclui ferramentas de gestão, testing e avaliação',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)](/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Melhores ferramentas de testing e avaliação de prompts 2026](/pt/prompt-engineering/best-prompt-testing-evaluation-tools) — Promptfoo vs Braintrust vs DeepEval comparados',
          '[Como avaliar a qualidade de prompts: um framework prático](/pt/prompt-engineering/how-to-evaluate-prompt-quality) — frameworks sistemáticos para medir a qualidade do output',
          '[PromptLayer vs Mirascope vs PromptPerfect (2026)](/pt/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect) — três ferramentas menores de gestão de prompts comparadas',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é gestão de prompts?',
            a: 'É guardar prompts fora do código, versionar cada alteração, revisá-la e controlar qual versão roda em produção.',
          },
          {
            q: 'Preciso de uma plataforma de gestão de prompts?',
            a: 'Quando várias pessoas editam prompts, você precisa saber quem mudou o quê, qual versão está no ar e como voltar. A plataforma oferece esse histórico e controle.',
          },
          {
            q: 'Quais ferramentas têm fluxos de aprovação?',
            a: 'O PromptHub usa merge requests para revisar e aprovar. O PromptLayer permite proteger rótulos com aprovação; a página de preços coloca as aprovações de deploy no plano Enterprise.',
          },
          {
            q: 'Como volto a uma versão anterior de um prompt?',
            a: 'Aponte o rótulo, a tag ou o ambiente de produção para a versão anterior. No PromptLayer, LangSmith, Langfuse e Portkey, a aplicação pode carregar prompts por versão ou rótulo.',
          },
          {
            q: 'Existe ferramenta de gestão de prompts de código aberto?',
            a: 'Sim. O Langfuse é de código aberto, pode ser auto-hospedado e tem versionamento com rótulos.',
          },
          {
            q: 'A Vellum ainda é uma plataforma de gestão de prompts?',
            a: 'A documentação sobre deploy de prompts continua no ar, mas o site e a página de preços hoje apresentam um assistente pessoal. Pergunte à Vellum sobre a oferta atual antes de depender dela.',
          },
          {
            q: 'O que aconteceu com o Portkey?',
            a: 'A Palo Alto Networks concluiu a aquisição em 29 de maio de 2026. O Portkey aparece agora como Prisma AIRS AI Gateway.',
          },
          {
            q: 'Devo criar meu próprio banco de prompts?',
            a: 'Só se nenhuma ferramenta atender a um requisito específico. Caso contrário, você terá de manter versões, permissões e auditoria.',
          },
          {
            q: 'Gestão de prompts é o mesmo que monitoramento de prompts para AEO?',
            a: 'Não. A gestão de prompts controla o que a sua aplicação envia a um modelo. O monitoramento AEO observa como assistentes de IA respondem sobre a sua marca, e essas ferramentas não foram feitas para isso.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[PromptHub: versionamento de prompts](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: preços](https://www.prompthub.us/pricing)',
          '[PromptLayer: documentação do registro de prompts](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: preços](https://www.promptlayer.com/pricing)',
          '[LangSmith: gerenciar prompts](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: preços](https://www.langchain.com/pricing)',
          '[Langfuse: gestão de prompts](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: entrada na ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: aquisição do Portkey concluída](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: documentação de versionamento](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: aviso de encerramento da Personal Assistant Platform](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: documentação para desenvolvedores](https://docs.vellum.ai)',
        ],
      },
    },
  },
  fr: {
    theme: 'Outils & Plateformes',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-fr.webp',
    title: 'Meilleures plateformes de gestion des prompts 2026: Versioning, stockage, partage',
    seoTitle: 'Meilleurs outils de gestion de prompts en 2026',
    metaDescription: 'Outils de gestion de prompts 2026 : comparez PromptHub, PromptLayer, LangSmith, Langfuse et Portkey sur les versions, la revue, la publication et les prix.',
    intro: '**Les plateformes de gestion de prompts résolvent trois problèmes : où stocker les prompts, comment les versionner et comment les mettre en production.** PromptHub propose une revue de type Git, PromptLayer associe un registre de prompts à la journalisation des requêtes, LangSmith relie les versions au traçage et Langfuse est l’option open source. Portkey appartient désormais à Palo Alto Networks, et le site public de Vellum présente aujourd’hui un assistant personnel.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'plateformes de gestion des prompts',
    aboutTopics: [
      'versioning des prompts',
      'stockage des prompts',
      'collaboration d\'équipe',
      'déploiement',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Une plateforme de gestion de prompts stocke, versionne et publie les prompts d’une équipe. Choisissez PromptHub pour la revue par merge request, PromptLayer pour les labels de publication et les logs, LangSmith si vous l’utilisez déjà pour le traçage, et Langfuse si vous devez auto-héberger.**',
    toc: [
      {
        label: 'Points clés',
        anchor: 'key-takeaways',
      },
      {
        label: 'Qu’est-ce que la gestion de prompts ?',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub : revue de type Git',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum : situation actuelle',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer : registre et logs',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith : versions et traçage',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey : passerelle',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse : open source',
        anchor: 'langfuse-open-source',
      },
      {
        label: 'Construire ou acheter',
        anchor: 'build-vs-buy',
      },
      {
        label: 'Tableau comparatif',
        anchor: 'comparison-table',
      },
      {
        label: 'Comment choisir',
        anchor: 'how-to-choose',
      },
      {
        label: 'Erreurs fréquentes',
        anchor: 'common-mistakes',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub : versions de type Git avec branches et merge requests pour la revue en équipe',
          'PromptLayer : registre de prompts avec labels (prod, staging) et journalisation des requêtes',
          'LangSmith : commits, tags et environnements staging/production à côté du traçage',
          'Langfuse : gestion de versions open source avec labels, auto-hébergeable',
          'Portkey : passerelle avec versions de prompts, renommée Prisma AIRS AI Gateway chez Palo Alto Networks',
          'Vellum : faites confirmer par écrit que la plateforme développeur est toujours vendue avant un nouveau projet',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: 'Qu’est-ce que la gestion de prompts ?',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'La gestion des prompts consiste à les traiter comme des artefacts de production versionnés — stockés hors du code applicatif, relus avant mise en production et surveillés ensuite — plutôt que comme des chaînes collées dans le dépôt.',
          },
          {
            type: 'in-plain-terms',
            text: 'C\'est de la gestion de versions pour les phrases qui pilotent votre produit. Sans elle, personne ne sait quelle formulation est en ligne, qui l\'a modifiée ni ce que faisait la précédente, et une retouche d\'un seul mot part chez les clients sans relecture.',
          },
        ],
        content: '**Une plateforme de gestion de prompts répond à la question « où se trouvent nos prompts ? »** Sans elle, les équipes les modifient souvent dans des notebooks ou dans le code, ne savent plus quelle version est en ligne et peinent à revenir en arrière. Elle ajoute un historique, la revue en équipe, des publications contrôlées (staging puis production) et souvent le suivi de l’usage et des coûts.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub : versions et revue de type Git',
        content: '**[PromptHub](https://www.prompthub.us) traite les prompts comme du code : versions, branches et merge requests.** Après une modification, vous ouvrez une merge request pour que l’équipe la relise avant déploiement. Une API récupère ou exécute le dernier prompt d’une branche, et des pipelines d’évaluation peuvent tourner à chaque commit ou merge.',
        numberedItems: [
          'Convient aux équipes qui veulent une revue proche de la revue de code',
          'L’offre gratuite couvre uniquement les prompts publics ; les prompts privés exigent une offre payante',
          'Tarifs : gratuit ; Pro 12 $/mois ; Team 20 $/utilisateur/mois',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum : vérifiez d’abord sa situation',
        content: '**Le site public de Vellum présente aujourd’hui un assistant personnel, pas une plateforme de prompts.** Sa [page tarifs](https://www.vellum.ai/pricing) ne liste que les offres de l’assistant, mais la [documentation développeur](https://docs.vellum.ai) sur les Prompts, Workflows et Deployments, avec les tags de version, reste en ligne. Vellum a aussi [annoncé la fermeture de sa Personal Assistant Platform hébergée](https://www.vellum.ai/vellum-assistant-platform-shutdown), les données cloud étant supprimées le 13 décembre 2026 ; l’annonce ne mentionne pas la plateforme développeur.',
        numberedItems: [
          'Clients actuels : demandez par écrit l’avenir de vos déploiements et exportez vos prompts',
          'Nouveaux projets : comparez d’abord les autres outils',
          'Tarifs : nous n’avons trouvé aucun prix public pour la plateforme développeur',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer : registre de prompts et logs',
        content: '**[PromptLayer](https://www.promptlayer.com) associe un registre de prompts à la journalisation des requêtes.** Le [registre](https://docs.promptlayer.com/features/prompt-registry/overview) conserve les versions avec messages de commit et diffs. Des labels comme prod ou staging indiquent quelle version l’application charge : un prompt peut changer sans déploiement de code. Les labels importants peuvent être protégés par une validation.',
        numberedItems: [
          'Convient aux équipes qui veulent publications et logs dans un seul produit',
          'Vérifiez l’offre : la page tarifs place les validations de déploiement dans Enterprise',
          'Tarifs : gratuit ; Pro 49 $/mois ; Team 500 $/mois',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith : les versions à côté du traçage',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts) versionne les prompts et trace l’application qui les utilise.** Chaque modification enregistrée crée un commit, des tags pointent vers des commits précis, et les environnements staging et production permettent de [promouvoir ou restaurer une version](https://docs.langchain.com/langsmith/prompt-engineering-concepts) sans changer le code.',
        numberedItems: [
          'Convient aux équipes qui utilisent déjà LangChain ou le traçage LangSmith',
          'Prompt Hub et Playground figurent dans toutes les offres',
          'Tarifs : Developer 0 $/siège ; Plus 39 $/siège/mois (usage facturé en plus)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey : passerelle, désormais Prisma AIRS AI Gateway',
        content: '**Portkey est une passerelle qui route les requêtes vers de nombreux fournisseurs de LLM et versionne aussi les prompts.** Son [versionnage](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning) conserve des versions immuables que vous publiez et étiquetez (production, staging). [Palo Alto Networks a finalisé l’acquisition de Portkey](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) le 29 mai 2026, et la documentation indique qu’il s’appelle désormais Prisma AIRS AI Gateway.',
        numberedItems: [
          'Convient aux équipes qui ont besoin de routage multi-fournisseurs et de replis en plus des versions',
          'Vérifiez quelle entité porte votre contrat et votre support',
          'Tarifs : aucun prix public trouvé ; l’ancienne page tarifs redirige vers Palo Alto Networks',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse : la gestion de prompts open source',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview) est une plateforme open source qui stocke et versionne les prompts et les relie aux traces.** Des labels gèrent les publications entre environnements, et les SDK mettent les prompts en cache côté client. [ClickHouse a racheté Langfuse](https://langfuse.com/blog/joining-clickhouse) en janvier 2026 ; l’annonce indique qu’aucun changement de licence n’est prévu et que l’auto-hébergement reste pris en charge.',
        numberedItems: [
          'Convient aux équipes qui veulent gérer les prompts sur leur propre infrastructure',
          'Les non-développeurs peuvent modifier les prompts dans l’interface web',
          'Tarifs : open source en auto-hébergement ; offres cloud sur le site de l’éditeur',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: 'Construire ou acheter',
        content: '**Pour la plupart des équipes, un outil existant demande moins de travail qu’un développement maison.** Il faut sinon un stockage, la gestion des versions, une API, des droits, des journaux d’audit et une interface, puis les maintenir. Ne construisez que pour un besoin qu’aucun outil ne couvre ; pour la résidence des données, regardez d’abord un outil auto-hébergé comme Langfuse. Si quelques développeurs gèrent tous les prompts, des fichiers dans Git peuvent suffire.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif',
        content: '**Fonctions d’après la documentation de chaque éditeur :**',
        columns: [
          'Plateforme',
          'Versions',
          'Publication',
          'Convient à',
          'Prix affiché',
        ],
        rows: [
          {
            Plateforme: 'PromptHub',
            Versions: 'Branches, commits',
            Publication: 'Merge requests',
            'Convient à': 'Revue en équipe',
            'Prix affiché': 'Gratuit / 12 $ / 20 $/utilisateur',
          },
          {
            Plateforme: 'PromptLayer',
            Versions: 'Versions, diffs',
            Publication: 'Labels, validations',
            'Convient à': 'Publication et logs',
            'Prix affiché': 'Gratuit / 49 $ / 500 $/mois',
          },
          {
            Plateforme: 'LangSmith',
            Versions: 'Commits, tags',
            Publication: 'Staging et production',
            'Convient à': 'Utilisateurs du traçage',
            'Prix affiché': '0 $ / 39 $/siège/mois',
          },
          {
            Plateforme: 'Langfuse',
            Versions: 'Versions',
            Publication: 'Labels',
            'Convient à': 'Auto-hébergement',
            'Prix affiché': 'Open source ; offres cloud',
          },
          {
            Plateforme: 'Portkey',
            Versions: 'Versions immuables',
            Publication: 'Publication, labels',
            'Convient à': 'Routage multi-fournisseurs',
            'Prix affiché': 'Pas de prix public',
          },
          {
            Plateforme: 'Vellum',
            Versions: 'Selon sa documentation',
            Publication: 'Tags de version',
            'Convient à': 'Clients actuels',
            'Prix affiché': 'Pas de prix public',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Comment choisir',
        content: '**Partez de votre principal problème.** Développeurs et non-développeurs doivent relire les changements : PromptHub. Changer la version active sans déploiement, avec des logs : PromptLayer. Vous tracez déjà avec LangSmith : utilisez ses prompts. Auto-hébergement obligatoire : Langfuse. Routage et replis entre fournisseurs : une passerelle comme Portkey. Un seul outil suffit généralement pour commencer.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes',
        items: [
          'Garder les prompts dans des tableurs ou des messageries : personne ne sait quelle version est en ligne. Centralisez-les avec des versions.',
          'Publier sans jeu de test : réunissez des entrées réelles avec les résultats attendus et exécutez-les avant chaque publication.',
          'Écraser le prompt en ligne : utilisez des labels ou des environnements pour pouvoir revenir en arrière.',
          'Ne pas suivre la situation de l’éditeur : plusieurs outils ont changé de propriétaire ou de cap. Gardez un export de vos prompts. [Humanloop](https://humanloop.com), par exemple, a annoncé l’arrêt de sa plateforme.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Meilleures outils d\'ingénierie des prompts 2026: Classées par cas d\'usage](/fr/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Meilleures outils d\'optimisation des prompts pour les équipes 2026](/fr/prompt-engineering/best-prompt-optimization-tools-for-teams)',
          '[Meilleures outils de test et évaluation des prompts 2026](/fr/prompt-engineering/best-prompt-testing-evaluation-tools)',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo: Lequel utiliser?](/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Optimisation manuelle vs automatisée des prompts 2026](/fr/prompt-engineering/manual-vs-automated-prompt-optimization)',
          '[Ingénierie des prompts vs Fine-Tuning: Comment choisir?](/fr/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qu’est-ce que la gestion de prompts ?',
            a: 'C’est stocker les prompts hors du code, versionner chaque modification, la relire et maîtriser la version exécutée en production.',
          },
          {
            q: 'Pourquoi utiliser une plateforme de gestion de prompts ?',
            a: 'Dès que plusieurs personnes modifient les prompts, il faut savoir qui a changé quoi, quelle version est en ligne et comment revenir en arrière.',
          },
          {
            q: 'Quels outils proposent des workflows de validation ?',
            a: 'PromptHub utilise des merge requests pour relire et approuver. PromptLayer permet de protéger des labels par une validation ; sa page tarifs place les validations de déploiement dans l’offre Enterprise.',
          },
          {
            q: 'Comment revenir à une version précédente d’un prompt ?',
            a: 'Repointez le label, le tag ou l’environnement de production vers l’ancienne version. Avec PromptLayer, LangSmith, Langfuse et Portkey, l’application peut charger un prompt par version ou par label.',
          },
          {
            q: 'Existe-t-il un outil open source de gestion de prompts ?',
            a: 'Oui. Langfuse est open source, auto-hébergeable et propose des versions avec labels.',
          },
          {
            q: 'Vellum est-il toujours une plateforme de gestion de prompts ?',
            a: 'Sa documentation sur le déploiement de prompts reste en ligne, mais son site et sa page tarifs présentent désormais un assistant personnel. Demandez à Vellum quelle est l’offre actuelle avant d’en dépendre.',
          },
          {
            q: 'Qu’est devenu Portkey ?',
            a: 'Palo Alto Networks a finalisé son acquisition le 29 mai 2026. Portkey apparaît désormais sous le nom Prisma AIRS AI Gateway.',
          },
          {
            q: 'Faut-il créer sa propre base de prompts ?',
            a: 'Seulement si aucun outil ne répond à un besoin précis. Sinon, vous maintiendrez vous-même versions, droits et audit.',
          },
          {
            q: 'La gestion de prompts est-elle la même chose que le suivi de prompts AEO ?',
            a: 'Non. La gestion de prompts contrôle ce que votre application envoie à un modèle. Le suivi AEO observe comment les assistants IA parlent de votre marque, ce pour quoi ces outils ne sont pas conçus.',
          },
          {
            q: 'Faut-il tenir compte du RGPD et de la CNIL ?',
            a: 'Oui si les prompts ou les logs contiennent des données personnelles : vérifiez la base légale, le contrat de sous-traitance et le lieu d’hébergement, et consultez les recommandations de la CNIL. L’auto-hébergement ne suffit pas à lui seul à assurer la conformité. Ceci n’est pas un conseil juridique.',
          },
          {
            q: 'Ces outils conviennent-ils aux PME ?',
            a: 'Cela dépend de l’équipe et des données. Les offres gratuites permettent de tester ; vérifiez d’abord l’hébergement et le contrat de l’éditeur.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[PromptHub : versionnage des prompts](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub : tarifs](https://www.prompthub.us/pricing)',
          '[PromptLayer : documentation du registre](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer : tarifs](https://www.promptlayer.com/pricing)',
          '[LangSmith : gérer les prompts](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain : tarifs](https://www.langchain.com/pricing)',
          '[Langfuse : gestion de prompts](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse : rapprochement avec ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks : acquisition de Portkey finalisée](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey : documentation du versionnage](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum : annonce de fermeture de la Personal Assistant Platform](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum : documentation développeur](https://docs.vellum.ai)',
        ],
      },
    },
  },
  ja: {
    theme: 'ツール & プラットフォーム',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-ja.webp',
    title: 'プロンプト管理プラットフォーム 2026: バージョニング、保存、共有',
    seoTitle: 'プロンプト管理ツール比較 2026: バージョン管理と公開',
    metaDescription: 'プロンプト管理ツール2026を比較。PromptHub、PromptLayer、LangSmith、Langfuse、Portkeyのバージョン管理、レビュー、公開方法、料金を整理しました。',
    intro: '**プロンプト管理プラットフォームは、プロンプトの保存場所、バージョン管理、本番への反映という3つの課題を解決します。** PromptHubはGit風のレビュー、PromptLayerはプロンプトレジストリとリクエストログ、LangSmithはバージョンとトレースの連携、Langfuseはオープンソースが特徴です。PortkeyはPalo Alto Networks傘下になり、Vellumの公開サイトは現在パーソナルアシスタントを紹介しています。',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'プロンプト管理プラットフォーム',
    aboutTopics: [
      'プロンプトのバージョニング',
      'プロンプトの保存',
      'チーム協業',
      'デプロイメント',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**プロンプト管理プラットフォームは、チームのプロンプトを保存し、バージョン管理して公開するツールです。マージリクエストでのレビューならPromptHub、公開ラベルとログならPromptLayer、トレースで利用中ならLangSmith、自社ホストが必要ならLangfuseが候補です。**',
    toc: [
      {
        label: '重要ポイント',
        anchor: 'key-takeaways',
      },
      {
        label: 'プロンプト管理とは？',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: Git風レビュー',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: 現状',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: レジストリとログ',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: バージョンとトレース',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: ゲートウェイ',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: オープンソース',
        anchor: 'langfuse-open-source',
      },
      {
        label: '自作か導入か',
        anchor: 'build-vs-buy',
      },
      {
        label: '比較表',
        anchor: 'comparison-table',
      },
      {
        label: '選び方',
        anchor: 'how-to-choose',
      },
      {
        label: 'よくある間違い',
        anchor: 'common-mistakes',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
      {
        label: 'FAQ',
        anchor: 'faq',
      },
      {
        label: 'ソース',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: ブランチとマージリクエストでチームレビューするGit風のバージョン管理',
          'PromptLayer: prodやstagingなどの公開ラベル付きレジストリとリクエストログ',
          'LangSmith: コミット、タグ、staging/production環境をトレースと併用',
          'Langfuse: ラベル付きのオープンソースプロンプト管理。自社ホストが可能',
          'Portkey: プロンプトのバージョン管理を持つゲートウェイ。Palo Alto Networks傘下でPrisma AIRS AI Gatewayに改称',
          'Vellum: 新規案件で使う前に、開発者向けプラットフォームの提供継続を書面で確認',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: 'プロンプト管理とは？',
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'プロンプト管理とは、プロンプトをコードベースに貼り付けた文字列としてではなく、バージョン管理された本番資産として扱うこと——アプリケーションコードの外に保存し、リリース前にレビューし、リリース後も監視すること——です。',
          },
          {
            type: 'in-plain-terms',
            text: 'プロダクトを動かしている文章に対するソース管理です。これがないと、どの表現が本番で動いているのか、誰が変更したのか、前のバージョンが何をしていたのかを誰も答えられません。一語の修正がレビューを経ずに顧客へ届いてしまいます。',
          },
        ],
        content: '**プロンプト管理プラットフォームは「プロンプトをどこに置くか」という問題に答えます。**ない場合、ノートブックやコード内で編集しがちで、どのバージョンが本番かわからず、すぐに戻せません。プラットフォームは、履歴、チームレビュー、段階的な公開（stagingからproductionへ）、製品によっては利用状況とコストの記録を提供します。',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: Git風のバージョン管理とレビュー',
        content: '**[PromptHub](https://www.prompthub.us)はプロンプトをコードのように扱い、バージョン、ブランチ、マージリクエストを備えます。**編集後にマージリクエストを開くと、デプロイ前に同僚がレビューできます。APIでブランチの最新プロンプトを取得・実行でき、コミットやマージ時に評価パイプラインを実行できます。',
        numberedItems: [
          'コードレビューに近い運用をしたいチーム向け',
          '無料プランは公開プロンプトのみ。非公開プロンプトは有料プランが必要',
          '料金: 無料、Pro $12/月、Team $20/ユーザー/月',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: まず現状を確認',
        content: '**Vellumの公開サイトは現在、プロンプト基盤ではなくパーソナルAIアシスタントを紹介しています。**[料金ページ](https://www.vellum.ai/pricing)はアシスタントのプランのみですが、Prompts、Workflows、Deployments（リリースタグを含む）の[開発者向けドキュメント](https://docs.vellum.ai)は公開されたままです。また、[ホスト型のPersonal Assistant Platformの終了](https://www.vellum.ai/vellum-assistant-platform-shutdown)が告知されており、クラウド上のデータは2026年12月13日に削除されます。この告知は開発者向けプラットフォームには触れていません。',
        numberedItems: [
          '既存ユーザー: 今後の提供について書面で確認し、プロンプトをエクスポート',
          '新規案件: まず他のツールを比較',
          '料金: 開発者向けプラットフォームの公開価格は見つかりませんでした',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: プロンプトレジストリとリクエストログ',
        content: '**[PromptLayer](https://www.promptlayer.com)はプロンプトレジストリとリクエストログを組み合わせた製品です。**[レジストリ](https://docs.promptlayer.com/features/prompt-registry/overview)はコミットメッセージと差分付きでバージョンを保持します。prodやstagingなどのラベルでアプリが読み込む版を指定でき、コードをデプロイせずに変更できます。重要なラベルは承認フローで保護できます。',
        numberedItems: [
          '公開管理とログを1つの製品で扱いたいチーム向け',
          '料金ページではデプロイ承認はEnterpriseに記載',
          '料金: 無料、Pro $49/月、Team $500/月',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: トレースと一体のバージョン管理',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts)はプロンプトをバージョン管理し、それを使うアプリをトレースします。**保存のたびにコミットが作られ、タグで特定の版を指し、staging/production環境でコードを変えずに[版の昇格や切り戻し](https://docs.langchain.com/langsmith/prompt-engineering-concepts)ができます。',
        numberedItems: [
          'すでにLangChainやLangSmithのトレースを使うチーム向け',
          'Prompt HubとPlaygroundは全プランに記載',
          '料金: Developer $0/席、Plus $39/席/月（利用量は別途課金）',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: ゲートウェイ（現Prisma AIRS AI Gateway）',
        content: '**Portkeyは複数のLLMプロバイダーへリクエストを振り分けるゲートウェイで、プロンプトの版管理も備えます。**[バージョン管理](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)では変更不可の版を公開し、productionやstagingなどのラベルを付けます。[Palo Alto Networksは2026年5月29日にPortkeyの買収を完了](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)し、ドキュメントでは現在の名称はPrisma AIRS AI Gatewayです。',
        numberedItems: [
          '版管理に加えて複数プロバイダーのルーティングやフォールバックが必要なチーム向け',
          '契約とサポートを担当する法人を確認してください',
          '料金: 公開価格は見つからず、旧料金ページはPalo Alto Networksへ転送されます',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: オープンソースのプロンプト管理',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview)はプロンプトを保存・版管理し、トレースと結び付けるオープンソース基盤です。**ラベルで環境ごとの公開を管理し、SDKはクライアント側でプロンプトをキャッシュします。2026年1月に[ClickHouseがLangfuseを買収](https://langfuse.com/blog/joining-clickhouse)し、ライセンス変更の予定はなく、セルフホストのサポートも継続すると発表されています。',
        numberedItems: [
          '自社インフラでプロンプトを管理したいチーム向け',
          '開発者以外もWeb画面で編集可能',
          '料金: セルフホストはオープンソース。クラウドプランは公式サイトを参照',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: '自作か導入か',
        content: '**多くのチームでは、既存ツールの導入のほうが自作より手間がかかりません。**自作には保存、版管理、API、権限、監査ログ、画面と、その保守が必要です。既存ツールで満たせない要件がある場合のみ自作を検討し、データの保管場所が課題ならまずLangfuseのようなセルフホスト型を検討してください。少数の開発者だけが管理するなら、Gitのファイルで足りることもあります。',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content: '**各社ドキュメントに基づく機能の概要です。**',
        columns: [
          'ツール',
          '版管理',
          '公開の制御',
          '向いている用途',
          '掲載価格',
        ],
        rows: [
          {
            'ツール': 'PromptHub',
            '版管理': 'ブランチ、コミット',
            '公開の制御': 'マージリクエスト',
            '向いている用途': 'チームレビュー',
            '掲載価格': '無料 / $12/月 / $20/人',
          },
          {
            'ツール': 'PromptLayer',
            '版管理': '版、差分',
            '公開の制御': '公開ラベル、承認',
            '向いている用途': '公開とログ',
            '掲載価格': '無料 / $49/月 / $500/月',
          },
          {
            'ツール': 'LangSmith',
            '版管理': 'コミット、タグ',
            '公開の制御': 'staging・production',
            '向いている用途': 'トレース利用者',
            '掲載価格': '$0 / $39/席/月',
          },
          {
            'ツール': 'Langfuse',
            '版管理': '版管理',
            '公開の制御': 'ラベル',
            '向いている用途': 'セルフホスト',
            '掲載価格': 'OSS、クラウドプランあり',
          },
          {
            'ツール': 'Portkey',
            '版管理': '変更不可の版',
            '公開の制御': '公開、ラベル',
            '向いている用途': '複数プロバイダー',
            '掲載価格': '公開価格なし',
          },
          {
            'ツール': 'Vellum',
            '版管理': '公式ドキュメント参照',
            '公開の制御': 'リリースタグ',
            '向いている用途': '既存ユーザー',
            '掲載価格': '公開価格なし',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '選び方',
        content: '**最も困っている点から決めます。**開発者と非開発者でレビューしたいならPromptHub。デプロイなしで本番の版を切り替え、ログも見たいならPromptLayer。LangSmithでトレース中ならそのプロンプト機能。セルフホスト必須ならLangfuse。プロバイダー間のルーティングが必要ならPortkeyのようなゲートウェイ。最初は1つで十分なことが多いです。',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '表計算やチャットでプロンプトを管理する：どれが本番かわからなくなります。版管理された1か所にまとめてください。',
          'テストセットなしで公開する：実際の入力と期待結果を集め、公開前に確認してください。',
          '本番プロンプトを直接上書きする：ラベルや環境を使い、前の版に戻せるようにしてください。',
          '提供元の状況を確認しない：所有者や方針が変わったツールがあります。プロンプトはエクスポートしておきましょう。たとえば[Humanloop](https://humanloop.com)はプラットフォームの終了を告知しています。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[プロンプトエンジニアリング最高のツール 2026: ユースケース別ランク](/ja/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[プロンプト最適化ツール2026（チーム向け）](/ja/prompt-engineering/best-prompt-optimization-tools-for-teams)',
          '[プロンプトテスト & 評価ツール最高 2026](/ja/prompt-engineering/best-prompt-testing-evaluation-tools)',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo: どれを選ぶ?](/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[手動 vs 自動プロンプト最適化 2026](/ja/prompt-engineering/manual-vs-automated-prompt-optimization)',
          '[プロンプトエンジニアリング vs ファインチューニング: どう選ぶ?](/ja/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'プロンプト管理とは何ですか？',
            a: 'プロンプトをコードの外に保存し、変更ごとに版を残し、レビューして、本番で動く版を制御することです。',
          },
          {
            q: 'なぜプロンプト管理プラットフォームが必要ですか？',
            a: '複数人が編集すると、誰が何を変えたか、どの版が本番か、どう戻すかを把握する必要があるためです。',
          },
          {
            q: '承認ワークフローに対応するツールはどれですか？',
            a: 'PromptHubはマージリクエストでレビューと承認を行います。PromptLayerはラベルを承認フローで保護できます（料金ページではデプロイ承認はEnterpriseに記載）。',
          },
          {
            q: '以前の版に戻すにはどうすればよいですか？',
            a: '本番用のラベル、タグ、環境を以前の版に向け直します。PromptLayer、LangSmith、Langfuse、Portkeyでは版やラベルを指定して読み込めます。',
          },
          {
            q: 'オープンソースのプロンプト管理ツールはありますか？',
            a: 'はい。Langfuseはオープンソースでセルフホストでき、ラベル付きの版管理があります。',
          },
          {
            q: 'Vellumは今もプロンプト管理プラットフォームですか？',
            a: 'プロンプトのデプロイに関するドキュメントは公開中ですが、サイトと料金ページは現在パーソナルAIアシスタントを案内しています。利用前に提供状況を確認してください。',
          },
          {
            q: 'Portkeyはどうなりましたか？',
            a: 'Palo Alto Networksが2026年5月29日に買収を完了し、現在はPrisma AIRS AI Gatewayという名称です。',
          },
          {
            q: 'プロンプトのデータベースは自作すべきですか？',
            a: '既存ツールで満たせない要件がある場合のみです。それ以外では版管理や権限、監査を自分で保守することになります。',
          },
          {
            q: 'プロンプト管理はAEOのプロンプト追跡と同じですか？',
            a: 'いいえ。プロンプト管理は自社アプリがモデルに送るプロンプトを管理します。AEOの追跡はAIアシスタントが自社ブランドについてどう答えるかを監視するもので、これらのツールの目的ではありません。',
          },
          {
            q: '日本の個人情報保護法への対応で注意することは？',
            a: 'プロンプトやログに個人情報が含まれる場合、個人情報保護法（APPI）が関係します。クラウド利用では保存場所や委託先の扱いを確認してください。セルフホストだけで法令対応が完了するわけではありません。これは法的助言ではありません。',
          },
          {
            q: '日本の中堅企業にも向いていますか？',
            a: 'チーム体制と扱うデータによります。無料プランで試し、保存場所、契約条件、セキュリティ認証を事前に確認してください。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[PromptHub: プロンプトのバージョン管理](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: 料金](https://www.prompthub.us/pricing)',
          '[PromptLayer: プロンプトレジストリのドキュメント](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: 料金](https://www.promptlayer.com/pricing)',
          '[LangSmith: プロンプト管理](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: 料金](https://www.langchain.com/pricing)',
          '[Langfuse: プロンプト管理](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: ClickHouseへの参画](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: Portkey買収完了](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: バージョン管理ドキュメント](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: Personal Assistant Platform終了のお知らせ](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: 開発者向けドキュメント](https://docs.vellum.ai)',
        ],
      },
    },
  },
  zh: {
    theme: '工具 & 平台',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-zh.webp',
    title: '提示词管理平台 2026: 版本控制、存储、协作',
    seoTitle: '提示词管理工具对比 2026：版本控制与发布流程',
    metaDescription: '2026年提示词管理工具对比：PromptHub、PromptLayer、LangSmith、Langfuse 和 Portkey 的版本控制、评审流程、发布方式与公开价格一览。',
    intro: '**提示词管理平台解决三个问题：提示词存在哪里、如何做版本控制、如何发布到生产环境。** PromptHub 提供类似 Git 的评审流程，PromptLayer 把提示词注册表与请求日志结合起来，LangSmith 将版本与链路追踪关联，Langfuse 是开源选项。Portkey 现已归属 Palo Alto Networks，Vellum 的公开网站目前展示的是个人助手。',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '提示词管理平台',
    aboutTopics: [
      '提示词版本控制',
      '提示词存储',
      '团队协作',
      '部署',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**提示词管理平台为团队存储、管理版本并发布提示词。需要合并请求评审选 PromptHub，需要发布标签加日志选 PromptLayer，已在用其追踪功能选 LangSmith，必须自托管选 Langfuse。**',
    toc: [
      {
        label: '核心要点',
        anchor: 'key-takeaways',
      },
      {
        label: '什么是提示词管理？',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub：Git 式评审',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum：现状',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer：注册表与日志',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith：版本与追踪',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey：网关',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse：开源',
        anchor: 'langfuse-open-source',
      },
      {
        label: '自建还是采购',
        anchor: 'build-vs-buy',
      },
      {
        label: '对比表',
        anchor: 'comparison-table',
      },
      {
        label: '如何选择',
        anchor: 'how-to-choose',
      },
      {
        label: '常见错误',
        anchor: 'common-mistakes',
      },
      {
        label: '相关阅读',
        anchor: 'related-reading',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub：类似 Git 的版本控制，支持分支和合并请求评审',
          'PromptLayer：带 prod、staging 等发布标签的提示词注册表和请求日志',
          'LangSmith：提交、标签和 staging/production 环境，与追踪功能结合',
          'Langfuse：开源提示词版本管理，支持标签，可自托管',
          'Portkey：带提示词版本功能的网关，归属 Palo Alto Networks 后更名为 Prisma AIRS AI Gateway',
          'Vellum：在新项目中使用前，请书面确认开发者平台仍在提供',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: '什么是提示词管理？',
        snippets: [
          {
            type: 'in-one-sentence',
            text: '提示词管理是把提示词当作有版本的生产资产来对待——存放在应用代码之外、上线前评审、上线后监控——而不是当作粘贴进代码库的字符串。',
          },
          {
            type: 'in-plain-terms',
            text: '这相当于给驱动你产品的那些句子做版本管理。没有它，没人说得清线上跑的是哪一版措辞、是谁改的、上一版又是什么样；改动一个词，就这样未经评审直接发到了客户面前。',
          },
        ],
        content: '**提示词管理平台回答的是“我们的提示词放在哪里”这个问题。**没有平台时，团队常在笔记本或代码里直接修改，说不清线上是哪一版，也无法快速回滚。平台提供版本历史、团队评审、受控发布（先 staging 后 production），许多产品还记录用量和成本。',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub：Git 式版本控制与评审',
        content: '**[PromptHub](https://www.prompthub.us) 像管理代码一样管理提示词：版本、分支和合并请求。**修改后发起合并请求，让同事在部署前评审。API 可以获取或运行某个分支上的最新提示词，评估流水线可在提交或合并时运行。',
        numberedItems: [
          '适合希望用类似代码评审流程管理提示词的团队',
          '免费版仅支持公开提示词，私有提示词需要付费版',
          '价格：免费；Pro $12/月；Team $20/用户/月',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum：先确认现状',
        content: '**Vellum 的公开网站目前展示的是个人 AI 助手，而不是提示词平台。**[价格页](https://www.vellum.ai/pricing)只列出助手套餐，但关于 Prompts、Workflows 和 Deployments（含发布标签）的[开发者文档](https://docs.vellum.ai)仍可访问。Vellum 还[宣布关闭其托管的 Personal Assistant Platform](https://www.vellum.ai/vellum-assistant-platform-shutdown)，云端数据将于2026年12月13日删除；该公告未提及开发者平台。',
        numberedItems: [
          '现有客户：书面询问部署服务的后续安排，并导出提示词',
          '新项目：先比较本文其他工具',
          '价格：未找到开发者平台的公开价格',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer：提示词注册表与请求日志',
        content: '**[PromptLayer](https://www.promptlayer.com) 将提示词注册表与请求日志结合。**[注册表](https://docs.promptlayer.com/features/prompt-registry/overview)保存带提交说明和差异对比的版本。prod、staging 等标签决定应用加载哪个版本，无需部署代码即可修改提示词。重要标签可用审批流程保护。',
        numberedItems: [
          '适合希望在一个产品里管理发布和日志的团队',
          '注意套餐：价格页将部署审批列在 Enterprise 版',
          '价格：免费；Pro $49/月；Team $500/月',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith：版本管理与追踪结合',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts) 管理提示词版本，并追踪使用它们的应用。**每次保存都会生成一个提交，标签指向特定提交，借助 staging 和 production 环境，可以不改代码就[发布或回滚版本](https://docs.langchain.com/langsmith/prompt-engineering-concepts)。',
        numberedItems: [
          '适合已经使用 LangChain 或 LangSmith 追踪的团队',
          '所有套餐都列有 Prompt Hub 和 Playground',
          '价格：Developer $0/席位；Plus $39/席位/月（用量另计）',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey：网关，现名 Prisma AIRS AI Gateway',
        content: '**Portkey 是在多个 LLM 服务商之间路由请求的网关，也支持提示词版本管理。**其[版本功能](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)保存不可修改的版本，可发布并打上 production、staging 等标签。[Palo Alto Networks 于2026年5月29日完成对 Portkey 的收购](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)，文档显示它现名 Prisma AIRS AI Gateway。',
        numberedItems: [
          '适合除版本管理外还需要多服务商路由和故障切换的团队',
          '请确认由哪个法律实体负责你的合同和支持',
          '价格：未找到公开价格；原价格页会跳转到 Palo Alto Networks',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse：开源提示词管理',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview) 是一个开源平台，存储并管理提示词版本，并与追踪记录关联。**标签用于管理各环境的发布，SDK 在客户端缓存提示词。[ClickHouse 于2026年1月收购了 Langfuse](https://langfuse.com/blog/joining-clickhouse)；公告称没有变更许可的计划，并继续支持自托管。',
        numberedItems: [
          '适合希望在自有基础设施上管理提示词的团队',
          '非开发人员可以在网页界面编辑提示词',
          '价格：开源可自托管；云端套餐见官网',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: '自建还是采购',
        content: '**对大多数团队来说，使用现有工具比自建省事。**自建需要存储、版本控制、API、权限、审计日志和界面，还要有人维护。只有现有工具无法满足某项要求时才自建；如果问题在于数据存放位置，先看看 Langfuse 这类可自托管的工具。如果只有少数开发者维护提示词，Git 里的文件可能就够了。',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content: '**以下功能概览依据各厂商自己的文档：**',
        columns: [
          '平台',
          '版本控制',
          '发布控制',
          '适合场景',
          '公开价格',
        ],
        rows: [
          {
            '平台': 'PromptHub',
            '版本控制': '分支、提交',
            '发布控制': '合并请求',
            '适合场景': '团队评审',
            '公开价格': '免费 / $12/月 / $20/用户',
          },
          {
            '平台': 'PromptLayer',
            '版本控制': '版本、差异对比',
            '发布控制': '发布标签、审批',
            '适合场景': '发布加日志',
            '公开价格': '免费 / $49/月 / $500/月',
          },
          {
            '平台': 'LangSmith',
            '版本控制': '提交、标签',
            '发布控制': 'staging 与 production',
            '适合场景': '追踪用户',
            '公开价格': '$0 / $39/席位/月',
          },
          {
            '平台': 'Langfuse',
            '版本控制': '版本管理',
            '发布控制': '标签',
            '适合场景': '自托管',
            '公开价格': '开源；另有云套餐',
          },
          {
            '平台': 'Portkey',
            '版本控制': '不可修改版本',
            '发布控制': '发布、标签',
            '适合场景': '多服务商路由',
            '公开价格': '无公开价格',
          },
          {
            '平台': 'Vellum',
            '版本控制': '见其文档',
            '发布控制': '发布标签',
            '适合场景': '现有客户',
            '公开价格': '无公开价格',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '如何选择',
        content: '**从最突出的问题入手。**需要开发和非开发人员评审修改：PromptHub。希望不部署就切换线上版本并查看日志：PromptLayer。已用 LangSmith 追踪：直接用它的提示词功能。必须自托管：Langfuse。需要跨服务商路由和故障切换：Portkey 这类网关。起步时通常一个工具就够。',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '把提示词放在表格或聊天记录里：没人知道线上是哪一版。应集中到一个有版本管理的地方。',
          '没有测试集就发布：收集真实输入和期望结果，每次发布前先运行。',
          '直接覆盖线上提示词：使用标签或环境，以便回滚到上一版。',
          '不关注供应商状态：一些工具更换了所有者或方向。请保留提示词导出文件。例如 [Humanloop](https://humanloop.com) 已宣布停用其平台。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[提示工程最佳工具 2026: 按用例排名](/zh/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[团队提示词优化最佳工具 2026](/zh/prompt-engineering/best-prompt-optimization-tools-for-teams)',
          '[提示词测试 & 评估最佳工具 2026](/zh/prompt-engineering/best-prompt-testing-evaluation-tools)',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo: 应该选择哪个?](/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[手动 vs 自动提示词优化 2026](/zh/prompt-engineering/manual-vs-automated-prompt-optimization)',
          '[提示词工程 vs 微调: 如何选择?](/zh/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '什么是提示词管理？',
            a: '就是把提示词存放在应用代码之外，为每次修改保留版本、进行评审，并控制生产环境运行哪一版。',
          },
          {
            q: '为什么需要提示词管理平台？',
            a: '一旦多人修改提示词，就需要知道谁改了什么、线上是哪一版、如何回退。',
          },
          {
            q: '哪些提示词管理工具支持审批流程？',
            a: 'PromptHub 通过合并请求进行评审和批准。PromptLayer 可用审批流程保护发布标签，其价格页将部署审批列在 Enterprise 版。',
          },
          {
            q: '如何回滚到之前的提示词版本？',
            a: '把生产标签、tag 或环境重新指向旧版本。PromptLayer、LangSmith、Langfuse 和 Portkey 都支持应用按版本或标签加载提示词。',
          },
          {
            q: '有开源的提示词管理工具吗？',
            a: '有。Langfuse 开源、可自托管，支持带标签的版本管理。',
          },
          {
            q: 'Vellum 现在还是提示词管理平台吗？',
            a: '它的提示词部署文档仍可访问，但官网和价格页目前展示的是个人 AI 助手。使用前请向 Vellum 确认。',
          },
          {
            q: 'Portkey 发生了什么？',
            a: 'Palo Alto Networks 于2026年5月29日完成收购，Portkey 现名 Prisma AIRS AI Gateway。',
          },
          {
            q: '应该自建提示词数据库吗？',
            a: '只有现有工具无法满足特定要求时才需要。否则版本、权限和审计都得自己维护。',
          },
          {
            q: '提示词管理和 AEO 提示词追踪是一回事吗？',
            a: '不是。提示词管理控制你的应用发给模型的内容；AEO 追踪是监测 AI 助手如何回答与你品牌有关的问题，这些工具并非为此设计。',
          },
          {
            q: '中国企业使用这些工具要注意哪些法规？',
            a: '如果提示词或日志包含个人信息或重要数据，应评估《数据安全法》《个人信息保护法》以及数据出境要求。自托管本身并不等于合规。本文不构成法律意见。',
          },
          {
            q: '这些平台适合亚太企业吗？',
            a: '取决于团队规模和数据类型。可先用免费版试用，并事先确认数据存放位置、合同条款和所在地的合规要求。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[PromptHub：提示词版本管理](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub：价格](https://www.prompthub.us/pricing)',
          '[PromptLayer：提示词注册表文档](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer：价格](https://www.promptlayer.com/pricing)',
          '[LangSmith：管理提示词](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain：价格](https://www.langchain.com/pricing)',
          '[Langfuse：提示词管理](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse：加入 ClickHouse](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks：完成对 Portkey 的收购](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey：版本管理文档](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum：Personal Assistant Platform 关闭公告](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum：开发者文档](https://docs.vellum.ai)',
        ],
      },
    },
  },
  ko: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/best-prompt-management-platforms-overview-hero-ko.webp',
    title: '2026년 최고의 프롬프트 관리 플랫폼: 버전 관리, 저장, 공유',
    seoTitle: '2026년 최고의 프롬프트 관리 플랫폼: 저장 및 버전 관리',
    metaDescription: '2026년 프롬프트 관리 도구 비교: PromptHub, PromptLayer, LangSmith, Langfuse, Portkey의 버전 관리, 검토, 배포 방식과 공개 가격을 정리했습니다.',
    intro: '**프롬프트 관리 플랫폼은 프롬프트를 어디에 저장하고, 어떻게 버전을 관리하며, 어떻게 프로덕션에 반영할지를 해결합니다.** PromptHub는 Git 방식의 검토를, PromptLayer는 프롬프트 레지스트리와 요청 로깅을, LangSmith는 버전과 트레이싱의 연결을 제공하며 Langfuse는 오픈 소스 선택지입니다. Portkey는 이제 Palo Alto Networks 소속이고, Vellum의 공개 웹사이트는 현재 개인 비서 제품을 소개합니다.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '프롬프트 관리 플랫폼',
    aboutTopics: [
      '프롬프트 버전 관리',
      '프롬프트 저장소',
      '팀 협업',
      '배포',
    ],
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**프롬프트 관리 플랫폼은 팀의 프롬프트를 저장하고 버전을 관리하며 배포하는 도구입니다. 머지 리퀘스트 검토는 PromptHub, 릴리스 라벨과 로그는 PromptLayer, 이미 트레이싱에 쓰고 있다면 LangSmith, 자체 호스팅이 필요하면 Langfuse를 선택하십시오.**',
    toc: [
      {
        label: '핵심 내용',
        anchor: 'key-takeaways',
      },
      {
        label: '프롬프트 관리란?',
        anchor: 'what-is-prompt-management',
      },
      {
        label: 'PromptHub: Git 방식 검토',
        anchor: 'prompthub-git-like-versioning',
      },
      {
        label: 'Vellum: 현재 상황',
        anchor: 'vellum-production-deployment',
      },
      {
        label: 'PromptLayer: 레지스트리와 로그',
        anchor: 'promptlayer-request-logging',
      },
      {
        label: 'LangSmith: 버전과 트레이싱',
        anchor: 'langsmith-team-observability',
      },
      {
        label: 'Portkey: 게이트웨이',
        anchor: 'portkey-llm-gateway',
      },
      {
        label: 'Langfuse: 오픈 소스',
        anchor: 'langfuse-open-source',
      },
      {
        label: '직접 구축 vs 구매',
        anchor: 'build-vs-buy',
      },
      {
        label: '비교표',
        anchor: 'comparison-table',
      },
      {
        label: '선택 방법',
        anchor: 'how-to-choose',
      },
      {
        label: '흔한 실수',
        anchor: 'common-mistakes',
      },
      {
        label: '관련 읽을거리',
        anchor: 'related-reading',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptHub',
          url: 'https://www.prompthub.us',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PromptLayer',
          url: 'https://www.promptlayer.com',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'LangSmith',
          url: 'https://www.langchain.com/langsmith',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Langfuse',
          url: 'https://langfuse.com',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Portkey (Prisma AIRS AI Gateway)',
          url: 'https://portkey.ai',
        },
      ],
    },
    sections: {
      keyTakeaways: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'PromptHub: 브랜치와 머지 리퀘스트로 팀 검토를 하는 Git 방식 버전 관리',
          'PromptLayer: prod, staging 같은 릴리스 라벨을 갖춘 프롬프트 레지스트리와 요청 로깅',
          'LangSmith: 커밋, 태그, staging/production 환경을 트레이싱과 함께 제공',
          'Langfuse: 라벨을 지원하는 오픈 소스 프롬프트 버전 관리, 자체 호스팅 가능',
          'Portkey: 프롬프트 버전 기능이 있는 게이트웨이. Palo Alto Networks 인수 후 Prisma AIRS AI Gateway로 변경',
          'Vellum: 새 프로젝트에 쓰기 전에 개발자 플랫폼이 계속 제공되는지 서면으로 확인하십시오',
        ],
      },
      whatIsPromptManagement: {
        id: 'what-is-prompt-management',
        title: '프롬프트 관리란?',
        snippets: [
          {
            type: 'in-one-sentence',
            text: '프롬프트 관리란 프롬프트를 코드베이스에 붙여 넣은 문자열이 아니라 버전이 관리되는 운영 자산으로 다루는 것입니다. 애플리케이션 코드 바깥에 저장하고, 배포 전에 검토하며, 배포 후에는 모니터링합니다.',
          },
          {
            type: 'in-plain-terms',
            text: '제품을 움직이는 문장에 대한 형상 관리입니다. 이것이 없으면 지금 어떤 표현이 운영 중인지, 누가 바꿨는지, 이전 버전은 무엇을 했는지 아무도 답할 수 없고, 단어 하나를 고친 변경이 검토 없이 그대로 고객에게 나갑니다.',
          },
        ],
        content: '**프롬프트 관리 플랫폼은 "우리 프롬프트는 어디에 있는가"라는 질문에 답합니다.** 플랫폼이 없으면 팀은 노트북이나 코드에서 프롬프트를 고치다가 어떤 버전이 운영 중인지 모르게 되고 빠르게 되돌리기 어렵습니다. 플랫폼은 버전 이력, 팀 검토, 단계적 배포(staging 후 production)를 제공하며, 많은 제품이 사용량과 비용도 기록합니다.',
      },
      prompthub: {
        id: 'prompthub-git-like-versioning',
        title: 'PromptHub: Git 방식 버전 관리와 검토',
        content: '**[PromptHub](https://www.prompthub.us)는 프롬프트를 코드처럼 다룹니다. 버전, 브랜치, 머지 리퀘스트를 지원합니다.** 수정 후 머지 리퀘스트를 열면 배포 전에 동료가 검토할 수 있습니다. API로 브랜치의 최신 프롬프트를 가져오거나 실행할 수 있고, 커밋이나 머지 때 평가 파이프라인을 실행할 수 있습니다.',
        numberedItems: [
          '코드 리뷰와 비슷한 흐름을 원하는 팀에 적합합니다',
          '무료 플랜은 공개 프롬프트만 지원하며 비공개 프롬프트는 유료 플랜이 필요합니다',
          '가격: 무료, Pro $12/월, Team $20/사용자/월',
        ],
      },
      vellum: {
        id: 'vellum-production-deployment',
        title: 'Vellum: 먼저 현재 상황을 확인하십시오',
        content: '**Vellum의 공개 웹사이트는 현재 프롬프트 플랫폼이 아니라 개인 AI 비서를 소개합니다.** [가격 페이지](https://www.vellum.ai/pricing)에는 비서 요금제만 있지만, 릴리스 태그를 포함한 Prompts, Workflows, Deployments [개발자 문서](https://docs.vellum.ai)는 여전히 공개되어 있습니다. 또한 Vellum은 [호스팅형 Personal Assistant Platform 종료를 발표](https://www.vellum.ai/vellum-assistant-platform-shutdown)했으며 클라우드 데이터는 2026년 12월 13일에 삭제됩니다. 이 공지에는 개발자 플랫폼에 대한 언급이 없습니다.',
        numberedItems: [
          '기존 고객: 배포 서비스의 향후 계획을 서면으로 문의하고 프롬프트를 내보내 두십시오',
          '신규 프로젝트: 다른 도구를 먼저 비교하십시오',
          '가격: 개발자 플랫폼의 공개 가격은 찾지 못했습니다',
        ],
      },
      promptlayer: {
        id: 'promptlayer-request-logging',
        title: 'PromptLayer: 프롬프트 레지스트리와 요청 로깅',
        content: '**[PromptLayer](https://www.promptlayer.com)는 프롬프트 레지스트리와 요청 로깅을 결합한 제품입니다.** [레지스트리](https://docs.promptlayer.com/features/prompt-registry/overview)는 커밋 메시지와 diff가 있는 버전을 보관합니다. prod, staging 같은 라벨이 애플리케이션이 불러올 버전을 정하므로 코드 배포 없이 프롬프트를 바꿀 수 있습니다. 중요한 라벨은 승인 절차로 보호할 수 있습니다.',
        numberedItems: [
          '배포 관리와 로그를 한 제품에서 원하는 팀에 적합합니다',
          '요금제를 확인하십시오. 가격 페이지는 배포 승인을 Enterprise에 표시합니다',
          '가격: 무료, Pro $49/월, Team $500/월',
        ],
      },
      langsmith: {
        id: 'langsmith-team-observability',
        title: 'LangSmith: 트레이싱과 함께하는 버전 관리',
        content: '**[LangSmith](https://docs.langchain.com/langsmith/manage-prompts)는 프롬프트 버전을 관리하고 이를 사용하는 애플리케이션을 트레이싱합니다.** 저장할 때마다 커밋이 생성되고, 태그가 특정 커밋을 가리키며, staging과 production 환경으로 코드 변경 없이 [버전을 승격하거나 되돌릴](https://docs.langchain.com/langsmith/prompt-engineering-concepts) 수 있습니다.',
        numberedItems: [
          '이미 LangChain이나 LangSmith 트레이싱을 쓰는 팀에 적합합니다',
          'Prompt Hub와 Playground는 모든 요금제에 포함되어 있습니다',
          '가격: Developer $0/좌석, Plus $39/좌석/월(사용량 별도 청구)',
        ],
      },
      portkey: {
        id: 'portkey-llm-gateway',
        title: 'Portkey: 게이트웨이, 현재 Prisma AIRS AI Gateway',
        content: '**Portkey는 여러 LLM 제공업체로 요청을 라우팅하는 게이트웨이이며 프롬프트 버전 관리도 지원합니다.** [버전 관리](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)는 변경 불가능한 버전을 게시하고 production, staging 같은 라벨을 붙입니다. [Palo Alto Networks는 2026년 5월 29일 Portkey 인수를 완료](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)했으며, 문서에 따르면 현재 이름은 Prisma AIRS AI Gateway입니다.',
        numberedItems: [
          '버전 관리와 함께 다중 제공업체 라우팅과 폴백이 필요한 팀에 적합합니다',
          '계약과 지원을 담당하는 법인을 확인하십시오',
          '가격: 공개 가격을 찾지 못했으며 기존 가격 페이지는 Palo Alto Networks로 이동합니다',
        ],
      },
      langfuse: {
        id: 'langfuse-open-source',
        title: 'Langfuse: 오픈 소스 프롬프트 관리',
        content: '**[Langfuse](https://langfuse.com/docs/prompt-management/overview)는 프롬프트를 저장하고 버전을 관리하며 트레이스와 연결하는 오픈 소스 플랫폼입니다.** 라벨로 환경별 배포를 관리하고 SDK가 클라이언트 측에서 프롬프트를 캐시합니다. 2026년 1월 [ClickHouse가 Langfuse를 인수](https://langfuse.com/blog/joining-clickhouse)했으며, 발표에 따르면 라이선스 변경 계획은 없고 자체 호스팅도 계속 지원합니다.',
        numberedItems: [
          '자체 인프라에서 프롬프트를 관리하려는 팀에 적합합니다',
          '개발자가 아니어도 웹 화면에서 수정할 수 있습니다',
          '가격: 자체 호스팅은 오픈 소스이며 클라우드 요금제는 공식 사이트를 참고하십시오',
        ],
      },
      buildVsBuy: {
        id: 'build-vs-buy',
        title: '직접 구축 vs 구매',
        content: '**대부분의 팀은 기존 도구를 쓰는 편이 직접 만드는 것보다 일이 적습니다.** 직접 구축하려면 저장소, 버전 관리, API, 권한, 감사 로그, 화면이 필요하고 계속 유지보수해야 합니다. 기존 도구가 충족하지 못하는 요구가 있을 때만 구축하십시오. 데이터 보관 위치가 문제라면 Langfuse 같은 자체 호스팅 도구를 먼저 검토하십시오. 소수의 개발자만 관리한다면 Git 파일로도 충분할 수 있습니다.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교표',
        content: '**각 업체 문서를 기준으로 한 기능 요약입니다.**',
        columns: [
          '플랫폼',
          '버전 관리',
          '배포 제어',
          '적합한 용도',
          '공개 가격',
        ],
        rows: [
          {
            '플랫폼': 'PromptHub',
            '버전 관리': '브랜치, 커밋',
            '배포 제어': '머지 리퀘스트',
            '적합한 용도': '팀 검토',
            '공개 가격': '무료 / $12/월 / $20/사용자',
          },
          {
            '플랫폼': 'PromptLayer',
            '버전 관리': '버전, diff',
            '배포 제어': '릴리스 라벨, 승인',
            '적합한 용도': '배포와 로그',
            '공개 가격': '무료 / $49/월 / $500/월',
          },
          {
            '플랫폼': 'LangSmith',
            '버전 관리': '커밋, 태그',
            '배포 제어': 'staging·production',
            '적합한 용도': '트레이싱 사용자',
            '공개 가격': '$0 / $39/좌석/월',
          },
          {
            '플랫폼': 'Langfuse',
            '버전 관리': '버전',
            '배포 제어': '라벨',
            '적합한 용도': '자체 호스팅',
            '공개 가격': '오픈 소스, 클라우드 요금제',
          },
          {
            '플랫폼': 'Portkey',
            '버전 관리': '불변 버전',
            '배포 제어': '게시, 라벨',
            '적합한 용도': '다중 제공업체',
            '공개 가격': '공개 가격 없음',
          },
          {
            '플랫폼': 'Vellum',
            '버전 관리': '공식 문서 참고',
            '배포 제어': '릴리스 태그',
            '적합한 용도': '기존 고객',
            '공개 가격': '공개 가격 없음',
          },
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '선택 방법',
        content: '**가장 큰 문제부터 보십시오.** 개발자와 비개발자가 함께 검토해야 하면 PromptHub, 배포 없이 운영 버전을 바꾸고 로그를 보려면 PromptLayer, 이미 LangSmith로 트레이싱 중이면 그 프롬프트 기능, 자체 호스팅이 필수면 Langfuse, 제공업체 간 라우팅이 필요하면 Portkey 같은 게이트웨이가 맞습니다. 처음에는 대개 하나로 충분합니다.',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '스프레드시트나 채팅에 프롬프트 보관: 어떤 버전이 운영 중인지 알 수 없습니다. 버전이 관리되는 한 곳에 모으십시오.',
          '테스트 세트 없이 배포: 실제 입력과 기대 결과를 모아 배포 전에 실행하십시오.',
          '운영 프롬프트를 바로 덮어쓰기: 라벨이나 환경을 사용해 이전 버전으로 되돌릴 수 있게 하십시오.',
          '업체 상황을 확인하지 않기: 소유주나 방향이 바뀐 도구가 있습니다. 프롬프트를 내보내 두십시오. 예를 들어 [Humanloop](https://humanloop.com)는 플랫폼 종료를 발표했습니다.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[2026년 최고의 프롬프트 엔지니어링 도구: 사용 사례별 순위](/ko/prompt-engineering/best-prompt-engineering-tools-2026) — 관리, 테스트 및 평가 도구를 포함한 전체 순위',
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)](/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[2026년 최고의 프롬프트 테스트 및 평가 도구](/ko/prompt-engineering/best-prompt-testing-evaluation-tools) — Promptfoo vs Braintrust vs DeepEval 비교',
          '[프롬프트 품질 평가 방법: 실용적인 프레임워크](/ko/prompt-engineering/how-to-evaluate-prompt-quality) — 출력 품질을 측정하기 위한 체계적인 프레임워크',
          '[PromptLayer vs Mirascope vs PromptPerfect (2026)](/ko/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect) — 세 가지 소규모 프롬프트 관리 도구 비교',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '프롬프트 관리란 무엇입니까?',
            a: '프롬프트를 애플리케이션 코드 밖에 저장하고, 변경마다 버전을 남기고 검토하며, 프로덕션에서 실행되는 버전을 통제하는 것입니다.',
          },
          {
            q: '프롬프트 관리 플랫폼이 왜 필요합니까?',
            a: '여러 사람이 프롬프트를 수정하면 누가 무엇을 바꿨는지, 어떤 버전이 운영 중인지, 어떻게 되돌리는지 알아야 하기 때문입니다.',
          },
          {
            q: '승인 워크플로를 지원하는 도구는 무엇입니까?',
            a: 'PromptHub는 머지 리퀘스트로 검토와 승인을 합니다. PromptLayer는 릴리스 라벨을 승인 절차로 보호할 수 있으며, 가격 페이지는 배포 승인을 Enterprise 요금제에 표시합니다.',
          },
          {
            q: '이전 프롬프트 버전으로 어떻게 되돌립니까?',
            a: '프로덕션 라벨, 태그 또는 환경을 이전 버전으로 다시 지정합니다. PromptLayer, LangSmith, Langfuse, Portkey는 버전이나 라벨로 프롬프트를 불러올 수 있습니다.',
          },
          {
            q: '오픈 소스 프롬프트 관리 도구가 있습니까?',
            a: '있습니다. Langfuse는 오픈 소스이며 자체 호스팅이 가능하고 라벨이 있는 버전 관리를 제공합니다.',
          },
          {
            q: 'Vellum은 아직 프롬프트 관리 플랫폼입니까?',
            a: '프롬프트 배포 문서는 여전히 공개되어 있지만 웹사이트와 가격 페이지는 현재 개인 AI 비서를 소개합니다. 사용 전에 Vellum에 확인하십시오.',
          },
          {
            q: 'Portkey에는 어떤 변화가 있었습니까?',
            a: 'Palo Alto Networks가 2026년 5월 29일 인수를 완료했으며 현재 Prisma AIRS AI Gateway라는 이름을 씁니다.',
          },
          {
            q: '프롬프트 데이터베이스를 직접 만들어야 합니까?',
            a: '기존 도구가 특정 요구를 충족하지 못할 때만입니다. 그렇지 않으면 버전, 권한, 감사 기능을 직접 유지해야 합니다.',
          },
          {
            q: '프롬프트 관리와 AEO 프롬프트 추적은 같은 것입니까?',
            a: '아닙니다. 프롬프트 관리는 자사 애플리케이션이 모델에 보내는 프롬프트를 다룹니다. AEO 추적은 AI 비서가 브랜드에 대해 어떻게 답하는지 살피는 것으로, 이 도구들의 목적이 아닙니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[PromptHub: 프롬프트 버전 관리](https://prompthub.us/features/prompt-versioning)',
          '[PromptHub: 가격](https://www.prompthub.us/pricing)',
          '[PromptLayer: 프롬프트 레지스트리 문서](https://docs.promptlayer.com/features/prompt-registry/overview)',
          '[PromptLayer: 가격](https://www.promptlayer.com/pricing)',
          '[LangSmith: 프롬프트 관리](https://docs.langchain.com/langsmith/manage-prompts)',
          '[LangChain: 가격](https://www.langchain.com/pricing)',
          '[Langfuse: 프롬프트 관리](https://langfuse.com/docs/prompt-management/overview)',
          '[Langfuse: ClickHouse 합류](https://langfuse.com/blog/joining-clickhouse)',
          '[Palo Alto Networks: Portkey 인수 완료](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)',
          '[Portkey: 버전 관리 문서](https://portkey.ai/docs/product/prompt-engineering-studio/prompt-versioning)',
          '[Vellum: Personal Assistant Platform 종료 공지](https://www.vellum.ai/vellum-assistant-platform-shutdown)',
          '[Vellum: 개발자 문서](https://docs.vellum.ai)',
        ],
      },
    },
  },
}
