// LibreDB Studio Review: Open-Source SQL Editor With an Optional Local AI Agent
// Slug: libredb-studio-review
// Companion to: tabby-review, continue-dev-review, cline-review, aider-review, local-llm-code-development-compared
// Sources: the official website libredb.org (home, security model, privacy policy, platform page) and the public GitHub repository
// libredb/libredb-studio (README, Releases, docs/AGENT_DATA_FLOW.md, AGENT_GUIDE.md, llms/README.md, STORAGE.md), all checked 2026-12-22 — no hands-on use.
// Last upstream update 2026-12-22 (latest commit; release 2.5.0 on 2026-12-20; 1.0.0 on 2026-10-17) => no stale warning (owner rule 2026-10-16).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-en.webp',
    title: 'LibreDB Studio Review: Open-Source SQL Editor With an Optional Local AI Agent',
    seoTitle: 'LibreDB Studio Review: SQL Editor With a Local AI Agent',
    intro:
      'LibreDB Studio is an MIT-licensed database editor at [libredb.org](https://libredb.org) that runs in the browser and is deployed next to your data with Docker, npx or a package manager. The project lists 41 database engines behind one interface and adds an optional AI layer that can use a local Ollama model instead of a cloud API. This review reflects the website, its security page, the public GitHub repository and its documentation, as read on 22 December 2026 (version 2.5.0); PromptQuorum did not test the software hands-on.',
    metaDescription:
      'LibreDB Studio review: free, MIT-licensed browser SQL editor listing 41 database engines, with an optional AI agent for local Ollama. Setup, limits.',
    twitterDescription:
      'LibreDB Studio review: an open-source browser SQL editor that lists 41 database engines, with an optional AI agent that can use a local Ollama model. What the sources confirm and what stays untested.',
    audience:
      'Developers and data teams who want one self-hosted SQL editor for many databases and are weighing whether its AI features can stay on local models.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreDB Studio review',
    targetKeywords: [
      'libredb studio review',
      'libredb studio',
      'open source sql editor',
      'self-hosted database editor',
      'database ide ollama',
      'ai sql assistant local llm',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio is a free, self-hosted SQL editor that, by its own description, connects to 41 database engines from one browser tab and can send AI questions to a local Ollama model.** The AI stays off until you configure a model.',
    quickAnswerTop: {
      en: {
        question: 'Can LibreDB Studio use a local LLM for its AI features?',
        answer:
          'Yes, according to its README and security page: you can point it at Ollama, LM Studio or any OpenAI-compatible endpoint, and with no model configured the AI is switched off. The project also lists 51 models it measured for Agent mode, all but one as Ollama tags; PromptQuorum did not test any of them.',
        bullets: [
          'Studio itself is MIT-licensed and free; a separate Platform layer for access governance is paid beyond 4 seats.',
          'Setup is one command (Docker or npx); only Linux has a double-click desktop build.',
          'Hosted models such as Gemini or OpenAI see your query and schema, and in Agent mode up to 200 rows per read.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is LibreDB Studio?', anchor: 'what-is-libredb' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Pricing and License', anchor: 'plans-and-pricing' },
      { label: 'Features and AI', anchor: 'key-features' },
      { label: 'Privacy and Data Flow', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio is an open-source SQL editor that runs in the browser next to your databases and offers an AI assistant and agent that can use a local model.',
          },
          {
            type: 'plain-terms',
            text: 'You start it with one command, open it in a browser, add connections to your databases and write queries; if you also connect a model such as one served by Ollama, it can explain plans and draft SQL.',
          },
        ],
        items: [
          'Reach: one interface for 41 engines by the website\'s count (the README\'s provider list now names 44), from PostgreSQL, MySQL and SQLite to MongoDB, Redis, ClickHouse and Kubernetes.',
          'Agent: the read-only database agent runs only on engines that allow it; the website lists seven, and the 1.3.0 release notes add thirteen more, including Kafka, Prometheus and Trino.',
          'Version: 2.5.0 was released on 20 December 2026 (1.0.0 on 17 October 2026), and the repository last received a commit on 22 December 2026.',
          'Operator: the website\'s privacy policy names Sekoya Grup Bilisim ve Teknoloji Ltd. Sti., registered in Türkiye.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the official website, its security page, the public GitHub repository and its documentation, read on 22 December 2026. It involved no hands-on use, benchmarking or security testing.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'What Is LibreDB Studio?',
        content: [
          '**According to its website, LibreDB Studio is "the database editor that deploys next to your data": a web application you run as a container, a Helm chart or an npm package instead of installing a client on every laptop.** You open it in a browser, including on a phone or tablet, and work with tables, queries and schemas through a Monaco-based SQL editor, the same editor core as VS Code.',
          'It is primarily a database tool, not an AI product. The AI features are an optional layer: a model-backed assistant that explains execution plans and profiles tables, and an agent that drafts read-only queries and writes a cited report. They accept Gemini, OpenAI, Ollama or any OpenAI-compatible endpoint. This review covers only the free, MIT-licensed LibreDB Studio, not the separate LibreDB Platform.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Most platforms need one terminal command, and only Linux offers a double-click desktop app.** On first start the admin password is printed to the log, and a browser reached at anything other than localhost or HTTPS needs `AUTH_COOKIE_SECURE=false` or login fails silently, according to the README.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'Any OS (Docker)',
            'Where to get it': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'Platform': 'Any OS (Node.js 24+)',
            'Where to get it': '`npx @libredb/studio`',
          },
          {
            'Platform': 'macOS',
            'Where to get it': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'Platform': 'Windows',
            'Where to get it': '`winget install LibreDB.Studio` (zip with private Node.js)',
          },
          {
            'Platform': 'Linux desktop',
            'Where to get it': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            'Platform': 'VS Code extension',
            'Where to get it': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'Platform': 'Source code',
            'Where to get it': '[libredb/libredb-studio on GitHub](https://github.com/libredb/libredb-studio) (MIT)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[libredb.org](https://libredb.org) (documentation, security model and live demo)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (policy dated 19 October 2026)',
          },
        ],
        note: 'Version reviewed: 2.5.0, released on 20 December 2026; the repository last received a commit on 22 December 2026 (1.0.0 was released on 17 October 2026). A terminal is required except for the Linux desktop app, and Docker or Node.js 24+ must be available for the first two rows. The README also lists Helm, Snap, deb and rpm packages, an OpenShift operator and one-click deploys, which were not tested. Before upgrading from 1.x, read the release notes: 2.0.0 asks for a backup of server storage because 1.3.0 cannot read credentials saved by 2.x, and a connection with no TLS mode is now opened with certificate verification (`verify-full`) where the engine offers it; the 2.4.0 notes add steps for OIDC installs. The website says security fixes ship only for the latest release. Its live demo is a shared account in which, per the site, nothing you leave stays private. After starting the container, open `http://localhost:3000`; on macOS, run `brew trust libredb/tap` before the install command; per the distribution guide, the Windows zip carries its own private Node.js.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Pricing and License',
        content: [
          '**LibreDB Studio is free: the website states "MIT license. All of it, nothing held back" and "no paid edition, no hosted offering, and no capability held back."** Single sign-on, role-based access control, the audit log and the AI features all ship in the MIT build.',
          'The separate LibreDB Platform, a self-hosted layer for governing database access, is "paid beyond 4 seats", with a free licence for 1 admin and 3 users for 12 months. Per its page it is source-available under the Elastic License 2.0 and does not start without a licence key. The page gives no price and says a quote is sent for the number of seats you need.',
        ],
        note: 'Cloud AI providers bill separately: Gemini, OpenAI and similar APIs are charged by the provider, while a local Ollama model costs only your own hardware. The README states that Studio is MIT-licensed and that one dependency, elkjs, is under EPL-2.0.',
      },
      features: {
        id: 'key-features',
        title: 'Features and AI',
        content: [
          '**The editor is the core product; the AI layer sits on top and stays off until you configure a model.** The items below come from the README, the website and the project\'s documentation.',
        ],
        items: [
          '**Editor.** Schema-aware autocomplete, tabs and saved queries, a command palette, visual EXPLAIN plans where the engine supports them, interactive ER diagrams, schema diff with generated migration SQL, and a results grid with filters, a pivot table, charts and CSV, JSON or SQL export.',
          '**Engines.** 41 engines through one interface by the website\'s count; the README\'s provider list, generated from the bundled packages, names 44 entries, including the embedded LibreDB store. They include PostgreSQL, MySQL, Oracle, SQL Server, SQLite, DuckDB, MongoDB, Redis, ClickHouse, Snowflake, BigQuery, Kafka and Kubernetes, and many are read-only by design, such as Kafka, Prometheus and Kubernetes. Third-party articles from autumn 2026 cite 16 or 46 engines, counting at different dates and in different ways; since 2.0.0 each engine comes from its own provider package.',
          '**Database agent.** In the README\'s description you state an objective, the agent drafts SQL, reads the results and writes a report whose claims cite them. The agent guide says it is read-only: writes are refused by the engine\'s read-only session or by Studio before they are sent, and on PostgreSQL the project\'s news item at postgresql.org describes a read-only transaction (BEGIN READ ONLY). A run is bounded to 18 to 45 statements and 200 rows per read. Per the agent guide, it does not execute its recommendations; the one exception is an optional auto-run of an Analyze answer in your editor, which asks for your consent on each run and happens only if the run already executed that exact statement, its plan reads as cheap and the run\'s own execution took 2 seconds or less. Agent mode needs a model that can call tools; Plan mode, which only drafts one statement for you to run, opens on every connection.',
          '**Agent coverage.** Agent mode runs only on engines whose provider package grants it. The website lists seven (PostgreSQL, MySQL and MariaDB, SQLite, DuckDB, SQL Server, MongoDB and Kubernetes) and says Oracle and Couchbase have none; the 1.3.0 release notes of 10 November 2026 add reads on 13 more engines, among them Kafka, Prometheus and Trino. The website\'s footer still shows version 1.2.0, so its list may lag.',
          '**Local models.** The project publishes a roster of 51 models that passed its own Agent-mode measurement (six surfaces, five consecutive passing runs each, against its sample database), all but one as Ollama tags such as qwen3:4b, qwen2.5:7b, gemma4:12b and gpt-oss:20b. The measured timings come from one Apple M5 Max with 64 GB and Ollama 0.32.13 and 0.33.0 for most models; the project calls them a lower bound and says pass or fail is the part that transfers. This is project-reported; PromptQuorum did not reproduce it.',
          '**Other AI helpers.** Pre-execution risk analysis for destructive statements, plain-language EXPLAIN summaries and AI-written data profiles.',
          '**Storage.** By default (`STORAGE_PROVIDER=local`) connections, saved queries and history live in the browser\'s localStorage; `sqlite` or `postgres` moves them to the server with a private workspace per signed-in user. In a container the SQLite file needs a volume or it is lost when the container is replaced, per the storage guide.',
          '**Governance.** OIDC single sign-on with PKCE, local accounts with two-factor codes and passkeys, role-based access control, an audit log and an MCP server that is off by default; AI-agent and MCP operations appear in the audit trail.',
        ],
        note: 'Per the agent guide, the agent is part of the standalone app only; the embedded npm package has none.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**With no model configured there is no agent and no AI feature, so, according to the project\'s data-flow guide, nothing goes to a model provider; with Ollama or a custom endpoint configured, the AI is on even without an API key.** Every model request goes to the one provider you configure. In Agent mode that provider receives your objective, a schema inventory of up to 6,000 characters, the relations between objects (names only) and, for each read the model asks for, up to 200 rows; the guide says database credentials are never sent. With a hosted model the security page says "A cloud LLM sees the query". The data profiler\'s AI summary also sends each column\'s minimum and maximum, which are real values from your data.',
          'The security page recommends running the AI against a local Ollama or LM Studio for sensitive data. It also lists its own limits: connection details, including database passwords and SSH keys, sit unencrypted in the browser\'s localStorage whichever storage provider is set. With sqlite or postgres storage the server\'s copy is encrypted with AES-256-GCM, but the storage API returns saved passwords in plaintext to their owner. In env-mode local login passwords are compared without hashing, and display masking of sensitive columns is a screen-level feature, not a security boundary. The website\'s privacy policy covers only the site, which loads Google Analytics and Meta Pixel after consent.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s own statements. PromptQuorum did not audit the code, inspect network traffic or test the local-model path.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Teams that run many database types and want one self-hosted editor with single sign-on and an audit log.**',
          '**Developers who want AI help with SQL but need the model to stay on their own hardware.**',
          '**Anyone who prefers a browser tool to installing a desktop client on every machine.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**The local-model path.** The project lists 51 models that passed its own Agent-mode measurement, run on one Apple M5 Max with 64 GB (project-reported); PromptQuorum ran none of them. The project itself says the measurement does not cover other databases, larger schemas or whether the SQL was right, so usable SQL on your hardware remains untested.',
          '**Product telemetry.** The privacy policy covers only the website. The data-flow guide says the server\'s other outbound connections go to hosts the operator configures (databases, OIDC issuer, model provider), apart from OpenAI\'s default address and, for npx, a once-per-version download from GitHub; PromptQuorum did not inspect network traffic.',
          '**Engine depth.** The website notes per-engine limits, such as no EXPLAIN action on SQL Server or no agent on Oracle; none of the engines was exercised.',
          '**Security claims.** The release checksums, scans and role controls on the security page are the project\'s statements and were not audited.',
          '**Upgrades.** The release notes for 2.0.0 to 2.4.0 list required steps such as store backups; no upgrade was run.',
          '**Third-party listings.** The README says database projects list Studio in their documentation; MariaDB\'s page, for example, calls it third-party software that MariaDB does not test, validate or support.',
          '**Hands-on quality.** Speed, editor quality, large-result behaviour and the mobile views were not tested.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[Tabby](/power-local-llm/tabby-review)',
            'Platforms': 'Self-hosted server, IDE plugins',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Self-hosted code-completion assistant for editors; it is not a database client',
          },
          {
            'App': '[Continue.dev](/power-local-llm/continue-dev-review)',
            'Platforms': 'VS Code, JetBrains',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source coding assistant in the IDE that works with local models via Ollama',
          },
          {
            'App': '[Cline](/power-local-llm/cline-review)',
            'Platforms': 'VS Code',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Autonomous coding agent inside VS Code that can edit files and run commands',
          },
          {
            'App': '[Aider](/power-local-llm/aider-review)',
            'Platforms': 'Terminal',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Terminal pair-programming tool that edits a git repository with local or cloud models',
          },
          {
            'App': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'Platforms': 'Desktop application (multi-platform)',
            'Price / license': 'Free Community / Apache 2.0; Pro versions',
            'Key difference': 'A database client you install on each machine, a better fit if you want no server to run; per its README the Community AI chat offers OpenAI (custom endpoint) and Copilot, and native Ollama support is listed for Pro versions',
          },
          {
            'App': '[Chat2DB](/power-local-llm/chat2db-review)',
            'Platforms': 'Desktop (macOS, Windows, Linux), Docker',
            'Price / license': 'Community free / source-available',
            'Key difference': 'AI database client with installers for macOS and Windows, which LibreDB Studio lacks; per its LICENSE the Community edition from 5.3.0 is a modified Apache 2.0 with extra conditions, and its AI uses a model you connect yourself',
          },
        ],
        note: 'DBeaver and Chat2DB are database clients like LibreDB Studio; Tabby, Continue.dev, Cline and Aider are not database editors but the closest reviewed tools in the same directory category, all built around AI help for code. Competitor details change often; confirm each app\'s current price, license and platforms on its own page (DBeaver and Chat2DB details read on 22 December 2026).',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does LibreDB Studio send my data to the cloud?',
            a: 'According to the project\'s data-flow guide, not by default: with no model configured the AI is off and nothing goes to a model provider. PromptQuorum did not inspect network traffic. If you choose Gemini or OpenAI, the query and schema context go to that provider, and in Agent mode so do the rows each read returns (up to 200).',
          },
          {
            q: 'Which databases can the AI agent read?',
            a: 'Agent mode runs only on engines whose provider package allows it: the website lists PostgreSQL, MySQL and MariaDB, SQLite, DuckDB, SQL Server, MongoDB and Kubernetes, and the 1.3.0 release notes add thirteen more, such as Kafka, Prometheus and Trino. On every other engine Plan mode still drafts SQL for you to run yourself.',
          },
          {
            q: 'Is LibreDB Studio free for commercial use?',
            a: 'The Studio is MIT-licensed, which permits commercial use; the separate Platform governance layer is source-available under the Elastic License 2.0 and paid beyond 4 seats.',
          },
          {
            q: 'Can I run it without Docker?',
            a: 'Yes: `npx @libredb/studio` with Node.js 24+, Homebrew, winget or the Linux desktop app, according to the README.',
          },
          {
            q: 'Which local models does the project list for Agent mode?',
            a: 'Its documentation lists 51 models that passed its own measurement, all but one as Ollama tags, among them qwen3:4b, qwen2.5:7b, gemma4:12b and gpt-oss:20b. The timings come from one Apple M5 Max with 64 GB, and PromptQuorum did not reproduce them.',
          },
          {
            q: 'What should I do before upgrading from 1.x to 2.x?',
            a: 'Back up server storage first: per the 2.0.0 release notes, 1.3.0 cannot read credentials saved by 2.x, and a connection with no TLS mode is now opened with certificate verification where the engine offers it. The 2.4.0 notes add steps for OIDC installs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LibreDB Studio is a broad, open-source SQL editor with an AI layer that is optional and can be pointed at a local model. The sources describe it clearly, including its own security limits, and the Studio license is plain MIT. The project moves fast, from 1.0.0 on 17 October to 2.5.0 on 20 December 2026, with several releases that need action when upgrading, so read the release notes before updating. It suits teams that want one self-hosted editor for many engines; the local-AI path, telemetry and day-to-day quality are untested, and the agent runs only on engines that grant it. If you want AI help for code rather than databases, compare [Tabby](/power-local-llm/tabby-review) or [Continue.dev](/power-local-llm/continue-dev-review); for a desktop database client with AI chat, see DBeaver or [Chat2DB](/power-local-llm/chat2db-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LibreDB Studio website](https://libredb.org) — product description, engines, license and distribution channels, read on 22 December 2026.',
          '[LibreDB security model](https://libredb.org/security/) — authentication, credential storage and AI data flow, read on 22 December 2026.',
          '[LibreDB privacy policy](https://libredb.org/privacy-policy/) — website data, operator and retention; policy dated 19 October 2026.',
          '[LibreDB Platform page](https://libredb.org/platform/) — the paid governance layer, its license and its free tier, read on 22 December 2026.',
          '[libredb/libredb-studio on GitHub](https://github.com/libredb/libredb-studio) — README, license and repository activity, read on 22 December 2026.',
          '[LibreDB Studio releases](https://github.com/libredb/libredb-studio/releases) — release notes from 1.0.0 to 2.5.0 (20 December 2026), read on 22 December 2026.',
          '[Agent data flow](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — what a model provider receives, read on 22 December 2026.',
          '[Agent guide](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — modes, workflows and limits, read on 22 December 2026.',
          '[Models in Agent mode](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — the project\'s list of 51 measured models, read on 22 December 2026.',
          '[Storage guide](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — browser, SQLite and PostgreSQL storage, read on 22 December 2026.',
          '[Distribution guide](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — install channels and the Windows zip, read on 22 December 2026.',
          '[LibreDB Studio for VS Code](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — marketplace listing, read on 22 December 2026.',
          '[PostgreSQL project news item](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — posted by LibreDB on 20 August 2026 (release 0.12.0), describing read-only runs on PostgreSQL.',
          '[MariaDB documentation: LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — describes it as third-party software, read on 22 December 2026.',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — news article of 9 September 2026 citing 16 engines.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — article of 3 October 2026 whose title cites 46 databases.',
          '[DBeaver on GitHub](https://github.com/dbeaver/dbeaver) — README with license and AI providers, read on 22 December 2026.',
          '[Chat2DB on GitHub](https://github.com/OtterMind/Chat2DB) — license and platforms, read on 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Tabby Review](/power-local-llm/tabby-review) — a self-hosted code-completion assistant.',
          '[Continue.dev Review](/power-local-llm/continue-dev-review) — an open-source IDE assistant that works with Ollama.',
          '[Cline Review](/power-local-llm/cline-review) — an autonomous coding agent for VS Code.',
          '[Aider Review](/power-local-llm/aider-review) — terminal pair programming with local or cloud models.',
          '[Chat2DB Review](/power-local-llm/chat2db-review) — an AI database client with desktop installers.',
          '[Grist Review](/power-local-llm/grist-review) — an open-source relational spreadsheet that mixes database columns with formulas.',
          '[Local LLM Code Development Compared](/power-local-llm/local-llm-code-development-compared) — the category comparison.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LibreDB Studio Review: Open-Source SQL Editor With an Optional Local AI Agent',
      description:
        'LibreDB Studio review: an MIT-licensed browser SQL editor that lists 41 database engines, with an optional AI agent that can use a local Ollama model. What the website and README claim and what stays unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/libredb-studio-review',
      inLanguage: 'en',
      datePublished: '2026-10-23',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Developers and data teams evaluating a self-hosted SQL editor' },
      about: [
        { '@type': 'Thing', name: 'LibreDB Studio' },
        { '@type': 'Thing', name: 'Self-hosted SQL editor' },
        { '@type': 'Thing', name: 'Local LLM database assistant' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/libredb-studio-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LibreDB Studio Review', item: 'https://www.promptquorum.com/power-local-llm/libredb-studio-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-de.webp',
    title: 'LibreDB-Studio-Rezension: Quelloffener SQL-Editor mit optionalem lokalem KI-Agenten',
    seoTitle: 'LibreDB-Studio-Rezension: SQL-Editor mit lokalem KI-Agent',
    intro:
      'LibreDB Studio ist ein MIT-lizenzierter Datenbank-Editor unter [libredb.org](https://libredb.org), der im Browser läuft und mit Docker, npx oder einem Paketmanager direkt neben Ihren Daten betrieben wird. Das Projekt führt 41 Datenbank-Engines hinter einer einzigen Oberfläche auf und ergänzt eine optionale KI-Schicht, die statt einer Cloud-API auch ein lokales Ollama-Modell nutzen kann. Diese Rezension gibt die Website, die Sicherheitsseite, das öffentliche GitHub-Repository und die Dokumentation wieder, wie am 22. Dezember 2026 gelesen (Version 2.5.0); PromptQuorum hat die Software nicht praktisch getestet.',
    metaDescription:
      'LibreDB-Studio-Rezension: kostenloser SQL-Editor (MIT) im Browser mit 41 gelisteten Engines, optionaler KI-Agent mit lokalem Ollama. Setup, Grenzen.',
    twitterDescription:
      'LibreDB-Studio-Rezension: quelloffener SQL-Editor im Browser mit 41 gelisteten Datenbank-Engines, mit optionalem KI-Agenten, der ein lokales Ollama-Modell nutzen kann. Was die Quellen bestätigen und was ungetestet bleibt.',
    audience:
      'Entwickler und Datenteams, die einen selbst gehosteten SQL-Editor für viele Datenbanken suchen und prüfen möchten, ob sich die KI-Funktionen auf lokalen Modellen betreiben lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreDB Studio Rezension',
    targetKeywords: [
      'libredb studio rezension',
      'libredb studio',
      'open source sql editor',
      'selbst gehosteter datenbank editor',
      'datenbank ide ollama',
      'ki sql assistent lokales llm',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio ist ein kostenloser, selbst gehosteter SQL-Editor, der sich laut eigener Beschreibung aus einem Browser-Tab mit 41 Datenbank-Engines verbindet und KI-Fragen an ein lokales Ollama-Modell schicken kann.** Die KI bleibt aus, bis Sie ein Modell einrichten.',
    quickAnswerTop: {
      de: {
        question: 'Kann LibreDB Studio für seine KI-Funktionen ein lokales LLM nutzen?',
        answer:
          'Ja, laut README und Sicherheitsseite: Sie können es auf Ollama, LM Studio oder jeden OpenAI-kompatiblen Endpunkt richten, und ohne konfiguriertes Modell ist die KI abgeschaltet. Das Projekt listet außerdem 51 Modelle, die es für den Agent-Modus gemessen hat, alle bis auf eines als Ollama-Tags; PromptQuorum hat keines davon getestet.',
        bullets: [
          'Studio selbst ist MIT-lizenziert und kostenlos; eine separate Platform-Schicht für Zugriffs-Governance kostet ab 5 Plätzen.',
          'Die Einrichtung ist ein Befehl (Docker oder npx); nur Linux hat eine Desktop-App zum Doppelklicken.',
          'Gehostete Modelle wie Gemini oder OpenAI sehen Ihre Abfrage und das Schema, im Agent-Modus zusätzlich bis zu 200 Zeilen pro Lesezugriff.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist LibreDB Studio?', anchor: 'what-is-libredb' },
      { label: 'Bezugsquellen', anchor: 'get-it' },
      { label: 'Preis und Lizenz', anchor: 'plans-and-pricing' },
      { label: 'Funktionen und KI', anchor: 'key-features' },
      { label: 'Datenschutz und Datenfluss', anchor: 'privacy' },
      { label: 'Für wen geeignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht prüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufige Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio ist ein quelloffener SQL-Editor, der im Browser neben Ihren Datenbanken läuft und einen KI-Assistenten und -Agenten bietet, die ein lokales Modell nutzen können.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten ihn mit einem Befehl, öffnen ihn im Browser, legen Verbindungen zu Ihren Datenbanken an und schreiben Abfragen; verbinden Sie zusätzlich ein Modell, etwa über Ollama, kann er Ausführungspläne erklären und SQL entwerfen.',
          },
        ],
        items: [
          'Reichweite: eine Oberfläche für 41 Engines nach Zählung der Website (die Anbieterliste der README nennt inzwischen 44), von PostgreSQL, MySQL und SQLite bis MongoDB, Redis, ClickHouse und Kubernetes.',
          'Agent: Der schreibgeschützte Datenbank-Agent läuft nur auf Engines, die ihn erlauben; die Website nennt sieben, und die Versionshinweise zu 1.3.0 ergänzen dreizehn weitere, darunter Kafka, Prometheus und Trino.',
          'Version: 2.5.0 erschien am 20. Dezember 2026 (1.0.0 am 17. Oktober 2026), und das Repository erhielt zuletzt am 22. Dezember 2026 einen Commit.',
          'Betreiber: Die Datenschutzerklärung der Website nennt die Sekoya Grup Bilisim ve Teknoloji Ltd. Sti. mit Sitz in der Türkei.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension beruht auf der offiziellen Website, der Sicherheitsseite, dem öffentlichen GitHub-Repository und der Dokumentation, gelesen am 22. Dezember 2026. Es gab keine praktische Nutzung, keine Benchmarks und keine Sicherheitstests.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'Was ist LibreDB Studio?',
        content: [
          '**Laut Website ist LibreDB Studio „der Datenbank-Editor, der neben Ihren Daten läuft“: eine Webanwendung, die Sie als Container, Helm-Chart oder npm-Paket betreiben, statt auf jedem Laptop einen Client zu installieren.** Sie öffnen sie im Browser, auch auf Smartphone oder Tablet, und arbeiten mit Tabellen, Abfragen und Schemas in einem SQL-Editor auf Monaco-Basis, dem Editorkern von VS Code.',
          'Es ist in erster Linie ein Datenbank-Werkzeug, kein KI-Produkt. Die KI-Funktionen sind eine optionale Schicht: ein modellgestützter Assistent, der Ausführungspläne erklärt und Tabellen profiliert, und ein Agent, der schreibgeschützte Abfragen entwirft und einen belegten Bericht schreibt. Sie akzeptieren Gemini, OpenAI, Ollama oder jeden OpenAI-kompatiblen Endpunkt. Diese Rezension behandelt nur das kostenlose, MIT-lizenzierte LibreDB Studio, nicht die separate LibreDB Platform.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Auf den meisten Plattformen genügt ein Terminal-Befehl, und nur Linux bietet eine Desktop-App zum Doppelklicken.** Beim ersten Start wird das Admin-Passwort ins Log geschrieben, und ein Browser, der nicht über localhost oder HTTPS zugreift, braucht laut README `AUTH_COOKIE_SECURE=false`, sonst schlägt der Login stillschweigend fehl.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'Jedes Betriebssystem (Docker)',
            'Bezugsquelle': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'Plattform': 'Jedes Betriebssystem (Node.js 24+)',
            'Bezugsquelle': '`npx @libredb/studio`',
          },
          {
            'Plattform': 'macOS',
            'Bezugsquelle': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'Plattform': 'Windows',
            'Bezugsquelle': '`winget install LibreDB.Studio` (Zip mit eigenem Node.js)',
          },
          {
            'Plattform': 'Linux-Desktop',
            'Bezugsquelle': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            'Plattform': 'VS-Code-Erweiterung',
            'Bezugsquelle': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'Plattform': 'Quellcode',
            'Bezugsquelle': '[libredb/libredb-studio auf GitHub](https://github.com/libredb/libredb-studio) (MIT)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[libredb.org](https://libredb.org) (Dokumentation, Sicherheitsmodell und Live-Demo)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (Fassung vom 19. Oktober 2026)',
          },
        ],
        note: 'Geprüfte Version: 2.5.0, veröffentlicht am 20. Dezember 2026; das Repository erhielt zuletzt am 22. Dezember 2026 einen Commit (1.0.0 erschien am 17. Oktober 2026). Außer für die Linux-Desktop-App ist ein Terminal nötig, und für die ersten beiden Zeilen müssen Docker beziehungsweise Node.js 24+ vorhanden sein. Die README nennt zusätzlich Helm, Snap, deb- und rpm-Pakete, einen OpenShift-Operator und Ein-Klick-Deployments, die nicht getestet wurden. Lesen Sie vor einem Upgrade von 1.x die Versionshinweise: 2.0.0 verlangt eine Sicherung des Server-Speichers, weil 1.3.0 die von 2.x gespeicherten Zugangsdaten nicht lesen kann, und eine Verbindung ohne TLS-Modus wird nun, wo die Engine es anbietet, mit Zertifikatsprüfung (`verify-full`) geöffnet; die Hinweise zu 2.4.0 ergänzen Schritte für OIDC-Installationen. Laut Website erscheinen Sicherheitskorrekturen nur für die jeweils neueste Version. Die Live-Demo ist ein gemeinsames Konto, in dem laut Website nichts privat bleibt. Nach dem Start des Containers öffnen Sie `http://localhost:3000`; unter macOS führen Sie vor dem Installationsbefehl `brew trust libredb/tap` aus; laut Distributions-Leitfaden bringt die Windows-ZIP-Datei ihr eigenes Node.js mit.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Preis und Lizenz',
        content: [
          '**LibreDB Studio ist kostenlos: Die Website erklärt „MIT license. All of it, nothing held back“ und „no paid edition, no hosted offering, and no capability held back“.** Single Sign-on, rollenbasierte Zugriffskontrolle, das Audit-Log und die KI-Funktionen sind alle im MIT-Build enthalten.',
          'Die separate LibreDB Platform, eine selbst gehostete Schicht zur Steuerung des Datenbankzugriffs, ist „paid beyond 4 seats“, mit einer kostenlosen Lizenz für 1 Admin und 3 Nutzer für 12 Monate. Laut ihrer Seite ist sie quellverfügbar unter der Elastic License 2.0 und startet nicht ohne Lizenzschlüssel. Die Seite nennt keinen Preis und erklärt, dass für die benötigte Platzzahl ein Angebot verschickt wird.',
        ],
        note: 'Cloud-KI-Anbieter rechnen separat ab: Gemini, OpenAI und ähnliche APIs werden vom Anbieter berechnet, ein lokales Ollama-Modell kostet nur Ihre eigene Hardware. Die README erklärt, Studio stehe unter der MIT-Lizenz und eine Abhängigkeit, elkjs, unter EPL-2.0.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und KI',
        content: [
          '**Der Editor ist das Kernprodukt; die KI-Schicht sitzt darüber und bleibt aus, bis Sie ein Modell konfigurieren.** Die folgenden Punkte stammen aus der README, der Website und der Dokumentation des Projekts.',
        ],
        items: [
          '**Editor.** Schemabewusste Autovervollständigung, Tabs und gespeicherte Abfragen, Befehlspalette, grafische EXPLAIN-Pläne, wo die Engine sie unterstützt, interaktive ER-Diagramme, Schema-Diff mit erzeugtem Migrations-SQL sowie ein Ergebnisraster mit Filtern, Pivot-Tabelle, Diagrammen und Export als CSV, JSON oder SQL.',
          '**Engines.** 41 Engines über eine Oberfläche nach Zählung der Website; die aus den gebündelten Paketen erzeugte Anbieterliste der README nennt 44 Einträge, darunter den eingebetteten LibreDB-Speicher. Dazu gehören PostgreSQL, MySQL, Oracle, SQL Server, SQLite, DuckDB, MongoDB, Redis, ClickHouse, Snowflake, BigQuery, Kafka und Kubernetes; viele sind konstruktionsbedingt schreibgeschützt, etwa Kafka, Prometheus und Kubernetes. Drittanbieter-Artikel vom Herbst 2026 nennen 16 oder 46 Engines, gezählt zu verschiedenen Zeitpunkten und auf verschiedene Weise; seit 2.0.0 kommt jede Engine aus einem eigenen Anbieterpaket.',
          '**Datenbank-Agent.** Laut README beschreiben Sie ein Ziel, der Agent entwirft SQL, liest die Ergebnisse und schreibt einen Bericht, der sie belegt. Laut Agent-Leitfaden ist er schreibgeschützt: Schreibzugriffe werden von der schreibgeschützten Sitzung der Engine oder von Studio abgewiesen, bevor sie gesendet werden, und für PostgreSQL beschreibt die Meldung des Projekts auf postgresql.org eine schreibgeschützte Transaktion (BEGIN READ ONLY). Ein Lauf ist auf 18 bis 45 Anweisungen und 200 Zeilen pro Lesezugriff begrenzt. Laut Agent-Leitfaden führt er seine Empfehlungen nicht aus; die einzige Ausnahme ist ein optionales Auto-Ausführen einer Analyze-Antwort in Ihrem Editor, das bei jedem Lauf Ihre Zustimmung verlangt und nur erfolgt, wenn der Lauf genau diese Anweisung selbst ausgeführt hat, ihr Plan günstig wirkt und die eigene Ausführung höchstens 2 Sekunden dauerte. Der Agent-Modus braucht ein Modell mit Tool-Aufrufen; der Plan-Modus, der nur eine Anweisung zum Selbstausführen entwirft, steht auf jeder Verbindung zur Verfügung.',
          '**Agent-Abdeckung.** Der Agent-Modus läuft nur auf Engines, deren Anbieterpaket ihn freigibt. Die Website nennt sieben (PostgreSQL, MySQL und MariaDB, SQLite, DuckDB, SQL Server, MongoDB und Kubernetes) und führt Oracle und Couchbase ohne Agent auf; die Versionshinweise zu 1.3.0 vom 10. November 2026 ergänzen Lesezugriffe auf 13 weiteren Engines, darunter Kafka, Prometheus und Trino. Die Fußzeile der Website zeigt noch Version 1.2.0, ihre Liste kann also hinterherhinken.',
          '**Lokale Modelle.** Das Projekt veröffentlicht eine Liste von 51 Modellen, die seine eigene Messung für den Agent-Modus bestanden haben (sechs Aufgaben, je fünf aufeinanderfolgende Durchläufe, gegen die mitgelieferte Beispieldatenbank), alle bis auf eines als Ollama-Tags wie qwen3:4b, qwen2.5:7b, gemma4:12b und gpt-oss:20b. Die gemessenen Zeiten stammen von einem Apple M5 Max mit 64 GB und Ollama 0.32.13 und 0.33.0 bei den meisten Modellen; das Projekt nennt sie eine Untergrenze und sagt, übertragbar sei das Bestehen oder Nichtbestehen. Das ist projektseitig berichtet; PromptQuorum hat es nicht nachgemessen.',
          '**Weitere KI-Helfer.** Risikoanalyse vor der Ausführung zerstörerischer Anweisungen, EXPLAIN-Zusammenfassungen in einfacher Sprache und KI-geschriebene Datenprofile.',
          '**Speicherung.** Standardmäßig (`STORAGE_PROVIDER=local`) liegen Verbindungen, gespeicherte Abfragen und Verlauf im localStorage des Browsers; `sqlite` oder `postgres` verlagert sie mit einem eigenen Arbeitsbereich pro angemeldeter Person auf den Server. In einem Container braucht die SQLite-Datei laut Speicher-Leitfaden ein Volume, sonst geht sie beim Austausch des Containers verloren.',
          '**Governance.** OIDC-Single-Sign-on mit PKCE, lokale Konten mit Zwei-Faktor-Codes und Passkeys, rollenbasierte Zugriffskontrolle, ein Audit-Log und ein MCP-Server, der standardmäßig ausgeschaltet ist; Vorgänge von KI-Agent und MCP erscheinen im Audit-Trail.',
        ],
        note: 'Laut Agent-Leitfaden gehört der Agent nur zur eigenständigen Anwendung; das eingebettete npm-Paket enthält keinen.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Ohne konfiguriertes Modell gibt es weder Agent noch KI-Funktion, sodass laut Datenfluss-Leitfaden des Projekts nichts an einen Modellanbieter geht; ist Ollama oder ein eigener Endpunkt konfiguriert, ist die KI auch ohne API-Schlüssel aktiv.** Jede Modellanfrage geht an den einen Anbieter, den Sie konfigurieren. Im Agent-Modus erhält dieser Anbieter Ihr Ziel, ein Schema-Inventar von bis zu 6.000 Zeichen, die Beziehungen zwischen Objekten (nur Namen) und für jeden vom Modell angeforderten Lesezugriff bis zu 200 Zeilen; Datenbank-Zugangsdaten werden laut Leitfaden nie gesendet. Bei einem gehosteten Modell sagt die Sicherheitsseite „A cloud LLM sees the query“. Die KI-Zusammenfassung des Datenprofilers sendet zudem Minimum und Maximum jeder Spalte, also echte Werte aus Ihren Daten.',
          'Die Sicherheitsseite empfiehlt, die KI bei sensiblen Daten gegen ein lokales Ollama oder LM Studio laufen zu lassen. Sie nennt auch eigene Grenzen: Verbindungsdaten, einschließlich Datenbankpasswörtern und SSH-Schlüsseln, liegen unabhängig vom Speicheranbieter unverschlüsselt im localStorage des Browsers. Bei sqlite- oder postgres-Speicherung ist die Kopie auf dem Server mit AES-256-GCM verschlüsselt, doch die Speicher-API gibt gespeicherte Passwörter im Klartext an ihren Eigentümer zurück. Beim lokalen Login im Env-Modus werden Passwörter ohne Hash verglichen, und die Anzeigemaskierung sensibler Spalten ist eine Funktion auf Bildschirmebene, keine Sicherheitsgrenze. Die Datenschutzerklärung der Website betrifft nur die Website, die nach Einwilligung Google Analytics und Meta Pixel lädt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind die eigenen Angaben des Projekts. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht oder den Weg über lokale Modelle getestet.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Teams, die viele Datenbanktypen betreiben und einen selbst gehosteten Editor mit Single Sign-on und Audit-Log wünschen.**',
          '**Entwickler, die KI-Hilfe bei SQL wollen, das Modell aber auf der eigenen Hardware halten müssen.**',
          '**Alle, die ein Browser-Werkzeug der Installation eines Desktop-Clients auf jedem Rechner vorziehen.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Der Weg über lokale Modelle.** Das Projekt listet 51 Modelle, die seine eigene Messung für den Agent-Modus bestanden haben, ausgeführt auf einem Apple M5 Max mit 64 GB (projektseitig berichtet); PromptQuorum hat keines davon ausgeführt. Das Projekt selbst sagt, die Messung decke weder andere Datenbanken noch größere Schemas noch die Frage ab, ob das SQL richtig war; brauchbares SQL auf Ihrer Hardware bleibt also ungetestet.',
          '**Produkt-Telemetrie.** Die Datenschutzerklärung betrifft nur die Website. Laut Datenfluss-Leitfaden gehen die übrigen ausgehenden Verbindungen des Servers an Hosts, die der Betreiber konfiguriert (Datenbanken, OIDC-Aussteller, Modellanbieter), abgesehen von der Standardadresse von OpenAI und, bei npx, einem einmaligen Download pro Version von GitHub; PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          '**Tiefe pro Engine.** Die Website nennt Einschränkungen je Engine, etwa keine EXPLAIN-Aktion bei SQL Server oder keinen Agent bei Oracle; keine der Engines wurde ausprobiert.',
          '**Sicherheitsangaben.** Die Prüfsummen, Scans und Rollenkontrollen auf der Sicherheitsseite sind Aussagen des Projekts und wurden nicht geprüft.',
          '**Upgrades.** Die Versionshinweise zu 2.0.0 bis 2.4.0 nennen erforderliche Schritte wie Sicherungen des Speichers; ein Upgrade wurde nicht durchgeführt.',
          '**Listungen Dritter.** Die README sagt, Datenbankprojekte führen Studio in ihrer Dokumentation auf; die Seite von MariaDB nennt es zum Beispiel Software von Drittanbietern, die MariaDB nicht testet, validiert oder unterstützt.',
          '**Praktische Qualität.** Geschwindigkeit, Editorqualität, Verhalten bei großen Ergebnissen und die mobilen Ansichten wurden nicht getestet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[Tabby](/de/power-local-llm/tabby-review)',
            'Plattformen': 'Selbst gehosteter Server, IDE-Plugins',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Selbst gehosteter Assistent für Code-Vervollständigung in Editoren; kein Datenbank-Client',
          },
          {
            'App': '[Continue.dev](/de/power-local-llm/continue-dev-review)',
            'Plattformen': 'VS Code, JetBrains',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffener Coding-Assistent in der IDE, der über Ollama mit lokalen Modellen arbeitet',
          },
          {
            'App': '[Cline](/de/power-local-llm/cline-review)',
            'Plattformen': 'VS Code',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Autonomer Coding-Agent in VS Code, der Dateien bearbeiten und Befehle ausführen kann',
          },
          {
            'App': '[Aider](/de/power-local-llm/aider-review)',
            'Plattformen': 'Terminal',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Terminal-Werkzeug fürs Pair Programming, das ein Git-Repository mit lokalen oder Cloud-Modellen bearbeitet',
          },
          {
            'App': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'Plattformen': 'Desktop-Anwendung (plattformübergreifend)',
            'Preis / Lizenz': 'Kostenlos (Community) / Apache 2.0; Pro-Versionen',
            'Wesentlicher Unterschied': 'Ein Datenbank-Client, den Sie auf jedem Rechner installieren, besser geeignet, wenn Sie keinen Server betreiben wollen; laut README bietet der KI-Chat der Community-Version OpenAI (eigener Endpunkt) und Copilot, native Ollama-Unterstützung ist für Pro-Versionen aufgeführt',
          },
          {
            'App': '[Chat2DB](/de/power-local-llm/chat2db-review)',
            'Plattformen': 'Desktop (macOS, Windows, Linux), Docker',
            'Preis / Lizenz': 'Community kostenlos / quellverfügbar',
            'Wesentlicher Unterschied': 'KI-Datenbank-Client mit Installern für macOS und Windows, die LibreDB Studio nicht hat; laut LICENSE ist die Community-Version ab 5.3.0 eine modifizierte Apache 2.0 mit Zusatzbedingungen, und seine KI nutzt ein Modell, das Sie selbst anbinden',
          },
        ],
        note: 'DBeaver und Chat2DB sind wie LibreDB Studio Datenbank-Clients; Tabby, Continue.dev, Cline und Aider sind keine Datenbank-Editoren, sondern die nächstliegenden rezensierten Werkzeuge derselben Verzeichniskategorie, alle auf KI-Hilfe für Code ausgelegt. Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite (Angaben zu DBeaver und Chat2DB am 22. Dezember 2026 gelesen).',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Sendet LibreDB Studio meine Daten in die Cloud?',
            a: 'Laut Datenfluss-Leitfaden des Projekts standardmäßig nicht: Ohne konfiguriertes Modell ist die KI aus und nichts geht an einen Modellanbieter; PromptQuorum hat den Netzwerkverkehr nicht untersucht. Wählen Sie Gemini oder OpenAI, gehen Abfrage und Schema-Kontext an diesen Anbieter, im Agent-Modus auch die Zeilen, die jeder Lesezugriff liefert (bis zu 200).',
          },
          {
            q: 'Welche Datenbanken kann der KI-Agent lesen?',
            a: 'Der Agent-Modus läuft nur auf Engines, deren Anbieterpaket ihn erlaubt: Die Website nennt PostgreSQL, MySQL und MariaDB, SQLite, DuckDB, SQL Server, MongoDB und Kubernetes, und die Versionshinweise zu 1.3.0 ergänzen dreizehn weitere, etwa Kafka, Prometheus und Trino. Auf allen anderen Engines entwirft der Plan-Modus weiterhin SQL, das Sie selbst ausführen.',
          },
          {
            q: 'Ist LibreDB Studio für kommerzielle Nutzung kostenlos?',
            a: 'Studio steht unter der MIT-Lizenz, die kommerzielle Nutzung erlaubt; die separate Governance-Schicht Platform ist quellverfügbar unter der Elastic License 2.0 und ab 5 Plätzen kostenpflichtig.',
          },
          {
            q: 'Kann ich es ohne Docker betreiben?',
            a: 'Ja: laut README mit `npx @libredb/studio` und Node.js 24+, mit Homebrew, winget oder der Linux-Desktop-App.',
          },
          {
            q: 'Welche lokalen Modelle listet das Projekt für den Agent-Modus?',
            a: 'Seine Dokumentation listet 51 Modelle, die die eigene Messung bestanden haben, alle bis auf eines als Ollama-Tags, darunter qwen3:4b, qwen2.5:7b, gemma4:12b und gpt-oss:20b. Die Zeiten stammen von einem Apple M5 Max mit 64 GB, und PromptQuorum hat sie nicht nachgemessen.',
          },
          {
            q: 'Was sollte ich vor einem Upgrade von 1.x auf 2.x tun?',
            a: 'Sichern Sie zuerst den Server-Speicher: Laut Versionshinweisen zu 2.0.0 kann 1.3.0 von 2.x gespeicherte Zugangsdaten nicht lesen, und eine Verbindung ohne TLS-Modus wird nun, wo die Engine es anbietet, mit Zertifikatsprüfung geöffnet. Die Hinweise zu 2.4.0 ergänzen Schritte für OIDC-Installationen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'LibreDB Studio ist ein breit aufgestellter, quelloffener SQL-Editor mit einer optionalen KI-Schicht, die sich auf ein lokales Modell richten lässt. Die Quellen beschreiben ihn klar, einschließlich seiner eigenen Sicherheitsgrenzen, und die Studio-Lizenz ist schlicht MIT. Das Projekt entwickelt sich schnell, von 1.0.0 am 17. Oktober bis 2.5.0 am 20. Dezember 2026, mit mehreren Versionen, die beim Upgrade Handlungsbedarf auslösen; lesen Sie daher vor jedem Update die Versionshinweise. Er passt zu Teams, die einen selbst gehosteten Editor für viele Engines wollen; der lokale KI-Weg, die Telemetrie und die Alltagsqualität sind ungetestet, und der Agent läuft nur auf Engines, die ihn freigeben. Wer KI-Hilfe für Code statt für Datenbanken sucht, vergleicht [Tabby](/de/power-local-llm/tabby-review) oder [Continue.dev](/de/power-local-llm/continue-dev-review); für einen Desktop-Datenbank-Client mit KI-Chat siehe DBeaver oder [Chat2DB](/de/power-local-llm/chat2db-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LibreDB-Studio-Website](https://libredb.org) — Produktbeschreibung, Engines, Lizenz und Vertriebswege, gelesen am 22. Dezember 2026.',
          '[LibreDB-Sicherheitsmodell](https://libredb.org/security/) — Authentifizierung, Speicherung von Zugangsdaten und KI-Datenfluss, gelesen am 22. Dezember 2026.',
          '[LibreDB-Datenschutzerklärung](https://libredb.org/privacy-policy/) — Website-Daten, Betreiber und Speicherdauer; Fassung vom 19. Oktober 2026.',
          '[LibreDB-Platform-Seite](https://libredb.org/platform/) — die kostenpflichtige Governance-Schicht, ihre Lizenz und ihre kostenlose Stufe, gelesen am 22. Dezember 2026.',
          '[libredb/libredb-studio auf GitHub](https://github.com/libredb/libredb-studio) — README, Lizenz und Repository-Aktivität, gelesen am 22. Dezember 2026.',
          '[LibreDB-Studio-Releases](https://github.com/libredb/libredb-studio/releases) — Versionshinweise von 1.0.0 bis 2.5.0 (20. Dezember 2026), gelesen am 22. Dezember 2026.',
          '[Agent-Datenfluss](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — was ein Modellanbieter erhält, gelesen am 22. Dezember 2026.',
          '[Agent-Leitfaden](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — Modi, Workflows und Grenzen, gelesen am 22. Dezember 2026.',
          '[Modelle im Agent-Modus](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — die Liste des Projekts mit 51 gemessenen Modellen, gelesen am 22. Dezember 2026.',
          '[Speicher-Leitfaden](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — Speicherung im Browser, in SQLite und in PostgreSQL, gelesen am 22. Dezember 2026.',
          '[Distributions-Leitfaden](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — Installationswege und die Windows-ZIP-Datei, gelesen am 22. Dezember 2026.',
          '[LibreDB Studio für VS Code](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — Marketplace-Eintrag, gelesen am 22. Dezember 2026.',
          '[Meldung des PostgreSQL-Projekts](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — von LibreDB am 20. August 2026 veröffentlicht (Version 0.12.0), beschreibt schreibgeschützte Läufe auf PostgreSQL.',
          '[MariaDB-Dokumentation: LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — beschreibt es als Software von Drittanbietern, gelesen am 22. Dezember 2026.',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — Nachrichtenartikel vom 9. September 2026 mit 16 Engines.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — Artikel vom 3. Oktober 2026, dessen Titel 46 Datenbanken nennt.',
          '[DBeaver auf GitHub](https://github.com/dbeaver/dbeaver) — README mit Lizenz und KI-Anbietern, gelesen am 22. Dezember 2026.',
          '[Chat2DB auf GitHub](https://github.com/OtterMind/Chat2DB) — Lizenz und Plattformen, gelesen am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Tabby-Rezension](/de/power-local-llm/tabby-review) — ein selbst gehosteter Assistent für Code-Vervollständigung.',
          '[Continue.dev-Rezension](/de/power-local-llm/continue-dev-review) — ein quelloffener IDE-Assistent, der mit Ollama arbeitet.',
          '[Cline-Rezension](/de/power-local-llm/cline-review) — ein autonomer Coding-Agent für VS Code.',
          '[Aider-Rezension](/de/power-local-llm/aider-review) — Pair Programming im Terminal mit lokalen oder Cloud-Modellen.',
          '[Chat2DB-Rezension](/de/power-local-llm/chat2db-review) — ein KI-Datenbank-Client mit Desktop-Installern.',
          '[Grist im Test](/de/power-local-llm/grist-review) — eine quelloffene relationale Tabellenkalkulation, die Datenbankspalten mit Formeln verbindet.',
          '[Lokale LLMs für die Softwareentwicklung im Vergleich](/de/power-local-llm/local-llm-code-development-compared) — der Kategorievergleich.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-es.webp',
    title: 'Reseña de LibreDB Studio: editor SQL de código abierto con agente de IA local opcional',
    seoTitle: 'Reseña de LibreDB Studio: editor SQL con agente IA local',
    intro:
      'LibreDB Studio es un editor de bases de datos con licencia MIT en [libredb.org](https://libredb.org) que funciona en el navegador y se despliega junto a tus datos con Docker, npx o un gestor de paquetes. El proyecto enumera 41 motores de bases de datos tras una sola interfaz y añade una capa de IA opcional que puede usar un modelo local de Ollama en lugar de una API en la nube. Esta reseña refleja el sitio web, su página de seguridad, el repositorio público de GitHub y su documentación, tal como se leyeron el 22 de diciembre de 2026 (versión 2.5.0); PromptQuorum no probó el software en la práctica.',
    metaDescription:
      'Reseña de LibreDB Studio: editor SQL gratuito (MIT) en el navegador con 41 motores listados, con agente de IA opcional que usa Ollama local.',
    twitterDescription:
      'Reseña de LibreDB Studio: editor SQL de código abierto que lista 41 motores de bases de datos en el navegador, con agente de IA opcional que puede usar un modelo Ollama local. Qué confirman las fuentes y qué queda sin probar.',
    audience:
      'Desarrolladores y equipos de datos que quieren un único editor SQL autoalojado para muchas bases de datos y se preguntan si sus funciones de IA pueden funcionar con modelos locales.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de LibreDB Studio',
    targetKeywords: [
      'reseña libredb studio',
      'libredb studio',
      'editor sql de código abierto',
      'editor de bases de datos autoalojado',
      'ide de bases de datos ollama',
      'asistente sql con ia llm local',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio es un editor SQL gratuito y autoalojado que, según su descripción, se conecta a 41 motores de bases de datos desde una pestaña del navegador y puede enviar preguntas de IA a un modelo local de Ollama.** La IA sigue apagada hasta que configures un modelo.',
    quickAnswerTop: {
      es: {
        question: '¿Puede LibreDB Studio usar un LLM local para sus funciones de IA?',
        answer:
          'Sí, según su README y su página de seguridad: puedes apuntarlo a Ollama, LM Studio o cualquier endpoint compatible con OpenAI, y sin modelo configurado la IA está desactivada. El proyecto también lista 51 modelos que midió para el modo Agent, todos menos uno como etiquetas de Ollama; PromptQuorum no probó ninguno.',
        bullets: [
          'Studio es gratuito y tiene licencia MIT; una capa Platform aparte para gobernanza de accesos es de pago a partir de 5 puestos.',
          'La instalación es un solo comando (Docker o npx); solo Linux tiene una app de escritorio de doble clic.',
          'Los modelos alojados como Gemini u OpenAI ven tu consulta y el esquema, y en modo Agent hasta 200 filas por lectura.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es LibreDB Studio?', anchor: 'what-is-libredb' },
      { label: 'Dónde conseguirlo', anchor: 'get-it' },
      { label: 'Precio y licencia', anchor: 'plans-and-pricing' },
      { label: 'Funciones e IA', anchor: 'key-features' },
      { label: 'Privacidad y flujo de datos', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio es un editor SQL de código abierto que funciona en el navegador junto a tus bases de datos y ofrece un asistente y un agente de IA que pueden usar un modelo local.',
          },
          {
            type: 'plain-terms',
            text: 'Lo inicias con un comando, lo abres en el navegador, añades conexiones a tus bases de datos y escribes consultas; si además conectas un modelo, por ejemplo servido por Ollama, puede explicar planes de ejecución y redactar SQL.',
          },
        ],
        items: [
          'Alcance: una sola interfaz para 41 motores según el recuento del sitio (la lista de proveedores del README ya nombra 44), de PostgreSQL, MySQL y SQLite a MongoDB, Redis, ClickHouse y Kubernetes.',
          'Agente: el agente de base de datos de solo lectura funciona solo en los motores que lo permiten; el sitio enumera siete, y las notas de la versión 1.3.0 añaden trece más, entre ellos Kafka, Prometheus y Trino.',
          'Versión: la 2.5.0 salió el 20 de diciembre de 2026 (la 1.0.0 el 17 de octubre de 2026), y el repositorio recibió su último commit el 22 de diciembre de 2026.',
          'Operador: la política de privacidad del sitio nombra a Sekoya Grup Bilisim ve Teknoloji Ltd. Sti., registrada en Turquía.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio web oficial, su página de seguridad, el repositorio público de GitHub y su documentación, leídos el 22 de diciembre de 2026. No incluyó uso práctico, pruebas de rendimiento ni pruebas de seguridad.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: '¿Qué es LibreDB Studio?',
        content: [
          '**Según su sitio web, LibreDB Studio es «el editor de bases de datos que se despliega junto a tus datos»: una aplicación web que ejecutas como contenedor, chart de Helm o paquete npm en lugar de instalar un cliente en cada portátil.** La abres en el navegador, también en un móvil o una tablet, y trabajas con tablas, consultas y esquemas en un editor SQL basado en Monaco, el mismo núcleo de editor que VS Code.',
          'Es ante todo una herramienta de bases de datos, no un producto de IA. Las funciones de IA son una capa opcional: un asistente respaldado por un modelo que explica planes de ejecución y perfila tablas, y un agente que redacta consultas de solo lectura y escribe un informe con citas. Aceptan Gemini, OpenAI, Ollama o cualquier endpoint compatible con OpenAI. Esta reseña cubre solo LibreDB Studio, gratuito y con licencia MIT, no la LibreDB Platform aparte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**En la mayoría de las plataformas basta un comando de terminal, y solo Linux ofrece una app de escritorio de doble clic.** En el primer arranque la contraseña de administrador se imprime en el registro, y un navegador que acceda por algo distinto de localhost o HTTPS necesita `AUTH_COOKIE_SECURE=false` o el inicio de sesión falla en silencio, según el README.',
        ],
        columns: ['Plataforma', 'Dónde conseguirlo'],
        rows: [
          {
            'Plataforma': 'Cualquier sistema (Docker)',
            'Dónde conseguirlo': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'Plataforma': 'Cualquier sistema (Node.js 24+)',
            'Dónde conseguirlo': '`npx @libredb/studio`',
          },
          {
            'Plataforma': 'macOS',
            'Dónde conseguirlo': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'Plataforma': 'Windows',
            'Dónde conseguirlo': '`winget install LibreDB.Studio` (zip con Node.js propio)',
          },
          {
            'Plataforma': 'Escritorio Linux',
            'Dónde conseguirlo': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            'Plataforma': 'Extensión de VS Code',
            'Dónde conseguirlo': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'Plataforma': 'Código fuente',
            'Dónde conseguirlo': '[libredb/libredb-studio en GitHub](https://github.com/libredb/libredb-studio) (MIT)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde conseguirlo': '[libredb.org](https://libredb.org) (documentación, seguridad y demo)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde conseguirlo': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (del 19 de octubre de 2026)',
          },
        ],
        note: 'Versión revisada: 2.5.0, publicada el 20 de diciembre de 2026; el repositorio recibió su último commit el 22 de diciembre de 2026 (la 1.0.0 salió el 17 de octubre de 2026). Hace falta un terminal, salvo para la aplicación de escritorio de Linux, y Docker o Node.js 24+ debe estar disponible para las dos primeras filas. El README también menciona Helm, Snap, paquetes deb y rpm, un operador de OpenShift y despliegues con un clic, que no se probaron. Antes de actualizar desde la 1.x, lee las notas de la versión: la 2.0.0 pide una copia de seguridad del almacenamiento del servidor porque la 1.3.0 no puede leer las credenciales guardadas por la 2.x, y una conexión sin modo TLS ahora se abre con verificación del certificado (`verify-full`) cuando el motor lo ofrece; las notas de la 2.4.0 añaden pasos para instalaciones OIDC. Según el sitio, las correcciones de seguridad solo salen para la última versión. Su demo en vivo es una cuenta compartida en la que, según el sitio, nada de lo que dejes permanece privado. Tras iniciar el contenedor, abre `http://localhost:3000`; en macOS, ejecuta `brew trust libredb/tap` antes del comando de instalación; según la guía de distribución, el zip de Windows incluye su propio Node.js.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Precio y licencia',
        content: [
          '**LibreDB Studio es gratuito: el sitio afirma «MIT license. All of it, nothing held back» y «no paid edition, no hosted offering, and no capability held back».** El inicio de sesión único, el control de acceso por roles, el registro de auditoría y las funciones de IA vienen todos en la versión MIT.',
          'LibreDB Platform, aparte, una capa autoalojada para gobernar el acceso a las bases de datos, es «paid beyond 4 seats», con una licencia gratuita para 1 administrador y 3 usuarios durante 12 meses. Según su página, es de código disponible bajo la Elastic License 2.0 y no arranca sin una clave de licencia. La página no da precio y dice que se envía un presupuesto según el número de puestos que necesites.',
        ],
        note: 'Los proveedores de IA en la nube facturan aparte: las API de Gemini, OpenAI y similares las cobra el proveedor, mientras que un modelo local de Ollama solo cuesta tu propio hardware. El README indica que Studio tiene licencia MIT y que una dependencia, elkjs, está bajo EPL-2.0.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones e IA',
        content: [
          '**El editor es el producto principal; la capa de IA se sitúa encima y permanece apagada hasta que configuras un modelo.** Los puntos siguientes proceden del README, del sitio web y de la documentación del proyecto.',
        ],
        items: [
          '**Editor.** Autocompletado consciente del esquema, pestañas y consultas guardadas, paleta de comandos, planes EXPLAIN visuales cuando el motor los admite, diagramas ER interactivos, diferencias de esquema con SQL de migración generado y una cuadrícula de resultados con filtros, tabla dinámica, gráficos y exportación a CSV, JSON o SQL.',
          '**Motores.** 41 motores mediante una sola interfaz según el recuento del sitio; la lista de proveedores del README, generada a partir de los paquetes incluidos, nombra 44 entradas, incluido el almacén LibreDB integrado. Entre ellos están PostgreSQL, MySQL, Oracle, SQL Server, SQLite, DuckDB, MongoDB, Redis, ClickHouse, Snowflake, BigQuery, Kafka y Kubernetes, y muchos son de solo lectura por diseño, como Kafka, Prometheus y Kubernetes. Artículos de terceros del otoño de 2026 citan 16 o 46 motores, contados en fechas y de formas distintas; desde la 2.0.0 cada motor viene de su propio paquete de proveedor.',
          '**Agente de base de datos.** Según el README, indicas un objetivo, el agente redacta SQL, lee los resultados y escribe un informe cuyas afirmaciones los citan. La guía del agente dice que es de solo lectura: las escrituras las rechaza la sesión de solo lectura del motor o Studio antes de enviarse, y en PostgreSQL la noticia del proyecto en postgresql.org describe una transacción de solo lectura (BEGIN READ ONLY). Una ejecución se limita a entre 18 y 45 sentencias y 200 filas por lectura. Según la guía del agente, no ejecuta sus recomendaciones; la única excepción es una autoejecución opcional de una respuesta de Analyze en tu editor, que pide tu consentimiento en cada ejecución y solo ocurre si la ejecución ya corrió esa misma sentencia, su plan parece barato y su propia ejecución tardó 2 segundos o menos. El modo Agent necesita un modelo que pueda llamar a herramientas; el modo Plan, que solo redacta una sentencia para que la ejecutes tú, se abre en cada conexión.',
          '**Cobertura del agente.** El modo Agent solo funciona en los motores cuyo paquete de proveedor lo concede. El sitio enumera siete (PostgreSQL, MySQL y MariaDB, SQLite, DuckDB, SQL Server, MongoDB y Kubernetes) y dice que Oracle y Couchbase no tienen; las notas de la 1.3.0 del 10 de noviembre de 2026 añaden lecturas en 13 motores más, entre ellos Kafka, Prometheus y Trino. El pie del sitio aún muestra la versión 1.2.0, así que su lista puede ir retrasada.',
          '**Modelos locales.** El proyecto publica una lista de 51 modelos que superaron su propia medición del modo Agent (seis superficies, cinco ejecuciones superadas consecutivas cada una, con su base de datos de ejemplo), todos menos uno como etiquetas de Ollama, como qwen3:4b, qwen2.5:7b, gemma4:12b y gpt-oss:20b. Los tiempos medidos proceden de un solo Apple M5 Max con 64 GB y Ollama 0.32.13 y 0.33.0 para la mayoría de los modelos; el proyecto los llama un límite inferior y dice que lo que se traslada es aprobar o suspender. Es información aportada por el proyecto; PromptQuorum no la reprodujo.',
          '**Otros ayudantes de IA.** Análisis de riesgo antes de ejecutar sentencias destructivas, resúmenes de EXPLAIN en lenguaje sencillo y perfiles de datos redactados por IA.',
          '**Almacenamiento.** Por defecto (`STORAGE_PROVIDER=local`) las conexiones, las consultas guardadas y el historial viven en el localStorage del navegador; `sqlite` o `postgres` los traslada al servidor con un espacio de trabajo privado por usuario con sesión iniciada. En un contenedor, el archivo SQLite necesita un volumen o se pierde al sustituir el contenedor, según la guía de almacenamiento.',
          '**Gobernanza.** Inicio de sesión único OIDC con PKCE, cuentas locales con códigos de dos factores y passkeys, control de acceso basado en roles, registro de auditoría y un servidor MCP desactivado por defecto; las operaciones del agente de IA y de MCP aparecen en la pista de auditoría.',
        ],
        note: 'Según la guía del agente, el agente forma parte solo de la aplicación independiente; el paquete npm integrado no lo incluye.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**Sin modelo configurado no hay agente ni función de IA, así que, según la guía de flujo de datos del proyecto, nada sale hacia un proveedor de modelos; con Ollama o un endpoint personalizado configurado, la IA está activa incluso sin clave de API.** Cada solicitud al modelo va al único proveedor que configuras. En modo Agent, ese proveedor recibe tu objetivo, un inventario del esquema de hasta 6000 caracteres, las relaciones entre objetos (solo nombres) y, por cada lectura que pide el modelo, hasta 200 filas; según la guía, las credenciales de la base de datos nunca se envían. Con un modelo alojado, la página de seguridad dice «A cloud LLM sees the query». El resumen de IA del perfilador de datos envía además el mínimo y el máximo de cada columna, que son valores reales de tus datos.',
          'La página de seguridad recomienda ejecutar la IA contra un Ollama o LM Studio local con datos sensibles. También enumera sus propios límites: los datos de conexión, incluidas las contraseñas de bases de datos y las claves SSH, quedan sin cifrar en el localStorage del navegador sea cual sea el proveedor de almacenamiento. Con almacenamiento sqlite o postgres, la copia del servidor se cifra con AES-256-GCM, pero la API de almacenamiento devuelve las contraseñas guardadas en texto claro a su propietario. En el inicio de sesión local en modo env las contraseñas se comparan sin hash, y el enmascarado de columnas sensibles es una función de pantalla, no un límite de seguridad. La política de privacidad del sitio cubre solo el sitio, que carga Google Analytics y Meta Pixel tras el consentimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas son declaraciones del propio proyecto. PromptQuorum no auditó el código, no inspeccionó el tráfico de red ni probó la ruta con modelos locales.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos que manejan muchos tipos de bases de datos y quieren un editor autoalojado con inicio de sesión único y registro de auditoría.**',
          '**Desarrolladores que quieren ayuda de IA con SQL pero necesitan que el modelo se quede en su propio hardware.**',
          '**Quienes prefieren una herramienta de navegador a instalar un cliente de escritorio en cada equipo.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**La vía de los modelos locales.** El proyecto lista 51 modelos que superaron su propia medición del modo Agent, ejecutada en un solo Apple M5 Max con 64 GB (según el proyecto); PromptQuorum no ejecutó ninguno. El propio proyecto dice que la medición no cubre otras bases de datos, esquemas mayores ni si el SQL era correcto, así que el SQL útil en tu hardware sigue sin probarse.',
          '**Telemetría del producto.** La política de privacidad cubre solo el sitio. Según la guía de flujo de datos, las demás conexiones salientes del servidor van a hosts que configura el operador (bases de datos, emisor OIDC, proveedor de modelos), salvo la dirección por defecto de OpenAI y, con npx, una descarga única por versión desde GitHub; PromptQuorum no inspeccionó el tráfico de red.',
          '**Profundidad por motor.** El sitio señala límites por motor, como la ausencia de acción EXPLAIN en SQL Server o de agente en Oracle; no se ejercitó ninguno de los motores.',
          '**Declaraciones de seguridad.** Las sumas de verificación, los análisis y los controles de roles de la página de seguridad son afirmaciones del proyecto y no se auditaron.',
          '**Actualizaciones.** Las notas de la 2.0.0 a la 2.4.0 listan pasos obligatorios como copias del almacenamiento; no se hizo ninguna actualización.',
          '**Listados de terceros.** El README dice que proyectos de bases de datos citan Studio en su documentación; la página de MariaDB, por ejemplo, lo llama software de terceros que MariaDB no prueba, valida ni soporta.',
          '**Calidad en uso real.** No se probaron la velocidad, la calidad del editor, el comportamiento con resultados grandes ni las vistas móviles.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[Tabby](/es/power-local-llm/tabby-review)',
            'Plataformas': 'Servidor autoalojado, plugins de IDE',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Asistente autoalojado de autocompletado de código para editores; no es un cliente de bases de datos',
          },
          {
            'App': '[Continue.dev](/es/power-local-llm/continue-dev-review)',
            'Plataformas': 'VS Code, JetBrains',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Asistente de programación de código abierto en el IDE que funciona con modelos locales mediante Ollama',
          },
          {
            'App': '[Cline](/es/power-local-llm/cline-review)',
            'Plataformas': 'VS Code',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Agente de programación autónomo dentro de VS Code que puede editar archivos y ejecutar comandos',
          },
          {
            'App': '[Aider](/es/power-local-llm/aider-review)',
            'Plataformas': 'Terminal',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Herramienta de pair programming en la terminal que edita un repositorio git con modelos locales o en la nube',
          },
          {
            'App': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'Plataformas': 'Aplicación de escritorio (multiplataforma)',
            'Precio / licencia': 'Gratis (Community) / Apache 2.0; versiones Pro',
            'Diferencia clave': 'Un cliente de bases de datos que instalas en cada equipo, más adecuado si no quieres ejecutar un servidor; según su README, el chat de IA de Community ofrece OpenAI (endpoint personalizado) y Copilot, y el soporte nativo de Ollama figura para las versiones Pro',
          },
          {
            'App': '[Chat2DB](/es/power-local-llm/chat2db-review)',
            'Plataformas': 'Escritorio (macOS, Windows, Linux), Docker',
            'Precio / licencia': 'Community gratis / código disponible',
            'Diferencia clave': 'Cliente de bases de datos con IA e instaladores para macOS y Windows, que LibreDB Studio no tiene; según su LICENSE, la edición Community desde la 5.3.0 es una Apache 2.0 modificada con condiciones adicionales, y su IA usa un modelo que conectas tú mismo',
          },
        ],
        note: 'DBeaver y Chat2DB son clientes de bases de datos como LibreDB Studio; Tabby, Continue.dev, Cline y Aider no son editores de bases de datos, sino las herramientas reseñadas más cercanas de la misma categoría del directorio, todas pensadas para ayuda de IA con el código. Los detalles de la competencia cambian a menudo; confirma precio, licencia y plataformas en la página de cada app (detalles de DBeaver y Chat2DB leídos el 22 de diciembre de 2026).',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿LibreDB Studio envía mis datos a la nube?',
            a: 'Según la guía de flujo de datos del proyecto, no por defecto: sin modelo configurado la IA está apagada y nada va a un proveedor de modelos; PromptQuorum no inspeccionó el tráfico de red. Si eliges Gemini u OpenAI, la consulta y el contexto del esquema van a ese proveedor, y en modo Agent también las filas que devuelve cada lectura (hasta 200).',
          },
          {
            q: '¿Qué bases de datos puede leer el agente de IA?',
            a: 'El modo Agent solo funciona en los motores cuyo paquete de proveedor lo permite: el sitio enumera PostgreSQL, MySQL y MariaDB, SQLite, DuckDB, SQL Server, MongoDB y Kubernetes, y las notas de la 1.3.0 añaden trece más, como Kafka, Prometheus y Trino. En los demás motores, el modo Plan sigue redactando SQL para que lo ejecutes tú.',
          },
          {
            q: '¿LibreDB Studio es gratis para uso comercial?',
            a: 'Studio tiene licencia MIT, que permite el uso comercial; la capa de gobernanza Platform, aparte, es de código disponible bajo la Elastic License 2.0 y de pago a partir de 5 puestos.',
          },
          {
            q: '¿Puedo ejecutarlo sin Docker?',
            a: 'Sí: con `npx @libredb/studio` y Node.js 24+, con Homebrew, con winget o con la app de escritorio de Linux, según el README.',
          },
          {
            q: '¿Qué modelos locales lista el proyecto para el modo Agent?',
            a: 'Su documentación lista 51 modelos que superaron su propia medición, todos menos uno como etiquetas de Ollama, entre ellos qwen3:4b, qwen2.5:7b, gemma4:12b y gpt-oss:20b. Los tiempos proceden de un solo Apple M5 Max con 64 GB, y PromptQuorum no los reprodujo.',
          },
          {
            q: '¿Qué debo hacer antes de actualizar de la 1.x a la 2.x?',
            a: 'Haz primero una copia del almacenamiento del servidor: según las notas de la 2.0.0, la 1.3.0 no puede leer las credenciales guardadas por la 2.x, y una conexión sin modo TLS ahora se abre con verificación del certificado cuando el motor lo ofrece. Las notas de la 2.4.0 añaden pasos para instalaciones OIDC.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'LibreDB Studio es un editor SQL de código abierto muy amplio, con una capa de IA opcional que se puede apuntar a un modelo local. Las fuentes lo describen con claridad, incluidos sus propios límites de seguridad, y la licencia de Studio es una simple MIT. El proyecto avanza rápido, de la 1.0.0 el 17 de octubre a la 2.5.0 el 20 de diciembre de 2026, con varias versiones que exigen acciones al actualizar, así que lee las notas antes de actualizar. Encaja con equipos que quieren un editor autoalojado para muchos motores; la vía de IA local, la telemetría y la calidad diaria no se probaron, y el agente solo funciona en los motores que lo conceden. Si buscas ayuda de IA para el código y no para bases de datos, compara [Tabby](/es/power-local-llm/tabby-review) o [Continue.dev](/es/power-local-llm/continue-dev-review); para un cliente de escritorio con chat de IA, mira DBeaver o [Chat2DB](/es/power-local-llm/chat2db-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de LibreDB Studio](https://libredb.org) — descripción del producto, motores, licencia y canales de distribución, leído el 22 de diciembre de 2026.',
          '[Modelo de seguridad de LibreDB](https://libredb.org/security/) — autenticación, almacenamiento de credenciales y flujo de datos de la IA, leído el 22 de diciembre de 2026.',
          '[Política de privacidad de LibreDB](https://libredb.org/privacy-policy/) — datos del sitio, operador y conservación; versión del 19 de octubre de 2026.',
          '[Página de LibreDB Platform](https://libredb.org/platform/) — la capa de gobernanza de pago, su licencia y su nivel gratuito, leído el 22 de diciembre de 2026.',
          '[libredb/libredb-studio en GitHub](https://github.com/libredb/libredb-studio) — README, licencia y actividad del repositorio, leído el 22 de diciembre de 2026.',
          '[Versiones de LibreDB Studio](https://github.com/libredb/libredb-studio/releases) — notas de versión de la 1.0.0 a la 2.5.0 (20 de diciembre de 2026), leído el 22 de diciembre de 2026.',
          '[Flujo de datos del agente](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — lo que recibe un proveedor de modelos, leído el 22 de diciembre de 2026.',
          '[Guía del agente](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — modos, flujos de trabajo y límites, leído el 22 de diciembre de 2026.',
          '[Modelos en modo Agent](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — la lista del proyecto de 51 modelos medidos, leído el 22 de diciembre de 2026.',
          '[Guía de almacenamiento](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — almacenamiento en el navegador, SQLite y PostgreSQL, leído el 22 de diciembre de 2026.',
          '[Guía de distribución](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — canales de instalación y el zip de Windows, leído el 22 de diciembre de 2026.',
          '[LibreDB Studio para VS Code](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — ficha del marketplace, leído el 22 de diciembre de 2026.',
          '[Noticia del proyecto PostgreSQL](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — publicada por LibreDB el 20 de agosto de 2026 (versión 0.12.0), describe ejecuciones de solo lectura en PostgreSQL.',
          '[Documentación de MariaDB: LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — lo describe como software de terceros, leído el 22 de diciembre de 2026.',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — artículo de noticias del 9 de septiembre de 2026 que cita 16 motores.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — artículo del 3 de octubre de 2026 cuyo título cita 46 bases de datos.',
          '[DBeaver en GitHub](https://github.com/dbeaver/dbeaver) — README con licencia y proveedores de IA, leído el 22 de diciembre de 2026.',
          '[Chat2DB en GitHub](https://github.com/OtterMind/Chat2DB) — licencia y plataformas, leído el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Tabby](/es/power-local-llm/tabby-review) — un asistente autoalojado de autocompletado de código.',
          '[Reseña de Continue.dev](/es/power-local-llm/continue-dev-review) — un asistente de IDE de código abierto que funciona con Ollama.',
          '[Reseña de Cline](/es/power-local-llm/cline-review) — un agente de programación autónomo para VS Code.',
          '[Reseña de Aider](/es/power-local-llm/aider-review) — pair programming en la terminal con modelos locales o en la nube.',
          '[Reseña de Chat2DB](/es/power-local-llm/chat2db-review) — un cliente de bases de datos con IA e instaladores de escritorio.',
          '[Reseña de Grist](/es/power-local-llm/grist-review) — una hoja de cálculo relacional de código abierto que combina columnas de base de datos con fórmulas.',
          '[LLM locales para desarrollo de código: comparativa](/es/power-local-llm/local-llm-code-development-compared) — la comparativa de la categoría.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-fr.webp',
    title: 'Test de LibreDB Studio : éditeur SQL open source avec agent IA local facultatif',
    seoTitle: 'Test de LibreDB Studio : éditeur SQL avec agent IA local',
    intro:
      'LibreDB Studio est un éditeur de bases de données sous licence MIT, disponible sur [libredb.org](https://libredb.org), qui fonctionne dans le navigateur et se déploie à côté de vos données avec Docker, npx ou un gestionnaire de paquets. Le projet liste 41 moteurs de bases de données derrière une seule interface et ajoute une couche d\'IA facultative qui peut utiliser un modèle Ollama local plutôt qu\'une API cloud. Ce test reflète le site web, sa page de sécurité, le dépôt GitHub public et sa documentation, tels que lus le 22 décembre 2026 (version 2.5.0) ; PromptQuorum n\'a pas testé le logiciel en pratique.',
    metaDescription:
      'Test de LibreDB Studio : éditeur SQL gratuit (MIT) dans le navigateur listant 41 moteurs de bases de données, avec agent IA facultatif pour Ollama local.',
    twitterDescription:
      'Test de LibreDB Studio : éditeur SQL open source dans le navigateur qui liste 41 moteurs de bases de données, avec un agent IA facultatif utilisable avec un modèle Ollama local. Ce que confirment les sources et ce qui reste non testé.',
    audience:
      'Développeurs et équipes data qui veulent un seul éditeur SQL auto-hébergé pour de nombreuses bases et se demandent si ses fonctions d\'IA peuvent rester sur des modèles locaux.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test de LibreDB Studio',
    targetKeywords: [
      'test libredb studio',
      'libredb studio',
      'éditeur sql open source',
      'éditeur de base de données auto-hébergé',
      'ide base de données ollama',
      'assistant sql ia llm local',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio est un éditeur SQL gratuit et auto-hébergé qui, selon sa description, se connecte à 41 moteurs de bases de données depuis un seul onglet et peut envoyer ses questions d\'IA à un modèle Ollama local.** L\'IA reste désactivée tant que vous ne configurez pas de modèle.',
    quickAnswerTop: {
      fr: {
        question: 'LibreDB Studio peut-il utiliser un LLM local pour ses fonctions d\'IA ?',
        answer:
          'Oui, d\'après son README et sa page de sécurité : vous pouvez le pointer vers Ollama, LM Studio ou tout point d\'accès compatible OpenAI, et sans modèle configuré l\'IA est désactivée. Le projet liste aussi 51 modèles mesurés pour le mode Agent, tous sauf un sous forme de tags Ollama ; PromptQuorum n\'en a testé aucun.',
        bullets: [
          'Studio est sous licence MIT et gratuit ; une couche Platform distincte de gouvernance des accès est payante au-delà de 4 places.',
          'L\'installation tient en une commande (Docker ou npx) ; seul Linux dispose d\'une application de bureau à double-clic.',
          'Les modèles hébergés comme Gemini ou OpenAI voient votre requête et le schéma, et en mode Agent jusqu\'à 200 lignes par lecture.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que LibreDB Studio ?', anchor: 'what-is-libredb' },
      { label: 'Où le trouver', anchor: 'get-it' },
      { label: 'Prix et licence', anchor: 'plans-and-pricing' },
      { label: 'Fonctions et IA', anchor: 'key-features' },
      { label: 'Confidentialité et flux de données', anchor: 'privacy' },
      { label: 'À qui il s\'adresse', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio est un éditeur SQL open source qui s\'exécute dans le navigateur à côté de vos bases de données et propose un assistant et un agent IA pouvant utiliser un modèle local.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le lancez avec une commande, l\'ouvrez dans un navigateur, ajoutez des connexions à vos bases et écrivez des requêtes ; si vous connectez aussi un modèle, par exemple servi par Ollama, il peut expliquer les plans d\'exécution et rédiger du SQL.',
          },
        ],
        items: [
          'Portée : une seule interface pour 41 moteurs selon le décompte du site (la liste des fournisseurs du README en nomme désormais 44), de PostgreSQL, MySQL et SQLite à MongoDB, Redis, ClickHouse et Kubernetes.',
          'Agent : l\'agent de base de données en lecture seule ne tourne que sur les moteurs qui l\'autorisent ; le site en cite sept, et les notes de version 1.3.0 en ajoutent treize, dont Kafka, Prometheus et Trino.',
          'Version : la 2.5.0 est sortie le 20 décembre 2026 (la 1.0.0 le 17 octobre 2026), et le dépôt a reçu son dernier commit le 22 décembre 2026.',
          'Opérateur : la politique de confidentialité du site nomme Sekoya Grup Bilisim ve Teknoloji Ltd. Sti., enregistrée en Turquie.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test s\'appuie sur le site officiel, sa page de sécurité, le dépôt GitHub public et sa documentation, lus le 22 décembre 2026. Il n\'a impliqué ni utilisation pratique, ni benchmark, ni test de sécurité.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'Qu\'est-ce que LibreDB Studio ?',
        content: [
          '**Selon son site, LibreDB Studio est « l\'éditeur de bases de données qui se déploie à côté de vos données » : une application web que vous exécutez sous forme de conteneur, de chart Helm ou de paquet npm au lieu d\'installer un client sur chaque portable.** Vous l\'ouvrez dans un navigateur, y compris sur un téléphone ou une tablette, et travaillez sur les tables, requêtes et schémas dans un éditeur SQL basé sur Monaco, le même cœur d\'éditeur que VS Code.',
          'C\'est avant tout un outil de bases de données, pas un produit d\'IA. Les fonctions d\'IA forment une couche facultative : un assistant adossé à un modèle qui explique les plans d\'exécution et profile les tables, et un agent qui rédige des requêtes en lecture seule et écrit un rapport avec citations. Elles acceptent Gemini, OpenAI, Ollama ou tout point d\'accès compatible OpenAI. Ce test ne couvre que LibreDB Studio, gratuit et sous licence MIT, pas la LibreDB Platform distincte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le trouver',
        content: [
          '**Sur la plupart des plateformes, une commande de terminal suffit, et seul Linux propose une application de bureau à double-clic.** Au premier démarrage, le mot de passe administrateur est affiché dans le journal, et un navigateur qui y accède autrement que par localhost ou HTTPS a besoin de `AUTH_COOKIE_SECURE=false`, faute de quoi la connexion échoue silencieusement, selon le README.',
        ],
        columns: ['Plateforme', 'Où le trouver'],
        rows: [
          {
            'Plateforme': 'Tout système (Docker)',
            'Où le trouver': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'Plateforme': 'Tout système (Node.js 24+)',
            'Où le trouver': '`npx @libredb/studio`',
          },
          {
            'Plateforme': 'macOS',
            'Où le trouver': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'Plateforme': 'Windows',
            'Où le trouver': '`winget install LibreDB.Studio` (zip avec Node.js privé)',
          },
          {
            'Plateforme': 'Bureau Linux',
            'Où le trouver': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            'Plateforme': 'Extension VS Code',
            'Où le trouver': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'Plateforme': 'Code source',
            'Où le trouver': '[libredb/libredb-studio sur GitHub](https://github.com/libredb/libredb-studio) (MIT)',
          },
          {
            'Plateforme': 'Site web',
            'Où le trouver': '[libredb.org](https://libredb.org) (documentation, sécurité et démo)',
          },
          {
            'Plateforme': 'Politique de confidentialité',
            'Où le trouver': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (version du 19 octobre 2026)',
          },
        ],
        note: 'Version examinée : 2.5.0, publiée le 20 décembre 2026 ; le dépôt a reçu son dernier commit le 22 décembre 2026 (la 1.0.0 date du 17 octobre 2026). Un terminal est nécessaire, sauf pour l\'application de bureau Linux, et Docker ou Node.js 24+ doit être disponible pour les deux premières lignes. Le README mentionne aussi Helm, Snap, des paquets deb et rpm, un opérateur OpenShift et des déploiements en un clic, non testés. Avant de passer de la 1.x à la 2.x, lisez les notes de version : la 2.0.0 demande une sauvegarde du stockage serveur, car la 1.3.0 ne peut pas lire les identifiants enregistrés par la 2.x, et une connexion sans mode TLS est désormais ouverte avec vérification du certificat (`verify-full`) lorsque le moteur le propose ; les notes de la 2.4.0 ajoutent des étapes pour les installations OIDC. Selon le site, les correctifs de sécurité ne sortent que pour la dernière version. Sa démo en ligne est un compte partagé où, d\'après le site, rien de ce que vous laissez ne reste privé. Une fois le conteneur démarré, ouvrez `http://localhost:3000` ; sous macOS, exécutez `brew trust libredb/tap` avant la commande d\'installation ; selon le guide de distribution, le zip Windows embarque son propre Node.js.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Prix et licence',
        content: [
          '**LibreDB Studio est gratuit : le site affirme « MIT license. All of it, nothing held back » et « no paid edition, no hosted offering, and no capability held back ».** L\'authentification unique, le contrôle d\'accès par rôles, le journal d\'audit et les fonctions d\'IA sont tous inclus dans la version MIT.',
          'La LibreDB Platform, distincte, une couche auto-hébergée de gouvernance de l\'accès aux bases, est « paid beyond 4 seats », avec une licence gratuite pour 1 administrateur et 3 utilisateurs pendant 12 mois. Selon sa page, elle est à code source disponible sous Elastic License 2.0 et ne démarre pas sans clé de licence. La page n\'indique aucun prix et précise qu\'un devis est envoyé pour le nombre de postes voulu.',
        ],
        note: 'Les fournisseurs d\'IA cloud facturent à part : les API Gemini, OpenAI et similaires sont facturées par le fournisseur, tandis qu\'un modèle Ollama local ne coûte que votre propre matériel. Le README indique que Studio est sous licence MIT et qu\'une dépendance, elkjs, est sous EPL-2.0.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et IA',
        content: [
          '**L\'éditeur est le produit principal ; la couche d\'IA vient par-dessus et reste désactivée tant que vous ne configurez pas de modèle.** Les points ci-dessous proviennent du README, du site et de la documentation du projet.',
        ],
        items: [
          '**Éditeur.** Autocomplétion tenant compte du schéma, onglets et requêtes enregistrées, palette de commandes, plans EXPLAIN visuels lorsque le moteur les prend en charge, diagrammes ER interactifs, comparaison de schémas avec SQL de migration généré, et grille de résultats avec filtres, tableau croisé, graphiques et export CSV, JSON ou SQL.',
          '**Moteurs.** 41 moteurs via une seule interface selon le décompte du site ; la liste des fournisseurs du README, générée à partir des paquets inclus, compte 44 entrées, dont le stockage LibreDB embarqué. On y trouve PostgreSQL, MySQL, Oracle, SQL Server, SQLite, DuckDB, MongoDB, Redis, ClickHouse, Snowflake, BigQuery, Kafka et Kubernetes, et beaucoup sont en lecture seule par conception, comme Kafka, Prometheus et Kubernetes. Des articles tiers de l\'automne 2026 citent 16 ou 46 moteurs, comptés à des dates et selon des méthodes différentes ; depuis la 2.0.0, chaque moteur vient de son propre paquet fournisseur.',
          '**Agent de base de données.** Selon le README, vous énoncez un objectif, l\'agent rédige du SQL, lit les résultats et écrit un rapport dont les affirmations les citent. Le guide de l\'agent le dit en lecture seule : les écritures sont refusées par la session en lecture seule du moteur ou par Studio avant l\'envoi, et pour PostgreSQL l\'annonce du projet sur postgresql.org décrit une transaction en lecture seule (BEGIN READ ONLY). Une exécution est limitée à 18 à 45 instructions et 200 lignes par lecture. Selon le guide de l\'agent, elle n\'exécute pas ses recommandations ; la seule exception est une exécution automatique facultative d\'une réponse Analyze dans votre éditeur, qui demande votre accord à chaque exécution et n\'a lieu que si l\'exécution a déjà lancé exactement cette instruction, si son plan paraît peu coûteux et si sa propre exécution a pris 2 secondes ou moins. Le mode Agent exige un modèle capable d\'appeler des outils ; le mode Plan, qui se contente de rédiger une instruction que vous exécutez, est ouvert sur chaque connexion.',
          '**Couverture de l\'agent.** Le mode Agent ne tourne que sur les moteurs dont le paquet fournisseur l\'accorde. Le site en cite sept (PostgreSQL, MySQL et MariaDB, SQLite, DuckDB, SQL Server, MongoDB et Kubernetes) et indique qu\'Oracle et Couchbase n\'en ont pas ; les notes de la 1.3.0 du 10 novembre 2026 ajoutent des lectures sur 13 moteurs de plus, dont Kafka, Prometheus et Trino. Le pied de page du site affiche encore la version 1.2.0, sa liste peut donc être en retard.',
          '**Modèles locaux.** Le projet publie une liste de 51 modèles ayant réussi sa propre mesure du mode Agent (six surfaces, cinq exécutions réussies consécutives chacune, sur sa base d\'exemple), tous sauf un sous forme de tags Ollama comme qwen3:4b, qwen2.5:7b, gemma4:12b et gpt-oss:20b. Les temps mesurés viennent d\'un seul Apple M5 Max avec 64 Go et d\'Ollama 0.32.13 et 0.33.0 pour la plupart des modèles ; le projet les qualifie de borne inférieure et dit que seule la réussite ou l\'échec se transpose. Ces données sont rapportées par le projet ; PromptQuorum ne les a pas reproduites.',
          '**Autres assistants IA.** Analyse de risque avant l\'exécution d\'instructions destructrices, résumés EXPLAIN en langage clair et profils de données rédigés par l\'IA.',
          '**Stockage.** Par défaut (`STORAGE_PROVIDER=local`), connexions, requêtes enregistrées et historique restent dans le localStorage du navigateur ; `sqlite` ou `postgres` les déplace sur le serveur, avec un espace de travail privé par utilisateur connecté. Dans un conteneur, le fichier SQLite a besoin d\'un volume, faute de quoi il est perdu au remplacement du conteneur, selon le guide du stockage.',
          '**Gouvernance.** Authentification unique OIDC avec PKCE, comptes locaux avec codes à deux facteurs et clés d\'accès, contrôle d\'accès par rôles, journal d\'audit et serveur MCP désactivé par défaut ; les opérations de l\'agent d\'IA et de MCP apparaissent dans la piste d\'audit.',
        ],
        note: 'Selon le guide de l\'agent, l\'agent fait partie uniquement de l\'application autonome ; le paquet npm intégré n\'en contient pas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**Sans modèle configuré, il n\'y a ni agent ni fonction d\'IA, donc, selon le guide du flux de données du projet, rien ne part vers un fournisseur de modèle ; avec Ollama ou un point d\'accès personnalisé configuré, l\'IA est active même sans clé d\'API.** Chaque requête au modèle va au seul fournisseur que vous configurez. En mode Agent, ce fournisseur reçoit votre objectif, un inventaire du schéma de 6 000 caractères au plus, les relations entre objets (noms seulement) et, pour chaque lecture demandée par le modèle, jusqu\'à 200 lignes ; selon le guide, les identifiants de base de données ne sont jamais envoyés. Avec un modèle hébergé, la page de sécurité dit « A cloud LLM sees the query ». Le résumé IA du profileur de données envoie en plus le minimum et le maximum de chaque colonne, soit de vraies valeurs de vos données.',
          'La page de sécurité recommande d\'exécuter l\'IA avec un Ollama ou un LM Studio local pour les données sensibles. Elle liste aussi ses propres limites : les détails de connexion, y compris mots de passe de bases et clés SSH, restent non chiffrés dans le localStorage du navigateur quel que soit le fournisseur de stockage. Avec un stockage sqlite ou postgres, la copie du serveur est chiffrée en AES-256-GCM, mais l\'API de stockage renvoie les mots de passe enregistrés en clair à leur propriétaire. Dans la connexion locale en mode env, les mots de passe sont comparés sans hachage, et le masquage d\'affichage des colonnes sensibles est une fonction d\'écran, non une frontière de sécurité. La politique de confidentialité du site ne couvre que le site, qui charge Google Analytics et Meta Pixel après consentement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s\'agit des déclarations du projet lui-même. PromptQuorum n\'a pas audité le code, inspecté le trafic réseau ni testé le chemin avec modèles locaux.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s\'adresse',
        items: [
          '**Les équipes qui gèrent de nombreux types de bases et veulent un éditeur auto-hébergé avec authentification unique et journal d\'audit.**',
          '**Les développeurs qui veulent une aide d\'IA pour le SQL mais doivent garder le modèle sur leur propre matériel.**',
          '**Ceux qui préfèrent un outil dans le navigateur à l\'installation d\'un client de bureau sur chaque poste.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Le chemin des modèles locaux.** Le projet liste 51 modèles ayant réussi sa propre mesure du mode Agent, exécutée sur un seul Apple M5 Max avec 64 Go (rapporté par le projet) ; PromptQuorum n\'en a exécuté aucun. Le projet dit lui-même que la mesure ne couvre ni d\'autres bases, ni des schémas plus grands, ni l\'exactitude du SQL : un SQL exploitable sur votre matériel reste donc non testé.',
          '**Télémétrie du produit.** La politique de confidentialité ne couvre que le site. Selon le guide du flux de données, les autres connexions sortantes du serveur vont vers des hôtes que l\'exploitant configure (bases, émetteur OIDC, fournisseur de modèle), hors l\'adresse par défaut d\'OpenAI et, pour npx, un téléchargement par version depuis GitHub ; PromptQuorum n\'a pas inspecté le trafic réseau.',
          '**Profondeur par moteur.** Le site note des limites par moteur, comme l\'absence d\'action EXPLAIN sur SQL Server ou d\'agent sur Oracle ; aucun des moteurs n\'a été exercé.',
          '**Les déclarations de sécurité.** Les sommes de contrôle, analyses et contrôles de rôles de la page de sécurité sont des affirmations du projet et n\'ont pas été auditées.',
          '**Mises à niveau.** Les notes de version de la 2.0.0 à la 2.4.0 listent des étapes obligatoires comme les sauvegardes du stockage ; aucune mise à niveau n\'a été effectuée.',
          '**Listes de tiers.** Le README dit que des projets de bases de données citent Studio dans leur documentation ; la page de MariaDB, par exemple, le décrit comme un logiciel tiers que MariaDB ne teste, ne valide ni ne prend en charge.',
          '**La qualité à l\'usage.** La vitesse, la qualité de l\'éditeur, le comportement avec de gros résultats et les vues mobiles n\'ont pas été testés.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[Tabby](/fr/power-local-llm/tabby-review)',
            'Plateformes': 'Serveur auto-hébergé, extensions d\'IDE',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Assistant auto-hébergé de complétion de code pour éditeurs ; ce n\'est pas un client de base de données',
          },
          {
            'Application': '[Continue.dev](/fr/power-local-llm/continue-dev-review)',
            'Plateformes': 'VS Code, JetBrains',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Assistant de programmation open source dans l\'IDE, compatible avec les modèles locaux via Ollama',
          },
          {
            'Application': '[Cline](/fr/power-local-llm/cline-review)',
            'Plateformes': 'VS Code',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Agent de programmation autonome dans VS Code, capable de modifier des fichiers et d\'exécuter des commandes',
          },
          {
            'Application': '[Aider](/fr/power-local-llm/aider-review)',
            'Plateformes': 'Terminal',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Outil de pair programming en terminal qui modifie un dépôt git avec des modèles locaux ou cloud',
          },
          {
            'Application': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'Plateformes': 'Application de bureau (multiplateforme)',
            'Prix / licence': 'Gratuit (Community) / Apache 2.0 ; versions Pro',
            'Différence clé': 'Client de base de données à installer sur chaque poste, mieux adapté si vous ne voulez pas exploiter de serveur ; selon son README, le chat IA de la Community propose OpenAI (point d\'accès personnalisé) et Copilot, et la prise en charge native d\'Ollama est citée pour les versions Pro',
          },
          {
            'Application': '[Chat2DB](/fr/power-local-llm/chat2db-review)',
            'Plateformes': 'Bureau (macOS, Windows, Linux), Docker',
            'Prix / licence': 'Community gratuite / code source disponible',
            'Différence clé': 'Client de base de données avec IA et installeurs pour macOS et Windows, que LibreDB Studio n\'a pas ; selon sa LICENSE, l\'édition Community depuis la 5.3.0 est une Apache 2.0 modifiée avec conditions supplémentaires, et son IA utilise un modèle que vous connectez vous-même',
          },
        ],
        note: 'DBeaver et Chat2DB sont des clients de bases de données comme LibreDB Studio ; Tabby, Continue.dev, Cline et Aider ne sont pas des éditeurs de bases, mais les outils testés les plus proches dans la même catégorie du répertoire, tous conçus pour l\'aide d\'IA au code. Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la page de chaque application (détails de DBeaver et Chat2DB lus le 22 décembre 2026).',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LibreDB Studio envoie-t-il mes données dans le cloud ?',
            a: 'Selon le guide du flux de données du projet, pas par défaut : sans modèle configuré, l\'IA est désactivée et rien ne part vers un fournisseur de modèle ; PromptQuorum n\'a pas inspecté le trafic réseau. Si vous choisissez Gemini ou OpenAI, la requête et le contexte du schéma partent chez ce fournisseur, et en mode Agent les lignes renvoyées par chaque lecture aussi (200 au plus).',
          },
          {
            q: 'Quelles bases de données l\'agent d\'IA peut-il lire ?',
            a: 'Le mode Agent ne tourne que sur les moteurs dont le paquet fournisseur l\'autorise : le site cite PostgreSQL, MySQL et MariaDB, SQLite, DuckDB, SQL Server, MongoDB et Kubernetes, et les notes de la 1.3.0 en ajoutent treize, comme Kafka, Prometheus et Trino. Sur les autres moteurs, le mode Plan rédige toujours du SQL que vous exécutez vous-même.',
          },
          {
            q: 'LibreDB Studio est-il gratuit pour un usage commercial ?',
            a: 'Studio est sous licence MIT, qui autorise l\'usage commercial ; la couche de gouvernance Platform, distincte, est à code source disponible sous Elastic License 2.0 et payante au-delà de 4 postes.',
          },
          {
            q: 'Puis-je l\'exécuter sans Docker ?',
            a: 'Oui : avec `npx @libredb/studio` et Node.js 24+, avec Homebrew, winget ou l\'application de bureau Linux, d\'après le README.',
          },
          {
            q: 'Quels modèles locaux le projet liste-t-il pour le mode Agent ?',
            a: 'Sa documentation liste 51 modèles ayant réussi sa propre mesure, tous sauf un sous forme de tags Ollama, dont qwen3:4b, qwen2.5:7b, gemma4:12b et gpt-oss:20b. Les temps viennent d\'un seul Apple M5 Max avec 64 Go, et PromptQuorum ne les a pas reproduits.',
          },
          {
            q: 'Que faire avant de passer de la 1.x à la 2.x ?',
            a: 'Sauvegardez d\'abord le stockage serveur : selon les notes de la 2.0.0, la 1.3.0 ne peut pas lire les identifiants enregistrés par la 2.x, et une connexion sans mode TLS est désormais ouverte avec vérification du certificat lorsque le moteur le propose. Les notes de la 2.4.0 ajoutent des étapes pour les installations OIDC.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LibreDB Studio est un éditeur SQL open source très large, doté d\'une couche d\'IA facultative qu\'on peut diriger vers un modèle local. Les sources le décrivent clairement, y compris ses propres limites de sécurité, et la licence de Studio est une simple MIT. Le projet avance vite, de la 1.0.0 le 17 octobre à la 2.5.0 le 20 décembre 2026, avec plusieurs versions qui demandent une action à la mise à niveau : lisez donc les notes de version avant de mettre à jour. Il convient aux équipes qui veulent un éditeur auto-hébergé pour de nombreux moteurs ; le chemin d\'IA locale, la télémétrie et la qualité au quotidien n\'ont pas été testés, et l\'agent ne tourne que sur les moteurs qui l\'accordent. Si vous cherchez une aide d\'IA pour le code plutôt que pour les bases de données, comparez [Tabby](/fr/power-local-llm/tabby-review) ou [Continue.dev](/fr/power-local-llm/continue-dev-review) ; pour un client de bureau avec chat IA, voyez DBeaver ou [Chat2DB](/fr/power-local-llm/chat2db-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de LibreDB Studio](https://libredb.org) — description du produit, moteurs, licence et canaux de distribution, lu le 22 décembre 2026.',
          '[Modèle de sécurité de LibreDB](https://libredb.org/security/) — authentification, stockage des identifiants et flux de données de l\'IA, lu le 22 décembre 2026.',
          '[Politique de confidentialité de LibreDB](https://libredb.org/privacy-policy/) — données du site, exploitant et conservation ; version du 19 octobre 2026.',
          '[Page LibreDB Platform](https://libredb.org/platform/) — la couche de gouvernance payante, sa licence et son niveau gratuit, lu le 22 décembre 2026.',
          '[libredb/libredb-studio sur GitHub](https://github.com/libredb/libredb-studio) — README, licence et activité du dépôt, lu le 22 décembre 2026.',
          '[Versions de LibreDB Studio](https://github.com/libredb/libredb-studio/releases) — notes de version de la 1.0.0 à la 2.5.0 (20 décembre 2026), lu le 22 décembre 2026.',
          '[Flux de données de l\'agent](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — ce qu\'un fournisseur de modèle reçoit, lu le 22 décembre 2026.',
          '[Guide de l\'agent](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — modes, workflows et limites, lu le 22 décembre 2026.',
          '[Modèles du mode Agent](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — la liste du projet de 51 modèles mesurés, lu le 22 décembre 2026.',
          '[Guide du stockage](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — stockage dans le navigateur, SQLite et PostgreSQL, lu le 22 décembre 2026.',
          '[Guide de distribution](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — canaux d\'installation et zip Windows, lu le 22 décembre 2026.',
          '[LibreDB Studio pour VS Code](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — fiche du marketplace, lu le 22 décembre 2026.',
          '[Annonce du projet PostgreSQL](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — publié par LibreDB le 20 août 2026 (version 0.12.0), décrit des exécutions en lecture seule sur PostgreSQL.',
          '[Documentation MariaDB : LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — le décrit comme un logiciel tiers, lu le 22 décembre 2026.',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — article d\'actualité du 9 septembre 2026 citant 16 moteurs.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — article du 3 octobre 2026 dont le titre cite 46 bases de données.',
          '[DBeaver sur GitHub](https://github.com/dbeaver/dbeaver) — README avec licence et fournisseurs d\'IA, lu le 22 décembre 2026.',
          '[Chat2DB sur GitHub](https://github.com/OtterMind/Chat2DB) — licence et plateformes, lu le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test de Tabby](/fr/power-local-llm/tabby-review) — un assistant auto-hébergé de complétion de code.',
          '[Test de Continue.dev](/fr/power-local-llm/continue-dev-review) — un assistant d\'IDE open source compatible avec Ollama.',
          '[Test de Cline](/fr/power-local-llm/cline-review) — un agent de programmation autonome pour VS Code.',
          '[Test d\'Aider](/fr/power-local-llm/aider-review) — pair programming en terminal avec des modèles locaux ou cloud.',
          '[Test de Chat2DB](/fr/power-local-llm/chat2db-review) — un client de bases de données avec IA et installeurs de bureau.',
          '[Test de Grist](/fr/power-local-llm/grist-review) — un tableur relationnel open source qui associe colonnes de base de données et formules.',
          '[LLM locaux pour le développement de code : comparatif](/fr/power-local-llm/local-llm-code-development-compared) — le comparatif de la catégorie.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-ja.webp',
    title: 'LibreDB Studioレビュー：ローカルAIエージェントも使えるオープンソースSQLエディタ',
    seoTitle: 'LibreDB Studioレビュー：AI対応SQLエディタ',
    intro:
      'LibreDB Studioは、[libredb.org](https://libredb.org)で提供されるMITライセンスのデータベースエディタです。ブラウザで動作し、Docker、npx、パッケージマネージャーでデータの隣にデプロイします。プロジェクトは41種類のデータベースエンジンを1つの画面で扱えるとしており、クラウドAPIの代わりにローカルのOllamaモデルを使える任意のAI機能が加わります。このレビューは、2026年12月22日（バージョン2.5.0）に確認した公式サイト、セキュリティページ、公開GitHubリポジトリ、ドキュメントの内容をまとめたもので、PromptQuorumは実際には試していません。',
    metaDescription:
      'LibreDB Studioレビュー：41種類のデータベースエンジンを挙げる無料のMITライセンス製ブラウザ型SQLエディタ。ローカルOllamaで動かせる任意のAIエージェントも解説します。',
    twitterDescription:
      'LibreDB Studioレビュー：41種類のデータベースエンジンを挙げるブラウザ型のオープンソースSQLエディタ。ローカルOllamaモデルも使える任意のAIエージェント付き。情報源が確認していることと未検証の点を整理します。',
    audience:
      '多数のデータベースに対応するセルフホスト型SQLエディタを探していて、AI機能をローカルモデルのまま使えるかを検討している開発者とデータチーム。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreDB Studio レビュー',
    targetKeywords: [
      'libredb studio レビュー',
      'libredb studio',
      'オープンソース sql エディタ',
      'セルフホスト データベース エディタ',
      'データベース ide ollama',
      'ai sql アシスタント ローカル llm',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studioは、無料でセルフホストできるSQLエディタで、公式の説明によれば1つのブラウザタブから41種類のデータベースエンジンに接続し、AIへの質問をローカルのOllamaモデルに送れます。** モデルを設定するまでAIはオフのままです。',
    quickAnswerTop: {
      ja: {
        question: 'LibreDB StudioのAI機能はローカルLLMで使えますか？',
        answer:
          'はい。READMEとセキュリティページによれば、Ollama、LM Studio、またはOpenAI互換のエンドポイントを指定でき、モデルを設定しなければAIは無効です。プロジェクトはAgentモード向けに測定した51モデルも公開しており、1つを除いてすべてOllamaのタグです。PromptQuorumはどれも試していません。',
        bullets: [
          'Studio自体はMITライセンスで無料です。アクセス管理用の別製品Platformは、5席目から有料です。',
          'セットアップはコマンド1つ（Dockerまたはnpx）で、ダブルクリックで入れられるデスクトップ版はLinuxだけです。',
          'GeminiやOpenAIなどのホスト型モデルには、クエリとスキーマが渡り、Agentモードでは1回の読み取りあたり最大200行も渡ります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'LibreDB Studioとは', anchor: 'what-is-libredb' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '料金とライセンス', anchor: 'plans-and-pricing' },
      { label: '機能とAI', anchor: 'key-features' },
      { label: 'プライバシーとデータの流れ', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '検証できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studioは、データベースの隣でブラウザ上で動くオープンソースのSQLエディタで、ローカルモデルも使えるAIアシスタントとエージェントを備えています。',
          },
          {
            type: 'plain-terms',
            text: 'コマンド1つで起動し、ブラウザで開いてデータベースへの接続を追加し、クエリを書きます。Ollamaなどで動くモデルも接続すれば、実行計画の説明やSQLの下書きもできます。',
          },
        ],
        items: [
          '対応範囲：サイトの数え方では41エンジンを1つの画面で扱えます（READMEのプロバイダー一覧は現在44件）。PostgreSQL、MySQL、SQLiteからMongoDB、Redis、ClickHouse、Kubernetesまで対応します。',
          'エージェント：読み取り専用のデータベースエージェントは、許可しているエンジンでのみ動きます。サイトは7つを挙げ、1.3.0のリリースノートはKafka、Prometheus、Trinoなど13を追加しています。',
          'バージョン：2.5.0は2026年12月20日に公開され（1.0.0は2026年10月17日）、リポジトリの最新コミットは2026年12月22日です。',
          '運営者：サイトのプライバシーポリシーは、トルコで登録されたSekoya Grup Bilisim ve Teknoloji Ltd. Sti.を挙げています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは、2026年12月22日に確認した公式サイト、セキュリティページ、公開GitHubリポジトリ、ドキュメントに基づいています。実機での利用、ベンチマーク、セキュリティテストは行っていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'LibreDB Studioとは',
        content: [
          '**公式サイトによれば、LibreDB Studioは「データの隣にデプロイされるデータベースエディタ」です。ノートPCごとにクライアントを入れる代わりに、コンテナ、Helmチャート、npmパッケージとして動かすWebアプリケーションです。** ブラウザ（スマートフォンやタブレットも可）で開き、VS Codeと同じエディタ基盤であるMonacoベースのSQLエディタで、テーブル、クエリ、スキーマを扱います。',
          '本質的にはデータベースツールであり、AI製品ではありません。AI機能は任意の層で、実行計画を説明しテーブルをプロファイルするモデル対応アシスタントと、読み取り専用のクエリを下書きして根拠付きのレポートを書くエージェントがあります。Gemini、OpenAI、Ollama、またはOpenAI互換のエンドポイントを使えます。このレビューが扱うのは無料でMITライセンスのLibreDB Studioのみで、別製品のLibreDB Platformは対象外です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**多くのプラットフォームではターミナルのコマンド1つで足り、ダブルクリックで使えるデスクトップアプリはLinuxだけです。** READMEによれば、初回起動時に管理者パスワードがログに出力されます。localhostやHTTPS以外でブラウザからアクセスする場合は`AUTH_COOKIE_SECURE=false`が必要で、設定しないとログインが何も表示されないまま失敗します。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': '全OS（Docker）',
            '入手先': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'プラットフォーム': '全OS（Node.js 24以上）',
            '入手先': '`npx @libredb/studio`',
          },
          {
            'プラットフォーム': 'macOS',
            '入手先': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'プラットフォーム': 'Windows',
            '入手先': '`winget install LibreDB.Studio`（Node.js同梱のzip）',
          },
          {
            'プラットフォーム': 'Linuxデスクトップ',
            '入手先': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases)（AppImage / .deb、x64 / arm64）',
          },
          {
            'プラットフォーム': 'VS Code拡張機能',
            '入手先': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[GitHubのlibredb/libredb-studio](https://github.com/libredb/libredb-studio)（MIT）',
          },
          {
            'プラットフォーム': '公式サイト',
            '入手先': '[libredb.org](https://libredb.org)（ドキュメント、セキュリティモデル、ライブデモ）',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/)（2026年10月19日付）',
          },
        ],
        note: '確認したバージョン：2.5.0（2026年12月20日公開）。リポジトリの最新コミットは2026年12月22日です（1.0.0は2026年10月17日公開）。Linuxデスクトップアプリ以外はターミナルが必要で、最初の2行ではDockerまたはNode.js 24以上が必要です。READMEにはHelm、Snap、debとrpmのパッケージ、OpenShiftオペレーター、ワンクリックデプロイも載っていますが、試していません。1.xからアップグレードする前にリリースノートを読んでください。2.0.0ではサーバーストレージのバックアップが求められ、1.3.0は2.xが保存した認証情報を読めません。TLSモード未指定の接続は、エンジンが対応していれば証明書検証あり（`verify-full`）で開かれるようになりました。2.4.0のノートにはOIDC環境向けの手順も追加されています。サイトによれば、セキュリティ修正は最新リリースにのみ提供されます。ライブデモは共有アカウントで、サイトによれば残したものは非公開になりません。コンテナの起動後は`http://localhost:3000`を開きます。macOSではインストールコマンドの前に`brew trust libredb/tap`を実行します。配布ガイドによれば、Windows用zipには専用のNode.jsが含まれます。日本語版のREADMEは[docs/i18n/README.ja.md](https://github.com/libredb/libredb-studio/blob/main/docs/i18n/README.ja.md)にあり、英語版READMEの翻訳で、食い違う場合は英語版が優先されるとされています。',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '料金とライセンス',
        content: [
          '**LibreDB Studioは無料です。サイトには「MIT license. All of it, nothing held back」「no paid edition, no hosted offering, and no capability held back」とあります。** シングルサインオン、ロールベースのアクセス制御、監査ログ、AI機能はすべてMIT版に含まれます。',
          '別製品のLibreDB Platformは、データベースへのアクセスを管理するセルフホスト型の層で、「paid beyond 4 seats」とされ、管理者1人とユーザー3人までは12か月間無料のライセンスがあります。ページによればElastic License 2.0のソース公開型で、ライセンスキーがないと起動しません。ページに価格はなく、必要な席数に応じて見積もりが送られると書かれています。',
        ],
        note: 'クラウドAIプロバイダーの料金は別です。GeminiやOpenAIなどのAPIはプロバイダーが課金し、ローカルのOllamaモデルでは自分のハードウェア費用だけがかかります。READMEはStudioがMITライセンスで、依存関係の1つであるelkjsはEPL-2.0だと述べています。',
      },
      features: {
        id: 'key-features',
        title: '機能とAI',
        content: [
          '**エディタが中核の製品で、AI層はその上に載り、モデルを設定するまでオフのままです。** 以下はREADME、サイト、プロジェクトのドキュメントに基づきます。',
        ],
        items: [
          '**エディタ。** スキーマを認識するオートコンプリート、タブと保存済みクエリ、コマンドパレット、エンジンが対応していれば視覚的なEXPLAINプラン、対話型ER図、移行SQLを生成するスキーマ差分、フィルター・ピボットテーブル・グラフ・CSV/JSON/SQLエクスポート付きの結果グリッド。',
          '**エンジン。** サイトの数え方では1つの画面で41エンジン。同梱パッケージから生成されるREADMEのプロバイダー一覧は、組み込みのLibreDBストアを含む44件です。PostgreSQL、MySQL、Oracle、SQL Server、SQLite、DuckDB、MongoDB、Redis、ClickHouse、Snowflake、BigQuery、Kafka、Kubernetesなどがあり、Kafka、Prometheus、Kubernetesのように設計上読み取り専用のものも多くあります。2026年秋のサードパーティ記事は16または46エンジンとしていますが、数えた時期と方法が違います。2.0.0以降、各エンジンは専用のプロバイダーパッケージから提供されます。',
          '**データベースエージェント。** READMEの説明では、目的を伝えるとエージェントがSQLを作成し、結果を読み、結果を引用したレポートを書きます。エージェントガイドによれば読み取り専用で、書き込みはエンジンの読み取り専用セッションまたはStudioが送信前に拒否します。PostgreSQLについては、プロジェクトがpostgresql.orgに載せたニュースが読み取り専用トランザクション（BEGIN READ ONLY）を説明しています。1回の実行は18〜45文と、読み取り1回あたり200行までに制限されています。エージェントガイドによれば、推奨内容は実行しません。例外はAnalyze実行の回答をエディタで自動実行する任意の機能だけで、実行ごとに同意を求め、実行がその文を自分で実行済みで、プランが低コストと読め、実行自体が2秒以内だった場合にのみ働きます。Agentモードにはツール呼び出しに対応したモデルが必要です。文を1つ作成して自分で実行するPlanモードは、どの接続でも開きます。',
          '**エージェントの対象範囲。** Agentモードは、プロバイダーパッケージが許可するエンジンでのみ動きます。サイトは7つ（PostgreSQL、MySQLとMariaDB、SQLite、DuckDB、SQL Server、MongoDB、Kubernetes）を挙げ、OracleとCouchbaseにはないと述べています。2026年11月10日の1.3.0リリースノートは、Kafka、Prometheus、Trinoを含むさらに13エンジンでの読み取りを追加しています。サイトのフッターはまだバージョン1.2.0を表示しているため、サイトの一覧は遅れている可能性があります。',
          '**ローカルモデル。** プロジェクトは、自身のAgentモード測定（6つの面、それぞれ5回連続で合格、同梱のサンプルデータベース使用）に合格した51モデルの一覧を公開しており、1つを除いてすべてqwen3:4b、qwen2.5:7b、gemma4:12b、gpt-oss:20bのようなOllamaタグです。測定時間は、64 GBのApple M5 Max 1台と、Ollama 0.32.13および0.33.0（大半のモデル）によるものです。プロジェクトはこれを下限と呼び、合否だけが他の環境に当てはまると述べています。これはプロジェクト自身の報告で、PromptQuorumは再現していません。',
          '**その他のAI補助。** 破壊的な文の実行前リスク分析、平易な言葉によるEXPLAINの要約、AIが書くデータプロファイル。',
          '**ストレージ。** 既定（`STORAGE_PROVIDER=local`）では、接続、保存済みクエリ、履歴はブラウザのlocalStorageにあります。`sqlite`または`postgres`にすると、サインインしたユーザーごとの非公開ワークスペースとしてサーバーに保存されます。ストレージガイドによれば、コンテナではSQLiteファイルにボリュームが必要で、ないとコンテナの入れ替え時に失われます。',
          '**ガバナンス。** PKCE対応のOIDCシングルサインオン、2要素コードとパスキー対応のローカルアカウント、ロールベースのアクセス制御、監査ログ、既定でオフのMCPサーバー。AIエージェントとMCPの操作は監査証跡に記録されます。',
        ],
        note: 'エージェントガイドによれば、エージェントはスタンドアロンアプリの一部のみで、組み込みのnpmパッケージには含まれません。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**モデルを設定しなければエージェントもAI機能もないため、プロジェクトのデータフローガイドによれば、モデルプロバイダーには何も送られません。OllamaやカスタムエンドポイントをAPIキーなしで設定すると、AIは有効になります。** モデルへのリクエストはすべて、設定した1つのプロバイダーに送られます。Agentモードでは、そのプロバイダーに目的、最大6,000文字のスキーマ一覧、オブジェクト間の関係（名前のみ）、モデルが求める読み取りごとに最大200行が渡ります。ガイドによれば、データベースの認証情報は送られません。ホスト型モデルについて、セキュリティページは「A cloud LLM sees the query」と述べています。データプロファイラーのAI要約は、各列の最小値と最大値も送ります。これはデータの実際の値です。',
          'セキュリティページは、機密データにはローカルのOllamaまたはLM StudioでAIを動かすよう勧めています。自身の制限も挙げています。データベースのパスワードやSSHキーを含む接続情報は、どのストレージプロバイダーでもブラウザのlocalStorageに暗号化されずに残ります。sqliteまたはpostgresのストレージでは、サーバー側のコピーはAES-256-GCMで暗号化されますが、ストレージAPIは保存済みパスワードを本人に平文で返します。envモードのローカルログインではパスワードがハッシュなしで比較され、機密列の表示マスキングは画面上の機能であってセキュリティ境界ではありません。サイトのプライバシーポリシーはサイトのみが対象で、同意後にGoogle AnalyticsとMeta Pixelを読み込みます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト自身の説明です。PromptQuorumはコードの監査、ネットワーク通信の検査、ローカルモデル経路の検証を行っていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**多種類のデータベースを運用し、シングルサインオンと監査ログを備えたセルフホスト型エディタ1つにまとめたいチーム。**',
          '**SQLでAIの助けがほしいが、モデルは自分のハードウェア上に置きたい開発者。**',
          '**マシンごとにデスクトップクライアントを入れるより、ブラウザのツールを好む人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '検証できなかった点',
        items: [
          '**ローカルモデルでの利用。** プロジェクトは自身のAgentモード測定に合格した51モデルを挙げており、測定は64 GBのApple M5 Max 1台で行われました（プロジェクトの報告）。PromptQuorumはどれも動かしていません。プロジェクト自身が、測定は他のデータベース、より大きなスキーマ、SQLが正しかったかどうかを対象にしていないと述べており、お使いのハードウェアで使えるSQLが得られるかは未検証です。',
          '**製品のテレメトリ。** プライバシーポリシーはサイトのみが対象です。データフローガイドによれば、サーバーのその他の外部接続は、運営者が設定したホスト（データベース、OIDC発行元、モデルプロバイダー）に向かい、OpenAIの既定アドレスと、npxでのバージョンごとに1回のGitHubからのダウンロードは例外です。PromptQuorumはネットワーク通信を調べていません。',
          '**エンジンごとの深さ。** サイトは、SQL ServerにEXPLAINアクションがない、Oracleにエージェントがないなど、エンジンごとの制限を記しています。どのエンジンも試していません。',
          '**セキュリティの記述。** セキュリティページのチェックサム、スキャン、ロール制御はプロジェクトの主張であり、監査していません。',
          '**アップグレード。** 2.0.0から2.4.0のリリースノートには、ストレージのバックアップなど必要な手順が載っていますが、アップグレードは実行していません。',
          '**第三者の掲載。** READMEは、データベース関連プロジェクトが自身のドキュメントでStudioを紹介していると述べています。たとえばMariaDBのページは、MariaDBがテスト、検証、サポートをしない第三者のソフトウェアと記しています。',
          '**実際の品質。** 速度、エディタの品質、大きな結果の扱い、モバイル表示は試していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Tabby](/ja/power-local-llm/tabby-review)',
            'プラットフォーム': 'セルフホストサーバー、IDEプラグイン',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'エディタ向けのセルフホスト型コード補完アシスタント。データベースクライアントではありません',
          },
          {
            'アプリ': '[Continue.dev](/ja/power-local-llm/continue-dev-review)',
            'プラットフォーム': 'VS Code、JetBrains',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'IDE内で動くオープンソースのコーディングアシスタントで、Ollama経由でローカルモデルを使えます',
          },
          {
            'アプリ': '[Cline](/ja/power-local-llm/cline-review)',
            'プラットフォーム': 'VS Code',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'VS Code内で動く自律型コーディングエージェントで、ファイルの編集やコマンドの実行ができます',
          },
          {
            'アプリ': '[Aider](/ja/power-local-llm/aider-review)',
            'プラットフォーム': 'ターミナル',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'ローカルまたはクラウドのモデルでgitリポジトリを編集する、ターミナル用のペアプログラミングツール',
          },
          {
            'アプリ': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'プラットフォーム': 'デスクトップアプリ（マルチプラットフォーム）',
            '価格 / ライセンス': '無料（Community）/ Apache 2.0、Pro版あり',
            '主な違い': '各PCにインストールするデータベースクライアントで、サーバーを動かしたくない場合に向きます。READMEによれば、CommunityのAIチャットはOpenAI（カスタムエンドポイント）とCopilotに対応し、OllamaのネイティブサポートはPro版に記載',
          },
          {
            'アプリ': '[Chat2DB](/ja/power-local-llm/chat2db-review)',
            'プラットフォーム': 'デスクトップ（macOS、Windows、Linux）、Docker',
            '価格 / ライセンス': 'Community無料 / ソース公開型',
            '主な違い': 'macOSとWindows用のインストーラーを持つAI対応データベースクライアントで、LibreDB StudioにはLinux以外のデスクトップ版がありません。LICENSEによれば、5.3.0以降のCommunity版は追加条件付きの改変Apache 2.0で、AIは自分で接続したモデルを使います',
          },
        ],
        note: 'DBeaverとChat2DBはLibreDB Studioと同じデータベースクライアントです。Tabby、Continue.dev、Cline、Aiderはデータベースエディタではありませんが、同じディレクトリカテゴリーでレビュー済みの最も近いツールで、いずれもコードのAI支援が中心です。競合の情報は頻繁に変わるため、価格、ライセンス、対応プラットフォームは各アプリのページで確認してください（DBeaverとChat2DBの情報は2026年12月22日に確認）。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LibreDB Studioはデータをクラウドに送りますか？',
            a: 'プロジェクトのデータフローガイドによれば、既定では送りません。モデルを設定しなければAIはオフで、モデルプロバイダーには何も送られません。PromptQuorumはネットワーク通信を調べていません。GeminiやOpenAIを選ぶと、クエリとスキーマの文脈がそのプロバイダーに渡り、Agentモードでは各読み取りが返す行（最大200行）も渡ります。',
          },
          {
            q: 'AIエージェントはどのデータベースを読めますか？',
            a: 'Agentモードは、プロバイダーパッケージが許可するエンジンでのみ動きます。サイトはPostgreSQL、MySQLとMariaDB、SQLite、DuckDB、SQL Server、MongoDB、Kubernetesを挙げ、1.3.0のリリースノートはKafka、Prometheus、Trinoなど13を追加しています。その他のエンジンでも、Planモードは自分で実行するSQLを作成します。',
          },
          {
            q: 'LibreDB Studioは商用利用でも無料ですか？',
            a: 'StudioはMITライセンスで商用利用が可能です。別製品のガバナンス層Platformは、Elastic License 2.0のソース公開型で、5席目から有料です。',
          },
          {
            q: 'Dockerなしで動かせますか？',
            a: 'はい。READMEによれば、Node.js 24以上での`npx @libredb/studio`、Homebrew、winget、Linuxのデスクトップアプリが使えます。',
          },
          {
            q: 'Agentモード向けに、プロジェクトはどのローカルモデルを挙げていますか？',
            a: 'ドキュメントには、自身の測定に合格した51モデルが挙げられており、1つを除いてOllamaタグで、qwen3:4b、qwen2.5:7b、gemma4:12b、gpt-oss:20bなどがあります。時間は64 GBのApple M5 Max 1台によるもので、PromptQuorumは再現していません。',
          },
          {
            q: '1.xから2.xへアップグレードする前に何をすべきですか？',
            a: '先にサーバーストレージをバックアップしてください。2.0.0のリリースノートによれば、1.3.0は2.xが保存した認証情報を読めず、TLSモード未指定の接続は、エンジンが対応していれば証明書検証ありで開かれるようになりました。2.4.0のノートにはOIDC環境向けの手順も追加されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'LibreDB Studioは、多くのエンジンに対応するオープンソースのSQLエディタで、AI層は任意で、ローカルモデルを指定できます。情報源は、自身のセキュリティ上の制限も含めて明確に説明しており、StudioのライセンスはシンプルなMITです。プロジェクトの動きは速く、2026年10月17日の1.0.0から12月20日の2.5.0まで、アップグレード時に対応が必要なリリースがいくつかあるため、更新前にリリースノートを読んでください。多数のエンジンに1つのセルフホスト型エディタを求めるチームに向きます。ローカルAIの利用、テレメトリ、日常の使い心地は未検証で、エージェントは許可するエンジンでのみ動きます。データベースではなくコードのAI支援が目的なら[Tabby](/ja/power-local-llm/tabby-review)や[Continue.dev](/ja/power-local-llm/continue-dev-review)を、AIチャット付きのデスクトップ向けデータベースクライアントならDBeaverや[Chat2DB](/ja/power-local-llm/chat2db-review)を比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[LibreDB Studio公式サイト](https://libredb.org) — 製品説明、エンジン、ライセンス、配布方法（2026年12月22日確認）。',
          '[LibreDBのセキュリティモデル](https://libredb.org/security/) — 認証、認証情報の保存、AIのデータフロー（2026年12月22日確認）。',
          '[LibreDBのプライバシーポリシー](https://libredb.org/privacy-policy/) — サイトのデータ、運営者、保持期間（2026年10月19日付）。',
          '[LibreDB Platformのページ](https://libredb.org/platform/) — 有料のガバナンス層、そのライセンスと無料枠（2026年12月22日確認）。',
          '[GitHubのlibredb/libredb-studio](https://github.com/libredb/libredb-studio) — README、ライセンス、リポジトリの動き（2026年12月22日確認）。',
          '[LibreDB Studioのリリース](https://github.com/libredb/libredb-studio/releases) — 1.0.0から2.5.0（2026年12月20日）までのリリースノート（2026年12月22日確認）。',
          '[エージェントのデータフロー](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — モデルプロバイダーが受け取る内容（2026年12月22日確認）。',
          '[エージェントガイド](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — モード、ワークフロー、制限（2026年12月22日確認）。',
          '[Agentモードのモデル](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — プロジェクトが測定した51モデルの一覧（2026年12月22日確認）。',
          '[ストレージガイド](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — ブラウザ、SQLite、PostgreSQLのストレージ（2026年12月22日確認）。',
          '[配布ガイド](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — インストール方法とWindows用zip（2026年12月22日確認）。',
          '[VS Code向けLibreDB Studio](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — マーケットプレイスの掲載ページ（2026年12月22日確認）。',
          '[PostgreSQLプロジェクトのニュース](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — 2026年8月20日にLibreDBが投稿（バージョン0.12.0）、PostgreSQLでの読み取り専用実行を説明。',
          '[MariaDBドキュメント：LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — 第三者のソフトウェアとして説明（2026年12月22日確認）。',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — 2026年9月9日のニュース記事で、16エンジンと記載。',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — 2026年10月3日の記事で、タイトルに46データベースと記載。',
          '[GitHubのDBeaver](https://github.com/dbeaver/dbeaver) — ライセンスとAIプロバイダーを記載したREADME（2026年12月22日確認）。',
          '[GitHubのChat2DB](https://github.com/OtterMind/Chat2DB) — ライセンスとプラットフォーム（2026年12月22日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Tabbyレビュー](/ja/power-local-llm/tabby-review) — セルフホスト型のコード補完アシスタント。',
          '[Continue.devレビュー](/ja/power-local-llm/continue-dev-review) — Ollamaと連携するオープンソースのIDEアシスタント。',
          '[Clineレビュー](/ja/power-local-llm/cline-review) — VS Code向けの自律型コーディングエージェント。',
          '[Aiderレビュー](/ja/power-local-llm/aider-review) — ローカルまたはクラウドのモデルによるターミナルでのペアプログラミング。',
          '[Chat2DBレビュー](/ja/power-local-llm/chat2db-review) — デスクトップ版インストーラーを備えたAI対応データベースクライアント。',
          '[Gristレビュー](/ja/power-local-llm/grist-review) — データベースの列とスプレッドシートの数式を組み合わせたオープンソースのリレーショナル表計算。',
          '[ローカルLLMによるコード開発の比較](/ja/power-local-llm/local-llm-code-development-compared) — カテゴリ比較。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-pt.webp',
    title: 'Análise do LibreDB Studio: editor SQL de código aberto com agente de IA local opcional',
    seoTitle: 'Análise do LibreDB Studio: editor SQL com agente IA local',
    intro:
      'O LibreDB Studio é um editor de bancos de dados com licença MIT em [libredb.org](https://libredb.org) que roda no navegador e é implantado ao lado dos seus dados com Docker, npx ou um gerenciador de pacotes. O projeto lista 41 mecanismos de bancos de dados por trás de uma única interface e acrescenta uma camada de IA opcional que pode usar um modelo local do Ollama em vez de uma API na nuvem. Esta análise reflete o site, sua página de segurança, o repositório público do GitHub e sua documentação, conforme lidos em 22 de dezembro de 2026 (versão 2.5.0); a PromptQuorum não testou o software na prática.',
    metaDescription:
      'Análise do LibreDB Studio: editor SQL gratuito (MIT) no navegador com 41 mecanismos listados, com agente de IA opcional que usa Ollama local.',
    twitterDescription:
      'Análise do LibreDB Studio: editor SQL de código aberto que lista 41 mecanismos de banco de dados no navegador, com agente de IA opcional que pode usar um modelo Ollama local. O que as fontes confirmam e o que ficou sem teste.',
    audience:
      'Desenvolvedores e equipes de dados que querem um único editor SQL auto-hospedado para muitos bancos de dados e avaliam se as funções de IA podem ficar em modelos locais.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LibreDB Studio',
    targetKeywords: [
      'análise libredb studio',
      'libredb studio',
      'editor sql de código aberto',
      'editor de banco de dados auto-hospedado',
      'ide de banco de dados ollama',
      'assistente sql com ia llm local',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**O LibreDB Studio é um editor SQL gratuito e auto-hospedado que, segundo sua descrição, conecta-se a 41 mecanismos de bancos de dados em uma única aba e pode enviar perguntas de IA a um modelo local do Ollama.** A IA fica desligada até você configurar um modelo.',
    quickAnswerTop: {
      pt: {
        question: 'O LibreDB Studio pode usar um LLM local nas funções de IA?',
        answer:
          'Sim, segundo o README e a página de segurança: você pode apontá-lo para o Ollama, o LM Studio ou qualquer endpoint compatível com a OpenAI, e sem modelo configurado a IA fica desativada. O projeto também lista 51 modelos que mediu para o modo Agent, todos menos um como tags do Ollama; a PromptQuorum não testou nenhum.',
        bullets: [
          'O Studio em si tem licença MIT e é gratuito; uma camada Platform separada, de governança de acessos, é paga a partir de 5 vagas.',
          'A instalação é um comando (Docker ou npx); só o Linux tem um app de desktop de clique duplo.',
          'Modelos hospedados como Gemini ou OpenAI veem sua consulta e o esquema e, no modo Agent, até 200 linhas por leitura.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o LibreDB Studio?', anchor: 'what-is-libredb' },
      { label: 'Onde obter', anchor: 'get-it' },
      { label: 'Preço e licença', anchor: 'plans-and-pricing' },
      { label: 'Recursos e IA', anchor: 'key-features' },
      { label: 'Privacidade e fluxo de dados', anchor: 'privacy' },
      { label: 'Para quem é', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O LibreDB Studio é um editor SQL de código aberto que roda no navegador ao lado dos seus bancos de dados e oferece um assistente e um agente de IA que podem usar um modelo local.',
          },
          {
            type: 'plain-terms',
            text: 'Você o inicia com um comando, abre no navegador, adiciona conexões com seus bancos de dados e escreve consultas; se também conectar um modelo, por exemplo servido pelo Ollama, ele pode explicar planos de execução e rascunhar SQL.',
          },
        ],
        items: [
          'Alcance: uma interface para 41 mecanismos pela contagem do site (a lista de provedores do README já nomeia 44), do PostgreSQL, MySQL e SQLite ao MongoDB, Redis, ClickHouse e Kubernetes.',
          'Agente: o agente de banco de dados somente leitura roda apenas nos mecanismos que o permitem; o site lista sete, e as notas da versão 1.3.0 acrescentam treze, incluindo Kafka, Prometheus e Trino.',
          'Versão: a 2.5.0 foi lançada em 20 de dezembro de 2026 (a 1.0.0 em 17 de outubro de 2026), e o repositório recebeu o último commit em 22 de dezembro de 2026.',
          'Operadora: a política de privacidade do site cita a Sekoya Grup Bilisim ve Teknoloji Ltd. Sti., registrada na Turquia.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site oficial, na página de segurança, no repositório público do GitHub e na documentação, lidos em 22 de dezembro de 2026. Não envolveu uso prático, benchmarks nem testes de segurança.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'O que é o LibreDB Studio?',
        content: [
          '**Segundo o site, o LibreDB Studio é «o editor de banco de dados que é implantado ao lado dos seus dados»: um aplicativo web que você executa como contêiner, chart do Helm ou pacote npm, em vez de instalar um cliente em cada notebook.** Você o abre no navegador, inclusive no celular ou no tablet, e trabalha com tabelas, consultas e esquemas em um editor SQL baseado no Monaco, o mesmo núcleo de editor do VS Code.',
          'É, antes de tudo, uma ferramenta de banco de dados, não um produto de IA. As funções de IA são uma camada opcional: um assistente com apoio de modelo que explica planos de execução e perfila tabelas, e um agente que rascunha consultas somente leitura e escreve um relatório com citações. Elas aceitam Gemini, OpenAI, Ollama ou qualquer endpoint compatível com a OpenAI. Esta análise cobre apenas o LibreDB Studio, gratuito e com licença MIT, não a LibreDB Platform, que é separada.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Na maioria das plataformas basta um comando de terminal, e só o Linux oferece um app de desktop de clique duplo.** Na primeira inicialização a senha de administrador é impressa no log, e um navegador que acesse por algo diferente de localhost ou HTTPS precisa de `AUTH_COOKIE_SECURE=false`, senão o login falha em silêncio, segundo o README.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'Qualquer sistema (Docker)',
            'Onde obter': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'Plataforma': 'Qualquer sistema (Node.js 24+)',
            'Onde obter': '`npx @libredb/studio`',
          },
          {
            'Plataforma': 'macOS',
            'Onde obter': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'Plataforma': 'Windows',
            'Onde obter': '`winget install LibreDB.Studio` (zip com Node.js próprio)',
          },
          {
            'Plataforma': 'Desktop Linux',
            'Onde obter': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            'Plataforma': 'Extensão do VS Code',
            'Onde obter': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'Plataforma': 'Código-fonte',
            'Onde obter': '[libredb/libredb-studio no GitHub](https://github.com/libredb/libredb-studio) (MIT)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[libredb.org](https://libredb.org) (documentação, segurança e demo)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (versão de 19 de outubro de 2026)',
          },
        ],
        note: 'Versão analisada: 2.5.0, lançada em 20 de dezembro de 2026; o repositório recebeu o último commit em 22 de dezembro de 2026 (a 1.0.0 saiu em 17 de outubro de 2026). É preciso um terminal, exceto no aplicativo desktop do Linux, e Docker ou Node.js 24+ deve estar disponível para as duas primeiras linhas. O README também cita Helm, Snap, pacotes deb e rpm, um operador do OpenShift e implantações com um clique, que não foram testados. Antes de atualizar da 1.x, leia as notas da versão: a 2.0.0 pede um backup do armazenamento do servidor porque a 1.3.0 não consegue ler as credenciais salvas pela 2.x, e uma conexão sem modo TLS agora é aberta com verificação de certificado (`verify-full`) quando o mecanismo a oferece; as notas da 2.4.0 acrescentam etapas para instalações OIDC. Segundo o site, as correções de segurança saem apenas para a versão mais recente. A demonstração online é uma conta compartilhada na qual, segundo o site, nada que você deixar permanece privado. Depois de iniciar o contêiner, abra `http://localhost:3000`; no macOS, execute `brew trust libredb/tap` antes do comando de instalação; segundo o guia de distribuição, o zip do Windows traz seu próprio Node.js.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'Preço e licença',
        content: [
          '**O LibreDB Studio é gratuito: o site afirma «MIT license. All of it, nothing held back» e «no paid edition, no hosted offering, and no capability held back».** Login único, controle de acesso por papéis, log de auditoria e funções de IA vêm todos na versão MIT.',
          'O LibreDB Platform, separado, uma camada auto-hospedada para governar o acesso aos bancos de dados, é "paid beyond 4 seats", com licença gratuita para 1 administrador e 3 usuários por 12 meses. Segundo a página, tem código-fonte disponível sob a Elastic License 2.0 e não inicia sem uma chave de licença. A página não informa preço e diz que um orçamento é enviado conforme o número de assentos de que você precisa.',
        ],
        note: 'Provedores de IA na nuvem cobram à parte: as APIs do Gemini, da OpenAI e semelhantes são cobradas pelo provedor, enquanto um modelo local do Ollama custa apenas o seu próprio hardware. O README informa que o Studio tem licença MIT e que uma dependência, elkjs, está sob EPL-2.0.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e IA',
        content: [
          '**O editor é o produto principal; a camada de IA fica por cima e permanece desligada até você configurar um modelo.** Os itens abaixo vêm do README, do site e da documentação do projeto.',
        ],
        items: [
          '**Editor.** Autocompletar ciente do esquema, abas e consultas salvas, paleta de comandos, planos EXPLAIN visuais quando o mecanismo os suporta, diagramas ER interativos, comparação de esquemas com SQL de migração gerado e uma grade de resultados com filtros, tabela dinâmica, gráficos e exportação em CSV, JSON ou SQL.',
          '**Mecanismos.** 41 mecanismos por uma única interface pela contagem do site; a lista de provedores do README, gerada a partir dos pacotes incluídos, nomeia 44 entradas, incluindo o armazenamento LibreDB embutido. Entre eles estão PostgreSQL, MySQL, Oracle, SQL Server, SQLite, DuckDB, MongoDB, Redis, ClickHouse, Snowflake, BigQuery, Kafka e Kubernetes, e muitos são somente leitura por projeto, como Kafka, Prometheus e Kubernetes. Artigos de terceiros do outono de 2026 citam 16 ou 46 mecanismos, contados em datas e de formas diferentes; desde a 2.0.0 cada mecanismo vem do seu próprio pacote de provedor.',
          '**Agente de banco de dados.** Segundo o README, você declara um objetivo, o agente redige SQL, lê os resultados e escreve um relatório cujas afirmações os citam. O guia do agente diz que ele é somente leitura: escritas são recusadas pela sessão somente leitura do mecanismo ou pelo Studio antes de serem enviadas, e no PostgreSQL a notícia do projeto em postgresql.org descreve uma transação somente leitura (BEGIN READ ONLY). Uma execução é limitada a 18 a 45 instruções e 200 linhas por leitura. Segundo o guia do agente, ele não executa suas recomendações; a única exceção é uma execução automática opcional de uma resposta do Analyze no seu editor, que pede seu consentimento a cada execução e só ocorre se a execução já tiver rodado exatamente essa instrução, o plano parecer barato e a própria execução tiver levado 2 segundos ou menos. O modo Agent precisa de um modelo capaz de chamar ferramentas; o modo Plan, que apenas redige uma instrução para você executar, abre em toda conexão.',
          '**Cobertura do agente.** O modo Agent roda apenas nos mecanismos cujo pacote de provedor o concede. O site lista sete (PostgreSQL, MySQL e MariaDB, SQLite, DuckDB, SQL Server, MongoDB e Kubernetes) e diz que Oracle e Couchbase não têm; as notas da 1.3.0 de 10 de novembro de 2026 acrescentam leituras em mais 13 mecanismos, entre eles Kafka, Prometheus e Trino. O rodapé do site ainda mostra a versão 1.2.0, então a lista dele pode estar defasada.',
          '**Modelos locais.** O projeto publica uma lista de 51 modelos que passaram na sua própria medição do modo Agent (seis superfícies, cinco execuções aprovadas consecutivas cada, com o banco de dados de exemplo), todos menos um como tags do Ollama, como qwen3:4b, qwen2.5:7b, gemma4:12b e gpt-oss:20b. Os tempos medidos vêm de um único Apple M5 Max com 64 GB e Ollama 0.32.13 e 0.33.0 para a maioria dos modelos; o projeto os chama de limite inferior e diz que o que se transfere é passar ou falhar. É informação do próprio projeto; a PromptQuorum não a reproduziu.',
          '**Outros auxiliares de IA.** Análise de risco antes de executar instruções destrutivas, resumos de EXPLAIN em linguagem simples e perfis de dados escritos por IA.',
          '**Armazenamento.** Por padrão (`STORAGE_PROVIDER=local`), conexões, consultas salvas e histórico ficam no localStorage do navegador; `sqlite` ou `postgres` os move para o servidor, com um espaço de trabalho privado por usuário autenticado. Em um contêiner, o arquivo SQLite precisa de um volume ou é perdido quando o contêiner é substituído, segundo o guia de armazenamento.',
          '**Governança.** Login único OIDC com PKCE, contas locais com códigos de dois fatores e passkeys, controle de acesso baseado em funções, log de auditoria e um servidor MCP desativado por padrão; as operações do agente de IA e do MCP aparecem na trilha de auditoria.',
        ],
        note: 'Segundo o guia do agente, o agente faz parte apenas do aplicativo independente; o pacote npm incorporado não o inclui.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**Sem modelo configurado não há agente nem recurso de IA, então, segundo o guia de fluxo de dados do projeto, nada vai para um provedor de modelos; com Ollama ou um endpoint personalizado configurado, a IA fica ativa mesmo sem chave de API.** Cada solicitação ao modelo vai para o único provedor que você configura. No modo Agent, esse provedor recebe seu objetivo, um inventário do esquema de até 6.000 caracteres, as relações entre objetos (apenas nomes) e, a cada leitura pedida pelo modelo, até 200 linhas; segundo o guia, as credenciais do banco de dados nunca são enviadas. Com um modelo hospedado, a página de segurança diz "A cloud LLM sees the query". O resumo de IA do criador de perfis de dados também envia o mínimo e o máximo de cada coluna, que são valores reais dos seus dados.',
          'A página de segurança recomenda rodar a IA contra um Ollama ou LM Studio local com dados sensíveis. Ela também lista os próprios limites: os dados de conexão, incluindo senhas de bancos de dados e chaves SSH, ficam sem criptografia no localStorage do navegador, qualquer que seja o provedor de armazenamento. Com armazenamento sqlite ou postgres, a cópia do servidor é criptografada com AES-256-GCM, mas a API de armazenamento devolve as senhas salvas em texto simples ao seu dono. No login local em modo env, as senhas são comparadas sem hash, e o mascaramento de colunas sensíveis é um recurso de tela, não um limite de segurança. A política de privacidade do site cobre apenas o site, que carrega Google Analytics e Meta Pixel após o consentimento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas são declarações do próprio projeto. A PromptQuorum não auditou o código, não inspecionou o tráfego de rede nem testou o caminho com modelos locais.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Equipes que lidam com muitos tipos de banco de dados e querem um editor auto-hospedado com login único e log de auditoria.**',
          '**Desenvolvedores que querem ajuda de IA com SQL, mas precisam manter o modelo no próprio hardware.**',
          '**Quem prefere uma ferramenta no navegador a instalar um cliente de desktop em cada máquina.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**O caminho dos modelos locais.** O projeto lista 51 modelos que passaram na sua própria medição do modo Agent, executada em um único Apple M5 Max com 64 GB (informado pelo projeto); a PromptQuorum não executou nenhum. O próprio projeto diz que a medição não cobre outros bancos de dados, esquemas maiores nem se o SQL estava correto, então SQL utilizável no seu hardware continua sem teste.',
          '**Telemetria do produto.** A política de privacidade cobre apenas o site. Segundo o guia de fluxo de dados, as demais conexões de saída do servidor vão para hosts que o operador configura (bancos de dados, emissor OIDC, provedor de modelos), exceto o endereço padrão da OpenAI e, no npx, um download único por versão do GitHub; a PromptQuorum não inspecionou o tráfego de rede.',
          '**Profundidade por mecanismo.** O site informa limites por mecanismo, como a falta de ação EXPLAIN no SQL Server ou de agente no Oracle; nenhum dos mecanismos foi exercitado.',
          '**Declarações de segurança.** As somas de verificação, as varreduras e os controles de papéis da página de segurança são afirmações do projeto e não foram auditados.',
          '**Atualizações.** As notas da 2.0.0 à 2.4.0 listam etapas obrigatórias, como backups do armazenamento; nenhuma atualização foi feita.',
          '**Listagens de terceiros.** O README diz que projetos de bancos de dados citam o Studio em sua documentação; a página do MariaDB, por exemplo, o chama de software de terceiros que o MariaDB não testa, valida nem suporta.',
          '**Qualidade no uso real.** Velocidade, qualidade do editor, comportamento com resultados grandes e as telas para celular não foram testados.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[Tabby](/pt/power-local-llm/tabby-review)',
            'Plataformas': 'Servidor auto-hospedado, plugins de IDE',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Assistente auto-hospedado de autocompletar código para editores; não é um cliente de banco de dados',
          },
          {
            'App': '[Continue.dev](/pt/power-local-llm/continue-dev-review)',
            'Plataformas': 'VS Code, JetBrains',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Assistente de programação de código aberto na IDE que funciona com modelos locais via Ollama',
          },
          {
            'App': '[Cline](/pt/power-local-llm/cline-review)',
            'Plataformas': 'VS Code',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Agente de programação autônomo dentro do VS Code que pode editar arquivos e executar comandos',
          },
          {
            'App': '[Aider](/pt/power-local-llm/aider-review)',
            'Plataformas': 'Terminal',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Ferramenta de pair programming no terminal que edita um repositório git com modelos locais ou na nuvem',
          },
          {
            'App': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'Plataformas': 'Aplicativo desktop (multiplataforma)',
            'Preço / licença': 'Grátis (Community) / Apache 2.0; versões Pro',
            'Diferença principal': 'Um cliente de banco de dados que você instala em cada máquina, mais adequado se você não quer rodar um servidor; segundo o README, o chat de IA da Community oferece OpenAI (endpoint personalizado) e Copilot, e o suporte nativo ao Ollama consta nas versões Pro',
          },
          {
            'App': '[Chat2DB](/pt/power-local-llm/chat2db-review)',
            'Plataformas': 'Desktop (macOS, Windows, Linux), Docker',
            'Preço / licença': 'Community grátis / código-fonte disponível',
            'Diferença principal': 'Cliente de banco de dados com IA e instaladores para macOS e Windows, que o LibreDB Studio não tem; segundo a LICENSE, a edição Community a partir da 5.3.0 é uma Apache 2.0 modificada com condições adicionais, e sua IA usa um modelo que você conecta por conta própria',
          },
        ],
        note: 'DBeaver e Chat2DB são clientes de banco de dados como o LibreDB Studio; Tabby, Continue.dev, Cline e Aider não são editores de banco de dados, mas as ferramentas analisadas mais próximas da mesma categoria do diretório, todas voltadas à ajuda de IA para código. Detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app (detalhes de DBeaver e Chat2DB lidos em 22 de dezembro de 2026).',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LibreDB Studio envia meus dados para a nuvem?',
            a: 'Segundo o guia de fluxo de dados do projeto, não por padrão: sem modelo configurado, a IA fica desligada e nada vai para um provedor de modelos; a PromptQuorum não inspecionou o tráfego de rede. Se você escolher Gemini ou OpenAI, a consulta e o contexto do esquema vão para esse provedor e, no modo Agent, também as linhas que cada leitura retorna (até 200).',
          },
          {
            q: 'Quais bancos de dados o agente de IA pode ler?',
            a: 'O modo Agent roda apenas nos mecanismos cujo pacote de provedor o permite: o site lista PostgreSQL, MySQL e MariaDB, SQLite, DuckDB, SQL Server, MongoDB e Kubernetes, e as notas da 1.3.0 acrescentam treze, como Kafka, Prometheus e Trino. Nos demais mecanismos, o modo Plan ainda redige SQL para você executar por conta própria.',
          },
          {
            q: 'O LibreDB Studio é gratuito para uso comercial?',
            a: 'O Studio tem licença MIT, que permite uso comercial; a camada de governança Platform, separada, tem código-fonte disponível sob a Elastic License 2.0 e é paga a partir de 5 assentos.',
          },
          {
            q: 'Posso rodá-lo sem Docker?',
            a: 'Sim: com `npx @libredb/studio` e Node.js 24+, com Homebrew, winget ou o app de desktop do Linux, segundo o README.',
          },
          {
            q: 'Quais modelos locais o projeto lista para o modo Agent?',
            a: 'A documentação lista 51 modelos que passaram na própria medição, todos menos um como tags do Ollama, entre eles qwen3:4b, qwen2.5:7b, gemma4:12b e gpt-oss:20b. Os tempos vêm de um único Apple M5 Max com 64 GB, e a PromptQuorum não os reproduziu.',
          },
          {
            q: 'O que fazer antes de atualizar da 1.x para a 2.x?',
            a: 'Faça primeiro um backup do armazenamento do servidor: segundo as notas da 2.0.0, a 1.3.0 não consegue ler as credenciais salvas pela 2.x, e uma conexão sem modo TLS agora é aberta com verificação de certificado quando o mecanismo a oferece. As notas da 2.4.0 acrescentam etapas para instalações OIDC.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O LibreDB Studio é um editor SQL de código aberto amplo, com uma camada de IA opcional que pode ser apontada para um modelo local. As fontes o descrevem com clareza, incluindo os próprios limites de segurança, e a licença do Studio é a simples MIT. O projeto avança rápido, da 1.0.0 em 17 de outubro à 2.5.0 em 20 de dezembro de 2026, com várias versões que exigem ações ao atualizar; por isso, leia as notas antes de atualizar. Serve a equipes que querem um editor auto-hospedado para muitos mecanismos; o caminho da IA local, a telemetria e a qualidade no dia a dia não foram testados, e o agente roda apenas nos mecanismos que o concedem. Se você busca ajuda de IA para código e não para bancos de dados, compare o [Tabby](/pt/power-local-llm/tabby-review) ou o [Continue.dev](/pt/power-local-llm/continue-dev-review); para um cliente desktop com chat de IA, veja o DBeaver ou o [Chat2DB](/pt/power-local-llm/chat2db-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do LibreDB Studio](https://libredb.org) — descrição do produto, mecanismos, licença e canais de distribuição, lido em 22 de dezembro de 2026.',
          '[Modelo de segurança do LibreDB](https://libredb.org/security/) — autenticação, armazenamento de credenciais e fluxo de dados da IA, lido em 22 de dezembro de 2026.',
          '[Política de privacidade do LibreDB](https://libredb.org/privacy-policy/) — dados do site, operador e retenção; versão de 19 de outubro de 2026.',
          '[Página do LibreDB Platform](https://libredb.org/platform/) — a camada de governança paga, sua licença e seu nível gratuito, lido em 22 de dezembro de 2026.',
          '[libredb/libredb-studio no GitHub](https://github.com/libredb/libredb-studio) — README, licença e atividade do repositório, lido em 22 de dezembro de 2026.',
          '[Versões do LibreDB Studio](https://github.com/libredb/libredb-studio/releases) — notas de versão da 1.0.0 à 2.5.0 (20 de dezembro de 2026), lido em 22 de dezembro de 2026.',
          '[Fluxo de dados do agente](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — o que um provedor de modelos recebe, lido em 22 de dezembro de 2026.',
          '[Guia do agente](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — modos, fluxos de trabalho e limites, lido em 22 de dezembro de 2026.',
          '[Modelos no modo Agent](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — a lista do projeto com 51 modelos medidos, lido em 22 de dezembro de 2026.',
          '[Guia de armazenamento](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — armazenamento no navegador, SQLite e PostgreSQL, lido em 22 de dezembro de 2026.',
          '[Guia de distribuição](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — canais de instalação e o zip do Windows, lido em 22 de dezembro de 2026.',
          '[LibreDB Studio para VS Code](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — página do marketplace, lido em 22 de dezembro de 2026.',
          '[Notícia do projeto PostgreSQL](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — publicada pelo LibreDB em 20 de agosto de 2026 (versão 0.12.0), descreve execuções somente leitura no PostgreSQL.',
          '[Documentação do MariaDB: LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — descreve-o como software de terceiros, lido em 22 de dezembro de 2026.',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — artigo de notícias de 9 de setembro de 2026 que cita 16 mecanismos.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — artigo de 3 de outubro de 2026 cujo título cita 46 bancos de dados.',
          '[DBeaver no GitHub](https://github.com/dbeaver/dbeaver) — README com licença e provedores de IA, lido em 22 de dezembro de 2026.',
          '[Chat2DB no GitHub](https://github.com/OtterMind/Chat2DB) — licença e plataformas, lido em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Tabby](/pt/power-local-llm/tabby-review) — um assistente auto-hospedado de autocompletar código.',
          '[Análise do Continue.dev](/pt/power-local-llm/continue-dev-review) — um assistente de IDE de código aberto que funciona com o Ollama.',
          '[Análise do Cline](/pt/power-local-llm/cline-review) — um agente de programação autônomo para o VS Code.',
          '[Análise do Aider](/pt/power-local-llm/aider-review) — pair programming no terminal com modelos locais ou na nuvem.',
          '[Análise do Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente de banco de dados com IA e instaladores desktop.',
          '[Análise do Grist](/pt/power-local-llm/grist-review) — uma planilha relacional de código aberto que combina colunas de banco de dados com fórmulas.',
          '[LLMs locais para desenvolvimento de código: comparativo](/pt/power-local-llm/local-llm-code-development-compared) — o comparativo da categoria.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-ar.webp',
    title: 'مراجعة LibreDB Studio: محرّر SQL مفتوح المصدر مع وكيل ذكاء اصطناعي محلي اختياري',
    seoTitle: 'مراجعة LibreDB Studio: محرر SQL بوكيل ذكاء اصطناعي محلي',
    intro:
      'LibreDB Studio محرّر قواعد بيانات بترخيص MIT على [libredb.org](https://libredb.org) يعمل في المتصفح ويُنشر بجوار بياناتك عبر Docker أو npx أو مدير حزم. يسرد المشروع 41 محرك قواعد بيانات خلف واجهة واحدة ويضيف طبقة ذكاء اصطناعي اختيارية يمكنها استخدام نموذج Ollama محلي بدلاً من واجهة API سحابية. تعكس هذه المراجعة الموقع وصفحة الأمان ومستودع GitHub العام وتوثيقه، كما قُرئت في 22 ديسمبر 2026 (الإصدار 2.5.0)؛ ولم تختبر PromptQuorum البرنامج عمليًا.',
    metaDescription:
      'مراجعة LibreDB Studio: محرّر SQL مجاني (MIT) في المتصفح يسرد 41 محرك قواعد بيانات، مع وكيل ذكاء اصطناعي اختياري يعمل على Ollama محلي. التثبيت والحدود.',
    twitterDescription:
      'مراجعة LibreDB Studio: محرّر SQL مفتوح المصدر في المتصفح يسرد 41 محرك قواعد بيانات، مع وكيل ذكاء اصطناعي اختياري يمكنه استخدام نموذج Ollama محلي. ما تؤكده المصادر وما بقي دون اختبار.',
    audience:
      'المطوّرون وفرق البيانات الذين يريدون محرّر SQL واحدًا مستضافًا ذاتيًا لقواعد بيانات كثيرة، ويتساءلون عمّا إذا كان بوسع ميزات الذكاء الاصطناعي فيه أن تبقى على نماذج محلية.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LibreDB Studio',
    targetKeywords: [
      'مراجعة libredb studio',
      'libredb studio',
      'محرر sql مفتوح المصدر',
      'محرر قواعد بيانات مستضاف ذاتيا',
      'ide قواعد بيانات ollama',
      'مساعد sql بالذكاء الاصطناعي نموذج محلي',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio محرّر SQL مجاني ومستضاف ذاتيًا يتصل، بحسب وصفه، بـ41 محرك قواعد بيانات من علامة تبويب واحدة في المتصفح، ويمكنه إرسال أسئلة الذكاء الاصطناعي إلى نموذج Ollama محلي.** يبقى الذكاء الاصطناعي متوقفًا حتى تضبط نموذجًا.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع LibreDB Studio استخدام نموذج لغوي محلي لميزات الذكاء الاصطناعي؟',
        answer:
          'نعم، بحسب README وصفحة الأمان: يمكنك توجيهه إلى Ollama أو LM Studio أو أي نقطة نهاية متوافقة مع OpenAI، وعند عدم ضبط نموذج يبقى الذكاء الاصطناعي معطّلًا. ويسرد المشروع أيضًا 51 نموذجًا قاسها لوضع Agent، جميعها وسوم Ollama عدا واحد؛ ولم تختبر PromptQuorum أيًّا منها.',
        bullets: [
          'Studio نفسه بترخيص MIT ومجاني؛ أما طبقة Platform المنفصلة لحوكمة الوصول فمدفوعة بعد 4 مقاعد.',
          'التثبيت بأمر واحد (Docker أو npx)؛ ولا يتوافر تطبيق سطح مكتب بنقرة مزدوجة إلا على Linux.',
          'النماذج المستضافة مثل Gemini أو OpenAI ترى استعلامك والمخطط، وفي وضع Agent ما يصل إلى 200 صف لكل قراءة.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو LibreDB Studio؟', anchor: 'what-is-libredb' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'السعر والترخيص', anchor: 'plans-and-pricing' },
      { label: 'الميزات والذكاء الاصطناعي', anchor: 'key-features' },
      { label: 'الخصوصية وتدفق البيانات', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio محرّر SQL مفتوح المصدر يعمل في المتصفح بجوار قواعد بياناتك ويقدّم مساعدًا ووكيلًا بالذكاء الاصطناعي يمكنهما استخدام نموذج محلي.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله بأمر واحد، وتفتحه في المتصفح، وتضيف اتصالات بقواعد بياناتك، وتكتب الاستعلامات؛ وإذا ربطت نموذجًا أيضًا، مثل نموذج يخدمه Ollama، فيمكنه شرح خطط التنفيذ وصياغة SQL.',
          },
        ],
        items: [
          'النطاق: واجهة واحدة لـ41 محركًا بحسب عدّ الموقع (وقائمة المزوّدين في README تذكر الآن 44)، من PostgreSQL وMySQL وSQLite إلى MongoDB وRedis وClickHouse وKubernetes.',
          'الوكيل: يعمل وكيل قواعد البيانات للقراءة فقط على المحركات التي تسمح به؛ يذكر الموقع سبعة، وتضيف ملاحظات الإصدار 1.3.0 ثلاثة عشر محركًا أخرى، منها Kafka وPrometheus وTrino.',
          'الإصدار: صدر 2.5.0 في 20 ديسمبر 2026 (و1.0.0 في 17 أكتوبر 2026)، وتلقى المستودع آخر commit في 22 ديسمبر 2026.',
          'الجهة المشغّلة: تذكر سياسة خصوصية الموقع شركة Sekoya Grup Bilisim ve Teknoloji Ltd. Sti. المسجّلة في تركيا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى الموقع الرسمي وصفحة الأمان ومستودع GitHub العام وتوثيقه، وقد قُرئت في 22 ديسمبر 2026. ولم تتضمن استخدامًا عمليًا أو اختبارات أداء أو اختبارات أمان.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'ما هو LibreDB Studio؟',
        content: [
          '**بحسب موقعه، LibreDB Studio هو «محرّر قواعد البيانات الذي يُنشر بجوار بياناتك»: تطبيق ويب تشغّله على شكل حاوية أو مخطط Helm أو حزمة npm بدلًا من تثبيت عميل على كل حاسوب محمول.** تفتحه في المتصفح، بما في ذلك على الهاتف أو اللوح، وتعمل مع الجداول والاستعلامات والمخططات في محرّر SQL مبني على Monaco، وهو نواة المحرّر نفسها في VS Code.',
          'هو في الأساس أداة قواعد بيانات لا منتج ذكاء اصطناعي. وميزات الذكاء الاصطناعي طبقة اختيارية: مساعد مدعوم بنموذج يشرح خطط التنفيذ ويحلّل الجداول، ووكيل يصوغ استعلامات للقراءة فقط ويكتب تقريرًا مدعومًا بالاستشهادات. وهي تقبل Gemini وOpenAI وOllama أو أي نقطة نهاية متوافقة مع OpenAI. تغطي هذه المراجعة LibreDB Studio المجاني بترخيص MIT فقط، لا LibreDB Platform المنفصل.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يكفي أمر طرفية واحد على معظم المنصات، ولا يتوافر تطبيق سطح مكتب بنقرة مزدوجة إلا على Linux.** عند أول تشغيل تُطبع كلمة مرور المسؤول في السجل، وأي متصفح يصل عبر عنوان غير localhost أو HTTPS يحتاج إلى `AUTH_COOKIE_SECURE=false` وإلا فشل تسجيل الدخول بصمت، بحسب ملف README.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'أي نظام (Docker)',
            'مكان الحصول عليه': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            'المنصة': 'أي نظام (Node.js 24+)',
            'مكان الحصول عليه': '`npx @libredb/studio`',
          },
          {
            'المنصة': 'macOS',
            'مكان الحصول عليه': '`brew install libredb/tap/libredb-studio`',
          },
          {
            'المنصة': 'Windows',
            'مكان الحصول عليه': '`winget install LibreDB.Studio` (ملف zip مع Node.js خاص)',
          },
          {
            'المنصة': 'سطح مكتب Linux',
            'مكان الحصول عليه': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            'المنصة': 'إضافة VS Code',
            'مكان الحصول عليه': '`code --install-extension libredb.libredb-studio`',
          },
          {
            'المنصة': 'الشفرة المصدرية',
            'مكان الحصول عليه': '[libredb/libredb-studio على GitHub](https://github.com/libredb/libredb-studio) (MIT)',
          },
          {
            'المنصة': 'الموقع الرسمي',
            'مكان الحصول عليه': '[libredb.org](https://libredb.org) (التوثيق ونموذج الأمان وعرض تجريبي مباشر)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (نسخة بتاريخ 19 أكتوبر 2026)',
          },
        ],
        note: 'الإصدار الذي رُوجع: 2.5.0، صدر في 20 ديسمبر 2026؛ وتلقى المستودع آخر commit في 22 ديسمبر 2026 (صدر 1.0.0 في 17 أكتوبر 2026). يلزم استخدام الطرفية إلا مع تطبيق سطح مكتب Linux، ويجب توفر Docker أو Node.js 24+ للصفين الأولين. ويذكر README أيضًا Helm وSnap وحزم deb وrpm ومشغّل OpenShift وعمليات نشر بنقرة واحدة لم تُختبر. قبل الترقية من 1.x اقرأ ملاحظات الإصدار: يطلب 2.0.0 نسخة احتياطية من تخزين الخادم لأن 1.3.0 لا يستطيع قراءة بيانات الاعتماد التي يحفظها 2.x، وصار الاتصال بلا وضع TLS يُفتح بالتحقق من الشهادة (`verify-full`) حيثما يوفره المحرك؛ وتضيف ملاحظات 2.4.0 خطوات لتثبيتات OIDC. ويقول الموقع إن الإصلاحات الأمنية تصدر للإصدار الأحدث فقط. وعرضه التجريبي المباشر حساب مشترك لا يبقى فيه شيء خاصًا بحسب الموقع. بعد تشغيل الحاوية افتح `http://localhost:3000`؛ وفي macOS نفّذ `brew trust libredb/tap` قبل أمر التثبيت؛ وبحسب دليل التوزيع يتضمن ملف zip لـ Windows بيئة Node.js خاصة به.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: 'السعر والترخيص',
        content: [
          '**LibreDB Studio مجاني: يذكر الموقع «MIT license. All of it, nothing held back» و«no paid edition, no hosted offering, and no capability held back».** وتأتي كل من المصادقة الموحّدة والتحكم بالوصول حسب الأدوار وسجل التدقيق وميزات الذكاء الاصطناعي ضمن إصدار MIT.',
          'أما LibreDB Platform المنفصل، وهو طبقة مستضافة ذاتيًا لحوكمة الوصول إلى قواعد البيانات، فهو «paid beyond 4 seats»، مع ترخيص مجاني لمسؤول واحد و3 مستخدمين لمدة 12 شهرًا. وبحسب صفحته فهو متاح المصدر بموجب Elastic License 2.0 ولا يعمل دون مفتاح ترخيص. ولا تذكر الصفحة سعرًا، وتقول إن عرض سعر يُرسل بحسب عدد المقاعد التي تحتاجها.',
        ],
        note: 'يحاسب مزوّدو الذكاء الاصطناعي السحابيون على حدة: تُحاسب واجهات Gemini وOpenAI وما شابهها لدى المزوّد، بينما يكلّف نموذج Ollama المحلي عتادك الخاص فقط. ويذكر README أن Studio بترخيص MIT وأن اعتمادًا واحدًا، هو elkjs، بترخيص EPL-2.0.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والذكاء الاصطناعي',
        content: [
          '**المحرّر هو المنتج الأساسي؛ وطبقة الذكاء الاصطناعي فوقه وتبقى متوقفة حتى تضبط نموذجًا.** تأتي البنود التالية من README والموقع وتوثيق المشروع.',
        ],
        items: [
          '**المحرّر.** إكمال تلقائي يعرف المخطط، وعلامات تبويب واستعلامات محفوظة، ولوحة أوامر، وخطط EXPLAIN مرئية حيثما يدعمها المحرك، ومخططات ER تفاعلية، ومقارنة مخططات مع SQL ترحيل مولَّد، وشبكة نتائج بمرشحات وجدول محوري ورسوم بيانية وتصدير إلى CSV أو JSON أو SQL.',
          '**المحركات.** 41 محركًا بواجهة واحدة بحسب عدّ الموقع؛ وقائمة المزوّدين في README، المولَّدة من الحزم المضمّنة، تذكر 44 بندًا، منها مخزن LibreDB المدمج. ومنها PostgreSQL وMySQL وOracle وSQL Server وSQLite وDuckDB وMongoDB وRedis وClickHouse وSnowflake وBigQuery وKafka وKubernetes، وكثير منها للقراءة فقط بحكم التصميم مثل Kafka وPrometheus وKubernetes. وتذكر مقالات من جهات خارجية في خريف 2026 أرقامًا مثل 16 أو 46 محركًا، عُدّت في تواريخ وبطرق مختلفة؛ ومنذ 2.0.0 يأتي كل محرك من حزمة مزوّد خاصة به.',
          '**وكيل قواعد البيانات.** بحسب وصف README، تذكر هدفًا فيصوغ الوكيل SQL ويقرأ النتائج ويكتب تقريرًا تستشهد ادعاءاته بها. ويقول دليل الوكيل إنه للقراءة فقط: ترفض جلسة القراءة فقط في المحرك أو Studio أي كتابة قبل إرسالها، وفي PostgreSQL يصف خبر المشروع على postgresql.org معاملة للقراءة فقط (BEGIN READ ONLY). ويقتصر التشغيل الواحد على 18 إلى 45 عبارة و200 صف لكل قراءة. وبحسب دليل الوكيل لا ينفّذ توصياته؛ والاستثناء الوحيد تشغيل تلقائي اختياري لإجابة Analyze في محرّرك، يطلب موافقتك في كل تشغيل ولا يحدث إلا إذا كان التشغيل قد نفّذ هذه العبارة نفسها بالفعل وبدت خطتها منخفضة الكلفة واستغرق تنفيذه نفسه ثانيتين أو أقل. يحتاج وضع Agent إلى نموذج يستطيع استدعاء الأدوات؛ أما وضع Plan الذي يصوغ عبارة واحدة لتنفذها أنت فيُفتح على كل اتصال.',
          '**تغطية الوكيل.** يعمل وضع Agent فقط على المحركات التي تمنحه حزمة المزوّد الخاصة بها. يذكر الموقع سبعة (PostgreSQL وMySQL وMariaDB وSQLite وDuckDB وSQL Server وMongoDB وKubernetes) ويقول إن Oracle وCouchbase بلا وكيل؛ وتضيف ملاحظات 1.3.0 بتاريخ 10 نوفمبر 2026 قراءات على 13 محركًا آخر، منها Kafka وPrometheus وTrino. ولا يزال تذييل الموقع يعرض الإصدار 1.2.0، فقد تكون قائمته متأخرة.',
          '**النماذج المحلية.** ينشر المشروع قائمة بـ51 نموذجًا اجتازت قياسه الخاص لوضع Agent (ست واجهات، وخمس مرات نجاح متتالية لكل منها، على قاعدة بياناته النموذجية)، جميعها وسوم Ollama عدا واحد، مثل qwen3:4b وqwen2.5:7b وgemma4:12b وgpt-oss:20b. وتأتي الأزمنة المقيسة من جهاز Apple M5 Max واحد بذاكرة 64 GB وإصدارَي Ollama 0.32.13 و0.33.0 لمعظم النماذج؛ ويصفها المشروع بأنها حد أدنى ويقول إن النجاح أو الفشل هو ما ينتقل إلى غيره. هذا ما أبلغ به المشروع؛ ولم تعيد PromptQuorum إنتاجه.',
          '**مساعدات ذكاء اصطناعي أخرى.** تحليل مخاطر قبل تنفيذ العبارات المدمّرة، وملخصات EXPLAIN بلغة مبسّطة، وملفات بيانات تعريفية يكتبها الذكاء الاصطناعي.',
          '**التخزين.** افتراضيًا (`STORAGE_PROVIDER=local`) تبقى الاتصالات والاستعلامات المحفوظة والسجل في localStorage بالمتصفح؛ وينقلها `sqlite` أو `postgres` إلى الخادم بمساحة عمل خاصة لكل مستخدم مسجَّل الدخول. وفي الحاوية يحتاج ملف SQLite إلى volume وإلا ضاع عند استبدال الحاوية، بحسب دليل التخزين.',
          '**الحوكمة.** تسجيل دخول موحّد عبر OIDC مع PKCE، وحسابات محلية برموز ثنائية العامل ومفاتيح مرور، وتحكم بالوصول حسب الأدوار، وسجل تدقيق، وخادم MCP متوقف افتراضيًا؛ وتظهر عمليات وكيل الذكاء الاصطناعي وMCP في مسار التدقيق.',
        ],
        note: 'بحسب دليل الوكيل، الوكيل جزء من التطبيق المستقل فقط؛ ولا تحتوي حزمة npm المضمّنة عليه.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**عند عدم ضبط نموذج لا يوجد وكيل ولا ميزة ذكاء اصطناعي، وبحسب دليل تدفق البيانات في المشروع لا يُرسل شيء إلى مزوّد نماذج؛ وعند ضبط Ollama أو نقطة نهاية مخصصة يعمل الذكاء الاصطناعي حتى دون مفتاح API.** كل طلب إلى النموذج يذهب إلى المزوّد الواحد الذي تضبطه. وفي وضع Agent يتلقى هذا المزوّد هدفك وجرد المخطط بحد أقصى 6,000 حرف والعلاقات بين الكائنات (الأسماء فقط)، ولكل قراءة يطلبها النموذج ما يصل إلى 200 صف؛ ويقول الدليل إن بيانات اعتماد قاعدة البيانات لا تُرسل أبدًا. ومع نموذج مستضاف تقول صفحة الأمان «A cloud LLM sees the query». كما يرسل ملخص الذكاء الاصطناعي لمحلل البيانات القيمة الدنيا والعليا لكل عمود، وهي قيم حقيقية من بياناتك.',
          'توصي صفحة الأمان بتشغيل الذكاء الاصطناعي على Ollama أو LM Studio محليين مع البيانات الحساسة. وتسرد أيضًا حدودها: تبقى تفاصيل الاتصال، ومنها كلمات مرور قواعد البيانات ومفاتيح SSH، غير مشفّرة في localStorage بالمتصفح أيًّا كان مزوّد التخزين. ومع تخزين sqlite أو postgres تُشفَّر نسخة الخادم بـAES-256-GCM، لكن واجهة التخزين تعيد كلمات المرور المحفوظة نصًا واضحًا إلى مالكها. وفي تسجيل الدخول المحلي بوضع env تُقارن كلمات المرور دون تجزئة، وإخفاء الأعمدة الحساسة عند العرض ميزة على مستوى الشاشة وليس حدًا أمنيًا. وتغطي سياسة خصوصية الموقع الموقع وحده، وهو يحمّل Google Analytics وMeta Pixel بعد الموافقة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع نفسه. لم تدقّق PromptQuorum الشفرة، ولم تفحص حركة الشبكة، ولم تختبر مسار النماذج المحلية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الفرق التي تدير أنواعًا كثيرة من قواعد البيانات وتريد محرّرًا مستضافًا ذاتيًا مع مصادقة موحّدة وسجل تدقيق.**',
          '**المطوّرون الذين يريدون مساعدة الذكاء الاصطناعي في SQL لكنهم يحتاجون إلى إبقاء النموذج على عتادهم.**',
          '**من يفضّلون أداة في المتصفح على تثبيت عميل سطح مكتب على كل جهاز.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**مسار النماذج المحلية.** يسرد المشروع 51 نموذجًا اجتازت قياسه الخاص لوضع Agent، جرى على جهاز Apple M5 Max واحد بذاكرة 64 GB (بحسب المشروع)؛ ولم تشغّل PromptQuorum أيًّا منها. ويقول المشروع نفسه إن القياس لا يشمل قواعد بيانات أخرى ولا مخططات أكبر ولا صحة SQL، لذا يبقى الحصول على SQL مفيد على عتادك غير مختبر.',
          '**القياس عن بُعد للمنتج.** تغطي سياسة الخصوصية الموقع وحده. وبحسب دليل تدفق البيانات تذهب اتصالات الخادم الصادرة الأخرى إلى مضيفين يضبطهم المشغّل (قواعد البيانات، مُصدر OIDC، مزوّد النماذج)، عدا العنوان الافتراضي لـOpenAI وتنزيلًا واحدًا لكل إصدار من GitHub عند استخدام npx؛ ولم تفحص PromptQuorum حركة الشبكة.',
          '**عمق كل محرك.** يذكر الموقع حدودًا لكل محرك، مثل غياب إجراء EXPLAIN في SQL Server أو الوكيل في Oracle؛ ولم يُجرَّب أي من المحركات.',
          '**ادعاءات الأمان.** المجاميع الاختبارية وعمليات الفحص وضوابط الأدوار في صفحة الأمان هي تصريحات المشروع ولم تُدقَّق.',
          '**الترقيات.** تسرد ملاحظات الإصدارات من 2.0.0 إلى 2.4.0 خطوات مطلوبة مثل نسخ التخزين الاحتياطية؛ ولم تُجرَ أي ترقية.',
          '**إدراجات الجهات الخارجية.** يقول README إن مشاريع قواعد البيانات تذكر Studio في توثيقها؛ فصفحة MariaDB مثلًا تصفه ببرنامج من جهة خارجية لا تختبره MariaDB ولا تتحقق منه ولا تدعمه.',
          '**الجودة في الاستخدام الفعلي.** لم تُختبر السرعة ولا جودة المحرّر ولا التعامل مع النتائج الكبيرة ولا العروض المخصّصة للجوال.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Tabby](/ar/power-local-llm/tabby-review)',
            'المنصات': 'خادم مستضاف ذاتيًا، إضافات IDE',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'مساعد مستضاف ذاتيًا لإكمال الشيفرة في المحررات؛ وليس عميل قواعد بيانات',
          },
          {
            'التطبيق': '[Continue.dev](/ar/power-local-llm/continue-dev-review)',
            'المنصات': 'VS Code وJetBrains',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'مساعد برمجة مفتوح المصدر داخل بيئة التطوير يعمل مع النماذج المحلية عبر Ollama',
          },
          {
            'التطبيق': '[Cline](/ar/power-local-llm/cline-review)',
            'المنصات': 'VS Code',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'وكيل برمجة مستقل داخل VS Code يستطيع تحرير الملفات وتنفيذ الأوامر',
          },
          {
            'التطبيق': '[Aider](/ar/power-local-llm/aider-review)',
            'المنصات': 'الطرفية',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'أداة برمجة زوجية في الطرفية تحرّر مستودع git بنماذج محلية أو سحابية',
          },
          {
            'التطبيق': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            'المنصات': 'تطبيق سطح مكتب (متعدد المنصات)',
            'السعر / الترخيص': 'مجاني (Community) / Apache 2.0؛ نسخ Pro',
            'الفرق الرئيسي': 'عميل قواعد بيانات تثبّته على كل جهاز، أنسب إن لم ترد تشغيل خادم؛ وبحسب README تقدّم دردشة الذكاء الاصطناعي في Community خيار OpenAI (نقطة نهاية مخصصة) وCopilot، ويُذكر دعم Ollama الأصلي في نسخ Pro',
          },
          {
            'التطبيق': '[Chat2DB](/ar/power-local-llm/chat2db-review)',
            'المنصات': 'سطح المكتب (macOS وWindows وLinux)، Docker',
            'السعر / الترخيص': 'Community مجاني / متاح المصدر',
            'الفرق الرئيسي': 'عميل قواعد بيانات بالذكاء الاصطناعي بمثبّتات لـmacOS وWindows، وهو ما يفتقر إليه LibreDB Studio خارج Linux؛ وبحسب LICENSE فإن إصدار Community منذ 5.3.0 هو Apache 2.0 معدّل بشروط إضافية، ويستخدم ذكاؤه الاصطناعي نموذجًا تربطه بنفسك',
          },
        ],
        note: 'DBeaver وChat2DB عميلان لقواعد البيانات مثل LibreDB Studio؛ أما Tabby وContinue.dev وCline وAider فليست محررات قواعد بيانات، بل أقرب الأدوات التي راجعناها في فئة الدليل نفسها، وكلها مبنية على مساعدة الذكاء الاصطناعي في الشيفرة. تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق (قُرئت تفاصيل DBeaver وChat2DB في 22 ديسمبر 2026).',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يرسل LibreDB Studio بياناتي إلى السحابة؟',
            a: 'بحسب دليل تدفق البيانات في المشروع، ليس افتراضيًا: عند عدم ضبط نموذج يبقى الذكاء الاصطناعي متوقفًا ولا يُرسل شيء إلى مزوّد نماذج؛ ولم تفحص PromptQuorum حركة الشبكة. وإن اخترت Gemini أو OpenAI ذهب الاستعلام وسياق المخطط إلى ذلك المزوّد، وفي وضع Agent تذهب أيضًا الصفوف التي تعيدها كل قراءة (حتى 200).',
          },
          {
            q: 'ما قواعد البيانات التي يستطيع وكيل الذكاء الاصطناعي قراءتها؟',
            a: 'يعمل وضع Agent فقط على المحركات التي تسمح بها حزمة المزوّد الخاصة بها: يذكر الموقع PostgreSQL وMySQL وMariaDB وSQLite وDuckDB وSQL Server وMongoDB وKubernetes، وتضيف ملاحظات 1.3.0 ثلاثة عشر أخرى مثل Kafka وPrometheus وTrino. وعلى المحركات الأخرى يصوغ وضع Plan عبارات SQL لتنفذها بنفسك.',
          },
          {
            q: 'هل LibreDB Studio مجاني للاستخدام التجاري؟',
            a: 'Studio بترخيص MIT الذي يسمح بالاستخدام التجاري؛ أما طبقة الحوكمة المنفصلة Platform فمتاحة المصدر بموجب Elastic License 2.0 وبمقابل بدءًا من المقعد الخامس.',
          },
          {
            q: 'هل يمكنني تشغيله دون Docker؟',
            a: 'نعم: بحسب README عبر `npx @libredb/studio` مع Node.js 24+، أو عبر Homebrew أو winget أو تطبيق سطح مكتب Linux.',
          },
          {
            q: 'ما النماذج المحلية التي يسردها المشروع لوضع Agent؟',
            a: 'يسرد توثيقه 51 نموذجًا اجتازت قياسه الخاص، جميعها وسوم Ollama عدا واحد، منها qwen3:4b وqwen2.5:7b وgemma4:12b وgpt-oss:20b. وتأتي الأزمنة من جهاز Apple M5 Max واحد بذاكرة 64 GB، ولم تعيد PromptQuorum إنتاجها.',
          },
          {
            q: 'ماذا أفعل قبل الترقية من 1.x إلى 2.x؟',
            a: 'انسخ تخزين الخادم احتياطيًا أولًا: بحسب ملاحظات 2.0.0 لا يستطيع 1.3.0 قراءة بيانات الاعتماد التي يحفظها 2.x، وصار الاتصال بلا وضع TLS يُفتح بالتحقق من الشهادة حيثما يوفره المحرك. وتضيف ملاحظات 2.4.0 خطوات لتثبيتات OIDC.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content:
          'LibreDB Studio محرّر SQL مفتوح المصدر واسع التغطية بطبقة ذكاء اصطناعي اختيارية يمكن توجيهها إلى نموذج محلي. تصفه المصادر بوضوح، بما في ذلك حدوده الأمنية الخاصة، وترخيص Studio هو MIT البسيط. ويتحرك المشروع بسرعة، من 1.0.0 في 17 أكتوبر إلى 2.5.0 في 20 ديسمبر 2026، مع عدة إصدارات تتطلب إجراءات عند الترقية، لذا اقرأ ملاحظات الإصدار قبل التحديث. وهو مناسب للفرق التي تريد محرّرًا واحدًا مستضافًا ذاتيًا لمحركات كثيرة؛ أما مسار الذكاء الاصطناعي المحلي والقياس عن بُعد والجودة اليومية فلم تُختبر، ولا يعمل الوكيل إلا على المحركات التي تمنحه. وإن أردت مساعدة ذكاء اصطناعي للشيفرة لا لقواعد البيانات فقارن [Tabby](/ar/power-local-llm/tabby-review) أو [Continue.dev](/ar/power-local-llm/continue-dev-review)؛ ولعميل قواعد بيانات لسطح المكتب مع دردشة ذكاء اصطناعي انظر DBeaver أو [Chat2DB](/ar/power-local-llm/chat2db-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع LibreDB Studio](https://libredb.org) — وصف المنتج والمحركات والترخيص وقنوات التوزيع، قُرئ في 22 ديسمبر 2026.',
          '[نموذج أمان LibreDB](https://libredb.org/security/) — المصادقة وتخزين بيانات الاعتماد وتدفق بيانات الذكاء الاصطناعي، قُرئ في 22 ديسمبر 2026.',
          '[سياسة خصوصية LibreDB](https://libredb.org/privacy-policy/) — بيانات الموقع والجهة المشغّلة ومدة الاحتفاظ؛ نسخة بتاريخ 19 أكتوبر 2026.',
          '[صفحة LibreDB Platform](https://libredb.org/platform/) — طبقة الحوكمة المدفوعة وترخيصها ومستواها المجاني، قُرئ في 22 ديسمبر 2026.',
          '[libredb/libredb-studio على GitHub](https://github.com/libredb/libredb-studio) — README والترخيص ونشاط المستودع، قُرئ في 22 ديسمبر 2026.',
          '[إصدارات LibreDB Studio](https://github.com/libredb/libredb-studio/releases) — ملاحظات الإصدارات من 1.0.0 إلى 2.5.0 (20 ديسمبر 2026)، قُرئ في 22 ديسمبر 2026.',
          '[تدفق بيانات الوكيل](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — ما يتلقاه مزوّد النماذج، قُرئ في 22 ديسمبر 2026.',
          '[دليل الوكيل](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — الأوضاع وسير العمل والحدود، قُرئ في 22 ديسمبر 2026.',
          '[النماذج في وضع Agent](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — قائمة المشروع بـ51 نموذجًا مقيسًا، قُرئ في 22 ديسمبر 2026.',
          '[دليل التخزين](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — التخزين في المتصفح وSQLite وPostgreSQL، قُرئ في 22 ديسمبر 2026.',
          '[دليل التوزيع](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — قنوات التثبيت وملف zip لـ Windows، قُرئ في 22 ديسمبر 2026.',
          '[LibreDB Studio لـVS Code](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — صفحة المتجر، قُرئ في 22 ديسمبر 2026.',
          '[خبر مشروع PostgreSQL](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — نشرها LibreDB في 20 أغسطس 2026 (الإصدار 0.12.0)، تصف تشغيلات للقراءة فقط على PostgreSQL.',
          '[توثيق MariaDB: LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — تصفه ببرنامج من جهة خارجية، قُرئ في 22 ديسمبر 2026.',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — مقال إخباري بتاريخ 9 سبتمبر 2026 يذكر 16 محركًا.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — مقال بتاريخ 3 أكتوبر 2026 يذكر عنوانه 46 قاعدة بيانات.',
          '[DBeaver على GitHub](https://github.com/dbeaver/dbeaver) — README مع الترخيص ومزوّدي الذكاء الاصطناعي، قُرئ في 22 ديسمبر 2026.',
          '[Chat2DB على GitHub](https://github.com/OtterMind/Chat2DB) — الترخيص والمنصات، قُرئ في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Tabby](/ar/power-local-llm/tabby-review) — مساعد مستضاف ذاتيًا لإكمال الشيفرة.',
          '[مراجعة Continue.dev](/ar/power-local-llm/continue-dev-review) — مساعد مفتوح المصدر في بيئة التطوير يعمل مع Ollama.',
          '[مراجعة Cline](/ar/power-local-llm/cline-review) — وكيل برمجة مستقل لـ VS Code.',
          '[مراجعة Aider](/ar/power-local-llm/aider-review) — برمجة زوجية في الطرفية بنماذج محلية أو سحابية.',
          '[مراجعة Chat2DB](/ar/power-local-llm/chat2db-review) — عميل قواعد بيانات بالذكاء الاصطناعي بمثبّتات لسطح المكتب.',
          '[مراجعة Grist](/ar/power-local-llm/grist-review) — جدول بيانات علائقي مفتوح المصدر يجمع بين أعمدة قواعد البيانات والصيغ.',
          '[النماذج اللغوية المحلية لتطوير الشيفرة: مقارنة](/ar/power-local-llm/local-llm-code-development-compared) — مقارنة الفئة.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-zh.webp',
    title: 'LibreDB Studio评测：自带可选本地AI智能体的开源SQL编辑器',
    seoTitle: 'LibreDB Studio评测：带本地AI智能体的SQL编辑器',
    intro:
      'LibreDB Studio是一款采用MIT许可证的数据库编辑器，网址为[libredb.org](https://libredb.org)，在浏览器中运行，可通过Docker、npx或包管理器部署在数据旁边。项目称它用同一界面支持41种数据库引擎，并提供可选的AI层，可使用本地Ollama模型而不是云端API。本评测依据2026年12月22日（版本2.5.0）查阅的官网、安全页面、公开GitHub仓库及其文档；PromptQuorum未实际试用该软件。',
    metaDescription:
      'LibreDB Studio评测：免费、MIT许可证的浏览器SQL编辑器，列出41种数据库引擎，可选AI智能体能运行在本地Ollama上。安装方式与局限。',
    twitterDescription:
      'LibreDB Studio评测：浏览器中的开源SQL编辑器，列出41种数据库引擎，可选AI智能体可使用本地Ollama模型。哪些内容有来源佐证，哪些尚未测试。',
    audience:
      '想用一个自托管SQL编辑器管理多种数据库，并想了解其AI功能能否留在本地模型上的开发者和数据团队。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreDB Studio评测',
    targetKeywords: [
      'libredb studio 评测',
      'libredb studio',
      '开源 sql 编辑器',
      '自托管数据库编辑器',
      '数据库 ide ollama',
      'ai sql 助手 本地大模型',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio是一款免费、可自托管的SQL编辑器，据其自述，可在一个浏览器标签页中连接41种数据库引擎，并能把AI提问发送给本地Ollama模型。** 在配置模型之前，AI保持关闭。',
    quickAnswerTop: {
      zh: {
        question: 'LibreDB Studio的AI功能能用本地大模型吗？',
        answer:
          '可以，依据其README和安全页面：你可以把它指向Ollama、LM Studio或任何兼容OpenAI的端点，未配置模型时AI处于关闭状态。该项目还列出了它为Agent模式测量过的51个模型，除一个外都是Ollama标签；PromptQuorum没有测试其中任何一个。',
        bullets: [
          'Studio本身采用MIT许可证且免费；另有一层用于访问治理的Platform，超过4个席位后收费。',
          '安装只需一条命令（Docker或npx）；只有Linux有可双击安装的桌面版。',
          'Gemini或OpenAI等托管模型会看到你的查询和架构，在Agent模式下每次读取还会看到最多200行。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'LibreDB Studio是什么？', anchor: 'what-is-libredb' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '价格与许可证', anchor: 'plans-and-pricing' },
      { label: '功能与AI', anchor: 'key-features' },
      { label: '隐私与数据流向', anchor: 'privacy' },
      { label: '适合哪些人', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio是一款在浏览器中运行、部署在数据库旁边的开源SQL编辑器，提供可使用本地模型的AI助手和智能体。',
          },
          {
            type: 'plain-terms',
            text: '用一条命令启动，在浏览器中打开，添加数据库连接并编写查询；如果再接入一个模型（例如由Ollama提供的模型），它就能解释执行计划并起草SQL。',
          },
        ],
        items: [
          '覆盖范围：按官网统计，一个界面可连接41种引擎（README的提供方列表现已列出44项），从PostgreSQL、MySQL、SQLite到MongoDB、Redis、ClickHouse和Kubernetes。',
          '智能体：只读数据库智能体仅在允许它的引擎上运行；官网列出七种，1.3.0的发布说明又增加了十三种，包括Kafka、Prometheus和Trino。',
          '版本：2.5.0发布于2026年12月20日（1.0.0发布于2026年10月17日），仓库最近一次提交在2026年12月22日。',
          '运营方：网站隐私政策列出的是在土耳其注册的Sekoya Grup Bilisim ve Teknoloji Ltd. Sti.。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据官方网站、安全页面、公开GitHub仓库及其文档，查阅日期为2026年12月22日。未进行实际使用、基准测试或安全测试。',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'LibreDB Studio是什么？',
        content: [
          '**据其网站介绍，LibreDB Studio是“部署在数据旁边的数据库编辑器”：一个以容器、Helm chart或npm包形式运行的Web应用，不必在每台笔记本上安装客户端。** 你在浏览器（包括手机和平板）中打开它，通过基于Monaco的SQL编辑器处理表、查询和表结构，Monaco也是VS Code的编辑器内核。',
          '它首先是一款数据库工具，而不是AI产品。AI功能是可选的一层：一个由模型驱动、可解释执行计划并分析表的助手，以及一个起草只读查询并撰写带引用报告的智能体。它们支持Gemini、OpenAI、Ollama或任何兼容OpenAI的端点。本评测只涉及免费、MIT许可证的LibreDB Studio，不包括另行提供的LibreDB Platform。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**大多数平台只需一条终端命令，只有Linux提供可双击安装的桌面应用。** 据README，首次启动时管理员密码会打印在日志中；若通过localhost或HTTPS以外的地址访问，需要设置`AUTH_COOKIE_SECURE=false`，否则登录会悄无声息地失败。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': '任意系统（Docker）',
            '获取方式': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            '平台': '任意系统（Node.js 24+）',
            '获取方式': '`npx @libredb/studio`',
          },
          {
            '平台': 'macOS',
            '获取方式': '`brew install libredb/tap/libredb-studio`',
          },
          {
            '平台': 'Windows',
            '获取方式': '`winget install LibreDB.Studio`（附带独立Node.js的zip）',
          },
          {
            '平台': 'Linux桌面',
            '获取方式': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases)（AppImage / .deb，x64 / arm64）',
          },
          {
            '平台': 'VS Code扩展',
            '获取方式': '`code --install-extension libredb.libredb-studio`',
          },
          {
            '平台': '源代码',
            '获取方式': '[GitHub上的libredb/libredb-studio](https://github.com/libredb/libredb-studio)（MIT）',
          },
          {
            '平台': '官方网站',
            '获取方式': '[libredb.org](https://libredb.org)（文档、安全模型和在线演示）',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/)（2026年10月19日版）',
          },
        ],
        note: '评测版本：2.5.0，发布于2026年12月20日；仓库最近一次提交在2026年12月22日（1.0.0发布于2026年10月17日）。除Linux桌面应用外都需要终端，前两行还需要Docker或Node.js 24+。README还列出Helm、Snap、deb和rpm软件包、OpenShift Operator以及一键部署，这些均未测试。从1.x升级前请先阅读发布说明：2.0.0要求先备份服务器存储，因为1.3.0无法读取2.x保存的凭据；未指定TLS模式的连接，现在在引擎支持时会以证书验证（`verify-full`）打开；2.4.0的说明为OIDC安装补充了步骤。官网称安全修复只提供给最新版本。其在线演示是共享账户，官网称你留在其中的内容不会保持私密。 启动容器后打开`http://localhost:3000`；在macOS上，先运行`brew trust libredb/tap`再运行安装命令；据分发指南，Windows压缩包自带独立的Node.js。',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '价格与许可证',
        content: [
          '**LibreDB Studio免费：网站写明“MIT license. All of it, nothing held back”以及“no paid edition, no hosted offering, and no capability held back”。** 单点登录、基于角色的访问控制、审计日志和AI功能都包含在MIT版本中。',
          '另有独立的LibreDB Platform，一个用于管理数据库访问的自托管层，属于“paid beyond 4 seats”，1名管理员和3名用户可获得12个月免费许可。据其页面，它采用Elastic License 2.0的源码可用许可，没有许可证密钥无法启动。页面未给出价格，称会按所需席位数发送报价。',
        ],
        note: '云端AI服务商另行计费：Gemini、OpenAI等API由服务商收费，而本地Ollama模型只花费你自己的硬件。README称Studio采用MIT许可证，其中一个依赖elkjs采用EPL-2.0。',
      },
      features: {
        id: 'key-features',
        title: '功能与AI',
        content: [
          '**编辑器是核心产品；AI层叠加在其上，在你配置模型之前保持关闭。** 以下内容来自README、官网和项目文档。',
        ],
        items: [
          '**编辑器。** 感知架构的自动补全、标签页与已保存查询、命令面板、引擎支持时的可视化EXPLAIN计划、交互式ER图、可生成迁移SQL的架构对比，以及带筛选、数据透视表、图表和CSV、JSON、SQL导出的结果网格。',
          '**引擎。** 按官网统计，一个界面可连接41种引擎；README中由内置软件包生成的提供方列表有44项，包括内嵌的LibreDB存储。其中有PostgreSQL、MySQL、Oracle、SQL Server、SQLite、DuckDB、MongoDB、Redis、ClickHouse、Snowflake、BigQuery、Kafka和Kubernetes，许多引擎在设计上是只读的，例如Kafka、Prometheus和Kubernetes。2026年秋季的第三方文章称有16种或46种引擎，统计时间和方式各不相同；自2.0.0起，每种引擎都来自各自的提供方软件包。',
          '**数据库智能体。** 按README的描述，你说明目标，智能体起草SQL、读取结果，并写出引用这些结果的报告。智能体指南称它是只读的：写入会在发送前被引擎的只读会话或Studio拒绝；在PostgreSQL上，项目在postgresql.org发布的新闻描述了只读事务（BEGIN READ ONLY）。一次运行限制在18到45条语句、每次读取200行。据智能体指南，它不会执行自己的建议；唯一的例外是在你的编辑器中自动运行Analyze答案的可选功能，每次运行都需要你同意，且仅当该运行已自行执行过这条语句、其执行计划看起来开销很小、运行自身的执行用时不超过2秒时才会发生。Agent模式需要能调用工具的模型；只起草一条语句供你自己运行的Plan模式，在每个连接上都可打开。',
          '**智能体覆盖范围。** Agent模式只在其提供方软件包允许的引擎上运行。官网列出七种（PostgreSQL、MySQL和MariaDB、SQLite、DuckDB、SQL Server、MongoDB和Kubernetes），并称Oracle和Couchbase没有；2026年11月10日的1.3.0发布说明又增加了13种引擎的读取，包括Kafka、Prometheus和Trino。官网页脚仍显示1.2.0版，因此其列表可能滞后。',
          '**本地模型。** 项目公布了通过其自身Agent模式测量的51个模型（六个界面，各连续通过五次，使用其示例数据库），除一个外都是Ollama标签，例如qwen3:4b、qwen2.5:7b、gemma4:12b和gpt-oss:20b。测得的时间来自一台64 GB的Apple M5 Max，以及Ollama 0.32.13和0.33.0（多数模型）；项目称这是下限，只有通过与否可以迁移。这是项目自己的报告，PromptQuorum没有复现。',
          '**其他AI辅助。** 执行破坏性语句前的风险分析、用平实语言写成的EXPLAIN摘要，以及由AI撰写的数据概况。',
          '**存储。** 默认（`STORAGE_PROVIDER=local`）下，连接、已保存查询和历史记录保存在浏览器的localStorage中；改用`sqlite`或`postgres`后，它们保存到服务器，并为每个已登录用户提供私有工作区。据存储指南，在容器中SQLite文件需要卷，否则更换容器时会丢失。',
          '**治理。** 带PKCE的OIDC单点登录、带双因素验证码和通行密钥的本地账户、基于角色的访问控制、审计日志，以及默认关闭的MCP服务器；AI智能体和MCP的操作会出现在审计记录中。',
        ],
        note: '据智能体指南，智能体仅属于独立应用；内嵌的npm包不含智能体。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**未配置模型时没有智能体，也没有AI功能，因此据项目的数据流指南，没有任何内容会发送给模型服务商；配置了Ollama或自定义端点时，即使没有API密钥，AI也会启用。** 每个模型请求都只发往你配置的那一个服务商。在Agent模式下，该服务商会收到你的目标、最多6,000个字符的架构清单、对象之间的关系（仅名称），以及模型每次请求读取时最多200行；指南称数据库凭据从不发送。使用托管模型时，安全页面写道“A cloud LLM sees the query”。数据分析器的AI摘要还会发送每列的最小值和最大值，这些是你数据中的真实值。',
          '安全页面建议处理敏感数据时让AI运行在本地Ollama或LM Studio上。它也列出了自身的局限：无论使用哪种存储提供方，包括数据库密码和SSH密钥在内的连接信息都以未加密形式留在浏览器的localStorage中。使用sqlite或postgres存储时，服务器上的副本以AES-256-GCM加密，但存储API会把已保存的密码以明文返回给其所有者。env模式的本地登录对密码不做哈希就比较，敏感列的显示掩码只是屏幕层面的功能，不是安全边界。官网的隐私政策只涵盖官网本身，官网在同意后会加载Google Analytics和Meta Pixel。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上都是项目自身的说法。PromptQuorum没有审计代码、检查网络流量，也没有测试本地模型路径。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**管理多种数据库、希望用一个带单点登录和审计日志的自托管编辑器的团队。**',
          '**想要SQL方面的AI帮助，但需要让模型留在自有硬件上的开发者。**',
          '**更愿意用浏览器工具，而不想在每台机器上安装桌面客户端的人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**本地模型路径。** 项目列出51个通过其自身Agent模式测量的模型，测量在一台64 GB的Apple M5 Max上进行（项目自述）；PromptQuorum没有运行其中任何一个。项目自己说明，该测量不涵盖其他数据库、更大的架构，也不涵盖SQL是否正确，因此在你的硬件上能否得到可用的SQL仍未测试。',
          '**产品遥测。** 隐私政策只涵盖官网。据数据流指南，服务器的其他对外连接都发往运营方配置的主机（数据库、OIDC颁发方、模型服务商），OpenAI的默认地址以及npx每个版本一次的GitHub下载除外；PromptQuorum没有检查网络流量。',
          '**各引擎的深度。** 官网注明了各引擎的限制，例如SQL Server没有EXPLAIN操作、Oracle没有智能体；这些引擎均未实际使用。',
          '**安全方面的说法。** 安全页面上的校验和、扫描和角色控制都是项目的自述，未经审计。',
          '**升级。** 2.0.0到2.4.0的发布说明列出了必需的步骤，例如存储备份；未执行任何升级。',
          '**第三方列表。** README称有数据库项目在其文档中列出Studio；例如MariaDB的页面称其为第三方软件，MariaDB不对其进行测试、验证或支持。',
          '**实际使用质量。** 速度、编辑器质量、大结果集的表现和移动端视图均未测试。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Tabby](/zh/power-local-llm/tabby-review)',
            '平台': '自托管服务器、IDE插件',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '面向编辑器的自托管代码补全助手；不是数据库客户端',
          },
          {
            '应用': '[Continue.dev](/zh/power-local-llm/continue-dev-review)',
            '平台': 'VS Code、JetBrains',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': 'IDE中的开源编程助手，可通过Ollama使用本地模型',
          },
          {
            '应用': '[Cline](/zh/power-local-llm/cline-review)',
            '平台': 'VS Code',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': 'VS Code内的自主编程智能体，可编辑文件并运行命令',
          },
          {
            '应用': '[Aider](/zh/power-local-llm/aider-review)',
            '平台': '终端',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '终端中的结对编程工具，用本地或云端模型编辑git仓库',
          },
          {
            '应用': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            '平台': '桌面应用（多平台）',
            '价格 / 许可证': '免费（Community）/ Apache 2.0；另有Pro版',
            '主要区别': '需在每台机器上安装的数据库客户端，不想运行服务器时更合适；据其README，Community版的AI聊天支持OpenAI（自定义端点）和Copilot，原生Ollama支持列在Pro版中',
          },
          {
            '应用': '[Chat2DB](/zh/power-local-llm/chat2db-review)',
            '平台': '桌面（macOS、Windows、Linux）、Docker',
            '价格 / 许可证': 'Community免费 / 源码可用',
            '主要区别': '带AI的数据库客户端，提供macOS和Windows安装包，而LibreDB Studio在Linux以外没有；据其LICENSE，5.3.0起的Community版是附加条件的修改版Apache 2.0，其AI使用你自己连接的模型',
          },
        ],
        note: 'DBeaver和Chat2DB与LibreDB Studio一样是数据库客户端；Tabby、Continue.dev、Cline和Aider不是数据库编辑器，而是同一目录类别中已评测的最接近的工具，都围绕代码的AI辅助。竞品信息经常变化；请在各应用自己的页面确认当前价格、许可证和平台（DBeaver和Chat2DB的信息查阅于2026年12月22日）。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LibreDB Studio会把我的数据发送到云端吗？',
            a: '据项目的数据流指南，默认不会：未配置模型时AI处于关闭状态，也没有任何内容发送给模型服务商；PromptQuorum没有检查网络流量。若选择Gemini或OpenAI，查询和架构上下文会发送给该服务商，在Agent模式下每次读取返回的行（最多200行）也会发送。',
          },
          {
            q: 'AI智能体可以读取哪些数据库？',
            a: 'Agent模式只在其提供方软件包允许的引擎上运行：官网列出PostgreSQL、MySQL和MariaDB、SQLite、DuckDB、SQL Server、MongoDB和Kubernetes，1.3.0的发布说明又增加了十三种，例如Kafka、Prometheus和Trino。在其他引擎上，Plan模式仍会起草SQL，由你自己运行。',
          },
          {
            q: 'LibreDB Studio可免费商用吗？',
            a: 'Studio采用MIT许可证，允许商用；另有独立的治理层Platform，采用Elastic License 2.0的源码可用许可，超过4个席位需付费。',
          },
          {
            q: '不用Docker也能运行吗？',
            a: '可以：据README，可使用Node.js 24+配合`npx @libredb/studio`，或使用Homebrew、winget，以及Linux桌面应用。',
          },
          {
            q: '项目为Agent模式列出了哪些本地模型？',
            a: '其文档列出了通过自身测量的51个模型，除一个外都是Ollama标签，包括qwen3:4b、qwen2.5:7b、gemma4:12b和gpt-oss:20b。时间来自一台64 GB的Apple M5 Max，PromptQuorum没有复现。',
          },
          {
            q: '从1.x升级到2.x之前应该做什么？',
            a: '先备份服务器存储：据2.0.0的发布说明，1.3.0无法读取2.x保存的凭据，未指定TLS模式的连接现在在引擎支持时会以证书验证打开。2.4.0的说明为OIDC安装补充了步骤。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'LibreDB Studio是一款覆盖面很广的开源SQL编辑器，AI层可选，并可指向本地模型。各来源对它的描述很清楚，包括它自己的安全局限，Studio的许可证是简单的MIT。项目推进很快，从10月17日的1.0.0到2026年12月20日的2.5.0，有数个版本在升级时需要操作，所以更新前请先阅读发布说明。它适合想用一个自托管编辑器连接多种引擎的团队；本地AI路径、遥测和日常使用质量均未测试，智能体也只在允许它的引擎上运行。如果你要的是代码的AI辅助而不是数据库工具，可比较[Tabby](/zh/power-local-llm/tabby-review)或[Continue.dev](/zh/power-local-llm/continue-dev-review)；若想要带AI聊天的桌面数据库客户端，可看DBeaver或[Chat2DB](/zh/power-local-llm/chat2db-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[LibreDB Studio官网](https://libredb.org) — 产品说明、引擎、许可证和分发渠道，查阅于2026年12月22日。',
          '[LibreDB安全模型](https://libredb.org/security/) — 认证、凭据存储和AI数据流，查阅于2026年12月22日。',
          '[LibreDB隐私政策](https://libredb.org/privacy-policy/) — 网站数据、运营方和保留期限；2026年10月19日版。',
          '[LibreDB Platform页面](https://libredb.org/platform/) — 付费治理层、其许可证和免费档，查阅于2026年12月22日。',
          '[GitHub上的libredb/libredb-studio](https://github.com/libredb/libredb-studio) — README、许可证和仓库活动，查阅于2026年12月22日。',
          '[LibreDB Studio发布](https://github.com/libredb/libredb-studio/releases) — 从1.0.0到2.5.0（2026年12月20日）的发布说明，查阅于2026年12月22日。',
          '[智能体数据流](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — 模型服务商会收到什么，查阅于2026年12月22日。',
          '[智能体指南](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — 模式、工作流和限制，查阅于2026年12月22日。',
          '[Agent模式中的模型](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — 项目列出的51个测量过的模型，查阅于2026年12月22日。',
          '[存储指南](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — 浏览器、SQLite和PostgreSQL存储，查阅于2026年12月22日。',
          '[分发指南](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — 安装渠道和Windows压缩包，查阅于2026年12月22日。',
          '[适用于VS Code的LibreDB Studio](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — 应用市场页面，查阅于2026年12月22日。',
          '[PostgreSQL项目新闻](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — LibreDB于2026年8月20日发布（0.12.0版），描述PostgreSQL上的只读运行。',
          '[MariaDB文档：LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — 称其为第三方软件，查阅于2026年12月22日。',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — 2026年9月9日的新闻文章，称有16种引擎。',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — 2026年10月3日的文章，标题称有46个数据库。',
          '[GitHub上的DBeaver](https://github.com/dbeaver/dbeaver) — 含许可证和AI服务商信息的README，查阅于2026年12月22日。',
          '[GitHub上的Chat2DB](https://github.com/OtterMind/Chat2DB) — 许可证和平台，查阅于2026年12月22日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Tabby评测](/zh/power-local-llm/tabby-review) — 自托管的代码补全助手。',
          '[Continue.dev评测](/zh/power-local-llm/continue-dev-review) — 可配合Ollama使用的开源IDE助手。',
          '[Cline评测](/zh/power-local-llm/cline-review) — 面向VS Code的自主编程智能体。',
          '[Aider评测](/zh/power-local-llm/aider-review) — 使用本地或云端模型的终端结对编程。',
          '[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 带桌面安装包的AI数据库客户端。',
          '[Grist 评测](/zh/power-local-llm/grist-review) — 将数据库列与电子表格公式结合的开源关系型电子表格。',
          '[本地大模型代码开发对比](/zh/power-local-llm/local-llm-code-development-compared) — 类别对比。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-23',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Coding Assistants',
    heroImage: '/images/libredb-studio-review-hero-ko.webp',
    title: 'LibreDB Studio 리뷰: 로컬 AI 에이전트를 선택할 수 있는 오픈소스 SQL 편집기',
    seoTitle: 'LibreDB Studio 리뷰: 로컬 AI 에이전트 SQL 편집기',
    intro:
      'LibreDB Studio는 [libredb.org](https://libredb.org)에서 제공하는 MIT 라이선스의 데이터베이스 에디터로, 브라우저에서 실행되며 Docker, npx 또는 패키지 관리자로 데이터 옆에 배포합니다. 프로젝트는 41개 데이터베이스 엔진을 하나의 화면으로 다룬다고 밝히며, 클라우드 API 대신 로컬 Ollama 모델을 쓸 수 있는 선택형 AI 계층을 더합니다. 이 리뷰는 2026년 12월 22일(버전 2.5.0)에 확인한 공식 웹사이트, 보안 페이지, 공개 GitHub 저장소와 문서를 바탕으로 하며, PromptQuorum은 소프트웨어를 직접 사용해 보지 않았습니다.',
    metaDescription:
      'LibreDB Studio 리뷰: 41개 데이터베이스 엔진을 나열하는 무료 MIT 라이선스 브라우저 SQL 편집기. 로컬 Ollama로 실행할 수 있는 선택형 AI 에이전트를 살펴봅니다.',
    twitterDescription:
      'LibreDB Studio 리뷰: 41개 데이터베이스 엔진을 나열하는 브라우저 기반 오픈소스 SQL 편집기. 로컬 Ollama 모델도 쓸 수 있는 선택형 AI 에이전트와 검증되지 않은 부분을 정리했습니다.',
    audience:
      '여러 데이터베이스를 위한 셀프 호스팅 SQL 편집기 하나를 찾고, AI 기능을 로컬 모델에 둘 수 있는지 따져 보려는 개발자와 데이터 팀.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreDB Studio 리뷰',
    targetKeywords: [
      'libredb studio 리뷰',
      'libredb studio',
      '오픈소스 sql 편집기',
      '셀프 호스팅 데이터베이스 편집기',
      '데이터베이스 ide ollama',
      'ai sql 어시스턴트 로컬 llm',
      'libredb studio vs dbeaver',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock:
      '**LibreDB Studio는 무료로 직접 호스팅하는 SQL 에디터로, 자체 설명에 따르면 브라우저 탭 하나에서 41개 데이터베이스 엔진에 연결하고 AI 질문을 로컬 Ollama 모델로 보낼 수 있습니다.** 모델을 설정하기 전까지 AI는 꺼져 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'LibreDB Studio의 AI 기능에 로컬 LLM을 쓸 수 있나요?',
        answer:
          '네, README와 보안 페이지에 따르면 Ollama, LM Studio 또는 OpenAI 호환 엔드포인트를 지정할 수 있고, 모델을 설정하지 않으면 AI는 꺼집니다. 프로젝트는 Agent 모드용으로 측정한 51개 모델도 공개하며, 하나를 제외하고 모두 Ollama 태그입니다. PromptQuorum은 어느 것도 테스트하지 않았습니다.',
        bullets: [
          'Studio 자체는 MIT 라이선스이며 무료입니다. 접근 거버넌스용 별도 계층인 Platform은 5석부터 유료입니다.',
          '설치는 명령어 하나(Docker 또는 npx)이며, 더블클릭으로 설치하는 데스크톱 앱은 Linux에만 있습니다.',
          'Gemini나 OpenAI 같은 호스팅 모델은 쿼리와 스키마를 보고, Agent 모드에서는 읽기 한 번당 최대 200행도 봅니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'LibreDB Studio란?', anchor: 'what-is-libredb' },
      { label: '받는 방법', anchor: 'get-it' },
      { label: '가격과 라이선스', anchor: 'plans-and-pricing' },
      { label: '기능과 AI', anchor: 'key-features' },
      { label: '개인정보와 데이터 흐름', anchor: 'privacy' },
      { label: '추천 대상', anchor: 'who-should-use' },
      { label: '확인하지 못한 부분', anchor: 'who-should-not-use' },
      { label: '경쟁 제품과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreDB Studio는 데이터베이스 옆에서 브라우저로 실행되는 오픈소스 SQL 편집기이며, 로컬 모델을 쓸 수 있는 AI 어시스턴트와 에이전트를 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '명령어 하나로 실행해 브라우저에서 열고, 데이터베이스 연결을 추가해 쿼리를 작성합니다. Ollama 등으로 제공되는 모델을 함께 연결하면 실행 계획을 설명하고 SQL 초안을 작성할 수 있습니다.',
          },
        ],
        items: [
          '범위: 사이트 집계로는 41개 엔진을 하나의 화면으로 다룹니다(README의 제공자 목록은 이제 44개). PostgreSQL, MySQL, SQLite부터 MongoDB, Redis, ClickHouse, Kubernetes까지 지원합니다.',
          '에이전트: 읽기 전용 데이터베이스 에이전트는 허용하는 엔진에서만 동작합니다. 사이트는 7개를 꼽고, 1.3.0 릴리스 노트는 Kafka, Prometheus, Trino를 포함해 13개를 더했습니다.',
          '버전: 2.5.0은 2026년 12월 20일에 출시되었고(1.0.0은 2026년 10월 17일), 저장소의 마지막 커밋은 2026년 12월 22일입니다.',
          '운영 주체: 웹사이트 개인정보처리방침은 튀르키예에 등록된 Sekoya Grup Bilisim ve Teknoloji Ltd. Sti.를 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 22일에 확인한 공식 웹사이트, 보안 페이지, 공개 GitHub 저장소와 문서를 바탕으로 합니다. 직접 사용, 벤치마크, 보안 테스트는 하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-libredb',
        title: 'LibreDB Studio란?',
        content: [
          '**웹사이트에 따르면 LibreDB Studio는 “데이터 옆에 배포하는 데이터베이스 편집기”입니다. 노트북마다 클라이언트를 설치하는 대신 컨테이너, Helm 차트, npm 패키지로 실행하는 웹 애플리케이션입니다.** 스마트폰이나 태블릿을 포함해 브라우저에서 열고, VS Code와 같은 편집기 코어인 Monaco 기반 SQL 편집기로 테이블, 쿼리, 스키마를 다룹니다.',
          '기본적으로 데이터베이스 도구이며 AI 제품이 아닙니다. AI 기능은 선택형 계층으로, 실행 계획을 설명하고 테이블을 분석하는 모델 기반 어시스턴트와, 읽기 전용 쿼리 초안을 만들고 근거를 인용한 보고서를 쓰는 에이전트가 있습니다. Gemini, OpenAI, Ollama 또는 OpenAI 호환 엔드포인트를 쓸 수 있습니다. 이 리뷰는 무료 MIT 라이선스의 LibreDB Studio만 다루며, 별도 제품인 LibreDB Platform은 다루지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**대부분의 플랫폼에서는 터미널 명령어 하나면 되고, 더블클릭으로 설치하는 데스크톱 앱은 Linux에만 있습니다.** README에 따르면 처음 실행할 때 관리자 비밀번호가 로그에 출력되며, localhost나 HTTPS가 아닌 주소로 접속하는 브라우저에서는 `AUTH_COOKIE_SECURE=false`가 필요합니다. 설정하지 않으면 로그인이 아무 표시 없이 실패합니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': '모든 OS(Docker)',
            '받는 곳': '`docker run -p 3000:3000 ghcr.io/libredb/libredb-studio`',
          },
          {
            '플랫폼': '모든 OS(Node.js 24 이상)',
            '받는 곳': '`npx @libredb/studio`',
          },
          {
            '플랫폼': 'macOS',
            '받는 곳': '`brew install libredb/tap/libredb-studio`',
          },
          {
            '플랫폼': 'Windows',
            '받는 곳': '`winget install LibreDB.Studio` (자체 Node.js 포함 zip)',
          },
          {
            '플랫폼': 'Linux 데스크톱',
            '받는 곳': '[GitHub Releases](https://github.com/libredb/libredb-studio/releases) (AppImage / .deb, x64 / arm64)',
          },
          {
            '플랫폼': 'VS Code 확장',
            '받는 곳': '`code --install-extension libredb.libredb-studio`',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub의 libredb/libredb-studio](https://github.com/libredb/libredb-studio)(MIT)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[libredb.org](https://libredb.org)(문서, 보안 모델, 라이브 데모)',
          },
          {
            '플랫폼': '개인정보처리방침',
            '받는 곳': '[libredb.org/privacy-policy](https://libredb.org/privacy-policy/) (2026년 10월 19일자)',
          },
        ],
        note: '확인한 버전: 2.5.0(2026년 12월 20일 출시). 저장소의 마지막 커밋은 2026년 12월 22일입니다(1.0.0은 2026년 10월 17일 출시). Linux 데스크톱 앱을 제외하면 터미널이 필요하고, 처음 두 행에는 Docker 또는 Node.js 24 이상이 필요합니다. README는 Helm, Snap, deb·rpm 패키지, OpenShift 오퍼레이터, 원클릭 배포도 언급하지만 테스트하지 않았습니다. 1.x에서 업그레이드하기 전에 릴리스 노트를 읽으세요. 2.0.0은 서버 저장소 백업을 요구하는데, 1.3.0이 2.x가 저장한 자격 증명을 읽지 못하기 때문입니다. TLS 모드가 없는 연결은 엔진이 지원하면 이제 인증서 검증(`verify-full`)으로 열립니다. 2.4.0 노트는 OIDC 설치용 단계를 더했습니다. 사이트에 따르면 보안 수정은 최신 릴리스에만 제공됩니다. 라이브 데모는 공유 계정이며, 사이트에 따르면 남겨 둔 내용은 비공개로 유지되지 않습니다. 컨테이너를 시작한 뒤 `http://localhost:3000`을 여세요. macOS에서는 설치 명령 전에 `brew trust libredb/tap`을 실행합니다. 배포 가이드에 따르면 Windows zip에는 자체 Node.js가 들어 있습니다. 한국어 README는 [docs/i18n/README.ko.md](https://github.com/libredb/libredb-studio/blob/main/docs/i18n/README.ko.md)에 있으며, 영어 README의 번역이고 내용이 다르면 영어판이 우선한다고 합니다.',
      },
      pricing: {
        id: 'plans-and-pricing',
        title: '가격과 라이선스',
        content: [
          '**LibreDB Studio는 무료입니다. 웹사이트에는 “MIT license. All of it, nothing held back”과 “no paid edition, no hosted offering, and no capability held back”이라고 적혀 있습니다.** 싱글 사인온, 역할 기반 접근 제어, 감사 로그, AI 기능이 모두 MIT 빌드에 포함됩니다.',
          '별도 제품인 LibreDB Platform은 데이터베이스 접근을 관리하는 직접 호스팅 계층으로, "paid beyond 4 seats"이며 관리자 1명과 사용자 3명은 12개월 동안 무료 라이선스가 있습니다. 페이지에 따르면 Elastic License 2.0의 소스 공개형이고 라이선스 키 없이는 시작되지 않습니다. 페이지에는 가격이 없고, 필요한 좌석 수에 맞춰 견적을 보낸다고 적혀 있습니다.',
        ],
        note: '클라우드 AI 제공자는 별도로 청구합니다. Gemini, OpenAI 등의 API는 제공자가 요금을 부과하고, 로컬 Ollama 모델은 본인의 하드웨어 비용만 듭니다. README는 Studio가 MIT 라이선스이고 의존성 하나인 elkjs는 EPL-2.0이라고 밝힙니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 AI',
        content: [
          '**에디터가 핵심 제품이고, AI 계층은 그 위에 얹히며 모델을 설정하기 전까지 꺼져 있습니다.** 아래 항목은 README, 웹사이트, 프로젝트 문서에서 가져왔습니다.',
        ],
        items: [
          '**에디터.** 스키마를 인식하는 자동 완성, 탭과 저장된 쿼리, 명령 팔레트, 엔진이 지원하면 시각적 EXPLAIN 플랜, 대화형 ER 다이어그램, 마이그레이션 SQL을 생성하는 스키마 비교, 필터·피벗 테이블·차트·CSV/JSON/SQL 내보내기가 있는 결과 그리드.',
          '**엔진.** 사이트 집계로는 하나의 화면에서 41개 엔진. 포함된 패키지로 생성되는 README의 제공자 목록은 내장 LibreDB 저장소를 포함해 44개 항목입니다. PostgreSQL, MySQL, Oracle, SQL Server, SQLite, DuckDB, MongoDB, Redis, ClickHouse, Snowflake, BigQuery, Kafka, Kubernetes 등이 있고, Kafka, Prometheus, Kubernetes처럼 설계상 읽기 전용인 것도 많습니다. 2026년 가을의 제3자 기사는 16개 또는 46개 엔진이라고 하는데, 세는 시점과 방식이 다릅니다. 2.0.0부터 각 엔진은 전용 제공자 패키지에서 옵니다.',
          '**데이터베이스 에이전트.** README 설명에 따르면 목표를 말하면 에이전트가 SQL을 작성하고, 결과를 읽고, 결과를 인용하는 보고서를 씁니다. 에이전트 가이드는 읽기 전용이라고 하며, 쓰기는 엔진의 읽기 전용 세션이나 Studio가 전송 전에 거부합니다. PostgreSQL에서는 프로젝트가 postgresql.org에 올린 소식이 읽기 전용 트랜잭션(BEGIN READ ONLY)을 설명합니다. 한 번의 실행은 18~45개 문과 읽기당 200행으로 제한됩니다. 에이전트 가이드에 따르면 권장 내용을 실행하지 않으며, 유일한 예외는 Analyze 답변을 편집기에서 자동 실행하는 선택 기능입니다. 실행마다 동의를 요청하고, 실행이 그 문을 이미 직접 실행했고 플랜이 저비용으로 읽히며 실행 자체가 2초 이내였을 때만 동작합니다. Agent 모드에는 도구를 호출할 수 있는 모델이 필요합니다. 실행할 문 하나만 작성해 주는 Plan 모드는 모든 연결에서 열립니다.',
          '**에이전트 지원 범위.** Agent 모드는 제공자 패키지가 허용하는 엔진에서만 동작합니다. 사이트는 7개(PostgreSQL, MySQL과 MariaDB, SQLite, DuckDB, SQL Server, MongoDB, Kubernetes)를 꼽고 Oracle과 Couchbase에는 없다고 합니다. 2026년 11월 10일의 1.3.0 릴리스 노트는 Kafka, Prometheus, Trino를 포함해 13개 엔진의 읽기를 더했습니다. 사이트 푸터는 아직 1.2.0을 표시하므로 사이트 목록이 뒤처졌을 수 있습니다.',
          '**로컬 모델.** 프로젝트는 자체 Agent 모드 측정(여섯 개 화면, 각각 연속 다섯 번 통과, 자체 샘플 데이터베이스 사용)을 통과한 51개 모델 목록을 공개하며, 하나를 제외하고 모두 qwen3:4b, qwen2.5:7b, gemma4:12b, gpt-oss:20b 같은 Ollama 태그입니다. 측정 시간은 64 GB Apple M5 Max 한 대와 Ollama 0.32.13, 0.33.0(대부분의 모델)에서 나온 것입니다. 프로젝트는 이를 하한이라 부르며 통과 여부만 다른 환경에 적용된다고 말합니다. 이는 프로젝트의 보고이며 PromptQuorum은 재현하지 않았습니다.',
          '**기타 AI 도우미.** 파괴적인 문장 실행 전 위험 분석, 쉬운 말로 풀어 쓴 EXPLAIN 요약, AI가 작성하는 데이터 프로필.',
          '**저장소.** 기본값(`STORAGE_PROVIDER=local`)에서는 연결, 저장된 쿼리, 기록이 브라우저의 localStorage에 있습니다. `sqlite` 또는 `postgres`를 쓰면 로그인한 사용자별 비공개 워크스페이스로 서버에 저장됩니다. 저장소 가이드에 따르면 컨테이너에서는 SQLite 파일에 볼륨이 필요하며, 없으면 컨테이너를 교체할 때 사라집니다.',
          '**거버넌스.** PKCE를 지원하는 OIDC 싱글 사인온, 2단계 코드와 패스키가 있는 로컬 계정, 역할 기반 접근 제어, 감사 로그, 기본값이 꺼짐인 MCP 서버. AI 에이전트와 MCP 작업은 감사 기록에 나타납니다.',
        ],
        note: '에이전트 가이드에 따르면 에이전트는 독립 실행형 앱에만 포함되며, 내장 npm 패키지에는 없습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 데이터 흐름',
        content: [
          '**모델을 설정하지 않으면 에이전트도 AI 기능도 없으므로, 프로젝트의 데이터 흐름 가이드에 따르면 모델 제공자에게 아무것도 전송되지 않습니다. Ollama나 사용자 지정 엔드포인트를 설정하면 API 키가 없어도 AI가 켜집니다.** 모델 요청은 모두 설정한 하나의 제공자로 갑니다. Agent 모드에서 그 제공자는 목표, 최대 6,000자의 스키마 목록, 객체 간 관계(이름만), 모델이 요청하는 읽기마다 최대 200행을 받습니다. 가이드에 따르면 데이터베이스 자격 증명은 전송되지 않습니다. 호스팅 모델에 대해 보안 페이지는 "A cloud LLM sees the query"라고 말합니다. 데이터 프로파일러의 AI 요약은 각 열의 최솟값과 최댓값도 보내며, 이는 데이터의 실제 값입니다.',
          '보안 페이지는 민감한 데이터에는 로컬 Ollama나 LM Studio로 AI를 실행하라고 권합니다. 자체 한계도 적고 있습니다. 데이터베이스 비밀번호와 SSH 키를 포함한 연결 정보는 어떤 저장소 제공자를 쓰든 브라우저 localStorage에 암호화되지 않은 채 남습니다. sqlite나 postgres 저장소에서는 서버 쪽 사본이 AES-256-GCM으로 암호화되지만, 저장소 API는 저장된 비밀번호를 소유자에게 평문으로 돌려줍니다. env 모드의 로컬 로그인에서는 비밀번호가 해시 없이 비교되고, 민감한 열의 화면 마스킹은 화면 수준 기능이지 보안 경계가 아닙니다. 사이트의 개인정보 처리방침은 사이트만 다루며, 사이트는 동의 후 Google Analytics와 Meta Pixel을 불러옵니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 자체의 설명입니다. PromptQuorum은 코드를 감사하거나 네트워크 트래픽을 검사하거나 로컬 모델 경로를 테스트하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**여러 종류의 데이터베이스를 운영하며, 싱글 사인온과 감사 로그를 갖춘 셀프 호스팅 편집기 하나를 원하는 팀.**',
          '**SQL 작업에 AI의 도움을 받고 싶지만 모델은 자체 하드웨어에 두어야 하는 개발자.**',
          '**기기마다 데스크톱 클라이언트를 설치하기보다 브라우저 도구를 선호하는 분.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 부분',
        items: [
          '**로컬 모델 경로.** 프로젝트는 자체 Agent 모드 측정을 통과한 51개 모델을 나열하며, 측정은 64 GB Apple M5 Max 한 대에서 이뤄졌습니다(프로젝트 보고). PromptQuorum은 어느 것도 실행하지 않았습니다. 프로젝트 스스로 이 측정이 다른 데이터베이스, 더 큰 스키마, SQL의 정확성은 다루지 않는다고 말하므로, 사용자의 하드웨어에서 쓸 만한 SQL이 나오는지는 테스트되지 않았습니다.',
          '**제품 원격 측정.** 개인정보 처리방침은 사이트만 다룹니다. 데이터 흐름 가이드에 따르면 서버의 다른 외부 연결은 운영자가 설정한 호스트(데이터베이스, OIDC 발급자, 모델 제공자)로 가며, OpenAI의 기본 주소와 npx의 버전당 한 번 GitHub 다운로드는 예외입니다. PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다.',
          '**엔진별 깊이.** 사이트는 SQL Server에 EXPLAIN 동작이 없고 Oracle에 에이전트가 없는 것처럼 엔진별 한계를 적고 있습니다. 어느 엔진도 실제로 써 보지 않았습니다.',
          '**보안 관련 주장.** 보안 페이지의 체크섬, 스캔, 역할 제어는 프로젝트의 설명이며 감사하지 않았습니다.',
          '**업그레이드.** 2.0.0부터 2.4.0까지의 릴리스 노트에는 저장소 백업 같은 필수 단계가 있으며, 업그레이드는 실행하지 않았습니다.',
          '**제3자 등재.** README는 데이터베이스 프로젝트가 문서에 Studio를 올린다고 하며, 예를 들어 MariaDB 페이지는 MariaDB가 테스트, 검증, 지원하지 않는 제3자 소프트웨어라고 설명합니다.',
          '**실사용 품질.** 속도, 편집기 품질, 큰 결과의 처리, 모바일 화면은 테스트하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[Tabby](/ko/power-local-llm/tabby-review)',
            '플랫폼': '셀프 호스팅 서버, IDE 플러그인',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': '편집기용 셀프 호스팅 코드 자동 완성 어시스턴트이며, 데이터베이스 클라이언트가 아닙니다',
          },
          {
            '앱': '[Continue.dev](/ko/power-local-llm/continue-dev-review)',
            '플랫폼': 'VS Code, JetBrains',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'IDE에서 동작하는 오픈소스 코딩 어시스턴트로, Ollama를 통해 로컬 모델을 쓸 수 있습니다',
          },
          {
            '앱': '[Cline](/ko/power-local-llm/cline-review)',
            '플랫폼': 'VS Code',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'VS Code 안에서 파일을 편집하고 명령을 실행할 수 있는 자율형 코딩 에이전트',
          },
          {
            '앱': '[Aider](/ko/power-local-llm/aider-review)',
            '플랫폼': '터미널',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': '로컬 또는 클라우드 모델로 git 저장소를 편집하는 터미널 페어 프로그래밍 도구',
          },
          {
            '앱': '[DBeaver](https://github.com/dbeaver/dbeaver)',
            '플랫폼': '데스크톱 앱(멀티 플랫폼)',
            '가격 / 라이선스': '무료(Community) / Apache 2.0, Pro 버전 있음',
            '핵심 차이': '각 PC에 설치하는 데이터베이스 클라이언트로, 서버를 운영하고 싶지 않다면 더 적합합니다. README에 따르면 Community의 AI 채팅은 OpenAI(사용자 지정 엔드포인트)와 Copilot을 지원하고, Ollama 기본 지원은 Pro 버전에 있다고 합니다',
          },
          {
            '앱': '[Chat2DB](/ko/power-local-llm/chat2db-review)',
            '플랫폼': '데스크톱(macOS, Windows, Linux), Docker',
            '가격 / 라이선스': 'Community 무료 / 소스 공개형',
            '핵심 차이': 'macOS와 Windows용 설치 파일이 있는 AI 데이터베이스 클라이언트로, LibreDB Studio에는 Linux 외 데스크톱 앱이 없습니다. LICENSE에 따르면 5.3.0 이후 Community 판은 추가 조건이 붙은 수정 Apache 2.0이며, AI는 직접 연결한 모델을 씁니다',
          },
        ],
        note: 'DBeaver와 Chat2DB는 LibreDB Studio처럼 데이터베이스 클라이언트입니다. Tabby, Continue.dev, Cline, Aider는 데이터베이스 에디터가 아니라 같은 디렉터리 카테고리에서 리뷰한 가장 가까운 도구로, 모두 코드에 대한 AI 지원을 중심으로 합니다. 경쟁 제품 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요(DBeaver와 Chat2DB 정보는 2026년 12월 22일에 확인).',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LibreDB Studio는 내 데이터를 클라우드로 보내나요?',
            a: '프로젝트의 데이터 흐름 가이드에 따르면 기본값으로는 보내지 않습니다. 모델을 설정하지 않으면 AI는 꺼져 있고 모델 제공자에게 아무것도 가지 않으며, PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다. Gemini나 OpenAI를 선택하면 쿼리와 스키마 맥락이 그 제공자에게 가고, Agent 모드에서는 각 읽기가 반환하는 행(최대 200행)도 갑니다.',
          },
          {
            q: 'AI 에이전트는 어떤 데이터베이스를 읽을 수 있나요?',
            a: 'Agent 모드는 제공자 패키지가 허용하는 엔진에서만 동작합니다. 사이트는 PostgreSQL, MySQL과 MariaDB, SQLite, DuckDB, SQL Server, MongoDB, Kubernetes를 꼽고, 1.3.0 릴리스 노트는 Kafka, Prometheus, Trino 등 13개를 더했습니다. 다른 엔진에서도 Plan 모드는 직접 실행할 SQL을 작성합니다.',
          },
          {
            q: 'LibreDB Studio는 상업적 용도로도 무료인가요?',
            a: 'Studio는 상업적 사용을 허용하는 MIT 라이선스입니다. 별도의 거버넌스 계층 Platform은 Elastic License 2.0의 소스 공개형이며 5번째 좌석부터 유료입니다.',
          },
          {
            q: 'Docker 없이 실행할 수 있나요?',
            a: '네. README에 따르면 Node.js 24 이상에서 `npx @libredb/studio`를 쓰거나, Homebrew, winget, Linux 데스크톱 앱을 사용할 수 있습니다.',
          },
          {
            q: '프로젝트는 Agent 모드용으로 어떤 로컬 모델을 나열하나요?',
            a: '문서는 자체 측정을 통과한 51개 모델을 나열하며, 하나를 제외하고 Ollama 태그이고 qwen3:4b, qwen2.5:7b, gemma4:12b, gpt-oss:20b 등이 있습니다. 시간은 64 GB Apple M5 Max 한 대에서 나온 것이며 PromptQuorum은 재현하지 않았습니다.',
          },
          {
            q: '1.x에서 2.x로 업그레이드하기 전에 무엇을 해야 하나요?',
            a: '먼저 서버 저장소를 백업하세요. 2.0.0 릴리스 노트에 따르면 1.3.0은 2.x가 저장한 자격 증명을 읽지 못하고, TLS 모드가 없는 연결은 엔진이 지원하면 이제 인증서 검증으로 열립니다. 2.4.0 노트는 OIDC 설치용 단계를 더했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'LibreDB Studio는 폭넓은 오픈소스 SQL 에디터이며, AI 계층은 선택형이고 로컬 모델을 지정할 수 있습니다. 출처들은 자체 보안 한계를 포함해 이를 분명하게 설명하고, Studio의 라이선스는 단순한 MIT입니다. 프로젝트는 빠르게 움직여 10월 17일의 1.0.0에서 2026년 12월 20일의 2.5.0까지 업그레이드 때 조치가 필요한 릴리스가 여러 번 있었으므로, 업데이트 전에 릴리스 노트를 읽으세요. 많은 엔진을 위해 직접 호스팅하는 에디터 하나를 원하는 팀에 맞습니다. 로컬 AI 경로, 원격 측정, 일상 사용 품질은 테스트되지 않았고, 에이전트는 허용하는 엔진에서만 동작합니다. 데이터베이스가 아니라 코드에 대한 AI 지원이 목적이라면 [Tabby](/ko/power-local-llm/tabby-review)나 [Continue.dev](/ko/power-local-llm/continue-dev-review)를, AI 채팅이 있는 데스크톱 데이터베이스 클라이언트라면 DBeaver나 [Chat2DB](/ko/power-local-llm/chat2db-review)를 비교해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LibreDB Studio 웹사이트](https://libredb.org) — 제품 설명, 엔진, 라이선스, 배포 채널(2026년 12월 22일 확인).',
          '[LibreDB 보안 모델](https://libredb.org/security/) — 인증, 자격 증명 저장, AI 데이터 흐름(2026년 12월 22일 확인).',
          '[LibreDB 개인정보 처리방침](https://libredb.org/privacy-policy/) — 사이트 데이터, 운영자, 보관 기간(2026년 10월 19일자).',
          '[LibreDB Platform 페이지](https://libredb.org/platform/) — 유료 거버넌스 계층, 라이선스, 무료 구간(2026년 12월 22일 확인).',
          '[GitHub의 libredb/libredb-studio](https://github.com/libredb/libredb-studio) — README, 라이선스, 저장소 활동(2026년 12월 22일 확인).',
          '[LibreDB Studio 릴리스](https://github.com/libredb/libredb-studio/releases) — 1.0.0부터 2.5.0(2026년 12월 20일)까지의 릴리스 노트(2026년 12월 22일 확인).',
          '[에이전트 데이터 흐름](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_DATA_FLOW.md) — 모델 제공자가 받는 내용(2026년 12월 22일 확인).',
          '[에이전트 가이드](https://github.com/libredb/libredb-studio/blob/main/docs/AGENT_GUIDE.md) — 모드, 워크플로, 한계(2026년 12월 22일 확인).',
          '[Agent 모드의 모델](https://github.com/libredb/libredb-studio/blob/main/docs/llms/README.md) — 프로젝트가 측정한 51개 모델 목록(2026년 12월 22일 확인).',
          '[저장소 가이드](https://github.com/libredb/libredb-studio/blob/main/docs/STORAGE.md) — 브라우저, SQLite, PostgreSQL 저장소(2026년 12월 22일 확인).',
          '[배포 가이드](https://github.com/libredb/libredb-studio/blob/main/docs/DISTRIBUTION.md) — 설치 채널과 Windows zip(2026년 12월 22일 확인).',
          '[VS Code용 LibreDB Studio](https://marketplace.visualstudio.com/items?itemName=libredb.libredb-studio) — 마켓플레이스 등록 페이지(2026년 12월 22일 확인).',
          '[PostgreSQL 프로젝트 소식](https://www.postgresql.org/about/news/libredb-studio-an-open-source-self-hosted-sql-ide-for-postgresql-in-the-browser-3368/) — 2026년 8월 20일 LibreDB가 게시(버전 0.12.0), PostgreSQL에서의 읽기 전용 실행을 설명.',
          '[MariaDB 문서: LibreDB Studio](https://mariadb.com/docs/server/clients-and-utilities/graphical-and-enhanced-clients/libredb-studio) — 제3자 소프트웨어로 설명(2026년 12월 22일 확인).',
          '[Linuxiac](https://linuxiac.com/meet-libredb-studio-a-new-open-source-self-hosted-sql-ide/) — 2026년 9월 9일 뉴스 기사로 16개 엔진을 언급.',
          '[Noted](https://noted.lol/p/65351b49-26c0-4f20-96df-09cd248d71a0/) — 2026년 10월 3일 기사로 제목에 46개 데이터베이스를 언급.',
          '[GitHub의 DBeaver](https://github.com/dbeaver/dbeaver) — 라이선스와 AI 제공자가 담긴 README(2026년 12월 22일 확인).',
          '[GitHub의 Chat2DB](https://github.com/OtterMind/Chat2DB) — 라이선스와 플랫폼(2026년 12월 22일 확인).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Tabby 리뷰](/ko/power-local-llm/tabby-review) — 셀프 호스팅 코드 자동 완성 어시스턴트.',
          '[Continue.dev 리뷰](/ko/power-local-llm/continue-dev-review) — Ollama와 함께 쓰는 오픈소스 IDE 어시스턴트.',
          '[Cline 리뷰](/ko/power-local-llm/cline-review) — VS Code용 자율형 코딩 에이전트.',
          '[Aider 리뷰](/ko/power-local-llm/aider-review) — 로컬 또는 클라우드 모델로 하는 터미널 페어 프로그래밍.',
          '[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — 데스크톱 설치 파일이 있는 AI 데이터베이스 클라이언트.',
          '[Grist 리뷰](/ko/power-local-llm/grist-review) — 데이터베이스 열과 스프레드시트 수식을 결합한 오픈소스 관계형 스프레드시트.',
          '[코드 개발용 로컬 LLM 비교](/ko/power-local-llm/local-llm-code-development-compared) — 카테고리 비교.',
        ],
      },
    },
  },
}
