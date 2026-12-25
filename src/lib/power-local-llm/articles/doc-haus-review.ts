// doc.haus Review — legal team document workspace (SureScale.ai)
// Slug: doc-haus-review. Companion to: anythingllm-review, docsgpt-review, onyx-review.
// Sources (all read 2026-12-25, no hands-on testing): doc.haus (home, /changelog, /contact; no privacy or terms page: 404),
// surescale.ai (privacy-policy, terms), github.com/sure-scale/doc-haus (archived public edition, README).
// No prices published, no dollar amounts: no currency localisation. No founder badge. No hero image (owner rule).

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
    originalSource: 'https://doc.haus',
    nugget: {
      angle: 'The free public edition is retired',
      fact: 'The public GPL edition was retired on 14 December 2026, its repository is a read-only archive and it receives no security updates.',
      sourceUrl: 'https://github.com/sure-scale/doc-haus',
      readDate: '2026-12-25',
    },
    title: 'doc.haus Review: The Free Public Edition Is Retired',
    seoTitle: 'doc.haus Review: The Free Public Edition Is Retired',
    intro: '[doc.haus](https://doc.haus) is an AI workspace for legal teams from SureScale.ai, used to research, review, compare and draft documents. The maker offers it self-hosted or cloud-hosted. This review is based on the official site and changelog, the publisher’s website and the archived GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested doc.haus.',
    metaDescription: 'doc.haus is an AI workspace for legal teams, self-hosted or cloud. Its free public edition was retired and gets no updates. What to ask before buying.',
    twitterDescription: 'doc.haus review: a legal team workspace for contract review and drafting. The free public GitHub edition is retired; current access goes through the vendor.',
    audience: 'Lawyers and legal operations staff who want to know how to get doc.haus, where their documents go and what the old free version means for them.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus review',
    targetKeywords: [
      'doc.haus review',
      'doc.haus self-hosted',
      'doc.haus GitHub',
      'legal AI workspace local model',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus is a document workspace for legal teams that the maker says can run on your own infrastructure with a local model, or be hosted by the vendor.** **The free public edition on GitHub is retired and receives no security updates, so do not use a copy of it for client work.**',
    quickAnswerTop: {
      en: {
        question: 'Can I still download doc.haus for free?',
        answer: 'Not as a maintained product. The maker retired the public edition and its installers on 14 December 2026 and says the current self-hosted and cloud options are arranged through the website or contact form.',
        bullets: [
          'Current access: contact the maker for pricing and hosting.',
          'You choose a model provider or a local model, the maker says.',
          'Output is not legal advice, the maker says.',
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
        label: 'What Is doc.haus?',
        anchor: 'what-is-doc-haus',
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
        label: 'Features the Maker Describes',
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
            text: 'doc.haus is a legal document workspace with contract review, chronologies, drafting and a Word add-in, offered self-hosted or cloud-hosted.',
          },
          {
            type: 'plain-terms',
            text: 'A law team loads the documents of a matter, asks questions, gets answers linked to the source passages and prepares drafts or redlines for a lawyer to check.',
          },
        ],
        items: [
          'Version: 2.10.0, dated 22 December 2026 on the changelog, so no stale-project warning applies.',
          'License: no public source was found for the current product; the retired edition was GPL-3.0.',
          'Maker: built by Nicholas Watson and SureScale.ai, on top of OpenCode.',
          'Price: not published.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public pages only. PromptQuorum has not run doc.haus, so answer quality, redline accuracy and security are not assessed. Nothing here is legal advice.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Not said up front:** the home page does not mention that the free public edition has been retired.',
          '**Requirements and cost:** we found no published hardware requirements, price or list of supported local model runtimes.',
          '**Reason for care:** we found no privacy policy or terms page on doc.haus; ask for a data processing agreement before uploading client files.',
          '**When an alternative fits:** choose [AnythingLLM](/power-local-llm/anythingllm-review) if you want a free, general document chat you can install yourself.',
          '**What this page adds:** the retirement of the old edition, what is unpublished and which questions to ask.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'What Is doc.haus?',
        content: [
          '**doc.haus organises work by matter: you add documents, ask questions and receive answers that link back to the source contract or email, according to the maker.** It reads Word, PDF, email, Excel and ZIP files, including scanned PDFs.',
          'The maker calls it software, not a law firm, and states that its output can be wrong and needs review by a qualified lawyer.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**We found no public download of the current product; you arrange cloud or self-hosting with the maker.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[doc.haus](https://doc.haus)',
          },
          {
            Option: 'Hosting and pricing',
            'How to get it': '[Contact form](https://doc.haus/contact), for cloud or self-hosted setups',
          },
          {
            Option: 'Changelog',
            'How to get it': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found on doc.haus; the publisher has a [website privacy policy](https://surescale.ai/privacy-policy)',
          },
          {
            Option: 'Old public edition',
            'How to get it': '[Read-only archive on GitHub](https://github.com/sure-scale/doc-haus), no security updates',
          },
        ],
        note: 'The archive README asks users of the old edition to stop using it for live matters and to locate and preserve their files before removing it.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: ['**We found no published system requirements for the current product.**'],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Hosting',
            'What the sources say': 'Cloud hosting by the maker or your own infrastructure; you can switch',
          },
          {
            Item: 'Models',
            'What the sources say': 'The AI provider you choose, or a local model',
          },
          {
            Item: 'Sign-in',
            'What the sources say': 'Local installations require sign-in since version 2.9.0',
          },
          {
            Item: 'Microsoft Word',
            'What the sources say': 'A Word add-in shows chat and tracked changes next to the document',
          },
          {
            Item: 'Hardware and OS',
            'What the sources say': 'Not published',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features the Maker Describes',
        items: [
          '**Review.** Contract review against your playbook, tabular review across agreements and a fact chronology with sources.',
          '**Drafting.** Documents for a transaction drafted as a set, with questions before decisions that need approval.',
          '**Negotiation.** Comparison of rounds and tracked changes in Word.',
          '**Checks.** Cross-references and defined terms are checked, and uploaded files are screened for text aimed at the AI.',
          '**Research.** Coverage of 30 jurisdictions and optional US case law through CourtListener with your own key.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The site says your data stays with you and can be exported at any time.** With a local model, the maker’s description implies the text is processed where you host it; with a cloud provider you choose, the text you send goes to that provider, and with vendor hosting it sits on the maker’s service.',
          'The contact form stores the details you enter in the doc.haus database and asks you not to include confidential client information. According to the changelog, version 2.9.0 added sign-in for local installations, tighter file and network restrictions and an encrypted backup download.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. PromptQuorum found no security audit, certification or published data processing terms, and has not inspected the software. This is not legal advice; check your professional secrecy and data protection duties.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Legal teams** that want review and drafting in one place and can talk to a vendor.',
          '**Firms that need their own infrastructure** and have someone to run it.',
          '**Not for hobby use:** we found no maintained free download.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Current source and licence.** No public repository for the current product was found.',
          '**Quality.** Answer and redline accuracy were not tested.',
          '**Data handling.** We found nothing published on what vendor hosting stores, where and for how long.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'License', 'Key difference'],
        rows: [
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            License: 'MIT',
            'Key difference': 'General document chat with a desktop app; not built specifically for legal matters',
          },
          {
            App: '[DocsGPT](/power-local-llm/docsgpt-review)',
            Platforms: 'Windows, Mac, Linux',
            License: 'MIT',
            'Key difference': 'Self-hostable document answers with citations and agents; a general tool',
          },
          {
            App: '[Onyx](/power-local-llm/onyx-review)',
            Platforms: 'Web, Linux',
            License: 'MIT + Enterprise',
            'Key difference': 'Self-hosted enterprise search and chat; a general tool',
          },
        ],
        note: 'These are general document tools, not legal workspaces. None was tested against doc.haus.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is doc.haus still open source?',
            a: 'The retired edition remains available under its published licences for study and forks. No public source for the current product was found.',
          },
          {
            q: 'Can I fork the archive and run it?',
            a: 'The maker allows it under the applicable licences, but whoever maintains a fork is responsible for its security and updates.',
          },
          {
            q: 'Does doc.haus work without a cloud model?',
            a: 'The site lists a local model as a choice. We found no list of supported runtimes or models, so ask before you plan hardware.',
          },
          {
            q: 'Where do I see what changed recently?',
            a: 'The public changelog lists dated releases, including cloud hosting in 2.9.0 and cross-matter insights in 2.10.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'doc.haus is worth a vendor conversation for a legal team that wants review, chronology, drafting and Word redlines with the option to host it itself. Do not use the retired public edition for real matters. Before buying, ask for price, requirements, supported local models and data processing terms, none of which we found published.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[doc.haus](https://doc.haus) and its [changelog](https://doc.haus/changelog), read 25 December 2026.',
          '[doc.haus contact page](https://doc.haus/contact): hosting, pricing and form data.',
          '[Archived public repository](https://github.com/sure-scale/doc-haus): retirement notice and licensing.',
          '[SureScale.ai privacy policy](https://surescale.ai/privacy-policy): publisher name and Singapore address.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AnythingLLM](/power-local-llm/anythingllm-review) — a general document chat app.',
          '[DocsGPT](/power-local-llm/docsgpt-review) — a self-hostable document answer tool.',
          '[Onyx](/power-local-llm/onyx-review) — self-hosted enterprise search and chat.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'doc.haus Review: The Free Public Edition Is Retired',
      description: 'doc.haus is an AI workspace for legal teams, self-hosted or cloud. Its free public edition was retired and gets no updates. What to ask before buying.',
      url: 'https://www.promptquorum.com/power-local-llm/doc-haus-review',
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
        audienceType: 'Legal teams evaluating an AI workspace',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'doc.haus',
        },
        {
          '@type': 'Thing',
          name: 'Legal document review',
        },
        {
          '@type': 'Thing',
          name: 'Contract review',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted software',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/doc-haus-review',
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
          name: 'doc.haus Review',
          item: 'https://www.promptquorum.com/power-local-llm/doc-haus-review',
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
    title: 'doc.haus Test: Die Gratis-Edition ist eingestellt',
    seoTitle: 'doc.haus Test: Die Gratis-Edition ist eingestellt',
    intro: '[doc.haus](https://doc.haus) ist ein KI-Arbeitsplatz für Rechtsteams von SureScale.ai zum Recherchieren, Prüfen, Vergleichen und Entwerfen von Dokumenten. Angeboten wird er selbst gehostet oder in der Cloud. Diese Rezension stützt sich auf Website und Änderungsprotokoll, die Seite des Herausgebers und das archivierte GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat doc.haus weder installiert noch getestet.',
    metaDescription: 'doc.haus ist ein KI-Arbeitsplatz für Rechtsteams, selbst gehostet oder in der Cloud. Die Gratis-Edition endete. Was Sie vor dem Kauf klären sollten.',
    twitterDescription: 'doc.haus: Arbeitsplatz für Vertragsprüfung und Entwürfe in Rechtsteams. Die freie GitHub-Edition ist eingestellt; Zugang läuft heute über den Anbieter.',
    audience: 'Für Anwälte und Legal-Operations-Teams, die wissen wollen, wie man doc.haus bekommt, wo die Dokumente landen und was das Ende der Gratisversion bedeutet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus Test',
    targetKeywords: [
      'doc.haus Test',
      'doc.haus selbst gehostet',
      'doc.haus GitHub',
      'juristischer KI-Arbeitsplatz lokales Modell',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus ist ein Dokumenten-Arbeitsplatz für Rechtsteams, der laut Anbieter auf eigener Infrastruktur mit lokalem Modell laufen oder vom Anbieter gehostet werden kann.** **Die freie Edition auf GitHub ist eingestellt und erhält keine Sicherheitsupdates; nutzen Sie keine Kopie davon für Mandatsarbeit.**',
    quickAnswerTop: {
      de: {
        question: 'Kann ich doc.haus noch kostenlos herunterladen?',
        answer: 'Nicht als gepflegtes Produkt. Der Anbieter hat die öffentliche Edition samt Installern am 14. Dezember 2026 eingestellt; die heutigen Varianten zum Selbsthosten oder in der Cloud werden laut Anbieter über Website oder Kontaktformular vereinbart.',
        bullets: [
          'Zugang heute: Preis und Hosting beim Anbieter erfragen.',
          'Laut Anbieter wählen Sie einen Modellanbieter oder ein lokales Modell.',
          'Die Ausgaben sind laut Anbieter keine Rechtsberatung.',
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
        label: 'Was ist doc.haus?',
        anchor: 'what-is-doc-haus',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Anbieter',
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
        label: 'Konkurrenten und Alternativen',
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
            text: 'doc.haus ist ein juristischer Dokumenten-Arbeitsplatz mit Vertragsprüfung, Chronologien, Entwürfen und Word-Add-in, selbst gehostet oder in der Cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Team lädt die Unterlagen eines Mandats, stellt Fragen, erhält Antworten mit Verweis auf die Fundstellen und bereitet Entwürfe zur anwaltlichen Prüfung vor.',
          },
        ],
        items: [
          'Version: 2.10.0, im Änderungsprotokoll auf den 22. Dezember 2026 datiert, daher keine Veraltet-Warnung.',
          'Lizenz: Zum aktuellen Produkt wurde kein öffentlicher Quellcode gefunden; die eingestellte Edition stand unter GPL-3.0.',
          'Anbieter: entwickelt von Nicholas Watson und SureScale.ai auf Basis von OpenCode.',
          'Preis: nicht veröffentlicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind nur öffentliche Seiten. PromptQuorum hat doc.haus nicht ausgeführt; Antwortqualität, Redline-Genauigkeit und Sicherheit sind nicht bewertet. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Nicht vorab gesagt:** Die Startseite erwähnt nicht, dass die freie öffentliche Edition eingestellt wurde.',
          '**Anforderungen und Kosten:** Wir haben weder veröffentlichte Hardwarevorgaben noch Preis oder unterstützte lokale Laufzeiten gefunden.',
          '**Grund zur Vorsicht:** Auf doc.haus haben wir keine Datenschutzerklärung und keine Nutzungsbedingungen gefunden; verlangen Sie vor dem Hochladen von Mandantendaten einen Auftragsverarbeitungsvertrag.',
          '**Wann eine Alternative passt:** [AnythingLLM](/de/power-local-llm/anythingllm-review), wenn Sie einen kostenlosen, allgemeinen Dokumenten-Chat selbst installieren wollen.',
          '**Was diese Seite ergänzt:** die Einstellung der alten Edition, die offenen Punkte und die passenden Rückfragen.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'Was ist doc.haus?',
        content: [
          '**doc.haus ordnet die Arbeit laut Anbieter nach Mandaten: Sie fügen Dokumente hinzu, stellen Fragen und erhalten Antworten mit Verweis auf Vertrag oder E-Mail.** Gelesen werden Word, PDF, E-Mail, Excel und ZIP, auch gescannte PDFs.',
          'Der Anbieter bezeichnet es als Software, nicht als Kanzlei, und weist darauf hin, dass Ergebnisse falsch sein können und anwaltlich geprüft werden müssen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Für das aktuelle Produkt haben wir keinen öffentlichen Download gefunden; Cloud- oder Eigenbetrieb werden mit dem Anbieter vereinbart.**',
        ],
        columns: ['Option', 'So bekommen Sie es'],
        rows: [
          {
            Option: 'Website',
            'So bekommen Sie es': '[doc.haus](https://doc.haus)',
          },
          {
            Option: 'Hosting und Preis',
            'So bekommen Sie es': '[Kontaktformular](https://doc.haus/contact) für Cloud- oder Eigenbetrieb',
          },
          {
            Option: 'Änderungsprotokoll',
            'So bekommen Sie es': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': 'Auf doc.haus keine gefunden; der Herausgeber hat eine [Datenschutzerklärung für seine Website](https://surescale.ai/privacy-policy)',
          },
          {
            Option: 'Alte öffentliche Edition',
            'So bekommen Sie es': '[Schreibgeschütztes Archiv auf GitHub](https://github.com/sure-scale/doc-haus), ohne Sicherheitsupdates',
          },
        ],
        note: 'Die README im Archiv bittet Nutzer der alten Edition, sie nicht mehr für laufende Mandate zu verwenden und vor dem Entfernen ihre Dateien zu finden und zu sichern.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Für das aktuelle Produkt haben wir keine veröffentlichten Systemanforderungen gefunden.**',
        ],
        columns: ['Punkt', 'Was die Quellen sagen'],
        rows: [
          {
            Punkt: 'Betrieb',
            'Was die Quellen sagen': 'Cloud-Hosting durch den Anbieter oder eigene Infrastruktur; Wechsel möglich',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Ein KI-Anbieter Ihrer Wahl oder ein lokales Modell',
          },
          {
            Punkt: 'Anmeldung',
            'Was die Quellen sagen': 'Lokale Installationen verlangen seit Version 2.9.0 eine Anmeldung',
          },
          {
            Punkt: 'Microsoft Word',
            'Was die Quellen sagen': 'Ein Word-Add-in zeigt Chat und nachverfolgte Änderungen neben dem Dokument',
          },
          {
            Punkt: 'Hardware und Betriebssystem',
            'Was die Quellen sagen': 'Nicht veröffentlicht',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Anbieter',
        items: [
          '**Prüfung.** Vertragsprüfung gegen Ihr Playbook, Tabellenvergleich über Verträge und eine Faktenchronologie mit Quellen.',
          '**Entwürfe.** Die Dokumente einer Transaktion werden als Satz entworfen, mit Rückfragen vor zustimmungspflichtigen Entscheidungen.',
          '**Verhandlung.** Vergleich der Runden und nachverfolgte Änderungen in Word.',
          '**Kontrollen.** Querverweise und Definitionen werden geprüft, hochgeladene Dateien auf an die KI gerichtete Texte untersucht.',
          '**Recherche.** 30 Rechtsordnungen und optional US-Rechtsprechung über CourtListener mit eigenem Schlüssel.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website bleiben Ihre Daten bei Ihnen und lassen sich jederzeit exportieren.** Mit einem lokalen Modell wird der Text nach dieser Beschreibung dort verarbeitet, wo Sie hosten; bei einem von Ihnen gewählten Cloud-Anbieter gehen die gesendeten Texte dorthin, beim Anbieter-Hosting liegen sie auf dessen Dienst.',
          'Das Kontaktformular speichert Ihre Angaben in der Datenbank von doc.haus und bittet, keine vertraulichen Mandantendaten einzutragen. Laut Änderungsprotokoll brachte Version 2.9.0 die Anmeldung für lokale Installationen, strengere Datei- und Netzwerkbeschränkungen und ein verschlüsseltes Backup.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Anbieters. PromptQuorum hat weder Sicherheitsprüfung, Zertifizierung noch veröffentlichte Auftragsverarbeitungsbedingungen gefunden und die Software nicht untersucht. Keine Rechtsberatung; prüfen Sie Ihre Verschwiegenheits- und Datenschutzpflichten.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Rechtsteams**, die Prüfung und Entwurf an einem Ort wollen und mit einem Anbieter sprechen können.',
          '**Kanzleien mit Bedarf an eigener Infrastruktur** und jemandem, der sie betreibt.',
          '**Nicht für Hobbynutzung:** Einen gepflegten Gratis-Download haben wir nicht gefunden.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Aktueller Quellcode und Lizenz.** Zum aktuellen Produkt wurde kein öffentliches Repository gefunden.',
          '**Qualität.** Genauigkeit von Antworten und Redlines wurde nicht getestet.',
          '**Datenhaltung.** Wir haben keine Angaben dazu gefunden, was das Anbieter-Hosting wo und wie lange speichert.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: ['App', 'Plattformen', 'Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Allgemeiner Dokumenten-Chat mit Desktop-App, nicht speziell für Mandate',
          },
          {
            App: '[DocsGPT](/de/power-local-llm/docsgpt-review)',
            Plattformen: 'Windows, Mac, Linux',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Selbst hostbare Dokumentenantworten mit Quellen und Agenten; ein Allzweckwerkzeug',
          },
          {
            App: '[Onyx](/de/power-local-llm/onyx-review)',
            Plattformen: 'Web, Linux',
            Lizenz: 'MIT + Enterprise',
            'Wichtigster Unterschied': 'Selbst gehostete Unternehmenssuche mit Chat; ein Allzweckwerkzeug',
          },
        ],
        note: 'Das sind allgemeine Dokumentenwerkzeuge, keine juristischen Arbeitsplätze. Keines wurde gegen doc.haus getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist doc.haus noch Open Source?',
            a: 'Die eingestellte Edition bleibt unter ihren veröffentlichten Lizenzen zum Studieren und Forken verfügbar. Für das aktuelle Produkt wurde kein öffentlicher Quellcode gefunden.',
          },
          {
            q: 'Darf ich das Archiv forken und betreiben?',
            a: 'Laut Anbieter ja, unter den geltenden Lizenzen; wer einen Fork pflegt, verantwortet dessen Sicherheit und Updates.',
          },
          {
            q: 'Funktioniert doc.haus ohne Cloud-Modell?',
            a: 'Die Website nennt ein lokales Modell als Option. Eine Liste unterstützter Laufzeiten und Modelle haben wir nicht gefunden, fragen Sie vor der Hardwareplanung.',
          },
          {
            q: 'Wo sehe ich die letzten Änderungen?',
            a: 'Im öffentlichen Änderungsprotokoll mit datierten Versionen, etwa Cloud-Hosting in 2.9.0 und mandatsübergreifende Auswertungen in 2.10.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'doc.haus ist ein Anbietergespräch wert für Rechtsteams, die Prüfung, Chronologie, Entwurf und Word-Redlines mit der Option zum Eigenbetrieb wollen. Die eingestellte öffentliche Edition gehört nicht in echte Mandate. Fragen Sie vor dem Kauf nach Preis, Anforderungen, lokalen Modellen und Auftragsverarbeitung; nichts davon haben wir veröffentlicht gefunden.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[doc.haus](https://doc.haus) und [Änderungsprotokoll](https://doc.haus/changelog), gelesen am 25. Dezember 2026.',
          '[Kontaktseite von doc.haus](https://doc.haus/contact): Hosting, Preis und Formulardaten.',
          '[Archiviertes öffentliches Repository](https://github.com/sure-scale/doc-haus): Einstellungshinweis und Lizenzen.',
          '[Datenschutzerklärung von SureScale.ai](https://surescale.ai/privacy-policy): Herausgeber und Anschrift in Singapur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[AnythingLLM](/de/power-local-llm/anythingllm-review) — eine allgemeine Dokumenten-Chat-App.',
          '[DocsGPT](/de/power-local-llm/docsgpt-review) — ein selbst hostbares Antwortwerkzeug für Dokumente.',
          '[Onyx](/de/power-local-llm/onyx-review) — selbst gehostete Unternehmenssuche mit Chat.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'doc.haus : l’édition gratuite publique est abandonnée',
    seoTitle: 'doc.haus : l’édition gratuite n’est plus maintenue',
    intro: '[doc.haus](https://doc.haus) est un espace de travail IA pour équipes juridiques de SureScale.ai, destiné à rechercher, réviser, comparer et rédiger des documents. Il est proposé auto-hébergé ou hébergé dans le cloud. Cet avis repose sur le site et le journal des versions, le site de l’éditeur et le dépôt GitHub archivé, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'doc.haus est un espace de travail IA pour juristes, auto-hébergé ou cloud. L’édition libre publique est abandonnée. Les questions à poser avant d’acheter.',
    twitterDescription: 'doc.haus : espace de revue de contrats et de rédaction pour équipes juridiques. L’édition GitHub gratuite est abandonnée ; l’accès passe par l’éditeur.',
    audience: 'Pour les juristes et équipes d’opérations juridiques qui veulent savoir comment obtenir doc.haus, où vont les documents et ce que change la fin de l’édition gratuite.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus avis',
    targetKeywords: [
      'doc.haus avis',
      'doc.haus auto-hébergé',
      'doc.haus GitHub',
      'espace de travail juridique IA modèle local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus est un espace documentaire pour équipes juridiques qui, selon l’éditeur, peut tourner sur votre infrastructure avec un modèle local, ou être hébergé par lui.** **L’édition publique gratuite sur GitHub est abandonnée et ne reçoit plus de correctifs de sécurité : n’en utilisez aucune copie pour des dossiers clients.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on encore télécharger doc.haus gratuitement ?',
        answer: 'Pas comme produit maintenu. L’éditeur a retiré l’édition publique et ses installateurs le 14 décembre 2026 ; les offres actuelles, auto-hébergée ou cloud, se règlent selon lui via le site ou le formulaire de contact.',
        bullets: [
          'Accès actuel : demander prix et hébergement à l’éditeur.',
          'Selon l’éditeur, vous choisissez un fournisseur de modèles ou un modèle local.',
          'Selon l’éditeur, les résultats ne sont pas un conseil juridique.',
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
        label: 'Qu’est-ce que doc.haus ?',
        anchor: 'what-is-doc-haus',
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
        label: 'Fonctions décrites par l’éditeur',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui cela s’adresse',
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
            text: 'doc.haus est un espace documentaire juridique avec revue de contrats, chronologies, rédaction et complément Word, auto-hébergé ou dans le cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Une équipe charge les pièces d’un dossier, pose des questions, obtient des réponses liées aux passages sources et prépare des projets à faire relire par un juriste.',
          },
        ],
        items: [
          'Version : 2.10.0, datée du 22 décembre 2026 dans le journal des versions, aucune alerte d’abandon.',
          'Licence : aucun code public trouvé pour le produit actuel ; l’édition retirée était sous GPL-3.0.',
          'Éditeur : créé par Nicholas Watson et SureScale.ai sur la base d’OpenCode.',
          'Prix : non publié.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé uniquement sur des pages publiques. PromptQuorum n’a pas exécuté doc.haus : qualité des réponses, exactitude des suivis de modifications et sécurité ne sont pas évaluées. Ceci n’est pas un conseil juridique.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Non dit d’emblée :** la page d’accueil ne signale pas que l’édition publique gratuite a été retirée.',
          '**Prérequis et coût :** nous n’avons trouvé ni configuration matérielle, ni prix, ni liste de moteurs locaux pris en charge.',
          '**Point de vigilance :** nous n’avons trouvé ni politique de confidentialité ni conditions sur doc.haus ; demandez un contrat de sous-traitance avant de téléverser des pièces clients.',
          '**Quand préférer une alternative :** [AnythingLLM](/fr/power-local-llm/anythingllm-review) si vous voulez installer vous-même un chat documentaire généraliste gratuit.',
          '**Ce que cette page ajoute :** le retrait de l’ancienne édition, les points non publiés et les questions à poser.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'Qu’est-ce que doc.haus ?',
        content: [
          '**Selon l’éditeur, doc.haus organise le travail par dossier : vous ajoutez des documents, posez des questions et recevez des réponses renvoyant au contrat ou à l’e-mail source.** Il lit Word, PDF, e-mails, Excel et ZIP, y compris les PDF numérisés.',
          'L’éditeur le présente comme un logiciel et non un cabinet, et précise que ses résultats peuvent être faux et doivent être relus par un juriste qualifié.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Nous n’avons trouvé aucun téléchargement public du produit actuel ; l’hébergement cloud ou chez vous se convient avec l’éditeur.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[doc.haus](https://doc.haus)',
          },
          {
            Option: 'Hébergement et prix',
            'Comment l’obtenir': '[Formulaire de contact](https://doc.haus/contact) pour le cloud ou l’auto-hébergement',
          },
          {
            Option: 'Journal des versions',
            'Comment l’obtenir': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune trouvée sur doc.haus ; l’éditeur en a une [pour son site](https://surescale.ai/privacy-policy)',
          },
          {
            Option: 'Ancienne édition publique',
            'Comment l’obtenir': '[Archive GitHub en lecture seule](https://github.com/sure-scale/doc-haus), sans correctifs de sécurité',
          },
        ],
        note: 'Le README de l’archive demande aux utilisateurs de l’ancienne édition de ne plus l’employer pour des dossiers en cours et de retrouver et conserver leurs fichiers avant de la supprimer.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: ['**Nous n’avons trouvé aucune configuration requise publiée pour le produit actuel.**'],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          {
            'Élément': 'Hébergement',
            'Ce que disent les sources': 'Cloud de l’éditeur ou votre infrastructure ; passage possible de l’un à l’autre',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Le fournisseur d’IA de votre choix ou un modèle local',
          },
          {
            'Élément': 'Connexion',
            'Ce que disent les sources': 'Les installations locales exigent une connexion depuis la version 2.9.0',
          },
          {
            'Élément': 'Microsoft Word',
            'Ce que disent les sources': 'Un complément Word affiche chat et suivi des modifications à côté du document',
          },
          {
            'Élément': 'Matériel et système',
            'Ce que disent les sources': 'Non publiés',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par l’éditeur',
        items: [
          '**Revue.** Contrôle des contrats selon votre playbook, revue en tableau et chronologie des faits avec sources.',
          '**Rédaction.** Les actes d’une opération rédigés en ensemble, avec questions avant les décisions à valider.',
          '**Négociation.** Comparaison des tours et suivi des modifications dans Word.',
          '**Contrôles.** Renvois et termes définis vérifiés ; les fichiers déposés sont analysés pour repérer du texte destiné à l’IA.',
          '**Recherche.** 30 juridictions et, en option, la jurisprudence américaine via CourtListener avec votre clé.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Le site indique que vos données restent chez vous et sont exportables à tout moment.** Avec un modèle local, cette description implique un traitement là où vous hébergez ; avec un fournisseur cloud choisi par vous, le texte envoyé lui parvient, et en hébergement éditeur il se trouve sur son service.',
          'Le formulaire de contact conserve vos informations dans la base de doc.haus et demande de ne pas y mettre de données confidentielles de clients. Selon le journal des versions, la 2.9.0 a ajouté la connexion obligatoire en local, des restrictions d’accès plus strictes et une sauvegarde chiffrée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a trouvé ni audit de sécurité, ni certification, ni conditions de sous-traitance publiées, et n’a pas inspecté le logiciel. Pas un conseil juridique : vérifiez vos obligations de secret professionnel et de protection des données.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui cela s’adresse',
        items: [
          '**Équipes juridiques** voulant revue et rédaction au même endroit et prêtes à traiter avec un éditeur.',
          '**Cabinets exigeant leur propre infrastructure** et disposant de quelqu’un pour l’exploiter.',
          '**Pas pour un usage amateur :** nous n’avons trouvé aucun téléchargement gratuit maintenu.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Code et licence actuels.** Aucun dépôt public du produit actuel n’a été trouvé.',
          '**Qualité.** L’exactitude des réponses et des suivis de modifications n’a pas été testée.',
          '**Données.** Nous n’avons rien trouvé sur ce que l’hébergement éditeur conserve, où et combien de temps.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Licence', 'Différence principale'],
        rows: [
          {
            Application: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            Licence: 'MIT',
            'Différence principale': 'Chat documentaire généraliste avec application de bureau, non dédié au juridique',
          },
          {
            Application: '[DocsGPT](/fr/power-local-llm/docsgpt-review)',
            Plateformes: 'Windows, Mac, Linux',
            Licence: 'MIT',
            'Différence principale': 'Réponses sur documents avec citations et agents, auto-hébergeable ; outil généraliste',
          },
          {
            Application: '[Onyx](/fr/power-local-llm/onyx-review)',
            Plateformes: 'Web, Linux',
            Licence: 'MIT + Enterprise',
            'Différence principale': 'Recherche d’entreprise et chat auto-hébergés ; outil généraliste',
          },
        ],
        note: 'Ce sont des outils documentaires généralistes, pas des espaces juridiques. Aucun n’a été testé face à doc.haus.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'doc.haus est-il encore open source ?',
            a: 'L’édition retirée reste disponible sous ses licences publiées, pour étude et dérivés. Aucun code public du produit actuel n’a été trouvé.',
          },
          {
            q: 'Puis-je dériver l’archive et l’exploiter ?',
            a: 'L’éditeur l’autorise sous les licences applicables ; qui maintient un dérivé répond de sa sécurité et de ses mises à jour.',
          },
          {
            q: 'doc.haus fonctionne-t-il sans modèle cloud ?',
            a: 'Le site cite un modèle local parmi les choix. Nous n’avons trouvé aucune liste de moteurs ou modèles pris en charge : demandez avant de prévoir le matériel.',
          },
          {
            q: 'Où voir les évolutions récentes ?',
            a: 'Le journal public liste des versions datées, dont l’hébergement cloud en 2.9.0 et l’analyse entre dossiers en 2.10.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'doc.haus mérite un échange avec l’éditeur pour une équipe juridique qui veut revue, chronologie, rédaction et suivi dans Word, avec la possibilité d’héberger elle-même. N’utilisez pas l’édition publique retirée pour de vrais dossiers. Avant d’acheter, demandez prix, prérequis, modèles locaux et conditions de traitement des données : nous ne les avons pas trouvés publiés.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[doc.haus](https://doc.haus) et son [journal des versions](https://doc.haus/changelog), lus le 25 décembre 2026.',
          '[Page contact de doc.haus](https://doc.haus/contact) : hébergement, prix et données du formulaire.',
          '[Dépôt public archivé](https://github.com/sure-scale/doc-haus) : avis de retrait et licences.',
          '[Politique de confidentialité de SureScale.ai](https://surescale.ai/privacy-policy) : éditeur et adresse à Singapour.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[AnythingLLM](/fr/power-local-llm/anythingllm-review) — une application de chat documentaire généraliste.',
          '[DocsGPT](/fr/power-local-llm/docsgpt-review) — un outil auto-hébergeable de réponses sur documents.',
          '[Onyx](/fr/power-local-llm/onyx-review) — recherche d’entreprise et chat auto-hébergés.',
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
    title: 'doc.haus: la edición pública gratuita está retirada',
    seoTitle: 'doc.haus: la edición pública gratuita está retirada',
    intro: '[doc.haus](https://doc.haus) es un espacio de trabajo con IA para equipos legales de SureScale.ai, para investigar, revisar, comparar y redactar documentos. Se ofrece autoalojado o en la nube. Esta reseña se basa en la web y el registro de cambios, la web del editor y el repositorio archivado de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'doc.haus es un espacio de IA para equipos legales, autoalojado o en la nube. Su edición pública libre se ha retirado. Qué preguntar antes de contratar.',
    twitterDescription: 'doc.haus: espacio de revisión de contratos y redacción para equipos legales. La edición gratuita de GitHub está retirada; el acceso es vía el proveedor.',
    audience: 'Para abogados y equipos de operaciones legales que quieren saber cómo conseguir doc.haus, adónde van los documentos y qué implica el fin de la versión gratuita.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus opiniones',
    targetKeywords: [
      'doc.haus opiniones',
      'doc.haus autoalojado',
      'doc.haus GitHub',
      'espacio de trabajo legal con modelo local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus es un espacio documental para equipos legales que, según el proveedor, puede funcionar en tu infraestructura con un modelo local o alojarlo él.** **La edición pública gratuita de GitHub está retirada y no recibe actualizaciones de seguridad: no uses ninguna copia para asuntos de clientes.**',
    quickAnswerTop: {
      es: {
        question: '¿Todavía se puede descargar doc.haus gratis?',
        answer: 'No como producto mantenido. El proveedor retiró la edición pública y sus instaladores el 14 de diciembre de 2026 y dice que las opciones actuales, autoalojada o en la nube, se acuerdan en la web o por el formulario de contacto.',
        bullets: [
          'Acceso actual: pide precio y alojamiento al proveedor.',
          'Según el proveedor, eliges un proveedor de modelos o un modelo local.',
          'Según el proveedor, los resultados no son asesoramiento legal.',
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
        label: '¿Qué es doc.haus?',
        anchor: 'what-is-doc-haus',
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
        label: 'Funciones que describe el proveedor',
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
            text: 'doc.haus es un espacio documental jurídico con revisión de contratos, cronologías, redacción y complemento de Word, autoalojado o en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Un equipo carga los documentos de un asunto, pregunta, recibe respuestas enlazadas a los pasajes de origen y prepara borradores para que los revise un abogado.',
          },
        ],
        items: [
          'Versión: 2.10.0, fechada el 22 de diciembre de 2026 en el registro de cambios, sin aviso de abandono.',
          'Licencia: no se encontró código público del producto actual; la edición retirada era GPL-3.0.',
          'Autor: creado por Nicholas Watson y SureScale.ai sobre OpenCode.',
          'Precio: no publicado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado solo en páginas públicas. PromptQuorum no ha ejecutado doc.haus; no se evalúan la calidad de las respuestas, la exactitud de los cambios ni la seguridad. Esto no es asesoramiento legal.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Lo que no se dice de entrada:** la portada no menciona que la edición pública gratuita fue retirada.',
          '**Requisitos y coste:** no encontramos hardware, precio ni motores locales compatibles publicados.',
          '**Motivo de cautela:** no encontramos política de privacidad ni condiciones en doc.haus; pide un contrato de encargo de tratamiento antes de subir documentos de clientes.',
          '**Cuándo conviene otra opción:** [AnythingLLM](/es/power-local-llm/anythingllm-review) si quieres instalar tú mismo un chat documental general y gratuito.',
          '**Lo que añade esta página:** la retirada de la edición antigua, lo no publicado y las preguntas que hacer.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: '¿Qué es doc.haus?',
        content: [
          '**Según el proveedor, doc.haus organiza el trabajo por asuntos: añades documentos, preguntas y recibes respuestas que remiten al contrato o correo de origen.** Lee Word, PDF, correo, Excel y ZIP, incluidos PDF escaneados.',
          'El proveedor lo presenta como software y no como despacho, y advierte que sus resultados pueden ser erróneos y deben revisarlos un abogado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**No encontramos descarga pública del producto actual; la nube o el autoalojamiento se acuerdan con el proveedor.**',
        ],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[doc.haus](https://doc.haus)',
          },
          {
            'Opción': 'Alojamiento y precio',
            'Cómo obtenerlo': '[Formulario de contacto](https://doc.haus/contact) para nube o autoalojado',
          },
          {
            'Opción': 'Registro de cambios',
            'Cómo obtenerlo': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró en doc.haus; el editor tiene una [para su web](https://surescale.ai/privacy-policy)',
          },
          {
            'Opción': 'Edición pública antigua',
            'Cómo obtenerlo': '[Archivo de GitHub de solo lectura](https://github.com/sure-scale/doc-haus), sin actualizaciones de seguridad',
          },
        ],
        note: 'El README del archivo pide a quienes usaban la edición antigua que dejen de emplearla en asuntos activos y que localicen y conserven sus archivos antes de quitarla.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: ['**No encontramos requisitos del sistema publicados para el producto actual.**'],
        columns: ['Aspecto', 'Lo que dicen las fuentes'],
        rows: [
          {
            Aspecto: 'Alojamiento',
            'Lo que dicen las fuentes': 'Nube del proveedor o tu infraestructura; se puede cambiar',
          },
          {
            Aspecto: 'Modelos',
            'Lo que dicen las fuentes': 'El proveedor de IA que elijas o un modelo local',
          },
          {
            Aspecto: 'Inicio de sesión',
            'Lo que dicen las fuentes': 'Las instalaciones locales lo exigen desde la versión 2.9.0',
          },
          {
            Aspecto: 'Microsoft Word',
            'Lo que dicen las fuentes': 'Un complemento muestra el chat y los cambios controlados junto al documento',
          },
          {
            Aspecto: 'Hardware y sistema',
            'Lo que dicen las fuentes': 'No publicados',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones que describe el proveedor',
        items: [
          '**Revisión.** Contratos frente a tu playbook, revisión en tabla y cronología de hechos con fuentes.',
          '**Redacción.** Los documentos de una operación como conjunto, con preguntas antes de decisiones que requieren aprobación.',
          '**Negociación.** Comparación de rondas y control de cambios en Word.',
          '**Comprobaciones.** Se revisan remisiones y términos definidos y se analizan los archivos en busca de texto dirigido a la IA.',
          '**Investigación.** 30 jurisdicciones y, opcionalmente, jurisprudencia de EE. UU. vía CourtListener con tu clave.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La web afirma que tus datos se quedan contigo y puedes exportarlos cuando quieras.** Con un modelo local, esa descripción implica que el texto se procesa donde lo alojes; con un proveedor en la nube elegido por ti, el texto que envías llega a él, y con alojamiento del proveedor queda en su servicio.',
          'El formulario de contacto guarda tus datos en la base de doc.haus y pide no incluir información confidencial de clientes. Según el registro de cambios, la versión 2.9.0 añadió inicio de sesión en local, restricciones más estrictas de archivos y red y una copia de seguridad cifrada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del proveedor. PromptQuorum no encontró auditoría de seguridad, certificación ni condiciones de tratamiento publicadas y no ha inspeccionado el software. No es asesoramiento legal: revisa tus deberes de secreto profesional y protección de datos.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Equipos legales** que quieren revisión y redacción en un mismo sitio y pueden tratar con un proveedor.',
          '**Despachos que necesitan infraestructura propia** y tienen quien la gestione.',
          '**No para uso aficionado:** no encontramos descarga gratuita mantenida.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Código y licencia actuales.** No se encontró repositorio público del producto actual.',
          '**Calidad.** No se probó la exactitud de respuestas ni de cambios.',
          '**Datos.** No encontramos qué guarda el alojamiento del proveedor, dónde ni cuánto tiempo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Licencia', 'Diferencia principal'],
        rows: [
          {
            App: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            Licencia: 'MIT',
            'Diferencia principal': 'Chat documental general con app de escritorio, no pensado para asuntos legales',
          },
          {
            App: '[DocsGPT](/es/power-local-llm/docsgpt-review)',
            Plataformas: 'Windows, Mac, Linux',
            Licencia: 'MIT',
            'Diferencia principal': 'Respuestas sobre documentos con citas y agentes, autoalojable; herramienta general',
          },
          {
            App: '[Onyx](/es/power-local-llm/onyx-review)',
            Plataformas: 'Web, Linux',
            Licencia: 'MIT + Enterprise',
            'Diferencia principal': 'Búsqueda corporativa y chat autoalojados; herramienta general',
          },
        ],
        note: 'Son herramientas documentales generales, no espacios jurídicos. Ninguna se probó frente a doc.haus.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿doc.haus sigue siendo código abierto?',
            a: 'La edición retirada sigue disponible bajo sus licencias publicadas para estudio y bifurcaciones. No se encontró código público del producto actual.',
          },
          {
            q: '¿Puedo bifurcar el archivo y usarlo?',
            a: 'El proveedor lo permite bajo las licencias aplicables; quien mantenga la bifurcación responde de su seguridad y sus actualizaciones.',
          },
          {
            q: '¿Funciona sin un modelo en la nube?',
            a: 'La web incluye un modelo local entre las opciones. No encontramos una lista de motores o modelos compatibles: pregúntalo antes de planificar el hardware.',
          },
          {
            q: '¿Dónde veo los cambios recientes?',
            a: 'En el registro público, con versiones fechadas, como el alojamiento en la nube en 2.9.0 y el análisis entre asuntos en 2.10.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'doc.haus merece una conversación con el proveedor si un equipo legal quiere revisión, cronología, redacción y cambios en Word con opción de alojarlo. No uses la edición pública retirada en asuntos reales. Antes de contratar, pide precio, requisitos, modelos locales y condiciones de tratamiento de datos, que no encontramos publicados.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[doc.haus](https://doc.haus) y su [registro de cambios](https://doc.haus/changelog), leídos el 25 de diciembre de 2026.',
          '[Página de contacto de doc.haus](https://doc.haus/contact): alojamiento, precio y datos del formulario.',
          '[Repositorio público archivado](https://github.com/sure-scale/doc-haus): aviso de retirada y licencias.',
          '[Política de privacidad de SureScale.ai](https://surescale.ai/privacy-policy): editor y dirección en Singapur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[AnythingLLM](/es/power-local-llm/anythingllm-review) — una app general de chat con documentos.',
          '[DocsGPT](/es/power-local-llm/docsgpt-review) — una herramienta autoalojable de respuestas sobre documentos.',
          '[Onyx](/es/power-local-llm/onyx-review) — búsqueda corporativa y chat autoalojados.',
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
    title: 'doc.haus: a edição pública gratuita foi descontinuada',
    seoTitle: 'doc.haus: edição pública gratuita foi descontinuada',
    intro: 'O [doc.haus](https://doc.haus) é um espaço de trabalho com IA para equipes jurídicas, da SureScale.ai, para pesquisar, revisar, comparar e redigir documentos. É oferecido auto-hospedado ou em nuvem. Esta análise se baseia no site e no registro de mudanças, no site da editora e no repositório arquivado no GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'doc.haus é um espaço de IA para equipes jurídicas, auto-hospedado ou em nuvem. A edição pública livre foi descontinuada. O que perguntar antes de usar.',
    twitterDescription: 'doc.haus: espaço de revisão de contratos e redação para equipes jurídicas. A edição gratuita do GitHub foi descontinuada; o acesso é pelo fornecedor.',
    audience: 'Para advogados e equipes de operações jurídicas que querem saber como obter o doc.haus, para onde vão os documentos e o que muda com o fim da versão gratuita.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus análise',
    targetKeywords: [
      'doc.haus análise',
      'doc.haus auto-hospedado',
      'doc.haus GitHub',
      'espaço jurídico com modelo local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O doc.haus é um espaço documental para equipes jurídicas que, segundo o fornecedor, pode rodar na sua infraestrutura com um modelo local ou ser hospedado por ele.** **A edição pública gratuita no GitHub foi descontinuada e não recebe atualizações de segurança: não use nenhuma cópia em casos de clientes.**',
    quickAnswerTop: {
      pt: {
        question: 'Ainda dá para baixar o doc.haus de graça?',
        answer: 'Não como produto mantido. O fornecedor retirou a edição pública e os instaladores em 14 de dezembro de 2026 e diz que as opções atuais, auto-hospedada ou em nuvem, são combinadas pelo site ou pelo formulário de contato.',
        bullets: [
          'Acesso atual: peça preço e hospedagem ao fornecedor.',
          'Segundo o fornecedor, você escolhe um provedor de modelos ou um modelo local.',
          'Segundo o fornecedor, os resultados não são orientação jurídica.',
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
        label: 'O que é o doc.haus?',
        anchor: 'what-is-doc-haus',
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
        label: 'Recursos descritos pelo fornecedor',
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
            text: 'O doc.haus é um espaço documental jurídico com revisão de contratos, cronologias, redação e suplemento do Word, auto-hospedado ou em nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'A equipe carrega os documentos de um caso, faz perguntas, recebe respostas ligadas aos trechos de origem e prepara minutas para um advogado revisar.',
          },
        ],
        items: [
          'Versão: 2.10.0, datada de 22 de dezembro de 2026 no registro de mudanças, sem aviso de abandono.',
          'Licença: não encontramos código público do produto atual; a edição retirada era GPL-3.0.',
          'Autoria: criado por Nicholas Watson e SureScale.ai sobre o OpenCode.',
          'Preço: não publicado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado apenas em páginas públicas. O PromptQuorum não executou o doc.haus; qualidade das respostas, precisão das marcações e segurança não foram avaliadas. Isto não é orientação jurídica.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**O que não é dito de cara:** a página inicial não informa que a edição pública gratuita foi retirada.',
          '**Requisitos e custo:** não encontramos hardware, preço nem motores locais compatíveis publicados.',
          '**Motivo de cuidado:** não encontramos política de privacidade nem termos no doc.haus; peça um contrato de tratamento de dados antes de enviar documentos de clientes.',
          '**Quando outra opção serve melhor:** o [AnythingLLM](/pt/power-local-llm/anythingllm-review) se você quer instalar um chat de documentos geral e gratuito.',
          '**O que esta página acrescenta:** a retirada da edição antiga, o que não foi publicado e as perguntas a fazer.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'O que é o doc.haus?',
        content: [
          '**Segundo o fornecedor, o doc.haus organiza o trabalho por caso: você adiciona documentos, faz perguntas e recebe respostas que remetem ao contrato ou e-mail de origem.** Ele lê Word, PDF, e-mail, Excel e ZIP, inclusive PDFs digitalizados.',
          'O fornecedor o apresenta como software, não como escritório de advocacia, e avisa que os resultados podem estar errados e precisam de revisão por advogado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Não encontramos download público do produto atual; nuvem ou hospedagem própria são combinadas com o fornecedor.**',
        ],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[doc.haus](https://doc.haus)',
          },
          {
            'Opção': 'Hospedagem e preço',
            'Como obter': '[Formulário de contato](https://doc.haus/contact) para nuvem ou auto-hospedagem',
          },
          {
            'Opção': 'Registro de mudanças',
            'Como obter': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhuma encontrada no doc.haus; a editora tem uma [para o próprio site](https://surescale.ai/privacy-policy)',
          },
          {
            'Opção': 'Edição pública antiga',
            'Como obter': '[Arquivo somente leitura no GitHub](https://github.com/sure-scale/doc-haus), sem atualizações de segurança',
          },
        ],
        note: 'O README do arquivo pede que usuários da edição antiga parem de usá-la em casos ativos e localizem e preservem seus arquivos antes de removê-la.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: ['**Não encontramos requisitos de sistema publicados para o produto atual.**'],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Hospedagem',
            'O que dizem as fontes': 'Nuvem do fornecedor ou sua infraestrutura; dá para trocar',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'O provedor de IA que você escolher ou um modelo local',
          },
          {
            Item: 'Login',
            'O que dizem as fontes': 'Instalações locais exigem login desde a versão 2.9.0',
          },
          {
            Item: 'Microsoft Word',
            'O que dizem as fontes': 'Um suplemento mostra chat e alterações controladas ao lado do documento',
          },
          {
            Item: 'Hardware e sistema',
            'O que dizem as fontes': 'Não publicados',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos descritos pelo fornecedor',
        items: [
          '**Revisão.** Contratos contra o seu playbook, revisão em tabela e cronologia de fatos com fontes.',
          '**Redação.** Os documentos de uma operação redigidos em conjunto, com perguntas antes de decisões que exigem aprovação.',
          '**Negociação.** Comparação de rodadas e controle de alterações no Word.',
          '**Verificações.** Referências e termos definidos são conferidos, e arquivos enviados são analisados em busca de texto dirigido à IA.',
          '**Pesquisa.** 30 jurisdições e, opcionalmente, jurisprudência dos EUA via CourtListener com sua chave.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O site diz que seus dados ficam com você e podem ser exportados a qualquer momento.** Com um modelo local, essa descrição implica processamento onde você hospeda; com um provedor de nuvem escolhido por você, o texto enviado vai para ele, e com hospedagem do fornecedor fica no serviço dele.',
          'O formulário de contato guarda seus dados no banco do doc.haus e pede para não incluir informações confidenciais de clientes. Segundo o registro de mudanças, a versão 2.9.0 trouxe login em instalações locais, restrições mais rígidas de arquivos e rede e backup criptografado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fornecedor. O PromptQuorum não encontrou auditoria de segurança, certificação nem termos de tratamento publicados e não inspecionou o software. Não é orientação jurídica: verifique seus deveres de sigilo e a LGPD.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Equipes jurídicas** que querem revisão e redação em um só lugar e podem tratar com um fornecedor.',
          '**Escritórios que precisam de infraestrutura própria** e têm quem a opere.',
          '**Não serve para uso amador:** não encontramos download gratuito mantido.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Código e licença atuais.** Não encontramos repositório público do produto atual.',
          '**Qualidade.** A precisão das respostas e marcações não foi testada.',
          '**Dados.** Não encontramos o que a hospedagem do fornecedor guarda, onde e por quanto tempo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Licença', 'Principal diferença'],
        rows: [
          {
            App: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Licença': 'MIT',
            'Principal diferença': 'Chat de documentos geral com app de desktop, não feito para casos jurídicos',
          },
          {
            App: '[DocsGPT](/pt/power-local-llm/docsgpt-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Licença': 'MIT',
            'Principal diferença': 'Respostas sobre documentos com citações e agentes, auto-hospedável; ferramenta geral',
          },
          {
            App: '[Onyx](/pt/power-local-llm/onyx-review)',
            Plataformas: 'Web, Linux',
            'Licença': 'MIT + Enterprise',
            'Principal diferença': 'Busca corporativa e chat auto-hospedados; ferramenta geral',
          },
        ],
        note: 'São ferramentas de documentos gerais, não espaços jurídicos. Nenhuma foi testada contra o doc.haus.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O doc.haus ainda é código aberto?',
            a: 'A edição retirada continua disponível sob suas licenças publicadas para estudo e forks. Não encontramos código público do produto atual.',
          },
          {
            q: 'Posso fazer um fork do arquivo e usá-lo?',
            a: 'O fornecedor permite sob as licenças aplicáveis; quem mantiver o fork responde pela segurança e pelas atualizações.',
          },
          {
            q: 'Funciona sem um modelo na nuvem?',
            a: 'O site cita um modelo local entre as opções. Não encontramos lista de motores ou modelos aceitos: pergunte antes de planejar o hardware.',
          },
          {
            q: 'Onde vejo as mudanças recentes?',
            a: 'No registro público, com versões datadas, como a hospedagem em nuvem na 2.9.0 e a análise entre casos na 2.10.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O doc.haus vale uma conversa com o fornecedor para uma equipe jurídica que quer revisão, cronologia, redação e marcações no Word com a opção de hospedar por conta própria. Não use a edição pública retirada em casos reais. Antes de contratar, peça preço, requisitos, modelos locais e termos de tratamento de dados, que não encontramos publicados.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[doc.haus](https://doc.haus) e seu [registro de mudanças](https://doc.haus/changelog), lidos em 25 de dezembro de 2026.',
          '[Página de contato do doc.haus](https://doc.haus/contact): hospedagem, preço e dados do formulário.',
          '[Repositório público arquivado](https://github.com/sure-scale/doc-haus): aviso de retirada e licenças.',
          '[Política de privacidade da SureScale.ai](https://surescale.ai/privacy-policy): editora e endereço em Singapura.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[AnythingLLM](/pt/power-local-llm/anythingllm-review) — um app geral de chat com documentos.',
          '[DocsGPT](/pt/power-local-llm/docsgpt-review) — uma ferramenta auto-hospedável de respostas sobre documentos.',
          '[Onyx](/pt/power-local-llm/onyx-review) — busca corporativa e chat auto-hospedados.',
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
    title: 'doc.hausレビュー：無料の公開版は提供終了',
    seoTitle: 'doc.hausレビュー：無料の公開版は提供終了',
    intro: '[doc.haus](https://doc.haus)はSureScale.aiの法務チーム向けAIワークスペースで、文書の調査、レビュー、比較、起案に使います。自社ホストまたはクラウドホストで提供されます。本レビューは公式サイトと更新履歴、発行元サイト、アーカイブされたGitHubリポジトリ（2026年12月25日確認）に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'doc.hausは法務チーム向けのAIワークスペース。自社ホストかクラウドで提供されます。無料の公開版は終了し更新もありません。導入前の確認点を解説。',
    twitterDescription: 'doc.hausレビュー：法務チーム向けの契約レビューと起案ツール。GitHubの無料公開版は終了し、現行版は提供元を通じて利用します。',
    audience: 'doc.hausの入手方法、文書の行き先、無料版終了の影響を知りたい弁護士や法務オペレーション担当者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus レビュー',
    targetKeywords: ['doc.haus レビュー', 'doc.haus 自社ホスト', 'doc.haus GitHub', '法務AI ローカルモデル'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.hausは法務チーム向けの文書ワークスペースで、提供元によれば自社の基盤でローカルモデルと使うことも、提供元のホスティングを使うこともできます。** **GitHubの無料公開版は終了しており、セキュリティ更新がないため、依頼者の案件には使わないでください。**',
    quickAnswerTop: {
      ja: {
        question: '今でもdoc.hausを無料でダウンロードできますか？',
        answer: '保守されている製品としてはできません。提供元は2026年12月14日に公開版とインストーラーを終了し、現行の自社ホスト版やクラウド版はサイトや問い合わせフォームから手配するとしています。',
        bullets: ['現行版は料金とホスティングを提供元に問い合わせます。', '提供元によれば、モデル提供元かローカルモデルを選べます。', '提供元は、出力は法的助言ではないとしています。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'doc.hausとは',
        anchor: 'what-is-doc-haus',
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
        label: '提供元が説明する機能',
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
            text: 'doc.hausは契約レビュー、時系列整理、起案、Wordアドインを備えた法務向け文書ワークスペースで、自社ホストかクラウドで提供されます。',
          },
          {
            type: 'plain-terms',
            text: '案件の文書を読み込んで質問すると、根拠箇所にリンクした回答が得られ、弁護士が確認するための草案を作れます。',
          },
        ],
        items: [
          'バージョン：2.10.0（更新履歴では2026年12月22日付）。放置警告は出しません。',
          'ライセンス：現行版の公開ソースは見つかりませんでした。終了した版はGPL-3.0でした。',
          '開発：Nicholas WatsonとSureScale.ai。OpenCodeを基盤にしています。',
          '料金：公開されていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開ページのみに基づきます。PromptQuorumは実行していないため、回答品質、赤入れの正確さ、安全性は評価していません。法的助言ではありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に',
        items: [
          '**最初に書かれていないこと：** 無料の公開版が終了したことは、トップページに記載がありません。',
          '**要件と費用：** 必要なハードウェア、料金、対応するローカル実行環境の公開情報は見つかりませんでした。',
          '**注意点：** doc.haus上にプライバシーポリシーや利用規約は見つかりませんでした。依頼者の文書を入れる前にデータ処理契約を求めてください。',
          '**代替が向く場合：** 自分で入れられる無料の汎用文書チャットなら[AnythingLLM](/ja/power-local-llm/anythingllm-review)。',
          '**このページの役割：** 旧版の終了、未公開の項目、確認すべき質問を整理しています。',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'doc.hausとは',
        content: [
          '**提供元によれば、doc.hausは案件ごとに作業を整理します。文書を追加して質問すると、元の契約書やメールに紐づく回答が得られます。** Word、PDF、メール、Excel、ZIPに対応し、スキャンPDFも読みます。',
          '提供元は本製品を法律事務所ではなくソフトウェアと説明し、結果は誤る可能性があり、資格のある弁護士の確認が必要だとしています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**現行版の公開ダウンロードは見つかりませんでした。クラウドか自社ホストを提供元と相談します。**'],
        columns: ['項目', '入手先'],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[doc.haus](https://doc.haus)',
          },
          {
            '項目': 'ホスティングと料金',
            '入手先': '[問い合わせフォーム](https://doc.haus/contact)（クラウドまたは自社ホスト）',
          },
          {
            '項目': '更新履歴',
            '入手先': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': 'doc.haus上には見つかりません。発行元の[サイト向けポリシー](https://surescale.ai/privacy-policy)はあります',
          },
          {
            '項目': '旧公開版',
            '入手先': '[GitHubの読み取り専用アーカイブ](https://github.com/sure-scale/doc-haus)。セキュリティ更新なし',
          },
        ],
        note: 'アーカイブのREADMEは、旧版の利用者に進行中の案件での使用中止と、削除前にファイルを特定して保全することを求めています。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**現行版の動作要件の公開情報は見つかりませんでした。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'ホスティング',
            '情報源の記載': '提供元のクラウドか自社基盤。切り替え可能',
          },
          {
            '項目': 'モデル',
            '情報源の記載': '任意のAI提供元、またはローカルモデル',
          },
          {
            '項目': 'サインイン',
            '情報源の記載': 'ローカル環境はバージョン2.9.0以降サインインが必要',
          },
          {
            '項目': 'Microsoft Word',
            '情報源の記載': 'Wordアドインで文書の横にチャットと変更履歴を表示',
          },
          {
            '項目': 'ハードウェアとOS',
            '情報源の記載': '非公開',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '提供元が説明する機能',
        items: [
          '**レビュー。** プレイブックに沿った契約確認、表形式の横断レビュー、出典付きの事実時系列。',
          '**起案。** 取引の文書一式を作成し、承認が必要な判断の前に質問します。',
          '**交渉。** ラウンド比較とWordの変更履歴。',
          '**チェック。** 相互参照と定義語を確認し、アップロード文書のAI向け指示文を検出します。',
          '**調査。** 30の法域と、自分のキーを使うCourtListener経由の米国判例（任意）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**公式サイトは、データは手元に残り、いつでも書き出せるとしています。** ローカルモデルならホストする場所で処理される説明になります。自分で選んだクラウド提供元を使えば送ったテキストはそこに届き、提供元ホスティングではそのサービス上に置かれます。',
          '問い合わせフォームは入力内容をdoc.hausのデータベースに保存し、依頼者の機密情報を書かないよう求めています。更新履歴によると、2.9.0ではローカル環境のサインイン、ファイルと通信の制限強化、暗号化バックアップが追加されました。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは提供元の説明です。PromptQuorumはセキュリティ監査、認証、公開されたデータ処理条件を確認できず、ソフトウェアも調べていません。法的助言ではありません。守秘義務と個人情報保護の義務を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**法務チーム**で、レビューと起案を一か所にまとめ、提供元と相談できる方。',
          '**自社基盤が必要な事務所**で、運用担当がいる方。',
          '**趣味用途には不向き：** 保守された無料版は見つかりませんでした。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**現行版のソースとライセンス。** 公開リポジトリは見つかりませんでした。',
          '**品質。** 回答と赤入れの正確さは未検証です。',
          '**データの扱い。** 提供元ホスティングが何をどこにどれだけ保存するかの公開情報は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: ['アプリ', '対応環境', 'ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '対応環境': 'Mac, Windows, Linux, Web',
            'ライセンス': 'MIT',
            '主な違い': 'デスクトップ版のある汎用文書チャット。法務専用ではありません',
          },
          {
            'アプリ': '[DocsGPT](/ja/power-local-llm/docsgpt-review)',
            '対応環境': 'Windows, Mac, Linux',
            'ライセンス': 'MIT',
            '主な違い': '出典付き回答とエージェントを自社運用できる汎用ツール',
          },
          {
            'アプリ': '[Onyx](/ja/power-local-llm/onyx-review)',
            '対応環境': 'Web, Linux',
            'ライセンス': 'MIT + Enterprise',
            '主な違い': '自社ホストの社内検索とチャットを行う汎用ツール',
          },
        ],
        note: 'いずれも汎用の文書ツールで法務専用ではありません。doc.hausとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'doc.hausは今もオープンソースですか？',
            a: '終了した版は公開されたライセンスの下で、学習やフォーク用に残っています。現行版の公開ソースは見つかりませんでした。',
          },
          {
            q: 'アーカイブをフォークして運用できますか？',
            a: '適用されるライセンスの範囲で可能ですが、安全性と更新はフォークを保守する側の責任です。',
          },
          {
            q: 'クラウドモデルなしで動きますか？',
            a: 'サイトは選択肢にローカルモデルを挙げていますが、対応環境やモデルの一覧は見つかりませんでした。機器を決める前に確認してください。',
          },
          {
            q: '最近の変更はどこで分かりますか？',
            a: '公開の更新履歴に日付付きで載っています。2.9.0のクラウドホスティングや2.10.0の案件横断分析などです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '自社ホストの選択肢を持ちつつ、レビュー、時系列、起案、Wordの赤入れを求める法務チームなら、提供元に相談する価値があります。終了した公開版は実案件に使わないでください。購入前に料金、要件、対応ローカルモデル、データ処理条件を確認してください。いずれの公開情報も見つかりませんでした。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[doc.haus](https://doc.haus)と[更新履歴](https://doc.haus/changelog)、2026年12月25日確認。',
          '[doc.haus問い合わせページ](https://doc.haus/contact)：ホスティング、料金、入力情報。',
          '[アーカイブされた公開リポジトリ](https://github.com/sure-scale/doc-haus)：終了告知とライセンス。',
          '[SureScale.aiのプライバシーポリシー](https://surescale.ai/privacy-policy)：発行元とシンガポールの所在地。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AnythingLLM](/ja/power-local-llm/anythingllm-review) — 汎用の文書チャットアプリです。',
          '[DocsGPT](/ja/power-local-llm/docsgpt-review) — 自社運用できる文書回答ツールです。',
          '[Onyx](/ja/power-local-llm/onyx-review) — 自社ホストの社内検索とチャットです。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。',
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
    title: 'doc.haus 评测：免费公开版已停止维护',
    seoTitle: 'doc.haus 评测：免费的公开版现已停止维护',
    intro: '[doc.haus](https://doc.haus) 是 SureScale.ai 面向法务团队的 AI 工作区，用于研究、审阅、比对和起草文件，提供自托管或云托管。本文依据官网和更新日志、发布方网站以及已归档的 GitHub 仓库撰写（2026 年 12 月 25 日查阅）；PromptQuorum 未安装或测试。',
    metaDescription: 'doc.haus 是面向法务团队的 AI 工作区，可自托管或由厂商云托管。免费公开版已停止维护且无安全更新。本文说明获取方式、数据去向和购买前应问的问题。',
    twitterDescription: 'doc.haus 评测：面向法务团队的合同审阅与起草工具。GitHub 上的免费公开版已停止维护，现行版本需通过厂商获取。',
    audience: '适合想了解如何获取 doc.haus、文件流向何处以及免费版停用影响的律师和法务运营人员。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus 评测',
    targetKeywords: ['doc.haus 评测', 'doc.haus 自托管', 'doc.haus GitHub', '法律 AI 本地模型'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus 是面向法务团队的文件工作区，厂商称它可在自有基础设施上配合本地模型运行，也可由厂商托管。** **GitHub 上的免费公开版已停止维护，不再有安全更新，请勿用其处理客户案件。**',
    quickAnswerTop: {
      zh: {
        question: '现在还能免费下载 doc.haus 吗？',
        answer: '没有仍在维护的免费版本。厂商于 2026 年 12 月 14 日停用了公开版及其安装包，并称现行的自托管和云端方案需通过官网或联系表单洽谈。',
        bullets: ['现行版本的价格与托管需向厂商咨询。', '厂商称可选择模型服务商或本地模型。', '厂商称其输出不构成法律意见。'],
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
        label: 'doc.haus 是什么？',
        anchor: 'what-is-doc-haus',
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
        label: '开发方描述的功能',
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
        label: '我们无法核实的内容',
        anchor: 'who-should-not-use',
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
            text: 'doc.haus 是包含合同审阅、事实时间线、起草和 Word 插件的法务文件工作区，可自托管或云托管。',
          },
          {
            type: 'plain-terms',
            text: '团队导入案件文件并提问，得到链接到原文段落的回答，再准备供律师复核的草稿。',
          },
        ],
        items: [
          '版本：2.10.0，更新日志标注日期为 2026 年 12 月 22 日，不适用停更警告。',
          '许可证：未找到现行产品的公开源代码；已停用版本为 GPL-3.0。',
          '开发方：Nicholas Watson 与 SureScale.ai，基于 OpenCode 构建。',
          '价格：未公开。',
        ],
        callouts: [
          {
            type: 'note',
            text: '仅依据公开网页。PromptQuorum 未运行 doc.haus，因此不评价回答质量、修订准确性和安全性。本文不构成法律意见。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**官网没有先说的事：** 首页未提及免费公开版已经停用。',
          '**要求与费用：** 未找到公开的硬件要求、价格和支持的本地运行环境。',
          '**需要留意：** 在 doc.haus 上未找到隐私政策或服务条款；上传客户文件前请索取数据处理协议。',
          '**何时选替代品：** 如果想自行安装免费的通用文档聊天工具，可选 [AnythingLLM](/zh/power-local-llm/anythingllm-review)。',
          '**本页的补充：** 说明旧版停用、未公开事项和应提出的问题。',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'doc.haus 是什么？',
        content: [
          '**厂商称 doc.haus 按案件组织工作：添加文件、提问，得到指向原合同或邮件的回答。** 支持 Word、PDF、邮件、Excel 和 ZIP，也能读取扫描版 PDF。',
          '厂商称其是软件而非律师事务所，结果可能有误，须由合格律师复核。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**未找到现行产品的公开下载；云托管或自托管需与厂商商定。**'],
        columns: ['项目', '获取方式'],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[doc.haus](https://doc.haus)',
          },
          {
            '项目': '托管与价格',
            '获取方式': '[联系表单](https://doc.haus/contact)（云端或自托管）',
          },
          {
            '项目': '更新日志',
            '获取方式': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            '项目': '隐私政策',
            '获取方式': 'doc.haus 上未找到；发布方有[其网站的隐私政策](https://surescale.ai/privacy-policy)',
          },
          {
            '项目': '旧公开版',
            '获取方式': '[GitHub 只读归档](https://github.com/sure-scale/doc-haus)，无安全更新',
          },
        ],
        note: '归档的 README 要求旧版用户停止在进行中的案件里使用，并在删除前找到并保存文件。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: ['**未找到现行产品公开的系统要求。**'],
        columns: ['项目', '来源说明'],
        rows: [
          {
            '项目': '托管方式',
            '来源说明': '厂商云或自有基础设施，可切换',
          },
          {
            '项目': '模型',
            '来源说明': '任选 AI 服务商，或本地模型',
          },
          {
            '项目': '登录',
            '来源说明': '本地安装自 2.9.0 版起需要登录',
          },
          {
            '项目': 'Microsoft Word',
            '来源说明': 'Word 插件在文档旁显示聊天和修订',
          },
          {
            '项目': '硬件与操作系统',
            '来源说明': '未公开',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '开发方描述的功能',
        items: [
          '**审阅。** 按团队规则手册审合同、表格化横向审阅、带来源的事实时间线。',
          '**起草。** 成套起草一项交易的文件，需审批的决定先提问。',
          '**谈判。** 各轮次比对和 Word 修订模式。',
          '**检查。** 核对交叉引用和定义术语，并筛查上传文件中针对 AI 的文字。',
          '**研究。** 覆盖 30 个法域，可选用自己的密钥通过 CourtListener 查美国判例。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**官网称数据保留在你手中，并可随时导出。** 按此描述，使用本地模型时文本在你托管的位置处理；使用你选择的云服务商时，发送的文本会到达该商；使用厂商托管时数据存放在其服务上。',
          '联系表单会把填写内容存入 doc.haus 数据库，并要求不要填写客户机密信息。据更新日志，2.9.0 版增加了本地安装登录、更严格的文件与网络限制以及加密备份。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为厂商说法。PromptQuorum 未找到安全审计、认证或公开的数据处理条款，也未检查软件。本文不构成法律意见，请核对保密义务和个人信息保护要求。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: ['**希望审阅与起草合一**并能与厂商洽谈的法务团队。', '**需要自有基础设施**且有人运维的律所。', '**不适合个人尝鲜：** 未找到仍在维护的免费下载。'],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**现行版本的源码与许可。** 未找到公开仓库。',
          '**质量。** 未测试回答和修订的准确性。',
          '**数据处理。** 未找到关于厂商托管存储什么、存在哪里、保存多久的公开说明。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: ['应用', '平台', '许可证', '主要区别'],
        rows: [
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '平台': 'Mac, Windows, Linux, Web',
            '许可证': 'MIT',
            '主要区别': '带桌面应用的通用文档聊天，并非专为法律案件设计',
          },
          {
            '应用': '[DocsGPT](/zh/power-local-llm/docsgpt-review)',
            '平台': 'Windows, Mac, Linux',
            '许可证': 'MIT',
            '主要区别': '可自托管、带引用与智能体的文档问答通用工具',
          },
          {
            '应用': '[Onyx](/zh/power-local-llm/onyx-review)',
            '平台': 'Web, Linux',
            '许可证': 'MIT + Enterprise',
            '主要区别': '自托管的企业搜索与聊天通用工具',
          },
        ],
        note: '这些是通用文档工具，并非法务工作区，且均未与 doc.haus 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'doc.haus 还是开源的吗？',
            a: '已停用版本仍按其公开许可证提供，供研究和分叉。未找到现行产品的公开源码。',
          },
          {
            q: '可以分叉归档并运行吗？',
            a: '在适用的许可证下可以，但分叉维护者须自行负责安全和更新。',
          },
          {
            q: '不用云端模型能运行吗？',
            a: '官网将本地模型列为选项，但未找到支持的运行环境或模型清单，规划硬件前请先询问。',
          },
          {
            q: '近期改动在哪里查看？',
            a: '公开更新日志列有带日期的版本，例如 2.9.0 的云托管和 2.10.0 的跨案件分析。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果法务团队需要审阅、时间线、起草和 Word 修订，并希望保留自托管选项，doc.haus 值得向厂商咨询。已停用的公开版不要用于真实案件。购买前请确认价格、系统要求、支持的本地模型和数据处理条款，这些内容未找到公开说明。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[doc.haus](https://doc.haus) 及其[更新日志](https://doc.haus/changelog)，2026 年 12 月 25 日查阅。',
          '[doc.haus 联系页面](https://doc.haus/contact)：托管、价格和表单数据。',
          '[已归档的公开仓库](https://github.com/sure-scale/doc-haus)：停用声明与许可。',
          '[SureScale.ai 隐私政策](https://surescale.ai/privacy-policy)：发布方及新加坡地址。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 通用文档聊天应用。',
          '[DocsGPT](/zh/power-local-llm/docsgpt-review) — 可自托管的文档问答工具。',
          '[Onyx](/zh/power-local-llm/onyx-review) — 自托管的企业搜索与聊天。',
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
    title: 'مراجعة doc.haus: النسخة العامة المجانية توقفت',
    seoTitle: 'مراجعة doc.haus: النسخة العامة المجانية توقفت نهائيًا',
    intro: '[doc.haus](https://doc.haus) مساحة عمل بالذكاء الاصطناعي للفرق القانونية من SureScale.ai للبحث في المستندات ومراجعتها ومقارنتها وصياغتها، وتُقدَّم باستضافة ذاتية أو سحابية. تستند هذه المراجعة إلى الموقع وسجل التغييرات وموقع الناشر ومستودع GitHub المؤرشف، التي قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البرنامج ولم يختبره.',
    metaDescription: 'doc.haus مساحة عمل ذكاء اصطناعي للفرق القانونية، باستضافة ذاتية أو سحابية. أُوقفت نسخته العامة المجانية ولم تعد تُحدَّث. ما يجب سؤاله قبل الشراء.',
    twitterDescription: 'doc.haus: مساحة لمراجعة العقود والصياغة للفرق القانونية. النسخة المجانية على GitHub متوقفة، والحصول على النسخة الحالية يتم عبر الشركة.',
    audience: 'للمحامين وفرق العمليات القانونية الراغبين في معرفة كيفية الحصول على doc.haus وأين تذهب المستندات وماذا يعني توقف النسخة المجانية.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة doc.haus',
    targetKeywords: [
      'مراجعة doc.haus',
      'doc.haus استضافة ذاتية',
      'doc.haus على GitHub',
      'مساحة عمل قانونية بنموذج محلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus مساحة مستندات للفرق القانونية، وتقول الشركة إنه يمكن تشغيلها على بنيتك الخاصة بنموذج محلي أو استضافتها لديها.** **النسخة العامة المجانية على GitHub متوقفة ولا تتلقى تحديثات أمنية، فلا تستخدم أي نسخة منها في ملفات العملاء.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ما زال بالإمكان تنزيل doc.haus مجانًا؟',
        answer: 'ليس كمنتج تجري صيانته. أوقفت الشركة النسخة العامة ومثبّتاتها في 14 ديسمبر 2026، وتقول إن خياري الاستضافة الذاتية والسحابية الحاليين يُرتَّبان عبر الموقع أو نموذج التواصل.',
        bullets: [
          'للحصول على النسخة الحالية اسأل الشركة عن السعر والاستضافة.',
          'تقول الشركة إنك تختار مزوّد نماذج أو نموذجًا محليًا.',
          'تقول الشركة إن المخرجات ليست استشارة قانونية.',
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
        label: 'ما هو doc.haus؟',
        anchor: 'what-is-doc-haus',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ميزات كما يصفها المطوّر',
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
        label: 'ما تعذّر علينا التحقق منه',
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
            text: 'doc.haus مساحة مستندات قانونية فيها مراجعة العقود والتسلسل الزمني والصياغة وإضافة Word، باستضافة ذاتية أو سحابية.',
          },
          {
            type: 'plain-terms',
            text: 'يحمّل الفريق مستندات القضية ويسأل، فيتلقى إجابات مرتبطة بمقاطعها الأصلية ويُعدّ مسودات يراجعها محامٍ.',
          },
        ],
        items: [
          'الإصدار: 2.10.0 بتاريخ 22 ديسمبر 2026 في سجل التغييرات، فلا ينطبق تحذير الإهمال.',
          'الترخيص: لم نجد شيفرة عامة للمنتج الحالي، وكانت النسخة المتوقفة برخصة GPL-3.0.',
          'المطوّر: Nicholas Watson وSureScale.ai، اعتمادًا على OpenCode.',
          'السعر: غير منشور.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد المراجعة على صفحات عامة فقط. لم يشغّل PromptQuorum البرنامج، فلا تقييم لجودة الإجابات أو دقة التعديلات أو الأمان. وليست هذه استشارة قانونية.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما لا يُقال أولًا:** لا تذكر الصفحة الرئيسية أن النسخة العامة المجانية قد أُوقفت.',
          '**المتطلبات والتكلفة:** لم نجد متطلبات عتاد ولا سعرًا ولا بيئات تشغيل محلية مدعومة منشورة.',
          '**سبب للحذر:** لم نجد سياسة خصوصية أو شروطًا على doc.haus، فاطلب اتفاقية معالجة بيانات قبل رفع مستندات العملاء.',
          '**متى يناسبك بديل:** اختر [AnythingLLM](/ar/power-local-llm/anythingllm-review) إن أردت محادثة مستندات عامة ومجانية تثبتها بنفسك.',
          '**ما تضيفه هذه الصفحة:** توقف النسخة القديمة وما لم يُنشر والأسئلة الواجب طرحها.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'ما هو doc.haus؟',
        content: [
          '**تقول الشركة إن doc.haus ينظّم العمل بحسب القضية: تضيف المستندات وتسأل فتتلقى إجابات تعود إلى العقد أو البريد الأصلي.** ويقرأ Word وPDF والبريد وExcel وZIP، ومنها ملفات PDF الممسوحة ضوئيًا.',
          'تصفه الشركة بأنه برنامج لا مكتب محاماة، وتنبّه إلى أن نتائجه قد تخطئ وتحتاج مراجعة محامٍ مؤهل.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**لم نجد تنزيلًا عامًا للمنتج الحالي، وتُرتَّب الاستضافة السحابية أو الذاتية مع الشركة.**',
        ],
        columns: ['الخيار', 'كيفية الحصول'],
        rows: [
          {
            'الخيار': 'الموقع',
            'كيفية الحصول': '[doc.haus](https://doc.haus)',
          },
          {
            'الخيار': 'الاستضافة والسعر',
            'كيفية الحصول': '[نموذج التواصل](https://doc.haus/contact) للسحابية أو الذاتية',
          },
          {
            'الخيار': 'سجل التغييرات',
            'كيفية الحصول': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول': 'لم نجد واحدة على doc.haus، ولدى الناشر [سياسة لموقعه](https://surescale.ai/privacy-policy)',
          },
          {
            'الخيار': 'النسخة العامة القديمة',
            'كيفية الحصول': '[أرشيف للقراءة فقط على GitHub](https://github.com/sure-scale/doc-haus) دون تحديثات أمنية',
          },
        ],
        note: 'يطلب ملف README في الأرشيف من مستخدمي النسخة القديمة التوقف عن استخدامها في القضايا الجارية وتحديد ملفاتهم وحفظها قبل إزالتها.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: ['**لم نجد متطلبات تشغيل منشورة للمنتج الحالي.**'],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'الاستضافة',
            'ما تقوله المصادر': 'سحابة الشركة أو بنيتك الخاصة، ويمكن التبديل',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'مزوّد ذكاء اصطناعي تختاره أو نموذج محلي',
          },
          {
            'البند': 'تسجيل الدخول',
            'ما تقوله المصادر': 'تتطلبه التثبيتات المحلية منذ الإصدار 2.9.0',
          },
          {
            'البند': 'Microsoft Word',
            'ما تقوله المصادر': 'إضافة تعرض المحادثة والتعديلات المتتبعة بجانب المستند',
          },
          {
            'البند': 'العتاد ونظام التشغيل',
            'ما تقوله المصادر': 'غير منشورة',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'ميزات كما يصفها المطوّر',
        items: [
          '**المراجعة.** فحص العقود وفق دليل فريقك ومراجعة جدولية وتسلسل زمني للوقائع بمصادر.',
          '**الصياغة.** مستندات المعاملة كمجموعة واحدة مع أسئلة قبل القرارات التي تحتاج موافقة.',
          '**التفاوض.** مقارنة الجولات وتتبع التغييرات في Word.',
          '**الفحوص.** تدقيق الإحالات والمصطلحات المعرّفة، وفحص الملفات المرفوعة بحثًا عن نص موجَّه للذكاء الاصطناعي.',
          '**البحث.** 30 ولاية قضائية، واختياريًا السوابق الأمريكية عبر CourtListener بمفتاحك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول الموقع إن بياناتك تبقى معك ويمكن تصديرها في أي وقت.** مع نموذج محلي يعني هذا الوصف أن المعالجة تتم حيث تستضيف؛ ومع مزوّد سحابي تختاره تصل النصوص المرسلة إليه، ومع استضافة الشركة تبقى على خدمتها.',
          'يخزّن نموذج التواصل بياناتك في قاعدة بيانات doc.haus ويطلب عدم إدراج معلومات سرية للعملاء. ووفق سجل التغييرات أضاف الإصدار 2.9.0 تسجيل الدخول للتثبيت المحلي وقيودًا أشد على الملفات والشبكة ونسخًا احتياطيًا مشفرًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات الشركة. لم يجد PromptQuorum تدقيقًا أمنيًا أو شهادة أو شروط معالجة منشورة، ولم يفحص البرنامج. وليست استشارة قانونية؛ تحقق من واجبات السرية المهنية وحماية البيانات.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الفرق القانونية** التي تريد المراجعة والصياغة في مكان واحد ويمكنها التعامل مع شركة.',
          '**المكاتب التي تحتاج بنيتها الخاصة** ولديها من يشغّلها.',
          '**لا يناسب الاستخدام الهاوي:** لم نجد تنزيلًا مجانيًا تجري صيانته.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما تعذّر علينا التحقق منه',
        items: [
          '**الشيفرة والترخيص الحاليان.** لم نجد مستودعًا عامًا للمنتج الحالي.',
          '**الجودة.** لم تُختبر دقة الإجابات أو التعديلات.',
          '**البيانات.** لم نجد ما يبيّن ما تخزّنه استضافة الشركة وأين وإلى متى.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'المنصات': 'Mac, Windows, Linux, Web',
            'الترخيص': 'MIT',
            'الفرق الأساسي': 'محادثة مستندات عامة بتطبيق سطح مكتب، غير مخصصة للقضايا القانونية',
          },
          {
            'التطبيق': '[DocsGPT](/ar/power-local-llm/docsgpt-review)',
            'المنصات': 'Windows, Mac, Linux',
            'الترخيص': 'MIT',
            'الفرق الأساسي': 'إجابات من المستندات مع مصادر ووكلاء على خادمك، أداة عامة',
          },
          {
            'التطبيق': '[Onyx](/ar/power-local-llm/onyx-review)',
            'المنصات': 'Web, Linux',
            'الترخيص': 'MIT + Enterprise',
            'الفرق الأساسي': 'بحث مؤسسي ومحادثة باستضافة ذاتية، أداة عامة',
          },
        ],
        note: 'هذه أدوات مستندات عامة لا مساحات عمل قانونية، ولم يُختبر أي منها مقابل doc.haus.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ما زال doc.haus مفتوح المصدر؟',
            a: 'تبقى النسخة المتوقفة متاحة بتراخيصها المنشورة للدراسة والتفريع، ولم نجد شيفرة عامة للمنتج الحالي.',
          },
          {
            q: 'هل أستطيع تفريع الأرشيف وتشغيله؟',
            a: 'تسمح الشركة بذلك وفق التراخيص المطبقة، ومن يصون التفريع مسؤول عن أمانه وتحديثاته.',
          },
          {
            q: 'هل يعمل دون نموذج سحابي؟',
            a: 'يذكر الموقع النموذج المحلي ضمن الخيارات، ولم نجد قائمة بالبيئات أو النماذج المدعومة، فاسأل قبل تخطيط العتاد.',
          },
          {
            q: 'أين أرى التغييرات الأخيرة؟',
            a: 'في سجل التغييرات العام بإصدارات مؤرخة، مثل الاستضافة السحابية في 2.9.0 والتحليل عبر القضايا في 2.10.0.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق doc.haus التواصل مع الشركة إذا أراد فريق قانوني المراجعة والتسلسل الزمني والصياغة وتعديلات Word مع خيار الاستضافة الذاتية. لا تستخدم النسخة العامة المتوقفة في قضايا حقيقية. وقبل الشراء اطلب السعر والمتطلبات والنماذج المحلية وشروط معالجة البيانات، فلم نجد شيئًا منها منشورًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[doc.haus](https://doc.haus) و[سجل التغييرات](https://doc.haus/changelog)، قُرئا في 25 ديسمبر 2026.',
          '[صفحة التواصل](https://doc.haus/contact): الاستضافة والسعر وبيانات النموذج.',
          '[المستودع العام المؤرشف](https://github.com/sure-scale/doc-haus): إشعار الإيقاف والتراخيص.',
          '[سياسة خصوصية SureScale.ai](https://surescale.ai/privacy-policy): الناشر وعنوانه في سنغافورة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[AnythingLLM](/ar/power-local-llm/anythingllm-review) — تطبيق عام لمحادثة المستندات.',
          '[DocsGPT](/ar/power-local-llm/docsgpt-review) — أداة إجابات من المستندات على خادمك.',
          '[Onyx](/ar/power-local-llm/onyx-review) — بحث مؤسسي ومحادثة باستضافة ذاتية.',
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
    title: 'doc.haus 리뷰: 무료 공개판은 지원 종료',
    seoTitle: 'doc.haus 리뷰: 무료 공개판은 지원 종료',
    intro: '[doc.haus](https://doc.haus)는 SureScale.ai의 법무팀용 AI 작업 공간으로 문서를 조사, 검토, 비교, 작성하는 데 쓰며 자체 호스팅 또는 클라우드 호스팅으로 제공됩니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 사이트와 변경 기록, 발행사 사이트, 보관 처리된 GitHub 저장소를 근거로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'doc.haus는 법무팀용 AI 작업 공간으로 자체 호스팅이나 클라우드로 제공됩니다. 무료 공개판은 종료되어 업데이트가 없습니다. 도입 전 확인할 점을 정리했습니다.',
    twitterDescription: 'doc.haus 리뷰: 법무팀용 계약 검토·초안 작성 도구. GitHub의 무료 공개판은 종료되었고 현행판은 업체를 통해 이용합니다.',
    audience: 'doc.haus를 받는 방법, 문서가 어디로 가는지, 무료판 종료가 무엇을 뜻하는지 알고 싶은 변호사와 법무 운영 담당자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'doc.haus 리뷰',
    targetKeywords: ['doc.haus 리뷰', 'doc.haus 자체 호스팅', 'doc.haus GitHub', '로컬 모델 법률 AI'],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**doc.haus는 법무팀용 문서 작업 공간으로, 업체에 따르면 자체 인프라에서 로컬 모델과 함께 운영하거나 업체 호스팅을 이용할 수 있습니다.** **GitHub의 무료 공개판은 지원이 종료되어 보안 업데이트가 없으므로 의뢰인 사건에는 사용하지 마십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'doc.haus를 아직 무료로 받을 수 있습니까?',
        answer: '유지 관리되는 제품으로는 받을 수 없습니다. 업체는 2026년 12월 14일에 공개판과 설치 파일을 종료했고, 현재의 자체 호스팅과 클라우드 옵션은 사이트나 문의 양식으로 협의한다고 밝힙니다.',
        bullets: [
          '현행판은 가격과 호스팅을 업체에 문의합니다.',
          '업체에 따르면 모델 제공업체나 로컬 모델을 선택합니다.',
          '업체는 결과가 법률 자문이 아니라고 밝힙니다.',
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
        label: 'doc.haus란 무엇입니까?',
        anchor: 'what-is-doc-haus',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '개발 측이 설명하는 기능',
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
            text: 'doc.haus는 계약 검토, 사실 연표, 초안 작성, Word 추가 기능을 갖춘 법무 문서 작업 공간으로 자체 호스팅이나 클라우드로 제공됩니다.',
          },
          {
            type: 'plain-terms',
            text: '팀이 사건 문서를 올려 질문하면 근거 구절에 연결된 답을 받고, 변호사가 검토할 초안을 준비합니다.',
          },
        ],
        items: [
          '버전: 2.10.0, 변경 기록상 2026년 12월 22일자로 방치 경고는 해당되지 않습니다.',
          '라이선스: 현행 제품의 공개 소스는 찾지 못했으며 종료된 판은 GPL-3.0이었습니다.',
          '개발: Nicholas Watson과 SureScale.ai, OpenCode 기반.',
          '가격: 공개되지 않음.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공개 페이지만 근거로 했습니다. PromptQuorum은 실행하지 않았으므로 답변 품질, 수정 정확도, 보안은 평가하지 않았습니다. 법률 자문이 아닙니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**먼저 알려 주지 않는 점:** 무료 공개판이 종료되었다는 사실이 첫 화면에 없습니다.',
          '**요구 사항과 비용:** 공개된 하드웨어 사양, 가격, 지원 로컬 실행 환경을 찾지 못했습니다.',
          '**주의할 점:** doc.haus에서 개인정보 처리방침과 약관을 찾지 못했습니다. 의뢰인 문서를 올리기 전에 데이터 처리 계약을 요청하십시오.',
          '**대안이 나은 경우:** 직접 설치하는 무료 범용 문서 채팅이 필요하면 [AnythingLLM](/ko/power-local-llm/anythingllm-review)이 맞습니다.',
          '**이 페이지가 더하는 것:** 구판 종료, 미공개 항목, 물어야 할 질문을 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-doc-haus',
        title: 'doc.haus란 무엇입니까?',
        content: [
          '**업체에 따르면 doc.haus는 사건 단위로 작업을 정리합니다. 문서를 추가해 질문하면 원본 계약서나 이메일로 연결되는 답을 받습니다.** Word, PDF, 이메일, Excel, ZIP과 스캔 PDF를 읽습니다.',
          '업체는 이 제품이 로펌이 아닌 소프트웨어이며 결과가 틀릴 수 있어 자격 있는 변호사의 검토가 필요하다고 밝힙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**현행 제품의 공개 다운로드는 찾지 못했으며 클라우드나 자체 호스팅을 업체와 협의합니다.**'],
        columns: ['항목', '받는 곳'],
        rows: [
          {
            '항목': '웹사이트',
            '받는 곳': '[doc.haus](https://doc.haus)',
          },
          {
            '항목': '호스팅과 가격',
            '받는 곳': '클라우드 또는 자체 호스팅 [문의 양식](https://doc.haus/contact)',
          },
          {
            '항목': '변경 기록',
            '받는 곳': '[doc.haus/changelog](https://doc.haus/changelog)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳': 'doc.haus에서는 찾지 못했으며 발행사의 [웹사이트용 방침](https://surescale.ai/privacy-policy)은 있습니다',
          },
          {
            '항목': '구 공개판',
            '받는 곳': '[GitHub 읽기 전용 보관소](https://github.com/sure-scale/doc-haus), 보안 업데이트 없음',
          },
        ],
        note: '보관소 README는 구판 사용자에게 진행 중인 사건에서 사용을 중단하고 삭제 전에 파일을 찾아 보존하라고 안내합니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사양',
        content: ['**현행 제품의 공개된 시스템 요구 사항을 찾지 못했습니다.**'],
        columns: ['항목', '출처의 설명'],
        rows: [
          {
            '항목': '호스팅',
            '출처의 설명': '업체 클라우드 또는 자체 인프라, 전환 가능',
          },
          {
            '항목': '모델',
            '출처의 설명': '원하는 AI 제공업체 또는 로컬 모델',
          },
          {
            '항목': '로그인',
            '출처의 설명': '로컬 설치는 2.9.0 버전부터 로그인 필요',
          },
          {
            '항목': 'Microsoft Word',
            '출처의 설명': 'Word 추가 기능이 문서 옆에 채팅과 변경 추적을 표시',
          },
          {
            '항목': '하드웨어와 운영체제',
            '출처의 설명': '비공개',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '개발 측이 설명하는 기능',
        items: [
          '**검토.** 팀 플레이북 기준 계약 검토, 표 형식 비교 검토, 출처가 달린 사실 연표.',
          '**작성.** 거래 문서를 한 묶음으로 작성하고 승인이 필요한 결정 전에 질문합니다.',
          '**협상.** 라운드 비교와 Word 변경 내용 추적.',
          '**점검.** 상호 참조와 정의 용어를 확인하고, 올린 파일에서 AI를 겨냥한 문구를 검사합니다.',
          '**리서치.** 30개 관할과, 본인 키로 CourtListener를 통한 미국 판례(선택).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**사이트는 데이터가 사용자에게 남고 언제든 내보낼 수 있다고 밝힙니다.** 로컬 모델이면 이 설명상 호스팅하는 곳에서 처리됩니다. 직접 고른 클라우드 업체를 쓰면 보낸 텍스트가 그곳으로 가고, 업체 호스팅이면 해당 서비스에 남습니다.',
          '문의 양식은 입력 내용을 doc.haus 데이터베이스에 저장하며 의뢰인 기밀을 적지 말라고 요청합니다. 변경 기록에 따르면 2.9.0에서는 로컬 설치 로그인, 파일·네트워크 제한 강화, 암호화 백업이 추가되었습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '업체 측 설명입니다. PromptQuorum은 보안 감사, 인증, 공개된 데이터 처리 조건을 찾지 못했고 소프트웨어를 점검하지 않았습니다. 법률 자문이 아니므로 비밀 유지 의무와 개인정보 보호 의무를 확인하십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**검토와 작성을 한곳에서** 하고 싶고 업체와 협의할 수 있는 법무팀.',
          '**자체 인프라가 필요한 사무소**로 운영 담당자가 있는 곳.',
          '**취미용에는 맞지 않음:** 유지 관리되는 무료 다운로드를 찾지 못했습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**현행 소스와 라이선스.** 현행 제품의 공개 저장소를 찾지 못했습니다.',
          '**품질.** 답변과 수정의 정확도는 시험하지 않았습니다.',
          '**데이터 처리.** 업체 호스팅이 무엇을 어디에 얼마나 저장하는지에 대한 공개 설명을 찾지 못했습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '라이선스': 'MIT',
            '주요 차이': '데스크톱 앱이 있는 범용 문서 채팅으로 법률 사건 전용이 아닙니다',
          },
          {
            '앱': '[DocsGPT](/ko/power-local-llm/docsgpt-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '라이선스': 'MIT',
            '주요 차이': '출처와 에이전트를 갖춘 자체 호스팅 문서 답변 범용 도구',
          },
          {
            '앱': '[Onyx](/ko/power-local-llm/onyx-review)',
            '플랫폼': 'Web, Linux',
            '라이선스': 'MIT + Enterprise',
            '주요 차이': '자체 호스팅 기업 검색·채팅 범용 도구',
          },
        ],
        note: '모두 범용 문서 도구이며 법무 작업 공간이 아닙니다. doc.haus와 비교 테스트한 도구는 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'doc.haus는 아직 오픈소스입니까?',
            a: '종료된 판은 공개된 라이선스에 따라 학습과 포크용으로 남아 있습니다. 현행 제품의 공개 소스는 찾지 못했습니다.',
          },
          {
            q: '보관본을 포크해 운영해도 됩니까?',
            a: '적용되는 라이선스 범위에서 가능하지만 보안과 업데이트는 포크를 관리하는 쪽의 책임입니다.',
          },
          {
            q: '클라우드 모델 없이 동작합니까?',
            a: '사이트는 선택지에 로컬 모델을 넣었지만 지원 환경이나 모델 목록은 찾지 못했으므로 장비를 정하기 전에 문의하십시오.',
          },
          {
            q: '최근 변경은 어디에서 봅니까?',
            a: '공개 변경 기록에 날짜가 있는 버전이 나옵니다. 2.9.0의 클라우드 호스팅, 2.10.0의 사건 간 분석 등입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '검토, 연표, 작성, Word 수정과 자체 호스팅 선택지를 원하는 법무팀이라면 업체에 상담해 볼 만합니다. 종료된 공개판은 실제 사건에 쓰지 마십시오. 구매 전에 가격, 요구 사항, 지원 로컬 모델, 데이터 처리 조건을 확인해야 하며 이 항목들의 공개 설명은 찾지 못했습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[doc.haus](https://doc.haus)와 [변경 기록](https://doc.haus/changelog), 2026년 12월 25일 확인.',
          '[doc.haus 문의 페이지](https://doc.haus/contact): 호스팅, 가격, 양식 데이터.',
          '[보관 처리된 공개 저장소](https://github.com/sure-scale/doc-haus): 종료 안내와 라이선스.',
          '[SureScale.ai 개인정보 처리방침](https://surescale.ai/privacy-policy): 발행사와 싱가포르 주소.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 범용 문서 채팅 앱입니다.',
          '[DocsGPT](/ko/power-local-llm/docsgpt-review) — 자체 호스팅이 가능한 문서 답변 도구입니다.',
          '[Onyx](/ko/power-local-llm/onyx-review) — 자체 호스팅 기업 검색·채팅입니다.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
