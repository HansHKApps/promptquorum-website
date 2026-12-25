// Memanto Review — slug: memanto-review
// Sources read 2026-12-25, no hands-on testing: memanto.ai (+ /pricing, /privacy, /terms), docs.memanto.ai (on-prem/requirements, cloud/security), github.com/moorcheh-ai/memanto (README, releases, commits), pypi.org/project/moorcheh-client (licence text). Version 0.3.4 (2026-12-10), latest commit 2026-12-18. Stale warning off.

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
    theme: 'Local AI Agents & Tool Use',
    title: 'Memanto Review: Its Free Local Backend Limits Business Use',
    seoTitle: 'Memanto Review: Its Free Local Backend Limits Business Use',
    intro: 'Memanto is a memory agent for AI agents from Edge AI Innovations Inc., with an Apache 2.0 core, a hosted cloud and a local mode on Docker with Ollama. This review is based on the [Memanto website](https://memanto.ai), its documentation, the repository and the licence of the local backend, read on 25 December 2026; PromptQuorum has not installed or tested Memanto.',
    metaDescription: 'Memanto is open source, but the local backend it runs on is licensed for single-node, non-commercial use only. Modes, requirements and limits.',
    twitterDescription: 'Memanto review: what the local backend licence allows, where your memories go in each mode, what hardware it needs and how to start.',
    audience: 'Developers who want their coding agents to share a memory, and who need to know where the data goes and what the licence permits.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Memanto review',
    targetKeywords: ['memanto review', 'memanto local', 'memanto ollama', 'memanto license', 'memanto on-prem', 'ai agent memory'],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    originalSource: 'https://memanto.ai',
    nugget: {
      angle: 'the free local backend licence limits business use',
      fact: 'The Moorcheh Community Edition License of the local backend permits use only on a single node and only for non-commercial purposes; commercial production needs an Enterprise license.',
      sourceUrl: 'https://pypi.org/project/moorcheh-client/',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Memanto adds a shared memory to AI agents and can run fully on your own machine with Docker and Ollama.** **The core is Apache 2.0, but the local Moorcheh backend has its own licence, and the free one covers one node and non-commercial use only.**',
    quickAnswerTop: {
      en: {
        question: 'Can I use Memanto\'s local mode for commercial work for free?',
        answer: 'Not under the free licence of the local backend. The [Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) permits use only on a single node and only for non-commercial purposes; commercial production needs an Enterprise license from the vendor.',
        bullets: [
          'The Memanto code itself is Apache 2.0; the restriction is on the Moorcheh server used on-prem.',
          'The hosted Memanto Cloud is a paid service with its own terms.',
          'Read the licence yourself before using it at work; this is not legal advice.',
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
        label: 'Before You Install Memanto',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Memanto?',
        anchor: 'what-is-memanto',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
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
        label: 'Who Should Use It and Who Should Not',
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
            text: 'Memanto is a separate memory service that your coding agents write to and read from, so they remember across sessions.',
          },
          {
            type: 'plain-terms',
            text: 'You install it with pip, choose cloud or local, and connect tools such as Claude Code, Cursor or Codex.',
          },
        ],
        items: [
          'Current version: 0.3.4, released on 10 December 2026; latest commit seen: 18 December 2026.',
          'Licence: Apache 2.0 for Memanto; a separate community licence for the local Moorcheh server.',
          'Default: Memanto Cloud. Local mode needs Docker.',
          'Hardware for local mode: at least 4 CPU cores and 8 GB of RAM; a GPU is not required.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on official pages and licence texts; no hands-on test, and the maker\'s benchmarks are not repeated here.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Memanto',
        content: '**Check these points before you rely on it.**',
        items: [
          'Licence: the local backend is free for single-node, non-commercial use only, as described above.',
          'Default mode: the normal setup signs you in to Memanto Cloud, hosted in the US (us-east1), according to the [security page](https://docs.memanto.ai/cloud/security).',
          'Middle mode: Memanto local with Moorcheh Cloud still sends memories, queries and uploaded documents to the vendor\'s servers.',
          'Certifications: the same page says Memanto Cloud does not currently hold SOC 2 Type II, HIPAA BAA or ISO 27001.',
          'What this page adds: the backend licence, the three data paths and the local requirements in one place.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'What Is Memanto?',
        content: [
          '**Memanto calls itself a memory agent: it runs beside your other agents and stores what they learn.** It can flag contradictions, expire old memories under rules you write, and write daily summaries.',
          'Memories can be exported as Markdown in the Open Knowledge Format and imported from tools such as Mem0, Letta, Supermemory, Zep and Hindsight.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the Python package, then pick Memanto Cloud, or choose Memanto local for a setup on your own machine.**',
        ],
        columns: ['Item', 'Details'],
        rows: [
          {
            Item: 'Website',
            Details: '[memanto.ai](https://memanto.ai)',
          },
          {
            Item: 'Install',
            Details: 'pip install memanto, then run memanto',
          },
          {
            Item: 'Local mode',
            Details: 'Docker Engine or Docker Desktop, Python 3.10 or later, Ollama container with qwen2.5 and nomic-embed-text',
          },
          {
            Item: 'Cloud price',
            Details: 'Pro from $29 per month, per the [pricing page](https://memanto.ai/pricing)',
          },
          {
            Item: 'Source code',
            Details: '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto), Apache 2.0',
          },
          {
            Item: 'Privacy policy',
            Details: '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'Local mode runs on Windows 10 or 11, macOS 12 or later and several Linux distributions, per the [requirements page](https://docs.memanto.ai/on-prem/requirements).',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: ['**The following comes from the README and documentation; none of it was tested.**'],
        items: [
          'Commands to remember, recall and answer from memory, plus recall as of a past date.',
          'A local dashboard (memanto ui), a REST API (memanto serve) and an MCP server.',
          'Connectors for Claude Code, Cursor, Codex, GitHub Copilot and other coding tools.',
          'SDKs for Python, TypeScript and Go.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**In the fully local mode with Ollama, the documentation says no data leaves your machine after the first model downloads.** Choosing OpenAI or Cohere as the answer or embedding provider sends content to that company. In cloud mode your memories are stored on Google Cloud infrastructure in the United States. The website\'s [privacy policy](https://memanto.ai/privacy) covers the company\'s own data handling.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** developers who use several coding agents and want them to share decisions and preferences.',
          '**Good fit:** personal or research projects that can run Docker and Ollama locally.',
          '**Poor fit:** a business that wants a free, local production setup, or anyone who cannot run Docker but wants data kept on the machine.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Where it differs'],
        rows: [
          {
            App: '[Hindsight](/power-local-llm/hindsight-review)',
            'Where it differs': 'An MIT-licensed, self-hosted memory server that works with Ollama, LM Studio or cloud models.',
          },
          {
            App: '[Letta](/power-local-llm/letta-review)',
            'Where it differs': 'A project around agents with long-term memory.',
          },
          {
            App: '[Cognee](/power-local-llm/cognee-review)',
            'Where it differs': 'An open-source memory engine that builds a knowledge graph.',
          },
        ],
        note: 'Licences and features change; check each project. None was tested against Memanto.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Memanto free?',
            a: 'The Memanto code is free under Apache 2.0, and the local backend is free within its community licence. Memanto Cloud has paid plans.',
          },
          {
            q: 'Does local mode need a GPU?',
            a: 'No, according to the requirements page; a GPU only speeds up Ollama.',
          },
          {
            q: 'Can I move my memories out?',
            a: 'Yes, the project documents an export to Markdown in the Open Knowledge Format.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Memanto is interesting for people who switch between coding agents and want one memory they can export. For private or research use the local route is well documented. For business use, settle the backend licence first, or compare a memory server whose whole stack is under a permissive licence.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[memanto.ai](https://memanto.ai) — website, pricing and privacy pages, read 25 December 2026.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto) — features, modes and commands.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — licence of the local Moorcheh server and client.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — data flow, hosting region and certifications.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — hardware and software requirements for local mode.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Hindsight](/power-local-llm/hindsight-review) — An MIT-licensed, self-hosted memory server that works with Ollama, LM Studio or cloud models.',
          '[Letta](/power-local-llm/letta-review) — A project around agents with long-term memory.',
          '[Cognee](/power-local-llm/cognee-review) — An open-source memory engine that builds a knowledge graph.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Memanto Review: Its Free Local Backend Limits Business Use',
      description: 'Memanto is open source, but the local backend it runs on is licensed for single-node, non-commercial use only. Modes, requirements and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/memanto-review',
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
        audienceType: 'Developers giving coding agents a persistent memory',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Memanto',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agent memory',
        },
        {
          '@type': 'Thing',
          name: 'Moorcheh',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/memanto-review',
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
          name: 'Memanto Review',
          item: 'https://www.promptquorum.com/power-local-llm/memanto-review',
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
    title: 'Memanto Review: Gratis-Backend nicht für Firmen frei',
    seoTitle: 'Memanto Test: Gratis-Backend begrenzt Firmennutzung',
    intro: 'Memanto ist ein Gedächtnis-Agent für KI-Agenten von Edge AI Innovations Inc., mit Apache-2.0-Kern, gehosteter Cloud und lokalem Modus mit Docker und Ollama. Diese Rezension stützt sich auf die [Memanto-Website](https://memanto.ai), die Dokumentation, das Repository und die Lizenz des lokalen Backends, gelesen am 25. Dezember 2026; PromptQuorum hat Memanto weder installiert noch getestet.',
    metaDescription: 'Memanto ist quelloffen, das lokale Backend ist aber nur für einen Knoten und nicht kommerzielle Nutzung lizenziert. Modi, Anforderungen und Grenzen.',
    twitterDescription: 'Memanto-Rezension: was die Lizenz des lokalen Backends erlaubt, wohin die Daten in jedem Modus gehen und was die Hardware leisten muss.',
    audience: 'Entwickler, deren Coding-Agenten ein gemeinsames Gedächtnis teilen sollen und die Datenwege und Lizenz kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Memanto Test',
    targetKeywords: ['memanto test', 'memanto lokal', 'memanto ollama', 'memanto lizenz', 'memanto on-prem', 'ki agenten gedächtnis'],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Memanto gibt KI-Agenten ein gemeinsames Gedächtnis und kann mit Docker und Ollama vollständig auf dem eigenen Rechner laufen.** **Der Kern steht unter Apache 2.0, doch das lokale Moorcheh-Backend hat eine eigene Lizenz, und die kostenlose gilt nur für einen Knoten und nicht kommerzielle Nutzung.**',
    quickAnswerTop: {
      de: {
        question: 'Darf ich den lokalen Modus von Memanto kostenlos geschäftlich nutzen?',
        answer: 'Nicht unter der freien Lizenz des lokalen Backends. Die [Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/) erlaubt die Nutzung nur auf einem einzelnen Knoten und nur für nicht kommerzielle Zwecke; kommerzieller Produktivbetrieb braucht eine Enterprise-Lizenz des Anbieters.',
        bullets: [
          'Der Memanto-Code selbst steht unter Apache 2.0; die Einschränkung betrifft den lokal genutzten Moorcheh-Server.',
          'Die gehostete Memanto Cloud ist ein kostenpflichtiger Dienst mit eigenen Bedingungen.',
          'Lesen Sie die Lizenz vor dem Einsatz im Beruf selbst; dies ist keine Rechtsberatung.',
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
        label: 'Bevor Sie Memanto installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Memanto?',
        anchor: 'what-is-memanto',
      },
      {
        label: 'Bezug und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es passt und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'Memanto ist ein separater Gedächtnisdienst, in den Ihre Coding-Agenten schreiben und aus dem sie lesen, damit sie sich über Sitzungen hinweg erinnern.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren es mit pip, wählen Cloud oder lokal und verbinden Werkzeuge wie Claude Code, Cursor oder Codex.',
          },
        ],
        items: [
          'Aktuelle Version: 0.3.4 vom 10. Dezember 2026; letzter gesehener Commit: 18. Dezember 2026.',
          'Lizenz: Apache 2.0 für Memanto; eigene Community-Lizenz für den lokalen Moorcheh-Server.',
          'Standard: Memanto Cloud. Der lokale Modus braucht Docker.',
          'Hardware für lokal: mindestens 4 CPU-Kerne und 8 GB RAM; eine GPU ist nicht nötig.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind offizielle Seiten und Lizenztexte; kein eigener Test, die Benchmarks des Herstellers werden hier nicht wiederholt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Memanto installieren',
        content: '**Prüfen Sie diese Punkte, bevor Sie sich darauf verlassen.**',
        items: [
          'Lizenz: Das lokale Backend ist nur für einen Knoten und nicht kommerzielle Nutzung frei, wie oben beschrieben.',
          'Standardmodus: Die normale Einrichtung meldet Sie bei der Memanto Cloud an, die laut [Sicherheitsseite](https://docs.memanto.ai/cloud/security) in den USA (us-east1) gehostet wird.',
          'Mittlerer Modus: Memanto lokal mit Moorcheh Cloud sendet Erinnerungen, Anfragen und hochgeladene Dokumente weiterhin an Server des Anbieters.',
          'Zertifizierungen: Laut derselben Seite hat Memanto Cloud derzeit kein SOC 2 Type II, HIPAA BAA oder ISO 27001.',
          'Was diese Seite ergänzt: Backend-Lizenz, die drei Datenwege und die lokalen Anforderungen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'Was ist Memanto?',
        content: [
          '**Memanto bezeichnet sich als Gedächtnis-Agent: Es läuft neben Ihren anderen Agenten und speichert, was diese lernen.** Es kann Widersprüche melden, alte Einträge nach eigenen Regeln ablaufen lassen und Tageszusammenfassungen schreiben.',
          'Erinnerungen lassen sich als Markdown im Open Knowledge Format exportieren und aus Mem0, Letta, Supermemory, Zep oder Hindsight importieren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Installieren Sie das Python-Paket und wählen Sie dann die Memanto Cloud oder Memanto local für den Betrieb auf dem eigenen Rechner.**',
        ],
        columns: ['Punkt', 'Angaben'],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[memanto.ai](https://memanto.ai)',
          },
          {
            Punkt: 'Installation',
            Angaben: 'pip install memanto, dann memanto starten',
          },
          {
            Punkt: 'Lokaler Modus',
            Angaben: 'Docker Engine oder Docker Desktop, Python 3.10 oder neuer, Ollama-Container mit qwen2.5 und nomic-embed-text',
          },
          {
            Punkt: 'Cloud-Preis',
            Angaben: 'Pro ab $29 pro Monat laut [Preisseite](https://memanto.ai/pricing); Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto), Apache 2.0',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'Der lokale Modus läuft laut [Anforderungsseite](https://docs.memanto.ai/on-prem/requirements) unter Windows 10 oder 11, macOS 12 oder neuer und mehreren Linux-Distributionen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: ['**Das Folgende stammt aus README und Dokumentation; nichts davon wurde getestet.**'],
        items: [
          'Befehle zum Speichern, Abrufen und Antworten aus dem Gedächtnis, auch zum Stand eines früheren Datums.',
          'Lokales Dashboard (memanto ui), REST-API (memanto serve) und MCP-Server.',
          'Anbindungen für Claude Code, Cursor, Codex, GitHub Copilot und weitere Coding-Werkzeuge.',
          'SDKs für Python, TypeScript und Go.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Im vollständig lokalen Modus mit Ollama verlassen laut Dokumentation nach den ersten Modell-Downloads keine Daten Ihren Rechner.** Wählen Sie OpenAI oder Cohere als Antwort- oder Embedding-Anbieter, gehen Inhalte an diese Firma. Im Cloud-Modus liegen die Daten auf Google-Cloud-Infrastruktur in den USA. Die [Datenschutzerklärung](https://memanto.ai/privacy) beschreibt den Umgang des Unternehmens mit Daten.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Entwickler mit mehreren Coding-Agenten, die Entscheidungen und Vorlieben teilen sollen.',
          '**Passt gut:** für private oder Forschungsprojekte, die Docker und Ollama lokal betreiben können.',
          '**Passt schlecht:** für Firmen, die einen kostenlosen lokalen Produktivbetrieb wollen, oder wenn Docker nicht geht, die Daten aber auf dem Rechner bleiben sollen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Unterschied'],
        rows: [
          {
            App: '[Hindsight](/de/power-local-llm/hindsight-review)',
            Unterschied: 'Ein selbst gehosteter Memory-Server unter MIT-Lizenz für Ollama, LM Studio oder Cloud-Modelle.',
          },
          {
            App: '[Letta](/de/power-local-llm/letta-review)',
            Unterschied: 'Ein Projekt rund um Agenten mit Langzeitgedächtnis.',
          },
          {
            App: '[Cognee](/de/power-local-llm/cognee-review)',
            Unterschied: 'Eine quelloffene Memory-Engine, die einen Wissensgraphen aufbaut.',
          },
        ],
        note: 'Lizenzen und Funktionen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen Memanto getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Memanto kostenlos?',
            a: 'Der Memanto-Code ist unter Apache 2.0 frei, das lokale Backend im Rahmen seiner Community-Lizenz. Die Memanto Cloud hat kostenpflichtige Tarife.',
          },
          {
            q: 'Braucht der lokale Modus eine GPU?',
            a: 'Nein, laut Anforderungsseite; eine GPU beschleunigt nur Ollama.',
          },
          {
            q: 'Kann ich meine Erinnerungen mitnehmen?',
            a: 'Ja, das Projekt dokumentiert einen Markdown-Export im Open Knowledge Format.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Memanto ist interessant für alle, die zwischen Coding-Agenten wechseln und ein exportierbares Gedächtnis wollen. Für private oder Forschungszwecke ist der lokale Weg gut dokumentiert. Für die geschäftliche Nutzung sollte zuerst die Backend-Lizenz geklärt werden, oder Sie vergleichen einen Memory-Server, dessen gesamter Stack frei lizenziert ist.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[memanto.ai](https://memanto.ai) — Website, Preis- und Datenschutzseite, gelesen am 25. Dezember 2026.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto) — Funktionen, Modi und Befehle.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — Lizenz des lokalen Moorcheh-Servers und Clients.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — Datenwege, Hosting-Region und Zertifizierungen.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — Hardware- und Softwareanforderungen für den lokalen Modus.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Hindsight](/de/power-local-llm/hindsight-review) — Ein selbst gehosteter Memory-Server unter MIT-Lizenz für Ollama, LM Studio oder Cloud-Modelle.',
          '[Letta](/de/power-local-llm/letta-review) — Ein Projekt rund um Agenten mit Langzeitgedächtnis.',
          '[Cognee](/de/power-local-llm/cognee-review) — Eine quelloffene Memory-Engine, die einen Wissensgraphen aufbaut.',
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
    title: 'Avis Memanto : backend local gratuit non commercial',
    seoTitle: 'Avis Memanto : backend local gratuit non commercial',
    intro: 'Memanto est un agent de mémoire pour agents d’IA édité par Edge AI Innovations Inc., avec un cœur sous Apache 2.0, un cloud hébergé et un mode local avec Docker et Ollama. Cet avis s’appuie sur le [site de Memanto](https://memanto.ai), sa documentation, son dépôt et la licence du backend local, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Memanto.',
    metaDescription: 'Memanto est open source, mais son backend local n’est licencié que pour un seul nœud et un usage non commercial. Modes, prérequis et limites.',
    twitterDescription: 'Avis Memanto : ce que permet la licence du backend local, où vont vos données selon le mode et le matériel nécessaire.',
    audience: 'Les développeurs qui veulent une mémoire commune à leurs agents de code et doivent savoir où vont les données et ce que permet la licence.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Memanto',
    targetKeywords: ['memanto avis', 'memanto local', 'memanto ollama', 'memanto licence', 'memanto on-prem', 'mémoire agent ia'],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Memanto ajoute une mémoire partagée aux agents d’IA et peut fonctionner entièrement sur votre machine avec Docker et Ollama.** **Le cœur est sous Apache 2.0, mais le backend local Moorcheh a sa propre licence, dont la version gratuite se limite à un nœud et à l’usage non commercial.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser gratuitement le mode local de Memanto à des fins commerciales ?',
        answer: 'Pas avec la licence gratuite du backend local. La [Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/) n’autorise l’usage que sur un seul nœud et à des fins non commerciales ; la production commerciale exige une licence Enterprise de l’éditeur.',
        bullets: [
          'Le code de Memanto est sous Apache 2.0 ; la restriction vise le serveur Moorcheh utilisé en local.',
          'Memanto Cloud, hébergé, est un service payant avec ses propres conditions.',
          'Lisez la licence avant un usage professionnel ; ceci n’est pas un conseil juridique.',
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
        label: 'Avant d’installer Memanto',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Memanto ?',
        anchor: 'what-is-memanto',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui non',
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
            text: 'Memanto est un service de mémoire distinct où vos agents de code écrivent et lisent pour se souvenir d’une session à l’autre.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez avec pip, choisissez cloud ou local et connectez des outils comme Claude Code, Cursor ou Codex.',
          },
        ],
        items: [
          'Version actuelle : 0.3.4 du 10 décembre 2026 ; dernier commit observé : 18 décembre 2026.',
          'Licence : Apache 2.0 pour Memanto ; licence communautaire distincte pour le serveur Moorcheh local.',
          'Par défaut : Memanto Cloud. Le mode local exige Docker.',
          'Matériel en local : au moins 4 cœurs et 8 Go de RAM ; GPU non obligatoire.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur les pages officielles et les licences ; aucun test, et les benchmarks de l’éditeur ne sont pas repris.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Memanto',
        content: '**Vérifiez ces points avant de vous y fier.**',
        items: [
          'Licence : le backend local n’est gratuit que sur un nœud et hors usage commercial, comme indiqué ci-dessus.',
          'Mode par défaut : la configuration normale vous connecte à Memanto Cloud, hébergé aux États-Unis (us-east1) selon la [page sécurité](https://docs.memanto.ai/cloud/security).',
          'Mode intermédiaire : Memanto local avec Moorcheh Cloud envoie toujours souvenirs, requêtes et documents aux serveurs de l’éditeur.',
          'Certifications : la même page indique que Memanto Cloud ne détient pas actuellement SOC 2 Type II, HIPAA BAA ni ISO 27001.',
          'Ce que cette page apporte : la licence du backend, les trois circuits de données et les prérequis réunis.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'Qu’est-ce que Memanto ?',
        content: [
          '**Memanto se présente comme un agent de mémoire : il fonctionne à côté de vos autres agents et conserve ce qu’ils apprennent.** Il signale des contradictions, fait expirer d’anciens souvenirs selon vos règles et rédige des résumés quotidiens.',
          'Les souvenirs s’exportent en Markdown au format Open Knowledge Format et s’importent depuis Mem0, Letta, Supermemory, Zep ou Hindsight.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Installez le paquet Python, puis choisissez Memanto Cloud ou Memanto local pour une installation sur votre machine.**',
        ],
        columns: ['Élément', 'Détails'],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[memanto.ai](https://memanto.ai)',
          },
          {
            'Élément': 'Installation',
            Détails: 'pip install memanto, puis lancez memanto',
          },
          {
            'Élément': 'Mode local',
            Détails: 'Docker Engine ou Docker Desktop, Python 3.10 ou plus, conteneur Ollama avec qwen2.5 et nomic-embed-text',
          },
          {
            'Élément': 'Prix du cloud',
            Détails: 'Pro dès $29 par mois selon la [page tarifs](https://memanto.ai/pricing) ; Prix en dollars US ; les prix en France peuvent varier.',
          },
          {
            'Élément': 'Code source',
            Détails: '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto), Apache 2.0',
          },
          {
            'Élément': 'Politique de confidentialité',
            Détails: '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'Le mode local fonctionne sous Windows 10 ou 11, macOS 12 ou plus et plusieurs distributions Linux, selon la [page des prérequis](https://docs.memanto.ai/on-prem/requirements).',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les éléments suivants viennent du README et de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          'Des commandes pour mémoriser, rappeler et répondre depuis la mémoire, y compris à une date passée.',
          'Un tableau de bord local (memanto ui), une API REST (memanto serve) et un serveur MCP.',
          'Des connecteurs pour Claude Code, Cursor, Codex, GitHub Copilot et d’autres outils de code.',
          'Des SDK pour Python, TypeScript et Go.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**En mode entièrement local avec Ollama, la documentation indique qu’aucune donnée ne quitte la machine après le premier téléchargement des modèles.** Choisir OpenAI ou Cohere comme fournisseur envoie du contenu à cette société. En mode cloud, les souvenirs sont stockés sur Google Cloud aux États-Unis. La [politique de confidentialité](https://memanto.ai/privacy) décrit le traitement des données par l’entreprise.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** aux développeurs qui utilisent plusieurs agents de code et veulent partager décisions et préférences.',
          '**Adapté :** aux projets personnels ou de recherche capables de faire tourner Docker et Ollama.',
          '**Peu adapté :** à une entreprise qui veut une production locale gratuite, ou sans Docker alors que les données doivent rester sur la machine.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Différence'],
        rows: [
          {
            Application: '[Hindsight](/fr/power-local-llm/hindsight-review)',
            Différence: 'Un serveur de mémoire auto-hébergé sous licence MIT, compatible Ollama, LM Studio ou modèles cloud.',
          },
          {
            Application: '[Letta](/fr/power-local-llm/letta-review)',
            Différence: 'Un projet d’agents à mémoire de long terme.',
          },
          {
            Application: '[Cognee](/fr/power-local-llm/cognee-review)',
            Différence: 'Un moteur de mémoire open source qui construit un graphe de connaissances.',
          },
        ],
        note: 'Licences et fonctions évoluent ; vérifiez chaque projet. Aucun n’a été testé face à Memanto.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Memanto est-il gratuit ?',
            a: 'Le code de Memanto est gratuit sous Apache 2.0 et le backend local l’est dans les limites de sa licence communautaire. Memanto Cloud a des offres payantes.',
          },
          {
            q: 'Le mode local exige-t-il un GPU ?',
            a: 'Non, selon la page des prérequis ; un GPU accélère seulement Ollama.',
          },
          {
            q: 'Peut-on récupérer ses souvenirs ?',
            a: 'Oui, le projet documente un export Markdown au format Open Knowledge Format.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Memanto intéresse ceux qui alternent entre agents de code et veulent une mémoire exportable. Pour un usage privé ou de recherche, la voie locale est bien documentée. En entreprise, réglez d’abord la licence du backend, ou comparez un serveur de mémoire dont toute la pile est sous licence permissive.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[memanto.ai](https://memanto.ai) — site, tarifs et confidentialité, consultés le 25 décembre 2026.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto) — fonctions, modes et commandes.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — licence du serveur et du client Moorcheh locaux.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — circulation des données, région et certifications.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — prérequis matériels et logiciels du mode local.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Hindsight](/fr/power-local-llm/hindsight-review) — Un serveur de mémoire auto-hébergé sous licence MIT, compatible Ollama, LM Studio ou modèles cloud.',
          '[Letta](/fr/power-local-llm/letta-review) — Un projet d’agents à mémoire de long terme.',
          '[Cognee](/fr/power-local-llm/cognee-review) — Un moteur de mémoire open source qui construit un graphe de connaissances.',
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
    title: 'Análisis de Memanto: backend gratis sin uso comercial',
    seoTitle: 'Análisis de Memanto: backend gratis sin uso comercial',
    intro: 'Memanto es un agente de memoria para agentes de IA, de Edge AI Innovations Inc., con núcleo bajo Apache 2.0, una nube alojada y un modo local con Docker y Ollama. Este análisis se basa en la [web de Memanto](https://memanto.ai), su documentación, el repositorio y la licencia del backend local, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Memanto.',
    metaDescription: 'Memanto es de código abierto, pero su backend local solo tiene licencia para un nodo y uso no comercial. Revisa los modos, requisitos y límites.',
    twitterDescription: 'Análisis de Memanto: qué permite la licencia del backend local, adónde van tus datos en cada modo y qué equipo necesita.',
    audience: 'Desarrolladores que quieren una memoria común para sus agentes de código y necesitan saber adónde van los datos y qué permite la licencia.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Memanto',
    targetKeywords: [
      'memanto análisis',
      'memanto local',
      'memanto ollama',
      'memanto licencia',
      'memanto on-prem',
      'memoria para agentes ia',
    ],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Memanto añade una memoria compartida a los agentes de IA y puede funcionar por completo en tu equipo con Docker y Ollama.** **El núcleo es Apache 2.0, pero el backend local Moorcheh tiene licencia propia, y la gratuita se limita a un nodo y uso no comercial.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar gratis el modo local de Memanto en un trabajo comercial?',
        answer: 'No con la licencia gratuita del backend local. La [Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/) solo permite el uso en un único nodo y con fines no comerciales; la producción comercial exige una licencia Enterprise del proveedor.',
        bullets: [
          'El código de Memanto es Apache 2.0; la restricción afecta al servidor Moorcheh usado en local.',
          'Memanto Cloud, alojado, es un servicio de pago con sus propias condiciones.',
          'Lee la licencia antes de usarlo en el trabajo; esto no es asesoramiento legal.',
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
        label: 'Antes de instalar Memanto',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Memanto?',
        anchor: 'what-is-memanto',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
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
        label: 'Para quién es y para quién no',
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
            text: 'Memanto es un servicio de memoria aparte en el que tus agentes de código escriben y leen para recordar entre sesiones.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas con pip, eliges nube o local y conectas herramientas como Claude Code, Cursor o Codex.',
          },
        ],
        items: [
          'Versión actual: 0.3.4 del 10 de diciembre de 2026; último commit visto: 18 de diciembre de 2026.',
          'Licencia: Apache 2.0 para Memanto; licencia comunitaria aparte para el servidor local Moorcheh.',
          'Por defecto: Memanto Cloud. El modo local requiere Docker.',
          'Hardware en local: al menos 4 núcleos y 8 GB de RAM; no hace falta GPU.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en páginas oficiales y licencias; sin pruebas propias, y no se repiten los benchmarks del fabricante.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Memanto',
        content: '**Revisa estos puntos antes de confiar en él.**',
        items: [
          'Licencia: el backend local solo es gratis en un nodo y sin uso comercial, como se indica arriba.',
          'Modo por defecto: la configuración normal te conecta a Memanto Cloud, alojado en EE. UU. (us-east1) según la [página de seguridad](https://docs.memanto.ai/cloud/security).',
          'Modo intermedio: Memanto local con Moorcheh Cloud sigue enviando recuerdos, consultas y documentos a los servidores del proveedor.',
          'Certificaciones: la misma página dice que Memanto Cloud no tiene actualmente SOC 2 Type II, HIPAA BAA ni ISO 27001.',
          'Lo que añade esta página: la licencia del backend, las tres rutas de datos y los requisitos juntos.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: '¿Qué es Memanto?',
        content: [
          '**Memanto se define como un agente de memoria: funciona junto a tus otros agentes y guarda lo que aprenden.** Puede señalar contradicciones, caducar recuerdos según tus reglas y escribir resúmenes diarios.',
          'Los recuerdos se exportan como Markdown en Open Knowledge Format y se importan desde Mem0, Letta, Supermemory, Zep o Hindsight.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Instala el paquete de Python y elige Memanto Cloud, o Memanto local para montarlo en tu equipo.**',
        ],
        columns: ['Elemento', 'Detalles'],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[memanto.ai](https://memanto.ai)',
          },
          {
            Elemento: 'Instalación',
            Detalles: 'pip install memanto y ejecuta memanto',
          },
          {
            Elemento: 'Modo local',
            Detalles: 'Docker Engine o Docker Desktop, Python 3.10 o posterior, contenedor Ollama con qwen2.5 y nomic-embed-text',
          },
          {
            Elemento: 'Precio de la nube',
            Detalles: 'Pro desde $29 al mes según la [página de precios](https://memanto.ai/pricing); Los precios en tu país pueden variar según impuestos locales.',
          },
          {
            Elemento: 'Código fuente',
            Detalles: '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto), Apache 2.0',
          },
          {
            Elemento: 'Política de privacidad',
            Detalles: '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'El modo local funciona en Windows 10 u 11, macOS 12 o posterior y varias distribuciones Linux, según la [página de requisitos](https://docs.memanto.ai/on-prem/requirements).',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: ['**Lo siguiente procede del README y la documentación; nada se ha probado.**'],
        items: [
          'Órdenes para recordar, recuperar y responder desde la memoria, incluso a fecha pasada.',
          'Un panel local (memanto ui), una API REST (memanto serve) y un servidor MCP.',
          'Conectores para Claude Code, Cursor, Codex, GitHub Copilot y otras herramientas de código.',
          'SDK para Python, TypeScript y Go.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**En el modo totalmente local con Ollama, la documentación dice que ningún dato sale del equipo tras la primera descarga de modelos.** Si eliges OpenAI o Cohere como proveedor, el contenido se envía a esa empresa. En modo nube los recuerdos se guardan en Google Cloud en Estados Unidos. La [política de privacidad](https://memanto.ai/privacy) describe el tratamiento de datos de la empresa.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con desarrolladores que usan varios agentes de código y quieren compartir decisiones y preferencias.',
          '**Encaja:** con proyectos personales o de investigación que puedan ejecutar Docker y Ollama.',
          '**No encaja:** con una empresa que quiera producción local gratuita, o sin Docker si los datos deben quedarse en el equipo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'En qué se diferencia'],
        rows: [
          {
            Aplicación: '[Hindsight](/es/power-local-llm/hindsight-review)',
            'En qué se diferencia': 'Un servidor de memoria autoalojado con licencia MIT que funciona con Ollama, LM Studio o modelos en la nube.',
          },
          {
            Aplicación: '[Letta](/es/power-local-llm/letta-review)',
            'En qué se diferencia': 'Un proyecto de agentes con memoria a largo plazo.',
          },
          {
            Aplicación: '[Cognee](/es/power-local-llm/cognee-review)',
            'En qué se diferencia': 'Un motor de memoria de código abierto que construye un grafo de conocimiento.',
          },
        ],
        note: 'Las licencias y funciones cambian; comprueba cada proyecto. Ninguno se ha probado frente a Memanto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Memanto?',
            a: 'El código de Memanto es gratuito bajo Apache 2.0 y el backend local lo es dentro de su licencia comunitaria. Memanto Cloud tiene planes de pago.',
          },
          {
            q: '¿El modo local necesita GPU?',
            a: 'No, según la página de requisitos; la GPU solo acelera Ollama.',
          },
          {
            q: '¿Puedo llevarme mis recuerdos?',
            a: 'Sí, el proyecto documenta una exportación a Markdown en Open Knowledge Format.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Memanto interesa a quien alterna entre agentes de código y quiere una memoria exportable. Para uso privado o de investigación, la vía local está bien documentada. En una empresa, aclara antes la licencia del backend o compara un servidor de memoria cuyo conjunto completo tenga licencia permisiva.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[memanto.ai](https://memanto.ai) — web, precios y privacidad, consultadas el 25 de diciembre de 2026.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto/blob/main/i18n/README_es.md) — funciones, modos y órdenes.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — licencia del servidor y cliente Moorcheh locales.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — flujo de datos, región y certificaciones.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — requisitos de hardware y software del modo local.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Hindsight](/es/power-local-llm/hindsight-review) — Un servidor de memoria autoalojado con licencia MIT que funciona con Ollama, LM Studio o modelos en la nube.',
          '[Letta](/es/power-local-llm/letta-review) — Un proyecto de agentes con memoria a largo plazo.',
          '[Cognee](/es/power-local-llm/cognee-review) — Un motor de memoria de código abierto que construye un grafo de conocimiento.',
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
    title: 'Análise do Memanto: backend grátis sem uso comercial',
    seoTitle: 'Análise do Memanto: backend grátis sem uso comercial',
    intro: 'O Memanto é um agente de memória para agentes de IA, da Edge AI Innovations Inc., com núcleo sob Apache 2.0, uma nuvem hospedada e um modo local com Docker e Ollama. Esta análise se baseia no [site do Memanto](https://memanto.ai), na documentação, no repositório e na licença do backend local, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Memanto.',
    metaDescription: 'O Memanto é de código aberto, mas o backend local só é licenciado para um nó e uso não comercial. Veja os modos, os requisitos e os limites.',
    twitterDescription: 'Análise do Memanto: o que a licença do backend local permite, para onde vão os dados em cada modo e qual hardware é necessário.',
    audience: 'Desenvolvedores que querem uma memória comum para os agentes de código e precisam saber para onde vão os dados e o que a licença permite.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Memanto',
    targetKeywords: [
      'memanto análise',
      'memanto local',
      'memanto ollama',
      'memanto licença',
      'memanto on-prem',
      'memória para agentes de ia',
    ],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**O Memanto adiciona uma memória compartilhada a agentes de IA e pode rodar inteiramente na sua máquina com Docker e Ollama.** **O núcleo é Apache 2.0, mas o backend local Moorcheh tem licença própria, e a gratuita se limita a um nó e uso não comercial.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso usar de graça o modo local do Memanto em trabalho comercial?',
        answer: 'Não com a licença gratuita do backend local. A [Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/) permite o uso apenas em um único nó e para fins não comerciais; a produção comercial exige uma licença Enterprise do fornecedor.',
        bullets: [
          'O código do Memanto é Apache 2.0; a restrição é do servidor Moorcheh usado localmente.',
          'O Memanto Cloud, hospedado, é um serviço pago com termos próprios.',
          'Leia a licença antes de usar no trabalho; isto não é aconselhamento jurídico.',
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
        label: 'Antes de instalar o Memanto',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Memanto?',
        anchor: 'what-is-memanto',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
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
        label: 'Para quem serve e para quem não serve',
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
            text: 'O Memanto é um serviço de memória separado em que os agentes de código gravam e leem para lembrar entre sessões.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala com pip, escolhe nuvem ou local e conecta ferramentas como Claude Code, Cursor ou Codex.',
          },
        ],
        items: [
          'Versão atual: 0.3.4, de 10 de dezembro de 2026; último commit visto: 18 de dezembro de 2026.',
          'Licença: Apache 2.0 para o Memanto; licença comunitária separada para o servidor local Moorcheh.',
          'Padrão: Memanto Cloud. O modo local exige Docker.',
          'Hardware no local: ao menos 4 núcleos e 8 GB de RAM; GPU não é obrigatória.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseada em páginas oficiais e licenças; sem teste próprio, e os benchmarks do fabricante não são repetidos.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Memanto',
        content: '**Confira estes pontos antes de depender dele.**',
        items: [
          'Licença: o backend local só é grátis em um nó e sem uso comercial, como descrito acima.',
          'Modo padrão: a configuração normal conecta você ao Memanto Cloud, hospedado nos EUA (us-east1) segundo a [página de segurança](https://docs.memanto.ai/cloud/security).',
          'Modo intermediário: o Memanto local com Moorcheh Cloud ainda envia memórias, consultas e documentos aos servidores do fornecedor.',
          'Certificações: a mesma página diz que o Memanto Cloud não tem hoje SOC 2 Type II, HIPAA BAA nem ISO 27001.',
          'O que esta página acrescenta: a licença do backend, os três caminhos dos dados e os requisitos juntos.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'O que é o Memanto?',
        content: [
          '**O Memanto se apresenta como um agente de memória: roda ao lado dos outros agentes e guarda o que eles aprendem.** Ele pode apontar contradições, expirar memórias pelas suas regras e escrever resumos diários.',
          'As memórias podem ser exportadas como Markdown no Open Knowledge Format e importadas do Mem0, Letta, Supermemory, Zep ou Hindsight.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale o pacote Python e escolha o Memanto Cloud, ou o Memanto local para rodar na sua máquina.**',
        ],
        columns: ['Item', 'Detalhes'],
        rows: [
          {
            Item: 'Site oficial',
            Detalhes: '[memanto.ai](https://memanto.ai)',
          },
          {
            Item: 'Instalação',
            Detalhes: 'pip install memanto e depois memanto',
          },
          {
            Item: 'Modo local',
            Detalhes: 'Docker Engine ou Docker Desktop, Python 3.10 ou mais novo, contêiner Ollama com qwen2.5 e nomic-embed-text',
          },
          {
            Item: 'Preço da nuvem',
            Detalhes: 'Pro a partir de $29 por mês segundo a [página de preços](https://memanto.ai/pricing); Os preços no Brasil podem variar bastante devido a impostos de importação.',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto), Apache 2.0',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'O modo local roda em Windows 10 ou 11, macOS 12 ou mais novo e várias distribuições Linux, segundo a [página de requisitos](https://docs.memanto.ai/on-prem/requirements).',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: ['**O que segue vem do README e da documentação; nada foi testado.**'],
        items: [
          'Comandos para lembrar, recuperar e responder a partir da memória, inclusive em data passada.',
          'Um painel local (memanto ui), uma API REST (memanto serve) e um servidor MCP.',
          'Conectores para Claude Code, Cursor, Codex, GitHub Copilot e outras ferramentas de código.',
          'SDKs para Python, TypeScript e Go.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**No modo totalmente local com Ollama, a documentação diz que nenhum dado sai da máquina depois do primeiro download dos modelos.** Ao escolher OpenAI ou Cohere como provedor, o conteúdo vai para essa empresa. No modo nuvem, as memórias ficam na infraestrutura Google Cloud nos Estados Unidos. A [política de privacidade](https://memanto.ai/privacy) descreve o tratamento de dados da empresa.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** para desenvolvedores que usam vários agentes de código e querem compartilhar decisões e preferências.',
          '**Serve bem:** para projetos pessoais ou de pesquisa que rodem Docker e Ollama.',
          '**Não serve:** para empresas que querem produção local gratuita, ou sem Docker quando os dados precisam ficar na máquina.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'No que difere'],
        rows: [
          {
            Aplicativo: '[Hindsight](/pt/power-local-llm/hindsight-review)',
            'No que difere': 'Um servidor de memória auto-hospedado com licença MIT que funciona com Ollama, LM Studio ou modelos na nuvem.',
          },
          {
            Aplicativo: '[Letta](/pt/power-local-llm/letta-review)',
            'No que difere': 'Um projeto de agentes com memória de longo prazo.',
          },
          {
            Aplicativo: '[Cognee](/pt/power-local-llm/cognee-review)',
            'No que difere': 'Um motor de memória de código aberto que constrói um grafo de conhecimento.',
          },
        ],
        note: 'Licenças e recursos mudam; confira cada projeto. Nenhum foi testado contra o Memanto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Memanto é gratuito?',
            a: 'O código do Memanto é gratuito sob Apache 2.0, e o backend local é gratuito dentro da licença comunitária. O Memanto Cloud tem planos pagos.',
          },
          {
            q: 'O modo local precisa de GPU?',
            a: 'Não, segundo a página de requisitos; a GPU só acelera o Ollama.',
          },
          {
            q: 'Posso levar minhas memórias?',
            a: 'Sim, o projeto documenta a exportação para Markdown no Open Knowledge Format.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Memanto interessa a quem alterna entre agentes de código e quer uma memória exportável. Para uso particular ou de pesquisa, o caminho local é bem documentado. Em empresas, resolva antes a licença do backend ou compare um servidor de memória cujo conjunto inteiro tenha licença permissiva.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[memanto.ai](https://memanto.ai) — site, preços e privacidade, lidos em 25 de dezembro de 2026.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto) — recursos, modos e comandos.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — licença do servidor e do cliente Moorcheh locais.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — fluxo de dados, região e certificações.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — requisitos de hardware e software do modo local.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Hindsight](/pt/power-local-llm/hindsight-review) — Um servidor de memória auto-hospedado com licença MIT que funciona com Ollama, LM Studio ou modelos na nuvem.',
          '[Letta](/pt/power-local-llm/letta-review) — Um projeto de agentes com memória de longo prazo.',
          '[Cognee](/pt/power-local-llm/cognee-review) — Um motor de memória de código aberto que constrói um grafo de conhecimento.',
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
    title: 'Memantoレビュー：無料のローカル基盤は非商用限定',
    seoTitle: 'Memantoレビュー：無料のローカル基盤は非商用限定',
    intro: 'MemantoはEdge AI Innovations Inc.が提供するAIエージェント向けの記憶エージェントで、本体はApache 2.0、クラウド版とDocker・Ollamaを使うローカル版があります。本記事は2026年12月25日に確認した[公式サイト](https://memanto.ai)、ドキュメント、リポジトリ、ローカル基盤のライセンスに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Memantoはオープンソースですが、ローカル版の基盤ソフトは単一ノードかつ非商用の利用に限ったライセンスです。3つの動作モード、必要な環境、データの行き先をまとめます。',
    twitterDescription: 'Memantoレビュー：ローカル基盤のライセンス、モードごとのデータの行き先、必要なハードウェア。',
    audience: 'コーディングエージェントに共通の記憶を持たせたい開発者で、データの行き先とライセンス条件を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Memanto レビュー',
    targetKeywords: ['memanto レビュー', 'memanto ローカル', 'memanto ollama', 'memanto ライセンス', 'memanto オンプレ', 'AIエージェント 記憶'],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**MemantoはAIエージェントに共有の記憶を与え、DockerとOllamaで自分のマシンだけでも動かせます。** **本体はApache 2.0ですが、ローカル用のMoorchehには独自ライセンスがあり、無料で使えるのは単一ノードかつ非商用に限られます。**',
    quickAnswerTop: {
      ja: {
        question: 'Memantoのローカル版は商用でも無料で使えますか。',
        answer: 'ローカル基盤の無料ライセンスでは使えません。[Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/)は単一ノードでの非商用利用のみを認めています。商用の本番利用には提供元のEnterpriseライセンスが必要です。',
        bullets: [
          'Memanto本体はApache 2.0で、制限はローカルで使うMoorchehサーバーにあります。',
          'クラウド版のMemanto Cloudは独自の条件がある有料サービスです。',
          '業務で使う前にライセンスをご自身で確認してください。法的助言ではありません。',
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
        label: 'Memantoをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Memantoとは',
        anchor: 'what-is-memanto',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
        label: '向いている人・向いていない人',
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
            text: 'Memantoは、コーディングエージェントが書き込み、読み出すことで会話をまたいで覚えていられる記憶サービスです。',
          },
          {
            type: 'plain-terms',
            text: 'pipで導入し、クラウドかローカルを選んでClaude Code、Cursor、Codexなどを接続します。',
          },
        ],
        items: [
          '現行版は0.3.4（2026年12月10日）。確認した最新コミットは2026年12月18日。',
          'ライセンスは本体がApache 2.0、ローカルのMoorchehサーバーは別のコミュニティライセンス。',
          '標準はMemanto Cloud。ローカル版にはDockerが必要。',
          'ローカル版は4コア以上、RAM 8GB以上。GPUは必須ではありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式ページとライセンス文に基づく記事で、検証はしていません。提供元のベンチマークは掲載しません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Memantoをインストールする前に',
        content: '**使い始める前に次の点を確認してください。**',
        items: [
          'ライセンス：上記のとおり、ローカル基盤の無料利用は単一ノードかつ非商用に限られます。',
          '標準モード：通常の設定ではMemanto Cloudにサインインします。[セキュリティのページ](https://docs.memanto.ai/cloud/security)によると米国（us-east1）で運用されています。',
          '中間モード：ローカルのMemantoとMoorcheh Cloudの組み合わせでは、記憶、検索語、アップロードした文書が提供元に送られます。',
          '認証：同じページによると、Memanto Cloudは現時点でSOC 2 Type II、HIPAA BAA、ISO 27001を取得していません。',
          '本記事の追加点：基盤のライセンス、3つのデータ経路、ローカル要件をまとめました。',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'Memantoとは',
        content: [
          '**Memantoは、他のエージェントの横で動いて学んだ内容を保存する記憶エージェントと説明されています。** 矛盾の指摘、独自ルールによる期限切れ、日次の要約ができます。',
          '記憶はOpen Knowledge FormatのMarkdownで書き出せ、Mem0、Letta、Supermemory、Zep、Hindsightから取り込めます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**Pythonパッケージを導入し、Memanto Cloudか、手元で動かすMemanto localを選びます。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[memanto.ai](https://memanto.ai)',
          },
          {
            '項目': 'インストール',
            '内容': 'pip install memantoの後、memantoを実行',
          },
          {
            '項目': 'ローカル版',
            '内容': 'Docker EngineまたはDocker Desktop、Python 3.10以降、qwen2.5とnomic-embed-textを使うOllamaコンテナ',
          },
          {
            '項目': 'クラウド料金',
            '内容': '[料金ページ](https://memanto.ai/pricing)によるとProは月額$29から。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
          {
            '項目': 'ソースコード',
            '内容': '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto)、Apache 2.0',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'ローカル版は、[要件ページ](https://docs.memanto.ai/on-prem/requirements)によるとWindows 10/11、macOS 12以降、主要なLinuxで動きます。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: ['**以下はREADMEとドキュメントの記載で、いずれも未検証です。**'],
        items: [
          '記憶の保存、呼び出し、回答のコマンド。過去の時点を指定した呼び出しも可能。',
          'ローカルのダッシュボード（memanto ui）、REST API（memanto serve）、MCPサーバー。',
          'Claude Code、Cursor、Codex、GitHub Copilotなどとの接続。',
          'Python、TypeScript、Go向けSDK。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**Ollamaを使う完全ローカル構成では、最初のモデル取得後にデータは外へ出ないとドキュメントは述べています。** OpenAIやCohereを選ぶと内容はその企業に送られます。クラウド版では米国のGoogle Cloudに保存されます。事業者のデータの扱いは[プライバシーポリシー](https://memanto.ai/privacy)に記載されています。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**複数のコーディングエージェントで判断や好みを共有したい開発者。',
          '**向いている：**DockerとOllamaを手元で動かせる個人や研究のプロジェクト。',
          '**向いていない：**無料のローカル本番環境を求める企業や、Dockerが使えないのにデータを手元に置きたい場合。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '違い'],
        rows: [
          {
            'アプリ': '[Hindsight](/ja/power-local-llm/hindsight-review)',
            '違い': 'Ollama、LM Studio、クラウドモデルに対応するMITライセンスのセルフホスト型記憶サーバー。',
          },
          {
            'アプリ': '[Letta](/ja/power-local-llm/letta-review)',
            '違い': '長期記憶を持つエージェントのプロジェクト。',
          },
          {
            'アプリ': '[Cognee](/ja/power-local-llm/cognee-review)',
            '違い': 'ナレッジグラフを構築するオープンソースの記憶エンジン。',
          },
        ],
        note: 'ライセンスや機能は変わるため各プロジェクトで確認してください。Memantoとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Memantoは無料ですか。',
            a: '本体はApache 2.0で無料、ローカル基盤はコミュニティライセンスの範囲で無料です。Memanto Cloudには有料プランがあります。',
          },
          {
            q: 'ローカル版にGPUは必要ですか。',
            a: '要件ページによると不要で、GPUはOllamaを速くするだけです。',
          },
          {
            q: '記憶を持ち出せますか。',
            a: 'はい。Open Knowledge FormatのMarkdownへの書き出しが案内されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Memantoは、複数のコーディングエージェントを使い分け、書き出せる記憶が欲しい人に向きます。個人や研究用途ならローカル構成の説明は充実しています。業務利用では先に基盤のライセンスを確認するか、全体が寛容なライセンスの記憶サーバーと比べてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[memanto.ai](https://memanto.ai) — 公式サイト、料金、プライバシー、2026年12月25日確認。',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto/blob/main/i18n/README_ja.md) — 機能、モード、コマンド。',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — ローカルのMoorchehサーバーとクライアントのライセンス。',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — データの流れ、地域、認証。',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — ローカル版のハードウェアとソフトウェア要件。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Hindsight](/ja/power-local-llm/hindsight-review) — Ollama、LM Studio、クラウドモデルに対応するMITライセンスのセルフホスト型記憶サーバー。',
          '[Letta](/ja/power-local-llm/letta-review) — 長期記憶を持つエージェントのプロジェクト。',
          '[Cognee](/ja/power-local-llm/cognee-review) — ナレッジグラフを構築するオープンソースの記憶エンジン。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。',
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
    title: 'Memanto评测：免费本地后端仅限非商业使用',
    seoTitle: 'Memanto评测：免费的本地后端许可仅限非商业单节点使用',
    intro: 'Memanto是Edge AI Innovations Inc.推出的AI智能体记忆代理，核心代码为Apache 2.0，提供托管云服务和基于Docker与Ollama的本地模式。本文依据2026年12月25日查阅的[Memanto官网](https://memanto.ai)、文档、代码仓库和本地后端许可撰写；PromptQuorum未安装或测试过Memanto。',
    metaDescription: 'Memanto是开源项目，但其本地后端的许可只允许单节点、非商业使用。本文说明三种运行模式、本地硬件要求、云端价格，以及每种模式下数据会发送到哪里。',
    twitterDescription: 'Memanto评测：本地后端许可允许什么、各模式下数据流向何处以及所需硬件。',
    audience: '想让多个编程智能体共享记忆，并需要了解数据去向和许可范围的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Memanto 评测',
    targetKeywords: ['memanto 评测', 'memanto 本地', 'memanto ollama', 'memanto 许可证', 'memanto 本地部署', 'AI智能体 记忆'],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Memanto为AI智能体提供共享记忆，可借助Docker和Ollama完全在自己的电脑上运行。** **核心为Apache 2.0，但本地的Moorcheh后端有单独许可，其中免费版仅限单节点且非商业使用。**',
    quickAnswerTop: {
      zh: {
        question: '能在商业工作中免费使用Memanto的本地模式吗？',
        answer: '按本地后端的免费许可不可以。[Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/)只允许在单个节点上做非商业使用；商业生产环境需向厂商购买Enterprise许可。',
        bullets: [
          'Memanto代码本身为Apache 2.0；限制来自本地使用的Moorcheh服务器。',
          '托管的Memanto Cloud是有自身条款的付费服务。',
          '在工作中使用前请自行阅读许可；本文不构成法律建议。',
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
        label: '安装Memanto之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Memanto是什么？',
        anchor: 'what-is-memanto',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源可确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人群',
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
            text: 'Memanto是一个独立的记忆服务，编程智能体向其写入和读取，从而跨会话记住信息。',
          },
          {
            type: 'plain-terms',
            text: '用pip安装，选择云端或本地，再连接Claude Code、Cursor或Codex等工具。',
          },
        ],
        items: [
          '当前版本0.3.4（2026年12月10日）；所见最新提交为2026年12月18日。',
          '许可证：Memanto为Apache 2.0；本地Moorcheh服务器另有社区许可。',
          '默认是Memanto Cloud；本地模式需要Docker。',
          '本地硬件：至少4核CPU和8GB内存；GPU非必需。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官方页面和许可文本撰写；未实测，也不转述厂商的基准测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Memanto之前',
        content: '**依赖它之前请核对以下几点。**',
        items: [
          '许可：如上所述，本地后端仅在单节点、非商业用途下免费。',
          '默认模式：常规设置会登录Memanto Cloud，据[安全页面](https://docs.memanto.ai/cloud/security)托管在美国（us-east1）。',
          '中间模式：本地Memanto配合Moorcheh Cloud仍会把记忆、查询和上传的文档发送到厂商服务器。',
          '认证：同一页面称Memanto Cloud目前没有SOC 2 Type II、HIPAA BAA或ISO 27001。',
          '本页的补充：后端许可、三条数据路径和本地要求集中说明。',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'Memanto是什么？',
        content: [
          '**Memanto自称记忆代理：与其他智能体并行运行，保存它们学到的内容。** 它可以提示矛盾、按你制定的规则让旧记忆过期，并生成每日摘要。',
          '记忆可导出为Open Knowledge Format的Markdown，也可从Mem0、Letta、Supermemory、Zep或Hindsight导入。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**安装Python包，然后选择Memanto Cloud，或选择在本机运行的Memanto local。**'],
        columns: ['项目', '说明'],
        rows: [
          {
            '项目': '官方网站',
            '说明': '[memanto.ai](https://memanto.ai)',
          },
          {
            '项目': '安装',
            '说明': 'pip install memanto，然后运行memanto',
          },
          {
            '项目': '本地模式',
            '说明': 'Docker Engine或Docker Desktop、Python 3.10及以上、运行qwen2.5和nomic-embed-text的Ollama容器',
          },
          {
            '项目': '云端价格',
            '说明': '据[价格页](https://memanto.ai/pricing)，Pro每月$29起',
          },
          {
            '项目': '源代码',
            '说明': '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto)，Apache 2.0',
          },
          {
            '项目': '隐私政策',
            '说明': '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: '据[要求页面](https://docs.memanto.ai/on-prem/requirements)，本地模式支持Windows 10/11、macOS 12及以上和多种Linux发行版。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: ['**以下内容来自README和文档，均未经实测。**'],
        items: [
          '记忆、召回和基于记忆回答的命令，支持按过去某一时间点召回。',
          '本地仪表板（memanto ui）、REST API（memanto serve）和MCP服务器。',
          '连接Claude Code、Cursor、Codex、GitHub Copilot等编程工具。',
          'Python、TypeScript和Go的SDK。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**文档称，在使用Ollama的完全本地模式下，首次下载模型后数据不会离开本机。** 若选择OpenAI或Cohere作为提供方，内容会发给相应公司。云端模式下记忆保存在美国的Google Cloud上。公司自身的数据处理见[隐私政策](https://memanto.ai/privacy)。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**使用多个编程智能体、希望共享决定和偏好的开发者。',
          '**适合：**能在本地运行Docker和Ollama的个人或研究项目。',
          '**不适合：**想要免费本地生产环境的企业，或无法使用Docker却要求数据留在本机的情况。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '区别'],
        rows: [
          {
            '应用': '[Hindsight](/zh/power-local-llm/hindsight-review)',
            '区别': 'MIT许可的自托管记忆服务器，支持Ollama、LM Studio或云端模型。',
          },
          {
            '应用': '[Letta](/zh/power-local-llm/letta-review)',
            '区别': '围绕长期记忆智能体的项目。',
          },
          {
            '应用': '[Cognee](/zh/power-local-llm/cognee-review)',
            '区别': '构建知识图谱的开源记忆引擎。',
          },
        ],
        note: '许可和功能会变化，请查阅各项目。均未与Memanto做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Memanto免费吗？',
            a: 'Memanto代码按Apache 2.0免费，本地后端在其社区许可范围内免费。Memanto Cloud有付费套餐。',
          },
          {
            q: '本地模式需要GPU吗？',
            a: '据要求页面不需要；GPU只用于加速Ollama。',
          },
          {
            q: '能把记忆带走吗？',
            a: '可以，项目文档说明可导出为Open Knowledge Format的Markdown。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Memanto适合在多个编程智能体之间切换、希望拥有可导出记忆的人。个人或研究用途下，本地方案文档完善。商业使用应先弄清后端许可，或对比整套组件都采用宽松许可的记忆服务器。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[memanto.ai](https://memanto.ai) — 官网、价格与隐私页面，查阅于2026年12月25日。',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto/blob/main/i18n/README_zh-CN.md) — 功能、模式与命令。',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — 本地Moorcheh服务器与客户端的许可。',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — 数据流向、托管区域与认证。',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — 本地模式的软硬件要求。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Hindsight](/zh/power-local-llm/hindsight-review) — MIT许可的自托管记忆服务器，支持Ollama、LM Studio或云端模型。',
          '[Letta](/zh/power-local-llm/letta-review) — 围绕长期记忆智能体的项目。',
          '[Cognee](/zh/power-local-llm/cognee-review) — 构建知识图谱的开源记忆引擎。',
          '[本地AI软件目录](/zh/directory) — 本地AI工具的完整目录。',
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
    title: 'مراجعة Memanto: خلفيته المجانية للاستخدام غير التجاري',
    seoTitle: 'مراجعة Memanto: خلفيته المجانية للاستخدام غير التجاري',
    intro: 'Memanto وكيل ذاكرة لوكلاء الذكاء الاصطناعي من Edge AI Innovations Inc.، بنواة برخصة Apache 2.0 وخدمة سحابية مستضافة ووضع محلي عبر Docker وOllama. تعتمد هذه المراجعة على [موقع Memanto](https://memanto.ai) ووثائقه ومستودعه ورخصة الخلفية المحلية المقروءة في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.',
    metaDescription: 'Memanto مفتوح المصدر، لكن خلفيته المحلية مرخصة لعقدة واحدة واستخدام غير تجاري فقط. الأوضاع والمتطلبات والحدود.',
    twitterDescription: 'مراجعة Memanto: ما تسمح به رخصة الخلفية المحلية، وأين تذهب بياناتك في كل وضع، والعتاد المطلوب.',
    audience: 'المطورون الذين يريدون ذاكرة مشتركة لوكلاء البرمجة ويحتاجون إلى معرفة مسار البيانات وحدود الرخصة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Memanto',
    targetKeywords: [
      'مراجعة memanto',
      'memanto محلي',
      'memanto ollama',
      'رخصة memanto',
      'memanto on-prem',
      'ذاكرة وكلاء الذكاء الاصطناعي',
    ],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**يضيف Memanto ذاكرة مشتركة إلى وكلاء الذكاء الاصطناعي، ويمكنه العمل كليًا على جهازك عبر Docker وOllama.** **النواة برخصة Apache 2.0، لكن لخلفية Moorcheh المحلية رخصة خاصة، والمجانية منها لعقدة واحدة واستخدام غير تجاري فقط.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني استخدام الوضع المحلي من Memanto مجانًا في عمل تجاري؟',
        answer: 'لا بموجب الرخصة المجانية للخلفية المحلية. فرخصة [Moorcheh Community Edition](https://pypi.org/project/moorcheh-client/) لا تسمح إلا بعقدة واحدة ولأغراض غير تجارية؛ أما الإنتاج التجاري فيحتاج رخصة Enterprise من المورّد.',
        bullets: [
          'شيفرة Memanto نفسها برخصة Apache 2.0؛ والقيد على خادم Moorcheh المستخدم محليًا.',
          'أما Memanto Cloud المستضاف فخدمة مدفوعة بشروطها الخاصة.',
          'اقرأ الرخصة قبل الاستخدام في العمل؛ وهذا ليس استشارة قانونية.',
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
        label: 'قبل تثبيت Memanto',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Memanto؟',
        anchor: 'what-is-memanto',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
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
        label: 'لمن يصلح ولمن لا يصلح',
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
            text: 'Memanto خدمة ذاكرة منفصلة يكتب فيها وكلاء البرمجة ويقرؤون منها ليتذكروا بين الجلسات.',
          },
          {
            type: 'plain-terms',
            text: 'تثبته عبر pip وتختار السحابة أو المحلي وتربط أدوات مثل Claude Code أو Cursor أو Codex.',
          },
        ],
        items: [
          'الإصدار الحالي 0.3.4 بتاريخ 10 ديسمبر 2026؛ وآخر تعديل مرصود 18 ديسمبر 2026.',
          'الرخصة: Apache 2.0 لـ Memanto، ورخصة مجتمعية منفصلة لخادم Moorcheh المحلي.',
          'الافتراضي Memanto Cloud؛ والوضع المحلي يحتاج Docker.',
          'العتاد محليًا: 4 أنوية و8 GB من الذاكرة على الأقل؛ ولا يشترط معالج رسوميات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مبنية على الصفحات الرسمية ونصوص الرخص دون اختبار، ولا نكرر معايير الأداء الخاصة بالشركة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Memanto',
        content: '**تحقق من هذه النقاط قبل الاعتماد عليه.**',
        items: [
          'الرخصة: الخلفية المحلية مجانية لعقدة واحدة ودون استخدام تجاري، كما ورد أعلاه.',
          'الوضع الافتراضي: الإعداد العادي يسجلك في Memanto Cloud المستضاف في الولايات المتحدة (us-east1) حسب [صفحة الأمان](https://docs.memanto.ai/cloud/security).',
          'الوضع الوسيط: Memanto المحلي مع Moorcheh Cloud يرسل الذكريات والاستعلامات والمستندات إلى خوادم المورّد.',
          'الشهادات: تذكر الصفحة نفسها أن Memanto Cloud لا يحمل حاليًا SOC 2 Type II أو HIPAA BAA أو ISO 27001.',
          'ما تضيفه هذه الصفحة: رخصة الخلفية ومسارات البيانات الثلاثة والمتطلبات المحلية معًا.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'ما هو Memanto؟',
        content: [
          '**يصف Memanto نفسه بأنه وكيل ذاكرة يعمل إلى جانب وكلائك ويحفظ ما يتعلمونه.** ويمكنه التنبيه إلى التناقضات، وإنهاء صلاحية الذكريات القديمة حسب قواعدك، وكتابة ملخصات يومية.',
          'وتُصدَّر الذكريات بصيغة Markdown وفق Open Knowledge Format، وتُستورد من Mem0 وLetta وSupermemory وZep وHindsight.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**ثبّت حزمة Python ثم اختر Memanto Cloud، أو Memanto local للتشغيل على جهازك.**'],
        columns: ['البند', 'التفاصيل'],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[memanto.ai](https://memanto.ai)',
          },
          {
            'البند': 'التثبيت',
            'التفاصيل': 'pip install memanto ثم شغّل memanto',
          },
          {
            'البند': 'الوضع المحلي',
            'التفاصيل': 'Docker Engine أو Docker Desktop وPython 3.10 أو أحدث وحاوية Ollama مع qwen2.5 وnomic-embed-text',
          },
          {
            'البند': 'سعر السحابة',
            'التفاصيل': 'خطة Pro من $29 شهريًا حسب [صفحة الأسعار](https://memanto.ai/pricing)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto)، Apache 2.0',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: 'يعمل الوضع المحلي على Windows 10 أو 11 وmacOS 12 أو أحدث وعدة توزيعات Linux حسب [صفحة المتطلبات](https://docs.memanto.ai/on-prem/requirements).',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: ['**ما يلي مأخوذ من README والوثائق، ولم يُختبر أي منه.**'],
        items: [
          'أوامر للحفظ والاسترجاع والإجابة من الذاكرة، مع الاسترجاع حسب تاريخ سابق.',
          'لوحة محلية (memanto ui) وواجهة REST ‏(memanto serve) وخادم MCP.',
          'موصلات لـ Claude Code وCursor وCodex وGitHub Copilot وأدوات برمجة أخرى.',
          'حزم تطوير لـ Python وTypeScript وGo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**تقول الوثائق إنه في الوضع المحلي الكامل مع Ollama لا تغادر أي بيانات جهازك بعد تنزيل النماذج أول مرة.** أما اختيار OpenAI أو Cohere مزوّدًا فيرسل المحتوى إلى تلك الشركة. وفي الوضع السحابي تُخزن الذكريات على Google Cloud في الولايات المتحدة. وتصف [سياسة الخصوصية](https://memanto.ai/privacy) تعامل الشركة مع البيانات.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**يناسب:** المطورين الذين يستخدمون عدة وكلاء برمجة ويريدون مشاركة القرارات والتفضيلات.',
          '**يناسب:** المشاريع الشخصية أو البحثية القادرة على تشغيل Docker وOllama.',
          '**لا يناسب:** شركة تريد إنتاجًا محليًا مجانيًا، أو من لا يستطيع تشغيل Docker ويريد بقاء البيانات على جهازه.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'وجه الاختلاف'],
        rows: [
          {
            'التطبيق': '[Hindsight](/ar/power-local-llm/hindsight-review)',
            'وجه الاختلاف': 'خادم ذاكرة مستضاف ذاتيًا برخصة MIT يعمل مع Ollama أو LM Studio أو النماذج السحابية.',
          },
          {
            'التطبيق': '[Letta](/ar/power-local-llm/letta-review)',
            'وجه الاختلاف': 'مشروع لوكلاء بذاكرة طويلة المدى.',
          },
          {
            'التطبيق': '[Cognee](/ar/power-local-llm/cognee-review)',
            'وجه الاختلاف': 'محرك ذاكرة مفتوح المصدر يبني رسمًا معرفيًا.',
          },
        ],
        note: 'تتغير الرخص والميزات؛ تحقق من كل مشروع. ولم يُختبر أي منها مقابل Memanto.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Memanto مجاني؟',
            a: 'شيفرة Memanto مجانية برخصة Apache 2.0، والخلفية المحلية مجانية ضمن رخصتها المجتمعية. ولـ Memanto Cloud خطط مدفوعة.',
          },
          {
            q: 'هل يحتاج الوضع المحلي معالج رسوميات؟',
            a: 'لا حسب صفحة المتطلبات؛ فهو يسرّع Ollama فقط.',
          },
          {
            q: 'هل يمكنني نقل ذكرياتي؟',
            a: 'نعم، يوثق المشروع التصدير إلى Markdown بصيغة Open Knowledge Format.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يهم Memanto من ينتقل بين وكلاء البرمجة ويريد ذاكرة قابلة للتصدير. وللاستخدام الخاص أو البحثي الطريق المحلي موثق جيدًا. أما في العمل التجاري فاحسم رخصة الخلفية أولًا، أو قارن خادم ذاكرة تكون كل مكوناته برخصة متساهلة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[memanto.ai](https://memanto.ai) — الموقع والأسعار والخصوصية، قُرئت في 25 ديسمبر 2026.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto) — الميزات والأوضاع والأوامر.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — رخصة خادم Moorcheh المحلي وعميله.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — مسار البيانات ومنطقة الاستضافة والشهادات.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — متطلبات العتاد والبرمجيات للوضع المحلي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Hindsight](/ar/power-local-llm/hindsight-review) — خادم ذاكرة مستضاف ذاتيًا برخصة MIT يعمل مع Ollama أو LM Studio أو النماذج السحابية.',
          '[Letta](/ar/power-local-llm/letta-review) — مشروع لوكلاء بذاكرة طويلة المدى.',
          '[Cognee](/ar/power-local-llm/cognee-review) — محرك ذاكرة مفتوح المصدر يبني رسمًا معرفيًا.',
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
    title: 'Memanto 리뷰: 무료 로컬 백엔드는 비상업 용도로 제한',
    seoTitle: 'Memanto 리뷰: 무료 로컬 백엔드는 비상업 용도로 제한',
    intro: 'Memanto는 Edge AI Innovations Inc.가 만든 AI 에이전트용 메모리 에이전트로, 핵심 코드는 Apache 2.0이며 호스팅 클라우드와 Docker·Ollama 기반 로컬 모드를 제공합니다. 이 리뷰는 2026년 12월 25일에 확인한 [Memanto 웹사이트](https://memanto.ai), 문서, 저장소, 로컬 백엔드 라이선스를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Memanto는 오픈 소스지만 로컬 백엔드는 단일 노드·비상업 용도로만 라이선스가 부여됩니다. 세 가지 모드와 로컬 요구 사양, 데이터 흐름을 정리합니다.',
    twitterDescription: 'Memanto 리뷰: 로컬 백엔드 라이선스 범위, 모드별 데이터 흐름, 필요한 하드웨어.',
    audience: '코딩 에이전트들이 메모리를 공유하길 원하며 데이터 흐름과 라이선스 범위를 알아야 하는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Memanto 리뷰',
    targetKeywords: ['memanto 리뷰', 'memanto 로컬', 'memanto ollama', 'memanto 라이선스', 'memanto 온프레미스', 'AI 에이전트 메모리'],
    current_models_mentioned: ['qwen2.5', 'nomic-embed-text'],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Memanto는 AI 에이전트에 공유 메모리를 더하며 Docker와 Ollama로 내 컴퓨터에서만 실행할 수도 있습니다.** **핵심은 Apache 2.0이지만 로컬 Moorcheh 백엔드에는 별도 라이선스가 있어 무료로는 단일 노드·비상업 용도로만 허용됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Memanto의 로컬 모드를 상업 업무에 무료로 쓸 수 있습니까?',
        answer: '로컬 백엔드의 무료 라이선스로는 안 됩니다. [Moorcheh Community Edition License](https://pypi.org/project/moorcheh-client/)는 단일 노드의 비상업 용도만 허용하며, 상업 운영에는 공급사의 Enterprise 라이선스가 필요합니다.',
        bullets: [
          'Memanto 코드 자체는 Apache 2.0이며 제한은 로컬에서 쓰는 Moorcheh 서버에 있습니다.',
          '호스팅 서비스 Memanto Cloud는 자체 약관이 있는 유료 서비스입니다.',
          '업무에 쓰기 전에 라이선스를 직접 확인하십시오. 법률 자문이 아닙니다.',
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
        label: 'Memanto 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Memanto란?',
        anchor: 'what-is-memanto',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 부적합한 사용자',
        anchor: 'who-should-use',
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
            text: 'Memanto는 코딩 에이전트가 쓰고 읽어 세션을 넘어 기억하게 하는 별도의 메모리 서비스입니다.',
          },
          {
            type: 'plain-terms',
            text: 'pip로 설치해 클라우드나 로컬을 고르고 Claude Code, Cursor, Codex 같은 도구를 연결합니다.',
          },
        ],
        items: [
          '최신 버전은 2026년 12월 10일의 0.3.4이며, 확인한 최근 커밋은 2026년 12월 18일입니다.',
          '라이선스는 Memanto가 Apache 2.0이고, 로컬 Moorcheh 서버는 별도 커뮤니티 라이선스입니다.',
          '기본값은 Memanto Cloud이며 로컬 모드에는 Docker가 필요합니다.',
          '로컬 사양은 CPU 4코어, RAM 8GB 이상이며 GPU는 필수가 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 페이지와 라이선스 원문을 바탕으로 했으며 테스트하지 않았고, 제작사의 벤치마크는 옮기지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Memanto 설치 전에',
        content: '**사용을 결정하기 전에 다음을 확인하십시오.**',
        items: [
          '라이선스: 위에서 설명한 대로 로컬 백엔드는 단일 노드·비상업 용도에서만 무료입니다.',
          '기본 모드: 일반 설정은 Memanto Cloud에 로그인하며, [보안 문서](https://docs.memanto.ai/cloud/security)에 따르면 미국(us-east1)에서 호스팅됩니다.',
          '중간 모드: 로컬 Memanto와 Moorcheh Cloud 조합은 기억, 검색어, 업로드 문서를 공급사 서버로 보냅니다.',
          '인증: 같은 문서에 따르면 Memanto Cloud는 현재 SOC 2 Type II, HIPAA BAA, ISO 27001을 보유하지 않습니다.',
          '이 페이지의 추가 내용: 백엔드 라이선스, 세 가지 데이터 경로, 로컬 요구 사항을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-memanto',
        title: 'Memanto란?',
        content: [
          '**Memanto는 다른 에이전트 옆에서 실행되며 그들이 배운 것을 저장하는 메모리 에이전트라고 설명합니다.** 모순을 알려 주고, 직접 만든 규칙에 따라 오래된 기억을 만료시키며, 일일 요약을 작성합니다.',
          '기억은 Open Knowledge Format의 Markdown으로 내보낼 수 있고 Mem0, Letta, Supermemory, Zep, Hindsight에서 가져올 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**Python 패키지를 설치한 뒤 Memanto Cloud를 쓰거나 내 컴퓨터에서 실행하는 Memanto local을 선택합니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '공식 웹사이트',
            '내용': '[memanto.ai](https://memanto.ai)',
          },
          {
            '항목': '설치',
            '내용': 'pip install memanto 후 memanto 실행',
          },
          {
            '항목': '로컬 모드',
            '내용': 'Docker Engine 또는 Docker Desktop, Python 3.10 이상, qwen2.5와 nomic-embed-text를 쓰는 Ollama 컨테이너',
          },
          {
            '항목': '클라우드 요금',
            '내용': '[요금 페이지](https://memanto.ai/pricing) 기준 Pro 월 $29부터. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
          {
            '항목': '소스 코드',
            '내용': '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto), Apache 2.0',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[memanto.ai/privacy](https://memanto.ai/privacy)',
          },
        ],
        note: '[요구 사항 문서](https://docs.memanto.ai/on-prem/requirements)에 따르면 로컬 모드는 Windows 10/11, macOS 12 이상, 여러 Linux 배포판에서 실행됩니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: ['**아래 내용은 README와 문서에서 가져왔으며 테스트하지 않았습니다.**'],
        items: [
          '기억 저장, 불러오기, 기억 기반 답변 명령. 과거 시점 기준 조회도 가능합니다.',
          '로컬 대시보드(memanto ui), REST API(memanto serve), MCP 서버.',
          'Claude Code, Cursor, Codex, GitHub Copilot 등 코딩 도구 연결.',
          'Python, TypeScript, Go SDK.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**문서에 따르면 Ollama를 쓰는 완전 로컬 모드에서는 첫 모델 내려받기 이후 데이터가 컴퓨터 밖으로 나가지 않습니다.** OpenAI나 Cohere를 제공자로 고르면 내용이 해당 회사로 전송됩니다. 클라우드 모드에서는 미국의 Google Cloud에 저장됩니다. 회사의 데이터 처리는 [개인정보 처리방침](https://memanto.ai/privacy)에 설명되어 있습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 여러 코딩 에이전트를 쓰며 결정과 선호를 공유하려는 개발자.',
          '**적합:** Docker와 Ollama를 로컬에서 돌릴 수 있는 개인·연구 프로젝트.',
          '**부적합:** 무료 로컬 운영 환경을 원하는 기업, 또는 Docker를 쓸 수 없는데 데이터를 내 컴퓨터에 두려는 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '차이점'],
        rows: [
          {
            '앱': '[Hindsight](/ko/power-local-llm/hindsight-review)',
            '차이점': 'Ollama, LM Studio, 클라우드 모델과 쓰는 MIT 라이선스 자체 호스팅 메모리 서버입니다.',
          },
          {
            '앱': '[Letta](/ko/power-local-llm/letta-review)',
            '차이점': '장기 기억을 가진 에이전트 프로젝트입니다.',
          },
          {
            '앱': '[Cognee](/ko/power-local-llm/cognee-review)',
            '차이점': '지식 그래프를 만드는 오픈 소스 메모리 엔진입니다.',
          },
        ],
        note: '라이선스와 기능은 바뀔 수 있으니 각 프로젝트에서 확인하십시오. Memanto와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Memanto는 무료입니까?',
            a: 'Memanto 코드는 Apache 2.0으로 무료이고 로컬 백엔드는 커뮤니티 라이선스 범위에서 무료입니다. Memanto Cloud에는 유료 요금제가 있습니다.',
          },
          {
            q: '로컬 모드에 GPU가 필요합니까?',
            a: '요구 사항 문서에 따르면 필요 없으며 GPU는 Ollama 속도만 높입니다.',
          },
          {
            q: '기억을 옮길 수 있습니까?',
            a: '네, Open Knowledge Format의 Markdown 내보내기가 문서화되어 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Memanto는 여러 코딩 에이전트를 오가며 내보낼 수 있는 메모리를 원하는 사람에게 맞습니다. 개인이나 연구 용도라면 로컬 구성 문서가 잘 갖춰져 있습니다. 업무용이라면 먼저 백엔드 라이선스를 확인하거나, 전체 구성이 관대한 라이선스인 메모리 서버와 비교하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[memanto.ai](https://memanto.ai) — 웹사이트, 요금, 개인정보 페이지, 2026년 12월 25일 확인.',
          '[moorcheh-ai/memanto](https://github.com/moorcheh-ai/memanto) — 기능, 모드, 명령.',
          '[Moorcheh Community Edition license](https://pypi.org/project/moorcheh-client/) — 로컬 Moorcheh 서버와 클라이언트의 라이선스.',
          '[Security and data flow](https://docs.memanto.ai/cloud/security) — 데이터 흐름, 리전, 인증.',
          '[On-prem requirements](https://docs.memanto.ai/on-prem/requirements) — 로컬 모드의 하드웨어·소프트웨어 요구 사항.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Hindsight](/ko/power-local-llm/hindsight-review) — Ollama, LM Studio, 클라우드 모델과 쓰는 MIT 라이선스 자체 호스팅 메모리 서버입니다.',
          '[Letta](/ko/power-local-llm/letta-review) — 장기 기억을 가진 에이전트 프로젝트입니다.',
          '[Cognee](/ko/power-local-llm/cognee-review) — 지식 그래프를 만드는 오픈 소스 메모리 엔진입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
