// PasteGuard Review: self-hosted PII and secrets masking proxy
// Slug: pasteguard-review
// Sources (read 2026-12-25, no hands-on testing): pasteguard.com (home, browser-extension, legal, extension privacy policy),
// repository docs (installation, introduction, route/mask mode, detection, configuration, use cases), releases (v0.12.0, 2026-12-17), issue 253.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://pasteguard.com/',
    nugget: {
      angle: 'system and assistant text is not scanned by default',
      fact: 'The documentation says user messages and tool results are scanned by default; system, developer and assistant text is skipped.',
      sourceUrl: 'https://pasteguard.com/docs/configuration/pii-detection',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'PasteGuard Review: What It Does Not Mask by Default',
    seoTitle: 'PasteGuard Review: What It Does Not Mask by Default',
    intro: 'PasteGuard is an open-source privacy proxy by Stefan Gasser, listed on the [project website](https://pasteguard.com). It sits between your browser chat, app or coding agent and the model provider. This review is based on the website, the documentation and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested PasteGuard.',
    metaDescription: 'PasteGuard is a free, self-hosted proxy that masks personal data and secrets before AI calls. See which text it skips by default and what to check.',
    twitterDescription: 'PasteGuard masks names, emails and keys before text reaches an AI provider. By default it skips system and assistant text.',
    audience: 'Developers and teams who send real work text to cloud AI and want to know what a local masking proxy covers and what it leaves untouched.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard review',
    targetKeywords: [
      'pasteguard review',
      'pasteguard',
      'pasteguard docker',
      'mask pii before chatgpt',
      'local pii proxy',
      'pasteguard browser extension',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard is a free, Apache 2.0 proxy that you run yourself to swap names, emails and API keys for placeholders before a request reaches an AI provider.** **Its default settings inspect user messages and tool results only, not system, developer or assistant text.**',
    quickAnswerTop: {
      en: {
        question: 'Does PasteGuard keep all private data away from the AI provider?',
        answer: 'No tool can promise that, and the project does not: detection is automatic, several kinds of text are outside the default scan, and its pages say it does not certify compliance.',
        bullets: [
          'Runs as one Docker image on your own machine or server.',
          'Restores supported placeholders in the reply.',
          'Can send requests that contain personal data to a local model instead.',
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
        label: 'What Is PasteGuard?',
        anchor: 'what-is-pasteguard',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'not-verified',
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
            text: 'PasteGuard is a self-hosted filter that masks personal data and secrets on the way to an AI model and puts the originals back in the answer.',
          },
          {
            type: 'plain-terms',
            text: 'The provider receives labels such as [[PERSON_1]] where a name was detected, and you read the real name.',
          },
        ],
        items: [
          'Latest release: version 0.12.0, dated 17 December 2026.',
          'Price and licence: free under Apache 2.0.',
          'Connections: OpenAI-compatible, Anthropic and Codex CLI endpoints.',
          'Extension: an experimental build for Chrome and Firefox, for ChatGPT, Claude and Gemini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hands-on test: detection quality and speed are not assessed here.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install PasteGuard',
        content: '**Read the default scan scope first: it decides what still leaves your machine unchanged.**',
        items: [
          'Not inspected by default: per the [configuration page](https://pasteguard.com/docs/configuration/pii-detection), system, developer and assistant text is skipped unless you add those roles to `scan_roles`.',
          'Passed through: the same documentation says request bodies for other OpenAI endpoints such as `/embeddings` and `/files` are forwarded unchanged.',
          'Exposure: the server listens on all network interfaces by default, and an enabled dashboard has no login unless you set one. Restrict network access.',
          'Known report: an [open issue](https://github.com/sgasser/pasteguard/issues/253) dated 21 December 2026 says IP addresses next to Chinese, Japanese or Korean text are not detected.',
          'Extension: its source code is not yet published; the documentation says publication is planned after the beta.',
        ],
        note: 'Checked on 25 December 2026. An open issue is a user or maintainer report, not a confirmed result of ours.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'What Is PasteGuard?',
        content: [
          '**PasteGuard is a local-first privacy layer between your tools and an AI model.** You change one base URL in an app or coding agent, or use the browser extension with a PasteGuard server running locally.',
          'Detection combines format and checksum checks for values such as IBANs, cards and email addresses with a GLiNER model that looks for names and locations. The Docker image includes that model and loads it offline by default.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The server is a Docker image for Linux amd64 and arm64; the browser extension is installed separately.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Server',
            'How to get it': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            Option: 'Browser extension',
            'How to get it': '[Chrome and Firefox builds](https://pasteguard.com/browser-extension), marked experimental',
          },
          {
            Option: 'Website',
            'How to get it': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Browser extension privacy policy](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'Running the server needs Docker and a terminal. The first start loads the detection model and can take longer.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**All items below come from the project documentation.**',
        ],
        items: [
          '**Mask mode.** Detected values become placeholders, and supported responses, including streamed ones, are restored.',
          '**Route mode.** Requests with personal data go to a local model through Ollama or an OpenAI-compatible server such as vLLM, llama.cpp or LocalAI. Sensitive Codex requests are blocked in this mode, not rerouted.',
          '**Secrets.** Private keys, common API key formats, tokens and connection strings can be masked, blocked or sent to the local model.',
          '**Allow and deny lists.** You can exempt patterns or force masking of your own terms.',
          '**Trace masking.** OpenTelemetry traces can be masked before they reach a trace store.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project says PasteGuard has no telemetry.** Masked text still goes to the provider you configured, and anything the detector misses goes with it.',
          'By default the log keeps a preview of scanned text after masking for 30 days, in SQLite or Postgres. Client request headers other than the documented exclusions are forwarded unmasked.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements from the project documentation. PromptQuorum has not inspected network traffic or logs.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'What We Could Not Verify',
        items: [
          '**Detection accuracy.** The repository has a benchmark harness, but we found no published accuracy figure and ran none.',
          '**Extension behaviour.** The chat documentation says it needs a local server, while its privacy policy calls the server connection optional; we did not test which applies.',
          '**Compliance.** The documentation states that PasteGuard does not certify GDPR, DORA, HIPAA or other compliance. This page is not legal advice.',
          '**Speed.** Added latency depends on your hardware and message size; we measured nothing.',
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
            App: '[llm-fw](/power-local-llm/llm-fw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'PolyForm Noncommercial 1.0.0',
            'Key difference': 'Screens API traffic for prompt injection as well as leaked secrets',
          },
          {
            App: '[Omit Redact](/power-local-llm/omit-redact-review)',
            Platforms: 'Windows, macOS beta',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Desktop app that redacts files rather than live API calls',
          },
          {
            App: '[OpenMed](/power-local-llm/openmed-review)',
            Platforms: 'Python library, command line',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Healthcare-focused detection of identifiers on your own device',
          },
        ],
        note: 'Compare current licence and platforms on each page; we did not test them against one another.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can PasteGuard protect Claude Code or Codex?',
            a: 'The documentation describes both: Claude Code through ANTHROPIC_BASE_URL and Codex CLI through a dedicated endpoint.',
          },
          {
            q: 'Does it recognise names in languages other than English?',
            a: 'The project says detection is multilingual and needs no language setting. National phone formats without a plus sign need phone_regions.',
          },
          {
            q: 'What if the model changes a placeholder?',
            a: 'Then it cannot be restored. Version 0.12.0 added an optional instruction that asks the model to copy placeholders exactly, which the documentation says cannot rule out changes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PasteGuard suits developers who can run a container and want one place to mask data before cloud AI calls. Set the scan roles and network access to match your case, test it with your own data, and do not treat it as proof of compliance.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pasteguard.com](https://pasteguard.com) — product claims and extension page, read 25 December 2026.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — default scan roles.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — local routing.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — version 0.12.0.',
          '[Legal notice](https://pasteguard.com/legal/) — maker address in Italy.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — CJK IP address report.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[llm-fw Review](/power-local-llm/llm-fw-review) — a local firewall for LLM API traffic.',
          '[Omit Redact Review](/power-local-llm/omit-redact-review) — offline redaction of files.',
          '[LiteLLM Review](/power-local-llm/litellm-review) — a gateway PasteGuard can forward to.',
          '[Ollama Review](/power-local-llm/ollama-review) — a local model runtime for route mode.',
          '[Local LLM Software Directory](/directory) — the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PasteGuard Review: What It Does Not Mask by Default',
      description: 'PasteGuard is a free, self-hosted proxy that masks personal data and secrets before AI calls. See which text it skips by default and what to check.',
      url: 'https://www.promptquorum.com/power-local-llm/pasteguard-review',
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
          name: 'PasteGuard',
        },
        {
          '@type': 'Thing',
          name: 'PII masking',
        },
        {
          '@type': 'Thing',
          name: 'Local AI proxy',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pasteguard-review',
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
          name: 'PasteGuard Review',
          item: 'https://www.promptquorum.com/power-local-llm/pasteguard-review',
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
    title: 'PasteGuard-Rezension: Was standardmäßig offen bleibt',
    seoTitle: 'PasteGuard-Rezension: Was standardmäßig offen bleibt',
    intro: 'PasteGuard ist ein quelloffener Datenschutz-Proxy von Stefan Gasser, vorgestellt auf der [Projektwebsite](https://pasteguard.com). Er sitzt zwischen Browser-Chat, App oder Coding-Agent und dem Modellanbieter. Diese Rezension stützt sich auf Website, Dokumentation und GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat PasteGuard weder installiert noch getestet.',
    metaDescription: 'PasteGuard ist ein kostenloser, selbst betriebener Proxy, der Daten vor KI-Anfragen maskiert. Welcher Text ungeprüft bleibt und was Sie beachten sollten.',
    twitterDescription: 'PasteGuard maskiert Namen, E-Mails und Schlüssel vor der Anfrage an einen KI-Anbieter. System- und Assistententext bleibt standardmäßig außen vor.',
    audience: 'Entwickler und Teams, die echte Arbeitstexte an Cloud-KI senden und wissen wollen, was ein lokaler Maskierungs-Proxy abdeckt und was nicht.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard test',
    targetKeywords: [
      'pasteguard test',
      'pasteguard',
      'pasteguard docker',
      'personendaten vor chatgpt maskieren',
      'lokaler pii proxy',
      'pasteguard browser erweiterung',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard ist ein kostenloser Proxy unter Apache 2.0, den Sie selbst betreiben; er ersetzt Namen, E-Mail-Adressen und API-Schlüssel durch Platzhalter, bevor eine Anfrage einen KI-Anbieter erreicht.** **In der Standardeinstellung prüft er nur Nutzernachrichten und Werkzeugergebnisse, keinen System-, Entwickler- oder Assistententext.**',
    quickAnswerTop: {
      de: {
        question: 'Hält PasteGuard alle privaten Daten vom KI-Anbieter fern?',
        answer: 'Das kann kein Werkzeug zusagen, und das Projekt tut es auch nicht: Die Erkennung läuft automatisch, einige Textarten liegen außerhalb der Standardprüfung, und laut Projekt ist damit keine Konformität bescheinigt.',
        bullets: [
          'Läuft als ein Docker-Image auf Ihrem eigenen Rechner oder Server.',
          'Setzt unterstützte Platzhalter in der Antwort wieder ein.',
          'Kann Anfragen mit personenbezogenen Daten stattdessen an ein lokales Modell schicken.',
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
        label: 'Was ist PasteGuard?',
        anchor: 'what-is-pasteguard',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Software macht',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'not-verified',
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
            text: 'PasteGuard ist ein selbst betriebener Filter, der personenbezogene Daten und Geheimnisse auf dem Weg zum KI-Modell maskiert und die Originale in der Antwort wieder einsetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Wo ein Name erkannt wird, erhält der Anbieter eine Marke wie [[PERSON_1]], und Sie lesen den echten Namen.',
          },
        ],
        items: [
          'Letzte Veröffentlichung: Version 0.12.0 vom 17. Dezember 2026.',
          'Preis und Lizenz: kostenlos unter Apache 2.0.',
          'Anschlüsse: OpenAI-kompatible, Anthropic- und Codex-CLI-Endpunkte.',
          'Erweiterung: experimentelle Version für Chrome und Firefox, für ChatGPT, Claude und Gemini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Kein Praxistest: Erkennungsqualität und Tempo werden hier nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie PasteGuard installieren',
        content: '**Lesen Sie zuerst den Standard-Prüfumfang: Er entscheidet, was Ihren Rechner weiterhin unverändert verlässt.**',
        items: [
          'Standardmäßig ungeprüft: Laut [Konfigurationsseite](https://pasteguard.com/docs/configuration/pii-detection) werden System-, Entwickler- und Assistententext übersprungen, solange Sie diese Rollen nicht in `scan_roles` aufnehmen.',
          'Durchgereicht: Laut derselben Dokumentation werden Anfragen an andere OpenAI-Endpunkte wie `/embeddings` und `/files` unverändert weitergeleitet.',
          'Erreichbarkeit: Der Server lauscht standardmäßig auf allen Netzwerkschnittstellen, und ein aktiviertes Dashboard hat ohne Ihre Einstellung keine Anmeldung. Beschränken Sie den Netzwerkzugriff.',
          'Gemeldetes Problem: Ein [offener Eintrag](https://github.com/sgasser/pasteguard/issues/253) vom 21. Dezember 2026 besagt, dass IP-Adressen neben chinesischem, japanischem oder koreanischem Text nicht erkannt werden.',
          'Erweiterung: Ihr Quellcode ist noch nicht veröffentlicht; laut Dokumentation ist das nach der Betaphase geplant.',
        ],
        note: 'Geprüft am 25. Dezember 2026. Ein offener Eintrag ist eine Meldung, kein von uns bestätigtes Ergebnis.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'Was ist PasteGuard?',
        content: [
          '**PasteGuard ist eine lokal ausgerichtete Datenschutzschicht zwischen Ihren Werkzeugen und einem KI-Modell.** Sie ändern in App oder Coding-Agent eine Basis-URL oder nutzen die Browser-Erweiterung mit einem lokal laufenden PasteGuard-Server.',
          'Die Erkennung verbindet Format- und Prüfziffernprüfungen für Werte wie IBAN, Karten und E-Mail-Adressen mit einem GLiNER-Modell, das Namen und Orte sucht. Das Docker-Image enthält das Modell und lädt es standardmäßig offline.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Der Server ist ein Docker-Image für Linux amd64 und arm64; die Browser-Erweiterung wird separat installiert.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Server',
            'So erhalten Sie es': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            Option: 'Browser-Erweiterung',
            'So erhalten Sie es': '[Versionen für Chrome und Firefox](https://pasteguard.com/browser-extension), als experimentell gekennzeichnet',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            Option: 'Dokumentation',
            'So erhalten Sie es': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[Datenschutzerklärung der Erweiterung](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'Für den Server brauchen Sie Docker und ein Terminal. Der erste Start lädt das Erkennungsmodell und kann länger dauern.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Software macht',
        content: [
          '**Alle folgenden Punkte stammen aus der Projektdokumentation.**',
        ],
        items: [
          '**Maskiermodus.** Erkannte Werte werden zu Platzhaltern; unterstützte Antworten, auch gestreamte, werden zurückübersetzt.',
          '**Routing-Modus.** Anfragen mit personenbezogenen Daten gehen an ein lokales Modell über Ollama oder einen OpenAI-kompatiblen Server wie vLLM, llama.cpp oder LocalAI. Sensible Codex-Anfragen werden in diesem Modus blockiert statt umgeleitet.',
          '**Geheimnisse.** Private Schlüssel, gängige API-Schlüsselformate, Tokens und Verbindungszeichenfolgen lassen sich maskieren, blockieren oder an das lokale Modell senden.',
          '**Ausnahme- und Sperrlisten.** Sie können Muster ausnehmen oder eigene Begriffe immer maskieren.',
          '**Trace-Maskierung.** OpenTelemetry-Traces können maskiert werden, bevor sie in einen Trace-Speicher gelangen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt enthält PasteGuard keine Telemetrie.** Der maskierte Text geht weiterhin an den eingestellten Anbieter, und was die Erkennung übersieht, geht mit.',
          'Standardmäßig speichert das Protokoll 30 Tage lang eine Vorschau des geprüften Textes nach der Maskierung, in SQLite oder Postgres. Kopfzeilen der Client-Anfrage werden bis auf die dokumentierten Ausnahmen unmaskiert weitergegeben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben aus der Projektdokumentation. PromptQuorum hat weder Netzwerkverkehr noch Protokolle untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Erkennungsgenauigkeit.** Das Repository enthält ein Benchmark-Werkzeug, wir haben aber keine veröffentlichte Genauigkeitszahl gefunden und selbst keine ermittelt.',
          '**Verhalten der Erweiterung.** Die Chat-Dokumentation verlangt einen lokalen Server, die Datenschutzerklärung nennt die Serververbindung optional; was gilt, haben wir nicht getestet.',
          '**Konformität.** Laut Dokumentation bescheinigt PasteGuard keine Konformität mit DSGVO, DORA, HIPAA oder anderen Regelwerken. Diese Seite ist keine Rechtsberatung.',
          '**Tempo.** Die zusätzliche Verzögerung hängt von Hardware und Nachrichtenlänge ab; wir haben nichts gemessen.',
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
            App: '[llm-fw](/de/power-local-llm/llm-fw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'PolyForm Noncommercial 1.0.0',
            'Wichtigster Unterschied': 'Prüft API-Verkehr neben Geheimnissen auch auf Prompt Injection',
          },
          {
            App: '[Omit Redact](/de/power-local-llm/omit-redact-review)',
            Plattformen: 'Windows, macOS (Beta)',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Desktop-App, die Dateien schwärzt statt laufende API-Anfragen',
          },
          {
            App: '[OpenMed](/de/power-local-llm/openmed-review)',
            Plattformen: 'Python-Bibliothek, Kommandozeile',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Auf das Gesundheitswesen ausgerichtete Erkennung auf dem eigenen Gerät',
          },
        ],
        note: 'Vergleichen Sie Lizenz und Plattformen auf den jeweiligen Seiten; wir haben die Werkzeuge nicht gegeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann PasteGuard Claude Code oder Codex absichern?',
            a: 'Die Dokumentation beschreibt beides: Claude Code über ANTHROPIC_BASE_URL und die Codex CLI über einen eigenen Endpunkt.',
          },
          {
            q: 'Erkennt es Namen auch in deutschen Texten?',
            a: 'Laut Projekt ist die Erkennung mehrsprachig und braucht keine Spracheinstellung. Nationale Telefonformate ohne Pluszeichen benötigen phone_regions.',
          },
          {
            q: 'Was passiert, wenn das Modell einen Platzhalter verändert?',
            a: 'Dann lässt er sich nicht zurücksetzen. Version 0.12.0 brachte eine optionale Anweisung an das Modell, Platzhalter exakt zu kopieren; Änderungen schließt sie laut Dokumentation nicht aus.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'PasteGuard passt zu Entwicklern, die einen Container betreiben können und Daten vor Cloud-KI-Anfragen an einer Stelle maskieren wollen. Stellen Sie Prüfrollen und Netzwerkzugriff passend ein, testen Sie mit eigenen Daten und werten Sie es nicht als Konformitätsnachweis.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[pasteguard.com](https://pasteguard.com) — Produktangaben und Erweiterungsseite, gelesen am 25. Dezember 2026.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — Standard-Prüfrollen.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — lokales Routing.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — Version 0.12.0.',
          '[Legal notice](https://pasteguard.com/legal/) — Anschrift des Entwicklers in Italien.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — Meldung zu IP-Adressen in CJK-Text.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[llm-fw im Überblick](/de/power-local-llm/llm-fw-review) — eine lokale Firewall für LLM-API-Verkehr.',
          '[Omit Redact im Überblick](/de/power-local-llm/omit-redact-review) — Dateien offline schwärzen.',
          '[LiteLLM im Überblick](/de/power-local-llm/litellm-review) — ein Gateway, an das PasteGuard weiterleiten kann.',
          '[Ollama im Überblick](/de/power-local-llm/ollama-review) — eine lokale Modell-Laufzeit für den Routing-Modus.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge.',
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
    title: 'PasteGuard : ce qu’il ne masque pas avec ses réglages',
    seoTitle: 'PasteGuard : ce qu’il ne masque pas avec ses réglages',
    intro: 'PasteGuard est un proxy de confidentialité open source de Stefan Gasser, présenté sur le [site du projet](https://pasteguard.com). Il se place entre votre chat dans le navigateur, votre application ou votre agent de code et le fournisseur du modèle. Cet article s’appuie sur le site, la documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé PasteGuard.',
    metaDescription: 'PasteGuard est un proxy gratuit et auto-hébergé qui masque les données avant les appels IA. Voyez quels textes il ignore par défaut et quoi vérifier.',
    twitterDescription: 'PasteGuard masque noms, e-mails et clés avant l’envoi à un fournisseur d’IA. Par défaut, il ignore les textes système et assistant.',
    audience: 'Développeurs et équipes qui envoient de vrais textes de travail à une IA en ligne et veulent savoir ce qu’un proxy de masquage local couvre ou non.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard avis',
    targetKeywords: [
      'pasteguard avis',
      'pasteguard',
      'pasteguard docker',
      'masquer les données avant chatgpt',
      'proxy pii local',
      'extension pasteguard',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard est un proxy gratuit sous Apache 2.0 que vous exécutez vous-même pour remplacer noms, adresses e-mail et clés API par des marqueurs avant qu’une requête n’atteigne un fournisseur d’IA.** **Par défaut, il n’inspecte que les messages de l’utilisateur et les résultats d’outils, pas les textes système, développeur ou assistant.**',
    quickAnswerTop: {
      fr: {
        question: 'PasteGuard empêche-t-il toutes les données privées d’atteindre le fournisseur ?',
        answer: 'Aucun outil ne peut le promettre, et le projet ne le fait pas : la détection est automatique, plusieurs types de texte sont hors de l’analyse par défaut et le projet précise qu’il ne certifie aucune conformité.',
        bullets: [
          'Fonctionne comme une image Docker sur votre machine ou votre serveur.',
          'Rétablit dans la réponse les marqueurs pris en charge.',
          'Peut envoyer à un modèle local les requêtes contenant des données personnelles.',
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
        label: 'Avant l’installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que PasteGuard ?',
        anchor: 'what-is-pasteguard',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait le logiciel',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'not-verified',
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
            text: 'PasteGuard est un filtre auto-hébergé qui masque données personnelles et secrets avant le modèle d’IA et remet les originaux dans la réponse.',
          },
          {
            type: 'plain-terms',
            text: 'Là où un nom est détecté, le fournisseur reçoit une étiquette comme [[PERSON_1]] et vous lisez le vrai nom.',
          },
        ],
        items: [
          'Dernière version : 0.12.0, datée du 17 décembre 2026.',
          'Prix et licence : gratuit sous Apache 2.0.',
          'Connexions : points d’accès compatibles OpenAI, Anthropic et Codex CLI.',
          'Extension : version expérimentale pour Chrome et Firefox, pour ChatGPT, Claude et Gemini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucun essai pratique : la qualité de détection et la vitesse ne sont pas évaluées ici.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer PasteGuard',
        content: '**Lisez d’abord le périmètre d’analyse par défaut : il détermine ce qui quitte encore votre machine sans changement.**',
        items: [
          'Non inspecté par défaut : selon la [page de configuration](https://pasteguard.com/docs/configuration/pii-detection), les textes système, développeur et assistant sont ignorés tant que vous n’ajoutez pas ces rôles à `scan_roles`.',
          'Transmis tel quel : la même documentation indique que les requêtes vers d’autres points d’accès OpenAI, comme `/embeddings` et `/files`, passent sans modification.',
          'Exposition : le serveur écoute par défaut sur toutes les interfaces réseau et un tableau de bord activé n’a pas d’identification sans réglage de votre part. Limitez l’accès réseau.',
          'Problème signalé : un [ticket ouvert](https://github.com/sgasser/pasteguard/issues/253) du 21 décembre 2026 indique que les adresses IP accolées à du chinois, du japonais ou du coréen ne sont pas détectées.',
          'Extension : son code source n’est pas encore publié ; la documentation annonce sa publication après la bêta.',
        ],
        note: 'Vérifié le 25 décembre 2026. Un ticket ouvert est un signalement, pas un résultat confirmé par nous.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'Qu’est-ce que PasteGuard ?',
        content: [
          '**PasteGuard est une couche de confidentialité locale entre vos outils et un modèle d’IA.** Vous changez une URL de base dans une application ou un agent de code, ou utilisez l’extension avec un serveur PasteGuard local.',
          'La détection combine des contrôles de format et de somme de contrôle (IBAN, cartes, adresses e-mail) avec un modèle GLiNER qui repère noms et lieux. L’image Docker contient ce modèle et le charge hors ligne par défaut.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Le serveur est une image Docker pour Linux amd64 et arm64 ; l’extension s’installe à part.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Serveur',
            'Comment l’obtenir': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            Option: 'Extension de navigateur',
            'Comment l’obtenir': '[Versions Chrome et Firefox](https://pasteguard.com/browser-extension), signalées comme expérimentales',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Politique de confidentialité de l’extension](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'Le serveur demande Docker et un terminal. Le premier démarrage charge le modèle de détection et peut être plus long.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait le logiciel',
        content: [
          '**Tous les points suivants proviennent de la documentation du projet.**',
        ],
        items: [
          '**Mode masquage.** Les valeurs détectées deviennent des marqueurs ; les réponses prises en charge, y compris en flux, sont restaurées.',
          '**Mode routage.** Les requêtes contenant des données personnelles vont vers un modèle local via Ollama ou un serveur compatible OpenAI (vLLM, llama.cpp, LocalAI). Dans ce mode, les requêtes Codex sensibles sont bloquées et non redirigées.',
          '**Secrets.** Clés privées, formats courants de clés API, jetons et chaînes de connexion peuvent être masqués, bloqués ou envoyés au modèle local.',
          '**Listes d’exception et de blocage.** Vous pouvez exclure des motifs ou imposer le masquage de vos propres termes.',
          '**Masquage des traces.** Les traces OpenTelemetry peuvent être masquées avant d’atteindre leur stockage.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, PasteGuard n’a pas de télémétrie.** Le texte masqué part toujours chez le fournisseur configuré, et ce que la détection manque part avec lui.',
          'Par défaut, le journal conserve 30 jours un aperçu du texte analysé après masquage, dans SQLite ou Postgres. Les en-têtes de la requête cliente, hors exclusions documentées, sont transmis sans masquage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit d’affirmations de la documentation. PromptQuorum n’a inspecté ni le trafic réseau ni les journaux.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision de la détection.** Le dépôt contient un banc de test, mais nous n’avons trouvé aucun chiffre de précision publié et n’en avons mesuré aucun.',
          '**Comportement de l’extension.** La documentation du chat exige un serveur local, alors que sa politique de confidentialité qualifie la connexion au serveur de facultative ; nous n’avons pas vérifié lequel s’applique.',
          '**Conformité.** La documentation précise que PasteGuard ne certifie pas la conformité au RGPD, à DORA, à HIPAA ou à un autre cadre. Cette page n’est pas un conseil juridique.',
          '**Vitesse.** La latence ajoutée dépend du matériel et de la taille des messages ; nous n’avons rien mesuré.',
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
          'Principale différence',
        ],
        rows: [
          {
            Application: '[llm-fw](/fr/power-local-llm/llm-fw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'PolyForm Noncommercial 1.0.0',
            'Principale différence': 'Contrôle aussi l’injection de prompt dans le trafic API, pas seulement les secrets',
          },
          {
            Application: '[Omit Redact](/fr/power-local-llm/omit-redact-review)',
            Plateformes: 'Windows, macOS (bêta)',
            'Prix / licence': 'Freemium / propriétaire',
            'Principale différence': 'Application de bureau qui caviarde des fichiers plutôt que des appels API',
          },
          {
            Application: '[OpenMed](/fr/power-local-llm/openmed-review)',
            Plateformes: 'Bibliothèque Python, ligne de commande',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Principale différence': 'Détection orientée santé sur votre propre appareil',
          },
        ],
        note: 'Comparez licence et plateformes sur chaque page ; nous n’avons pas testé ces outils entre eux.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'PasteGuard peut-il protéger Claude Code ou Codex ?',
            a: 'La documentation décrit les deux : Claude Code via ANTHROPIC_BASE_URL et Codex CLI via un point d’accès dédié.',
          },
          {
            q: 'Reconnaît-il les noms dans un texte français ?',
            a: 'Le projet indique que la détection est multilingue et ne demande aucun réglage de langue. Les numéros nationaux sans signe plus nécessitent phone_regions.',
          },
          {
            q: 'Que se passe-t-il si le modèle modifie un marqueur ?',
            a: 'Il ne peut alors pas être restauré. La version 0.12.0 a ajouté une instruction optionnelle demandant de recopier les marqueurs à l’identique ; selon la documentation, elle n’exclut pas les modifications.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PasteGuard convient aux développeurs capables d’exploiter un conteneur et souhaitant masquer les données à un seul endroit avant les appels à une IA en ligne. Réglez les rôles analysés et l’accès réseau, testez avec vos propres données et n’y voyez pas une preuve de conformité.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pasteguard.com](https://pasteguard.com) — présentation et page de l’extension, lues le 25 décembre 2026.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — rôles analysés par défaut.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — routage local.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — version 0.12.0.',
          '[Legal notice](https://pasteguard.com/legal/) — adresse de l’auteur en Italie.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — signalement sur les adresses IP en texte CJK.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[llm-fw en détail](/fr/power-local-llm/llm-fw-review) — un pare-feu local pour le trafic des API de LLM.',
          '[Omit Redact en détail](/fr/power-local-llm/omit-redact-review) — caviardage de fichiers hors ligne.',
          '[LiteLLM en détail](/fr/power-local-llm/litellm-review) — une passerelle vers laquelle PasteGuard peut transmettre.',
          '[Ollama en détail](/fr/power-local-llm/ollama-review) — un environnement de modèles locaux pour le mode routage.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale.',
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
    title: 'PasteGuard: qué no enmascara con los ajustes iniciales',
    seoTitle: 'PasteGuard: qué no enmascara con los ajustes iniciales',
    intro: 'PasteGuard es un proxy de privacidad de código abierto de Stefan Gasser, presentado en la [web del proyecto](https://pasteguard.com). Se sitúa entre tu chat del navegador, tu aplicación o tu agente de programación y el proveedor del modelo. Esta reseña se basa en la web, la documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PasteGuard.',
    metaDescription: 'PasteGuard es un proxy gratuito y autoalojado que enmascara datos antes de llamar a una IA. Mira qué texto omite por defecto y qué debes revisar.',
    twitterDescription: 'PasteGuard oculta nombres, correos y claves antes de enviarlos a un proveedor de IA. Por defecto omite el texto de sistema y del asistente.',
    audience: 'Desarrolladores y equipos que envían texto real de trabajo a una IA en la nube y quieren saber qué cubre un proxy local de enmascaramiento y qué no.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard opiniones',
    targetKeywords: [
      'pasteguard opiniones',
      'pasteguard',
      'pasteguard docker',
      'ocultar datos antes de chatgpt',
      'proxy pii local',
      'extensión pasteguard',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard es un proxy gratuito con licencia Apache 2.0 que ejecutas tú para cambiar nombres, correos y claves de API por marcadores antes de que la petición llegue a un proveedor de IA.** **Con los ajustes iniciales solo revisa los mensajes del usuario y los resultados de herramientas, no el texto de sistema, de desarrollador ni del asistente.**',
    quickAnswerTop: {
      es: {
        question: '¿PasteGuard impide que todos los datos privados lleguen al proveedor?',
        answer: 'Ninguna herramienta puede prometerlo y el proyecto no lo hace: la detección es automática, varios tipos de texto quedan fuera de la revisión inicial y el proyecto aclara que no certifica cumplimiento normativo.',
        bullets: [
          'Funciona como una imagen Docker en tu equipo o servidor.',
          'Restaura en la respuesta los marcadores compatibles.',
          'Puede desviar a un modelo local las peticiones con datos personales.',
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
        label: '¿Qué es PasteGuard?',
        anchor: 'what-is-pasteguard',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'not-verified',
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
            text: 'PasteGuard es un filtro autoalojado que enmascara datos personales y secretos antes de que lleguen al modelo de IA y repone los originales en la respuesta.',
          },
          {
            type: 'plain-terms',
            text: 'Donde se detecta un nombre, el proveedor recibe una etiqueta como [[PERSON_1]] y tú lees el nombre real.',
          },
        ],
        items: [
          'Última versión: 0.12.0, del 17 de diciembre de 2026.',
          'Precio y licencia: gratis bajo Apache 2.0.',
          'Conexiones: puntos de acceso compatibles con OpenAI, Anthropic y Codex CLI.',
          'Extensión: versión experimental para Chrome y Firefox, para ChatGPT, Claude y Gemini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sin prueba práctica: aquí no se evalúan la calidad de detección ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar PasteGuard',
        content: '**Lee primero el alcance de la revisión inicial: decide qué sigue saliendo de tu equipo sin cambios.**',
        items: [
          'No revisado por defecto: según la [página de configuración](https://pasteguard.com/docs/configuration/pii-detection), el texto de sistema, desarrollador y asistente se omite salvo que añadas esos roles a `scan_roles`.',
          'Se reenvía tal cual: la misma documentación dice que las peticiones a otros puntos de OpenAI como `/embeddings` y `/files` pasan sin cambios.',
          'Exposición: el servidor escucha por defecto en todas las interfaces de red y un panel activado no pide acceso si no lo configuras. Restringe la red.',
          'Problema notificado: una [incidencia abierta](https://github.com/sgasser/pasteguard/issues/253) del 21 de diciembre de 2026 indica que no se detectan direcciones IP pegadas a texto chino, japonés o coreano.',
          'Extensión: su código fuente aún no está publicado; la documentación dice que se prevé tras la beta.',
        ],
        note: 'Comprobado el 25 de diciembre de 2026. Una incidencia abierta es un aviso, no un resultado confirmado por nosotros.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: '¿Qué es PasteGuard?',
        content: [
          '**PasteGuard es una capa de privacidad local entre tus herramientas y un modelo de IA.** Cambias una URL base en una aplicación o agente, o usas la extensión con un servidor PasteGuard en local.',
          'La detección combina comprobaciones de formato y dígitos de control (IBAN, tarjetas, correos) con un modelo GLiNER que busca nombres y lugares. La imagen Docker incluye ese modelo y lo carga sin conexión por defecto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**El servidor es una imagen Docker para Linux amd64 y arm64; la extensión se instala aparte.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Servidor',
            'Cómo conseguirlo': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            Opción: 'Extensión del navegador',
            'Cómo conseguirlo': '[Versiones para Chrome y Firefox](https://pasteguard.com/browser-extension), marcadas como experimentales',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            Opción: 'Documentación',
            'Cómo conseguirlo': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            Opción: 'Privacidad',
            'Cómo conseguirlo': '[Política de privacidad de la extensión](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'El servidor requiere Docker y una terminal. El primer arranque carga el modelo de detección y puede tardar más.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Todo lo siguiente procede de la documentación del proyecto.**',
        ],
        items: [
          '**Modo de enmascarado.** Los valores detectados se convierten en marcadores y las respuestas compatibles, también en streaming, se restauran.',
          '**Modo de enrutado.** Las peticiones con datos personales van a un modelo local mediante Ollama o un servidor compatible con OpenAI (vLLM, llama.cpp, LocalAI). En este modo las peticiones sensibles de Codex se bloquean, no se desvían.',
          '**Secretos.** Claves privadas, formatos habituales de claves de API, tokens y cadenas de conexión pueden enmascararse, bloquearse o enviarse al modelo local.',
          '**Listas de excepción y bloqueo.** Puedes excluir patrones u obligar a ocultar tus propios términos.',
          '**Enmascarado de trazas.** Las trazas de OpenTelemetry pueden enmascararse antes de almacenarse.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, PasteGuard no tiene telemetría.** El texto enmascarado sigue yendo al proveedor configurado, y lo que la detección no vea viaja con él.',
          'Por defecto el registro guarda 30 días una vista del texto revisado ya enmascarado, en SQLite o Postgres. Las cabeceras de la petición, salvo las exclusiones documentadas, se reenvían sin enmascarar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones de la documentación. PromptQuorum no ha inspeccionado el tráfico de red ni los registros.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión de la detección.** El repositorio incluye un banco de pruebas, pero no hallamos ninguna cifra de precisión publicada ni medimos ninguna.',
          '**Comportamiento de la extensión.** La documentación del chat exige un servidor local, mientras que su política de privacidad llama opcional a esa conexión; no comprobamos cuál se aplica.',
          '**Cumplimiento.** La documentación indica que PasteGuard no certifica el cumplimiento del RGPD, DORA, HIPAA ni otros marcos. Esta página no es asesoramiento legal.',
          '**Velocidad.** La latencia añadida depende del hardware y del tamaño del mensaje; no medimos nada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Aplicación: '[llm-fw](/es/power-local-llm/llm-fw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'PolyForm Noncommercial 1.0.0',
            'Diferencia principal': 'También revisa la inyección de prompts en el tráfico de API, no solo secretos',
          },
          {
            Aplicación: '[Omit Redact](/es/power-local-llm/omit-redact-review)',
            Plataformas: 'Windows, macOS (beta)',
            'Precio / licencia': 'Freemium / propietario',
            'Diferencia principal': 'Aplicación de escritorio que tacha datos en archivos, no en llamadas de API',
          },
          {
            Aplicación: '[OpenMed](/es/power-local-llm/openmed-review)',
            Plataformas: 'Biblioteca de Python, línea de comandos',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Detección orientada al ámbito sanitario en tu propio dispositivo',
          },
        ],
        note: 'Compara licencia y plataformas en cada página; no probamos estas herramientas entre sí.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede PasteGuard proteger Claude Code o Codex?',
            a: 'La documentación describe ambos: Claude Code mediante ANTHROPIC_BASE_URL y Codex CLI mediante un punto de acceso propio.',
          },
          {
            q: '¿Reconoce nombres en texto en español?',
            a: 'El proyecto indica que la detección es multilingüe y no requiere elegir idioma. Los teléfonos nacionales sin signo más necesitan phone_regions.',
          },
          {
            q: '¿Qué ocurre si el modelo cambia un marcador?',
            a: 'Entonces no se puede restaurar. La versión 0.12.0 añadió una instrucción opcional para que el modelo copie los marcadores tal cual; según la documentación, no descarta cambios.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'PasteGuard encaja con desarrolladores que puedan mantener un contenedor y quieran enmascarar datos en un solo punto antes de usar IA en la nube. Ajusta los roles revisados y el acceso de red, pruébalo con tus datos y no lo tomes como prueba de cumplimiento.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[pasteguard.com](https://pasteguard.com) — descripción y página de la extensión, leídas el 25 de diciembre de 2026.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — roles revisados por defecto.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — enrutado local.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — versión 0.12.0.',
          '[Legal notice](https://pasteguard.com/legal/) — dirección del autor en Italia.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — aviso sobre direcciones IP en texto CJK.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de llm-fw](/es/power-local-llm/llm-fw-review) — un cortafuegos local para el tráfico de API de LLM.',
          '[Reseña de Omit Redact](/es/power-local-llm/omit-redact-review) — tachado de archivos sin conexión.',
          '[Reseña de LiteLLM](/es/power-local-llm/litellm-review) — una pasarela a la que PasteGuard puede reenviar.',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review) — un entorno de modelos locales para el enrutado.',
          '[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local.',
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
    title: 'PasteGuard: o que ele não mascara na configuração padrão',
    seoTitle: 'PasteGuard: o que ele não mascara na configuração padrão',
    intro: 'O PasteGuard é um proxy de privacidade de código aberto de Stefan Gasser, apresentado no [site do projeto](https://pasteguard.com). Ele fica entre o chat no navegador, o aplicativo ou o agente de código e o provedor do modelo. Esta análise se baseia no site, na documentação e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o PasteGuard.',
    metaDescription: 'PasteGuard é um proxy gratuito e auto-hospedado que mascara dados antes de chamadas de IA. Veja que texto ele ignora por padrão e o que conferir.',
    twitterDescription: 'O PasteGuard mascara nomes, e-mails e chaves antes do envio a um provedor de IA. Por padrão, ignora texto de sistema e do assistente.',
    audience: 'Desenvolvedores e equipes que enviam texto real de trabalho para IA na nuvem e querem saber o que um proxy local de mascaramento cobre ou não.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard análise',
    targetKeywords: [
      'pasteguard análise',
      'pasteguard',
      'pasteguard docker',
      'mascarar dados antes do chatgpt',
      'proxy pii local',
      'extensão pasteguard',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O PasteGuard é um proxy gratuito sob Apache 2.0 que você mesmo executa para trocar nomes, e-mails e chaves de API por marcadores antes que a solicitação chegue a um provedor de IA.** **Na configuração padrão, ele examina só as mensagens do usuário e os resultados de ferramentas, não o texto de sistema, de desenvolvedor ou do assistente.**',
    quickAnswerTop: {
      pt: {
        question: 'O PasteGuard impede que todos os dados privados cheguem ao provedor?',
        answer: 'Nenhuma ferramenta pode prometer isso, e o projeto não promete: a detecção é automática, vários tipos de texto ficam fora da verificação padrão e o projeto informa que não certifica conformidade.',
        bullets: [
          'Roda como uma imagem Docker no seu computador ou servidor.',
          'Restaura na resposta os marcadores compatíveis.',
          'Pode enviar a um modelo local as solicitações com dados pessoais.',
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
        label: 'O que é o PasteGuard?',
        anchor: 'what-is-pasteguard',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'not-verified',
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
            text: 'O PasteGuard é um filtro auto-hospedado que mascara dados pessoais e segredos no caminho até o modelo de IA e repõe os originais na resposta.',
          },
          {
            type: 'plain-terms',
            text: 'Onde um nome é detectado, o provedor recebe um rótulo como [[PERSON_1]] e você lê o nome real.',
          },
        ],
        items: [
          'Último lançamento: versão 0.12.0, de 17 de dezembro de 2026.',
          'Preço e licença: gratuito sob Apache 2.0.',
          'Conexões: endpoints compatíveis com OpenAI, Anthropic e Codex CLI.',
          'Extensão: versão experimental para Chrome e Firefox, para ChatGPT, Claude e Gemini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Sem teste prático: a qualidade da detecção e a velocidade não são avaliadas aqui.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o PasteGuard',
        content: '**Leia primeiro o alcance da verificação padrão: ele define o que ainda sai do seu computador sem alteração.**',
        items: [
          'Não examinado por padrão: segundo a [página de configuração](https://pasteguard.com/docs/configuration/pii-detection), textos de sistema, desenvolvedor e assistente são ignorados, a menos que você inclua esses papéis em `scan_roles`.',
          'Repassado: a mesma documentação diz que solicitações a outros endpoints da OpenAI, como `/embeddings` e `/files`, seguem sem alteração.',
          'Exposição: o servidor escuta por padrão em todas as interfaces de rede, e um painel ativado não pede login se você não configurar. Restrinja o acesso à rede.',
          'Problema relatado: uma [issue aberta](https://github.com/sgasser/pasteguard/issues/253) de 21 de dezembro de 2026 diz que endereços IP colados a texto chinês, japonês ou coreano não são detectados.',
          'Extensão: o código-fonte ainda não foi publicado; a documentação diz que isso está planejado para depois da beta.',
        ],
        note: 'Verificado em 25 de dezembro de 2026. Uma issue aberta é um relato, não um resultado confirmado por nós.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'O que é o PasteGuard?',
        content: [
          '**O PasteGuard é uma camada de privacidade local entre suas ferramentas e um modelo de IA.** Você muda uma URL base no aplicativo ou agente, ou usa a extensão com um servidor PasteGuard local.',
          'A detecção combina verificações de formato e dígito (IBAN, cartões, e-mails) com um modelo GLiNER que procura nomes e lugares. A imagem Docker traz esse modelo e o carrega offline por padrão.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O servidor é uma imagem Docker para Linux amd64 e arm64; a extensão é instalada à parte.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Servidor',
            'Como obter': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            Opção: 'Extensão do navegador',
            'Como obter': '[Versões para Chrome e Firefox](https://pasteguard.com/browser-extension), marcadas como experimentais',
          },
          {
            Opção: 'Site',
            'Como obter': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            Opção: 'Documentação',
            'Como obter': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': '[Política de privacidade da extensão](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'O servidor exige Docker e um terminal. A primeira inicialização carrega o modelo de detecção e pode demorar mais.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Todos os itens abaixo vêm da documentação do projeto.**',
        ],
        items: [
          '**Modo de mascaramento.** Os valores detectados viram marcadores e as respostas compatíveis, inclusive em streaming, são restauradas.',
          '**Modo de roteamento.** Solicitações com dados pessoais vão para um modelo local via Ollama ou um servidor compatível com OpenAI (vLLM, llama.cpp, LocalAI). Nesse modo, solicitações sensíveis do Codex são bloqueadas, não redirecionadas.',
          '**Segredos.** Chaves privadas, formatos comuns de chave de API, tokens e strings de conexão podem ser mascarados, bloqueados ou enviados ao modelo local.',
          '**Listas de exceção e bloqueio.** Você pode isentar padrões ou forçar o mascaramento dos seus termos.',
          '**Mascaramento de traces.** Traces do OpenTelemetry podem ser mascarados antes de chegar ao armazenamento.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, o PasteGuard não tem telemetria.** O texto mascarado continua indo ao provedor configurado, e o que a detecção não pegar vai junto.',
          'Por padrão, o log guarda por 30 dias uma prévia do texto verificado já mascarado, em SQLite ou Postgres. Cabeçalhos da solicitação, fora as exclusões documentadas, são repassados sem máscara.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações da documentação do projeto. A PromptQuorum não inspecionou o tráfego de rede nem os logs.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão da detecção.** O repositório tem uma ferramenta de benchmark, mas não encontramos número de precisão publicado nem medimos nenhum.',
          '**Comportamento da extensão.** A documentação do chat exige um servidor local, enquanto a política de privacidade chama essa conexão de opcional; não testamos qual vale.',
          '**Conformidade.** A documentação afirma que o PasteGuard não certifica conformidade com GDPR, DORA, HIPAA ou outros marcos. Esta página não é aconselhamento jurídico.',
          '**Velocidade.** A latência extra depende do hardware e do tamanho da mensagem; não medimos nada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[llm-fw](/pt/power-local-llm/llm-fw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'PolyForm Noncommercial 1.0.0',
            'Principal diferença': 'Também verifica injeção de prompt no tráfego de API, além de segredos',
          },
          {
            Aplicativo: '[Omit Redact](/pt/power-local-llm/omit-redact-review)',
            Plataformas: 'Windows, macOS (beta)',
            'Preço / licença': 'Freemium / proprietário',
            'Principal diferença': 'Aplicativo de desktop que oculta dados em arquivos, não em chamadas de API',
          },
          {
            Aplicativo: '[OpenMed](/pt/power-local-llm/openmed-review)',
            Plataformas: 'Biblioteca Python, linha de comando',
            'Preço / licença': 'Gratuito / Apache-2.0',
            'Principal diferença': 'Detecção voltada à saúde no seu próprio dispositivo',
          },
        ],
        note: 'Compare licença e plataformas em cada página; não testamos essas ferramentas entre si.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O PasteGuard protege o Claude Code ou o Codex?',
            a: 'A documentação descreve os dois: Claude Code por ANTHROPIC_BASE_URL e Codex CLI por um endpoint próprio.',
          },
          {
            q: 'Ele reconhece nomes em texto em português?',
            a: 'O projeto diz que a detecção é multilíngue e não exige escolher idioma. Telefones nacionais sem sinal de mais precisam de phone_regions.',
          },
          {
            q: 'E se o modelo alterar um marcador?',
            a: 'Aí não é possível restaurar. A versão 0.12.0 adicionou uma instrução opcional para o modelo copiar os marcadores exatamente; segundo a documentação, isso não elimina alterações.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O PasteGuard serve a desenvolvedores que consigam manter um contêiner e queiram mascarar dados em um só ponto antes de usar IA na nuvem. Ajuste os papéis verificados e o acesso à rede, teste com seus dados e não o trate como prova de conformidade.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[pasteguard.com](https://pasteguard.com) — descrição e página da extensão, lidas em 25 de dezembro de 2026.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — papéis verificados por padrão.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — roteamento local.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — versão 0.12.0.',
          '[Legal notice](https://pasteguard.com/legal/) — endereço do autor na Itália.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — relato sobre endereços IP em texto CJK.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do llm-fw](/pt/power-local-llm/llm-fw-review) — um firewall local para tráfego de API de LLM.',
          '[Análise do Omit Redact](/pt/power-local-llm/omit-redact-review) — ocultação de dados em arquivos, offline.',
          '[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — um gateway para o qual o PasteGuard pode encaminhar.',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review) — ambiente de modelos locais para o roteamento.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local.',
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
    title: 'PasteGuard：初期設定でマスクされない範囲',
    seoTitle: 'PasteGuard：初期設定でマスクされない範囲',
    intro: 'PasteGuardはStefan Gasser氏によるオープンソースのプライバシー保護プロキシで、[公式サイト](https://pasteguard.com)で公開されています。ブラウザーのチャット、アプリ、コーディングエージェントとモデル事業者の間に置きます。本記事は公式サイト、ドキュメント、GitHubリポジトリを2026年12月25日に確認してまとめました。PromptQuorumはPasteGuardをインストール・テストしていません。',
    metaDescription: 'PasteGuardはAIへの送信前に個人情報や秘密鍵を伏せる、無料のセルフホスト型プロキシです。初期設定で検査されない範囲と導入前の注意点を解説します。',
    twitterDescription: 'PasteGuardはAI事業者へ送る前に氏名やメール、鍵を伏せます。初期設定ではシステム文とアシスタント文は対象外です。',
    audience: '実際の業務テキストをクラウドAIに送る開発者やチームで、ローカルのマスキング用プロキシが何を守り、何を守らないかを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard レビュー',
    targetKeywords: [
      'pasteguard レビュー',
      'pasteguard',
      'pasteguard docker',
      'chatgpt 個人情報 マスキング',
      'ローカル pii プロキシ',
      'pasteguard 拡張機能',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuardは、自分で動かすApache 2.0の無料プロキシで、AI事業者にリクエストが届く前に氏名・メールアドレス・APIキーを仮の記号に置き換えます。** **初期設定で検査するのはユーザーのメッセージとツールの結果だけで、システム・開発者・アシスタントの文章は対象外です。**',
    quickAnswerTop: {
      ja: {
        question: 'PasteGuardを使えば個人情報はAI事業者に一切渡りませんか。',
        answer: 'そのような保証はどのツールにもできず、プロジェクトもしていません。検出は自動で、初期設定の検査対象外の文章があり、規制への適合を証明するものではないと説明されています。',
        bullets: [
          '自分のPCやサーバーで1つのDockerイメージとして動きます。',
          '対応する仮の記号は応答内で元に戻します。',
          '個人情報を含むリクエストをローカルモデルに回すこともできます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'PasteGuardとは',
        anchor: 'what-is-pasteguard',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
        anchor: 'not-verified',
      },
      {
        label: '競合と代替候補',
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
            text: 'PasteGuardは、AIモデルへ送る途中で個人情報と秘密情報を伏せ、回答では元の値に戻すセルフホスト型のフィルターです。',
          },
          {
            type: 'plain-terms',
            text: '名前が検出された箇所は事業者には[[PERSON_1]]のような記号で届き、利用者には本来の名前が表示されます。',
          },
        ],
        items: [
          '最新リリースは2026年12月17日のバージョン0.12.0です。',
          '価格とライセンス：Apache 2.0で無料です。',
          '接続先：OpenAI互換、Anthropic、Codex CLI向けのエンドポイントがあります。',
          '拡張機能：ChatGPT、Claude、Gemini向けのChrome・Firefox用の実験版です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '実機テストは行っていないため、検出精度と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PasteGuardをインストールする前に',
        content: '**まず初期設定の検査範囲を確認してください。何がそのまま外部に送られるかが決まります。**',
        items: [
          '初期設定で検査されないもの：[設定ページ](https://pasteguard.com/docs/configuration/pii-detection)によると、`scan_roles`に追加しない限り、システム・開発者・アシスタントの文章は対象外です。',
          'そのまま転送されるもの：同ドキュメントによると、`/embeddings`や`/files`など他のOpenAIエンドポイントへのリクエストは変更されません。',
          '公開範囲：サーバーは初期設定ですべてのネットワークインターフェースで待ち受け、有効化したダッシュボードは設定しない限り認証がありません。アクセスを制限してください。',
          '報告されている不具合：2026年12月21日付の[未解決の課題](https://github.com/sgasser/pasteguard/issues/253)によると、中国語・日本語・韓国語の文字に接したIPアドレスは検出されません。',
          '拡張機能：ソースコードはまだ公開されておらず、ベータ版の後に公開予定とされています。',
        ],
        note: '2026年12月25日に確認しました。未解決の課題は報告であり、当サイトで確認した結果ではありません。',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'PasteGuardとは',
        content: [
          '**PasteGuardは、利用中のツールとAIモデルの間に置くローカル優先のプライバシー保護層です。** アプリやエージェントのベースURLを1つ変えるか、ローカルのPasteGuardサーバーと拡張機能を組み合わせて使います。',
          '検出は、IBANやカード番号、メールアドレスなどの書式・チェックサム検査と、名前や地名を探すGLiNERモデルを組み合わせます。このモデルはDockerイメージに同梱され、初期設定ではオフラインで読み込まれます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**サーバーはLinux amd64とarm64向けのDockerイメージで、拡張機能は別に導入します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'サーバー',
            '内容': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            '項目': 'ブラウザー拡張機能',
            '内容': '[Chrome・Firefox版](https://pasteguard.com/browser-extension)（実験版）',
          },
          {
            '項目': '公式サイト',
            '内容': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            '項目': 'ドキュメント',
            '内容': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[拡張機能のプライバシーポリシー](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'サーバーの実行にはDockerとターミナルが必要です。初回起動は検出モデルの読み込みで時間がかかる場合があります。日本語の文章では、上記のIPアドレス検出の課題も確認してください。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**以下はすべてプロジェクトのドキュメントに基づきます。**',
        ],
        items: [
          '**マスクモード。** 検出した値を仮の記号にし、対応する応答はストリーミングを含めて元に戻します。',
          '**ルートモード。** 個人情報を含むリクエストを、OllamaやvLLM、llama.cpp、LocalAIなどのOpenAI互換サーバー経由でローカルモデルに送ります。このモードでは機密を含むCodexのリクエストは転送せずに遮断します。',
          '**秘密情報。** 秘密鍵、一般的なAPIキー形式、トークン、接続文字列はマスク、遮断、ローカル送信を選べます。',
          '**許可・拒否リスト。** 特定の表記を除外したり、独自の用語を必ず伏せたりできます。',
          '**トレースのマスク。** OpenTelemetryのトレースを保存先に届く前にマスクできます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトはテレメトリーがないと説明しています。** ただしマスク後の文章は設定した事業者に送られ、検出漏れがあればそのまま含まれます。',
          '初期設定では、検査した文章のマスク後のプレビューをSQLiteかPostgresに30日間保存します。クライアントのリクエストヘッダーは、記載された除外分を除きマスクせず転送されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはドキュメントの記述です。PromptQuorumは通信内容やログを調べていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '確認できなかったこと',
        items: [
          '**検出精度。** リポジトリにはベンチマーク用ツールがありますが、公開された精度の数値は見つからず、当サイトでも測定していません。',
          '**拡張機能の動作。** チャットのドキュメントはローカルサーバーが必要とし、プライバシーポリシーはサーバー接続を任意としています。どちらが正しいかは試していません。',
          '**適合性。** PasteGuardはGDPR、DORA、HIPAAなどへの適合を証明しないとドキュメントに明記されています。本記事は法的助言ではありません。',
          '**速度。** 追加の遅延はハードウェアと文章量に左右されます。当サイトでは計測していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[llm-fw](/ja/power-local-llm/llm-fw-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': 'PolyForm Noncommercial 1.0.0',
            '主な違い': '秘密情報に加えプロンプトインジェクションもAPI通信で検査',
          },
          {
            'アプリ': '[Omit Redact](/ja/power-local-llm/omit-redact-review)',
            '対応環境': 'Windows、macOS（ベータ）',
            '価格・ライセンス': 'フリーミアム・プロプライエタリ',
            '主な違い': 'API通信ではなくファイルを墨消しするデスクトップアプリ',
          },
          {
            'アプリ': '[OpenMed](/ja/power-local-llm/openmed-review)',
            '対応環境': 'Pythonライブラリ、コマンドライン',
            '価格・ライセンス': '無料・Apache-2.0',
            '主な違い': '医療分野向けの識別情報検出を端末内で実行',
          },
        ],
        note: 'ライセンスと対応環境は各ページで確認してください。当サイトは相互比較テストをしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Claude CodeやCodexでも使えますか。',
            a: 'ドキュメントには両方の手順があります。Claude CodeはANTHROPIC_BASE_URLで、Codex CLIは専用エンドポイントで接続します。',
          },
          {
            q: '日本語の名前も認識しますか。',
            a: 'プロジェクトは多言語対応で言語設定は不要と説明していますが、日本語での精度は当サイトで確認していません。プラス記号のない国内形式の電話番号にはphone_regionsが必要です。',
          },
          {
            q: 'モデルが仮の記号を書き換えたらどうなりますか。',
            a: 'その場合は元に戻せません。0.12.0で記号を正確に写すよう指示する任意設定が追加されましたが、書き換えを完全には防げないと説明されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'コンテナを運用でき、クラウドAIに送る前のマスキングを一か所にまとめたい開発者に向いています。検査対象の役割とネットワークアクセスを用途に合わせ、自分のデータで試し、適合の証拠とは考えないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[pasteguard.com](https://pasteguard.com) — 製品説明と拡張機能ページ（2026年12月25日確認）。',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — 初期設定の検査対象。',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — ローカルへの振り分け。',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — バージョン0.12.0。',
          '[Legal notice](https://pasteguard.com/legal/) — 開発者のイタリアの所在地。',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — CJK文字とIPアドレスに関する報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[llm-fwのレビュー](/ja/power-local-llm/llm-fw-review) — LLM API通信向けのローカルファイアウォール。',
          '[Omit Redactのレビュー](/ja/power-local-llm/omit-redact-review) — ファイルのオフライン墨消し。',
          '[LiteLLMのレビュー](/ja/power-local-llm/litellm-review) — PasteGuardの転送先にできるゲートウェイ。',
          '[Ollamaのレビュー](/ja/power-local-llm/ollama-review) — ルートモード向けのローカル実行環境。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。',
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
    title: 'PasteGuard评测：默认设置下哪些内容不脱敏',
    seoTitle: 'PasteGuard评测：默认设置下哪些内容不脱敏',
    intro: 'PasteGuard 是 Stefan Gasser 开发的开源隐私代理，见[项目官网](https://pasteguard.com)。它位于浏览器聊天、应用或编程代理与模型服务商之间。本文依据官网、文档和 GitHub 仓库（2026年12月25日查阅）撰写；PromptQuorum 未安装也未测试 PasteGuard。',
    metaDescription: 'PasteGuard 是免费的自托管代理，在请求发给 AI 服务商前屏蔽个人信息和密钥。本文说明默认设置下哪些文本不被检查，以及安装前需要核对什么。',
    twitterDescription: 'PasteGuard 在文本发给 AI 服务商前屏蔽姓名、邮箱和密钥。默认情况下不检查系统提示与助手文本。',
    audience: '把真实工作文本发给云端 AI 的开发者和团队，想了解本地脱敏代理能覆盖什么、不能覆盖什么。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard 评测',
    targetKeywords: [
      'pasteguard 评测',
      'pasteguard',
      'pasteguard docker',
      'chatgpt 脱敏',
      '本地 pii 代理',
      'pasteguard 浏览器扩展',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard 是一款由你自行运行的免费 Apache 2.0 代理，在请求到达 AI 服务商之前，把姓名、邮箱和 API 密钥替换成占位符。** **默认设置只检查用户消息和工具结果，不检查系统、开发者和助手文本。**',
    quickAnswerTop: {
      zh: {
        question: 'PasteGuard 能阻止所有隐私数据到达 AI 服务商吗？',
        answer: '任何工具都无法作出这种保证，该项目也没有：检测是自动进行的，部分文本类型不在默认检查范围内，项目还说明它不提供合规认证。',
        bullets: [
          '以一个 Docker 镜像运行在你自己的电脑或服务器上。',
          '在回复中还原受支持的占位符。',
          '可把含个人信息的请求改发给本地模型。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 PasteGuard？',
        anchor: 'what-is-pasteguard',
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
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'not-verified',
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
            text: 'PasteGuard 是一个自托管过滤器，在内容发往 AI 模型途中屏蔽个人信息和密钥，并在回答中换回原文。',
          },
          {
            type: 'plain-terms',
            text: '检测到姓名的位置，服务商收到的是 [[PERSON_1]] 这样的标记，而你看到的是真实姓名。',
          },
        ],
        items: [
          '最新版本：0.12.0，发布于2026年12月17日。',
          '价格与许可：Apache 2.0，免费。',
          '接入方式：兼容 OpenAI、Anthropic 和 Codex CLI 的端点。',
          '扩展：面向 ChatGPT、Claude 和 Gemini 的 Chrome、Firefox 实验版。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未做实机测试，本文不评价检测质量和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 PasteGuard 之前',
        content: '**请先看默认检查范围：它决定哪些内容仍会原样离开你的电脑。**',
        items: [
          '默认不检查：据[配置页面](https://pasteguard.com/docs/configuration/pii-detection)，除非把相应角色加入 `scan_roles`，系统、开发者和助手文本会被跳过。',
          '原样转发：同一文档称，发往 `/embeddings`、`/files` 等其他 OpenAI 端点的请求体不做修改。',
          '暴露面：服务器默认监听所有网络接口，启用的仪表板若未设置则没有登录验证。请限制网络访问。',
          '已知报告：2026年12月21日的一个[未关闭问题](https://github.com/sgasser/pasteguard/issues/253)称，紧邻中文、日文或韩文的 IP 地址无法被检测到。',
          '扩展：源代码尚未公开，文档称计划在测试版稳定后发布。',
        ],
        note: '查阅日期为2026年12月25日。未关闭问题只是报告，并非我们确认的结果。',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: '什么是 PasteGuard？',
        content: [
          '**PasteGuard 是位于你的工具与 AI 模型之间、以本地优先为原则的隐私层。** 你可以在应用或编程代理中改一个基础 URL，或让浏览器扩展配合本地运行的 PasteGuard 服务器。',
          '检测结合了两部分：对 IBAN、银行卡号、邮箱等做格式与校验和检查，以及用 GLiNER 模型查找姓名和地点。该模型包含在 Docker 镜像中，默认离线加载。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**服务器是面向 Linux amd64 和 arm64 的 Docker 镜像，浏览器扩展需单独安装。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '服务器',
            '获取方法': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            '项目': '浏览器扩展',
            '获取方法': '[Chrome 与 Firefox 版本](https://pasteguard.com/browser-extension)，标注为实验版',
          },
          {
            '项目': '官网',
            '获取方法': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            '项目': '文档',
            '获取方法': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '[扩展隐私政策](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: '运行服务器需要 Docker 和终端。首次启动要加载检测模型，耗时可能较长。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下内容均来自项目文档。**',
        ],
        items: [
          '**脱敏模式。** 检测到的值替换为占位符，受支持的回复（包括流式输出）会被还原。',
          '**路由模式。** 含个人信息的请求经 Ollama 或 vLLM、llama.cpp、LocalAI 等兼容 OpenAI 的服务器发给本地模型。此模式下敏感的 Codex 请求会被拦截而非改道。',
          '**密钥类信息。** 私钥、常见 API 密钥格式、令牌和连接字符串可屏蔽、拦截或发给本地模型。',
          '**白名单与黑名单。** 可豁免某些模式，或强制屏蔽自定义词语。',
          '**链路追踪脱敏。** OpenTelemetry 追踪数据可在进入存储前脱敏。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称 PasteGuard 没有遥测。** 脱敏后的文本仍会发给你配置的服务商，检测遗漏的内容也会随之发出。',
          '默认情况下，日志用 SQLite 或 Postgres 保存脱敏后的受检文本预览 30 天。除文档列出的排除项外，客户端请求头不经脱敏直接转发。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目文档的说法，PromptQuorum 未检查网络流量或日志。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '我们未能核实的内容',
        items: [
          '**检测准确率。** 仓库附有基准测试工具，但我们没有找到公开的准确率数字，也没有自行测量。',
          '**扩展的实际行为。** 聊天文档称需要本地服务器，而隐私政策称连接服务器是可选的；我们未测试哪种属实。',
          '**合规。** 文档说明 PasteGuard 不认证 GDPR、DORA、HIPAA 或其他框架的合规性。本文不构成法律建议。',
          '**速度。** 增加的延迟取决于硬件和消息长度，我们没有测量。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[llm-fw](/zh/power-local-llm/llm-fw-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': 'PolyForm Noncommercial 1.0.0',
            '主要区别': '除泄露密钥外，还检查 API 流量中的提示注入',
          },
          {
            '应用': '[Omit Redact](/zh/power-local-llm/omit-redact-review)',
            '平台': 'Windows、macOS（测试版）',
            '价格 / 许可': '免费增值 / 专有',
            '主要区别': '面向文件涂黑的桌面应用，而非实时 API 请求',
          },
          {
            '应用': '[OpenMed](/zh/power-local-llm/openmed-review)',
            '平台': 'Python 库、命令行',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '面向医疗场景、在本机检测身份信息',
          },
        ],
        note: '请在各页面核对许可与平台；我们没有对这些工具做相互测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'PasteGuard 能保护 Claude Code 或 Codex 吗？',
            a: '文档对两者都有说明：Claude Code 通过 ANTHROPIC_BASE_URL，Codex CLI 通过专用端点接入。',
          },
          {
            q: '能识别中文里的姓名吗？',
            a: '项目称检测支持多语言且无需设置语言，但我们未验证中文效果，且上述中日韩文字旁 IP 地址的问题仍未关闭。',
          },
          {
            q: '模型改动了占位符怎么办？',
            a: '那样就无法还原。0.12.0 增加了一项可选指令，要求模型原样复制占位符；文档称这不能完全避免改动。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'PasteGuard 适合能运行容器、希望在调用云端 AI 前于一处完成脱敏的开发者。请按自身情况设置检查角色和网络访问，用自己的数据测试，并且不要把它当作合规证明。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[pasteguard.com](https://pasteguard.com) — 产品说明与扩展页面，2026年12月25日查阅。',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — 默认检查角色。',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — 本地路由。',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — 版本 0.12.0。',
          '[Legal notice](https://pasteguard.com/legal/) — 开发者的意大利地址。',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — 中日韩文字旁 IP 地址的报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[llm-fw 评测](/zh/power-local-llm/llm-fw-review) — 面向大模型 API 流量的本地防火墙。',
          '[Omit Redact 评测](/zh/power-local-llm/omit-redact-review) — 离线文件涂黑。',
          '[LiteLLM 评测](/zh/power-local-llm/litellm-review) — PasteGuard 可转发到的网关。',
          '[Ollama 评测](/zh/power-local-llm/ollama-review) — 路由模式可用的本地模型运行环境。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具目录。',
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
    title: 'مراجعة PasteGuard: ما الذي لا يحجبه بالإعدادات الأولية',
    seoTitle: 'مراجعة PasteGuard: ما الذي لا يحجبه بالإعدادات الأولية',
    intro: 'PasteGuard وسيط خصوصية مفتوح المصدر من تطوير Stefan Gasser، وله [موقع رسمي](https://pasteguard.com). يقع بين محادثة المتصفح أو التطبيق أو وكيل البرمجة وبين مزوّد النموذج. تستند هذه المراجعة إلى الموقع والوثائق ومستودع GitHub كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.',
    metaDescription: 'PasteGuard وسيط مجاني تستضيفه بنفسك ويحجب البيانات قبل إرسالها إلى الذكاء الاصطناعي. تعرّف على النصوص التي يتجاوزها افتراضيًا وما يجب فحصه.',
    twitterDescription: 'يحجب PasteGuard الأسماء والبريد والمفاتيح قبل وصولها إلى مزوّد الذكاء الاصطناعي، ولا يفحص افتراضيًا نص النظام والمساعد.',
    audience: 'المطورون والفرق الذين يرسلون نصوص عمل حقيقية إلى ذكاء اصطناعي سحابي ويريدون معرفة ما يغطيه وسيط الحجب المحلي وما يتركه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة pasteguard',
    targetKeywords: [
      'مراجعة pasteguard',
      'pasteguard',
      'pasteguard docker',
      'حجب البيانات قبل chatgpt',
      'وسيط pii محلي',
      'إضافة pasteguard',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard وسيط مجاني بترخيص Apache 2.0 تشغّله بنفسك ليستبدل الأسماء وعناوين البريد ومفاتيح API برموز بديلة قبل أن يصل الطلب إلى مزوّد الذكاء الاصطناعي.** **في إعداداته الأولية يفحص رسائل المستخدم ونتائج الأدوات فقط، لا نصوص النظام أو المطوّر أو المساعد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمنع PasteGuard وصول كل البيانات الخاصة إلى المزوّد؟',
        answer: 'لا يمكن لأي أداة أن تعد بذلك، والمشروع لا يعد به: الكشف آلي، وبعض أنواع النص خارج الفحص الافتراضي، ويوضح المشروع أنه لا يمنح شهادة امتثال.',
        bullets: [
          'يعمل كصورة Docker واحدة على جهازك أو خادمك.',
          'يعيد الرموز المدعومة إلى قيمها في الرد.',
          'يمكنه توجيه الطلبات التي تحوي بيانات شخصية إلى نموذج محلي.',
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
        label: 'ما هو PasteGuard؟',
        anchor: 'what-is-pasteguard',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'not-verified',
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
            text: 'PasteGuard مرشّح تستضيفه بنفسك يحجب البيانات الشخصية والأسرار في طريقها إلى النموذج ثم يعيد الأصل في الإجابة.',
          },
          {
            type: 'plain-terms',
            text: 'حين يُكتشف اسم، يستلم المزوّد علامة مثل [[PERSON_1]] بينما تقرأ أنت الاسم الحقيقي.',
          },
        ],
        items: [
          'آخر إصدار: 0.12.0 بتاريخ 17 ديسمبر 2026.',
          'السعر والترخيص: مجاني بموجب Apache 2.0.',
          'الاتصال: نقاط متوافقة مع OpenAI وAnthropic وCodex CLI.',
          'الإضافة: نسخة تجريبية لمتصفحي Chrome وFirefox لخدمات ChatGPT وClaude وGemini.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نختبر الأداة عمليًا، لذلك لا نقيّم دقة الكشف أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت PasteGuard',
        content: '**اقرأ أولًا نطاق الفحص الافتراضي، فهو يحدد ما يغادر جهازك دون تغيير.**',
        items: [
          'لا يُفحص افتراضيًا: وفق [صفحة الإعداد](https://pasteguard.com/docs/configuration/pii-detection) تُتجاوز نصوص النظام والمطوّر والمساعد ما لم تُضف هذه الأدوار إلى `scan_roles`.',
          'يمر كما هو: تذكر الوثائق نفسها أن طلبات نقاط OpenAI الأخرى مثل `/embeddings` و`/files` تُمرَّر دون تعديل.',
          'الانكشاف: يستمع الخادم افتراضيًا على كل واجهات الشبكة، ولوحة المعلومات المفعّلة بلا تسجيل دخول ما لم تضبطه. قيّد الوصول الشبكي.',
          'بلاغ معروف: [مشكلة مفتوحة](https://github.com/sgasser/pasteguard/issues/253) بتاريخ 21 ديسمبر 2026 تقول إن عناوين IP الملاصقة لنص صيني أو ياباني أو كوري لا تُكتشف.',
          'الإضافة: شيفرتها المصدرية لم تُنشر بعد، وتقول الوثائق إن النشر مخطط له بعد المرحلة التجريبية.',
        ],
        note: 'تم التحقق في 25 ديسمبر 2026. المشكلة المفتوحة بلاغ وليست نتيجة أكدناها.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'ما هو PasteGuard؟',
        content: [
          '**PasteGuard طبقة خصوصية محلية التوجه بين أدواتك ونموذج الذكاء الاصطناعي.** تغيّر عنوانًا أساسيًا واحدًا في التطبيق أو الوكيل، أو تستخدم إضافة المتصفح مع خادم PasteGuard يعمل محليًا.',
          'يجمع الكشف بين فحص الصيغة ورقم التحقق لقيم مثل IBAN والبطاقات والبريد، ونموذج GLiNER يبحث عن الأسماء والأماكن. تتضمن صورة Docker هذا النموذج وتحمّله دون اتصال افتراضيًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**الخادم صورة Docker لنظام Linux بمعماريتي amd64 وarm64، وتُثبَّت إضافة المتصفح منفصلة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الخادم',
            'طريقة الحصول عليه': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            'الخيار': 'إضافة المتصفح',
            'طريقة الحصول عليه': '[نسختا Chrome وFirefox](https://pasteguard.com/browser-extension)، وهما موسومتان بأنهما تجريبيتان',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            'الخيار': 'الوثائق',
            'طريقة الحصول عليه': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[سياسة خصوصية الإضافة](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: 'يتطلب تشغيل الخادم Docker وسطر أوامر. يحمّل التشغيل الأول نموذج الكشف وقد يستغرق وقتًا أطول.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**كل ما يلي مأخوذ من وثائق المشروع.**',
        ],
        items: [
          '**وضع الحجب.** تتحول القيم المكتشفة إلى رموز بديلة، وتُستعاد في الردود المدعومة بما فيها المتدفقة.',
          '**وضع التوجيه.** تذهب الطلبات التي تحوي بيانات شخصية إلى نموذج محلي عبر Ollama أو خادم متوافق مع OpenAI مثل vLLM وllama.cpp وLocalAI. وفي هذا الوضع تُحظر طلبات Codex الحساسة ولا يُعاد توجيهها.',
          '**الأسرار.** يمكن حجب المفاتيح الخاصة وصيغ مفاتيح API الشائعة والرموز وسلاسل الاتصال أو حظرها أو إرسالها للنموذج المحلي.',
          '**قوائم السماح والمنع.** يمكنك استثناء أنماط أو فرض حجب مصطلحاتك.',
          '**حجب التتبعات.** يمكن حجب تتبعات OpenTelemetry قبل وصولها إلى مخزنها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول المشروع إن PasteGuard لا يرسل بيانات قياس.** لكن النص المحجوب يذهب إلى المزوّد الذي ضبطته، ويذهب معه ما يفوت الكاشف.',
          'يحتفظ السجل افتراضيًا بمعاينة للنص المفحوص بعد الحجب لمدة 30 يومًا في SQLite أو Postgres. وتُمرَّر ترويسات طلب العميل دون حجب باستثناء ما توثقه الأداة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال وثائق المشروع. لم تفحص PromptQuorum حركة الشبكة ولا السجلات.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**دقة الكشف.** يتضمن المستودع أداة قياس، لكننا لم نجد رقم دقة منشورًا ولم نقس شيئًا.',
          '**سلوك الإضافة.** تشترط وثائق المحادثة خادمًا محليًا، بينما تصف سياسة الخصوصية الاتصال بالخادم بأنه اختياري؛ ولم نختبر أيهما الصحيح.',
          '**الامتثال.** تنص الوثائق على أن PasteGuard لا يشهد بالامتثال لـ GDPR أو DORA أو HIPAA أو غيرها. هذه الصفحة ليست استشارة قانونية.',
          '**السرعة.** يعتمد التأخير الإضافي على العتاد وحجم الرسالة، ولم نقسه.',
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
            'التطبيق': '[llm-fw](/ar/power-local-llm/llm-fw-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'PolyForm Noncommercial 1.0.0',
            'الفرق الأساسي': 'يفحص أيضًا حقن المطالبات في حركة API إلى جانب الأسرار',
          },
          {
            'التطبيق': '[Omit Redact](/ar/power-local-llm/omit-redact-review)',
            'المنصات': 'Windows وmacOS (تجريبي)',
            'السعر / الترخيص': 'مجاني جزئيًا / احتكاري',
            'الفرق الأساسي': 'تطبيق مكتبي يطمس البيانات في الملفات لا في طلبات API',
          },
          {
            'التطبيق': '[OpenMed](/ar/power-local-llm/openmed-review)',
            'المنصات': 'مكتبة Python وسطر أوامر',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'كشف موجه للرعاية الصحية على جهازك',
          },
        ],
        note: 'قارن الترخيص والمنصات في كل صفحة؛ لم نختبر هذه الأدوات مقابل بعضها.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحمي PasteGuard أداتي Claude Code وCodex؟',
            a: 'توثق الأداة كليهما: Claude Code عبر ANTHROPIC_BASE_URL، وCodex CLI عبر نقطة اتصال خاصة.',
          },
          {
            q: 'هل يتعرف على الأسماء في النص العربي؟',
            a: 'يقول المشروع إن الكشف متعدد اللغات ولا يحتاج إلى ضبط اللغة، لكننا لم نتحقق من أدائه بالعربية.',
          },
          {
            q: 'ماذا لو غيّر النموذج الرمز البديل؟',
            a: 'عندها يتعذر استرجاعه. أضاف الإصدار 0.12.0 تعليمة اختيارية تطلب نسخ الرموز كما هي، وتقول الوثائق إنها لا تمنع التغيير تمامًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب PasteGuard المطورين القادرين على تشغيل حاوية والراغبين في حجب البيانات من موضع واحد قبل استخدام الذكاء الاصطناعي السحابي. اضبط الأدوار المفحوصة والوصول الشبكي، واختبره ببياناتك، ولا تعده دليل امتثال.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[pasteguard.com](https://pasteguard.com) — وصف المنتج وصفحة الإضافة، قُرئت في 25 ديسمبر 2026.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — أدوار الفحص الافتراضية.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — التوجيه المحلي.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — الإصدار 0.12.0.',
          '[Legal notice](https://pasteguard.com/legal/) — عنوان المطوّر في إيطاليا.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — بلاغ عناوين IP مع نصوص شرق آسيا.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة llm-fw](/ar/power-local-llm/llm-fw-review) — جدار حماية محلي لحركة واجهات LLM.',
          '[مراجعة Omit Redact](/ar/power-local-llm/omit-redact-review) — طمس بيانات الملفات دون اتصال.',
          '[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — بوابة يمكن لـ PasteGuard التوجيه إليها.',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل محلية لوضع التوجيه.',
          '[دليل برامج LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي.',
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
    title: 'PasteGuard 리뷰: 기본 설정에서 마스킹하지 않는 것',
    seoTitle: 'PasteGuard 리뷰: 기본 설정에서 마스킹하지 않는 것',
    intro: 'PasteGuard는 Stefan Gasser가 만든 오픈소스 개인정보 보호 프록시로, [프로젝트 웹사이트](https://pasteguard.com)에 소개되어 있습니다. 브라우저 채팅, 앱, 코딩 에이전트와 모델 업체 사이에 놓입니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 문서, GitHub 저장소를 바탕으로 하며 PromptQuorum은 PasteGuard를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'PasteGuard는 AI 호출 전에 개인정보와 비밀키를 가리는 무료 자체 호스팅 프록시입니다. 기본 설정에서 검사하지 않는 텍스트와 설치 전 확인할 점을 정리했습니다.',
    twitterDescription: 'PasteGuard는 AI 업체에 보내기 전에 이름, 이메일, 키를 가립니다. 기본 설정에서는 시스템·어시스턴트 텍스트를 검사하지 않습니다.',
    audience: '실제 업무 텍스트를 클라우드 AI에 보내는 개발자와 팀 가운데 로컬 마스킹 프록시가 어디까지 보호하는지 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'pasteguard 리뷰',
    targetKeywords: [
      'pasteguard 리뷰',
      'pasteguard',
      'pasteguard docker',
      'chatgpt 개인정보 마스킹',
      '로컬 pii 프록시',
      'pasteguard 확장 프로그램',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PasteGuard는 직접 실행하는 Apache 2.0 무료 프록시로, 요청이 AI 업체에 도달하기 전에 이름·이메일·API 키를 대체 표시로 바꿉니다.** **기본 설정은 사용자 메시지와 도구 결과만 검사하며 시스템·개발자·어시스턴트 텍스트는 검사하지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PasteGuard를 쓰면 개인정보가 AI 업체에 전혀 가지 않습니까?',
        answer: '어떤 도구도 그런 보장은 할 수 없고 프로젝트도 약속하지 않습니다. 탐지는 자동이고, 기본 검사 범위 밖의 텍스트가 있으며, 규정 준수를 인증하지 않는다고 밝히고 있습니다.',
        bullets: [
          '자신의 PC나 서버에서 Docker 이미지 하나로 실행합니다.',
          '지원하는 대체 표시는 답변에서 원래 값으로 되돌립니다.',
          '개인정보가 든 요청을 로컬 모델로 보낼 수도 있습니다.',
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
        label: '설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'PasteGuard란 무엇입니까?',
        anchor: 'what-is-pasteguard',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'not-verified',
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
            text: 'PasteGuard는 AI 모델로 가는 길에서 개인정보와 비밀 값을 가리고 답변에서는 원문을 되돌리는 자체 호스팅 필터입니다.',
          },
          {
            type: 'plain-terms',
            text: '이름이 탐지되면 업체는 [[PERSON_1]] 같은 표시를 받고, 사용자는 실제 이름을 읽습니다.',
          },
        ],
        items: [
          '최신 릴리스: 2026년 12월 17일의 0.12.0 버전입니다.',
          '가격과 라이선스: Apache 2.0, 무료입니다.',
          '연결: OpenAI 호환, Anthropic, Codex CLI 엔드포인트를 제공합니다.',
          '확장 프로그램: ChatGPT, Claude, Gemini용 Chrome·Firefox 실험 버전입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '직접 시험하지 않았으므로 탐지 품질과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PasteGuard 설치 전에',
        content: '**먼저 기본 검사 범위를 확인하십시오. 무엇이 그대로 밖으로 나가는지가 여기서 정해집니다.**',
        items: [
          '기본 검사 제외: [설정 문서](https://pasteguard.com/docs/configuration/pii-detection)에 따르면 `scan_roles`에 추가하지 않으면 시스템·개발자·어시스턴트 텍스트는 건너뜁니다.',
          '그대로 전달: 같은 문서에 따르면 `/embeddings`, `/files` 같은 다른 OpenAI 엔드포인트의 요청 본문은 변경 없이 넘어갑니다.',
          '노출: 서버는 기본적으로 모든 네트워크 인터페이스에서 수신하며, 켠 대시보드는 설정하지 않으면 로그인이 없습니다. 네트워크 접근을 제한하십시오.',
          '알려진 제보: 2026년 12월 21일자 [미해결 이슈](https://github.com/sgasser/pasteguard/issues/253)는 한국어·중국어·일본어 문자에 붙은 IP 주소가 탐지되지 않는다고 합니다.',
          '확장 프로그램: 소스 코드는 아직 공개되지 않았고, 문서는 베타 이후 공개할 계획이라고 합니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 미해결 이슈는 제보이며 저희가 확인한 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-pasteguard',
        title: 'PasteGuard란 무엇입니까?',
        content: [
          '**PasteGuard는 도구와 AI 모델 사이에 두는 로컬 우선 개인정보 보호 계층입니다.** 앱이나 코딩 에이전트의 기본 URL 하나를 바꾸거나, 로컬에서 실행하는 PasteGuard 서버와 브라우저 확장을 함께 씁니다.',
          '탐지는 IBAN, 카드, 이메일 같은 값의 형식·검사 숫자 확인과 이름·장소를 찾는 GLiNER 모델을 결합합니다. Docker 이미지에 이 모델이 들어 있으며 기본적으로 오프라인에서 불러옵니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**서버는 Linux amd64·arm64용 Docker 이미지이고, 브라우저 확장은 따로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '서버',
            '받는 방법': '`docker run --rm -p 3000:3000 ghcr.io/sgasser/pasteguard:latest`',
          },
          {
            '항목': '브라우저 확장',
            '받는 방법': '[Chrome·Firefox 버전](https://pasteguard.com/browser-extension), 실험 버전으로 표시',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[pasteguard.com](https://pasteguard.com)',
          },
          {
            '항목': '문서',
            '받는 방법': '[pasteguard.com/docs](https://pasteguard.com/docs)',
          },
          {
            '항목': '개인정보처리방침',
            '받는 방법': '[확장 프로그램 개인정보처리방침](https://pasteguard.com/browser-extension-privacy/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[sgasser/pasteguard](https://github.com/sgasser/pasteguard)',
          },
        ],
        note: '서버를 실행하려면 Docker와 터미널이 필요합니다. 첫 실행은 탐지 모델을 불러오느라 더 걸릴 수 있습니다. 국내 형식 전화번호를 다루려면 phone_regions 설정을 확인하십시오.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래 내용은 모두 프로젝트 문서에 근거합니다.**',
        ],
        items: [
          '**마스킹 모드.** 탐지한 값을 대체 표시로 바꾸고, 지원되는 응답은 스트리밍을 포함해 복원합니다.',
          '**라우팅 모드.** 개인정보가 든 요청을 Ollama나 vLLM, llama.cpp, LocalAI 같은 OpenAI 호환 서버를 통해 로컬 모델로 보냅니다. 이 모드에서 민감한 Codex 요청은 우회하지 않고 차단합니다.',
          '**비밀 값.** 개인 키, 흔한 API 키 형식, 토큰, 연결 문자열은 마스킹, 차단, 로컬 전송 가운데 고를 수 있습니다.',
          '**허용·차단 목록.** 특정 패턴을 제외하거나 원하는 용어를 반드시 가리게 할 수 있습니다.',
          '**트레이스 마스킹.** OpenTelemetry 트레이스를 저장소에 닿기 전에 마스킹할 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트는 텔레메트리가 없다고 밝힙니다.** 마스킹한 텍스트는 설정한 업체로 가며, 탐지가 놓친 내용도 함께 갑니다.',
          '기본 설정은 검사한 텍스트의 마스킹 후 미리보기를 SQLite나 Postgres에 30일간 보관합니다. 클라이언트 요청 헤더는 문서에 적힌 제외 항목 외에는 마스킹 없이 전달됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서의 설명입니다. PromptQuorum은 네트워크 트래픽이나 로그를 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '확인하지 못한 사항',
        items: [
          '**탐지 정확도.** 저장소에 벤치마크 도구가 있지만 공개된 정확도 수치는 찾지 못했고 직접 측정하지도 않았습니다.',
          '**확장 동작.** 채팅 문서는 로컬 서버가 필요하다고 하고 개인정보처리방침은 서버 연결이 선택 사항이라고 합니다. 어느 쪽인지 시험하지 않았습니다.',
          '**규정 준수.** 문서는 PasteGuard가 GDPR, DORA, HIPAA 등의 준수를 인증하지 않는다고 밝힙니다. 이 글은 법률 자문이 아닙니다.',
          '**속도.** 추가 지연은 하드웨어와 메시지 크기에 따라 다르며 측정하지 않았습니다.',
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
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[llm-fw](/ko/power-local-llm/llm-fw-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'PolyForm Noncommercial 1.0.0',
            '주요 차이': '비밀 값 외에 API 트래픽의 프롬프트 인젝션도 검사',
          },
          {
            '앱': '[Omit Redact](/ko/power-local-llm/omit-redact-review)',
            '플랫폼': 'Windows, macOS(베타)',
            '가격 / 라이선스': '부분 유료 / 독점',
            '주요 차이': 'API 호출이 아닌 파일을 가리는 데스크톱 앱',
          },
          {
            '앱': '[OpenMed](/ko/power-local-llm/openmed-review)',
            '플랫폼': 'Python 라이브러리, 명령줄',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '의료 분야에 맞춘 식별 정보 탐지를 기기에서 수행',
          },
        ],
        note: '라이선스와 플랫폼은 각 페이지에서 확인하십시오. 서로 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Claude Code나 Codex에도 쓸 수 있습니까?',
            a: '문서에 두 가지 모두 설명되어 있습니다. Claude Code는 ANTHROPIC_BASE_URL로, Codex CLI는 전용 엔드포인트로 연결합니다.',
          },
          {
            q: '한국어 이름도 인식합니까?',
            a: '프로젝트는 다국어 탐지라 언어 설정이 필요 없다고 하지만 한국어 성능은 확인하지 않았습니다. 앞의 IP 주소 이슈도 한국어 문장에 해당합니다.',
          },
          {
            q: '모델이 대체 표시를 바꾸면 어떻게 됩니까?',
            a: '그러면 복원할 수 없습니다. 0.12.0에서 표시를 그대로 옮기라고 지시하는 선택 기능이 추가됐지만, 문서는 변형을 완전히 막지는 못한다고 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'PasteGuard는 컨테이너를 운영할 수 있고 클라우드 AI 호출 전 마스킹을 한곳에 모으려는 개발자에게 맞습니다. 검사 역할과 네트워크 접근을 상황에 맞게 설정하고 자신의 데이터로 시험하며, 준수 증명으로 여기지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[pasteguard.com](https://pasteguard.com) — 제품 설명과 확장 프로그램 페이지, 2026년 12월 25일 확인.',
          '[PII detection configuration](https://pasteguard.com/docs/configuration/pii-detection) — 기본 검사 역할.',
          '[Route mode](https://pasteguard.com/docs/concepts/route-mode) — 로컬 라우팅.',
          '[README and releases](https://github.com/sgasser/pasteguard/releases) — 0.12.0 버전.',
          '[Legal notice](https://pasteguard.com/legal/) — 개발자의 이탈리아 주소.',
          '[Open issue 253](https://github.com/sgasser/pasteguard/issues/253) — CJK 문자 옆 IP 주소 제보.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[llm-fw 리뷰](/ko/power-local-llm/llm-fw-review) — LLM API 트래픽용 로컬 방화벽.',
          '[Omit Redact 리뷰](/ko/power-local-llm/omit-redact-review) — 오프라인 파일 가리기.',
          '[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — PasteGuard가 전달할 수 있는 게이트웨이.',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 라우팅 모드용 로컬 모델 실행 환경.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
