// Mike (MikeOSS) Review — open-source legal AI platform (Open Legal Products, Inc.)
// Slug: mike-review. Companion to: stella-review, doc-haus-review, anythingllm-review.
// Sources (all read 2026-12-25, no hands-on testing): mikeoss.com (home, product, deploy, about, privacy, terms, v2.0.0 post, incident report),
// github.com/open-legal-products/mike (README, LICENSE, docs/local-development.md, docs/deployment.md, release v2.3.0).
// No prices published, no dollar amounts. No founder badge. No hero image (owner rule).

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
    theme: 'RAG & Document Chat',
    originalSource: 'https://mikeoss.com',
    nugget: {
      angle: 'Update to 2.3.0 before self-hosting',
      fact: 'Release 2.3.0 fixes nine security issues that affect 2.2.0 and every earlier version, including a critical one in the Docker Compose stack.',
      sourceUrl: 'https://github.com/open-legal-products/mike/releases/tag/v2.3.0',
      readDate: '2026-12-25',
    },
    title: 'Mike Legal AI Review: Update to 2.3.0 Before Self-Hosting',
    seoTitle: 'Mike Legal AI Review: Update to 2.3.0 Before Self-Hosting',
    intro: '[Mike](https://mikeoss.com), also called MikeOSS, is an open-source legal AI platform from Open Legal Products, Inc. for document review, drafting and legal research. You can host it yourself and connect Ollama for local AI. This review is based on the official website and GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested Mike.',
    metaDescription: 'Mike is an open-source legal AI platform you can self-host with Ollama. Release 2.3.0 fixes nine security issues. Setup, data flow and limits checked.',
    twitterDescription: 'Mike (MikeOSS) review: document review and drafting for legal work, self-hosted with Ollama or cloud models. Update to 2.3.0 before you run it.',
    audience: 'Lawyers and legal operations staff who want to know what self-hosting Mike takes, where documents go and what happened to the hosted demo.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Mike legal AI review',
    targetKeywords: [
      'mikeoss review',
      'mike legal ai',
      'mike open source legal ai',
      'mikeoss self-hosted ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike is a self-hostable workspace for legal documents that can run its models through Ollama on your own hardware.** **If you host it, use version 2.3.0 or newer, and keep client material out of the public demo.**',
    quickAnswerTop: {
      en: {
        question: 'Can Mike run without sending documents to a cloud model?',
        answer: 'Yes, according to the maker: self-host the stack and use only Ollama models, and prompts and documents stay in that local model environment unless you configure integrations or external telemetry. Default error reports carry no document content, per the README.',
        bullets: [
          'Setup runs through Docker Compose and a terminal.',
          'Ollama models appear in the model picker without an API key.',
          'The hosted app is a demo, not a place for confidential files.',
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
        label: 'What Is Mike?',
        anchor: 'what-is-mike',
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
        label: 'Features the Project Describes',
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
            text: 'Mike is an MIT-licensed legal AI web app for chatting with documents, reviewing them in tables and drafting changes, with a Microsoft Word add-in.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your own machine or server, upload the files of a matter, ask questions and check the cited passages before you rely on an answer.',
          },
        ],
        items: [
          'Version: 2.3.0, released on 23 December 2026, so no stale-project warning applies.',
          'Price: the maker states there is no license fee for self-hosting; cloud model usage is billed by your provider.',
          'Company: Open Legal Products, Inc.; its terms are governed by New York law.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review from 25 December 2026. PromptQuorum ran nothing, so answer quality and speed are not assessed. This is not legal advice.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Update first:** [release 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) fixes nine security issues that affect 2.2.0 and earlier, and Docker Compose installs need an extra setup step when upgrading.',
          '**Demo breach:** the maker [reports](https://mikeoss.com/articles/incident-report-13-december-2026) that an attack on 13 December 2026 copied API keys that users had saved in the hosted demo. It says self-hosted deployments were not affected by this attack.',
          '**Telemetry:** scrubbed error reports go to the project\'s Sentry by default; set `SENTRY_DISABLED=true` to turn that off.',
          '**When an alternative fits:** choose [AnythingLLM](/power-local-llm/anythingllm-review) if you want general document chat with a desktop installer.',
          '**What this page adds:** the security state, the local-model path and the open points in one place.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'What Is Mike?',
        content: [
          '**Mike combines a web frontend, a backend, a database with sign-in and file storage into one stack for legal work.** The project lists document chat with citations, table-style review across many files, drafting with tracked changes, reusable skills and US case-law research through CourtListener.',
          'It calls itself software, not a source of legal advice: the terms say output can be inaccurate and that the user must verify it.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The full stack is self-hosted with Docker Compose; there is no one-click desktop installer in the README.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub repository](https://github.com/open-legal-products/mike), MIT License',
          },
          {
            Option: 'Self-host',
            'How to get it': '[Deploy page](https://mikeoss.com/deploy): Docker Compose, or Vercel with Supabase',
          },
          {
            Option: 'Local models',
            'How to get it': '[Ollama setup guide](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'The bundled credentials and infrastructure are intended for local development only, says the README; production setups need their own database and storage.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Plan for a developer-style setup rather than an app download.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Tools',
            'What the sources say': 'Git, Docker with the Compose plugin and openssl; npm for the secrets script',
          },
          {
            Item: 'Manual deployment',
            'What the sources say': 'Node.js 22.24 or newer, a Supabase project and S3-compatible storage',
          },
          {
            Item: 'Models',
            'What the sources say': 'An Anthropic, Gemini or OpenAI key, or a reachable Ollama server',
          },
          {
            Item: 'Legacy Office files',
            'What the sources say': 'LibreOffice for .doc and .ppt files',
          },
          {
            Item: 'Hardware',
            'What the sources say': 'No minimum published',
          },
        ],
        note: 'For local models, the documentation says to pick one that fits your memory, and that large models are slower, especially in table review.',
      },
      features: {
        id: 'key-features',
        title: 'Features the Project Describes',
        items: [
          '**Ask and cite.** Answers about uploaded documents point back to the page and passage, according to the product page.',
          '**Tabular review.** Extracts the same questions across many documents, with export to Excel.',
          '**Word add-in.** Chat and tracked edits inside Microsoft Word.',
          '**Playbooks and skills.** Turns negotiation guides into review rules and saves prompts for reuse.',
          '**Tool support matters.** Local models with tool calling can drive the full assistant; others are limited to plain chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**For self-hosted installs, the privacy policy says the maintainers do not collect your documents, prompts or chats.** Cloud model providers you configure receive the inputs you send them, and connectors such as Google Drive or Slack add further data paths.',
          'The hosted app is described as a demo: the policy and terms tell users not to upload confidential, privileged or personal material.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements, not an audit result. Check your professional secrecy and data protection duties before using client files.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Legal teams with someone who can run Docker** and keep it patched.',
          '**Firms that want to read the code and prompts** that handle their documents.',
          '**Not for a quick desktop trial** with confidential files on the public demo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality.** Citation accuracy, drafting and table review were not tested.',
          '**Local model results.** No list of recommended Ollama models or hardware was found.',
          '**Licence wording.** The LICENSE file and README say MIT, while the product page mentions AGPL-3.0; confirm before you redistribute.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[Stella](/power-local-llm/stella-review)',
            Platforms: 'Web, Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Key difference': 'Also a self-hostable legal workspace with an agent',
          },
          {
            App: '[doc.haus](/power-local-llm/doc-haus-review)',
            Platforms: 'Web, self-hosted',
            License: 'Closed source',
            'Key difference': 'Vendor-arranged legal workspace; its free public edition is retired',
          },
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            License: 'MIT',
            'Key difference': 'General document chat, not built for legal matters',
          },
        ],
        note: 'None of these was tested against Mike.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is mikeoss.com safe for client documents?',
            a: 'The maker says no: the hosted service is a demo and should not receive confidential or client material.',
          },
          {
            q: 'I saved an API key in the demo. What now?',
            a: 'The incident report tells users to revoke that key with the provider and to check usage from 13 December 2026 onward.',
          },
          {
            q: 'Does the Word add-in work with local models?',
            a: 'The add-in uses the same model providers as the web app, and its guide lists an Ollama model reachable by the backend as an option.',
          },
          {
            q: 'Who makes Mike?',
            a: 'Open Legal Products, Inc.; the website names Will Chen and Amalanand Muthukumaran as co-founders.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mike is a broad open-source option for legal teams that can run a Docker stack and want local models as a choice. Its security record this month is the thing to weigh: update to 2.3.0, rotate anything exposed and test with non-sensitive files first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[mikeoss.com](https://mikeoss.com), with its product, deploy, about, [privacy](https://mikeoss.com/privacy) and [terms](https://mikeoss.com/terms) pages, read 25 December 2026.',
          '[GitHub repository](https://github.com/open-legal-products/mike): README, licence and documentation.',
          '[Release 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0): security fixes.',
          '[Incident report, 13 December 2026](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Stella Review](/power-local-llm/stella-review) — a self-hostable legal workspace.',
          '[doc.haus Review](/power-local-llm/doc-haus-review) — a legal document workspace from a vendor.',
          '[AnythingLLM Review](/power-local-llm/anythingllm-review) — general document chat.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mike Legal AI Review: Update to 2.3.0 Before Self-Hosting',
      description: 'Mike is an open-source legal AI platform you can self-host with Ollama. Release 2.3.0 fixes nine security issues. Setup, data flow and limits checked.',
      url: 'https://www.promptquorum.com/power-local-llm/mike-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Lawyers and legal operations staff evaluating a self-hosted legal AI workspace',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Mike (MikeOSS)',
        },
        {
          '@type': 'Thing',
          name: 'Legal document review',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mike-review',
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
          name: 'Mike Review',
          item: 'https://www.promptquorum.com/power-local-llm/mike-review',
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
    theme: 'RAG & Document Chat',
    title: 'Mike Legal AI Review: Vor dem Selbsthosten auf 2.3.0',
    seoTitle: 'Mike Legal AI Review: Vor dem Selbsthosten auf 2.3.0',
    intro: '[Mike](https://mikeoss.com), auch MikeOSS genannt, ist eine quelloffene Legal-AI-Plattform von Open Legal Products, Inc. für Dokumentenprüfung, Entwürfe und juristische Recherche. Sie können sie selbst hosten und für lokale KI an Ollama anbinden. Dieses Review stützt sich auf die offizielle Website und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Mike weder installiert noch getestet.',
    metaDescription: 'Mike ist eine quelloffene Legal-AI-Plattform, selbst hostbar mit Ollama. Version 2.3.0 schließt neun Sicherheitslücken. Setup, Datenfluss und Grenzen.',
    twitterDescription: 'Mike (MikeOSS) im Review: Dokumentenprüfung und Entwürfe für Juristen, selbst gehostet mit Ollama oder Cloud-Modellen. Vorher auf 2.3.0 aktualisieren.',
    audience: 'Juristinnen, Juristen und Legal-Operations-Teams, die wissen wollen, was das Selbsthosten von Mike verlangt, wohin Dokumente gehen und was mit der gehosteten Demo passiert ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Mike Legal AI Review',
    targetKeywords: [
      'mikeoss review',
      'mike legal ai deutsch',
      'mike open source legal ai',
      'mikeoss selbst hosten ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike ist ein selbst hostbarer Arbeitsplatz für juristische Dokumente, der seine Modelle über Ollama auf eigener Hardware betreiben kann.** **Wer selbst hostet, sollte Version 2.3.0 oder neuer nutzen und Mandantenunterlagen nicht in die öffentliche Demo laden.**',
    quickAnswerTop: {
      de: {
        question: 'Kann Mike arbeiten, ohne Dokumente an ein Cloud-Modell zu senden?',
        answer: 'Laut Hersteller ja: Wenn Sie den Stack selbst hosten und nur Ollama-Modelle nutzen, bleiben Prompts und Dokumente in dieser lokalen Modellumgebung, solange Sie keine Integrationen oder externe Telemetrie einrichten. Die standardmäßigen Fehlerberichte enthalten laut README keine Dokumentinhalte.',
        bullets: [
          'Die Einrichtung läuft über Docker Compose und das Terminal.',
          'Ollama-Modelle erscheinen ohne API-Schlüssel in der Modellauswahl.',
          'Die gehostete App ist eine Demo und kein Ort für vertrauliche Dateien.',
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
        label: 'Was ist Mike?',
        anchor: 'what-is-mike',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Projekt',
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
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'Mike ist eine MIT-lizenzierte Legal-AI-Webanwendung, mit der man Dokumente befragt, tabellarisch prüft und Änderungen entwirft, samt Add-in für Microsoft Word.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben die Software auf eigenem Rechner oder Server, laden die Dateien eines Mandats hoch, stellen Fragen und prüfen die zitierten Stellen, bevor Sie sich auf eine Antwort verlassen.',
          },
        ],
        items: [
          'Version: 2.3.0, veröffentlicht am 23. Dezember 2026; ein Hinweis auf ein veraltetes Projekt ist daher nicht nötig.',
          'Preis: Laut Hersteller fällt beim Selbsthosten keine Lizenzgebühr an; Cloud-Modelle rechnet Ihr Anbieter ab.',
          'Unternehmen: Open Legal Products, Inc.; die Nutzungsbedingungen unterliegen dem Recht des Staates New York.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasiertes Review vom 25. Dezember 2026. PromptQuorum hat nichts ausgeführt, Antwortqualität und Tempo sind daher nicht bewertet. Keine Rechtsberatung.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Erst aktualisieren:** [Version 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) behebt neun Sicherheitsprobleme, die 2.2.0 und ältere Versionen betreffen; Installationen mit Docker Compose brauchen beim Upgrade einen zusätzlichen Schritt.',
          '**Vorfall in der Demo:** Der Hersteller [berichtet](https://mikeoss.com/articles/incident-report-13-december-2026), dass bei einem Angriff am 13. Dezember 2026 API-Schlüssel kopiert wurden, die Nutzer in der gehosteten Demo gespeichert hatten. Selbst gehostete Installationen seien von diesem Angriff nicht betroffen gewesen.',
          '**Telemetrie:** Bereinigte Fehlerberichte gehen standardmäßig an das Sentry des Projekts; `SENTRY_DISABLED=true` schaltet das ab.',
          '**Wann eine Alternative passt:** [AnythingLLM](/de/power-local-llm/anythingllm-review), wenn Sie allgemeinen Dokumenten-Chat mit Desktop-Installer suchen.',
          '**Was diese Seite ergänzt:** Sicherheitsstand, Weg zu lokalen Modellen und offene Punkte an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'Was ist Mike?',
        content: [
          '**Mike bündelt Web-Oberfläche, Backend, Datenbank mit Anmeldung und Dateispeicher zu einem Stack für juristische Arbeit.** Das Projekt nennt Dokumenten-Chat mit Zitaten, tabellarische Prüfung vieler Dateien, Entwürfe mit Änderungsverfolgung, wiederverwendbare Skills und Recherche zu US-Rechtsprechung über CourtListener.',
          'Es versteht sich als Software und nicht als Rechtsberatung: Laut Nutzungsbedingungen können Ausgaben falsch sein und müssen geprüft werden.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Der vollständige Stack wird mit Docker Compose selbst gehostet; einen Desktop-Installer per Klick nennt die README nicht.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'Website',
            Bezugsweg: '[mikeoss.com](https://mikeoss.com)',
          },
          {
            Option: 'Quellcode',
            Bezugsweg: '[GitHub-Repository](https://github.com/open-legal-products/mike), MIT-Lizenz',
          },
          {
            Option: 'Selbst hosten',
            Bezugsweg: '[Deploy-Seite](https://mikeoss.com/deploy): Docker Compose oder Vercel mit Supabase',
          },
          {
            Option: 'Lokale Modelle',
            Bezugsweg: '[Anleitung zu Ollama](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsweg: '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'Die mitgelieferten Zugangsdaten und Dienste sind laut README nur für die lokale Entwicklung gedacht; der Produktivbetrieb braucht eigene Datenbank und eigenen Speicher.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Rechnen Sie mit einer Einrichtung für Entwickler, nicht mit einem App-Download.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'Werkzeuge',
            'Angaben der Quellen': 'Git, Docker mit Compose-Plugin und openssl; npm für das Skript zu den Geheimnissen',
          },
          {
            Punkt: 'Manuelle Bereitstellung',
            'Angaben der Quellen': 'Node.js 22.24 oder neuer, ein Supabase-Projekt und S3-kompatibler Speicher',
          },
          {
            Punkt: 'Modelle',
            'Angaben der Quellen': 'Ein Schlüssel für Anthropic, Gemini oder OpenAI oder ein erreichbarer Ollama-Server',
          },
          {
            Punkt: 'Alte Office-Dateien',
            'Angaben der Quellen': 'LibreOffice für .doc und .ppt',
          },
          {
            Punkt: 'Hardware',
            'Angaben der Quellen': 'Kein Minimum veröffentlicht',
          },
        ],
        note: 'Für lokale Modelle rät die Dokumentation, eines passend zum Arbeitsspeicher zu wählen; große Modelle seien langsamer, besonders bei der Tabellenprüfung.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        items: [
          '**Fragen mit Fundstelle.** Antworten zu hochgeladenen Dokumenten verweisen laut Produktseite auf Seite und Passage.',
          '**Tabellarische Prüfung.** Dieselben Fragen über viele Dokumente, mit Export nach Excel.',
          '**Word-Add-in.** Chat und nachverfolgte Änderungen direkt in Microsoft Word.',
          '**Playbooks und Skills.** Verhandlungsleitfäden werden zu Prüfregeln, Prompts lassen sich speichern.',
          '**Tool-Unterstützung zählt.** Lokale Modelle mit Tool Calling können den vollen Assistenten bedienen, andere nur den reinen Chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Bei selbst gehosteten Installationen erheben die Maintainer laut Datenschutzerklärung weder Dokumente noch Prompts oder Chats.** Konfigurierte Cloud-Anbieter erhalten, was Sie an sie senden, und Konnektoren wie Google Drive oder Slack schaffen weitere Datenwege.',
          'Die gehostete App wird als Demo beschrieben: Erklärung und Bedingungen verbieten sinngemäß das Hochladen vertraulicher, privilegierter oder personenbezogener Unterlagen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts, kein Prüfergebnis. Prüfen Sie Berufsgeheimnis und Datenschutzpflichten, bevor Sie Mandantendateien verwenden.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Rechtsteams mit jemandem, der Docker betreiben** und aktuell halten kann.',
          '**Kanzleien, die Code und Prompts einsehen wollen,** die ihre Dokumente verarbeiten.',
          '**Nicht für einen schnellen Versuch** mit vertraulichen Dateien in der öffentlichen Demo.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität.** Zitiergenauigkeit, Entwürfe und Tabellenprüfung wurden nicht getestet.',
          '**Ergebnisse mit lokalen Modellen.** Eine Liste empfohlener Ollama-Modelle oder Hardware haben wir nicht gefunden.',
          '**Lizenzangabe.** LICENSE-Datei und README nennen MIT, die Produktseite erwähnt AGPL-3.0; klären Sie das vor einer Weitergabe.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wesentlicher Unterschied',
        ],
        rows: [
          {
            App: '[Stella](/de/power-local-llm/stella-review)',
            Plattformen: 'Web, Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wesentlicher Unterschied': 'Ebenfalls ein selbst hostbarer Arbeitsplatz für Juristen mit Agent',
          },
          {
            App: '[doc.haus](/de/power-local-llm/doc-haus-review)',
            Plattformen: 'Web, selbst gehostet',
            Lizenz: 'Closed Source',
            'Wesentlicher Unterschied': 'Vom Anbieter eingerichteter Rechtsarbeitsplatz; die freie öffentliche Edition ist eingestellt',
          },
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            Lizenz: 'MIT',
            'Wesentlicher Unterschied': 'Allgemeiner Dokumenten-Chat, nicht speziell für Mandate gebaut',
          },
        ],
        note: 'Keine dieser Anwendungen wurde gegen Mike getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist mikeoss.com für Mandantenunterlagen geeignet?',
            a: 'Laut Hersteller nicht: Der gehostete Dienst ist eine Demo und soll kein vertrauliches oder Mandantenmaterial erhalten.',
          },
          {
            q: 'Ich hatte einen API-Schlüssel in der Demo gespeichert. Was tun?',
            a: 'Der Vorfallbericht rät, den Schlüssel beim Anbieter zu widerrufen und die Nutzung ab dem 13. Dezember 2026 zu prüfen.',
          },
          {
            q: 'Funktioniert das Word-Add-in mit lokalen Modellen?',
            a: 'Das Add-in nutzt dieselben Modellanbieter wie die Web-App; seine Anleitung nennt ein vom Backend erreichbares Ollama-Modell als Möglichkeit.',
          },
          {
            q: 'Wer steckt hinter Mike?',
            a: 'Open Legal Products, Inc.; die Website nennt Will Chen und Amalanand Muthukumaran als Mitgründer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mike ist eine breit angelegte quelloffene Option für Rechtsteams, die einen Docker-Stack betreiben können und lokale Modelle als Wahl wollen. Abzuwägen ist vor allem die Sicherheitslage dieses Dezembers: auf 2.3.0 aktualisieren, Offengelegtes austauschen und zuerst mit unkritischen Dateien testen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[mikeoss.com](https://mikeoss.com) mit Produkt-, Deploy-, Über-uns-, [Datenschutz-](https://mikeoss.com/privacy) und [Bedingungsseite](https://mikeoss.com/terms), gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/open-legal-products/mike): README, Lizenz und Dokumentation.',
          '[Release 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0): Sicherheitskorrekturen.',
          '[Vorfallbericht vom 13. Dezember 2026](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Stella Review](/de/power-local-llm/stella-review) — ein selbst hostbarer Arbeitsplatz für Juristen.',
          '[doc.haus Review](/de/power-local-llm/doc-haus-review) — ein Dokumenten-Arbeitsplatz eines Anbieters.',
          '[AnythingLLM Review](/de/power-local-llm/anythingllm-review) — allgemeiner Dokumenten-Chat.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'RAG & Document Chat',
    title: 'Mike Legal AI : passez en 2.3.0 avant de l’auto-héberger',
    seoTitle: 'Mike Legal AI : passez en 2.3.0 avant de l’auto-héberger',
    intro: '[Mike](https://mikeoss.com), aussi appelé MikeOSS, est une plateforme d’IA juridique open source d’Open Legal Products, Inc. pour la revue de documents, la rédaction et la recherche. Vous pouvez l’héberger vous-même et la relier à Ollama pour une IA locale. Cet avis s’appuie sur le site officiel et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mike.',
    metaDescription: 'Mike est une plateforme juridique open source, auto-hébergeable avec Ollama. La version 2.3.0 corrige neuf failles. Installation, données et limites.',
    twitterDescription: 'Avis sur Mike (MikeOSS) : revue et rédaction de documents juridiques, auto-hébergées avec Ollama ou des modèles cloud. Passez d’abord en 2.3.0.',
    audience: 'Juristes et équipes juridiques qui veulent savoir ce qu’exige l’auto-hébergement de Mike, où vont les documents et ce qui est arrivé à la démo en ligne.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mike legal AI',
    targetKeywords: [
      'mikeoss avis',
      'mike ia juridique',
      'mike open source juridique',
      'mikeoss auto-hébergé ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike est un espace auto-hébergeable pour les documents juridiques, capable d’exécuter ses modèles via Ollama sur votre matériel.** **Si vous l’hébergez, utilisez la version 2.3.0 ou plus récente, et n’envoyez aucune pièce client dans la démo publique.**',
    quickAnswerTop: {
      fr: {
        question: 'Mike peut-il fonctionner sans envoyer les documents à un modèle cloud ?',
        answer: 'Oui selon l’éditeur : en auto-hébergeant la pile et en n’utilisant que des modèles Ollama, les requêtes et les documents restent dans cet environnement local, sauf si vous configurez des intégrations ou une télémétrie externe. Selon le README, les rapports d’erreur par défaut ne contiennent aucun contenu de document.',
        bullets: [
          'L’installation passe par Docker Compose et un terminal.',
          'Les modèles Ollama apparaissent dans le sélecteur sans clé d’API.',
          'L’application hébergée est une démo, pas un lieu pour des fichiers confidentiels.',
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
        label: 'Qu’est-ce que Mike ?',
        anchor: 'what-is-mike',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions décrites par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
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
        label: 'Alternatives',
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
            text: 'Mike est une application web juridique sous licence MIT pour interroger des documents, les analyser en tableau et rédiger des modifications, avec un complément Microsoft Word.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez sur votre machine ou serveur, chargez les pièces d’un dossier, posez des questions et vérifiez les passages cités avant de vous y fier.',
          },
        ],
        items: [
          'Version : 2.3.0, publiée le 23 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.',
          'Prix : l’éditeur indique aucun droit de licence en auto-hébergement ; les modèles cloud sont facturés par votre fournisseur.',
          'Société : Open Legal Products, Inc. ; ses conditions relèvent du droit de l’État de New York.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur les sources, daté du 25 décembre 2026. PromptQuorum n’a rien exécuté : qualité et vitesse ne sont pas évaluées. Ceci n’est pas un conseil juridique.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Mettez à jour d’abord :** la [version 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) corrige neuf problèmes de sécurité touchant la 2.2.0 et les précédentes, et les installations Docker Compose exigent une étape de plus lors de la mise à niveau.',
          '**Incident sur la démo :** l’éditeur [indique](https://mikeoss.com/articles/incident-report-13-december-2026) qu’une attaque du 13 décembre 2026 a copié des clés d’API que des utilisateurs avaient enregistrées dans la démo hébergée. Selon lui, les déploiements auto-hébergés n’ont pas été touchés par cette attaque.',
          '**Télémétrie :** des rapports d’erreur épurés partent par défaut vers le Sentry du projet ; `SENTRY_DISABLED=true` les désactive.',
          '**Quand préférer une alternative :** [AnythingLLM](/fr/power-local-llm/anythingllm-review) si vous voulez un chat documentaire généraliste avec installeur de bureau.',
          '**Ce que cette page ajoute :** l’état de la sécurité, la voie des modèles locaux et les points ouverts au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'Qu’est-ce que Mike ?',
        content: [
          '**Mike réunit une interface web, un backend, une base avec authentification et un stockage de fichiers en une pile destinée au travail juridique.** Le projet cite le chat documentaire avec citations, la revue en tableau, la rédaction avec suivi des modifications, des compétences réutilisables et la jurisprudence américaine via CourtListener.',
          'Il se présente comme un logiciel et non un conseil : ses conditions précisent que les résultats peuvent être inexacts et doivent être vérifiés.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**La pile complète s’auto-héberge avec Docker Compose ; le README ne propose pas d’installeur de bureau en un clic.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[Dépôt GitHub](https://github.com/open-legal-products/mike), licence MIT',
          },
          {
            Option: 'Auto-hébergement',
            'Comment l’obtenir': '[Page de déploiement](https://mikeoss.com/deploy) : Docker Compose, ou Vercel avec Supabase',
          },
          {
            Option: 'Modèles locaux',
            'Comment l’obtenir': '[Guide Ollama](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'D’après le README, les identifiants et services fournis ne servent qu’au développement local ; la production exige votre propre base et votre stockage.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Prévoyez une installation de type développeur plutôt qu’un téléchargement d’application.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Outils',
            'Ce que disent les sources': 'Git, Docker avec le plugin Compose et openssl ; npm pour le script des secrets',
          },
          {
            'Élément': 'Déploiement manuel',
            'Ce que disent les sources': 'Node.js 22.24 ou plus, un projet Supabase et un stockage compatible S3',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Une clé Anthropic, Gemini ou OpenAI, ou un serveur Ollama accessible',
          },
          {
            'Élément': 'Anciens fichiers Office',
            'Ce que disent les sources': 'LibreOffice pour les .doc et .ppt',
          },
          {
            'Élément': 'Matériel',
            'Ce que disent les sources': 'Aucun minimum publié',
          },
        ],
        note: 'Pour les modèles locaux, la documentation conseille d’en choisir un adapté à la mémoire ; les gros modèles sont plus lents, surtout en revue tabulaire.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par le projet',
        items: [
          '**Questions sourcées.** Les réponses renvoient à la page et au passage, selon la page produit.',
          '**Revue en tableau.** Les mêmes questions sur de nombreux documents, avec export Excel.',
          '**Complément Word.** Chat et modifications suivies dans Microsoft Word.',
          '**Playbooks et compétences.** Les guides de négociation deviennent des règles de revue et les requêtes se réutilisent.',
          '**Appel d’outils.** Les modèles locaux qui le gèrent pilotent l’assistant complet, les autres se limitent au chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**En auto-hébergement, la politique de confidentialité indique que les mainteneurs ne collectent ni documents, ni requêtes, ni conversations.** Les fournisseurs cloud configurés reçoivent ce que vous leur envoyez, et les connecteurs comme Google Drive ou Slack ajoutent d’autres flux.',
          'L’application hébergée est décrite comme une démo : la politique et les conditions demandent de ne pas y déposer de contenu confidentiel, couvert par le secret ou personnel.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet, pas le résultat d’un audit. Vérifiez le secret professionnel et vos obligations de protection des données avant d’utiliser des pièces clients.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les équipes juridiques disposant d’une personne capable d’exploiter Docker** et de le tenir à jour.',
          '**Les cabinets qui veulent lire le code et les requêtes** traitant leurs documents.',
          '**Pas pour un essai express** avec des fichiers confidentiels sur la démo publique.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité.** Exactitude des citations, rédaction et revue tabulaire n’ont pas été testées.',
          '**Résultats en local.** Aucune liste de modèles Ollama ni de matériel recommandé n’a été trouvée.',
          '**Licence.** Le fichier LICENSE et le README indiquent MIT, la page produit mentionne AGPL-3.0 ; clarifiez avant de redistribuer.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Stella](/fr/power-local-llm/stella-review)',
            Plateformes: 'Web, Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'Différence principale': 'Autre espace juridique auto-hébergeable avec agent',
          },
          {
            Application: '[doc.haus](/fr/power-local-llm/doc-haus-review)',
            Plateformes: 'Web, auto-hébergé',
            Licence: 'Code fermé',
            'Différence principale': 'Espace juridique mis en place par l’éditeur ; son édition publique gratuite est retirée',
          },
          {
            Application: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            Licence: 'MIT',
            'Différence principale': 'Chat documentaire généraliste, non conçu pour les dossiers juridiques',
          },
        ],
        note: 'Aucune n’a été testée face à Mike.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'mikeoss.com convient-il aux pièces clients ?',
            a: 'Non selon l’éditeur : le service hébergé est une démo qui ne doit recevoir ni contenu confidentiel ni pièces clients.',
          },
          {
            q: 'J’avais enregistré une clé d’API dans la démo. Que faire ?',
            a: 'Le rapport d’incident demande de la révoquer chez le fournisseur et de contrôler l’usage depuis le 13 décembre 2026.',
          },
          {
            q: 'Le complément Word marche-t-il avec des modèles locaux ?',
            a: 'Il utilise les mêmes fournisseurs que l’application web, et son guide cite un modèle Ollama accessible au backend.',
          },
          {
            q: 'Qui développe Mike ?',
            a: 'Open Legal Products, Inc. ; le site nomme Will Chen et Amalanand Muthukumaran comme cofondateurs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mike est une option open source étendue pour les équipes juridiques capables d’exploiter une pile Docker et voulant pouvoir rester en local. Le point à peser est la sécurité de ce mois de décembre : passez en 2.3.0, renouvelez tout secret exposé et testez d’abord avec des fichiers non sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[mikeoss.com](https://mikeoss.com), pages produit, déploiement, à propos, [confidentialité](https://mikeoss.com/privacy) et [conditions](https://mikeoss.com/terms), lues le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/open-legal-products/mike) : README, licence et documentation.',
          '[Version 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) : correctifs de sécurité.',
          '[Rapport d’incident du 13 décembre 2026](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Stella](/fr/power-local-llm/stella-review) — un espace juridique auto-hébergeable.',
          '[Avis sur doc.haus](/fr/power-local-llm/doc-haus-review) — un espace documentaire juridique proposé par un éditeur.',
          '[Avis sur AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat documentaire généraliste.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'RAG & Document Chat',
    title: 'Mike Legal AI: actualiza a 2.3.0 antes de alojarlo',
    seoTitle: 'Mike Legal AI: actualiza a 2.3.0 antes de alojarlo',
    intro: '[Mike](https://mikeoss.com), también llamado MikeOSS, es una plataforma legal de código abierto de Open Legal Products, Inc. para revisar documentos, redactar e investigar. Puedes alojarla tú mismo y conectarla con Ollama para usar IA local. Este análisis se basa en la web oficial y el repositorio de GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mike.',
    metaDescription: 'Mike es una plataforma legal de código abierto que puedes alojar con Ollama. La versión 2.3.0 corrige nueve fallos. Instalación, datos y límites.',
    twitterDescription: 'Análisis de Mike (MikeOSS): revisión y redacción de documentos legales, autoalojado con Ollama o modelos en la nube. Actualiza antes a la 2.3.0.',
    audience: 'Abogados y equipos legales que quieren saber qué exige alojar Mike, adónde van los documentos y qué pasó con la demo en línea.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis Mike legal AI',
    targetKeywords: [
      'mikeoss opiniones',
      'mike ia legal',
      'mike código abierto legal',
      'mikeoss autoalojado ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike es un espacio autoalojable para documentos legales que puede ejecutar sus modelos con Ollama en tu propio equipo.** **Si lo alojas, usa la versión 2.3.0 o posterior y no subas material de clientes a la demo pública.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Mike funcionar sin enviar documentos a un modelo en la nube?',
        answer: 'Sí, según el fabricante: si alojas la pila y usas solo modelos de Ollama, las consultas y los documentos se quedan en ese entorno local, salvo que configures integraciones o telemetría externa. Según el README, los informes de error por defecto no incluyen contenido de documentos.',
        bullets: [
          'La instalación usa Docker Compose y la terminal.',
          'Los modelos de Ollama aparecen en el selector sin clave de API.',
          'La aplicación alojada es una demo, no un lugar para archivos confidenciales.',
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
        label: '¿Qué es Mike?',
        anchor: 'what-is-mike',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones que describe el proyecto',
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
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'Mike es una aplicación web legal con licencia MIT para preguntar a documentos, revisarlos en tablas y redactar cambios, con complemento para Microsoft Word.',
          },
          {
            type: 'plain-terms',
            text: 'La ejecutas en tu equipo o servidor, subes los archivos de un asunto, haces preguntas y compruebas los pasajes citados antes de fiarte de la respuesta.',
          },
        ],
        items: [
          'Versión: 2.3.0, publicada el 23 de diciembre de 2026, así que no procede aviso de proyecto abandonado.',
          'Precio: según el fabricante no hay cuota de licencia al autoalojar; los modelos en la nube los cobra tu proveedor.',
          'Empresa: Open Legal Products, Inc.; sus condiciones se rigen por la ley del estado de Nueva York.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes del 25 de diciembre de 2026. PromptQuorum no ha ejecutado nada, por lo que no valora calidad ni velocidad. No es asesoramiento jurídico.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Actualiza primero:** la [versión 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) corrige nueve problemas de seguridad que afectan a la 2.2.0 y anteriores, y las instalaciones con Docker Compose necesitan un paso extra al actualizar.',
          '**Incidente en la demo:** el fabricante [informa](https://mikeoss.com/articles/incident-report-13-december-2026) de que un ataque del 13 de diciembre de 2026 copió claves de API que los usuarios habían guardado en la demo alojada. Afirma que ese ataque no afectó a las instalaciones autoalojadas.',
          '**Telemetría:** por defecto se envían informes de error depurados al Sentry del proyecto; `SENTRY_DISABLED=true` los desactiva.',
          '**Cuándo conviene otra opción:** [AnythingLLM](/es/power-local-llm/anythingllm-review) si buscas un chat de documentos general con instalador de escritorio.',
          '**Qué aporta esta página:** el estado de la seguridad, la vía de los modelos locales y los puntos abiertos en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: '¿Qué es Mike?',
        content: [
          '**Mike reúne interfaz web, backend, base de datos con inicio de sesión y almacenamiento de archivos en una pila para el trabajo jurídico.** El proyecto cita chat con documentos y citas, revisión en tablas, redacción con control de cambios, habilidades reutilizables y jurisprudencia de EE. UU. mediante CourtListener.',
          'Se presenta como software y no como asesoramiento: sus condiciones dicen que los resultados pueden ser inexactos y hay que verificarlos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La pila completa se autoaloja con Docker Compose; el README no ofrece instalador de escritorio de un clic.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[Repositorio de GitHub](https://github.com/open-legal-products/mike), licencia MIT',
          },
          {
            Opción: 'Autoalojamiento',
            'Cómo conseguirlo': '[Página de despliegue](https://mikeoss.com/deploy): Docker Compose o Vercel con Supabase',
          },
          {
            Opción: 'Modelos locales',
            'Cómo conseguirlo': '[Guía de Ollama](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo conseguirlo': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'Según el README, las credenciales y servicios incluidos solo sirven para desarrollo local; en producción necesitas tu propia base de datos y almacenamiento.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Cuenta con una instalación de tipo desarrollador, no con descargar una app.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Herramientas',
            'Qué dicen las fuentes': 'Git, Docker con el plugin Compose y openssl; npm para el script de secretos',
          },
          {
            Elemento: 'Despliegue manual',
            'Qué dicen las fuentes': 'Node.js 22.24 o posterior, un proyecto Supabase y almacenamiento compatible con S3',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Una clave de Anthropic, Gemini u OpenAI, o un servidor Ollama accesible',
          },
          {
            Elemento: 'Archivos de Office antiguos',
            'Qué dicen las fuentes': 'LibreOffice para .doc y .ppt',
          },
          {
            Elemento: 'Hardware',
            'Qué dicen las fuentes': 'No se publica un mínimo',
          },
        ],
        note: 'Para modelos locales, la documentación aconseja elegir uno que quepa en la memoria; los modelos grandes van más lentos, sobre todo en la revisión en tablas.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que describe el proyecto',
        items: [
          '**Preguntar con cita.** Las respuestas remiten a la página y el pasaje, según la página del producto.',
          '**Revisión en tabla.** Las mismas preguntas sobre muchos documentos, con exportación a Excel.',
          '**Complemento de Word.** Chat y cambios controlados dentro de Microsoft Word.',
          '**Playbooks y habilidades.** Las guías de negociación se vuelven reglas de revisión y las consultas se reutilizan.',
          '**Uso de herramientas.** Los modelos locales que lo admiten manejan el asistente completo; los demás se quedan en el chat.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**En instalaciones autoalojadas, la política de privacidad dice que los mantenedores no recogen documentos, consultas ni conversaciones.** Los proveedores en la nube que configures reciben lo que les envíes, y conectores como Google Drive o Slack añaden otras vías de datos.',
          'La aplicación alojada se describe como una demo: la política y las condiciones piden no subir material confidencial, protegido por secreto profesional o personal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto, no el resultado de una auditoría. Comprueba tu secreto profesional y tus obligaciones de protección de datos antes de usar archivos de clientes.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos legales con alguien que pueda gestionar Docker** y mantenerlo al día.',
          '**Despachos que quieren leer el código y las instrucciones** que procesan sus documentos.',
          '**No para una prueba rápida** con archivos confidenciales en la demo pública.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad.** No se probaron la exactitud de las citas, la redacción ni la revisión en tabla.',
          '**Resultados en local.** No encontramos lista de modelos de Ollama ni de hardware recomendado.',
          '**Licencia.** El archivo LICENSE y el README dicen MIT, mientras la página del producto menciona AGPL-3.0; confírmalo antes de redistribuir.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Stella](/es/power-local-llm/stella-review)',
            Plataformas: 'Web, Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Diferencia principal': 'Otro espacio legal autoalojable con agente',
          },
          {
            App: '[doc.haus](/es/power-local-llm/doc-haus-review)',
            Plataformas: 'Web, autoalojada',
            Licencia: 'Código cerrado',
            'Diferencia principal': 'Espacio legal que instala el proveedor; su edición pública gratuita está retirada',
          },
          {
            App: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            Licencia: 'MIT',
            'Diferencia principal': 'Chat de documentos general, no pensado para asuntos legales',
          },
        ],
        note: 'Ninguna se probó frente a Mike.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Sirve mikeoss.com para documentos de clientes?',
            a: 'No, según el fabricante: el servicio alojado es una demo y no debe recibir material confidencial ni de clientes.',
          },
          {
            q: 'Guardé una clave de API en la demo. ¿Qué hago?',
            a: 'El informe del incidente pide revocarla en el proveedor y revisar el consumo desde el 13 de diciembre de 2026.',
          },
          {
            q: '¿Funciona el complemento de Word con modelos locales?',
            a: 'Usa los mismos proveedores que la aplicación web, y su guía menciona un modelo de Ollama accesible para el backend.',
          },
          {
            q: '¿Quién hace Mike?',
            a: 'Open Legal Products, Inc.; la web nombra a Will Chen y Amalanand Muthukumaran como cofundadores.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mike es una opción amplia de código abierto para equipos legales capaces de mantener una pila Docker y que quieren poder trabajar en local. Lo que hay que sopesar es la seguridad de este diciembre: actualiza a la 2.3.0, cambia cualquier secreto expuesto y prueba primero con archivos no sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[mikeoss.com](https://mikeoss.com), con sus páginas de producto, despliegue, sobre nosotros, [privacidad](https://mikeoss.com/privacy) y [condiciones](https://mikeoss.com/terms), consultadas el 25 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/open-legal-products/mike): README, licencia y documentación.',
          '[Versión 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0): correcciones de seguridad.',
          '[Informe del incidente del 13 de diciembre de 2026](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Stella](/es/power-local-llm/stella-review) — un espacio legal autoalojable.',
          '[Análisis de doc.haus](/es/power-local-llm/doc-haus-review) — un espacio de documentos legales de un proveedor.',
          '[Análisis de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat de documentos general.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'Mike Legal AI: atualize para 2.3.0 antes de hospedar',
    seoTitle: 'Mike Legal AI: atualize para 2.3.0 antes de hospedar',
    intro: '[Mike](https://mikeoss.com), também chamado MikeOSS, é uma plataforma jurídica de código aberto da Open Legal Products, Inc. para revisar documentos, redigir e pesquisar. Você pode hospedá-la por conta própria e conectá-la ao Ollama para usar IA local. Esta análise se baseia no site oficial e no repositório do GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Mike.',
    metaDescription: 'Mike é uma plataforma jurídica de código aberto que você hospeda com Ollama. A versão 2.3.0 corrige nove falhas. Instalação, dados e limites.',
    twitterDescription: 'Análise do Mike (MikeOSS): revisão e redação de documentos jurídicos, auto-hospedado com Ollama ou modelos na nuvem. Atualize antes para a 2.3.0.',
    audience: 'Advogados e equipes jurídicas que querem saber o que exige hospedar o Mike, para onde vão os documentos e o que aconteceu com a demo on-line.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise Mike legal AI',
    targetKeywords: [
      'mikeoss análise',
      'mike ia jurídica',
      'mike código aberto jurídico',
      'mikeoss auto-hospedado ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike é um espaço auto-hospedável para documentos jurídicos que pode rodar seus modelos pelo Ollama no seu próprio equipamento.** **Se você hospedar, use a versão 2.3.0 ou mais nova e não envie material de clientes para a demo pública.**',
    quickAnswerTop: {
      pt: {
        question: 'O Mike funciona sem enviar documentos a um modelo na nuvem?',
        answer: 'Sim, segundo o fabricante: hospedando a pilha e usando apenas modelos do Ollama, os prompts e documentos ficam nesse ambiente local, a menos que você configure integrações ou telemetria externa. Segundo o README, os relatórios de erro padrão não levam conteúdo de documentos.',
        bullets: [
          'A instalação usa Docker Compose e terminal.',
          'Modelos do Ollama aparecem no seletor sem chave de API.',
          'O aplicativo hospedado é uma demo, não um lugar para arquivos confidenciais.',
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
        label: 'O que é o Mike?',
        anchor: 'what-is-mike',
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
        label: 'Recursos descritos pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não pudemos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'O Mike é um aplicativo web jurídico com licença MIT para perguntar a documentos, revisá-los em tabelas e redigir alterações, com suplemento para Microsoft Word.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa no seu computador ou servidor, envia os arquivos de um caso, faz perguntas e confere os trechos citados antes de confiar na resposta.',
          },
        ],
        items: [
          'Versão: 2.3.0, lançada em 23 de dezembro de 2026, portanto não cabe aviso de projeto parado.',
          'Preço: segundo o fabricante não há taxa de licença na auto-hospedagem; os modelos na nuvem são cobrados pelo seu provedor.',
          'Empresa: Open Legal Products, Inc.; os termos seguem a lei do estado de Nova York.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, de 25 de dezembro de 2026. O PromptQuorum não executou nada, por isso não avalia qualidade nem velocidade. Não é aconselhamento jurídico.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Atualize primeiro:** a [versão 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) corrige nove problemas de segurança que afetam a 2.2.0 e anteriores, e instalações com Docker Compose precisam de um passo extra na atualização.',
          '**Incidente na demo:** o fabricante [informa](https://mikeoss.com/articles/incident-report-13-december-2026) que um ataque em 13 de dezembro de 2026 copiou chaves de API que usuários tinham salvo na demo hospedada. Segundo ele, instalações auto-hospedadas não foram afetadas por esse ataque.',
          '**Telemetria:** relatórios de erro filtrados vão por padrão para o Sentry do projeto; `SENTRY_DISABLED=true` desativa.',
          '**Quando outra opção serve melhor:** [AnythingLLM](/pt/power-local-llm/anythingllm-review) se você quer um chat de documentos genérico com instalador para desktop.',
          '**O que esta página acrescenta:** a situação de segurança, o caminho dos modelos locais e os pontos em aberto num só lugar.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'O que é o Mike?',
        content: [
          '**O Mike reúne interface web, backend, banco de dados com login e armazenamento de arquivos em uma pilha para o trabalho jurídico.** O projeto cita chat com documentos e citações, revisão em tabelas, redação com controle de alterações, habilidades reutilizáveis e jurisprudência dos EUA via CourtListener.',
          'Ele se apresenta como software, não como aconselhamento: os termos dizem que os resultados podem estar errados e precisam ser verificados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A pilha completa é auto-hospedada com Docker Compose; o README não traz instalador de desktop de um clique.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site',
            'Como obter': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[Repositório no GitHub](https://github.com/open-legal-products/mike), licença MIT',
          },
          {
            Opção: 'Auto-hospedagem',
            'Como obter': '[Página de implantação](https://mikeoss.com/deploy): Docker Compose ou Vercel com Supabase',
          },
          {
            Opção: 'Modelos locais',
            'Como obter': '[Guia do Ollama](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'Segundo o README, as credenciais e os serviços incluídos servem só para desenvolvimento local; em produção você precisa de banco e armazenamento próprios.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Conte com uma instalação de desenvolvedor, não com o download de um app.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Ferramentas',
            'O que dizem as fontes': 'Git, Docker com o plugin Compose e openssl; npm para o script de segredos',
          },
          {
            Item: 'Implantação manual',
            'O que dizem as fontes': 'Node.js 22.24 ou superior, um projeto Supabase e armazenamento compatível com S3',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'Uma chave da Anthropic, Gemini ou OpenAI, ou um servidor Ollama acessível',
          },
          {
            Item: 'Arquivos antigos do Office',
            'O que dizem as fontes': 'LibreOffice para .doc e .ppt',
          },
          {
            Item: 'Hardware',
            'O que dizem as fontes': 'Nenhum mínimo publicado',
          },
        ],
        note: 'Para modelos locais, a documentação recomenda escolher um que caiba na memória; modelos grandes são mais lentos, sobretudo na revisão em tabela.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos descritos pelo projeto',
        items: [
          '**Perguntas com citação.** As respostas apontam para a página e o trecho, segundo a página do produto.',
          '**Revisão em tabela.** As mesmas perguntas em muitos documentos, com exportação para Excel.',
          '**Suplemento do Word.** Chat e alterações controladas dentro do Microsoft Word.',
          '**Playbooks e habilidades.** Guias de negociação viram regras de revisão e prompts são reaproveitados.',
          '**Uso de ferramentas.** Modelos locais com esse suporte conduzem o assistente completo; os demais ficam no chat simples.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Em instalações auto-hospedadas, a política de privacidade diz que os mantenedores não coletam documentos, prompts nem conversas.** Os provedores de nuvem configurados recebem o que você envia, e conectores como Google Drive ou Slack criam outros fluxos.',
          'O aplicativo hospedado é descrito como demo: a política e os termos pedem para não enviar material confidencial, sigiloso ou pessoal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto, não o resultado de uma auditoria. Verifique o sigilo profissional e suas obrigações de proteção de dados antes de usar arquivos de clientes.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Equipes jurídicas com alguém capaz de operar Docker** e mantê-lo atualizado.',
          '**Escritórios que querem ler o código e os prompts** que tratam seus documentos.',
          '**Não para um teste rápido** com arquivos confidenciais na demo pública.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não pudemos verificar',
        items: [
          '**Qualidade.** Precisão das citações, redação e revisão em tabela não foram testadas.',
          '**Resultados locais.** Não encontramos lista de modelos do Ollama nem de hardware recomendado.',
          '**Licença.** O arquivo LICENSE e o README dizem MIT, mas a página do produto menciona AGPL-3.0; confirme antes de redistribuir.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Stella](/pt/power-local-llm/stella-review)',
            Plataformas: 'Web, Mac, Windows, Linux',
            Licença: 'Apache-2.0',
            'Principal diferença': 'Outro espaço jurídico auto-hospedável com agente',
          },
          {
            App: '[doc.haus](/pt/power-local-llm/doc-haus-review)',
            Plataformas: 'Web, auto-hospedado',
            Licença: 'Código fechado',
            'Principal diferença': 'Espaço jurídico configurado pelo fornecedor; a edição pública gratuita foi retirada',
          },
          {
            App: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            Licença: 'MIT',
            'Principal diferença': 'Chat de documentos genérico, não feito para casos jurídicos',
          },
        ],
        note: 'Nenhuma foi testada contra o Mike.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O mikeoss.com serve para documentos de clientes?',
            a: 'Não, segundo o fabricante: o serviço hospedado é uma demo e não deve receber material confidencial nem de clientes.',
          },
          {
            q: 'Salvei uma chave de API na demo. E agora?',
            a: 'O relatório do incidente pede para revogá-la no provedor e conferir o uso desde 13 de dezembro de 2026.',
          },
          {
            q: 'O suplemento do Word funciona com modelos locais?',
            a: 'Ele usa os mesmos provedores do app web, e o guia cita um modelo do Ollama acessível pelo backend.',
          },
          {
            q: 'Quem faz o Mike?',
            a: 'Open Legal Products, Inc.; o site cita Will Chen e Amalanand Muthukumaran como cofundadores.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Mike é uma opção ampla de código aberto para equipes jurídicas que conseguem manter uma pilha Docker e querem a escolha de rodar local. O ponto a pesar é a segurança deste dezembro: atualize para a 2.3.0, troque qualquer segredo exposto e teste primeiro com arquivos não sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[mikeoss.com](https://mikeoss.com), com as páginas de produto, implantação, sobre, [privacidade](https://mikeoss.com/privacy) e [termos](https://mikeoss.com/terms), lidas em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/open-legal-products/mike): README, licença e documentação.',
          '[Versão 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0): correções de segurança.',
          '[Relatório do incidente de 13 de dezembro de 2026](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Stella](/pt/power-local-llm/stella-review) — um espaço jurídico auto-hospedável.',
          '[Análise do doc.haus](/pt/power-local-llm/doc-haus-review) — um espaço de documentos jurídicos de um fornecedor.',
          '[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat de documentos genérico.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'RAG & Document Chat',
    title: 'Mike法務AIレビュー：自社運用は2.3.0に更新してから',
    seoTitle: 'Mike法務AIレビュー：自社運用は2.3.0に更新してから',
    intro: '[Mike](https://mikeoss.com)（MikeOSS）は、Open Legal Products, Inc.が公開するオープンソースの法務AIプラットフォームで、文書の確認、起案、リサーチに使います。自社でホストし、Ollamaに接続してローカルAIとして使えます。このレビューは2026年12月25日に読んだ公式サイトとGitHubリポジトリに基づきます。PromptQuorumはMikeを導入も検証もしていません。',
    metaDescription: 'Mikeはオープンソースの法務AI基盤で、Ollamaと組み合わせて自社運用できます。2.3.0は9件のセキュリティ問題を修正。導入条件、データの流れ、未確認点をまとめました。',
    twitterDescription: 'Mike（MikeOSS）レビュー。法務文書の確認と起案を、Ollamaかクラウドモデルで自社運用。使う前に2.3.0へ更新してください。',
    audience: 'Mikeの自社運用に何が必要か、文書がどこへ送られるか、公開デモで何が起きたかを知りたい法務担当者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Mike 法務AI レビュー',
    targetKeywords: [
      'mikeoss レビュー',
      'mike 法務ai',
      'mike オープンソース リーガルai',
      'mikeoss セルフホスト ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mikeは法務文書向けの自社運用できるワークスペースで、Ollamaを通じて手元のハードウェアでモデルを動かせます。** **自社で運用するなら2.3.0以降を使い、公開デモには依頼者の資料を入れないでください。**',
    quickAnswerTop: {
      ja: {
        question: 'クラウドモデルに文書を送らずにMikeを使えますか。',
        answer: '開発元によれば可能です。一式を自社でホストしOllamaのモデルだけを使えば、連携や外部テレメトリを設定しない限り、プロンプトと文書はそのローカル環境にとどまります。READMEによれば、初期設定のエラー報告に文書の内容は含まれません。',
        bullets: [
          '導入にはDocker Composeとターミナル操作が必要です。',
          'Ollamaのモデルは APIキーなしで選択欄に表示されます。',
          '公開版のアプリはデモで、機密ファイルを置く場所ではありません。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐに分かる答え',
        anchor: 'quick-answer',
      },
      {
        label: '導入前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Mikeとは',
        anchor: 'what-is-mike',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
      },
      {
        label: 'プロジェクトが説明する機能',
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
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: 'ほかの選択肢',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: 'まとめ',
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
            text: 'Mikeは文書への質問、表形式の確認、修正案の起案ができるMITライセンスの法務向けWebアプリで、Microsoft Wordのアドインもあります。',
          },
          {
            type: 'plain-terms',
            text: '自分のPCやサーバーで動かし、案件のファイルを読み込んで質問し、答えを使う前に引用箇所を確認します。',
          },
        ],
        items: [
          'バージョン：2.3.0（2026年12月23日公開）。更新停止の警告は不要です。',
          '料金：開発元によれば自社運用にライセンス料はありません。クラウドモデルの利用料は各事業者から請求されます。',
          '運営会社：Open Legal Products, Inc.。利用規約の準拠法はニューヨーク州法です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の資料に基づくレビューです。何も実行していないため、回答の質や速度は評価していません。法的助言ではありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '導入前の確認',
        items: [
          '**まず更新：**[2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0)は2.2.0以前に影響する9件のセキュリティ問題を修正しています。Docker Composeで導入済みの場合は更新時に追加の手順があります。',
          '**デモでの事故：**開発元の[報告](https://mikeoss.com/articles/incident-report-13-december-2026)によると、2026年12月13日の攻撃で、利用者が公開デモに保存したAPIキーが複製されました。自社運用の環境はこの攻撃の影響を受けなかったとしています。',
          '**テレメトリ：**内容を除いたエラー報告が初期設定でプロジェクトのSentryに送られます。`SENTRY_DISABLED=true`で停止できます。',
          '**別の製品が合う場合：**デスクトップ用インストーラー付きの汎用文書チャットなら[AnythingLLM](/ja/power-local-llm/anythingllm-review)。',
          '**このページの付加価値：**セキュリティの現状、ローカルモデルの使い方、未確認点を一か所にまとめています。',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'Mikeとは',
        content: [
          '**Mikeは、Web画面、バックエンド、認証付きデータベース、ファイル保存を一式にした法務向けの基盤です。** プロジェクトは引用付きの文書チャット、複数文書の表形式レビュー、変更履歴付きの起案、再利用できるスキル、CourtListenerによる米国判例検索を挙げています。',
          'ソフトウェアであり法的助言ではないとされ、利用規約は出力が不正確な場合があるため利用者が確認すべきだと定めています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**一式はDocker Composeで自社運用します。READMEにワンクリックのデスクトップ版インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHubリポジトリ](https://github.com/open-legal-products/mike)（MITライセンス）',
          },
          {
            '項目': '自社運用',
            '入手先': '[デプロイ案内](https://mikeoss.com/deploy)：Docker Compose、またはVercelとSupabase',
          },
          {
            '項目': 'ローカルモデル',
            '入手先': '[Ollamaの設定手順](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'READMEによれば、同梱の認証情報とサービスはローカル開発専用です。本番運用には自前のデータベースと保存先が必要です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '必要な環境',
        content: [
          '**アプリを落とすだけではなく、開発者向けの構築作業を見込んでください。**',
        ],
        columns: [
          '項目',
          '資料の記載',
        ],
        rows: [
          {
            '項目': 'ツール',
            '資料の記載': 'Git、Composeプラグイン付きDocker、openssl。秘密値の作成スクリプトにnpm',
          },
          {
            '項目': '手動デプロイ',
            '資料の記載': 'Node.js 22.24以降、Supabaseプロジェクト、S3互換ストレージ',
          },
          {
            '項目': 'モデル',
            '資料の記載': 'Anthropic、Gemini、OpenAIのキー、または接続できるOllamaサーバー',
          },
          {
            '項目': '旧形式のOfficeファイル',
            '資料の記載': '.docと.pptにはLibreOffice',
          },
          {
            '項目': 'ハードウェア',
            '資料の記載': '最低条件の公表なし',
          },
        ],
        note: 'ローカルモデルはメモリに収まるものを選ぶよう案内されています。大きいモデルは遅く、特に表形式レビューで顕著だとされています。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        items: [
          '**引用付きの質問。** 製品ページによれば、回答は該当ページと箇所を示します。',
          '**表形式レビュー。** 多数の文書に同じ質問を行い、Excelに出力できます。',
          '**Wordアドイン。** Microsoft Word内でチャットと変更履歴付きの編集ができます。',
          '**プレイブックとスキル。** 交渉指針をレビュー規則にし、指示文を再利用できます。',
          '**ツール呼び出し対応が重要。** 対応するローカルモデルは全機能を使え、非対応のモデルは通常のチャットに限られます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、自社運用では保守者は文書、プロンプト、会話を収集しません。** 設定したクラウド事業者には送った内容が届き、Google DriveやSlackなどの連携は経路を増やします。',
          '公開版アプリはデモとされ、ポリシーと規約は機密情報、秘匿特権のある情報、個人情報を載せないよう求めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクト側の説明であり、監査結果ではありません。依頼者のファイルを使う前に、守秘義務と個人情報保護の義務を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**Dockerを運用し更新できる担当者がいる**法務チーム。',
          '**文書を扱うコードと指示文を自分で確認したい**事務所。',
          '**公開デモで機密ファイルを手早く試す用途には向きません。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**品質。** 引用の正確さ、起案、表形式レビューは検証していません。',
          '**ローカルモデルでの結果。** 推奨するOllamaモデルやハードウェアの一覧は見つかりませんでした。日本語の法律文書での性能についての記載も確認できていません。',
          '**ライセンス表記。** LICENSEファイルとREADMEはMIT、製品ページはAGPL-3.0と書いています。再配布の前に確認してください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ほかの選択肢',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Stella](/ja/power-local-llm/stella-review)',
            '対応環境': 'Web、Mac、Windows、Linux',
            'ライセンス': 'Apache-2.0',
            '主な違い': '同じく自社運用できるエージェント付き法務ワークスペース',
          },
          {
            'アプリ': '[doc.haus](/ja/power-local-llm/doc-haus-review)',
            '対応環境': 'Web、自社運用',
            'ライセンス': '非公開ソース',
            '主な違い': '提供元が導入する法務ワークスペース。無料の公開版は終了',
          },
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '対応環境': 'Mac、Windows、Linux、Web',
            'ライセンス': 'MIT',
            '主な違い': '汎用の文書チャットで法務案件専用ではない',
          },
        ],
        note: 'いずれもMikeと比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'mikeoss.comに依頼者の文書を載せてもよいですか。',
            a: '開発元は不可としています。公開版はデモで、機密や依頼者の資料は入れない決まりです。',
          },
          {
            q: 'デモにAPIキーを保存していました。どうすべきですか。',
            a: '事故報告は、事業者側でキーを失効させ、2026年12月13日以降の利用状況を確認するよう求めています。',
          },
          {
            q: 'Wordアドインはローカルモデルで使えますか。',
            a: 'Web版と同じモデル提供元を使い、手順書はバックエンドから接続できるOllamaモデルを選択肢に挙げています。',
          },
          {
            q: '開発元はどこですか。',
            a: 'Open Legal Products, Inc.です。公式サイトは共同創業者としてWill Chen氏とAmalanand Muthukumaran氏を挙げています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Mikeは、Docker一式を運用でき、ローカルモデルも選びたい法務チームにとって幅広いオープンソースの選択肢です。判断の鍵は今年12月のセキュリティ状況です。2.3.0に更新し、漏れた可能性のある秘密値を入れ替え、まず機密でないファイルで試してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[mikeoss.com](https://mikeoss.com)の製品、デプロイ、会社紹介、[プライバシー](https://mikeoss.com/privacy)、[利用規約](https://mikeoss.com/terms)の各ページ（2026年12月25日閲覧）。',
          '[GitHubリポジトリ](https://github.com/open-legal-products/mike)：README、ライセンス、文書。',
          '[リリース2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0)：セキュリティ修正。',
          '[2026年12月13日の事故報告](https://mikeoss.com/articles/incident-report-13-december-2026)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Stellaレビュー](/ja/power-local-llm/stella-review) — 自社運用できる法務ワークスペース。',
          '[doc.hausレビュー](/ja/power-local-llm/doc-haus-review) — 提供元が導入する法務文書ワークスペース。',
          '[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — 汎用の文書チャット。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'RAG & Document Chat',
    title: 'Mike 法律 AI 评测：自托管前请先升级到 2.3.0',
    seoTitle: 'Mike 法律 AI 评测：自托管前请先升级到 2.3.0',
    intro: '[Mike](https://mikeoss.com)（又称 MikeOSS）是 Open Legal Products, Inc. 推出的开源法律 AI 平台，用于文件审阅、起草和法律检索。你可以自行托管，并连接 Ollama 使用本地 AI。本文依据 2026 年 12 月 25 日读取的官网和 GitHub 仓库撰写；PromptQuorum 没有安装或测试过 Mike。',
    metaDescription: 'Mike 是开源法律 AI 平台，可配合 Ollama 自行托管。2.3.0 版本修复了九个安全问题。本文核对了部署要求、数据流向、演示服务事故与尚未确认之处。',
    twitterDescription: 'Mike（MikeOSS）评测：法律文件审阅与起草，可用 Ollama 或云端模型自托管。运行前请先升级到 2.3.0。',
    audience: '想了解自托管 Mike 需要什么、文件会流向哪里、在线演示服务出过什么事的律师和法务人员。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Mike 法律 AI 评测',
    targetKeywords: [
      'mikeoss 评测',
      'mike 法律 ai',
      '开源法律 ai mike',
      'mikeoss 自托管 ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike 是可自托管的法律文件工作区，能通过 Ollama 在自己的硬件上运行模型。** **如果自行托管，请使用 2.3.0 或更高版本，并且不要把客户资料放进公开演示服务。**',
    quickAnswerTop: {
      zh: {
        question: 'Mike 能在不把文件发给云端模型的情况下使用吗？',
        answer: '开发方表示可以：自行托管整套服务并只使用 Ollama 模型时，提示词和文件会留在该本地环境内，除非你配置了集成或外部遥测。README 称默认的错误报告不含文件内容。',
        bullets: [
          '部署需要 Docker Compose 和命令行。',
          'Ollama 模型无需 API 密钥即可出现在模型列表中。',
          '在线应用是演示服务，不适合放机密文件。',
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
        label: 'Mike 是什么？',
        anchor: 'what-is-mike',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '项目介绍的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '其他选择',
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
            text: 'Mike 是采用 MIT 许可证的法律类网页应用，可向文件提问、以表格方式审阅、起草修改，并提供 Microsoft Word 加载项。',
          },
          {
            type: 'plain-terms',
            text: '在自己的电脑或服务器上运行，上传案件文件，提出问题，并在采信答案前核对引用的段落。',
          },
        ],
        items: [
          '版本：2.3.0，2026 年 12 月 23 日发布，因此无需停更提示。',
          '费用：开发方称自托管不收许可费；云端模型用量由你的服务商收费。',
          '公司：Open Legal Products, Inc.；服务条款适用纽约州法律。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于 2026 年 12 月 25 日的公开资料。PromptQuorum 未运行任何内容，故不评价回答质量和速度。本文不构成法律意见。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**先升级：**[2.3.0 版本](https://github.com/open-legal-products/mike/releases/tag/v2.3.0)修复了影响 2.2.0 及更早版本的九个安全问题，使用 Docker Compose 的安装在升级时需要多做一步。',
          '**演示服务事故：**开发方[通报](https://mikeoss.com/articles/incident-report-13-december-2026)称，2026 年 12 月 13 日的一次攻击复制了用户保存在在线演示服务中的 API 密钥。开发方表示自托管部署未受此次攻击影响。',
          '**遥测：**经过清理的错误报告默认发送到项目方的 Sentry；设置 `SENTRY_DISABLED=true` 可关闭。',
          '**何时选别的：**如果想要带桌面安装程序的通用文件对话工具，可选 [AnythingLLM](/zh/power-local-llm/anythingllm-review)。',
          '**本页补充：**把安全现状、本地模型用法和未决问题放在一处。',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'Mike 是什么？',
        content: [
          '**Mike 把网页前端、后端、带登录功能的数据库和文件存储组合成一套法律工作系统。** 项目列出了带引用的文件对话、多文件表格审阅、带修订痕迹的起草、可复用技能，以及通过 CourtListener 检索美国判例。',
          '它称自己是软件而非法律意见：服务条款说明输出可能不准确，需由用户核实。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**完整系统通过 Docker Compose 自托管；README 中没有一键式桌面安装程序。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': '官网',
            '获取途径': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            '项目': '源代码',
            '获取途径': '[GitHub 仓库](https://github.com/open-legal-products/mike)，MIT 许可证',
          },
          {
            '项目': '自托管',
            '获取途径': '[部署页面](https://mikeoss.com/deploy)：Docker Compose，或 Vercel 加 Supabase',
          },
          {
            '项目': '本地模型',
            '获取途径': '[Ollama 设置指南](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            '项目': '隐私政策',
            '获取途径': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'README 说明，内置的凭据和服务仅供本地开发；生产环境需要自备数据库和存储。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**请按开发者式部署来准备，而不是下载一个应用。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': '工具',
            '资料说明': 'Git、带 Compose 插件的 Docker 和 openssl；密钥脚本需要 npm',
          },
          {
            '项目': '手动部署',
            '资料说明': 'Node.js 22.24 或更高版本、Supabase 项目和 S3 兼容存储',
          },
          {
            '项目': '模型',
            '资料说明': 'Anthropic、Gemini 或 OpenAI 的密钥，或可访问的 Ollama 服务器',
          },
          {
            '项目': '旧版 Office 文件',
            '资料说明': '.doc 和 .ppt 需要 LibreOffice',
          },
          {
            '项目': '硬件',
            '资料说明': '未公布最低要求',
          },
        ],
        note: '对于本地模型，文档建议按内存大小选择；模型越大速度越慢，在表格审阅中尤为明显。',
      },
      features: {
        id: 'key-features',
        title: '项目介绍的功能',
        items: [
          '**带出处的问答。** 据产品页面，回答会指向具体页面和段落。',
          '**表格审阅。** 对多份文件提出同样的问题，可导出到 Excel。',
          '**Word 加载项。** 在 Microsoft Word 内对话并做修订。',
          '**审阅手册与技能。** 把谈判指引变成审阅规则，提示词可复用。',
          '**工具调用很关键。** 支持工具调用的本地模型可驱动完整助手，其他模型只能进行普通对话。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**隐私政策称，自托管安装中维护者不收集你的文件、提示词或对话。** 你配置的云端服务商会收到发送给它们的内容，Google Drive、Slack 等连接器也会增加数据通路。',
          '在线应用被定位为演示服务：政策和条款要求不要上传机密、受特权保护或个人资料。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目方的声明，并非审计结果。使用客户文件前，请核对你的保密义务和个人信息保护义务。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**有人能运维 Docker 并持续打补丁的**法务团队。',
          '**希望查看处理文件的代码和提示词的**律所。',
          '**不适合**在公开演示服务上用机密文件快速试用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**质量。** 引用准确度、起草和表格审阅均未测试。',
          '**本地模型效果。** 未找到推荐的 Ollama 模型或硬件清单。',
          '**许可证表述。** LICENSE 文件和 README 写的是 MIT，产品页面提到 AGPL-3.0；再分发前请确认。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '其他选择',
        columns: [
          '应用',
          '平台',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Stella](/zh/power-local-llm/stella-review)',
            '平台': '网页、Mac、Windows、Linux',
            '许可证': 'Apache-2.0',
            '主要区别': '同样是带智能体的可自托管法律工作区',
          },
          {
            '应用': '[doc.haus](/zh/power-local-llm/doc-haus-review)',
            '平台': '网页、自托管',
            '许可证': '闭源',
            '主要区别': '由供应商部署的法律工作区；免费公开版已停止',
          },
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '许可证': 'MIT',
            '主要区别': '通用文件对话工具，并非专为法律事务设计',
          },
        ],
        note: '以上产品均未与 Mike 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '可以把客户文件放到 mikeoss.com 吗？',
            a: '开发方表示不可以：在线服务是演示版，不应接收机密或客户资料。',
          },
          {
            q: '我在演示服务里保存过 API 密钥，怎么办？',
            a: '事故通报要求到服务商处撤销该密钥，并检查 2026 年 12 月 13 日以来的用量。',
          },
          {
            q: 'Word 加载项能用本地模型吗？',
            a: '它与网页版使用相同的模型来源，说明文档把后端可访问的 Ollama 模型列为选项之一。',
          },
          {
            q: 'Mike 由谁开发？',
            a: 'Open Legal Products, Inc.；官网列出 Will Chen 和 Amalanand Muthukumaran 为联合创始人。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对于能运维 Docker 系统、并希望保留本地模型选项的法务团队，Mike 是功能面较广的开源选择。需要权衡的是今年 12 月的安全情况：升级到 2.3.0，更换可能泄露的密钥，先用非敏感文件试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[mikeoss.com](https://mikeoss.com) 的产品、部署、关于、[隐私](https://mikeoss.com/privacy)和[条款](https://mikeoss.com/terms)页面，2026 年 12 月 25 日读取。',
          '[GitHub 仓库](https://github.com/open-legal-products/mike)：README、许可证和文档。',
          '[2.3.0 版本](https://github.com/open-legal-products/mike/releases/tag/v2.3.0)：安全修复。',
          '[2026 年 12 月 13 日事故通报](https://mikeoss.com/articles/incident-report-13-december-2026)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Stella 评测](/zh/power-local-llm/stella-review) — 可自托管的法律工作区。',
          '[doc.haus 评测](/zh/power-local-llm/doc-haus-review) — 由供应商提供的法律文件工作区。',
          '[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 通用文件对话工具。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    theme: 'RAG & Document Chat',
    title: 'مراجعة Mike القانوني: حدّث إلى 2.3.0 قبل الاستضافة',
    seoTitle: 'مراجعة Mike القانوني: حدّث إلى 2.3.0 قبل الاستضافة',
    intro: '[Mike](https://mikeoss.com)، ويسمى أيضاً MikeOSS، منصة ذكاء اصطناعي قانونية مفتوحة المصدر من Open Legal Products, Inc. لمراجعة المستندات وصياغتها والبحث القانوني. يمكنك استضافتها بنفسك وربطها بـ Ollama لاستخدام ذكاء اصطناعي محلي. تستند هذه المراجعة إلى الموقع الرسمي ومستودع GitHub كما قرأناهما في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Mike ولم يختبره.',
    metaDescription: '‏Mike منصة قانونية مفتوحة المصدر يمكنك استضافتها مع Ollama. يصلح الإصدار 2.3.0 تسع ثغرات أمنية. راجعنا متطلبات الإعداد ومسار البيانات وما لم يتأكد.',
    twitterDescription: 'مراجعة Mike (MikeOSS): مراجعة المستندات القانونية وصياغتها باستضافة ذاتية مع Ollama أو نماذج سحابية. حدّث إلى 2.3.0 قبل تشغيله.',
    audience: 'المحامون والفرق القانونية الراغبون في معرفة ما تتطلبه استضافة Mike، وأين تذهب المستندات، وما الذي حدث في النسخة التجريبية على الإنترنت.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mike القانوني',
    targetKeywords: [
      'مراجعة mikeoss',
      'ذكاء اصطناعي قانوني mike',
      'منصة قانونية مفتوحة المصدر mike',
      'استضافة mikeoss مع ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**‏Mike مساحة عمل قانونية يمكن استضافتها ذاتياً، وتستطيع تشغيل نماذجها عبر Ollama على أجهزتك.** **إذا استضفتها فاستخدم الإصدار 2.3.0 أو أحدث، ولا ترفع ملفات العملاء إلى النسخة التجريبية العامة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Mike دون إرسال المستندات إلى نموذج سحابي؟',
        answer: 'نعم بحسب المطوّر: إذا استضفت المنظومة بنفسك واستخدمت نماذج Ollama فقط، تبقى الأوامر والمستندات في تلك البيئة المحلية ما لم تضبط تكاملات أو قياساً خارجياً عن بُعد. ويذكر ملف README أن تقارير الأخطاء الافتراضية لا تتضمن محتوى المستندات.',
        bullets: [
          'يتم الإعداد عبر Docker Compose وسطر الأوامر.',
          'تظهر نماذج Ollama في قائمة الاختيار دون مفتاح API.',
          'التطبيق المستضاف نسخة تجريبية وليس مكاناً للملفات السرية.',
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
        label: 'ما هو Mike؟',
        anchor: 'what-is-mike',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات كما يصفها المشروع',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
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
        label: 'البدائل',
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
            text: '‏Mike تطبيق ويب قانوني برخصة MIT لطرح الأسئلة على المستندات ومراجعتها في جداول وصياغة التعديلات، مع إضافة لبرنامج Microsoft Word.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على جهازك أو خادمك، وترفع ملفات القضية، وتطرح الأسئلة، ثم تتحقق من المقاطع المستشهد بها قبل الاعتماد على الإجابة.',
          },
        ],
        items: [
          'الإصدار: 2.3.0، صدر في 23 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'السعر: يقول المطوّر إنه لا توجد رسوم ترخيص للاستضافة الذاتية؛ أما النماذج السحابية فيحاسبك عليها مزوّدك.',
          'الشركة: Open Legal Products, Inc.؛ وتخضع شروطها لقانون ولاية نيويورك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة قائمة على المصادر بتاريخ 25 ديسمبر 2026. لم يشغّل PromptQuorum شيئاً، لذا لا نقيّم جودة الإجابات ولا السرعة. وليست هذه مشورة قانونية.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**حدّث أولاً:** [الإصدار 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0) يصلح تسع مشكلات أمنية تمس الإصدار 2.2.0 وما قبله، وتحتاج تثبيتات Docker Compose إلى خطوة إضافية عند الترقية.',
          '**حادثة في النسخة التجريبية:** يفيد المطوّر في [تقريره](https://mikeoss.com/articles/incident-report-13-december-2026) بأن هجوماً في 13 ديسمبر 2026 نسخ مفاتيح API كان المستخدمون قد حفظوها في النسخة المستضافة، وأن التثبيتات المستضافة ذاتياً لم تتأثر بهذا الهجوم.',
          '**القياس عن بُعد:** تُرسل تقارير أخطاء منقّاة إلى Sentry الخاص بالمشروع افتراضياً؛ ويوقفها الإعداد `SENTRY_DISABLED=true`.',
          '**متى يناسبك بديل:** اختر [AnythingLLM](/ar/power-local-llm/anythingllm-review) إن أردت محادثة مستندات عامة بمثبّت لسطح المكتب.',
          '**ما تضيفه هذه الصفحة:** الوضع الأمني ومسار النماذج المحلية والنقاط المفتوحة في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'ما هو Mike؟',
        content: [
          '**يجمع Mike واجهة ويب وخادماً خلفياً وقاعدة بيانات مع تسجيل دخول وتخزيناً للملفات في منظومة واحدة للعمل القانوني.** ويذكر المشروع محادثة المستندات مع الاستشهادات، والمراجعة الجدولية لملفات كثيرة، والصياغة مع تتبع التغييرات، ومهارات قابلة لإعادة الاستخدام، والبحث في السوابق القضائية الأمريكية عبر CourtListener.',
          'ويصف نفسه بأنه برنامج لا مشورة قانونية: تنص الشروط على أن المخرجات قد تكون غير دقيقة وعلى المستخدم التحقق منها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**تُستضاف المنظومة الكاملة ذاتياً عبر Docker Compose؛ ولا يعرض ملف README مثبّتاً لسطح المكتب بنقرة واحدة.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[مستودع GitHub](https://github.com/open-legal-products/mike)، برخصة MIT',
          },
          {
            'الخيار': 'الاستضافة الذاتية',
            'طريقة الحصول': '[صفحة النشر](https://mikeoss.com/deploy): Docker Compose أو Vercel مع Supabase',
          },
          {
            'الخيار': 'النماذج المحلية',
            'طريقة الحصول': '[دليل إعداد Ollama](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'يذكر ملف README أن بيانات الدخول والخدمات المرفقة مخصصة للتطوير المحلي فقط؛ ويحتاج التشغيل الفعلي إلى قاعدة بيانات وتخزين خاصين بك.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**توقّع إعداداً على طريقة المطورين لا مجرد تنزيل تطبيق.**',
        ],
        columns: [
          'العنصر',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'العنصر': 'الأدوات',
            'ما تقوله المصادر': 'Git وDocker مع إضافة Compose وopenssl؛ وnpm لنص توليد الأسرار',
          },
          {
            'العنصر': 'النشر اليدوي',
            'ما تقوله المصادر': 'Node.js 22.24 أو أحدث، ومشروع Supabase، وتخزين متوافق مع S3',
          },
          {
            'العنصر': 'النماذج',
            'ما تقوله المصادر': 'مفتاح Anthropic أو Gemini أو OpenAI، أو خادم Ollama يمكن الوصول إليه',
          },
          {
            'العنصر': 'ملفات Office القديمة',
            'ما تقوله المصادر': 'LibreOffice لملفات ‎.doc و‎.ppt',
          },
          {
            'العنصر': 'العتاد',
            'ما تقوله المصادر': 'لم يُنشر حد أدنى',
          },
        ],
        note: 'بالنسبة للنماذج المحلية، تنصح الوثائق باختيار نموذج يتسع له حجم الذاكرة؛ فالنماذج الكبيرة أبطأ، ولا سيما في المراجعة الجدولية.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يصفها المشروع',
        items: [
          '**أسئلة مع استشهاد.** تشير الإجابات إلى الصفحة والمقطع، بحسب صفحة المنتج.',
          '**مراجعة جدولية.** الأسئلة نفسها على مستندات كثيرة مع التصدير إلى Excel.',
          '**إضافة Word.** محادثة وتعديلات متتبعة داخل Microsoft Word.',
          '**أدلة التفاوض والمهارات.** تتحول أدلة التفاوض إلى قواعد مراجعة ويمكن إعادة استخدام الأوامر.',
          '**دعم استدعاء الأدوات مهم.** النماذج المحلية التي تدعمه تشغّل المساعد كاملاً، وغيرها يقتصر على المحادثة العادية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**تقول سياسة الخصوصية إن المشرفين لا يجمعون مستنداتك أو أوامرك أو محادثاتك في التثبيتات المستضافة ذاتياً.** أما المزوّدون السحابيون الذين تضبطهم فيستلمون ما ترسله إليهم، وتضيف موصلات مثل Google Drive وSlack مسارات أخرى للبيانات.',
          'ويوصف التطبيق المستضاف بأنه نسخة تجريبية: تطلب السياسة والشروط عدم رفع مواد سرية أو مشمولة بالامتياز المهني أو شخصية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع وليست نتيجة تدقيق. تحقق من واجبات السر المهني وحماية البيانات قبل استخدام ملفات العملاء.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الفرق القانونية التي لديها من يدير Docker** ويبقيه محدّثاً.',
          '**المكاتب التي تريد قراءة الشيفرة والأوامر** التي تعالج مستنداتها.',
          '**لا يناسب تجربة سريعة** بملفات سرية على النسخة العامة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة.** لم تُختبر دقة الاستشهادات ولا الصياغة ولا المراجعة الجدولية.',
          '**نتائج النماذج المحلية.** لم نجد قائمة بنماذج Ollama أو عتاد موصى به.',
          '**صيغة الرخصة.** يذكر ملف LICENSE وREADME رخصة MIT بينما تشير صفحة المنتج إلى AGPL-3.0؛ تأكد قبل إعادة التوزيع.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Stella](/ar/power-local-llm/stella-review)',
            'المنصات': 'ويب وMac وWindows وLinux',
            'الرخصة': 'Apache-2.0',
            'الفرق الرئيسي': 'مساحة عمل قانونية أخرى قابلة للاستضافة الذاتية مع وكيل',
          },
          {
            'التطبيق': '[doc.haus](/ar/power-local-llm/doc-haus-review)',
            'المنصات': 'ويب، استضافة ذاتية',
            'الرخصة': 'مغلق المصدر',
            'الفرق الرئيسي': 'مساحة قانونية يجهزها المورّد؛ وقد أوقفت النسخة العامة المجانية',
          },
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'الرخصة': 'MIT',
            'الفرق الرئيسي': 'محادثة مستندات عامة غير مصممة للقضايا القانونية',
          },
        ],
        note: 'لم يُختبر أي منها مقابل Mike.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يصلح mikeoss.com لمستندات العملاء؟',
            a: 'لا بحسب المطوّر: الخدمة المستضافة نسخة تجريبية ولا ينبغي أن تستقبل مواد سرية أو ملفات عملاء.',
          },
          {
            q: 'حفظت مفتاح API في النسخة التجريبية، فماذا أفعل؟',
            a: 'يطلب تقرير الحادثة إلغاء المفتاح لدى المزوّد ومراجعة الاستهلاك منذ 13 ديسمبر 2026.',
          },
          {
            q: 'هل تعمل إضافة Word مع النماذج المحلية؟',
            a: 'تستخدم مزوّدي النماذج أنفسهم الذين يستخدمهم تطبيق الويب، ويذكر دليلها نموذج Ollama يصل إليه الخادم الخلفي.',
          },
          {
            q: 'من يطوّر Mike؟',
            a: 'شركة Open Legal Products, Inc.؛ ويسمّي الموقع Will Chen وAmalanand Muthukumaran مؤسسَين مشاركَين.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: '‏Mike خيار واسع مفتوح المصدر للفرق القانونية القادرة على تشغيل منظومة Docker والراغبة في إمكانية العمل محلياً. وما يجب وزنه هو الوضع الأمني في ديسمبر هذا: حدّث إلى 2.3.0، وبدّل أي سر ربما انكشف، وجرّب أولاً بملفات غير حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[mikeoss.com](https://mikeoss.com) بصفحات المنتج والنشر والتعريف و[الخصوصية](https://mikeoss.com/privacy) و[الشروط](https://mikeoss.com/terms)، قُرئت في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/open-legal-products/mike): ملف README والرخصة والوثائق.',
          '[الإصدار 2.3.0](https://github.com/open-legal-products/mike/releases/tag/v2.3.0): الإصلاحات الأمنية.',
          '[تقرير حادثة 13 ديسمبر 2026](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Stella](/ar/power-local-llm/stella-review) — مساحة عمل قانونية قابلة للاستضافة الذاتية.',
          '[مراجعة doc.haus](/ar/power-local-llm/doc-haus-review) — مساحة مستندات قانونية من مورّد.',
          '[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — محادثة مستندات عامة.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'RAG & Document Chat',
    title: 'Mike 법률 AI 리뷰: 자체 호스팅 전 2.3.0 업데이트',
    seoTitle: 'Mike 법률 AI 리뷰: 자체 호스팅 전 2.3.0 업데이트',
    intro: '[Mike](https://mikeoss.com)(MikeOSS)는 Open Legal Products, Inc.가 만든 오픈소스 법률 AI 플랫폼으로 문서 검토, 작성, 법률 조사에 씁니다. 직접 호스팅하고 Ollama에 연결해 로컬 AI로 사용할 수 있습니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 웹사이트와 GitHub 저장소를 바탕으로 하며, PromptQuorum은 Mike를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Mike는 Ollama와 함께 직접 호스팅할 수 있는 오픈소스 법률 AI 플랫폼입니다. 2.3.0은 보안 문제 9건을 고쳤습니다. 설치 조건과 데이터 흐름, 한계를 확인했습니다.',
    twitterDescription: 'Mike(MikeOSS) 리뷰: Ollama 또는 클라우드 모델로 자체 호스팅하는 법률 문서 검토·작성 도구입니다. 실행 전 2.3.0으로 업데이트하십시오.',
    audience: 'Mike를 직접 운영하려면 무엇이 필요한지, 문서가 어디로 가는지, 공개 데모에서 무슨 일이 있었는지 알고 싶은 법률 담당자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Mike 법률 AI 리뷰',
    targetKeywords: [
      'mikeoss 리뷰',
      'mike 법률 ai',
      '오픈소스 리걸 ai mike',
      'mikeoss 자체 호스팅 ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Mike는 직접 호스팅할 수 있는 법률 문서 작업 공간이며 Ollama를 통해 자신의 하드웨어에서 모델을 실행할 수 있습니다.** **직접 운영한다면 2.3.0 이상을 사용하고, 의뢰인 자료는 공개 데모에 올리지 마십시오.**',
    quickAnswerTop: {
      ko: {
        question: '문서를 클라우드 모델에 보내지 않고 Mike를 쓸 수 있습니까?',
        answer: '개발사에 따르면 가능합니다. 전체 구성을 직접 호스팅하고 Ollama 모델만 사용하면, 연동이나 외부 원격 측정을 설정하지 않는 한 프롬프트와 문서는 해당 로컬 환경에 남습니다. README에 따르면 기본 오류 보고에는 문서 내용이 포함되지 않습니다.',
        bullets: [
          '설치에는 Docker Compose와 터미널이 필요합니다.',
          'Ollama 모델은 API 키 없이 모델 선택 목록에 나타납니다.',
          '호스팅 앱은 데모이므로 기밀 파일을 두는 곳이 아닙니다.',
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
        label: 'Mike란 무엇인가',
        anchor: 'what-is-mike',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요 환경',
        anchor: 'requirements',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안 비교',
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
            text: 'Mike는 문서에 질문하고 표 형태로 검토하며 수정안을 작성하는 MIT 라이선스 법률 웹 앱으로, Microsoft Word 추가 기능도 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '자신의 PC나 서버에서 실행해 사건 파일을 올리고 질문한 뒤, 답을 믿기 전에 인용된 부분을 확인합니다.',
          },
        ],
        items: [
          '버전: 2.3.0, 2026년 12월 23일 출시이므로 방치 경고는 해당하지 않습니다.',
          '가격: 개발사는 자체 호스팅에 라이선스 비용이 없다고 밝힙니다. 클라우드 모델 사용료는 해당 제공사가 청구합니다.',
          '회사: Open Legal Products, Inc. 이용약관은 뉴욕주 법을 따릅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 자료를 바탕으로 한 리뷰입니다. 아무것도 실행하지 않았으므로 답변 품질과 속도는 평가하지 않습니다. 법률 자문이 아닙니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**먼저 업데이트:** [2.3.0 버전](https://github.com/open-legal-products/mike/releases/tag/v2.3.0)은 2.2.0 이하에 영향을 주는 보안 문제 9건을 고쳤으며, Docker Compose 설치는 업그레이드 때 추가 단계가 필요합니다.',
          '**데모 사고:** 개발사의 [보고](https://mikeoss.com/articles/incident-report-13-december-2026)에 따르면 2026년 12월 13일 공격으로 사용자가 호스팅 데모에 저장한 API 키가 복사되었습니다. 자체 호스팅 환경은 이 공격의 영향을 받지 않았다고 밝힙니다.',
          '**원격 측정:** 민감 정보를 걸러낸 오류 보고가 기본값으로 프로젝트의 Sentry에 전송됩니다. `SENTRY_DISABLED=true`로 끌 수 있습니다.',
          '**대안이 나은 경우:** 데스크톱 설치 파일이 있는 일반 문서 채팅이 필요하면 [AnythingLLM](/ko/power-local-llm/anythingllm-review)을 선택하십시오.',
          '**이 페이지의 추가 가치:** 보안 현황, 로컬 모델 사용 경로, 남은 확인 사항을 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-mike',
        title: 'Mike란 무엇인가',
        content: [
          '**Mike는 웹 화면, 백엔드, 로그인 기능이 있는 데이터베이스, 파일 저장소를 하나로 묶은 법률 업무용 구성입니다.** 프로젝트는 인용이 있는 문서 채팅, 여러 파일의 표 검토, 변경 내용 추적을 갖춘 작성, 재사용 가능한 스킬, CourtListener를 통한 미국 판례 조사를 소개합니다.',
          '소프트웨어일 뿐 법률 자문이 아니라고 밝히며, 약관은 결과가 부정확할 수 있어 사용자가 검증해야 한다고 정합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**전체 구성은 Docker Compose로 직접 호스팅합니다. README에는 원클릭 데스크톱 설치 파일이 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '공식 웹사이트',
            '받는 방법': '[mikeoss.com](https://mikeoss.com)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub 저장소](https://github.com/open-legal-products/mike), MIT 라이선스',
          },
          {
            '항목': '자체 호스팅',
            '받는 방법': '[배포 안내](https://mikeoss.com/deploy): Docker Compose 또는 Vercel과 Supabase',
          },
          {
            '항목': '로컬 모델',
            '받는 방법': '[Ollama 설정 안내](https://github.com/open-legal-products/mike/blob/main/docs/local-development.md)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[mikeoss.com/privacy](https://mikeoss.com/privacy)',
          },
        ],
        note: 'README에 따르면 함께 제공되는 계정 정보와 서비스는 로컬 개발용입니다. 운영 환경에는 자체 데이터베이스와 저장소가 필요합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '필요 환경',
        content: [
          '**앱 내려받기가 아니라 개발자 방식의 설치를 예상하십시오.**',
        ],
        columns: [
          '항목',
          '자료의 내용',
        ],
        rows: [
          {
            '항목': '도구',
            '자료의 내용': 'Git, Compose 플러그인이 있는 Docker, openssl. 비밀값 스크립트에는 npm',
          },
          {
            '항목': '수동 배포',
            '자료의 내용': 'Node.js 22.24 이상, Supabase 프로젝트, S3 호환 저장소',
          },
          {
            '항목': '모델',
            '자료의 내용': 'Anthropic, Gemini 또는 OpenAI 키, 혹은 접속 가능한 Ollama 서버',
          },
          {
            '항목': '구형 Office 파일',
            '자료의 내용': '.doc와 .ppt에는 LibreOffice',
          },
          {
            '항목': '하드웨어',
            '자료의 내용': '최소 사양 미공개',
          },
        ],
        note: '로컬 모델은 메모리에 맞는 것을 고르라고 안내하며, 큰 모델은 특히 표 검토에서 느리다고 설명합니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        items: [
          '**인용이 있는 질의.** 제품 페이지에 따르면 답변이 해당 페이지와 구절을 가리킵니다.',
          '**표 검토.** 여러 문서에 같은 질문을 적용하고 Excel로 내보냅니다.',
          '**Word 추가 기능.** Microsoft Word 안에서 채팅하고 변경 내용을 추적해 편집합니다.',
          '**플레이북과 스킬.** 협상 지침을 검토 규칙으로 바꾸고 프롬프트를 재사용합니다.',
          '**도구 호출 지원이 중요합니다.** 지원하는 로컬 모델은 전체 기능을 쓰고, 그렇지 않은 모델은 일반 채팅만 가능합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개인정보 처리방침은 자체 호스팅 환경에서 관리자가 문서, 프롬프트, 대화를 수집하지 않는다고 밝힙니다.** 설정한 클라우드 제공사는 보낸 내용을 받으며, Google Drive나 Slack 같은 커넥터는 데이터 경로를 더합니다.',
          '호스팅 앱은 데모로 설명되며, 방침과 약관은 기밀, 비밀유지 특권 대상, 개인정보를 올리지 말라고 요구합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명이며 감사 결과가 아닙니다. 의뢰인 파일을 쓰기 전에 비밀유지 의무와 개인정보 보호 의무를 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**Docker를 운영하고 최신 상태로 유지할 담당자가 있는** 법무팀.',
          '**문서를 처리하는 코드와 프롬프트를 직접 보고 싶은** 사무소.',
          '**공개 데모에서 기밀 파일로 빠르게 시험하려는 용도에는 맞지 않습니다.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질.** 인용 정확도, 작성, 표 검토는 시험하지 않았습니다.',
          '**로컬 모델 결과.** 권장 Ollama 모델이나 하드웨어 목록을 찾지 못했습니다. 한국어 법률 문서 성능에 관한 설명도 확인하지 못했습니다.',
          '**라이선스 표기.** LICENSE 파일과 README는 MIT, 제품 페이지는 AGPL-3.0을 언급합니다. 재배포 전에 확인하십시오.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안 비교',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Stella](/ko/power-local-llm/stella-review)',
            '플랫폼': '웹, Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '주요 차이': '에이전트를 갖춘 또 다른 자체 호스팅 법률 작업 공간',
          },
          {
            '앱': '[doc.haus](/ko/power-local-llm/doc-haus-review)',
            '플랫폼': '웹, 자체 호스팅',
            '라이선스': '비공개 소스',
            '주요 차이': '공급사가 구축하는 법률 작업 공간. 무료 공개판은 종료',
          },
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '라이선스': 'MIT',
            '주요 차이': '법률 업무 전용이 아닌 일반 문서 채팅',
          },
        ],
        note: '어느 것도 Mike와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'mikeoss.com에 의뢰인 문서를 올려도 됩니까?',
            a: '개발사는 안 된다고 밝힙니다. 호스팅 서비스는 데모이며 기밀이나 의뢰인 자료를 받아서는 안 됩니다.',
          },
          {
            q: '데모에 API 키를 저장했다면 어떻게 해야 합니까?',
            a: '사고 보고서는 제공사에서 키를 폐기하고 2026년 12월 13일 이후의 사용 내역을 확인하라고 안내합니다.',
          },
          {
            q: 'Word 추가 기능은 로컬 모델에서 작동합니까?',
            a: '웹 앱과 같은 모델 제공처를 사용하며, 안내서는 백엔드가 접속할 수 있는 Ollama 모델을 선택지로 듭니다.',
          },
          {
            q: 'Mike는 누가 만듭니까?',
            a: 'Open Legal Products, Inc.입니다. 웹사이트는 Will Chen과 Amalanand Muthukumaran을 공동 창업자로 소개합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Mike는 Docker 구성을 운영할 수 있고 로컬 모델 선택권을 원하는 법무팀에게 폭넓은 오픈소스 대안입니다. 따져야 할 것은 올해 12월의 보안 상황입니다. 2.3.0으로 업데이트하고, 노출되었을 수 있는 비밀값을 교체한 뒤, 민감하지 않은 파일로 먼저 시험하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[mikeoss.com](https://mikeoss.com)의 제품, 배포, 소개, [개인정보](https://mikeoss.com/privacy), [약관](https://mikeoss.com/terms) 페이지(2026년 12월 25일 확인).',
          '[GitHub 저장소](https://github.com/open-legal-products/mike): README, 라이선스, 문서.',
          '[2.3.0 릴리스](https://github.com/open-legal-products/mike/releases/tag/v2.3.0): 보안 수정.',
          '[2026년 12월 13일 사고 보고서](https://mikeoss.com/articles/incident-report-13-december-2026).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Stella 리뷰](/ko/power-local-llm/stella-review) — 자체 호스팅 가능한 법률 작업 공간.',
          '[doc.haus 리뷰](/ko/power-local-llm/doc-haus-review) — 공급사가 제공하는 법률 문서 작업 공간.',
          '[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 일반 문서 채팅.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
