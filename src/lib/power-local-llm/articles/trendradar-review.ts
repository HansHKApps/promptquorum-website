// TrendRadar Review: self-hosted hot-list, RSS and web-search monitor (GitHub user sansan0)
// Slug: trendradar-review
// Companion to: local-deep-research-review, vane-review, gpt-researcher-review, feeds-fun-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/sansan0/TrendRadar (README, README-EN, config/config.yaml,
// docker/docker-compose.yml, docker/.env, tags, commits), trendradar.sandev.cc (home, quick start, AI analysis, Docker,
// GitHub Actions, web search, FAQ), sansan0.github.io/TrendRadar (config editor). No privacy or legal page on the site.
// Fact file: docs/name-search-facts/trendradar.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'https://trendradar.sandev.cc/en/',
    nugget: {
      angle: 'The default AI model is cloud DeepSeek',
      fact: 'The shipped config.yaml sets ai.model to deepseek/deepseek-flash with AI analysis and AI translation enabled and Chinese as the output language.',
      sourceUrl: 'https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml',
      readDate: '2026-12-25',
    },
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-en.webp',
    title: 'TrendRadar Review: The Default AI Model Is Cloud DeepSeek',
    seoTitle: 'TrendRadar Review: The Default AI Model Is Cloud DeepSeek',
    intro: 'TrendRadar is an open-source tool by the GitHub user sansan0 that gathers trending lists, RSS feeds and scheduled web searches, filters them and sends you a digest. This review is based on the [project repository](https://github.com/sansan0/TrendRadar), its configuration file and the [official documentation](https://trendradar.sandev.cc/en/), read on 25 December 2026; PromptQuorum has not installed or tested TrendRadar.',
    metaDescription: 'TrendRadar runs on your own server and filters news by keyword, but its AI defaults to cloud DeepSeek. Ollama setup, data flow, hosting and limits.',
    twitterDescription: 'TrendRadar review: self-hosted news monitoring with a cloud AI model set by default. How to switch to Ollama and what still leaves your machine.',
    audience: 'People who want a self-hosted news digest and need to know which parts run on their own hardware and which call an outside service.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TrendRadar review',
    targetKeywords: [
      'trendradar review',
      'trendradar github',
      'trendradar ollama',
      'trendradar docker',
      'trendradar mcp server',
      'self-hosted news aggregator ai',
      'trendradar english',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadar collects trending lists and RSS feeds on your own server, filters them and pushes a digest to chat apps or email.** **The configuration ships with a cloud DeepSeek model for AI analysis and translation, so using a local model is a change you make yourself.**',
    quickAnswerTop: {
      en: {
        question: 'Can TrendRadar use a local AI model?',
        answer: 'Yes. The [AI documentation](https://trendradar.sandev.cc/en/docs/ai-analysis/) describes Ollama: set the model to `ollama_chat/<model name>`, enter your server address as `api_base` and give any non-empty placeholder as the API key. Web search still needs the DeepSeek API.',
        bullets: [
          'Keyword filtering is the default and calls no AI model.',
          'AI analysis and translation are switched on in the shipped configuration.',
          'The default hot lists come from Chinese platforms.',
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
        label: 'What Is TrendRadar?',
        anchor: 'what-is-trendradar',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Use a Local Model',
        anchor: 'local-model',
      },
      {
        label: 'What Leaves Your Machine',
        anchor: 'data-flow',
      },
      {
        label: 'Price',
        anchor: 'pricing',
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
            text: 'TrendRadar is a self-hosted monitor that pulls headlines from several sources, keeps the ones you care about and sends them to you.',
          },
          {
            type: 'plain-terms',
            text: 'You list your topics once, and a program on your computer or server watches the news and reports back.',
          },
        ],
        items: [
          'Current release: version 6.13.0, dated 18 December 2026, with MCP server 5.0.0.',
          'Licence: GPL-3.0, source code on GitHub.',
          'Cost: the software is free; a cloud AI model or web search is billed by its provider.',
          'Ways to run it: Docker, a local Python install with uv, or GitHub Actions.',
          'Delivery: ten push channels, including Telegram, email, Slack, ntfy and a generic webhook.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the project\'s own repository, configuration file and documentation. PromptQuorum ran no installation and no benchmark.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install TrendRadar',
        content: '**Open the configuration file before the first run: it decides which outside services TrendRadar calls.**',
        items: [
          'What the start page does not lead with: the [shipped configuration](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) sets `deepseek/deepseek-flash`, a cloud model, with AI analysis and translation enabled and Chinese as output language.',
          'Known limit: on GitHub Actions the project stops the schedule unless you check in every 7 days, and history needs remote storage.',
          'Be careful: `docker/.env` is part of the repository, so git tracks it. Never commit or push it after adding keys or webhook addresses.',
          'Alternatives: [Local Deep Research](/power-local-llm/local-deep-research-review), [Vane](/power-local-llm/vane-review) or [Feeds Fun](/power-local-llm/feeds-fun-review).',
          'What this page adds: the Ollama settings, the outside services and the running options in one place.',
        ],
        note: 'Sources read on 25 December 2026. The README table describes `docker/.env` as untracked; the documentation site says it is tracked.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'What Is TrendRadar?',
        content: [
          '**TrendRadar is a Python program that collects headlines on a schedule, filters them and delivers a report.** Its sources are hot lists from platforms such as Zhihu, Weibo, Bilibili, Baidu and Douyin, any RSS or Atom feed, and web searches for topics you write down.',
          'Filtering uses a keyword file or, if you choose, an AI classifier. Results go to chat apps or email and into an HTML report, stored in SQLite. A separate MCP (Model Context Protocol) server lets an AI client such as Cherry Studio query the archive.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**TrendRadar is set up from a terminal or through GitHub; it is not a double-click app.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Docker',
            'How to get it': '`git clone https://github.com/sansan0/TrendRadar.git`, then `docker compose up -d` in `docker/`',
          },
          {
            Option: 'Local with uv',
            'How to get it': '`uv sync`, then `uv run python -m trendradar`',
          },
          {
            Option: 'GitHub Actions',
            'How to get it': 'Create a copy from the template and add your keys as repository Secrets',
          },
          {
            Option: 'Website',
            'How to get it': '[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[Quick start](https://trendradar.sandev.cc/en/docs/quick-start/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found on the project site',
          },
          {
            Option: 'Source code',
            'How to get it': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'The documentation recommends Docker for long-term use and asks you to set up at least one push channel. The local run needs Python 3.12 or newer, which uv can provide. A browser [configuration editor](https://sansan0.github.io/TrendRadar/) helps with the settings.',
      },
      localModel: {
        id: 'local-model',
        title: 'Use a Local Model',
        content: [
          '**To keep AI analysis and translation on your own hardware, point the `ai` section of `config/config.yaml` at Ollama.**',
        ],
        numberedItems: [
          'Start Ollama and download a model.',
          'Set `ai.model` to `ollama_chat/` followed by the model name.',
          'Set `ai.api_base` to the address of your Ollama server.',
          'Set `ai.api_key` to any non-empty placeholder; TrendRadar requires one.',
          'Set the two `language` fields under `ai_analysis` and `ai_translation` to the language you read.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Environment variables such as `AI_MODEL` and `AI_API_BASE` override the file, so check `docker/.env` too. From Docker, the address must be reachable from inside the container. `--doctor` checks the settings but sends no test request to the model.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'What Leaves Your Machine',
        content: [
          '**The program and its database can run on your own hardware, but several functions call outside services.** With the shipped settings, AI analysis and translation send the selected headlines to the DeepSeek API, if a key is set.',
          'Web search is off by default. When enabled, your search topics go to DeepSeek, the only built-in search provider.',
          'Hot lists come from the API of the open-source [newsnow](https://github.com/ourongxing/newsnow) project. The README asks users to keep the request frequency moderate, and you can host newsnow yourself and set `api_url`.',
          'Digests travel through whichever push service you choose.',
          'Since MCP server 5.0.0, the HTTP mode listens on `127.0.0.1` by default. `MCP_HTTP_TOKEN` is empty at first, which means no authentication; set it before putting the server behind a proxy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The project\'s FAQ says data stays in your own storage or S3 bucket and is not uploaded to any third-party analytics platform. PromptQuorum has not inspected network traffic.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price',
        content: ['**TrendRadar itself is free under GPL-3.0; possible costs come from the services you connect.**'],
        columns: ['Item', 'Who bills you', 'Note'],
        rows: [
          {
            Item: 'Software',
            'Who bills you': 'Nobody',
            Note: 'Open source',
          },
          {
            Item: 'AI analysis',
            'Who bills you': 'Your model provider',
            Note: 'No provider fee with a local Ollama model',
          },
          {
            Item: 'Web search',
            'Who bills you': 'DeepSeek',
            Note: 'Needs an API key',
          },
          {
            Item: 'Server',
            'Who bills you': 'Your host, if any',
            Note: 'A home computer or NAS also works',
          },
          {
            Item: 'Remote storage',
            'Who bills you': 'Your storage provider',
            Note: 'Used with GitHub Actions; the README notes Cloudflare R2 has a free tier',
          },
        ],
        note: 'The README says Cloudflare asks for a payment method before R2 can be enabled. Provider prices change, so check them on the provider\'s own page.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['Tool', 'Licence', 'Key difference'],
        rows: [
          {
            Tool: '[Local Deep Research](/power-local-llm/local-deep-research-review)',
            Licence: 'MIT',
            'Key difference': 'Researches a question in several steps with citations',
          },
          {
            Tool: '[Vane](/power-local-llm/vane-review)',
            Licence: 'MIT',
            'Key difference': 'Answers questions from web search with citations',
          },
          {
            Tool: '[GPT Researcher](/power-local-llm/gpt-researcher-review)',
            Licence: 'Apache-2.0',
            'Key difference': 'Agent that writes research reports on request',
          },
          {
            Tool: '[Feeds Fun](/power-local-llm/feeds-fun-review)',
            Licence: 'BSD-3-Clause',
            'Key difference': 'News reader that tags and scores feed entries',
          },
        ],
        note: 'TrendRadar fits when you want a recurring digest pushed to you. The research tools fit a one-off question, and Feeds Fun fits reading feeds in a browser.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is TrendRadar only for Chinese news?',
            a: 'No. You can add any RSS feed, and Hacker News and Yahoo Finance are enabled in the shipped file. The default hot lists are Chinese, though, and so are the configuration comments.',
          },
          {
            q: 'Can the reports be in English?',
            a: 'Yes. Set the `language` field under `ai_analysis` and `ai_translation` to `English`. Translation covers titles, with the scope chosen in the same file.',
          },
          {
            q: 'Does it run on GitHub without a server?',
            a: 'Yes, through GitHub Actions. The project requires a manual check-in within each 7-day cycle, and scheduled runs can start late.',
          },
          {
            q: 'Does asking the archive through MCP cost AI credits?',
            a: 'The project\'s FAQ says querying stored data does not use `AI_API_KEY`; the chat model in your MCP client is billed there.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TrendRadar suits people who want to stop scrolling feeds and are comfortable editing a YAML file. It is open source, filters by keyword without any AI and can run its AI steps on Ollama. The catches are the starting configuration, which points at a cloud model and Chinese output, a hot-list feed that depends on a third-party service, and web search that only works with DeepSeek.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[TrendRadar repository and README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — features, install, changelog, licence.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — default model, AI switches, sources and schedule.',
          '[Quick start](https://trendradar.sandev.cc/en/docs/quick-start/) and [AI analysis](https://trendradar.sandev.cc/en/docs/ai-analysis/) — running options and Ollama settings.',
          '[Official website](https://trendradar.sandev.cc/en/) — overview, FAQ links and version 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow) — the hot-list data service.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Deep Research Review](/power-local-llm/local-deep-research-review)',
          '[Ollama Review](/power-local-llm/ollama-review)',
          '[Feeds Fun Review](/power-local-llm/feeds-fun-review)',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'TrendRadar Review: The Default AI Model Is Cloud DeepSeek',
      description: 'TrendRadar runs on your own server and filters news by keyword, but its AI defaults to cloud DeepSeek. Ollama setup, data flow, hosting and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/trendradar-review',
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
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Users of self-hosted news monitoring tools',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'TrendRadar',
          operatingSystem: 'macOS, Linux, Windows',
          applicationCategory: 'UtilitiesApplication',
          softwareVersion: '6.13.0',
          license: 'https://www.gnu.org/licenses/gpl-3.0.html',
          url: 'https://trendradar.sandev.cc/en/',
        },
        {
          '@type': 'Thing',
          name: 'News monitoring',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/trendradar-review',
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
          name: 'TrendRadar Review',
          item: 'https://www.promptquorum.com/power-local-llm/trendradar-review',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-de.webp',
    title: 'TrendRadar im Test: Voreingestellt ist DeepSeek in der Cloud',
    seoTitle: 'TrendRadar Test: Standard-KI ist DeepSeek aus der Cloud',
    intro: 'TrendRadar ist ein quelloffenes Werkzeug des GitHub-Nutzers sansan0, das Trendlisten, RSS-Feeds und geplante Websuchen sammelt, filtert und Ihnen als Überblick schickt. Grundlage dieser Rezension sind das [Projekt-Repository](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md), die Konfigurationsdatei und die [offizielle Dokumentation](https://trendradar.sandev.cc/de/), gelesen am 25. Dezember 2026; PromptQuorum hat TrendRadar weder installiert noch getestet.',
    metaDescription: 'TrendRadar läuft auf dem eigenen Server und filtert Meldungen nach Stichwörtern, die KI nutzt aber ab Werk DeepSeek. Ollama, Datenwege, Grenzen.',
    twitterDescription: 'TrendRadar im Test: selbst gehostete Nachrichtenbeobachtung mit voreingestelltem Cloud-Modell. So stellen Sie auf Ollama um.',
    audience: 'Alle, die einen selbst gehosteten Nachrichtenüberblick wollen und wissen müssen, was auf eigener Hardware läuft und was fremde Dienste aufruft.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TrendRadar Test',
    targetKeywords: [
      'trendradar test',
      'trendradar deutsch',
      'trendradar ollama',
      'trendradar docker',
      'trendradar mcp server',
      'news aggregator selbst hosten ki',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadar sammelt auf Ihrem eigenen Server Trendlisten und RSS-Feeds, filtert sie und schickt einen Überblick an Chat-Apps oder per E-Mail.** **Für KI-Analyse und Übersetzung ist ab Werk ein DeepSeek-Modell in der Cloud eingetragen; auf ein lokales Modell stellen Sie selbst um.**',
    quickAnswerTop: {
      de: {
        question: 'Kann TrendRadar ein lokales KI-Modell nutzen?',
        answer: 'Ja. Die [KI-Dokumentation](https://trendradar.sandev.cc/de/docs/ai-analysis/) beschreibt Ollama: Modell auf `ollama_chat/<Modellname>` setzen, die Serveradresse als `api_base` eintragen und einen beliebigen nicht leeren Platzhalter als API-Schlüssel angeben. Die Websuche braucht weiterhin die DeepSeek-API.',
        bullets: [
          'Voreingestellt ist der Stichwortfilter, der kein KI-Modell aufruft.',
          'KI-Analyse und Übersetzung sind in der mitgelieferten Konfiguration eingeschaltet.',
          'Die voreingestellten Trendlisten stammen von chinesischen Plattformen.',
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
        label: 'Was ist TrendRadar?',
        anchor: 'what-is-trendradar',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Lokales Modell nutzen',
        anchor: 'local-model',
      },
      {
        label: 'Was Ihren Rechner verlässt',
        anchor: 'data-flow',
      },
      {
        label: 'Preis',
        anchor: 'pricing',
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
            text: 'TrendRadar ist ein selbst gehosteter Wächter, der Schlagzeilen aus mehreren Quellen holt, die passenden behält und sie Ihnen zuschickt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie nennen Ihre Themen einmal, und ein Programm auf Ihrem Rechner oder Server beobachtet die Nachrichten und meldet sich.',
          },
        ],
        items: [
          'Aktuelle Version: 6.13.0 vom 18. Dezember 2026, mit MCP-Server 5.0.0.',
          'Lizenz: GPL-3.0, Quellcode auf GitHub.',
          'Kosten: Die Software ist kostenlos; Cloud-KI und Websuche rechnet der jeweilige Anbieter ab.',
          'Betrieb: Docker, lokale Python-Installation mit uv oder GitHub Actions.',
          'Zustellung: zehn Kanäle, darunter Telegram, E-Mail, Slack, ntfy und ein allgemeiner Webhook.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Rezension stützt sich auf Repository, Konfigurationsdatei und Dokumentation des Projekts. PromptQuorum hat nichts installiert und nichts gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie TrendRadar installieren',
        content: '**Öffnen Sie vor dem ersten Lauf die Konfigurationsdatei: Sie legt fest, welche fremden Dienste TrendRadar aufruft.**',
        items: [
          'Was die Startseite nicht nach vorn stellt: Die [mitgelieferte Konfiguration](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) trägt das Cloud-Modell `deepseek/deepseek-flash` ein, mit aktiver Analyse und Übersetzung und Chinesisch als Ausgabesprache.',
          'Bekannte Grenze: Auf GitHub Actions stoppt das Projekt den Zeitplan ohne Check-in alle 7 Tage, und für den Verlauf braucht es externen Speicher.',
          'Vorsicht: `docker/.env` gehört zum Repository und wird von git verfolgt. Committen oder pushen Sie die Datei nie, wenn Schlüssel oder Webhooks darin stehen.',
          'Alternativen: [Local Deep Research](/de/power-local-llm/local-deep-research-review), [Vane](/de/power-local-llm/vane-review) oder [Feeds Fun](/de/power-local-llm/feeds-fun-review).',
          'Was diese Seite ergänzt: Ollama-Einstellungen, fremde Dienste und Betriebsarten an einer Stelle.',
        ],
        note: 'Quellen gelesen am 25. Dezember 2026. Die README-Tabelle nennt `docker/.env` nicht versioniert, die Dokumentationsseite nennt sie versioniert.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'Was ist TrendRadar?',
        content: [
          '**TrendRadar ist ein Python-Programm, das nach Zeitplan Schlagzeilen sammelt, filtert und als Bericht ausliefert.** Quellen sind Trendlisten von Plattformen wie Zhihu, Weibo, Bilibili, Baidu und Douyin, beliebige RSS- oder Atom-Feeds und Websuchen zu Themen, die Sie notieren.',
          'Gefiltert wird mit einer Stichwortdatei oder wahlweise mit einem KI-Klassifikator. Die Treffer gehen an Chat-Apps oder per E-Mail und in einen HTML-Bericht; gespeichert wird in SQLite. Ein eigener MCP-Server (Model Context Protocol) lässt KI-Clients wie Cherry Studio das Archiv abfragen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**TrendRadar wird im Terminal oder über GitHub eingerichtet; eine App zum Doppelklicken ist es nicht.**',
        ],
        columns: ['Weg', 'So geht es'],
        rows: [
          {
            Weg: 'Docker',
            'So geht es': '`git clone https://github.com/sansan0/TrendRadar.git`, dann `docker compose up -d` in `docker/`',
          },
          {
            Weg: 'Lokal mit uv',
            'So geht es': '`uv sync`, danach `uv run python -m trendradar`',
          },
          {
            Weg: 'GitHub Actions',
            'So geht es': 'Kopie aus der Vorlage erstellen und Schlüssel als Repository-Secrets eintragen',
          },
          {
            Weg: 'Website',
            'So geht es': '[trendradar.sandev.cc](https://trendradar.sandev.cc/de/)',
          },
          {
            Weg: 'Dokumentation',
            'So geht es': '[Schnellstart](https://trendradar.sandev.cc/de/docs/quick-start/)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So geht es': 'Keine eigene Seite auf der Projektwebsite gefunden',
          },
          {
            Weg: 'Quellcode',
            'So geht es': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'Die Dokumentation empfiehlt für den Dauerbetrieb Docker und verlangt mindestens einen eingerichteten Zustellkanal. Der lokale Betrieb braucht Python 3.12 oder neuer, das uv bereitstellen kann. Ein [Konfigurationseditor](https://sansan0.github.io/TrendRadar/) im Browser hilft bei den Einstellungen.',
      },
      localModel: {
        id: 'local-model',
        title: 'Lokales Modell nutzen',
        content: [
          '**Damit Analyse und Übersetzung auf Ihrer Hardware bleiben, stellen Sie den Abschnitt `ai` in `config/config.yaml` auf Ollama um.**',
        ],
        numberedItems: [
          'Ollama starten und ein Modell laden.',
          '`ai.model` auf `ollama_chat/` plus Modellname setzen.',
          '`ai.api_base` auf die Adresse Ihres Ollama-Servers setzen.',
          '`ai.api_key` auf einen beliebigen nicht leeren Platzhalter setzen; TrendRadar verlangt ihn.',
          'Die beiden Felder `language` unter `ai_analysis` und `ai_translation` auf Ihre Lesesprache setzen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Umgebungsvariablen wie `AI_MODEL` und `AI_API_BASE` haben Vorrang vor der Datei, prüfen Sie also auch `docker/.env`. Aus Docker heraus muss die Adresse im Container erreichbar sein. `--doctor` prüft die Einstellungen, schickt aber keine Testanfrage an das Modell.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Was Ihren Rechner verlässt',
        content: [
          '**Programm und Datenbank können auf eigener Hardware laufen, mehrere Funktionen rufen jedoch fremde Dienste auf.** In der Voreinstellung gehen die ausgewählten Schlagzeilen für Analyse und Übersetzung an die DeepSeek-API, sofern ein Schlüssel gesetzt ist.',
          'Die Websuche ist ab Werk aus. Ist sie aktiv, gehen Ihre Suchthemen an DeepSeek, den einzigen eingebauten Suchanbieter.',
          'Die Trendlisten kommen von der API des quelloffenen Projekts [newsnow](https://github.com/ourongxing/newsnow). Die README bittet um maßvolle Abrufhäufigkeit; newsnow lässt sich selbst hosten und per `api_url` eintragen.',
          'Die Überblicke laufen über den Zustelldienst, den Sie wählen.',
          'Seit MCP-Server 5.0.0 lauscht der HTTP-Modus standardmäßig auf `127.0.0.1`. `MCP_HTTP_TOKEN` ist anfangs leer, also ohne Anmeldung; setzen Sie ihn, bevor der Server hinter einen Proxy kommt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Laut FAQ des Projekts bleiben die Daten im eigenen Speicher oder S3-Bucket und werden an keine fremde Analyseplattform übertragen. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis',
        content: [
          '**TrendRadar selbst ist unter GPL-3.0 kostenlos; Kosten können durch angebundene Dienste entstehen.**',
        ],
        columns: ['Posten', 'Wer abrechnet', 'Hinweis'],
        rows: [
          {
            Posten: 'Software',
            'Wer abrechnet': 'Niemand',
            Hinweis: 'Open Source',
          },
          {
            Posten: 'KI-Analyse',
            'Wer abrechnet': 'Ihr Modellanbieter',
            Hinweis: 'Mit lokalem Ollama-Modell keine Anbietergebühr',
          },
          {
            Posten: 'Websuche',
            'Wer abrechnet': 'DeepSeek',
            Hinweis: 'API-Schlüssel nötig',
          },
          {
            Posten: 'Server',
            'Wer abrechnet': 'Gegebenenfalls Ihr Hoster',
            Hinweis: 'Ein Heimrechner oder NAS genügt auch',
          },
          {
            Posten: 'Externer Speicher',
            'Wer abrechnet': 'Ihr Speicheranbieter',
            Hinweis: 'Bei GitHub Actions; laut README hat Cloudflare R2 ein Gratiskontingent',
          },
        ],
        note: 'Laut README verlangt Cloudflare vor der Aktivierung von R2 ein Zahlungsmittel. Anbieterpreise ändern sich; prüfen Sie sie auf der Seite des Anbieters.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: ['Werkzeug', 'Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            Werkzeug: '[Local Deep Research](/de/power-local-llm/local-deep-research-review)',
            Lizenz: 'MIT',
            'Wesentlicher Unterschied': 'Recherchiert eine Frage in mehreren Schritten mit Quellen',
          },
          {
            Werkzeug: '[Vane](/de/power-local-llm/vane-review)',
            Lizenz: 'MIT',
            'Wesentlicher Unterschied': 'Beantwortet Fragen aus der Websuche mit Quellen',
          },
          {
            Werkzeug: '[GPT Researcher](/de/power-local-llm/gpt-researcher-review)',
            Lizenz: 'Apache-2.0',
            'Wesentlicher Unterschied': 'Agent, der auf Anfrage Rechercheberichte schreibt',
          },
          {
            Werkzeug: '[Feeds Fun](/de/power-local-llm/feeds-fun-review)',
            Lizenz: 'BSD-3-Clause',
            'Wesentlicher Unterschied': 'Nachrichtenleser, der Einträge verschlagwortet und bewertet',
          },
        ],
        note: 'TrendRadar passt, wenn ein wiederkehrender Überblick zu Ihnen kommen soll. Die Recherche-Werkzeuge eignen sich für Einzelfragen, Feeds Fun zum Lesen im Browser.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist TrendRadar nur für chinesische Nachrichten?',
            a: 'Nein. Sie können jeden RSS-Feed eintragen; Hacker News und Yahoo Finance sind ab Werk aktiv. Die voreingestellten Trendlisten sind aber chinesisch, ebenso die Kommentare in der Konfiguration.',
          },
          {
            q: 'Können die Berichte auf Deutsch erscheinen?',
            a: 'Ja. Setzen Sie das Feld `language` unter `ai_analysis` und `ai_translation` etwa auf `German`. Übersetzt werden Titel; den Umfang wählen Sie in derselben Datei.',
          },
          {
            q: 'Läuft es ohne eigenen Server auf GitHub?',
            a: 'Ja, über GitHub Actions. Das Projekt verlangt innerhalb jedes 7-Tage-Zyklus einen manuellen Check-in, und geplante Läufe können sich verspäten.',
          },
          {
            q: 'Kostet eine Archivabfrage über MCP KI-Guthaben?',
            a: 'Laut FAQ des Projekts verbraucht die Abfrage gespeicherter Daten den `AI_API_KEY` nicht; das Chat-Modell Ihres MCP-Clients wird dort abgerechnet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'TrendRadar passt zu allen, die nicht mehr durch Feeds scrollen wollen und sich eine YAML-Datei zutrauen. Es ist quelloffen, filtert per Stichwort ganz ohne KI und kann die KI-Schritte auf Ollama ausführen. Die Haken: eine Ausgangskonfiguration mit Cloud-Modell und chinesischer Ausgabe, Trendlisten über einen fremden Dienst und eine Websuche, die nur mit DeepSeek funktioniert.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[TrendRadar-Repository und README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — Funktionen, Installation, Änderungen, Lizenz.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — Standardmodell, KI-Schalter, Quellen und Zeitplan.',
          '[Schnellstart](https://trendradar.sandev.cc/de/docs/quick-start/) und [KI-Analyse](https://trendradar.sandev.cc/de/docs/ai-analysis/) — Betriebsarten und Ollama-Einstellungen.',
          '[Offizielle Website](https://trendradar.sandev.cc/de/) — Überblick und Version 6.13.0. [FAQ](https://trendradar.sandev.cc/de/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow) — der Dienst hinter den Trendlisten.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Local Deep Research im Test](/de/power-local-llm/local-deep-research-review)',
          '[Ollama im Test](/de/power-local-llm/ollama-review)',
          '[Feeds Fun im Test](/de/power-local-llm/feeds-fun-review)',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-es.webp',
    title: 'Reseña de TrendRadar: el modelo de IA por defecto es DeepSeek',
    seoTitle: 'TrendRadar: el modelo de IA por defecto está en la nube',
    intro: 'TrendRadar es una herramienta de código abierto del usuario de GitHub sansan0 que reúne listas de tendencias, fuentes RSS y búsquedas web programadas, las filtra y te envía un resumen. Esta reseña se basa en el [repositorio del proyecto](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md), su archivo de configuración y la [documentación oficial](https://trendradar.sandev.cc/en/), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado TrendRadar.',
    metaDescription: 'TrendRadar corre en tu servidor y filtra noticias por palabras clave, pero su IA usa DeepSeek en la nube por defecto. Ollama, flujo de datos y límites.',
    twitterDescription: 'TrendRadar: vigilancia de noticias autoalojada con un modelo en la nube por defecto. Cómo pasar a Ollama y qué sigue saliendo de tu equipo.',
    audience: 'Personas que quieren un resumen de noticias autoalojado y necesitan saber qué se ejecuta en su hardware y qué llama a servicios externos.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de TrendRadar',
    targetKeywords: [
      'trendradar reseña',
      'trendradar español',
      'trendradar ollama',
      'trendradar docker',
      'trendradar servidor mcp',
      'agregador de noticias con ia autoalojado',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadar reúne en tu propio servidor listas de tendencias y fuentes RSS, las filtra y envía un resumen a aplicaciones de chat o por correo.** **La configuración trae un modelo DeepSeek en la nube para el análisis y la traducción, así que usar un modelo local es un cambio que haces tú.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede TrendRadar usar un modelo de IA local?',
        answer: 'Sí. La [documentación de IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) describe Ollama: pon el modelo en `ollama_chat/<nombre del modelo>`, indica la dirección de tu servidor en `api_base` y da como clave API cualquier texto no vacío. La búsqueda web sigue necesitando la API de DeepSeek.',
        bullets: [
          'El filtro por palabras clave es el predeterminado y no llama a ningún modelo.',
          'El análisis y la traducción con IA vienen activados en la configuración.',
          'Las listas de tendencias predeterminadas son de plataformas chinas.',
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
        label: '¿Qué es TrendRadar?',
        anchor: 'what-is-trendradar',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Usar un modelo local',
        anchor: 'local-model',
      },
      {
        label: 'Qué sale de tu equipo',
        anchor: 'data-flow',
      },
      {
        label: 'Precio',
        anchor: 'pricing',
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
            text: 'TrendRadar es un monitor autoalojado que toma titulares de varias fuentes, conserva los que te interesan y te los envía.',
          },
          {
            type: 'plain-terms',
            text: 'Indicas tus temas una vez y un programa en tu ordenador o servidor vigila las noticias y te informa.',
          },
        ],
        items: [
          'Versión actual: 6.13.0, con fecha 18 de diciembre de 2026, y servidor MCP 5.0.0.',
          'Licencia: GPL-3.0, con el código en GitHub.',
          'Coste: el programa es gratuito; la IA en la nube y la búsqueda web las cobra su proveedor.',
          'Formas de ejecutarlo: Docker, instalación local de Python con uv o GitHub Actions.',
          'Entrega: diez canales, entre ellos Telegram, correo, Slack, ntfy y un webhook genérico.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La reseña se apoya en el repositorio, la configuración y la documentación del proyecto. PromptQuorum no lo ha instalado ni ha hecho mediciones.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar TrendRadar',
        content: '**Abre el archivo de configuración antes de la primera ejecución: decide qué servicios externos llama TrendRadar.**',
        items: [
          'Lo que la portada no pone en primer plano: la [configuración incluida](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) fija `deepseek/deepseek-flash`, un modelo en la nube, con análisis y traducción activados y el chino como idioma de salida.',
          'Límite conocido: en GitHub Actions el proyecto detiene la programación si no confirmas cada 7 días, y el historial necesita almacenamiento remoto.',
          'Cuidado: `docker/.env` forma parte del repositorio y git lo rastrea. No lo confirmes ni lo subas después de añadir claves o direcciones de webhook.',
          'Alternativas: [Local Deep Research](/es/power-local-llm/local-deep-research-review), [Vane](/es/power-local-llm/vane-review) o [Feeds Fun](/es/power-local-llm/feeds-fun-review).',
          'Lo que añade esta página: los ajustes de Ollama, los servicios externos y las formas de ejecución en un solo lugar.',
        ],
        note: 'Fuentes consultadas el 25 de diciembre de 2026. La tabla del README describe `docker/.env` como no rastreado; el sitio de documentación dice que sí lo está.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: '¿Qué es TrendRadar?',
        content: [
          '**TrendRadar es un programa en Python que recoge titulares según un horario, los filtra y entrega un informe.** Sus fuentes son listas de tendencias de plataformas como Zhihu, Weibo, Bilibili, Baidu y Douyin, cualquier fuente RSS o Atom y búsquedas web sobre los temas que anotes.',
          'Filtra con un archivo de palabras clave o, si quieres, con un clasificador de IA. Los resultados van a aplicaciones de chat o al correo y a un informe HTML, y se guardan en SQLite. Un servidor MCP (Model Context Protocol) aparte permite que un cliente de IA como Cherry Studio consulte el archivo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**TrendRadar se configura desde la terminal o a través de GitHub; no es una aplicación de doble clic.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`git clone https://github.com/sansan0/TrendRadar.git` y `docker compose up -d` en `docker/`',
          },
          {
            'Opción': 'Local con uv',
            'Cómo obtenerlo': '`uv sync` y después `uv run python -m trendradar`',
          },
          {
            'Opción': 'GitHub Actions',
            'Cómo obtenerlo': 'Crea una copia desde la plantilla y añade tus claves como Secrets del repositorio',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)',
          },
          {
            'Opción': 'Documentación',
            'Cómo obtenerlo': '[Guía rápida](https://trendradar.sandev.cc/en/docs/quick-start/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró una página propia en el sitio del proyecto',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'La documentación recomienda Docker para uso prolongado y pide configurar al menos un canal de envío. La ejecución local requiere Python 3.12 o posterior, que uv puede proporcionar. Un [editor de configuración](https://sansan0.github.io/TrendRadar/) en el navegador ayuda con los ajustes.',
      },
      localModel: {
        id: 'local-model',
        title: 'Usar un modelo local',
        content: [
          '**Para que el análisis y la traducción se queden en tu hardware, apunta la sección `ai` de `config/config.yaml` a Ollama.**',
        ],
        numberedItems: [
          'Arranca Ollama y descarga un modelo.',
          'Pon `ai.model` en `ollama_chat/` seguido del nombre del modelo.',
          'Pon en `ai.api_base` la dirección de tu servidor Ollama.',
          'Pon en `ai.api_key` cualquier texto no vacío; TrendRadar lo exige.',
          'Cambia los dos campos `language` de `ai_analysis` y `ai_translation` al idioma que lees.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Variables de entorno como `AI_MODEL` y `AI_API_BASE` tienen prioridad sobre el archivo, así que revisa también `docker/.env`. Desde Docker, la dirección debe ser accesible dentro del contenedor. `--doctor` comprueba los ajustes, pero no envía ninguna petición de prueba al modelo.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Qué sale de tu equipo',
        content: [
          '**El programa y su base de datos pueden ejecutarse en tu hardware, pero varias funciones llaman a servicios externos.** Con los ajustes iniciales, el análisis y la traducción envían los titulares seleccionados a la API de DeepSeek, si hay una clave.',
          'La búsqueda web viene desactivada. Al activarla, tus temas van a DeepSeek, el único proveedor de búsqueda integrado.',
          'Las listas de tendencias llegan de la API del proyecto de código abierto [newsnow](https://github.com/ourongxing/newsnow). El README pide moderar la frecuencia de las peticiones, y puedes alojar newsnow tú y definir `api_url`.',
          'Los resúmenes viajan por el servicio de envío que elijas.',
          'Desde el servidor MCP 5.0.0, el modo HTTP escucha por defecto en `127.0.0.1`. `MCP_HTTP_TOKEN` está vacío al principio, es decir, sin autenticación; defínelo antes de ponerlo tras un proxy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las preguntas frecuentes del proyecto dicen que los datos se quedan en tu almacenamiento o bucket S3 y no se suben a plataformas de analítica de terceros. PromptQuorum no ha inspeccionado el tráfico de red.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio',
        content: [
          '**TrendRadar es gratuito bajo GPL-3.0; los posibles costes vienen de los servicios que conectes.**',
        ],
        columns: ['Concepto', 'Quién cobra', 'Nota'],
        rows: [
          {
            Concepto: 'Programa',
            'Quién cobra': 'Nadie',
            Nota: 'Código abierto',
          },
          {
            Concepto: 'Análisis con IA',
            'Quién cobra': 'Tu proveedor de modelos',
            Nota: 'Sin cuota de proveedor con un modelo local en Ollama',
          },
          {
            Concepto: 'Búsqueda web',
            'Quién cobra': 'DeepSeek',
            Nota: 'Necesita clave API',
          },
          {
            Concepto: 'Servidor',
            'Quién cobra': 'Tu alojamiento, si lo hay',
            Nota: 'También sirve un ordenador doméstico o un NAS',
          },
          {
            Concepto: 'Almacenamiento remoto',
            'Quién cobra': 'Tu proveedor',
            Nota: 'Para GitHub Actions; según el README, Cloudflare R2 tiene nivel gratuito',
          },
        ],
        note: 'Según el README, Cloudflare pide un medio de pago antes de activar R2. Los precios cambian: consúltalos en la página del proveedor.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['Herramienta', 'Licencia', 'Diferencia principal'],
        rows: [
          {
            Herramienta: '[Local Deep Research](/es/power-local-llm/local-deep-research-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Investiga una pregunta en varios pasos y cita fuentes',
          },
          {
            Herramienta: '[Vane](/es/power-local-llm/vane-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Responde preguntas con búsqueda web y citas',
          },
          {
            Herramienta: '[GPT Researcher](/es/power-local-llm/gpt-researcher-review)',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Agente que redacta informes de investigación por encargo',
          },
          {
            Herramienta: '[Feeds Fun](/es/power-local-llm/feeds-fun-review)',
            Licencia: 'BSD-3-Clause',
            'Diferencia principal': 'Lector de noticias que etiqueta y puntúa las entradas',
          },
        ],
        note: 'TrendRadar encaja si quieres recibir un resumen periódico. Las herramientas de investigación sirven para una pregunta puntual, y Feeds Fun para leer en el navegador.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿TrendRadar es solo para noticias chinas?',
            a: 'No. Puedes añadir cualquier fuente RSS, y Hacker News y Yahoo Finance vienen activadas. Eso sí, las listas de tendencias predeterminadas son chinas, igual que los comentarios de la configuración.',
          },
          {
            q: '¿Pueden salir los informes en español?',
            a: 'Sí. Pon el campo `language` de `ai_analysis` y `ai_translation` en `Spanish`, por ejemplo. Se traducen títulos, con el alcance que elijas en el mismo archivo.',
          },
          {
            q: '¿Funciona en GitHub sin servidor?',
            a: 'Sí, con GitHub Actions. El proyecto exige una confirmación manual dentro de cada ciclo de 7 días, y las ejecuciones programadas pueden retrasarse.',
          },
          {
            q: '¿Consultar el archivo por MCP gasta saldo de IA?',
            a: 'Según las preguntas frecuentes del proyecto, consultar datos guardados no usa `AI_API_KEY`; el modelo de chat de tu cliente MCP se factura allí.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'TrendRadar conviene a quien quiere dejar de repasar fuentes y se maneja con un archivo YAML. Es de código abierto, filtra por palabras clave sin IA y puede ejecutar los pasos de IA en Ollama. Las pegas son la configuración inicial, que apunta a un modelo en la nube y escribe en chino, unas listas que dependen de un servicio ajeno y una búsqueda web que solo funciona con DeepSeek.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README de TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — funciones, instalación, cambios y licencia.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — modelo por defecto, interruptores de IA, fuentes y horario.',
          '[Guía rápida](https://trendradar.sandev.cc/en/docs/quick-start/) y [análisis con IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) — formas de ejecución y ajustes de Ollama.',
          '[Sitio oficial](https://trendradar.sandev.cc/en/) — presentación y versión 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow) — el servicio de las listas de tendencias.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Local Deep Research](/es/power-local-llm/local-deep-research-review)',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review)',
          '[Reseña de Feeds Fun](/es/power-local-llm/feeds-fun-review)',
          '[Directorio de software de IA local](/es/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-fr.webp',
    title: 'Avis sur TrendRadar : l’IA par défaut est DeepSeek, dans le cloud',
    seoTitle: 'TrendRadar : l’IA par défaut est DeepSeek dans le cloud',
    intro: 'TrendRadar est un outil open source de l’utilisateur GitHub sansan0 qui rassemble des listes de tendances, des flux RSS et des recherches web programmées, les filtre et vous envoie une synthèse. Cet avis s’appuie sur le [dépôt du projet](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md), son fichier de configuration et la [documentation officielle](https://trendradar.sandev.cc/en/), lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé TrendRadar.',
    metaDescription: 'TrendRadar tourne sur votre serveur et filtre par mots-clés, mais son IA utilise par défaut DeepSeek dans le cloud. Ollama, flux de données, limites.',
    twitterDescription: 'TrendRadar : une veille auto-hébergée avec un modèle cloud par défaut. Passer à Ollama et savoir ce qui quitte votre machine.',
    audience: 'Ceux qui veulent une veille d’actualité auto-hébergée et doivent savoir ce qui tourne sur leur matériel et ce qui appelle des services externes.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis TrendRadar',
    targetKeywords: [
      'trendradar avis',
      'trendradar français',
      'trendradar ollama',
      'trendradar docker',
      'trendradar serveur mcp',
      'veille actualité ia auto-hébergée',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadar collecte sur votre propre serveur des listes de tendances et des flux RSS, les filtre et envoie une synthèse vers une messagerie ou par e-mail.** **La configuration prévoit un modèle DeepSeek dans le cloud pour l’analyse et la traduction : passer à un modèle local est un réglage à faire vous-même.**',
    quickAnswerTop: {
      fr: {
        question: 'TrendRadar peut-il utiliser un modèle d’IA local ?',
        answer: 'Oui. La [documentation IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) décrit Ollama : réglez le modèle sur `ollama_chat/<nom du modèle>`, indiquez l’adresse de votre serveur dans `api_base` et donnez comme clé API une valeur non vide quelconque. La recherche web exige toujours l’API DeepSeek.',
        bullets: [
          'Le filtrage par mots-clés est le réglage par défaut et n’appelle aucun modèle.',
          'L’analyse et la traduction par IA sont activées dans la configuration fournie.',
          'Les listes de tendances par défaut viennent de plateformes chinoises.',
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
        label: 'Qu’est-ce que TrendRadar ?',
        anchor: 'what-is-trendradar',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Utiliser un modèle local',
        anchor: 'local-model',
      },
      {
        label: 'Ce qui quitte votre machine',
        anchor: 'data-flow',
      },
      {
        label: 'Prix',
        anchor: 'pricing',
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
            text: 'TrendRadar est un moniteur auto-hébergé qui récupère des titres de plusieurs sources, garde ceux qui vous concernent et vous les envoie.',
          },
          {
            type: 'plain-terms',
            text: 'Vous indiquez vos sujets une fois, et un programme sur votre ordinateur ou serveur surveille l’actualité et vous rend compte.',
          },
        ],
        items: [
          'Version actuelle : 6.13.0, datée du 18 décembre 2026, avec le serveur MCP 5.0.0.',
          'Licence : GPL-3.0, code source sur GitHub.',
          'Coût : le logiciel est gratuit ; l’IA cloud et la recherche web sont facturées par leur fournisseur.',
          'Modes d’exécution : Docker, installation Python locale avec uv ou GitHub Actions.',
          'Envoi : dix canaux, dont Telegram, e-mail, Slack, ntfy et un webhook générique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur le dépôt, la configuration et la documentation du projet. PromptQuorum n’a rien installé ni mesuré.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer TrendRadar',
        content: '**Ouvrez le fichier de configuration avant la première exécution : il décide des services externes appelés par TrendRadar.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : la [configuration fournie](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) fixe `deepseek/deepseek-flash`, un modèle cloud, avec analyse et traduction activées et le chinois comme langue de sortie.',
          'Limite connue : sur GitHub Actions, le projet arrête la planification sans confirmation tous les 7 jours, et l’historique exige un stockage distant.',
          'Attention : `docker/.env` fait partie du dépôt et git le suit. Ne le validez ni ne le poussez après y avoir ajouté des clés ou des adresses de webhook.',
          'Alternatives : [Local Deep Research](/fr/power-local-llm/local-deep-research-review), [Vane](/fr/power-local-llm/vane-review) ou [Feeds Fun](/fr/power-local-llm/feeds-fun-review).',
          'Ce qu’ajoute cette page : les réglages Ollama, les services externes et les modes d’exécution au même endroit.',
        ],
        note: 'Sources lues le 25 décembre 2026. Le tableau du README dit `docker/.env` non suivi ; le site de documentation dit qu’il est suivi.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'Qu’est-ce que TrendRadar ?',
        content: [
          '**TrendRadar est un programme Python qui collecte des titres selon un horaire, les filtre et livre un rapport.** Ses sources sont les listes de tendances de plateformes comme Zhihu, Weibo, Bilibili, Baidu et Douyin, tout flux RSS ou Atom et des recherches web sur les sujets que vous notez.',
          'Le filtrage utilise un fichier de mots-clés ou, au choix, un classificateur IA. Les résultats partent vers une messagerie ou par e-mail et dans un rapport HTML, stockés dans SQLite. Un serveur MCP (Model Context Protocol) séparé permet à un client d’IA comme Cherry Studio d’interroger l’archive.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**TrendRadar se configure dans un terminal ou via GitHub ; ce n’est pas une application à double-cliquer.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Docker',
            'Comment l’obtenir': '`git clone https://github.com/sansan0/TrendRadar.git`, puis `docker compose up -d` dans `docker/`',
          },
          {
            Option: 'En local avec uv',
            'Comment l’obtenir': '`uv sync`, puis `uv run python -m trendradar`',
          },
          {
            Option: 'GitHub Actions',
            'Comment l’obtenir': 'Créez une copie depuis le modèle et ajoutez vos clés comme Secrets du dépôt',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[Démarrage rapide](https://trendradar.sandev.cc/en/docs/quick-start/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune page dédiée trouvée sur le site du projet',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'La documentation recommande Docker pour un usage durable et demande de configurer au moins un canal d’envoi. L’exécution locale exige Python 3.12 ou plus récent, que uv peut fournir. Un [éditeur de configuration](https://sansan0.github.io/TrendRadar/) dans le navigateur aide aux réglages.',
      },
      localModel: {
        id: 'local-model',
        title: 'Utiliser un modèle local',
        content: [
          '**Pour que l’analyse et la traduction restent sur votre matériel, dirigez la section `ai` de `config/config.yaml` vers Ollama.**',
        ],
        numberedItems: [
          'Démarrez Ollama et téléchargez un modèle.',
          'Réglez `ai.model` sur `ollama_chat/` suivi du nom du modèle.',
          'Indiquez dans `ai.api_base` l’adresse de votre serveur Ollama.',
          'Mettez dans `ai.api_key` une valeur non vide quelconque ; TrendRadar l’exige.',
          'Réglez les deux champs `language` de `ai_analysis` et `ai_translation` sur votre langue de lecture.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Des variables d’environnement comme `AI_MODEL` et `AI_API_BASE` priment sur le fichier : vérifiez aussi `docker/.env`. Depuis Docker, l’adresse doit être joignable dans le conteneur. `--doctor` contrôle les réglages sans envoyer de requête d’essai au modèle.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Ce qui quitte votre machine',
        content: [
          '**Le programme et sa base peuvent tourner sur votre matériel, mais plusieurs fonctions appellent des services externes.** Avec les réglages d’origine, l’analyse et la traduction envoient les titres retenus à l’API DeepSeek, si une clé est renseignée.',
          'La recherche web est désactivée par défaut. Une fois activée, vos sujets partent chez DeepSeek, seul fournisseur de recherche intégré.',
          'Les listes de tendances viennent de l’API du projet open source [newsnow](https://github.com/ourongxing/newsnow). Le README demande une fréquence de requêtes modérée ; vous pouvez héberger newsnow et définir `api_url`.',
          'Les synthèses passent par le service d’envoi que vous choisissez.',
          'Depuis le serveur MCP 5.0.0, le mode HTTP écoute par défaut sur `127.0.0.1`. `MCP_HTTP_TOKEN` est vide au départ, donc sans authentification : définissez-le avant de placer le serveur derrière un proxy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La FAQ du projet indique que les données restent dans votre stockage ou bucket S3 et ne sont envoyées à aucune plateforme d’analyse tierce. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix',
        content: [
          '**TrendRadar est gratuit sous GPL-3.0 ; les coûts éventuels viennent des services que vous branchez.**',
        ],
        columns: ['Poste', 'Qui facture', 'Remarque'],
        rows: [
          {
            Poste: 'Logiciel',
            'Qui facture': 'Personne',
            Remarque: 'Open source',
          },
          {
            Poste: 'Analyse par IA',
            'Qui facture': 'Votre fournisseur de modèle',
            Remarque: 'Aucun frais de fournisseur avec un modèle Ollama local',
          },
          {
            Poste: 'Recherche web',
            'Qui facture': 'DeepSeek',
            Remarque: 'Clé API nécessaire',
          },
          {
            Poste: 'Serveur',
            'Qui facture': 'Votre hébergeur, le cas échéant',
            Remarque: 'Un ordinateur personnel ou un NAS convient aussi',
          },
          {
            Poste: 'Stockage distant',
            'Qui facture': 'Votre fournisseur',
            Remarque: 'Pour GitHub Actions ; selon le README, Cloudflare R2 a une offre gratuite',
          },
        ],
        note: 'Selon le README, Cloudflare demande un moyen de paiement avant d’activer R2. Les tarifs évoluent : vérifiez-les chez le fournisseur.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Outil', 'Licence', 'Différence principale'],
        rows: [
          {
            Outil: '[Local Deep Research](/fr/power-local-llm/local-deep-research-review)',
            Licence: 'MIT',
            'Différence principale': 'Étudie une question en plusieurs étapes avec citations',
          },
          {
            Outil: '[Vane](/fr/power-local-llm/vane-review)',
            Licence: 'MIT',
            'Différence principale': 'Répond aux questions par recherche web, avec sources',
          },
          {
            Outil: '[GPT Researcher](/fr/power-local-llm/gpt-researcher-review)',
            Licence: 'Apache-2.0',
            'Différence principale': 'Agent qui rédige des rapports de recherche à la demande',
          },
          {
            Outil: '[Feeds Fun](/fr/power-local-llm/feeds-fun-review)',
            Licence: 'BSD-3-Clause',
            'Différence principale': 'Lecteur d’actualités qui étiquette et note les articles',
          },
        ],
        note: 'TrendRadar convient si vous voulez recevoir une synthèse régulière. Les outils de recherche répondent à une question ponctuelle, Feeds Fun sert à lire dans le navigateur.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'TrendRadar ne sert-il qu’à l’actualité chinoise ?',
            a: 'Non. Vous pouvez ajouter n’importe quel flux RSS, et Hacker News et Yahoo Finance sont activés d’origine. Les listes de tendances par défaut sont toutefois chinoises, comme les commentaires de la configuration.',
          },
          {
            q: 'Les rapports peuvent-ils être en français ?',
            a: 'Oui. Réglez le champ `language` de `ai_analysis` et `ai_translation` sur `French`, par exemple. La traduction porte sur les titres, selon le périmètre choisi dans le même fichier.',
          },
          {
            q: 'Fonctionne-t-il sur GitHub sans serveur ?',
            a: 'Oui, avec GitHub Actions. Le projet impose une confirmation manuelle dans chaque cycle de 7 jours, et les exécutions programmées peuvent être retardées.',
          },
          {
            q: 'Interroger l’archive via MCP coûte-t-il des crédits IA ?',
            a: 'Selon la FAQ du projet, l’interrogation des données stockées n’utilise pas `AI_API_KEY` ; le modèle de discussion de votre client MCP est facturé chez lui.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TrendRadar convient à ceux qui veulent cesser de faire défiler leurs flux et savent modifier un fichier YAML. Il est open source, filtre par mots-clés sans IA et peut exécuter les étapes d’IA avec Ollama. Les bémols : une configuration de départ orientée vers un modèle cloud et le chinois, des listes qui dépendent d’un service tiers et une recherche web limitée à DeepSeek.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README de TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — fonctions, installation, nouveautés, licence.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — modèle par défaut, options IA, sources et horaire.',
          '[Démarrage rapide](https://trendradar.sandev.cc/en/docs/quick-start/) et [analyse IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) — modes d’exécution et réglages Ollama.',
          '[Site officiel](https://trendradar.sandev.cc/en/) — présentation et version 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow) — le service des listes de tendances.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Local Deep Research](/fr/power-local-llm/local-deep-research-review)',
          '[Avis sur Ollama](/fr/power-local-llm/ollama-review)',
          '[Avis sur Feeds Fun](/fr/power-local-llm/feeds-fun-review)',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-ja.webp',
    title: 'TrendRadarレビュー：標準のAIモデルはクラウドのDeepSeek',
    seoTitle: 'TrendRadar：標準AIはクラウドのDeepSeek',
    intro: 'TrendRadarは、GitHubユーザーsansan0氏によるオープンソースのツールです。トレンド一覧、RSSフィード、定期的なウェブ検索を集めて絞り込み、要約を送ります。このレビューは[プロジェクトのリポジトリ](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)、設定ファイル、[公式ドキュメント](https://trendradar.sandev.cc/ja/)を2026年12月25日に読んでまとめたもので、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'TrendRadarは自分のサーバーで動き、キーワードでニュースを絞り込みます。ただしAI機能の標準はクラウドのDeepSeekです。Ollamaへの切り替え、データの流れ、制限を解説します。',
    twitterDescription: 'TrendRadarレビュー：自前で動かすニュース監視。AIの標準はクラウドです。Ollamaへの切り替え方と外に出るデータ。',
    audience: '自前で動くニュース要約がほしく、何が手元で動き、何が外部サービスを呼ぶのかを知りたい人。',
    readTime: '約6分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TrendRadar レビュー',
    targetKeywords: [
      'trendradar レビュー',
      'trendradar 使い方',
      'trendradar ollama',
      'trendradar docker',
      'trendradar mcp',
      'ニュース収集 AI セルフホスト',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadarは自分のサーバーでトレンド一覧やRSSを集め、絞り込んでチャットアプリやメールに要約を送ります。** **AI分析と翻訳には初期設定でクラウドのDeepSeekが指定されているため、ローカルモデルを使うには自分で設定を変えます。**',
    quickAnswerTop: {
      ja: {
        question: 'TrendRadarでローカルのAIモデルは使えますか？',
        answer: '使えます。[AIのドキュメント](https://trendradar.sandev.cc/ja/docs/ai-analysis/)にOllamaの方法があります。モデルを`ollama_chat/<モデル名>`にし、サーバーのアドレスを`api_base`に入れ、APIキーには空でない任意の文字列を指定します。ウェブ検索には引き続きDeepSeekのAPIが必要です。',
        bullets: ['標準はキーワード絞り込みで、AIモデルを呼びません。', '同梱の設定ではAI分析と翻訳が有効です。', '初期状態のトレンド一覧は中国のサービスのものです。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐにわかる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'TrendRadarとは',
        anchor: 'what-is-trendradar',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'ローカルモデルを使う',
        anchor: 'local-model',
      },
      {
        label: '外に送られる情報',
        anchor: 'data-flow',
      },
      {
        label: '料金',
        anchor: 'pricing',
      },
      {
        label: '競合・代替ツール',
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
            text: 'TrendRadarは、複数の情報源から見出しを集め、関心のあるものだけを残して届ける自前運用の監視ツールです。',
          },
          {
            type: 'plain-terms',
            text: '関心のある話題を一度書いておけば、手元のパソコンやサーバーがニュースを見張って知らせてくれます。',
          },
        ],
        items: [
          '最新版：6.13.0（2026年12月18日付）、MCPサーバーは5.0.0。',
          'ライセンス：GPL-3.0、ソースはGitHubで公開。',
          '費用：本体は無料。クラウドAIとウェブ検索は各事業者の課金です。',
          '実行方法：Docker、uvによるローカル実行、GitHub Actions。',
          '配信先：Telegram、メール、Slack、ntfy、汎用Webhookなど10種類。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューはプロジェクトのリポジトリ、設定ファイル、ドキュメントに基づきます。PromptQuorumはインストールも計測もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TrendRadarを入れる前に',
        content: '**初回実行の前に設定ファイルを開いてください。どの外部サービスを呼ぶかはそこで決まります。**',
        items: [
          'トップページで目立たない点：[同梱の設定](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)はクラウドの`deepseek/deepseek-flash`を指定し、分析と翻訳が有効で、出力言語は中国語です。',
          '既知の制限：GitHub Actionsでは7日ごとのチェックインがないと定期実行が止まり、履歴には外部ストレージが必要です。',
          '注意：`docker/.env`はリポジトリに含まれ、gitの追跡対象です。キーやWebhookを書いた後はコミットもプッシュもしないでください。',
          '代替：[Local Deep Research](/ja/power-local-llm/local-deep-research-review)、[Vane](/ja/power-local-llm/vane-review)、[Feeds Fun](/ja/power-local-llm/feeds-fun-review)。',
          'このページで補う点：Ollamaの設定、外部サービス、実行方法をまとめています。',
        ],
        note: '出典は2026年12月25日に確認。READMEの表は`docker/.env`を追跡対象外とし、ドキュメントサイトは追跡対象としています。',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'TrendRadarとは',
        content: [
          '**TrendRadarは、決まった時刻に見出しを集め、絞り込んでレポートを届けるPythonプログラムです。** 情報源は知乎、Weibo、Bilibili、百度、抖音などのトレンド一覧、任意のRSSやAtomフィード、指定した話題のウェブ検索です。',
          '絞り込みはキーワードファイル、または任意でAI分類を使います。結果はチャットアプリやメールとHTMLレポートに出力され、SQLiteに保存されます。別のMCP（Model Context Protocol）サーバーを使えば、Cherry StudioなどのAIクライアントから蓄積データを調べられます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**設定はターミナルかGitHub上で行います。ダブルクリックで使うアプリではありません。**'],
        columns: ['方法', '入手手順'],
        rows: [
          {
            '方法': 'Docker',
            '入手手順': '`git clone https://github.com/sansan0/TrendRadar.git`の後、`docker/`で`docker compose up -d`',
          },
          {
            '方法': 'uvでローカル実行',
            '入手手順': '`uv sync`の後、`uv run python -m trendradar`',
          },
          {
            '方法': 'GitHub Actions',
            '入手手順': 'テンプレートからコピーを作り、キーをリポジトリのSecretsに登録',
          },
          {
            '方法': '公式サイト',
            '入手手順': '[trendradar.sandev.cc](https://trendradar.sandev.cc/ja/)',
          },
          {
            '方法': 'ドキュメント',
            '入手手順': '[クイックスタート](https://trendradar.sandev.cc/ja/docs/quick-start/)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手手順': '公式サイトに専用ページは見つかりませんでした',
          },
          {
            '方法': 'ソースコード',
            '入手手順': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'ドキュメントは長期運用にDockerを推奨し、配信先を一つ以上設定するよう求めています。ローカル実行にはPython 3.12以降が必要で、uvで用意できます。ブラウザの[設定エディタ](https://sansan0.github.io/TrendRadar/)も使えます。',
      },
      localModel: {
        id: 'local-model',
        title: 'ローカルモデルを使う',
        content: ['**分析と翻訳を手元の機器で行うには、`config/config.yaml`の`ai`セクションをOllamaに向けます。**'],
        numberedItems: [
          'Ollamaを起動し、モデルをダウンロードします。',
          '`ai.model`を`ollama_chat/`とモデル名の組み合わせにします。',
          '`ai.api_base`にOllamaサーバーのアドレスを入れます。',
          '`ai.api_key`に空でない任意の文字列を入れます。TrendRadarが必須としています。',
          '`ai_analysis`と`ai_translation`の`language`を読みたい言語にします。',
        ],
        callouts: [
          {
            type: 'note',
            text: '`AI_MODEL`や`AI_API_BASE`などの環境変数はファイルより優先されるため、`docker/.env`も確認してください。Dockerでは、コンテナ内から届くアドレスが必要です。`--doctor`は設定を点検しますが、モデルへの試験リクエストは送りません。',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '外に送られる情報',
        content: [
          '**プログラムとデータベースは手元で動かせますが、いくつかの機能は外部サービスを呼びます。** 初期設定では、キーを設定すると分析と翻訳の対象となる見出しがDeepSeekのAPIに送られます。',
          'ウェブ検索は初期状態で無効です。有効にすると検索テーマは、唯一の組み込み検索事業者であるDeepSeekに送られます。',
          'トレンド一覧はオープンソースの[newsnow](https://github.com/ourongxing/newsnow)のAPIから取得します。READMEは取得頻度を控えめにするよう求めています。newsnowは自分で運用して`api_url`に指定もできます。',
          '要約は選んだ配信サービスを経由します。',
          'MCPサーバー5.0.0以降、HTTPモードは標準で`127.0.0.1`を待ち受けます。`MCP_HTTP_TOKEN`は初期状態が空で、認証がありません。プロキシの後ろに置く前に設定してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトのFAQは、データは自分のストレージやS3バケットに残り、第三者の分析基盤には送らないとしています。PromptQuorumは通信内容を調べていません。',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: ['**TrendRadar本体はGPL-3.0で無料です。費用が生じるとすれば接続するサービス側です。**'],
        columns: ['項目', '請求元', '備考'],
        rows: [
          {
            '項目': 'ソフトウェア',
            '請求元': 'なし',
            '備考': 'オープンソース',
          },
          {
            '項目': 'AI分析',
            '請求元': 'モデル提供事業者',
            '備考': 'ローカルのOllamaモデルなら事業者への支払いなし',
          },
          {
            '項目': 'ウェブ検索',
            '請求元': 'DeepSeek',
            '備考': 'APIキーが必要',
          },
          {
            '項目': 'サーバー',
            '請求元': '利用する場合のホスティング事業者',
            '備考': '自宅のパソコンやNASでも可',
          },
          {
            '項目': '外部ストレージ',
            '請求元': 'ストレージ事業者',
            '備考': 'GitHub Actionsで使用。READMEによるとCloudflare R2には無料枠があります',
          },
        ],
        note: 'READMEによると、CloudflareはR2の有効化前に支払い方法の登録を求めます。価格は変わるため事業者のページで確認してください。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合・代替ツール',
        columns: ['ツール', 'ライセンス', '主な違い'],
        rows: [
          {
            'ツール': '[Local Deep Research](/ja/power-local-llm/local-deep-research-review)',
            'ライセンス': 'MIT',
            '主な違い': '質問を複数段階で調べ、出典を示す',
          },
          {
            'ツール': '[Vane](/ja/power-local-llm/vane-review)',
            'ライセンス': 'MIT',
            '主な違い': 'ウェブ検索をもとに出典付きで回答する',
          },
          {
            'ツール': '[GPT Researcher](/ja/power-local-llm/gpt-researcher-review)',
            'ライセンス': 'Apache-2.0',
            '主な違い': '依頼に応じて調査レポートを書くエージェント',
          },
          {
            'ツール': '[Feeds Fun](/ja/power-local-llm/feeds-fun-review)',
            'ライセンス': 'BSD-3-Clause',
            '主な違い': '記事にタグと点数を付けるニュースリーダー',
          },
        ],
        note: '定期的な要約を受け取りたいならTrendRadarが向きます。単発の質問には調査ツール、ブラウザで読むにはFeeds Funが向きます。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'TrendRadarは中国のニュース専用ですか？',
            a: 'いいえ。任意のRSSを追加でき、Hacker NewsとYahoo Financeは初期状態で有効です。ただし標準のトレンド一覧は中国のもので、設定ファイルの説明も中国語です。',
          },
          {
            q: 'レポートを日本語にできますか？',
            a: 'できます。`ai_analysis`と`ai_translation`の`language`を`Japanese`などにします。翻訳されるのは見出しで、範囲は同じファイルで選びます。',
          },
          {
            q: 'サーバーなしでGitHub上で動きますか？',
            a: 'GitHub Actionsで動きます。プロジェクトは7日の周期ごとに手動のチェックインを求め、定期実行は遅れることがあります。',
          },
          {
            q: 'MCPで蓄積データを調べるとAI利用料がかかりますか？',
            a: 'プロジェクトのFAQによると、保存済みデータの照会は`AI_API_KEY`を使いません。MCPクライアント側の会話モデルはそちらで課金されます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'TrendRadarは、フィードを追い続けるのをやめたい人で、YAMLファイルの編集に抵抗がない人に向きます。オープンソースで、AIなしのキーワード絞り込みができ、AI処理はOllamaでも行えます。注意点は、初期設定がクラウドのモデルと中国語出力であること、トレンド一覧が外部サービス頼みであること、ウェブ検索がDeepSeek専用であることです。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[TrendRadarのリポジトリとREADME](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)：機能、導入、更新履歴、ライセンス。',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)：標準モデル、AIのオンオフ、情報源、スケジュール。',
          '[クイックスタート](https://trendradar.sandev.cc/ja/docs/quick-start/)と[AI分析](https://trendradar.sandev.cc/ja/docs/ai-analysis/)：実行方法とOllamaの設定。',
          '[公式サイト](https://trendradar.sandev.cc/ja/)：概要とバージョン6.13.0。 [FAQ](https://trendradar.sandev.cc/ja/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow)：トレンド一覧のデータサービス。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Local Deep Researchレビュー](/ja/power-local-llm/local-deep-research-review)',
          '[Ollamaレビュー](/ja/power-local-llm/ollama-review)',
          '[Feeds Funレビュー](/ja/power-local-llm/feeds-fun-review)',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-pt.webp',
    title: 'Análise do TrendRadar: o modelo de IA padrão é o DeepSeek',
    seoTitle: 'TrendRadar: o modelo de IA padrão é o DeepSeek na nuvem',
    intro: 'O TrendRadar é uma ferramenta de código aberto do usuário do GitHub sansan0 que reúne listas de tendências, feeds RSS e buscas agendadas na web, filtra tudo e envia um resumo. Esta análise se baseia no [repositório do projeto](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md), no arquivo de configuração e na [documentação oficial](https://trendradar.sandev.cc/en/), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o TrendRadar.',
    metaDescription: 'O TrendRadar roda no seu servidor e filtra notícias por palavras-chave, mas a IA usa o DeepSeek na nuvem por padrão. Ollama, fluxo de dados e limites.',
    twitterDescription: 'TrendRadar: monitoramento de notícias auto-hospedado com modelo na nuvem por padrão. Como mudar para o Ollama e o que ainda sai da sua máquina.',
    audience: 'Quem quer um resumo de notícias auto-hospedado e precisa saber o que roda no próprio hardware e o que chama serviços externos.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do TrendRadar',
    targetKeywords: [
      'trendradar análise',
      'trendradar em português',
      'trendradar ollama',
      'trendradar docker',
      'trendradar servidor mcp',
      'agregador de notícias com ia auto-hospedado',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O TrendRadar coleta listas de tendências e feeds RSS no seu próprio servidor, filtra e envia um resumo para aplicativos de mensagem ou por e-mail.** **A configuração vem com um modelo DeepSeek na nuvem para análise e tradução, então usar um modelo local é uma mudança que você mesmo faz.**',
    quickAnswerTop: {
      pt: {
        question: 'O TrendRadar pode usar um modelo de IA local?',
        answer: 'Sim. A [documentação de IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) descreve o Ollama: defina o modelo como `ollama_chat/<nome do modelo>`, informe o endereço do servidor em `api_base` e use como chave de API qualquer texto não vazio. A busca na web continua exigindo a API do DeepSeek.',
        bullets: [
          'O filtro por palavras-chave é o padrão e não chama nenhum modelo.',
          'Análise e tradução por IA vêm ativadas na configuração.',
          'As listas de tendências padrão são de plataformas chinesas.',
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
        label: 'O que é o TrendRadar?',
        anchor: 'what-is-trendradar',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Usar um modelo local',
        anchor: 'local-model',
      },
      {
        label: 'O que sai da sua máquina',
        anchor: 'data-flow',
      },
      {
        label: 'Preço',
        anchor: 'pricing',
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
            text: 'O TrendRadar é um monitor auto-hospedado que busca manchetes em várias fontes, guarda as que interessam a você e as envia.',
          },
          {
            type: 'plain-terms',
            text: 'Você informa seus temas uma vez, e um programa no seu computador ou servidor acompanha as notícias e avisa.',
          },
        ],
        items: [
          'Versão atual: 6.13.0, de 18 de dezembro de 2026, com o servidor MCP 5.0.0.',
          'Licença: GPL-3.0, código no GitHub.',
          'Custo: o programa é gratuito; IA na nuvem e busca na web são cobradas pelo provedor.',
          'Formas de execução: Docker, instalação local em Python com uv ou GitHub Actions.',
          'Entrega: dez canais, entre eles Telegram, e-mail, Slack, ntfy e um webhook genérico.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A análise se apoia no repositório, na configuração e na documentação do projeto. A PromptQuorum não instalou nem fez medições.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o TrendRadar',
        content: '**Abra o arquivo de configuração antes da primeira execução: ele define quais serviços externos o TrendRadar chama.**',
        items: [
          'O que a página inicial não destaca: a [configuração incluída](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) define `deepseek/deepseek-flash`, um modelo na nuvem, com análise e tradução ativadas e chinês como idioma de saída.',
          'Limite conhecido: no GitHub Actions, o projeto para o agendamento sem confirmação a cada 7 dias, e o histórico exige armazenamento remoto.',
          'Cuidado: `docker/.env` faz parte do repositório e é rastreado pelo git. Nunca faça commit nem push depois de colocar chaves ou endereços de webhook.',
          'Alternativas: [Local Deep Research](/pt/power-local-llm/local-deep-research-review), [Vane](/pt/power-local-llm/vane-review) ou [Feeds Fun](/pt/power-local-llm/feeds-fun-review).',
          'O que esta página acrescenta: os ajustes do Ollama, os serviços externos e as formas de execução em um só lugar.',
        ],
        note: 'Fontes consultadas em 25 de dezembro de 2026. A tabela do README descreve `docker/.env` como não rastreado; o site de documentação diz que é rastreado.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'O que é o TrendRadar?',
        content: [
          '**O TrendRadar é um programa em Python que coleta manchetes em horários definidos, filtra e entrega um relatório.** As fontes são listas de tendências de plataformas como Zhihu, Weibo, Bilibili, Baidu e Douyin, qualquer feed RSS ou Atom e buscas na web sobre temas que você anota.',
          'A filtragem usa um arquivo de palavras-chave ou, se preferir, um classificador de IA. Os resultados vão para aplicativos de mensagem ou e-mail e para um relatório HTML, guardados em SQLite. Um servidor MCP (Model Context Protocol) separado permite que um cliente de IA como o Cherry Studio consulte o arquivo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O TrendRadar é configurado pelo terminal ou pelo GitHub; não é um aplicativo de clique duplo.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Docker',
            'Como obter': '`git clone https://github.com/sansan0/TrendRadar.git` e `docker compose up -d` em `docker/`',
          },
          {
            'Opção': 'Local com uv',
            'Como obter': '`uv sync` e depois `uv run python -m trendradar`',
          },
          {
            'Opção': 'GitHub Actions',
            'Como obter': 'Crie uma cópia a partir do modelo e adicione suas chaves como Secrets do repositório',
          },
          {
            'Opção': 'Site',
            'Como obter': '[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[Início rápido](https://trendradar.sandev.cc/en/docs/quick-start/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhuma página própria encontrada no site do projeto',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'A documentação recomenda Docker para uso contínuo e pede pelo menos um canal de envio configurado. A execução local requer Python 3.12 ou mais recente, que o uv pode fornecer. Um [editor de configuração](https://sansan0.github.io/TrendRadar/) no navegador ajuda nos ajustes.',
      },
      localModel: {
        id: 'local-model',
        title: 'Usar um modelo local',
        content: [
          '**Para manter análise e tradução no seu hardware, aponte a seção `ai` de `config/config.yaml` para o Ollama.**',
        ],
        numberedItems: [
          'Inicie o Ollama e baixe um modelo.',
          'Defina `ai.model` como `ollama_chat/` seguido do nome do modelo.',
          'Defina `ai.api_base` com o endereço do seu servidor Ollama.',
          'Preencha `ai.api_key` com qualquer texto não vazio; o TrendRadar exige.',
          'Ajuste os dois campos `language` de `ai_analysis` e `ai_translation` para o idioma que você lê.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Variáveis de ambiente como `AI_MODEL` e `AI_API_BASE` têm prioridade sobre o arquivo, então confira também `docker/.env`. A partir do Docker, o endereço precisa ser acessível dentro do contêiner. `--doctor` verifica os ajustes, mas não envia requisição de teste ao modelo.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'O que sai da sua máquina',
        content: [
          '**O programa e o banco de dados podem rodar no seu hardware, mas várias funções chamam serviços externos.** Com os ajustes originais, análise e tradução enviam as manchetes selecionadas à API do DeepSeek, se houver uma chave.',
          'A busca na web vem desligada. Quando ativada, seus temas vão para o DeepSeek, o único provedor de busca integrado.',
          'As listas de tendências vêm da API do projeto de código aberto [newsnow](https://github.com/ourongxing/newsnow). O README pede frequência moderada de requisições, e você pode hospedar o newsnow e definir `api_url`.',
          'Os resumos passam pelo serviço de envio que você escolher.',
          'Desde o servidor MCP 5.0.0, o modo HTTP escuta por padrão em `127.0.0.1`. `MCP_HTTP_TOKEN` começa vazio, ou seja, sem autenticação; defina-o antes de colocar o servidor atrás de um proxy.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O FAQ do projeto diz que os dados ficam no seu armazenamento ou bucket S3 e não são enviados a plataformas de análise de terceiros. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço',
        content: ['**O TrendRadar é gratuito sob a GPL-3.0; possíveis custos vêm dos serviços que você conectar.**'],
        columns: ['Item', 'Quem cobra', 'Observação'],
        rows: [
          {
            Item: 'Programa',
            'Quem cobra': 'Ninguém',
            'Observação': 'Código aberto',
          },
          {
            Item: 'Análise por IA',
            'Quem cobra': 'Seu provedor de modelos',
            'Observação': 'Sem taxa de provedor com um modelo local no Ollama',
          },
          {
            Item: 'Busca na web',
            'Quem cobra': 'DeepSeek',
            'Observação': 'Exige chave de API',
          },
          {
            Item: 'Servidor',
            'Quem cobra': 'Sua hospedagem, se houver',
            'Observação': 'Um computador doméstico ou NAS também serve',
          },
          {
            Item: 'Armazenamento remoto',
            'Quem cobra': 'Seu provedor',
            'Observação': 'Para GitHub Actions; segundo o README, o Cloudflare R2 tem nível gratuito',
          },
        ],
        note: 'Segundo o README, a Cloudflare pede uma forma de pagamento antes de ativar o R2. Preços mudam: confira na página do provedor.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['Ferramenta', 'Licença', 'Principal diferença'],
        rows: [
          {
            Ferramenta: '[Local Deep Research](/pt/power-local-llm/local-deep-research-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Pesquisa uma pergunta em várias etapas com citações',
          },
          {
            Ferramenta: '[Vane](/pt/power-local-llm/vane-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Responde perguntas com busca na web e fontes',
          },
          {
            Ferramenta: '[GPT Researcher](/pt/power-local-llm/gpt-researcher-review)',
            'Licença': 'Apache-2.0',
            'Principal diferença': 'Agente que escreve relatórios de pesquisa sob pedido',
          },
          {
            Ferramenta: '[Feeds Fun](/pt/power-local-llm/feeds-fun-review)',
            'Licença': 'BSD-3-Clause',
            'Principal diferença': 'Leitor de notícias que marca e pontua as entradas',
          },
        ],
        note: 'O TrendRadar serve a quem quer receber um resumo periódico. As ferramentas de pesquisa atendem uma pergunta pontual, e o Feeds Fun serve para ler no navegador.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O TrendRadar serve só para notícias chinesas?',
            a: 'Não. Você pode incluir qualquer feed RSS, e Hacker News e Yahoo Finance vêm ativados. As listas de tendências padrão, porém, são chinesas, assim como os comentários da configuração.',
          },
          {
            q: 'Os relatórios podem sair em português?',
            a: 'Sim. Defina o campo `language` de `ai_analysis` e `ai_translation` como `Portuguese`, por exemplo. A tradução cobre títulos, no escopo escolhido no mesmo arquivo.',
          },
          {
            q: 'Funciona no GitHub sem servidor?',
            a: 'Sim, com GitHub Actions. O projeto exige uma confirmação manual dentro de cada ciclo de 7 dias, e execuções agendadas podem atrasar.',
          },
          {
            q: 'Consultar o arquivo via MCP gasta créditos de IA?',
            a: 'Segundo o FAQ do projeto, consultar dados armazenados não usa `AI_API_KEY`; o modelo de conversa do seu cliente MCP é cobrado por lá.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O TrendRadar atende quem quer parar de rolar feeds e se sente à vontade para editar um arquivo YAML. É de código aberto, filtra por palavras-chave sem IA e pode rodar as etapas de IA no Ollama. Os poréns são a configuração inicial, voltada a um modelo na nuvem e a saída em chinês, listas que dependem de um serviço de terceiros e uma busca na web que só funciona com o DeepSeek.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README do TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) — recursos, instalação, mudanças, licença.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) — modelo padrão, chaves de IA, fontes e agenda.',
          '[Início rápido](https://trendradar.sandev.cc/en/docs/quick-start/) e [análise por IA](https://trendradar.sandev.cc/en/docs/ai-analysis/) — formas de execução e ajustes do Ollama.',
          '[Site oficial](https://trendradar.sandev.cc/en/) — apresentação e versão 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow) — o serviço das listas de tendências.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Local Deep Research](/pt/power-local-llm/local-deep-research-review)',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review)',
          '[Análise do Feeds Fun](/pt/power-local-llm/feeds-fun-review)',
          '[Diretório de software de IA local](/pt/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-ar.webp',
    title: 'مراجعة TrendRadar: نموذج الذكاء الاصطناعي الافتراضي سحابي',
    seoTitle: 'مراجعة TrendRadar: النموذج الافتراضي DeepSeek السحابي',
    intro: 'TrendRadar أداة مفتوحة المصدر من مستخدم GitHub المسمى sansan0، تجمع قوائم الأكثر تداولًا وخلاصات RSS وعمليات بحث مجدولة على الويب، ثم تصفّيها وترسل إليك ملخصًا. تستند هذه المراجعة إلى [مستودع المشروع](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md) وملف إعداداته و[التوثيق الرسمي](https://trendradar.sandev.cc/en/)، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة TrendRadar ولم تختبرها.',
    metaDescription: 'يعمل TrendRadar على خادمك ويصفّي الأخبار بالكلمات المفتاحية، لكن ميزاته الذكية تستخدم DeepSeek السحابي افتراضيًا. Ollama وتدفق البيانات والقيود.',
    twitterDescription: 'مراجعة TrendRadar: مراقبة أخبار مستضافة ذاتيًا بنموذج سحابي افتراضيًا. كيف تنتقل إلى Ollama وما الذي يغادر جهازك.',
    audience: 'من يريدون ملخص أخبار مستضافًا ذاتيًا ويحتاجون إلى معرفة ما يعمل على أجهزتهم وما يستدعي خدمات خارجية.',
    readTime: 'قراءة 6 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة TrendRadar',
    targetKeywords: [
      'مراجعة trendradar',
      'trendradar بالعربية',
      'trendradar ollama',
      'trendradar docker',
      'خادم trendradar mcp',
      'مجمع أخبار بالذكاء الاصطناعي مستضاف ذاتيا',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يجمع TrendRadar على خادمك قوائم الأكثر تداولًا وخلاصات RSS، ويصفّيها ويرسل ملخصًا إلى تطبيقات المحادثة أو البريد.** **تأتي الإعدادات بنموذج DeepSeek سحابي للتحليل والترجمة، لذا فإن استخدام نموذج محلي تغيير تجريه بنفسك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن لـ TrendRadar استخدام نموذج ذكاء اصطناعي محلي؟',
        answer: 'نعم. يشرح [توثيق الذكاء الاصطناعي](https://trendradar.sandev.cc/en/docs/ai-analysis/) طريقة Ollama: اضبط النموذج على `ollama_chat/<اسم النموذج>`، وأدخل عنوان خادمك في `api_base`، وضع أي قيمة غير فارغة مكان مفتاح API. أما البحث على الويب فما زال يحتاج إلى واجهة DeepSeek.',
        bullets: [
          'التصفية بالكلمات المفتاحية هي الافتراضية ولا تستدعي أي نموذج.',
          'التحليل والترجمة بالذكاء الاصطناعي مفعّلان في الإعدادات المرفقة.',
          'قوائم التداول الافتراضية من منصات صينية.',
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
        label: 'ما هو TrendRadar؟',
        anchor: 'what-is-trendradar',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'استخدام نموذج محلي',
        anchor: 'local-model',
      },
      {
        label: 'ما الذي يغادر جهازك',
        anchor: 'data-flow',
      },
      {
        label: 'السعر',
        anchor: 'pricing',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'أسئلة شائعة',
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
            text: 'TrendRadar أداة مراقبة مستضافة ذاتيًا تجلب العناوين من عدة مصادر، وتحتفظ بما يهمك وترسله إليك.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب موضوعاتك مرة واحدة، فيتابع برنامج على حاسوبك أو خادمك الأخبار ويبلغك بها.',
          },
        ],
        items: [
          'الإصدار الحالي: 6.13.0 بتاريخ 18 ديسمبر 2026، مع خادم MCP 5.0.0.',
          'الترخيص: GPL-3.0، والشيفرة على GitHub.',
          'التكلفة: البرنامج مجاني؛ والذكاء الاصطناعي السحابي والبحث على الويب يحاسب عليهما المزوّد.',
          'طرق التشغيل: Docker، أو تثبيت Python محلي عبر uv، أو GitHub Actions.',
          'الإرسال: عشر قنوات منها Telegram والبريد وSlack وntfy وwebhook عام.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند المراجعة إلى مستودع المشروع وملف إعداداته وتوثيقه. لم تجرِ PromptQuorum أي تثبيت أو قياس.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت TrendRadar',
        content: '**افتح ملف الإعدادات قبل التشغيل الأول: فهو يحدد الخدمات الخارجية التي يستدعيها TrendRadar.**',
        items: [
          'ما لا تبرزه الصفحة الأولى: [الإعدادات المرفقة](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml) تحدد `deepseek/deepseek-flash`، وهو نموذج سحابي، مع تفعيل التحليل والترجمة وإخراج بالصينية.',
          'قيد معروف: على GitHub Actions يوقف المشروع الجدولة ما لم تؤكد كل 7 أيام، ويحتاج حفظ السجل إلى تخزين بعيد.',
          'تنبيه: الملف `docker/.env` جزء من المستودع ويتتبعه git. لا تودعه ولا ترفعه بعد إضافة المفاتيح أو عناوين webhook.',
          'البدائل: [Local Deep Research](/ar/power-local-llm/local-deep-research-review) أو [Vane](/ar/power-local-llm/vane-review) أو [Feeds Fun](/ar/power-local-llm/feeds-fun-review).',
          'ما تضيفه هذه الصفحة: إعدادات Ollama والخدمات الخارجية وطرق التشغيل في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026. يصف جدول README الملف `docker/.env` بأنه غير متتبع، بينما يقول موقع التوثيق إنه متتبع.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'ما هو TrendRadar؟',
        content: [
          '**TrendRadar برنامج Python يجمع العناوين وفق جدول زمني ويصفّيها ويسلّم تقريرًا.** مصادره قوائم التداول في منصات مثل Zhihu وWeibo وBilibili وBaidu وDouyin، وأي خلاصة RSS أو Atom، وعمليات بحث على الويب في الموضوعات التي تكتبها.',
          'تعتمد التصفية على ملف كلمات مفتاحية، أو على مصنّف بالذكاء الاصطناعي إن شئت. تذهب النتائج إلى تطبيقات المحادثة أو البريد وإلى تقرير HTML، وتُحفظ في SQLite. ويتيح خادم MCP منفصل (Model Context Protocol) لعميل ذكاء اصطناعي مثل Cherry Studio الاستعلام من الأرشيف.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: ['**يُعدّ TrendRadar من الطرفية أو عبر GitHub؛ وليس تطبيقًا يعمل بنقرتين.**'],
        columns: ['الخيار', 'طريقة الحصول عليه'],
        rows: [
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '`git clone https://github.com/sansan0/TrendRadar.git` ثم `docker compose up -d` داخل `docker/`',
          },
          {
            'الخيار': 'محليًا عبر uv',
            'طريقة الحصول عليه': '`uv sync` ثم `uv run python -m trendradar`',
          },
          {
            'الخيار': 'GitHub Actions',
            'طريقة الحصول عليه': 'أنشئ نسخة من القالب وأضف مفاتيحك في Secrets الخاصة بالمستودع',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[trendradar.sandev.cc](https://trendradar.sandev.cc/en/)',
          },
          {
            'الخيار': 'التوثيق',
            'طريقة الحصول عليه': '[البدء السريع](https://trendradar.sandev.cc/en/docs/quick-start/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نعثر على صفحة مستقلة في موقع المشروع',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: 'يوصي التوثيق باستخدام Docker للتشغيل الطويل ويطلب إعداد قناة إرسال واحدة على الأقل. يتطلب التشغيل المحلي Python 3.12 أو أحدث، ويمكن لـ uv توفيره. ويساعد [محرر الإعدادات](https://sansan0.github.io/TrendRadar/) في المتصفح على الضبط.',
      },
      localModel: {
        id: 'local-model',
        title: 'استخدام نموذج محلي',
        content: ['**لإبقاء التحليل والترجمة على عتادك، وجّه قسم `ai` في `config/config.yaml` إلى Ollama.**'],
        numberedItems: [
          'شغّل Ollama ونزّل نموذجًا.',
          'اضبط `ai.model` على `ollama_chat/` متبوعًا باسم النموذج.',
          'ضع عنوان خادم Ollama في `ai.api_base`.',
          'ضع في `ai.api_key` أي قيمة غير فارغة، فالأداة تشترطها.',
          'اضبط حقلي `language` ضمن `ai_analysis` و`ai_translation` على لغة قراءتك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'متغيرات البيئة مثل `AI_MODEL` و`AI_API_BASE` تتقدم على الملف، فافحص `docker/.env` أيضًا. ومن داخل Docker يجب أن يكون العنوان متاحًا من الحاوية. يفحص `--doctor` الإعدادات لكنه لا يرسل طلبًا تجريبيًا إلى النموذج.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'ما الذي يغادر جهازك',
        content: [
          '**يمكن تشغيل البرنامج وقاعدة بياناته على عتادك، لكن عدة وظائف تستدعي خدمات خارجية.** بالإعدادات الأولية، ترسل ميزتا التحليل والترجمة العناوين المختارة إلى واجهة DeepSeek إذا وُضع مفتاح.',
          'البحث على الويب معطّل افتراضيًا. وعند تفعيله تُرسل موضوعات بحثك إلى DeepSeek، وهو مزوّد البحث المدمج الوحيد.',
          'تأتي قوائم التداول من واجهة مشروع [newsnow](https://github.com/ourongxing/newsnow) المفتوح المصدر. ويطلب README الاعتدال في تكرار الطلبات، ويمكنك استضافة newsnow بنفسك وضبط `api_url`.',
          'تمر الملخصات عبر خدمة الإرسال التي تختارها.',
          'منذ خادم MCP 5.0.0 يستمع وضع HTTP افتراضيًا على `127.0.0.1`. ويكون `MCP_HTTP_TOKEN` فارغًا في البداية، أي بلا مصادقة؛ اضبطه قبل وضع الخادم خلف وكيل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تقول صفحة الأسئلة الشائعة للمشروع إن البيانات تبقى في تخزينك أو في حاوية S3 ولا تُرفع إلى أي منصة تحليلات خارجية. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر',
        content: ['**TrendRadar نفسه مجاني بترخيص GPL-3.0، وأي تكلفة محتملة تأتي من الخدمات التي تربطها.**'],
        columns: ['البند', 'من يحاسبك', 'ملاحظة'],
        rows: [
          {
            'البند': 'البرنامج',
            'من يحاسبك': 'لا أحد',
            'ملاحظة': 'مفتوح المصدر',
          },
          {
            'البند': 'التحليل بالذكاء الاصطناعي',
            'من يحاسبك': 'مزوّد النموذج',
            'ملاحظة': 'لا رسوم مزوّد مع نموذج Ollama محلي',
          },
          {
            'البند': 'البحث على الويب',
            'من يحاسبك': 'DeepSeek',
            'ملاحظة': 'يحتاج إلى مفتاح API',
          },
          {
            'البند': 'الخادم',
            'من يحاسبك': 'مزوّد الاستضافة إن وُجد',
            'ملاحظة': 'يكفي حاسوب منزلي أو NAS',
          },
          {
            'البند': 'التخزين البعيد',
            'من يحاسبك': 'مزوّد التخزين',
            'ملاحظة': 'مع GitHub Actions؛ ويذكر README أن Cloudflare R2 له شريحة مجانية',
          },
        ],
        note: 'يذكر README أن Cloudflare تطلب وسيلة دفع قبل تفعيل R2. الأسعار تتغير، فتحقق منها في صفحة المزوّد.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['الأداة', 'الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'الأداة': '[Local Deep Research](/ar/power-local-llm/local-deep-research-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'يبحث في سؤال على عدة خطوات مع ذكر المصادر',
          },
          {
            'الأداة': '[Vane](/ar/power-local-llm/vane-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'يجيب عن الأسئلة من بحث الويب مع المصادر',
          },
          {
            'الأداة': '[GPT Researcher](/ar/power-local-llm/gpt-researcher-review)',
            'الترخيص': 'Apache-2.0',
            'الفرق الرئيسي': 'وكيل يكتب تقارير بحثية عند الطلب',
          },
          {
            'الأداة': '[Feeds Fun](/ar/power-local-llm/feeds-fun-review)',
            'الترخيص': 'BSD-3-Clause',
            'الفرق الرئيسي': 'قارئ أخبار يوسم المداخل ويقيّمها',
          },
        ],
        note: 'يناسبك TrendRadar إن أردت ملخصًا دوريًا يصلك. أدوات البحث تناسب سؤالًا منفردًا، وFeeds Fun يناسب القراءة في المتصفح.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل TrendRadar للأخبار الصينية فقط؟',
            a: 'لا. يمكنك إضافة أي خلاصة RSS، وHacker News وYahoo Finance مفعّلتان في الملف المرفق. غير أن قوائم التداول الافتراضية صينية، وكذلك تعليقات ملف الإعدادات.',
          },
          {
            q: 'هل يمكن أن تصدر التقارير بالعربية؟',
            a: 'اضبط حقل `language` ضمن `ai_analysis` و`ai_translation` على `Arabic` مثلًا. تشمل الترجمة العناوين، وتحدد نطاقها في الملف نفسه، وجودتها تتوقف على النموذج.',
          },
          {
            q: 'هل يعمل على GitHub دون خادم؟',
            a: 'نعم عبر GitHub Actions. يشترط المشروع تأكيدًا يدويًا خلال كل دورة من 7 أيام، وقد تتأخر التشغيلات المجدولة.',
          },
          {
            q: 'هل يستهلك الاستعلام من الأرشيف عبر MCP رصيدًا؟',
            a: 'تقول صفحة الأسئلة الشائعة إن الاستعلام من البيانات المحفوظة لا يستخدم `AI_API_KEY`؛ أما نموذج المحادثة في عميل MCP فيُحاسب عليه هناك.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب TrendRadar من يريد التوقف عن تقليب الخلاصات ولا يمانع تعديل ملف YAML. إنه مفتوح المصدر، ويصفّي بالكلمات المفتاحية دون ذكاء اصطناعي، ويمكنه تشغيل خطوات الذكاء الاصطناعي على Ollama. أما المآخذ فهي إعدادات أولية تتجه إلى نموذج سحابي وإخراج بالصينية، وقوائم تداول تعتمد على خدمة خارجية، وبحث ويب لا يعمل إلا مع DeepSeek.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع TrendRadar وملف README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md): الميزات والتثبيت والتغييرات والترخيص.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml): النموذج الافتراضي ومفاتيح الذكاء الاصطناعي والمصادر والجدول.',
          '[البدء السريع](https://trendradar.sandev.cc/en/docs/quick-start/) و[التحليل بالذكاء الاصطناعي](https://trendradar.sandev.cc/en/docs/ai-analysis/): طرق التشغيل وإعدادات Ollama.',
          '[الموقع الرسمي](https://trendradar.sandev.cc/en/): نظرة عامة والإصدار 6.13.0. [FAQ](https://trendradar.sandev.cc/en/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow): خدمة بيانات قوائم التداول.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Local Deep Research](/ar/power-local-llm/local-deep-research-review)',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review)',
          '[مراجعة Feeds Fun](/ar/power-local-llm/feeds-fun-review)',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-zh.webp',
    title: 'TrendRadar 评测：默认 AI 是云端 DeepSeek',
    seoTitle: 'TrendRadar 评测：默认 AI 是云端 DeepSeek',
    intro: 'TrendRadar 是 GitHub 用户 sansan0 开发的开源工具，汇集热榜、RSS 订阅和定时联网搜索，筛选后推送摘要。本评测依据 2026 年 12 月 25 日阅读的[项目仓库](https://github.com/sansan0/TrendRadar)、配置文件和[官方文档](https://trendradar.sandev.cc/zh/)写成；PromptQuorum 没有安装或测试过 TrendRadar。',
    metaDescription: 'TrendRadar 在自己的服务器上运行，可按关键词筛选资讯，但 AI 功能默认调用云端 DeepSeek。本文介绍如何改用 Ollama、哪些数据会外发，以及主要限制。',
    twitterDescription: 'TrendRadar 评测：可自建的热点监控工具，AI 默认走云端。如何改用 Ollama，哪些内容仍会离开本机。',
    audience: '想自建资讯摘要、并需要清楚哪些部分在自己硬件上运行、哪些会调用外部服务的用户。',
    readTime: '阅读约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TrendRadar 评测',
    targetKeywords: [
      'trendradar 评测',
      'trendradar 部署',
      'trendradar ollama',
      'trendradar docker',
      'trendradar mcp',
      '舆情监控 开源 自建',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadar 在你自己的服务器上收集热榜和 RSS，筛选后把摘要推送到聊天应用或邮箱。** **随附配置把 AI 分析和翻译指向云端的 DeepSeek 模型，改用本地模型需要你自己修改设置。**',
    quickAnswerTop: {
      zh: {
        question: 'TrendRadar 能用本地 AI 模型吗？',
        answer: '能。[AI 文档](https://trendradar.sandev.cc/zh/docs/ai-analysis/)介绍了 Ollama 的做法：把模型设为 `ollama_chat/<模型名>`，在 `api_base` 填服务器地址，API 密钥填任意非空占位值。联网搜索仍需要 DeepSeek 的 API。',
        bullets: ['默认使用关键词筛选，不调用任何 AI 模型。', '随附配置中 AI 分析和翻译处于开启状态。', '默认热榜来自中国的平台。'],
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
        label: '什么是 TrendRadar？',
        anchor: 'what-is-trendradar',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用本地模型',
        anchor: 'local-model',
      },
      {
        label: '哪些内容会外发',
        anchor: 'data-flow',
      },
      {
        label: '价格',
        anchor: 'pricing',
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
        label: '资料来源',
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
            text: 'TrendRadar 是一个自建的热点监控工具，从多个来源抓取标题，留下你关心的内容并推送给你。',
          },
          {
            type: 'plain-terms',
            text: '把关注的话题写一次，电脑或服务器上的程序就会替你盯着新闻并汇报。',
          },
        ],
        items: [
          '当前版本：6.13.0（2026 年 12 月 18 日），MCP 服务器为 5.0.0。',
          '许可证：GPL-3.0，源码在 GitHub。',
          '费用：软件免费；云端 AI 和联网搜索由服务商收费。',
          '运行方式：Docker、用 uv 本地运行，或 GitHub Actions。',
          '推送渠道：10 种，包括 Telegram、邮件、Slack、ntfy 和通用 Webhook。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据项目自身的仓库、配置文件和文档。PromptQuorum 没有做任何安装或性能测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 TrendRadar 之前',
        content: '**首次运行前先打开配置文件：调用哪些外部服务由它决定。**',
        items: [
          '首页没有重点提示的一点：[随附配置](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)指定云端模型 `deepseek/deepseek-flash`，开启 AI 分析和翻译，输出语言为中文。',
          '已知限制：在 GitHub Actions 上，若不每 7 天签到一次，项目会停止定时任务；保存历史还需要远程存储。',
          '请注意：`docker/.env` 是仓库的一部分，会被 git 跟踪。填入密钥或 Webhook 地址后，切勿提交或推送。',
          '替代工具：[Local Deep Research](/zh/power-local-llm/local-deep-research-review)、[Vane](/zh/power-local-llm/vane-review) 或 [Feeds Fun](/zh/power-local-llm/feeds-fun-review)。',
          '本页补充：把 Ollama 设置、外部服务和运行方式放在一处。',
        ],
        note: '资料于 2026 年 12 月 25 日查阅。README 表格称 `docker/.env` 不被 git 跟踪，文档网站则称该文件受跟踪。',
      },
      overview: {
        id: 'what-is-trendradar',
        title: '什么是 TrendRadar？',
        content: [
          '**TrendRadar 是一个 Python 程序，按时间表抓取标题、筛选并生成报告。** 来源包括知乎、微博、哔哩哔哩、百度、抖音等平台的热榜，任意 RSS 或 Atom 订阅，以及针对你所写话题的联网搜索。',
          '筛选使用关键词文件，也可选用 AI 分类。结果推送到聊天应用或邮箱，并生成 HTML 报告，数据存入 SQLite。另有 MCP（Model Context Protocol）服务器，可让 Cherry Studio 等 AI 客户端查询历史数据。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**TrendRadar 需在终端或 GitHub 上配置，不是双击即用的应用。**'],
        columns: ['方式', '获取方法'],
        rows: [
          {
            '方式': 'Docker',
            '获取方法': '`git clone https://github.com/sansan0/TrendRadar.git`，再在 `docker/` 中运行 `docker compose up -d`',
          },
          {
            '方式': '用 uv 本地运行',
            '获取方法': '先 `uv sync`，再 `uv run python -m trendradar`',
          },
          {
            '方式': 'GitHub Actions',
            '获取方法': '用模板创建副本，把密钥填入仓库 Secrets',
          },
          {
            '方式': '官方网站',
            '获取方法': '[trendradar.sandev.cc](https://trendradar.sandev.cc/zh/)',
          },
          {
            '方式': '文档',
            '获取方法': '[快速开始](https://trendradar.sandev.cc/zh/docs/quick-start/)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '项目网站上未找到单独的页面',
          },
          {
            '方式': '源代码',
            '获取方法': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar)',
          },
        ],
        note: '文档建议长期使用选 Docker，并要求至少配置一个推送渠道。本地运行需要 Python 3.12 或更高版本，uv 可自动提供。浏览器里的[配置编辑器](https://sansan0.github.io/TrendRadar/)可辅助设置。',
      },
      localModel: {
        id: 'local-model',
        title: '使用本地模型',
        content: ['**要让分析和翻译留在自己的硬件上，把 `config/config.yaml` 的 `ai` 部分指向 Ollama。**'],
        numberedItems: [
          '启动 Ollama 并下载一个模型。',
          '把 `ai.model` 设为 `ollama_chat/` 加模型名。',
          '在 `ai.api_base` 填写 Ollama 服务器地址。',
          '在 `ai.api_key` 填任意非空占位值，TrendRadar 要求必须填写。',
          '把 `ai_analysis` 和 `ai_translation` 下的 `language` 设为你阅读的语言。',
        ],
        callouts: [
          {
            type: 'note',
            text: '`AI_MODEL`、`AI_API_BASE` 等环境变量优先于配置文件，所以也要检查 `docker/.env`。在 Docker 中，该地址必须能从容器内访问。`--doctor` 只检查设置，不向模型发送测试请求。',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '哪些内容会外发',
        content: [
          '**程序和数据库可以运行在自己的硬件上，但有几项功能会调用外部服务。** 按初始设置，若填写了密钥，分析和翻译会把选中的标题发送给 DeepSeek API。',
          '联网搜索默认关闭。开启后，搜索主题会发送给唯一内置的搜索服务商 DeepSeek。',
          '热榜数据来自开源项目 [newsnow](https://github.com/ourongxing/newsnow) 的 API。README 请用户控制请求频率；你也可以自行部署 newsnow 并设置 `api_url`。',
          '摘要会经过你选择的推送服务。',
          '自 MCP 服务器 5.0.0 起，HTTP 模式默认只监听 `127.0.0.1`。`MCP_HTTP_TOKEN` 初始为空，即无身份验证；放到代理后面之前请先设置。',
        ],
        callouts: [
          {
            type: 'note',
            text: '项目常见问题页称，数据保留在你自己的存储或 S3 存储桶中，不会上传到第三方分析平台。PromptQuorum 没有检查网络流量。',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格',
        content: ['**TrendRadar 本身以 GPL-3.0 免费提供，可能的费用来自你接入的服务。**'],
        columns: ['项目', '收费方', '说明'],
        rows: [
          {
            '项目': '软件',
            '收费方': '无',
            '说明': '开源',
          },
          {
            '项目': 'AI 分析',
            '收费方': '模型服务商',
            '说明': '使用本地 Ollama 模型则无服务商费用',
          },
          {
            '项目': '联网搜索',
            '收费方': 'DeepSeek',
            '说明': '需要 API 密钥',
          },
          {
            '项目': '服务器',
            '收费方': '托管服务商（如使用）',
            '说明': '家用电脑或 NAS 也可以',
          },
          {
            '项目': '远程存储',
            '收费方': '存储服务商',
            '说明': '用于 GitHub Actions；README 称 Cloudflare R2 有免费额度',
          },
        ],
        note: 'README 称，启用 R2 前 Cloudflare 要求绑定支付方式。价格会变动，请以服务商页面为准。',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: ['工具', '许可证', '主要区别'],
        rows: [
          {
            '工具': '[Local Deep Research](/zh/power-local-llm/local-deep-research-review)',
            '许可证': 'MIT',
            '主要区别': '分多步研究一个问题并给出引用',
          },
          {
            '工具': '[Vane](/zh/power-local-llm/vane-review)',
            '许可证': 'MIT',
            '主要区别': '基于联网搜索回答问题并附来源',
          },
          {
            '工具': '[GPT Researcher](/zh/power-local-llm/gpt-researcher-review)',
            '许可证': 'Apache-2.0',
            '主要区别': '按需撰写研究报告的智能体',
          },
          {
            '工具': '[Feeds Fun](/zh/power-local-llm/feeds-fun-review)',
            '许可证': 'BSD-3-Clause',
            '主要区别': '为订阅条目打标签和评分的阅读器',
          },
        ],
        note: '想定期收到推送摘要，适合选 TrendRadar；一次性提问适合研究类工具；在浏览器里阅读订阅适合 Feeds Fun。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'TrendRadar 只能看中文资讯吗？',
            a: '不是。可以添加任意 RSS 订阅，Hacker News 和 Yahoo Finance 默认开启。不过默认热榜来自中国平台，配置注释也是中文。',
          },
          {
            q: '报告能用其他语言吗？',
            a: '能。把 `ai_analysis` 和 `ai_translation` 下的 `language` 设为目标语言即可。翻译对象是标题，范围在同一文件中选择。',
          },
          {
            q: '没有服务器能在 GitHub 上运行吗？',
            a: '能，使用 GitHub Actions。项目要求每个 7 天周期内手动签到一次，定时任务也可能延迟启动。',
          },
          {
            q: '通过 MCP 查询历史数据会消耗 AI 额度吗？',
            a: '项目常见问题页称，查询已存数据不使用 `AI_API_KEY`；MCP 客户端里的对话模型由该客户端一侧计费。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'TrendRadar 适合不想再反复刷信息流、又能接受编辑 YAML 文件的用户。它开源，无需 AI 即可按关键词筛选，AI 步骤也能在 Ollama 上完成。需要留意的是：初始配置指向云端模型并用中文输出，热榜依赖第三方服务，联网搜索只支持 DeepSeek。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[TrendRadar 仓库与 README](https://github.com/sansan0/TrendRadar)：功能、安装、更新记录、许可证。',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)：默认模型、AI 开关、数据源和时间表。',
          '[快速开始](https://trendradar.sandev.cc/zh/docs/quick-start/)与[AI 分析](https://trendradar.sandev.cc/zh/docs/ai-analysis/)：运行方式和 Ollama 设置。',
          '[官方网站](https://trendradar.sandev.cc/zh/)：概览和 6.13.0 版本。 [FAQ](https://trendradar.sandev.cc/zh/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow)：热榜数据服务。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Local Deep Research 评测](/zh/power-local-llm/local-deep-research-review)',
          '[Ollama 评测](/zh/power-local-llm/ollama-review)',
          '[Feeds Fun 评测](/zh/power-local-llm/feeds-fun-review)',
          '[本地 AI 软件目录](/zh/directory)',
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
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/trendradar-review-hero-ko.webp',
    title: 'TrendRadar 리뷰: 기본 AI 모델은 클라우드 DeepSeek입니다',
    seoTitle: 'TrendRadar 리뷰: 기본 AI 모델은 클라우드 DeepSeek',
    intro: 'TrendRadar는 GitHub 사용자 sansan0의 오픈소스 도구로, 인기 순위 목록과 RSS 피드, 예약 웹 검색 결과를 모아 걸러낸 뒤 요약을 보내줍니다. 이 리뷰는 2026년 12월 25일에 읽은 [프로젝트 저장소](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md), 설정 파일, [공식 문서](https://trendradar.sandev.cc/ko/)를 바탕으로 하며, PromptQuorum은 TrendRadar를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'TrendRadar는 내 서버에서 키워드로 뉴스를 거르지만 AI 기능은 기본적으로 클라우드 DeepSeek을 씁니다. Ollama 전환, 외부 전송 데이터, 한계를 정리했습니다.',
    twitterDescription: 'TrendRadar 리뷰: 직접 운영하는 뉴스 모니터링 도구의 기본 AI는 클라우드입니다. Ollama 전환법과 외부로 나가는 정보.',
    audience: '직접 운영하는 뉴스 요약을 원하고, 무엇이 내 장비에서 돌고 무엇이 외부 서비스를 호출하는지 알아야 하는 사용자.',
    readTime: '6분 분량',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'TrendRadar 리뷰',
    targetKeywords: [
      'trendradar 리뷰',
      'trendradar 설치',
      'trendradar ollama',
      'trendradar docker',
      'trendradar mcp 서버',
      '뉴스 모니터링 ai 셀프호스팅',
      'trendradar github',
    ],
    current_models_mentioned: ['DeepSeek'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**TrendRadar는 내 서버에서 인기 순위 목록과 RSS를 모아 걸러낸 뒤 채팅 앱이나 이메일로 요약을 보냅니다.** **기본 설정은 AI 분석과 번역에 클라우드 DeepSeek 모델을 지정하므로, 로컬 모델은 직접 바꿔야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'TrendRadar에서 로컬 AI 모델을 쓸 수 있나요?',
        answer: '쓸 수 있습니다. [AI 문서](https://trendradar.sandev.cc/ko/docs/ai-analysis/)에 Ollama 방법이 있습니다. 모델을 `ollama_chat/<모델 이름>`으로 하고, `api_base`에 서버 주소를 넣고, API 키에는 비어 있지 않은 임의의 값을 넣습니다. 웹 검색은 여전히 DeepSeek API가 필요합니다.',
        bullets: [
          '기본값은 키워드 필터이며 AI 모델을 호출하지 않습니다.',
          '함께 제공되는 설정에는 AI 분석과 번역이 켜져 있습니다.',
          '기본 인기 순위 목록은 중국 플랫폼의 것입니다.',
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
        label: '설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'TrendRadar란?',
        anchor: 'what-is-trendradar',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '로컬 모델 사용',
        anchor: 'local-model',
      },
      {
        label: '외부로 나가는 정보',
        anchor: 'data-flow',
      },
      {
        label: '가격',
        anchor: 'pricing',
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
            text: 'TrendRadar는 여러 출처에서 제목을 가져와 관심 있는 것만 남겨 보내주는 셀프호스팅 모니터입니다.',
          },
          {
            type: 'plain-terms',
            text: '관심 주제를 한 번 적어두면 내 컴퓨터나 서버의 프로그램이 뉴스를 지켜보고 알려줍니다.',
          },
        ],
        items: [
          '현재 버전: 6.13.0(2026년 12월 18일), MCP 서버 5.0.0.',
          '라이선스: GPL-3.0, 소스는 GitHub에 있습니다.',
          '비용: 프로그램은 무료이며 클라우드 AI와 웹 검색은 제공사가 요금을 받습니다.',
          '실행 방식: Docker, uv를 이용한 로컬 실행, GitHub Actions.',
          '전송 채널: Telegram, 이메일, Slack, ntfy, 범용 웹훅 등 10가지.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 프로젝트의 저장소, 설정 파일, 문서를 근거로 합니다. PromptQuorum은 설치나 측정을 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TrendRadar를 설치하기 전에',
        content: '**첫 실행 전에 설정 파일을 여세요. 어떤 외부 서비스를 호출할지가 거기서 정해집니다.**',
        items: [
          '첫 화면에서 강조하지 않는 점: [기본 설정](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml)은 클라우드 모델 `deepseek/deepseek-flash`를 지정하고, 분석과 번역을 켜 두며, 출력 언어는 중국어입니다.',
          '알려진 제약: GitHub Actions에서는 7일마다 체크인하지 않으면 예약 실행이 멈추고, 기록을 남기려면 원격 저장소가 필요합니다.',
          '주의: `docker/.env`는 저장소에 포함되어 git이 추적합니다. 키나 웹훅 주소를 넣은 뒤에는 커밋하거나 푸시하지 마세요.',
          '대안: [Local Deep Research](/ko/power-local-llm/local-deep-research-review), [Vane](/ko/power-local-llm/vane-review), [Feeds Fun](/ko/power-local-llm/feeds-fun-review).',
          '이 페이지가 더하는 것: Ollama 설정, 외부 서비스, 실행 방식을 한곳에 정리했습니다.',
        ],
        note: '출처는 2026년 12월 25일에 확인했습니다. README 표는 `docker/.env`가 추적되지 않는다고 하고, 문서 사이트는 추적된다고 합니다.',
      },
      overview: {
        id: 'what-is-trendradar',
        title: 'TrendRadar란?',
        content: [
          '**TrendRadar는 정해진 시간에 제목을 모아 걸러낸 뒤 보고서를 전달하는 Python 프로그램입니다.** 출처는 Zhihu, Weibo, Bilibili, Baidu, Douyin 같은 플랫폼의 인기 목록, 임의의 RSS·Atom 피드, 직접 적은 주제의 웹 검색입니다.',
          '필터는 키워드 파일을 쓰며, 원하면 AI 분류기를 쓸 수 있습니다. 결과는 채팅 앱이나 이메일과 HTML 보고서로 나가고 SQLite에 저장됩니다. 별도의 MCP(Model Context Protocol) 서버를 통해 Cherry Studio 같은 AI 클라이언트가 보관 자료를 조회할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**TrendRadar는 터미널이나 GitHub에서 설정합니다. 두 번 클릭해 쓰는 앱이 아닙니다.**'],
        columns: ['방법', '받는 절차'],
        rows: [
          {
            '방법': 'Docker',
            '받는 절차': '`git clone https://github.com/sansan0/TrendRadar.git` 후 `docker/`에서 `docker compose up -d`',
          },
          {
            '방법': 'uv로 로컬 실행',
            '받는 절차': '`uv sync` 후 `uv run python -m trendradar`',
          },
          {
            '방법': 'GitHub Actions',
            '받는 절차': '템플릿으로 사본을 만들고 키를 저장소 Secrets에 등록',
          },
          {
            '방법': '웹사이트',
            '받는 절차': '[trendradar.sandev.cc](https://trendradar.sandev.cc/ko/)',
          },
          {
            '방법': '문서',
            '받는 절차': '[빠른 시작](https://trendradar.sandev.cc/ko/docs/quick-start/)',
          },
          {
            '방법': '개인정보 처리방침',
            '받는 절차': '프로젝트 사이트에서 별도 페이지를 찾지 못했습니다',
          },
          {
            '방법': '소스 코드',
            '받는 절차': '[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md)',
          },
        ],
        note: '문서는 장기 운영에 Docker를 권하며 전송 채널을 하나 이상 설정하라고 안내합니다. 로컬 실행에는 Python 3.12 이상이 필요하고 uv가 제공할 수 있습니다. 브라우저 [설정 편집기](https://sansan0.github.io/TrendRadar/)도 쓸 수 있습니다.',
      },
      localModel: {
        id: 'local-model',
        title: '로컬 모델 사용',
        content: ['**분석과 번역을 내 장비에서 처리하려면 `config/config.yaml`의 `ai` 항목을 Ollama로 지정합니다.**'],
        numberedItems: [
          'Ollama를 실행하고 모델을 내려받습니다.',
          '`ai.model`을 `ollama_chat/` 뒤에 모델 이름을 붙인 값으로 합니다.',
          '`ai.api_base`에 Ollama 서버 주소를 넣습니다.',
          '`ai.api_key`에 비어 있지 않은 임의의 값을 넣습니다. TrendRadar가 요구합니다.',
          '`ai_analysis`와 `ai_translation`의 `language`를 읽을 언어로 바꿉니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '`AI_MODEL`, `AI_API_BASE` 같은 환경 변수는 파일보다 우선하므로 `docker/.env`도 확인하세요. Docker에서는 컨테이너 안에서 접근 가능한 주소여야 합니다. `--doctor`는 설정을 점검하지만 모델에 시험 요청을 보내지는 않습니다.',
          },
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '외부로 나가는 정보',
        content: [
          '**프로그램과 데이터베이스는 내 장비에서 돌릴 수 있지만 몇 가지 기능은 외부 서비스를 호출합니다.** 초기 설정에서는 키를 넣으면 분석과 번역 대상 제목이 DeepSeek API로 전송됩니다.',
          '웹 검색은 기본으로 꺼져 있습니다. 켜면 검색 주제가 유일한 내장 검색 제공사인 DeepSeek으로 갑니다.',
          '인기 목록은 오픈소스 [newsnow](https://github.com/ourongxing/newsnow) 프로젝트의 API에서 옵니다. README는 요청 빈도를 적당히 해 달라고 요청하며, newsnow를 직접 운영해 `api_url`에 지정할 수도 있습니다.',
          '요약은 선택한 전송 서비스를 거칩니다.',
          'MCP 서버 5.0.0부터 HTTP 모드는 기본적으로 `127.0.0.1`에서 대기합니다. `MCP_HTTP_TOKEN`은 처음에 비어 있어 인증이 없으므로, 프록시 뒤에 두기 전에 설정하세요.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 FAQ는 데이터가 내 저장소나 S3 버킷에 남으며 제3자 분석 플랫폼으로 업로드되지 않는다고 설명합니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: ['**TrendRadar 자체는 GPL-3.0으로 무료이며, 비용이 생긴다면 연결한 서비스에서 발생합니다.**'],
        columns: ['항목', '청구 주체', '비고'],
        rows: [
          {
            '항목': '프로그램',
            '청구 주체': '없음',
            '비고': '오픈소스',
          },
          {
            '항목': 'AI 분석',
            '청구 주체': '모델 제공사',
            '비고': '로컬 Ollama 모델이면 제공사 요금 없음',
          },
          {
            '항목': '웹 검색',
            '청구 주체': 'DeepSeek',
            '비고': 'API 키 필요',
          },
          {
            '항목': '서버',
            '청구 주체': '사용하는 경우 호스팅 업체',
            '비고': '가정용 컴퓨터나 NAS도 가능',
          },
          {
            '항목': '원격 저장소',
            '청구 주체': '저장소 제공사',
            '비고': 'GitHub Actions에서 사용; README에 따르면 Cloudflare R2에 무료 등급이 있습니다',
          },
        ],
        note: 'README에 따르면 Cloudflare는 R2를 켜기 전에 결제 수단을 요구합니다. 가격은 바뀌므로 제공사 페이지에서 확인하세요.',
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['도구', '라이선스', '주요 차이'],
        rows: [
          {
            '도구': '[Local Deep Research](/ko/power-local-llm/local-deep-research-review)',
            '라이선스': 'MIT',
            '주요 차이': '질문을 여러 단계로 조사하고 출처를 제시',
          },
          {
            '도구': '[Vane](/ko/power-local-llm/vane-review)',
            '라이선스': 'MIT',
            '주요 차이': '웹 검색을 바탕으로 출처와 함께 답변',
          },
          {
            '도구': '[GPT Researcher](/ko/power-local-llm/gpt-researcher-review)',
            '라이선스': 'Apache-2.0',
            '주요 차이': '요청에 따라 조사 보고서를 쓰는 에이전트',
          },
          {
            '도구': '[Feeds Fun](/ko/power-local-llm/feeds-fun-review)',
            '라이선스': 'BSD-3-Clause',
            '주요 차이': '항목에 태그와 점수를 붙이는 뉴스 리더',
          },
        ],
        note: '정기 요약을 받아보고 싶다면 TrendRadar가 맞습니다. 한 번성 질문에는 조사 도구가, 브라우저에서 읽기에는 Feeds Fun이 맞습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'TrendRadar는 중국 뉴스 전용인가요?',
            a: '아닙니다. 어떤 RSS 피드든 추가할 수 있고 Hacker News와 Yahoo Finance는 기본으로 켜져 있습니다. 다만 기본 인기 목록과 설정 파일 주석은 중국어권 중심입니다.',
          },
          {
            q: '보고서를 한국어로 받을 수 있나요?',
            a: '`ai_analysis`와 `ai_translation`의 `language`를 `Korean`으로 설정하면 됩니다. 번역 대상은 제목이며 범위는 같은 파일에서 고르고, 품질은 모델에 달려 있습니다.',
          },
          {
            q: '서버 없이 GitHub에서 돌아가나요?',
            a: 'GitHub Actions로 가능합니다. 프로젝트는 7일 주기마다 수동 체크인을 요구하며 예약 실행은 늦어질 수 있습니다.',
          },
          {
            q: 'MCP로 보관 자료를 조회하면 AI 요금이 드나요?',
            a: '프로젝트 FAQ에 따르면 저장된 데이터 조회는 `AI_API_KEY`를 쓰지 않으며, MCP 클라이언트의 대화 모델 비용은 그쪽에서 청구됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'TrendRadar는 피드를 계속 넘겨보는 일을 그만두고 싶고 YAML 파일 편집이 괜찮은 사람에게 맞습니다. 오픈소스이며 AI 없이 키워드로 거를 수 있고 AI 단계는 Ollama에서도 돌릴 수 있습니다. 걸리는 점은 클라우드 모델과 중국어 출력을 가리키는 초기 설정, 외부 서비스에 의존하는 인기 목록, DeepSeek만 되는 웹 검색입니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[TrendRadar 저장소와 README](https://github.com/sansan0/TrendRadar/blob/master/README-EN.md): 기능, 설치, 변경 내역, 라이선스.',
          '[config.yaml](https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml): 기본 모델, AI 스위치, 출처와 일정.',
          '[빠른 시작](https://trendradar.sandev.cc/ko/docs/quick-start/)과 [AI 분석](https://trendradar.sandev.cc/ko/docs/ai-analysis/): 실행 방식과 Ollama 설정.',
          '[공식 웹사이트](https://trendradar.sandev.cc/ko/): 개요와 버전 6.13.0. [FAQ](https://trendradar.sandev.cc/ko/faq/).',
          '[newsnow](https://github.com/ourongxing/newsnow): 인기 목록 데이터 서비스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Local Deep Research 리뷰](/ko/power-local-llm/local-deep-research-review)',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review)',
          '[Feeds Fun 리뷰](/ko/power-local-llm/feeds-fun-review)',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
