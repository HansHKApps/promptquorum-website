// Capka Review: self-hosted AI agent platform that returns finished files (LyoSU/capka)
// Slug: capka-review
// Sources (all read 2026-12-25, no hands-on testing): capka.app, capka.app/llms.txt, /llms-full.txt and /docs/models, GitHub README, SECURITY.md,
// CHANGELOG.md, docker-compose.yml, src/lib/providers/registry.ts, src/lib/models/catalog.ts, ee/LICENSE, release v0.47.1 (2026-11-10),
// commits (last 2026-12-11). No privacy policy or imprint found (capka.app/privacy/ 404). Free: no storefront prices. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://capka.app',
    nugget: {
      angle: 'the sandbox has no internet by default',
      fact: 'The security notes say the org-wide setting "Let code reach the internet" is off out of the box; an admin must enable it.',
      sourceUrl: 'https://github.com/LyoSU/capka/blob/master/SECURITY.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka Review: The Sandbox Has No Internet by Default',
    seoTitle: 'Capka Review: The Sandbox Has No Internet by Default',
    intro: 'Capka is an open-source AI agent platform you host on your own Linux server: you attach files, describe the result and get documents back. It is developed by one person and published at [capka.app](https://capka.app). This review is based on the official site, the repository and its documents, read on 25 December 2026; PromptQuorum has not installed or tested Capka.',
    metaDescription: 'Capka review: self-hosted AI agent that returns finished files. Sandbox internet is off until an admin enables it. Setup, models and limits.',
    twitterDescription: 'Capka review: self-hosted AI agent that returns finished files. Sandbox internet is off until an admin enables it. Setup, models and limits.',
    audience: 'People who consider running Capka on their own server and want to know its requirements, network behaviour and limits.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'capka review',
    targetKeywords: [
      'capka review',
      'capka ai agent',
      'capka self-hosted',
      'capka ollama',
      'self-hosted ai coworker',
      'capka install',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka is a self-hosted AI agent that hands back finished files, and its code sandbox has no internet access until an administrator switches it on.** It needs a Linux server with Docker and a model that you connect.',
    quickAnswerTop: {
      en: {
        question: 'Can Capka go online while it works?',
        answer: 'Not on a fresh install. The [security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md) say the organisation-wide setting "Let code reach the internet" is off out of the box, and an admin has to enable it in the app.',
        bullets: [
          'Once enabled, private network ranges and cloud metadata addresses stay blocked for sandbox code, per the README.',
          'An operator can forbid egress completely with SANDBOX_ALLOW_NETWORK=false.',
          'The model connection is separate: the app server calls your chosen provider.',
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
        label: 'Before You Install Capka',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Capka?',
        anchor: 'what-is-capka',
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
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'Who Should Look Elsewhere',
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
            text: 'Capka is a multi-user web app that gives every chat its own Linux container where an AI agent works on your files.',
          },
          {
            type: 'plain-terms',
            text: 'You put it on a server, connect a model, upload spreadsheets or documents and ask for a report; the agent works there and returns files.',
          },
        ],
        items: [
          'License: AGPL-3.0, free, with no per-seat fee; you pay for your server and any paid model.',
          'Version 0.47.1 was released on 10 November 2026 and the latest commit is dated 11 December 2026, so no stale-project warning applies.',
          'Models: Anthropic, OpenRouter, any OpenAI-compatible endpoint, or local models through Ollama.',
          'Developer: a solo open-source project by Yuri Ly (GitHub account LyoSU).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review dated 25 December 2026. PromptQuorum has not installed or benchmarked Capka, so output quality, speed and isolation strength are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Capka',
        content: '**Check the server, the network settings and the model address before you install.**',
        items: [
          'What the landing page does not lead with: the page says each chat computer "goes online", but per the [security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md) that access is off until an admin enables it.',
          'Local model address: the [Ollama form](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts) pre-fills `http://localhost:11434/api`, while the [compose file](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) runs the app in a container and maps no host name. Expect to enter an address the container can reach; we did not test this.',
          'Be careful: per the [security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md), only rootless Docker or gVisor keeps a container escape from meaning root on the host.',
          'Alternatives: compare [Open WebUI](/local-llms/open-webui-review) or [Agent Zero](/power-local-llm/agent-zero-review) if your main need differs.',
          'What this page adds: the network default, the local model address and the security limits in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Capka.',
      },
      overview: {
        id: 'what-is-capka',
        title: 'What Is Capka?',
        content: [
          '**Capka is built for tasks whose output is a file, such as a report, a cleaned spreadsheet, a converted document or a patch.** The maker describes it as a self-hosted AI coworker and a community-driven alternative to Claude Cowork.',
          'Each chat, or each project for chats inside one, gets a separate sandbox with its own storage. Turns run as jobs on the server, so a closed browser tab does not lose the reply, according to the [README](https://github.com/LyoSU/capka#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You install Capka on a server with one shell command; there is no desktop or phone app to download.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[capka.app](https://capka.app)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            Option: 'Install',
            'How to get it': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh), piped to `sh`',
          },
          {
            Option: 'Live demo',
            'How to get it': '[demo.capka.app](https://demo.capka.app/), account needed',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found on capka.app',
          },
        ],
        note: 'Command from the README: `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. Read the script first; it can install Docker. It defaults to the newest release tag, and the website still showed version 0.43.0 on the read date.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The documented minimum is a small Linux server; model hardware comes on top if you run models locally.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'System',
            'What the sources say': 'Linux with Docker, x86_64 or arm64',
          },
          {
            Item: 'Minimum',
            'What the sources say': '1-2 vCPU / 2 GB RAM / 20 GB disk',
          },
          {
            Item: 'Recommended',
            'What the sources say': '2 vCPU / 4 GB RAM / 40 GB disk',
          },
          {
            Item: 'Sandbox image',
            'What the sources say': 'About 7.5 GB unpacked',
          },
          {
            Item: 'Interface languages',
            'What the sources say': 'English and Ukrainian',
          },
        ],
        note: 'The figures come from the README; the language list reflects the two message files in the repository. Add more RAM for several users, large documents or gVisor.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**These features are stated in the README or on the site; none was tested.**',
        ],
        items: [
          '**Tools in the sandbox.** Python, Node, FFmpeg, ImageMagick, LibreOffice, pandoc, Playwright with Chromium and OCR; no Java or LaTeX.',
          '**Team accounts.** Multi-user, with registration closed by default after setup.',
          '**Admin controls.** Allow, ask or deny rules, an audit log and token spend per person.',
          '**Schedules.** Daily, weekly or monthly runs that leave a finished file.',
          '**Telegram.** The same files and context are reachable from a Telegram bot.',
          '**Extensions.** Skills, MCP connectors and marketplace bundles.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the documentation, uploads and results stay on your server, and the content a task needs is sent to the model provider you configure.** With a local model, inference can stay inside your own infrastructure, per the [model documentation](https://capka.app/docs/models/).',
          'The app also makes its own requests: the [catalog code](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts) fetches model lists from OpenRouter, a LiteLLM file on GitHub and models.dev. Agent tracing over OpenTelemetry is off unless you set an endpoint.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The security notes describe the audit log as best-effort and the content security policy as partial. These are the project\'s own statements, not an audit by PromptQuorum.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Small teams** that want one shared instance where members never handle provider keys.',
          '**Office work on files** such as merging exports into a report.',
          '**Operators** comfortable maintaining a Linux server with Docker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Look Elsewhere',
        items: [
          '**People who only want to chat** with a model; the README itself says a plain chat app is simpler.',
          '**Anyone needing vendor support with an SLA**, which the README says Capka does not offer.',
          '**Enterprises needing single sign-on:** the [security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md) place SSO, OIDC and SCIM in a separate commercial edition; the `ee/` folder is still empty.',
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
            App: '[Agent Zero](/power-local-llm/agent-zero-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Autonomous agent that writes and runs code',
          },
          {
            App: '[Odysseus](/power-local-llm/odysseus-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Workspace for chat, agents, research and documents',
          },
          {
            App: '[Open WebUI](/local-llms/open-webui-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            'Price / license': 'Free / Open WebUI License',
            'Key difference': 'Chat interface with built-in document search',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Platforms: 'Linux, Web',
            'Price / license': 'Freemium / MIT + Enterprise',
            'Key difference': 'Enterprise search and document assistant',
          },
        ],
        note: 'Check current price, license and platforms on each app’s own page; PromptQuorum did not test these against Capka.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Capka work without a cloud model?',
            a: 'Ollama is a listed provider, so a local model is an option. The documentation notes that smaller local models may suit routine tasks better than complex analysis.',
          },
          {
            q: 'Is Capka free for commercial use?',
            a: 'The code is under AGPL-3.0. If you run a modified version as a public network service, the README says the source-availability terms apply; ask a lawyer about your case.',
          },
          {
            q: 'How do upgrades work?',
            a: 'Run the backup script and then the update script in the install folder. The [changelog](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md) listed unreleased changes, one of them breaking, so follow release tags and back up first.',
          },
          {
            q: 'Can Capka reach devices on my local network?',
            a: 'Per the README, sandbox code cannot, since private ranges are blocked. Model provider addresses can be private by default, and an admin can block that too.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Capka is a focused choice for turning uploaded files into finished documents on your own server, with clearly written security notes. Weigh that against a single maintainer, a server to run and a sandbox that stays offline until you change a setting. PromptQuorum has not tested how well the agent does the work.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[capka.app](https://capka.app) and [capka.app/llms.txt](https://capka.app/llms.txt), read 25 December 2026',
          '[README](https://github.com/LyoSU/capka#readme) and [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md), read 25 December 2026',
          '[Release v0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1) and [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[Model documentation](https://capka.app/docs/models/), [docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) and [provider registry](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Agent Zero](/power-local-llm/agent-zero-review) — Autonomous agent that writes and runs code',
          '[Odysseus](/power-local-llm/odysseus-review) — Workspace for chat, agents, research and documents',
          '[Open WebUI](/local-llms/open-webui-review) — Chat interface with built-in document search',
          '[Onyx](/power-local-llm/onyx-review) — Enterprise search and document assistant',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Capka Review: The Sandbox Has No Internet by Default',
      description: 'Capka review: self-hosted AI agent that returns finished files. Sandbox internet is off until an admin enables it. Setup, models and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/capka-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Capka',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI agent',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/capka-review',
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
          name: 'Capka Review',
          item: 'https://www.promptquorum.com/power-local-llm/capka-review',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka im Test-Check: Die Sandbox startet ohne Internet',
    seoTitle: 'Capka-Rezension: Die Sandbox startet ohne Internetzugang',
    intro: 'Capka ist eine quelloffene Plattform für KI-Agenten, die Sie auf einem eigenen Linux-Server betreiben: Sie hängen Dateien an, beschreiben das Ergebnis und bekommen Dokumente zurück. Eine einzelne Person entwickelt das Projekt, die Website ist [capka.app](https://capka.app). Diese Rezension stützt sich auf die offizielle Seite, das Repository und seine Dokumente, gelesen am 25. Dezember 2026; PromptQuorum hat Capka weder installiert noch getestet.',
    metaDescription: 'Capka-Rezension: selbst gehosteter KI-Agent, der fertige Dateien liefert. Die Sandbox hat erst nach Freigabe durch den Admin Internetzugang.',
    twitterDescription: 'Capka-Rezension: selbst gehosteter KI-Agent, der fertige Dateien liefert. Die Sandbox hat erst nach Freigabe durch den Admin Internetzugang.',
    audience: 'Alle, die Capka auf einem eigenen Server betreiben wollen und Anforderungen, Netzwerkverhalten und Grenzen kennen möchten.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'capka rezension',
    targetKeywords: [
      'capka rezension',
      'capka ki agent',
      'capka selbst hosten',
      'capka ollama',
      'selbst gehosteter ki kollege',
      'capka installieren',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka ist ein selbst gehosteter KI-Agent, der fertige Dateien zurückgibt, und seine Code-Sandbox hat keinen Internetzugang, bis ein Administrator ihn einschaltet.** Nötig sind ein Linux-Server mit Docker und ein Modell, das Sie anbinden.',
    quickAnswerTop: {
      de: {
        question: 'Kann Capka bei der Arbeit ins Internet?',
        answer: 'Nach einer frischen Installation nicht. Laut den [Sicherheitshinweisen](https://github.com/LyoSU/capka/blob/master/SECURITY.md) ist die organisationsweite Einstellung „Let code reach the internet" ab Werk ausgeschaltet; ein Admin muss sie in der App aktivieren.',
        bullets: [
          'Nach der Freigabe bleiben laut README private Netzbereiche und Cloud-Metadaten-Adressen für Code in der Sandbox gesperrt.',
          'Mit SANDBOX_ALLOW_NETWORK=false kann der Betreiber ausgehende Verbindungen ganz verbieten.',
          'Die Modellverbindung läuft getrennt: Der App-Server ruft den gewählten Anbieter auf.',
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
        label: 'Bevor Sie Capka installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Capka?',
        anchor: 'what-is-capka',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut den Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Für wen eher nicht',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'Capka ist eine Web-App für mehrere Nutzer, die jedem Chat einen eigenen Linux-Container gibt, in dem ein KI-Agent mit Ihren Dateien arbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren es auf einem Server, binden ein Modell an, laden Tabellen oder Dokumente hoch und bitten um einen Bericht; der Agent arbeitet dort und liefert Dateien.',
          },
        ],
        items: [
          'Lizenz: AGPL-3.0, kostenlos, ohne Gebühr pro Nutzer; Sie bezahlen Ihren Server und gegebenenfalls ein kostenpflichtiges Modell.',
          'Version 0.47.1 erschien am 10. November 2026, der letzte Commit ist vom 11. Dezember 2026; eine Warnung wegen Inaktivität entfällt.',
          'Modelle: Anthropic, OpenRouter, jeder OpenAI-kompatible Endpunkt oder lokale Modelle über Ollama.',
          'Entwickler: ein Ein-Personen-Projekt von Yuri Ly (GitHub-Konto LyoSU).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasierte Rezension vom 25. Dezember 2026. PromptQuorum hat Capka nicht installiert oder gemessen; Ergebnisqualität, Tempo und Stärke der Isolation sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Capka installieren',
        content: '**Prüfen Sie vor der Installation Server, Netzwerkeinstellungen und die Modelladresse.**',
        items: [
          'Was die Startseite nicht voranstellt: Dort heißt es, der Rechner jedes Chats gehe online; laut den [Sicherheitshinweisen](https://github.com/LyoSU/capka/blob/master/SECURITY.md) ist dieser Zugang aber aus, bis ein Admin ihn aktiviert.',
          'Adresse für lokale Modelle: Das [Ollama-Formular](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts) ist mit `http://localhost:11434/api` vorbelegt, während die [Compose-Datei](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) die App in einem Container ausführt und keinen Hostnamen zuordnet. Rechnen Sie damit, eine für den Container erreichbare Adresse einzutragen; getestet haben wir das nicht.',
          'Vorsicht: Laut den [Sicherheitshinweisen](https://github.com/LyoSU/capka/blob/master/SECURITY.md) verhindern nur Rootless Docker oder gVisor, dass ein Container-Ausbruch Root-Rechte auf dem Host bedeutet.',
          'Alternativen: Vergleichen Sie [Open WebUI](/de/local-llms/open-webui-review) oder [Agent Zero](/de/power-local-llm/agent-zero-review), wenn Ihr Hauptbedarf ein anderer ist.',
          'Was diese Seite ergänzt: Netzwerk-Voreinstellung, lokale Modelladresse und Sicherheitsgrenzen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Capka nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-capka',
        title: 'Was ist Capka?',
        content: [
          '**Capka ist für Aufgaben gedacht, deren Ergebnis eine Datei ist, etwa ein Bericht, eine bereinigte Tabelle, ein konvertiertes Dokument oder ein Patch.** Der Entwickler beschreibt es als selbst gehosteten KI-Kollegen und als von der Community getragene Alternative zu Claude Cowork.',
          'Jeder Chat, beziehungsweise jedes Projekt, erhält eine eigene Sandbox mit eigenem Speicher. Die Durchläufe laufen als Aufträge auf dem Server, sodass ein geschlossener Browsertab die Antwort laut [README](https://github.com/LyoSU/capka#readme) nicht verliert.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Capka installieren Sie mit einem Shell-Befehl auf einem Server; eine Desktop- oder Handy-App zum Herunterladen gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So kommen Sie daran',
        ],
        rows: [
          {
            Option: 'Website',
            'So kommen Sie daran': '[capka.app](https://capka.app)',
          },
          {
            Option: 'Quellcode',
            'So kommen Sie daran': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            Option: 'Installation',
            'So kommen Sie daran': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh), an `sh` übergeben',
          },
          {
            Option: 'Live-Demo',
            'So kommen Sie daran': '[demo.capka.app](https://demo.capka.app/), Konto nötig',
          },
          {
            Option: 'Datenschutzerklärung',
            'So kommen Sie daran': 'Auf capka.app keine gefunden',
          },
        ],
        note: 'Befehl aus dem README: `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. Lesen Sie das Skript vorher; es kann Docker installieren. Es nimmt standardmäßig den neuesten Release-Tag, die Website zeigte am Lesetag noch Version 0.43.0.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Das dokumentierte Minimum ist ein kleiner Linux-Server; Hardware für lokale Modelle kommt hinzu.**',
        ],
        columns: [
          'Punkt',
          'Laut den Quellen',
        ],
        rows: [
          {
            Punkt: 'System',
            'Laut den Quellen': 'Linux mit Docker, x86_64 oder arm64',
          },
          {
            Punkt: 'Minimum',
            'Laut den Quellen': '1–2 vCPU / 2 GB RAM / 20 GB Speicher',
          },
          {
            Punkt: 'Empfohlen',
            'Laut den Quellen': '2 vCPU / 4 GB RAM / 40 GB Speicher',
          },
          {
            Punkt: 'Sandbox-Image',
            'Laut den Quellen': 'Entpackt rund 7,5 GB',
          },
          {
            Punkt: 'Oberflächensprachen',
            'Laut den Quellen': 'Englisch und Ukrainisch',
          },
        ],
        note: 'Die Werte stammen aus dem README; die Sprachliste folgt den zwei Sprachdateien im Repository. Planen Sie mehr RAM für mehrere Nutzer, große Dokumente oder gVisor ein.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut den Quellen',
        content: [
          '**Diese Funktionen nennen README oder Website; keine wurde getestet.**',
        ],
        items: [
          '**Werkzeuge in der Sandbox.** Python, Node, FFmpeg, ImageMagick, LibreOffice, pandoc, Playwright mit Chromium und OCR; kein Java, kein LaTeX.',
          '**Teamkonten.** Mehrbenutzerbetrieb; die Registrierung ist nach der Einrichtung standardmäßig geschlossen.',
          '**Verwaltung.** Regeln zum Erlauben, Nachfragen oder Verbieten, ein Audit-Protokoll und Token-Kosten pro Person.',
          '**Zeitpläne.** Tägliche, wöchentliche oder monatliche Läufe, die eine fertige Datei hinterlassen.',
          '**Telegram.** Dieselben Dateien und derselbe Kontext sind über einen Telegram-Bot erreichbar.',
          '**Erweiterungen.** Skills, MCP-Anbindungen und Marktplatz-Pakete.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Dokumentation bleiben Uploads und Ergebnisse auf Ihrem Server; die für eine Aufgabe nötigen Inhalte gehen an den konfigurierten Modellanbieter.** Mit einem lokalen Modell kann die Verarbeitung laut [Modelldokumentation](https://capka.app/docs/models/) in Ihrer eigenen Infrastruktur bleiben.',
          'Die App stellt auch eigene Anfragen: Der [Katalog-Code](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts) lädt Modelllisten von OpenRouter, eine LiteLLM-Datei auf GitHub und von models.dev. Agenten-Tracing über OpenTelemetry ist aus, solange Sie keinen Endpunkt setzen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Sicherheitshinweise nennen das Audit-Protokoll „best effort" und die Content Security Policy unvollständig. Das sind Aussagen des Projekts, keine Prüfung durch PromptQuorum.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Kleine Teams**, die eine gemeinsame Instanz wollen, ohne dass Mitglieder Anbieter-Schlüssel verwalten.',
          '**Büroarbeit mit Dateien**, etwa Exporte zu einem Bericht zusammenführen.',
          '**Betreiber**, die einen Linux-Server mit Docker pflegen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen eher nicht',
        items: [
          '**Wer nur chatten will**; das README selbst sagt, eine einfache Chat-App sei dann unkomplizierter.',
          '**Wer Herstellersupport mit SLA braucht**, den es laut README nicht gibt.',
          '**Unternehmen mit Single-Sign-on-Pflicht:** Die [Sicherheitshinweise](https://github.com/LyoSU/capka/blob/master/SECURITY.md) ordnen SSO, OIDC und SCIM einer separaten kommerziellen Edition zu; der Ordner `ee/` ist noch leer.',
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
            App: '[Agent Zero](/de/power-local-llm/agent-zero-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Autonomer Agent, der Code schreibt und ausführt',
          },
          {
            App: '[Odysseus](/de/power-local-llm/odysseus-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / AGPL-3.0',
            'Wichtigster Unterschied': 'Arbeitsplatz für Chat, Agenten, Recherche und Dokumente',
          },
          {
            App: '[Open WebUI](/de/local-llms/open-webui-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Gratis / Open WebUI License',
            'Wichtigster Unterschied': 'Chat-Oberfläche mit integrierter Dokumentsuche',
          },
          {
            App: '[Onyx](/de/power-local-llm/onyx-review)',
            Plattformen: 'Linux, Web',
            'Preis / Lizenz': 'Freemium / MIT + Enterprise',
            'Wichtigster Unterschied': 'Unternehmenssuche und Dokumentenassistent',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf den jeweiligen Seiten; PromptQuorum hat diese Apps nicht gegen Capka getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktioniert Capka ohne Cloud-Modell?',
            a: 'Ollama ist als Anbieter aufgeführt, ein lokales Modell ist also möglich. Laut Dokumentation eignen sich kleinere lokale Modelle eher für Routineaufgaben als für komplexe Analysen.',
          },
          {
            q: 'Darf ich Capka gewerblich nutzen?',
            a: 'Der Code steht unter AGPL-3.0. Wer eine geänderte Version als öffentlichen Netzdienst betreibt, für den gelten laut README die Pflichten zur Quellcode-Bereitstellung; klären Sie Ihren Fall rechtlich.',
          },
          {
            q: 'Wie läuft ein Update ab?',
            a: 'Zuerst das Backup-Skript, dann das Update-Skript im Installationsordner ausführen. Das [Changelog](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md) führte unveröffentlichte Änderungen auf, eine davon inkompatibel; bleiben Sie bei Release-Tags und sichern Sie vorher.',
          },
          {
            q: 'Erreicht Capka Geräte in meinem Heimnetz?',
            a: 'Code in der Sandbox laut README nicht, da private Bereiche gesperrt sind. Adressen von Modellanbietern dürfen standardmäßig privat sein; ein Admin kann auch das sperren.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Capka ist eine gezielte Wahl, um hochgeladene Dateien auf dem eigenen Server in fertige Dokumente zu verwandeln, mit verständlich geschriebenen Sicherheitshinweisen. Dem stehen ein einzelner Maintainer, ein zu betreibender Server und eine Sandbox gegenüber, die bis zur Umstellung offline bleibt. Wie gut der Agent arbeitet, hat PromptQuorum nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[capka.app](https://capka.app) und [capka.app/llms.txt](https://capka.app/llms.txt), gelesen am 25. Dezember 2026',
          '[README](https://github.com/LyoSU/capka#readme) und [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md), gelesen am 25. Dezember 2026',
          '[Release v0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1) und [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[Modelldokumentation](https://capka.app/docs/models/), [docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) und [Anbieter-Registry](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Agent Zero](/de/power-local-llm/agent-zero-review) — Autonomer Agent, der Code schreibt und ausführt',
          '[Odysseus](/de/power-local-llm/odysseus-review) — Arbeitsplatz für Chat, Agenten, Recherche und Dokumente',
          '[Open WebUI](/de/local-llms/open-webui-review) — Chat-Oberfläche mit integrierter Dokumentsuche',
          '[Onyx](/de/power-local-llm/onyx-review) — Unternehmenssuche und Dokumentenassistent',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka : la sandbox démarre sans accès à Internet',
    seoTitle: 'Capka, notre analyse : une sandbox sans Internet au départ',
    intro: 'Capka est une plateforme d’agent IA open source que vous hébergez sur votre propre serveur Linux : vous joignez des fichiers, décrivez le résultat et recevez des documents. Une seule personne la développe et le site officiel est [capka.app](https://capka.app). Cet avis s’appuie sur ce site, le dépôt et ses documents, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Capka.',
    metaDescription: 'Capka : agent IA auto-hébergé qui rend des fichiers finis. La sandbox reste sans Internet tant qu’un admin ne l’autorise pas. Installation et limites.',
    twitterDescription: 'Capka : agent IA auto-hébergé qui rend des fichiers finis. La sandbox reste sans Internet tant qu’un admin ne l’autorise pas. Installation et limites.',
    audience: 'Les personnes qui envisagent d’héberger Capka et veulent connaître ses exigences, son comportement réseau et ses limites.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis capka',
    targetKeywords: [
      'avis capka',
      'capka agent ia',
      'capka auto-hébergé',
      'capka ollama',
      'collègue ia auto-hébergé',
      'installer capka',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka est un agent IA auto-hébergé qui rend des fichiers finis, et sa sandbox d’exécution n’a pas accès à Internet tant qu’un administrateur ne l’active pas.** Il faut un serveur Linux avec Docker et un modèle que vous connectez.',
    quickAnswerTop: {
      fr: {
        question: 'Capka peut-il aller sur Internet pendant son travail ?',
        answer: 'Pas sur une installation neuve. Selon les [notes de sécurité](https://github.com/LyoSU/capka/blob/master/SECURITY.md), le réglage d’organisation « Let code reach the internet » est désactivé d’origine et un administrateur doit l’activer dans l’application.',
        bullets: [
          'Une fois activé, les plages privées et les adresses de métadonnées cloud restent bloquées pour le code de la sandbox, selon le README.',
          'L’exploitant peut interdire toute sortie avec SANDBOX_ALLOW_NETWORK=false.',
          'La connexion au modèle est distincte : le serveur de l’application appelle le fournisseur choisi.',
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
        label: 'Avant d’installer Capka',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Capka ?',
        anchor: 'what-is-capka',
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
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Qui devrait chercher ailleurs',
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
            text: 'Capka est une application web multi-utilisateur qui donne à chaque conversation son propre conteneur Linux, où un agent IA travaille sur vos fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez sur un serveur, connectez un modèle, envoyez des tableurs ou des documents et demandez un rapport ; l’agent travaille sur place et rend des fichiers.',
          },
        ],
        items: [
          'Licence : AGPL-3.0, gratuit, sans frais par utilisateur ; vous payez votre serveur et l’éventuel modèle payant.',
          'La version 0.47.1 date du 10 novembre 2026 et le dernier commit du 11 décembre 2026 : aucune alerte de projet à l’abandon.',
          'Modèles : Anthropic, OpenRouter, tout point d’accès compatible OpenAI, ou des modèles locaux via Ollama.',
          'Développeur : un projet en solo de Yuri Ly (compte GitHub LyoSU).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur des sources, daté du 25 décembre 2026. PromptQuorum n’a ni installé ni mesuré Capka : qualité des résultats, vitesse et solidité de l’isolation ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Capka',
        content: '**Vérifiez le serveur, les réglages réseau et l’adresse du modèle avant d’installer.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : elle indique que l’ordinateur de chaque conversation se connecte, mais selon les [notes de sécurité](https://github.com/LyoSU/capka/blob/master/SECURITY.md) cet accès est coupé tant qu’un administrateur ne l’active pas.',
          'Adresse du modèle local : le [formulaire Ollama](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts) est prérempli avec `http://localhost:11434/api`, alors que le [fichier compose](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) exécute l’application dans un conteneur sans associer de nom d’hôte. Attendez-vous à saisir une adresse accessible depuis le conteneur ; nous ne l’avons pas testé.',
          'Prudence : selon les [notes de sécurité](https://github.com/LyoSU/capka/blob/master/SECURITY.md), seuls Docker rootless ou gVisor évitent qu’une évasion de conteneur donne les droits root sur l’hôte.',
          'Alternatives : comparez [Open WebUI](/fr/local-llms/open-webui-review) ou [Agent Zero](/fr/power-local-llm/agent-zero-review) si votre besoin principal est différent.',
          'Ce que cette page ajoute : le réglage réseau par défaut, l’adresse du modèle local et les limites de sécurité au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Capka.',
      },
      overview: {
        id: 'what-is-capka',
        title: 'Qu’est-ce que Capka ?',
        content: [
          '**Capka vise les tâches dont le résultat est un fichier : rapport, tableur nettoyé, document converti ou correctif.** Son auteur le présente comme un collègue IA auto-hébergé et une alternative communautaire à Claude Cowork.',
          'Chaque conversation, ou chaque projet, dispose d’une sandbox et d’un stockage séparés. Les tours s’exécutent comme des tâches sur le serveur, donc fermer l’onglet ne fait pas perdre la réponse, selon le [README](https://github.com/LyoSU/capka#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Capka s’installe sur un serveur avec une commande shell ; il n’y a pas d’application de bureau ou mobile à télécharger.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[capka.app](https://capka.app)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            Option: 'Installation',
            'Comment l’obtenir': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh), transmis à `sh`',
          },
          {
            Option: 'Démo en ligne',
            'Comment l’obtenir': '[demo.capka.app](https://demo.capka.app/), compte requis',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune politique trouvée sur capka.app',
          },
        ],
        note: 'Commande du README : `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. Lisez d’abord le script ; il peut installer Docker. Il prend par défaut la dernière version publiée, et le site affichait encore la 0.43.0 le jour de la lecture.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Le minimum documenté est un petit serveur Linux ; le matériel pour des modèles locaux s’ajoute.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'Linux avec Docker, x86_64 ou arm64',
          },
          {
            'Élément': 'Minimum',
            'Ce que disent les sources': '1 à 2 vCPU / 2 Go RAM / 20 Go disque',
          },
          {
            'Élément': 'Recommandé',
            'Ce que disent les sources': '2 vCPU / 4 Go RAM / 40 Go disque',
          },
          {
            'Élément': 'Image sandbox',
            'Ce que disent les sources': 'Environ 7,5 Go décompressée',
          },
          {
            'Élément': 'Langues de l’interface',
            'Ce que disent les sources': 'Anglais et ukrainien',
          },
        ],
        note: 'Les chiffres viennent du README ; les langues correspondent aux deux fichiers de messages du dépôt. Prévoyez plus de RAM pour plusieurs utilisateurs, de gros documents ou gVisor.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ces fonctions figurent dans le README ou sur le site ; aucune n’a été testée.**',
        ],
        items: [
          '**Outils de la sandbox.** Python, Node, FFmpeg, ImageMagick, LibreOffice, pandoc, Playwright avec Chromium et OCR ; ni Java ni LaTeX.',
          '**Comptes d’équipe.** Multi-utilisateur, inscriptions fermées par défaut après la configuration.',
          '**Contrôles d’administration.** Règles autoriser, demander ou refuser, journal d’audit et dépenses en jetons par personne.',
          '**Planification.** Exécutions quotidiennes, hebdomadaires ou mensuelles qui laissent un fichier fini.',
          '**Telegram.** Les mêmes fichiers et le même contexte sont accessibles via un bot Telegram.',
          '**Extensions.** Skills, connecteurs MCP et paquets de la place de marché.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la documentation, les fichiers envoyés et les résultats restent sur votre serveur, et le contenu nécessaire à une tâche part chez le fournisseur de modèle configuré.** Avec un modèle local, l’inférence peut rester dans votre infrastructure, selon la [documentation des modèles](https://capka.app/docs/models/).',
          'L’application émet aussi ses propres requêtes : le [code du catalogue](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts) récupère des listes de modèles chez OpenRouter, un fichier LiteLLM sur GitHub et models.dev. Le traçage OpenTelemetry reste désactivé sans point de collecte défini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les notes de sécurité qualifient le journal d’audit de « best effort » et la politique de sécurité du contenu de partielle. Ce sont les déclarations du projet, pas un audit de PromptQuorum.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Petites équipes** qui veulent une instance partagée sans que les membres gèrent des clés de fournisseur.',
          '**Travail de bureau sur fichiers**, par exemple fusionner des exports en rapport.',
          '**Exploitants** à l’aise avec un serveur Linux sous Docker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui devrait chercher ailleurs',
        items: [
          '**Ceux qui veulent seulement discuter** avec un modèle ; le README dit lui-même qu’une simple application de chat est plus simple.',
          '**Ceux qui exigent un support avec SLA**, que Capka n’offre pas selon le README.',
          '**Entreprises exigeant le SSO :** les [notes de sécurité](https://github.com/LyoSU/capka/blob/master/SECURITY.md) placent SSO, OIDC et SCIM dans une édition commerciale distincte ; le dossier `ee/` est encore vide.',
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
            Application: '[Agent Zero](/fr/power-local-llm/agent-zero-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Agent autonome qui écrit et exécute du code',
          },
          {
            Application: '[Odysseus](/fr/power-local-llm/odysseus-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Espace pour chat, agents, recherche et documents',
          },
          {
            Application: '[Open WebUI](/fr/local-llms/open-webui-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            'Prix / licence': 'Gratuit / Open WebUI License',
            'Différence principale': 'Interface de chat avec recherche documentaire intégrée',
          },
          {
            Application: '[Onyx](/fr/power-local-llm/onyx-review)',
            Plateformes: 'Linux, Web',
            'Prix / licence': 'Freemium / MIT + Enterprise',
            'Différence principale': 'Recherche d’entreprise et assistant documentaire',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes sur la page de chaque application ; PromptQuorum ne les a pas comparées à Capka par des essais.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Capka fonctionne-t-il sans modèle cloud ?',
            a: 'Ollama figure parmi les fournisseurs, un modèle local est donc possible. La documentation note que les petits modèles locaux conviennent mieux aux tâches courantes qu’aux analyses complexes.',
          },
          {
            q: 'Puis-je l’utiliser commercialement ?',
            a: 'Le code est sous AGPL-3.0. Selon le README, exploiter une version modifiée comme service réseau public entraîne les obligations de mise à disposition du code ; consultez un juriste pour votre cas.',
          },
          {
            q: 'Comment se passent les mises à jour ?',
            a: 'Lancez le script de sauvegarde puis celui de mise à jour dans le dossier d’installation. Le [changelog](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md) listait des changements non publiés, dont un incompatible : suivez les versions publiées et sauvegardez avant.',
          },
          {
            q: 'Capka peut-il joindre mon réseau local ?',
            a: 'Selon le README, le code de la sandbox non, les plages privées étant bloquées. Les adresses des fournisseurs de modèles peuvent être privées par défaut, ce qu’un administrateur peut aussi bloquer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Capka est un choix ciblé pour transformer des fichiers en documents finis sur votre propre serveur, avec des notes de sécurité clairement rédigées. En face : un seul mainteneur, un serveur à gérer et une sandbox qui reste hors ligne tant qu’un réglage n’est pas changé. PromptQuorum n’a pas testé la qualité du travail de l’agent.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[capka.app](https://capka.app) et [capka.app/llms.txt](https://capka.app/llms.txt), lus le 25 décembre 2026',
          '[README](https://github.com/LyoSU/capka#readme) et [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md), lus le 25 décembre 2026',
          '[Version v0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1) et [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[Documentation des modèles](https://capka.app/docs/models/), [docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) et [registre des fournisseurs](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Agent Zero](/fr/power-local-llm/agent-zero-review) — Agent autonome qui écrit et exécute du code',
          '[Odysseus](/fr/power-local-llm/odysseus-review) — Espace pour chat, agents, recherche et documents',
          '[Open WebUI](/fr/local-llms/open-webui-review) — Interface de chat avec recherche documentaire intégrée',
          '[Onyx](/fr/power-local-llm/onyx-review) — Recherche d’entreprise et assistant documentaire',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka: su sandbox arranca sin acceso a Internet',
    seoTitle: 'Capka a fondo: su sandbox arranca sin acceso a Internet',
    intro: 'Capka es una plataforma de agentes de IA de código abierto que alojas en tu propio servidor Linux: adjuntas archivos, describes el resultado y recibes documentos. La desarrolla una sola persona y su web oficial es [capka.app](https://capka.app). Esta reseña se basa en esa web, el repositorio y sus documentos, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Capka.',
    metaDescription: 'Capka: agente de IA autoalojado que entrega archivos terminados. Su sandbox no tiene Internet hasta que un administrador lo activa. Instalación y límites.',
    twitterDescription: 'Capka: agente de IA autoalojado que entrega archivos terminados. Su sandbox no tiene Internet hasta que un administrador lo activa. Instalación y límites.',
    audience: 'Quien piense alojar Capka en su servidor y quiera conocer requisitos, comportamiento de red y límites.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña capka',
    targetKeywords: [
      'reseña capka',
      'capka agente ia',
      'capka autoalojado',
      'capka ollama',
      'compañero de ia autoalojado',
      'instalar capka',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka es un agente de IA autoalojado que devuelve archivos terminados, y su sandbox de código no tiene acceso a Internet hasta que un administrador lo activa.** Necesitas un servidor Linux con Docker y un modelo que tú conectes.',
    quickAnswerTop: {
      es: {
        question: '¿Puede Capka salir a Internet mientras trabaja?',
        answer: 'En una instalación nueva, no. Según las [notas de seguridad](https://github.com/LyoSU/capka/blob/master/SECURITY.md), el ajuste de la organización «Let code reach the internet» viene desactivado y un administrador debe activarlo en la aplicación.',
        bullets: [
          'Una vez activado, según el README, las redes privadas y las direcciones de metadatos de la nube siguen bloqueadas para el código del sandbox.',
          'El operador puede prohibir toda salida con SANDBOX_ALLOW_NETWORK=false.',
          'La conexión con el modelo va aparte: el servidor de la app llama al proveedor elegido.',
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
        label: 'Antes de instalar Capka',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Capka?',
        anchor: 'what-is-capka',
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
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Quién debería buscar otra opción',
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
            text: 'Capka es una aplicación web multiusuario que da a cada conversación su propio contenedor Linux, donde un agente de IA trabaja con tus archivos.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas en un servidor, conectas un modelo, subes hojas de cálculo o documentos y pides un informe; el agente trabaja allí y devuelve archivos.',
          },
        ],
        items: [
          'Licencia: AGPL-3.0, gratis y sin cuota por usuario; pagas tu servidor y, si lo usas, un modelo de pago.',
          'La versión 0.47.1 salió el 10 de noviembre de 2026 y el último commit es del 11 de diciembre de 2026, así que no procede aviso de abandono.',
          'Modelos: Anthropic, OpenRouter, cualquier endpoint compatible con OpenAI o modelos locales mediante Ollama.',
          'Desarrollador: proyecto en solitario de Yuri Ly (cuenta de GitHub LyoSU).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Reseña basada en fuentes, con fecha 25 de diciembre de 2026. PromptQuorum no ha instalado ni medido Capka: no se evalúan la calidad de los resultados, la velocidad ni la solidez del aislamiento.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Capka',
        content: '**Revisa el servidor, los ajustes de red y la dirección del modelo antes de instalar.**',
        items: [
          'Lo que la portada no destaca: dice que el ordenador de cada chat se conecta, pero según las [notas de seguridad](https://github.com/LyoSU/capka/blob/master/SECURITY.md) ese acceso está apagado hasta que un administrador lo activa.',
          'Dirección del modelo local: el [formulario de Ollama](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts) viene con `http://localhost:11434/api`, mientras el [archivo compose](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) ejecuta la app en un contenedor sin asignar nombre de host. Cuenta con escribir una dirección accesible desde el contenedor; no lo hemos probado.',
          'Precaución: según las [notas de seguridad](https://github.com/LyoSU/capka/blob/master/SECURITY.md), solo Docker rootless o gVisor evitan que un escape del contenedor signifique root en el host.',
          'Alternativas: compara [Open WebUI](/es/local-llms/open-webui-review) o [Agent Zero](/es/power-local-llm/agent-zero-review) si tu necesidad principal es otra.',
          'Lo que aporta esta página: el ajuste de red por defecto, la dirección del modelo local y los límites de seguridad en un solo sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Capka.',
      },
      overview: {
        id: 'what-is-capka',
        title: '¿Qué es Capka?',
        content: [
          '**Capka está pensado para tareas cuyo resultado es un archivo: un informe, una hoja depurada, un documento convertido o un parche.** Su autor lo describe como un compañero de IA autoalojado y una alternativa comunitaria a Claude Cowork.',
          'Cada chat, o cada proyecto, tiene su propio sandbox y almacenamiento. Los turnos se ejecutan como trabajos en el servidor, así que cerrar la pestaña no pierde la respuesta, según el [README](https://github.com/LyoSU/capka#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Capka se instala en un servidor con un comando de terminal; no hay aplicación de escritorio ni de móvil para descargar.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[capka.app](https://capka.app)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            Opción: 'Instalación',
            'Cómo conseguirlo': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh), canalizado a `sh`',
          },
          {
            Opción: 'Demo en vivo',
            'Cómo conseguirlo': '[demo.capka.app](https://demo.capka.app/), requiere cuenta',
          },
          {
            Opción: 'Privacidad',
            'Cómo conseguirlo': 'No se encontró política en capka.app',
          },
        ],
        note: 'Comando del README: `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. Lee antes el script; puede instalar Docker. Por defecto toma la última versión publicada, y la web aún mostraba la 0.43.0 el día de la lectura.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**El mínimo documentado es un servidor Linux pequeño; el hardware para modelos locales va aparte.**',
        ],
        columns: [
          'Punto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Punto: 'Sistema',
            'Lo que dicen las fuentes': 'Linux con Docker, x86_64 o arm64',
          },
          {
            Punto: 'Mínimo',
            'Lo que dicen las fuentes': '1-2 vCPU / 2 GB RAM / 20 GB disco',
          },
          {
            Punto: 'Recomendado',
            'Lo que dicen las fuentes': '2 vCPU / 4 GB RAM / 40 GB disco',
          },
          {
            Punto: 'Imagen del sandbox',
            'Lo que dicen las fuentes': 'Unos 7,5 GB descomprimida',
          },
          {
            Punto: 'Idiomas de la interfaz',
            'Lo que dicen las fuentes': 'Inglés y ucraniano',
          },
        ],
        note: 'Las cifras salen del README; los idiomas corresponden a los dos archivos de mensajes del repositorio. Añade RAM para varios usuarios, documentos grandes o gVisor.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Estas funciones figuran en el README o en la web; ninguna se ha probado.**',
        ],
        items: [
          '**Herramientas del sandbox.** Python, Node, FFmpeg, ImageMagick, LibreOffice, pandoc, Playwright con Chromium y OCR; sin Java ni LaTeX.',
          '**Cuentas de equipo.** Multiusuario, con el registro cerrado por defecto tras la configuración.',
          '**Control de administración.** Reglas de permitir, preguntar o denegar, registro de auditoría y gasto de tokens por persona.',
          '**Programación.** Ejecuciones diarias, semanales o mensuales que dejan un archivo terminado.',
          '**Telegram.** Los mismos archivos y contexto están disponibles desde un bot de Telegram.',
          '**Extensiones.** Skills, conectores MCP y paquetes del marketplace.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la documentación, los archivos y resultados se quedan en tu servidor, y el contenido que la tarea necesita se envía al proveedor de modelo que configures.** Con un modelo local, la inferencia puede quedarse en tu infraestructura, según la [documentación de modelos](https://capka.app/docs/models/).',
          'La app también hace peticiones propias: el [código del catálogo](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts) descarga listas de modelos de OpenRouter, un archivo de LiteLLM en GitHub y models.dev. El trazado con OpenTelemetry está apagado si no defines un destino.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las notas de seguridad califican el registro de auditoría como «best effort» y la política de seguridad de contenido como parcial. Son declaraciones del proyecto, no una auditoría de PromptQuorum.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos pequeños** que quieren una instancia compartida sin que cada miembro gestione claves de proveedor.',
          '**Trabajo de oficina con archivos**, como unir exportaciones en un informe.',
          '**Quien sepa mantener** un servidor Linux con Docker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién debería buscar otra opción',
        items: [
          '**Quien solo quiere chatear** con un modelo; el propio README dice que una app de chat es más sencilla.',
          '**Quien necesite soporte con SLA**, que Capka no ofrece según el README.',
          '**Empresas que exigen SSO:** las [notas de seguridad](https://github.com/LyoSU/capka/blob/master/SECURITY.md) sitúan SSO, OIDC y SCIM en una edición comercial aparte; la carpeta `ee/` sigue vacía.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Agent Zero](/es/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Agente autónomo que escribe y ejecuta código',
          },
          {
            App: '[Odysseus](/es/power-local-llm/odysseus-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Espacio para chat, agentes, investigación y documentos',
          },
          {
            App: '[Open WebUI](/es/local-llms/open-webui-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Precio / licencia': 'Gratis / Open WebUI License',
            'Diferencia principal': 'Interfaz de chat con búsqueda documental integrada',
          },
          {
            App: '[Onyx](/es/power-local-llm/onyx-review)',
            Plataformas: 'Linux, Web',
            'Precio / licencia': 'Freemium / MIT + Enterprise',
            'Diferencia principal': 'Búsqueda empresarial y asistente documental',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada app; PromptQuorum no las ha probado frente a Capka.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Capka sin un modelo en la nube?',
            a: 'Ollama figura como proveedor, así que un modelo local es posible. La documentación señala que los modelos locales pequeños encajan mejor en tareas rutinarias que en análisis complejos.',
          },
          {
            q: '¿Puedo usarlo en una empresa?',
            a: 'El código es AGPL-3.0. Según el README, si ofreces una versión modificada como servicio público en red se aplican las obligaciones de publicar el código; consulta a un abogado sobre tu caso.',
          },
          {
            q: '¿Cómo se actualiza?',
            a: 'Ejecuta el script de copia de seguridad y después el de actualización en la carpeta de instalación. El [changelog](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md) listaba cambios sin publicar, uno de ellos incompatible: sigue las versiones publicadas y haz copia antes.',
          },
          {
            q: '¿Puede Capka llegar a mi red local?',
            a: 'Según el README, el código del sandbox no, porque las redes privadas están bloqueadas. Las direcciones de proveedores de modelos pueden ser privadas por defecto, y un administrador también puede bloquearlo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Capka es una opción concreta para convertir archivos en documentos terminados en tu propio servidor, con notas de seguridad bien explicadas. En contra: un solo mantenedor, un servidor que cuidar y un sandbox sin conexión hasta que cambies un ajuste. PromptQuorum no ha probado lo bien que trabaja el agente.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[capka.app](https://capka.app) y [capka.app/llms.txt](https://capka.app/llms.txt), leídos el 25 de diciembre de 2026',
          '[README](https://github.com/LyoSU/capka#readme) y [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md), leídos el 25 de diciembre de 2026',
          '[Versión v0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1) y [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[Documentación de modelos](https://capka.app/docs/models/), [docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) y [registro de proveedores](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Agent Zero](/es/power-local-llm/agent-zero-review) — Agente autónomo que escribe y ejecuta código',
          '[Odysseus](/es/power-local-llm/odysseus-review) — Espacio para chat, agentes, investigación y documentos',
          '[Open WebUI](/es/local-llms/open-webui-review) — Interfaz de chat con búsqueda documental integrada',
          '[Onyx](/es/power-local-llm/onyx-review) — Búsqueda empresarial y asistente documental',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka: o sandbox começa sem acesso à internet',
    seoTitle: 'Capka em análise: o sandbox começa sem acesso à internet',
    intro: 'O Capka é uma plataforma de agentes de IA de código aberto que você hospeda no seu próprio servidor Linux: anexa arquivos, descreve o resultado e recebe documentos. É desenvolvido por uma única pessoa e o site oficial é [capka.app](https://capka.app). Esta análise se baseia no site, no repositório e nos documentos, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Capka.',
    metaDescription: 'Capka: agente de IA auto-hospedado que entrega arquivos prontos. O sandbox fica sem internet até um administrador liberar. Instalação, modelos e limites.',
    twitterDescription: 'Capka: agente de IA auto-hospedado que entrega arquivos prontos. O sandbox fica sem internet até um administrador liberar. Instalação, modelos e limites.',
    audience: 'Quem pensa em hospedar o Capka no próprio servidor e quer saber requisitos, comportamento de rede e limites.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise capka',
    targetKeywords: [
      'análise capka',
      'capka agente de ia',
      'capka auto-hospedado',
      'capka ollama',
      'colega de ia auto-hospedado',
      'instalar capka',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Capka é um agente de IA auto-hospedado que devolve arquivos prontos, e seu sandbox de código não tem acesso à internet até um administrador ligar essa opção.** É preciso um servidor Linux com Docker e um modelo conectado por você.',
    quickAnswerTop: {
      pt: {
        question: 'O Capka acessa a internet enquanto trabalha?',
        answer: 'Numa instalação nova, não. Segundo as [notas de segurança](https://github.com/LyoSU/capka/blob/master/SECURITY.md), a opção da organização “Let code reach the internet” vem desligada e um administrador precisa ativá-la no aplicativo.',
        bullets: [
          'Depois de ativada, segundo o README, redes privadas e endereços de metadados de nuvem continuam bloqueados para o código do sandbox.',
          'O operador pode proibir qualquer saída com SANDBOX_ALLOW_NETWORK=false.',
          'A conexão com o modelo é separada: o servidor do aplicativo chama o provedor escolhido.',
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
        label: 'Antes de instalar o Capka',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Capka?',
        anchor: 'what-is-capka',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'Quem deve procurar outra opção',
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
            text: 'O Capka é um aplicativo web multiusuário que dá a cada conversa um contêiner Linux próprio, onde um agente de IA trabalha nos seus arquivos.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala num servidor, conecta um modelo, envia planilhas ou documentos e pede um relatório; o agente trabalha ali e devolve arquivos.',
          },
        ],
        items: [
          'Licença: AGPL-3.0, gratuito e sem taxa por usuário; você paga o servidor e, se usar, um modelo pago.',
          'A versão 0.47.1 saiu em 10 de novembro de 2026 e o último commit é de 11 de dezembro de 2026, então não cabe aviso de abandono.',
          'Modelos: Anthropic, OpenRouter, qualquer endpoint compatível com OpenAI ou modelos locais via Ollama.',
          'Desenvolvedor: projeto solo de Yuri Ly (conta LyoSU no GitHub).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, datada de 25 de dezembro de 2026. A PromptQuorum não instalou nem mediu o Capka: qualidade dos resultados, velocidade e força do isolamento não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Capka',
        content: '**Verifique o servidor, as opções de rede e o endereço do modelo antes de instalar.**',
        items: [
          'O que a página inicial não destaca: ela diz que o computador de cada conversa fica online, mas, segundo as [notas de segurança](https://github.com/LyoSU/capka/blob/master/SECURITY.md), esse acesso fica desligado até um administrador ativar.',
          'Endereço do modelo local: o [formulário do Ollama](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts) vem com `http://localhost:11434/api`, enquanto o [arquivo compose](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) roda o app num contêiner sem mapear um nome de host. Conte em informar um endereço acessível pelo contêiner; não testamos isso.',
          'Atenção: segundo as [notas de segurança](https://github.com/LyoSU/capka/blob/master/SECURITY.md), só o Docker rootless ou o gVisor impedem que uma fuga do contêiner signifique root no host.',
          'Alternativas: compare o [Open WebUI](/pt/local-llms/open-webui-review) ou o [Agent Zero](/pt/power-local-llm/agent-zero-review) se a sua necessidade principal for outra.',
          'O que esta página acrescenta: a opção de rede padrão, o endereço do modelo local e os limites de segurança num só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Capka.',
      },
      overview: {
        id: 'what-is-capka',
        title: 'O que é o Capka?',
        content: [
          '**O Capka foi feito para tarefas cujo resultado é um arquivo: relatório, planilha limpa, documento convertido ou patch.** O autor o descreve como um colega de IA auto-hospedado e uma alternativa comunitária ao Claude Cowork.',
          'Cada conversa, ou cada projeto, tem sandbox e armazenamento separados. Os turnos rodam como tarefas no servidor, então fechar a aba não perde a resposta, segundo o [README](https://github.com/LyoSU/capka#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Capka é instalado num servidor com um comando de terminal; não há aplicativo de computador ou celular para baixar.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site',
            'Como obter': '[capka.app](https://capka.app)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            Opção: 'Instalação',
            'Como obter': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh), enviado ao `sh`',
          },
          {
            Opção: 'Demo online',
            'Como obter': '[demo.capka.app](https://demo.capka.app/), exige conta',
          },
          {
            Opção: 'Privacidade',
            'Como obter': 'Nenhuma política encontrada em capka.app',
          },
        ],
        note: 'Comando do README: `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. Leia o script antes; ele pode instalar o Docker. Por padrão usa a versão publicada mais recente, e o site ainda mostrava a 0.43.0 no dia da leitura.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O mínimo documentado é um servidor Linux pequeno; o hardware para modelos locais é à parte.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema',
            'O que dizem as fontes': 'Linux com Docker, x86_64 ou arm64',
          },
          {
            Item: 'Mínimo',
            'O que dizem as fontes': '1-2 vCPU / 2 GB RAM / 20 GB de disco',
          },
          {
            Item: 'Recomendado',
            'O que dizem as fontes': '2 vCPU / 4 GB RAM / 40 GB de disco',
          },
          {
            Item: 'Imagem do sandbox',
            'O que dizem as fontes': 'Cerca de 7,5 GB descompactada',
          },
          {
            Item: 'Idiomas da interface',
            'O que dizem as fontes': 'Inglês e ucraniano',
          },
        ],
        note: 'Os números vêm do README; os idiomas correspondem aos dois arquivos de mensagens do repositório. Acrescente RAM para vários usuários, documentos grandes ou gVisor.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Estes recursos estão no README ou no site; nenhum foi testado.**',
        ],
        items: [
          '**Ferramentas no sandbox.** Python, Node, FFmpeg, ImageMagick, LibreOffice, pandoc, Playwright com Chromium e OCR; sem Java nem LaTeX.',
          '**Contas de equipe.** Multiusuário, com cadastro fechado por padrão após a configuração.',
          '**Controles do administrador.** Regras de permitir, perguntar ou negar, registro de auditoria e gasto de tokens por pessoa.',
          '**Agendamentos.** Execuções diárias, semanais ou mensais que deixam um arquivo pronto.',
          '**Telegram.** Os mesmos arquivos e contexto ficam disponíveis num bot do Telegram.',
          '**Extensões.** Skills, conectores MCP e pacotes do marketplace.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a documentação, arquivos enviados e resultados ficam no seu servidor, e o conteúdo necessário à tarefa vai para o provedor de modelo configurado.** Com um modelo local, a inferência pode ficar na sua infraestrutura, segundo a [documentação de modelos](https://capka.app/docs/models/).',
          'O aplicativo também faz requisições próprias: o [código do catálogo](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts) baixa listas de modelos do OpenRouter, um arquivo do LiteLLM no GitHub e o models.dev. O rastreamento via OpenTelemetry fica desligado sem um destino definido.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'As notas de segurança chamam o registro de auditoria de “best effort” e a política de segurança de conteúdo de parcial. São declarações do projeto, não uma auditoria da PromptQuorum.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Equipes pequenas** que querem uma instância compartilhada sem que os membros lidem com chaves de provedor.',
          '**Trabalho de escritório com arquivos**, como juntar exportações num relatório.',
          '**Quem consegue manter** um servidor Linux com Docker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem deve procurar outra opção',
        items: [
          '**Quem só quer conversar** com um modelo; o próprio README diz que um app de chat é mais simples.',
          '**Quem precisa de suporte com SLA**, que o Capka não oferece, segundo o README.',
          '**Empresas que exigem SSO:** as [notas de segurança](https://github.com/LyoSU/capka/blob/master/SECURITY.md) colocam SSO, OIDC e SCIM numa edição comercial separada; a pasta `ee/` ainda está vazia.',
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Agent Zero](/pt/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Agente autônomo que escreve e executa código',
          },
          {
            App: '[Odysseus](/pt/power-local-llm/odysseus-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Espaço para chat, agentes, pesquisa e documentos',
          },
          {
            App: '[Open WebUI](/pt/local-llms/open-webui-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Preço / licença': 'Grátis / Open WebUI License',
            'Principal diferença': 'Interface de chat com busca em documentos integrada',
          },
          {
            App: '[Onyx](/pt/power-local-llm/onyx-review)',
            Plataformas: 'Linux, Web',
            'Preço / licença': 'Freemium / MIT + Enterprise',
            'Principal diferença': 'Busca corporativa e assistente de documentos',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada app; a PromptQuorum não as testou contra o Capka.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Capka funciona sem modelo na nuvem?',
            a: 'O Ollama aparece como provedor, então um modelo local é possível. A documentação observa que modelos locais menores servem melhor a tarefas rotineiras do que a análises complexas.',
          },
          {
            q: 'Posso usar comercialmente?',
            a: 'O código é AGPL-3.0. Segundo o README, oferecer uma versão modificada como serviço público em rede aciona as obrigações de disponibilizar o código; consulte um advogado sobre o seu caso.',
          },
          {
            q: 'Como são as atualizações?',
            a: 'Rode o script de backup e depois o de atualização na pasta de instalação. O [changelog](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md) listava mudanças não lançadas, uma delas incompatível: siga as versões publicadas e faça backup antes.',
          },
          {
            q: 'O Capka alcança a minha rede local?',
            a: 'Segundo o README, o código do sandbox não, pois redes privadas são bloqueadas. Endereços de provedores de modelo podem ser privados por padrão, e um administrador também pode bloquear isso.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Capka é uma escolha focada para transformar arquivos em documentos prontos no seu próprio servidor, com notas de segurança claras. Do outro lado: um único mantenedor, um servidor para cuidar e um sandbox offline até você mudar uma opção. A PromptQuorum não testou a qualidade do trabalho do agente.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[capka.app](https://capka.app) e [capka.app/llms.txt](https://capka.app/llms.txt), lidos em 25 de dezembro de 2026',
          '[README](https://github.com/LyoSU/capka#readme) e [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md), lidos em 25 de dezembro de 2026',
          '[Versão v0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1) e [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[Documentação de modelos](https://capka.app/docs/models/), [docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) e [registro de provedores](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Agent Zero](/pt/power-local-llm/agent-zero-review) — Agente autônomo que escreve e executa código',
          '[Odysseus](/pt/power-local-llm/odysseus-review) — Espaço para chat, agentes, pesquisa e documentos',
          '[Open WebUI](/pt/local-llms/open-webui-review) — Interface de chat com busca em documentos integrada',
          '[Onyx](/pt/power-local-llm/onyx-review) — Busca corporativa e assistente de documentos',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capkaレビュー：サンドボックスは初期状態でネット接続なし',
    seoTitle: 'Capkaレビュー：サンドボックスは初期状態でネット接続なし',
    intro: 'Capkaは、自分のLinuxサーバーで動かすオープンソースのAIエージェント基盤です。ファイルを添付して欲しい結果を伝えると、文書が返ってきます。開発者は1人で、公式サイトは[capka.app](https://capka.app)です。このレビューは公式サイト、リポジトリ、付属文書（2026年12月25日確認）に基づいており、PromptQuorumはCapkaをインストールも検証もしていません。',
    metaDescription: 'Capkaレビュー：完成ファイルを返すセルフホスト型AIエージェント。サンドボックスは管理者が許可するまでインターネットに接続できません。導入条件と制限を整理します。',
    twitterDescription: 'Capkaレビュー：完成ファイルを返すセルフホスト型AIエージェント。サンドボックスは管理者が許可するまでインターネットに接続できません。導入条件と制限を整理します。',
    audience: 'Capkaを自分のサーバーで動かす前に、要件・通信の挙動・制限を知りたい人向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Capka レビュー',
    targetKeywords: [
      'Capka レビュー',
      'Capka AIエージェント',
      'Capka セルフホスト',
      'Capka Ollama',
      'セルフホスト AI アシスタント',
      'Capka インストール',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capkaは完成したファイルを返すセルフホスト型のAIエージェントで、コード実行用のサンドボックスは管理者が有効にするまでインターネットに接続できません。** Dockerが使えるLinuxサーバーと、自分で接続するモデルが必要です。',
    quickAnswerTop: {
      ja: {
        question: 'Capkaは作業中にインターネットへ接続できますか？',
        answer: '新規インストールではできません。[セキュリティ文書](https://github.com/LyoSU/capka/blob/master/SECURITY.md)によると、組織全体の設定「Let code reach the internet」は初期状態でオフで、管理者がアプリ内で有効にする必要があります。',
        bullets: [
          'READMEによると、有効にした後もプライベートIP帯とクラウドのメタデータ用アドレスはサンドボックスから遮断されます。',
          'SANDBOX_ALLOW_NETWORK=false を指定すると、運用者は外向き通信を完全に禁止できます。',
          'モデルへの接続は別経路で、アプリのサーバーが選んだプロバイダーを呼び出します。',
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
        label: 'Capkaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Capkaとは',
        anchor: 'what-is-capka',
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
        label: '情報源で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '他を検討したほうがよい人',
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
            text: 'Capkaは、会話ごとに専用のLinuxコンテナを用意し、AIエージェントがあなたのファイルを処理するマルチユーザー型のWebアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'サーバーに入れてモデルをつなぎ、表計算や文書をアップロードしてレポートを頼むと、エージェントがサーバー上で作業してファイルを返します。',
          },
        ],
        items: [
          'ライセンスはAGPL-3.0で無料、利用者ごとの料金はありません。サーバー代と、有料モデルを使う場合の利用料は自己負担です。',
          'バージョン0.47.1は2026年11月10日公開、最新コミットは2026年12月11日のため、更新停止の警告は不要です。',
          'モデル：Anthropic、OpenRouter、OpenAI互換エンドポイント、またはOllama経由のローカルモデル。',
          '開発者：Yuri Ly氏（GitHubアカウントLyoSU）による個人プロジェクトです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の情報源に基づくレビューです。PromptQuorumはCapkaをインストールも計測もしていないため、出力の品質、速度、隔離の強さは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Capkaをインストールする前に',
        content: '**インストール前に、サーバー、通信設定、モデルの接続先を確認してください。**',
        items: [
          '公式トップページが強調していない点：各チャット用のコンピューターはオンラインになると説明していますが、[セキュリティ文書](https://github.com/LyoSU/capka/blob/master/SECURITY.md)では、管理者が有効にするまでその接続はオフです。',
          'ローカルモデルの接続先：[Ollamaの設定欄](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)の初期値は `http://localhost:11434/api` ですが、[composeファイル](https://github.com/LyoSU/capka/blob/master/docker-compose.yml)ではアプリはコンテナ内で動き、ホスト名の割り当てがありません。コンテナから到達できるアドレスの入力が必要になると考えられます（未検証）。',
          '注意点：[セキュリティ文書](https://github.com/LyoSU/capka/blob/master/SECURITY.md)によると、コンテナから脱出されてもホストのroot権限にならないようにできるのは、rootless DockerかgVisorだけです。',
          '代替案：目的が異なる場合は[Open WebUI](/ja/local-llms/open-webui-review)や[Agent Zero](/ja/power-local-llm/agent-zero-review)と比べてください。',
          'このページが加える点：通信の初期設定、ローカルモデルの接続先、セキュリティ上の制限をまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはCapkaをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-capka',
        title: 'Capkaとは',
        content: [
          '**Capkaは、成果がファイルになる作業向けです。レポート、整理した表、変換した文書、パッチなどが対象です。** 開発者はセルフホスト型のAI同僚であり、Claude Coworkに代わるコミュニティ主導の選択肢と説明しています。',
          'チャットごと（プロジェクト内のチャットはプロジェクトごと）に専用のサンドボックスと保存領域があります。[README](https://github.com/LyoSU/capka#readme)によると、処理はサーバー上のジョブとして進むため、ブラウザーのタブを閉じても返答は失われません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Capkaはシェルコマンド1行でサーバーに導入します。デスクトップ版やスマホ版のダウンロードはありません。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[capka.app](https://capka.app)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            '項目': 'インストール',
            '入手先': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh) を `sh` に渡す',
          },
          {
            '項目': '公開デモ',
            '入手先': '[demo.capka.app](https://demo.capka.app/)（要アカウント）',
          },
          {
            '項目': 'プライバシー方針',
            '入手先': 'capka.appには見当たりません',
          },
        ],
        note: 'READMEのコマンド：`curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`。Dockerも導入できるため、先にスクリプトを読んでください。既定では最新のリリースタグを使います。確認日の時点でサイトの表示はまだ0.43.0でした。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**文書上の最低要件は小型のLinuxサーバーです。ローカルモデル用のハードウェアは別途必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'システム',
            '情報源の記載': 'Docker対応Linux（x86_64かarm64）',
          },
          {
            '項目': '最低',
            '情報源の記載': '1〜2 vCPU / RAM 2 GB / ディスク20 GB',
          },
          {
            '項目': '推奨',
            '情報源の記載': '2 vCPU / RAM 4 GB / ディスク40 GB',
          },
          {
            '項目': 'サンドボックス画像',
            '情報源の記載': '展開後約7.5 GB',
          },
          {
            '項目': '画面の言語',
            '情報源の記載': '英語とウクライナ語',
          },
        ],
        note: '数値はREADMEに基づきます。言語はリポジトリ内の2つの翻訳ファイルに対応し、日本語の画面は含まれていません。複数人、大きな文書、gVisorを使う場合はRAMを増やしてください。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下はREADMEまたは公式サイトの記載で、検証はしていません。**',
        ],
        items: [
          '**サンドボックスのツール。** Python、Node、FFmpeg、ImageMagick、LibreOffice、pandoc、Chromium付きPlaywright、OCR。JavaとLaTeXはありません。',
          '**チーム利用。** マルチユーザー対応で、初期設定後の新規登録は既定で閉じられています。',
          '**管理機能。** 許可・確認・拒否のルール、監査ログ、利用者ごとのトークン費用。',
          '**定期実行。** 毎日・毎週・毎月の実行で完成ファイルを残します。',
          '**Telegram。** 同じファイルと文脈をTelegramボットから利用できます。',
          '**拡張。** スキル、MCPコネクター、マーケットプレイスのパッケージ。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**文書によると、アップロードしたファイルと結果は自分のサーバーに残り、作業に必要な内容は設定したモデルプロバイダーへ送られます。** [モデルの文書](https://capka.app/docs/models/)によると、ローカルモデルなら推論を自分の環境内で完結できます。',
          'アプリ自体も通信します。[カタログのコード](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts)はOpenRouter、GitHub上のLiteLLMのファイル、models.devからモデル一覧を取得します。OpenTelemetryによるトレースは、送信先を設定しない限りオフです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'セキュリティ文書は、監査ログを「ベストエフォート」、コンテンツセキュリティポリシーを部分的としています。これはプロジェクトの記述であり、PromptQuorumの監査結果ではありません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**少人数のチーム**：メンバーがAPIキーを扱わずに1つの環境を共有したい場合。',
          '**ファイル中心の事務作業**：複数の出力データをレポートにまとめるなど。',
          '**Docker入りのLinuxサーバー**を管理できる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '他を検討したほうがよい人',
        items: [
          '**会話だけしたい人**：README自体が、普通のチャットアプリのほうが簡単だとしています。',
          '**SLA付きのサポートが必要な人**：READMEによると提供されません。',
          '**SSOが必須の企業**：[セキュリティ文書](https://github.com/LyoSU/capka/blob/master/SECURITY.md)ではSSO、OIDC、SCIMは別の商用版の機能とされ、`ee/` フォルダーはまだ空です。',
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
            'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'コードを書いて実行する自律型エージェント',
          },
          {
            'アプリ': '[Odysseus](/ja/power-local-llm/odysseus-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / AGPL-3.0',
            '主な違い': 'チャット・エージェント・調査・文書の作業環境',
          },
          {
            'アプリ': '[Open WebUI](/ja/local-llms/open-webui-review)',
            '対応環境': 'Mac, Windows, Linux, Web',
            '価格 / ライセンス': '無料 / Open WebUI License',
            '主な違い': '文書検索を内蔵したチャットUI',
          },
          {
            'アプリ': '[Onyx](/ja/power-local-llm/onyx-review)',
            '対応環境': 'Linux, Web',
            '価格 / ライセンス': 'Freemium / MIT + Enterprise',
            '主な違い': '企業向け検索と文書アシスタント',
          },
        ],
        note: '価格・ライセンス・対応環境は各アプリの公式ページで確認してください。PromptQuorumはCapkaとの比較テストをしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'クラウドのモデルなしでも使えますか？',
            a: '対応プロバイダーにOllamaがあるため、ローカルモデルを利用できます。文書は、小型のローカルモデルは複雑な分析より定型的な作業に向く場合があるとしています。',
          },
          {
            q: '商用利用できますか？',
            a: 'コードはAGPL-3.0です。READMEによると、改変版を公開ネットワークサービスとして運用する場合はソース提供の条件が適用されます。個別の判断は専門家に相談してください。',
          },
          {
            q: '更新はどうしますか？',
            a: 'インストール先でバックアップ用スクリプト、続けて更新用スクリプトを実行します。[変更履歴](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)には未リリースの変更（互換性を壊すものを含む）があるため、リリースタグを使い、先にバックアップしてください。',
          },
          {
            q: '社内ネットワークの機器に接続できますか？',
            a: 'READMEによると、サンドボックス内のコードはプライベートIP帯が遮断されるため接続できません。モデルの接続先は既定でプライベートアドレスを指定でき、管理者はこれも禁止できます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Capkaは、自分のサーバーでファイルを完成した文書にする用途に絞った選択肢で、セキュリティ文書も分かりやすく書かれています。一方で開発者は1人、サーバー運用が必要で、設定を変えるまでサンドボックスはオフラインです。エージェントの仕事の質はPromptQuorumでは検証していません。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[capka.app](https://capka.app)と[capka.app/llms.txt](https://capka.app/llms.txt)、2026年12月25日確認',
          '[README](https://github.com/LyoSU/capka#readme)と[SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md)、2026年12月25日確認',
          '[リリースv0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1)と[CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[モデルの文書](https://capka.app/docs/models/)、[docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml)、[プロバイダー定義](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Agent Zero](/ja/power-local-llm/agent-zero-review) — コードを書いて実行する自律型エージェント',
          '[Odysseus](/ja/power-local-llm/odysseus-review) — チャット・エージェント・調査・文書の作業環境',
          '[Open WebUI](/ja/local-llms/open-webui-review) — 文書検索を内蔵したチャットUI',
          '[Onyx](/ja/power-local-llm/onyx-review) — 企業向け検索と文書アシスタント',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka 评测：沙箱默认无法访问互联网',
    seoTitle: 'Capka 评测：代码沙箱默认不能上网，需管理员手动开启',
    intro: 'Capka 是一个部署在自己 Linux 服务器上的开源 AI 智能体平台：上传文件、说明想要的结果，就能拿回成品文档。项目由一人开发，官网是 [capka.app](https://capka.app)。本文依据官网、代码仓库及其文档（2026年12月25日阅读），PromptQuorum 未安装或测试过 Capka。',
    metaDescription: 'Capka 评测：返回成品文件的自托管 AI 智能体。代码沙箱默认不能上网，须管理员开启后才能访问互联网。本文整理部署要求、可接入的模型、数据流向与主要限制。',
    twitterDescription: 'Capka 评测：返回成品文件的自托管 AI 智能体。代码沙箱默认不能上网，须管理员开启后才能访问互联网。本文整理部署要求、可接入的模型、数据流向与主要限制。',
    audience: '打算在自己服务器上运行 Capka，想了解其要求、联网行为和限制的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Capka 评测',
    targetKeywords: [
      'Capka 评测',
      'Capka AI 智能体',
      'Capka 自托管',
      'Capka Ollama',
      '自托管 AI 助手',
      'Capka 安装',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka 是一个交付成品文件的自托管 AI 智能体，其代码沙箱在管理员开启之前无法访问互联网。** 需要一台装有 Docker 的 Linux 服务器和一个由你接入的模型。',
    quickAnswerTop: {
      zh: {
        question: 'Capka 工作时能访问互联网吗？',
        answer: '全新安装时不能。据[安全说明](https://github.com/LyoSU/capka/blob/master/SECURITY.md)，组织级设置“Let code reach the internet”出厂即为关闭，需要管理员在应用中开启。',
        bullets: [
          '据 README，开启后沙箱代码仍无法访问私有网段和云元数据地址。',
          '运维者可用 SANDBOX_ALLOW_NETWORK=false 彻底禁止出站访问。',
          '模型连接是另一条通道：由应用服务器调用所选的服务商。',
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
        label: '安装 Capka 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 Capka？',
        anchor: 'what-is-capka',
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
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '哪些人应另选',
        anchor: 'who-should-not-use',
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
        label: '参考来源',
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
            text: 'Capka 是一个多用户网页应用，为每个对话分配独立的 Linux 容器，由 AI 智能体在其中处理你的文件。',
          },
          {
            type: 'plain-terms',
            text: '装到服务器上，接入模型，上传表格或文档并要求生成报告，智能体在服务器上完成后返回文件。',
          },
        ],
        items: [
          '许可证为 AGPL-3.0，免费，不按人头收费；服务器和付费模型的费用由你承担。',
          '0.47.1 版于2026年11月10日发布，最近一次提交为2026年12月11日，因此无需停更提醒。',
          '模型：Anthropic、OpenRouter、任意 OpenAI 兼容接口，或通过 Ollama 使用本地模型。',
          '开发者：Yuri Ly（GitHub 账号 LyoSU）的个人项目。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文为2026年12月25日的资料型评测。PromptQuorum 未安装或实测 Capka，因此不评价输出质量、速度和隔离强度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Capka 之前',
        content: '**安装前请先确认服务器、联网设置和模型地址。**',
        items: [
          '官网首页没有重点说明的一点：首页称每个对话的电脑可以联网，但据[安全说明](https://github.com/LyoSU/capka/blob/master/SECURITY.md)，在管理员开启之前该访问是关闭的。',
          '本地模型地址：[Ollama 表单](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)预填 `http://localhost:11434/api`，而 [compose 文件](https://github.com/LyoSU/capka/blob/master/docker-compose.yml)让应用运行在容器内且未映射主机名。预计需要填写容器可访问的地址（我们未实测）。',
          '注意：据[安全说明](https://github.com/LyoSU/capka/blob/master/SECURITY.md)，只有 rootless Docker 或 gVisor 能避免容器逃逸直接等同于取得宿主机 root 权限。',
          '替代方案：如果你的主要需求不同，请比较 [Open WebUI](/zh/local-llms/open-webui-review) 或 [Agent Zero](/zh/power-local-llm/agent-zero-review)。',
          '本页补充的内容：默认联网设置、本地模型地址和安全限制集中呈现。',
        ],
        note: '阅读日期为2026年12月25日；PromptQuorum 未安装或测试 Capka。',
      },
      overview: {
        id: 'what-is-capka',
        title: '什么是 Capka？',
        content: [
          '**Capka 面向结果是一个文件的任务，例如报告、清理后的表格、转换后的文档或代码补丁。** 作者称它是自托管的 AI 同事，是社区驱动的 Claude Cowork 替代品。',
          '每个对话（项目内的对话按项目）有独立沙箱和存储。据 [README](https://github.com/LyoSU/capka#readme)，任务在服务器上以作业方式运行，关掉浏览器标签页不会丢失回复。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Capka 用一条 shell 命令安装到服务器；没有可下载的桌面或手机应用。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[capka.app](https://capka.app)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            '项目': '安装',
            '获取方式': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh)，管道传给 `sh`',
          },
          {
            '项目': '在线演示',
            '获取方式': '[demo.capka.app](https://demo.capka.app/)，需注册账号',
          },
          {
            '项目': '隐私政策',
            '获取方式': 'capka.app 上未找到',
          },
        ],
        note: 'README 中的命令：`curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`。脚本可能安装 Docker，请先阅读。默认使用最新发布标签；阅读当天官网仍显示 0.43.0 版。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**文档给出的最低配置是一台小型 Linux 服务器；运行本地模型的硬件另算。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '系统',
            '来源说明': '装有 Docker 的 Linux，x86_64 或 arm64',
          },
          {
            '项目': '最低',
            '来源说明': '1-2 vCPU / 2 GB 内存 / 20 GB 磁盘',
          },
          {
            '项目': '推荐',
            '来源说明': '2 vCPU / 4 GB 内存 / 40 GB 磁盘',
          },
          {
            '项目': '沙箱镜像',
            '来源说明': '解压后约 7.5 GB',
          },
          {
            '项目': '界面语言',
            '来源说明': '英语和乌克兰语',
          },
        ],
        note: '数值来自 README；语言依据仓库中的两个语言文件，目前没有中文界面。多人使用、大文件或启用 gVisor 时需增加内存。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下功能出自 README 或官网，均未实测。**',
        ],
        items: [
          '**沙箱工具。** Python、Node、FFmpeg、ImageMagick、LibreOffice、pandoc、带 Chromium 的 Playwright 和 OCR；没有 Java 和 LaTeX。',
          '**团队账号。** 支持多用户，完成设置后注册默认关闭。',
          '**管理控制。** 允许、询问、拒绝规则，审计日志，以及按人统计的 token 花费。',
          '**定时任务。** 按天、周或月运行，产出成品文件。',
          '**Telegram。** 可通过 Telegram 机器人使用同样的文件和上下文。',
          '**扩展。** 技能、MCP 连接器和市场扩展包。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据文档，上传的文件和结果保留在你的服务器上，任务所需内容会发送给你配置的模型服务商。** 据[模型文档](https://capka.app/docs/models/)，使用本地模型时推理可留在自己的基础设施内。',
          '应用本身也会发起请求：[模型目录代码](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts)从 OpenRouter、GitHub 上的 LiteLLM 文件和 models.dev 获取模型列表。未设置接收端时，OpenTelemetry 追踪处于关闭状态。',
        ],
        callouts: [
          {
            type: 'note',
            text: '安全说明称审计日志为“尽力而为”，内容安全策略仅部分启用。这些是项目方的表述，并非 PromptQuorum 的审计结论。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**小团队**：希望共用一套实例，成员无需管理服务商密钥。',
          '**以文件为中心的办公任务**，例如把多份导出合并成报告。',
          '**能维护**装有 Docker 的 Linux 服务器的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '哪些人应另选',
        items: [
          '**只想聊天的人**：README 自己也说普通聊天应用更简单。',
          '**需要带 SLA 的厂商支持的人**：README 表示不提供。',
          '**必须使用单点登录的企业**：[安全说明](https://github.com/LyoSU/capka/blob/master/SECURITY.md)将 SSO、OIDC、SCIM 归入单独的商业版，`ee/` 目录目前为空。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '会编写并运行代码的自主智能体',
          },
          {
            '应用': '[Odysseus](/zh/power-local-llm/odysseus-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '聊天、智能体、研究与文档工作区',
          },
          {
            '应用': '[Open WebUI](/zh/local-llms/open-webui-review)',
            '平台': 'Mac, Windows, Linux, Web',
            '价格 / 许可证': '免费 / Open WebUI License',
            '主要区别': '内置文档检索的聊天界面',
          },
          {
            '应用': '[Onyx](/zh/power-local-llm/onyx-review)',
            '平台': 'Linux, Web',
            '价格 / 许可证': 'Freemium / MIT + Enterprise',
            '主要区别': '企业搜索与文档助手',
          },
        ],
        note: '请在各应用的官方页面核对价格、许可证和平台；PromptQuorum 未将它们与 Capka 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '没有云端模型能用吗？',
            a: '支持的服务商中包括 Ollama，因此可以使用本地模型。文档指出，较小的本地模型可能更适合日常任务，而非复杂分析。',
          },
          {
            q: '可以商用吗？',
            a: '代码采用 AGPL-3.0。据 README，若把修改版作为公开网络服务运行，需遵守提供源代码的条款；具体情况请咨询法律人士。',
          },
          {
            q: '如何升级？',
            a: '在安装目录依次运行备份脚本和更新脚本。[更新日志](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)中列有尚未发布的改动（含一项不兼容变更），请使用发布标签并先备份。',
          },
          {
            q: '能访问我的局域网设备吗？',
            a: '据 README，沙箱内的代码不行，因为私有网段被屏蔽。模型服务商地址默认可以是私有地址，管理员也可以禁止。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想在自己的服务器上把上传文件变成成品文档，Capka 是一个目标明确的选择，安全说明也写得清楚。代价是只有一名维护者、需要自己运维服务器，且不改设置时沙箱保持离线。智能体的实际完成质量，PromptQuorum 未做测试。',
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[capka.app](https://capka.app) 与 [capka.app/llms.txt](https://capka.app/llms.txt)，2026年12月25日阅读',
          '[README](https://github.com/LyoSU/capka#readme) 与 [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md)，2026年12月25日阅读',
          '[v0.47.1 版本](https://github.com/LyoSU/capka/releases/tag/v0.47.1) 与 [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[模型文档](https://capka.app/docs/models/)、[docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) 与[服务商定义](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Agent Zero](/zh/power-local-llm/agent-zero-review) — 会编写并运行代码的自主智能体',
          '[Odysseus](/zh/power-local-llm/odysseus-review) — 聊天、智能体、研究与文档工作区',
          '[Open WebUI](/zh/local-llms/open-webui-review) — 内置文档检索的聊天界面',
          '[Onyx](/zh/power-local-llm/onyx-review) — 企业搜索与文档助手',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة Capka: البيئة المعزولة تبدأ بلا إنترنت',
    seoTitle: 'مراجعة Capka: بيئة تنفيذ الشيفرة تبدأ بلا إنترنت',
    intro: 'Capka منصة مفتوحة المصدر لوكلاء الذكاء الاصطناعي تستضيفها على خادم Linux خاص بك: ترفق الملفات وتصف النتيجة فتستلم مستندات جاهزة. يطوّرها شخص واحد، وموقعها الرسمي [capka.app](https://capka.app). تستند هذه المراجعة إلى الموقع والمستودع ووثائقه، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum Capka ولم تختبره.',
    metaDescription: 'مراجعة Capka: وكيل ذكاء اصطناعي مستضاف ذاتياً يسلّم ملفات جاهزة. بيئة تنفيذ الشيفرة بلا إنترنت حتى يفعّله المدير. المتطلبات والقيود.',
    twitterDescription: 'مراجعة Capka: وكيل ذكاء اصطناعي مستضاف ذاتياً يسلّم ملفات جاهزة. بيئة تنفيذ الشيفرة بلا إنترنت حتى يفعّله المدير. المتطلبات والقيود.',
    audience: 'لمن يفكر في تشغيل Capka على خادمه ويريد معرفة المتطلبات وسلوك الشبكة والقيود.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Capka',
    targetKeywords: [
      'مراجعة Capka',
      'وكيل ذكاء اصطناعي Capka',
      'استضافة Capka ذاتياً',
      'Capka Ollama',
      'زميل ذكاء اصطناعي ذاتي الاستضافة',
      'تثبيت Capka',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka وكيل ذكاء اصطناعي مستضاف ذاتياً يعيد ملفات منجزة، وبيئته المعزولة لتنفيذ الشيفرة لا تتصل بالإنترنت حتى يفعّل المدير ذلك.** يلزمك خادم Linux مع Docker ونموذج تربطه بنفسك.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع Capka الاتصال بالإنترنت أثناء العمل؟',
        answer: 'ليس في تثبيت جديد. وفق [ملاحظات الأمان](https://github.com/LyoSU/capka/blob/master/SECURITY.md)، يأتي إعداد المؤسسة «Let code reach the internet» معطلاً، وعلى المدير تفعيله من داخل التطبيق.',
        bullets: [
          'وفق ملف README، تبقى النطاقات الخاصة وعناوين البيانات الوصفية السحابية محجوبة عن شيفرة البيئة المعزولة حتى بعد التفعيل.',
          'يمكن للمشغّل منع الاتصال الخارجي تماماً عبر SANDBOX_ALLOW_NETWORK=false.',
          'اتصال النموذج منفصل: خادم التطبيق هو من يستدعي المزوّد الذي تختاره.',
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
        label: 'قبل تثبيت Capka',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Capka؟',
        anchor: 'what-is-capka',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ميزات تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'من ينبغي أن يبحث عن بديل',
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
            text: 'Capka تطبيق ويب متعدد المستخدمين يمنح كل محادثة حاوية Linux خاصة يعمل فيها وكيل ذكاء اصطناعي على ملفاتك.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته على خادم، وتربط نموذجاً، وترفع جداول أو مستندات وتطلب تقريراً؛ فيعمل الوكيل هناك ويعيد ملفات.',
          },
        ],
        items: [
          'الترخيص AGPL-3.0، مجاني ودون رسوم لكل مستخدم؛ تدفع ثمن خادمك وأي نموذج مدفوع.',
          'صدر الإصدار 0.47.1 في 10 نوفمبر 2026 وآخر إيداع بتاريخ 11 ديسمبر 2026، لذلك لا ينطبق تحذير التوقف.',
          'النماذج: Anthropic وOpenRouter وأي واجهة متوافقة مع OpenAI، أو نماذج محلية عبر Ollama.',
          'المطوّر: مشروع فردي لـ Yuri Ly (حساب LyoSU على GitHub).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر بتاريخ 25 ديسمبر 2026. لم تثبّت PromptQuorum Capka ولم تقِس أداءه، فلا تقييم لجودة النتائج أو السرعة أو متانة العزل.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Capka',
        content: '**تحقق من الخادم وإعدادات الشبكة وعنوان النموذج قبل التثبيت.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تقول إن حاسوب كل محادثة يتصل بالإنترنت، لكن [ملاحظات الأمان](https://github.com/LyoSU/capka/blob/master/SECURITY.md) تبيّن أن هذا الاتصال مغلق حتى يفعّله المدير.',
          'عنوان النموذج المحلي: [نموذج إعداد Ollama](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts) معبأ مسبقاً بـ `http://localhost:11434/api`، بينما يشغّل [ملف compose](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) التطبيق داخل حاوية دون ربط اسم المضيف. توقّع إدخال عنوان تصل إليه الحاوية؛ لم نختبر ذلك.',
          'احذر: وفق [ملاحظات الأمان](https://github.com/LyoSU/capka/blob/master/SECURITY.md)، لا يمنع سوى Docker بلا جذر أو gVisor أن يعني الهروب من الحاوية صلاحيات root على المضيف.',
          'البدائل: قارن [Open WebUI](/ar/local-llms/open-webui-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review) إن كانت حاجتك الأساسية مختلفة.',
          'ما تضيفه هذه الصفحة: إعداد الشبكة الافتراضي وعنوان النموذج المحلي وحدود الأمان في موضع واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum Capka ولم تختبره.',
      },
      overview: {
        id: 'what-is-capka',
        title: 'ما هو Capka؟',
        content: [
          '**صُمّم Capka للمهام التي تكون نتيجتها ملفاً، مثل تقرير أو جدول منقّح أو مستند محوّل أو رقعة برمجية.** ويصفه مطوّره بأنه زميل ذكاء اصطناعي ذاتي الاستضافة وبديل يقوده المجتمع لـ Claude Cowork.',
          'لكل محادثة، أو لكل مشروع، بيئة معزولة وتخزين مستقلان. وتُنفَّذ الأدوار كمهام على الخادم، فلا يضيع الرد بإغلاق تبويب المتصفح، وفق [README](https://github.com/LyoSU/capka#readme).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Capka على خادم بأمر واحد في الطرفية؛ ولا يوجد تطبيق مكتبي أو للهاتف للتنزيل.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[capka.app](https://capka.app)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            'الخيار': 'التثبيت',
            'طريقة الحصول عليه': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh) ممرَّراً إلى `sh`',
          },
          {
            'الخيار': 'عرض تجريبي',
            'طريقة الحصول عليه': '[demo.capka.app](https://demo.capka.app/)، يلزم حساب',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نجد سياسة على capka.app',
          },
        ],
        note: 'الأمر الوارد في README: `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. اقرأ البرنامج النصي أولاً فقد يثبّت Docker. يستخدم افتراضياً أحدث وسم إصدار، وكان الموقع لا يزال يعرض 0.43.0 يوم القراءة.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**الحد الأدنى الموثّق خادم Linux صغير؛ وعتاد النماذج المحلية يضاف إليه.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'النظام',
            'ما تقوله المصادر': 'Linux مع Docker، x86_64 أو arm64',
          },
          {
            'البند': 'الأدنى',
            'ما تقوله المصادر': '1-2 vCPU / ذاكرة 2 GB / قرص 20 GB',
          },
          {
            'البند': 'الموصى به',
            'ما تقوله المصادر': '2 vCPU / ذاكرة 4 GB / قرص 40 GB',
          },
          {
            'البند': 'صورة البيئة المعزولة',
            'ما تقوله المصادر': 'نحو 7.5 GB بعد الفك',
          },
          {
            'البند': 'لغات الواجهة',
            'ما تقوله المصادر': 'الإنجليزية والأوكرانية',
          },
        ],
        note: 'الأرقام من README؛ واللغات تطابق ملفَّي الرسائل في المستودع، ولا توجد واجهة عربية. زد الذاكرة لعدة مستخدمين أو مستندات كبيرة أو gVisor.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**هذه الميزات واردة في README أو على الموقع؛ لم يُختبر أي منها.**',
        ],
        items: [
          '**أدوات البيئة المعزولة.** Python وNode وFFmpeg وImageMagick وLibreOffice وpandoc وPlaywright مع Chromium وOCR؛ دون Java أو LaTeX.',
          '**حسابات للفريق.** متعدد المستخدمين، والتسجيل مغلق افتراضياً بعد الإعداد.',
          '**تحكم المدير.** قواعد السماح أو السؤال أو المنع، وسجل تدقيق، وإنفاق الرموز لكل شخص.',
          '**الجدولة.** تشغيل يومي أو أسبوعي أو شهري يترك ملفاً منجزاً.',
          '**Telegram.** الملفات والسياق نفسهما متاحان عبر بوت Telegram.',
          '**الإضافات.** المهارات وموصلات MCP وحزم المتجر.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق الوثائق، تبقى الملفات المرفوعة والنتائج على خادمك، ويُرسل المحتوى اللازم للمهمة إلى مزوّد النموذج الذي تضبطه.** ومع نموذج محلي يمكن أن يبقى الاستدلال داخل بنيتك التحتية، وفق [وثائق النماذج](https://capka.app/docs/models/).',
          'يُجري التطبيق طلباته الخاصة أيضاً: [شيفرة الفهرس](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts) تجلب قوائم النماذج من OpenRouter وملف LiteLLM على GitHub وmodels.dev. ويبقى تتبّع OpenTelemetry معطلاً ما لم تحدد وجهة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تصف ملاحظات الأمان سجل التدقيق بأنه يُكتب بأفضل جهد ممكن، وسياسة أمان المحتوى بأنها جزئية. هذه أقوال المشروع وليست تدقيقاً من PromptQuorum.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**فرق صغيرة** تريد نسخة مشتركة دون أن يتعامل الأعضاء مع مفاتيح المزوّدين.',
          '**أعمال مكتبية على الملفات** مثل دمج ملفات التصدير في تقرير.',
          '**من يستطيع صيانة** خادم Linux مع Docker.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من ينبغي أن يبحث عن بديل',
        items: [
          '**من يريد الدردشة فقط**؛ فملف README نفسه يقول إن تطبيق دردشة عادياً أبسط.',
          '**من يحتاج دعماً باتفاقية مستوى خدمة**، وهو غير متاح وفق README.',
          '**مؤسسات تشترط الدخول الموحد:** تضع [ملاحظات الأمان](https://github.com/LyoSU/capka/blob/master/SECURITY.md) خدمات SSO وOIDC وSCIM في نسخة تجارية منفصلة، ومجلد `ee/` ما زال فارغاً.',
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
            'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'وكيل مستقل يكتب الشيفرة وينفذها',
          },
          {
            'التطبيق': '[Odysseus](/ar/power-local-llm/odysseus-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأساسي': 'مساحة للدردشة والوكلاء والبحث والمستندات',
          },
          {
            'التطبيق': '[Open WebUI](/ar/local-llms/open-webui-review)',
            'المنصات': 'Mac, Windows, Linux, Web',
            'السعر / الترخيص': 'مجاني / Open WebUI License',
            'الفرق الأساسي': 'واجهة دردشة مع بحث مدمج في المستندات',
          },
          {
            'التطبيق': '[Onyx](/ar/power-local-llm/onyx-review)',
            'المنصات': 'Linux, Web',
            'السعر / الترخيص': 'Freemium / MIT + Enterprise',
            'الفرق الأساسي': 'بحث مؤسسي ومساعد للمستندات',
          },
        ],
        note: 'تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم تختبرها PromptQuorum في مقابل Capka.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Capka دون نموذج سحابي؟',
            a: 'Ollama ضمن المزوّدين المدعومين، فيمكن استخدام نموذج محلي. وتشير الوثائق إلى أن النماذج المحلية الأصغر قد تناسب المهام الروتينية أكثر من التحليل المعقد.',
          },
          {
            q: 'هل يمكن استخدامه تجارياً؟',
            a: 'الشيفرة مرخّصة بموجب AGPL-3.0. ووفق README، إذا شغّلت نسخة معدّلة كخدمة شبكية عامة تنطبق شروط إتاحة المصدر؛ استشر قانونياً بشأن حالتك.',
          },
          {
            q: 'كيف تتم الترقية؟',
            a: 'شغّل برنامج النسخ الاحتياطي ثم برنامج التحديث في مجلد التثبيت. ويذكر [سجل التغييرات](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md) تغييرات غير منشورة إحداها غير متوافقة، فاتبع وسوم الإصدارات وانسخ احتياطياً أولاً.',
          },
          {
            q: 'هل يصل Capka إلى أجهزة شبكتي المحلية؟',
            a: 'وفق README، لا تصل شيفرة البيئة المعزولة لأن النطاقات الخاصة محجوبة. أما عناوين مزوّدي النماذج فيمكن أن تكون خاصة افتراضياً، وللمدير أن يمنع ذلك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Capka خيار محدد الغرض لتحويل الملفات إلى مستندات منجزة على خادمك، وملاحظات الأمان فيه واضحة. في المقابل: مطوّر واحد، وخادم عليك إدارته، وبيئة معزولة تبقى دون اتصال حتى تغيّر الإعداد. ولم تختبر PromptQuorum جودة عمل الوكيل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[capka.app](https://capka.app) و[capka.app/llms.txt](https://capka.app/llms.txt)، قُرئا في 25 ديسمبر 2026',
          '[README](https://github.com/LyoSU/capka#readme) و[SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md)، قُرئا في 25 ديسمبر 2026',
          '[الإصدار v0.47.1](https://github.com/LyoSU/capka/releases/tag/v0.47.1) و[CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[وثائق النماذج](https://capka.app/docs/models/) و[docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml) و[سجل المزوّدين](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل يكتب الشيفرة وينفذها',
          '[Odysseus](/ar/power-local-llm/odysseus-review) — مساحة للدردشة والوكلاء والبحث والمستندات',
          '[Open WebUI](/ar/local-llms/open-webui-review) — واجهة دردشة مع بحث مدمج في المستندات',
          '[Onyx](/ar/power-local-llm/onyx-review) — بحث مؤسسي ومساعد للمستندات',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Capka 리뷰: 샌드박스는 기본적으로 인터넷이 차단됩니다',
    seoTitle: 'Capka 리뷰: 샌드박스는 기본적으로 인터넷이 차단됩니다',
    intro: 'Capka는 자신의 Linux 서버에 직접 설치하는 오픈소스 AI 에이전트 플랫폼입니다. 파일을 첨부하고 원하는 결과를 설명하면 문서를 돌려줍니다. 한 사람이 개발하며 공식 사이트는 [capka.app](https://capka.app)입니다. 이 리뷰는 공식 사이트, 저장소와 문서(2026년 12월 25일 확인)를 바탕으로 하며, PromptQuorum은 Capka를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Capka 리뷰: 완성된 파일을 돌려주는 자체 호스팅 AI 에이전트. 코드 샌드박스는 관리자가 켜기 전까지 인터넷에 접속할 수 없습니다. 설치 조건과 한계를 정리합니다.',
    twitterDescription: 'Capka 리뷰: 완성된 파일을 돌려주는 자체 호스팅 AI 에이전트. 코드 샌드박스는 관리자가 켜기 전까지 인터넷에 접속할 수 없습니다. 설치 조건과 한계를 정리합니다.',
    audience: 'Capka를 자신의 서버에서 운영하기 전에 요구 사양, 네트워크 동작, 한계를 확인하려는 분을 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Capka 리뷰',
    targetKeywords: [
      'Capka 리뷰',
      'Capka AI 에이전트',
      'Capka 셀프 호스팅',
      'Capka Ollama',
      '자체 호스팅 AI 도우미',
      'Capka 설치',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Capka는 완성된 파일을 돌려주는 자체 호스팅 AI 에이전트이며, 코드 실행 샌드박스는 관리자가 켜기 전까지 인터넷에 접속할 수 없습니다.** Docker가 설치된 Linux 서버와 직접 연결한 모델이 필요합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Capka는 작업 중에 인터넷에 접속할 수 있나요?',
        answer: '새로 설치한 상태에서는 불가능합니다. [보안 문서](https://github.com/LyoSU/capka/blob/master/SECURITY.md)에 따르면 조직 설정 "Let code reach the internet"은 기본값이 꺼짐이며 관리자가 앱에서 켜야 합니다.',
        bullets: [
          'README에 따르면 켠 뒤에도 사설 대역과 클라우드 메타데이터 주소는 샌드박스 코드에서 차단됩니다.',
          'SANDBOX_ALLOW_NETWORK=false로 운영자가 외부 접속을 완전히 금지할 수 있습니다.',
          '모델 연결은 별도 경로로, 앱 서버가 선택한 제공업체를 호출합니다.',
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
        label: 'Capka 설치 전에 알아둘 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Capka란?',
        anchor: 'what-is-capka',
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
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '다른 도구가 나은 경우',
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
            text: 'Capka는 대화마다 전용 Linux 컨테이너를 만들고 AI 에이전트가 그 안에서 파일을 처리하는 다중 사용자 웹 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '서버에 설치해 모델을 연결한 뒤 스프레드시트나 문서를 올리고 보고서를 요청하면, 에이전트가 서버에서 작업해 파일을 돌려줍니다.',
          },
        ],
        items: [
          '라이선스는 AGPL-3.0이며 무료이고 사용자당 요금이 없습니다. 서버 비용과 유료 모델 비용은 직접 부담합니다.',
          '0.47.1 버전은 2026년 11월 10일 출시, 최근 커밋은 2026년 12월 11일이므로 업데이트 중단 경고는 해당하지 않습니다.',
          '모델: Anthropic, OpenRouter, OpenAI 호환 엔드포인트, 또는 Ollama를 통한 로컬 모델.',
          '개발자: Yuri Ly(GitHub 계정 LyoSU)의 1인 프로젝트입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 기준 자료를 바탕으로 한 리뷰입니다. PromptQuorum은 Capka를 설치하거나 측정하지 않았으므로 결과 품질, 속도, 격리 강도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Capka 설치 전에 알아둘 점',
        content: '**설치 전에 서버, 네트워크 설정, 모델 주소를 확인하세요.**',
        items: [
          '첫 화면이 강조하지 않는 점: 대화별 컴퓨터가 온라인에 접속한다고 소개하지만, [보안 문서](https://github.com/LyoSU/capka/blob/master/SECURITY.md)에 따르면 관리자가 켜기 전까지 접속이 꺼져 있습니다.',
          '로컬 모델 주소: [Ollama 설정 화면](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)에는 `http://localhost:11434/api`가 미리 입력되어 있는데, [compose 파일](https://github.com/LyoSU/capka/blob/master/docker-compose.yml)에서 앱은 컨테이너에서 실행되며 호스트 이름이 연결되어 있지 않습니다. 컨테이너에서 접근 가능한 주소를 입력해야 할 수 있습니다(직접 시험하지 않음).',
          '주의: [보안 문서](https://github.com/LyoSU/capka/blob/master/SECURITY.md)에 따르면 컨테이너 탈출이 호스트 root 권한으로 이어지지 않게 하는 것은 rootless Docker 또는 gVisor뿐입니다.',
          '대안: 주된 용도가 다르다면 [Open WebUI](/ko/local-llms/open-webui-review)나 [Agent Zero](/ko/power-local-llm/agent-zero-review)와 비교해 보세요.',
          '이 페이지의 추가 정보: 기본 네트워크 설정, 로컬 모델 주소, 보안 한계를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 Capka를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-capka',
        title: 'Capka란?',
        content: [
          '**Capka는 결과물이 파일인 작업을 위한 도구입니다. 보고서, 정리된 스프레드시트, 변환된 문서, 패치 등이 해당합니다.** 개발자는 자체 호스팅 AI 동료이자 Claude Cowork의 커뮤니티 기반 대안이라고 설명합니다.',
          '대화마다(프로젝트 안의 대화는 프로젝트마다) 별도의 샌드박스와 저장 공간이 있습니다. [README](https://github.com/LyoSU/capka#readme)에 따르면 작업은 서버의 작업 큐에서 실행되므로 브라우저 탭을 닫아도 답변이 사라지지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Capka는 셸 명령 한 줄로 서버에 설치합니다. 내려받을 데스크톱이나 모바일 앱은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 곳',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 곳': '[capka.app](https://capka.app)',
          },
          {
            '항목': '소스 코드',
            '받는 곳': '[github.com/LyoSU/capka](https://github.com/LyoSU/capka)',
          },
          {
            '항목': '설치',
            '받는 곳': '[`install.sh`](https://raw.githubusercontent.com/LyoSU/capka/master/install.sh)를 `sh`로 전달',
          },
          {
            '항목': '라이브 데모',
            '받는 곳': '[demo.capka.app](https://demo.capka.app/), 계정 필요',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳': 'capka.app에서 찾지 못함',
          },
        ],
        note: 'README의 명령: `curl -fsSL https://raw.githubusercontent.com/LyoSU/capka/master/install.sh | sh`. Docker를 설치할 수 있으므로 스크립트를 먼저 읽으세요. 기본적으로 최신 릴리스 태그를 사용하며, 확인일에 사이트에는 아직 0.43.0이 표시되어 있었습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**문서상 최소 사양은 작은 Linux 서버이며, 로컬 모델용 하드웨어는 별도입니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '시스템',
            '출처의 설명': 'Docker가 있는 Linux, x86_64 또는 arm64',
          },
          {
            '항목': '최소',
            '출처의 설명': '1~2 vCPU / RAM 2 GB / 디스크 20 GB',
          },
          {
            '항목': '권장',
            '출처의 설명': '2 vCPU / RAM 4 GB / 디스크 40 GB',
          },
          {
            '항목': '샌드박스 이미지',
            '출처의 설명': '압축 해제 후 약 7.5 GB',
          },
          {
            '항목': '화면 언어',
            '출처의 설명': '영어와 우크라이나어',
          },
        ],
        note: '수치는 README 기준입니다. 언어는 저장소의 번역 파일 두 개를 따르며 한국어 화면은 없습니다. 여러 사용자, 큰 문서, gVisor 사용 시에는 RAM을 늘리세요.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 기능은 README나 공식 사이트의 설명이며 시험하지 않았습니다.**',
        ],
        items: [
          '**샌드박스 도구.** Python, Node, FFmpeg, ImageMagick, LibreOffice, pandoc, Chromium 포함 Playwright, OCR. Java와 LaTeX는 없습니다.',
          '**팀 계정.** 다중 사용자를 지원하며 초기 설정 후 가입은 기본적으로 닫혀 있습니다.',
          '**관리 기능.** 허용·확인·거부 규칙, 감사 로그, 사용자별 토큰 비용.',
          '**예약 실행.** 매일, 매주, 매월 실행해 완성된 파일을 남깁니다.',
          '**Telegram.** 같은 파일과 맥락을 Telegram 봇에서 사용할 수 있습니다.',
          '**확장.** 스킬, MCP 커넥터, 마켓플레이스 패키지.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**문서에 따르면 업로드한 파일과 결과는 내 서버에 남고, 작업에 필요한 내용은 설정한 모델 제공업체로 전송됩니다.** [모델 문서](https://capka.app/docs/models/)에 따르면 로컬 모델을 쓰면 추론을 자체 인프라 안에서 처리할 수 있습니다.',
          '앱 자체의 요청도 있습니다. [카탈로그 코드](https://github.com/LyoSU/capka/blob/master/src/lib/models/catalog.ts)는 OpenRouter, GitHub의 LiteLLM 파일, models.dev에서 모델 목록을 가져옵니다. OpenTelemetry 추적은 수신 주소를 설정하지 않으면 꺼져 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '보안 문서는 감사 로그를 최선 노력 방식으로, 콘텐츠 보안 정책을 부분 적용으로 설명합니다. 이는 프로젝트의 설명이며 PromptQuorum의 감사 결과가 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**소규모 팀**: 구성원이 API 키를 다루지 않고 하나의 인스턴스를 함께 쓰려는 경우.',
          '**파일 중심 사무 작업**: 여러 내보내기 파일을 보고서로 합치는 일 등.',
          '**Docker가 있는 Linux 서버**를 관리할 수 있는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '다른 도구가 나은 경우',
        items: [
          '**대화만 원하는 사람**: README도 일반 채팅 앱이 더 간단하다고 말합니다.',
          '**SLA가 있는 공급업체 지원이 필요한 경우**: README에 따르면 제공되지 않습니다.',
          '**SSO가 필수인 기업**: [보안 문서](https://github.com/LyoSU/capka/blob/master/SECURITY.md)는 SSO, OIDC, SCIM을 별도의 상용 에디션으로 분류하며 `ee/` 폴더는 아직 비어 있습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '코드를 작성하고 실행하는 자율 에이전트',
          },
          {
            '앱': '[Odysseus](/ko/power-local-llm/odysseus-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '채팅·에이전트·리서치·문서 작업 공간',
          },
          {
            '앱': '[Open WebUI](/ko/local-llms/open-webui-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '가격 / 라이선스': '무료 / Open WebUI License',
            '핵심 차이': '문서 검색이 내장된 채팅 UI',
          },
          {
            '앱': '[Onyx](/ko/power-local-llm/onyx-review)',
            '플랫폼': 'Linux, Web',
            '가격 / 라이선스': 'Freemium / MIT + Enterprise',
            '핵심 차이': '기업용 검색 및 문서 어시스턴트',
          },
        ],
        note: '가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요. PromptQuorum은 이 앱들을 Capka과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '클라우드 모델 없이도 쓸 수 있나요?',
            a: '지원 제공업체에 Ollama가 있어 로컬 모델을 사용할 수 있습니다. 문서는 작은 로컬 모델이 복잡한 분석보다 일상적인 작업에 더 적합할 수 있다고 설명합니다.',
          },
          {
            q: '상업적으로 사용할 수 있나요?',
            a: '코드는 AGPL-3.0입니다. README에 따르면 수정 버전을 공개 네트워크 서비스로 운영하면 소스 제공 조건이 적용됩니다. 개별 사안은 법률 전문가에게 문의하세요.',
          },
          {
            q: '업데이트는 어떻게 하나요?',
            a: '설치 폴더에서 백업 스크립트를 실행한 뒤 업데이트 스크립트를 실행합니다. [변경 이력](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)에는 호환성을 깨는 항목을 포함한 미출시 변경이 있으므로 릴리스 태그를 따르고 먼저 백업하세요.',
          },
          {
            q: '내 로컬 네트워크 장치에 접근할 수 있나요?',
            a: 'README에 따르면 샌드박스 코드는 사설 대역이 차단되어 접근할 수 없습니다. 모델 제공업체 주소는 기본적으로 사설 주소가 가능하며 관리자가 이것도 막을 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Capka는 자신의 서버에서 업로드한 파일을 완성된 문서로 만드는 데 초점을 둔 선택지이며, 보안 문서가 알기 쉽게 작성되어 있습니다. 대신 개발자가 한 명이고 서버를 직접 운영해야 하며, 설정을 바꾸기 전까지 샌드박스는 오프라인입니다. 에이전트의 작업 품질은 PromptQuorum이 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[capka.app](https://capka.app) 및 [capka.app/llms.txt](https://capka.app/llms.txt), 2026년 12월 25일 확인',
          '[README](https://github.com/LyoSU/capka#readme) 및 [SECURITY.md](https://github.com/LyoSU/capka/blob/master/SECURITY.md), 2026년 12월 25일 확인',
          '[v0.47.1 릴리스](https://github.com/LyoSU/capka/releases/tag/v0.47.1) 및 [CHANGELOG.md](https://github.com/LyoSU/capka/blob/master/CHANGELOG.md)',
          '[모델 문서](https://capka.app/docs/models/), [docker-compose.yml](https://github.com/LyoSU/capka/blob/master/docker-compose.yml), [제공업체 정의](https://github.com/LyoSU/capka/blob/master/src/lib/providers/registry.ts)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Agent Zero](/ko/power-local-llm/agent-zero-review) — 코드를 작성하고 실행하는 자율 에이전트',
          '[Odysseus](/ko/power-local-llm/odysseus-review) — 채팅·에이전트·리서치·문서 작업 공간',
          '[Open WebUI](/ko/local-llms/open-webui-review) — 문서 검색이 내장된 채팅 UI',
          '[Onyx](/ko/power-local-llm/onyx-review) — 기업용 검색 및 문서 어시스턴트',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
