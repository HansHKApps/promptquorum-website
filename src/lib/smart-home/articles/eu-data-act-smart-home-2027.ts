import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-en.webp',
    title: 'The EU Data Act and Your Smart Home (2026)',
    seoTitle: "EU Data Act: Smart Home Rights Guide for Owners (2026)",
    // Verified 2026-07-16 against the European Commission's own Data Act pages
    // (digital-strategy.ec.europa.eu/en/policies/data-act and .../en/factpages/data-act-explained).
    // Legal basis: the data-access-and-portability obligation this article describes is Chapter II
    // of Regulation (EU) 2023/2854 (Articles 3-5 — obligation to make data available by design and
    // default, user access right, right to share with third parties), NOT Article 33 (which covers
    // interoperability requirements for data spaces and data-sharing services — a different, narrower
    // provision unrelated to the individual device-owner right described here).
    intro:
      "The EU Data Act (Regulation (EU) 2023/2854) gives users of connected devices rights to access and share the data their devices generate (Chapter II), alongside GDPR's rules on personal data. Its main obligations have applied since 12 September 2025, and the European Commission names smart-home devices as examples of connected products. This article explains what you can ask for, what is excluded and how the Data Act differs from GDPR.",
    metaDescription:
      "EU Data Act for smart home owners: get your device data, share it with a third party, what is excluded, how to ask and what it means for Home Assistant.",
    twitterDescription:
      "The EU Data Act and smart home devices: data portability rights, and how this differs from GDPR's personal-data rules.",
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    audience: 'EU-based smart home owners and buyers wanting to understand new device-data regulation',
    primaryTerm: 'eu data act smart home',
    targetKeywords: [
      'eu data act smart home',
      'data act connected devices',
      'eu data act vs gdpr',
      'smart home data portability eu',
      'connected device data rights eu',
    ],
    leadAnswerBlock:
      "**Under the EU Data Act you can access your connected devices' data and have it shared with a third party you choose.** The right has applied since 12 September 2025; small makers are generally exempt.",
    quickAnswerTop: {
      en: {
        question: 'What does the EU Data Act mean for my smart home devices?',
        answer:
          "Since 12 September 2025, the EU Data Act has let users of connected devices access the data those devices generate and have it passed to a third party they choose, for example a competing energy-management service instead of only the manufacturer's own. The right covers data that is readily available to the data holder, and there are limits: products of micro and small manufacturers are generally exempt, and inferred data and content are outside it. This is separate from GDPR, which governs how personal data is processed. The European Commission names smart-home devices as examples of connected products.",
        bullets: [
          "Data Act = data access/portability rights for connected-device data",
          'GDPR = separate regulation governing personal-data processing — the two address different questions',
          "In force since 12 September 2025; the Commission names smart-home devices as connected products (small makers are generally exempt)",
          'Relevant mainly if you want to move data between services (e.g., energy monitoring) rather than stay with one manufacturer\'s app',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Data Act vs GDPR', anchor: 'data-act-vs-gdpr' },
      { label: 'What This Could Mean for Smart Home Data', anchor: 'what-it-means' },
      { label: 'What Changed on September 12, 2026', anchor: 'products-sept-2026' },
      { label: "What Is Not Covered", anchor: 'limits' },
      { label: "How to Ask for Your Data", anchor: 'how-to-ask' },
      { label: 'What to Check Before Relying on This', anchor: 'what-to-check' },
      { label: 'FAQ', anchor: 'faq' },
      { label: "Sources", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'The EU Data Act creates data-access and portability rights for connected-device data, distinct from GDPR\'s personal-data-processing rules.' },
      { type: 'plain-terms', content: 'GDPR is about protecting your personal information and how companies use it. The Data Act is a different, newer EU rule about whether you can get the data your smart devices produce and hand it to a different company or app instead of being stuck with only the manufacturer\'s own service.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Since September 12, 2026, newly marketed connected products must make their data accessible to users by default (Article 3(1)); earlier devices rely on the access-on-request right in force since September 12, 2025',
          'The EU Data Act addresses data access/portability for connected devices — a different question from GDPR\'s personal-data-processing rules',
          "It's aimed at letting you direct your device's generated data to a third-party service, not just the manufacturer's own app",
          "Main obligations have applied since 12 September 2025; the European Commission lists smart-home devices as examples of \"connected products\", alongside connected cars and health monitors",
          "The right has limits: micro and small manufacturers are generally exempt, and trade secrets, security rules, inferred data and content can restrict what you get",
          "This article is a general orientation, not legal advice — for a specific compliance question, consult the EU's official Data Act resources or a qualified advisor",
          "See the GDPR-focused smart home guide already on this site for personal-data-processing questions",
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'Data Act vs GDPR',
        content:
          "**GDPR governs how personal data is processed, stored, and protected; the Data Act governs access to and portability of the data a connected device generates — the two regulations address related but distinct questions.**",
        items: [
          "GDPR question: is my personal data (name, voice recordings, camera footage) being processed lawfully, and can I access/delete it?",
          "Data Act question: can I get the raw data my device generates (e.g., a thermostat's usage logs) and direct it to a different service, not just the manufacturer's own app?",
          'A device can be fully GDPR-compliant while still limiting data portability under the older rules the Data Act is meant to address — the two obligations are additive, not substitutes for each other.',
          "Where you are also the data subject, the Data Act adds to your GDPR rights of access and portability (Articles 15 and 20); if the two conflict, data-protection law prevails (Article 1(5)).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'What This Could Mean for Smart Home Data',
        content:
          '**For a local-first smart home owner, the practical relevance is mainly around devices that still rely on a manufacturer cloud service — Data Act-style portability rights could make it easier to redirect that data locally or to a third-party service instead.**',
        items: [
          'If you already run a local-first setup (Home Assistant, local storage, no cloud dependency), you may see less direct benefit since your data already stays local rather than needing a portability right to extract it from a manufacturer.',
          'The more relevant case is hybrid devices that still report some data to a manufacturer cloud service even in a mostly-local setup — portability rights are about that data specifically.',
          'The obligation has been legally in force since September 12, 2025, but this article does not track manufacturer-by-manufacturer compliance — check a specific device\'s current documentation rather than assuming broad industry-wide changes have already rolled out just because the deadline has passed.',
          "Voice assistants are included only insofar as they interact with a connected product or related service, for example when you control a device by voice (Article 1(4)).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: 'What Changed on September 12, 2026',
        content:
          "**Connected products placed on the EU market after 12 September 2026 must be designed so their data is accessible to the user by default: easily, securely, free of charge, in a structured, machine-readable format and, where relevant and technically feasible, directly (Article 3(1)).**",
        items: [
          'This design obligation applies only to products and related services placed on the market after that date; devices already sold fall under the access-on-request rights that have applied since September 12, 2025.',
          'Sellers must also tell you before purchase what data the product generates and how to access it (Article 3(2)–(3)).',
          'Home Assistant: the Data Act does not require any manufacturer to ship a local API or a Home Assistant integration. It gives you a right to the data and to have it passed to a third party you choose. Whether a given brand offers a usable export is device-specific — check its documentation. Local-first setups built on open local protocols do not depend on this right.',
          "Changes to the Data Act proposed in the Digital Omnibus are not law: on 19 December 2026 the European Parliament's [procedure file](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD)) still showed a committee decision pending.",
        ],
      },
      limits: {
        id: 'limits',
        title: "What the Right Does Not Cover",
        content:
          "**The Data Act does not hand you everything a device or its maker knows: it covers data that the data holder can obtain without disproportionate effort, with several exceptions.**",
        items: [
          "Micro and small manufacturers: the Chapter II duties generally do not apply to products of micro or small enterprises, unless they are linked to larger firms or made under subcontract. Some medium-sized enterprises get a one-year grace period (Article 7(1)).",
          "Inferred or derived data, such as insights produced by proprietary algorithms, is outside the scope (recital 15).",
          "Content such as video, audio or films you record, play or transmit is generally not covered (recital 16).",
          "Contracts can restrict access or sharing where it could undermine legal security requirements and seriously harm health, safety or security (Article 4(2)), and data holders can protect trade secrets, in exceptional cases by refusing specific data (Article 4(6)-(8)).",
          "You may not use the data to build a competing device (Article 4(10)), and companies designated as gatekeepers under the Digital Markets Act cannot receive it (Article 5(3)).",
          "Personal data about other people, for example guests in your home, is shared only with a valid GDPR legal basis (Articles 4(12) and 5(7)).",
          "The user rights are tied to connected products placed on the EU market and to users in the EU, and the Regulation covers recipients of shared data that are in the EU (Article 1(3)). According to Germany's [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html) (in German), a device bought outside the EU and brought in later does not count as placed on the EU market.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "How to Ask for Your Data",
        content:
          "**Start with the maker's app, website or privacy settings; if you cannot get the data there, send the data holder a request, electronically where that is possible (Article 4(1)).**",
        items: [
          "You can ask if you own, rent or lease the device, including as a second-hand owner (Article 2(12)). The data holder may not ask for more information than needed to check that (Article 4(5)).",
          "Say which device you mean, which data you want and, if it should go to someone else, which third party (the right to sharing is in Article 5(1)). Access and sharing are free of charge to you.",
          "Before buying, ask what data the product produces, where it is stored and how you get it; sellers and service providers must tell you (Article 3(2)-(3)).",
          "If a request is refused or ignored, you can complain to the competent authority in your EU country (Articles 37 and 38), use a certified dispute settlement body for certain disputes (Article 10) or go to court.",
          "A third party that receives your data may use it only for the purposes and on the terms agreed with you, and must erase it once it is no longer needed for that purpose, unless you agree otherwise for non-personal data (Article 6(1)). The data holder may use readily available non-personal data only on the basis of a contract with you (Article 4(13)).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'What to Check Before Relying on This',
        content:
          "**This article is a general orientation to the Data Act's relevance to smart homes — for a specific compliance question or legal determination, check the EU's official current guidance rather than relying on this summary alone.**",
        items: [
          "Main obligations have applied since 12 September 2025 (per the European Commission's own Data Act pages). One related step is still ahead: from 12 January 2027, providers of cloud and other data-processing services may no longer charge switching fees (Article 29).",
          'Smart-home devices are explicitly named as an in-scope "connected product" category by the European Commission\'s own guidance, alongside connected cars, health monitoring devices, and industrial equipment — check a specific device\'s own documentation for how its manufacturer has implemented the obligation, since the Commission\'s guidance confirms scope, not per-device compliance.',
          "If you're a manufacturer or run a business handling smart home data, this article is not a substitute for qualified legal advice specific to your situation.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is the EU Data Act the same as GDPR?', a: 'No — GDPR governs personal-data processing; the Data Act governs data access and portability for connected devices. They are separate regulations addressing different questions.' },
          { q: 'Does the Data Act apply outside the EU?', a: "It can apply to companies outside the EU: the Data Act covers makers of connected products placed on the EU market and providers of related services, wherever they are established (Article 1(3)). The user rights are for users in the EU. A company based in Japan, Korea, the US or elsewhere that sells connected devices in the EU is therefore in scope, subject to the small-company exemption." },
          { q: "Can I force my smart thermostat maker to share my data with a competitor?", a: "In principle yes. Since 12 September 2025 you can ask the data holder to pass readily available device data to a third party you choose, including a competing energy service (Article 5). The third party may not use it to build a competing device, gatekeeper companies under the Digital Markets Act cannot receive it, and trade-secret or security limits can apply. The right covers data, not control of the thermostat, so check what your maker actually offers." },
          { q: 'Does a local-first smart home need to worry about the Data Act?', a: 'Less directly — if your setup already keeps data local via Home Assistant rather than a manufacturer cloud service, portability rights matter less since there\'s no cloud silo to extract data from in the first place.' },
          { q: 'Where can I find the official current text of the Data Act?', a: 'Check the European Union\'s official legislative publications directly — this article is a general orientation, not a legal reference.' },
          { q: 'Does this affect the private-smart-home-GDPR guide already on this site?', a: 'No — that guide covers GDPR compliance (personal data processing) specifically. This article covers a separate, newer regulation about data portability.' },
          { q: 'Does the EU Data Act work with Home Assistant?', a: 'The Data Act does not mention Home Assistant and does not require any manufacturer to support it. It gives you a right to your device\'s data and to have it shared with a third party you choose; whether that data arrives in a form Home Assistant can use depends on the manufacturer\'s implementation, so check the device documentation.' },
          { q: "What changed on 12 September 2026?", a: "Connected products placed on the EU market after that date must be designed so users can access the data they generate by default, directly where relevant and technically feasible (Article 3(1)). Products sold earlier fall under the access-on-request rights that have applied since 12 September 2025." },
          { q: "Are smart kitchen appliances covered by the Data Act?", a: "Usually, if they are connected products: the Regulation refers to home equipment and consumer goods (recital 14), and a fridge, washing machine or coffee machine that collects usage data and can transmit it can qualify. Products of micro and small manufacturers are generally exempt, and inferred data and content are outside the right." },
        ],
      },
      sources: {
        id: 'sources',
        title: "Sources",
        items: [
          "[Regulation (EU) 2023/2854 (Data Act), official text](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[European Commission: Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[European Parliament: Digital Omnibus procedure file 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Building a GDPR-Friendly Private Smart Home (EU)](/smart-home/private-smart-home-gdpr) — the related but distinct personal-data regulation',
          '[Smart Home Privacy Risks](/smart-home/smart-home-privacy-risks) — the broader privacy context',
          '[Why a Local Smart Home Beats the Cloud](/smart-home/why-local-smart-home-beats-cloud) — the local-first alternative to cloud data dependency',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'The EU Data Act and Your Smart Home (2026)',
      description: "What the EU Data Act gives smart home owners: access to device data, sharing with third parties, limits and how to ask.",
      url: 'https://www.promptquorum.com/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'EU Data Act' }, { '@type': 'Thing', name: 'Data portability' }, { '@type': 'Thing', name: 'Smart home regulation' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-de.webp',
    title: 'Der EU Data Act und dein Smart Home (2026)',
    seoTitle: "EU Data Act im Smart Home: deine Datenrechte (2026)",
    intro:
      "Der EU Data Act (Verordnung (EU) 2023/2854) gibt Nutzern vernetzter Geräte in Kapitel II das Recht, auf die erzeugten Daten zuzugreifen und sie weitergeben zu lassen, neben den Regeln der DSGVO zu personenbezogenen Daten. Die Hauptpflichten gelten seit dem 12. September 2025, und die Europäische Kommission nennt Smart-Home-Geräte als Beispiele für vernetzte Produkte. Dieser Artikel erklärt, was du verlangen kannst, was ausgenommen ist und worin sich der Data Act von der DSGVO unterscheidet.",
    metaDescription:
      "EU Data Act und Datenschutz im Smart Home: Gerätedaten auch von Küchengeräten abrufen und an Dritte weitergeben, Ausnahmen, Antrag und Beschwerde.",
    twitterDescription:
      'Der EU Data Act und Smart-Home-Geräte: Datenportabilitätsrechte, und wie sich das von den Regeln der DSGVO zu personenbezogenen Daten unterscheidet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Smart-Home-Besitzer und -Käufer in der EU, die die neue Geräte-Daten-Regulierung verstehen wollen',
    primaryTerm: 'eu data act smart home',
    targetKeywords: [
      'eu data act smart home',
      'data act vernetzte geraete',
      'eu data act vs dsgvo',
      'smart home datenportabilitaet eu',
      'vernetztes geraet datenrechte eu',
    ],
    leadAnswerBlock:
      "**Mit dem EU Data Act kannst du Daten vernetzter Geräte abrufen und an Dritte deiner Wahl weitergeben lassen.** Das gilt seit dem 12. September 2025; kleine Hersteller sind meist ausgenommen.",
    quickAnswerTop: {
      de: {
        question: 'Was bedeutet der EU Data Act für meine Smart-Home-Geräte?',
        answer:
          "Seit dem 12. September 2025 können Nutzer vernetzter Geräte nach dem EU Data Act auf die erzeugten Daten zugreifen und sie an einen Dritten ihrer Wahl weitergeben lassen, etwa an einen konkurrierenden Energiedienst statt nur an den des Herstellers. Das Recht erfasst Daten, die beim Dateninhaber ohne Weiteres verfügbar sind, und hat Grenzen: Produkte von Kleinst- und Kleinunternehmen sind grundsätzlich ausgenommen, abgeleitete Daten und Inhalte gehören nicht dazu. Das ist etwas anderes als die DSGVO, die die Verarbeitung personenbezogener Daten regelt. Die Europäische Kommission nennt Smart-Home-Geräte als Beispiele für vernetzte Produkte.",
        bullets: [
          'Data Act = Datenzugangs-/Portabilitätsrechte für Daten vernetzter Geräte',
          'DSGVO = separate Verordnung zur Verarbeitung personenbezogener Daten — beide behandeln unterschiedliche Fragen',
          "In Kraft seit dem 12. September 2025; die Kommission nennt Smart-Home-Geräte als vernetzte Produkte (kleine Hersteller sind grundsätzlich ausgenommen)",
          'Relevant vor allem, wenn du Daten zwischen Diensten verschieben willst (z. B. Energieüberwachung), statt bei der App eines Herstellers zu bleiben',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Data Act vs. DSGVO', anchor: 'data-act-vs-gdpr' },
      { label: 'Was das für Smart-Home-Daten bedeuten könnte', anchor: 'what-it-means' },
      { label: 'Was sich am 12. September 2026 geändert hat', anchor: 'products-sept-2026' },
      { label: "Was nicht abgedeckt ist", anchor: 'limits' },
      { label: "Daten anfordern", anchor: 'how-to-ask' },
      { label: 'Was vor dem Verlassen darauf zu prüfen ist', anchor: 'what-to-check' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: "Quellen", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Der EU Data Act schafft Datenzugangs- und Portabilitätsrechte für Daten vernetzter Geräte, getrennt von den Regeln der DSGVO zur Verarbeitung personenbezogener Daten.' },
      { type: 'plain-terms', content: 'Die DSGVO schützt deine persönlichen Informationen und regelt, wie Unternehmen sie nutzen. Der Data Act ist eine andere, neuere EU-Regel dazu, ob du die von deinen Smart-Geräten erzeugten Daten bekommen und an ein anderes Unternehmen oder eine andere App weitergeben kannst, statt nur auf den eigenen Dienst des Herstellers angewiesen zu sein.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Seit dem 12. September 2026 müssen neu vermarktete vernetzte Produkte ihre Daten standardmäßig für Nutzer zugänglich machen (Artikel 3 Absatz 1); ältere Geräte stützen sich auf das seit dem 12. September 2025 geltende Zugangsrecht auf Anfrage',
          'Der EU Data Act behandelt Datenzugang/-portabilität für vernetzte Geräte — eine andere Frage als die Regeln der DSGVO zur Verarbeitung personenbezogener Daten',
          'Er zielt darauf ab, dich die von deinem Gerät erzeugten Daten an einen Drittanbieter weiterleiten zu lassen, nicht nur an die eigene App des Herstellers',
          "Die Hauptpflichten gelten seit dem 12. September 2025; die Europäische Kommission führt Smart-Home-Geräte neben vernetzten Autos und Gesundheitsmonitoren als Beispiele für „vernetzte Produkte\" auf",
          "Das Recht hat Grenzen: Kleinst- und Kleinunternehmen sind grundsätzlich ausgenommen, und Geschäftsgeheimnisse, Sicherheitsvorgaben, abgeleitete Daten und Inhalte können einschränken, was du bekommst",
          'Dieser Artikel ist eine allgemeine Orientierung, keine Rechtsberatung — für eine konkrete Compliance-Frage konsultiere die offiziellen Data-Act-Ressourcen der EU oder einen qualifizierten Berater',
          'Siehe den DSGVO-fokussierten Smart-Home-Leitfaden auf dieser Website für Fragen zur Verarbeitung personenbezogener Daten',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'Data Act vs. DSGVO',
        content:
          '**Die DSGVO regelt, wie personenbezogene Daten verarbeitet, gespeichert und geschützt werden; der Data Act regelt den Zugang zu und die Portabilität der von einem vernetzten Gerät erzeugten Daten — beide Verordnungen behandeln verwandte, aber unterschiedliche Fragen.**',
        items: [
          'DSGVO-Frage: Werden meine personenbezogenen Daten (Name, Sprachaufnahmen, Kameraaufnahmen) rechtmäßig verarbeitet, und kann ich darauf zugreifen/sie löschen?',
          'Data-Act-Frage: Kann ich die von meinem Gerät erzeugten Rohdaten (z. B. die Nutzungsprotokolle eines Thermostats) bekommen und an einen anderen Dienst weiterleiten, nicht nur an die eigene App des Herstellers?',
          'Ein Gerät kann vollständig DSGVO-konform sein und trotzdem die Datenportabilität nach den älteren Regeln einschränken, die der Data Act adressieren soll — beide Pflichten sind additiv, kein Ersatz füreinander.',
          "Bist du zugleich betroffene Person, ergänzt der Data Act deine Auskunfts- und Portabilitätsrechte aus der DSGVO (Artikel 15 und 20); bei Konflikten hat das Datenschutzrecht Vorrang (Artikel 1 Absatz 5).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'Was das für Smart-Home-Daten bedeuten könnte',
        content:
          '**Für einen lokal-first orientierten Smart-Home-Besitzer liegt die praktische Relevanz vor allem bei Geräten, die noch auf einen Cloud-Dienst des Herstellers angewiesen sind — Portabilitätsrechte im Stil des Data Act könnten es leichter machen, diese Daten stattdessen lokal oder an einen Drittanbieter umzuleiten.**',
        items: [
          'Wenn du bereits ein lokal-first-Setup betreibst (Home Assistant, lokaler Speicher, keine Cloud-Abhängigkeit), profitierst du möglicherweise weniger direkt, da deine Daten bereits lokal bleiben, statt ein Portabilitätsrecht zu brauchen, um sie von einem Hersteller zu extrahieren.',
          'Relevanter ist der Fall hybrider Geräte, die auch in einem größtenteils lokalen Setup noch einige Daten an einen Cloud-Dienst des Herstellers melden — Portabilitätsrechte betreffen speziell diese Daten.',
          'Die Pflicht gilt rechtlich seit dem 12. September 2025, aber dieser Artikel verfolgt nicht die Compliance einzelner Hersteller — prüfe die aktuelle Dokumentation eines konkreten Geräts, statt anzunehmen, dass branchenweite Änderungen bereits umgesetzt sind, nur weil die Frist verstrichen ist.',
          "Sprachassistenten sind nur insoweit erfasst, als sie mit einem vernetzten Produkt oder verbundenen Dienst interagieren, etwa wenn du ein Gerät per Sprache steuerst (Artikel 1 Absatz 4).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: 'Was sich am 12. September 2026 geändert hat',
        content:
          "**Vernetzte Produkte, die nach dem 12. September 2026 in der EU in Verkehr gebracht werden, müssen so konzipiert sein, dass ihre Daten für den Nutzer standardmäßig zugänglich sind: einfach, sicher, kostenlos, strukturiert und maschinenlesbar sowie, soweit relevant und technisch machbar, direkt (Artikel 3 Absatz 1).**",
        items: [
          'Diese Designpflicht gilt nur für Produkte und verbundene Dienste, die nach diesem Datum in Verkehr gebracht werden; bereits verkaufte Geräte fallen unter die Zugangsrechte auf Anfrage, die seit dem 12. September 2025 gelten.',
          'Verkäufer müssen dich außerdem vor dem Kauf informieren, welche Daten das Produkt erzeugt und wie du darauf zugreifen kannst (Artikel 3 Absätze 2–3).',
          'Home Assistant: Der Data Act verpflichtet keinen Hersteller, eine lokale API oder eine Home-Assistant-Integration bereitzustellen. Er gibt dir ein Recht auf die Daten und darauf, sie an einen Dritten deiner Wahl weitergeben zu lassen. Ob eine Marke einen brauchbaren Export anbietet, hängt vom Gerät ab — prüfe die Dokumentation. Lokal-first-Setups auf offenen lokalen Protokollen sind von diesem Recht nicht abhängig.',
          "Die im Digital Omnibus vorgeschlagenen Änderungen am Data Act sind kein geltendes Recht: Mit Stand 19. Dezember 2026 weist die [Verfahrensakte](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD)) des Europäischen Parlaments noch eine ausstehende Ausschussentscheidung aus.",
        ],
      },
      limits: {
        id: 'limits',
        title: "Was das Recht nicht abdeckt",
        content:
          "**Der Data Act liefert dir nicht alles, was ein Gerät oder sein Hersteller weiß: Er erfasst Daten, die der Dateninhaber ohne unverhältnismäßigen Aufwand bekommen kann, mit mehreren Ausnahmen.**",
        items: [
          "Kleinst- und Kleinunternehmen: Die Pflichten aus Kapitel II gelten für deren Produkte grundsätzlich nicht, außer bei Verflechtung mit größeren Firmen oder bei Auftragsfertigung. Für manche mittlere Unternehmen gilt eine Schonfrist von einem Jahr (Artikel 7 Absatz 1).",
          "Abgeleitete Daten, etwa Erkenntnisse aus proprietären Algorithmen, fallen nicht darunter (Erwägungsgrund 15).",
          "Inhalte wie Video, Audio oder Filme, die du aufnimmst, abspielst oder überträgst, sind grundsätzlich nicht erfasst (Erwägungsgrund 16).",
          "Vertraglich kann der Zugang oder die Weitergabe eingeschränkt werden, wenn sonst gesetzliche Sicherheitsanforderungen untergraben würden und schwere Folgen für Gesundheit oder Sicherheit von Menschen drohen (Artikel 4 Absatz 2), und Dateninhaber können Geschäftsgeheimnisse schützen, in Ausnahmefällen durch Ablehnung bestimmter Daten (Artikel 4 Absätze 6–8).",
          "Du darfst die Daten nicht nutzen, um ein konkurrierendes Gerät zu entwickeln (Artikel 4 Absatz 10), und Torwächter nach dem Digital Markets Act dürfen sie nicht erhalten (Artikel 5 Absatz 3).",
          "Personenbezogene Daten anderer, etwa von Gästen, werden nur mit gültiger Rechtsgrundlage nach DSGVO weitergegeben (Artikel 4 Absatz 12 und Artikel 5 Absatz 7).",
          "Die Nutzerrechte knüpfen an vernetzte Produkte an, die in der EU in Verkehr gebracht wurden, und an Nutzer in der EU; bei Datenempfängern erfasst die Verordnung solche in der EU (Artikel 1 Absatz 3). Nach Angaben der [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html) gilt ein außerhalb der EU gekauftes und später eingeführtes Gerät nicht als in der EU in Verkehr gebracht.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "So forderst du deine Daten an",
        content:
          "**Beginne in der App, auf der Website oder in den Datenschutzeinstellungen des Herstellers; kommst du dort nicht an die Daten, stelle beim Dateninhaber einen Antrag, soweit möglich elektronisch (Artikel 4 Absatz 1).**",
        items: [
          "Anfragen darfst du als Eigentümer, Mieter oder Leasingnehmer, auch als Zweitbesitzer (Artikel 2 Nummer 12). Der Dateninhaber darf nicht mehr Angaben verlangen als zur Prüfung nötig (Artikel 4 Absatz 5).",
          "Nenne das Gerät, die gewünschten Daten und, falls sie an jemand anderen gehen sollen, den Dritten (das Recht auf Weitergabe steht in Artikel 5 Absatz 1). Zugang und Weitergabe sind für dich kostenlos.",
          "Frage vor dem Kauf, welche Daten das Produkt erzeugt, wo sie gespeichert werden und wie du sie bekommst; Verkäufer und Diensteanbieter müssen dich informieren (Artikel 3 Absätze 2–3).",
          "Wird ein Antrag abgelehnt oder ignoriert, kannst du dich bei der zuständigen Behörde beschweren (Artikel 37 und 38), bei bestimmten Streitfällen eine zugelassene Streitbeilegungsstelle nutzen (Artikel 10) oder klagen. In Deutschland ist seit dem 30. Mai 2026 die [Bundesnetzagentur](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260530_DA.html) zuständig.",
          "Ein Dritter, der deine Daten erhält, darf sie nur zu den mit dir vereinbarten Zwecken und Bedingungen nutzen und muss sie löschen, sobald sie dafür nicht mehr nötig sind, außer du vereinbarst für nicht personenbezogene Daten etwas anderes (Artikel 6 Absatz 1). Der Dateninhaber darf ohne Weiteres verfügbare nicht personenbezogene Daten nur auf Grundlage eines Vertrags mit dir nutzen (Artikel 4 Absatz 13).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'Was vor dem Verlassen darauf zu prüfen ist',
        content:
          '**Dieser Artikel ist eine allgemeine Orientierung zur Relevanz des Data Act für Smart Homes — für eine konkrete Compliance-Frage oder rechtliche Einschätzung prüfe die aktuelle offizielle Anleitung der EU, statt dich allein auf diese Zusammenfassung zu verlassen.**',
        items: [
          "Die Hauptpflichten gelten seit dem 12. September 2025 (laut den Data-Act-Seiten der Europäischen Kommission). Ein verwandter Schritt steht noch an: Ab dem 12. Januar 2027 dürfen Anbieter von Cloud- und anderen Datenverarbeitungsdiensten keine Wechselentgelte mehr verlangen (Artikel 29).",
          'Smart-Home-Geräte werden von der eigenen Anleitung der Europäischen Kommission ausdrücklich als erfasste Kategorie „vernetztes Produkt" genannt, neben vernetzten Autos, Gesundheitsüberwachungsgeräten und Industrieausrüstung — prüfe die eigene Dokumentation eines konkreten Geräts dazu, wie sein Hersteller die Pflicht umgesetzt hat, da die Anleitung der Kommission den Anwendungsbereich bestätigt, nicht die Compliance pro Gerät.',
          'Wenn du Hersteller bist oder ein Unternehmen betreibst, das Smart-Home-Daten verarbeitet, ist dieser Artikel kein Ersatz für qualifizierte, auf deine Situation zugeschnittene Rechtsberatung.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist der EU Data Act dasselbe wie die DSGVO?', a: 'Nein — die DSGVO regelt die Verarbeitung personenbezogener Daten; der Data Act regelt Datenzugang und -portabilität für vernetzte Geräte. Es sind separate Verordnungen, die unterschiedliche Fragen behandeln.' },
          { q: 'Gilt der Data Act außerhalb der EU?', a: "Er kann auch Unternehmen außerhalb der EU treffen: Erfasst sind Hersteller vernetzter Produkte, die in der EU in Verkehr gebracht werden, und Anbieter verbundener Dienste, egal wo sie niedergelassen sind (Artikel 1 Absatz 3). Die Nutzerrechte gelten für Nutzer in der EU. Ein Anbieter aus den USA, Japan oder Korea, der vernetzte Geräte in der EU verkauft, fällt also darunter, vorbehaltlich der Ausnahme für kleine Unternehmen." },
          { q: "Kann ich meinen Thermostat-Hersteller zwingen, meine Daten mit einem Wettbewerber zu teilen?", a: "Grundsätzlich ja. Seit dem 12. September 2025 kannst du verlangen, dass der Dateninhaber ohne Weiteres verfügbare Gerätedaten an einen Dritten deiner Wahl weitergibt, auch an einen konkurrierenden Energiedienst (Artikel 5). Der Dritte darf damit kein Konkurrenzgerät entwickeln, Torwächter nach dem Digital Markets Act dürfen die Daten nicht erhalten, und Grenzen wegen Geschäftsgeheimnissen oder Sicherheit sind möglich. Das Recht betrifft Daten, nicht die Steuerung des Thermostats; prüfe also, was dein Hersteller tatsächlich anbietet." },
          { q: 'Muss sich ein lokal-first Smart Home um den Data Act sorgen?', a: 'Weniger direkt — wenn dein Setup Daten bereits über Home Assistant lokal hält statt über einen Cloud-Dienst des Herstellers, zählen Portabilitätsrechte weniger, da es von vornherein kein Cloud-Silo gibt, aus dem Daten extrahiert werden müssten.' },
          { q: 'Wo finde ich den aktuellen offiziellen Text des Data Act?', a: 'Prüfe direkt die offiziellen Gesetzgebungsveröffentlichungen der Europäischen Union — dieser Artikel ist eine allgemeine Orientierung, kein rechtlicher Nachweis.' },
          { q: 'Betrifft das den bereits auf dieser Website vorhandenen DSGVO-Leitfaden für private Smart Homes?', a: 'Nein — jener Leitfaden behandelt speziell DSGVO-Compliance (Verarbeitung personenbezogener Daten). Dieser Artikel behandelt eine separate, neuere Verordnung zur Datenportabilität.' },
          { q: 'Funktioniert der EU Data Act mit Home Assistant?', a: 'Der Data Act erwähnt Home Assistant nicht und verpflichtet keinen Hersteller, es zu unterstützen. Er gibt dir ein Recht auf die Daten deines Geräts und darauf, sie an einen Dritten deiner Wahl weitergeben zu lassen; ob diese Daten in einer von Home Assistant nutzbaren Form ankommen, hängt von der Umsetzung des Herstellers ab — prüfe die Gerätedokumentation.' },
          { q: "Was hat sich am 12. September 2026 geändert?", a: "Vernetzte Produkte, die nach diesem Datum in der EU in Verkehr gebracht werden, müssen so konzipiert sein, dass Nutzer die erzeugten Daten standardmäßig abrufen können, soweit relevant und technisch machbar auch direkt (Artikel 3 Absatz 1). Für früher verkaufte Produkte gelten die Zugangsrechte auf Anfrage seit dem 12. September 2025." },
          { q: "Gilt der Data Act auch für vernetzte Küchengeräte?", a: "In der Regel ja, wenn sie vernetzte Produkte sind: Die Verordnung nennt Haushaltsgeräte und Konsumgüter (Erwägungsgrund 14), und ein Kühlschrank, eine Waschmaschine oder eine Kaffeemaschine, die Nutzungsdaten erfasst und übermitteln kann, kann darunterfallen. Produkte von Kleinst- und Kleinunternehmen sind grundsätzlich ausgenommen, und abgeleitete Daten sowie Inhalte gehören nicht zum Recht." },
        ],
      },
      sources: {
        id: 'sources',
        title: "Quellen",
        items: [
          "[Verordnung (EU) 2023/2854 (Data Act), amtlicher Text](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[Europäische Kommission: Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[Europäisches Parlament: Verfahrensakte 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
          "[Bundesnetzagentur: zuständige Behörde für den Data Act](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260530_DA.html)",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Ein DSGVO-freundliches privates Smart Home aufbauen (EU)](/de/smart-home/private-smart-home-gdpr) — die verwandte, aber getrennte Regulierung personenbezogener Daten',
          '[Datenschutzrisiken im Smart Home](/de/smart-home/smart-home-privacy-risks) — der breitere Datenschutzkontext',
          '[Warum ein lokales Smart Home die Cloud schlägt](/de/smart-home/why-local-smart-home-beats-cloud) — die lokal-first-Alternative zur Cloud-Datenabhängigkeit',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Der EU Data Act und dein Smart Home (2026)',
      description: "Was der EU Data Act Smart-Home-Nutzern gibt: Zugang zu Gerätedaten, Weitergabe an Dritte, Grenzen und Antrag.",
      url: 'https://www.promptquorum.com/de/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'EU Data Act' }, { '@type': 'Thing', name: 'Datenportabilität' }, { '@type': 'Thing', name: 'Smart-Home-Regulierung' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-fr.webp',
    title: "Le règlement européen sur les données (Data Act) et votre maison connectée (2026)",
    seoTitle: "Data Act UE et maison connectée : vos droits (2026)",
    intro:
      "Le règlement européen sur les données (Data Act, règlement (UE) 2023/2854) donne aux utilisateurs d'appareils connectés, au chapitre II, des droits d'accès et de partage des données que ces appareils génèrent, à côté des règles du RGPD sur les données personnelles. Ses principales obligations s'appliquent depuis le 12 septembre 2025, et la Commission européenne cite les appareils de maison connectée comme exemples de produits connectés. Cet article explique ce que vous pouvez demander, ce qui est exclu et en quoi le Data Act diffère du RGPD.",
    metaDescription:
      "Data Act et maison connectée : accéder aux données de vos appareils, les partage avec un tiers, limites, demande et réclamation auprès de l'autorité.",
    twitterDescription:
      "Le Data Act de l'UE et les appareils de maison connectée : droits de portabilité des données, et en quoi cela diffère des règles du RGPD sur les données personnelles.",
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    audience: "Propriétaires et acheteurs de maison connectée basés dans l'UE souhaitant comprendre la nouvelle réglementation sur les données des appareils",
    primaryTerm: 'eu data act maison connectee',
    targetKeywords: [
      'eu data act maison connectee',
      'data act appareils connectes',
      'eu data act vs rgpd',
      'portabilite donnees maison connectee eu',
      'droits donnees appareil connecte eu',
    ],
    leadAnswerBlock:
      "**Le Data Act permet d'accéder aux données de vos appareils connectés et de les faire transmettre à un tiers choisi.** Ce droit s'applique depuis le 12 septembre 2025, sauf en principe pour les petits fabricants.",
    quickAnswerTop: {
      fr: {
        question: 'Que signifie le Data Act de l\'UE pour mes appareils de maison connectée ?',
        answer:
          "Depuis le 12 septembre 2025, le Data Act permet aux utilisateurs d'appareils connectés d'accéder aux données que ces appareils génèrent et de les faire transmettre à un tiers de leur choix, par exemple un service concurrent de gestion de l'énergie plutôt que le seul service du fabricant. Le droit porte sur les données facilement disponibles pour le détenteur et connaît des limites : les produits des micro et petites entreprises sont en principe exemptés, et les données déduites comme les contenus en sont exclus. C'est distinct du RGPD, qui régit le traitement des données personnelles. La Commission européenne cite les appareils de maison connectée comme exemples de produits connectés.",
        bullets: [
          "Data Act = droits d'accès/portabilité des données pour les données des appareils connectés",
          "RGPD = réglementation distincte régissant le traitement des données personnelles — les deux traitent de questions différentes",
          "En vigueur depuis le 12 septembre 2025 ; la Commission cite la maison connectée parmi les produits connectés (petits fabricants en principe exemptés)",
          "Pertinent principalement si vous souhaitez déplacer des données entre services (par ex. surveillance énergétique) plutôt que de rester avec l'application d'un seul fabricant",
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Data Act contre RGPD', anchor: 'data-act-vs-gdpr' },
      { label: 'Ce que cela pourrait signifier pour les données de la maison connectée', anchor: 'what-it-means' },
      { label: 'Ce qui a changé le 12 septembre 2026', anchor: 'products-sept-2026' },
      { label: "Ce qui n'est pas couvert", anchor: 'limits' },
      { label: "Demander vos données", anchor: 'how-to-ask' },
      { label: 'Ce qu\'il faut vérifier avant de s\'y fier', anchor: 'what-to-check' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: "Sources", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Le Data Act de l'UE crée des droits d'accès et de portabilité pour les données des appareils connectés, distincts des règles du RGPD sur le traitement des données personnelles." },
      { type: 'plain-terms', content: "Le RGPD protège vos informations personnelles et régit la façon dont les entreprises les utilisent. Le Data Act est une règle européenne différente et plus récente qui détermine si vous pouvez récupérer les données que produisent vos appareils connectés et les transmettre à une entreprise ou une application différente, au lieu d'être limité au seul service propre du fabricant." },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Résumé',
        isTldr: true,
        items: [
          'Depuis le 12 septembre 2026, les produits connectés nouvellement commercialisés doivent rendre leurs données accessibles aux utilisateurs par défaut (article 3, paragraphe 1) ; les appareils antérieurs relèvent du droit d\'accès sur demande applicable depuis le 12 septembre 2025',
          "Le Data Act de l'UE traite de l'accès aux données et de leur portabilité pour les appareils connectés — une question différente des règles du RGPD sur le traitement des données personnelles",
          "Il vise à vous permettre de diriger les données générées par votre appareil vers un service tiers, pas seulement vers l'application propre du fabricant",
          "Les principales obligations s'appliquent depuis le 12 septembre 2025 ; la Commission européenne cite les appareils de maison connectée comme exemples de « produits connectés », aux côtés des voitures connectées et des moniteurs de santé",
          "Le droit a des limites : micro et petites entreprises en principe exemptées ; secrets d'affaires, sécurité, données déduites et contenus peuvent restreindre ce que vous obtenez",
          "Cet article est une orientation générale, pas un conseil juridique — pour une question de conformité spécifique, consultez les ressources officielles de l'UE sur le Data Act ou un conseiller qualifié",
          'Voir le guide axé sur le RGPD pour la maison connectée déjà présent sur ce site pour les questions de traitement des données personnelles',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'Data Act contre RGPD',
        content:
          "**Le RGPD régit la façon dont les données personnelles sont traitées, stockées et protégées ; le Data Act régit l'accès et la portabilité des données qu'un appareil connecté génère — les deux réglementations traitent de questions apparentées mais distinctes.**",
        items: [
          'Question RGPD : mes données personnelles (nom, enregistrements vocaux, images de caméra) sont-elles traitées légalement, et puis-je y accéder/les supprimer ?',
          "Question Data Act : puis-je récupérer les données brutes que mon appareil génère (par ex. les journaux d'utilisation d'un thermostat) et les diriger vers un service différent, pas seulement l'application propre du fabricant ?",
          "Un appareil peut être totalement conforme au RGPD tout en limitant encore la portabilité des données selon les anciennes règles que le Data Act est censé traiter — les deux obligations s'ajoutent, elles ne se substituent pas l'une à l'autre.",
          "Lorsque vous êtes aussi la personne concernée, le Data Act complète vos droits d'accès et de portabilité du RGPD (articles 15 et 20) ; en cas de conflit, le droit de la protection des données prévaut (article 1, paragraphe 5).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'Ce que cela pourrait signifier pour les données de la maison connectée',
        content:
          "**Pour un propriétaire de maison connectée axé sur le local, la pertinence pratique concerne principalement les appareils qui dépendent encore d'un service cloud du fabricant — les droits de portabilité de type Data Act pourraient faciliter la redirection de ces données localement ou vers un service tiers à la place.**",
        items: [
          "Si vous utilisez déjà une configuration axée sur le local (Home Assistant, stockage local, aucune dépendance au cloud), vous constaterez peut-être un bénéfice moins direct puisque vos données restent déjà locales plutôt que d'avoir besoin d'un droit de portabilité pour les extraire d'un fabricant.",
          "Le cas le plus pertinent concerne les appareils hybrides qui rapportent encore certaines données à un service cloud du fabricant même dans une configuration majoritairement locale — les droits de portabilité concernent spécifiquement ces données.",
          "L'obligation est légalement en vigueur depuis le 12 septembre 2025, mais cet article ne suit pas la conformité fabricant par fabricant — vérifiez la documentation actuelle d'un appareil spécifique plutôt que de supposer que des changements généralisés à l'échelle de l'industrie ont déjà été déployés simplement parce que l'échéance est passée.",
          "Les assistants vocaux ne sont visés que dans la mesure où ils interagissent avec un produit connecté ou un service connexe, par exemple quand vous commandez un appareil à la voix (article 1er, paragraphe 4).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: 'Ce qui a changé le 12 septembre 2026',
        content:
          "**Les produits connectés mis sur le marché de l'UE après le 12 septembre 2026 doivent être conçus pour que leurs données soient accessibles à l'utilisateur par défaut : de manière simple, sécurisée, gratuite, structurée, lisible par machine et, lorsque c'est pertinent et techniquement réalisable, directement (article 3, paragraphe 1).**",
        items: [
          'Cette obligation de conception ne vaut que pour les produits et services connexes mis sur le marché après cette date ; les appareils déjà vendus relèvent des droits d\'accès sur demande applicables depuis le 12 septembre 2025.',
          'Les vendeurs doivent aussi vous indiquer avant l\'achat quelles données le produit génère et comment y accéder (article 3, paragraphes 2 et 3).',
          'Home Assistant : le Data Act n\'oblige aucun fabricant à fournir une API locale ou une intégration Home Assistant. Il vous donne un droit sur les données et celui de les faire transmettre à un tiers de votre choix. La disponibilité d\'un export exploitable dépend de l\'appareil — consultez sa documentation. Les installations local-first reposant sur des protocoles locaux ouverts ne dépendent pas de ce droit.',
          "Les modifications du Data Act proposées dans le Digital Omnibus ne sont pas du droit en vigueur : au 19 décembre 2026, le [dossier de procédure](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD)) du Parlement européen indique toujours une décision en commission en attente.",
        ],
      },
      limits: {
        id: 'limits',
        title: "Ce que ce droit ne couvre pas",
        content:
          "**Le Data Act ne vous remet pas tout ce qu'un appareil ou son fabricant sait : il vise les données que le détenteur peut obtenir sans effort disproportionné, avec plusieurs exceptions.**",
        items: [
          "Micro et petites entreprises : les obligations du chapitre II ne s'appliquent en principe pas à leurs produits, sauf lien avec des entreprises plus grandes ou fabrication en sous-traitance. Certaines entreprises moyennes bénéficient d'un délai d'un an (article 7, paragraphe 1).",
          "Les données déduites ou dérivées, par exemple les analyses issues d'algorithmes propriétaires, sont hors champ (considérant 15).",
          "Les contenus (vidéo, audio, films) que vous enregistrez, lisez ou transmettez ne sont en principe pas couverts (considérant 16).",
          "Un contrat peut limiter l'accès ou le partage s'ils risquent de compromettre des exigences légales de sécurité, avec des effets graves sur la santé ou la sécurité des personnes (article 4, paragraphe 2), et le détenteur peut protéger ses secrets d'affaires, en refusant exceptionnellement certaines données (article 4, paragraphes 6 à 8).",
          "Vous ne pouvez pas utiliser les données pour créer un appareil concurrent (article 4, paragraphe 10), et les contrôleurs d'accès au titre du Digital Markets Act ne peuvent pas les recevoir (article 5, paragraphe 3).",
          "Les données personnelles d'autres personnes, par exemple vos invités, ne sont partagées qu'avec une base légale RGPD valable (article 4, paragraphe 12, et article 5, paragraphe 7).",
          "Les droits des utilisateurs concernent les produits connectés mis sur le marché de l'UE et les utilisateurs établis dans l'UE ; pour les destinataires des données, le règlement vise ceux situés dans l'UE (article 1er, paragraphe 3). Selon la [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html) allemande (en allemand), un appareil acheté hors de l'UE puis importé n'est pas considéré comme mis sur le marché de l'UE.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "Comment demander vos données",
        content:
          "**Commencez par l'application, le site ou les réglages de confidentialité du fabricant ; si les données n'y sont pas, adressez une demande au détenteur, par voie électronique lorsque c'est possible (article 4, paragraphe 1).**",
        items: [
          "Vous pouvez demander si vous possédez, louez ou prenez en leasing l'appareil, y compris d'occasion (article 2, point 12). Le détenteur ne peut exiger plus d'informations que nécessaire pour le vérifier (article 4, paragraphe 5).",
          "Indiquez l'appareil, les données voulues et, s'il faut les transmettre, le tiers destinataire (le droit au partage figure à l'article 5, paragraphe 1). L'accès et le partage sont gratuits pour vous.",
          "Avant d'acheter, demandez quelles données le produit génère, où elles sont stockées et comment les obtenir : vendeurs et prestataires doivent vous l'indiquer (article 3, paragraphes 2 et 3).",
          "En cas de refus ou de silence, vous pouvez saisir l'autorité compétente de votre pays (articles 37 et 38), pour certains litiges, un organisme certifié (article 10) ou un tribunal.",
          "Le tiers qui reçoit vos données ne peut les utiliser qu'aux fins et aux conditions convenues avec vous et doit les effacer dès qu'elles ne sont plus nécessaires, sauf accord contraire pour les données non personnelles (article 6, paragraphe 1). Le détenteur ne peut utiliser les données non personnelles facilement accessibles que sur la base d'un contrat avec vous (article 4, paragraphe 13).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: "Ce qu'il faut vérifier avant de s'y fier",
        content:
          "**Cet article est une orientation générale sur la pertinence du Data Act pour les maisons connectées — pour une question de conformité spécifique ou une détermination juridique, vérifiez les directives officielles actuelles de l'UE plutôt que de vous fier uniquement à ce résumé.**",
        items: [
          "Les principales obligations s'appliquent depuis le 12 septembre 2025 (selon les pages Data Act de la Commission européenne). Une étape connexe reste à venir : à partir du 12 janvier 2027, les fournisseurs de services cloud et de traitement de données ne pourront plus facturer de frais de changement (article 29).",
          "Les appareils de maison connectée sont explicitement nommés comme une catégorie de « produit connecté » entrant dans le champ d'application par les propres directives de la Commission européenne, aux côtés des voitures connectées, des appareils de surveillance de la santé et des équipements industriels — vérifiez la propre documentation d'un appareil spécifique pour savoir comment son fabricant a mis en œuvre l'obligation, car les directives de la Commission confirment le champ d'application, pas la conformité par appareil.",
          "Si vous êtes fabricant ou dirigez une entreprise gérant des données de maison connectée, cet article ne remplace pas un conseil juridique qualifié spécifique à votre situation.",
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: "Le Data Act de l'UE est-il la même chose que le RGPD ?", a: "Non — le RGPD régit le traitement des données personnelles ; le Data Act régit l'accès et la portabilité des données pour les appareils connectés. Ce sont des réglementations distinctes traitant de questions différentes." },
          { q: "Le Data Act s'applique-t-il en dehors de l'UE ?", a: "Il peut s'appliquer à des entreprises hors UE : il vise les fabricants de produits connectés mis sur le marché de l'UE et les fournisseurs de services connexes, où qu'ils soient établis (article 1, paragraphe 3). Les droits des utilisateurs concernent les utilisateurs dans l'UE. Une entreprise américaine, japonaise ou coréenne qui vend des appareils connectés dans l'UE est donc concernée, sous réserve de l'exemption des petites entreprises." },
          { q: "Puis-je forcer le fabricant de mon thermostat connecté à partager mes données avec un concurrent ?", a: "En principe oui. Depuis le 12 septembre 2025, vous pouvez demander au détenteur de transmettre les données facilement disponibles de l'appareil à un tiers de votre choix, y compris un service d'énergie concurrent (article 5). Ce tiers ne peut pas s'en servir pour créer un appareil concurrent, les contrôleurs d'accès au titre du Digital Markets Act ne peuvent pas les recevoir, et des limites liées aux secrets d'affaires ou à la sécurité sont possibles. Le droit porte sur les données, pas sur le pilotage du thermostat : vérifiez ce que propose réellement votre fabricant." },
          { q: "Une maison connectée axée sur le local doit-elle se soucier du Data Act ?", a: "Moins directement — si votre configuration garde déjà les données locales via Home Assistant plutôt que via un service cloud du fabricant, les droits de portabilité comptent moins puisqu'il n'y a pas de silo cloud d'où extraire des données en premier lieu." },
          { q: 'Où puis-je trouver le texte officiel actuel du Data Act ?', a: "Vérifiez directement les publications législatives officielles de l'Union européenne — cet article est une orientation générale, pas une référence juridique." },
          { q: "Cela affecte-t-il le guide RGPD pour maison connectée privée déjà présent sur ce site ?", a: "Non — ce guide couvre spécifiquement la conformité RGPD (traitement des données personnelles). Cet article couvre une réglementation distincte et plus récente sur la portabilité des données." },
          { q: 'Le Data Act de l\'UE fonctionne-t-il avec Home Assistant ?', a: 'Le Data Act ne mentionne pas Home Assistant et n\'oblige aucun fabricant à le prendre en charge. Il vous donne un droit sur les données de votre appareil et celui de les faire partager avec un tiers de votre choix ; que ces données arrivent sous une forme exploitable par Home Assistant dépend de la mise en œuvre du fabricant — consultez la documentation de l\'appareil.' },
          { q: "Qu'est-ce qui a changé le 12 septembre 2026 ?", a: "Les produits connectés mis sur le marché de l'UE après cette date doivent être conçus pour que les utilisateurs accèdent par défaut aux données qu'ils génèrent, directement lorsque c'est pertinent et techniquement réalisable (article 3, paragraphe 1). Les produits vendus avant relèvent du droit d'accès sur demande applicable depuis le 12 septembre 2025." },
          { q: "Les appareils de cuisine connectés sont-ils concernés ?", a: "En général oui s'il s'agit de produits connectés : le règlement mentionne l'équipement de la maison et les biens de consommation (considérant 14), et un réfrigérateur, un lave-linge ou une machine à café qui collecte des données d'usage et peut les transmettre peut être concerné. Les produits des micro et petites entreprises sont en principe exemptés ; les données déduites et les contenus ne sont pas couverts." },
        ],
      },
      sources: {
        id: 'sources',
        title: "Sources",
        items: [
          "[Règlement (UE) 2023/2854 (Data Act), texte officiel](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[Commission européenne : Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[Parlement européen : dossier 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures connexes',
        items: [
          '[Construire une maison connectée privée conforme au RGPD (UE)](/fr/smart-home/private-smart-home-gdpr) — la réglementation sur les données personnelles apparentée mais distincte',
          '[Risques de confidentialité de la maison connectée](/fr/smart-home/smart-home-privacy-risks) — le contexte de confidentialité plus large',
          '[Pourquoi une maison connectée locale surpasse le cloud](/fr/smart-home/why-local-smart-home-beats-cloud) — l\'alternative locale à la dépendance aux données cloud',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: "Le règlement européen sur les données (Data Act) et votre maison connectée (2026)",
      description: "Ce que le Data Act apporte aux propriétaires de maison connectée : accès aux données, partage avec des tiers, limites et démarche.",
      url: 'https://www.promptquorum.com/fr/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: "Règlement européen sur les données" }, { '@type': 'Thing', name: 'Portabilité des données' }, { '@type': 'Thing', name: 'Réglementation de la maison connectée' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-ja.webp',
    title: 'EUデータ法とあなたのスマートホーム（2026年）',
    seoTitle: "EUデータ法とスマートホーム：利用者の権利（2026年）",
    intro:
      "EUデータ法（規則(EU) 2023/2854）は第II章で、接続機器の利用者に、機器が生成するデータへのアクセスと第三者への提供を求める権利を与えます。個人データに関するGDPRのルールと併存します。主な義務は2025年9月12日から適用されており、欧州委員会はスマートホーム機器をコネクテッド製品の例に挙げています。この記事では、何を請求できるのか、何が対象外か、GDPRとの違いを説明します。",
    metaDescription:
      "EUデータ法でスマート家電のデータを取得し第三者へ渡せます。対象外となる範囲、依頼の手順、苦情の申し立て先、日本のメーカーへの影響も解説します。",
    twitterDescription:
      'EUデータ法とスマートホーム機器：データ移植性の権利、そしてこれがGDPRの個人データルールとどう異なるか。',
    readTime: '読了時間6分',
    educationalLevel: 'Intermediate',
    audience: '新しい機器データ規制を理解したいEU在住のスマートホーム所有者・購入者',
    primaryTerm: 'eu データ法 スマートホーム',
    targetKeywords: [
      'eu データ法 スマートホーム',
      'データ法 接続機器',
      'eu データ法 vs gdpr',
      'スマートホーム データ移植性 eu',
      '接続機器 データ権利 eu',
    ],
    leadAnswerBlock:
      "**EUデータ法（第II章、第3〜5条）は、接続機器の利用者に、機器が生成するデータへアクセスし、選んだ第三者へ渡してもらう権利を与えます。個人データの扱いを定めるGDPRを補完するものです。** 主な義務は2025年9月12日から適用されています。欧州委員会はスマートホーム機器をコネクテッド製品の例に挙げています。零細・小規模企業の製品は原則として対象外です。",
    quickAnswerTop: {
      ja: {
        question: 'EUデータ法は私のスマートホーム機器にとって何を意味しますか？',
        answer:
          "2025年9月12日から、EUデータ法により、接続機器の利用者は機器が生成するデータにアクセスし、自分が選んだ第三者へ渡してもらえます。たとえばメーカー自身のサービスだけでなく、競合するエネルギー管理サービスに提供することもできます。対象はデータ保有者が容易に入手できるデータに限られ、零細・小規模企業の製品は原則対象外で、推定データやコンテンツは含まれません。個人データの処理を定めるGDPRとは別の制度です。欧州委員会はスマートホーム機器をコネクテッド製品の例に挙げています。",
        bullets: [
          'データ法＝接続機器データのアクセス/移植性の権利',
          'GDPR＝個人データ処理を規定する別の規制 — 両者は異なる問題を扱う',
          "2025年9月12日から適用。欧州委員会はスマートホーム機器を接続製品の例に挙げています（零細・小規模メーカーは原則対象外）",
          '主に、1つのメーカーのアプリにとどまるのではなく、サービス間でデータを移動したい場合（例：エネルギー監視）に関連する',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要約', anchor: 'tldr' },
      { label: 'データ法とGDPRの違い', anchor: 'data-act-vs-gdpr' },
      { label: 'スマートホームデータにとって何を意味しうるか', anchor: 'what-it-means' },
      { label: '2026年9月12日に何が変わったか', anchor: 'products-sept-2026' },
      { label: "対象外となるもの", anchor: 'limits' },
      { label: "データの請求方法", anchor: 'how-to-ask' },
      { label: '依拠する前に確認すべきこと', anchor: 'what-to-check' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: "出典", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'EUデータ法は、GDPRの個人データ処理ルールとは別に、接続機器データのアクセスおよび移植性の権利を創設します。' },
      { type: 'plain-terms', content: 'GDPRはあなたの個人情報を保護し、企業がそれをどう使うかを規定するものです。データ法は、あなたのスマート機器が生成するデータを取得して、メーカー自身のサービスだけに縛られるのではなく、別の企業やアプリに渡せるかどうかについての、新しい別のEU規則です。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        items: [
          '2026年9月12日以降、新たに販売されるコネクテッド製品は、データをデフォルトでユーザーがアクセスできるようにする必要があります(第3条第1項)。それ以前の機器は、2025年9月12日から適用されている請求ベースのアクセス権が対象です',
          'EUデータ法は接続機器のデータアクセス/移植性を扱います — GDPRの個人データ処理ルールとは異なる問題です',
          'メーカー自身のアプリだけでなく、機器が生成したデータを第三者サービスに送れるようにすることを目的としています',
          "主な義務は2025年9月12日から適用されています。欧州委員会は、コネクテッドカーや健康モニターと並んでスマートホーム機器を「接続製品」の例に挙げています",
          "権利には限界があります。零細・小規模企業は原則対象外で、営業秘密、安全上の制限、推定データ、コンテンツによって取得できる範囲が狭まることがあります",
          'この記事は一般的な概要であり法的助言ではありません — 具体的なコンプライアンスの質問については、EUの公式データ法リソースまたは資格のあるアドバイザーに相談してください',
          '個人データ処理に関する質問については、このサイトにあるGDPR重視のスマートホームガイドを参照してください',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'データ法とGDPRの違い',
        content:
          '**GDPRは個人データがどのように処理、保存、保護されるかを規定します。データ法は、接続機器が生成するデータへのアクセスと移植性を規定します — 両規制は関連しつつも異なる問題を扱っています。**',
        items: [
          'GDPRの問い：私の個人データ（氏名、音声録音、カメラ映像）は適法に処理されているか、それにアクセス／削除できるか？',
          'データ法の問い：私の機器が生成する生データ（例えばサーモスタットの使用ログ）を取得し、メーカー自身のアプリだけでなく別のサービスに送ることができるか？',
          '機器は完全にGDPR準拠でありながら、データ法が対処しようとしている旧来のルールの下でデータ移植性を制限している場合があります — 2つの義務は補完的なものであり、互いの代替ではありません。',
          "あなたがデータ主体でもある場合、データ法はGDPRのアクセス権とポータビリティ権（第15条・第20条）を補完します。両者が抵触する場合はデータ保護法が優先します（第1条第5項）。",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'スマートホームデータにとって何を意味しうるか',
        content:
          '**ローカルファーストのスマートホーム所有者にとって、実際的な関連性は主に、依然としてメーカーのクラウドサービスに依存している機器に関するものです — データ法方式の移植性の権利は、そのデータをローカルまたは第三者のサービスに代わりにリダイレクトしやすくする可能性があります。**',
        items: [
          'すでにローカルファーストの構成（Home Assistant、ローカルストレージ、クラウド依存なし）を運用している場合、データはすでにローカルに留まっているため、メーカーからそれを取り出すための移植性の権利が必要ないという点で、直接的な恩恵は少ないかもしれません。',
          'より関連性が高いのは、ほとんどローカルな構成であっても、依然として一部のデータをメーカーのクラウドサービスに報告するハイブリッド機器のケースです — 移植性の権利は特にそのデータに関するものです。',
          'この義務は2025年9月12日から法的に施行されていますが、この記事はメーカーごとのコンプライアンスを追跡していません — 期限が過ぎたからといって業界全体の変更がすでに展開されていると想定するのではなく、特定の機器の現在のドキュメントを確認してください。',
          "音声アシスタントは、コネクテッド製品や関連サービスとやり取りする範囲でのみ対象です。たとえば声で機器を操作する場合です(第1条第4項)。",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: '2026年9月12日に何が変わったか',
        content:
          "**2026年9月12日より後にEU市場に投入されるコネクテッド製品は、データがデフォルトで利用者に、容易・安全・無料で、構造化された機械可読形式により提供され、関連性があり技術的に可能な場合は直接アクセスできるよう設計する必要があります(第3条第1項)。**",
        items: [
          'この設計義務は、同日以降に市場に投入された製品および関連サービスにのみ適用されます。すでに販売された機器には、2025年9月12日から適用されている請求ベースのアクセス権が適用されます。',
          '販売者は購入前に、製品がどのようなデータを生成し、どのようにアクセスできるかを通知する必要があります(第3条第2項・第3項)。',
          'Home Assistant:Data Actは、メーカーにローカルAPIやHome Assistant連携の提供を義務付けるものではありません。データへの権利と、自分が選んだ第三者へデータを渡させる権利を与えるものです。使いやすいエクスポートが提供されるかは機器ごとに異なるため、ドキュメントを確認してください。オープンなローカルプロトコルに基づくローカルファーストの構成は、この権利に依存しません。',
          "Digital Omnibusで提案されたData Actの改正は現行法ではありません。2026年12月19日時点で、欧州議会の[手続きファイル](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))では委員会の決定がまだ出ていません。",
        ],
      },
      limits: {
        id: 'limits',
        title: "権利の対象外となるもの",
        content:
          "**データ法は、機器やメーカーが知るすべてを渡すものではありません。データ保有者が過度な労力なしに入手できるデータが対象で、いくつかの例外があります。**",
        items: [
          "零細・小規模企業：第II章の義務は、原則としてその製品には適用されません。大企業との資本関係がある場合や下請けで製造する場合は除きます。一部の中規模企業には1年の猶予があります(第7条第1項)。",
          "独自アルゴリズムによる分析結果などの推定・派生データは対象外です(前文15)。",
          "録画・再生・送信する映像、音声、映画などのコンテンツは原則として対象外です(前文16)。",
          "法定の安全要件を損ない、人の健康や安全に重大な悪影響が生じるおそれがある場合は、契約でアクセスや共有を制限できます(第4条第2項)。データ保有者は営業秘密を守るため、例外的に特定データを拒否できます(第4条第6項〜第8項)。",
          "取得したデータを競合機器の開発に使うことはできません(第4条第10項)。デジタル市場法の「ゲートキーパー」はこのデータを受け取れません(第5条第3項)。",
          "来客など他人の個人データは、GDPR上の適法な根拠がある場合のみ提供されます(第4条第12項、第5条第7項)。",
          "利用者の権利は、EU市場に投入されたコネクテッド製品と、EU域内の利用者が対象です。データの受領者については、EU域内の受領者が対象です(第1条第3項)。ドイツの[Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html)(ドイツ語)によると、EU域外で購入して後から持ち込んだ機器は、EU市場に投入されたものとは扱われません。",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "データを請求する方法",
        content:
          "**まずメーカーのアプリ、ウェブサイト、プライバシー設定を確認し、そこで取得できない場合はデータ保有者に請求します。可能な場合は電子的な方法で行えます(第4条第1項)。**",
        items: [
          "所有者、賃借人、リース利用者が請求できます。中古で入手した所有者も含まれます(第2条第12号)。データ保有者は、確認に必要な範囲を超える情報を求められません(第4条第5項)。",
          "対象の機器、欲しいデータ、他者に渡す場合はその第三者を伝えます(共有の権利は第5条第1項に定められています)。アクセスと共有は利用者には無料です。",
          "購入前に、製品がどんなデータを生成し、どこに保存され、どう取得するかを確認してください。販売者やサービス提供者には説明義務があります(第3条第2項・第3項)。",
          "請求が拒否または無視された場合は、居住国などの所管当局に苦情を申し立てる(第37条・第38条)、一定の紛争については認定された紛争解決機関を利用する(第10条)、裁判所に訴える方法があります。",
          "データを受け取る第三者は、利用者と合意した目的と条件の範囲でのみ使用でき、不要になれば削除しなければなりません。非個人データについては別の合意も可能です(第6条第1項)。データ保有者は、容易に入手できる非個人データを、利用者との契約に基づいてのみ使用できます(第4条第13項)。",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: '依拠する前に確認すべきこと',
        content:
          '**この記事は、データ法がスマートホームに与える関連性についての一般的な概要です — 具体的なコンプライアンスの質問や法的判断については、この要約だけに頼らず、EUの現行の公式ガイダンスを確認してください。**',
        items: [
          "主な義務は2025年9月12日から適用されています（欧州委員会のデータ法ページによる）。関連する予定が一つ残っています。2027年1月12日以降、クラウドなどのデータ処理サービス事業者は切り替え料金を請求できなくなります(第29条)。",
          'スマートホーム機器は、コネクテッドカー、健康監視機器、産業機器と並んで、欧州委員会自身のガイダンスによって明示的に対象範囲内の「接続製品」カテゴリーとして名指しされています — 委員会のガイダンスは対象範囲を確認するものであり、機器ごとのコンプライアンスを確認するものではないため、そのメーカーが義務をどのように実装したかについては、特定の機器自体のドキュメントを確認してください。',
          'あなたがメーカーであるか、スマートホームデータを扱うビジネスを運営している場合、この記事はあなたの状況に特化した資格のある法的助言の代わりにはなりません。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'EUデータ法はGDPRと同じものですか？', a: 'いいえ — GDPRは個人データ処理を規定し、データ法は接続機器のデータアクセスと移植性を規定します。それらは異なる問題を扱う別々の規制です。' },
          { q: 'データ法はEU域外にも適用されますか？', a: "EU域外の企業にも適用され得ます。EU市場に投入されるコネクテッド製品の製造者と関連サービス提供者は、所在地を問わず対象です(第1条第3項)。利用者の権利はEU内の利用者向けです。日本のメーカーがEUで接続機器を販売する場合も、小規模企業の例外に当たらなければ対象になります。" },
          { q: "スマートサーモスタットのメーカーに、競合他社へのデータ提供を求められますか？", a: "原則として可能です。2025年9月12日以降、データ保有者に対し、容易に入手できる機器データを自分が選んだ第三者へ渡すよう求められます(第5条)。競合するエネルギーサービスも含まれます。ただし第三者は競合機器の開発に使えず、デジタル市場法のゲートキーパーは受け取れません。営業秘密や安全上の制限があり得ます。権利の対象はデータであり、サーモスタットの操作権ではないため、メーカーが実際に提供する内容を確認してください。" },
          { q: 'ローカルファーストのスマートホームはデータ法を心配する必要がありますか？', a: 'より間接的です — あなたの構成がすでにメーカーのクラウドサービスではなくHome Assistant経由でデータをローカルに保持している場合、そもそもデータを取り出すべきクラウドサイロがないため、移植性の権利はあまり重要ではありません。' },
          { q: 'データ法の現行の公式テキストはどこで見つけられますか？', a: '欧州連合の公式立法出版物を直接確認してください — この記事は一般的な概要であり、法的な参照資料ではありません。' },
          { q: 'これはこのサイトにすでにある個人向けスマートホームGDPRガイドに影響しますか？', a: 'いいえ — そのガイドは特にGDPRコンプライアンス（個人データ処理）を扱っています。この記事はデータ移植性に関する別の、より新しい規制を扱っています。' },
          { q: 'EU Data ActはHome Assistantで使えますか?', a: 'Data ActはHome Assistantに言及しておらず、メーカーに対応を義務付けてもいません。機器のデータに対する権利と、自分が選んだ第三者とそのデータを共有させる権利を与えるものです。そのデータがHome Assistantで使える形で届くかはメーカーの実装次第なので、機器のドキュメントを確認してください。' },
          { q: "2026年9月12日に何が変わりましたか?", a: "同日より後にEU市場に投入されるコネクテッド製品は、利用者がデフォルトで生成データにアクセスでき、関連性があり技術的に可能な場合は直接アクセスできる設計が必要です(第3条第1項)。それ以前に販売された製品には、2025年9月12日からの請求ベースのアクセス権が適用されます。" },
          { q: "スマートキッチン家電も対象ですか？", a: "接続製品であれば通常は対象です。規則は家庭用機器や消費財を挙げています(前文14)。利用データを収集して送信できる冷蔵庫、洗濯機、コーヒーメーカーなどが該当し得ます。零細・小規模企業の製品は原則対象外で、推定データやコンテンツは含まれません。" },
        ],
      },
      sources: {
        id: 'sources',
        title: "出典",
        items: [
          "[規則(EU) 2023/2854（データ法）公式テキスト](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[欧州委員会：Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[欧州議会：手続き2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[GDPRに配慮したプライベートスマートホームの構築（EU）](/ja/smart-home/private-smart-home-gdpr) — 関連するが別個の個人データ規制',
          '[スマートホームのプライバシーリスク](/ja/smart-home/smart-home-privacy-risks) — より広いプライバシーの文脈',
          '[ローカルスマートホームがクラウドに勝る理由](/ja/smart-home/why-local-smart-home-beats-cloud) — クラウドデータ依存に対するローカルファーストの代替案',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'EUデータ法とあなたのスマートホーム（2026年）',
      description: "EUデータ法がスマートホーム利用者に与える権利：データへのアクセス、第三者への提供、限界、依頼方法。",
      url: 'https://www.promptquorum.com/ja/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'ja',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'EUデータ法' }, { '@type': 'Thing', name: 'データ移植性' }, { '@type': 'Thing', name: 'スマートホーム規制' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-zh.webp',
    title: '欧盟《数据法案》与你的智能家居（2026年）',
    seoTitle: "欧盟数据法案与智能家居：你的数据权利（2026年）",
    intro:
      "欧盟《数据法案》（(EU) 2023/2854号法规）第二章赋予联网设备用户访问设备生成数据并要求共享给第三方的权利，与GDPR关于个人数据的规则并行。其主要义务自2025年9月12日起适用，欧盟委员会将智能家居设备列为联网产品的示例。本文说明你可以要求什么、哪些不在范围内，以及它与GDPR的区别。",
    metaDescription:
      "欧盟《数据法案》让智能家居用户获取设备数据并交给第三方。本文说明哪些数据不在范围内、如何提出请求、向哪里投诉，以及它对本地优先智能家居方案的实际影响。",
    twitterDescription:
      '欧盟《数据法案》与智能家居设备：数据可携权，以及这与GDPR个人数据规则有何不同。',
    readTime: '阅读需6分钟',
    educationalLevel: 'Intermediate',
    audience: '希望了解新设备数据法规的欧盟智能家居用户和买家',
    primaryTerm: 'eu 数据法案 智能家居',
    targetKeywords: [
      'eu 数据法案 智能家居',
      '数据法案 联网设备',
      'eu 数据法案 vs gdpr',
      '智能家居数据可携性 eu',
      '联网设备数据权利 eu',
    ],
    leadAnswerBlock:
      "**欧盟《数据法案》（第二章，第3至5条）赋予联网设备用户访问设备生成数据、并要求提供给自己选择的第三方的权利。它是对规范个人数据处理的GDPR的补充。** 主要义务自2025年9月12日起适用；欧盟委员会将智能家居设备列为联网产品示例。微型和小型企业的产品原则上豁免。",
    quickAnswerTop: {
      zh: {
        question: '欧盟《数据法案》对我的智能家居设备意味着什么？',
        answer:
          "自2025年9月12日起，《数据法案》允许联网设备用户访问设备生成的数据，并要求将其交给自己选择的第三方，例如交给竞争性的能源管理服务，而不只是制造商自己的服务。该权利限于数据持有者可轻易获得的数据，并有例外：微型和小型企业的产品原则上豁免，推断数据和内容不在范围内。它与规范个人数据处理的GDPR不同。欧盟委员会将智能家居设备列为联网产品示例。",
        bullets: [
          '数据法案＝联网设备数据的访问/可携权',
          'GDPR＝规范个人数据处理的独立法规——二者处理的是不同的问题',
          "自2025年9月12日起生效；欧盟委员会将智能家居设备列为联网产品示例（小型制造商原则上豁免）",
          '主要与你希望在服务之间转移数据（例如能源监测）而非停留在单一制造商应用内的场景相关',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '数据法案与GDPR的区别', anchor: 'data-act-vs-gdpr' },
      { label: '这对智能家居数据可能意味着什么', anchor: 'what-it-means' },
      { label: '2026年9月12日起发生了什么变化', anchor: 'products-sept-2026' },
      { label: "不涵盖的内容", anchor: 'limits' },
      { label: "如何申请数据", anchor: 'how-to-ask' },
      { label: '依赖本文之前应核实的事项', anchor: 'what-to-check' },
      { label: '常见问题', anchor: 'faq' },
      { label: "来源", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '欧盟《数据法案》为联网设备数据创设了访问权和可携权，与GDPR关于个人数据处理的规则不同。' },
      { type: 'plain-terms', content: 'GDPR关乎保护你的个人信息以及企业如何使用它。数据法案是一项不同的、更新的欧盟规则，涉及你是否能够取出智能设备生成的数据，并将其交给另一家公司或应用，而不是只能依赖制造商自家的服务。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        items: [
          '自2026年9月12日起,新上市的联网产品必须默认让用户可以获取其数据(第3条第1款);此前的设备适用自2025年9月12日起生效的按请求获取权',
          '欧盟《数据法案》涉及联网设备的数据访问/可携性——这与GDPR关于个人数据处理的规则是不同的问题',
          '其目的是让你能够将设备生成的数据导向第三方服务，而不仅仅是制造商自家的应用',
          "主要义务自2025年9月12日起适用；欧盟委员会将智能家居设备与联网汽车、健康监测设备一起列为\"联网产品\"示例",
          "该权利有限制：微型和小型企业原则上豁免，商业秘密、安全要求、推断数据和内容可能缩小你能拿到的范围",
          '本文只是一般性介绍，不构成法律建议——如有具体合规问题，请咨询欧盟官方数据法案资源或合格顾问',
          '有关个人数据处理问题，请参见本站已有的以GDPR为重点的智能家居指南',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: '数据法案与GDPR的区别',
        content:
          '**GDPR规范个人数据如何被处理、存储和保护；数据法案规范联网设备生成数据的访问权和可携性——这两项法规处理的是相关但不同的问题。**',
        items: [
          'GDPR问题：我的个人数据（姓名、语音录音、摄像头画面）是否被合法处理，我能否访问/删除它？',
          '数据法案问题：我能否取出设备生成的原始数据（例如温控器的使用日志），并将其导向另一项服务，而不仅仅是制造商自家的应用？',
          '一台设备可以完全符合GDPR，同时仍然在数据法案旨在解决的旧规则下限制数据可携性——这两项义务是叠加的，而不是相互替代的。',
          "当你同时是数据主体时，《数据法案》补充GDPR的访问权和可携权（第15条和第20条）；两者冲突时，以数据保护法为准（第1条第5款）。",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: '这对智能家居数据可能意味着什么',
        content:
          '**对于本地优先的智能家居用户而言，实际相关性主要在于那些仍依赖制造商云服务的设备——数据法案式的可携权可能会让将这些数据改为导向本地或第三方服务变得更容易。**',
        items: [
          '如果你已经在运行本地优先的配置（Home Assistant、本地存储、不依赖云端），你可能看到的直接好处较少，因为你的数据已经保留在本地，而不需要可携权才能从制造商那里提取出来。',
          '更相关的情形是混合型设备，即使在大部分本地化的配置中，仍会向制造商云服务报告部分数据——可携权正是针对这部分数据。',
          '该义务自2025年9月12日起已具有法律效力，但本文并未逐一追踪各制造商的合规情况——请查阅具体设备的当前文档，而不要仅因截止日期已过就假定行业范围内的变化已经全面落地。',
          "语音助手仅在与联网产品或相关服务发生交互的范围内适用,例如用语音控制设备时(第1条第4款)。",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: '2026年9月12日起发生了什么变化',
        content:
          "**2026年9月12日之后投放欧盟市场的联网产品,必须设计为默认让用户便捷、安全、免费地获取数据,采用结构化、机器可读格式,并在相关且技术可行时可直接访问(第3条第1款)。**",
        items: [
          '该设计义务仅适用于该日期之后投放市场的产品和相关服务;已售出的设备适用自2025年9月12日起生效的按请求获取数据的权利。',
          '卖家还必须在购买前告知您产品会产生哪些数据以及如何获取(第3条第2款和第3款)。',
          'Home Assistant:《数据法案》并不强制制造商提供本地API或Home Assistant集成。它赋予您获取数据的权利,以及要求将数据交给您指定的第三方的权利。某个品牌是否提供可用的导出功能因设备而异,请查阅其文档。基于开放本地协议的本地优先方案并不依赖这项权利。',
          "Digital Omnibus 中提出的《数据法案》修订尚不是现行法律:截至2026年12月19日,欧洲议会的[程序档案](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))仍显示委员会决定待定。",
        ],
      },
      limits: {
        id: 'limits',
        title: "该权利不涵盖什么",
        content:
          "**《数据法案》并不会把设备或制造商掌握的一切交给你:它涵盖数据持有者无需付出不成比例的努力即可获得的数据,并设有若干例外。**",
        items: [
          "微型和小型企业:第二章的义务原则上不适用于其产品,但与较大企业有关联或以分包方式生产的除外。部分中型企业有一年宽限期(第7条第1款)。",
          "由专有算法得出的推断或衍生数据不在范围内(序言第15段)。",
          "你录制、播放或传输的视频、音频、影片等内容原则上不在范围内(序言第16段)。",
          "若访问或共享可能破坏法定安全要求,并对人身健康或安全造成严重不利影响,可以通过合同加以限制(第4条第2款);数据持有者还可保护商业秘密,在例外情况下拒绝提供特定数据(第4条第6至8款)。",
          "不得用这些数据开发竞争性设备(第4条第10款);《数字市场法案》下的\"守门人\"企业不得接收(第5条第3款)。",
          "其他人的个人数据(例如访客),仅在具备GDPR合法依据时才会提供(第4条第12款、第5条第7款)。",
          "用户权利针对投放到欧盟市场的联网产品以及欧盟境内的用户;就数据接收方而言,条例涵盖欧盟境内的接收方(第1条第3款)。据德国[联邦网络管理局](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html)(德语)说明,在欧盟以外购买、之后带入欧盟的设备不视为投放到欧盟市场。",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "如何申请你的数据",
        content:
          "**先查看制造商的应用、网站或隐私设置;若无法获取,向数据持有者提出请求,在可行时可以电子方式进行(第4条第1款)。**",
        items: [
          "设备所有者、承租人或租赁使用者均可提出,二手设备所有者也包括在内(第2条第12项)。数据持有者索要的信息不得超过核实所需(第4条第5款)。",
          "说明是哪台设备、需要哪些数据;如需交给他人,指明第三方(共享权利见第5条第1款)。访问和共享对你免费。",
          "购买前询问产品会产生哪些数据、存储在哪里、如何获取;销售方和服务提供方必须告知(第3条第2至3款)。",
          "若请求被拒绝或无人理会,可向所在欧盟国家的主管机关投诉(第37条、第38条),特定争议可提交经认证的争议解决机构(第10条),或向法院起诉。",
          "接收你数据的第三方只能按与你约定的目的和条件使用,并在该目的不再需要时删除;对非个人数据可另行约定(第6条第1款)。数据持有者只有依据与你的合同,才能使用易于获取的非个人数据(第4条第13款)。",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: '依赖本文之前应核实的事项',
        content:
          '**本文是关于数据法案与智能家居相关性的一般性介绍——如需具体合规问题或法律判断，请查阅欧盟当前的官方指导，而不要仅依赖本摘要。**',
        items: [
          "主要义务自2025年9月12日起适用（依据欧盟委员会的数据法案页面）。还有一项相关节点:自2027年1月12日起,云服务等数据处理服务商不得再收取转换费用(第29条)。",
          '智能家居设备被欧盟委员会自己的指导明确列为适用范围内的"联网产品"类别，与联网汽车、健康监测设备和工业设备并列——由于委员会的指导确认的是适用范围，而非逐设备的合规情况，请查阅具体设备自身的文档，了解其制造商如何落实该义务。',
          '如果你是制造商，或经营处理智能家居数据的企业，本文不能替代针对你具体情况的合格法律建议。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '欧盟《数据法案》和GDPR是一回事吗？', a: '不是——GDPR规范个人数据处理；数据法案规范联网设备的数据访问和可携性。它们是处理不同问题的独立法规。' },
          { q: '数据法案适用于欧盟以外吗？', a: "它可能适用于欧盟以外的企业:向欧盟市场投放联网产品的制造商和相关服务提供方,无论设立在何处都在范围内(第1条第3款)。用户权利面向欧盟境内的用户。中国、美国、日本或韩国企业在欧盟销售联网设备,除非属于小型企业豁免,也在范围内。" },
          { q: "我可以要求智能温控器制造商把数据交给竞争对手吗？", a: "原则上可以。自2025年9月12日起,你可以要求数据持有者将可轻易获得的设备数据交给你选择的第三方,包括竞争性能源服务(第5条)。第三方不得用其开发竞争性设备,《数字市场法案》下的守门人企业不得接收,并可能有商业秘密或安全限制。该权利针对的是数据,不是温控器的控制权,请确认制造商实际提供什么。" },
          { q: '本地优先的智能家居需要担心数据法案吗？', a: '影响较为间接——如果你的配置已经通过Home Assistant将数据保留在本地，而非通过制造商的云服务，那么可携权的重要性就会降低，因为一开始就没有需要从中提取数据的云端孤岛。' },
          { q: '我在哪里可以找到数据法案现行的官方文本？', a: '请直接查阅欧盟的官方立法出版物——本文只是一般性介绍，而非法律参考资料。' },
          { q: '这会影响本站已有的私人智能家居GDPR指南吗？', a: '不会——那份指南专门涵盖GDPR合规（个人数据处理）。本文涵盖的是另一项关于数据可携性的、更新的法规。' },
          { q: '欧盟《数据法案》能和Home Assistant配合使用吗?', a: '《数据法案》并未提及Home Assistant,也不要求任何制造商支持它。它赋予您获取设备数据的权利,以及要求将数据共享给您指定的第三方的权利;数据能否以Home Assistant可用的形式送达,取决于制造商的实现方式,请查阅设备文档。' },
          { q: "2026年9月12日起发生了什么变化?", a: "在该日期之后投放欧盟市场的联网产品,必须设计为让用户默认可获取所产生的数据,并在相关且技术可行时可直接访问(第3条第1款)。此前售出的产品适用自2025年9月12日起生效的按请求获取权。" },
          { q: "联网厨房电器是否适用？", a: "如果属于联网产品,通常适用:法规提及家居设备和消费品(序言第14段),能够收集使用数据并传输的冰箱、洗衣机或咖啡机可能在范围内。微型和小型企业的产品原则上豁免,推断数据和内容不在权利范围内。" },
        ],
      },
      sources: {
        id: 'sources',
        title: "来源",
        items: [
          "[(EU) 2023/2854号法规（数据法案）官方文本](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[欧盟委员会：Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[欧洲议会：程序 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[打造符合GDPR的私人智能家居（欧盟）](/zh/smart-home/private-smart-home-gdpr) — 相关但独立的个人数据法规',
          '[智能家居隐私风险](/zh/smart-home/smart-home-privacy-risks) — 更广泛的隐私背景',
          '[为什么本地智能家居胜过云端](/zh/smart-home/why-local-smart-home-beats-cloud) — 摆脱云端数据依赖的本地优先替代方案',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '欧盟《数据法案》与你的智能家居（2026年）',
      description: "《数据法案》赋予智能家居用户的权利：获取数据、共享给第三方、限制与申请方式。",
      url: 'https://www.promptquorum.com/zh/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'zh',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: '欧盟数据法案' }, { '@type': 'Thing', name: '数据可携性' }, { '@type': 'Thing', name: '智能家居法规' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-es.webp',
    title: 'La Ley de Datos de la UE y tu hogar inteligente (2026)',
    seoTitle: "Ley de Datos UE y hogar inteligente: tus derechos (2026)",
    intro:
      "La Ley de Datos de la UE (Reglamento (UE) 2023/2854) otorga en su Capítulo II a los usuarios de dispositivos conectados derechos de acceso y uso compartido de los datos que generan, junto a las reglas del RGPD sobre datos personales. Sus principales obligaciones se aplican desde el 12 de septiembre de 2025, y la Comisión Europea cita los dispositivos de hogar inteligente como ejemplos de productos conectados. Este artículo explica qué puedes pedir, qué queda fuera y en qué se diferencia del RGPD.",
    metaDescription:
      "Ley de Datos de la UE en tu hogar inteligente: accede a los datos de tus aparatos, compártelos con un tercero, límites, cómo pedirlos y cómo reclamar.",
    twitterDescription:
      'La Ley de Datos de la UE y los dispositivos de hogar inteligente: derechos de portabilidad de datos, y en qué se diferencia de las reglas del RGPD sobre datos personales.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Propietarios y compradores de hogar inteligente en la UE que quieren entender la nueva regulación de datos de dispositivos',
    primaryTerm: 'ley de datos ue hogar inteligente',
    targetKeywords: [
      'ley de datos ue hogar inteligente',
      'ley de datos dispositivos conectados',
      'ley de datos ue vs rgpd',
      'portabilidad de datos hogar inteligente ue',
      'derechos de datos dispositivo conectado ue',
    ],
    leadAnswerBlock:
      "**La Ley de Datos permite acceder a los datos de tus aparatos y enviarlos a un tercero que elijas.** Rige desde el 12 de septiembre de 2025; los fabricantes pequeños suelen quedar exentos.",
    quickAnswerTop: {
      es: {
        question: '¿Qué significa la Ley de Datos de la UE para mis dispositivos de hogar inteligente?',
        answer:
          "Desde el 12 de septiembre de 2025, la Ley de Datos permite a los usuarios de dispositivos conectados acceder a los datos que generan y pedir que se envíen a un tercero de su elección, por ejemplo un servicio de gestión energética competidor en lugar de solo el del fabricante. El derecho abarca datos fácilmente disponibles para el titular y tiene límites: los productos de microempresas y pequeñas empresas quedan en general exentos, y los datos inferidos y los contenidos quedan fuera. Es distinto del RGPD, que regula cómo se tratan los datos personales. La Comisión Europea cita los dispositivos de hogar inteligente como ejemplos de productos conectados.",
        bullets: [
          'Ley de Datos = derechos de acceso/portabilidad para datos de dispositivos conectados',
          'RGPD = reglamento separado que rige el procesamiento de datos personales — ambos abordan cuestiones diferentes',
          "En vigor desde el 12 de septiembre de 2025; la Comisión cita el hogar inteligente entre los productos conectados (los fabricantes pequeños quedan en general exentos)",
          'Relevante principalmente si quieres mover datos entre servicios (por ejemplo, monitoreo energético) en lugar de quedarte con la aplicación de un solo fabricante',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Ley de Datos vs RGPD', anchor: 'data-act-vs-gdpr' },
      { label: 'Qué podría significar esto para los datos del hogar inteligente', anchor: 'what-it-means' },
      { label: 'Qué cambió el 12 de septiembre de 2026', anchor: 'products-sept-2026' },
      { label: "Lo que no cubre", anchor: 'limits' },
      { label: "Cómo pedir tus datos", anchor: 'how-to-ask' },
      { label: 'Qué verificar antes de confiar en esto', anchor: 'what-to-check' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: "Fuentes", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'La Ley de Datos de la UE crea derechos de acceso y portabilidad de datos para dispositivos conectados, distintos de las reglas del RGPD sobre el procesamiento de datos personales.' },
      { type: 'plain-terms', content: 'El RGPD protege tu información personal y regula cómo la usan las empresas. La Ley de Datos es una regla de la UE diferente y más reciente sobre si puedes obtener los datos que producen tus dispositivos inteligentes y entregarlos a una empresa o aplicación diferente, en lugar de quedarte limitado solo al servicio propio del fabricante.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Desde el 12 de septiembre de 2026, los productos conectados recién comercializados deben hacer accesibles sus datos a los usuarios por defecto (artículo 3, apartado 1); los dispositivos anteriores dependen del derecho de acceso bajo petición vigente desde el 12 de septiembre de 2025',
          'La Ley de Datos de la UE aborda el acceso/portabilidad de datos para dispositivos conectados — una cuestión diferente de las reglas del RGPD sobre el procesamiento de datos personales',
          'Está dirigida a permitirte enviar los datos generados por tu dispositivo a un servicio de terceros, no solo a la aplicación propia del fabricante',
          "Las principales obligaciones se aplican desde el 12 de septiembre de 2025; la Comisión Europea cita los dispositivos de hogar inteligente como ejemplos de \"productos conectados\", junto con coches conectados y monitores de salud",
          "El derecho tiene límites: microempresas y pequeñas empresas quedan en general exentas, y los secretos comerciales, la seguridad, los datos inferidos y los contenidos pueden restringir lo que obtienes",
          'Este artículo es una orientación general, no un consejo legal — para una cuestión de cumplimiento específica, consulta los recursos oficiales de la Ley de Datos de la UE o a un asesor calificado',
          'Consulta la guía centrada en el RGPD para el hogar inteligente ya presente en este sitio para cuestiones de procesamiento de datos personales',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'Ley de Datos vs RGPD',
        content:
          '**El RGPD rige cómo se procesan, almacenan y protegen los datos personales; la Ley de Datos rige el acceso y la portabilidad de los datos que genera un dispositivo conectado — ambos reglamentos abordan cuestiones relacionadas pero distintas.**',
        items: [
          '¿Se procesan mis datos personales (nombre, grabaciones de voz, imágenes de cámara) legalmente, y puedo acceder a ellos/eliminarlos? — pregunta del RGPD.',
          '¿Puedo obtener los datos brutos que genera mi dispositivo (por ejemplo, los registros de uso de un termostato) y dirigirlos a un servicio diferente, no solo a la aplicación propia del fabricante? — pregunta de la Ley de Datos.',
          'Un dispositivo puede cumplir totalmente con el RGPD mientras aún limita la portabilidad de datos bajo las reglas más antiguas que la Ley de Datos pretende abordar — las dos obligaciones son aditivas, no sustitutas entre sí.',
          "Cuando además eres el interesado, la Ley de Datos se suma a tus derechos de acceso y portabilidad del RGPD (artículos 15 y 20); en caso de conflicto, prevalece la normativa de protección de datos (artículo 1, apartado 5).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'Qué podría significar esto para los datos del hogar inteligente',
        content:
          '**Para un propietario de hogar inteligente centrado en lo local, la relevancia práctica está principalmente en torno a dispositivos que aún dependen de un servicio en la nube del fabricante — los derechos de portabilidad al estilo de la Ley de Datos podrían facilitar redirigir esos datos localmente o a un servicio de terceros en su lugar.**',
        items: [
          'Si ya tienes una configuración centrada en lo local (Home Assistant, almacenamiento local, sin dependencia de la nube), podrías ver un beneficio menos directo ya que tus datos ya permanecen locales en lugar de necesitar un derecho de portabilidad para extraerlos de un fabricante.',
          'El caso más relevante son los dispositivos híbridos que aún reportan algunos datos a un servicio en la nube del fabricante incluso en una configuración mayormente local — los derechos de portabilidad tratan específicamente sobre esos datos.',
          'La obligación ha estado legalmente en vigor desde el 12 de septiembre de 2025, pero este artículo no rastrea el cumplimiento fabricante por fabricante — verifica la documentación actual de un dispositivo específico en lugar de asumir que ya se han implementado cambios amplios en toda la industria solo porque el plazo ha pasado.',
          "Los asistentes de voz solo están incluidos en la medida en que interactúan con un producto conectado o un servicio relacionado, por ejemplo cuando controlas un aparato con la voz (artículo 1, apartado 4).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: 'Qué cambió el 12 de septiembre de 2026',
        content:
          "**Los productos conectados introducidos en el mercado de la UE después del 12 de septiembre de 2026 deben diseñarse para que sus datos sean accesibles al usuario por defecto: de forma sencilla, segura, gratuita, estructurada, legible por máquina y, cuando sea pertinente y técnicamente viable, directa (artículo 3, apartado 1).**",
        items: [
          'Esta obligación de diseño solo se aplica a productos y servicios relacionados comercializados después de esa fecha; los dispositivos ya vendidos se rigen por los derechos de acceso bajo petición vigentes desde el 12 de septiembre de 2025.',
          'Los vendedores también deben informarte antes de la compra de qué datos genera el producto y cómo acceder a ellos (artículo 3, apartados 2 y 3).',
          'Home Assistant: la Data Act no obliga a ningún fabricante a ofrecer una API local ni una integración con Home Assistant. Te da derecho a los datos y a que se transmitan a un tercero de tu elección. Que una marca ofrezca una exportación utilizable depende del dispositivo: consulta su documentación. Las instalaciones local-first basadas en protocolos locales abiertos no dependen de este derecho.',
          "Los cambios a la Ley de Datos propuestos en el Digital Omnibus no son derecho vigente: a 19 de diciembre de 2026, el [expediente de procedimiento](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD)) del Parlamento Europeo sigue mostrando pendiente la decisión en comisión.",
        ],
      },
      limits: {
        id: 'limits',
        title: "Lo que el derecho no cubre",
        content:
          "**La Ley de Datos no te entrega todo lo que sabe un aparato o su fabricante: abarca los datos que el titular puede obtener sin un esfuerzo desproporcionado, con varias excepciones.**",
        items: [
          "Microempresas y pequeñas empresas: las obligaciones del Capítulo II en general no se aplican a sus productos, salvo vínculos con empresas mayores o fabricación subcontratada. Algunas medianas empresas tienen un año de margen (artículo 7, apartado 1).",
          "Los datos inferidos o derivados, como conclusiones de algoritmos propios, quedan fuera (considerando 15).",
          "Los contenidos como vídeo, audio o películas que grabas, reproduces o transmites en general no están cubiertos (considerando 16).",
          "Un contrato puede limitar el acceso o el envío si pueden menoscabar requisitos legales de seguridad y causar efectos graves en la salud o la seguridad de las personas (artículo 4, apartado 2), y el titular puede proteger secretos comerciales, en casos excepcionales negando datos concretos (artículo 4, apartados 6 a 8).",
          "No puedes usar los datos para desarrollar un aparato competidor (artículo 4, apartado 10), y los guardianes de acceso del Reglamento de Mercados Digitales no pueden recibirlos (artículo 5, apartado 3).",
          "Los datos personales de otras personas, como tus invitados, solo se comparten con una base jurídica válida del RGPD (artículo 4, apartado 12, y artículo 5, apartado 7).",
          "Los derechos de usuario se refieren a productos conectados introducidos en el mercado de la UE y a usuarios en la UE; en cuanto a los destinatarios de los datos, el Reglamento abarca a los que están en la UE (artículo 1, apartado 3). Según la [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html) alemana (en alemán), un aparato comprado fuera de la UE y traído después no cuenta como introducido en el mercado de la UE.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "Cómo pedir tus datos",
        content:
          "**Empieza por la app, la web o los ajustes de privacidad del fabricante; si allí no puedes obtener los datos, envía una solicitud al titular de los datos, por vía electrónica cuando sea posible (artículo 4, apartado 1).**",
        items: [
          "Puedes pedirlos si eres propietario, arrendatario o usas el aparato en leasing, también si es de segunda mano (artículo 2, punto 12). El titular no puede exigir más información de la necesaria para comprobarlo (artículo 4, apartado 5).",
          "Indica el aparato, los datos que quieres y, si deben ir a otra parte, el tercero (el derecho a compartir figura en el artículo 5, apartado 1). El acceso y el envío son gratuitos para ti.",
          "Antes de comprar, pregunta qué datos genera el producto, dónde se guardan y cómo obtenerlos; vendedores y proveedores de servicios deben informarte (artículo 3, apartados 2 y 3).",
          "Si deniegan o ignoran tu solicitud, puedes reclamar ante la autoridad competente de tu país (artículos 37 y 38), acudir, para ciertos litigios, a un órgano certificado (artículo 10) o a los tribunales.",
          "El tercero que recibe tus datos solo puede usarlos para los fines y en las condiciones acordados contigo, y debe borrarlos cuando ya no sean necesarios, salvo que acordéis otra cosa para datos no personales (artículo 6, apartado 1). El titular solo puede usar los datos no personales fácilmente disponibles en virtud de un contrato contigo (artículo 4, apartado 13).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'Qué verificar antes de confiar en esto',
        content:
          '**Este artículo es una orientación general sobre la relevancia de la Ley de Datos para los hogares inteligentes — para una cuestión de cumplimiento específica o una determinación legal, verifica la guía oficial actual de la UE en lugar de confiar únicamente en este resumen.**',
        items: [
          "Las principales obligaciones se aplican desde el 12 de septiembre de 2025 (según las páginas de la Ley de Datos de la Comisión Europea). Queda un paso relacionado: a partir del 12 de enero de 2027, los proveedores de servicios en la nube y de tratamiento de datos no podrán cobrar cargos por cambio de proveedor (artículo 29).",
          'Los dispositivos de hogar inteligente están explícitamente nombrados como una categoría de "producto conectado" dentro del alcance por la propia guía de la Comisión Europea, junto con coches conectados, dispositivos de monitoreo de salud y equipos industriales — verifica la propia documentación de un dispositivo específico para ver cómo su fabricante ha implementado la obligación, ya que la guía de la Comisión confirma el alcance, no el cumplimiento por dispositivo.',
          'Si eres fabricante o diriges un negocio que maneja datos de hogar inteligente, este artículo no sustituye un consejo legal calificado específico para tu situación.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Es la Ley de Datos de la UE lo mismo que el RGPD?', a: 'No — el RGPD rige el procesamiento de datos personales; la Ley de Datos rige el acceso y la portabilidad de datos para dispositivos conectados. Son reglamentos separados que abordan cuestiones diferentes.' },
          { q: '¿Se aplica la Ley de Datos fuera de la UE?', a: "Puede aplicarse a empresas de fuera de la UE: abarca a los fabricantes de productos conectados introducidos en el mercado de la UE y a los proveedores de servicios relacionados, estén donde estén (artículo 1, apartado 3). Los derechos son para usuarios de la UE. Una empresa de EE. UU., Japón o Corea que venda aparatos conectados en la UE está incluida, con la salvedad de la exención para pequeñas empresas." },
          { q: "¿Es legal que un tercero gestione mi termostato para ahorrarme dinero?", a: "La Ley de Datos no decide quién puede manejar tu termostato ni si vas a ahorrar; decide sobre el acceso a sus datos. Te permite pedir que los datos fácilmente disponibles de tu termostato se envíen a un tercero que elijas, como un servicio de ahorro energético (artículo 5). Que el tercero pueda manejarlo depende de lo que permita el fabricante y de tu contrato con el servicio. El tercero solo puede usar los datos para los fines acordados contigo (artículo 6), y el RGPD sigue aplicándose a los datos personales. Esto es orientación general, no asesoramiento jurídico." },
          { q: '¿Necesita un hogar inteligente centrado en lo local preocuparse por la Ley de Datos?', a: 'Menos directamente — si tu configuración ya mantiene los datos locales a través de Home Assistant en lugar de un servicio en la nube del fabricante, los derechos de portabilidad importan menos ya que no hay un silo en la nube del que extraer datos en primer lugar.' },
          { q: '¿Dónde puedo encontrar el texto oficial actual de la Ley de Datos?', a: 'Verifica directamente las publicaciones legislativas oficiales de la Unión Europea — este artículo es una orientación general, no una referencia legal.' },
          { q: '¿Afecta esto a la guía de RGPD para hogar inteligente privado ya presente en este sitio?', a: 'No — esa guía cubre específicamente el cumplimiento del RGPD (procesamiento de datos personales). Este artículo cubre un reglamento separado y más reciente sobre portabilidad de datos.' },
          { q: '¿Funciona la Data Act de la UE con Home Assistant?', a: 'La Data Act no menciona Home Assistant ni obliga a ningún fabricante a admitirlo. Te da derecho a los datos de tu dispositivo y a que se compartan con un tercero de tu elección; que esos datos lleguen en una forma que Home Assistant pueda usar depende de la implementación del fabricante, así que consulta la documentación del dispositivo.' },
          { q: "¿Qué cambió el 12 de septiembre de 2026?", a: "Los productos conectados introducidos en el mercado de la UE después de esa fecha deben diseñarse para que los usuarios accedan por defecto a los datos que generan, directamente cuando sea pertinente y técnicamente viable (artículo 3, apartado 1). Los productos vendidos antes se rigen por el acceso bajo petición vigente desde el 12 de septiembre de 2025." },
          { q: "¿Están cubiertos los electrodomésticos de cocina conectados?", a: "Por lo general sí, si son productos conectados: el Reglamento menciona el equipamiento del hogar y los bienes de consumo (considerando 14), y un frigorífico, una lavadora o una cafetera que recoge datos de uso y puede transmitirlos puede entrar. Los productos de microempresas y pequeñas empresas quedan en general exentos, y los datos inferidos y los contenidos no están cubiertos." },
        ],
      },
      sources: {
        id: 'sources',
        title: "Fuentes",
        items: [
          "[Reglamento (UE) 2023/2854 (Ley de Datos), texto oficial](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[Comisión Europea: Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[Parlamento Europeo: expediente 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Construir un hogar inteligente privado compatible con el RGPD (UE)](/es/smart-home/private-smart-home-gdpr) — el reglamento de datos personales relacionado pero distinto',
          '[Riesgos de privacidad del hogar inteligente](/es/smart-home/smart-home-privacy-risks) — el contexto de privacidad más amplio',
          '[Por qué un hogar inteligente local supera a la nube](/es/smart-home/why-local-smart-home-beats-cloud) — la alternativa local a la dependencia de datos en la nube',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'La Ley de Datos de la UE y tu hogar inteligente (2026)',
      description: "Qué da la Ley de Datos al hogar inteligente: acceso a los datos, envío a terceros, límites y cómo pedirlos.",
      url: 'https://www.promptquorum.com/es/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Ley de Datos de la UE' }, { '@type': 'Thing', name: 'Portabilidad de datos' }, { '@type': 'Thing', name: 'Regulación del hogar inteligente' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-pt.webp',
    title: 'A Lei de Dados da UE e sua casa inteligente (2026)',
    seoTitle: "Lei de Dados da UE na casa inteligente: direitos (2026)",
    intro:
      "A Lei de Dados da UE (Regulamento (UE) 2023/2854) dá, no Capítulo II, aos usuários de dispositivos conectados direitos de acesso e compartilhamento dos dados que eles geram, ao lado das regras do RGPD sobre dados pessoais. Suas principais obrigações se aplicam desde 12 de setembro de 2025, e a Comissão Europeia cita dispositivos de casa inteligente como exemplos de produtos conectados. Este artigo explica o que você pode pedir, o que fica de fora e como isso difere do RGPD.",
    metaDescription:
      "Lei de Dados da UE na casa inteligente: acesse os dados dos aparelhos, envie a um terceiro, veja os limites, como pedir e onde reclamar na União Europeia.",
    twitterDescription:
      'A Lei de Dados da UE e dispositivos de casa inteligente: direitos de portabilidade de dados, e como isso difere das regras do RGPD sobre dados pessoais.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Donos e compradores de casa inteligente na UE que querem entender a nova regulamentação de dados de dispositivos',
    primaryTerm: 'lei de dados ue casa inteligente',
    targetKeywords: [
      'lei de dados ue casa inteligente',
      'lei de dados dispositivos conectados',
      'lei de dados ue vs rgpd',
      'portabilidade de dados casa inteligente ue',
      'direitos de dados dispositivo conectado ue',
    ],
    leadAnswerBlock:
      "**A Lei de Dados permite acessar os dados dos seus aparelhos e enviá-los a um terceiro que você escolher.** Vale desde 12 de setembro de 2025; fabricantes pequenos costumam ficar isentos.",
    quickAnswerTop: {
      pt: {
        question: 'O que a Lei de Dados da UE significa para meus dispositivos de casa inteligente?',
        answer:
          "Desde 12 de setembro de 2025, a Lei de Dados permite que usuários de dispositivos conectados acessem os dados gerados e peçam o envio a um terceiro de sua escolha, por exemplo um serviço concorrente de gestão de energia em vez de apenas o do fabricante. O direito abrange dados prontamente disponíveis ao detentor e tem limites: produtos de micro e pequenas empresas ficam, em regra, isentos, e dados inferidos e conteúdos ficam de fora. Isso é diferente do RGPD, que rege o tratamento de dados pessoais. A Comissão Europeia cita dispositivos de casa inteligente como exemplos de produtos conectados.",
        bullets: [
          'Lei de Dados = direitos de acesso/portabilidade para dados de dispositivos conectados',
          'RGPD = regulamento separado que rege o processamento de dados pessoais — os dois tratam de questões diferentes',
          "Em vigor desde 12 de setembro de 2025; a Comissão cita a casa inteligente entre os produtos conectados (fabricantes pequenos ficam, em regra, isentos)",
          'Relevante principalmente se você quiser mover dados entre serviços (por exemplo, monitoramento de energia) em vez de ficar com o aplicativo de um único fabricante',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Lei de Dados vs RGPD', anchor: 'data-act-vs-gdpr' },
      { label: 'O que isso poderia significar para os dados da casa inteligente', anchor: 'what-it-means' },
      { label: 'O que mudou em 12 de setembro de 2026', anchor: 'products-sept-2026' },
      { label: "O que não é coberto", anchor: 'limits' },
      { label: "Como pedir seus dados", anchor: 'how-to-ask' },
      { label: 'O que verificar antes de confiar nisso', anchor: 'what-to-check' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: "Fontes", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'A Lei de Dados da UE cria direitos de acesso e portabilidade de dados para dispositivos conectados, distintos das regras do RGPD sobre o processamento de dados pessoais.' },
      { type: 'plain-terms', content: 'O RGPD protege suas informações pessoais e rege como as empresas as usam. A Lei de Dados é uma regra da UE diferente e mais recente sobre se você pode obter os dados que seus dispositivos inteligentes produzem e entregá-los a uma empresa ou aplicativo diferente, em vez de ficar preso apenas ao serviço próprio do fabricante.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Desde 12 de setembro de 2026, produtos conectados recém-comercializados devem tornar seus dados acessíveis aos usuários por padrão (artigo 3, item 1); dispositivos anteriores contam com o direito de acesso mediante solicitação em vigor desde 12 de setembro de 2025',
          'A Lei de Dados da UE trata do acesso/portabilidade de dados para dispositivos conectados — uma questão diferente das regras do RGPD sobre o processamento de dados pessoais',
          'Ela visa permitir que você direcione os dados gerados pelo seu dispositivo para um serviço terceirizado, não apenas para o aplicativo próprio do fabricante',
          "As principais obrigações se aplicam desde 12 de setembro de 2025; a Comissão Europeia cita dispositivos de casa inteligente como exemplos de \"produtos conectados\", ao lado de carros conectados e monitores de saúde",
          "O direito tem limites: micro e pequenas empresas ficam, em regra, isentas, e segredos comerciais, segurança, dados inferidos e conteúdos podem restringir o que você recebe",
          'Este artigo é uma orientação geral, não aconselhamento jurídico — para uma questão de conformidade específica, consulte os recursos oficiais da Lei de Dados da UE ou um consultor qualificado',
          'Veja o guia focado em RGPD para casa inteligente já presente neste site para questões de processamento de dados pessoais',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'Lei de Dados vs RGPD',
        content:
          '**O RGPD rege como os dados pessoais são processados, armazenados e protegidos; a Lei de Dados rege o acesso e a portabilidade dos dados que um dispositivo conectado gera — os dois regulamentos tratam de questões relacionadas, mas distintas.**',
        items: [
          'Pergunta do RGPD: meus dados pessoais (nome, gravações de voz, imagens de câmera) estão sendo processados legalmente, e posso acessá-los/excluí-los?',
          'Pergunta da Lei de Dados: posso obter os dados brutos que meu dispositivo gera (por exemplo, os registros de uso de um termostato) e direcioná-los para um serviço diferente, não apenas o aplicativo próprio do fabricante?',
          'Um dispositivo pode estar totalmente em conformidade com o RGPD enquanto ainda limita a portabilidade de dados sob as regras mais antigas que a Lei de Dados pretende abordar — as duas obrigações são aditivas, não substitutas uma da outra.',
          "Quando você também é o titular dos dados, a Lei de Dados soma-se aos seus direitos de acesso e portabilidade do RGPD (artigos 15 e 20); em caso de conflito, prevalece a legislação de proteção de dados (artigo 1, item 5).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'O que isso poderia significar para os dados da casa inteligente',
        content:
          '**Para um dono de casa inteligente com abordagem local-first, a relevância prática está principalmente em torno de dispositivos que ainda dependem de um serviço em nuvem do fabricante — direitos de portabilidade no estilo da Lei de Dados poderiam facilitar redirecionar esses dados localmente ou para um serviço terceirizado.**',
        items: [
          'Se você já usa uma configuração local-first (Home Assistant, armazenamento local, sem dependência de nuvem), pode ver um benefício menos direto, já que seus dados já permanecem locais em vez de precisar de um direito de portabilidade para extraí-los de um fabricante.',
          'O caso mais relevante são dispositivos híbridos que ainda reportam alguns dados para um serviço em nuvem do fabricante mesmo em uma configuração majoritariamente local — direitos de portabilidade tratam especificamente desses dados.',
          'A obrigação está legalmente em vigor desde 12 de setembro de 2025, mas este artigo não rastreia a conformidade fabricante por fabricante — verifique a documentação atual de um dispositivo específico em vez de presumir que mudanças amplas em toda a indústria já foram implementadas apenas porque o prazo passou.',
          "Assistentes de voz só entram na medida em que interagem com um produto conectado ou serviço relacionado, por exemplo quando você controla um aparelho por voz (artigo 1, item 4).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: 'O que mudou em 12 de setembro de 2026',
        content:
          "**Produtos conectados colocados no mercado da UE depois de 12 de setembro de 2026 devem ser projetados para que seus dados sejam acessíveis ao usuário por padrão: de forma simples, segura, gratuita, estruturada, legível por máquina e, quando relevante e tecnicamente viável, direta (artigo 3, item 1).**",
        items: [
          'Essa obrigação de design vale apenas para produtos e serviços relacionados colocados no mercado após essa data; os dispositivos já vendidos estão sujeitos aos direitos de acesso mediante solicitação, em vigor desde 12 de setembro de 2025.',
          'Os vendedores também precisam informar você, antes da compra, quais dados o produto gera e como acessá-los (artigo 3, itens 2 e 3).',
          'Home Assistant: o Data Act não obriga nenhum fabricante a oferecer uma API local ou uma integração com o Home Assistant. Ele dá a você o direito aos dados e a que sejam repassados a um terceiro de sua escolha. Se uma marca oferece uma exportação utilizável depende do dispositivo — consulte a documentação. Configurações local-first baseadas em protocolos locais abertos não dependem desse direito.',
          "As mudanças na Lei de Dados propostas no Digital Omnibus não são lei em vigor: em 19 de dezembro de 2026, o [dossiê do processo](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD)) no Parlamento Europeu ainda indica decisão de comissão pendente.",
        ],
      },
      limits: {
        id: 'limits',
        title: "O que o direito não cobre",
        content:
          "**A Lei de Dados não entrega tudo o que um aparelho ou seu fabricante sabe: ela abrange os dados que o detentor consegue obter sem esforço desproporcional, com várias exceções.**",
        items: [
          "Micro e pequenas empresas: as obrigações do Capítulo II em regra não se aplicam a seus produtos, salvo vínculo com empresas maiores ou fabricação sob subcontratação. Algumas empresas médias têm um ano de prazo (artigo 7, item 1).",
          "Dados inferidos ou derivados, como conclusões de algoritmos proprietários, ficam fora do escopo (considerando 15).",
          "Conteúdos como vídeo, áudio ou filmes que você grava, reproduz ou transmite em regra não estão cobertos (considerando 16).",
          "Um contrato pode restringir o acesso ou o envio se isso puder comprometer requisitos legais de segurança, com efeitos graves na saúde ou segurança das pessoas (artigo 4, item 2), e o detentor pode proteger segredos comerciais, em casos excepcionais recusando dados específicos (artigo 4, itens 6 a 8).",
          "Você não pode usar os dados para criar um aparelho concorrente (artigo 4, item 10), e os controladores de acesso do Digital Markets Act não podem recebê-los (artigo 5, item 3).",
          "Dados pessoais de outras pessoas, como visitantes, só são compartilhados com base legal válida do RGPD (artigo 4, item 12, e artigo 5, item 7).",
          "Os direitos do usuário valem para produtos conectados colocados no mercado da UE e para usuários na UE; quanto aos destinatários dos dados, o regulamento abrange os que estão na UE (artigo 1, item 3). Segundo a [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html) alemã (em alemão), um aparelho comprado fora da UE e levado depois não conta como colocado no mercado da UE.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "Como pedir seus dados",
        content:
          "**Comece pelo app, site ou configurações de privacidade do fabricante; se não conseguir os dados ali, envie um pedido ao detentor, por meio eletrônico quando possível (artigo 4, item 1).**",
        items: [
          "Você pode pedir se é dono, locatário ou usa o aparelho em leasing, inclusive como segundo dono (artigo 2, item 12). O detentor não pode exigir mais informações do que o necessário para conferir (artigo 4, item 5).",
          "Diga qual é o aparelho, quais dados quer e, se forem para outra parte, qual terceiro (o direito de compartilhar está no artigo 5, item 1). O acesso e o envio são gratuitos para você.",
          "Antes de comprar, pergunte que dados o produto gera, onde ficam e como obtê-los; vendedores e provedores de serviços precisam informar (artigo 3, itens 2 e 3).",
          "Se o pedido for recusado ou ignorado, você pode reclamar à autoridade competente do país da UE (artigos 37 e 38), recorrer, para certas disputas, a um órgão certificado (artigo 10) ou à Justiça.",
          "O terceiro que recebe seus dados só pode usá-los para as finalidades e nas condições combinadas com você e deve apagá-los quando deixarem de ser necessários, salvo acordo diferente para dados não pessoais (artigo 6, item 1). O detentor só pode usar dados não pessoais prontamente disponíveis com base em um contrato com você (artigo 4, item 13).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'O que verificar antes de confiar nisso',
        content:
          '**Este artigo é uma orientação geral sobre a relevância da Lei de Dados para casas inteligentes — para uma questão de conformidade específica ou determinação jurídica, verifique a orientação oficial atual da UE em vez de confiar apenas neste resumo.**',
        items: [
          "As principais obrigações se aplicam desde 12 de setembro de 2025 (segundo as páginas da Lei de Dados da Comissão Europeia). Falta uma etapa relacionada: a partir de 12 de janeiro de 2027, provedores de serviços de nuvem e de processamento de dados não poderão cobrar taxas de troca (artigo 29).",
          'Dispositivos de casa inteligente são explicitamente nomeados como uma categoria de "produto conectado" dentro do escopo pela própria orientação da Comissão Europeia, ao lado de carros conectados, dispositivos de monitoramento de saúde e equipamentos industriais — verifique a documentação própria de um dispositivo específico para saber como seu fabricante implementou a obrigação, já que a orientação da Comissão confirma o escopo, não a conformidade por dispositivo.',
          'Se você é fabricante ou administra um negócio que lida com dados de casa inteligente, este artigo não substitui aconselhamento jurídico qualificado específico para sua situação.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'A Lei de Dados da UE é a mesma coisa que o RGPD?', a: 'Não — o RGPD rege o processamento de dados pessoais; a Lei de Dados rege o acesso e a portabilidade de dados para dispositivos conectados. São regulamentos separados que tratam de questões diferentes.' },
          { q: 'A Lei de Dados se aplica fora da UE?', a: "Pode se aplicar a empresas de fora da UE: abrange fabricantes de produtos conectados colocados no mercado da UE e prestadores de serviços relacionados, estejam onde estiverem (artigo 1, item 3). Os direitos são para usuários na UE. Uma empresa dos EUA, do Japão ou da Coreia que venda aparelhos conectados na UE está incluída, ressalvada a isenção das pequenas empresas." },
          { q: "Posso obrigar o fabricante do meu termostato inteligente a compartilhar meus dados com um concorrente?", a: "Em princípio, sim. Desde 12 de setembro de 2025 você pode pedir que o detentor envie dados prontamente disponíveis do aparelho a um terceiro de sua escolha, inclusive um serviço de energia concorrente (artigo 5). Esse terceiro não pode usá-los para criar um aparelho concorrente, controladores de acesso do Digital Markets Act não podem recebê-los, e podem valer limites por segredo comercial ou segurança. O direito é sobre dados, não sobre o controle do termostato; veja o que seu fabricante de fato oferece." },
          { q: 'Uma casa inteligente local-first precisa se preocupar com a Lei de Dados?', a: 'Menos diretamente — se sua configuração já mantém os dados locais via Home Assistant em vez de um serviço em nuvem do fabricante, os direitos de portabilidade importam menos, já que não há um silo em nuvem do qual extrair dados em primeiro lugar.' },
          { q: 'Onde posso encontrar o texto oficial atual da Lei de Dados?', a: 'Verifique diretamente as publicações legislativas oficiais da União Europeia — este artigo é uma orientação geral, não uma referência jurídica.' },
          { q: 'Isso afeta o guia de RGPD para casa inteligente privada já presente neste site?', a: 'Não — aquele guia cobre especificamente a conformidade com o RGPD (processamento de dados pessoais). Este artigo cobre um regulamento separado e mais recente sobre portabilidade de dados.' },
          { q: 'O Data Act da UE funciona com o Home Assistant?', a: 'O Data Act não menciona o Home Assistant e não obriga nenhum fabricante a oferecer suporte a ele. Ele dá a você o direito aos dados do seu dispositivo e a que sejam compartilhados com um terceiro de sua escolha; se esses dados chegam em uma forma que o Home Assistant consiga usar depende da implementação do fabricante — consulte a documentação do dispositivo.' },
          { q: "O que mudou em 12 de setembro de 2026?", a: "Produtos conectados colocados no mercado da UE depois dessa data devem ser projetados para que os usuários acessem por padrão os dados que geram, diretamente quando relevante e tecnicamente viável (artigo 3, item 1). Produtos vendidos antes seguem o acesso mediante solicitação, em vigor desde 12 de setembro de 2025." },
          { q: "Eletrodomésticos de cozinha conectados estão cobertos?", a: "Em geral sim, se forem produtos conectados: o Regulamento cita equipamentos domésticos e bens de consumo (considerando 14), e uma geladeira, máquina de lavar ou cafeteira que coleta dados de uso e consegue transmiti-los pode se enquadrar. Produtos de micro e pequenas empresas ficam, em regra, isentos, e dados inferidos e conteúdos não são cobertos." },
        ],
      },
      sources: {
        id: 'sources',
        title: "Fontes",
        items: [
          "[Regulamento (UE) 2023/2854 (Lei de Dados), texto oficial](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[Comissão Europeia: Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[Parlamento Europeu: processo 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Construindo uma casa inteligente privada compatível com o RGPD (UE)](/pt/smart-home/private-smart-home-gdpr) — o regulamento de dados pessoais relacionado, mas distinto',
          '[Riscos de privacidade da casa inteligente](/pt/smart-home/smart-home-privacy-risks) — o contexto de privacidade mais amplo',
          '[Por que uma casa inteligente local supera a nuvem](/pt/smart-home/why-local-smart-home-beats-cloud) — a alternativa local-first à dependência de dados em nuvem',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'A Lei de Dados da UE e sua casa inteligente (2026)',
      description: "O que a Lei de Dados dá à casa inteligente: acesso aos dados, envio a terceiros, limites e como pedir.",
      url: 'https://www.promptquorum.com/pt/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'Lei de Dados da UE' }, { '@type': 'Thing', name: 'Portabilidade de dados' }, { '@type': 'Thing', name: 'Regulamentação da casa inteligente' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-ar.webp',
    title: 'قانون البيانات الأوروبي ومنزلك الذكي (⁨2026⁩)',
    seoTitle: "قانون البيانات الأوروبي: حقوقك في المنزل الذكي (2026)",
    intro:
      "يمنح قانون البيانات الأوروبي (اللائحة (الاتحاد الأوروبي) 2023/2854) في فصله الثاني مستخدمي الأجهزة المتصلة حق الوصول إلى البيانات التي تولّدها أجهزتهم ومشاركتها، إلى جانب قواعد GDPR الخاصة بالبيانات الشخصية. تُطبَّق التزاماته الرئيسية منذ 12 سبتمبر 2025، وتذكر المفوضية الأوروبية أجهزة المنزل الذكي مثالاً على المنتجات المتصلة. يوضح هذا المقال ما يمكنك طلبه وما هو مستثنى وكيف يختلف عن GDPR.",
    metaDescription:
      "قانون البيانات الأوروبي يتيح لمستخدم المنزل الذكي الوصول إلى بيانات أجهزته ومشاركتها مع طرف ثالث. تعرف على الاستثناءات وطريقة الطلب وأين تقدّم الشكوى.",
    twitterDescription:
      'قانون البيانات الأوروبي وأجهزة المنزل الذكي: حقوق قابلية نقل البيانات، وكيف يختلف ذلك عن قواعد GDPR الخاصة بالبيانات الشخصية.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'أصحاب ومشترو المنازل الذكية في الاتحاد الأوروبي الراغبون في فهم لائحة بيانات الأجهزة الجديدة',
    primaryTerm: 'eu data act smart home',
    targetKeywords: [
      'قانون البيانات الأوروبي المنزل الذكي',
      'قانون البيانات الأجهزة المتصلة',
      'قانون البيانات الأوروبي مقابل gdpr',
      'قابلية نقل بيانات المنزل الذكي الاتحاد الأوروبي',
      'حقوق بيانات الجهاز المتصل الاتحاد الأوروبي',
    ],
    leadAnswerBlock:
      "**يتيح لك قانون البيانات الأوروبي الوصول إلى بيانات أجهزتك المتصلة ومشاركتها مع طرف ثالث تختاره.** يسري هذا الحق منذ 12 سبتمبر 2025، ويُعفى صغار المصنّعين غالبًا.",
    quickAnswerTop: {
      ar: {
        question: 'ماذا يعني قانون البيانات الأوروبي بالنسبة لأجهزة منزلي الذكي؟',
        answer:
          "منذ 12 سبتمبر 2025 يتيح قانون البيانات لمستخدمي الأجهزة المتصلة الوصول إلى البيانات التي تولّدها أجهزتهم وطلب إرسالها إلى طرف ثالث يختارونه، مثل خدمة منافسة لإدارة الطاقة بدلاً من خدمة الشركة المصنّعة وحدها. يشمل الحق البيانات المتاحة بسهولة لدى حائز البيانات وله حدود: منتجات المؤسسات متناهية الصغر والصغيرة معفاة من حيث المبدأ، ولا تدخل فيه البيانات المستنتجة والمحتوى. وهو منفصل عن GDPR الذي ينظّم معالجة البيانات الشخصية. وتذكر المفوضية الأوروبية أجهزة المنزل الذكي مثالاً على المنتجات المتصلة.",
        bullets: [
          'قانون البيانات = حقوق الوصول/قابلية النقل لبيانات الأجهزة المتصلة',
          'GDPR = لائحة منفصلة تنظّم معالجة البيانات الشخصية — يعالج كل منهما مسألة مختلفة',
          "ساري منذ 12 سبتمبر 2025؛ تذكر المفوضية أجهزة المنزل الذكي ضمن المنتجات المتصلة (صغار المصنّعين معفيون من حيث المبدأ)",
          'مهم بشكل أساسي إذا كنت تريد نقل البيانات بين الخدمات (مثل مراقبة الطاقة) بدلًا من البقاء مع تطبيق شركة مصنّعة واحدة',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'قانون البيانات مقابل GDPR', anchor: 'data-act-vs-gdpr' },
      { label: 'ما الذي قد يعنيه هذا لبيانات المنزل الذكي', anchor: 'what-it-means' },
      { label: 'ما الذي تغيّر في 12 سبتمبر 2026', anchor: 'products-sept-2026' },
      { label: "ما لا يشمله الحق", anchor: 'limits' },
      { label: "طلب بياناتك", anchor: 'how-to-ask' },
      { label: 'ما يجب التحقق منه قبل الاعتماد على هذا', anchor: 'what-to-check' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
      { label: "المصادر", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ينشئ قانون البيانات الأوروبي حقوق الوصول إلى البيانات وقابليتها للنقل لبيانات الأجهزة المتصلة، بمعزل عن قواعد GDPR المتعلقة بمعالجة البيانات الشخصية.' },
      { type: 'plain-terms', content: 'يتعلق GDPR بحماية معلوماتك الشخصية وكيفية استخدام الشركات لها. قانون البيانات هو قاعدة أوروبية مختلفة وأحدث تتعلق بما إذا كان بإمكانك الحصول على البيانات التي تنتجها أجهزتك الذكية وتسليمها لشركة أو تطبيق مختلف، بدلًا من أن تكون مقيدًا بخدمة الشركة المصنّعة الخاصة فقط.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'منذ 12 سبتمبر 2026، يجب أن تتيح المنتجات المتصلة المطروحة حديثًا بياناتها للمستخدمين بشكل افتراضي (المادة 3(1))؛ أما الأجهزة السابقة فتعتمد على حق الوصول عند الطلب الساري منذ 12 سبتمبر 2025',
          'يعالج قانون البيانات الأوروبي الوصول إلى البيانات/قابلية نقلها للأجهزة المتصلة — وهي مسألة مختلفة عن قواعد GDPR المتعلقة بمعالجة البيانات الشخصية',
          'يهدف إلى السماح لك بتوجيه البيانات التي يولّدها جهازك إلى خدمة طرف ثالث، وليس فقط تطبيق الشركة المصنّعة الخاص',
          "تُطبَّق الالتزامات الرئيسية منذ 12 سبتمبر 2025؛ وتذكر المفوضية الأوروبية أجهزة المنزل الذكي مثالاً على \"المنتجات المتصلة\" إلى جانب السيارات المتصلة وأجهزة مراقبة الصحة",
          "للحق حدود: المؤسسات متناهية الصغر والصغيرة معفاة من حيث المبدأ، وقد تقيّد الأسرار التجارية ومتطلبات الأمن والبيانات المستنتجة والمحتوى ما تحصل عليه",
          'هذا المقال هو توجيه عام، وليس استشارة قانونية — لسؤال امتثال محدد، راجع موارد قانون البيانات الرسمية للاتحاد الأوروبي أو مستشارًا مؤهلاً',
          'راجع دليل المنزل الذكي الذي يركز على GDPR والموجود بالفعل على هذا الموقع لأسئلة معالجة البيانات الشخصية',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: 'قانون البيانات مقابل GDPR',
        content:
          '**ينظّم GDPR كيفية معالجة البيانات الشخصية وتخزينها وحمايتها؛ ينظّم قانون البيانات الوصول إلى البيانات التي يولّدها جهاز متصل وقابليتها للنقل — تعالج اللائحتان مسألتين مرتبطتين لكن مختلفتين.**',
        items: [
          'سؤال GDPR: هل تتم معالجة بياناتي الشخصية (الاسم، التسجيلات الصوتية، لقطات الكاميرا) بشكل قانوني، وهل يمكنني الوصول إليها/حذفها؟',
          'سؤال قانون البيانات: هل يمكنني الحصول على البيانات الخام التي يولّدها جهازي (مثل سجلات استخدام منظم الحرارة) وتوجيهها إلى خدمة مختلفة، وليس فقط تطبيق الشركة المصنّعة الخاص؟',
          'يمكن أن يكون الجهاز متوافقًا تمامًا مع GDPR بينما لا يزال يحد من قابلية نقل البيانات بموجب القواعد القديمة التي يهدف قانون البيانات إلى معالجتها — الالتزامان إضافيان، وليسا بديلين لبعضهما البعض.',
          "عندما تكون أنت أيضاً صاحب البيانات، يضاف قانون البيانات إلى حقّي الوصول وقابلية النقل في GDPR (المادتان 15 و20)، وعند التعارض تسود قوانين حماية البيانات (المادة 1(5)).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: 'ما الذي قد يعنيه هذا لبيانات المنزل الذكي',
        content:
          '**بالنسبة لمالك المنزل الذكي الذي يركز على المحلي، تتمحور الأهمية العملية بشكل أساسي حول الأجهزة التي لا تزال تعتمد على خدمة سحابية للشركة المصنّعة — يمكن أن تجعل حقوق قابلية النقل على غرار قانون البيانات من الأسهل إعادة توجيه تلك البيانات محليًا أو إلى خدمة طرف ثالث بدلًا من ذلك.**',
        items: [
          'إذا كنت تدير بالفعل إعدادًا محليًا أولاً (Home Assistant، تخزين محلي، لا اعتماد على السحابة)، فقد ترى فائدة أقل مباشرة لأن بياناتك تبقى بالفعل محلية بدلًا من الحاجة إلى حق قابلية النقل لاستخراجها من الشركة المصنّعة.',
          'الحالة الأكثر صلة هي الأجهزة الهجينة التي لا تزال تُبلغ عن بعض البيانات إلى خدمة سحابية للشركة المصنّعة حتى في إعداد محلي في الغالب — تتعلق حقوق قابلية النقل بتلك البيانات تحديدًا.',
          'أصبح الالتزام ساري المفعول قانونيًا منذ 12 سبتمبر 2025، لكن هذا المقال لا يتتبع الامتثال لكل شركة مصنّعة على حدة — تحقق من الوثائق الحالية لجهاز محدد بدلًا من افتراض أن التغييرات الواسعة على مستوى الصناعة قد طُبقت بالفعل لمجرد انقضاء الموعد النهائي.',
          "لا تشمل اللائحة المساعدات الصوتية إلا بقدر تفاعلها مع منتج متصل أو خدمة مرتبطة به، مثل التحكم في جهاز بالصوت (المادة 1(4)).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: 'ما الذي تغيّر في 12 سبتمبر 2026',
        content:
          "**يجب تصميم المنتجات المتصلة المطروحة في سوق الاتحاد الأوروبي بعد 12 سبتمبر 2026 بحيث تكون بياناتها متاحة للمستخدم افتراضيًا بسهولة وأمان ومجانًا وبصيغة منظمة مقروءة آليًا، ومباشرةً متى كان ذلك ملائمًا وممكنًا تقنيًا (المادة 3(1)).**",
        items: [
          'ينطبق هذا الالتزام التصميمي فقط على المنتجات والخدمات ذات الصلة المطروحة في السوق بعد هذا التاريخ؛ أما الأجهزة المباعة بالفعل فتخضع لحقوق الوصول عند الطلب السارية منذ 12 سبتمبر 2025.',
          'يجب على البائعين أيضًا إبلاغك قبل الشراء بالبيانات التي ينتجها المنتج وكيفية الوصول إليها (المادة 3(2)–(3)).',
          'Home Assistant: لا يُلزم Data Act أي شركة مصنّعة بتوفير واجهة API محلية أو تكامل مع Home Assistant. إنه يمنحك حقًا في البيانات وفي إتاحتها لطرف ثالث تختاره. أما توفّر تصدير قابل للاستخدام فيختلف من جهاز إلى آخر — راجع وثائق الجهاز. الإعدادات المحلية أولًا القائمة على بروتوكولات محلية مفتوحة لا تعتمد على هذا الحق.',
          "التعديلات المقترحة على Data Act ضمن Digital Omnibus ليست قانونًا نافذًا: حتى 19 ديسمبر 2026 يُظهر [ملف الإجراء](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD)) في البرلمان الأوروبي أن قرار اللجنة لم يصدر بعد.",
        ],
      },
      limits: {
        id: 'limits',
        title: "ما لا يشمله الحق",
        content:
          "**لا يسلّمك قانون البيانات كل ما يعرفه الجهاز أو مصنّعه: فهو يشمل البيانات التي يستطيع حائزها الحصول عليها دون جهد غير متناسب، مع عدة استثناءات.**",
        items: [
          "المؤسسات متناهية الصغر والصغيرة: لا تنطبق التزامات الفصل الثاني على منتجاتها من حيث المبدأ، إلا إذا ارتبطت بمؤسسات أكبر أو صُنعت بالتعاقد من الباطن. ولبعض المؤسسات المتوسطة مهلة سنة (المادة 7(1)).",
          "البيانات المستنتجة أو المشتقة، مثل نتائج الخوارزميات الخاصة، خارج النطاق (الحيثية 15).",
          "المحتوى كالفيديو والصوت والأفلام الذي تسجله أو تشغله أو ترسله غير مشمول من حيث المبدأ (الحيثية 16).",
          "يمكن تقييد الوصول أو المشاركة بموجب عقد إذا كان ذلك قد يخلّ بمتطلبات الأمن القانونية بما يضر ضرراً جسيماً بصحة الأشخاص أو سلامتهم (المادة 4(2))، ويمكن لحائز البيانات حماية الأسرار التجارية، وفي حالات استثنائية رفض بيانات محددة (المادة 4(6)-(8)).",
          "لا يجوز استخدام البيانات لتطوير جهاز منافس (المادة 4(10))، ولا يجوز لـ\"حراس البوابة\" بموجب قانون الأسواق الرقمية استلامها (المادة 5(3)).",
          "البيانات الشخصية لغيرك، كالضيوف، لا تُشارك إلا بأساس قانوني صحيح وفق GDPR (المادتان 4(12) و5(7)).",
          "ترتبط حقوق المستخدمين بالمنتجات المتصلة المطروحة في سوق الاتحاد الأوروبي وبالمستخدمين في الاتحاد، وتشمل اللائحة متلقي البيانات الموجودين فيه (المادة 1(3)). ووفق [الوكالة الاتحادية للشبكات الألمانية Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html) (بالألمانية)، لا يُعد الجهاز المشترى خارج الاتحاد ثم المُدخل إليه مطروحًا في سوق الاتحاد.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "كيف تطلب بياناتك",
        content:
          "**ابدأ بتطبيق المصنّع أو موقعه أو إعدادات الخصوصية؛ وإذا لم تجد البيانات هناك فأرسل طلبًا إلى حائز البيانات، إلكترونيًا متى أمكن (المادة 4(1)).**",
        items: [
          "يمكنك الطلب إذا كنت مالك الجهاز أو مستأجره أو تستخدمه بالتأجير التمويلي، بما يشمل المالك الثاني (المادة 2(12)). ولا يجوز لحائز البيانات طلب معلومات تزيد عما يلزم للتحقق (المادة 4(5)).",
          "حدّد الجهاز والبيانات التي تريدها، والطرف الثالث إن كانت ستُرسل إليه (حق المشاركة منصوص عليه في المادة 5(1)). الوصول والمشاركة مجانيان بالنسبة لك.",
          "قبل الشراء اسأل عن البيانات التي ينتجها المنتج وأين تُخزَّن وكيف تحصل عليها؛ على البائع ومقدّم الخدمة إبلاغك (المادة 3(2)-(3)).",
          "إذا رُفض الطلب أو أُهمل، يمكنك تقديم شكوى إلى السلطة المختصة في بلدك الأوروبي (المادتان 37 و38) أو اللجوء في نزاعات معينة إلى جهة معتمدة (المادة 10) أو إلى القضاء.",
          "لا يجوز للطرف الثالث الذي يتلقى بياناتك استخدامها إلا للأغراض وبالشروط المتفق عليها معك، وعليه محوها عندما لا تعود لازمة لذلك، ما لم تتفقا على غير ذلك بشأن البيانات غير الشخصية (المادة 6(1)). ولا يجوز لحائز البيانات استخدام البيانات غير الشخصية المتاحة بسهولة إلا بناءً على عقد معك (المادة 4(13)).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: 'ما يجب التحقق منه قبل الاعتماد على هذا',
        content:
          '**هذا المقال هو توجيه عام حول صلة قانون البيانات بالمنازل الذكية — لسؤال امتثال محدد أو تحديد قانوني، تحقق من الإرشادات الرسمية الحالية للاتحاد الأوروبي بدلًا من الاعتماد على هذا الملخص وحده.**',
        items: [
          "تُطبَّق الالتزامات الرئيسية منذ 12 سبتمبر 2025 (وفق صفحات المفوضية الأوروبية). وتبقى خطوة ذات صلة: بدءًا من 12 يناير 2027 لا يجوز لمزوّدي الخدمات السحابية ومعالجة البيانات فرض رسوم تبديل (المادة 29).",
          'تُذكر أجهزة المنزل الذكي صراحة كفئة "منتج متصل" ضمن النطاق من قِبل إرشادات المفوضية الأوروبية نفسها، إلى جانب السيارات المتصلة وأجهزة مراقبة الصحة والمعدات الصناعية — تحقق من وثائق جهاز محدد لمعرفة كيفية تنفيذ الشركة المصنّعة للالتزام، لأن إرشادات المفوضية تؤكد النطاق، وليس الامتثال لكل جهاز على حدة.',
          'إذا كنت شركة مصنّعة أو تدير عملاً يتعامل مع بيانات المنزل الذكي، فإن هذا المقال ليس بديلاً عن استشارة قانونية مؤهلة خاصة بحالتك.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل قانون البيانات الأوروبي هو نفسه GDPR؟', a: 'لا — ينظّم GDPR معالجة البيانات الشخصية؛ ينظّم قانون البيانات الوصول إلى البيانات وقابليتها للنقل للأجهزة المتصلة. إنهما لائحتان منفصلتان تعالجان مسائل مختلفة.' },
          { q: 'هل ينطبق قانون البيانات خارج الاتحاد الأوروبي؟', a: "قد ينطبق على شركات خارج الاتحاد الأوروبي: فهو يشمل مصنّعي المنتجات المتصلة المطروحة في سوق الاتحاد ومزوّدي الخدمات ذات الصلة أينما كانوا (المادة 1(3)). أما حقوق المستخدم فهي للمستخدمين داخل الاتحاد. فالشركة التي تبيع أجهزة متصلة في الاتحاد من أي بلد، ومنها دول الخليج، تدخل في النطاق ما لم يشملها إعفاء المؤسسات الصغيرة." },
          { q: "هل يمكنني إلزام مصنّع منظّم الحرارة الذكي بمشاركة بياناتي مع منافس؟", a: "من حيث المبدأ نعم. منذ 12 سبتمبر 2025 يمكنك أن تطلب من حائز البيانات إرسال بيانات الجهاز المتاحة بسهولة إلى طرف ثالث تختاره، بما في ذلك خدمة طاقة منافسة (المادة 5). لا يجوز للطرف الثالث استخدامها لتطوير جهاز منافس، ولا يستلمها \"حراس البوابة\" بموجب قانون الأسواق الرقمية، وقد تنطبق قيود الأسرار التجارية أو الأمن. الحق يخص البيانات لا التحكم في المنظّم، فتحقق مما يقدمه المصنّع فعلًا." },
          { q: 'هل يحتاج المنزل الذكي الذي يركز على المحلي إلى القلق بشأن قانون البيانات؟', a: 'بشكل أقل مباشرة — إذا كان إعدادك يحتفظ بالفعل بالبيانات محليًا عبر Home Assistant بدلًا من خدمة سحابية للشركة المصنّعة، فإن حقوق قابلية النقل تهم بشكل أقل لأنه لا يوجد صومعة سحابية لاستخراج البيانات منها في المقام الأول.' },
          { q: 'أين يمكنني العثور على النص الرسمي الحالي لقانون البيانات؟', a: 'تحقق مباشرة من المنشورات التشريعية الرسمية للاتحاد الأوروبي — هذا المقال هو توجيه عام، وليس مرجعًا قانونيًا.' },
          { q: 'هل يؤثر هذا على دليل GDPR للمنزل الذكي الخاص الموجود بالفعل على هذا الموقع؟', a: 'لا — يغطي ذلك الدليل تحديدًا الامتثال لـ GDPR (معالجة البيانات الشخصية). يغطي هذا المقال لائحة منفصلة وأحدث بشأن قابلية نقل البيانات.' },
          { q: 'هل يعمل EU Data Act مع Home Assistant؟', a: 'لا يذكر Data Act برنامج Home Assistant ولا يُلزم أي شركة مصنّعة بدعمه. إنه يمنحك حقًا في بيانات جهازك وفي مشاركتها مع طرف ثالث تختاره؛ وما إذا كانت البيانات تصل بصيغة يستطيع Home Assistant استخدامها يتوقف على تنفيذ الشركة المصنّعة، لذا راجع وثائق الجهاز.' },
          { q: "ما الذي تغيّر في 12 سبتمبر 2026؟", a: "يجب تصميم المنتجات المتصلة المطروحة في سوق الاتحاد الأوروبي بعد هذا التاريخ بحيث يصل المستخدمون افتراضيًا إلى البيانات التي تنتجها، ومباشرةً متى كان ذلك ملائمًا وممكنًا تقنيًا (المادة 3(1)). أما المنتجات المباعة قبله فتخضع لحق الوصول عند الطلب الساري منذ 12 سبتمبر 2025." },
          { q: "هل تشمل اللائحة أجهزة المطبخ المتصلة؟", a: "غالبًا نعم إذا كانت منتجات متصلة: تذكر اللائحة المعدات المنزلية والسلع الاستهلاكية (الحيثية 14)، وقد تدخل ثلاجة أو غسالة أو آلة قهوة تجمع بيانات الاستخدام وتستطيع إرسالها. منتجات المؤسسات متناهية الصغر والصغيرة معفاة من حيث المبدأ، ولا يشمل الحق البيانات المستنتجة والمحتوى." },
        ],
      },
      sources: {
        id: 'sources',
        title: "المصادر",
        items: [
          "[اللائحة (الاتحاد الأوروبي) 2023/2854 (قانون البيانات)، النص الرسمي](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[المفوضية الأوروبية: Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[البرلمان الأوروبي: ملف الإجراء 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[بناء منزل ذكي خاص متوافق مع GDPR (الاتحاد الأوروبي)](/ar/smart-home/private-smart-home-gdpr) — لائحة البيانات الشخصية ذات الصلة لكن المنفصلة',
          '[مخاطر خصوصية المنزل الذكي](/ar/smart-home/smart-home-privacy-risks) — السياق الأوسع للخصوصية',
          '[لماذا يتفوق المنزل الذكي المحلي على السحابة](/ar/smart-home/why-local-smart-home-beats-cloud) — البديل المحلي أولاً للاعتماد على بيانات السحابة',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'قانون البيانات الأوروبي ومنزلك الذكي (⁨2026⁩)',
      description: "ما يمنحه قانون البيانات لمستخدمي المنزل الذكي: الوصول إلى البيانات ومشاركتها وحدود الحق وطريقة الطلب.",
      url: 'https://www.promptquorum.com/ar/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'قانون البيانات الأوروبي' }, { '@type': 'Thing', name: 'قابلية نقل البيانات' }, { '@type': 'Thing', name: 'لوائح المنزل الذكي' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-07-16',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-04-18',
    theme: '2026 Protocols & Regulation',
    heroImage: '/images/eu-data-act-smart-home-2027-overview-hero-ko.webp',
    title: 'EU 데이터법과 당신의 스마트홈 (2026년)',
    seoTitle: "EU 데이터법과 스마트홈: 내 기기 데이터 권리 (2026년)",
    intro:
      "EU 데이터법(규정 (EU) 2023/2854)은 제2장에서 연결 기기 사용자에게 기기가 생성한 데이터에 접근하고 제3자와 공유하게 할 권리를 부여하며, 개인정보에 관한 GDPR 규칙과 함께 적용됩니다. 주요 의무는 2025년 9월 12일부터 적용되고 있으며, 유럽위원회는 스마트홈 기기를 연결 제품의 예로 들고 있습니다. 이 글은 무엇을 요청할 수 있는지, 무엇이 제외되는지, GDPR과 어떻게 다른지 설명합니다.",
    metaDescription:
      "EU 데이터법으로 스마트홈 기기 데이터를 받아 제3자에게 전달할 수 있습니다. 제외 범위, 요청 방법, 신고 창구와 국내 제조사에 미치는 영향을 설명합니다.",
    twitterDescription:
      'EU 데이터법과 스마트홈 기기: 데이터 이동권, 그리고 이것이 GDPR의 개인정보 규칙과 어떻게 다른지.',
    readTime: '6분 소요',
    educationalLevel: 'Intermediate',
    audience: '새로운 기기 데이터 규정을 이해하려는 EU 기반 스마트홈 소유자 및 구매자',
    primaryTerm: 'eu 데이터법 스마트홈',
    targetKeywords: [
      'eu 데이터법 스마트홈',
      '데이터법 연결 기기',
      'eu 데이터법 vs gdpr',
      '스마트홈 데이터 이동성 eu',
      '연결 기기 데이터 권리 eu',
    ],
    leadAnswerBlock:
      "**EU 데이터법(제2장, 제3~5조)은 연결 기기 사용자에게 기기가 생성하는 데이터에 접근하고, 선택한 제3자에게 제공하게 할 권리를 부여합니다. 개인정보 처리를 규율하는 GDPR을 보완합니다.** 주요 의무는 2025년 9월 12일부터 적용되며, 유럽위원회는 스마트홈 기기를 연결 제품의 예로 들고 있습니다. 소기업·영세기업 제품은 원칙적으로 제외됩니다.",
    quickAnswerTop: {
      ko: {
        question: 'EU 데이터법은 제 스마트홈 기기에 어떤 의미가 있나요?',
        answer:
          "2025년 9월 12일부터 EU 데이터법에 따라 연결 기기 사용자는 기기가 생성한 데이터에 접근하고, 자신이 고른 제3자에게 전달하도록 요청할 수 있습니다. 예를 들어 제조사 서비스뿐 아니라 경쟁 에너지 관리 서비스에 줄 수 있습니다. 대상은 데이터 보유자가 쉽게 얻을 수 있는 데이터이며 한계도 있습니다. 소기업·영세기업 제품은 원칙적으로 제외되고, 추론 데이터와 콘텐츠는 포함되지 않습니다. 개인정보 처리를 다루는 GDPR과는 별개입니다. 유럽위원회는 스마트홈 기기를 연결 제품의 예로 들고 있습니다.",
        bullets: [
          '데이터법 = 연결 기기 데이터에 대한 접근/이동권',
          'GDPR = 개인정보 처리를 규율하는 별개의 규정 — 둘은 서로 다른 문제를 다룸',
          "2025년 9월 12일부터 적용; 유럽위원회는 스마트홈 기기를 연결 제품의 예로 제시(소규모 제조사는 원칙적 제외)",
          '단일 제조사 앱에 머무르기보다 서비스 간 데이터를 이동하고 싶을 때(예: 에너지 모니터링) 주로 관련됨',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: '데이터법과 GDPR의 차이', anchor: 'data-act-vs-gdpr' },
      { label: '스마트홈 데이터에 이것이 의미할 수 있는 것', anchor: 'what-it-means' },
      { label: '2026년 9월 12일에 달라진 점', anchor: 'products-sept-2026' },
      { label: "적용 제외 범위", anchor: 'limits' },
      { label: "데이터 요청 방법", anchor: 'how-to-ask' },
      { label: '이 글에 의존하기 전에 확인할 것', anchor: 'what-to-check' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: "출처", anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'EU 데이터법은 연결 기기 데이터에 대한 접근 및 이동권을 창설하며, 이는 개인정보 처리에 관한 GDPR의 규칙과는 별개입니다.' },
      { type: 'plain-terms', content: 'GDPR은 여러분의 개인정보를 보호하고 기업이 이를 어떻게 사용하는지를 규율하는 것입니다. 데이터법은 여러분의 스마트 기기가 생성하는 데이터를 가져와서 제조사 자체 서비스에만 국한되지 않고 다른 회사나 앱에 넘길 수 있는지에 관한, 다르고 더 새로운 EU 규칙입니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        items: [
          '2026년 9월 12일부터 새로 출시되는 연결 제품은 데이터를 기본적으로 사용자가 이용할 수 있게 해야 합니다(제3조 제1항). 이전 기기는 2025년 9월 12일부터 적용되는 요청 기반 접근권을 따릅니다',
          'EU 데이터법은 연결 기기에 대한 데이터 접근/이동성을 다룹니다 — 이는 개인정보 처리에 관한 GDPR의 규칙과는 다른 문제입니다',
          '제조사 자체 앱뿐 아니라 기기가 생성한 데이터를 제3자 서비스로 보낼 수 있게 하는 것을 목표로 합니다',
          "주요 의무는 2025년 9월 12일부터 적용되며, 유럽위원회는 커넥티드 카, 건강 모니터와 함께 스마트홈 기기를 \"연결 제품\"의 예로 들고 있습니다",
          "권리에는 한계가 있습니다. 소기업·영세기업은 원칙적으로 제외되며, 영업비밀, 보안 요건, 추론 데이터, 콘텐츠 때문에 받을 수 있는 범위가 줄 수 있습니다",
          '이 글은 일반적인 안내이며 법률 자문이 아닙니다 — 구체적인 준수 문제는 EU의 공식 데이터법 자료나 자격을 갖춘 자문가에게 문의하세요',
          '개인정보 처리 관련 질문은 이 사이트에 이미 있는 GDPR 중심 스마트홈 가이드를 참고하세요',
        ],
      },
      dataActVsGdpr: {
        id: 'data-act-vs-gdpr',
        title: '데이터법과 GDPR의 차이',
        content:
          '**GDPR은 개인정보가 어떻게 처리, 저장, 보호되는지를 규율합니다; 데이터법은 연결 기기가 생성하는 데이터에 대한 접근과 이동성을 규율합니다 — 두 규정은 서로 관련은 있지만 별개의 문제를 다룹니다.**',
        items: [
          'GDPR 질문: 제 개인정보(이름, 음성 녹음, 카메라 영상)가 합법적으로 처리되고 있으며, 제가 그것에 접근하거나 삭제할 수 있나요?',
          '데이터법 질문: 제 기기가 생성하는 원시 데이터(예: 온도조절기의 사용 로그)를 가져와서 제조사 자체 앱뿐 아니라 다른 서비스로 보낼 수 있나요?',
          '기기는 완전히 GDPR을 준수하면서도, 데이터법이 다루고자 하는 이전 규칙 아래에서는 여전히 데이터 이동성을 제한할 수 있습니다 — 두 의무는 상호 대체가 아니라 추가적인 것입니다.',
          "본인이 정보주체이기도 한 경우 데이터법은 GDPR의 열람권과 이동권(제15조, 제20조)을 보완하며, 충돌할 때에는 개인정보 보호법이 우선합니다(제1조 제5항).",
        ],
      },
      whatItMeans: {
        id: 'what-it-means',
        title: '스마트홈 데이터에 이것이 의미할 수 있는 것',
        content:
          '**로컬 우선 스마트홈 소유자에게 실질적인 관련성은 주로 여전히 제조사 클라우드 서비스에 의존하는 기기에 있습니다 — 데이터법 방식의 이동권은 해당 데이터를 대신 로컬이나 제3자 서비스로 리디렉션하기 더 쉽게 만들 수 있습니다.**',
        items: [
          '이미 로컬 우선 구성(Home Assistant, 로컬 저장소, 클라우드 의존 없음)을 운영하고 있다면, 데이터가 이미 로컬에 유지되므로 제조사로부터 데이터를 추출하기 위한 이동권이 필요하지 않아 직접적인 혜택이 적을 수 있습니다.',
          '더 관련성이 높은 경우는 대부분 로컬 구성이더라도 여전히 일부 데이터를 제조사 클라우드 서비스에 보고하는 하이브리드 기기입니다 — 이동권은 구체적으로 그 데이터에 관한 것입니다.',
          '이 의무는 2025년 9월 12일부터 법적으로 시행되고 있지만, 이 글은 제조사별 준수 상황을 추적하지 않습니다 — 마감일이 지났다고 해서 업계 전반의 광범위한 변화가 이미 이루어졌다고 가정하지 말고 특정 기기의 현재 문서를 확인하세요.',
          "음성 비서는 커넥티드 제품이나 관련 서비스와 상호작용하는 범위에서만 적용 대상입니다. 예를 들어 음성으로 기기를 제어하는 경우입니다(제1조 제4항).",
        ],
      },
      newProducts: {
        id: 'products-sept-2026',
        title: '2026년 9월 12일에 달라진 점',
        content:
          "**2026년 9월 12일 이후 EU 시장에 출시되는 연결 제품은 데이터를 기본적으로 쉽고 안전하게, 무료로, 구조화된 기계 판독 형식으로, 그리고 관련성이 있고 기술적으로 가능하면 직접 이용할 수 있도록 설계되어야 합니다(제3조 제1항).**",
        items: [
          '이 설계 의무는 해당 날짜 이후 시장에 출시된 제품과 관련 서비스에만 적용됩니다. 이미 판매된 기기에는 2025년 9월 12일부터 적용되는 요청 기반 접근권이 적용됩니다.',
          '판매자는 구매 전에 제품이 어떤 데이터를 생성하는지, 그리고 어떻게 접근할 수 있는지 알려야 합니다(제3조 제2항·제3항).',
          'Home Assistant: 데이터법은 제조사에 로컬 API나 Home Assistant 연동 제공을 의무화하지 않습니다. 데이터에 대한 권리와 원하는 제3자에게 데이터를 전달하게 할 권리를 줄 뿐입니다. 쓸 만한 내보내기를 제공하는지는 기기마다 다르므로 문서를 확인하세요. 개방형 로컬 프로토콜 기반의 로컬 우선 구성은 이 권리에 의존하지 않습니다.',
          "Digital Omnibus로 제안된 데이터법 개정안은 현행법이 아닙니다. 2026년 12월 19일 현재 유럽의회의 [절차 문서](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))에는 위원회 결정이 아직 남아 있습니다.",
        ],
      },
      limits: {
        id: 'limits',
        title: "권리가 적용되지 않는 범위",
        content:
          "**데이터법이 기기나 제조사가 아는 모든 것을 넘겨주는 것은 아닙니다. 데이터 보유자가 과도한 노력 없이 얻을 수 있는 데이터가 대상이며 여러 예외가 있습니다.**",
        items: [
          "소기업·영세기업: 제2장의 의무는 원칙적으로 이들의 제품에는 적용되지 않습니다. 더 큰 기업과 연결되어 있거나 하청 생산인 경우는 예외이며, 일부 중견기업에는 1년 유예가 있습니다(제7조 제1항).",
          "자체 알고리즘으로 도출한 분석 결과 같은 추론·파생 데이터는 제외됩니다(전문 15항).",
          "녹화·재생·전송하는 영상, 음성, 영화 같은 콘텐츠는 원칙적으로 대상이 아닙니다(전문 16항).",
          "법정 보안 요건을 훼손해 사람의 건강이나 안전에 심각한 악영향을 줄 수 있는 경우 계약으로 접근·공유를 제한할 수 있습니다(제4조 제2항). 데이터 보유자는 영업비밀 보호를 위해 예외적으로 특정 데이터를 거부할 수 있습니다(제4조 제6~8항).",
          "받은 데이터를 경쟁 기기 개발에 사용할 수 없으며(제4조 제10항), 디지털시장법상 게이트키퍼는 이 데이터를 받을 수 없습니다(제5조 제3항).",
          "방문객 등 타인의 개인정보는 GDPR상 적법한 근거가 있을 때만 제공됩니다(제4조 제12항, 제5조 제7항).",
          "사용자 권리는 EU 시장에 출시된 커넥티드 제품과 EU 내 사용자를 대상으로 하며, 데이터 수령자의 경우 EU 내 수령자가 적용 대상입니다(제1조 제3항). 독일 [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/DataAct/Hintergrund/1-Daten/artikel.html)(독일어)에 따르면, EU 밖에서 구매해 나중에 반입한 기기는 EU 시장에 출시된 것으로 보지 않습니다.",
        ],
      },
      howToAsk: {
        id: 'how-to-ask',
        title: "데이터를 요청하는 방법",
        content:
          "**먼저 제조사의 앱, 웹사이트, 개인정보 설정을 확인하고, 그곳에서 받을 수 없으면 데이터 보유자에게 요청하세요. 가능한 경우 전자적으로 할 수 있습니다(제4조 제1항).**",
        items: [
          "소유자, 임차인, 리스 이용자가 요청할 수 있으며 중고 소유자도 포함됩니다(제2조 제12호). 데이터 보유자는 확인에 필요한 것 이상의 정보를 요구할 수 없습니다(제4조 제5항).",
          "어떤 기기의 어떤 데이터를 원하는지, 다른 곳으로 보낼 경우 어느 제3자인지 밝히세요(공유 권리는 제5조 제1항에 있습니다). 접근과 공유는 사용자에게 무료입니다.",
          "구매 전에 제품이 어떤 데이터를 만들고 어디에 저장하며 어떻게 받는지 확인하세요. 판매자와 서비스 제공자는 알려야 합니다(제3조 제2~3항).",
          "요청이 거부되거나 무시되면 해당 EU 국가의 관할 당국에 신고하거나(제37조, 제38조), 일부 분쟁은 인증된 분쟁 해결 기관(제10조)을 이용하거나, 법원에 갈 수 있습니다.",
          "데이터를 받는 제3자는 사용자와 합의한 목적과 조건에 따라서만 이용할 수 있고, 그 목적에 더 이상 필요하지 않으면 삭제해야 합니다. 비개인 데이터는 달리 합의할 수 있습니다(제6조 제1항). 데이터 보유자는 쉽게 이용할 수 있는 비개인 데이터를 사용자와의 계약에 근거해서만 이용할 수 있습니다(제4조 제13항).",
        ],
      },
      whatToCheck: {
        id: 'what-to-check',
        title: '이 글에 의존하기 전에 확인할 것',
        content:
          '**이 글은 데이터법이 스마트홈과 관련된 방식에 대한 일반적인 안내입니다 — 구체적인 준수 문제나 법적 판단이 필요하다면 이 요약에만 의존하지 말고 EU의 현재 공식 안내를 확인하세요.**',
        items: [
          "주요 의무는 2025년 9월 12일부터 적용됩니다(유럽위원회 데이터법 페이지 기준). 관련 일정 하나가 남아 있습니다. 2027년 1월 12일부터 클라우드 등 데이터 처리 서비스 제공자는 전환 수수료를 부과할 수 없습니다(제29조).",
          '스마트홈 기기는 유럽위원회 자체 안내에 의해 커넥티드 카, 건강 모니터링 기기, 산업 장비와 함께 적용 범위에 포함되는 "연결 제품" 범주로 명시적으로 지정되어 있습니다 — 위원회의 안내는 적용 범위를 확인하는 것이지 기기별 준수 여부를 확인하는 것이 아니므로, 제조사가 의무를 어떻게 이행했는지는 특정 기기 자체의 문서를 확인하세요.',
          '제조사이거나 스마트홈 데이터를 다루는 비즈니스를 운영하고 있다면, 이 글은 여러분의 상황에 특화된 자격을 갖춘 법률 자문을 대체하지 않습니다.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'EU 데이터법은 GDPR과 같은 것인가요?', a: '아니요 — GDPR은 개인정보 처리를 규율하고, 데이터법은 연결 기기에 대한 데이터 접근과 이동성을 규율합니다. 이들은 서로 다른 문제를 다루는 별개의 규정입니다.' },
          { q: '데이터법은 EU 밖에도 적용되나요?', a: "EU 밖의 기업에도 적용될 수 있습니다. EU 시장에 출시되는 연결 제품의 제조사와 관련 서비스 제공자는 사업장 위치와 관계없이 대상입니다(제1조 제3항). 사용자 권리는 EU 내 사용자에게 주어집니다. 국내 제조사가 EU에서 연결 기기를 판매하는 경우에도 소기업 예외에 해당하지 않으면 대상이 됩니다." },
          { q: "스마트 온도조절기 제조사에 제 데이터를 경쟁사와 공유하라고 요구할 수 있나요?", a: "원칙적으로 가능합니다. 2025년 9월 12일부터 데이터 보유자에게 쉽게 얻을 수 있는 기기 데이터를 선택한 제3자(경쟁 에너지 서비스 포함)에게 전달하도록 요청할 수 있습니다(제5조). 제3자는 이를 경쟁 기기 개발에 쓸 수 없고, 디지털시장법상 게이트키퍼는 받을 수 없으며, 영업비밀이나 보안 제한이 있을 수 있습니다. 권리는 데이터에 관한 것이지 온도조절기 제어권이 아니므로 제조사가 실제로 제공하는 내용을 확인하세요." },
          { q: '로컬 우선 스마트홈은 데이터법을 걱정해야 하나요?', a: '덜 직접적입니다 — 구성이 이미 제조사 클라우드 서비스가 아니라 Home Assistant를 통해 데이터를 로컬에 유지하고 있다면, 애초에 데이터를 추출할 클라우드 사일로가 없으므로 이동권이 덜 중요합니다.' },
          { q: '데이터법의 현재 공식 텍스트는 어디서 찾을 수 있나요?', a: '유럽연합의 공식 입법 간행물을 직접 확인하세요 — 이 글은 일반적인 안내이며 법적 참고자료가 아닙니다.' },
          { q: '이것이 이 사이트에 이미 있는 개인 스마트홈 GDPR 가이드에 영향을 미치나요?', a: '아니요 — 그 가이드는 특별히 GDPR 준수(개인정보 처리)를 다룹니다. 이 글은 데이터 이동성에 관한 별개의, 더 새로운 규정을 다룹니다.' },
          { q: 'EU 데이터법은 Home Assistant와 함께 작동하나요?', a: '데이터법은 Home Assistant를 언급하지 않으며 어떤 제조사에도 이를 지원하도록 요구하지 않습니다. 기기 데이터에 대한 권리와 원하는 제3자와 데이터를 공유하게 할 권리를 줄 뿐입니다. 그 데이터가 Home Assistant에서 쓸 수 있는 형태로 오는지는 제조사의 구현에 달려 있으니 기기 문서를 확인하세요.' },
          { q: "2026년 9월 12일에 무엇이 달라졌나요?", a: "이 날짜 이후 EU 시장에 출시되는 연결 제품은 사용자가 생성 데이터에 기본적으로 접근할 수 있고, 관련성이 있고 기술적으로 가능하면 직접 접근할 수 있도록 설계되어야 합니다(제3조 제1항). 그 전에 판매된 제품에는 2025년 9월 12일부터 적용되는 요청 기반 접근권이 적용됩니다." },
          { q: "연결형 주방 가전도 대상인가요?", a: "연결 제품이면 일반적으로 그렇습니다. 규정은 가정용 기기와 소비재를 언급합니다(전문 14항). 사용 데이터를 수집해 전송할 수 있는 냉장고, 세탁기, 커피머신은 해당될 수 있습니다. 소기업·영세기업 제품은 원칙적으로 제외되며, 추론 데이터와 콘텐츠는 권리 대상이 아닙니다." },
        ],
      },
      sources: {
        id: 'sources',
        title: "출처",
        items: [
          "[규정 (EU) 2023/2854(데이터법) 공식 원문](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)",
          "[유럽위원회: Data Act explained](https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained)",
          "[유럽의회: 절차 2025/0360(COD)](https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)(COD))",
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[GDPR 친화적인 개인 스마트홈 구축하기(EU)](/ko/smart-home/private-smart-home-gdpr) — 관련되어 있지만 별개인 개인정보 규정',
          '[스마트홈 개인정보 위험](/ko/smart-home/smart-home-privacy-risks) — 더 넓은 개인정보 보호 맥락',
          '[로컬 스마트홈이 클라우드를 이기는 이유](/ko/smart-home/why-local-smart-home-beats-cloud) — 클라우드 데이터 의존에 대한 로컬 우선 대안',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'EU 데이터법과 당신의 스마트홈 (2026년)',
      description: "EU 데이터법이 스마트홈 사용자에게 주는 권리: 데이터 접근, 제3자 공유, 한계와 요청 방법.",
      url: 'https://www.promptquorum.com/ko/smart-home/eu-data-act-smart-home-2027',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-07-16',
      dateModified: '2026-12-19',
      about: [{ '@type': 'Thing', name: 'EU 데이터법' }, { '@type': 'Thing', name: '데이터 이동성' }, { '@type': 'Thing', name: '스마트홈 규정' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
  },
}
