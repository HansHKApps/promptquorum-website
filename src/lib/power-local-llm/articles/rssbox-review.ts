// RSSBox review — added 2026-12-25. Facts and sources: docs/name-search-facts/rssbox.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://rssbox.app',
    nugget: {
      angle: 'change the default password',
      fact: 'A fresh RSSBox install creates the account admin with the password rssbox.',
      sourceUrl: 'https://rssbox.app/en/install/docker/',
      readDate: '2026-12-25',
    },
    heroImage: '/images/rssbox-review-hero-en.webp',
    title: 'RSSBox: Change the Default Password Before Going Live',
    seoTitle: 'RSSBox: Change the Default Password Before Going Live',
    intro: 'RSSBox, formerly RSS Translator, is a self-hosted tool that translates, filters and digests RSS feeds. This review is based on the project site, the GitHub repository and one security advisory, read on 25 December 2026; PromptQuorum has not installed or tested RSSBox.',
    metaDescription: 'A fresh RSSBox install starts with a shared default login. What to change first, how to translate feeds with a local model and where article text goes.',
    twitterDescription: 'A fresh RSSBox install starts with a shared default login. What to change first, how to translate feeds with a local model and where article text goes.',
    audience: 'Readers who follow feeds in other languages and want to know what to change after installing RSSBox and whether it can work with a local model.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RSSBox review',
    targetKeywords: [
      'rssbox review',
      'rssbox ollama',
      'rssbox default password',
      'self-hosted rss translator',
      'rss translator docker',
      'translate rss feeds local model',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBox translates and filters RSS feeds on your own server.** **Its install guide shows a preset admin login that you should replace before anyone else can reach the page.**',
    quickAnswerTop: {
      en: {
        question: 'Can RSSBox translate feeds without a cloud service?',
        answer: 'Yes, if you choose a local engine: a model server such as Ollama, or a LibreTranslate server you host.',
        bullets: [
          'Runs as a Docker Compose stack with Redis.',
          'Free and open source under GPL 3.0.',
          'No model is bundled.',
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
        label: 'Before You Install RSSBox',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is RSSBox?',
        anchor: 'what-is-rssbox',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'RSSBox is a self-hosted web app that republishes your feeds translated, filtered or summarised.',
          },
          {
            type: 'plain-terms',
            text: 'You add a feed, pick an engine, and subscribe your reader to the new address that RSSBox gives you.',
          },
        ],
        items: [
          'Maintenance: version 2026.12.11 was released on 11 December 2026, so no stale-project warning applies.',
          'Outputs: RSS and JSON feeds, combined feeds by tag and AI digests.',
          'Engines: OpenAI-compatible APIs, DeepL and LibreTranslate.',
          'Maker: the GitHub user versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Read on 25 December 2026; translation quality and speed were not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install RSSBox',
        content: '**The first-run defaults are the thing to check.**',
        items: [
          'The [install guide](https://rssbox.app/en/install/docker/) gives the default account as admin with the password rssbox. Change it straight after the first sign-in.',
          'The sample [compose file](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) sets the target language to Chinese Simplified; edit DEFAULT_TARGET_LANGUAGE for yours.',
          'Run a current release: a [medium-severity advisory](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) describes an unauthenticated server-side request forgery through OPML import in 2026.9.16 and earlier, patched in 2026.10.13.',
          'Docker is the documented route; there is no desktop installer.',
        ],
        note: 'Source links show what each project page states; PromptQuorum did not reproduce the advisory.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'What Is RSSBox?',
        content: [
          '**RSSBox sits between your sources and your RSS reader.** It fetches each feed, processes titles or full articles and publishes a new feed. Each source can use its own engine.',
          'The code is published at [versun/rssbox](https://github.com/versun/rssbox), and the project has a [website with documentation](https://rssbox.app/en/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install with Docker Compose; the maker also links a one-click Railway template.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            Option: 'Docker install',
            'How to get it': '[Install guide](https://rssbox.app/en/install/docker/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            Option: 'License',
            'How to get it': 'GPL 3.0',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found on the website',
          },
        ],
        note: 'The [releases page](https://github.com/versun/rssbox/releases) lists 2026.12.11 as the newest version and ships no installer files.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Models',
        content: [
          '**The list below comes from the project documentation.**',
        ],
        items: [
          'Translates titles or full text, with side-by-side bilingual output.',
          'Fetches full article text when a feed only carries a teaser.',
          'Filters by keyword or with an AI rule, and builds digests from tagged feeds.',
          'Ollama works through the OpenAI engine: the maintainer [wrote](https://github.com/versun/rssbox/issues/90) that the API key can be any placeholder. Inside Docker, localhost means the container, so use an address the container can reach.',
          'LibreTranslate can be your own server; change its address, which defaults to the public libretranslate.com.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Article text goes to whichever engine you assign to a feed.** A model or LibreTranslate server on your own network keeps that text there. DeepL or a hosted model API receives what it is asked to process.',
          'RSSBox still has to contact the feed publishers to fetch new entries.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This follows from the engine settings; PromptQuorum did not inspect network traffic.',
          },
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
            App: '[Feeds Fun](/power-local-llm/feeds-fun-review)',
            Platforms: 'Web, self-hosted',
            'Price / license': 'Free / BSD-3-Clause',
            'Key difference': 'Tags and scores entries with an LLM',
          },
          {
            App: '[Immersive Translate](/power-local-llm/immersive-translate-review)',
            Platforms: 'Browser, mobile, Mac',
            'Price / license': 'Freemium / closed',
            'Key difference': 'Translates pages you are reading',
          },
          {
            App: '[LibreTranslate](/power-local-llm/libretranslate-review)',
            Platforms: 'Self-hosted, web',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Translation server, not a feed tool',
          },
        ],
        note: 'Check current terms on each project page; none was tested against RSSBox.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the difference between RSSBox and RSS Translator?',
            a: 'They are the same project; the documentation says RSSBox was formerly called RSS Translator.',
          },
          {
            q: 'Where is the data stored?',
            a: 'The FAQ says metadata sits in data/db.sqlite3, which is the file to back up.',
          },
          {
            q: 'Does the public demo accept my own API key?',
            a: 'The demo notes ask you not to add one, and the demo cannot create summaries.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RSSBox suits people who already run containers and read feeds in several languages. Fix the preset login first, then decide per feed whether its text may go to a hosted service.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RSSBox](https://rssbox.app/en/) — project site and feature list',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — default account and Docker steps',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — engine setup',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — code, README and license',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — sample deployment settings',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — maintainer reply on Ollama',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — security advisory',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Feeds Fun Review](/power-local-llm/feeds-fun-review) — an LLM-tagging news reader.',
          '[LibreTranslate Review](/power-local-llm/libretranslate-review) — the self-hosted translation server.',
          '[Immersive Translate Review](/power-local-llm/immersive-translate-review) — translation inside the browser.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'RSSBox: Change the Default Password Before Going Live',
      description: 'A fresh RSSBox install starts with a shared default login. What to change first, how to translate feeds with a local model and where article text goes.',
      url: 'https://www.promptquorum.com/power-local-llm/rssbox-review',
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
        audienceType: 'People who self-host RSS tools and want local translation',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'RSSBox',
        },
        {
          '@type': 'Thing',
          name: 'RSS translation',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/rssbox-review',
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
          name: 'RSSBox Review',
          item: 'https://www.promptquorum.com/power-local-llm/rssbox-review',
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
    heroImage: '/images/rssbox-review-hero-de.webp',
    title: 'RSSBox: Standardpasswort vor dem Betrieb unbedingt ändern',
    seoTitle: 'RSSBox: Standardpasswort vor dem Betrieb unbedingt ändern',
    intro: 'RSSBox, früher RSS Translator, ist ein selbst gehostetes Werkzeug, das RSS-Feeds übersetzt, filtert und zusammenfasst. Dieser Testbericht stützt sich auf die Projektseite, das GitHub-Repository und eine Sicherheitsmeldung, gelesen am 25. Dezember 2026; PromptQuorum hat RSSBox nicht installiert oder getestet.',
    metaDescription: 'Eine neue RSSBox-Installation startet mit festem Standard-Login. Was Sie zuerst ändern, wie Feeds mit lokalem Modell übersetzt werden und wohin Text geht.',
    twitterDescription: 'Eine neue RSSBox-Installation startet mit festem Standard-Login. Was Sie zuerst ändern, wie Feeds mit lokalem Modell übersetzt werden und wohin Text geht.',
    audience: 'Für Leser, die fremdsprachige Feeds verfolgen und wissen wollen, was nach der Installation zu ändern ist und ob ein lokales Modell genügt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RSSBox Test',
    targetKeywords: [
      'rssbox test',
      'rssbox ollama',
      'rssbox standardpasswort',
      'selbst gehosteter rss übersetzer',
      'rss translator docker',
      'rss feeds lokal übersetzen',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBox übersetzt und filtert RSS-Feeds auf Ihrem eigenen Server.** **Die Installationsanleitung nennt ein voreingestelltes Admin-Login, das Sie ersetzen sollten, bevor andere die Seite erreichen.**',
    quickAnswerTop: {
      de: {
        question: 'Kann RSSBox Feeds ohne Cloud-Dienst übersetzen?',
        answer: 'Ja, wenn Sie eine lokale Engine wählen: einen Modellserver wie Ollama oder einen selbst betriebenen LibreTranslate-Server.',
        bullets: [
          'Läuft als Docker-Compose-Stack mit Redis.',
          'Kostenlos und quelloffen unter GPL 3.0.',
          'Ein Modell wird nicht mitgeliefert.',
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
        label: 'Bevor Sie RSSBox installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist RSSBox?',
        anchor: 'what-is-rssbox',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Konkurrenz und Alternativen',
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
            text: 'RSSBox ist eine selbst gehostete Web-App, die Ihre Feeds übersetzt, gefiltert oder zusammengefasst neu veröffentlicht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie fügen einen Feed hinzu, wählen eine Engine und abonnieren in Ihrem Reader die neue Adresse von RSSBox.',
          },
        ],
        items: [
          'Pflege: Version 2026.12.11 erschien am 11. Dezember 2026, daher gilt keine Warnung vor einem verwaisten Projekt.',
          'Ausgabe: RSS- und JSON-Feeds, per Tag gebündelte Feeds und KI-Zusammenfassungen.',
          'Engines: OpenAI-kompatible APIs, DeepL und LibreTranslate.',
          'Urheber: der GitHub-Nutzer versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Gelesen am 25. Dezember 2026; Übersetzungsqualität und Tempo wurden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie RSSBox installieren',
        content: '**Prüfen Sie zuerst die Voreinstellungen des ersten Starts.**',
        items: [
          'Die [Installationsanleitung](https://rssbox.app/en/install/docker/) nennt als Standardkonto admin mit dem Passwort rssbox. Ändern Sie es direkt nach der ersten Anmeldung.',
          'Die beispielhafte [Compose-Datei](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) setzt als Zielsprache vereinfachtes Chinesisch; passen Sie DEFAULT_TARGET_LANGUAGE an.',
          'Nutzen Sie eine aktuelle Version: Eine [Meldung mittlerer Schwere](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) beschreibt eine Server-Side-Request-Forgery ohne Anmeldung über den OPML-Import bis einschließlich 2026.9.16, behoben in 2026.10.13.',
          'Dokumentiert ist der Weg über Docker; einen Desktop-Installer gibt es nicht.',
        ],
        note: 'Die Links zeigen, was die jeweilige Projektseite angibt; PromptQuorum hat die Schwachstelle nicht nachgestellt.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'Was ist RSSBox?',
        content: [
          '**RSSBox sitzt zwischen Ihren Quellen und Ihrem RSS-Reader.** Es holt jeden Feed, verarbeitet Titel oder ganze Artikel und veröffentlicht einen neuen Feed. Jede Quelle kann eine eigene Engine nutzen.',
          'Der Code liegt bei [versun/rssbox](https://github.com/versun/rssbox), dazu gibt es eine [Website mit Dokumentation](https://rssbox.app/en/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Installiert wird mit Docker Compose; zusätzlich verlinkt der Urheber eine Ein-Klick-Vorlage für Railway.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Website',
            'So erhalten Sie es': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            Option: 'Docker-Installation',
            'So erhalten Sie es': '[Anleitung](https://rssbox.app/en/install/docker/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            Option: 'Lizenz',
            'So erhalten Sie es': 'GPL 3.0',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': 'Auf der Website nicht gefunden',
          },
        ],
        note: 'Die [Release-Seite](https://github.com/versun/rssbox/releases) führt 2026.12.11 als neueste Version und enthält keine Installationsdateien.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokale Modelle',
        content: [
          '**Die folgende Liste stammt aus der Projektdokumentation.**',
        ],
        items: [
          'Übersetzt Titel oder Volltext, auf Wunsch zweisprachig nebeneinander.',
          'Holt den vollständigen Artikeltext, wenn der Feed nur einen Anriss liefert.',
          'Filtert nach Stichwörtern oder per KI-Regel und erstellt Digests aus getaggten Feeds.',
          'Ollama funktioniert über die OpenAI-Engine: Laut [Antwort des Maintainers](https://github.com/versun/rssbox/issues/90) genügt als API-Schlüssel ein beliebiger Platzhalter. In Docker bedeutet localhost den Container, wählen Sie also eine von dort erreichbare Adresse.',
          'LibreTranslate kann Ihr eigener Server sein; ändern Sie die Adresse, voreingestellt ist das öffentliche libretranslate.com.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Der Artikeltext geht an die Engine, die Sie dem Feed zuweisen.** Ein Modell- oder LibreTranslate-Server im eigenen Netz behält ihn dort. DeepL oder eine gehostete Modell-API erhält, was sie verarbeiten soll.',
          'Um neue Einträge zu holen, muss RSSBox weiterhin die Feed-Anbieter kontaktieren.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das folgt aus den Engine-Einstellungen; PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenz und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Feeds Fun](/de/power-local-llm/feeds-fun-review)',
            Plattformen: 'Web, selbst gehostet',
            'Preis / Lizenz': 'Gratis / BSD-3-Clause',
            Hauptunterschied: 'Taggt und bewertet Einträge per LLM',
          },
          {
            App: '[Immersive Translate](/de/power-local-llm/immersive-translate-review)',
            Plattformen: 'Browser, Mobil, Mac',
            'Preis / Lizenz': 'Freemium / proprietär',
            Hauptunterschied: 'Übersetzt Seiten beim Lesen',
          },
          {
            App: '[LibreTranslate](/de/power-local-llm/libretranslate-review)',
            Plattformen: 'Selbst gehostet, Web',
            'Preis / Lizenz': 'Gratis / AGPL-3.0',
            Hauptunterschied: 'Übersetzungsserver, kein Feed-Tool',
          },
        ],
        note: 'Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt; keines wurde gegen RSSBox getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Worin unterscheiden sich RSSBox und RSS Translator?',
            a: 'Es ist dasselbe Projekt; laut Dokumentation hieß RSSBox früher RSS Translator.',
          },
          {
            q: 'Wo liegen die Daten?',
            a: 'Laut FAQ stehen die Metadaten in data/db.sqlite3; diese Datei sollten Sie sichern.',
          },
          {
            q: 'Darf ich in der öffentlichen Demo meinen API-Schlüssel eintragen?',
            a: 'Die Demo-Hinweise bitten darum, das nicht zu tun; Zusammenfassungen sind dort nicht möglich.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'RSSBox passt zu Menschen, die ohnehin Container betreiben und Feeds in mehreren Sprachen lesen. Ersetzen Sie zuerst das voreingestellte Login und entscheiden Sie dann je Feed, ob sein Text an einen gehosteten Dienst gehen darf.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[RSSBox](https://rssbox.app/en/) — Projektseite und Funktionsliste',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — Standardkonto und Docker-Schritte',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — Einrichtung der Engines',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — Code, README und Lizenz',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — Beispielkonfiguration',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — Antwort des Maintainers zu Ollama',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — Sicherheitsmeldung',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Feeds Fun Review](/de/power-local-llm/feeds-fun-review) — ein Nachrichtenleser mit LLM-Tags.',
          '[LibreTranslate Review](/de/power-local-llm/libretranslate-review) — der selbst gehostete Übersetzungsserver.',
          '[Immersive Translate Review](/de/power-local-llm/immersive-translate-review) — Übersetzung im Browser.',
          '[Verzeichnis für lokale KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/rssbox-review-hero-es.webp',
    title: 'RSSBox: cambia la contraseña por defecto antes de usarlo',
    seoTitle: 'RSSBox: cambia la contraseña por defecto antes de usarlo',
    intro: 'RSSBox, antes llamado RSS Translator, es una herramienta autoalojada que traduce, filtra y resume feeds RSS. Este análisis se basa en la web del proyecto, el repositorio de GitHub y un aviso de seguridad, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado RSSBox.',
    metaDescription: 'Una instalación nueva de RSSBox arranca con un acceso predefinido. Qué cambiar primero, cómo traducir feeds con un modelo local y adónde va el texto.',
    twitterDescription: 'Una instalación nueva de RSSBox arranca con un acceso predefinido. Qué cambiar primero, cómo traducir feeds con un modelo local y adónde va el texto.',
    audience: 'Para quien sigue feeds en otros idiomas y quiere saber qué cambiar tras instalar RSSBox y si puede trabajar con un modelo local.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de RSSBox',
    targetKeywords: [
      'rssbox análisis',
      'rssbox ollama',
      'rssbox contraseña por defecto',
      'traductor rss autoalojado',
      'rss translator docker',
      'traducir feeds rss con modelo local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBox traduce y filtra feeds RSS en tu propio servidor.** **Su guía de instalación muestra un acceso de administrador predefinido que conviene sustituir antes de que otros lleguen a la página.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede RSSBox traducir feeds sin un servicio en la nube?',
        answer: 'Sí, si eliges un motor local: un servidor de modelos como Ollama o un servidor LibreTranslate alojado por ti.',
        bullets: [
          'Se ejecuta como conjunto de Docker Compose con Redis.',
          'Gratuito y de código abierto bajo GPL 3.0.',
          'No incluye ningún modelo.',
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
        label: 'Antes de instalar RSSBox',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es RSSBox?',
        anchor: 'what-is-rssbox',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'RSSBox es una aplicación web autoalojada que vuelve a publicar tus feeds traducidos, filtrados o resumidos.',
          },
          {
            type: 'plain-terms',
            text: 'Añades un feed, eliges un motor y suscribes tu lector a la nueva dirección que te da RSSBox.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2026.12.11 salió el 11 de diciembre de 2026, así que no se aplica el aviso de proyecto parado.',
          'Salidas: feeds RSS y JSON, feeds combinados por etiqueta y resúmenes con IA.',
          'Motores: API compatibles con OpenAI, DeepL y LibreTranslate.',
          'Autor: el usuario de GitHub versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Consultado el 25 de diciembre de 2026; no se evaluó la calidad ni la velocidad de traducción.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar RSSBox',
        content: '**Lo primero que conviene revisar son los valores iniciales.**',
        items: [
          'La [guía de instalación](https://rssbox.app/en/install/docker/) indica como cuenta por defecto admin con la contraseña rssbox. Cámbiala justo después del primer acceso.',
          'El [archivo compose](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) de ejemplo fija el chino simplificado como idioma de destino; ajusta DEFAULT_TARGET_LANGUAGE.',
          'Usa una versión reciente: un [aviso de gravedad media](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) describe una falsificación de peticiones del lado del servidor sin autenticación a través de la importación OPML en 2026.9.16 y anteriores, corregida en 2026.10.13.',
          'La vía documentada es Docker; no hay instalador de escritorio.',
        ],
        note: 'Los enlaces muestran lo que declara cada página del proyecto; PromptQuorum no reprodujo la vulnerabilidad.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: '¿Qué es RSSBox?',
        content: [
          '**RSSBox se coloca entre tus fuentes y tu lector RSS.** Descarga cada feed, procesa titulares o artículos completos y publica un feed nuevo. Cada fuente puede usar su propio motor.',
          'El código está en [versun/rssbox](https://github.com/versun/rssbox) y el proyecto tiene una [web con documentación](https://rssbox.app/en/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala con Docker Compose; el autor enlaza además una plantilla de un clic para Railway.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            'Opción': 'Instalación Docker',
            'Cómo conseguirlo': '[Guía](https://rssbox.app/en/install/docker/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            'Opción': 'Licencia',
            'Cómo conseguirlo': 'GPL 3.0',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': 'No se encontró en la web',
          },
        ],
        note: 'La [página de versiones](https://github.com/versun/rssbox/releases) muestra 2026.12.11 como la más reciente y no incluye instaladores.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modelos locales',
        content: [
          '**La lista siguiente procede de la documentación del proyecto.**',
        ],
        items: [
          'Traduce titulares o texto completo, con salida bilingüe en paralelo.',
          'Obtiene el artículo entero cuando el feed solo trae un extracto.',
          'Filtra por palabras clave o con una regla de IA y crea resúmenes a partir de feeds etiquetados.',
          'Ollama funciona a través del motor OpenAI: el mantenedor [escribió](https://github.com/versun/rssbox/issues/90) que la clave API puede ser cualquier texto de relleno. Dentro de Docker, localhost es el contenedor, así que usa una dirección que este pueda alcanzar.',
          'LibreTranslate puede ser tu propio servidor; cambia la dirección, que por defecto es el público libretranslate.com.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El texto del artículo va al motor que asignes a cada feed.** Un servidor de modelos o de LibreTranslate en tu red lo mantiene allí. DeepL o una API de modelos alojada recibe lo que se le pide procesar.',
          'RSSBox sigue teniendo que contactar con los editores para descargar entradas nuevas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esto se deduce de los ajustes de motor; PromptQuorum no inspeccionó el tráfico de red.',
          },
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
            App: '[Feeds Fun](/es/power-local-llm/feeds-fun-review)',
            Plataformas: 'Web, autoalojado',
            'Precio / licencia': 'Gratis / BSD-3-Clause',
            'Diferencia principal': 'Etiqueta y puntúa con un LLM',
          },
          {
            App: '[Immersive Translate](/es/power-local-llm/immersive-translate-review)',
            Plataformas: 'Navegador, móvil, Mac',
            'Precio / licencia': 'Freemium / cerrado',
            'Diferencia principal': 'Traduce las páginas que lees',
          },
          {
            App: '[LibreTranslate](/es/power-local-llm/libretranslate-review)',
            Plataformas: 'Autoalojado, web',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Servidor de traducción, no de feeds',
          },
        ],
        note: 'Comprueba las condiciones actuales en cada proyecto; ninguno se probó frente a RSSBox.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿En qué se diferencian RSSBox y RSS Translator?',
            a: 'Son el mismo proyecto; la documentación dice que RSSBox antes se llamaba RSS Translator.',
          },
          {
            q: '¿Dónde se guardan los datos?',
            a: 'Las preguntas frecuentes indican que los metadatos están en data/db.sqlite3, el archivo que conviene respaldar.',
          },
          {
            q: '¿Puedo poner mi clave API en la demo pública?',
            a: 'Las notas de la demo piden no hacerlo, y allí no se pueden generar resúmenes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'RSSBox encaja con quien ya usa contenedores y lee feeds en varios idiomas. Sustituye primero el acceso predefinido y decide después, feed por feed, si su texto puede ir a un servicio alojado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[RSSBox](https://rssbox.app/en/) — web del proyecto y lista de funciones',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — cuenta por defecto y pasos con Docker',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — configuración de motores',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — código, README y licencia',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — ajustes de despliegue de ejemplo',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — respuesta del mantenedor sobre Ollama',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — aviso de seguridad',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Feeds Fun Review](/es/power-local-llm/feeds-fun-review) — un lector de noticias que etiqueta con LLM.',
          '[LibreTranslate Review](/es/power-local-llm/libretranslate-review) — el servidor de traducción autoalojado.',
          '[Immersive Translate Review](/es/power-local-llm/immersive-translate-review) — traducción dentro del navegador.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/rssbox-review-hero-fr.webp',
    title: 'RSSBox : changez le mot de passe par défaut avant usage',
    seoTitle: 'RSSBox : changez le mot de passe par défaut avant usage',
    intro: 'RSSBox, anciennement RSS Translator, est un outil auto-hébergé qui traduit, filtre et résume des flux RSS. Cet avis repose sur le site du projet, le dépôt GitHub et un avis de sécurité, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé RSSBox.',
    metaDescription: 'Une installation neuve de RSSBox démarre avec un identifiant prédéfini. Que changer d’abord, comment traduire avec un modèle local et où va le texte.',
    twitterDescription: 'Une installation neuve de RSSBox démarre avec un identifiant prédéfini. Que changer d’abord, comment traduire avec un modèle local et où va le texte.',
    audience: 'Pour les personnes qui suivent des flux en langue étrangère et veulent savoir quoi changer après l’installation et si un modèle local suffit.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis RSSBox',
    targetKeywords: [
      'rssbox avis',
      'rssbox ollama',
      'rssbox mot de passe par défaut',
      'traducteur rss auto-hébergé',
      'rss translator docker',
      'traduire des flux rss en local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBox traduit et filtre des flux RSS sur votre propre serveur.** **Son guide d’installation indique un accès administrateur prédéfini à remplacer avant que d’autres puissent atteindre la page.**',
    quickAnswerTop: {
      fr: {
        question: 'RSSBox peut-il traduire des flux sans service cloud ?',
        answer: 'Oui, avec un moteur local : un serveur de modèles comme Ollama ou un serveur LibreTranslate que vous hébergez.',
        bullets: [
          'Fonctionne en pile Docker Compose avec Redis.',
          'Gratuit et open source sous GPL 3.0.',
          'Aucun modèle n’est fourni.',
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
        label: 'Avant d’installer RSSBox',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que RSSBox ?',
        anchor: 'what-is-rssbox',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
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
            text: 'RSSBox est une application web auto-hébergée qui republie vos flux traduits, filtrés ou résumés.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ajoutez un flux, choisissez un moteur et abonnez votre lecteur à la nouvelle adresse fournie par RSSBox.',
          },
        ],
        items: [
          'Suivi : la version 2026.12.11 est sortie le 11 décembre 2026, aucun avertissement de projet délaissé ne s’applique.',
          'Sorties : flux RSS et JSON, flux regroupés par étiquette et synthèses par IA.',
          'Moteurs : API compatibles OpenAI, DeepL et LibreTranslate.',
          'Auteur : l’utilisateur GitHub versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Consulté le 25 décembre 2026 ; la qualité et la vitesse de traduction n’ont pas été évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer RSSBox',
        content: '**Vérifiez d’abord les réglages du premier démarrage.**',
        items: [
          'Le [guide d’installation](https://rssbox.app/en/install/docker/) donne comme compte par défaut admin avec le mot de passe rssbox. Changez-le dès la première connexion.',
          'Le [fichier compose](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) d’exemple fixe le chinois simplifié comme langue cible ; modifiez DEFAULT_TARGET_LANGUAGE.',
          'Utilisez une version récente : un [avis de gravité moyenne](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) décrit une falsification de requête côté serveur sans authentification via l’import OPML jusqu’à 2026.9.16, corrigée dans 2026.10.13.',
          'La voie documentée passe par Docker ; il n’y a pas d’installateur de bureau.',
        ],
        note: 'Les liens montrent ce que déclare chaque page du projet ; PromptQuorum n’a pas reproduit la faille.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'Qu’est-ce que RSSBox ?',
        content: [
          '**RSSBox se place entre vos sources et votre lecteur RSS.** Il récupère chaque flux, traite les titres ou les articles entiers et publie un nouveau flux. Chaque source peut avoir son moteur.',
          'Le code se trouve sur [versun/rssbox](https://github.com/versun/rssbox) et le projet dispose d’un [site avec documentation](https://rssbox.app/en/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**L’installation se fait avec Docker Compose ; l’auteur propose aussi un modèle Railway en un clic.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            Option: 'Installation Docker',
            'Comment l’obtenir': '[Guide](https://rssbox.app/en/install/docker/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            Option: 'Licence',
            'Comment l’obtenir': 'GPL 3.0',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page trouvée sur le site',
          },
        ],
        note: 'La [page des versions](https://github.com/versun/rssbox/releases) indique 2026.12.11 comme la plus récente et ne fournit aucun installateur.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et modèles locaux',
        content: [
          '**La liste ci-dessous vient de la documentation du projet.**',
        ],
        items: [
          'Traduit les titres ou le texte intégral, avec affichage bilingue.',
          'Récupère l’article complet quand le flux n’en donne qu’un extrait.',
          'Filtre par mot-clé ou par règle IA et compose des synthèses à partir de flux étiquetés.',
          'Ollama passe par le moteur OpenAI : le mainteneur [a écrit](https://github.com/versun/rssbox/issues/90) que la clé API peut être une valeur factice. Dans Docker, localhost désigne le conteneur, choisissez donc une adresse accessible depuis celui-ci.',
          'LibreTranslate peut être votre propre serveur ; changez l’adresse, qui pointe par défaut vers le service public libretranslate.com.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Le texte des articles va au moteur attribué au flux.** Un serveur de modèles ou LibreTranslate sur votre réseau le garde sur place. DeepL ou une API de modèle hébergée reçoit ce qu’on lui demande de traiter.',
          'RSSBox doit toujours contacter les éditeurs pour récupérer les nouvelles entrées.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cela découle des réglages de moteur ; PromptQuorum n’a pas inspecté le trafic réseau.',
          },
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
            Application: '[Feeds Fun](/fr/power-local-llm/feeds-fun-review)',
            Plateformes: 'Web, auto-hébergé',
            'Prix / licence': 'Gratuit / BSD-3-Clause',
            'Différence clé': 'Étiquette et note avec un LLM',
          },
          {
            Application: '[Immersive Translate](/fr/power-local-llm/immersive-translate-review)',
            Plateformes: 'Navigateur, mobile, Mac',
            'Prix / licence': 'Freemium / fermé',
            'Différence clé': 'Traduit les pages que vous lisez',
          },
          {
            Application: '[LibreTranslate](/fr/power-local-llm/libretranslate-review)',
            Plateformes: 'Auto-hébergé, web',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Serveur de traduction sans flux',
          },
        ],
        note: 'Vérifiez les conditions actuelles de chaque projet ; aucun n’a été testé face à RSSBox.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelle différence entre RSSBox et RSS Translator ?',
            a: 'C’est le même projet ; la documentation indique que RSSBox s’appelait auparavant RSS Translator.',
          },
          {
            q: 'Où sont stockées les données ?',
            a: 'La FAQ indique que les métadonnées sont dans data/db.sqlite3, le fichier à sauvegarder.',
          },
          {
            q: 'Puis-je saisir ma clé API dans la démo publique ?',
            a: 'Les notes de la démo demandent de ne pas le faire, et les synthèses y sont indisponibles.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RSSBox convient à ceux qui utilisent déjà des conteneurs et lisent des flux en plusieurs langues. Remplacez d’abord l’accès prédéfini, puis décidez flux par flux si le texte peut partir vers un service hébergé.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RSSBox](https://rssbox.app/en/) — site du projet et liste des fonctions',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — compte par défaut et étapes Docker',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — réglage des moteurs',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — code, README et licence',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — réglages de déploiement d’exemple',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — réponse du mainteneur sur Ollama',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — avis de sécurité',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Feeds Fun Review](/fr/power-local-llm/feeds-fun-review) — un lecteur d’actualités étiquetées par LLM.',
          '[LibreTranslate Review](/fr/power-local-llm/libretranslate-review) — le serveur de traduction auto-hébergé.',
          '[Immersive Translate Review](/fr/power-local-llm/immersive-translate-review) — la traduction dans le navigateur.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/rssbox-review-hero-ja.webp',
    title: 'RSSBox：公開する前に初期パスワードは必ず変更を',
    seoTitle: 'RSSBox：公開する前に初期パスワードは必ず変更を',
    intro: 'RSSBox（旧RSS Translator）は、RSSフィードを翻訳・絞り込み・要約するセルフホスト型ツールです。本レビューはプロジェクトのサイト、GitHubリポジトリ、セキュリティ勧告1件を2026年12月25日に確認した内容に基づきます。PromptQuorumはRSSBoxを導入も検証もしていません。',
    metaDescription: 'RSSBoxは導入直後、共通の初期ログインで起動します。最初に変える設定、ローカルモデルでフィードを翻訳する方法、記事本文の送信先を整理しました。',
    twitterDescription: 'RSSBoxは導入直後、共通の初期ログインで起動します。最初に変える設定、ローカルモデルでフィードを翻訳する方法、記事本文の送信先を整理しました。',
    audience: '外国語のフィードを追っていて、導入後に何を変えるべきか、ローカルモデルで使えるかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RSSBox レビュー',
    targetKeywords: [
      'rssbox レビュー',
      'rssbox ollama',
      'rssbox 初期パスワード',
      'セルフホスト rss 翻訳',
      'rss translator docker',
      'rss ローカルモデル 翻訳',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBoxは自分のサーバーでRSSフィードを翻訳・絞り込みします。** **インストール手順には初期の管理者ログインが載っているため、他人がアクセスできる状態にする前に変更してください。**',
    quickAnswerTop: {
      ja: {
        question: 'RSSBoxはクラウドなしでフィードを翻訳できますか。',
        answer: 'ローカルのエンジン（Ollamaなどのモデルサーバー、または自前のLibreTranslate）を選べば可能です。',
        bullets: [
          'RedisとともにDocker Composeで動きます。',
          'GPL 3.0の無料オープンソースです。',
          'モデルは同梱されません。',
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
        label: 'RSSBoxを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'RSSBoxとは',
        anchor: 'what-is-rssbox',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合と代替',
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
            text: 'RSSBoxは、フィードを翻訳・絞り込み・要約して再配信するセルフホスト型Webアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'フィードを登録してエンジンを選び、RSSBoxが発行する新しいアドレスをリーダーで購読します。',
          },
        ],
        items: [
          '保守状況：バージョン2026.12.11は2026年12月11日公開のため、放置プロジェクトの警告は対象外です。',
          '出力：RSSとJSONのフィード、タグで束ねた統合フィード、AIダイジェスト。',
          'エンジン：OpenAI互換API、DeepL、LibreTranslate。',
          '開発者：GitHubユーザーのversun氏。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認。翻訳品質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'RSSBoxを導入する前に',
        content: '**まず初回起動時の既定値を確認してください。**',
        items: [
          '[インストール手順](https://rssbox.app/en/install/docker/)では、初期アカウントはadmin、パスワードはrssboxです。初回ログイン直後に変更してください。',
          'サンプルの[composeファイル](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml)は翻訳先が簡体字中国語です。DEFAULT_TARGET_LANGUAGEをJapaneseなどに変えてください。',
          '最新版を使ってください。[深刻度「中」の勧告](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v)は、2026.9.16以前のOPMLインポートに認証不要のサーバーサイドリクエストフォージェリがあったとし、2026.10.13で修正されています。',
          '案内されている導入方法はDockerで、デスクトップ用インストーラーはありません。',
        ],
        note: 'リンク先は各ページの記載内容です。PromptQuorumは脆弱性を再現していません。',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'RSSBoxとは',
        content: [
          '**RSSBoxは情報源とRSSリーダーの間に入ります。** 各フィードを取得し、見出しまたは全文を処理して、新しいフィードを公開します。エンジンはフィードごとに選べます。',
          'コードは[versun/rssbox](https://github.com/versun/rssbox)で公開され、[ドキュメント付きの公式サイト](https://rssbox.app/en/)があります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**導入はDocker Composeが基本で、Railway向けのワンクリックテンプレートも案内されています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手方法': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            '項目': 'Docker導入',
            '入手方法': '[手順](https://rssbox.app/en/install/docker/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            '項目': 'ライセンス',
            '入手方法': 'GPL 3.0',
          },
          {
            '項目': 'プライバシー',
            '入手方法': 'サイト上に見当たらず',
          },
        ],
        note: '[リリースページ](https://github.com/versun/rssbox/releases)の最新版は2026.12.11で、インストーラーは添付されていません。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモデル',
        content: [
          '**以下はプロジェクトの文書に基づきます。**',
        ],
        items: [
          '見出しや全文を翻訳し、二言語の併記もできます。',
          'フィードに抜粋しかない場合は記事全文を取得します。',
          'キーワードやAIルールで絞り込み、タグ付きフィードからダイジェストを作成します。',
          'OllamaはOpenAIエンジン経由で使えます。メンテナーは、APIキーは任意の仮の値でよいと[回答しています](https://github.com/versun/rssbox/issues/90)。Docker内のlocalhostはコンテナ自身を指すため、そこから届くアドレスを指定します。',
          'LibreTranslateは自前サーバーを使えます。初期値は公開のlibretranslate.comなので変更してください。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**記事本文は、フィードに割り当てたエンジンに送られます。** 自分のネットワーク内のモデルサーバーやLibreTranslateなら外に出ません。DeepLやホスト型モデルAPIは処理対象を受け取ります。',
          '新着記事の取得には、配信元への接続が引き続き必要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはエンジン設定から導かれる内容で、通信は解析していません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Feeds Fun](/ja/power-local-llm/feeds-fun-review)',
            '対応': 'Web、セルフホスト',
            '価格／ライセンス': '無料／BSD-3-Clause',
            '主な違い': 'LLMで記事にタグと点数を付与',
          },
          {
            'アプリ': '[Immersive Translate](/ja/power-local-llm/immersive-translate-review)',
            '対応': 'ブラウザ、モバイル、Mac',
            '価格／ライセンス': 'フリーミアム／非公開',
            '主な違い': '閲覧中のページを翻訳',
          },
          {
            'アプリ': '[LibreTranslate](/ja/power-local-llm/libretranslate-review)',
            '対応': 'セルフホスト、Web',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': '翻訳サーバーでフィード機能なし',
          },
        ],
        note: '最新の条件は各プロジェクトで確認してください。比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'RSSBoxとRSS Translatorの違いは何ですか。',
            a: '同じプロジェクトです。文書によると旧称がRSS Translatorです。',
          },
          {
            q: 'データはどこに保存されますか。',
            a: 'FAQによるとメタデータはdata/db.sqlite3にあり、このファイルをバックアップします。',
          },
          {
            q: '公開デモに自分のAPIキーを入れてもよいですか。',
            a: 'デモの注意書きは入力しないよう求めており、要約も使えません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'コンテナ運用に慣れ、複数言語のフィードを読む方に向きます。最初に初期ログインを置き換え、次にフィードごとに本文を外部サービスへ送ってよいかを決めてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[RSSBox](https://rssbox.app/en/) — 公式サイトと機能一覧',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — 初期アカウントとDocker手順',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — エンジンの設定',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — コード、README、ライセンス',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — サンプルの配置設定',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — Ollamaに関するメンテナーの回答',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — セキュリティ勧告',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Feeds Fun Review](/ja/power-local-llm/feeds-fun-review) — LLMでタグ付けするニュースリーダー。',
          '[LibreTranslate Review](/ja/power-local-llm/libretranslate-review) — セルフホスト型の翻訳サーバー。',
          '[Immersive Translate Review](/ja/power-local-llm/immersive-translate-review) — ブラウザ内での翻訳。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    heroImage: '/images/rssbox-review-hero-pt.webp',
    title: 'RSSBox: troque a senha padrão antes de colocar no ar',
    seoTitle: 'RSSBox: troque a senha padrão antes de colocar no ar',
    intro: 'O RSSBox, antes chamado RSS Translator, é uma ferramenta auto-hospedada que traduz, filtra e resume feeds RSS. Esta análise se baseia no site do projeto, no repositório do GitHub e em um alerta de segurança, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o RSSBox.',
    metaDescription: 'Uma instalação nova do RSSBox começa com um login predefinido. O que trocar primeiro, como traduzir feeds com um modelo local e para onde vai o texto.',
    twitterDescription: 'Uma instalação nova do RSSBox começa com um login predefinido. O que trocar primeiro, como traduzir feeds com um modelo local e para onde vai o texto.',
    audience: 'Para quem acompanha feeds em outros idiomas e quer saber o que mudar depois da instalação e se um modelo local dá conta.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do RSSBox',
    targetKeywords: [
      'rssbox análise',
      'rssbox ollama',
      'rssbox senha padrão',
      'tradutor rss auto-hospedado',
      'rss translator docker',
      'traduzir feeds rss com modelo local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O RSSBox traduz e filtra feeds RSS no seu próprio servidor.** **O guia de instalação mostra um acesso de administrador predefinido que deve ser substituído antes que outras pessoas alcancem a página.**',
    quickAnswerTop: {
      pt: {
        question: 'O RSSBox traduz feeds sem um serviço na nuvem?',
        answer: 'Sim, se você escolher um motor local: um servidor de modelos como o Ollama ou um servidor LibreTranslate hospedado por você.',
        bullets: [
          'Roda como pilha Docker Compose com Redis.',
          'Gratuito e de código aberto sob GPL 3.0.',
          'Não traz nenhum modelo.',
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
        label: 'Antes de instalar o RSSBox',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o RSSBox?',
        anchor: 'what-is-rssbox',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O RSSBox é um app web auto-hospedado que republica seus feeds traduzidos, filtrados ou resumidos.',
          },
          {
            type: 'plain-terms',
            text: 'Você adiciona um feed, escolhe um motor e assina no seu leitor o novo endereço gerado pelo RSSBox.',
          },
        ],
        items: [
          'Manutenção: a versão 2026.12.11 saiu em 11 de dezembro de 2026, portanto não há alerta de projeto abandonado.',
          'Saídas: feeds RSS e JSON, feeds combinados por tag e resumos com IA.',
          'Motores: APIs compatíveis com OpenAI, DeepL e LibreTranslate.',
          'Autor: o usuário do GitHub versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Lido em 25 de dezembro de 2026; a qualidade e a velocidade da tradução não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o RSSBox',
        content: '**Confira primeiro os padrões da primeira execução.**',
        items: [
          'O [guia de instalação](https://rssbox.app/en/install/docker/) informa a conta padrão admin com a senha rssbox. Troque-a logo após o primeiro acesso.',
          'O [arquivo compose](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) de exemplo define chinês simplificado como idioma de destino; ajuste DEFAULT_TARGET_LANGUAGE.',
          'Use uma versão atual: um [alerta de gravidade média](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) descreve uma falsificação de requisição no lado do servidor sem autenticação pela importação OPML até 2026.9.16, corrigida na 2026.10.13.',
          'O caminho documentado é o Docker; não há instalador de desktop.',
        ],
        note: 'Os links mostram o que cada página do projeto declara; a PromptQuorum não reproduziu a falha.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'O que é o RSSBox?',
        content: [
          '**O RSSBox fica entre suas fontes e seu leitor RSS.** Ele busca cada feed, processa títulos ou artigos inteiros e publica um novo feed. Cada fonte pode usar o próprio motor.',
          'O código está em [versun/rssbox](https://github.com/versun/rssbox) e o projeto tem um [site com documentação](https://rssbox.app/en/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A instalação é feita com Docker Compose; o autor também indica um modelo de um clique para Railway.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            'Opção': 'Instalação Docker',
            'Como obter': '[Guia](https://rssbox.app/en/install/docker/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            'Opção': 'Licença',
            'Como obter': 'GPL 3.0',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma página encontrada no site',
          },
        ],
        note: 'A [página de versões](https://github.com/versun/rssbox/releases) mostra a 2026.12.11 como a mais recente e não traz instaladores.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modelos locais',
        content: [
          '**A lista abaixo vem da documentação do projeto.**',
        ],
        items: [
          'Traduz títulos ou o texto completo, com saída bilíngue lado a lado.',
          'Busca o artigo inteiro quando o feed traz só um trecho.',
          'Filtra por palavra-chave ou por regra de IA e monta resumos a partir de feeds com tags.',
          'O Ollama funciona pelo motor OpenAI: o mantenedor [escreveu](https://github.com/versun/rssbox/issues/90) que a chave de API pode ser qualquer valor de preenchimento. Dentro do Docker, localhost é o contêiner, então use um endereço que ele alcance.',
          'O LibreTranslate pode ser seu próprio servidor; troque o endereço, que por padrão é o público libretranslate.com.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O texto do artigo vai para o motor atribuído ao feed.** Um servidor de modelos ou LibreTranslate na sua rede o mantém ali. O DeepL ou uma API de modelo hospedada recebe o que precisa processar.',
          'O RSSBox ainda precisa acessar os publicadores para buscar novas entradas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Isso decorre das configurações de motor; a PromptQuorum não inspecionou o tráfego de rede.',
          },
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
            App: '[Feeds Fun](/pt/power-local-llm/feeds-fun-review)',
            Plataformas: 'Web, auto-hospedado',
            'Preço / licença': 'Grátis / BSD-3-Clause',
            'Diferença principal': 'Marca e pontua itens com um LLM',
          },
          {
            App: '[Immersive Translate](/pt/power-local-llm/immersive-translate-review)',
            Plataformas: 'Navegador, celular, Mac',
            'Preço / licença': 'Freemium / fechado',
            'Diferença principal': 'Traduz as páginas que você lê',
          },
          {
            App: '[LibreTranslate](/pt/power-local-llm/libretranslate-review)',
            Plataformas: 'Auto-hospedado, web',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Servidor de tradução, sem feeds',
          },
        ],
        note: 'Confira as condições atuais em cada projeto; nenhum foi testado contra o RSSBox.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual a diferença entre RSSBox e RSS Translator?',
            a: 'É o mesmo projeto; a documentação diz que o RSSBox antes se chamava RSS Translator.',
          },
          {
            q: 'Onde os dados ficam guardados?',
            a: 'O FAQ informa que os metadados ficam em data/db.sqlite3, o arquivo a ser copiado no backup.',
          },
          {
            q: 'Posso colocar minha chave de API na demonstração pública?',
            a: 'As notas da demonstração pedem para não fazer isso, e lá não é possível gerar resumos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O RSSBox serve para quem já usa contêineres e lê feeds em vários idiomas. Primeiro substitua o login predefinido e depois decida, feed a feed, se o texto pode ir para um serviço hospedado.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[RSSBox](https://rssbox.app/en/) — site do projeto e lista de recursos',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — conta padrão e passos com Docker',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — configuração dos motores',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — código, README e licença',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — configuração de implantação de exemplo',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — resposta do mantenedor sobre o Ollama',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — alerta de segurança',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Feeds Fun Review](/pt/power-local-llm/feeds-fun-review) — um leitor de notícias com tags geradas por LLM.',
          '[LibreTranslate Review](/pt/power-local-llm/libretranslate-review) — o servidor de tradução auto-hospedado.',
          '[Immersive Translate Review](/pt/power-local-llm/immersive-translate-review) — tradução dentro do navegador.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/rssbox-review-hero-ar.webp',
    title: 'RSSBox: غيّر كلمة المرور الافتراضية قبل تشغيل الخدمة',
    seoTitle: 'RSSBox: غيّر كلمة المرور الافتراضية قبل تشغيل الخدمة',
    intro: 'RSSBox، المعروف سابقًا باسم RSS Translator، أداة مستضافة ذاتيًا تترجم خلاصات RSS وتصفّيها وتلخّصها. تستند هذه المراجعة إلى موقع المشروع ومستودع GitHub وتنبيه أمني واحد، اطّلعنا عليها في 25 ديسمبر 2026، ولم تثبّت PromptQuorum أداة RSSBox ولم تختبرها.',
    metaDescription: 'يبدأ تثبيت RSSBox الجديد ببيانات دخول محددة مسبقًا. ما الذي تغيّره أولًا، وكيف تترجم الخلاصات بنموذج محلي، وإلى أين يذهب نص المقالات.',
    twitterDescription: 'يبدأ تثبيت RSSBox الجديد ببيانات دخول محددة مسبقًا. ما الذي تغيّره أولًا، وكيف تترجم الخلاصات بنموذج محلي، وإلى أين يذهب نص المقالات.',
    audience: 'لمن يتابع خلاصات بلغات أخرى ويريد معرفة ما يجب تغييره بعد التثبيت وهل يكفي نموذج محلي.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة RSSBox',
    targetKeywords: [
      'مراجعة rssbox',
      'rssbox ollama',
      'كلمة مرور rssbox الافتراضية',
      'مترجم rss مستضاف ذاتيا',
      'rss translator docker',
      'ترجمة خلاصات rss بنموذج محلي',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يترجم RSSBox خلاصات RSS ويصفّيها على خادمك الخاص.** **يعرض دليل التثبيت حساب مسؤول محددًا مسبقًا ينبغي استبداله قبل أن يتمكن غيرك من الوصول إلى الصفحة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع RSSBox ترجمة الخلاصات دون خدمة سحابية؟',
        answer: 'نعم، إذا اخترت محركًا محليًا: خادم نماذج مثل Ollama أو خادم LibreTranslate تستضيفه بنفسك.',
        bullets: [
          'يعمل ضمن حزمة Docker Compose مع Redis.',
          'مجاني ومفتوح المصدر برخصة GPL 3.0.',
          'لا يأتي معه أي نموذج.',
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
        label: 'قبل تثبيت RSSBox',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو RSSBox؟',
        anchor: 'what-is-rssbox',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'RSSBox تطبيق ويب مستضاف ذاتيًا يعيد نشر خلاصاتك مترجمة أو مصفّاة أو ملخّصة.',
          },
          {
            type: 'plain-terms',
            text: 'تضيف خلاصة وتختار محركًا ثم تشترك في قارئك بالعنوان الجديد الذي يمنحه RSSBox.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 2026.12.11 في 11 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المهمل.',
          'المخرجات: خلاصات RSS وJSON وخلاصات مجمّعة حسب الوسوم وملخصات بالذكاء الاصطناعي.',
          'المحركات: واجهات متوافقة مع OpenAI وDeepL وLibreTranslate.',
          'المطوّر: مستخدم GitHub المسمى versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'اطّلعنا على المصادر في 25 ديسمبر 2026، ولم نقيّم جودة الترجمة أو سرعتها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت RSSBox',
        content: '**تحقّق أولًا من الإعدادات الافتراضية لأول تشغيل.**',
        items: [
          'يذكر [دليل التثبيت](https://rssbox.app/en/install/docker/) أن الحساب الافتراضي هو admin وكلمة مروره rssbox. غيّرها فور أول تسجيل دخول.',
          'يضبط [ملف compose](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) النموذجي الصينية المبسطة لغةً للترجمة؛ عدّل DEFAULT_TARGET_LANGUAGE.',
          'استخدم إصدارًا حديثًا: يصف [تنبيه متوسط الخطورة](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) ثغرة تزوير طلبات من جانب الخادم دون مصادقة عبر استيراد OPML في 2026.9.16 وما قبله، وقد أُصلحت في 2026.10.13.',
          'الطريقة الموثقة هي Docker، ولا يوجد مثبّت لسطح المكتب.',
        ],
        note: 'توضح الروابط ما تذكره كل صفحة من صفحات المشروع؛ لم تُعِد PromptQuorum إنتاج الثغرة.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'ما هو RSSBox؟',
        content: [
          '**يقع RSSBox بين مصادرك وقارئ RSS لديك.** يجلب كل خلاصة ويعالج العناوين أو المقالات كاملة ثم ينشر خلاصة جديدة، ويمكن لكل مصدر أن يستخدم محركًا خاصًا.',
          'الشيفرة منشورة في [versun/rssbox](https://github.com/versun/rssbox)، وللمشروع [موقع يضم التوثيق](https://rssbox.app/en/).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**التثبيت يتم عبر Docker Compose، ويشير المطوّر أيضًا إلى قالب بنقرة واحدة على Railway.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            'الخيار': 'التثبيت عبر Docker',
            'طريقة الحصول': '[الدليل](https://rssbox.app/en/install/docker/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            'الخيار': 'الترخيص',
            'طريقة الحصول': 'GPL 3.0',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة على الموقع',
          },
        ],
        note: 'تعرض [صفحة الإصدارات](https://github.com/versun/rssbox/releases) الإصدار 2026.12.11 بوصفه الأحدث ولا ترفق ملفات تثبيت.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والنماذج المحلية',
        content: [
          '**القائمة التالية مأخوذة من توثيق المشروع.**',
        ],
        items: [
          'يترجم العناوين أو النص الكامل مع عرض ثنائي اللغة.',
          'يجلب المقال كاملًا حين لا تحمل الخلاصة سوى مقتطف.',
          'يصفّي بالكلمات المفتاحية أو بقاعدة ذكاء اصطناعي، ويُعدّ ملخصات من الخلاصات الموسومة.',
          'يعمل Ollama عبر محرك OpenAI: [كتب المشرف](https://github.com/versun/rssbox/issues/90) أن مفتاح API يمكن أن يكون أي قيمة نائبة. داخل Docker يشير localhost إلى الحاوية نفسها، فاستخدم عنوانًا تصل إليه.',
          'يمكن أن يكون LibreTranslate خادمك الخاص؛ غيّر العنوان لأنه يشير افتراضيًا إلى libretranslate.com العام.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يذهب نص المقال إلى المحرك الذي تعيّنه للخلاصة.** خادم النماذج أو LibreTranslate داخل شبكتك يُبقيه فيها، أما DeepL أو واجهة نماذج مستضافة فتتلقى ما يُطلب منها معالجته.',
          'ولا يزال على RSSBox الاتصال بالناشرين لجلب المدخلات الجديدة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذا مستنتج من إعدادات المحرك؛ لم تفحص PromptQuorum حركة الشبكة.',
          },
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
            'التطبيق': '[Feeds Fun](/ar/power-local-llm/feeds-fun-review)',
            'المنصات': 'ويب، استضافة ذاتية',
            'السعر / الترخيص': 'مجاني / BSD-3-Clause',
            'الفرق الأساسي': 'يوسم المدخلات ويقيّمها بنموذج',
          },
          {
            'التطبيق': '[Immersive Translate](/ar/power-local-llm/immersive-translate-review)',
            'المنصات': 'متصفح، هاتف، Mac',
            'السعر / الترخيص': 'مجاني جزئيًا / مغلق',
            'الفرق الأساسي': 'يترجم الصفحات التي تقرؤها',
          },
          {
            'التطبيق': '[LibreTranslate](/ar/power-local-llm/libretranslate-review)',
            'المنصات': 'استضافة ذاتية، ويب',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأساسي': 'خادم ترجمة دون خلاصات',
          },
        ],
        note: 'راجع الشروط الحالية لدى كل مشروع؛ لم نختبر أيًا منها مقابل RSSBox.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما الفرق بين RSSBox وRSS Translator؟',
            a: 'هما المشروع نفسه؛ يذكر التوثيق أن RSSBox كان يُسمى سابقًا RSS Translator.',
          },
          {
            q: 'أين تُخزَّن البيانات؟',
            a: 'تذكر الأسئلة الشائعة أن البيانات الوصفية في data/db.sqlite3، وهو الملف الذي تنسخه احتياطيًا.',
          },
          {
            q: 'هل أضع مفتاح API الخاص بي في العرض التجريبي العام؟',
            a: 'تطلب ملاحظات العرض عدم فعل ذلك، ولا يمكن إنشاء ملخصات فيه.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب RSSBox من يشغّل الحاويات أصلًا ويقرأ خلاصات بعدة لغات. استبدل بيانات الدخول المحددة مسبقًا أولًا، ثم قرّر لكل خلاصة هل يجوز أن يذهب نصها إلى خدمة مستضافة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[RSSBox](https://rssbox.app/en/) — موقع المشروع وقائمة الميزات',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — الحساب الافتراضي وخطوات Docker',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — إعداد المحركات',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — الشيفرة وREADME والترخيص',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — إعدادات نشر نموذجية',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — رد المشرف بشأن Ollama',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — تنبيه أمني',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Feeds Fun Review](/ar/power-local-llm/feeds-fun-review) — قارئ أخبار يوسم بنموذج لغوي.',
          '[LibreTranslate Review](/ar/power-local-llm/libretranslate-review) — خادم الترجمة المستضاف ذاتيًا.',
          '[Immersive Translate Review](/ar/power-local-llm/immersive-translate-review) — الترجمة داخل المتصفح.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/rssbox-review-hero-zh.webp',
    title: 'RSSBox 上线前请先修改默认管理员账号和密码',
    seoTitle: 'RSSBox 上线前请先修改默认管理员账号和密码',
    intro: 'RSSBox（原名 RSS Translator）是一款自托管工具，可翻译、过滤并汇总 RSS 订阅源。本评测依据 2026年12月25日查阅的项目网站、GitHub 仓库和一则安全公告；PromptQuorum 未安装或测试过 RSSBox。',
    metaDescription: 'RSSBox 新装后使用固定的默认账号登录。本文整理应先修改的设置、如何用本地模型翻译订阅源，以及文章内容会发送到哪里，并说明一则安全公告的修复版本。',
    twitterDescription: 'RSSBox 新装后使用固定的默认账号登录。本文整理应先修改的设置、如何用本地模型翻译订阅源，以及文章内容会发送到哪里，并说明一则安全公告的修复版本。',
    audience: '适合订阅外语信息源、想知道安装后要改什么以及能否配合本地模型使用的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RSSBox 评测',
    targetKeywords: [
      'rssbox 评测',
      'rssbox ollama',
      'rssbox 默认密码',
      '自托管 rss 翻译',
      'rss translator docker',
      '本地模型翻译 rss',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBox 在你自己的服务器上翻译并过滤 RSS 订阅源。** **安装文档公开了默认管理员账号，让他人能访问页面之前应当先改掉。**',
    quickAnswerTop: {
      zh: {
        question: 'RSSBox 能不依赖云服务翻译订阅源吗？',
        answer: '可以，前提是选用本地引擎：例如 Ollama 这样的模型服务器，或自己部署的 LibreTranslate。',
        bullets: [
          '以 Docker Compose 方式运行，需要 Redis。',
          '免费开源，采用 GPL 3.0 许可。',
          '不附带任何模型。',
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
        label: '安装 RSSBox 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'RSSBox 是什么？',
        anchor: 'what-is-rssbox',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '同类工具与替代方案',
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
        label: '延伸阅读',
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
            text: 'RSSBox 是一款自托管网页应用，把订阅源翻译、过滤或摘要后重新发布。',
          },
          {
            type: 'plain-terms',
            text: '添加订阅源、选择引擎，然后在阅读器里订阅 RSSBox 生成的新地址。',
          },
        ],
        items: [
          '维护情况：2026.12.11 版本于 2026年12月11日发布，因此不适用“项目停更”提醒。',
          '输出：RSS 与 JSON 订阅、按标签合并的订阅源和 AI 日报。',
          '引擎：OpenAI 兼容接口、DeepL 和 LibreTranslate。',
          '作者：GitHub 用户 versun。',
        ],
        callouts: [
          {
            type: 'note',
            text: '资料查阅于 2026年12月25日；未评估翻译质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 RSSBox 之前',
        content: '**先检查首次启动的默认设置。**',
        items: [
          '[安装文档](https://rssbox.app/install/docker/)给出的默认账号是 admin，密码是 rssbox。首次登录后请立即修改。',
          '示例 [compose 文件](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml)把目标语言设为简体中文，如需其他语言请修改 DEFAULT_TARGET_LANGUAGE。',
          '请使用较新的版本：一则[中危公告](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v)称 2026.9.16 及更早版本的 OPML 导入存在无需登录的服务器端请求伪造，已在 2026.10.13 修复。',
          '文档给出的方式是 Docker，没有桌面安装包。',
        ],
        note: '链接内容为各页面的说明；PromptQuorum 未复现该漏洞。',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'RSSBox 是什么？',
        content: [
          '**RSSBox 位于信息源和 RSS 阅读器之间。** 它抓取每个订阅源，处理标题或全文，再发布新的订阅地址。每个订阅源可单独指定引擎。',
          '代码发布在 [versun/rssbox](https://github.com/versun/rssbox)，项目另有[带文档的官网](https://rssbox.app/)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**通过 Docker Compose 安装；作者还提供 Railway 一键部署模板。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[rssbox.app](https://rssbox.app/)',
          },
          {
            '项目': 'Docker 安装',
            '获取方式': '[安装文档](https://rssbox.app/install/docker/)',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            '项目': '许可',
            '获取方式': 'GPL 3.0',
          },
          {
            '项目': '隐私政策',
            '获取方式': '官网上未找到',
          },
        ],
        note: '[发布页面](https://github.com/versun/rssbox/releases)显示最新版本为 2026.12.11，未附安装包。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模型',
        content: [
          '**以下内容来自项目文档。**',
        ],
        items: [
          '翻译标题或全文，支持双语对照。',
          '订阅源只给摘要时可抓取全文。',
          '按关键词或 AI 规则过滤，并用带标签的订阅源生成日报。',
          'Ollama 通过 OpenAI 引擎使用：维护者[回复](https://github.com/versun/rssbox/issues/90)称 API 密钥可随意填写占位值。在 Docker 内 localhost 指容器本身，请填容器能访问的地址。',
          'LibreTranslate 可用自建服务器；默认地址是公共的 libretranslate.com，需要改掉。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**文章内容会发送给该订阅源指定的引擎。** 自己网络内的模型服务器或 LibreTranslate 让内容留在本地；DeepL 或托管模型接口则会收到需要处理的内容。',
          '抓取新条目时，RSSBox 仍需访问信息发布方。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上由引擎设置推得；PromptQuorum 未检查网络流量。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '平台',
          '价格/许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Feeds Fun](/zh/power-local-llm/feeds-fun-review)',
            '平台': '网页、自托管',
            '价格/许可': '免费 / BSD-3-Clause',
            '主要区别': '用大模型为条目打标签和评分',
          },
          {
            '应用': '[Immersive Translate](/zh/power-local-llm/immersive-translate-review)',
            '平台': '浏览器、手机、Mac',
            '价格/许可': '免费增值 / 闭源',
            '主要区别': '翻译正在浏览的网页',
          },
          {
            '应用': '[LibreTranslate](/zh/power-local-llm/libretranslate-review)',
            '平台': '自托管、网页',
            '价格/许可': '免费 / AGPL-3.0',
            '主要区别': '纯翻译服务器，不管订阅',
          },
        ],
        note: '请到各项目页面核对最新条款；未与 RSSBox 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'RSSBox 和 RSS Translator 有什么区别？',
            a: '是同一个项目；文档说明 RSSBox 原名 RSS Translator。',
          },
          {
            q: '数据存放在哪里？',
            a: '常见问题称元数据都在 data/db.sqlite3，备份这个文件即可。',
          },
          {
            q: '可以在公开演示站填自己的 API 密钥吗？',
            a: '演示站说明要求不要填写，而且演示站无法生成摘要。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'RSSBox 适合本来就在用容器、要读多种语言订阅源的人。先换掉默认登录信息，再逐个订阅源决定内容能否发给托管服务。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[RSSBox](https://rssbox.app/) — 项目官网与功能列表',
          '[RSSBox install guide](https://rssbox.app/install/docker/) — 默认账号与 Docker 步骤',
          '[RSSBox translation services](https://rssbox.app/translator/) — 引擎配置',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — 代码、README 与许可',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — 示例部署设置',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — 维护者关于 Ollama 的回复',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — 安全公告',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Feeds Fun Review](/zh/power-local-llm/feeds-fun-review) — 用大模型打标签的新闻阅读器。',
          '[LibreTranslate Review](/zh/power-local-llm/libretranslate-review) — 自托管翻译服务器。',
          '[Immersive Translate Review](/zh/power-local-llm/immersive-translate-review) — 浏览器内翻译。',
          '[本地 AI 应用目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    heroImage: '/images/rssbox-review-hero-ko.webp',
    title: 'RSSBox: 운영 전에 기본 비밀번호부터 바꾸세요',
    seoTitle: 'RSSBox: 운영 전에 기본 비밀번호부터 바꾸세요',
    intro: 'RSSBox(옛 이름 RSS Translator)는 RSS 피드를 번역·필터링·요약하는 셀프 호스팅 도구입니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 사이트, GitHub 저장소, 보안 권고 1건을 바탕으로 합니다. PromptQuorum은 RSSBox를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'RSSBox는 설치 직후 정해진 기본 계정으로 시작합니다. 먼저 바꿀 설정, 로컬 모델로 피드를 번역하는 방법, 기사 본문이 전송되는 곳을 정리했습니다.',
    twitterDescription: 'RSSBox는 설치 직후 정해진 기본 계정으로 시작합니다. 먼저 바꿀 설정, 로컬 모델로 피드를 번역하는 방법, 기사 본문이 전송되는 곳을 정리했습니다.',
    audience: '외국어 피드를 구독하면서 설치 후 무엇을 바꿔야 하는지, 로컬 모델로 쓸 수 있는지 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RSSBox 리뷰',
    targetKeywords: [
      'rssbox 리뷰',
      'rssbox ollama',
      'rssbox 기본 비밀번호',
      '셀프 호스팅 rss 번역',
      'rss translator docker',
      '로컬 모델 rss 번역',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**RSSBox는 직접 운영하는 서버에서 RSS 피드를 번역하고 걸러 줍니다.** **설치 문서에 기본 관리자 계정이 공개되어 있으므로, 다른 사람이 접속할 수 있게 되기 전에 바꿔야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'RSSBox는 클라우드 서비스 없이 피드를 번역할 수 있습니까?',
        answer: '로컬 엔진을 선택하면 가능합니다. Ollama 같은 모델 서버나 직접 호스팅한 LibreTranslate 서버를 말합니다.',
        bullets: [
          'Redis와 함께 Docker Compose로 실행합니다.',
          'GPL 3.0의 무료 오픈 소스입니다.',
          '모델은 포함되어 있지 않습니다.',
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
        label: 'RSSBox를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'RSSBox란?',
        anchor: 'what-is-rssbox',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
        label: '총평',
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
            text: 'RSSBox는 피드를 번역·필터링·요약해 다시 발행하는 셀프 호스팅 웹 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '피드를 추가하고 엔진을 고른 뒤, RSSBox가 만들어 주는 새 주소를 리더에서 구독합니다.',
          },
        ],
        items: [
          '유지보수: 2026.12.11 버전이 2026년 12월 11일에 출시되어 방치 프로젝트 경고 대상이 아닙니다.',
          '출력: RSS·JSON 피드, 태그로 묶은 통합 피드, AI 다이제스트.',
          '엔진: OpenAI 호환 API, DeepL, LibreTranslate.',
          '개발자: GitHub 사용자 versun.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 확인. 번역 품질과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'RSSBox를 설치하기 전에',
        content: '**첫 실행의 기본값부터 확인하십시오.**',
        items: [
          '[설치 문서](https://rssbox.app/en/install/docker/)에 따르면 기본 계정은 admin, 비밀번호는 rssbox입니다. 첫 로그인 직후 변경하십시오.',
          '예시 [compose 파일](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml)은 번역 대상 언어가 중국어 간체입니다. DEFAULT_TARGET_LANGUAGE를 Korean 등으로 바꾸십시오.',
          '최신 버전을 사용하십시오. [중간 등급 보안 권고](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v)는 2026.9.16 이하의 OPML 가져오기에 인증 없이 가능한 서버 측 요청 위조가 있었다고 하며, 2026.10.13에서 수정되었습니다.',
          '문서화된 방법은 Docker이며 데스크톱 설치 파일은 없습니다.',
        ],
        note: '링크는 각 페이지의 설명입니다. PromptQuorum은 취약점을 재현하지 않았습니다.',
      },
      overview: {
        id: 'what-is-rssbox',
        title: 'RSSBox란?',
        content: [
          '**RSSBox는 정보원과 RSS 리더 사이에 놓입니다.** 피드를 가져와 제목이나 전문을 처리한 뒤 새 피드를 발행합니다. 피드마다 엔진을 따로 지정할 수 있습니다.',
          '코드는 [versun/rssbox](https://github.com/versun/rssbox)에 공개되어 있고 [문서가 있는 웹사이트](https://rssbox.app/en/)도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Docker Compose로 설치하며, Railway 원클릭 템플릿도 안내합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 방법': '[rssbox.app](https://rssbox.app/en/)',
          },
          {
            '항목': 'Docker 설치',
            '받는 방법': '[설치 문서](https://rssbox.app/en/install/docker/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub](https://github.com/versun/rssbox)',
          },
          {
            '항목': '라이선스',
            '받는 방법': 'GPL 3.0',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '웹사이트에서 찾지 못함',
          },
        ],
        note: '[릴리스 페이지](https://github.com/versun/rssbox/releases)의 최신 버전은 2026.12.11이며 설치 파일은 첨부되어 있지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모델',
        content: [
          '**아래 목록은 프로젝트 문서를 따른 것입니다.**',
        ],
        items: [
          '제목이나 전문을 번역하며 두 언어를 나란히 표시할 수 있습니다.',
          '피드에 요약만 있으면 기사 전문을 가져옵니다.',
          '키워드나 AI 규칙으로 거르고, 태그가 붙은 피드로 다이제스트를 만듭니다.',
          'Ollama는 OpenAI 엔진으로 사용합니다. 관리자는 API 키에 아무 임시 값이나 넣어도 된다고 [답했습니다](https://github.com/versun/rssbox/issues/90). Docker 안에서 localhost는 컨테이너 자신이므로 컨테이너가 접근할 수 있는 주소를 쓰십시오.',
          'LibreTranslate는 자체 서버를 쓸 수 있습니다. 기본 주소가 공개 libretranslate.com이므로 바꾸십시오.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**기사 본문은 해당 피드에 지정한 엔진으로 전송됩니다.** 내부 네트워크의 모델 서버나 LibreTranslate를 쓰면 밖으로 나가지 않습니다. DeepL이나 호스팅 모델 API는 처리할 내용을 받습니다.',
          '새 글을 가져오려면 발행처에는 계속 접속해야 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '엔진 설정에서 도출한 내용이며, 네트워크 트래픽은 분석하지 않았습니다.',
          },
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
            '앱': '[Feeds Fun](/ko/power-local-llm/feeds-fun-review)',
            '플랫폼': '웹, 셀프 호스팅',
            '가격 / 라이선스': '무료 / BSD-3-Clause',
            '주요 차이': 'LLM으로 글에 태그와 점수 부여',
          },
          {
            '앱': '[Immersive Translate](/ko/power-local-llm/immersive-translate-review)',
            '플랫폼': '브라우저, 모바일, Mac',
            '가격 / 라이선스': '부분 유료 / 비공개',
            '주요 차이': '읽는 웹페이지를 번역',
          },
          {
            '앱': '[LibreTranslate](/ko/power-local-llm/libretranslate-review)',
            '플랫폼': '셀프 호스팅, 웹',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '번역 서버이며 피드 기능 없음',
          },
        ],
        note: '최신 조건은 각 프로젝트에서 확인하십시오. RSSBox와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'RSSBox와 RSS Translator는 무엇이 다릅니까?',
            a: '같은 프로젝트입니다. 문서에 따르면 RSS Translator가 옛 이름입니다.',
          },
          {
            q: '데이터는 어디에 저장됩니까?',
            a: 'FAQ에 따르면 메타데이터는 data/db.sqlite3에 있으며 이 파일을 백업하면 됩니다.',
          },
          {
            q: '공개 데모에 내 API 키를 넣어도 됩니까?',
            a: '데모 안내는 넣지 말라고 요청하며, 데모에서는 요약을 만들 수 없습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '컨테이너를 이미 운영하고 여러 언어의 피드를 읽는 분에게 맞습니다. 먼저 기본 로그인 정보를 바꾼 뒤, 피드별로 본문을 외부 서비스에 보내도 되는지 정하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[RSSBox](https://rssbox.app/en/) — 프로젝트 사이트와 기능 목록',
          '[RSSBox install guide](https://rssbox.app/en/install/docker/) — 기본 계정과 Docker 절차',
          '[RSSBox translation services](https://rssbox.app/en/translator/) — 엔진 설정',
          '[GitHub versun/rssbox](https://github.com/versun/rssbox) — 코드, README, 라이선스',
          '[docker-compose.yml](https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml) — 예시 배포 설정',
          '[GitHub issue 90](https://github.com/versun/rssbox/issues/90) — Ollama 관련 관리자 답변',
          '[GHSA-6g83-8v98-rq5v](https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v) — 보안 권고',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Feeds Fun Review](/ko/power-local-llm/feeds-fun-review) — LLM으로 태그를 다는 뉴스 리더.',
          '[LibreTranslate Review](/ko/power-local-llm/libretranslate-review) — 셀프 호스팅 번역 서버.',
          '[Immersive Translate Review](/ko/power-local-llm/immersive-translate-review) — 브라우저 안 번역.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
