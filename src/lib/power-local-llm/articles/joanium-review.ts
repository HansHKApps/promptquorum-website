// Joanium Review: noncommercial licence, offline needs Ollama or LM Studio
// Slug: joanium-review
// Companion to: 5ire-review, msty-review, jan-review
// Sources (all read 2026-12-25, no hands-on testing): joanium.com (home, download page; robots.txt returned 404 so no restriction), joanium.com/terms (terms and privacy summary), github.com/Joanium/Joanium (README, LICENSE PolyForm Noncommercial 1.0.0, CHANGELOG 2026.1225.0, Docs/Providers.md, Docs/ComputerUse.md, Docs/Security.md).
// Developer Joel Jolly named in LICENSE; no company, address or country on the terms page or in the repository: no HQ flag. No prices typed in the article; no US-dollar amounts to localise.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://www.joanium.com/',
      nugget: {
        angle: 'free only for noncommercial use, offline needs Ollama or LM Studio',
        fact: 'The terms page and README say Joanium is source-available under PolyForm Noncommercial 1.0.0 (not open source), commercial use needs a separate paid licence from the developer, and going fully offline requires running Ollama or LM Studio.',
        sourceUrl: 'https://joanium.com/terms',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Easiest Desktop Apps',
      title: 'Joanium Is Free Only for Noncommercial Use, and Offline Needs Ollama or LM Studio',
      seoTitle: 'Before You Install Joanium: Noncommercial Licence',
      intro: '[Joanium](https://www.joanium.com/) is a desktop AI assistant for Windows, macOS and Linux that chats with cloud or local models, runs scheduled agents and connects to tools through MCP. Version 2026.1225.0 is dated 25 December 2026. This review reflects the maker\'s website and terms page and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested the app.',
      metaDescription: 'Joanium is free only for noncommercial use, and offline mode needs Ollama or LM Studio. What the desktop agent does, its limits, privacy and alternatives.',
      twitterDescription: 'Joanium is free only for noncommercial use, and offline mode needs Ollama or LM Studio. What the desktop agent does, its limits, privacy and alternatives.',
      audience: 'Desktop users who want to know what Joanium costs, which licence applies, how local models via Ollama or LM Studio work, what the sources say about privacy, and which claims stay unconfirmed.',
      readTime: '6 min read',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Joanium review',
      targetKeywords: [
        'joanium review',
        'joanium ai',
        'joanium desktop app',
        'joanium license',
        'joanium vs 5ire',
        'local ai desktop agent ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium (version 2026.1225.0) is a desktop AI assistant that works with cloud models using your own API keys or with local models through Ollama or LM Studio.** **It is source-available under a noncommercial licence, so business use needs a separate paid licence from the developer.**',
      quickAnswerTop: {
        en: {
          question: 'What do I need to run Joanium?',
          answer: 'Windows 10 or later (64-bit), macOS 11 or later, or a 64-bit Linux AppImage, per the download page. For local models you also run Ollama or LM Studio; for cloud models you bring your own API key.',
          bullets: [
            'Install: Joanium.exe, Joanium.dmg or Joanium.AppImage from the download page, about 150 to 170 MB per the site.',
            'Local models: Ollama and LM Studio are the two local providers listed in the repository docs.',
            'Cloud models: your own keys; prompts go from your device to the provider you choose, per the terms page.',
            'Licence: PolyForm Noncommercial 1.0.0; free for personal, educational and other noncommercial use.',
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
          label: 'Before You Install Joanium',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is Joanium?',
          anchor: 'what-is-joanium',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Key Features',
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
              text: 'Joanium is a desktop app that combines a chat window for AI models with scheduled background agents, messaging channels and tool integrations.',
            },
            {
              type: 'plain-terms',
              text: 'You install it on your computer, add a model provider (a cloud one with your own key, or Ollama or LM Studio running locally), and then chat with it or let saved agents run on a schedule.',
            },
          ],
          items: [
            'Maintenance: the changelog dates version 2026.1225.0 on 25 December 2026 and a fix commit from 18 December 2026 follows earlier releases, so no stale-project warning applies.',
            'Licence: PolyForm Noncommercial 1.0.0; the terms page calls it source-available, not open source.',
            'Platforms: Windows, macOS and Linux installers on the website; no phone app is listed.',
            'Price: the site says free to install, with no subscription; cloud model costs are billed by your provider.',
            'Basis: the maker\'s website, terms page and GitHub files, read on 25 December 2026, with no hands-on testing.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum has not installed, run or benchmarked Joanium. Statements about offline use, privacy and integrations are the maker\'s own.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install Joanium',
          content: [
            '**Joanium is free only for noncommercial use, and its "fully offline" claim depends on running Ollama or LM Studio yourself.**',
          ],
          items: [
            'Licence: the [terms page](https://joanium.com/terms) says the code is source-available under the PolyForm Noncommercial License 1.0.0, not open source. Personal, research and hobby use is free; the README says commercial use needs a separate paid licence from the developer.',
            'Offline use: the README says you can go fully offline with Ollama or LM Studio. With a cloud provider, the terms page says messages go directly from your device to that provider, whose own privacy policy applies.',
            'Provider count: the website says 28 providers, the README says 10+, and the repository docs count 35 provider definitions; PromptQuorum did not reconcile them.',
            'Agent powers: the repository docs list computer-use tools (screenshots, mouse, keyboard, clipboard and window control), scheduled agents and messaging channels. Check what each one may do before you turn it on; PromptQuorum has not tested their safeguards.',
            'Signing and updates: the download page mentions no code signing, checksums or update checks, and PromptQuorum did not check them.',
            'Alternatives: [5ire](/power-local-llm/5ire-review), [Msty](/power-local-llm/msty-review) or [Jan](/power-local-llm/jan-review) for desktop chat with local models.',
          ],
          note: 'Read on 25 December 2026 from joanium.com and github.com/Joanium/Joanium. PromptQuorum has not installed or tested Joanium.',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'What Is Joanium?',
          content: [
            '**Joanium is an Electron desktop app that the maker calls a local-first AI desktop agent.** Per the README it offers multi-model chat, background agents that run saved prompts on a schedule, messaging channels (Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost), integrations with GitHub, Gmail, Google Drive, Calendar, Sheets and Docs, MCP support, personas, skills, long-term memory and project workspaces.',
            'Per the terms page the app has no account system and no backend of its own. The code is published at [Joanium/Joanium](https://github.com/Joanium/Joanium) under the name of its developer, Joel Jolly, who is named in the licence file; no company is named.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**Joanium offers a free installer for Windows, macOS and Linux on its download page.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[joanium.com](https://www.joanium.com/) — official site with docs and a marketplace',
            },
            {
              Option: 'Windows 10 or later, 64-bit',
              Details: '[Download .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              Option: 'macOS 11 or later, universal',
              Details: '[Download .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              Option: 'Linux, x86_64',
              Details: '[Download .AppImage](https://www.joanium.com/download) — Linux AppImage',
            },
            {
              Option: 'Source code',
              Details: '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              Option: 'Privacy policy',
              Details: '[joanium.com/terms](https://joanium.com/terms) — terms of use and privacy summary',
            },
            {
              Option: 'Price',
              Details: 'Free to install; cloud model use is billed by your provider; commercial use needs a separate paid licence',
            },
          ],
          note: 'Version reviewed: 2026.1225.0, dated 25 December 2026 in the [changelog](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md), which is the latest upstream update at the time of checking. The download page showed no version number.',
        },
        features: {
          id: 'key-features',
          title: 'Key Features',
          content: [
            'Every item below comes from the README, repository docs or the maker\'s pages; none has been tested.',
          ],
          items: [
            '**Models.** Chat with cloud providers using your own keys, or with local models through Ollama and LM Studio, the two local providers in the repository docs.',
            '**Background agents.** Reusable prompts that run on a schedule, such as a morning summary of GitHub issues sent to Slack, per the README example.',
            '**Channels and integrations.** Replies through Telegram, WhatsApp, Discord, Slack, Zulip and Mattermost, plus GitHub, Gmail, Google Drive, Calendar, Sheets and Docs tools.',
            '**MCP, personas and skills.** Any MCP-compatible server can be connected; personas and markdown skills ship pre-installed, and a marketplace hosts community ones.',
            '**Computer use and security.** The docs list tools for screenshots, mouse, keyboard, clipboard and windows, and an app lock with password hashing and lockout after failed attempts.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**Individuals, students and hobbyists** who want one desktop app for cloud and local models and can use a noncommercial licence.',
            '**Charities, schools, public research bodies and government institutions,** which PolyForm Noncommercial 1.0.0 lists among the permitted noncommercial organizations, per the licence text.',
            '**People already running Ollama or LM Studio** who want a chat window, scheduled agents and MCP on top.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            '**Offline and privacy claims.** The README says "fully offline" and that data never leaves the device; PromptQuorum did not audit the code or network traffic, and cloud providers receive your prompts.',
            '**Integrations and agents.** No Gmail, Drive, channel or scheduled-agent feature was run, so how they behave and what they can access is untested.',
            '**Provider and open-source wording.** The provider count differs between sources, and the README\'s comparison table says "open source" while the same README and the terms page say source-available.',
            '**Maker and location.** The sources name the developer but no company, address or country, so no headquarters flag is set.',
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
              App: '[5ire](/power-local-llm/5ire-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / Apache 2.0 (modified)',
              'Key difference': 'Desktop chat client with MCP tools; licence allows more than noncommercial use',
            },
            {
              App: '[Msty](/power-local-llm/msty-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free plan and paid plan / closed source',
              'Key difference': 'Chat client with built-in local model management; closed source',
            },
            {
              App: '[Jan](/power-local-llm/jan-review)',
              Platforms: 'Windows, macOS, Linux',
              'Price / license': 'Free / Apache 2.0 (variant)',
              'Key difference': 'Chat app that runs local models itself; licence is not noncommercial',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Is Joanium free for business use?',
              a: 'No licence for commercial use is included. The README says it is free for personal, educational and noncommercial use and that commercial use needs a separate paid licence from the developer.',
            },
            {
              q: 'Can Joanium run fully offline?',
              a: 'The README says yes with Ollama or LM Studio. Cloud providers need internet and your own API key.',
            },
            {
              q: 'Which platforms does Joanium run on?',
              a: 'Windows 10 or later (64-bit), macOS 11 or later and Linux x86_64 via an AppImage, per the download page. No phone app is listed.',
            },
            {
              q: 'Does Joanium collect telemetry?',
              a: 'The terms page says there is no analytics, crash reporting or telemetry, and that conversations and API keys stay in local storage. PromptQuorum has not verified this.',
            },
            {
              q: 'What is the latest version of Joanium?',
              a: 'The changelog lists 2026.1225.0 dated 25 December 2026, and the repository carries a tag with the same version. Checked on 25 December 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Joanium is a source-available desktop AI assistant for Windows, macOS and Linux that pairs chat with cloud or local models, scheduled agents, messaging channels and MCP. It was last updated on 25 December 2026. It suits individuals, students and hobbyists who accept a noncommercial licence and run their own models or keys. Against that, business use needs a separate licence, offline use depends on Ollama or LM Studio, the sources disagree on the provider count, no company or location is named, and the privacy and offline statements are the maker\'s own.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Joanium website](https://www.joanium.com/) — product description, platforms and price, read on 25 December 2026.',
            '[Joanium download page](https://www.joanium.com/download) — installers, platform requirements and size.',
            '[Joanium terms and privacy](https://joanium.com/terms) — licence summary and data handling.',
            '[Joanium on GitHub](https://github.com/Joanium/Joanium) — README, LICENSE, repository docs and the [changelog](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[5ire](/power-local-llm/5ire-review) — desktop chat client with MCP tools.',
            '[Msty](/power-local-llm/msty-review) — desktop chat client with local model management.',
            '[Jan](/power-local-llm/jan-review) — chat app with its own local model engine.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Joanium Is Free Only for Noncommercial Use, and Offline Needs Ollama or LM Studio',
        description: 'Joanium is free only for noncommercial use, and offline mode needs Ollama or LM Studio. What the desktop agent does, its limits, privacy and alternatives.',
        url: 'https://www.promptquorum.com/power-local-llm/joanium-review',
        inLanguage: 'en',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: authorRef(),
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        educationalLevel: 'Beginner',
        proficiencyLevel: 'Beginner',
        audience: {
          '@type': 'Audience',
          audienceType: 'Desktop users evaluating a local-first AI desktop assistant with optional cloud models',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'Joanium',
          },
          {
            '@type': 'Thing',
            name: 'AI desktop assistant',
          },
          {
            '@type': 'Thing',
            name: 'Local AI with Ollama and LM Studio',
          },
          {
            '@type': 'Thing',
            name: 'Scheduled AI agents and MCP',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/joanium-review',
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
            name: 'Joanium Review',
            item: 'https://www.promptquorum.com/power-local-llm/joanium-review',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joanium ist nur nichtkommerziell kostenlos, und Offline-Betrieb braucht Ollama oder LM Studio',
      seoTitle: 'Vor der Installation von Joanium: Lizenz-Grenzen',
      intro: '[Joanium](https://www.joanium.com/) ist ein KI-Assistent für den Desktop (Windows, macOS und Linux), der mit Cloud- oder lokalen Modellen chattet, geplante Agenten ausführt und sich per MCP mit Werkzeugen verbindet. Version 2026.1225.0 ist auf den 25. Dezember 2026 datiert. Diese Rezension stützt sich auf Website und Nutzungsbedingungen des Entwicklers sowie das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
      metaDescription: 'Joanium ist nur nichtkommerziell kostenlos, Offline-Betrieb braucht Ollama oder LM Studio. Funktionen, Grenzen, Datenschutz und Alternativen im Überblick.',
      twitterDescription: 'Joanium ist nur nichtkommerziell kostenlos, Offline-Betrieb braucht Ollama oder LM Studio. Funktionen, Grenzen, Datenschutz und Alternativen im Überblick.',
      audience: 'Desktop-Nutzer, die wissen möchten, was Joanium kostet, welche Lizenz gilt, wie lokale Modelle über Ollama oder LM Studio funktionieren, was die Quellen zum Datenschutz sagen und welche Aussagen unbestätigt bleiben.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Joanium Rezension',
      targetKeywords: [
        'joanium rezension',
        'joanium ki',
        'joanium desktop app',
        'joanium lizenz',
        'joanium vs 5ire',
        'lokaler ki desktop agent ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium (Version 2026.1225.0) ist ein KI-Assistent für den Desktop, der mit Cloud-Modellen über eigene API-Schlüssel oder mit lokalen Modellen über Ollama oder LM Studio arbeitet.** **Er ist unter einer nichtkommerziellen Lizenz source-available; für geschäftliche Nutzung braucht es eine separate kostenpflichtige Lizenz des Entwicklers.**',
      quickAnswerTop: {
        de: {
          question: 'Was brauche ich, um Joanium zu nutzen?',
          answer: 'Laut Download-Seite Windows 10 oder neuer (64 Bit), macOS 11 oder neuer oder ein 64-Bit-Linux-AppImage. Für lokale Modelle betreiben Sie zusätzlich Ollama oder LM Studio; für Cloud-Modelle bringen Sie Ihren eigenen API-Schlüssel mit.',
          bullets: [
            'Installation: Joanium.exe, Joanium.dmg oder Joanium.AppImage von der Download-Seite, laut Website etwa 150 bis 170 MB.',
            'Lokale Modelle: Ollama und LM Studio sind die beiden lokalen Anbieter in der Repository-Dokumentation.',
            'Cloud-Modelle: eigene Schlüssel; laut Nutzungsbedingungen gehen Prompts von Ihrem Gerät direkt an den gewählten Anbieter.',
            'Lizenz: PolyForm Noncommercial 1.0.0; kostenlos für private, schulische und andere nichtkommerzielle Nutzung.',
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
          label: 'Vor der Installation von Joanium',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist Joanium?',
          anchor: 'what-is-joanium',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Wichtigste Funktionen',
          anchor: 'key-features',
        },
        {
          label: 'Für wen es geeignet ist',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Alternativen und Konkurrenten',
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
              text: 'Joanium ist eine Desktop-App, die ein Chatfenster für KI-Modelle mit geplanten Hintergrund-Agenten, Messaging-Kanälen und Werkzeug-Integrationen verbindet.',
            },
            {
              type: 'plain-terms',
              text: 'Sie installieren sie auf Ihrem Rechner, fügen einen Modellanbieter hinzu (einen Cloud-Anbieter mit eigenem Schlüssel oder lokal laufendes Ollama bzw. LM Studio) und chatten dann oder lassen gespeicherte Agenten nach Zeitplan laufen.',
            },
          ],
          items: [
            'Pflege: Der Changelog datiert Version 2026.1225.0 auf den 25. Dezember 2026, und ein Korrektur-Commit vom 18. Dezember 2026 liegt vor; ein Warnhinweis für veraltete Projekte entfällt.',
            'Lizenz: PolyForm Noncommercial 1.0.0; die Nutzungsbedingungen nennen sie source-available, nicht Open Source.',
            'Plattformen: Installer für Windows, macOS und Linux auf der Website; eine Smartphone-App ist nicht aufgeführt.',
            'Preis: Laut Website kostenlos zu installieren, ohne Abo; Kosten für Cloud-Modelle stellt Ihr Anbieter in Rechnung.',
            'Grundlage: Website, Nutzungsbedingungen und GitHub-Dateien des Entwicklers, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum hat Joanium weder installiert noch ausgeführt oder gemessen. Aussagen zu Offline-Betrieb, Datenschutz und Integrationen stammen vom Entwickler.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von Joanium',
          content: [
            '**Joanium ist nur nichtkommerziell kostenlos, und der Anspruch „vollständig offline“ setzt voraus, dass Sie Ollama oder LM Studio selbst betreiben.**',
          ],
          items: [
            'Lizenz: Laut [Nutzungsbedingungen](https://joanium.com/terms) ist der Code source-available unter der PolyForm Noncommercial License 1.0.0, nicht Open Source. Private, forschende und Hobby-Nutzung ist kostenlos; laut README braucht kommerzielle Nutzung eine separate kostenpflichtige Lizenz des Entwicklers.',
            'Offline-Nutzung: Laut README ist mit Ollama oder LM Studio ein vollständiger Offline-Betrieb möglich. Bei einem Cloud-Anbieter gehen Nachrichten laut Nutzungsbedingungen direkt von Ihrem Gerät an diesen Anbieter, dessen eigene Datenschutzerklärung gilt.',
            'Anzahl der Anbieter: Die Website nennt 28 Anbieter, die README 10+, und die Repository-Dokumentation zählt 35 Anbieterdefinitionen; PromptQuorum hat das nicht abgeglichen.',
            'Fähigkeiten der Agenten: Die Repository-Dokumentation nennt Werkzeuge zur Computersteuerung (Screenshots, Maus, Tastatur, Zwischenablage und Fenstersteuerung), geplante Agenten und Messaging-Kanäle. Prüfen Sie vor dem Einschalten, was jede Funktion darf; PromptQuorum hat deren Schutzmechanismen nicht getestet.',
            'Signierung und Updates: Die Download-Seite erwähnt weder Code-Signierung noch Prüfsummen oder Update-Prüfungen; PromptQuorum hat sie nicht geprüft.',
            'Alternativen: [5ire](/de/power-local-llm/5ire-review), [Msty](/de/power-local-llm/msty-review) oder [Jan](/de/power-local-llm/jan-review) für Desktop-Chat mit lokalen Modellen.',
          ],
          note: 'Am 25. Dezember 2026 auf joanium.com und github.com/Joanium/Joanium gelesen. PromptQuorum hat Joanium weder installiert noch getestet.',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'Was ist Joanium?',
          content: [
            '**Joanium ist eine Electron-Desktop-App, die der Entwickler als lokal orientierten KI-Desktop-Agenten bezeichnet.** Laut README bietet sie Chat mit mehreren Modellen, Hintergrund-Agenten, die gespeicherte Prompts nach Zeitplan ausführen, Messaging-Kanäle (Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost), Integrationen mit GitHub, Gmail, Google Drive, Kalender, Sheets und Docs, MCP-Unterstützung, Personas, Skills, Langzeitgedächtnis und Projekt-Arbeitsbereiche.',
            'Laut Nutzungsbedingungen hat die App kein Kontosystem und kein eigenes Backend. Der Code liegt unter [Joanium/Joanium](https://github.com/Joanium/Joanium); genannt wird sein Entwickler Joel Jolly in der Lizenzdatei, eine Firma wird nicht genannt.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**Joanium bietet auf der Download-Seite einen kostenlosen Installer für Windows, macOS und Linux.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Website',
              Details: '[joanium.com](https://www.joanium.com/) — offizielle Website mit Dokumentation und Marktplatz',
            },
            {
              Option: 'Windows 10 oder neuer, 64 Bit',
              Details: '[Download .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              Option: 'macOS 11 oder neuer, universal',
              Details: '[Download .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              Option: 'Linux, x86_64',
              Details: '[Download .AppImage](https://www.joanium.com/download) — Linux-AppImage',
            },
            {
              Option: 'Quellcode',
              Details: '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              Option: 'Datenschutz',
              Details: '[joanium.com/terms](https://joanium.com/terms) — Nutzungsbedingungen und Datenschutzübersicht',
            },
            {
              Option: 'Preis',
              Details: 'Kostenlos zu installieren; Cloud-Modelle rechnet Ihr Anbieter ab; kommerzielle Nutzung braucht eine separate kostenpflichtige Lizenz',
            },
          ],
          note: 'Geprüfte Version: 2026.1225.0, im [Changelog](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md) auf den 25. Dezember 2026 datiert; das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Die Download-Seite zeigte keine Versionsnummer.',
        },
        features: {
          id: 'key-features',
          title: 'Wichtigste Funktionen',
          content: [
            'Alle Punkte stammen aus README, Repository-Dokumentation oder den Seiten des Entwicklers; keiner wurde getestet.',
          ],
          items: [
            '**Modelle.** Chat mit Cloud-Anbietern über eigene Schlüssel oder mit lokalen Modellen über Ollama und LM Studio, die beiden lokalen Anbieter in der Repository-Dokumentation.',
            '**Hintergrund-Agenten.** Wiederverwendbare Prompts, die nach Zeitplan laufen, etwa eine morgendliche Zusammenfassung von GitHub-Issues in Slack, laut Beispiel in der README.',
            '**Kanäle und Integrationen.** Antworten über Telegram, WhatsApp, Discord, Slack, Zulip und Mattermost sowie Werkzeuge für GitHub, Gmail, Google Drive, Kalender, Sheets und Docs.',
            '**MCP, Personas und Skills.** Jeder MCP-kompatible Server lässt sich anbinden; Personas und Markdown-Skills sind vorinstalliert, und ein Marktplatz bietet Beiträge der Community.',
            '**Computersteuerung und Sicherheit.** Die Dokumentation nennt Werkzeuge für Screenshots, Maus, Tastatur, Zwischenablage und Fenster sowie eine App-Sperre mit Passwort-Hashing und Sperre nach Fehlversuchen.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            '**Privatpersonen, Studierende und Bastler,** die eine Desktop-App für Cloud- und lokale Modelle wünschen und mit einer nichtkommerziellen Lizenz auskommen.',
            '**Wohltätige Organisationen, Schulen, öffentliche Forschungseinrichtungen und Behörden,** die der Lizenztext von PolyForm Noncommercial 1.0.0 als zulässige nichtkommerzielle Organisationen nennt.',
            '**Menschen, die bereits Ollama oder LM Studio betreiben** und darüber ein Chatfenster, geplante Agenten und MCP wünschen.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            '**Aussagen zu Offline-Betrieb und Datenschutz.** Die README sagt „fully offline“ und dass Daten das Gerät nie verlassen; PromptQuorum hat weder Code noch Netzwerkverkehr geprüft, und Cloud-Anbieter erhalten Ihre Prompts.',
            '**Integrationen und Agenten.** Keine Gmail-, Drive-, Kanal- oder Zeitplan-Funktion wurde ausgeführt; Verhalten und Zugriffsrechte sind ungetestet.',
            '**Anzahl der Anbieter und „Open Source“.** Die Quellen nennen unterschiedliche Anbieterzahlen, und die Vergleichstabelle der README sagt „open source“, während dieselbe README und die Nutzungsbedingungen source-available sagen.',
            '**Entwickler und Standort.** Die Quellen nennen den Entwickler, aber weder Firma noch Adresse oder Land; daher gibt es keine Flagge für den Firmensitz.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Alternativen und Konkurrenten',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Wichtigster Unterschied',
          ],
          rows: [
            {
              App: '[5ire](/de/power-local-llm/5ire-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / Apache 2.0 (modifiziert)',
              'Wichtigster Unterschied': 'Desktop-Chat-Client mit MCP-Werkzeugen; Lizenz erlaubt mehr als nichtkommerzielle Nutzung',
            },
            {
              App: '[Msty](/de/power-local-llm/msty-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Gratis-Tarif und Bezahltarif / Closed Source',
              'Wichtigster Unterschied': 'Chat-Client mit eingebauter Verwaltung lokaler Modelle; Closed Source',
            },
            {
              App: '[Jan](/de/power-local-llm/jan-review)',
              Plattformen: 'Windows, macOS, Linux',
              'Preis / Lizenz': 'Kostenlos / Apache 2.0 (Variante)',
              'Wichtigster Unterschied': 'Chat-App, die lokale Modelle selbst ausführt; Lizenz nicht nichtkommerziell',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Ist Joanium für geschäftliche Nutzung kostenlos?',
              a: 'Eine Lizenz für kommerzielle Nutzung ist nicht enthalten. Laut README ist die App für private, schulische und nichtkommerzielle Nutzung kostenlos, und kommerzielle Nutzung braucht eine separate kostenpflichtige Lizenz des Entwicklers.',
            },
            {
              q: 'Kann Joanium vollständig offline laufen?',
              a: 'Laut README ja, mit Ollama oder LM Studio. Cloud-Anbieter brauchen Internet und Ihren eigenen API-Schlüssel.',
            },
            {
              q: 'Auf welchen Plattformen läuft Joanium?',
              a: 'Laut Download-Seite auf Windows 10 oder neuer (64 Bit), macOS 11 oder neuer und Linux x86_64 als AppImage. Eine Smartphone-App ist nicht aufgeführt.',
            },
            {
              q: 'Sammelt Joanium Telemetrie?',
              a: 'Die Nutzungsbedingungen sagen, es gebe weder Analytik noch Absturzberichte oder Telemetrie, und Unterhaltungen und API-Schlüssel blieben im lokalen Speicher. PromptQuorum hat das nicht überprüft.',
            },
            {
              q: 'Welche Version von Joanium ist aktuell?',
              a: 'Der Changelog führt 2026.1225.0 vom 25. Dezember 2026, und das Repository trägt einen Tag mit derselben Version. Geprüft am 25. Dezember 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'Joanium ist ein source-available KI-Assistent für Windows, macOS und Linux, der Chat mit Cloud- oder lokalen Modellen, geplante Agenten, Messaging-Kanäle und MCP verbindet. Das letzte Update stammt vom 25. Dezember 2026. Er passt zu Privatpersonen, Studierenden und Bastlern, die eine nichtkommerzielle Lizenz akzeptieren und eigene Modelle oder Schlüssel nutzen. Dagegen braucht geschäftliche Nutzung eine separate Lizenz, der Offline-Betrieb hängt von Ollama oder LM Studio ab, die Quellen widersprechen sich bei der Anbieterzahl, weder Firma noch Standort werden genannt, und die Aussagen zu Datenschutz und Offline-Betrieb stammen vom Entwickler.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Joanium-Website](https://www.joanium.com/) — Produktbeschreibung, Plattformen und Preis, gelesen am 25. Dezember 2026.',
            '[Joanium-Download-Seite](https://www.joanium.com/download) — Installer, Plattformvoraussetzungen und Größe.',
            '[Joanium Nutzungsbedingungen und Datenschutz](https://joanium.com/terms) — Lizenzübersicht und Datenverarbeitung.',
            '[Joanium auf GitHub](https://github.com/Joanium/Joanium) — README, LICENSE, Repository-Dokumentation und der [Changelog](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[5ire](/de/power-local-llm/5ire-review) — Desktop-Chat-Client mit MCP-Werkzeugen.',
            '[Msty](/de/power-local-llm/msty-review) — Desktop-Chat-Client mit Verwaltung lokaler Modelle.',
            '[Jan](/de/power-local-llm/jan-review) — Chat-App mit eigener Engine für lokale Modelle.',
            '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joanium solo es gratis para uso no comercial, y sin conexión necesita Ollama o LM Studio',
      seoTitle: 'Antes de instalar Joanium: licencia no comercial',
      intro: '[Joanium](https://www.joanium.com/) es un asistente de IA de escritorio para Windows, macOS y Linux que conversa con modelos en la nube o locales, ejecuta agentes programados y se conecta a herramientas mediante MCP. La versión 2026.1225.0 tiene fecha del 25 de diciembre de 2026. Esta reseña se basa en el sitio web y la página de condiciones del desarrollador y en el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.',
      metaDescription: 'Joanium solo es gratis para uso no comercial y sin conexión necesita Ollama o LM Studio. Funciones, límites, privacidad y alternativas del agente.',
      twitterDescription: 'Joanium solo es gratis para uso no comercial y sin conexión necesita Ollama o LM Studio. Funciones, límites, privacidad y alternativas del agente.',
      audience: 'Usuarios de escritorio que quieren saber cuánto cuesta Joanium, qué licencia se aplica, cómo funcionan los modelos locales con Ollama o LM Studio, qué dicen las fuentes sobre privacidad y qué afirmaciones siguen sin confirmar.',
      readTime: '6 min de lectura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de Joanium',
      targetKeywords: [
        'reseña joanium',
        'joanium ia',
        'joanium app de escritorio',
        'joanium licencia',
        'joanium vs 5ire',
        'agente ia local escritorio ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium (versión 2026.1225.0) es un asistente de IA de escritorio que funciona con modelos en la nube mediante tus propias claves de API o con modelos locales a través de Ollama o LM Studio.** **Su código está disponible bajo una licencia no comercial, así que el uso empresarial necesita una licencia de pago aparte del desarrollador.**',
      quickAnswerTop: {
        es: {
          question: '¿Qué necesito para usar Joanium?',
          answer: 'Según la página de descarga, Windows 10 o posterior (64 bits), macOS 11 o posterior, o un AppImage de Linux de 64 bits. Para modelos locales ejecutas además Ollama o LM Studio; para modelos en la nube aportas tu propia clave de API.',
          bullets: [
            'Instalación: Joanium.exe, Joanium.dmg o Joanium.AppImage desde la página de descarga, unos 150 a 170 MB según el sitio.',
            'Modelos locales: Ollama y LM Studio son los dos proveedores locales de la documentación del repositorio.',
            'Modelos en la nube: tus propias claves; según la página de condiciones, los mensajes van de tu dispositivo al proveedor que elijas.',
            'Licencia: PolyForm Noncommercial 1.0.0; gratis para uso personal, educativo y otros usos no comerciales.',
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
          label: 'Antes de instalar Joanium',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es Joanium?',
          anchor: 'what-is-joanium',
        },
        {
          label: 'Cómo conseguirlo',
          anchor: 'get-it',
        },
        {
          label: 'Funciones principales',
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
              text: 'Joanium es una app de escritorio que combina una ventana de chat con modelos de IA, agentes programados en segundo plano, canales de mensajería e integraciones de herramientas.',
            },
            {
              type: 'plain-terms',
              text: 'La instalas en tu equipo, añades un proveedor de modelos (uno en la nube con tu clave, u Ollama o LM Studio en local) y luego conversas o dejas que agentes guardados se ejecuten con un calendario.',
            },
          ],
          items: [
            'Mantenimiento: el registro de cambios fecha la versión 2026.1225.0 el 25 de diciembre de 2026 y hay un commit de corrección del 18 de diciembre de 2026; no se aplica ningún aviso de proyecto abandonado.',
            'Licencia: PolyForm Noncommercial 1.0.0; la página de condiciones la llama «source-available», no código abierto.',
            'Plataformas: instaladores para Windows, macOS y Linux en el sitio; no se lista ninguna app para móvil.',
            'Precio: el sitio dice que es gratis de instalar y sin suscripción; los costes de los modelos en la nube los factura tu proveedor.',
            'Base: sitio web, página de condiciones y archivos de GitHub del desarrollador, leídos el 25 de diciembre de 2026, sin pruebas prácticas.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum no ha instalado, ejecutado ni medido Joanium. Las afirmaciones sobre uso sin conexión, privacidad e integraciones son del propio desarrollador.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar Joanium',
          content: [
            '**Joanium solo es gratis para uso no comercial, y su afirmación «totalmente sin conexión» depende de que ejecutes tú mismo Ollama o LM Studio.**',
          ],
          items: [
            'Licencia: según la [página de condiciones](https://joanium.com/terms), el código es «source-available» bajo la PolyForm Noncommercial License 1.0.0, no código abierto. El uso personal, de investigación y de afición es gratis; según el README, el uso comercial necesita una licencia de pago aparte del desarrollador.',
            'Uso sin conexión: el README dice que puedes trabajar totalmente sin conexión con Ollama o LM Studio. Con un proveedor en la nube, la página de condiciones dice que los mensajes van directamente de tu dispositivo a ese proveedor, cuya propia política de privacidad se aplica.',
            'Número de proveedores: el sitio dice 28 proveedores, el README 10 o más, y la documentación del repositorio cuenta 35 definiciones de proveedor; PromptQuorum no las conciliado.',
            'Poderes de los agentes: la documentación del repositorio lista herramientas de control del equipo (capturas de pantalla, ratón, teclado, portapapeles y ventanas), agentes programados y canales de mensajería. Revisa qué puede hacer cada uno antes de activarlo; PromptQuorum no ha probado sus salvaguardas.',
            'Firma y actualizaciones: la página de descarga no menciona firma de código, sumas de verificación ni comprobación de actualizaciones; PromptQuorum no las comprobó.',
            'Alternativas: [5ire](/es/power-local-llm/5ire-review), [Msty](/es/power-local-llm/msty-review) o [Jan](/es/power-local-llm/jan-review) para chat de escritorio con modelos locales.',
          ],
          note: 'Leído el 25 de diciembre de 2026 en joanium.com y github.com/Joanium/Joanium. PromptQuorum no ha instalado ni probado Joanium.',
        },
        overview: {
          id: 'what-is-joanium',
          title: '¿Qué es Joanium?',
          content: [
            '**Joanium es una app de escritorio Electron que el desarrollador describe como un agente de IA de escritorio «local primero».** Según el README ofrece chat con varios modelos, agentes en segundo plano que ejecutan prompts guardados con un calendario, canales de mensajería (Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost), integraciones con GitHub, Gmail, Google Drive, Calendar, Sheets y Docs, compatibilidad con MCP, personas, skills, memoria a largo plazo y espacios de proyecto.',
            'Según la página de condiciones, la app no tiene sistema de cuentas ni backend propio. El código está publicado en [Joanium/Joanium](https://github.com/Joanium/Joanium); su desarrollador, Joel Jolly, aparece en el archivo de licencia y no se nombra ninguna empresa.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Joanium ofrece en su página de descarga un instalador gratuito para Windows, macOS y Linux.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Web',
              Detalles: '[joanium.com](https://www.joanium.com/) — sitio oficial con documentación y mercado',
            },
            {
              'Opción': 'Windows 10 o posterior, 64 bits',
              Detalles: '[Descargar .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              'Opción': 'macOS 11 o posterior, universal',
              Detalles: '[Descargar .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              'Opción': 'Linux, x86_64',
              Detalles: '[Descargar .AppImage](https://www.joanium.com/download) — AppImage de Linux',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              'Opción': 'Privacidad',
              Detalles: '[joanium.com/terms](https://joanium.com/terms) — condiciones de uso y resumen de privacidad',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Gratis de instalar; los modelos en la nube los factura tu proveedor; el uso comercial necesita una licencia de pago aparte',
            },
          ],
          note: 'Versión revisada: 2026.1225.0, fechada el 25 de diciembre de 2026 en el [registro de cambios](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md), la última actualización upstream en el momento de la comprobación. La página de descarga no mostraba número de versión.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones principales',
          content: [
            'Cada punto procede del README, la documentación del repositorio o las páginas del desarrollador; ninguno se ha probado.',
          ],
          items: [
            '**Modelos.** Chat con proveedores en la nube mediante tus propias claves, o con modelos locales a través de Ollama y LM Studio, los dos proveedores locales de la documentación del repositorio.',
            '**Agentes en segundo plano.** Prompts reutilizables que se ejecutan con un calendario, por ejemplo un resumen matinal de issues de GitHub enviado a Slack, según el ejemplo del README.',
            '**Canales e integraciones.** Respuestas por Telegram, WhatsApp, Discord, Slack, Zulip y Mattermost, además de herramientas para GitHub, Gmail, Google Drive, Calendar, Sheets y Docs.',
            '**MCP, personas y skills.** Se puede conectar cualquier servidor compatible con MCP; vienen preinstaladas personas y skills en markdown, y un mercado aloja las de la comunidad.',
            '**Control del equipo y seguridad.** La documentación lista herramientas para capturas de pantalla, ratón, teclado, portapapeles y ventanas, y un bloqueo de la app con hash de contraseña y bloqueo tras intentos fallidos.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Particulares, estudiantes y aficionados** que quieren una app de escritorio para modelos en la nube y locales y pueden usar una licencia no comercial.',
            '**Organizaciones benéficas, escuelas, organismos públicos de investigación e instituciones públicas,** que el texto de la licencia PolyForm Noncommercial 1.0.0 incluye entre las organizaciones no comerciales permitidas.',
            '**Quienes ya ejecutan Ollama o LM Studio** y quieren una ventana de chat, agentes programados y MCP encima.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            '**Afirmaciones sobre uso sin conexión y privacidad.** El README dice «fully offline» y que los datos nunca salen del dispositivo; PromptQuorum no auditó el código ni el tráfico de red, y los proveedores en la nube reciben tus prompts.',
            '**Integraciones y agentes.** No se ejecutó ninguna función de Gmail, Drive, canales o agentes programados; su comportamiento y accesos no están probados.',
            '**Número de proveedores y «código abierto».** Las fuentes dan números de proveedores distintos, y la tabla comparativa del README dice «open source» mientras que el mismo README y la página de condiciones dicen «source-available».',
            '**Desarrollador y ubicación.** Las fuentes nombran al desarrollador pero no una empresa, dirección ni país, así que no se muestra bandera de sede.',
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
              App: '[5ire](/es/power-local-llm/5ire-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / Apache 2.0 (modificada)',
              'Diferencia clave': 'Cliente de chat de escritorio con herramientas MCP; la licencia permite más que el uso no comercial',
            },
            {
              App: '[Msty](/es/power-local-llm/msty-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Plan gratuito y plan de pago / código cerrado',
              'Diferencia clave': 'Cliente de chat con gestión integrada de modelos locales; código cerrado',
            },
            {
              App: '[Jan](/es/power-local-llm/jan-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Precio / licencia': 'Gratis / Apache 2.0 (variante)',
              'Diferencia clave': 'App de chat que ejecuta los modelos locales por sí misma; licencia no limitada a uso no comercial',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Es Joanium gratis para uso empresarial?',
              a: 'No se incluye licencia para uso comercial. Según el README, es gratis para uso personal, educativo y no comercial, y el uso comercial necesita una licencia de pago aparte del desarrollador.',
            },
            {
              q: '¿Puede Joanium funcionar totalmente sin conexión?',
              a: 'Según el README, sí, con Ollama o LM Studio. Los proveedores en la nube necesitan internet y tu propia clave de API.',
            },
            {
              q: '¿En qué plataformas funciona Joanium?',
              a: 'Según la página de descarga, en Windows 10 o posterior (64 bits), macOS 11 o posterior y Linux x86_64 mediante un AppImage. No se lista ninguna app para móvil.',
            },
            {
              q: '¿Recoge Joanium telemetría?',
              a: 'La página de condiciones dice que no hay analítica, informes de fallos ni telemetría, y que las conversaciones y las claves de API permanecen en el almacenamiento local. PromptQuorum no lo ha verificado.',
            },
            {
              q: '¿Cuál es la última versión de Joanium?',
              a: 'El registro de cambios lista la 2026.1225.0 con fecha del 25 de diciembre de 2026, y el repositorio tiene una etiqueta con la misma versión. Comprobado el 25 de diciembre de 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'Joanium es un asistente de IA de escritorio «source-available» para Windows, macOS y Linux que combina chat con modelos en la nube o locales, agentes programados, canales de mensajería y MCP. Su última actualización es del 25 de diciembre de 2026. Encaja con particulares, estudiantes y aficionados que aceptan una licencia no comercial y usan sus propios modelos o claves. A cambio, el uso empresarial necesita otra licencia, el uso sin conexión depende de Ollama o LM Studio, las fuentes discrepan en el número de proveedores, no se nombra empresa ni ubicación, y las afirmaciones de privacidad y de uso sin conexión son del propio desarrollador.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio web de Joanium](https://www.joanium.com/) — descripción del producto, plataformas y precio, leídos el 25 de diciembre de 2026.',
            '[Página de descarga de Joanium](https://www.joanium.com/download) — instaladores, requisitos y tamaño.',
            '[Condiciones y privacidad de Joanium](https://joanium.com/terms) — resumen de la licencia y tratamiento de datos.',
            '[Joanium en GitHub](https://github.com/Joanium/Joanium) — README, LICENSE, documentación del repositorio y [registro de cambios](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[5ire](/es/power-local-llm/5ire-review) — cliente de chat de escritorio con herramientas MCP.',
            '[Msty](/es/power-local-llm/msty-review) — cliente de chat de escritorio con gestión de modelos locales.',
            '[Jan](/es/power-local-llm/jan-review) — app de chat con su propio motor de modelos locales.',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joanium n’est gratuit que hors usage commercial, et le hors ligne exige Ollama ou LM Studio',
      seoTitle: 'Avant d’installer Joanium : licence non commerciale',
      intro: '[Joanium](https://www.joanium.com/) est un assistant d’IA de bureau pour Windows, macOS et Linux qui dialogue avec des modèles cloud ou locaux, exécute des agents planifiés et se connecte à des outils via MCP. La version 2026.1225.0 est datée du 25 décembre 2026. Cet avis s’appuie sur le site et la page des conditions de l’éditeur ainsi que sur le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’application.',
      metaDescription: 'Joanium n’est gratuit que hors usage commercial, et le mode hors ligne exige Ollama ou LM Studio. Fonctions, limites, confidentialité et alternatives.',
      twitterDescription: 'Joanium n’est gratuit que hors usage commercial, et le mode hors ligne exige Ollama ou LM Studio. Fonctions, limites, confidentialité et alternatives.',
      audience: 'Utilisateurs de bureau qui veulent savoir ce que coûte Joanium, quelle licence s’applique, comment fonctionnent les modèles locaux via Ollama ou LM Studio, ce que disent les sources sur la confidentialité et quelles affirmations restent non confirmées.',
      readTime: '6 min de lecture',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'avis Joanium',
      targetKeywords: [
        'avis joanium',
        'joanium ia',
        'joanium application bureau',
        'joanium licence',
        'joanium vs 5ire',
        'agent ia local bureau ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium (version 2026.1225.0) est un assistant d’IA de bureau qui fonctionne avec des modèles cloud via vos propres clés API ou avec des modèles locaux via Ollama ou LM Studio.** **Son code est disponible sous une licence non commerciale ; un usage professionnel exige une licence payante distincte auprès du développeur.**',
      quickAnswerTop: {
        fr: {
          question: 'De quoi ai-je besoin pour utiliser Joanium ?',
          answer: 'Selon la page de téléchargement, de Windows 10 ou ultérieur (64 bits), de macOS 11 ou ultérieur, ou d’un AppImage Linux 64 bits. Pour les modèles locaux, vous faites aussi tourner Ollama ou LM Studio ; pour les modèles cloud, vous apportez votre propre clé API.',
          bullets: [
            'Installation : Joanium.exe, Joanium.dmg ou Joanium.AppImage depuis la page de téléchargement, environ 150 à 170 Mo selon le site.',
            'Modèles locaux : Ollama et LM Studio sont les deux fournisseurs locaux de la documentation du dépôt.',
            'Modèles cloud : vos propres clés ; selon la page des conditions, les requêtes vont de votre appareil au fournisseur choisi.',
            'Licence : PolyForm Noncommercial 1.0.0 ; gratuite pour un usage personnel, pédagogique et autre usage non commercial.',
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
          label: 'Avant d’installer Joanium',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce que Joanium ?',
          anchor: 'what-is-joanium',
        },
        {
          label: 'Où l’obtenir',
          anchor: 'get-it',
        },
        {
          label: 'Fonctions principales',
          anchor: 'key-features',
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
              text: 'Joanium est une application de bureau qui réunit une fenêtre de discussion avec des modèles d’IA, des agents planifiés en arrière-plan, des canaux de messagerie et des intégrations d’outils.',
            },
            {
              type: 'plain-terms',
              text: 'Vous l’installez sur votre ordinateur, vous ajoutez un fournisseur de modèles (un service cloud avec votre clé, ou Ollama ou LM Studio en local), puis vous discutez ou laissez des agents enregistrés s’exécuter selon un calendrier.',
            },
          ],
          items: [
            'Maintenance : le journal des modifications date la version 2026.1225.0 du 25 décembre 2026 et un commit de correction du 18 décembre 2026 existe ; aucun avertissement de projet abandonné ne s’applique.',
            'Licence : PolyForm Noncommercial 1.0.0 ; la page des conditions la qualifie de « source-available », pas d’open source.',
            'Plateformes : installeurs Windows, macOS et Linux sur le site ; aucune appli pour téléphone n’est listée.',
            'Prix : le site indique une installation gratuite, sans abonnement ; les coûts des modèles cloud sont facturés par votre fournisseur.',
            'Base : site, page des conditions et fichiers GitHub de l’éditeur, lus le 25 décembre 2026, sans test pratique.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Joanium. Les affirmations sur l’usage hors ligne, la confidentialité et les intégrations sont celles de l’éditeur.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer Joanium',
          content: [
            '**Joanium n’est gratuit que hors usage commercial, et son affirmation « entièrement hors ligne » suppose que vous fassiez tourner vous-même Ollama ou LM Studio.**',
          ],
          items: [
            'Licence : selon la [page des conditions](https://joanium.com/terms), le code est « source-available » sous la PolyForm Noncommercial License 1.0.0, pas open source. L’usage personnel, de recherche et de loisir est gratuit ; selon le README, l’usage commercial exige une licence payante distincte auprès du développeur.',
            'Usage hors ligne : le README indique qu’on peut travailler entièrement hors ligne avec Ollama ou LM Studio. Avec un fournisseur cloud, la page des conditions indique que les messages vont directement de votre appareil à ce fournisseur, dont la propre politique de confidentialité s’applique.',
            'Nombre de fournisseurs : le site annonce 28 fournisseurs, le README 10 et plus, et la documentation du dépôt compte 35 définitions de fournisseurs ; PromptQuorum ne les a pas rapprochés.',
            'Pouvoirs des agents : la documentation du dépôt liste des outils de contrôle de l’ordinateur (captures d’écran, souris, clavier, presse-papiers et fenêtres), des agents planifiés et des canaux de messagerie. Vérifiez ce que chacun peut faire avant de l’activer ; PromptQuorum n’a pas testé leurs garde-fous.',
            'Signature et mises à jour : la page de téléchargement ne mentionne ni signature de code, ni sommes de contrôle, ni vérification de mises à jour ; PromptQuorum ne les a pas vérifiées.',
            'Alternatives : [5ire](/fr/power-local-llm/5ire-review), [Msty](/fr/power-local-llm/msty-review) ou [Jan](/fr/power-local-llm/jan-review) pour la discussion de bureau avec des modèles locaux.',
          ],
          note: 'Lu le 25 décembre 2026 sur joanium.com et github.com/Joanium/Joanium. PromptQuorum n’a ni installé ni testé Joanium.',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'Qu’est-ce que Joanium ?',
          content: [
            '**Joanium est une application de bureau Electron que le développeur présente comme un agent d’IA de bureau « local d’abord ».** Selon le README, elle propose un chat multi-modèles, des agents d’arrière-plan qui exécutent des invites enregistrées selon un calendrier, des canaux de messagerie (Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost), des intégrations avec GitHub, Gmail, Google Drive, Agenda, Sheets et Docs, la prise en charge de MCP, des personas, des compétences, une mémoire à long terme et des espaces de projet.',
            'Selon la page des conditions, l’application n’a ni système de comptes ni serveur propre. Le code est publié sur [Joanium/Joanium](https://github.com/Joanium/Joanium) ; son développeur, Joel Jolly, est nommé dans le fichier de licence, aucune société n’est citée.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Joanium propose sur sa page de téléchargement un installeur gratuit pour Windows, macOS et Linux.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Site web',
              'Détails': '[joanium.com](https://www.joanium.com/) — site officiel avec documentation et place de marché',
            },
            {
              Option: 'Windows 10 ou ultérieur, 64 bits',
              'Détails': '[Télécharger .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              Option: 'macOS 11 ou ultérieur, universel',
              'Détails': '[Télécharger .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              Option: 'Linux, x86_64',
              'Détails': '[Télécharger .AppImage](https://www.joanium.com/download) — AppImage Linux',
            },
            {
              Option: 'Code source',
              'Détails': '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              Option: 'Confidentialité',
              'Détails': '[joanium.com/terms](https://joanium.com/terms) — conditions d’utilisation et résumé de confidentialité',
            },
            {
              Option: 'Prix',
              'Détails': 'Gratuit à installer ; les modèles cloud sont facturés par votre fournisseur ; l’usage commercial exige une licence payante distincte',
            },
          ],
          note: 'Version examinée : 2026.1225.0, datée du 25 décembre 2026 dans le [journal des modifications](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md), soit la dernière mise à jour amont au moment de la vérification. La page de téléchargement n’affichait aucun numéro de version.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions principales',
          content: [
            'Chaque point provient du README, de la documentation du dépôt ou des pages de l’éditeur ; aucun n’a été testé.',
          ],
          items: [
            '**Modèles.** Discussion avec des fournisseurs cloud via vos propres clés, ou avec des modèles locaux via Ollama et LM Studio, les deux fournisseurs locaux de la documentation du dépôt.',
            '**Agents d’arrière-plan.** Des invites réutilisables exécutées selon un calendrier, par exemple un résumé matinal des tickets GitHub envoyé sur Slack, d’après l’exemple du README.',
            '**Canaux et intégrations.** Réponses via Telegram, WhatsApp, Discord, Slack, Zulip et Mattermost, plus des outils pour GitHub, Gmail, Google Drive, Agenda, Sheets et Docs.',
            '**MCP, personas et compétences.** Tout serveur compatible MCP peut être connecté ; des personas et des compétences en markdown sont préinstallés, et une place de marché héberge celles de la communauté.',
            '**Contrôle de l’ordinateur et sécurité.** La documentation liste des outils pour captures d’écran, souris, clavier, presse-papiers et fenêtres, ainsi qu’un verrouillage de l’application avec hachage du mot de passe et blocage après des échecs.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            '**Particuliers, étudiants et amateurs** qui veulent une appli de bureau pour modèles cloud et locaux et peuvent se contenter d’une licence non commerciale.',
            '**Associations caritatives, écoles, organismes publics de recherche et institutions publiques,** que le texte de la licence PolyForm Noncommercial 1.0.0 range parmi les organisations non commerciales autorisées.',
            '**Ceux qui font déjà tourner Ollama ou LM Studio** et veulent y ajouter une fenêtre de discussion, des agents planifiés et MCP.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            '**Affirmations hors ligne et confidentialité.** Le README dit « fully offline » et que les données ne quittent jamais l’appareil ; PromptQuorum n’a audité ni le code ni le trafic réseau, et les fournisseurs cloud reçoivent vos invites.',
            '**Intégrations et agents.** Aucune fonction Gmail, Drive, canal ou agent planifié n’a été exécutée ; leur comportement et leurs accès sont non testés.',
            '**Nombre de fournisseurs et « open source ».** Les sources donnent des nombres de fournisseurs différents, et le tableau comparatif du README dit « open source » alors que le même README et la page des conditions disent « source-available ».',
            '**Éditeur et localisation.** Les sources nomment le développeur mais ni société, ni adresse, ni pays : aucun drapeau de siège n’est affiché.',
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
              Application: '[5ire](/fr/power-local-llm/5ire-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / Apache 2.0 (modifiée)',
              'Différence principale': 'Client de discussion de bureau avec outils MCP ; licence plus large que non commerciale',
            },
            {
              Application: '[Msty](/fr/power-local-llm/msty-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Offre gratuite et offre payante / code fermé',
              'Différence principale': 'Client de discussion avec gestion intégrée des modèles locaux ; code fermé',
            },
            {
              Application: '[Jan](/fr/power-local-llm/jan-review)',
              Plateformes: 'Windows, macOS, Linux',
              'Prix / licence': 'Gratuit / Apache 2.0 (variante)',
              'Différence principale': 'Appli de discussion qui exécute elle-même les modèles locaux ; licence non limitée au non commercial',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Joanium est-il gratuit pour un usage professionnel ?',
              a: 'Aucune licence d’usage commercial n’est incluse. Selon le README, l’application est gratuite pour un usage personnel, pédagogique et non commercial, et l’usage commercial exige une licence payante distincte auprès du développeur.',
            },
            {
              q: 'Joanium peut-il fonctionner entièrement hors ligne ?',
              a: 'Selon le README, oui, avec Ollama ou LM Studio. Les fournisseurs cloud exigent Internet et votre propre clé API.',
            },
            {
              q: 'Sur quelles plateformes Joanium fonctionne-t-il ?',
              a: 'Selon la page de téléchargement, sur Windows 10 ou ultérieur (64 bits), macOS 11 ou ultérieur et Linux x86_64 via un AppImage. Aucune appli pour téléphone n’est listée.',
            },
            {
              q: 'Joanium collecte-t-il de la télémétrie ?',
              a: 'La page des conditions indique qu’il n’y a ni analytique, ni rapports de plantage, ni télémétrie, et que les conversations et les clés API restent dans le stockage local. PromptQuorum ne l’a pas vérifié.',
            },
            {
              q: 'Quelle est la dernière version de Joanium ?',
              a: 'Le journal des modifications liste la 2026.1225.0 datée du 25 décembre 2026, et le dépôt porte un tag de même version. Vérifié le 25 décembre 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Joanium est un assistant d’IA de bureau « source-available » pour Windows, macOS et Linux qui associe discussion avec des modèles cloud ou locaux, agents planifiés, canaux de messagerie et MCP. Sa dernière mise à jour date du 25 décembre 2026. Il convient aux particuliers, étudiants et amateurs qui acceptent une licence non commerciale et utilisent leurs propres modèles ou clés. En revanche, l’usage professionnel exige une licence distincte, l’usage hors ligne dépend d’Ollama ou de LM Studio, les sources divergent sur le nombre de fournisseurs, ni société ni lieu ne sont cités, et les affirmations de confidentialité et de mode hors ligne sont celles de l’éditeur.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site de Joanium](https://www.joanium.com/) — description du produit, plateformes et prix, lus le 25 décembre 2026.',
            '[Page de téléchargement de Joanium](https://www.joanium.com/download) — installeurs, prérequis et taille.',
            '[Conditions et confidentialité de Joanium](https://joanium.com/terms) — résumé de la licence et traitement des données.',
            '[Joanium sur GitHub](https://github.com/Joanium/Joanium) — README, LICENSE, documentation du dépôt et [journal des modifications](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[5ire](/fr/power-local-llm/5ire-review) — client de discussion de bureau avec outils MCP.',
            '[Msty](/fr/power-local-llm/msty-review) — client de discussion de bureau avec gestion des modèles locaux.',
            '[Jan](/fr/power-local-llm/jan-review) — appli de discussion avec son propre moteur de modèles locaux.',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joaniumは非商用のみ無料。オフライン利用にはOllamaかLM Studioが必要',
      seoTitle: 'Joanium導入前に確認すること：非商用ライセンスの制限',
      intro: '[Joanium](https://www.joanium.com/)は、クラウドモデルやローカルモデルとチャットし、スケジュール実行のエージェントを動かし、MCPでツールに接続する、Windows・macOS・Linux向けのデスクトップAIアシスタントです。バージョン2026.1225.0の日付は2026年12月25日です。このレビューは、2026年12月25日に読んだ開発元のサイトと利用規約ページ、およびGitHubリポジトリに基づきます。PromptQuorumはアプリをインストールもテストもしていません。',
      metaDescription: 'Joaniumは非商用のみ無料で、オフライン利用にはOllamaかLM Studioが必要です。デスクトップエージェントの機能、制限、プライバシー、代替ツール。',
      twitterDescription: 'Joaniumは非商用のみ無料で、オフライン利用にはOllamaかLM Studioが必要です。デスクトップエージェントの機能、制限、プライバシー、代替ツール。',
      audience: 'Joaniumの費用、適用されるライセンス、OllamaやLM Studio経由のローカルモデルの仕組み、プライバシーに関する情報源の記述、未確認の主張を知りたいデスクトップユーザー。',
      readTime: '6分で読める',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Joanium レビュー',
      targetKeywords: [
        'joanium レビュー',
        'joanium ai',
        'joanium デスクトップアプリ',
        'joanium ライセンス',
        'joanium 5ire 比較',
        'ローカルAI デスクトップエージェント ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium（バージョン2026.1225.0）は、自分のAPIキーによるクラウドモデル、またはOllamaやLM Studio経由のローカルモデルで動くデスクトップAIアシスタントです。** **ソースは非商用ライセンスのsource-availableで、業務での利用には開発者との別途有償ライセンスが必要です。**',
      quickAnswerTop: {
        ja: {
          question: 'Joaniumを動かすには何が必要ですか？',
          answer: 'ダウンロードページによると、Windows 10以降（64ビット）、macOS 11以降、または64ビットLinuxのAppImageです。ローカルモデルにはOllamaかLM Studioも動かし、クラウドモデルには自分のAPIキーを用意します。',
          bullets: [
            'インストール：ダウンロードページのJoanium.exe、Joanium.dmg、Joanium.AppImage。サイトによると約150〜170 MB。',
            'ローカルモデル：リポジトリのドキュメントに挙がるローカルプロバイダーはOllamaとLM Studioの2つ。',
            'クラウドモデル：自分のキーを使用。利用規約ページによると、プロンプトは端末から選んだプロバイダーへ送られます。',
            'ライセンス：PolyForm Noncommercial 1.0.0。個人、教育、その他の非商用利用は無料。',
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
          label: 'Joaniumを入れる前に',
          anchor: 'before-you-install',
        },
        {
          label: 'Joaniumとは？',
          anchor: 'what-is-joanium',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '主な機能',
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
              text: 'Joaniumは、AIモデルとのチャット画面に、スケジュール実行のバックグラウンドエージェント、メッセージングチャンネル、ツール連携を組み合わせたデスクトップアプリです。',
            },
            {
              type: 'plain-terms',
              text: 'パソコンにインストールし、モデルのプロバイダー（自分のキーを使うクラウド、またはローカルで動かすOllamaやLM Studio）を追加すれば、チャットしたり、保存したエージェントを予定どおりに動かしたりできます。',
            },
          ],
          items: [
            '保守状況：変更履歴ではバージョン2026.1225.0が2026年12月25日付で、2026年12月18日の修正コミットもあるため、更新停止の警告は付きません。',
            'ライセンス：PolyForm Noncommercial 1.0.0。利用規約ページはこれをオープンソースではなくsource-availableと呼んでいます。',
            '対応環境：サイトにWindows、macOS、Linux用のインストーラーがあり、スマートフォン向けアプリの記載はありません。',
            '価格：サイトによるとインストールは無料でサブスクリプションなし。クラウドモデルの費用はプロバイダーから請求されます。',
            '根拠：2026年12月25日に読んだ開発元のサイト、利用規約ページ、GitHubのファイル。実機テストは行っていません。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorumはJoaniumをインストール・実行・計測していません。オフライン利用、プライバシー、連携に関する記述は開発元のものです。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Joaniumを入れる前に',
          content: [
            '**Joaniumは非商用のみ無料で、「完全オフライン」はOllamaかLM Studioを自分で動かすことが前提です。**',
          ],
          items: [
            'ライセンス：[利用規約ページ](https://joanium.com/terms)によると、コードはPolyForm Noncommercial License 1.0.0のsource-availableで、オープンソースではありません。個人・研究・趣味での利用は無料で、READMEによると商用利用には開発者との別途有償ライセンスが必要です。',
            'オフライン利用：READMEは、OllamaまたはLM Studioで完全オフラインにできると述べています。クラウドプロバイダーを使う場合、利用規約ページによるとメッセージは端末から直接そのプロバイダーへ送られ、そのプロバイダー自身のプライバシーポリシーが適用されます。',
            'プロバイダー数：サイトは28、READMEは10以上、リポジトリのドキュメントは35のプロバイダー定義と数えており、PromptQuorumはこの食い違いを解消していません。',
            'エージェントの権限：リポジトリのドキュメントには、コンピューター操作ツール（スクリーンショット、マウス、キーボード、クリップボード、ウィンドウ操作）、スケジュール実行のエージェント、メッセージングチャンネルが挙げられています。有効にする前に、それぞれが何をできるか確認してください。PromptQuorumは安全対策をテストしていません。',
            '署名とアップデート：ダウンロードページにはコード署名、チェックサム、アップデート確認の記載がなく、PromptQuorumも確認していません。',
            '代替ツール：ローカルモデルでのデスクトップチャットなら[5ire](/ja/power-local-llm/5ire-review)、[Msty](/ja/power-local-llm/msty-review)、[Jan](/ja/power-local-llm/jan-review)。',
          ],
          note: '2026年12月25日にjoanium.comとgithub.com/Joanium/Joaniumで読みました。PromptQuorumはJoaniumをインストールもテストもしていません。',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'Joaniumとは？',
          content: [
            '**Joaniumは、開発元がローカルファーストのAIデスクトップエージェントと呼ぶElectron製のデスクトップアプリです。** READMEによると、マルチモデルチャット、保存したプロンプトをスケジュール実行するバックグラウンドエージェント、メッセージングチャンネル（Telegram、WhatsApp、Discord、Slack、Zulip、Mattermost）、GitHub・Gmail・Google Drive・カレンダー・スプレッドシート・ドキュメントとの連携、MCP対応、ペルソナ、スキル、長期メモリ、プロジェクトワークスペースを備えます。',
            '利用規約ページによると、アプリにはアカウント機能も独自のバックエンドもありません。コードは[Joanium/Joanium](https://github.com/Joanium/Joanium)で公開されており、開発者のJoel Jollyはライセンスファイルに記載されていますが、会社名は示されていません。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**Joaniumは、ダウンロードページでWindows、macOS、Linux向けの無料インストーラーを提供しています。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': '公式サイト',
              '内容': '[joanium.com](https://www.joanium.com/) — ドキュメントとマーケットプレイスがある公式サイト',
            },
            {
              '項目': 'Windows 10以降、64ビット',
              '内容': '[.exeをダウンロード](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              '項目': 'macOS 11以降、ユニバーサル',
              '内容': '[.dmgをダウンロード](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              '項目': 'Linux、x86_64',
              '内容': '[.AppImageをダウンロード](https://www.joanium.com/download) — Linux用AppImage',
            },
            {
              '項目': 'ソースコード',
              '内容': '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              '項目': 'プライバシー',
              '内容': '[joanium.com/terms](https://joanium.com/terms) — 利用規約とプライバシーの概要',
            },
            {
              '項目': '価格',
              '内容': 'インストールは無料。クラウドモデルはプロバイダーが課金。商用利用には別途有償ライセンスが必要',
            },
          ],
          note: '確認したバージョン：2026.1225.0。[変更履歴](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md)では2026年12月25日付で、確認時点で最新のアップストリーム更新です。ダウンロードページにはバージョン番号が表示されていませんでした。',
        },
        features: {
          id: 'key-features',
          title: '主な機能',
          content: [
            '以下はすべてREADME、リポジトリのドキュメント、開発元のページに基づく内容で、テストはしていません。',
          ],
          items: [
            '**モデル。** 自分のキーでクラウドプロバイダーとチャットするか、リポジトリのドキュメントにあるローカルプロバイダーのOllamaとLM Studio経由でローカルモデルとチャットします。',
            '**バックグラウンドエージェント。** 再利用できるプロンプトをスケジュール実行します。READMEの例は、毎朝のGitHub issueの要約をSlackに送るものです。',
            '**チャンネルと連携。** Telegram、WhatsApp、Discord、Slack、Zulip、Mattermostでの返信に加え、GitHub、Gmail、Google Drive、カレンダー、スプレッドシート、ドキュメントのツール。',
            '**MCP、ペルソナ、スキル。** MCP対応サーバーを接続でき、ペルソナとMarkdownのスキルはプリインストールで、コミュニティ製はマーケットプレイスにあります。',
            '**コンピューター操作とセキュリティ。** ドキュメントには、スクリーンショット、マウス、キーボード、クリップボード、ウィンドウのツールと、パスワードのハッシュ化および失敗時ロックアウトを備えたアプリロックが記載されています。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            '**個人、学生、趣味のユーザー**で、クラウドとローカルのモデルを使えるデスクトップアプリを求め、非商用ライセンスで足りる人。',
            '**慈善団体、学校、公的研究機関、政府機関**。PolyForm Noncommercial 1.0.0のライセンス文は、これらを許可された非商用組織として挙げています。',
            '**すでにOllamaやLM Studioを動かしている人**で、チャット画面、スケジュール実行のエージェント、MCPを上に載せたい人。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            '**オフラインとプライバシーに関する主張。** READMEは「fully offline」「データは端末から出ない」と述べていますが、PromptQuorumはコードやネットワーク通信を監査しておらず、クラウドプロバイダーにはプロンプトが届きます。',
            '**連携とエージェント。** Gmail、Drive、チャンネル、スケジュール実行の機能は実行しておらず、動作とアクセス範囲は未確認です。',
            '**プロバイダー数とオープンソースの表記。** 情報源でプロバイダー数が異なり、READMEの比較表は「open source」と書く一方、同じREADMEと利用規約ページはsource-availableと書いています。',
            '**開発者と所在地。** 情報源には開発者名はあるものの、会社名・住所・国の記載がないため、本社の国旗は設定していません。',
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
              'アプリ': '[5ire](/ja/power-local-llm/5ire-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / Apache 2.0（改変）',
              '主な違い': 'MCPツールを備えたデスクトップチャットクライアント。ライセンスは非商用に限られない',
            },
            {
              'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料プランと有料プラン / クローズドソース',
              '主な違い': 'ローカルモデルの管理機能を内蔵したチャットクライアント。クローズドソース',
            },
            {
              'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
              '対応環境': 'Windows、macOS、Linux',
              '価格 / ライセンス': '無料 / Apache 2.0（派生）',
              '主な違い': 'ローカルモデルを自前で実行するチャットアプリ。ライセンスは非商用に限られない',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'Joaniumは業務でも無料で使えますか？',
              a: '商用利用のライセンスは含まれていません。READMEによると個人・教育・非商用利用は無料で、商用利用には開発者との別途有償ライセンスが必要です。',
            },
            {
              q: 'Joaniumは完全オフラインで動きますか？',
              a: 'READMEによると、OllamaまたはLM Studioを使えば可能です。クラウドプロバイダーにはインターネットと自分のAPIキーが必要で。',
            },
            {
              q: 'Joaniumはどのプラットフォームで動きますか？',
              a: 'ダウンロードページによると、Windows 10以降（64ビット）、macOS 11以降、AppImage経由のLinux x86_64です。スマートフォン向けアプリの記載はありません。',
            },
            {
              q: 'Joaniumはテレメトリを収集しますか？',
              a: '利用規約ページには、分析・クラッシュレポート・テレメトリはなく、会話とAPIキーはローカルストレージに保存されると書かれています。PromptQuorumはこれを検証していません。',
            },
            {
              q: 'Joaniumの最新バージョンは？',
              a: '変更履歴には2026年12月25日付の2026.1225.0があり、リポジトリにも同じバージョンのタグがあります。2026年12月25日に確認しました。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'Joaniumは、クラウドまたはローカルのモデルとのチャット、スケジュール実行のエージェント、メッセージングチャンネル、MCPを組み合わせた、Windows・macOS・Linux向けのsource-availableなデスクトップAIアシスタントです。最終更新は2026年12月25日です。非商用ライセンスを受け入れ、自分のモデルやキーを使う個人、学生、趣味のユーザーに向いています。一方で、業務利用には別のライセンスが必要なこと、オフライン利用はOllamaかLM Studioに依存すること、プロバイダー数について情報源が食い違うこと、会社も所在地も示されていないこと、プライバシーとオフラインに関する記述は開発元のものであることに注意が必要です。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[Joaniumのサイト](https://www.joanium.com/) — 製品説明、対応環境、価格（2026年12月25日に確認）。',
            '[Joaniumのダウンロードページ](https://www.joanium.com/download) — インストーラー、動作環境、サイズ。',
            '[Joaniumの利用規約とプライバシー](https://joanium.com/terms) — ライセンスの概要とデータの扱い。',
            '[GitHubのJoanium](https://github.com/Joanium/Joanium) — README、LICENSE、リポジトリのドキュメント、[変更履歴](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md)。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[5ire](/ja/power-local-llm/5ire-review) — MCPツールを備えたデスクトップチャットクライアント。',
            '[Msty](/ja/power-local-llm/msty-review) — ローカルモデル管理を備えたデスクトップチャットクライアント。',
            '[Jan](/ja/power-local-llm/jan-review) — 独自のローカルモデルエンジンを持つチャットアプリ。',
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
      theme: 'Easiest Desktop Apps',
      title: 'O Joanium só é grátis para uso não comercial, e o modo offline exige Ollama ou LM Studio',
      seoTitle: 'Antes de instalar o Joanium: licença não comercial',
      intro: 'O [Joanium](https://www.joanium.com/) é um assistente de IA de desktop para Windows, macOS e Linux que conversa com modelos na nuvem ou locais, executa agentes agendados e se conecta a ferramentas via MCP. A versão 2026.1225.0 tem data de 25 de dezembro de 2026. Esta análise se baseia no site e na página de termos do desenvolvedor e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.',
      metaDescription: 'O Joanium só é grátis para uso não comercial, e offline exige Ollama ou LM Studio. O que o agente de desktop faz, limites, privacidade e alternativas.',
      twitterDescription: 'O Joanium só é grátis para uso não comercial, e offline exige Ollama ou LM Studio. O que o agente de desktop faz, limites, privacidade e alternativas.',
      audience: 'Usuários de desktop que querem saber quanto o Joanium custa, qual licença vale, como funcionam os modelos locais com Ollama ou LM Studio, o que as fontes dizem sobre privacidade e quais afirmações seguem sem confirmação.',
      readTime: '6 min de leitura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'análise do Joanium',
      targetKeywords: [
        'análise joanium',
        'joanium ia',
        'joanium app de desktop',
        'joanium licença',
        'joanium vs 5ire',
        'agente ia local desktop ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**O Joanium (versão 2026.1225.0) é um assistente de IA de desktop que funciona com modelos na nuvem usando suas próprias chaves de API ou com modelos locais via Ollama ou LM Studio.** **O código é source-available sob uma licença não comercial, então o uso empresarial exige uma licença paga separada do desenvolvedor.**',
      quickAnswerTop: {
        pt: {
          question: 'O que preciso para usar o Joanium?',
          answer: 'Segundo a página de download, Windows 10 ou posterior (64 bits), macOS 11 ou posterior, ou um AppImage de Linux de 64 bits. Para modelos locais você também executa Ollama ou LM Studio; para modelos na nuvem, traz sua própria chave de API.',
          bullets: [
            'Instalação: Joanium.exe, Joanium.dmg ou Joanium.AppImage na página de download, cerca de 150 a 170 MB segundo o site.',
            'Modelos locais: Ollama e LM Studio são os dois provedores locais da documentação do repositório.',
            'Modelos na nuvem: suas próprias chaves; segundo a página de termos, os prompts vão do seu dispositivo ao provedor escolhido.',
            'Licença: PolyForm Noncommercial 1.0.0; grátis para uso pessoal, educacional e outros usos não comerciais.',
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
          label: 'Antes de instalar o Joanium',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o Joanium?',
          anchor: 'what-is-joanium',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Principais recursos',
          anchor: 'key-features',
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
              text: 'O Joanium é um app de desktop que combina uma janela de chat com modelos de IA, agentes agendados em segundo plano, canais de mensagens e integrações de ferramentas.',
            },
            {
              type: 'plain-terms',
              text: 'Você o instala no computador, adiciona um provedor de modelos (um na nuvem com sua chave, ou Ollama ou LM Studio rodando localmente) e depois conversa ou deixa agentes salvos rodarem em horários agendados.',
            },
          ],
          items: [
            'Manutenção: o registro de alterações data a versão 2026.1225.0 de 25 de dezembro de 2026 e existe um commit de correção de 18 de dezembro de 2026; nenhum aviso de projeto abandonado se aplica.',
            'Licença: PolyForm Noncommercial 1.0.0; a página de termos a chama de source-available, não de código aberto.',
            'Plataformas: instaladores para Windows, macOS e Linux no site; nenhum app de celular é listado.',
            'Preço: o site diz que é grátis para instalar, sem assinatura; os custos dos modelos na nuvem são cobrados pelo seu provedor.',
            'Base: site, página de termos e arquivos do GitHub do desenvolvedor, lidos em 25 de dezembro de 2026, sem teste prático.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'A PromptQuorum não instalou, executou nem mediu o Joanium. As afirmações sobre uso offline, privacidade e integrações são do próprio desenvolvedor.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o Joanium',
          content: [
            '**O Joanium só é grátis para uso não comercial, e a afirmação “totalmente offline” depende de você executar o Ollama ou o LM Studio.**',
          ],
          items: [
            'Licença: segundo a [página de termos](https://joanium.com/terms), o código é source-available sob a PolyForm Noncommercial License 1.0.0, não código aberto. O uso pessoal, de pesquisa e de hobby é grátis; segundo o README, o uso comercial exige uma licença paga separada do desenvolvedor.',
            'Uso offline: o README diz que é possível ficar totalmente offline com Ollama ou LM Studio. Com um provedor na nuvem, a página de termos diz que as mensagens vão direto do seu dispositivo a esse provedor, cuja própria política de privacidade se aplica.',
            'Número de provedores: o site diz 28 provedores, o README 10 ou mais, e a documentação do repositório conta 35 definições de provedor; a PromptQuorum não as conciliou.',
            'Poderes dos agentes: a documentação do repositório lista ferramentas de controle do computador (capturas de tela, mouse, teclado, área de transferência e janelas), agentes agendados e canais de mensagens. Verifique o que cada um pode fazer antes de ativá-lo; a PromptQuorum não testou suas salvaguardas.',
            'Assinatura e atualizações: a página de download não menciona assinatura de código, somas de verificação nem verificação de atualizações; a PromptQuorum não as verificou.',
            'Alternativas: [5ire](/pt/power-local-llm/5ire-review), [Msty](/pt/power-local-llm/msty-review) ou [Jan](/pt/power-local-llm/jan-review) para chat de desktop com modelos locais.',
          ],
          note: 'Lido em 25 de dezembro de 2026 em joanium.com e github.com/Joanium/Joanium. A PromptQuorum não instalou nem testou o Joanium.',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'O que é o Joanium?',
          content: [
            '**O Joanium é um app de desktop em Electron que o desenvolvedor descreve como um agente de IA de desktop “local primeiro”.** Segundo o README, ele oferece chat com vários modelos, agentes em segundo plano que executam prompts salvos em horários agendados, canais de mensagens (Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost), integrações com GitHub, Gmail, Google Drive, Agenda, Sheets e Docs, suporte a MCP, personas, skills, memória de longo prazo e espaços de projeto.',
            'Segundo a página de termos, o app não tem sistema de contas nem backend próprio. O código está publicado em [Joanium/Joanium](https://github.com/Joanium/Joanium); seu desenvolvedor, Joel Jolly, é citado no arquivo de licença e nenhuma empresa é nomeada.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**O Joanium oferece na página de download um instalador gratuito para Windows, macOS e Linux.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Site',
              Detalhes: '[joanium.com](https://www.joanium.com/) — site oficial com documentação e marketplace',
            },
            {
              'Opção': 'Windows 10 ou posterior, 64 bits',
              Detalhes: '[Baixar .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              'Opção': 'macOS 11 ou posterior, universal',
              Detalhes: '[Baixar .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              'Opção': 'Linux, x86_64',
              Detalhes: '[Baixar .AppImage](https://www.joanium.com/download) — AppImage para Linux',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              'Opção': 'Privacidade',
              Detalhes: '[joanium.com/terms](https://joanium.com/terms) — termos de uso e resumo de privacidade',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Grátis para instalar; os modelos na nuvem são cobrados pelo seu provedor; o uso comercial exige uma licença paga separada',
            },
          ],
          note: 'Versão analisada: 2026.1225.0, datada de 25 de dezembro de 2026 no [registro de alterações](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md), a atualização upstream mais recente no momento da verificação. A página de download não mostrava número de versão.',
        },
        features: {
          id: 'key-features',
          title: 'Principais recursos',
          content: [
            'Cada item vem do README, da documentação do repositório ou das páginas do desenvolvedor; nenhum foi testado.',
          ],
          items: [
            '**Modelos.** Chat com provedores na nuvem usando suas próprias chaves, ou com modelos locais via Ollama e LM Studio, os dois provedores locais da documentação do repositório.',
            '**Agentes em segundo plano.** Prompts reutilizáveis que rodam em horários agendados, como um resumo matinal de issues do GitHub enviado ao Slack, segundo o exemplo do README.',
            '**Canais e integrações.** Respostas por Telegram, WhatsApp, Discord, Slack, Zulip e Mattermost, além de ferramentas para GitHub, Gmail, Google Drive, Agenda, Sheets e Docs.',
            '**MCP, personas e skills.** Qualquer servidor compatível com MCP pode ser conectado; personas e skills em markdown vêm pré-instaladas, e um marketplace hospeda as da comunidade.',
            '**Controle do computador e segurança.** A documentação lista ferramentas para capturas de tela, mouse, teclado, área de transferência e janelas, e um bloqueio do app com hash de senha e bloqueio após tentativas falhas.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            '**Pessoas físicas, estudantes e entusiastas** que querem um app de desktop para modelos na nuvem e locais e podem usar uma licença não comercial.',
            '**Instituições de caridade, escolas, órgãos públicos de pesquisa e instituições governamentais,** que o texto da licença PolyForm Noncommercial 1.0.0 inclui entre as organizações não comerciais permitidas.',
            '**Quem já executa Ollama ou LM Studio** e quer uma janela de chat, agentes agendados e MCP por cima.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            '**Afirmações sobre uso offline e privacidade.** O README diz “fully offline” e que os dados nunca saem do dispositivo; a PromptQuorum não auditou o código nem o tráfego de rede, e os provedores na nuvem recebem seus prompts.',
            '**Integrações e agentes.** Nenhuma função de Gmail, Drive, canais ou agentes agendados foi executada; comportamento e acessos não foram testados.',
            '**Número de provedores e “código aberto”.** As fontes dão números diferentes de provedores, e a tabela comparativa do README diz “open source” enquanto o mesmo README e a página de termos dizem source-available.',
            '**Desenvolvedor e localização.** As fontes nomeiam o desenvolvedor, mas nenhuma empresa, endereço ou país, então não há bandeira de sede.',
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
              App: '[5ire](/pt/power-local-llm/5ire-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / Apache 2.0 (modificada)',
              'Principal diferença': 'Cliente de chat de desktop com ferramentas MCP; licença permite mais que o uso não comercial',
            },
            {
              App: '[Msty](/pt/power-local-llm/msty-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Plano grátis e plano pago / código fechado',
              'Principal diferença': 'Cliente de chat com gerenciamento integrado de modelos locais; código fechado',
            },
            {
              App: '[Jan](/pt/power-local-llm/jan-review)',
              Plataformas: 'Windows, macOS, Linux',
              'Preço / licença': 'Grátis / Apache 2.0 (variante)',
              'Principal diferença': 'App de chat que executa os modelos locais por conta própria; licença não limitada ao uso não comercial',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O Joanium é grátis para uso empresarial?',
              a: 'Nenhuma licença para uso comercial está incluída. Segundo o README, ele é grátis para uso pessoal, educacional e não comercial, e o uso comercial exige uma licença paga separada do desenvolvedor.',
            },
            {
              q: 'O Joanium pode rodar totalmente offline?',
              a: 'Segundo o README, sim, com Ollama ou LM Studio. Provedores na nuvem precisam de internet e da sua própria chave de API.',
            },
            {
              q: 'Em quais plataformas o Joanium roda?',
              a: 'Segundo a página de download, em Windows 10 ou posterior (64 bits), macOS 11 ou posterior e Linux x86_64 via AppImage. Nenhum app de celular é listado.',
            },
            {
              q: 'O Joanium coleta telemetria?',
              a: 'A página de termos diz que não há análise de uso, relatórios de falhas nem telemetria, e que conversas e chaves de API ficam no armazenamento local. A PromptQuorum não verificou isso.',
            },
            {
              q: 'Qual é a versão mais recente do Joanium?',
              a: 'O registro de alterações lista a 2026.1225.0 datada de 25 de dezembro de 2026, e o repositório tem uma tag com a mesma versão. Verificado em 25 de dezembro de 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O Joanium é um assistente de IA de desktop source-available para Windows, macOS e Linux que une chat com modelos na nuvem ou locais, agentes agendados, canais de mensagens e MCP. A última atualização é de 25 de dezembro de 2026. Serve a pessoas físicas, estudantes e entusiastas que aceitam uma licença não comercial e usam seus próprios modelos ou chaves. Em contrapartida, o uso empresarial exige outra licença, o uso offline depende do Ollama ou do LM Studio, as fontes divergem no número de provedores, nenhuma empresa ou localização é citada, e as afirmações de privacidade e de uso offline são do próprio desenvolvedor.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do Joanium](https://www.joanium.com/) — descrição do produto, plataformas e preço, lidos em 25 de dezembro de 2026.',
            '[Página de download do Joanium](https://www.joanium.com/download) — instaladores, requisitos e tamanho.',
            '[Termos e privacidade do Joanium](https://joanium.com/terms) — resumo da licença e tratamento de dados.',
            '[Joanium no GitHub](https://github.com/Joanium/Joanium) — README, LICENSE, documentação do repositório e [registro de alterações](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[5ire](/pt/power-local-llm/5ire-review) — cliente de chat de desktop com ferramentas MCP.',
            '[Msty](/pt/power-local-llm/msty-review) — cliente de chat de desktop com gerenciamento de modelos locais.',
            '[Jan](/pt/power-local-llm/jan-review) — app de chat com seu próprio motor de modelos locais.',
            '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joanium مجاني للاستخدام غير التجاري فقط، والعمل دون اتصال يتطلب Ollama أو LM Studio',
      seoTitle: 'قبل تثبيت Joanium: ترخيص غير تجاري وحدود العمل دون اتصال',
      intro: '[Joanium](https://www.joanium.com/) مساعد ذكاء اصطناعي لسطح المكتب على Windows وmacOS وLinux، يتحدث مع نماذج سحابية أو محلية ويشغّل وكلاء مجدولين ويتصل بالأدوات عبر MCP. تاريخ الإصدار 2026.1225.0 هو 25 ديسمبر 2026. تعتمد هذه المراجعة على موقع المطوّر وصفحة الشروط ومستودع GitHub، التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
      metaDescription: 'Joanium مجاني للاستخدام غير التجاري فقط، ويتطلب Ollama أو LM Studio دون اتصال. ما يفعله الوكيل المكتبي، القيود، الخصوصية والبدائل.',
      twitterDescription: 'Joanium مجاني للاستخدام غير التجاري فقط، ويتطلب Ollama أو LM Studio دون اتصال. ما يفعله الوكيل المكتبي، القيود، الخصوصية والبدائل.',
      audience: 'مستخدمو سطح المكتب الذين يريدون معرفة تكلفة Joanium والترخيص المطبق وكيف تعمل النماذج المحلية عبر Ollama أو LM Studio وما تقوله المصادر عن الخصوصية وأي الادعاءات لم يتأكد.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة Joanium',
      targetKeywords: [
        'مراجعة joanium',
        'joanium ذكاء اصطناعي',
        'joanium تطبيق سطح المكتب',
        'joanium ترخيص',
        'joanium مقابل 5ire',
        'وكيل ذكاء اصطناعي محلي لسطح المكتب ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium (الإصدار 2026.1225.0) مساعد ذكاء اصطناعي لسطح المكتب يعمل مع نماذج سحابية بمفاتيح API الخاصة بك أو مع نماذج محلية عبر Ollama أو LM Studio.** **شيفرته متاحة بترخيص غير تجاري (source-available)، لذا يحتاج الاستخدام التجاري إلى ترخيص مدفوع منفصل من المطوّر.**',
      quickAnswerTop: {
        ar: {
          question: 'ماذا أحتاج لتشغيل Joanium؟',
          answer: 'بحسب صفحة التنزيل: Windows 10 أو أحدث (64 بت)، أو macOS 11 أو أحدث، أو AppImage لنظام Linux بـ64 بت. وللنماذج المحلية تشغّل Ollama أو LM Studio أيضًا؛ وللنماذج السحابية تحضر مفتاح API الخاص بك.',
          bullets: [
            'التثبيت: Joanium.exe أو Joanium.dmg أو Joanium.AppImage من صفحة التنزيل، بنحو 150 إلى 170 MB بحسب الموقع.',
            'النماذج المحلية: Ollama وLM Studio هما المزوّدان المحليان المذكوران في وثائق المستودع.',
            'النماذج السحابية: بمفاتيحك الخاصة؛ وبحسب صفحة الشروط تنتقل الرسائل من جهازك إلى المزوّد الذي تختاره.',
            'الترخيص: PolyForm Noncommercial 1.0.0؛ مجاني للاستخدام الشخصي والتعليمي وغيره من الاستخدامات غير التجارية.',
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
          label: 'قبل تثبيت Joanium',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو Joanium؟',
          anchor: 'what-is-joanium',
        },
        {
          label: 'طريقة الحصول عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات الرئيسية',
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
          label: 'الحكم',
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
              text: 'Joanium تطبيق لسطح المكتب يجمع نافذة محادثة مع نماذج الذكاء الاصطناعي ووكلاء خلفية مجدولين وقنوات مراسلة وتكاملات أدوات.',
            },
            {
              type: 'plain-terms',
              text: 'تثبّته على حاسوبك وتضيف مزوّد نماذج (سحابيًا بمفتاحك، أو Ollama أو LM Studio يعمل محليًا)، ثم تتحدث معه أو تترك الوكلاء المحفوظين يعملون وفق جدول.',
            },
          ],
          items: [
            'الصيانة: يؤرّخ سجل التغييرات الإصدار 2026.1225.0 بتاريخ 25 ديسمبر 2026، ويوجد إيداع تصحيح بتاريخ 18 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: PolyForm Noncommercial 1.0.0؛ وتصفه صفحة الشروط بأنه source-available وليس مفتوح المصدر.',
            'المنصات: مثبّتات لـ Windows وmacOS وLinux على الموقع؛ ولا يُذكر تطبيق للهواتف.',
            'السعر: يقول الموقع إن التثبيت مجاني وبلا اشتراك؛ وتكاليف النماذج السحابية يفوترها مزوّدك.',
            'الأساس: موقع المطوّر وصفحة الشروط وملفات GitHub، قُرئت في 25 ديسمبر 2026، دون اختبار عملي.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'لم تثبّت PromptQuorum تطبيق Joanium ولم تشغّله ولم تقِسه. العبارات عن العمل دون اتصال والخصوصية والتكاملات من المطوّر نفسه.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت Joanium',
          content: [
            '**Joanium مجاني للاستخدام غير التجاري فقط، وادعاء «دون اتصال بالكامل» يفترض أن تشغّل Ollama أو LM Studio بنفسك.**',
          ],
          items: [
            'الترخيص: بحسب [صفحة الشروط](https://joanium.com/terms) الشيفرة source-available بترخيص PolyForm Noncommercial License 1.0.0، وليست مفتوحة المصدر. الاستخدام الشخصي والبحثي والهواية مجاني؛ وبحسب README يحتاج الاستخدام التجاري إلى ترخيص مدفوع منفصل من المطوّر.',
            'العمل دون اتصال: يقول README إنه يمكن العمل دون اتصال بالكامل مع Ollama أو LM Studio. ومع مزوّد سحابي تقول صفحة الشروط إن الرسائل تنتقل مباشرة من جهازك إلى ذلك المزوّد وتسري سياسة الخصوصية الخاصة به.',
            'عدد المزوّدين: يذكر الموقع 28 مزوّدًا، ويذكر README أكثر من 10، وتحصي وثائق المستودع 35 تعريف مزوّد؛ ولم توفّق PromptQuorum بينها.',
            'صلاحيات الوكلاء: تدرج وثائق المستودع أدوات للتحكم في الحاسوب (لقطات الشاشة والفأرة ولوحة المفاتيح والحافظة والنوافذ) ووكلاء مجدولين وقنوات مراسلة. تحقق مما يمكن لكل منها فعله قبل تفعيله؛ ولم تختبر PromptQuorum ضماناتها.',
            'التوقيع والتحديثات: لا تذكر صفحة التنزيل توقيع الشيفرة ولا المجاميع الاختبارية ولا فحص التحديثات، ولم تتحقق PromptQuorum منها.',
            'البدائل: [5ire](/ar/power-local-llm/5ire-review) أو [Msty](/ar/power-local-llm/msty-review) أو [Jan](/ar/power-local-llm/jan-review) للمحادثة على سطح المكتب مع نماذج محلية.',
          ],
          note: 'قُرئ في 25 ديسمبر 2026 من joanium.com وgithub.com/Joanium/Joanium. لم تثبّت PromptQuorum تطبيق Joanium ولم تختبره.',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'ما هو Joanium؟',
          content: [
            '**Joanium تطبيق سطح مكتب مبني على Electron يصفه المطوّر بأنه وكيل ذكاء اصطناعي لسطح المكتب يعتمد المحلي أولًا.** بحسب README يقدّم محادثة متعددة النماذج، ووكلاء خلفية ينفّذون أوامر محفوظة وفق جدول، وقنوات مراسلة (Telegram وWhatsApp وDiscord وSlack وZulip وMattermost)، وتكاملات مع GitHub وGmail وGoogle Drive والتقويم وSheets وDocs، ودعم MCP، وشخصيات ومهارات وذاكرة طويلة الأمد ومساحات عمل للمشاريع.',
            'بحسب صفحة الشروط لا يملك التطبيق نظام حسابات ولا واجهة خلفية خاصة به. الشيفرة منشورة في [Joanium/Joanium](https://github.com/Joanium/Joanium)؛ ويُذكر مطوّرها Joel Jolly في ملف الترخيص، ولا تُذكر أي شركة.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**يقدّم Joanium في صفحة التنزيل مثبّتًا مجانيًا لـ Windows وmacOS وLinux.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[joanium.com](https://www.joanium.com/) — الموقع الرسمي مع الوثائق والسوق',
            },
            {
              'الخيار': 'Windows 10 أو أحدث، 64 بت',
              'التفاصيل': '[تنزيل .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              'الخيار': 'macOS 11 أو أحدث، شامل',
              'التفاصيل': '[تنزيل .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              'الخيار': 'Linux، x86_64',
              'التفاصيل': '[تنزيل .AppImage](https://www.joanium.com/download) — AppImage لنظام Linux',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              'الخيار': 'الخصوصية',
              'التفاصيل': '[joanium.com/terms](https://joanium.com/terms) — شروط الاستخدام وملخص الخصوصية',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'التثبيت مجاني؛ النماذج السحابية يفوترها مزوّدك؛ والاستخدام التجاري يحتاج إلى ترخيص مدفوع منفصل',
            },
          ],
          note: 'الإصدار المراجَع: 2026.1225.0، مؤرّخ في 25 ديسمبر 2026 في [سجل التغييرات](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md)، وهو أحدث تحديث أصلي وقت التحقق. لم تعرض صفحة التنزيل رقم إصدار.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات الرئيسية',
          content: [
            'كل بند أدناه مأخوذ من README أو وثائق المستودع أو صفحات المطوّر؛ ولم يُختبر أي منها.',
          ],
          items: [
            '**النماذج.** محادثة مع مزوّدين سحابيين بمفاتيحك، أو مع نماذج محلية عبر Ollama وLM Studio، وهما المزوّدان المحليان في وثائق المستودع.',
            '**وكلاء الخلفية.** أوامر قابلة لإعادة الاستخدام تعمل وفق جدول، مثل ملخص صباحي لقضايا GitHub يُرسل إلى Slack، بحسب مثال README.',
            '**القنوات والتكاملات.** ردود عبر Telegram وWhatsApp وDiscord وSlack وZulip وMattermost، إضافة إلى أدوات GitHub وGmail وGoogle Drive والتقويم وSheets وDocs.',
            '**MCP والشخصيات والمهارات.** يمكن ربط أي خادم متوافق مع MCP؛ والشخصيات ومهارات Markdown مثبّتة مسبقًا، ويستضيف السوق ما يقدّمه المجتمع.',
            '**التحكم في الحاسوب والأمان.** تذكر الوثائق أدوات للقطات الشاشة والفأرة ولوحة المفاتيح والحافظة والنوافذ، وقفلًا للتطبيق مع تجزئة كلمة المرور وحظرًا بعد المحاولات الفاشلة.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**الأفراد والطلاب والهواة** الذين يريدون تطبيق سطح مكتب للنماذج السحابية والمحلية ويكفيهم ترخيص غير تجاري.',
            '**الجمعيات الخيرية والمدارس وجهات البحث العامة والمؤسسات الحكومية،** التي يدرجها نص ترخيص PolyForm Noncommercial 1.0.0 ضمن المؤسسات غير التجارية المسموح لها.',
            '**من يشغّل Ollama أو LM Studio بالفعل** ويريد فوقهما نافذة محادثة ووكلاء مجدولين وMCP.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            '**ادعاءات العمل دون اتصال والخصوصية.** يقول README «fully offline» وإن البيانات لا تغادر الجهاز؛ ولم تدقّق PromptQuorum الشيفرة ولا حركة الشبكة، والمزوّدون السحابيون يتلقون أوامرك.',
            '**التكاملات والوكلاء.** لم تُشغَّل أي ميزة لـ Gmail أو Drive أو القنوات أو الوكلاء المجدولين، فسلوكها وصلاحيات وصولها غير مختبرة.',
            '**عدد المزوّدين وعبارة «مفتوح المصدر».** تتباين أعداد المزوّدين بين المصادر، ويكتب جدول المقارنة في README «open source» بينما يكتب README نفسه وصفحة الشروط source-available.',
            '**المطوّر والموقع.** تذكر المصادر المطوّر دون شركة أو عنوان أو دولة، لذلك لم يُضبط علم لمقر الشركة.',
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
              'التطبيق': '[5ire](/ar/power-local-llm/5ire-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / Apache 2.0 (معدّل)',
              'الفرق الأساسي': 'عميل محادثة لسطح المكتب مع أدوات MCP؛ ترخيصه لا يقتصر على غير التجاري',
            },
            {
              'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'خطة مجانية وخطة مدفوعة / مغلق المصدر',
              'الفرق الأساسي': 'عميل محادثة بإدارة مدمجة للنماذج المحلية؛ مغلق المصدر',
            },
            {
              'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
              'المنصات': 'Windows وmacOS وLinux',
              'السعر / الترخيص': 'مجاني / Apache 2.0 (نسخة معدّلة)',
              'الفرق الأساسي': 'تطبيق محادثة يشغّل النماذج المحلية بنفسه؛ ترخيصه لا يقتصر على غير التجاري',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل Joanium مجاني للاستخدام التجاري؟',
              a: 'لا يتضمن ترخيصًا للاستخدام التجاري. بحسب README هو مجاني للاستخدام الشخصي والتعليمي وغير التجاري، ويحتاج الاستخدام التجاري إلى ترخيص مدفوع منفصل من المطوّر.',
            },
            {
              q: 'هل يمكن لـ Joanium العمل دون اتصال بالكامل؟',
              a: 'بحسب README نعم، مع Ollama أو LM Studio. أما المزوّدون السحابيون فيحتاجون إلى الإنترنت ومفتاح API الخاص بك.',
            },
            {
              q: 'على أي منصات يعمل Joanium؟',
              a: 'بحسب صفحة التنزيل: Windows 10 أو أحدث (64 بت) وmacOS 11 أو أحدث وLinux x86_64 عبر AppImage. ولا يُذكر تطبيق للهواتف.',
            },
            {
              q: 'هل يجمع Joanium بيانات قياس عن بُعد؟',
              a: 'تقول صفحة الشروط إنه لا توجد تحليلات ولا تقارير أعطال ولا قياس عن بُعد، وإن المحادثات ومفاتيح API تبقى في التخزين المحلي. ولم تتحقق PromptQuorum من ذلك.',
            },
            {
              q: 'ما أحدث إصدار من Joanium؟',
              a: 'يدرج سجل التغييرات الإصدار 2026.1225.0 بتاريخ 25 ديسمبر 2026، ويحمل المستودع وسمًا بالإصدار نفسه. جرى التحقق في 25 ديسمبر 2026.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'Joanium مساعد ذكاء اصطناعي لسطح المكتب (source-available) على Windows وmacOS وLinux، يجمع المحادثة مع نماذج سحابية أو محلية والوكلاء المجدولين وقنوات المراسلة وMCP. آخر تحديث له في 25 ديسمبر 2026. يناسب الأفراد والطلاب والهواة الذين يقبلون ترخيصًا غير تجاري ويستخدمون نماذجهم أو مفاتيحهم. في المقابل يحتاج الاستخدام التجاري إلى ترخيص منفصل، ويعتمد العمل دون اتصال على Ollama أو LM Studio، وتختلف المصادر في عدد المزوّدين، ولا تُذكر شركة ولا موقع، وعبارات الخصوصية والعمل دون اتصال من المطوّر نفسه.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع Joanium](https://www.joanium.com/) — وصف المنتج والمنصات والسعر، قُرئ في 25 ديسمبر 2026.',
            '[صفحة تنزيل Joanium](https://www.joanium.com/download) — المثبّتات ومتطلبات المنصات والحجم.',
            '[شروط Joanium والخصوصية](https://joanium.com/terms) — ملخص الترخيص ومعالجة البيانات.',
            '[Joanium على GitHub](https://github.com/Joanium/Joanium) — README وLICENSE ووثائق المستودع و[سجل التغييرات](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[5ire](/ar/power-local-llm/5ire-review) — عميل محادثة لسطح المكتب مع أدوات MCP.',
            '[Msty](/ar/power-local-llm/msty-review) — عميل محادثة لسطح المكتب مع إدارة النماذج المحلية.',
            '[Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة بمحرك نماذج محلية خاص به.',
            '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joanium 仅非商用免费，离线使用需要 Ollama 或 LM Studio',
      seoTitle: '安装 Joanium 前须知：非商用许可证与离线条件',
      intro: '[Joanium](https://www.joanium.com/) 是适用于 Windows、macOS 和 Linux 的桌面 AI 助手，可与云端或本地模型对话、运行定时智能体，并通过 MCP 连接工具。2026.1225.0 版的日期为 2026 年 12 月 25 日。本评测依据 2026 年 12 月 25 日读取的开发者网站、条款页面和 GitHub 仓库；PromptQuorum 没有安装或测试该应用。',
      metaDescription: 'Joanium 仅非商用免费，离线使用需要 Ollama 或 LM Studio。桌面智能体的功能、限制、隐私说明与替代方案，并说明哪些内容尚未验证。',
      twitterDescription: 'Joanium 仅非商用免费，离线使用需要 Ollama 或 LM Studio。桌面智能体的功能、限制、隐私说明与替代方案，并说明哪些内容尚未验证。',
      audience: '想了解 Joanium 费用、适用许可证、通过 Ollama 或 LM Studio 使用本地模型的方式、来源对隐私的说法，以及哪些说法尚未证实的桌面用户。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Joanium 评测',
      targetKeywords: [
        'joanium 评测',
        'joanium ai',
        'joanium 桌面应用',
        'joanium 许可证',
        'joanium vs 5ire',
        '本地 AI 桌面智能体 ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium（2026.1225.0 版）是一款桌面 AI 助手，可使用你自己的 API 密钥连接云端模型，或通过 Ollama 或 LM Studio 使用本地模型。** **它以非商用许可证提供源代码（source-available），商业使用需要向开发者另行购买付费许可证。**',
      quickAnswerTop: {
        zh: {
          question: '运行 Joanium 需要什么？',
          answer: '据下载页，需要 Windows 10 或更高版本（64 位）、macOS 11 或更高版本，或 64 位 Linux 的 AppImage。使用本地模型还需运行 Ollama 或 LM Studio；使用云端模型则需自备 API 密钥。',
          bullets: [
            '安装：下载页提供 Joanium.exe、Joanium.dmg 或 Joanium.AppImage，据网站约 150 至 170 MB。',
            '本地模型：仓库文档列出的本地提供商是 Ollama 和 LM Studio。',
            '云端模型：使用你自己的密钥；据条款页面，提示词从你的设备发送到你选择的提供商。',
            '许可证：PolyForm Noncommercial 1.0.0；个人、教育和其他非商用用途免费。',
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
          label: '安装 Joanium 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'Joanium 是什么？',
          anchor: 'what-is-joanium',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '主要功能',
          anchor: 'key-features',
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
              text: 'Joanium 是一款桌面应用，把 AI 模型对话窗口与定时后台智能体、消息渠道和工具集成结合在一起。',
            },
            {
              type: 'plain-terms',
              text: '你把它安装到电脑上，添加模型提供商（用自己密钥的云端服务，或在本地运行的 Ollama 或 LM Studio），然后就可以对话，或让保存好的智能体按计划运行。',
            },
          ],
          items: [
            '维护状况：更新日志把 2026.1225.0 版标为 2026 年 12 月 25 日，并有 2026 年 12 月 18 日的修复提交，因此不适用停更警告。',
            '许可证：PolyForm Noncommercial 1.0.0；条款页面称其为 source-available，而非开源。',
            '平台：网站提供 Windows、macOS 和 Linux 安装包；未列出手机应用。',
            '价格：网站称安装免费、无订阅；云端模型费用由你的提供商收取。',
            '依据：2026 年 12 月 25 日读取的开发者网站、条款页面和 GitHub 文件，未做实机测试。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum 没有安装、运行或测量 Joanium。关于离线使用、隐私和集成的说法均来自开发者。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 Joanium 之前',
          content: [
            '**Joanium 仅非商用免费，“完全离线”的说法以你自己运行 Ollama 或 LM Studio 为前提。**',
          ],
          items: [
            '许可证：据[条款页面](https://joanium.com/terms)，代码以 PolyForm Noncommercial License 1.0.0 提供源码（source-available），并非开源。个人、研究和业余使用免费；据 README，商业使用需要向开发者另行购买付费许可证。',
            '离线使用：README 称使用 Ollama 或 LM Studio 可完全离线。使用云端提供商时，条款页面称消息直接从你的设备发送到该提供商，适用该提供商自己的隐私政策。',
            '提供商数量：网站写 28 个，README 写 10 个以上，仓库文档统计有 35 个提供商定义；PromptQuorum 未能核对。',
            '智能体权限：仓库文档列出了电脑控制工具（截图、鼠标、键盘、剪贴板和窗口控制）、定时智能体和消息渠道。启用前请先确认各项功能能做什么；PromptQuorum 没有测试它们的安全措施。',
            '签名与更新：下载页未提及代码签名、校验和或更新检查，PromptQuorum 也未核实。',
            '替代方案：用本地模型做桌面聊天可看 [5ire](/zh/power-local-llm/5ire-review)、[Msty](/zh/power-local-llm/msty-review) 或 [Jan](/zh/power-local-llm/jan-review)。',
          ],
          note: '2026 年 12 月 25 日读取自 joanium.com 和 github.com/Joanium/Joanium。PromptQuorum 没有安装或测试 Joanium。',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'Joanium 是什么？',
          content: [
            '**Joanium 是一款 Electron 桌面应用，开发者称其为“本地优先”的 AI 桌面智能体。** 据 README，它提供多模型聊天、按计划运行已保存提示词的后台智能体、消息渠道（Telegram、WhatsApp、Discord、Slack、Zulip、Mattermost）、与 GitHub、Gmail、Google Drive、日历、表格和文档的集成、MCP 支持、角色、技能、长期记忆和项目工作区。',
            '据条款页面，该应用没有账号系统，也没有自己的后端。代码发布在 [Joanium/Joanium](https://github.com/Joanium/Joanium)；其开发者 Joel Jolly 在许可证文件中署名，未提及任何公司。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**Joanium 在下载页提供适用于 Windows、macOS 和 Linux 的免费安装包。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '官网',
              '详情': '[joanium.com](https://www.joanium.com/) — 官方网站，含文档和市场',
            },
            {
              '项目': 'Windows 10 或更高版本，64 位',
              '详情': '[下载 .exe](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              '项目': 'macOS 11 或更高版本，通用版',
              '详情': '[下载 .dmg](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              '项目': 'Linux，x86_64',
              '详情': '[下载 .AppImage](https://www.joanium.com/download) — Linux AppImage',
            },
            {
              '项目': '源代码',
              '详情': '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              '项目': '隐私政策',
              '详情': '[joanium.com/terms](https://joanium.com/terms) — 使用条款与隐私摘要',
            },
            {
              '项目': '价格',
              '详情': '安装免费；云端模型由你的提供商计费；商业使用需另购付费许可证',
            },
          ],
          note: '所查版本：2026.1225.0，[更新日志](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md)标注日期为 2026 年 12 月 25 日，是核查时最新的上游更新。下载页未显示版本号。',
        },
        features: {
          id: 'key-features',
          title: '主要功能',
          content: [
            '以下各项均来自 README、仓库文档或开发者页面，均未经测试。',
          ],
          items: [
            '**模型。** 使用你自己的密钥与云端提供商聊天，或通过仓库文档中的两个本地提供商 Ollama 和 LM Studio 使用本地模型。',
            '**后台智能体。** 可复用的提示词按计划运行，例如 README 中的示例：每天早上把 GitHub issue 摘要发到 Slack。',
            '**渠道与集成。** 通过 Telegram、WhatsApp、Discord、Slack、Zulip 和 Mattermost 回复，另有 GitHub、Gmail、Google Drive、日历、表格和文档工具。',
            '**MCP、角色与技能。** 可连接任何兼容 MCP 的服务器；角色和 Markdown 技能预装在应用中，社区贡献的在市场里。',
            '**电脑控制与安全。** 文档列出了截图、鼠标、键盘、剪贴板和窗口工具，以及带密码哈希和失败锁定的应用锁。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '**个人、学生和业余爱好者**，想要同时支持云端和本地模型的桌面应用，且可以接受非商用许可证。',
            '**慈善机构、学校、公共研究机构和政府机构**，PolyForm Noncommercial 1.0.0 的许可证文本将其列为允许的非商用组织。',
            '**已经在运行 Ollama 或 LM Studio 的用户**，想在其上增加聊天窗口、定时智能体和 MCP。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '**离线与隐私说法。** README 称“fully offline”且数据从不离开设备；PromptQuorum 没有审计代码或网络流量，云端提供商会收到你的提示词。',
            '**集成与智能体。** 没有运行 Gmail、Drive、渠道或定时智能体功能，其行为和访问范围均未测试。',
            '**提供商数量与“开源”表述。** 各来源给出的提供商数量不同，README 的对比表写“open source”，而同一份 README 和条款页面写 source-available。',
            '**开发者与所在地。** 来源提到了开发者，但未提及公司、地址或国家，因此未设置总部旗帜。',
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
              '应用': '[5ire](/zh/power-local-llm/5ire-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / Apache 2.0（修改版）',
              '主要区别': '带 MCP 工具的桌面聊天客户端；许可证不限于非商用',
            },
            {
              '应用': '[Msty](/zh/power-local-llm/msty-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费版和付费版 / 闭源',
              '主要区别': '内置本地模型管理的聊天客户端；闭源',
            },
            {
              '应用': '[Jan](/zh/power-local-llm/jan-review)',
              '平台': 'Windows、macOS、Linux',
              '价格 / 许可证': '免费 / Apache 2.0（变体）',
              '主要区别': '自己运行本地模型的聊天应用；许可证不限于非商用',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Joanium 可以免费用于商业用途吗？',
              a: '不包含商业使用许可。据 README，个人、教育和非商用用途免费，商业使用需要向开发者另购付费许可证。',
            },
            {
              q: 'Joanium 可以完全离线运行吗？',
              a: '据 README，使用 Ollama 或 LM Studio 可以。云端提供商需要联网和你自己的 API 密钥。',
            },
            {
              q: 'Joanium 支持哪些平台？',
              a: '据下载页，支持 Windows 10 或更高版本（64 位）、macOS 11 或更高版本，以及通过 AppImage 运行的 Linux x86_64。未列出手机应用。',
            },
            {
              q: 'Joanium 会收集遥测数据吗？',
              a: '条款页面称没有分析、崩溃报告或遥测，对话和 API 密钥保存在本地存储中。PromptQuorum 未验证这一点。',
            },
            {
              q: 'Joanium 的最新版本是什么？',
              a: '更新日志列出 2026.1225.0，日期为 2026 年 12 月 25 日，仓库中有同一版本号的标签。2026 年 12 月 25 日核查。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'Joanium 是适用于 Windows、macOS 和 Linux 的 source-available 桌面 AI 助手，把与云端或本地模型的对话、定时智能体、消息渠道和 MCP 结合在一起。最近一次更新是 2026 年 12 月 25 日。它适合接受非商用许可证、并使用自己模型或密钥的个人、学生和业余爱好者。需要留意的是：商业使用需要另一份许可证，离线使用依赖 Ollama 或 LM Studio，各来源在提供商数量上不一致，未提及公司或所在地，且隐私和离线的说法均来自开发者。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[Joanium 网站](https://www.joanium.com/) — 产品描述、平台和价格，2026 年 12 月 25 日读取。',
            '[Joanium 下载页](https://www.joanium.com/download) — 安装包、平台要求和大小。',
            '[Joanium 条款与隐私](https://joanium.com/terms) — 许可证摘要和数据处理。',
            '[GitHub 上的 Joanium](https://github.com/Joanium/Joanium) — README、LICENSE、仓库文档和[更新日志](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md)。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[5ire](/zh/power-local-llm/5ire-review) — 带 MCP 工具的桌面聊天客户端。',
            '[Msty](/zh/power-local-llm/msty-review) — 带本地模型管理的桌面聊天客户端。',
            '[Jan](/zh/power-local-llm/jan-review) — 自带本地模型引擎的聊天应用。',
            '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
      theme: 'Easiest Desktop Apps',
      title: 'Joanium은 비상업적 용도에만 무료, 오프라인에는 Ollama 또는 LM Studio 필요',
      seoTitle: 'Joanium 설치 전 확인할 점: 비상업적 라이선스 제한',
      intro: '[Joanium](https://www.joanium.com/)은 클라우드 또는 로컬 모델과 대화하고, 예약 실행되는 에이전트를 돌리며, MCP로 도구에 연결하는 Windows·macOS·Linux용 데스크톱 AI 어시스턴트입니다. 버전 2026.1225.0의 날짜는 2026년 12월 25일입니다. 이 리뷰는 2026년 12월 25일에 읽은 개발자 웹사이트와 약관 페이지, GitHub 저장소를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.',
      metaDescription: 'Joanium은 비상업적 용도에만 무료이며 오프라인에는 Ollama나 LM Studio가 필요합니다. 데스크톱 에이전트의 기능, 제한, 개인정보, 대안.',
      twitterDescription: 'Joanium은 비상업적 용도에만 무료이며 오프라인에는 Ollama나 LM Studio가 필요합니다. 데스크톱 에이전트의 기능, 제한, 개인정보, 대안.',
      audience: 'Joanium의 비용, 적용되는 라이선스, Ollama나 LM Studio를 통한 로컬 모델의 작동 방식, 개인정보에 대한 출처의 설명, 확인되지 않은 주장을 알고 싶은 데스크톱 사용자.',
      readTime: '6분 읽기',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Joanium 리뷰',
      targetKeywords: [
        'joanium 리뷰',
        'joanium ai',
        'joanium 데스크톱 앱',
        'joanium 라이선스',
        'joanium 5ire 비교',
        '로컬 AI 데스크톱 에이전트 ollama',
        'joanium ollama',
      ],
      current_models_mentioned: [
        'Ollama',
        'LM Studio',
      ],
      current_hardware_mentioned: [
        'Windows 10 or later (64-bit)',
        'macOS 11 or later',
        'Linux x86_64',
      ],
      leadAnswerBlock: '**Joanium(버전 2026.1225.0)은 자신의 API 키로 클라우드 모델을 쓰거나 Ollama 또는 LM Studio를 통해 로컬 모델을 쓰는 데스크톱 AI 어시스턴트입니다.** **소스는 비상업적 라이선스의 source-available이며, 업무 용도로 쓰려면 개발자의 별도 유료 라이선스가 필요합니다.**',
      quickAnswerTop: {
        ko: {
          question: 'Joanium을 실행하려면 무엇이 필요합니까?',
          answer: '다운로드 페이지에 따르면 Windows 10 이상(64비트), macOS 11 이상 또는 64비트 Linux의 AppImage가 필요합니다. 로컬 모델에는 Ollama나 LM Studio를 함께 실행하고, 클라우드 모델에는 자신의 API 키를 준비합니다.',
          bullets: [
            '설치: 다운로드 페이지의 Joanium.exe, Joanium.dmg, Joanium.AppImage. 사이트에 따르면 약 150~170 MB.',
            '로컬 모델: 저장소 문서에 나온 로컬 제공업체는 Ollama와 LM Studio 두 가지입니다.',
            '클라우드 모델: 자신의 키 사용. 약관 페이지에 따르면 프롬프트는 기기에서 선택한 제공업체로 전송됩니다.',
            '라이선스: PolyForm Noncommercial 1.0.0. 개인, 교육, 기타 비상업적 용도는 무료.',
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
          label: 'Joanium을 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'Joanium이란?',
          anchor: 'what-is-joanium',
        },
        {
          label: '설치 방법',
          anchor: 'get-it',
        },
        {
          label: '주요 기능',
          anchor: 'key-features',
        },
        {
          label: '누구에게 적합한가',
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
              text: 'Joanium은 AI 모델과 대화하는 창에 예약 실행되는 백그라운드 에이전트, 메시징 채널, 도구 연동을 결합한 데스크톱 앱입니다.',
            },
            {
              type: 'plain-terms',
              text: '컴퓨터에 설치한 뒤 모델 제공업체(자신의 키를 쓰는 클라우드, 또는 로컬에서 실행하는 Ollama나 LM Studio)를 추가하면 대화하거나 저장해 둔 에이전트를 일정에 따라 실행할 수 있습니다.',
            },
          ],
          items: [
            '유지 관리: 변경 이력은 버전 2026.1225.0의 날짜를 2026년 12월 25일로 적고 있고 2026년 12월 18일의 수정 커밋도 있어, 방치된 프로젝트 경고는 적용되지 않습니다.',
            '라이선스: PolyForm Noncommercial 1.0.0. 약관 페이지는 이를 오픈 소스가 아닌 source-available이라고 부릅니다.',
            '플랫폼: 사이트에 Windows, macOS, Linux 설치 파일이 있으며 스마트폰 앱은 나와 있지 않습니다.',
            '가격: 사이트에 따르면 설치는 무료이고 구독이 없습니다. 클라우드 모델 비용은 제공업체가 청구합니다.',
            '근거: 2026년 12월 25일에 읽은 개발자 웹사이트, 약관 페이지, GitHub 파일. 직접 사용 테스트는 하지 않았습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'PromptQuorum은 Joanium을 설치, 실행, 측정하지 않았습니다. 오프라인 사용, 개인정보, 연동에 대한 설명은 개발자의 주장입니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Joanium을 설치하기 전에',
          content: [
            '**Joanium은 비상업적 용도에만 무료이며, "완전 오프라인"은 Ollama나 LM Studio를 직접 실행한다는 전제가 있습니다.**',
          ],
          items: [
            '라이선스: [약관 페이지](https://joanium.com/terms)에 따르면 코드는 PolyForm Noncommercial License 1.0.0의 source-available이며 오픈 소스가 아닙니다. 개인·연구·취미 용도는 무료이고, README에 따르면 상업적 이용에는 개발자의 별도 유료 라이선스가 필요합니다.',
            '오프라인 사용: README는 Ollama 또는 LM Studio로 완전한 오프라인 사용이 가능하다고 밝힙니다. 클라우드 제공업체를 쓰면 약관 페이지에 따라 메시지가 기기에서 해당 제공업체로 직접 전송되며 그 제공업체의 개인정보 처리방침이 적용됩니다.',
            '제공업체 수: 사이트는 28개, README는 10개 이상, 저장소 문서는 제공업체 정의 35개라고 적고 있으며 PromptQuorum은 이를 맞춰 보지 않았습니다.',
            '에이전트 권한: 저장소 문서에는 컴퓨터 제어 도구(스크린샷, 마우스, 키보드, 클립보드, 창 제어), 예약 에이전트, 메시징 채널이 나와 있습니다. 켜기 전에 각각이 무엇을 할 수 있는지 확인하십시오. PromptQuorum은 이들의 안전장치를 테스트하지 않았습니다.',
            '서명과 업데이트: 다운로드 페이지에는 코드 서명, 체크섬, 업데이트 확인에 대한 언급이 없으며 PromptQuorum도 확인하지 않았습니다.',
            '대안: 로컬 모델로 데스크톱 채팅을 하려면 [5ire](/ko/power-local-llm/5ire-review), [Msty](/ko/power-local-llm/msty-review), [Jan](/ko/power-local-llm/jan-review).',
          ],
          note: '2026년 12월 25일에 joanium.com과 github.com/Joanium/Joanium에서 읽었습니다. PromptQuorum은 Joanium을 설치하거나 테스트하지 않았습니다.',
        },
        overview: {
          id: 'what-is-joanium',
          title: 'Joanium이란?',
          content: [
            '**Joanium은 개발자가 로컬 우선 AI 데스크톱 에이전트라고 부르는 Electron 기반 데스크톱 앱입니다.** README에 따르면 멀티 모델 채팅, 저장한 프롬프트를 일정에 따라 실행하는 백그라운드 에이전트, 메시징 채널(Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost), GitHub·Gmail·Google Drive·캘린더·시트·문서 연동, MCP 지원, 페르소나, 스킬, 장기 메모리, 프로젝트 작업 공간을 제공합니다.',
            '약관 페이지에 따르면 앱에는 계정 시스템도 자체 백엔드도 없습니다. 코드는 [Joanium/Joanium](https://github.com/Joanium/Joanium)에 공개되어 있으며, 개발자 Joel Jolly는 라이선스 파일에 이름이 나와 있고 회사는 언급되지 않습니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**Joanium은 다운로드 페이지에서 Windows, macOS, Linux용 무료 설치 파일을 제공합니다.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '웹사이트',
              '내용': '[joanium.com](https://www.joanium.com/) — 문서와 마켓플레이스가 있는 공식 사이트',
            },
            {
              '항목': 'Windows 10 이상, 64비트',
              '내용': '[.exe 다운로드](https://www.joanium.com/download) — Joanium.exe',
            },
            {
              '항목': 'macOS 11 이상, 유니버설',
              '내용': '[.dmg 다운로드](https://www.joanium.com/download) — Joanium.dmg',
            },
            {
              '항목': 'Linux, x86_64',
              '내용': '[.AppImage 다운로드](https://www.joanium.com/download) — Linux용 AppImage',
            },
            {
              '항목': '소스 코드',
              '내용': '[github.com/Joanium/Joanium](https://github.com/Joanium/Joanium) — PolyForm Noncommercial 1.0.0',
            },
            {
              '항목': '개인정보',
              '내용': '[joanium.com/terms](https://joanium.com/terms) — 이용 약관과 개인정보 요약',
            },
            {
              '항목': '가격',
              '내용': '설치는 무료. 클라우드 모델은 제공업체가 청구. 상업적 이용에는 별도 유료 라이선스 필요',
            },
          ],
          note: '검토한 버전: 2026.1225.0. [변경 이력](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md)에 2026년 12월 25일로 적혀 있으며, 확인 시점에 가장 최근의 업스트림 업데이트입니다. 다운로드 페이지에는 버전 번호가 표시되지 않았습니다.',
        },
        features: {
          id: 'key-features',
          title: '주요 기능',
          content: [
            '아래 항목은 모두 README, 저장소 문서, 개발자 페이지에서 가져왔으며 테스트하지 않았습니다.',
          ],
          items: [
            '**모델.** 자신의 키로 클라우드 제공업체와 대화하거나, 저장소 문서의 로컬 제공업체인 Ollama와 LM Studio를 통해 로컬 모델과 대화합니다.',
            '**백그라운드 에이전트.** 재사용 가능한 프롬프트를 일정에 따라 실행합니다. README의 예시는 매일 아침 GitHub 이슈 요약을 Slack으로 보내는 것입니다.',
            '**채널과 연동.** Telegram, WhatsApp, Discord, Slack, Zulip, Mattermost를 통한 답장, 그리고 GitHub, Gmail, Google Drive, 캘린더, 시트, 문서 도구.',
            '**MCP, 페르소나, 스킬.** MCP 호환 서버를 연결할 수 있고, 페르소나와 마크다운 스킬이 기본 설치되어 있으며 커뮤니티 것은 마켓플레이스에 있습니다.',
            '**컴퓨터 제어와 보안.** 문서에는 스크린샷, 마우스, 키보드, 클립보드, 창 도구와 비밀번호 해시 및 실패 시 잠금 기능이 있는 앱 잠금이 나와 있습니다.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            '**개인, 학생, 취미 사용자** 중 클라우드와 로컬 모델을 모두 쓰는 데스크톱 앱을 원하고 비상업적 라이선스로 충분한 분.',
            '**자선 단체, 학교, 공공 연구 기관, 정부 기관.** PolyForm Noncommercial 1.0.0 라이선스 문서는 이들을 허용되는 비상업 조직으로 명시합니다.',
            '**이미 Ollama나 LM Studio를 실행 중인 분** 중 그 위에 채팅 창, 예약 에이전트, MCP를 얹고 싶은 분.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '**오프라인과 개인정보 관련 주장.** README는 "fully offline"이며 데이터가 기기를 떠나지 않는다고 하지만, PromptQuorum은 코드와 네트워크 트래픽을 감사하지 않았고 클라우드 제공업체는 프롬프트를 받습니다.',
            '**연동과 에이전트.** Gmail, Drive, 채널, 예약 에이전트 기능은 실행하지 않았으므로 동작과 접근 범위는 확인되지 않았습니다.',
            '**제공업체 수와 "오픈 소스" 표기.** 출처마다 제공업체 수가 다르고, README의 비교표는 "open source"라고 적었지만 같은 README와 약관 페이지는 source-available이라고 합니다.',
            '**개발자와 소재지.** 출처에는 개발자 이름은 있으나 회사, 주소, 국가가 없어 본사 국기는 설정하지 않았습니다.',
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
              '앱': '[5ire](/ko/power-local-llm/5ire-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / Apache 2.0(수정판)',
              '주요 차이': 'MCP 도구를 갖춘 데스크톱 채팅 클라이언트, 라이선스가 비상업적 용도에 한정되지 않음',
            },
            {
              '앱': '[Msty](/ko/power-local-llm/msty-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 요금제와 유료 요금제 / 클로즈드 소스',
              '주요 차이': '로컬 모델 관리 기능을 내장한 채팅 클라이언트, 클로즈드 소스',
            },
            {
              '앱': '[Jan](/ko/power-local-llm/jan-review)',
              '플랫폼': 'Windows, macOS, Linux',
              '가격 / 라이선스': '무료 / Apache 2.0(변형)',
              '주요 차이': '로컬 모델을 직접 실행하는 채팅 앱, 라이선스가 비상업적 용도에 한정되지 않음',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Joanium은 업무용으로도 무료입니까?',
              a: '상업적 이용 라이선스는 포함되어 있지 않습니다. README에 따르면 개인, 교육, 비상업적 용도는 무료이고 상업적 이용에는 개발자의 별도 유료 라이선스가 필요합니다.',
            },
            {
              q: 'Joanium은 완전히 오프라인으로 실행됩니까?',
              a: 'README에 따르면 Ollama 또는 LM Studio로 가능합니다. 클라우드 제공업체에는 인터넷과 자신의 API 키가 필요하며.',
            },
            {
              q: 'Joanium은 어떤 플랫폼에서 실행됩니까?',
              a: '다운로드 페이지에 따르면 Windows 10 이상(64비트), macOS 11 이상, AppImage를 통한 Linux x86_64입니다. 스마트폰 앱은 나와 있지 않습니다.',
            },
            {
              q: 'Joanium은 원격 측정 데이터를 수집합니까?',
              a: '약관 페이지에는 분석, 충돌 보고, 원격 측정이 없으며 대화와 API 키는 로컬 저장소에 보관된다고 나와 있습니다. PromptQuorum은 이를 검증하지 않았습니다.',
            },
            {
              q: 'Joanium의 최신 버전은 무엇입니까?',
              a: '변경 이력에는 2026년 12월 25일자 2026.1225.0이 있고 저장소에도 같은 버전의 태그가 있습니다. 2026년 12월 25일에 확인했습니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'Joanium은 클라우드 또는 로컬 모델과의 채팅, 예약 에이전트, 메시징 채널, MCP를 결합한 Windows·macOS·Linux용 source-available 데스크톱 AI 어시스턴트입니다. 마지막 업데이트는 2026년 12월 25일입니다. 비상업적 라이선스를 받아들이고 자신의 모델이나 키를 쓰는 개인, 학생, 취미 사용자에게 맞습니다. 반면 업무 용도에는 별도 라이선스가 필요하고, 오프라인 사용은 Ollama나 LM Studio에 달려 있으며, 출처마다 제공업체 수가 다르고, 회사나 소재지가 나와 있지 않으며, 개인정보와 오프라인 관련 설명은 개발자의 주장이라는 점을 고려해야 합니다.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[Joanium 웹사이트](https://www.joanium.com/) — 제품 설명, 플랫폼, 가격(2026년 12월 25일 확인).',
            '[Joanium 다운로드 페이지](https://www.joanium.com/download) — 설치 파일, 플랫폼 요구 사항, 크기.',
            '[Joanium 약관 및 개인정보](https://joanium.com/terms) — 라이선스 요약과 데이터 처리.',
            '[GitHub의 Joanium](https://github.com/Joanium/Joanium) — README, LICENSE, 저장소 문서, [변경 이력](https://github.com/Joanium/Joanium/blob/main/CHANGELOG.md).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[5ire](/ko/power-local-llm/5ire-review) — MCP 도구를 갖춘 데스크톱 채팅 클라이언트.',
            '[Msty](/ko/power-local-llm/msty-review) — 로컬 모델 관리를 갖춘 데스크톱 채팅 클라이언트.',
            '[Jan](/ko/power-local-llm/jan-review) — 자체 로컬 모델 엔진을 가진 채팅 앱.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
