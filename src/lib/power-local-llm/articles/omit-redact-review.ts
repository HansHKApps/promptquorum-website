// Omit Redact Review: offline PII redaction for Windows, macOS in beta (Omit Systems)
// Slug: omit-redact-review
// Companion to: stirling-pdf-review, xberg-review, nutrient-review
// Sources (all read 2026-12-25, no hands-on testing): omitsys.com product, download, pricing, release notes, security, privacy,
// EULA, docs and blog pages; github.com/ranjandsingh/omit-releases (v1.0.2, 2026-10-31).
// Last upstream update: 2026-11-01 (macOS beta 0.9.1); Windows stable 1.0.2 of 2026-10-31. Prices are vendor-billed USD. No founder badge.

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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omit Redact: No Legal Entity Named in Its Privacy Policy',
    seoTitle: 'Omit Redact: No Legal Entity Named in Its Privacy Policy',
    originalSource: 'https://omitsys.com/products/redact/',
    nugget: {
      angle: 'no legal entity named in its privacy policy',
      fact: 'When read on 25 December 2026, the privacy policy and licence agreement still showed unfilled placeholders for the legal entity name, registered address and governing law.',
      sourceUrl: 'https://omitsys.com/privacy/',
      readDate: '2026-12-25',
    },
    intro: '[Omit Redact](https://omitsys.com/products/redact/) is a closed-source desktop app from Omit Systems, founded by Ranjan Singh, that finds and removes personal data in files on your own computer. This review is based on the maker\'s website and release notes, read on 25 December 2026; PromptQuorum has not installed or tested Omit Redact.',
    metaDescription: 'Omit Redact strips personal data from files offline on Windows, with a macOS beta. Its privacy policy and licence still show unfilled legal fields.',
    twitterDescription: 'Omit Redact review: offline PII redaction with local AI. What the privacy policy leaves blank, what the macOS beta lacks and what it costs.',
    audience: 'People who need to remove names and identifiers from documents before sharing them and want to know what Omit Redact costs, runs on and leaves open.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omit Redact review',
    targetKeywords: [
      'omit redact review',
      'omit redact',
      'omit systems',
      'offline pii redaction',
      'redact pdf offline',
      'omit redact price',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact is offline software that redacts personal data from documents on Windows, with a beta for macOS.** **Before you pay, note that its privacy policy and licence agreement still had blank placeholders for the company\'s legal name, address and governing law when we read them.**',
    quickAnswerTop: {
      en: {
        question: 'Does Omit Redact upload your documents?',
        answer: 'Omit Systems says no: detection and redaction run on your own computer, with no account and no telemetry in the app. The light installer downloads extra languages only when you ask.',
        bullets: [
          'The offline installer is a 935 MB download and needs about 1.5 GB of disk space.',
          'The maker lists 8 GB of memory and 64-bit Windows 10 or 11.',
          'The Windows installer is not code-signed, so SmartScreen warns on first launch.',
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
        label: 'Before You Install Omit Redact',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Omit Redact?',
        anchor: 'what-is-omit-redact',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'what-it-does',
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
            text: 'Omit Redact scans text, Office, PDF, image and email files for personal data, lets you review each find and writes a redacted copy.',
          },
          {
            type: 'plain-terms',
            text: 'You drop in a file, check what the app marked, and get a new cleaned file while the original stays as it was.',
          },
        ],
        items: [
          'Version: 1.0.2 for Windows (31 October 2026) and 0.9.1 beta for macOS (1 November 2026), so no stale-project warning applies.',
          'Price: the Protect clipboard guard is free; file redaction has a 15-day trial, then a one-time licence from $24.99.',
          'Accuracy, as claimed by the maker: its model missed 3.1% of personal data on NVIDIA\'s public Nemotron-PII test set.',
          'Names are detected in seven European languages; Japanese, Korean and Chinese names are not.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on pages read on 25 December 2026. PromptQuorum has not installed or tested the app and did not check the accuracy figures.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Omit Redact',
        content: '**Check who you are contracting with, which installer you need and what the macOS beta cannot do yet.**',
        items: [
          'Not on the product page: the [privacy policy](https://omitsys.com/privacy/) says Omit is published by Omit Systems with "legal entity name and registered address to be completed", and the [licence agreement](https://omitsys.com/eula/) leaves governing law to be completed. Ask hello@omitsys.com before business use.',
          'Known limit: per the [release notes](https://omitsys.com/releases/), the reversible vault (restoring redacted names) was not yet working on macOS, and the macOS build is unsigned.',
          'Be careful: detection is statistical. The maker says it flagged something in 88 of 744 of its own documents that held no personal data ([release post](https://omitsys.com/blog/omit-redact-1-0-stable/)), so review both misses and false alarms.',
          'Alternatives: [Stirling PDF](/power-local-llm/stirling-pdf-review) if you mainly edit PDFs and want redaction among many tools; [Xberg](/power-local-llm/xberg-review) if you build your own document pipeline.',
          'Installer choice: the [download page](https://omitsys.com/download/) says the light installer has no Accuracy tier, while a [release note](https://omitsys.com/releases/) of 1 November 2026 says it fetches that model on demand. Check before buying, or take the offline installer.',
        ],
        note: 'What this page adds: the legal blanks, macOS gaps, language limits and licence terms in one place.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'What Is Omit Redact?',
        content: [
          '**Omit Redact reads TXT, DOCX, PDF, CSV, XLSX, JSON, PNG, JPG, TIFF, scanned PDF, EML and MSG files and marks names, organisations, places and identifiers.** Scanned pages go through bundled optical character recognition (OCR).',
          'Two detection levels exist: Fast, and an Accuracy level that runs a model the maker fine-tuned from GLiNER2. The maker is Omit Systems; other apps (Voice, Convert, Meet) were listed as coming soon.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Omit Redact is downloaded from the maker\'s website as a Windows installer or a macOS disk image.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Windows',
            Details: '[Download page](https://omitsys.com/download/): offline or light installer, Windows 10 or 11, 64-bit',
          },
          {
            Item: 'macOS (beta)',
            Details: 'Apple Silicon build for macOS 15 or newer; Intel build for macOS 13 or newer',
          },
          {
            Item: 'Linux',
            Details: 'No build',
          },
          {
            Item: 'Personal licence',
            Details: '$24.99 once: non-commercial, one person, one device',
          },
          {
            Item: 'Commercial licence',
            Details: '$149.99 once: one person, up to two devices',
          },
          {
            Item: 'Full Suite',
            Details: '$199 once, includes later Omit apps',
          },
          {
            Item: 'Updates',
            Details: '12 months included; the version you hold keeps working',
          },
          {
            Item: 'Website',
            Details: '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            Item: 'Privacy policy',
            Details: '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: 'Version checked: [1.0.2 on GitHub](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2), dated 31 October 2026; [release notes](https://omitsys.com/releases/) list macOS 0.9.1 on 1 November 2026. Prices from the [pricing page](https://omitsys.com/pricing/).',
      },
      features: {
        id: 'what-it-does',
        title: 'What It Does',
        content: [
          '**These are the maker\'s stated functions; none was tested.**',
        ],
        items: [
          '**Review first.** Detections are grouped per file and you can uncheck false alarms before anything is written.',
          '**Six operators.** Label, black box, mask, hash, keep or pseudonymise, chosen per data type.',
          '**PDF handling.** The maker says text is removed from the PDF rather than covered.',
          '**Audit report.** Each run writes an HTML report of what was found and how it was handled.',
          '**Bulk and known terms.** Whole folders, plus a list of names that must always be redacted.',
          '**Protect.** A clipboard guard that redacts what you copy; it is off until you switch it on.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The maker states that the apps send no documents or results anywhere and that licences are checked offline.** The website is separate: per the [privacy policy](https://omitsys.com/privacy/), last updated 23 August 2026, it uses PostHog and Vercel Analytics, and purchases go through Lemon Squeezy.',
          'The maker holds no SOC 2 or ISO 27001 certificate and says so on its [security page](https://omitsys.com/security/). It suggests checking the offline claim by disconnecting the computer and running a redaction.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the company\'s statements. PromptQuorum has not inspected network traffic. Redacting a file does not by itself make its use lawful; this is not legal advice.',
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
            App: '[Stirling PDF](/power-local-llm/stirling-pdf-review)',
            Platforms: 'Windows, macOS, Linux, self-hosted',
            'Price / license': 'Freemium / open-core',
            'Key difference': 'PDF toolkit with redaction; its AI features are not local by default',
          },
          {
            App: '[Xberg](/power-local-llm/xberg-review)',
            Platforms: 'Linux, macOS, Windows',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Document extraction library for developers',
          },
          {
            App: '[Nutrient](/power-local-llm/nutrient-review)',
            Platforms: 'Desktop, mobile, server',
            'Price / license': 'Freemium / commercial',
            'Key difference': 'SDKs that add PDF redaction to your own app',
          },
        ],
        note: 'Compare current terms on each product\'s own page; none was tested against Omit Redact.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which languages does name detection cover?',
            a: 'English, German, French, Spanish, Italian, Portuguese and Dutch, per the [language post](https://omitsys.com/blog/what-languages-omit-works-in/). Identifiers such as IBANs or passport numbers are matched by pattern in other languages too.',
          },
          {
            q: 'Is the interface fully translated?',
            a: 'No. The maker says it runs in five languages and that about one in nine interface strings was still English in the other four.',
          },
          {
            q: 'What happens after a refund?',
            a: 'The licence agreement says an issued key is not revoked, because licences are checked offline; the refund itself is recorded.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Omit Redact is a focused offline redactor with a clear feature list and unusually open notes about what it misses. Against that stand the blank legal fields, unsigned installers, a beta-only Mac build and no independent accuracy check. It suits people who want local redaction and will review every result; organisations that need a named contract partner should get the missing details in writing first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Omit Redact product page](https://omitsys.com/products/redact/) and [download page](https://omitsys.com/download/) — features and requirements; read 25 December 2026.',
          '[Release notes](https://omitsys.com/releases/) — versions and dates.',
          '[Privacy policy](https://omitsys.com/privacy/) and [licence agreement](https://omitsys.com/eula/) — data handling and terms.',
          '[Pricing](https://omitsys.com/pricing/) — licences.',
          '[1.0 release post](https://omitsys.com/blog/omit-redact-1-0-stable/) and [language post](https://omitsys.com/blog/what-languages-omit-works-in/) — the maker\'s measurements and limits.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Stirling PDF Review](/power-local-llm/stirling-pdf-review) — a PDF toolkit that also redacts.',
          '[Xberg Review](/power-local-llm/xberg-review) — document extraction for developers.',
          '[Nutrient Review](/power-local-llm/nutrient-review) — commercial PDF SDKs.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Omit Redact: No Legal Entity Named in Its Privacy Policy',
      description: 'Omit Redact strips personal data from files offline on Windows, with a macOS beta. Its privacy policy and licence still show unfilled legal fields.',
      url: 'https://www.promptquorum.com/power-local-llm/omit-redact-review',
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
      about: [
        {
          '@type': 'Thing',
          name: 'Omit Redact',
        },
        {
          '@type': 'Thing',
          name: 'PII redaction',
        },
        {
          '@type': 'Thing',
          name: 'Omit Systems',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/omit-redact-review',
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
          name: 'Omit Redact Review',
          item: 'https://www.promptquorum.com/power-local-llm/omit-redact-review',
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
    title: 'Omit Redact: Datenschutzerklärung ohne Rechtsträger',
    seoTitle: 'Omit Redact: Datenschutzerklärung ohne Rechtsträger',
    intro: '[Omit Redact](https://omitsys.com/products/redact/) ist eine Desktop-App mit geschlossenem Quellcode von Omit Systems, gegründet von Ranjan Singh. Sie findet und entfernt personenbezogene Daten in Dateien auf Ihrem eigenen Rechner. Diese Rezension stützt sich auf Website und Versionshinweise des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat Omit Redact nicht installiert oder getestet.',
    metaDescription: 'Omit Redact schwärzt personenbezogene Daten offline unter Windows, mit macOS-Beta. In Datenschutzerklärung und Lizenz fehlen noch Rechtsangaben.',
    twitterDescription: 'Omit Redact: Offline-Schwärzung mit lokaler KI. Was die Datenschutzerklärung offenlässt, was der macOS-Beta fehlt und was es kostet.',
    audience: 'Menschen, die Namen und Kennungen aus Dokumenten entfernen müssen und wissen wollen, was Omit Redact kostet, worauf es läuft und was offen ist.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omit Redact Rezension',
    targetKeywords: [
      'omit redact rezension',
      'omit redact',
      'omit systems',
      'pii offline schwärzen',
      'pdf offline schwärzen',
      'omit redact preis',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact ist eine Offline-Software, die personenbezogene Daten in Dokumenten unter Windows schwärzt, mit einer Beta für macOS.** **Vor dem Kauf wichtig: In Datenschutzerklärung und Lizenzvertrag standen beim Lesen noch leere Platzhalter für Firmenname, Anschrift und anwendbares Recht.**',
    quickAnswerTop: {
      de: {
        question: 'Lädt Omit Redact Ihre Dokumente hoch?',
        answer: 'Laut Omit Systems nein: Erkennung und Schwärzung laufen auf Ihrem Rechner, ohne Konto und ohne Telemetrie in der App. Der schlanke Installer lädt zusätzliche Sprachen nur auf Wunsch.',
        bullets: [
          'Der Offline-Installer ist 935 MB groß und braucht rund 1,5 GB Speicherplatz.',
          'Der Hersteller nennt 8 GB Arbeitsspeicher und Windows 10 oder 11 mit 64 Bit.',
          'Der Windows-Installer ist nicht code-signiert; SmartScreen warnt beim ersten Start.',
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
        label: 'Vor der Installation von Omit Redact',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Omit Redact?',
        anchor: 'what-is-omit-redact',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die App kann',
        anchor: 'what-it-does',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'Omit Redact durchsucht Text-, Office-, PDF-, Bild- und E-Mail-Dateien nach personenbezogenen Daten, lässt Sie jeden Treffer prüfen und schreibt eine geschwärzte Kopie.',
          },
          {
            type: 'plain-terms',
            text: 'Sie ziehen eine Datei hinein, prüfen die Markierungen und erhalten eine neue bereinigte Datei; das Original bleibt unverändert.',
          },
        ],
        items: [
          'Version: 1.0.2 für Windows (31. Oktober 2026) und 0.9.1 Beta für macOS (1. November 2026), daher keine Warnung vor veraltetem Projekt.',
          'Preis: Der Zwischenablage-Schutz Protect ist kostenlos; die Dateischwärzung hat 15 Testtage, danach eine Einmallizenz ab 24,99 $.',
          'Genauigkeit laut Hersteller: Sein Modell verfehlte auf NVIDIAs öffentlichem Testsatz Nemotron-PII 3,1 % der personenbezogenen Daten.',
          'Namen werden in sieben europäischen Sprachen erkannt; japanische, koreanische und chinesische Namen nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der am 25. Dezember 2026 gelesenen Seiten. PromptQuorum hat die App nicht installiert oder getestet und die Genauigkeitswerte nicht geprüft.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Omit Redact',
        content: '**Klären Sie, wer Ihr Vertragspartner ist, welchen Installer Sie brauchen und was die macOS-Beta noch nicht kann.**',
        items: [
          'Nicht auf der Produktseite: Die [Datenschutzerklärung](https://omitsys.com/privacy/) nennt Omit Systems als Herausgeber mit dem Vermerk, Firmenname und Anschrift seien noch zu ergänzen, und im [Lizenzvertrag](https://omitsys.com/eula/) fehlt das anwendbare Recht. Fragen Sie vor geschäftlichem Einsatz bei hello@omitsys.com nach.',
          'Bekannte Grenze: Laut [Versionshinweisen](https://omitsys.com/releases/) funktionierte der umkehrbare Tresor (Wiederherstellen geschwärzter Namen) unter macOS noch nicht, und die macOS-Version ist unsigniert.',
          'Vorsicht: Die Erkennung ist statistisch. Laut Hersteller schlug sie bei 88 von 744 eigenen Dokumenten ohne personenbezogene Daten an ([Release-Beitrag](https://omitsys.com/blog/omit-redact-1-0-stable/)); prüfen Sie also Lücken und Fehlalarme.',
          'Alternativen: [Stirling PDF](/de/power-local-llm/stirling-pdf-review), wenn Sie vor allem PDFs bearbeiten und Schwärzen neben vielen Werkzeugen wollen; [Xberg](/de/power-local-llm/xberg-review), wenn Sie eine eigene Dokumentenstrecke bauen.',
          'Installer-Wahl: Laut [Download-Seite](https://omitsys.com/download/) fehlt dem schlanken Installer die Stufe Accuracy, ein [Versionshinweis](https://omitsys.com/releases/) vom 1. November 2026 sagt dagegen, er lade dieses Modell bei Bedarf nach. Prüfen Sie das vor dem Kauf oder nehmen Sie den Offline-Installer.',
        ],
        note: 'Was diese Seite ergänzt: offene Rechtsangaben, macOS-Lücken, Sprachgrenzen und Lizenzbedingungen an einer Stelle.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'Was ist Omit Redact?',
        content: [
          '**Omit Redact liest TXT, DOCX, PDF, CSV, XLSX, JSON, PNG, JPG, TIFF, gescannte PDFs, EML und MSG und markiert Namen, Organisationen, Orte und Kennungen.** Gescannte Seiten laufen durch die mitgelieferte Texterkennung (OCR).',
          'Es gibt zwei Erkennungsstufen: Fast und Accuracy, letztere mit einem vom Hersteller aus GLiNER2 nachtrainierten Modell. Hersteller ist Omit Systems; weitere Apps (Voice, Convert, Meet) waren als „demnächst“ angekündigt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Omit Redact wird von der Website des Herstellers als Windows-Installer oder macOS-Image geladen.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Windows',
            Angaben: '[Download-Seite](https://omitsys.com/download/): Offline- oder schlanker Installer, Windows 10 oder 11, 64 Bit',
          },
          {
            Punkt: 'macOS (Beta)',
            Angaben: 'Apple-Silicon-Version ab macOS 15; Intel-Version ab macOS 13',
          },
          {
            Punkt: 'Linux',
            Angaben: 'Keine Version',
          },
          {
            Punkt: 'Privatlizenz',
            Angaben: '24,99 $ einmalig: nicht gewerblich, eine Person, ein Gerät',
          },
          {
            Punkt: 'Gewerbliche Lizenz',
            Angaben: '149,99 $ einmalig: eine Person, bis zu zwei Geräte',
          },
          {
            Punkt: 'Full Suite',
            Angaben: '199 $ einmalig, inklusive späterer Omit-Apps',
          },
          {
            Punkt: 'Updates',
            Angaben: '12 Monate inklusive; die vorhandene Version läuft weiter',
          },
          {
            Punkt: 'Website',
            Angaben: '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: 'Geprüfte Version: [1.0.2 auf GitHub](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2) vom 31. Oktober 2026; die [Versionshinweise](https://omitsys.com/releases/) führen macOS 0.9.1 am 1. November 2026. Preise laut [Preisseite](https://omitsys.com/pricing/). Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      features: {
        id: 'what-it-does',
        title: 'Was die App kann',
        content: [
          '**Dies sind Angaben des Herstellers; keine wurde getestet.**',
        ],
        items: [
          '**Erst prüfen.** Treffer werden je Datei gruppiert; Fehlalarme lassen sich vor dem Schreiben abwählen.',
          '**Sechs Verfahren.** Etikett, schwarzer Balken, Maske, Hash, Behalten oder Pseudonym, je Datentyp wählbar.',
          '**PDF.** Laut Hersteller wird Text aus dem PDF entfernt statt nur überdeckt.',
          '**Prüfbericht.** Jeder Lauf schreibt einen HTML-Bericht über Funde und deren Behandlung.',
          '**Stapel und feste Begriffe.** Ganze Ordner sowie eine Liste von Namen, die immer geschwärzt werden.',
          '**Protect.** Ein Zwischenablage-Schutz, der Kopiertes schwärzt; ab Werk ausgeschaltet.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller senden die Apps weder Dokumente noch Ergebnisse, und Lizenzen werden offline geprüft.** Die Website ist davon getrennt: Laut [Datenschutzerklärung](https://omitsys.com/privacy/), zuletzt geändert am 23. August 2026, nutzt sie PostHog und Vercel Analytics; Käufe laufen über Lemon Squeezy.',
          'Der Hersteller besitzt weder SOC 2 noch ISO 27001 und sagt das auf seiner [Sicherheitsseite](https://omitsys.com/security/). Er schlägt vor, die Offline-Angabe zu prüfen, indem man den Rechner vom Netz trennt und eine Schwärzung ausführt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Unternehmens. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Das Schwärzen einer Datei macht ihre Nutzung nicht von selbst rechtmäßig; dies ist keine Rechtsberatung.',
          },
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Stirling PDF](/de/power-local-llm/stirling-pdf-review)',
            Plattformen: 'Windows, macOS, Linux, selbst gehostet',
            'Preis / Lizenz': 'Freemium / Open-Core',
            Hauptunterschied: 'PDF-Werkzeuge mit Schwärzen; KI-Funktionen standardmäßig nicht lokal',
          },
          {
            App: '[Xberg](/de/power-local-llm/xberg-review)',
            Plattformen: 'Linux, macOS, Windows',
            'Preis / Lizenz': 'Freemium / MIT',
            Hauptunterschied: 'Bibliothek zur Dokumentenextraktion für Entwickler',
          },
          {
            App: '[Nutrient](/de/power-local-llm/nutrient-review)',
            Plattformen: 'Desktop, mobil, Server',
            'Preis / Lizenz': 'Freemium / kommerziell',
            Hauptunterschied: 'SDKs, die PDF-Schwärzung in eigene Apps bringen',
          },
        ],
        note: 'Vergleichen Sie aktuelle Bedingungen auf der jeweiligen Produktseite; keines wurde gegen Omit Redact getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche Sprachen deckt die Namenserkennung ab?',
            a: 'Englisch, Deutsch, Französisch, Spanisch, Italienisch, Portugiesisch und Niederländisch laut [Sprachbeitrag](https://omitsys.com/blog/what-languages-omit-works-in/). Kennungen wie IBAN oder Passnummern werden per Muster auch in anderen Sprachen erkannt.',
          },
          {
            q: 'Ist die Oberfläche vollständig übersetzt?',
            a: 'Nein. Sie läuft laut Hersteller in fünf Sprachen; etwa jede neunte Zeichenfolge war in den vier anderen noch englisch.',
          },
          {
            q: 'Was passiert nach einer Erstattung?',
            a: 'Laut Lizenzvertrag wird ein ausgegebener Schlüssel nicht gesperrt, weil die Prüfung offline erfolgt; die Erstattung wird vermerkt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Omit Redact ist ein fokussiertes Offline-Werkzeug zum Schwärzen mit klarer Funktionsliste und ungewöhnlich offenen Angaben zu seinen Lücken. Dagegen stehen die leeren Rechtsfelder, unsignierte Installer, eine Mac-Version nur als Beta und keine unabhängige Genauigkeitsprüfung. Es passt zu Menschen, die lokal schwärzen und jedes Ergebnis prüfen; Organisationen, die einen benannten Vertragspartner brauchen, sollten die fehlenden Angaben vorher schriftlich einholen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Produktseite](https://omitsys.com/products/redact/) und [Download-Seite](https://omitsys.com/download/) — Funktionen und Anforderungen; gelesen am 25. Dezember 2026.',
          '[Versionshinweise](https://omitsys.com/releases/) — Versionen und Daten.',
          '[Datenschutzerklärung](https://omitsys.com/privacy/) und [Lizenzvertrag](https://omitsys.com/eula/) — Datenverarbeitung und Bedingungen.',
          '[Preise](https://omitsys.com/pricing/) — Lizenzen.',
          '[Beitrag zu 1.0](https://omitsys.com/blog/omit-redact-1-0-stable/) und [Sprachbeitrag](https://omitsys.com/blog/what-languages-omit-works-in/) — Messwerte und Grenzen laut Hersteller.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Stirling PDF Review](/de/power-local-llm/stirling-pdf-review) — PDF-Werkzeuge, die auch schwärzen.',
          '[Xberg Review](/de/power-local-llm/xberg-review) — Dokumentenextraktion für Entwickler.',
          '[Nutrient Review](/de/power-local-llm/nutrient-review) — kommerzielle PDF-SDKs.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    title: 'Omit Redact: su política no indica la entidad legal',
    seoTitle: 'Omit Redact: su política no indica la entidad legal',
    intro: '[Omit Redact](https://omitsys.com/products/redact/) es una app de escritorio de código cerrado de Omit Systems, fundada por Ranjan Singh, que busca y elimina datos personales en archivos en tu propio equipo. Este análisis se basa en el sitio web y las notas de versión del fabricante, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Omit Redact.',
    metaDescription: 'Omit Redact oculta datos personales sin conexión en Windows, con beta para macOS. Su política de privacidad y licencia tienen huecos legales.',
    twitterDescription: 'Análisis de Omit Redact: anonimización sin conexión con IA local. Qué deja en blanco su política, qué falta en la beta de macOS y cuánto cuesta.',
    audience: 'Quienes necesitan quitar nombres e identificadores de documentos antes de compartirlos y quieren saber cuánto cuesta Omit Redact y qué deja sin resolver.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Omit Redact',
    targetKeywords: [
      'omit redact análisis',
      'omit redact',
      'omit systems',
      'anonimizar datos sin conexión',
      'censurar pdf sin conexión',
      'omit redact precio',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact es un programa sin conexión que oculta datos personales en documentos en Windows, con una beta para macOS.** **Antes de pagar, ten en cuenta que su política de privacidad y su licencia aún tenían huecos sin rellenar para la razón social, la dirección y la ley aplicable cuando las leímos.**',
    quickAnswerTop: {
      es: {
        question: '¿Omit Redact sube tus documentos?',
        answer: 'Según Omit Systems, no: la detección y la ocultación se ejecutan en tu equipo, sin cuenta y sin telemetría en la app. El instalador ligero descarga idiomas adicionales solo si lo pides.',
        bullets: [
          'El instalador sin conexión pesa 935 MB y necesita unos 1.5 GB de disco.',
          'El fabricante indica 8 GB de memoria y Windows 10 u 11 de 64 bits.',
          'El instalador de Windows no está firmado, así que SmartScreen avisa en el primer arranque.',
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
        label: 'Antes de instalar Omit Redact',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Omit Redact?',
        anchor: 'what-is-omit-redact',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'what-it-does',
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
            text: 'Omit Redact busca datos personales en archivos de texto, Office, PDF, imagen y correo, te deja revisar cada hallazgo y escribe una copia censurada.',
          },
          {
            type: 'plain-terms',
            text: 'Arrastras un archivo, revisas lo marcado y obtienes un archivo limpio nuevo mientras el original queda intacto.',
          },
        ],
        items: [
          'Versión: 1.0.2 para Windows (31 de octubre de 2026) y 0.9.1 beta para macOS (1 de noviembre de 2026), así que no hay aviso de proyecto parado.',
          'Precio: la protección del portapapeles Protect es gratis; la censura de archivos tiene 15 días de prueba y luego licencia de pago único desde $24.99.',
          'Precisión según el fabricante: su modelo dejó sin detectar el 3.1 % de los datos personales en el conjunto público Nemotron-PII de NVIDIA.',
          'Detecta nombres en siete idiomas europeos; no los japoneses, coreanos ni chinos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Según las páginas consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado la app ni ha verificado las cifras de precisión.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Omit Redact',
        content: '**Comprueba con quién contratas, qué instalador necesitas y qué no hace aún la beta de macOS.**',
        items: [
          'No está en la página del producto: la [política de privacidad](https://omitsys.com/privacy/) presenta a Omit Systems como editor con la razón social y la dirección pendientes de completar, y la [licencia](https://omitsys.com/eula/) deja sin fijar la ley aplicable. Pregunta en hello@omitsys.com antes de un uso profesional.',
          'Límite conocido: según las [notas de versión](https://omitsys.com/releases/), la bóveda reversible (recuperar nombres ocultados) aún no funcionaba en macOS, y la versión de macOS no está firmada.',
          'Precaución: la detección es estadística. El fabricante dice que marcó algo en 88 de 744 documentos propios sin datos personales ([anuncio](https://omitsys.com/blog/omit-redact-1-0-stable/)), así que revisa omisiones y falsas alarmas.',
          'Alternativas: [Stirling PDF](/es/power-local-llm/stirling-pdf-review) si sobre todo editas PDF y quieres censura entre muchas herramientas; [Xberg](/es/power-local-llm/xberg-review) si montas tu propio flujo de documentos.',
          'Elección de instalador: la [página de descarga](https://omitsys.com/download/) dice que el ligero no incluye el nivel Accuracy, pero una [nota de versión](https://omitsys.com/releases/) del 1 de noviembre de 2026 dice que descarga ese modelo bajo demanda. Compruébalo antes de pagar o usa el instalador sin conexión.',
        ],
        note: 'Lo que añade esta página: los huecos legales, las carencias en macOS, los límites de idioma y la licencia en un solo lugar.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: '¿Qué es Omit Redact?',
        content: [
          '**Omit Redact lee TXT, DOCX, PDF, CSV, XLSX, JSON, PNG, JPG, TIFF, PDF escaneados, EML y MSG y marca nombres, organizaciones, lugares e identificadores.** Las páginas escaneadas pasan por un reconocimiento óptico de caracteres (OCR) incluido.',
          'Hay dos niveles de detección: Fast y Accuracy, este último con un modelo que el fabricante ajustó a partir de GLiNER2. El fabricante es Omit Systems; otras apps (Voice, Convert, Meet) figuraban como próximas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Omit Redact se descarga del sitio del fabricante como instalador de Windows o imagen de disco de macOS.**',
        ],
        columns: [
          'Aspecto',
          'Detalles',
        ],
        rows: [
          {
            Aspecto: 'Windows',
            Detalles: '[Página de descarga](https://omitsys.com/download/): instalador sin conexión o ligero, Windows 10 u 11 de 64 bits',
          },
          {
            Aspecto: 'macOS (beta)',
            Detalles: 'Versión para Apple Silicon desde macOS 15; versión Intel desde macOS 13',
          },
          {
            Aspecto: 'Linux',
            Detalles: 'No hay versión',
          },
          {
            Aspecto: 'Licencia personal',
            Detalles: '$24.99 una vez: uso no comercial, una persona, un equipo',
          },
          {
            Aspecto: 'Licencia comercial',
            Detalles: '$149.99 una vez: una persona, hasta dos equipos',
          },
          {
            Aspecto: 'Full Suite',
            Detalles: '$199 una vez, incluye futuras apps de Omit',
          },
          {
            Aspecto: 'Actualizaciones',
            Detalles: '12 meses incluidos; la versión que tengas sigue funcionando',
          },
          {
            Aspecto: 'Sitio web',
            Detalles: '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            Aspecto: 'Política de privacidad',
            Detalles: '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: 'Versión comprobada: [1.0.2 en GitHub](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2), del 31 de octubre de 2026; las [notas de versión](https://omitsys.com/releases/) recogen macOS 0.9.1 el 1 de noviembre de 2026. Precios de la [página de precios](https://omitsys.com/pricing/). Los precios en tu país pueden variar según impuestos locales.',
      },
      features: {
        id: 'what-it-does',
        title: 'Qué hace',
        content: [
          '**Son funciones declaradas por el fabricante; ninguna se ha probado.**',
        ],
        items: [
          '**Revisión previa.** Los hallazgos se agrupan por archivo y puedes desmarcar falsas alarmas antes de escribir.',
          '**Seis operaciones.** Etiqueta, caja negra, máscara, hash, conservar o seudónimo, según el tipo de dato.',
          '**PDF.** Según el fabricante, el texto se elimina del PDF en lugar de taparse.',
          '**Informe de auditoría.** Cada ejecución genera un informe HTML de lo detectado y su tratamiento.',
          '**Lotes y términos fijos.** Carpetas enteras y una lista de nombres que siempre se ocultan.',
          '**Protect.** Protege el portapapeles censurando lo que copias; viene desactivado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El fabricante afirma que las apps no envían documentos ni resultados y que las licencias se verifican sin conexión.** El sitio web es aparte: según la [política de privacidad](https://omitsys.com/privacy/), actualizada el 23 de agosto de 2026, usa PostHog y Vercel Analytics, y las compras pasan por Lemon Squeezy.',
          'El fabricante no tiene certificación SOC 2 ni ISO 27001 y lo dice en su [página de seguridad](https://omitsys.com/security/). Propone comprobar el funcionamiento sin conexión desconectando el equipo y ejecutando una censura.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de la empresa. PromptQuorum no ha inspeccionado el tráfico de red. Censurar un archivo no hace por sí solo lícito su uso; esto no es asesoramiento legal.',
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
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Stirling PDF](/es/power-local-llm/stirling-pdf-review)',
            Plataformas: 'Windows, macOS, Linux, autoalojado',
            'Precio / licencia': 'Freemium / open-core',
            'Diferencia clave': 'Herramientas PDF con censura; sus funciones de IA no son locales por defecto',
          },
          {
            App: '[Xberg](/es/power-local-llm/xberg-review)',
            Plataformas: 'Linux, macOS, Windows',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Biblioteca de extracción de documentos para desarrolladores',
          },
          {
            App: '[Nutrient](/es/power-local-llm/nutrient-review)',
            Plataformas: 'Escritorio, móvil, servidor',
            'Precio / licencia': 'Freemium / comercial',
            'Diferencia clave': 'SDK que añaden censura de PDF a tu propia app',
          },
        ],
        note: 'Compara las condiciones actuales en la página de cada producto; ninguno se ha probado frente a Omit Redact.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿En qué idiomas detecta nombres?',
            a: 'Inglés, alemán, francés, español, italiano, portugués y neerlandés, según la [entrada sobre idiomas](https://omitsys.com/blog/what-languages-omit-works-in/). Identificadores como IBAN o pasaportes se reconocen por patrón también en otros idiomas.',
          },
          {
            q: '¿La interfaz está totalmente traducida?',
            a: 'No. Según el fabricante funciona en cinco idiomas y cerca de una de cada nueve cadenas seguía en inglés en los otros cuatro.',
          },
          {
            q: '¿Qué pasa tras un reembolso?',
            a: 'La licencia dice que una clave emitida no se revoca, porque se verifica sin conexión; el reembolso queda registrado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Omit Redact es una herramienta de censura sin conexión bien delimitada, con funciones claras y notas inusualmente francas sobre lo que se le escapa. En contra pesan los campos legales vacíos, instaladores sin firma, la versión de Mac solo en beta y ninguna comprobación independiente de precisión. Encaja con quien quiere censurar en local y revisará cada resultado; las organizaciones que necesiten una contraparte identificada deben pedir antes esos datos por escrito.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página del producto](https://omitsys.com/products/redact/) y [de descarga](https://omitsys.com/download/) — funciones y requisitos; consultadas el 25 de diciembre de 2026.',
          '[Notas de versión](https://omitsys.com/releases/) — versiones y fechas.',
          '[Política de privacidad](https://omitsys.com/privacy/) y [licencia](https://omitsys.com/eula/) — datos y condiciones.',
          '[Precios](https://omitsys.com/pricing/) — licencias.',
          '[Anuncio de 1.0](https://omitsys.com/blog/omit-redact-1-0-stable/) y [entrada sobre idiomas](https://omitsys.com/blog/what-languages-omit-works-in/) — mediciones y límites según el fabricante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Stirling PDF Review](/es/power-local-llm/stirling-pdf-review) — herramientas PDF que también censuran.',
          '[Xberg Review](/es/power-local-llm/xberg-review) — extracción de documentos para desarrolladores.',
          '[Nutrient Review](/es/power-local-llm/nutrient-review) — SDK de PDF comerciales.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de IA local.',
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
    title: 'Omit Redact : aucune entité légale dans sa politique',
    seoTitle: 'Omit Redact : aucune entité légale dans sa politique',
    intro: '[Omit Redact](https://omitsys.com/products/redact/) est une application de bureau à code fermé d’Omit Systems, fondée par Ranjan Singh, qui repère et supprime les données personnelles de fichiers sur votre propre ordinateur. Cet article s’appuie sur le site et les notes de version de l’éditeur, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Omit Redact.',
    metaDescription: 'Omit Redact caviarde les données personnelles hors ligne sous Windows, avec une bêta macOS. Sa politique et sa licence ont des champs juridiques vides.',
    twitterDescription: 'Omit Redact : caviardage hors ligne avec IA locale. Ce que la politique laisse vide, ce qui manque à la bêta macOS et ce que cela coûte.',
    audience: 'Personnes qui doivent retirer noms et identifiants de documents avant de les partager et veulent connaître le prix d’Omit Redact et ses zones d’ombre.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Omit Redact',
    targetKeywords: [
      'omit redact avis',
      'omit redact',
      'omit systems',
      'anonymiser hors ligne',
      'caviarder pdf hors ligne',
      'omit redact prix',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact est un logiciel hors ligne qui caviarde les données personnelles de documents sous Windows, avec une bêta pour macOS.** **Avant d’acheter, notez que sa politique de confidentialité et sa licence comportaient encore des emplacements vides pour la raison sociale, l’adresse et le droit applicable lors de notre lecture.**',
    quickAnswerTop: {
      fr: {
        question: 'Omit Redact envoie-t-il vos documents ?',
        answer: 'Selon Omit Systems, non : la détection et le caviardage s’exécutent sur votre ordinateur, sans compte ni télémétrie dans l’application. L’installateur léger ne télécharge d’autres langues qu’à la demande.',
        bullets: [
          'L’installateur hors ligne pèse 935 MB et occupe environ 1,5 GB sur le disque.',
          'L’éditeur indique 8 GB de mémoire et Windows 10 ou 11 en 64 bits.',
          'L’installateur Windows n’est pas signé : SmartScreen avertit au premier lancement.',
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
        label: 'Avant d’installer Omit Redact',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Omit Redact ?',
        anchor: 'what-is-omit-redact',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l’application',
        anchor: 'what-it-does',
      },
      {
        label: 'Circulation des données et confidentialité',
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
            text: 'Omit Redact cherche les données personnelles dans les fichiers texte, Office, PDF, image et courriel, vous laisse vérifier chaque détection et écrit une copie caviardée.',
          },
          {
            type: 'plain-terms',
            text: 'Vous déposez un fichier, vérifiez les repérages et obtenez un nouveau fichier nettoyé, l’original restant intact.',
          },
        ],
        items: [
          'Version : 1.0.2 pour Windows (31 octobre 2026) et 0.9.1 bêta pour macOS (1er novembre 2026), donc pas d’alerte de projet à l’arrêt.',
          'Prix : la protection du presse-papiers Protect est gratuite ; le caviardage de fichiers offre 15 jours d’essai puis une licence unique à partir de 24,99 $.',
          'Précision selon l’éditeur : son modèle a manqué 3,1 % des données personnelles sur le jeu public Nemotron-PII de NVIDIA.',
          'Les noms sont détectés dans sept langues européennes, pas les noms japonais, coréens ou chinois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après les pages consultées le 25 décembre 2026. PromptQuorum n’a ni installé ni testé l’application et n’a pas vérifié les chiffres de précision.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Omit Redact',
        content: '**Vérifiez avec qui vous contractez, quel installateur il vous faut et ce que la bêta macOS ne fait pas encore.**',
        items: [
          'Absent de la page produit : la [politique de confidentialité](https://omitsys.com/privacy/) présente Omit Systems comme éditeur avec raison sociale et adresse à compléter, et la [licence](https://omitsys.com/eula/) laisse le droit applicable à compléter. Écrivez à hello@omitsys.com avant un usage professionnel.',
          'Limite connue : selon les [notes de version](https://omitsys.com/releases/), le coffre réversible (retrouver les noms masqués) ne fonctionnait pas encore sous macOS, et la version macOS n’est pas signée.',
          'Prudence : la détection est statistique. L’éditeur indique une alerte sur 88 de ses 744 documents sans donnée personnelle ([annonce](https://omitsys.com/blog/omit-redact-1-0-stable/)) ; contrôlez les oublis comme les fausses alertes.',
          'Alternatives : [Stirling PDF](/fr/power-local-llm/stirling-pdf-review) si vous retouchez surtout des PDF et voulez le caviardage parmi d’autres outils ; [Xberg](/fr/power-local-llm/xberg-review) si vous construisez votre propre chaîne documentaire.',
          'Choix de l’installateur : la [page de téléchargement](https://omitsys.com/download/) indique que la version légère n’a pas le niveau Accuracy, alors qu’une [note de version](https://omitsys.com/releases/) du 1er novembre 2026 dit qu’elle télécharge ce modèle à la demande. Vérifiez avant d’acheter, ou prenez la version hors ligne.',
        ],
        note: 'Ce que cette page apporte : les blancs juridiques, les manques sous macOS, les limites de langues et la licence au même endroit.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'Qu’est-ce que Omit Redact ?',
        content: [
          '**Omit Redact lit TXT, DOCX, PDF, CSV, XLSX, JSON, PNG, JPG, TIFF, PDF numérisés, EML et MSG et repère noms, organisations, lieux et identifiants.** Les pages numérisées passent par une reconnaissance de caractères (OCR) intégrée.',
          'Deux niveaux de détection existent : Fast et Accuracy, ce dernier utilisant un modèle que l’éditeur a affiné à partir de GLiNER2. L’éditeur est Omit Systems ; d’autres applications (Voice, Convert, Meet) étaient annoncées comme à venir.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Omit Redact se télécharge sur le site de l’éditeur sous forme d’installateur Windows ou d’image disque macOS.**',
        ],
        columns: [
          'Point',
          'Détails',
        ],
        rows: [
          {
            Point: 'Windows',
            'Détails': '[Page de téléchargement](https://omitsys.com/download/) : installateur hors ligne ou léger, Windows 10 ou 11 en 64 bits',
          },
          {
            Point: 'macOS (bêta)',
            'Détails': 'Version Apple Silicon dès macOS 15 ; version Intel dès macOS 13',
          },
          {
            Point: 'Linux',
            'Détails': 'Aucune version',
          },
          {
            Point: 'Licence personnelle',
            'Détails': '24,99 $ une fois : usage non commercial, une personne, un appareil',
          },
          {
            Point: 'Licence commerciale',
            'Détails': '149,99 $ une fois : une personne, jusqu’à deux appareils',
          },
          {
            Point: 'Full Suite',
            'Détails': '199 $ une fois, avec les futures applications Omit',
          },
          {
            Point: 'Mises à jour',
            'Détails': '12 mois inclus ; la version acquise continue de fonctionner',
          },
          {
            Point: 'Site officiel',
            'Détails': '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            Point: 'Politique de confidentialité',
            'Détails': '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: 'Version vérifiée : [1.0.2 sur GitHub](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2), du 31 octobre 2026 ; les [notes de version](https://omitsys.com/releases/) indiquent macOS 0.9.1 au 1er novembre 2026. Tarifs de la [page des prix](https://omitsys.com/pricing/). Prix en dollars US ; les prix en France peuvent varier.',
      },
      features: {
        id: 'what-it-does',
        title: 'Ce que fait l’application',
        content: [
          '**Ce sont les fonctions annoncées par l’éditeur ; aucune n’a été testée.**',
        ],
        items: [
          '**Vérification d’abord.** Les détections sont groupées par fichier et les fausses alertes se décochent avant écriture.',
          '**Six traitements.** Étiquette, rectangle noir, masque, hachage, conservation ou pseudonyme, selon le type de donnée.',
          '**PDF.** Selon l’éditeur, le texte est retiré du PDF et non simplement recouvert.',
          '**Rapport d’audit.** Chaque passage produit un rapport HTML des détections et de leur traitement.',
          '**Lots et termes fixes.** Dossiers entiers et liste de noms toujours masqués.',
          '**Protect.** Un garde du presse-papiers qui caviarde ce que vous copiez ; désactivé par défaut.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**L’éditeur affirme que les applications n’envoient ni documents ni résultats et que les licences sont vérifiées hors ligne.** Le site web est distinct : selon la [politique de confidentialité](https://omitsys.com/privacy/), mise à jour le 23 août 2026, il utilise PostHog et Vercel Analytics, et les achats passent par Lemon Squeezy.',
          'L’éditeur ne détient ni SOC 2 ni ISO 27001 et le dit sur sa [page sécurité](https://omitsys.com/security/). Il propose de vérifier le fonctionnement hors ligne en débranchant l’ordinateur puis en lançant un caviardage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’entreprise. PromptQuorum n’a pas inspecté le trafic réseau. Caviarder un fichier ne rend pas à lui seul son usage licite ; ceci n’est pas un conseil juridique.',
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
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Stirling PDF](/fr/power-local-llm/stirling-pdf-review)',
            Plateformes: 'Windows, macOS, Linux, auto-hébergé',
            'Prix / licence': 'Freemium / open-core',
            'Différence principale': 'Outils PDF avec caviardage ; fonctions d’IA non locales par défaut',
          },
          {
            Application: '[Xberg](/fr/power-local-llm/xberg-review)',
            Plateformes: 'Linux, macOS, Windows',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Bibliothèque d’extraction documentaire pour développeurs',
          },
          {
            Application: '[Nutrient](/fr/power-local-llm/nutrient-review)',
            Plateformes: 'Bureau, mobile, serveur',
            'Prix / licence': 'Freemium / commercial',
            'Différence principale': 'SDK qui ajoutent le caviardage PDF à votre application',
          },
        ],
        note: 'Comparez les conditions actuelles sur la page de chaque produit ; aucun n’a été testé face à Omit Redact.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Dans quelles langues les noms sont-ils détectés ?',
            a: 'Anglais, allemand, français, espagnol, italien, portugais et néerlandais, d’après l’[article sur les langues](https://omitsys.com/blog/what-languages-omit-works-in/). Les identifiants comme l’IBAN ou le numéro de passeport sont reconnus par motif dans d’autres langues aussi.',
          },
          {
            q: 'L’interface est-elle entièrement traduite ?',
            a: 'Non. Selon l’éditeur, elle existe en cinq langues et environ une chaîne sur neuf restait en anglais dans les quatre autres.',
          },
          {
            q: 'Que se passe-t-il après un remboursement ?',
            a: 'La licence indique qu’une clé émise n’est pas révoquée, la vérification se faisant hors ligne ; le remboursement est consigné.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Omit Redact est un outil de caviardage hors ligne ciblé, aux fonctions claires et aux aveux de limites peu courants. En face : des champs juridiques vides, des installateurs non signés, une version Mac seulement en bêta et aucune vérification indépendante de la précision. Il convient à qui veut caviarder en local et relire chaque résultat ; les organisations qui exigent un cocontractant identifié doivent d’abord obtenir ces informations par écrit.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit](https://omitsys.com/products/redact/) et [page de téléchargement](https://omitsys.com/download/) — fonctions et prérequis ; consultées le 25 décembre 2026.',
          '[Notes de version](https://omitsys.com/releases/) — versions et dates.',
          '[Politique de confidentialité](https://omitsys.com/privacy/) et [licence](https://omitsys.com/eula/) — données et conditions.',
          '[Tarifs](https://omitsys.com/pricing/) — licences.',
          '[Annonce 1.0](https://omitsys.com/blog/omit-redact-1-0-stable/) et [article sur les langues](https://omitsys.com/blog/what-languages-omit-works-in/) — mesures et limites selon l’éditeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Stirling PDF Review](/fr/power-local-llm/stirling-pdf-review) — des outils PDF qui caviardent aussi.',
          '[Xberg Review](/fr/power-local-llm/xberg-review) — extraction de documents pour développeurs.',
          '[Nutrient Review](/fr/power-local-llm/nutrient-review) — SDK PDF commerciaux.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet de l’IA locale.',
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
    title: 'Omit Redact: política sem entidade jurídica definida',
    seoTitle: 'Omit Redact: política sem entidade jurídica definida',
    intro: 'O [Omit Redact](https://omitsys.com/products/redact/) é um app de desktop de código fechado da Omit Systems, fundada por Ranjan Singh, que encontra e remove dados pessoais de arquivos no seu próprio computador. Esta análise se baseia no site e nas notas de versão do fabricante, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Omit Redact.',
    metaDescription: 'O Omit Redact oculta dados pessoais offline no Windows, com beta para macOS. A política de privacidade e a licença ainda têm campos legais vazios.',
    twitterDescription: 'Análise do Omit Redact: ocultação offline com IA local. O que a política deixa em branco, o que falta no beta para macOS e quanto custa.',
    audience: 'Quem precisa tirar nomes e identificadores de documentos antes de compartilhar e quer saber o preço do Omit Redact e o que fica em aberto.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Omit Redact',
    targetKeywords: [
      'omit redact análise',
      'omit redact',
      'omit systems',
      'ocultar dados pessoais offline',
      'tarjar pdf offline',
      'omit redact preço',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**O Omit Redact é um programa offline que oculta dados pessoais em documentos no Windows, com um beta para macOS.** **Antes de pagar, saiba que a política de privacidade e a licença ainda tinham espaços em branco para razão social, endereço e lei aplicável quando as lemos.**',
    quickAnswerTop: {
      pt: {
        question: 'O Omit Redact envia seus documentos?',
        answer: 'Segundo a Omit Systems, não: a detecção e a ocultação rodam no seu computador, sem conta e sem telemetria no app. O instalador leve baixa outros idiomas só quando você pede.',
        bullets: [
          'O instalador offline tem 935 MB e ocupa cerca de 1.5 GB em disco.',
          'O fabricante indica 8 GB de memória e Windows 10 ou 11 de 64 bits.',
          'O instalador do Windows não é assinado, então o SmartScreen avisa na primeira execução.',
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
        label: 'Antes de instalar o Omit Redact',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Omit Redact?',
        anchor: 'what-is-omit-redact',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'what-it-does',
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
            text: 'O Omit Redact procura dados pessoais em arquivos de texto, Office, PDF, imagem e e-mail, deixa você revisar cada achado e grava uma cópia tarjada.',
          },
          {
            type: 'plain-terms',
            text: 'Você arrasta um arquivo, confere as marcações e recebe um novo arquivo limpo, com o original intacto.',
          },
        ],
        items: [
          'Versão: 1.0.2 para Windows (31 de outubro de 2026) e 0.9.1 beta para macOS (1º de novembro de 2026), então não há aviso de projeto parado.',
          'Preço: a proteção da área de transferência Protect é gratuita; a ocultação de arquivos tem 15 dias de teste e depois licença única a partir de US$ 24.99.',
          'Precisão segundo o fabricante: o modelo deixou passar 3.1% dos dados pessoais no conjunto público Nemotron-PII da NVIDIA.',
          'Nomes são detectados em sete idiomas europeus; nomes japoneses, coreanos e chineses não.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base nas páginas consultadas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o app e não verificou os números de precisão.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Omit Redact',
        content: '**Confira com quem você contrata, qual instalador precisa e o que o beta para macOS ainda não faz.**',
        items: [
          'Não está na página do produto: a [política de privacidade](https://omitsys.com/privacy/) apresenta a Omit Systems como editora com razão social e endereço a preencher, e a [licença](https://omitsys.com/eula/) deixa a lei aplicável em aberto. Pergunte em hello@omitsys.com antes do uso profissional.',
          'Limite conhecido: segundo as [notas de versão](https://omitsys.com/releases/), o cofre reversível (recuperar nomes ocultados) ainda não funcionava no macOS, e a versão para macOS não é assinada.',
          'Cuidado: a detecção é estatística. O fabricante diz que houve marcação em 88 de 744 documentos próprios sem dados pessoais ([anúncio](https://omitsys.com/blog/omit-redact-1-0-stable/)), então revise falhas e alarmes falsos.',
          'Alternativas: [Stirling PDF](/pt/power-local-llm/stirling-pdf-review) se você edita principalmente PDFs e quer tarjas entre muitas ferramentas; [Xberg](/pt/power-local-llm/xberg-review) se vai montar seu próprio fluxo de documentos.',
          'Escolha do instalador: a [página de download](https://omitsys.com/download/) diz que o leve não tem o nível Accuracy, mas uma [nota de versão](https://omitsys.com/releases/) de 1º de novembro de 2026 diz que ele baixa esse modelo sob demanda. Confira antes de comprar ou use o offline.',
        ],
        note: 'O que esta página acrescenta: os vazios jurídicos, as falhas no macOS, os limites de idioma e a licença em um só lugar.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'O que é o Omit Redact?',
        content: [
          '**O Omit Redact lê TXT, DOCX, PDF, CSV, XLSX, JSON, PNG, JPG, TIFF, PDF digitalizado, EML e MSG e marca nomes, organizações, lugares e identificadores.** Páginas digitalizadas passam por reconhecimento óptico de caracteres (OCR) incluído.',
          'Há dois níveis de detecção: Fast e Accuracy, este com um modelo que o fabricante ajustou a partir do GLiNER2. O fabricante é a Omit Systems; outros apps (Voice, Convert, Meet) apareciam como futuros.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Omit Redact é baixado no site do fabricante como instalador do Windows ou imagem de disco do macOS.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Windows',
            Detalhes: '[Página de download](https://omitsys.com/download/): instalador offline ou leve, Windows 10 ou 11 de 64 bits',
          },
          {
            Item: 'macOS (beta)',
            Detalhes: 'Versão Apple Silicon a partir do macOS 15; versão Intel a partir do macOS 13',
          },
          {
            Item: 'Linux',
            Detalhes: 'Sem versão',
          },
          {
            Item: 'Licença pessoal',
            Detalhes: 'US$ 24.99 uma vez: uso não comercial, uma pessoa, um aparelho',
          },
          {
            Item: 'Licença comercial',
            Detalhes: 'US$ 149.99 uma vez: uma pessoa, até dois aparelhos',
          },
          {
            Item: 'Full Suite',
            Detalhes: 'US$ 199 uma vez, inclui futuros apps da Omit',
          },
          {
            Item: 'Atualizações',
            Detalhes: '12 meses incluídos; a versão que você tem segue funcionando',
          },
          {
            Item: 'Site',
            Detalhes: '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: 'Versão conferida: [1.0.2 no GitHub](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2), de 31 de outubro de 2026; as [notas de versão](https://omitsys.com/releases/) listam macOS 0.9.1 em 1º de novembro de 2026. Preços da [página de preços](https://omitsys.com/pricing/). Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      features: {
        id: 'what-it-does',
        title: 'O que ele faz',
        content: [
          '**São funções declaradas pelo fabricante; nenhuma foi testada.**',
        ],
        items: [
          '**Revisão antes.** Os achados são agrupados por arquivo e alarmes falsos podem ser desmarcados antes da gravação.',
          '**Seis operações.** Rótulo, tarja preta, máscara, hash, manter ou pseudônimo, por tipo de dado.',
          '**PDF.** Segundo o fabricante, o texto é removido do PDF em vez de apenas coberto.',
          '**Relatório de auditoria.** Cada execução gera um relatório HTML do que foi achado e tratado.',
          '**Lotes e termos fixos.** Pastas inteiras e uma lista de nomes sempre ocultados.',
          '**Protect.** Guarda da área de transferência que oculta o que você copia; vem desligado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O fabricante afirma que os apps não enviam documentos nem resultados e que as licenças são verificadas offline.** O site é separado: segundo a [política de privacidade](https://omitsys.com/privacy/), atualizada em 23 de agosto de 2026, ele usa PostHog e Vercel Analytics, e as compras passam pela Lemon Squeezy.',
          'O fabricante não tem SOC 2 nem ISO 27001 e diz isso na [página de segurança](https://omitsys.com/security/). Ele sugere conferir o funcionamento offline desconectando o computador e rodando uma ocultação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da empresa. A PromptQuorum não inspecionou o tráfego de rede. Tarjar um arquivo não torna por si só o uso lícito; isto não é aconselhamento jurídico.',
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[Stirling PDF](/pt/power-local-llm/stirling-pdf-review)',
            Plataformas: 'Windows, macOS, Linux, auto-hospedado',
            'Preço / licença': 'Freemium / open-core',
            'Principal diferença': 'Ferramentas de PDF com tarja; recursos de IA não são locais por padrão',
          },
          {
            App: '[Xberg](/pt/power-local-llm/xberg-review)',
            Plataformas: 'Linux, macOS, Windows',
            'Preço / licença': 'Freemium / MIT',
            'Principal diferença': 'Biblioteca de extração de documentos para desenvolvedores',
          },
          {
            App: '[Nutrient](/pt/power-local-llm/nutrient-review)',
            Plataformas: 'Desktop, móvel, servidor',
            'Preço / licença': 'Freemium / comercial',
            'Principal diferença': 'SDKs que adicionam tarja em PDF ao seu app',
          },
        ],
        note: 'Compare as condições atuais na página de cada produto; nenhum foi testado contra o Omit Redact.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Em quais idiomas os nomes são detectados?',
            a: 'Inglês, alemão, francês, espanhol, italiano, português e holandês, segundo o [texto sobre idiomas](https://omitsys.com/blog/what-languages-omit-works-in/). Identificadores como IBAN ou passaporte são reconhecidos por padrão também em outros idiomas.',
          },
          {
            q: 'A interface está totalmente traduzida?',
            a: 'Não. Segundo o fabricante, ela roda em cinco idiomas e cerca de um em cada nove textos seguia em inglês nos outros quatro.',
          },
          {
            q: 'O que acontece após um reembolso?',
            a: 'A licença diz que uma chave emitida não é revogada, pois a verificação é offline; o reembolso fica registrado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Omit Redact é uma ferramenta offline de ocultação focada, com funções claras e notas incomumente francas sobre o que deixa passar. Pesam contra os campos jurídicos vazios, instaladores sem assinatura, versão para Mac só em beta e nenhuma checagem independente de precisão. Serve a quem quer ocultar localmente e revisar cada resultado; organizações que precisam de um contratante identificado devem pedir antes esses dados por escrito.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do produto](https://omitsys.com/products/redact/) e [de download](https://omitsys.com/download/) — funções e requisitos; consultadas em 25 de dezembro de 2026.',
          '[Notas de versão](https://omitsys.com/releases/) — versões e datas.',
          '[Política de privacidade](https://omitsys.com/privacy/) e [licença](https://omitsys.com/eula/) — dados e condições.',
          '[Preços](https://omitsys.com/pricing/) — licenças.',
          '[Anúncio da 1.0](https://omitsys.com/blog/omit-redact-1-0-stable/) e [texto sobre idiomas](https://omitsys.com/blog/what-languages-omit-works-in/) — medições e limites segundo o fabricante.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Stirling PDF Review](/pt/power-local-llm/stirling-pdf-review) — ferramentas de PDF que também tarjam.',
          '[Xberg Review](/pt/power-local-llm/xberg-review) — extração de documentos para desenvolvedores.',
          '[Nutrient Review](/pt/power-local-llm/nutrient-review) — SDKs comerciais de PDF.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de IA local.',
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
    title: 'Omit Redact：方針に運営法人の記載なし',
    seoTitle: 'Omit Redact：方針に運営法人の記載なし',
    intro: '[Omit Redact](https://omitsys.com/products/redact/)は、Ranjan Singh氏が創業したOmit Systemsのソース非公開デスクトップアプリで、ファイル内の個人情報を自分のPC上で見つけて削除します。本記事は2026年12月25日に確認した開発元のサイトとリリースノートに基づきます。PromptQuorumはOmit Redactをインストールもテストもしていません。',
    metaDescription: 'Omit RedactはWindowsでオフラインに個人情報を黒塗りするアプリで、macOSはベータ版。プライバシーポリシーと利用許諾には未記入の法務項目があります。',
    twitterDescription: 'Omit Redactを整理。ローカルAIによるオフライン黒塗り、ポリシーの空欄、macOSベータの不足点、価格を解説します。',
    audience: '共有前に文書から氏名や識別番号を消したい方向け。価格、対応環境、未解決の点を知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omit Redact レビュー',
    targetKeywords: [
      'omit redact レビュー',
      'omit redact',
      'omit systems',
      '個人情報 黒塗り オフライン',
      'pdf 墨消し オフライン',
      'omit redact 価格',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redactは、Windows上の文書から個人情報をオフラインで黒塗りするソフトで、macOS版はベータです。** **購入前の注意点として、確認時点のプライバシーポリシーと利用許諾では、会社の正式名称、所在地、準拠法の欄が未記入でした。**',
    quickAnswerTop: {
      ja: {
        question: 'Omit Redactは文書をアップロードしますか？',
        answer: 'Omit Systemsはしないと説明しています。検出と黒塗りは手元のPCで動き、アカウントは不要でアプリにテレメトリーはありません。軽量版インストーラーは、要求したときだけ追加言語を取得します。',
        bullets: [
          'オフライン版インストーラーは935 MBで、ディスクは約1.5 GB使います。',
          '開発元はメモリ8 GBと64ビット版Windows 10/11を挙げています。',
          'Windows版は未署名のため、初回起動時にSmartScreenの警告が出ます。',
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
        label: 'Omit Redactをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Omit Redactとは？',
        anchor: 'what-is-omit-redact',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'what-it-does',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'Omit Redactは、テキスト、Office、PDF、画像、メールから個人情報を探し、検出結果を確認してから黒塗りした複製を書き出します。',
          },
          {
            type: 'plain-terms',
            text: 'ファイルを入れて印の付いた箇所を確認すると、元のファイルを残したまま新しい処理済みファイルが作られます。',
          },
        ],
        items: [
          'バージョン：Windows版1.0.2（2026年10月31日）、macOSベータ0.9.1（2026年11月1日）。更新停止の警告は不要です。',
          '価格：クリップボード保護のProtectは無料。ファイル黒塗りは15日間の試用後、$24.99からの買い切りライセンスです。',
          '精度（開発元の主張）：NVIDIA公開のNemotron-PII評価データで、個人情報の見逃しは3.1%。',
          '氏名の検出は欧州の7言語のみで、日本語の人名は検出されません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認したページに基づきます。PromptQuorumはアプリを導入・テストしておらず、精度の数値も検証していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Omit Redactをインストールする前に',
        content: '**契約相手は誰か、どのインストーラーが必要か、macOSベータで何ができないかを確認してください。**',
        items: [
          '製品ページにない点：[プライバシーポリシー](https://omitsys.com/privacy/)は発行元をOmit Systemsとしつつ、法人名と所在地を「記入予定」のままにし、[利用許諾](https://omitsys.com/eula/)も準拠法が未記入です。業務利用の前にhello@omitsys.comへ確認してください。',
          '既知の制限：[リリースノート](https://omitsys.com/releases/)によると、macOSでは可逆保管庫（伏せた名前の復元）がまだ動作せず、macOS版は未署名です。',
          '注意点：検出は統計的な処理です。開発元は、個人情報を含まない自社文書744件のうち88件で何かを検出したと述べています（[公開記事](https://omitsys.com/blog/omit-redact-1-0-stable/)）。見逃しと誤検出の両方を確認してください。',
          '代替候補：PDF編集が中心で黒塗りも欲しいなら[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)、独自の文書処理を組むなら[Xberg](/ja/power-local-llm/xberg-review)。',
          'インストーラー選び：[ダウンロードページ](https://omitsys.com/download/)は軽量版にAccuracy段階がないとしていますが、2026年11月1日の[リリースノート](https://omitsys.com/releases/)は軽量版が必要に応じてそのモデルを取得すると記しています。購入前に確認するか、オフライン版を選んでください。',
        ],
        note: 'このページの補足：法務欄の空白、macOSの不足、言語の制限、ライセンス条件をまとめています。',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'Omit Redactとは？',
        content: [
          '**Omit RedactはTXT、DOCX、PDF、CSV、XLSX、JSON、PNG、JPG、TIFF、スキャンPDF、EML、MSGを読み込み、氏名、組織名、地名、識別番号に印を付けます。** スキャン画像は内蔵のOCR（光学文字認識）で処理します。',
          '検出はFastとAccuracyの2段階で、AccuracyはGLiNER2をもとに開発元が調整したモデルを使います。開発元はOmit Systemsで、他のアプリ（Voice、Convert、Meet）は近日公開とされていました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Omit Redactは開発元のサイトから、Windows用インストーラーかmacOS用ディスクイメージを取得します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Windows',
            '内容': '[ダウンロードページ](https://omitsys.com/download/)：オフライン版または軽量版、64ビット版Windows 10/11',
          },
          {
            '項目': 'macOS（ベータ）',
            '内容': 'Apple Silicon版はmacOS 15以降、Intel版はmacOS 13以降',
          },
          {
            '項目': 'Linux',
            '内容': '提供なし',
          },
          {
            '項目': '個人ライセンス',
            '内容': '$24.99買い切り：非商用、1人、1台',
          },
          {
            '項目': '商用ライセンス',
            '内容': '$149.99買い切り：1人、2台まで',
          },
          {
            '項目': 'Full Suite',
            '内容': '$199買い切り、今後のOmitアプリも含む',
          },
          {
            '項目': '更新',
            '内容': '12か月分を含み、入手済みの版は使い続けられる',
          },
          {
            '項目': '公式サイト',
            '内容': '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: '確認したバージョン：[GitHubの1.0.2](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2)（2026年10月31日）。[リリースノート](https://omitsys.com/releases/)にはmacOS 0.9.1（2026年11月1日）があります。価格は[料金ページ](https://omitsys.com/pricing/)によります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      features: {
        id: 'what-it-does',
        title: 'できること',
        content: [
          '**以下は開発元が説明する機能で、いずれも未検証です。**',
        ],
        items: [
          '**先に確認。** 検出結果はファイルごとにまとまり、書き出し前に誤検出を外せます。',
          '**6種類の処理。** ラベル、黒塗り、マスク、ハッシュ、保持、仮名化をデータ種別ごとに選べます。',
          '**PDF。** 開発元によると、文字は覆うのではなくPDFから削除されます。',
          '**監査レポート。** 実行ごとに検出内容と処理をHTMLで出力します。',
          '**一括処理と固定語。** フォルダー単位の処理と、必ず伏せる名前の一覧。',
          '**Protect。** コピー内容を伏せるクリップボード保護で、初期状態はオフです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元は、アプリは文書も結果も送信せず、ライセンス確認もオフラインだと説明しています。** ウェブサイトは別扱いで、2026年8月23日更新の[プライバシーポリシー](https://omitsys.com/privacy/)によるとPostHogとVercel Analyticsを使い、購入はLemon Squeezy経由です。',
          '開発元はSOC 2もISO 27001も取得しておらず、[セキュリティページ](https://omitsys.com/security/)でそう述べています。PCをネットワークから切り離して黒塗りを実行し、オフライン動作を確かめる方法を提案しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは企業の説明です。PromptQuorumは通信内容を確認していません。黒塗りしただけで利用が適法になるわけではありません。これは法的助言ではありません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)',
            '対応環境': 'Windows、macOS、Linux、セルフホスト',
            '価格・ライセンス': 'フリーミアム・オープンコア',
            '主な違い': '黒塗りを含むPDFツール群。AI機能は標準ではローカルではない',
          },
          {
            'アプリ': '[Xberg](/ja/power-local-llm/xberg-review)',
            '対応環境': 'Linux、macOS、Windows',
            '価格・ライセンス': 'フリーミアム・MIT',
            '主な違い': '開発者向けの文書抽出ライブラリー',
          },
          {
            'アプリ': '[Nutrient](/ja/power-local-llm/nutrient-review)',
            '対応環境': 'デスクトップ、モバイル、サーバー',
            '価格・ライセンス': 'フリーミアム・商用',
            '主な違い': '自社アプリにPDF黒塗りを追加するSDK',
          },
        ],
        note: '最新の条件は各製品のページで確認してください。Omit Redactとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '氏名の検出に対応する言語は？',
            a: '[言語に関する記事](https://omitsys.com/blog/what-languages-omit-works-in/)によると、英語、ドイツ語、フランス語、スペイン語、イタリア語、ポルトガル語、オランダ語です。IBANや旅券番号などは他の言語の文書でもパターンで検出します。',
          },
          {
            q: '画面はすべて翻訳されていますか？',
            a: 'いいえ。開発元によると対応は5言語で、英語以外の4言語では約9件に1件の文字列が英語のままでした。',
          },
          {
            q: '返金後はどうなりますか？',
            a: '利用許諾によると、ライセンス確認がオフラインのため発行済みキーは無効化されず、返金の記録が残ります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Omit Redactは機能が明確なオフラインの黒塗りツールで、見逃しについて率直に公表している点も特徴です。一方、法務欄の空白、未署名のインストーラー、ベータ段階のMac版、独立した精度検証がないことが弱みです。ローカルで処理し、結果を必ず確認する人向けです。契約相手の明示が必要な組織は、不足している情報を先に書面で確認してください。日本語の人名には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[製品ページ](https://omitsys.com/products/redact/)と[ダウンロードページ](https://omitsys.com/download/) — 機能と要件。2026年12月25日確認。',
          '[リリースノート](https://omitsys.com/releases/) — バージョンと日付。',
          '[プライバシーポリシー](https://omitsys.com/privacy/)と[利用許諾](https://omitsys.com/eula/) — データの扱いと条件。',
          '[料金](https://omitsys.com/pricing/) — ライセンス。',
          '[1.0公開記事](https://omitsys.com/blog/omit-redact-1-0-stable/)と[言語の記事](https://omitsys.com/blog/what-languages-omit-works-in/) — 開発元の測定値と制限。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Stirling PDF Review](/ja/power-local-llm/stirling-pdf-review) — 黒塗りもできるPDFツール。',
          '[Xberg Review](/ja/power-local-llm/xberg-review) — 開発者向けの文書抽出。',
          '[Nutrient Review](/ja/power-local-llm/nutrient-review) — 商用PDF SDK。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omit Redact：隐私政策中未写明法律主体',
    seoTitle: 'Omit Redact：隐私政策中未写明法律主体',
    intro: '[Omit Redact](https://omitsys.com/products/redact/) 是 Ranjan Singh 创立的 Omit Systems 推出的闭源桌面应用，在你自己的电脑上查找并删除文件中的个人信息。本文依据 2026年12月25日查阅的开发方网站和版本说明撰写；PromptQuorum 未安装或测试 Omit Redact。',
    metaDescription: 'Omit Redact 在 Windows 上离线遮盖个人信息，macOS 版为测试版。其隐私政策与许可协议中公司名称、地址和适用法律仍是空白占位，购买前请留意。',
    twitterDescription: 'Omit Redact 梳理：本地 AI 离线脱敏、隐私政策的空白、macOS 测试版的缺口和价格。',
    audience: '分享前需要从文档中去除姓名和证件号、想了解价格、运行环境与遗留问题的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omit Redact 评测',
    targetKeywords: [
      'omit redact 评测',
      'omit redact',
      'omit systems',
      '离线 个人信息 脱敏',
      '离线 pdf 涂黑',
      'omit redact 价格',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact 是在 Windows 上离线遮盖文档中个人信息的软件，另有 macOS 测试版。** **购买前请注意：查阅时其隐私政策和许可协议中，公司法定名称、地址和适用法律仍是空白占位。**',
    quickAnswerTop: {
      zh: {
        question: 'Omit Redact 会上传你的文档吗？',
        answer: 'Omit Systems 称不会：检测和遮盖在你的电脑上运行，无需账户，应用内没有遥测。轻量安装包仅在你要求时下载额外语言。',
        bullets: [
          '离线安装包为 935 MB，占用磁盘约 1.5 GB。',
          '开发方列出 8 GB 内存和 64 位 Windows 10 或 11。',
          'Windows 安装包没有代码签名，首次运行时 SmartScreen 会提示。',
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
        label: '安装 Omit Redact 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Omit Redact 是什么？',
        anchor: 'what-is-omit-redact',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能',
        anchor: 'what-it-does',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'Omit Redact 扫描文本、Office、PDF、图片和邮件文件中的个人信息，让你逐项复核后写出脱敏副本。',
          },
          {
            type: 'plain-terms',
            text: '拖入文件，检查标记结果，即可得到一份处理过的新文件，原文件保持不变。',
          },
        ],
        items: [
          '版本：Windows 版 1.0.2（2026年10月31日），macOS 测试版 0.9.1（2026年11月1日），因此无需停更警告。',
          '价格：剪贴板防护 Protect 免费；文件脱敏试用15天，之后一次性许可 $24.99 起。',
          '开发方称的准确度：在 NVIDIA 公开的 Nemotron-PII 测试集上，漏检个人信息 3.1%。',
          '姓名检测只覆盖七种欧洲语言，不识别中文、日文和韩文人名。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的页面。PromptQuorum 未安装或测试该应用，也未核实准确度数字。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Omit Redact 之前',
        content: '**请先确认签约对象是谁、需要哪个安装包，以及 macOS 测试版还做不到什么。**',
        items: [
          '产品页未提及：[隐私政策](https://omitsys.com/privacy/)称发布方为 Omit Systems，但法人名称和注册地址标注“待补充”，[许可协议](https://omitsys.com/eula/)的适用法律也待补充。商用前请向 hello@omitsys.com 询问。',
          '已知限制：据[版本说明](https://omitsys.com/releases/)，可逆保险库（还原已遮盖的姓名）在 macOS 上尚不能用，且 macOS 版未签名。',
          '注意：检测基于统计。开发方称在自有的 744 份不含个人信息的文档中，有 88 份被标出内容（[发布文章](https://omitsys.com/blog/omit-redact-1-0-stable/)），漏检和误报都需复核。',
          '替代方案：主要编辑 PDF、顺带需要涂黑，可看 [Stirling PDF](/zh/power-local-llm/stirling-pdf-review)；要自建文档处理流程，可看 [Xberg](/zh/power-local-llm/xberg-review)。',
          '安装包选择：[下载页](https://omitsys.com/download/)称轻量版没有 Accuracy 档，但 2026年11月1日的[版本说明](https://omitsys.com/releases/)称轻量版会按需下载该模型。购买前请确认，或直接选离线版。',
        ],
        note: '本页补充：法律信息空白、macOS 缺口、语言限制和许可条款汇总在一处。',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'Omit Redact 是什么？',
        content: [
          '**Omit Redact 读取 TXT、DOCX、PDF、CSV、XLSX、JSON、PNG、JPG、TIFF、扫描版 PDF、EML 和 MSG，标出姓名、机构、地点和证件号。** 扫描页面使用内置 OCR（光学字符识别）。',
          '检测分 Fast 和 Accuracy 两档，Accuracy 使用开发方基于 GLiNER2 微调的模型。开发方为 Omit Systems，其他应用（Voice、Convert、Meet）标注为即将推出。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Omit Redact 从开发方网站下载 Windows 安装包或 macOS 磁盘映像。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Windows',
            '说明': '[下载页](https://omitsys.com/download/)：离线版或轻量版安装包，64 位 Windows 10 或 11',
          },
          {
            '项目': 'macOS（测试版）',
            '说明': 'Apple Silicon 版需 macOS 15 以上；Intel 版需 macOS 13 以上',
          },
          {
            '项目': 'Linux',
            '说明': '无版本',
          },
          {
            '项目': '个人许可',
            '说明': '$24.99 一次性：非商业、1 人、1 台设备',
          },
          {
            '项目': '商业许可',
            '说明': '$149.99 一次性：1 人、最多 2 台设备',
          },
          {
            '项目': 'Full Suite',
            '说明': '$199 一次性，包含后续 Omit 应用',
          },
          {
            '项目': '更新',
            '说明': '含 12 个月更新；已有版本可继续使用',
          },
          {
            '项目': '官网',
            '说明': '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            '项目': '隐私政策',
            '说明': '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: '核对版本：[GitHub 上的 1.0.2](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2)，日期 2026年10月31日；[版本说明](https://omitsys.com/releases/)列出 macOS 0.9.1（2026年11月1日）。价格见[价格页](https://omitsys.com/pricing/)。',
      },
      features: {
        id: 'what-it-does',
        title: '功能',
        content: [
          '**以下为开发方声明的功能，均未测试。**',
        ],
        items: [
          '**先复核。** 检测结果按文件分组，写出前可取消误报。',
          '**六种处理方式。** 按数据类型选择标签、黑框、掩码、哈希、保留或假名化。',
          '**PDF。** 开发方称文字是从 PDF 中删除，而非仅仅覆盖。',
          '**审计报告。** 每次运行生成 HTML 报告，记录发现内容与处理方式。',
          '**批量与固定词条。** 支持整个文件夹，并可设定必须遮盖的姓名清单。',
          '**Protect。** 遮盖复制内容的剪贴板防护，默认关闭。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**开发方称应用不发送任何文档或结果，许可证离线验证。** 网站另当别论：据 2026年8月23日更新的[隐私政策](https://omitsys.com/privacy/)，网站使用 PostHog 和 Vercel Analytics，购买经由 Lemon Squeezy。',
          '开发方未持有 SOC 2 或 ISO 27001 认证，并在[安全页面](https://omitsys.com/security/)说明。它建议断开电脑网络后运行一次脱敏，以核实离线工作。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为公司说法。PromptQuorum 未检查网络流量。遮盖文件本身并不使其使用合法；本文不构成法律意见。',
          },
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
            '应用': '[Stirling PDF](/zh/power-local-llm/stirling-pdf-review)',
            '平台': 'Windows、macOS、Linux、自托管',
            '价格 / 许可证': '免费增值 / 开放核心',
            '主要区别': '含涂黑功能的 PDF 工具箱；AI 功能默认不在本地',
          },
          {
            '应用': '[Xberg](/zh/power-local-llm/xberg-review)',
            '平台': 'Linux、macOS、Windows',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '面向开发者的文档提取库',
          },
          {
            '应用': '[Nutrient](/zh/power-local-llm/nutrient-review)',
            '平台': '桌面、移动、服务器',
            '价格 / 许可证': '免费增值 / 商业',
            '主要区别': '为自有应用加入 PDF 涂黑的 SDK',
          },
        ],
        note: '请到各产品页面比较当前条款；均未与 Omit Redact 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '姓名检测支持哪些语言？',
            a: '据[语言说明文章](https://omitsys.com/blog/what-languages-omit-works-in/)，支持英语、德语、法语、西班牙语、意大利语、葡萄牙语和荷兰语。IBAN、护照号等按格式匹配，其他语言的文档也能识别。',
          },
          {
            q: '界面是否全部翻译？',
            a: '没有。开发方称界面有五种语言，其中英语以外的四种里约九分之一的文字仍是英文。',
          },
          {
            q: '退款后会怎样？',
            a: '许可协议称由于离线验证，已发出的密钥不会吊销，退款会记录在案。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Omit Redact 是功能清晰的离线脱敏工具，对自身漏检的说明也少见地坦率。不利之处是法律信息空白、安装包未签名、Mac 版仍是测试版、准确度缺少独立核实。适合希望本地脱敏并逐一复核的人；需要明确签约主体的机构应先取得书面信息。处理中文人名并不适合。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[产品页](https://omitsys.com/products/redact/)和[下载页](https://omitsys.com/download/) — 功能与要求；2026年12月25日查阅。',
          '[版本说明](https://omitsys.com/releases/) — 版本与日期。',
          '[隐私政策](https://omitsys.com/privacy/)和[许可协议](https://omitsys.com/eula/) — 数据处理与条款。',
          '[价格](https://omitsys.com/pricing/) — 许可。',
          '[1.0 发布文章](https://omitsys.com/blog/omit-redact-1-0-stable/)和[语言文章](https://omitsys.com/blog/what-languages-omit-works-in/) — 开发方的测量与限制。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Stirling PDF Review](/zh/power-local-llm/stirling-pdf-review) — 也能涂黑的 PDF 工具。',
          '[Xberg Review](/zh/power-local-llm/xberg-review) — 面向开发者的文档提取。',
          '[Nutrient Review](/zh/power-local-llm/nutrient-review) — 商业 PDF SDK。',
          '[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具清单。',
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
    title: 'Omit Redact: سياسة الخصوصية لا تسمّي كيانًا قانونيًا',
    seoTitle: 'Omit Redact: سياسة الخصوصية لا تسمّي كيانًا قانونيًا',
    intro: '[Omit Redact](https://omitsys.com/products/redact/) تطبيق سطح مكتب مغلق المصدر من Omit Systems التي أسسها Ranjan Singh، يبحث عن البيانات الشخصية في الملفات ويزيلها على جهازك. يعتمد هذا المقال على موقع المطوّر وملاحظات الإصدار كما قرأناها في 25 ديسمبر 2026، ولم تثبّت PromptQuorum برنامج Omit Redact ولم تختبره.',
    metaDescription: 'يحجب Omit Redact البيانات الشخصية دون اتصال على Windows، مع نسخة تجريبية لـ macOS. سياسة الخصوصية والترخيص تحويان حقولًا قانونية فارغة.',
    twitterDescription: 'Omit Redact: حجب دون اتصال بذكاء اصطناعي محلي. ما تتركه السياسة فارغًا، وما ينقص نسخة macOS التجريبية، وكم يكلف.',
    audience: 'من يحتاج إلى إزالة الأسماء والمعرّفات من المستندات قبل مشاركتها ويريد معرفة السعر ومتطلبات التشغيل والنقاط المعلّقة.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Omit Redact',
    targetKeywords: [
      'مراجعة omit redact',
      'omit redact',
      'omit systems',
      'حجب البيانات الشخصية دون اتصال',
      'حجب pdf دون اتصال',
      'سعر omit redact',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact برنامج يعمل دون اتصال لحجب البيانات الشخصية في المستندات على Windows، وله نسخة تجريبية لـ macOS.** **قبل الدفع، انتبه إلى أن سياسة الخصوصية واتفاقية الترخيص كانتا تتركان اسم الشركة القانوني وعنوانها والقانون الحاكم فارغة عند قراءتنا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرفع Omit Redact مستنداتك إلى الإنترنت؟',
        answer: 'تقول Omit Systems إنه لا يفعل: يجري الكشف والحجب على جهازك دون حساب ودون قياس عن بُعد داخل التطبيق. ولا يحمّل المثبّت الخفيف لغات إضافية إلا بطلبك.',
        bullets: [
          'المثبّت الكامل دون اتصال بحجم 935 MB ويشغل نحو 1.5 GB على القرص.',
          'يذكر المطوّر ذاكرة 8 GB ونظام Windows 10 أو 11 بإصدار 64 بت.',
          'مثبّت Windows غير موقّع رقميًا، لذا يحذّر SmartScreen عند التشغيل الأول.',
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
        label: 'قبل تثبيت Omit Redact',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Omit Redact؟',
        anchor: 'what-is-omit-redact',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'what-it-does',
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
            text: 'يفحص Omit Redact ملفات النص وOffice وPDF والصور والبريد بحثًا عن البيانات الشخصية، ويتيح مراجعة كل نتيجة ثم يكتب نسخة محجوبة.',
          },
          {
            type: 'plain-terms',
            text: 'تسحب ملفًا وتراجع ما عُلّم فتحصل على ملف جديد منقّح ويبقى الأصل كما هو.',
          },
        ],
        items: [
          'الإصدار: 1.0.2 لنظام Windows (31 أكتوبر 2026) و0.9.1 تجريبي لـ macOS (1 نوفمبر 2026)، فلا يلزم تحذير من مشروع متوقف.',
          'السعر: حماية الحافظة Protect مجانية، ولحجب الملفات تجربة 15 يومًا ثم ترخيص يُدفع مرة واحدة ابتداءً من $24.99.',
          'الدقة بحسب المطوّر: فات نموذجه 3.1% من البيانات الشخصية في مجموعة اختبار Nemotron-PII العامة من NVIDIA.',
          'تُكتشف الأسماء بسبع لغات أوروبية، ولا تشمل العربية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى صفحات قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره ولم تتحقق من أرقام الدقة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Omit Redact',
        content: '**تأكد من هوية الطرف المتعاقد معك، ومن المثبّت الذي تحتاجه، ومما لا تفعله نسخة macOS التجريبية بعد.**',
        items: [
          'ما لا تذكره صفحة المنتج: [سياسة الخصوصية](https://omitsys.com/privacy/) تذكر Omit Systems ناشرًا مع ترك الاسم القانوني والعنوان المسجل «للإكمال لاحقًا»، و[اتفاقية الترخيص](https://omitsys.com/eula/) تترك القانون الحاكم دون تحديد. اسأل عبر hello@omitsys.com قبل الاستخدام التجاري.',
          'قيد معروف: بحسب [ملاحظات الإصدار](https://omitsys.com/releases/)، لم تكن الخزنة القابلة للعكس (استعادة الأسماء المحجوبة) تعمل على macOS، ونسخة macOS غير موقّعة.',
          'احذر: الكشف إحصائي. يقول المطوّر إن التطبيق علّم شيئًا في 88 من 744 مستندًا لديه لا تحوي بيانات شخصية ([مقال الإصدار](https://omitsys.com/blog/omit-redact-1-0-stable/))، فراجع ما يفوته وما يبالغ فيه.',
          'البدائل: [Stirling PDF](/ar/power-local-llm/stirling-pdf-review) إذا كان عملك أساسًا على ملفات PDF وتريد الحجب ضمن أدوات كثيرة، و[Xberg](/ar/power-local-llm/xberg-review) إذا كنت تبني مسار مستندات خاصًا بك.',
          'اختيار المثبّت: تقول [صفحة التنزيل](https://omitsys.com/download/) إن المثبّت الخفيف لا يضم مستوى Accuracy، بينما تقول [ملاحظة إصدار](https://omitsys.com/releases/) بتاريخ 1 نوفمبر 2026 إنه يحمّل ذلك النموذج عند الطلب. تحقق قبل الشراء أو اختر المثبّت الكامل.',
        ],
        note: 'ما تضيفه هذه الصفحة: الفراغات القانونية ونواقص macOS وحدود اللغات وشروط الترخيص في مكان واحد.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'ما هو Omit Redact؟',
        content: [
          '**يقرأ Omit Redact ملفات TXT وDOCX وPDF وCSV وXLSX وJSON وPNG وJPG وTIFF وملفات PDF الممسوحة وEML وMSG، ويعلّم الأسماء والجهات والأماكن والمعرّفات.** تمر الصفحات الممسوحة عبر تعرّف ضوئي مدمج على الحروف (OCR).',
          'هناك مستويان للكشف: Fast وAccuracy، ويستخدم الثاني نموذجًا ضبطه المطوّر انطلاقًا من GLiNER2. المطوّر هو Omit Systems، وكانت تطبيقات أخرى (Voice وConvert وMeet) معلنة بأنها قادمة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزَّل Omit Redact من موقع المطوّر على هيئة مثبّت Windows أو صورة قرص لـ macOS.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'Windows',
            'التفاصيل': '[صفحة التنزيل](https://omitsys.com/download/): مثبّت كامل أو خفيف، Windows 10 أو 11 بإصدار 64 بت',
          },
          {
            'البند': 'macOS (تجريبي)',
            'التفاصيل': 'نسخة Apple Silicon من macOS 15 فأحدث، ونسخة Intel من macOS 13 فأحدث',
          },
          {
            'البند': 'Linux',
            'التفاصيل': 'لا توجد نسخة',
          },
          {
            'البند': 'ترخيص شخصي',
            'التفاصيل': '$24.99 مرة واحدة: غير تجاري، شخص واحد وجهاز واحد',
          },
          {
            'البند': 'ترخيص تجاري',
            'التفاصيل': '$149.99 مرة واحدة: شخص واحد وحتى جهازين',
          },
          {
            'البند': 'Full Suite',
            'التفاصيل': '$199 مرة واحدة وتشمل تطبيقات Omit اللاحقة',
          },
          {
            'البند': 'التحديثات',
            'التفاصيل': '12 شهرًا مشمولة، وتبقى نسختك تعمل بعدها',
          },
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: 'الإصدار المفحوص: [1.0.2 على GitHub](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2) بتاريخ 31 أكتوبر 2026؛ وتذكر [ملاحظات الإصدار](https://omitsys.com/releases/) نسخة macOS 0.9.1 في 1 نوفمبر 2026. الأسعار من [صفحة الأسعار](https://omitsys.com/pricing/).',
      },
      features: {
        id: 'what-it-does',
        title: 'ماذا يفعل',
        content: [
          '**هذه وظائف يصرّح بها المطوّر، ولم يُختبر أي منها.**',
        ],
        items: [
          '**المراجعة أولًا.** تُجمّع النتائج لكل ملف ويمكنك إلغاء الإنذارات الخاطئة قبل الكتابة.',
          '**ست طرق معالجة.** وسم أو مربع أسود أو قناع أو تجزئة أو إبقاء أو اسم مستعار، حسب نوع البيانات.',
          '**ملفات PDF.** يقول المطوّر إن النص يُزال من الملف ولا يُغطّى فقط.',
          '**تقرير تدقيق.** يكتب كل تشغيل تقرير HTML بما وُجد وكيف عولج.',
          '**دفعات ومصطلحات ثابتة.** مجلدات كاملة وقائمة أسماء تُحجب دائمًا.',
          '**Protect.** حارس للحافظة يحجب ما تنسخه، وهو معطّل ما لم تفعّله.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول المطوّر إن التطبيقات لا ترسل مستندات ولا نتائج وإن التراخيص تُفحص دون اتصال.** أما الموقع فمنفصل: بحسب [سياسة الخصوصية](https://omitsys.com/privacy/) المحدّثة في 23 أغسطس 2026 يستخدم PostHog وVercel Analytics، وتمر المشتريات عبر Lemon Squeezy.',
          'لا يحمل المطوّر شهادة SOC 2 ولا ISO 27001 ويذكر ذلك في [صفحة الأمان](https://omitsys.com/security/). ويقترح التحقق من العمل دون اتصال بفصل الجهاز عن الشبكة ثم تنفيذ عملية حجب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الشركة. لم تفحص PromptQuorum حركة الشبكة. حجب ملف لا يجعل استخدامه مشروعًا بحد ذاته، وهذا ليس استشارة قانونية.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[Stirling PDF](/ar/power-local-llm/stirling-pdf-review)',
            'المنصات': 'Windows وmacOS وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'Freemium / نواة مفتوحة',
            'الفرق الرئيسي': 'أدوات PDF تشمل الحجب، وميزاتها الذكية ليست محلية افتراضيًا',
          },
          {
            'التطبيق': '[Xberg](/ar/power-local-llm/xberg-review)',
            'المنصات': 'Linux وmacOS وWindows',
            'السعر / الترخيص': 'Freemium / MIT',
            'الفرق الرئيسي': 'مكتبة استخراج مستندات للمطوّرين',
          },
          {
            'التطبيق': '[Nutrient](/ar/power-local-llm/nutrient-review)',
            'المنصات': 'سطح المكتب والجوال والخادم',
            'السعر / الترخيص': 'Freemium / تجاري',
            'الفرق الرئيسي': 'حزم تطوير تضيف حجب PDF إلى تطبيقك',
          },
        ],
        note: 'قارن الشروط الحالية في صفحة كل منتج؛ لم يُختبر أي منها في مقارنة مع Omit Redact.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما اللغات التي يشملها كشف الأسماء؟',
            a: 'الإنجليزية والألمانية والفرنسية والإسبانية والإيطالية والبرتغالية والهولندية بحسب [مقال اللغات](https://omitsys.com/blog/what-languages-omit-works-in/). أما المعرّفات مثل IBAN أو رقم الجواز فتُطابق بالنمط في لغات أخرى أيضًا.',
          },
          {
            q: 'هل الواجهة مترجمة بالكامل؟',
            a: 'لا. يقول المطوّر إنها بخمس لغات، وإن نحو نص من كل تسعة ظل بالإنجليزية في اللغات الأربع الأخرى.',
          },
          {
            q: 'ماذا يحدث بعد استرداد المبلغ؟',
            a: 'تنص اتفاقية الترخيص على أن المفتاح الصادر لا يُلغى لأن الفحص دون اتصال، ويُسجَّل الاسترداد.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Omit Redact أداة حجب مركّزة تعمل دون اتصال، بوظائف واضحة وصراحة غير معتادة بشأن ما يفوتها. في المقابل: حقول قانونية فارغة ومثبّتات غير موقّعة ونسخة Mac تجريبية فقط ولا تحقق مستقل من الدقة. تناسب من يريد الحجب محليًا ويراجع كل نتيجة، أما المؤسسات التي تحتاج إلى طرف متعاقد محدد فلتطلب البيانات الناقصة كتابةً أولًا. ولا تكتشف الأسماء العربية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة المنتج](https://omitsys.com/products/redact/) و[صفحة التنزيل](https://omitsys.com/download/) — الوظائف والمتطلبات؛ قُرئتا في 25 ديسمبر 2026.',
          '[ملاحظات الإصدار](https://omitsys.com/releases/) — الإصدارات والتواريخ.',
          '[سياسة الخصوصية](https://omitsys.com/privacy/) و[اتفاقية الترخيص](https://omitsys.com/eula/) — البيانات والشروط.',
          '[الأسعار](https://omitsys.com/pricing/) — التراخيص.',
          '[مقال 1.0](https://omitsys.com/blog/omit-redact-1-0-stable/) و[مقال اللغات](https://omitsys.com/blog/what-languages-omit-works-in/) — قياسات المطوّر وحدوده.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Stirling PDF Review](/ar/power-local-llm/stirling-pdf-review) — أدوات PDF تحجب أيضًا.',
          '[Xberg Review](/ar/power-local-llm/xberg-review) — استخراج المستندات للمطوّرين.',
          '[Nutrient Review](/ar/power-local-llm/nutrient-review) — حزم PDF تجارية.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Omit Redact: 개인정보 처리방침에 법인명이 없습니다',
    seoTitle: 'Omit Redact: 개인정보 처리방침에 법인명이 없습니다',
    intro: '[Omit Redact](https://omitsys.com/products/redact/)는 Ranjan Singh가 설립한 Omit Systems의 비공개 소스 데스크톱 앱으로, 자신의 컴퓨터에서 파일 속 개인정보를 찾아 제거합니다. 이 글은 2026년 12월 25일에 확인한 개발사 사이트와 릴리스 노트를 바탕으로 했으며, PromptQuorum은 Omit Redact를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Omit Redact는 Windows에서 오프라인으로 개인정보를 가리며 macOS는 베타입니다. 개인정보 처리방침과 라이선스에 회사명 등 법적 항목이 비어 있습니다.',
    twitterDescription: 'Omit Redact 정리: 로컬 AI 오프라인 비식별화, 처리방침의 빈칸, macOS 베타의 부족한 점, 가격을 설명합니다.',
    audience: '문서를 공유하기 전에 이름과 식별번호를 지워야 하며 가격, 실행 환경, 남은 문제를 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Omit Redact 리뷰',
    targetKeywords: [
      'omit redact 리뷰',
      'omit redact',
      'omit systems',
      '오프라인 개인정보 마스킹',
      '오프라인 pdf 가리기',
      'omit redact 가격',
      'omit redact mac',
    ],
    current_models_mentioned: [
      'GLiNER2',
    ],
    current_hardware_mentioned: [
      'Windows PC',
      'Apple Silicon',
      'Intel Mac',
    ],
    leadAnswerBlock: '**Omit Redact는 Windows에서 문서 속 개인정보를 오프라인으로 가리는 소프트웨어이며 macOS용은 베타입니다.** **구매 전에 알아둘 점은, 확인 당시 개인정보 처리방침과 라이선스 계약의 법인명, 주소, 준거법 항목이 비어 있었다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Omit Redact는 문서를 업로드합니까?',
        answer: 'Omit Systems는 하지 않는다고 설명합니다. 탐지와 가리기는 사용자 컴퓨터에서 실행되며 계정이 필요 없고 앱에 원격 수집이 없습니다. 경량 설치 파일은 요청할 때만 추가 언어를 내려받습니다.',
        bullets: [
          '오프라인 설치 파일은 935 MB이며 디스크를 약 1.5 GB 씁니다.',
          '개발사는 메모리 8 GB와 64비트 Windows 10 또는 11을 제시합니다.',
          'Windows 설치 파일은 코드 서명이 없어 첫 실행 때 SmartScreen이 경고합니다.',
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
        label: 'Omit Redact 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Omit Redact란?',
        anchor: 'what-is-omit-redact',
      },
      {
        label: '설치 및 입수',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'what-it-does',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Omit Redact는 텍스트, Office, PDF, 이미지, 이메일 파일에서 개인정보를 찾아 항목별로 검토하게 한 뒤 가려진 사본을 만듭니다.',
          },
          {
            type: 'plain-terms',
            text: '파일을 넣고 표시된 부분을 확인하면 원본은 그대로 두고 정리된 새 파일이 생깁니다.',
          },
        ],
        items: [
          '버전: Windows 1.0.2(2026년 10월 31일), macOS 베타 0.9.1(2026년 11월 1일)이어서 업데이트 중단 경고는 없습니다.',
          '가격: 클립보드 보호 기능 Protect는 무료이며, 파일 가리기는 15일 체험 후 $24.99부터의 일회성 라이선스입니다.',
          '개발사가 밝힌 정확도: NVIDIA 공개 평가 세트 Nemotron-PII에서 개인정보 누락률 3.1%.',
          '이름 탐지는 유럽 7개 언어만 지원하며 한국어 이름은 탐지하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 페이지 기준입니다. PromptQuorum은 앱을 설치하거나 시험하지 않았고 정확도 수치도 검증하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Omit Redact 설치 전에 확인할 점',
        content: '**계약 상대가 누구인지, 어떤 설치 파일이 필요한지, macOS 베타가 아직 못 하는 일이 무엇인지 확인하십시오.**',
        items: [
          '제품 페이지에 없는 점: [개인정보 처리방침](https://omitsys.com/privacy/)은 발행자를 Omit Systems로 적으면서 법인명과 등록 주소를 「추후 작성」으로 두었고 [라이선스 계약](https://omitsys.com/eula/)의 준거법도 비어 있습니다. 업무에 쓰기 전에 hello@omitsys.com에 문의하십시오.',
          '알려진 제한: [릴리스 노트](https://omitsys.com/releases/)에 따르면 macOS에서는 복원 가능한 보관소(가린 이름 되살리기)가 아직 동작하지 않았으며 macOS 버전은 서명이 없습니다.',
          '주의: 탐지는 통계적 방식입니다. 개발사는 개인정보가 없는 자체 문서 744건 중 88건에서 무언가를 표시했다고 밝혔습니다([출시 글](https://omitsys.com/blog/omit-redact-1-0-stable/)). 누락과 오탐을 모두 검토하십시오.',
          '대안: PDF 편집이 주 업무이고 가리기도 필요하면 [Stirling PDF](/ko/power-local-llm/stirling-pdf-review), 문서 처리 흐름을 직접 만들면 [Xberg](/ko/power-local-llm/xberg-review)를 살펴보십시오.',
          '설치 파일 선택: [다운로드 페이지](https://omitsys.com/download/)는 경량판에 Accuracy 단계가 없다고 하지만 2026년 11월 1일자 [릴리스 노트](https://omitsys.com/releases/)는 경량판이 그 모델을 필요할 때 내려받는다고 적었습니다. 구매 전에 확인하거나 오프라인판을 받으십시오.',
        ],
        note: '이 페이지가 더하는 것: 비어 있는 법적 항목, macOS의 부족한 점, 언어 제한, 라이선스 조건을 한곳에 정리했습니다.',
      },
      overview: {
        id: 'what-is-omit-redact',
        title: 'Omit Redact란?',
        content: [
          '**Omit Redact는 TXT, DOCX, PDF, CSV, XLSX, JSON, PNG, JPG, TIFF, 스캔 PDF, EML, MSG 파일을 읽고 이름, 조직, 장소, 식별번호를 표시합니다.** 스캔 페이지는 내장 OCR(광학 문자 인식)로 처리합니다.',
          '탐지는 Fast와 Accuracy 두 단계이며 Accuracy는 개발사가 GLiNER2를 바탕으로 미세 조정한 모델을 씁니다. 개발사는 Omit Systems이고 다른 앱(Voice, Convert, Meet)은 출시 예정으로 표시되었습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 및 입수',
        content: [
          '**Omit Redact는 개발사 사이트에서 Windows 설치 파일이나 macOS 디스크 이미지를 내려받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Windows',
            '내용': '[다운로드 페이지](https://omitsys.com/download/): 오프라인 또는 경량 설치 파일, 64비트 Windows 10/11',
          },
          {
            '항목': 'macOS(베타)',
            '내용': 'Apple Silicon용은 macOS 15 이상, Intel용은 macOS 13 이상',
          },
          {
            '항목': 'Linux',
            '내용': '제공하지 않음',
          },
          {
            '항목': '개인 라이선스',
            '내용': '$24.99 일회성: 비상업용, 1인, 기기 1대',
          },
          {
            '항목': '상업용 라이선스',
            '내용': '$149.99 일회성: 1인, 기기 최대 2대',
          },
          {
            '항목': 'Full Suite',
            '내용': '$199 일회성, 이후 Omit 앱 포함',
          },
          {
            '항목': '업데이트',
            '내용': '12개월 포함. 보유한 버전은 계속 사용 가능',
          },
          {
            '항목': '공식 사이트',
            '내용': '[omitsys.com](https://omitsys.com/products/redact/)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[omitsys.com/privacy](https://omitsys.com/privacy/)',
          },
        ],
        note: '확인한 버전: [GitHub의 1.0.2](https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2)(2026년 10월 31일). [릴리스 노트](https://omitsys.com/releases/)에는 macOS 0.9.1(2026년 11월 1일)이 있습니다. 가격은 [가격 페이지](https://omitsys.com/pricing/) 기준입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      features: {
        id: 'what-it-does',
        title: '주요 기능',
        content: [
          '**아래는 개발사가 설명하는 기능이며 시험한 것은 없습니다.**',
        ],
        items: [
          '**검토 우선.** 탐지 결과는 파일별로 묶이며 저장 전에 오탐을 해제할 수 있습니다.',
          '**여섯 가지 처리.** 데이터 유형별로 라벨, 검은 상자, 마스크, 해시, 유지, 가명 처리를 고릅니다.',
          '**PDF.** 개발사에 따르면 글자를 덮는 것이 아니라 PDF에서 삭제합니다.',
          '**감사 보고서.** 실행할 때마다 발견 항목과 처리 방식을 HTML로 남깁니다.',
          '**일괄 처리와 고정 용어.** 폴더 전체와 항상 가릴 이름 목록을 지원합니다.',
          '**Protect.** 복사한 내용을 가리는 클립보드 보호 기능으로 기본값은 꺼짐입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발사는 앱이 문서나 결과를 보내지 않으며 라이선스는 오프라인으로 확인한다고 밝힙니다.** 웹사이트는 별개입니다. 2026년 8월 23일에 갱신된 [개인정보 처리방침](https://omitsys.com/privacy/)에 따르면 PostHog와 Vercel Analytics를 쓰고 결제는 Lemon Squeezy를 거칩니다.',
          '개발사는 SOC 2와 ISO 27001 인증이 없으며 [보안 페이지](https://omitsys.com/security/)에서 이를 밝힙니다. 컴퓨터를 네트워크에서 분리한 뒤 가리기를 실행해 오프라인 동작을 확인하라고 제안합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 회사의 설명입니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. 파일을 가렸다고 해서 그 사용이 적법해지는 것은 아니며, 이 글은 법률 자문이 아닙니다.',
          },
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
            '앱': '[Stirling PDF](/ko/power-local-llm/stirling-pdf-review)',
            '플랫폼': 'Windows, macOS, Linux, 셀프 호스팅',
            '가격 / 라이선스': '부분 유료 / 오픈 코어',
            '주요 차이': '가리기를 포함한 PDF 도구 모음. AI 기능은 기본적으로 로컬이 아님',
          },
          {
            '앱': '[Xberg](/ko/power-local-llm/xberg-review)',
            '플랫폼': 'Linux, macOS, Windows',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '개발자용 문서 추출 라이브러리',
          },
          {
            '앱': '[Nutrient](/ko/power-local-llm/nutrient-review)',
            '플랫폼': '데스크톱, 모바일, 서버',
            '가격 / 라이선스': '부분 유료 / 상업용',
            '주요 차이': '자체 앱에 PDF 가리기를 더하는 SDK',
          },
        ],
        note: '최신 조건은 각 제품 페이지에서 비교하십시오. Omit Redact와 비교 시험한 제품은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '이름 탐지는 어떤 언어를 지원합니까?',
            a: '[언어 설명 글](https://omitsys.com/blog/what-languages-omit-works-in/)에 따르면 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 포르투갈어, 네덜란드어입니다. IBAN이나 여권 번호 같은 식별자는 다른 언어 문서에서도 패턴으로 찾습니다.',
          },
          {
            q: '화면이 모두 번역되어 있습니까?',
            a: '아닙니다. 개발사에 따르면 5개 언어를 지원하지만 영어 외 4개 언어에서는 문자열 약 9개 중 1개가 영어로 남아 있었습니다.',
          },
          {
            q: '환불하면 어떻게 됩니까?',
            a: '라이선스 계약에 따르면 확인이 오프라인이므로 발급된 키는 취소되지 않으며 환불 사실은 기록됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Omit Redact는 기능이 분명한 오프라인 가리기 도구이며 놓치는 부분을 드물게 솔직히 밝힙니다. 반면 비어 있는 법적 항목, 서명 없는 설치 파일, 베타 상태의 Mac 버전, 독립적인 정확도 검증 부재가 약점입니다. 로컬에서 처리하고 결과를 모두 검토할 사용자에게 맞습니다. 계약 상대가 명확해야 하는 조직은 빠진 정보를 먼저 서면으로 받으십시오. 한국어 이름에는 적합하지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[제품 페이지](https://omitsys.com/products/redact/)와 [다운로드 페이지](https://omitsys.com/download/) — 기능과 요구 사항. 2026년 12월 25일 확인.',
          '[릴리스 노트](https://omitsys.com/releases/) — 버전과 날짜.',
          '[개인정보 처리방침](https://omitsys.com/privacy/)과 [라이선스 계약](https://omitsys.com/eula/) — 데이터 처리와 조건.',
          '[가격](https://omitsys.com/pricing/) — 라이선스.',
          '[1.0 출시 글](https://omitsys.com/blog/omit-redact-1-0-stable/)과 [언어 글](https://omitsys.com/blog/what-languages-omit-works-in/) — 개발사의 측정치와 제한.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Stirling PDF Review](/ko/power-local-llm/stirling-pdf-review) — 가리기도 되는 PDF 도구.',
          '[Xberg Review](/ko/power-local-llm/xberg-review) — 개발자용 문서 추출.',
          '[Nutrient Review](/ko/power-local-llm/nutrient-review) — 상업용 PDF SDK.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
