// Palace Review: local memory for coding agents (palace-rs, MIT) and Palace Server (proprietary, paid)
// Slug: palace-review
// Sources read 2026-12-25, no hands-on testing: palacememory.com (home, pricing, security, deployment, docs, faq, it-evaluation, terms, privacy, imprint),
// github.com/AncientiCe/palace-rs README and releases (v0.20.20, 2026-12-23). Vendor prices are billed in EUR. No pictures (owner rule 2026-12-25).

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
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://palacememory.com',
    nugget: {
      angle: 'no Intel Mac or Ubuntu 22.04',
      fact: 'The palace-rs README says Intel Macs are not supported and Ubuntu 22.04 cannot run Palace.',
      sourceUrl: 'https://github.com/AncientiCe/palace-rs',
      readDate: '2026-12-25',
    },
    title: 'Palace Review: Not for Intel Macs or Ubuntu 22.04',
    seoTitle: 'Palace Review: Not for Intel Macs or Ubuntu 22.04',
    intro: 'Palace is memory for coding agents such as Claude Code, Codex and Cursor, offered as the free MIT-licensed engine [palace-rs](https://github.com/AncientiCe/palace-rs) and as the paid team product [Palace Server](https://palacememory.com). Its README says the engine does not run on Intel Macs or Ubuntu 22.04. This review is based on the Palace website, the README and the release page, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Palace review: the free local memory engine for coding agents has no Intel Mac or Ubuntu 22.04 support. Team server plans start at 149 € a month.',
    twitterDescription: 'Palace keeps coding-agent memory in one local SQLite file. Check your machine first: Intel Macs and Ubuntu 22.04 are not supported.',
    audience: 'Developers who use coding agents and want to know where Palace stores memory, which machines it runs on and what the team version costs.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Palace review',
    targetKeywords: [
      'Palace review',
      'palace-rs',
      'Palace Server pricing',
      'memory for coding agents',
      'local MCP memory server',
      'Palace Intel Mac',
      'Palace Claude Code memory',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palace gives coding agents a memory that lasts between sessions, stored locally.** **Check your machine first: the README says Intel Macs are not supported and Ubuntu 22.04 cannot run it.**',
    quickAnswerTop: {
      en: {
        question: 'Will Palace run on my computer?',
        answer: 'The README lists Linux x86_64 with glibc 2.39 or newer, macOS on Apple Silicon and Windows on x86_64 and ARM64. Intel Macs are not supported.',
        bullets: [
          'Ubuntu 22.04 and older cannot run it, even when built from source.',
          'Linux ARM64 has no release binary; building from source is untested.',
          'Version v0.20.20 was released on 23 December 2026.',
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
        label: 'What Is Palace?',
        anchor: 'what-is-palace',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'How It Works',
        anchor: 'how-it-works',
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
            text: 'Palace is a memory store that coding agents reach over MCP (Model Context Protocol), so decisions and fixes carry over to the next session.',
          },
          {
            type: 'plain-terms',
            text: 'Your agent saves notes into a file on your computer and looks them up later, instead of asking you to explain the project again.',
          },
        ],
        items: [
          'Free engine: palace-rs, MIT license, one binary and one SQLite file, embeddings computed on your CPU.',
          'Automatic recall: installed hooks feed matching memory into agent sessions.',
          'Team product: Palace Server is proprietary, self-hosted and paid.',
          'Maintenance: latest release 23 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hands-on testing: every statement here is the maker’s own documentation, attributed as such.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Changes to agent settings:** by default `palace install` configures all supported clients (some only if their config folder exists), writing MCP settings, a rule and, where the client allows it, hooks. Preview it with `--dry-run`; `palace uninstall` reverses it, per the README.',
          '**What gets stored:** Palace keeps whatever you mine, verbatim. The README tells you to exclude secrets with `.gitignore` before mining a repository.',
          '**What leaves the machine:** the README lists a one-time model download from Hugging Face and, in remote mode, your own server. Recalled context still goes to your agent’s model provider, as the [security page](https://palacememory.com/security) notes.',
          '**After a team license ends:** the IT brief says a running server keeps working for a 14-day default grace period, then stops serving memory tools.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'What Is Palace?',
        content: [
          '**Palace is an open-source memory engine written in Rust, plus a commercial server built on it.** The free version keeps one memory on one machine that several agents can share. The server adds a shared memory for a team, stored in the team’s own PostgreSQL database with the pgvector extension.',
          'The website of the operator, based in Munich according to its [imprint](https://palacememory.com/imprint), markets mainly the server. The [README](https://github.com/AncientiCe/palace-rs) documents the free engine. It is a different project from MemPalace, which Palace compares itself with.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The free engine installs with one command; the server ships as a Docker image or binary.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'macOS (Apple Silicon)',
            'How to get it': 'Install script or Homebrew, see the [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            Option: 'Windows',
            'How to get it': 'PowerShell install script from the [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            Option: 'Linux x86_64',
            'How to get it': 'Install script or Homebrew; glibc 2.39+ (Ubuntu 24.04+, Debian 13+)',
          },
          {
            Option: 'Price',
            'How to get it': 'Engine free. Server: Team 149 € a month up to 10 seats, Growth 349 € up to 30, Enterprise from 8,000 € a year',
          },
          {
            Option: 'Website',
            'How to get it': '[palacememory.com](https://palacememory.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[palace-rs on GitHub](https://github.com/AncientiCe/palace-rs) (the server is not open source)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: 'Latest version: v0.20.20, released 23 December 2026. A terminal is needed. A founding offer lists Team at 104 € a month for the first 12 months, and a 60-day trial with 10 seats needs no credit card. Prices as shown on 25 December 2026.',
      },
      features: {
        id: 'how-it-works',
        title: 'How It Works',
        content: ['**Text is stored as written and searched with keyword and vector search together.**'],
        items: [
          '**Structure.** Memory is grouped into wings (projects or topics), rooms and drawers, with a time-stamped knowledge graph and per-agent diaries.',
          '**Recall.** Every search result carries its source file and score breakdown.',
          '**Embeddings.** The default model is all-MiniLM-L6-v2 (about 23 MB), running through ONNX Runtime; larger optional models exist.',
          '**Maker benchmark.** The project reports 98.7% recall at 5 on LongMemEval S with the default model. PromptQuorum did not reproduce it.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'License', 'Key difference'],
        rows: [
          {
            App: '[claude-mem](/power-local-llm/claude-mem-review)',
            Platforms: 'macOS, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Writes session notes with a Claude model unless you pick another.',
          },
          {
            App: '[LongMemory](/power-local-llm/longmemory-review)',
            Platforms: 'macOS, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Self-hosted memory store with a web dashboard and editor extension.',
          },
          {
            App: '[Letta](/power-local-llm/letta-review)',
            Platforms: 'macOS, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Framework for building agents that keep long-term memory.',
          },
          {
            App: '[ReMynd](/power-local-llm/remynd-review)',
            Platforms: 'macOS, Windows',
            License: 'Proprietary',
            'Key difference': 'Closed-source desktop app that records screen and calls for later search.',
          },
        ],
        note: 'None of these was tested against Palace; check each app’s current license and platforms.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Palace Server open source?',
            a: 'No. The license terms call the server proprietary; only the palace-rs engine is under the MIT license.',
          },
          {
            q: 'Does the free engine send telemetry?',
            a: 'The README says it sends none. Feedback and slow-search reports are drafts that you choose to post yourself.',
          },
          {
            q: 'Can a team run the server without internet?',
            a: 'The maker says the Docker image includes the embedding model and annual plans can run fully offline; monthly plans need online license renewal.',
          },
          {
            q: 'Does the server support SAML sign-in?',
            a: 'No. The IT brief lists OIDC single sign-on only, and also says release downloads are checksummed but not signed. It describes version 0.6.0 of the server.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Palace suits developers on Apple Silicon, Windows or a current Linux who switch between coding agents and want one local memory. Skip it on an Intel Mac or Ubuntu 22.04. Teams should weigh a proprietary paid server against the free single-machine engine.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Palace website](https://palacememory.com/pricing): server description and plans, read 25 December 2026.',
          '[palace-rs README](https://github.com/AncientiCe/palace-rs): platforms, installation, privacy.',
          '[Release v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20): 23 December 2026.',
          '[IT and security brief](https://palacememory.com/it-evaluation) and [license terms](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[claude-mem Review](/power-local-llm/claude-mem-review) — Writes session notes with a Claude model unless you pick another.',
          '[LongMemory Review](/power-local-llm/longmemory-review) — Self-hosted memory store with a web dashboard and editor extension.',
          '[Letta Review](/power-local-llm/letta-review) — Framework for building agents that keep long-term memory.',
          '[ReMynd Review](/power-local-llm/remynd-review) — Closed-source desktop app that records screen and calls for later search.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Palace Review: Not for Intel Macs or Ubuntu 22.04',
      description: 'Palace review: the free local memory engine for coding agents has no Intel Mac or Ubuntu 22.04 support. Team server plans start at 149 € a month.',
      url: 'https://www.promptquorum.com/power-local-llm/palace-review',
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
      about: [
        {
          '@type': 'Thing',
          name: 'Palace',
        },
        {
          '@type': 'Thing',
          name: 'palace-rs',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agent memory',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/palace-review',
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
          name: 'Palace Review',
          item: 'https://www.promptquorum.com/power-local-llm/palace-review',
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
    title: 'Palace-Test: Nicht für Intel-Macs oder Ubuntu 22.04',
    seoTitle: 'Palace-Test: Nicht für Intel-Macs oder Ubuntu 22.04',
    intro: 'Palace ist ein Gedächtnis für Coding-Agenten wie Claude Code, Codex und Cursor, erhältlich als kostenlose Engine [palace-rs](https://github.com/AncientiCe/palace-rs) unter MIT-Lizenz und als kostenpflichtiges Teamprodukt [Palace Server](https://palacememory.com). Laut README läuft die Engine weder auf Intel-Macs noch unter Ubuntu 22.04. Dieser Beitrag stützt sich auf die Palace-Website, die README und die Release-Seite, gelesen am 25. Dezember 2026; PromptQuorum hat Palace weder installiert noch getestet.',
    metaDescription: 'Palace-Test: Die kostenlose lokale Gedächtnis-Engine für Coding-Agenten läuft nicht auf Intel-Macs oder Ubuntu 22.04. Team-Server ab 149 € im Monat.',
    twitterDescription: 'Palace speichert das Gedächtnis von Coding-Agenten in einer lokalen SQLite-Datei. Intel-Macs und Ubuntu 22.04 werden nicht unterstützt.',
    audience: 'Entwickler mit Coding-Agenten, die wissen möchten, wo Palace Daten ablegt, auf welchen Rechnern es läuft und was die Teamversion kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Palace Test',
    targetKeywords: [
      'Palace Test',
      'palace-rs',
      'Palace Server Preise',
      'Gedächtnis für Coding-Agenten',
      'lokaler MCP-Speicherserver',
      'Palace Intel Mac',
      'Palace Claude Code Gedächtnis',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palace gibt Coding-Agenten ein lokal gespeichertes Gedächtnis, das über Sitzungen hinweg erhalten bleibt.** **Prüfen Sie zuerst Ihren Rechner: Laut README werden Intel-Macs nicht unterstützt, und Ubuntu 22.04 kann Palace nicht ausführen.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Palace auf meinem Rechner?',
        answer: 'Die README nennt Linux x86_64 ab glibc 2.39, macOS auf Apple Silicon sowie Windows auf x86_64 und ARM64. Intel-Macs werden nicht unterstützt.',
        bullets: [
          'Ubuntu 22.04 und älter kann es nicht ausführen, auch nicht selbst kompiliert.',
          'Für Linux ARM64 gibt es keine fertige Binärdatei; der Eigenbau ist ungetestet.',
          'Version v0.20.20 erschien am 23. Dezember 2026.',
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
        label: 'Was ist Palace?',
        anchor: 'what-is-palace',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'So funktioniert es',
        anchor: 'how-it-works',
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
            text: 'Palace ist ein Speicher, den Coding-Agenten über MCP (Model Context Protocol) ansprechen, damit Entscheidungen und Fehlerbehebungen in die nächste Sitzung mitgehen.',
          },
          {
            type: 'plain-terms',
            text: 'Ihr Agent legt Notizen in einer Datei auf Ihrem Rechner ab und schlägt sie später nach, statt sich das Projekt erneut erklären zu lassen.',
          },
        ],
        items: [
          'Kostenlose Engine: palace-rs, MIT-Lizenz, eine Binärdatei und eine SQLite-Datei, Embeddings auf Ihrer CPU.',
          'Automatisches Erinnern: installierte Hooks speisen passende Einträge in Agentensitzungen ein.',
          'Teamprodukt: Palace Server ist proprietär, selbst gehostet und kostenpflichtig.',
          'Pflege: letztes Release am 23. Dezember 2026, daher kein Warnhinweis für veraltete Projekte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Kein eigener Praxistest: Alle Angaben stammen aus der Dokumentation des Herstellers und sind entsprechend gekennzeichnet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Änderungen an Agenten-Einstellungen:** `palace install` richtet standardmäßig alle unterstützten Clients ein (manche nur bei vorhandenem Konfigurationsordner) und schreibt MCP-Einstellungen, eine Regel und, wo der Client es zulässt, Hooks. Laut README zeigt `--dry-run` eine Vorschau, `palace uninstall` macht es rückgängig.',
          '**Was gespeichert wird:** Palace behält wortgetreu, was Sie einlesen. Die README rät, Geheimnisse vor dem Einlesen eines Repositorys per `.gitignore` auszuschließen.',
          '**Was den Rechner verlässt:** Die README nennt einen einmaligen Modell-Download von Hugging Face und im Remote-Modus Ihren eigenen Server. Abgerufener Kontext geht dennoch an den Modellanbieter Ihres Agenten, wie die [Sicherheitsseite](https://palacememory.com/security) festhält.',
          '**Nach Ablauf einer Team-Lizenz:** Laut IT-Dokument läuft ein Server noch während einer Kulanzfrist von standardmäßig 14 Tagen und stellt danach keine Speicherwerkzeuge mehr bereit.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'Was ist Palace?',
        content: [
          '**Palace ist eine quelloffene Gedächtnis-Engine in Rust und ein darauf aufbauender kommerzieller Server.** Die kostenlose Version hält auf einem Rechner ein Gedächtnis, das sich mehrere Agenten teilen. Der Server ergänzt ein gemeinsames Teamgedächtnis in der eigenen PostgreSQL-Datenbank mit der Erweiterung pgvector.',
          'Die Website des laut [Impressum](https://palacememory.com/imprint) in München ansässigen Betreibers bewirbt vor allem den Server, die [README](https://github.com/AncientiCe/palace-rs) beschreibt die kostenlose Engine. Das Projekt ist nicht identisch mit MemPalace, mit dem sich Palace selbst vergleicht.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die kostenlose Engine wird mit einem Befehl installiert; den Server gibt es als Docker-Image oder Binärdatei.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'macOS (Apple Silicon)',
            Bezug: 'Installationsskript oder Homebrew, siehe [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            Option: 'Windows',
            Bezug: 'PowerShell-Installationsskript aus der [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            Option: 'Linux x86_64',
            Bezug: 'Installationsskript oder Homebrew; glibc 2.39+ (Ubuntu 24.04+, Debian 13+)',
          },
          {
            Option: 'Preis',
            Bezug: 'Engine kostenlos. Server: Team 149 € im Monat bis 10 Plätze, Growth 349 € bis 30, Enterprise ab 8.000 € im Jahr',
          },
          {
            Option: 'Website',
            Bezug: '[palacememory.com](https://palacememory.com)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[palace-rs auf GitHub](https://github.com/AncientiCe/palace-rs) (der Server ist nicht quelloffen)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: 'Neueste Version: v0.20.20 vom 23. Dezember 2026. Ein Terminal ist erforderlich. Ein Gründerangebot nennt Team für 104 € im Monat in den ersten 12 Monaten; die 60-tägige Testphase mit 10 Plätzen braucht keine Kreditkarte. Preise Stand 25. Dezember 2026.',
      },
      features: {
        id: 'how-it-works',
        title: 'So funktioniert es',
        content: [
          '**Texte werden wortgetreu gespeichert und per Stichwort- und Vektorsuche zugleich durchsucht.**',
        ],
        items: [
          '**Aufbau.** Einträge sind in Flügel (Projekte oder Themen), Räume und Schubladen gegliedert, dazu kommen ein zeitgestempelter Wissensgraph und Tagebücher je Agent.',
          '**Abruf.** Jedes Suchergebnis nennt Quelldatei und Bewertung.',
          '**Embeddings.** Standardmodell ist all-MiniLM-L6-v2 (etwa 23 MB) über ONNX Runtime; größere Modelle sind optional.',
          '**Benchmark des Herstellers.** Das Projekt nennt 98,7 % Recall@5 auf LongMemEval S mit dem Standardmodell. PromptQuorum hat das nicht nachgemessen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Lizenz', 'Hauptunterschied'],
        rows: [
          {
            App: '[claude-mem](/de/power-local-llm/claude-mem-review)',
            Plattformen: 'macOS, Windows, Linux',
            Lizenz: 'Apache-2.0',
            Hauptunterschied: 'Schreibt Sitzungsnotizen mit einem Claude-Modell, sofern Sie kein anderes wählen.',
          },
          {
            App: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Plattformen: 'macOS, Windows, Linux',
            Lizenz: 'Apache-2.0',
            Hauptunterschied: 'Selbst gehosteter Speicher mit Web-Dashboard und Editor-Erweiterung.',
          },
          {
            App: '[Letta](/de/power-local-llm/letta-review)',
            Plattformen: 'macOS, Windows, Linux',
            Lizenz: 'Apache-2.0',
            Hauptunterschied: 'Framework zum Bau von Agenten mit Langzeitgedächtnis.',
          },
          {
            App: '[ReMynd](/de/power-local-llm/remynd-review)',
            Plattformen: 'macOS, Windows',
            Lizenz: 'Proprietär',
            Hauptunterschied: 'Proprietäre Desktop-App, die Bildschirm und Anrufe für die spätere Suche aufzeichnet.',
          },
        ],
        note: 'Keine dieser Apps wurde gegen Palace getestet; prüfen Sie Lizenz und Plattformen jeweils aktuell.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Palace Server quelloffen?',
            a: 'Nein. Die Lizenzbedingungen bezeichnen den Server als proprietär; nur die Engine palace-rs steht unter der MIT-Lizenz.',
          },
          {
            q: 'Sendet die kostenlose Engine Telemetrie?',
            a: 'Laut README nicht. Feedback und Meldungen zu langsamen Suchen sind Entwürfe, die Sie selbst absenden.',
          },
          {
            q: 'Kann ein Team den Server ohne Internet betreiben?',
            a: 'Laut Hersteller enthält das Docker-Image das Embedding-Modell, und Jahrespläne können vollständig offline laufen; Monatspläne benötigen die Online-Verlängerung der Lizenz.',
          },
          {
            q: 'Unterstützt der Server SAML-Anmeldung?',
            a: 'Nein. Das IT-Dokument nennt nur OIDC-Anmeldung und dass Downloads Prüfsummen, aber keine Signaturen haben. Es beschreibt Version 0.6.0 des Servers.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Palace passt zu Entwicklern mit Apple Silicon, Windows oder aktuellem Linux, die zwischen Coding-Agenten wechseln und ein gemeinsames lokales Gedächtnis wollen. Auf einem Intel-Mac oder unter Ubuntu 22.04 scheidet es aus. Teams sollten den proprietären, kostenpflichtigen Server gegen die kostenlose Einzelplatz-Engine abwägen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Palace-Website](https://palacememory.com/pricing): Serverbeschreibung und Pläne, gelesen am 25. Dezember 2026.',
          '[README von palace-rs](https://github.com/AncientiCe/palace-rs): Plattformen, Installation, Datenschutz.',
          '[Release v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20): 23. Dezember 2026.',
          '[IT- und Sicherheitsdokument](https://palacememory.com/it-evaluation) und [Lizenzbedingungen](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[claude-mem Rezension](/de/power-local-llm/claude-mem-review) — Schreibt Sitzungsnotizen mit einem Claude-Modell, sofern Sie kein anderes wählen.',
          '[LongMemory Rezension](/de/power-local-llm/longmemory-review) — Selbst gehosteter Speicher mit Web-Dashboard und Editor-Erweiterung.',
          '[Letta Rezension](/de/power-local-llm/letta-review) — Framework zum Bau von Agenten mit Langzeitgedächtnis.',
          '[ReMynd Rezension](/de/power-local-llm/remynd-review) — Proprietäre Desktop-App, die Bildschirm und Anrufe für die spätere Suche aufzeichnet.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge',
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
    title: 'Test de Palace : ni Mac Intel ni Ubuntu 22.04',
    seoTitle: 'Test de Palace : pas de Mac Intel ni Ubuntu 22.04',
    intro: 'Palace est une mémoire pour agents de code comme Claude Code, Codex et Cursor, proposée sous la forme du moteur gratuit [palace-rs](https://github.com/AncientiCe/palace-rs) sous licence MIT et du produit d’équipe payant [Palace Server](https://palacememory.com). Selon son README, le moteur ne fonctionne ni sur les Mac Intel ni sous Ubuntu 22.04. Cet article s’appuie sur le site de Palace, le README et la page des versions, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Test de Palace : ce moteur de mémoire local gratuit pour agents de code ne gère ni Mac Intel ni Ubuntu 22.04. Serveur d’équipe dès 149 € par mois.',
    twitterDescription: 'Palace garde la mémoire des agents de code dans un fichier SQLite local. Les Mac Intel et Ubuntu 22.04 ne sont pas pris en charge.',
    audience: 'Développeurs utilisant des agents de code qui veulent savoir où Palace stocke la mémoire, sur quelles machines il tourne et ce que coûte la version d’équipe.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Palace',
    targetKeywords: [
      'test Palace',
      'palace-rs',
      'tarifs Palace Server',
      'mémoire pour agents de code',
      'serveur mémoire MCP local',
      'Palace Mac Intel',
      'mémoire Claude Code Palace',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palace donne aux agents de code une mémoire locale qui persiste d’une session à l’autre.** **Vérifiez d’abord votre machine : selon le README, les Mac Intel ne sont pas pris en charge et Ubuntu 22.04 ne peut pas l’exécuter.**',
    quickAnswerTop: {
      fr: {
        question: 'Palace fonctionne-t-il sur mon ordinateur ?',
        answer: 'Le README cite Linux x86_64 avec glibc 2.39 ou plus récent, macOS sur Apple Silicon et Windows x86_64 et ARM64. Les Mac Intel ne sont pas pris en charge.',
        bullets: [
          'Ubuntu 22.04 et antérieurs ne peuvent pas l’exécuter, même compilé depuis les sources.',
          'Aucun binaire pour Linux ARM64 ; la compilation n’est pas testée.',
          'La version v0.20.20 date du 23 décembre 2026.',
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
        label: 'Qu’est-ce que Palace ?',
        anchor: 'what-is-palace',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctionnement',
        anchor: 'how-it-works',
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
            text: 'Palace est un stockage que les agents de code interrogent via MCP (Model Context Protocol), pour que décisions et correctifs passent à la session suivante.',
          },
          {
            type: 'plain-terms',
            text: 'Votre agent range des notes dans un fichier sur votre ordinateur et les consulte ensuite, au lieu de vous redemander d’expliquer le projet.',
          },
        ],
        items: [
          'Moteur gratuit : palace-rs, licence MIT, un binaire et un fichier SQLite, embeddings calculés sur votre CPU.',
          'Rappel automatique : des hooks installés injectent les souvenirs pertinents dans les sessions.',
          'Produit d’équipe : Palace Server est propriétaire, auto-hébergé et payant.',
          'Maintenance : dernière version le 23 décembre 2026, donc pas d’avertissement de projet délaissé.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucun essai pratique : chaque affirmation provient de la documentation de l’éditeur et lui est attribuée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Modifications des réglages des agents :** par défaut, `palace install` configure tous les clients pris en charge (certains seulement si leur dossier de configuration existe) : réglages MCP, une règle et, quand le client le permet, des hooks. Selon le README, `--dry-run` en donne un aperçu et `palace uninstall` l’annule.',
          '**Ce qui est stocké :** Palace conserve tel quel tout ce que vous indexez. Le README conseille d’exclure les secrets via `.gitignore` avant d’indexer un dépôt.',
          '**Ce qui quitte la machine :** le README cite un téléchargement unique du modèle depuis Hugging Face et, en mode distant, votre propre serveur. Le contexte rappelé part tout de même vers le fournisseur du modèle de votre agent, comme l’indique la [page sécurité](https://palacememory.com/security).',
          '**Après l’expiration d’une licence d’équipe :** d’après le dossier IT, un serveur continue pendant un délai de grâce de 14 jours par défaut, puis ne fournit plus les outils de mémoire.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'Qu’est-ce que Palace ?',
        content: [
          '**Palace est un moteur de mémoire open source écrit en Rust, complété par un serveur commercial construit dessus.** La version gratuite garde sur une machine une mémoire partagée entre plusieurs agents. Le serveur ajoute une mémoire d’équipe, stockée dans votre propre base PostgreSQL avec l’extension pgvector.',
          'Le site de l’exploitant, établi à Munich selon ses [mentions légales](https://palacememory.com/imprint), met surtout en avant le serveur, tandis que le [README](https://github.com/AncientiCe/palace-rs) décrit le moteur gratuit. Il s’agit d’un projet distinct de MemPalace, auquel Palace se compare.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le moteur gratuit s’installe en une commande ; le serveur existe en image Docker ou en binaire.**',
        ],
        columns: ['Option', 'Accès'],
        rows: [
          {
            Option: 'macOS (Apple Silicon)',
            'Accès': 'Script d’installation ou Homebrew, voir le [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            Option: 'Windows',
            'Accès': 'Script PowerShell du [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            Option: 'Linux x86_64',
            'Accès': 'Script ou Homebrew ; glibc 2.39+ (Ubuntu 24.04+, Debian 13+)',
          },
          {
            Option: 'Prix',
            'Accès': 'Moteur gratuit. Serveur : Team 149 € par mois jusqu’à 10 postes, Growth 349 € jusqu’à 30, Enterprise dès 8 000 € par an',
          },
          {
            Option: 'Site web',
            'Accès': '[palacememory.com](https://palacememory.com)',
          },
          {
            Option: 'Code source',
            'Accès': '[palace-rs sur GitHub](https://github.com/AncientiCe/palace-rs) (le serveur n’est pas open source)',
          },
          {
            Option: 'Politique de confidentialité',
            'Accès': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: 'Dernière version : v0.20.20, publiée le 23 décembre 2026. Un terminal est nécessaire. Une offre de lancement affiche Team à 104 € par mois les 12 premiers mois, et l’essai de 60 jours avec 10 postes ne demande pas de carte bancaire. Prix relevés le 25 décembre 2026.',
      },
      features: {
        id: 'how-it-works',
        title: 'Fonctionnement',
        content: [
          '**Le texte est conservé tel quel et interrogé à la fois par mots-clés et par similarité vectorielle.**',
        ],
        items: [
          '**Organisation.** La mémoire est répartie en ailes (projets ou sujets), pièces et tiroirs, avec un graphe de connaissances horodaté et un journal par agent.',
          '**Rappel.** Chaque résultat indique son fichier source et le détail du score.',
          '**Embeddings.** Le modèle par défaut est all-MiniLM-L6-v2 (environ 23 Mo) via ONNX Runtime ; des modèles plus lourds sont optionnels.',
          '**Mesure de l’éditeur.** Le projet annonce 98,7 % de rappel à 5 sur LongMemEval S avec le modèle par défaut. PromptQuorum ne l’a pas reproduit.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Licence', 'Différence clé'],
        rows: [
          {
            Application: '[claude-mem](/fr/power-local-llm/claude-mem-review)',
            Plateformes: 'macOS, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence clé': 'Rédige les notes de session avec un modèle Claude, sauf si vous en choisissez un autre.',
          },
          {
            Application: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Plateformes: 'macOS, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence clé': 'Mémoire auto-hébergée avec tableau de bord web et extension d’éditeur.',
          },
          {
            Application: '[Letta](/fr/power-local-llm/letta-review)',
            Plateformes: 'macOS, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence clé': 'Framework pour créer des agents à mémoire longue.',
          },
          {
            Application: '[ReMynd](/fr/power-local-llm/remynd-review)',
            Plateformes: 'macOS, Windows',
            Licence: 'Propriétaire',
            'Différence clé': 'Application de bureau propriétaire qui enregistre écran et appels pour les retrouver.',
          },
        ],
        note: 'Aucune de ces applications n’a été testée face à Palace ; vérifiez la licence et les plateformes actuelles de chacune.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Palace Server est-il open source ?',
            a: 'Non. Les conditions de licence qualifient le serveur de propriétaire ; seul le moteur palace-rs est sous licence MIT.',
          },
          {
            q: 'Le moteur gratuit envoie-t-il de la télémétrie ?',
            a: 'Selon le README, non. Les retours et signalements de recherches lentes sont des brouillons que vous publiez vous-même.',
          },
          {
            q: 'Une équipe peut-elle utiliser le serveur sans internet ?',
            a: 'L’éditeur indique que l’image Docker contient le modèle d’embedding et que les abonnements annuels peuvent fonctionner entièrement hors ligne ; les mensuels exigent le renouvellement en ligne de la licence.',
          },
          {
            q: 'Le serveur gère-t-il la connexion SAML ?',
            a: 'Non. Le dossier IT ne mentionne que l’authentification OIDC et précise que les téléchargements ont des sommes de contrôle mais ne sont pas signés. Il décrit la version 0.6.0 du serveur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Palace convient aux développeurs sur Apple Silicon, Windows ou un Linux récent qui passent d’un agent de code à l’autre et veulent une mémoire locale commune. Il est à écarter sur Mac Intel ou Ubuntu 22.04. Les équipes doivent comparer le serveur propriétaire payant au moteur gratuit limité à une machine.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Palace](https://palacememory.com/pricing) : description du serveur et offres, lu le 25 décembre 2026.',
          '[README de palace-rs](https://github.com/AncientiCe/palace-rs) : plateformes, installation, confidentialité.',
          '[Version v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20) : 23 décembre 2026.',
          '[Dossier IT et sécurité](https://palacememory.com/it-evaluation) et [conditions de licence](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[claude-mem Test](/fr/power-local-llm/claude-mem-review) — Rédige les notes de session avec un modèle Claude, sauf si vous en choisissez un autre.',
          '[LongMemory Test](/fr/power-local-llm/longmemory-review) — Mémoire auto-hébergée avec tableau de bord web et extension d’éditeur.',
          '[Letta Test](/fr/power-local-llm/letta-review) — Framework pour créer des agents à mémoire longue.',
          '[ReMynd Test](/fr/power-local-llm/remynd-review) — Application de bureau propriétaire qui enregistre écran et appels pour les retrouver.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale',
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
    title: 'Análisis de Palace: sin Mac Intel ni Ubuntu 22.04',
    seoTitle: 'Análisis de Palace: sin soporte Mac Intel ni Ubuntu 22.04',
    intro: 'Palace es una memoria para agentes de programación como Claude Code, Codex y Cursor, disponible como el motor gratuito [palace-rs](https://github.com/AncientiCe/palace-rs) con licencia MIT y como el producto de equipo de pago [Palace Server](https://palacememory.com). Según su README, el motor no funciona en Mac con Intel ni en Ubuntu 22.04. Este análisis se basa en la web de Palace, el README y la página de versiones, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Análisis de Palace: el motor de memoria local gratuito para agentes de código no admite Mac Intel ni Ubuntu 22.04. Servidor de equipo desde 149 € al mes.',
    twitterDescription: 'Palace guarda la memoria de tus agentes de código en un archivo SQLite local. No admite Mac con Intel ni Ubuntu 22.04.',
    audience: 'Desarrolladores con agentes de programación que quieren saber dónde guarda Palace la memoria, en qué equipos funciona y cuánto cuesta la versión de equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Palace',
    targetKeywords: [
      'análisis de Palace',
      'palace-rs',
      'precios de Palace Server',
      'memoria para agentes de código',
      'servidor de memoria MCP local',
      'Palace Mac Intel',
      'memoria Claude Code Palace',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palace da a los agentes de programación una memoria local que se mantiene entre sesiones.** **Revisa antes tu equipo: según el README, no admite Mac con Intel y Ubuntu 22.04 no puede ejecutarlo.**',
    quickAnswerTop: {
      es: {
        question: '¿Funcionará Palace en mi ordenador?',
        answer: 'El README indica Linux x86_64 con glibc 2.39 o posterior, macOS en Apple Silicon y Windows en x86_64 y ARM64. Los Mac con Intel no están admitidos.',
        bullets: [
          'Ubuntu 22.04 y anteriores no pueden ejecutarlo, ni compilado desde el código.',
          'Linux ARM64 no tiene binario publicado; compilarlo no está probado.',
          'La versión v0.20.20 se publicó el 23 de diciembre de 2026.',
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
        label: '¿Qué es Palace?',
        anchor: 'what-is-palace',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Cómo funciona',
        anchor: 'how-it-works',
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
            text: 'Palace es un almacén que los agentes de programación consultan por MCP (Model Context Protocol), para que las decisiones y correcciones pasen a la siguiente sesión.',
          },
          {
            type: 'plain-terms',
            text: 'Tu agente guarda notas en un archivo de tu ordenador y las consulta después, en lugar de pedirte que vuelvas a explicar el proyecto.',
          },
        ],
        items: [
          'Motor gratuito: palace-rs, licencia MIT, un binario y un archivo SQLite, embeddings calculados en tu CPU.',
          'Recuerdo automático: los hooks instalados añaden la memoria relevante a las sesiones del agente.',
          'Producto de equipo: Palace Server es propietario, autoalojado y de pago.',
          'Mantenimiento: última versión el 23 de diciembre de 2026, así que no hay aviso de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sin pruebas propias: todo lo que se afirma procede de la documentación del fabricante y se le atribuye.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Cambios en la configuración de los agentes:** por defecto, `palace install` configura todos los clientes admitidos (algunos solo si existe su carpeta de configuración): ajustes MCP, una regla y, cuando el cliente lo permite, hooks. Según el README, `--dry-run` lo muestra antes y `palace uninstall` lo revierte.',
          '**Qué se guarda:** Palace conserva tal cual todo lo que indexes. El README pide excluir los secretos con `.gitignore` antes de indexar un repositorio.',
          '**Qué sale del equipo:** el README cita una descarga única del modelo desde Hugging Face y, en modo remoto, tu propio servidor. El contexto recuperado sigue llegando al proveedor del modelo de tu agente, como señala la [página de seguridad](https://palacememory.com/security).',
          '**Cuando vence una licencia de equipo:** según el informe de TI, el servidor sigue funcionando durante una prórroga de 14 días por defecto y después deja de ofrecer las herramientas de memoria.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: '¿Qué es Palace?',
        content: [
          '**Palace es un motor de memoria de código abierto escrito en Rust, más un servidor comercial construido sobre él.** La versión gratuita mantiene en un equipo una memoria que comparten varios agentes. El servidor añade una memoria de equipo en tu propia base de datos PostgreSQL con la extensión pgvector.',
          'La web del operador, con sede en Múnich según su [aviso legal](https://palacememory.com/imprint), promociona sobre todo el servidor; el [README](https://github.com/AncientiCe/palace-rs) documenta el motor gratuito. Es un proyecto distinto de MemPalace, con el que Palace se compara.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**El motor gratuito se instala con un comando; el servidor se distribuye como imagen Docker o binario.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'macOS (Apple Silicon)',
            'Cómo obtenerlo': 'Script de instalación o Homebrew, ver [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': 'Script de PowerShell del [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            'Opción': 'Linux x86_64',
            'Cómo obtenerlo': 'Script o Homebrew; glibc 2.39+ (Ubuntu 24.04+, Debian 13+)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Motor gratis. Servidor: Team 149 € al mes hasta 10 puestos, Growth 349 € hasta 30, Enterprise desde 8.000 € al año',
          },
          {
            'Opción': 'Web',
            'Cómo obtenerlo': '[palacememory.com](https://palacememory.com)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[palace-rs en GitHub](https://github.com/AncientiCe/palace-rs) (el servidor no es de código abierto)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: 'Última versión: v0.20.20, publicada el 23 de diciembre de 2026. Hace falta una terminal. Una oferta de lanzamiento fija Team en 104 € al mes los primeros 12 meses, y la prueba de 60 días con 10 puestos no pide tarjeta. Precios a 25 de diciembre de 2026.',
      },
      features: {
        id: 'how-it-works',
        title: 'Cómo funciona',
        content: ['**El texto se guarda tal cual y se busca a la vez por palabras clave y por vectores.**'],
        items: [
          '**Estructura.** La memoria se agrupa en alas (proyectos o temas), salas y cajones, con un grafo de conocimiento con fechas y diarios por agente.',
          '**Recuperación.** Cada resultado indica su archivo de origen y el desglose de la puntuación.',
          '**Embeddings.** El modelo por defecto es all-MiniLM-L6-v2 (unos 23 MB) sobre ONNX Runtime; hay modelos mayores opcionales.',
          '**Benchmark del fabricante.** El proyecto declara un 98,7 % de recall en 5 en LongMemEval S con el modelo por defecto. PromptQuorum no lo ha reproducido.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[claude-mem](/es/power-local-llm/claude-mem-review)',
            Plataformas: 'macOS, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Escribe las notas de sesión con un modelo Claude salvo que elijas otro.',
          },
          {
            App: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Plataformas: 'macOS, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Memoria autoalojada con panel web y extensión para el editor.',
          },
          {
            App: '[Letta](/es/power-local-llm/letta-review)',
            Plataformas: 'macOS, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia clave': 'Framework para crear agentes con memoria a largo plazo.',
          },
          {
            App: '[ReMynd](/es/power-local-llm/remynd-review)',
            Plataformas: 'macOS, Windows',
            Licencia: 'Propietaria',
            'Diferencia clave': 'App de escritorio propietaria que graba pantalla y llamadas para buscar después.',
          },
        ],
        note: 'Ninguna se ha probado frente a Palace; comprueba la licencia y las plataformas actuales de cada una.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es Palace Server de código abierto?',
            a: 'No. Los términos de licencia califican el servidor de propietario; solo el motor palace-rs tiene licencia MIT.',
          },
          {
            q: '¿Envía telemetría el motor gratuito?',
            a: 'Según el README, no. Los comentarios y avisos de búsquedas lentas son borradores que publicas tú si quieres.',
          },
          {
            q: '¿Puede un equipo usar el servidor sin internet?',
            a: 'El fabricante afirma que la imagen Docker incluye el modelo de embeddings y que los planes anuales pueden funcionar totalmente sin conexión; los mensuales requieren renovar la licencia en línea.',
          },
          {
            q: '¿Admite el servidor inicio de sesión SAML?',
            a: 'No. El informe de TI solo menciona OIDC y dice que las descargas tienen suma de verificación pero no firma. Describe la versión 0.6.0 del servidor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Palace encaja con quienes usan Apple Silicon, Windows o un Linux reciente, alternan entre agentes de programación y quieren una memoria local común. Descártalo en un Mac Intel o en Ubuntu 22.04. Los equipos deben sopesar el servidor propietario de pago frente al motor gratuito de un solo equipo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Palace](https://palacememory.com/pricing): descripción del servidor y planes, leída el 25 de diciembre de 2026.',
          '[README de palace-rs](https://github.com/AncientiCe/palace-rs): plataformas, instalación, privacidad.',
          '[Versión v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20): 23 de diciembre de 2026.',
          '[Informe de TI y seguridad](https://palacememory.com/it-evaluation) y [términos de licencia](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[claude-mem Análisis](/es/power-local-llm/claude-mem-review) — Escribe las notas de sesión con un modelo Claude salvo que elijas otro.',
          '[LongMemory Análisis](/es/power-local-llm/longmemory-review) — Memoria autoalojada con panel web y extensión para el editor.',
          '[Letta Análisis](/es/power-local-llm/letta-review) — Framework para crear agentes con memoria a largo plazo.',
          '[ReMynd Análisis](/es/power-local-llm/remynd-review) — App de escritorio propietaria que graba pantalla y llamadas para buscar después.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local',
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
    title: 'Análise do Palace: sem Mac Intel nem Ubuntu 22.04',
    seoTitle: 'Análise do Palace: sem Mac Intel nem Ubuntu 22.04',
    intro: 'O Palace é uma memória para agentes de código como Claude Code, Codex e Cursor, disponível como o mecanismo gratuito [palace-rs](https://github.com/AncientiCe/palace-rs), sob licença MIT, e como o produto pago para equipes [Palace Server](https://palacememory.com). Segundo o README, o mecanismo não roda em Macs Intel nem no Ubuntu 22.04. Esta análise se baseia no site do Palace, no README e na página de versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o programa.',
    metaDescription: 'Análise do Palace: o mecanismo gratuito de memória local para agentes de código não roda em Mac Intel nem no Ubuntu 22.04. Servidor desde 149 € por mês.',
    twitterDescription: 'O Palace guarda a memória de agentes de código em um arquivo SQLite local. Macs Intel e Ubuntu 22.04 não são suportados.',
    audience: 'Desenvolvedores que usam agentes de código e querem saber onde o Palace armazena a memória, em quais máquinas roda e quanto custa a versão para equipes.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Palace',
    targetKeywords: [
      'análise do Palace',
      'palace-rs',
      'preço do Palace Server',
      'memória para agentes de código',
      'servidor de memória MCP local',
      'Palace Mac Intel',
      'memória Claude Code Palace',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**O Palace dá aos agentes de código uma memória local que continua entre as sessões.** **Confira antes a sua máquina: segundo o README, Macs Intel não são suportados e o Ubuntu 22.04 não consegue executá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'O Palace roda no meu computador?',
        answer: 'O README cita Linux x86_64 com glibc 2.39 ou mais recente, macOS em Apple Silicon e Windows em x86_64 e ARM64. Macs com Intel não são suportados.',
        bullets: [
          'O Ubuntu 22.04 e anteriores não o executam, nem compilando do código-fonte.',
          'Não há binário para Linux ARM64; a compilação não foi testada.',
          'A versão v0.20.20 saiu em 23 de dezembro de 2026.',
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
        label: 'O que é o Palace?',
        anchor: 'what-is-palace',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Como funciona',
        anchor: 'how-it-works',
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
            text: 'O Palace é um armazenamento que agentes de código acessam via MCP (Model Context Protocol), para que decisões e correções passem para a próxima sessão.',
          },
          {
            type: 'plain-terms',
            text: 'Seu agente grava anotações em um arquivo no seu computador e as consulta depois, em vez de pedir que você explique o projeto de novo.',
          },
        ],
        items: [
          'Mecanismo gratuito: palace-rs, licença MIT, um binário e um arquivo SQLite, embeddings calculados na sua CPU.',
          'Lembrança automática: hooks instalados levam a memória relevante às sessões do agente.',
          'Produto para equipes: o Palace Server é proprietário, auto-hospedado e pago.',
          'Manutenção: última versão em 23 de dezembro de 2026, portanto sem aviso de projeto parado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sem testes práticos: tudo o que se afirma vem da documentação do fabricante e é atribuído a ele.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Mudanças nas configurações dos agentes:** por padrão, `palace install` configura todos os clientes suportados (alguns só se a pasta de configuração existir): ajustes MCP, uma regra e, quando o cliente permite, hooks. Segundo o README, `--dry-run` mostra antes e `palace uninstall` desfaz.',
          '**O que é armazenado:** o Palace guarda na íntegra tudo o que você indexar. O README orienta excluir segredos com `.gitignore` antes de indexar um repositório.',
          '**O que sai da máquina:** o README cita um único download do modelo no Hugging Face e, no modo remoto, o seu próprio servidor. O contexto recuperado ainda vai para o provedor do modelo do seu agente, como registra a [página de segurança](https://palacememory.com/security).',
          '**Quando a licença de equipe vence:** segundo o dossiê de TI, o servidor segue funcionando por um período de carência de 14 dias por padrão e depois deixa de oferecer as ferramentas de memória.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'O que é o Palace?',
        content: [
          '**O Palace é um mecanismo de memória de código aberto escrito em Rust, mais um servidor comercial construído sobre ele.** A versão gratuita mantém em uma máquina uma memória compartilhada por vários agentes. O servidor acrescenta uma memória de equipe no seu próprio banco PostgreSQL com a extensão pgvector.',
          'O site do operador, sediado em Munique segundo o [impressum](https://palacememory.com/imprint), divulga principalmente o servidor; o [README](https://github.com/AncientiCe/palace-rs) documenta o mecanismo gratuito. É um projeto diferente do MemPalace, com o qual o Palace se compara.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O mecanismo gratuito é instalado com um comando; o servidor vem como imagem Docker ou binário.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'macOS (Apple Silicon)',
            'Como obter': 'Script de instalação ou Homebrew, veja o [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            'Opção': 'Windows',
            'Como obter': 'Script PowerShell do [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            'Opção': 'Linux x86_64',
            'Como obter': 'Script ou Homebrew; glibc 2.39+ (Ubuntu 24.04+, Debian 13+)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Mecanismo grátis. Servidor: Team 149 € por mês até 10 lugares, Growth 349 € até 30, Enterprise a partir de 8.000 € por ano',
          },
          {
            'Opção': 'Site',
            'Como obter': '[palacememory.com](https://palacememory.com)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[palace-rs no GitHub](https://github.com/AncientiCe/palace-rs) (o servidor não é de código aberto)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: 'Versão mais recente: v0.20.20, de 23 de dezembro de 2026. É preciso usar o terminal. Uma oferta de lançamento traz o Team por 104 € por mês nos primeiros 12 meses, e o teste de 60 dias com 10 lugares não pede cartão. Preços em 25 de dezembro de 2026.',
      },
      features: {
        id: 'how-it-works',
        title: 'Como funciona',
        content: [
          '**O texto é guardado como foi escrito e pesquisado por palavras-chave e vetores ao mesmo tempo.**',
        ],
        items: [
          '**Estrutura.** A memória é dividida em alas (projetos ou temas), salas e gavetas, com um grafo de conhecimento datado e diários por agente.',
          '**Recuperação.** Cada resultado informa o arquivo de origem e a composição da pontuação.',
          '**Embeddings.** O modelo padrão é o all-MiniLM-L6-v2 (cerca de 23 MB) no ONNX Runtime; há modelos maiores opcionais.',
          '**Benchmark do fabricante.** O projeto informa 98,7% de recall em 5 no LongMemEval S com o modelo padrão. A PromptQuorum não reproduziu o resultado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Licença', 'Principal diferença'],
        rows: [
          {
            App: '[claude-mem](/pt/power-local-llm/claude-mem-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Grava notas de sessão com um modelo Claude, a menos que você escolha outro.',
          },
          {
            App: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Memória auto-hospedada com painel web e extensão de editor.',
          },
          {
            App: '[Letta](/pt/power-local-llm/letta-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Framework para criar agentes com memória de longo prazo.',
          },
          {
            App: '[ReMynd](/pt/power-local-llm/remynd-review)',
            Plataformas: 'macOS, Windows',
            'Licença': 'Proprietária',
            'Principal diferença': 'App de desktop proprietário que grava tela e chamadas para pesquisa posterior.',
          },
        ],
        note: 'Nenhum foi testado contra o Palace; confira a licença e as plataformas atuais de cada um.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Palace Server é de código aberto?',
            a: 'Não. Os termos de licença chamam o servidor de proprietário; apenas o mecanismo palace-rs está sob licença MIT.',
          },
          {
            q: 'O mecanismo gratuito envia telemetria?',
            a: 'Segundo o README, não. Os comentários e relatos de buscas lentas são rascunhos que você mesmo publica, se quiser.',
          },
          {
            q: 'Uma equipe pode usar o servidor sem internet?',
            a: 'O fabricante diz que a imagem Docker inclui o modelo de embeddings e que planos anuais podem funcionar totalmente offline; os mensais exigem renovar a licença online.',
          },
          {
            q: 'O servidor aceita login SAML?',
            a: 'Não. O dossiê de TI cita apenas OIDC e informa que os downloads têm checksum, mas não são assinados. Ele descreve a versão 0.6.0 do servidor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Palace serve a quem usa Apple Silicon, Windows ou um Linux recente, alterna entre agentes de código e quer uma única memória local. Descarte-o em Mac Intel ou Ubuntu 22.04. Equipes devem pesar o servidor proprietário pago contra o mecanismo gratuito de uma só máquina.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Palace](https://palacememory.com/pricing): descrição do servidor e planos, lido em 25 de dezembro de 2026.',
          '[README do palace-rs](https://github.com/AncientiCe/palace-rs): plataformas, instalação, privacidade.',
          '[Versão v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20): 23 de dezembro de 2026.',
          '[Dossiê de TI e segurança](https://palacememory.com/it-evaluation) e [termos de licença](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[claude-mem Análise](/pt/power-local-llm/claude-mem-review) — Grava notas de sessão com um modelo Claude, a menos que você escolha outro.',
          '[LongMemory Análise](/pt/power-local-llm/longmemory-review) — Memória auto-hospedada com painel web e extensão de editor.',
          '[Letta Análise](/pt/power-local-llm/letta-review) — Framework para criar agentes com memória de longo prazo.',
          '[ReMynd Análise](/pt/power-local-llm/remynd-review) — App de desktop proprietário que grava tela e chamadas para pesquisa posterior.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local',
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
    title: 'Palaceレビュー：Intel MacとUbuntu 22.04は非対応',
    seoTitle: 'Palace評価：Intel MacとUbuntu 22.04非対応',
    intro: 'Palaceは、Claude Code、Codex、Cursorなどのコーディングエージェントのためのメモリツールです。MITライセンスの無料エンジン[palace-rs](https://github.com/AncientiCe/palace-rs)と、有料のチーム向け製品[Palace Server](https://palacememory.com)があります。READMEによると、無料エンジンはIntel MacとUbuntu 22.04では動作しません。本記事は2026年12月25日に読んだ公式サイト、README、リリースページに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Palaceレビュー：コーディングエージェント向けの無料ローカルメモリはIntel MacとUbuntu 22.04に非対応。チーム版サーバーは月149 €からです。',
    twitterDescription: 'Palaceはエージェントの記憶をローカルのSQLiteファイルに保存します。Intel MacとUbuntu 22.04は非対応です。',
    audience: 'コーディングエージェントを使う開発者で、Palaceの保存先、対応マシン、チーム版の料金を知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Palace レビュー',
    targetKeywords: [
      'Palace レビュー',
      'palace-rs',
      'Palace Server 料金',
      'コーディングエージェント メモリ',
      'ローカル MCP メモリサーバー',
      'Palace Intel Mac',
      'Claude Code 記憶 Palace',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palaceは、セッションをまたいで残る記憶をローカルに保存し、コーディングエージェントに与えます。** **まず対応マシンを確認してください。READMEではIntel Macは非対応で、Ubuntu 22.04では動きません。**',
    quickAnswerTop: {
      ja: {
        question: 'Palaceは自分のPCで動きますか。',
        answer: 'READMEが挙げるのは、glibc 2.39以降のLinux x86_64、Apple SiliconのmacOS、x86_64とARM64のWindowsです。Intel Macは非対応です。',
        bullets: [
          'Ubuntu 22.04以前は、ソースからビルドしても動きません。',
          'Linux ARM64用の配布バイナリはなく、ビルドは未検証です。',
          'v0.20.20は2026年12月23日に公開されました。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Palaceとは',
        anchor: 'what-is-palace',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '仕組み',
        anchor: 'how-it-works',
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
            text: 'PalaceはMCP（Model Context Protocol）経由でエージェントが使う記憶領域で、決定事項や修正内容を次のセッションに引き継ぎます。',
          },
          {
            type: 'plain-terms',
            text: 'エージェントがお使いのPC上のファイルにメモを残し、後で参照します。プロジェクトを何度も説明し直す必要が減ります。',
          },
        ],
        items: [
          '無料エンジン：palace-rs、MITライセンス、実行ファイル1つとSQLiteファイル1つ。埋め込みはCPUで計算します。',
          '自動想起：インストールされるフックが、関連する記憶をセッションに差し込みます。',
          'チーム製品：Palace Serverはプロプライエタリで、自社ホスティングの有料版です。',
          '保守状況：最新リリースは2026年12月23日のため、更新停滞の警告はありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '実機検証はしていません。記載内容はすべて開発元の文書に基づき、出典を明示しています。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**エージェント設定の変更：** `palace install`は既定で対応クライアントすべてを設定し（一部は設定フォルダがある場合のみ）、MCP設定、ルール、対応していればフックを書き込みます。READMEによると`--dry-run`で事前確認でき、`palace uninstall`で元に戻せます。',
          '**保存されるもの：** 取り込んだ内容はそのまま保存されます。READMEは、リポジトリを取り込む前に`.gitignore`で機密情報を除外するよう案内しています。',
          '**外部に送られるもの：** READMEが挙げるのは、初回のみのHugging Faceからのモデル取得と、リモートモード利用時の自社サーバーです。想起した内容はエージェントのモデル提供元に送られる点を[セキュリティページ](https://palacememory.com/security)が指摘しています。',
          '**チームライセンス失効後：** IT向け資料によると、稼働中のサーバーは既定14日の猶予期間は動き、その後は記憶ツールを提供しなくなります。',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'Palaceとは',
        content: [
          '**PalaceはRust製のオープンソース記憶エンジンと、それを基にした商用サーバーです。** 無料版は1台のPCに記憶を置き、複数のエージェントで共有します。サーバー版は、pgvector拡張を入れた自社のPostgreSQLにチーム共有の記憶を持ちます。',
          '[運営者情報](https://palacememory.com/imprint)でミュンヘン所在とされる運営者のサイトは主にサーバー版を紹介し、[README](https://github.com/AncientiCe/palace-rs)が無料エンジンを説明しています。Palaceが比較対象に挙げるMemPalaceとは別のプロジェクトです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**無料エンジンはコマンド1つで導入でき、サーバーはDockerイメージか実行ファイルで配布されます。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': 'macOS（Apple Silicon）',
            '内容': 'インストールスクリプトかHomebrew（[README](https://github.com/AncientiCe/palace-rs)参照）',
          },
          {
            '項目': 'Windows',
            '内容': '[README](https://github.com/AncientiCe/palace-rs)のPowerShellインストールスクリプト',
          },
          {
            '項目': 'Linux x86_64',
            '内容': 'スクリプトかHomebrew。glibc 2.39以降（Ubuntu 24.04以降、Debian 13以降）',
          },
          {
            '項目': '料金',
            '内容': 'エンジンは無料。サーバー：Teamは月149 €（10席まで）、Growthは349 €（30席まで）、Enterpriseは年8,000 €から',
          },
          {
            '項目': '公式サイト',
            '内容': '[palacememory.com](https://palacememory.com)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHubのpalace-rs](https://github.com/AncientiCe/palace-rs)（サーバーは非公開）',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: '最新版はv0.20.20（2026年12月23日公開）です。ターミナル操作が必要です。創業記念の価格として、Teamは最初の12か月が月104 €と案内されています。60日間・10席の試用はクレジットカード不要です。料金は2026年12月25日時点です。',
      },
      features: {
        id: 'how-it-works',
        title: '仕組み',
        content: ['**テキストは原文のまま保存し、キーワード検索とベクトル検索を併用します。**'],
        items: [
          '**構造。** 記憶はwing（プロジェクトや話題）、room、drawerに分けられ、日時付きの知識グラフとエージェントごとの日記もあります。',
          '**想起。** 検索結果には元ファイルとスコアの内訳が付きます。',
          '**埋め込み。** 既定モデルはall-MiniLM-L6-v2（約23 MB）でONNX Runtime上で動きます。より大きなモデルも選べます。',
          '**開発元の指標。** 既定モデルでLongMemEval Sのrecall@5が98.7%と公表しています。PromptQuorumは再現していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', 'ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[claude-mem](/ja/power-local-llm/claude-mem-review)',
            '対応環境': 'macOS, Windows, Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': '別のモデルを指定しない限り、Claudeモデルがセッションのメモを書きます。',
          },
          {
            'アプリ': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            '対応環境': 'macOS, Windows, Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': 'Webダッシュボードとエディタ拡張を備えた自社ホスティングの記憶ストアです。',
          },
          {
            'アプリ': '[Letta](/ja/power-local-llm/letta-review)',
            '対応環境': 'macOS, Windows, Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': '長期記憶を持つエージェントを作るフレームワークです。',
          },
          {
            'アプリ': '[ReMynd](/ja/power-local-llm/remynd-review)',
            '対応環境': 'macOS, Windows',
            'ライセンス': 'プロプライエタリ',
            '主な違い': '画面と通話を記録して後で検索する、非公開ソースのデスクトップアプリです。',
          },
        ],
        note: 'いずれもPalaceと比較検証していません。ライセンスと対応環境は各アプリで最新情報を確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Palace Serverはオープンソースですか。',
            a: 'いいえ。ライセンス条項ではサーバーはプロプライエタリで、MITライセンスなのはpalace-rsエンジンだけです。',
          },
          {
            q: '無料エンジンはテレメトリを送りますか。',
            a: 'READMEによると送りません。フィードバックや低速検索の報告は、自分で投稿する下書きです。',
          },
          {
            q: 'インターネットなしでチーム利用できますか。',
            a: '開発元は、Dockerイメージに埋め込みモデルが含まれ、年払いは完全オフラインで動かせると説明しています。月払いはオンラインでのライセンス更新が必要です。',
          },
          {
            q: 'サーバーはSAMLサインインに対応しますか。',
            a: '対応していません。IT向け資料はOIDCのみと記し、配布ファイルはチェックサム付きでも署名はないとしています。同資料はサーバー0.6.0版の説明です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Apple Silicon、Windows、新しいLinuxで複数のコーディングエージェントを使い分け、共通のローカル記憶がほしい開発者に向いています。Intel MacやUbuntu 22.04では使えません。チームは、有料の非公開サーバーと1台用の無料エンジンを比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Palace公式サイト](https://palacememory.com/pricing)：サーバーの説明とプラン（2026年12月25日閲覧）。',
          '[palace-rsのREADME](https://github.com/AncientiCe/palace-rs)：対応環境、導入、プライバシー。',
          '[リリースv0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20)：2026年12月23日。',
          '[IT・セキュリティ資料](https://palacememory.com/it-evaluation)と[ライセンス条項](https://palacememory.com/terms)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[claude-mem レビュー](/ja/power-local-llm/claude-mem-review)：別のモデルを指定しない限り、Claudeモデルがセッションのメモを書きます。',
          '[LongMemory レビュー](/ja/power-local-llm/longmemory-review)：Webダッシュボードとエディタ拡張を備えた自社ホスティングの記憶ストアです。',
          '[Letta レビュー](/ja/power-local-llm/letta-review)：長期記憶を持つエージェントを作るフレームワークです。',
          '[ReMynd レビュー](/ja/power-local-llm/remynd-review)：画面と通話を記録して後で検索する、非公開ソースのデスクトップアプリです。',
          '[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ',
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
    title: 'Palace 评测：不支持 Intel Mac 和 Ubuntu 22.04',
    seoTitle: 'Palace：不支持Intel Mac和Ubuntu 22.04',
    intro: 'Palace 是面向 Claude Code、Codex、Cursor 等编程智能体的记忆工具，分为 MIT 许可的免费引擎 [palace-rs](https://github.com/AncientiCe/palace-rs) 和付费团队产品 [Palace Server](https://palacememory.com)。README 称免费引擎无法在 Intel Mac 和 Ubuntu 22.04 上运行。本文依据 2026年12月25日查阅的官网、README 和发布页面撰写；PromptQuorum 未安装也未测试。',
    metaDescription: 'Palace 评测：面向编程智能体的免费本地记忆引擎不支持 Intel Mac 和 Ubuntu 22.04。团队版服务器每月 149 € 起，安装前请先核对系统要求。',
    twitterDescription: 'Palace 把编程智能体的记忆存进本地 SQLite 文件。不支持 Intel Mac 和 Ubuntu 22.04。',
    audience: '使用编程智能体、想了解 Palace 数据存放位置、支持哪些机器以及团队版价格的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Palace 评测',
    targetKeywords: [
      'Palace 评测',
      'palace-rs',
      'Palace Server 价格',
      '编程智能体记忆',
      '本地 MCP 记忆服务器',
      'Palace Intel Mac',
      'Claude Code 记忆 Palace',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palace 为编程智能体提供跨会话保留、存储在本地的记忆。** **请先确认机器：README 称不支持 Intel Mac，Ubuntu 22.04 也无法运行。**',
    quickAnswerTop: {
      zh: {
        question: 'Palace 能在我的电脑上运行吗？',
        answer: 'README 列出的环境是 glibc 2.39 及以上的 Linux x86_64、Apple Silicon 上的 macOS，以及 x86_64 和 ARM64 的 Windows。不支持 Intel Mac。',
        bullets: ['Ubuntu 22.04 及更早版本即使从源码编译也无法运行。', 'Linux ARM64 没有发布二进制文件，源码编译未经测试。', 'v0.20.20 于 2026年12月23日发布。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'Palace 是什么',
        anchor: 'what-is-palace',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '工作原理',
        anchor: 'how-it-works',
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
            text: 'Palace 是编程智能体通过 MCP（Model Context Protocol）访问的记忆库，让决定和修复方案延续到下一次会话。',
          },
          {
            type: 'plain-terms',
            text: '智能体把笔记存进你电脑上的文件，之后自行查阅，不必让你反复介绍项目。',
          },
        ],
        items: [
          '免费引擎：palace-rs，MIT 许可，一个可执行文件加一个 SQLite 文件，嵌入向量在 CPU 上计算。',
          '自动回忆：安装的钩子会把相关记忆注入智能体会话。',
          '团队产品：Palace Server 为专有软件，需自行部署并付费。',
          '维护状态：最新版本发布于 2026年12月23日，因此没有停更提示。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未做实机测试：本文内容均来自开发方文档，并注明出处。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**会改动智能体设置：** `palace install` 默认配置所有支持的客户端（部分仅在其配置文件夹存在时），写入 MCP 设置、规则，以及客户端支持时的钩子。README 称可用 `--dry-run` 预览，用 `palace uninstall` 撤销。',
          '**会保存什么：** 导入的内容按原文保存。README 要求在导入代码仓库前用 `.gitignore` 排除密钥等敏感信息。',
          '**会外传什么：** README 只列出首次从 Hugging Face 下载模型，以及远程模式下连接你自己的服务器。被召回的内容仍会发送给智能体所用模型的提供方，[安全页面](https://palacememory.com/security)对此有说明。',
          '**团队许可到期后：** IT 评估文档称，运行中的服务器在默认 14 天宽限期内继续工作，之后停止提供记忆工具。',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'Palace 是什么',
        content: [
          '**Palace 由一个用 Rust 编写的开源记忆引擎，以及基于它的商业服务器组成。** 免费版在单台机器上保存记忆，多个智能体可共用。服务器版把团队共享记忆存放在你自己的 PostgreSQL（含 pgvector 扩展）中。',
          '根据[法律声明页](https://palacememory.com/imprint)，运营者位于慕尼黑；官网主要介绍服务器版，[README](https://github.com/AncientiCe/palace-rs) 说明免费引擎。Palace 与它自行对比的 MemPalace 是不同项目。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**免费引擎一条命令即可安装；服务器以 Docker 镜像或二进制文件提供。**'],
        columns: ['项目', '说明'],
        rows: [
          {
            '项目': 'macOS（Apple Silicon）',
            '说明': '安装脚本或 Homebrew，见 [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            '项目': 'Windows',
            '说明': '[README](https://github.com/AncientiCe/palace-rs) 中的 PowerShell 安装脚本',
          },
          {
            '项目': 'Linux x86_64',
            '说明': '脚本或 Homebrew；需 glibc 2.39+（Ubuntu 24.04+、Debian 13+）',
          },
          {
            '项目': '价格',
            '说明': '引擎免费。服务器：Team 每月 149 €（最多 10 席），Growth 349 €（最多 30 席），Enterprise 每年 8,000 € 起',
          },
          {
            '项目': '官网',
            '说明': '[palacememory.com](https://palacememory.com)',
          },
          {
            '项目': '源代码',
            '说明': '[GitHub 上的 palace-rs](https://github.com/AncientiCe/palace-rs)（服务器不开源）',
          },
          {
            '项目': '隐私政策',
            '说明': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: '最新版本为 v0.20.20，发布于 2026年12月23日。需要使用终端。创始优惠显示 Team 前 12 个月每月 104 €；60 天、10 席的试用无需信用卡。价格为 2026年12月25日所见。',
      },
      features: {
        id: 'how-it-works',
        title: '工作原理',
        content: ['**文本按原文保存，关键词检索与向量检索结合使用。**'],
        items: [
          '**结构。** 记忆按 wing（项目或主题）、room、drawer 分层，另有带时间戳的知识图谱和各智能体的日记。',
          '**召回。** 每条结果附带来源文件和评分明细。',
          '**嵌入模型。** 默认是 all-MiniLM-L6-v2（约 23 MB），通过 ONNX Runtime 运行，也可选更大的模型。',
          '**开发方数据。** 项目称默认模型在 LongMemEval S 上的 recall@5 为 98.7%。PromptQuorum 未做复现。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '许可证', '主要区别'],
        rows: [
          {
            '应用': '[claude-mem](/zh/power-local-llm/claude-mem-review)',
            '平台': 'macOS, Windows, Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '除非另行指定，由 Claude 模型撰写会话笔记。',
          },
          {
            '应用': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '平台': 'macOS, Windows, Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '自托管记忆库，带网页控制台和编辑器扩展。',
          },
          {
            '应用': '[Letta](/zh/power-local-llm/letta-review)',
            '平台': 'macOS, Windows, Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '用于构建具备长期记忆的智能体框架。',
          },
          {
            '应用': '[ReMynd](/zh/power-local-llm/remynd-review)',
            '平台': 'macOS, Windows',
            '许可证': '专有',
            '主要区别': '闭源桌面应用，记录屏幕和通话以便日后检索。',
          },
        ],
        note: '以上应用均未与 Palace 做过对比测试，请自行核对各自当前的许可证和支持平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Palace Server 开源吗？',
            a: '不开源。许可条款称服务器为专有软件，只有 palace-rs 引擎采用 MIT 许可。',
          },
          {
            q: '免费引擎会发送遥测数据吗？',
            a: 'README 称不会。反馈和慢查询报告只是草稿，由你决定是否发布。',
          },
          {
            q: '团队能在断网环境使用服务器吗？',
            a: '开发方称 Docker 镜像内含嵌入模型，年付方案可完全离线运行；月付方案需要在线续期许可证。',
          },
          {
            q: '服务器支持 SAML 登录吗？',
            a: '不支持。IT 评估文档只列出 OIDC 单点登录，并称下载文件有校验和但未签名。该文档描述的是服务器 0.6.0 版。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你使用 Apple Silicon、Windows 或较新的 Linux，在多个编程智能体之间切换并希望共用本地记忆，Palace 值得考虑。Intel Mac 或 Ubuntu 22.04 用户无法使用。团队应权衡付费专有服务器与免费单机引擎。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Palace 官网](https://palacememory.com/pricing)：服务器介绍与方案，2026年12月25日查阅。',
          '[palace-rs README](https://github.com/AncientiCe/palace-rs)：平台、安装、隐私。',
          '[v0.20.20 版本页](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20)：2026年12月23日。',
          '[IT 与安全评估文档](https://palacememory.com/it-evaluation)和[许可条款](https://palacememory.com/terms)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[claude-mem 评测](/zh/power-local-llm/claude-mem-review)：除非另行指定，由 Claude 模型撰写会话笔记。',
          '[LongMemory 评测](/zh/power-local-llm/longmemory-review)：自托管记忆库，带网页控制台和编辑器扩展。',
          '[Letta 评测](/zh/power-local-llm/letta-review)：用于构建具备长期记忆的智能体框架。',
          '[ReMynd 评测](/zh/power-local-llm/remynd-review)：闭源桌面应用，记录屏幕和通话以便日后检索。',
          '[本地 AI 应用目录](/zh/directory)：本地 AI 工具完整目录',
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
    title: 'مراجعة Palace: لا يدعم Mac بمعالج Intel ولا Ubuntu 22.04',
    seoTitle: 'مراجعة Palace: لا دعم لأجهزة Intel Mac وUbuntu 22.04',
    intro: 'Palace ذاكرة لوكلاء البرمجة مثل Claude Code وCodex وCursor، ويتوفر بوصفه المحرك المجاني [palace-rs](https://github.com/AncientiCe/palace-rs) برخصة MIT، ومنتجًا مدفوعًا للفرق باسم [Palace Server](https://palacememory.com). يذكر ملف README أن المحرك لا يعمل على أجهزة Mac بمعالج Intel ولا على Ubuntu 22.04. تستند هذه المراجعة إلى موقع Palace وملف README وصفحة الإصدارات كما قُرئت في 25 ديسمبر 2026، ولم يثبّته PromptQuorum ولم يختبره.',
    metaDescription: 'مراجعة Palace: محرك الذاكرة المحلي المجاني لوكلاء البرمجة لا يعمل على Mac بمعالج Intel ولا على Ubuntu 22.04. خادم الفرق يبدأ من 149 € شهريًا.',
    twitterDescription: 'يحفظ Palace ذاكرة وكلاء البرمجة في ملف SQLite محلي. لا يدعم أجهزة Intel Mac ولا Ubuntu 22.04.',
    audience: 'مطورون يستخدمون وكلاء البرمجة ويريدون معرفة مكان تخزين Palace للذاكرة والأجهزة التي يعمل عليها وتكلفة نسخة الفرق.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Palace',
    targetKeywords: [
      'مراجعة Palace',
      'palace-rs',
      'أسعار Palace Server',
      'ذاكرة وكلاء البرمجة',
      'خادم ذاكرة MCP محلي',
      'Palace على Intel Mac',
      'ذاكرة Claude Code',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**يمنح Palace وكلاء البرمجة ذاكرة محلية تبقى بين الجلسات.** **تحقق من جهازك أولًا: يذكر README أن أجهزة Mac بمعالج Intel غير مدعومة وأن Ubuntu 22.04 لا يستطيع تشغيله.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Palace على حاسوبي؟',
        answer: 'يذكر README نظام Linux x86_64 بإصدار glibc 2.39 أو أحدث، وmacOS على Apple Silicon، وWindows على x86_64 وARM64. أجهزة Intel Mac غير مدعومة.',
        bullets: [
          'لا يعمل على Ubuntu 22.04 وما قبله حتى عند بنائه من المصدر.',
          'لا يوجد ملف تنفيذي جاهز لنظام Linux ARM64، والبناء من المصدر غير مختبر.',
          'صدر الإصدار v0.20.20 في 23 ديسمبر 2026.',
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
        label: 'ما هو Palace؟',
        anchor: 'what-is-palace',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'كيف يعمل',
        anchor: 'how-it-works',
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
            text: 'Palace مخزن ذاكرة يصل إليه وكلاء البرمجة عبر MCP (Model Context Protocol)، فتنتقل القرارات والإصلاحات إلى الجلسة التالية.',
          },
          {
            type: 'plain-terms',
            text: 'يحفظ الوكيل ملاحظاته في ملف على حاسوبك ويرجع إليها لاحقًا بدل أن يطلب منك شرح المشروع من جديد.',
          },
        ],
        items: [
          'المحرك المجاني: palace-rs برخصة MIT، ملف تنفيذي واحد وملف SQLite واحد، وتُحسب التضمينات على المعالج.',
          'استرجاع تلقائي: تضيف الخطافات المثبّتة الذكريات المناسبة إلى جلسات الوكيل.',
          'منتج الفرق: Palace Server مملوك المصدر ويُستضاف ذاتيًا ومدفوع.',
          'الصيانة: آخر إصدار في 23 ديسمبر 2026، لذا لا ينطبق تحذير المشاريع المتوقفة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نجرّبه عمليًا: كل ما ورد هنا من وثائق المطوّر ومنسوب إليه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**تغيير إعدادات الوكلاء:** يهيّئ `palace install` افتراضيًا جميع العملاء المدعومين (بعضهم فقط عند وجود مجلد إعداداته)، فيكتب إعدادات MCP وقاعدة، وخطافات حيث يسمح العميل. يذكر README أن `--dry-run` يعرض التغييرات مسبقًا وأن `palace uninstall` يتراجع عنها.',
          '**ما يُخزَّن:** يحتفظ Palace بكل ما تفهرسه كما هو. يوصي README باستبعاد الأسرار عبر `.gitignore` قبل فهرسة أي مستودع.',
          '**ما يغادر الجهاز:** يذكر README تنزيلًا واحدًا للنموذج من Hugging Face، وخادمك الخاص في الوضع البعيد. ومع ذلك يُرسَل السياق المسترجَع إلى مزوّد نموذج وكيلك كما تشير [صفحة الأمان](https://palacememory.com/security).',
          '**بعد انتهاء رخصة الفريق:** يذكر ملف تقنية المعلومات أن الخادم يستمر خلال مهلة افتراضية مدتها 14 يومًا ثم يتوقف عن تقديم أدوات الذاكرة.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'ما هو Palace؟',
        content: [
          '**Palace محرك ذاكرة مفتوح المصدر مكتوب بلغة Rust، مع خادم تجاري مبني عليه.** تحتفظ النسخة المجانية بذاكرة على جهاز واحد تتشاركها عدة وكلاء. ويضيف الخادم ذاكرة مشتركة للفريق في قاعدة PostgreSQL الخاصة به مع إضافة pgvector.',
          'يركّز موقع المشغّل، ومقره ميونخ بحسب [صفحة البيانات القانونية](https://palacememory.com/imprint)، على الخادم، بينما يوثّق [README](https://github.com/AncientiCe/palace-rs) المحرك المجاني. وهو مشروع مختلف عن MemPalace الذي يقارن Palace نفسه به.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: ['**يُثبَّت المحرك المجاني بأمر واحد، ويتوفر الخادم كصورة Docker أو ملف تنفيذي.**'],
        columns: ['البند', 'التفاصيل'],
        rows: [
          {
            'البند': 'macOS (Apple Silicon)',
            'التفاصيل': 'سكربت التثبيت أو Homebrew، انظر [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            'البند': 'Windows',
            'التفاصيل': 'سكربت PowerShell من [README](https://github.com/AncientiCe/palace-rs)',
          },
          {
            'البند': 'Linux x86_64',
            'التفاصيل': 'سكربت أو Homebrew، ويتطلب glibc 2.39 أو أحدث (Ubuntu 24.04+ وDebian 13+)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'المحرك مجاني. الخادم: Team بسعر 149 € شهريًا حتى 10 مقاعد، وGrowth بسعر 349 € حتى 30، وEnterprise من 8,000 € سنويًا',
          },
          {
            'البند': 'الموقع',
            'التفاصيل': '[palacememory.com](https://palacememory.com)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[palace-rs على GitHub](https://github.com/AncientiCe/palace-rs) (الخادم غير مفتوح المصدر)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: 'أحدث إصدار: v0.20.20 بتاريخ 23 ديسمبر 2026. يلزم استخدام الطرفية. يعرض عرض التأسيس خطة Team بسعر 104 € شهريًا لأول 12 شهرًا، وتجربة 60 يومًا بعشرة مقاعد لا تتطلب بطاقة ائتمان. الأسعار كما ظهرت في 25 ديسمبر 2026.',
      },
      features: {
        id: 'how-it-works',
        title: 'كيف يعمل',
        content: ['**يُحفظ النص كما كُتب ويُبحث فيه بالكلمات المفتاحية والمتجهات معًا.**'],
        items: [
          '**البنية.** تُنظَّم الذاكرة في أجنحة (مشاريع أو موضوعات) وغرف وأدراج، مع رسم معرفي مؤرّخ ويوميات لكل وكيل.',
          '**الاسترجاع.** تحمل كل نتيجة ملف مصدرها وتفصيل درجتها.',
          '**التضمينات.** النموذج الافتراضي all-MiniLM-L6-v2 (نحو 23 MB) عبر ONNX Runtime، وتتوفر نماذج أكبر اختيارية.',
          '**قياس المطوّر.** يعلن المشروع استرجاعًا عند 5 بنسبة 98.7% على LongMemEval S بالنموذج الافتراضي، ولم يُعِد PromptQuorum القياس.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[claude-mem](/ar/power-local-llm/claude-mem-review)',
            'المنصات': 'macOS, Windows, Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الرئيسي': 'يكتب ملاحظات الجلسة بنموذج Claude ما لم تختر غيره.',
          },
          {
            'التطبيق': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'المنصات': 'macOS, Windows, Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الرئيسي': 'مخزن ذاكرة مستضاف ذاتيًا مع لوحة ويب وإضافة للمحرر.',
          },
          {
            'التطبيق': '[Letta](/ar/power-local-llm/letta-review)',
            'المنصات': 'macOS, Windows, Linux',
            'الترخيص': 'Apache-2.0',
            'الفرق الرئيسي': 'إطار عمل لبناء وكلاء بذاكرة طويلة الأمد.',
          },
          {
            'التطبيق': '[ReMynd](/ar/power-local-llm/remynd-review)',
            'المنصات': 'macOS, Windows',
            'الترخيص': 'مملوك المصدر',
            'الفرق الرئيسي': 'تطبيق سطح مكتب مغلق المصدر يسجّل الشاشة والمكالمات للبحث لاحقًا.',
          },
        ],
        note: 'لم يُختبر أي منها مقابل Palace؛ تحقق من الرخصة والمنصات الحالية لكل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Palace Server مفتوح المصدر؟',
            a: 'لا. تصف شروط الترخيص الخادم بأنه مملوك المصدر، ومحرك palace-rs وحده برخصة MIT.',
          },
          {
            q: 'هل يرسل المحرك المجاني بيانات قياس عن بُعد؟',
            a: 'يذكر README أنه لا يرسل. الملاحظات وتقارير البحث البطيء مسودات تنشرها أنت إن شئت.',
          },
          {
            q: 'هل يمكن للفريق تشغيل الخادم دون إنترنت؟',
            a: 'يقول المطوّر إن صورة Docker تتضمن نموذج التضمين وإن الخطط السنوية يمكنها العمل دون اتصال تمامًا، أما الشهرية فتحتاج إلى تجديد الرخصة عبر الإنترنت.',
          },
          {
            q: 'هل يدعم الخادم تسجيل الدخول عبر SAML؟',
            a: 'لا. يذكر ملف تقنية المعلومات OIDC فقط، وأن التنزيلات لها مجاميع تحقق لكنها غير موقّعة. ويصف الملف الإصدار 0.6.0 من الخادم.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Palace من يستخدمون Apple Silicon أو Windows أو إصدار Linux حديثًا ويتنقلون بين وكلاء البرمجة ويريدون ذاكرة محلية مشتركة. ولا يصلح على Mac بمعالج Intel أو Ubuntu 22.04. وعلى الفرق الموازنة بين الخادم المدفوع المغلق والمحرك المجاني لجهاز واحد.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Palace](https://palacememory.com/pricing): وصف الخادم والخطط، قُرئ في 25 ديسمبر 2026.',
          '[ملف README لمشروع palace-rs](https://github.com/AncientiCe/palace-rs): المنصات والتثبيت والخصوصية.',
          '[الإصدار v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20): 23 ديسمبر 2026.',
          '[ملف تقنية المعلومات والأمان](https://palacememory.com/it-evaluation) و[شروط الترخيص](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[claude-mem مراجعة](/ar/power-local-llm/claude-mem-review) — يكتب ملاحظات الجلسة بنموذج Claude ما لم تختر غيره.',
          '[LongMemory مراجعة](/ar/power-local-llm/longmemory-review) — مخزن ذاكرة مستضاف ذاتيًا مع لوحة ويب وإضافة للمحرر.',
          '[Letta مراجعة](/ar/power-local-llm/letta-review) — إطار عمل لبناء وكلاء بذاكرة طويلة الأمد.',
          '[ReMynd مراجعة](/ar/power-local-llm/remynd-review) — تطبيق سطح مكتب مغلق المصدر يسجّل الشاشة والمكالمات للبحث لاحقًا.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي',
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
    title: 'Palace 리뷰: Intel Mac과 Ubuntu 22.04는 미지원',
    seoTitle: 'Palace 리뷰: Intel Mac·Ubuntu 22.04 미지원',
    intro: 'Palace는 Claude Code, Codex, Cursor 같은 코딩 에이전트를 위한 메모리 도구로, MIT 라이선스의 무료 엔진 [palace-rs](https://github.com/AncientiCe/palace-rs)와 유료 팀 제품 [Palace Server](https://palacememory.com)가 있습니다. README에 따르면 무료 엔진은 Intel Mac과 Ubuntu 22.04에서 실행되지 않습니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, README, 릴리스 페이지를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Palace 리뷰: 코딩 에이전트용 무료 로컬 메모리 엔진은 Intel Mac과 Ubuntu 22.04를 지원하지 않습니다. 팀 서버는 월 149 €부터입니다.',
    twitterDescription: 'Palace는 코딩 에이전트의 기억을 로컬 SQLite 파일에 저장합니다. Intel Mac과 Ubuntu 22.04는 지원하지 않습니다.',
    audience: '코딩 에이전트를 쓰며 Palace의 저장 위치, 지원 기기, 팀 버전 가격을 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Palace 리뷰',
    targetKeywords: [
      'Palace 리뷰',
      'palace-rs',
      'Palace Server 가격',
      '코딩 에이전트 메모리',
      '로컬 MCP 메모리 서버',
      'Palace Intel Mac',
      'Claude Code 기억 Palace',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon'],
    leadAnswerBlock: '**Palace는 세션이 바뀌어도 남는 기억을 로컬에 저장해 코딩 에이전트에 제공합니다.** **먼저 기기를 확인하십시오. README에 따르면 Intel Mac은 지원하지 않으며 Ubuntu 22.04에서는 실행할 수 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: '제 컴퓨터에서 Palace가 실행됩니까?',
        answer: 'README는 glibc 2.39 이상의 Linux x86_64, Apple Silicon macOS, x86_64와 ARM64 Windows를 제시합니다. Intel Mac은 지원하지 않습니다.',
        bullets: [
          'Ubuntu 22.04 이하는 소스에서 빌드해도 실행되지 않습니다.',
          'Linux ARM64용 배포 바이너리는 없고 빌드는 검증되지 않았습니다.',
          'v0.20.20은 2026년 12월 23일에 공개되었습니다.',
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
        label: 'Palace란',
        anchor: 'what-is-palace',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '작동 방식',
        anchor: 'how-it-works',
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
            text: 'Palace는 코딩 에이전트가 MCP(Model Context Protocol)로 접근하는 기억 저장소로, 결정과 수정 내용을 다음 세션으로 이어 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '에이전트가 컴퓨터의 파일에 메모를 남기고 나중에 찾아보므로, 프로젝트를 다시 설명하는 일이 줄어듭니다.',
          },
        ],
        items: [
          '무료 엔진: palace-rs, MIT 라이선스, 실행 파일 하나와 SQLite 파일 하나, 임베딩은 CPU에서 계산합니다.',
          '자동 회상: 설치되는 훅이 관련 기억을 에이전트 세션에 넣어 줍니다.',
          '팀 제품: Palace Server는 비공개 소스의 자체 호스팅 유료 제품입니다.',
          '유지보수: 최신 릴리스가 2026년 12월 23일이므로 방치 경고는 해당하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '직접 사용해 보지 않았습니다. 모든 내용은 개발사 문서에 근거하며 출처를 밝혔습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**에이전트 설정 변경:** `palace install`은 기본적으로 지원하는 모든 클라이언트를 설정하며(일부는 설정 폴더가 있을 때만) MCP 설정과 규칙, 그리고 클라이언트가 허용하면 훅을 기록합니다. README에 따르면 `--dry-run`으로 미리 보고 `palace uninstall`로 되돌릴 수 있습니다.',
          '**저장되는 내용:** 수집한 내용은 원문 그대로 보관됩니다. README는 저장소를 수집하기 전에 `.gitignore`로 비밀 정보를 제외하라고 안내합니다.',
          '**외부로 나가는 것:** README가 밝힌 것은 Hugging Face에서의 최초 1회 모델 다운로드와 원격 모드의 자체 서버입니다. 다만 회상된 맥락은 에이전트의 모델 제공업체로 전달된다고 [보안 페이지](https://palacememory.com/security)가 설명합니다.',
          '**팀 라이선스 만료 후:** IT 검토 문서에 따르면 실행 중인 서버는 기본 14일의 유예 기간 동안 동작한 뒤 메모리 도구 제공을 중단합니다.',
        ],
      },
      overview: {
        id: 'what-is-palace',
        title: 'Palace란',
        content: [
          '**Palace는 Rust로 작성한 오픈 소스 메모리 엔진과 이를 기반으로 한 상용 서버로 구성됩니다.** 무료 버전은 한 컴퓨터에 기억을 두고 여러 에이전트가 함께 씁니다. 서버는 pgvector 확장을 사용하는 자체 PostgreSQL에 팀 공유 기억을 저장합니다.',
          '[사업자 정보](https://palacememory.com/imprint)에 뮌헨 소재로 표기된 운영자의 사이트는 주로 서버를 소개하고, [README](https://github.com/AncientiCe/palace-rs)는 무료 엔진을 설명합니다. Palace가 비교 대상으로 삼는 MemPalace와는 다른 프로젝트입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**무료 엔진은 명령 한 줄로 설치하며, 서버는 Docker 이미지나 바이너리로 제공됩니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': 'macOS (Apple Silicon)',
            '내용': '설치 스크립트 또는 Homebrew, [README](https://github.com/AncientiCe/palace-rs) 참고',
          },
          {
            '항목': 'Windows',
            '내용': '[README](https://github.com/AncientiCe/palace-rs)의 PowerShell 설치 스크립트',
          },
          {
            '항목': 'Linux x86_64',
            '내용': '스크립트 또는 Homebrew, glibc 2.39 이상 (Ubuntu 24.04+, Debian 13+)',
          },
          {
            '항목': '가격',
            '내용': '엔진 무료. 서버: Team 월 149 €(10석까지), Growth 349 €(30석까지), Enterprise 연 8,000 €부터',
          },
          {
            '항목': '공식 사이트',
            '내용': '[palacememory.com](https://palacememory.com)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub의 palace-rs](https://github.com/AncientiCe/palace-rs) (서버는 비공개)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[palacememory.com/privacy](https://palacememory.com/privacy)',
          },
        ],
        note: '최신 버전은 2026년 12월 23일에 공개된 v0.20.20입니다. 터미널이 필요합니다. 창립 할인으로 Team은 첫 12개월 동안 월 104 €로 안내되며, 10석 60일 체험에는 신용카드가 필요 없습니다. 2026년 12월 25일 기준 가격입니다.',
      },
      features: {
        id: 'how-it-works',
        title: '작동 방식',
        content: ['**텍스트는 원문 그대로 저장하고 키워드 검색과 벡터 검색을 함께 사용합니다.**'],
        items: [
          '**구조.** 기억은 wing(프로젝트나 주제), room, drawer로 나뉘며 시간 정보가 있는 지식 그래프와 에이전트별 일지가 있습니다.',
          '**회상.** 검색 결과마다 원본 파일과 점수 내역이 붙습니다.',
          '**임베딩.** 기본 모델은 ONNX Runtime에서 동작하는 all-MiniLM-L6-v2(약 23 MB)이며 더 큰 모델도 선택할 수 있습니다.',
          '**개발사 벤치마크.** 기본 모델로 LongMemEval S의 recall@5가 98.7%라고 밝힙니다. PromptQuorum은 재현하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[claude-mem](/ko/power-local-llm/claude-mem-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '주요 차이': '다른 모델을 고르지 않으면 Claude 모델이 세션 메모를 작성합니다.',
          },
          {
            '앱': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '주요 차이': '웹 대시보드와 편집기 확장을 갖춘 자체 호스팅 기억 저장소입니다.',
          },
          {
            '앱': '[Letta](/ko/power-local-llm/letta-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '주요 차이': '장기 기억을 가진 에이전트를 만드는 프레임워크입니다.',
          },
          {
            '앱': '[ReMynd](/ko/power-local-llm/remynd-review)',
            '플랫폼': 'macOS, Windows',
            '라이선스': '비공개',
            '주요 차이': '화면과 통화를 기록해 나중에 검색하는 비공개 소스 데스크톱 앱입니다.',
          },
        ],
        note: '어느 앱도 Palace와 비교 시험하지 않았습니다. 라이선스와 지원 플랫폼은 각 앱에서 최신 정보를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Palace Server는 오픈 소스입니까?',
            a: '아닙니다. 라이선스 약관은 서버를 독점 소프트웨어로 규정하며 palace-rs 엔진만 MIT 라이선스입니다.',
          },
          {
            q: '무료 엔진이 원격 측정 정보를 보냅니까?',
            a: 'README에 따르면 보내지 않습니다. 피드백과 느린 검색 보고는 사용자가 직접 게시하는 초안입니다.',
          },
          {
            q: '팀이 인터넷 없이 서버를 운영할 수 있습니까?',
            a: '개발사는 Docker 이미지에 임베딩 모델이 포함되고 연간 요금제는 완전 오프라인으로 동작할 수 있다고 설명합니다. 월간 요금제는 온라인 라이선스 갱신이 필요합니다.',
          },
          {
            q: '서버가 SAML 로그인을 지원합니까?',
            a: '지원하지 않습니다. IT 검토 문서는 OIDC만 언급하며, 다운로드 파일에 체크섬은 있으나 서명은 없다고 밝힙니다. 이 문서는 서버 0.6.0 버전을 설명합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Apple Silicon, Windows 또는 최신 Linux에서 여러 코딩 에이전트를 오가며 하나의 로컬 기억을 원하는 개발자에게 맞습니다. Intel Mac이나 Ubuntu 22.04에서는 사용할 수 없습니다. 팀은 유료 비공개 서버와 무료 단일 컴퓨터 엔진을 비교해야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Palace 공식 사이트](https://palacememory.com/pricing): 서버 설명과 요금제, 2026년 12월 25일 확인.',
          '[palace-rs README](https://github.com/AncientiCe/palace-rs): 플랫폼, 설치, 개인정보.',
          '[릴리스 v0.20.20](https://github.com/AncientiCe/palace-rs/releases/tag/v0.20.20): 2026년 12월 23일.',
          '[IT·보안 검토 문서](https://palacememory.com/it-evaluation)와 [라이선스 약관](https://palacememory.com/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[claude-mem 리뷰](/ko/power-local-llm/claude-mem-review) — 다른 모델을 고르지 않으면 Claude 모델이 세션 메모를 작성합니다.',
          '[LongMemory 리뷰](/ko/power-local-llm/longmemory-review) — 웹 대시보드와 편집기 확장을 갖춘 자체 호스팅 기억 저장소입니다.',
          '[Letta 리뷰](/ko/power-local-llm/letta-review) — 장기 기억을 가진 에이전트를 만드는 프레임워크입니다.',
          '[ReMynd 리뷰](/ko/power-local-llm/remynd-review) — 화면과 통화를 기록해 나중에 검색하는 비공개 소스 데스크톱 앱입니다.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록',
        ],
      },
    },
  },
}
