// NoSignal AI Review: offline local AI chatbot on a USB stick
// Slug: nosignal-ai-review
// Facts verified 2026-12-17 against nosignalai.io (home, /faq, /about, /terms, /returns, /privacy, /contact, /disclaimer). Founder Nile Korobkov emailed the owner.
// Not hands-on tested, no network capture. Vendor statements are attributed. Stale-project warning OFF (content build 2026-11-16).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-en.webp',
    title: 'NoSignal AI Review: Offline AI Chatbot on a USB Stick',
    seoTitle: 'NoSignal AI Review: Offline AI Chatbot on a USB Stick',
    intro: 'NoSignal AI is a $29.99 USB-A and USB-C stick with a local AI chatbot, survival manuals and US street maps on it. It runs on your own Windows, Mac or Linux computer. This review covers what the maker documents, what it needs, what stays unverified, and which free apps to compare it with.',
    metaDescription: 'NoSignal AI is a $29.99 USB stick with a local AI chatbot that runs offline on Windows, Mac or Linux. Requirements, open questions and free alternatives.',
    twitterDescription: 'NoSignal AI review: a $29.99 USB stick with an offline local AI chatbot, manuals and US maps. Maker pages checked, not hands-on tested.',
    audience: 'People in the United States who want a ready-made local AI chatbot for outages or travel without setting one up themselves.',
    readTime: '4 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'NoSignal AI review',
    targetKeywords: [
      'nosignal ai review',
      'nosignal ai usb stick',
      'offline ai usb stick',
      'local ai usb drive',
      'offline ai chatbot usb',
      'portable local ai',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI is a USB stick that carries two open-weight Qwen models and runs them on the computer you plug it into, so, according to the maker, it chats fully offline with nothing to install.** It ships to US addresses only. This review rests on the maker’s public pages, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is NoSignal AI worth buying if you want local AI that works without a connection?',
        answer: 'It can make sense if you are in the US, have a computer with at least 8 GB of RAM and prefer a prepared stick over downloading models yourself. Free apps do the chat part too.',
        bullets: [
          'Check your computer first: macOS 14 or later, 64-bit Windows 10 or 11, or 64-bit Intel/AMD Linux.',
          'Plan on 16 GB of RAM if you want to use the larger Smart mode model.',
          'It does not work with a phone as far as the maker’s requirements go: it needs a computer.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get NoSignal AI',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What It Is',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: 'Price and Requirements',
        anchor: 'pricing',
      },
      {
        label: 'Privacy and Open Questions',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AI puts a local AI chatbot, offline manuals and US maps on a USB stick that runs on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'You plug it in, start it from the stick, and your computer writes the answers itself, according to the maker.',
          },
        ],
        items: [
          'Price, per the maker: $29.99 with free US shipping.',
          'On the stick: Qwen3.5 4B (Fast mode) and Qwen3.5 9B (Smart mode), survival guides, a manual library and street maps of all 50 states.',
          'Needs: a computer with a free USB-A or USB-C port; no GPU required.',
          'Offline: the maker says there is no activation, login or update check.',
          'Maker: NoSignal AI describes itself as an American company; no legal entity name or street address was found on the pages checked.',
          'Founder Nile Korobkov wrote to PromptQuorum about the product.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get NoSignal AI',
        content: [
          '**It is sold only through the maker’s own site and ships to US addresses only.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Website',
            Link: '[nosignalai.io](https://nosignalai.io)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Privacy policy](https://nosignalai.io/privacy)',
          },
          {
            Item: 'Returns',
            Link: '[Returns](https://nosignalai.io/returns)',
          },
          {
            Item: 'Disclaimer',
            Link: '[Disclaimer](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'The maker states delivery in 1 to 2 weeks. Refunds for unused items in original condition can be requested within 30 days of delivery; damaged or non-starting sticks are replaced.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'NoSignal AI',
        ],
        rows: [
          {
            Attribute: 'Form',
            'NoSignal AI': '32 GB USB stick with USB-A and USB-C, about 19.7 GB of content',
          },
          {
            Attribute: 'Current batch',
            'NoSignal AI': 'Content built on 16 November 2026',
          },
          {
            Attribute: 'Models',
            'NoSignal AI': 'Qwen3.5 4B and Qwen3.5 9B, open-weight, Apache 2.0 per the maker',
          },
          {
            Attribute: 'Runs on',
            'NoSignal AI': 'macOS 14+ (Apple silicon or Intel), Windows 10/11 64-bit, 64-bit Intel/AMD Linux (glibc 2.28+)',
          },
          {
            Attribute: 'RAM',
            'NoSignal AI': '8 GB minimum, 16 GB recommended for Smart mode',
          },
          {
            Attribute: 'GPU',
            'NoSignal AI': 'Not needed',
          },
          {
            Attribute: 'Works offline',
            'NoSignal AI': 'Yes, per the maker',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'What NoSignal AI Is',
        content: [
          '**It is a prepared USB stick: hardware with a chatbot app, two models and reference material already on it.** You open the start file for your operating system and chat in the app called NoSignal Offline AI. The maker says nothing has to be installed.',
          'Besides the chat there are survival sections (water, fire, first aid, shelter, food, power and radio, navigation, signaling), more than 80 schematics, public-domain manuals from US agencies, and offline street maps built from US Census Bureau TIGER/Line 2025 data with search and approximate driving directions.',
          'The models run on your computer, so speed depends on that computer. PromptQuorum has not used the stick and rates neither answer quality nor speed.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and Requirements',
        content: [
          '**The stick costs $29.99, per the maker, with free shipping inside the US.** The pages checked list no subscription. The maker does not sell it outside the US.',
          'What you pay for is the ready-made package. The same kind of open-weight models can be downloaded free with desktop apps, without the maps and manual library. The maker’s spec table also mentions about 14 GB of free space if the stick is copied to the computer, although it lists about 19.7 GB of content; ask before relying on a copy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Open Questions',
        content: [
          '**The maker says conversations stay on the computer the stick is plugged into and are not sent to its servers.** Buying it is a normal online order: checkout collects name, email, phone and shipping address. PromptQuorum did not inspect network traffic. What to weigh:',
        ],
        items: [
          'The maker calls it an open-source chatbot and names the model licence, but no public source repository for the stick’s app was found.',
          'No warranty period, legal entity name or street address was found on the pages checked.',
          'The maker’s disclaimer says the content is general guidance, not professional advice, and limits liability. In an emergency, call 911.',
          'The maker says the models’ own knowledge ends before early 2026 and the stick is not a live news source.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI vs. Alternatives',
        content: [
          'Three free desktop apps from the directory do the local chat part on your own computer.',
        ],
        columns: [
          'App',
          'Platforms',
          'Price model and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'NoSignal AI',
            Platforms: 'Windows, Mac, Linux',
            'Price model and license': 'Paid hardware; open-weight models',
            'Key difference': 'Ready-made stick with maps and manuals; US only',
          },
          {
            App: '[HilbertRaum](/power-local-llm/hilbertraum-review)',
            Platforms: 'Windows, Mac (Apple silicon), Linux',
            'Price model and license': 'Free, GPL-3.0-or-later',
            'Key difference': 'Portable workspace you can put on your own USB drive',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price model and license': 'Free, Apache 2.0 (variant)',
            'Key difference': 'Choose and download your own models',
          },
          {
            App: '[GPT4All](/power-local-llm/gpt4all-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price model and license': 'Free, MIT',
            'Key difference': 'Beginner-friendly, works on CPU only',
          },
        ],
        note: 'Features and prices change; check each project before deciding.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does the stick need internet at any point?',
            a: 'Not to run, per the maker: it does not activate, log in or update. You need a connection only to order it.',
          },
          {
            q: 'Will it work on an old laptop?',
            a: 'Only if it meets the requirements. Under 8 GB of RAM is below the stated minimum, and Smart mode is recommended with 16 GB.',
          },
          {
            q: 'Can it replace a GPS or a first aid course?',
            a: 'No. The maker calls its driving directions approximate and its guidance not professional advice.',
          },
          {
            q: 'Can I order it from Europe or Canada?',
            a: 'No. The maker ships to US addresses only, and the maps cover only the 50 states.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'NoSignal AI looks like a low-cost, convenient option for US buyers who want local AI and reference material ready on a stick, without picking models or setting up software.',
          'The reservations: nothing was tested by PromptQuorum, the company details are thin, no warranty period was found on the pages checked, and free apps cover the chat part if you are willing to download a model. Treat first aid and survival answers as something to check, not to act on blindly.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NoSignal AI website](https://nosignalai.io) — product, price, requirements.',
          '[NoSignal AI FAQ](https://nosignalai.io/faq) — models, offline use, privacy of chats.',
          '[NoSignal AI disclaimer](https://nosignalai.io/disclaimer) — model licence, liability limits.',
          '[NoSignal AI returns](https://nosignalai.io/returns) — refunds and replacements.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[HilbertRaum: Review](/power-local-llm/hilbertraum-review) — a portable, offline AI workspace.',
          '[Jan: Review](/power-local-llm/jan-review) — a free offline chat app.',
          '[GPT4All: Review](/power-local-llm/gpt4all-review) — a beginner-friendly local chat app.',
          '[The Complete Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-de.webp',
    title: 'NoSignal AI Test: Offline-KI-Chatbot auf einem USB-Stick',
    seoTitle: 'NoSignal AI Test: Lokaler KI-Chatbot auf dem USB-Stick',
    intro: 'NoSignal AI ist ein Stick mit USB-A und USB-C für 29,99 $, auf dem ein lokaler KI-Chatbot, Survival-Handbücher und US-Straßenkarten liegen. Er läuft auf Ihrem eigenen Windows-, Mac- oder Linux-Rechner. Dieser Test zeigt, was der Hersteller dokumentiert, was Sie brauchen, was offen bleibt und welche kostenlosen Apps sich zum Vergleich anbieten.',
    metaDescription: 'NoSignal AI: USB-Stick für 29,99 $ mit lokalem KI-Chatbot, offline auf Windows, Mac oder Linux. Anforderungen, offene Fragen und kostenlose Alternativen.',
    twitterDescription: 'NoSignal AI im Test: USB-Stick für 29,99 $ mit lokaler KI, Handbüchern und US-Karten. Herstellerseiten geprüft, nicht selbst getestet.',
    audience: 'Menschen in den USA, die für Ausfälle oder Reisen einen fertigen lokalen KI-Chatbot wollen, ohne ihn selbst einzurichten.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Einsteiger',
    affiliateDisclosure: false,
    primaryTerm: 'NoSignal AI Test',
    targetKeywords: [
      'nosignal ai test',
      'nosignal ai usb stick',
      'offline ki usb stick',
      'lokale ki usb stick',
      'offline ki chatbot',
      'portable lokale ki',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI ist ein USB-Stick mit zwei Qwen-Modellen mit offenen Gewichten, die auf dem angeschlossenen Rechner laufen; laut Hersteller chattet er damit vollständig offline, ohne Installation.** Geliefert wird nur an US-Adressen. Dieser Test stützt sich auf die öffentlichen Seiten des Herstellers, nicht auf eigene Erprobung.',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich NoSignal AI, wenn Sie lokale KI ohne Internetverbindung wollen?',
        answer: 'Er kann sinnvoll sein, wenn Sie in den USA sind, einen Rechner mit mindestens 8 GB RAM haben und lieber einen fertigen Stick nutzen, als Modelle selbst zu laden. Den Chat bieten auch kostenlose Apps.',
        bullets: [
          'Prüfen Sie zuerst Ihren Rechner: macOS 14 oder neuer, Windows 10 oder 11 (64 Bit) oder 64-Bit-Linux auf Intel/AMD.',
          'Für das größere Modell im Smart-Modus sollten Sie 16 GB RAM einplanen.',
          'Laut den Anforderungen des Herstellers braucht es einen Computer, ein Smartphone reicht nicht.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'NoSignal AI kaufen',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was es ist',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: 'Preis und Anforderungen',
        anchor: 'pricing',
      },
      {
        label: 'Datenschutz und offene Fragen',
        anchor: 'privacy',
      },
      {
        label: 'Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AI bringt einen lokalen KI-Chatbot, Offline-Handbücher und US-Karten auf einen USB-Stick, der auf Ihrem eigenen Rechner läuft.',
          },
          {
            type: 'plain-terms',
            text: 'Sie stecken ihn ein, starten ihn vom Stick, und laut Hersteller schreibt Ihr Computer die Antworten selbst.',
          },
        ],
        items: [
          'Preis laut Hersteller: 29,99 $ mit kostenlosem Versand innerhalb der USA.',
          'Auf dem Stick: Qwen3.5 4B (Fast-Modus) und Qwen3.5 9B (Smart-Modus), Survival-Anleitungen, eine Handbuchsammlung und Straßenkarten aller 50 Bundesstaaten.',
          'Voraussetzung: ein Computer mit freiem USB-A- oder USB-C-Anschluss; keine Grafikkarte nötig.',
          'Offline: Laut Hersteller gibt es keine Aktivierung, keine Anmeldung und keine Update-Prüfung.',
          'Anbieter: NoSignal AI bezeichnet sich als amerikanisches Unternehmen; ein Firmenname mit Rechtsform oder eine Anschrift waren auf den geprüften Seiten nicht zu finden.',
          'Gründer Nile Korobkov hat PromptQuorum wegen des Produkts angeschrieben.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'NoSignal AI kaufen',
        content: [
          '**Verkauft wird der Stick nur über die Website des Herstellers, Versand nur an US-Adressen.**',
        ],
        columns: [
          'Angebot',
          'Verweis',
        ],
        rows: [
          {
            Angebot: 'Website',
            Verweis: '[nosignalai.io](https://nosignalai.io)',
          },
          {
            Angebot: 'Datenschutzerklärung',
            Verweis: '[Datenschutzerklärung](https://nosignalai.io/privacy)',
          },
          {
            Angebot: 'Rückgabe',
            Verweis: '[Rückgabe](https://nosignalai.io/returns)',
          },
          {
            Angebot: 'Haftungsausschluss',
            Verweis: '[Haftungsausschluss](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'Der Hersteller nennt 1 bis 2 Wochen Lieferzeit. Für unbenutzte Ware im Originalzustand ist eine Erstattung innerhalb von 30 Tagen nach Lieferung möglich; beschädigte oder nicht startende Sticks werden ersetzt.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'NoSignal AI',
        ],
        rows: [
          {
            Merkmal: 'Bauform',
            'NoSignal AI': '32-GB-Stick mit USB-A und USB-C, rund 19,7 GB Inhalt',
          },
          {
            Merkmal: 'Aktuelle Charge',
            'NoSignal AI': 'Inhaltsstand 16. November 2026',
          },
          {
            Merkmal: 'Modelle',
            'NoSignal AI': 'Qwen3.5 4B und Qwen3.5 9B, offene Gewichte, laut Hersteller Apache 2.0',
          },
          {
            Merkmal: 'Läuft auf',
            'NoSignal AI': 'macOS 14+ (Apple Silicon oder Intel), Windows 10/11 (64 Bit), 64-Bit-Linux auf Intel/AMD (glibc 2.28+)',
          },
          {
            Merkmal: 'Arbeitsspeicher',
            'NoSignal AI': 'mindestens 8 GB, 16 GB für den Smart-Modus empfohlen',
          },
          {
            Merkmal: 'Grafikkarte',
            'NoSignal AI': 'nicht nötig',
          },
          {
            Merkmal: 'Offline nutzbar',
            'NoSignal AI': 'laut Hersteller ja',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'Was NoSignal AI ist',
        content: [
          '**Es ist ein vorbereiteter USB-Stick: Hardware, auf der eine Chat-App, zwei Modelle und Nachschlagematerial bereits liegen.** Sie öffnen die Startdatei für Ihr Betriebssystem und chatten in der App namens NoSignal Offline AI. Laut Hersteller muss nichts installiert werden.',
          'Neben dem Chat gibt es Survival-Bereiche (Wasser, Feuer, Erste Hilfe, Unterschlupf, Nahrung, Strom und Funk, Navigation, Signalgebung), mehr als 80 Schaltbilder und Skizzen, gemeinfreie Handbücher von US-Behörden und Offline-Straßenkarten aus den TIGER/Line-Daten 2025 des US Census Bureau mit Suche und ungefährer Fahrtroute.',
          'Die Modelle laufen auf Ihrem Computer, das Tempo hängt also von ihm ab. PromptQuorum hat den Stick nicht benutzt und bewertet weder Antwortqualität noch Geschwindigkeit.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Anforderungen',
        content: [
          '**Der Stick kostet laut Hersteller 29,99 $, der Versand innerhalb der USA ist kostenlos.** Auf den geprüften Seiten ist kein Abo genannt. Außerhalb der USA verkauft der Hersteller nicht.',
          'Bezahlt wird das fertige Paket. Vergleichbare Modelle mit offenen Gewichten lassen sich mit Desktop-Apps kostenlos laden, dann ohne Karten und Handbücher. Die Spezifikation nennt außerdem rund 14 GB freien Speicher, falls man den Stick auf den Rechner kopiert, obwohl rund 19,7 GB Inhalt angegeben sind; fragen Sie nach, bevor Sie auf eine Kopie setzen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und offene Fragen',
        content: [
          '**Laut Hersteller bleiben Unterhaltungen auf dem Computer, in dem der Stick steckt, und werden nicht an seine Server gesendet.** Der Kauf ist eine normale Online-Bestellung: Erfasst werden Name, E-Mail, Telefon und Lieferadresse. PromptQuorum hat den Netzwerkverkehr nicht geprüft. Zu bedenken:',
        ],
        items: [
          'Der Hersteller spricht von einem Open-Source-Chatbot und nennt die Modelllizenz, ein öffentliches Quellcode-Repository für die App des Sticks war aber nicht zu finden.',
          'Auf den geprüften Seiten waren weder Garantiezeit noch Rechtsform oder Anschrift zu finden.',
          'Laut Haftungsausschluss des Herstellers sind die Inhalte allgemeine Hinweise, keine fachliche Beratung, und die Haftung ist beschränkt. Wählen Sie im Notfall den Notruf (in den USA 911).',
          'Laut Hersteller endet das Wissen der Modelle vor Anfang 2026; der Stick ist keine aktuelle Nachrichtenquelle.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI im Vergleich zu Alternativen',
        content: [
          'Drei kostenlose Desktop-Apps aus dem Verzeichnis übernehmen den lokalen Chat auf Ihrem eigenen Rechner.',
        ],
        columns: [
          'App',
          'Plattformen',
          'Preismodell und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: 'NoSignal AI',
            Plattformen: 'Windows, Mac, Linux',
            'Preismodell und Lizenz': 'Kostenpflichtige Hardware; Modelle mit offenen Gewichten',
            Hauptunterschied: 'Fertiger Stick mit Karten und Handbüchern; nur USA',
          },
          {
            App: '[HilbertRaum](/de/power-local-llm/hilbertraum-review)',
            Plattformen: 'Windows, Mac (Apple Silicon), Linux',
            'Preismodell und Lizenz': 'Kostenlos, GPL-3.0-or-later',
            Hauptunterschied: 'Portabler Arbeitsbereich für den eigenen USB-Stick',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preismodell und Lizenz': 'Kostenlos, Apache 2.0 (Variante)',
            Hauptunterschied: 'Modelle selbst wählen und laden',
          },
          {
            App: '[GPT4All](/de/power-local-llm/gpt4all-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preismodell und Lizenz': 'Kostenlos, MIT',
            Hauptunterschied: 'Einsteigerfreundlich, läuft nur mit CPU',
          },
        ],
        note: 'Funktionen und Preise ändern sich; prüfen Sie jedes Projekt vor der Entscheidung.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Braucht der Stick irgendwann Internet?',
            a: 'Zum Betrieb laut Hersteller nicht: keine Aktivierung, Anmeldung oder Aktualisierung. Eine Verbindung brauchen Sie nur für die Bestellung.',
          },
          {
            q: 'Läuft er auf einem alten Laptop?',
            a: 'Nur wenn die Anforderungen erfüllt sind. Unter 8 GB RAM liegt unter dem genannten Minimum, für den Smart-Modus werden 16 GB empfohlen.',
          },
          {
            q: 'Ersetzt er ein Navi oder einen Erste-Hilfe-Kurs?',
            a: 'Nein. Der Hersteller nennt die Fahrtrouten ungefähr und die Hinweise keine fachliche Beratung.',
          },
          {
            q: 'Kann ich ihn aus Deutschland bestellen?',
            a: 'Nein. Geliefert wird nur an US-Adressen, und die Karten decken nur die 50 US-Bundesstaaten ab.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'NoSignal AI wirkt wie eine günstige, bequeme Lösung für Käufer in den USA, die lokale KI und Nachschlagewerke fertig auf einem Stick wollen, ohne Modelle auszuwählen oder Software einzurichten.',
          'Die Vorbehalte: PromptQuorum hat nichts selbst getestet, die Angaben zum Unternehmen sind dünn, auf den geprüften Seiten war keine Garantiezeit zu finden, und kostenlose Apps decken den Chat ab, wenn Sie selbst ein Modell laden. Prüfen Sie Antworten zu Erster Hilfe und Survival, statt ihnen blind zu folgen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von NoSignal AI](https://nosignalai.io) — Produkt, Preis, Anforderungen.',
          '[FAQ von NoSignal AI](https://nosignalai.io/faq) — Modelle, Offline-Nutzung, Datenschutz der Chats.',
          '[Haftungsausschluss von NoSignal AI](https://nosignalai.io/disclaimer) — Modelllizenz, Haftungsgrenzen.',
          '[Rückgabe bei NoSignal AI](https://nosignalai.io/returns) — Erstattung und Ersatz.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[HilbertRaum: Test](/de/power-local-llm/hilbertraum-review) — ein portabler Offline-KI-Arbeitsbereich.',
          '[Jan: Test](/de/power-local-llm/jan-review) — eine kostenlose Offline-Chat-App.',
          '[GPT4All: Test](/de/power-local-llm/gpt4all-review) — eine einsteigerfreundliche lokale Chat-App.',
          '[Das Verzeichnis für lokale LLM-Software](/de/directory) — weitere lokale KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-fr.webp',
    title: 'Test de NoSignal AI : un chatbot IA hors ligne sur clé USB',
    seoTitle: 'Test NoSignal AI : un chatbot d’IA locale sur clé USB',
    intro: 'NoSignal AI est une clé USB-A et USB-C à 29,99 $ qui contient un chatbot d’IA locale, des manuels de survie et des cartes routières des États-Unis. Elle fonctionne sur votre ordinateur Windows, Mac ou Linux. Ce test présente ce que documente le fabricant, la configuration requise, les points non vérifiés et les applications gratuites à comparer.',
    metaDescription: 'NoSignal AI : clé USB à 29,99 $ avec un chatbot d’IA locale, hors ligne sur Windows, Mac ou Linux. Configuration, questions ouvertes, alternatives.',
    twitterDescription: 'Test de NoSignal AI : une clé USB à 29,99 $ avec IA locale, manuels et cartes des États-Unis. Pages du fabricant vérifiées, pas d’essai direct.',
    audience: 'Les personnes aux États-Unis qui veulent un chatbot d’IA locale prêt à l’emploi pour les pannes ou les voyages, sans l’installer elles-mêmes.',
    readTime: '4 min de lecture',
    educationalLevel: 'Débutant',
    affiliateDisclosure: false,
    primaryTerm: 'test NoSignal AI',
    targetKeywords: [
      'nosignal ai avis',
      'nosignal ai clé usb',
      'clé usb ia hors ligne',
      'ia locale clé usb',
      'chatbot ia hors ligne',
      'ia locale portable',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI est une clé USB contenant deux modèles Qwen à poids ouverts qui s’exécutent sur l’ordinateur où on la branche : selon le fabricant, la conversation se fait entièrement hors ligne, sans installation.** La livraison est réservée aux adresses américaines. Ce test s’appuie sur les pages publiques du fabricant, pas sur un essai.',
    quickAnswerTop: {
      fr: {
        question: 'NoSignal AI vaut-il l’achat si vous voulez une IA locale sans connexion ?',
        answer: 'Cela peut se justifier si vous êtes aux États-Unis, disposez d’au moins 8 Go de RAM et préférez une clé prête à l’emploi au téléchargement de modèles. Des applications gratuites assurent aussi le chat.',
        bullets: [
          'Vérifiez d’abord votre ordinateur : macOS 14 ou plus, Windows 10 ou 11 64 bits, ou Linux 64 bits Intel/AMD.',
          'Prévoyez 16 Go de RAM pour le plus grand modèle du mode Smart.',
          'D’après la configuration indiquée, il faut un ordinateur, pas un téléphone.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Acheter NoSignal AI',
        anchor: 'get-it',
      },
      {
        label: 'En un coup d’œil',
        anchor: 'at-a-glance',
      },
      {
        label: 'Ce que c’est',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: 'Prix et configuration',
        anchor: 'pricing',
      },
      {
        label: 'Confidentialité et questions ouvertes',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AI réunit un chatbot d’IA locale, des manuels hors ligne et des cartes américaines sur une clé USB qui fonctionne sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous la branchez, la lancez depuis la clé, et selon le fabricant votre ordinateur rédige lui-même les réponses.',
          },
        ],
        items: [
          'Prix selon le fabricant : 29,99 $, livraison gratuite aux États-Unis.',
          'Sur la clé : Qwen3.5 4B (mode Fast) et Qwen3.5 9B (mode Smart), guides de survie, bibliothèque de manuels et cartes routières des 50 États.',
          'Il faut un ordinateur avec un port USB-A ou USB-C libre ; aucune carte graphique requise.',
          'Hors ligne : le fabricant indique qu’il n’y a ni activation, ni connexion, ni vérification de mise à jour.',
          'Éditeur : NoSignal AI se présente comme une entreprise américaine ; aucune raison sociale ni adresse postale n’a été trouvée sur les pages consultées.',
          'Le fondateur, Nile Korobkov, a écrit à PromptQuorum au sujet du produit.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Acheter NoSignal AI',
        content: [
          '**La clé est vendue uniquement sur le site du fabricant et livrée aux seules adresses américaines.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Lien: '[nosignalai.io](https://nosignalai.io)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité](https://nosignalai.io/privacy)',
          },
          {
            'Élément': 'Retours',
            Lien: '[Retours](https://nosignalai.io/returns)',
          },
          {
            'Élément': 'Avertissement',
            Lien: '[Avertissement](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'Le fabricant annonce une livraison en 1 à 2 semaines. Un article inutilisé et en état d’origine peut être remboursé dans les 30 jours suivant la livraison ; une clé endommagée ou qui ne démarre pas est remplacée.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        columns: [
          'Critère',
          'NoSignal AI',
        ],
        rows: [
          {
            'Critère': 'Format',
            'NoSignal AI': 'Clé de 32 Go USB-A et USB-C, environ 19,7 Go de contenu',
          },
          {
            'Critère': 'Lot actuel',
            'NoSignal AI': 'Contenu arrêté au 16 novembre 2026',
          },
          {
            'Critère': 'Modèles',
            'NoSignal AI': 'Qwen3.5 4B et Qwen3.5 9B, poids ouverts, Apache 2.0 selon le fabricant',
          },
          {
            'Critère': 'Systèmes',
            'NoSignal AI': 'macOS 14+ (Apple silicon ou Intel), Windows 10/11 64 bits, Linux 64 bits Intel/AMD (glibc 2.28+)',
          },
          {
            'Critère': 'Mémoire',
            'NoSignal AI': '8 Go minimum, 16 Go recommandés pour le mode Smart',
          },
          {
            'Critère': 'Carte graphique',
            'NoSignal AI': 'Inutile',
          },
          {
            'Critère': 'Fonctionne hors ligne',
            'NoSignal AI': 'Oui, selon le fabricant',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'Ce qu’est NoSignal AI',
        content: [
          '**C’est une clé USB préparée : du matériel contenant déjà une application de chat, deux modèles et de la documentation.** Vous ouvrez le fichier de démarrage de votre système et discutez dans l’application NoSignal Offline AI. Selon le fabricant, rien n’est à installer.',
          'S’y ajoutent des rubriques de survie (eau, feu, premiers secours, abri, nourriture, énergie et radio, orientation, signalisation), plus de 80 schémas, des manuels du domaine public d’agences américaines et des cartes hors ligne issues des données TIGER/Line 2025 du US Census Bureau, avec recherche et itinéraires approximatifs.',
          'Les modèles tournent sur votre ordinateur, la vitesse dépend donc de lui. PromptQuorum n’a pas utilisé la clé et n’évalue ni la qualité des réponses ni la rapidité.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et configuration',
        content: [
          '**La clé coûte 29,99 $ selon le fabricant, livraison gratuite aux États-Unis.** Les pages consultées ne mentionnent aucun abonnement. Elle n’est pas vendue hors des États-Unis.',
          'Vous payez un ensemble prêt à l’emploi. Des modèles comparables à poids ouverts se téléchargent gratuitement avec des applications de bureau, sans les cartes ni les manuels. La fiche technique mentionne aussi environ 14 Go d’espace libre en cas de copie sur l’ordinateur, alors qu’elle indique environ 19,7 Go de contenu : renseignez-vous avant de compter sur une copie.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et questions ouvertes',
        content: [
          '**Selon le fabricant, les conversations restent sur l’ordinateur où la clé est branchée et ne sont pas envoyées à ses serveurs.** L’achat est une commande en ligne classique : nom, e-mail, téléphone et adresse de livraison sont collectés. PromptQuorum n’a pas inspecté le trafic réseau. À prendre en compte :',
        ],
        items: [
          'Le fabricant parle d’un chatbot open source et indique la licence des modèles, mais aucun dépôt public du code de l’application n’a été trouvé.',
          'Aucune durée de garantie, raison sociale ni adresse postale n’a été trouvée sur les pages consultées.',
          'L’avertissement du fabricant précise qu’il s’agit d’indications générales, pas de conseils professionnels, et limite sa responsabilité. En cas d’urgence, appelez les secours (911 aux États-Unis).',
          'Selon le fabricant, les connaissances des modèles s’arrêtent avant début 2026 et la clé n’est pas une source d’actualités en direct.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI face aux alternatives',
        content: [
          'Trois applications de bureau gratuites de l’annuaire assurent le chat local sur votre propre ordinateur.',
        ],
        columns: [
          'Application',
          'Plateformes',
          'Modèle tarifaire et licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: 'NoSignal AI',
            Plateformes: 'Windows, Mac, Linux',
            'Modèle tarifaire et licence': 'Matériel payant ; modèles à poids ouverts',
            'Différence principale': 'Clé prête à l’emploi avec cartes et manuels ; États-Unis seulement',
          },
          {
            Application: '[HilbertRaum](/fr/power-local-llm/hilbertraum-review)',
            Plateformes: 'Windows, Mac (Apple silicon), Linux',
            'Modèle tarifaire et licence': 'Gratuit, GPL-3.0-or-later',
            'Différence principale': 'Espace portable à placer sur votre propre clé USB',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Modèle tarifaire et licence': 'Gratuit, Apache 2.0 (variante)',
            'Différence principale': 'Vous choisissez et téléchargez vos modèles',
          },
          {
            Application: '[GPT4All](/fr/power-local-llm/gpt4all-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Modèle tarifaire et licence': 'Gratuit, MIT',
            'Différence principale': 'Accessible aux débutants, fonctionne sur CPU seul',
          },
        ],
        note: 'Les fonctions et les prix évoluent ; vérifiez chaque projet avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'La clé a-t-elle besoin d’Internet à un moment ?',
            a: 'Pas pour fonctionner, selon le fabricant : ni activation, ni compte, ni mise à jour. La connexion ne sert qu’à la commander.',
          },
          {
            q: 'Fonctionne-t-elle sur un vieux portable ?',
            a: 'Seulement s’il respecte la configuration. Moins de 8 Go de RAM est sous le minimum indiqué, et 16 Go sont recommandés pour le mode Smart.',
          },
          {
            q: 'Remplace-t-elle un GPS ou une formation aux premiers secours ?',
            a: 'Non. Le fabricant qualifie ses itinéraires d’approximatifs et ses conseils de non professionnels.',
          },
          {
            q: 'Peut-on la commander depuis la France ?',
            a: 'Non. La livraison est réservée aux adresses américaines et les cartes ne couvrent que les 50 États.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'NoSignal AI paraît être une option peu coûteuse et pratique pour les acheteurs américains qui veulent une IA locale et de la documentation prêtes sur une clé, sans choisir de modèle ni installer de logiciel.',
          'Réserves : PromptQuorum n’a rien testé, les informations sur l’entreprise sont minces, aucune durée de garantie n’a été trouvée sur les pages consultées et des applications gratuites assurent le chat si vous téléchargez un modèle. Vérifiez les réponses de premiers secours et de survie au lieu de les suivre aveuglément.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de NoSignal AI](https://nosignalai.io) — produit, prix, configuration.',
          '[FAQ de NoSignal AI](https://nosignalai.io/faq) — modèles, usage hors ligne, confidentialité des échanges.',
          '[Avertissement de NoSignal AI](https://nosignalai.io/disclaimer) — licence des modèles, limites de responsabilité.',
          '[Retours chez NoSignal AI](https://nosignalai.io/returns) — remboursements et remplacements.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[HilbertRaum: Test](/fr/power-local-llm/hilbertraum-review) — un espace d’IA portable et hors ligne.',
          '[Jan: Test](/fr/power-local-llm/jan-review) — une application de chat hors ligne gratuite.',
          '[GPT4All: Test](/fr/power-local-llm/gpt4all-review) — une application de chat locale pour débutants.',
          '[L’annuaire complet des logiciels de LLM locaux](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-es.webp',
    title: 'NoSignal AI: chatbot de IA sin conexión en una memoria USB',
    seoTitle: 'Análisis de NoSignal AI: chatbot de IA local en un USB',
    intro: 'NoSignal AI es una memoria USB-A y USB-C de 29,99 $ que lleva un chatbot de IA local, manuales de supervivencia y mapas de carreteras de Estados Unidos. Funciona en tu propio ordenador con Windows, Mac o Linux. Este análisis recoge lo que documenta el fabricante, los requisitos, lo que queda sin verificar y las apps gratuitas con las que compararlo.',
    metaDescription: 'NoSignal AI: memoria USB de 29,99 $ con un chatbot de IA local que funciona sin conexión en Windows, Mac o Linux. Requisitos, dudas y alternativas.',
    twitterDescription: 'NoSignal AI: una memoria USB de 29,99 $ con IA local, manuales y mapas de EE. UU. Revisadas las páginas del fabricante, sin prueba propia.',
    audience: 'Personas en Estados Unidos que quieren un chatbot de IA local listo para apagones o viajes sin configurarlo ellas mismas.',
    readTime: '4 min de lectura',
    educationalLevel: 'Principiante',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de NoSignal AI',
    targetKeywords: [
      'nosignal ai opiniones',
      'nosignal ai usb',
      'usb con ia sin conexión',
      'ia local en usb',
      'chatbot de ia offline',
      'ia local portátil',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI es una memoria USB con dos modelos Qwen de pesos abiertos que se ejecutan en el ordenador donde la conectas; según el fabricante, chatea totalmente sin conexión y sin instalar nada.** Solo se envía a direcciones de Estados Unidos. Este análisis se basa en las páginas públicas del fabricante, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Merece la pena NoSignal AI si quieres IA local que funcione sin conexión?',
        answer: 'Puede tener sentido si estás en EE. UU., tienes al menos 8 GB de RAM y prefieres una memoria preparada a descargar modelos tú mismo. Las apps gratuitas también ofrecen el chat.',
        bullets: [
          'Comprueba antes tu equipo: macOS 14 o posterior, Windows 10 u 11 de 64 bits o Linux de 64 bits para Intel/AMD.',
          'Cuenta con 16 GB de RAM para el modelo mayor del modo Smart.',
          'Según los requisitos del fabricante hace falta un ordenador, no un teléfono.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Conseguir NoSignal AI',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: 'Precio y requisitos',
        anchor: 'pricing',
      },
      {
        label: 'Privacidad y dudas abiertas',
        anchor: 'privacy',
      },
      {
        label: 'Alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas',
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
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AI reúne un chatbot de IA local, manuales sin conexión y mapas de EE. UU. en una memoria USB que funciona en tu propio ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'La conectas, la arrancas desde la propia memoria y, según el fabricante, tu ordenador escribe las respuestas.',
          },
        ],
        items: [
          'Precio según el fabricante: 29,99 $ con envío gratuito dentro de EE. UU.',
          'En la memoria: Qwen3.5 4B (modo Fast) y Qwen3.5 9B (modo Smart), guías de supervivencia, una biblioteca de manuales y mapas de los 50 estados.',
          'Necesitas un ordenador con un puerto USB-A o USB-C libre; no hace falta tarjeta gráfica.',
          'Sin conexión: el fabricante afirma que no hay activación, inicio de sesión ni comprobación de actualizaciones.',
          'Fabricante: NoSignal AI se describe como una empresa estadounidense; no se encontró razón social ni dirección postal en las páginas revisadas.',
          'El fundador, Nile Korobkov, escribió a PromptQuorum sobre el producto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Conseguir NoSignal AI',
        content: [
          '**Solo se vende en la web del fabricante y únicamente se envía a direcciones de Estados Unidos.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Enlace: '[nosignalai.io](https://nosignalai.io)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad](https://nosignalai.io/privacy)',
          },
          {
            Elemento: 'Devoluciones',
            Enlace: '[Devoluciones](https://nosignalai.io/returns)',
          },
          {
            Elemento: 'Aviso legal',
            Enlace: '[Aviso legal](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'El fabricante indica una entrega en 1 o 2 semanas. Un artículo sin usar y en su estado original puede reembolsarse en los 30 días siguientes a la entrega; las memorias dañadas o que no arrancan se sustituyen.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Característica',
          'NoSignal AI',
        ],
        rows: [
          {
            'Característica': 'Formato',
            'NoSignal AI': 'Memoria de 32 GB con USB-A y USB-C, unos 19,7 GB de contenido',
          },
          {
            'Característica': 'Lote actual',
            'NoSignal AI': 'Contenido cerrado el 16 de noviembre de 2026',
          },
          {
            'Característica': 'Modelos',
            'NoSignal AI': 'Qwen3.5 4B y Qwen3.5 9B, pesos abiertos, Apache 2.0 según el fabricante',
          },
          {
            'Característica': 'Sistemas',
            'NoSignal AI': 'macOS 14+ (Apple silicon o Intel), Windows 10/11 de 64 bits, Linux de 64 bits Intel/AMD (glibc 2.28+)',
          },
          {
            'Característica': 'RAM',
            'NoSignal AI': '8 GB como mínimo, 16 GB recomendados para el modo Smart',
          },
          {
            'Característica': 'Tarjeta gráfica',
            'NoSignal AI': 'No necesaria',
          },
          {
            'Característica': 'Funciona sin conexión',
            'NoSignal AI': 'Sí, según el fabricante',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'Qué es NoSignal AI',
        content: [
          '**Es una memoria USB preparada: un aparato que ya trae una app de chat, dos modelos y material de consulta.** Abres el archivo de inicio de tu sistema y chateas en la app NoSignal Offline AI. Según el fabricante, no hay que instalar nada.',
          'Además del chat hay secciones de supervivencia (agua, fuego, primeros auxilios, refugio, comida, energía y radio, orientación y señales), más de 80 esquemas, manuales de dominio público de organismos estadounidenses y mapas sin conexión basados en los datos TIGER/Line 2025 de la Oficina del Censo, con búsqueda e indicaciones aproximadas.',
          'Los modelos se ejecutan en tu ordenador, así que la velocidad depende de él. PromptQuorum no ha usado la memoria y no valora ni la calidad de las respuestas ni la velocidad.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y requisitos',
        content: [
          '**La memoria cuesta 29,99 $ según el fabricante, con envío gratuito dentro de EE. UU.** En las páginas revisadas no figura ninguna suscripción. No se vende fuera de EE. UU.',
          'Pagas por el paquete ya preparado. Modelos parecidos de pesos abiertos pueden descargarse gratis con apps de escritorio, sin los mapas ni los manuales. La ficha técnica menciona además unos 14 GB de espacio libre si se copia al ordenador, aunque indica unos 19,7 GB de contenido; pregunta antes de contar con una copia.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y dudas abiertas',
        content: [
          '**Según el fabricante, las conversaciones se quedan en el ordenador donde está conectada la memoria y no se envían a sus servidores.** La compra es un pedido en línea normal: se recogen nombre, correo, teléfono y dirección de envío. PromptQuorum no ha inspeccionado el tráfico de red. A tener en cuenta:',
        ],
        items: [
          'El fabricante habla de un chatbot de código abierto y nombra la licencia de los modelos, pero no se encontró un repositorio público de la app de la memoria.',
          'En las páginas revisadas no se encontró plazo de garantía, razón social ni dirección postal.',
          'El aviso del fabricante dice que el contenido es orientación general, no asesoramiento profesional, y limita su responsabilidad. En una emergencia, llama a emergencias (911 en EE. UU.).',
          'Según el fabricante, el conocimiento de los modelos termina antes de comienzos de 2026 y la memoria no es una fuente de noticias en directo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI frente a las alternativas',
        content: [
          'Tres apps de escritorio gratuitas del directorio cubren el chat local en tu propio ordenador.',
        ],
        columns: [
          'App',
          'Plataformas',
          'Precio y licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: 'NoSignal AI',
            Plataformas: 'Windows, Mac, Linux',
            'Precio y licencia': 'Hardware de pago; modelos de pesos abiertos',
            'Diferencia principal': 'Memoria lista con mapas y manuales; solo EE. UU.',
          },
          {
            App: '[HilbertRaum](/es/power-local-llm/hilbertraum-review)',
            Plataformas: 'Windows, Mac (Apple silicon), Linux',
            'Precio y licencia': 'Gratis, GPL-3.0-or-later',
            'Diferencia principal': 'Espacio portátil que puedes poner en tu propio USB',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio y licencia': 'Gratis, Apache 2.0 (variante)',
            'Diferencia principal': 'Eliges y descargas tus modelos',
          },
          {
            App: '[GPT4All](/es/power-local-llm/gpt4all-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia principal': 'Fácil para principiantes, funciona solo con CPU',
          },
        ],
        note: 'Las funciones y los precios cambian; revisa cada proyecto antes de decidir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesita internet en algún momento?',
            a: 'Para funcionar no, según el fabricante: no se activa, no pide cuenta ni se actualiza. Solo necesitas conexión para pedirla.',
          },
          {
            q: '¿Funciona en un portátil antiguo?',
            a: 'Solo si cumple los requisitos. Menos de 8 GB de RAM queda por debajo del mínimo, y para el modo Smart se recomiendan 16 GB.',
          },
          {
            q: '¿Sustituye a un GPS o a un curso de primeros auxilios?',
            a: 'No. El fabricante califica sus indicaciones de ruta de aproximadas y su orientación de no profesional.',
          },
          {
            q: '¿Puedo pedirla desde España o Latinoamérica?',
            a: 'No. Solo se envía a direcciones de EE. UU. y los mapas cubren únicamente los 50 estados.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'NoSignal AI parece una opción económica y cómoda para compradores de EE. UU. que quieren IA local y material de consulta listos en una memoria, sin elegir modelos ni configurar programas.',
          'Las reservas: PromptQuorum no ha probado nada, hay pocos datos sobre la empresa, en las páginas revisadas no figura ninguna garantía y las apps gratuitas cubren el chat si descargas un modelo. Contrasta las respuestas de primeros auxilios y supervivencia en lugar de seguirlas a ciegas.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de NoSignal AI](https://nosignalai.io) — producto, precio y requisitos.',
          '[Preguntas frecuentes de NoSignal AI](https://nosignalai.io/faq) — modelos, uso sin conexión y privacidad de los chats.',
          '[Aviso legal de NoSignal AI](https://nosignalai.io/disclaimer) — licencia de los modelos y límites de responsabilidad.',
          '[Devoluciones de NoSignal AI](https://nosignalai.io/returns) — reembolsos y sustituciones.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[HilbertRaum: Análisis](/es/power-local-llm/hilbertraum-review) — un espacio de IA portátil y sin conexión.',
          '[Jan: Análisis](/es/power-local-llm/jan-review) — una app de chat gratuita sin conexión.',
          '[GPT4All: Análisis](/es/power-local-llm/gpt4all-review) — una app de chat local para principiantes.',
          '[El directorio completo de software para LLM locales](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-pt.webp',
    title: 'NoSignal AI: chatbot de IA offline em um pendrive',
    seoTitle: 'Análise do NoSignal AI: chatbot de IA local em pendrive',
    intro: 'O NoSignal AI é um pendrive USB-A e USB-C de US$ 29,99 com um chatbot de IA local, manuais de sobrevivência e mapas rodoviários dos Estados Unidos. Ele roda no seu próprio computador com Windows, Mac ou Linux. Esta análise mostra o que o fabricante documenta, os requisitos, o que segue sem verificação e apps gratuitos para comparar.',
    metaDescription: 'NoSignal AI: pendrive de US$ 29,99 com chatbot de IA local que funciona offline no Windows, Mac ou Linux. Requisitos, dúvidas e alternativas grátis.',
    twitterDescription: 'NoSignal AI: pendrive de US$ 29,99 com IA local, manuais e mapas dos EUA. Páginas do fabricante verificadas, sem teste próprio.',
    audience: 'Pessoas nos Estados Unidos que querem um chatbot de IA local pronto para quedas de rede ou viagens, sem configurar nada.',
    readTime: '4 min de leitura',
    educationalLevel: 'Iniciante',
    affiliateDisclosure: false,
    primaryTerm: 'análise do NoSignal AI',
    targetKeywords: [
      'nosignal ai análise',
      'nosignal ai pendrive',
      'pendrive com ia offline',
      'ia local em pendrive',
      'chatbot de ia offline',
      'ia local portátil',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**O NoSignal AI é um pendrive com dois modelos Qwen de pesos abertos que rodam no computador em que ele é conectado; segundo o fabricante, a conversa é totalmente offline e não exige instalação.** O envio é apenas para endereços nos EUA. Esta análise se baseia nas páginas públicas do fabricante, não em testes próprios.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena o NoSignal AI se você quer IA local sem conexão?',
        answer: 'Pode fazer sentido se você está nos EUA, tem pelo menos 8 GB de RAM e prefere um pendrive pronto a baixar modelos por conta própria. Apps gratuitos também fazem o chat.',
        bullets: [
          'Confira antes o computador: macOS 14 ou mais recente, Windows 10 ou 11 de 64 bits ou Linux de 64 bits para Intel/AMD.',
          'Planeje 16 GB de RAM para o modelo maior do modo Smart.',
          'Pelos requisitos do fabricante, é preciso um computador, não um celular.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Onde obter o NoSignal AI',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: 'Preço e requisitos',
        anchor: 'pricing',
      },
      {
        label: 'Privacidade e dúvidas em aberto',
        anchor: 'privacy',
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
        label: 'Leituras relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O NoSignal AI reúne um chatbot de IA local, manuais offline e mapas dos EUA em um pendrive que roda no seu próprio computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você conecta, inicia a partir do pendrive e, segundo o fabricante, o próprio computador escreve as respostas.',
          },
        ],
        items: [
          'Preço segundo o fabricante: US$ 29,99 com frete grátis dentro dos EUA.',
          'No pendrive: Qwen3.5 4B (modo Fast) e Qwen3.5 9B (modo Smart), guias de sobrevivência, biblioteca de manuais e mapas dos 50 estados.',
          'É preciso um computador com porta USB-A ou USB-C livre; não exige placa de vídeo.',
          'Offline: o fabricante afirma que não há ativação, login nem verificação de atualização.',
          'Fabricante: a NoSignal AI se descreve como uma empresa americana; não foram encontrados razão social nem endereço postal nas páginas consultadas.',
          'O fundador, Nile Korobkov, escreveu ao PromptQuorum sobre o produto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter o NoSignal AI',
        content: [
          '**Ele é vendido apenas no site do fabricante e enviado somente para endereços nos EUA.**',
        ],
        columns: [
          'Item',
          'Endereço',
        ],
        rows: [
          {
            Item: 'Site',
            'Endereço': '[nosignalai.io](https://nosignalai.io)',
          },
          {
            Item: 'Política de privacidade',
            'Endereço': '[Política de privacidade](https://nosignalai.io/privacy)',
          },
          {
            Item: 'Devoluções',
            'Endereço': '[Devoluções](https://nosignalai.io/returns)',
          },
          {
            Item: 'Aviso legal',
            'Endereço': '[Aviso legal](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'O fabricante informa entrega em 1 a 2 semanas. Itens sem uso e no estado original podem ser reembolsados em até 30 dias após a entrega; pendrives danificados ou que não iniciam são substituídos.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'NoSignal AI',
        ],
        rows: [
          {
            Atributo: 'Formato',
            'NoSignal AI': 'Pendrive de 32 GB com USB-A e USB-C, cerca de 19,7 GB de conteúdo',
          },
          {
            Atributo: 'Lote atual',
            'NoSignal AI': 'Conteúdo fechado em 16 de novembro de 2026',
          },
          {
            Atributo: 'Modelos',
            'NoSignal AI': 'Qwen3.5 4B e Qwen3.5 9B, pesos abertos, Apache 2.0 segundo o fabricante',
          },
          {
            Atributo: 'Sistemas',
            'NoSignal AI': 'macOS 14+ (Apple silicon ou Intel), Windows 10/11 de 64 bits, Linux de 64 bits Intel/AMD (glibc 2.28+)',
          },
          {
            Atributo: 'RAM',
            'NoSignal AI': 'mínimo de 8 GB, 16 GB recomendados para o modo Smart',
          },
          {
            Atributo: 'Placa de vídeo',
            'NoSignal AI': 'Não é necessária',
          },
          {
            Atributo: 'Funciona offline',
            'NoSignal AI': 'Sim, segundo o fabricante',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'O que é o NoSignal AI',
        content: [
          '**É um pendrive preparado: um dispositivo que já traz um app de chat, dois modelos e material de consulta.** Você abre o arquivo de inicialização do seu sistema e conversa no app NoSignal Offline AI. Segundo o fabricante, nada precisa ser instalado.',
          'Além do chat há seções de sobrevivência (água, fogo, primeiros socorros, abrigo, comida, energia e rádio, navegação e sinalização), mais de 80 esquemas, manuais em domínio público de órgãos dos EUA e mapas offline feitos com dados TIGER/Line 2025 do Census Bureau, com busca e rotas aproximadas.',
          'Os modelos rodam no seu computador, então a velocidade depende dele. O PromptQuorum não usou o pendrive e não avalia a qualidade das respostas nem a velocidade.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e requisitos',
        content: [
          '**O pendrive custa US$ 29,99 segundo o fabricante, com frete grátis dentro dos EUA.** As páginas consultadas não citam assinatura. Ele não é vendido fora dos EUA.',
          'O que se paga é o pacote pronto. Modelos parecidos de pesos abertos podem ser baixados de graça com apps de desktop, sem os mapas e manuais. A ficha técnica também cita cerca de 14 GB livres caso o conteúdo seja copiado para o computador, embora informe cerca de 19,7 GB de conteúdo; pergunte antes de contar com uma cópia.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e dúvidas em aberto',
        content: [
          '**Segundo o fabricante, as conversas ficam no computador em que o pendrive está e não são enviadas aos servidores dele.** A compra é um pedido on-line comum: são coletados nome, e-mail, telefone e endereço de entrega. O PromptQuorum não analisou o tráfego de rede. Pontos a considerar:',
        ],
        items: [
          'O fabricante fala em chatbot de código aberto e informa a licença dos modelos, mas não foi encontrado repositório público do app do pendrive.',
          'Não foram encontrados prazo de garantia, razão social nem endereço nas páginas consultadas.',
          'O aviso do fabricante diz que o conteúdo é orientação geral, não aconselhamento profissional, e limita a responsabilidade. Em emergência, ligue para o socorro (911 nos EUA).',
          'Segundo o fabricante, o conhecimento dos modelos termina antes do início de 2026 e o pendrive não é fonte de notícias ao vivo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI e as alternativas',
        content: [
          'Três apps de desktop gratuitos do diretório fazem o chat local no seu próprio computador.',
        ],
        columns: [
          'App',
          'Plataformas',
          'Preço e licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: 'NoSignal AI',
            Plataformas: 'Windows, Mac, Linux',
            'Preço e licença': 'Hardware pago; modelos de pesos abertos',
            'Principal diferença': 'Pendrive pronto com mapas e manuais; somente EUA',
          },
          {
            App: '[HilbertRaum](/pt/power-local-llm/hilbertraum-review)',
            Plataformas: 'Windows, Mac (Apple silicon), Linux',
            'Preço e licença': 'Grátis, GPL-3.0-or-later',
            'Principal diferença': 'Ambiente portátil para o seu próprio pendrive',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço e licença': 'Grátis, Apache 2.0 (variante)',
            'Principal diferença': 'Você escolhe e baixa os modelos',
          },
          {
            App: '[GPT4All](/pt/power-local-llm/gpt4all-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço e licença': 'Grátis, MIT',
            'Principal diferença': 'Fácil para iniciantes, roda só na CPU',
          },
        ],
        note: 'Recursos e preços mudam; confira cada projeto antes de decidir.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Ele precisa de internet em algum momento?',
            a: 'Para funcionar não, segundo o fabricante: não há ativação, conta nem atualização. A conexão só serve para fazer o pedido.',
          },
          {
            q: 'Funciona em um notebook antigo?',
            a: 'Só se atender aos requisitos. Menos de 8 GB de RAM fica abaixo do mínimo, e o modo Smart pede 16 GB como recomendação.',
          },
          {
            q: 'Substitui um GPS ou um curso de primeiros socorros?',
            a: 'Não. O fabricante chama as rotas de aproximadas e diz que a orientação não é profissional.',
          },
          {
            q: 'Dá para pedir do Brasil?',
            a: 'Não. O envio é apenas para endereços nos EUA e os mapas cobrem somente os 50 estados.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O NoSignal AI parece uma opção barata e prática para compradores nos EUA que querem IA local e material de consulta prontos em um pendrive, sem escolher modelos nem configurar programas.',
          'As ressalvas: o PromptQuorum não testou nada, há poucas informações sobre a empresa, não foi encontrado prazo de garantia nas páginas consultadas e apps gratuitos fazem o chat se você baixar um modelo. Confira as respostas sobre primeiros socorros e sobrevivência em vez de segui-las sem checar.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do NoSignal AI](https://nosignalai.io) — produto, preço e requisitos.',
          '[Perguntas frequentes do NoSignal AI](https://nosignalai.io/faq) — modelos, uso offline e privacidade das conversas.',
          '[Aviso legal do NoSignal AI](https://nosignalai.io/disclaimer) — licença dos modelos e limites de responsabilidade.',
          '[Devoluções do NoSignal AI](https://nosignalai.io/returns) — reembolsos e trocas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[HilbertRaum: Análise](/pt/power-local-llm/hilbertraum-review) — um ambiente de IA portátil e offline.',
          '[Jan: Análise](/pt/power-local-llm/jan-review) — um app de chat offline gratuito.',
          '[GPT4All: Análise](/pt/power-local-llm/gpt4all-review) — um app de chat local para iniciantes.',
          '[O diretório completo de software para LLMs locais](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-ja.webp',
    title: 'NoSignal AIレビュー：USBで動くオフラインAIチャット',
    seoTitle: 'NoSignal AIレビュー：USBで動くローカルAI',
    intro: 'NoSignal AIは、ローカルAIチャットボット、サバイバル資料、米国の道路地図を収めた29.99ドルのUSB-A・USB-C両対応スティックです。手持ちのWindows、Mac、Linuxパソコンで動きます。本記事ではメーカーの公開情報、必要な環境、未確認の点、比較すべき無料アプリをまとめます。',
    metaDescription: 'NoSignal AIは29.99ドルのUSBスティック型ローカルAI。Windows・Mac・Linuxでオフライン動作。必要環境、未確認の点、無料の代替アプリを解説します。',
    twitterDescription: 'NoSignal AIレビュー：ローカルAI、資料、米国地図を収めた29.99ドルのUSB。公開ページを確認、実機テストは未実施。',
    audience: '停電や旅行に備え、自分で設定せずに使えるローカルAIを求める米国在住の方。',
    readTime: '4分で読める',
    educationalLevel: '初心者',
    affiliateDisclosure: false,
    primaryTerm: 'NoSignal AI レビュー',
    targetKeywords: [
      'nosignal ai レビュー',
      'nosignal ai usb',
      'オフラインAI USB',
      'ローカルAI USBメモリ',
      'オフライン チャットボット',
      '持ち運べるローカルAI',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AIは、オープンウェイトのQwenモデル2つを収めたUSBスティックで、接続したパソコン上で動作します。メーカーによれば、インストール不要で完全オフラインのまま会話できます。** 発送先は米国内の住所のみです。本記事はメーカーの公開ページに基づくもので、実機テストはしていません。',
    quickAnswerTop: {
      ja: {
        question: '通信なしで使えるローカルAIとして、NoSignal AIは買う価値がありますか？',
        answer: '米国在住で、8GB以上のRAMを持つパソコンがあり、モデルを自分でダウンロードするより完成品を選びたいなら候補になります。チャット機能は無料アプリでも使えます。',
        bullets: [
          'まずパソコンを確認：macOS 14以降、64ビット版Windows 10/11、または64ビットIntel/AMD版Linux。',
          '大きいモデルを使うSmartモードには16GBのRAMを見込んでください。',
          'メーカーの要件上、スマートフォンではなくパソコンが必要です。',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: '結論',
        anchor: 'quick-answer',
      },
      {
        label: 'NoSignal AIの入手方法',
        anchor: 'get-it',
      },
      {
        label: '概要一覧',
        anchor: 'at-a-glance',
      },
      {
        label: '製品の内容',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: '価格と必要環境',
        anchor: 'pricing',
      },
      {
        label: 'プライバシーと未確認の点',
        anchor: 'privacy',
      },
      {
        label: '代替アプリ',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総合評価',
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
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AIは、ローカルAIチャットボット、オフライン資料、米国地図を1本のUSBにまとめ、手持ちのパソコンで動かす製品です。',
          },
          {
            type: 'plain-terms',
            text: '挿してUSB内から起動すると、メーカーによれば回答はパソコン自身が作ります。',
          },
        ],
        items: [
          'メーカーによる価格は29.99ドル、米国内は送料無料です。',
          '収録内容：Qwen3.5 4B（Fastモード）とQwen3.5 9B（Smartモード）、サバイバルガイド、マニュアル集、全50州の道路地図。',
          'USB-AかUSB-Cの空きポートがあるパソコンが必要で、GPUは不要です。',
          'オフライン：メーカーは認証、ログイン、更新確認はないと説明しています。',
          '提供元：NoSignal AIは米国の企業と説明していますが、確認したページでは法人名や住所は見つかりませんでした。',
          '創業者のNile Korobkov氏がこの製品についてPromptQuorumに連絡しました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'NoSignal AIの入手方法',
        content: [
          '**販売はメーカーの公式サイトのみで、発送先は米国内の住所に限られます。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': '公式サイト',
            'リンク': '[nosignalai.io](https://nosignalai.io)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[プライバシーポリシー](https://nosignalai.io/privacy)',
          },
          {
            '項目': '返品',
            'リンク': '[返品](https://nosignalai.io/returns)',
          },
          {
            '項目': '免責事項',
            'リンク': '[免責事項](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'メーカーは配達まで1〜2週間としています。未使用で元の状態の商品は配達後30日以内に返金を申請でき、破損品や起動しないスティックは交換されます。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概要一覧',
        columns: [
          '項目',
          'NoSignal AI',
        ],
        rows: [
          {
            '項目': '形状',
            'NoSignal AI': 'USB-AとUSB-Cを備えた32GBスティック、収録データ約19.7GB',
          },
          {
            '項目': '現行ロット',
            'NoSignal AI': '収録内容は2026年11月16日時点',
          },
          {
            '項目': 'モデル',
            'NoSignal AI': 'Qwen3.5 4BとQwen3.5 9B、オープンウェイト、メーカーによるとApache 2.0',
          },
          {
            '項目': '対応OS',
            'NoSignal AI': 'macOS 14以降（AppleシリコンまたはIntel）、64ビット版Windows 10/11、64ビットIntel/AMD版Linux（glibc 2.28以降）',
          },
          {
            '項目': 'RAM',
            'NoSignal AI': '最低8GB、Smartモードは16GB推奨',
          },
          {
            '項目': 'GPU',
            'NoSignal AI': '不要',
          },
          {
            '項目': 'オフライン動作',
            'NoSignal AI': 'メーカーによると可能',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'NoSignal AIとは',
        content: [
          '**チャットアプリ、2つのモデル、参考資料をあらかじめ入れた完成品のUSBスティックです。** 使うOS用の起動ファイルを開き、NoSignal Offline AIというアプリで会話します。メーカーによればインストールは不要です。',
          'チャットのほかに、水、火、応急手当、避難場所、食料、電源と無線、ナビゲーション、合図などのサバイバル項目、80点以上の図解、米国機関のパブリックドメインのマニュアル、米国国勢調査局のTIGER/Line 2025データによるオフライン地図（検索とおおよその経路案内付き）があります。',
          'モデルはパソコン上で動くため、速度は機種に左右されます。PromptQuorumは実物を使っておらず、回答の質や速度は評価していません。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '価格と必要環境',
        content: [
          '**価格はメーカーによると29.99ドルで、米国内は送料無料です。** 確認したページに月額料金の記載はありません。米国外では販売されていません。',
          '支払うのは完成品としての手軽さに対してです。同様のオープンウェイトモデルはデスクトップアプリで無料でダウンロードできますが、地図や資料は付きません。仕様表にはパソコンへコピーする場合の空き容量が約14GBともありますが、収録データは約19.7GBと記載されています。コピーを前提にするなら事前に問い合わせてください。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーと未確認の点',
        content: [
          '**メーカーによると、会話はスティックを挿したパソコンに留まり、同社のサーバーには送られません。** 購入は通常の通販で、氏名、メール、電話番号、配送先が収集されます。PromptQuorumは通信内容を調べていません。検討すべき点は次のとおりです。',
        ],
        items: [
          'メーカーはオープンソースのチャットボットと呼び、モデルのライセンスも示していますが、アプリの公開ソースは見つかりませんでした。',
          '確認したページには保証期間、法人名、住所の記載がありませんでした。',
          '免責事項では、内容は一般的な案内で専門的助言ではないとされ、責任も制限されています。緊急時は救急へ連絡してください（米国では911）。',
          'メーカーによると、モデルの知識は2026年初頭より前で終わっており、最新ニュースの情報源ではありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AIと代替アプリの比較',
        content: [
          'ディレクトリ掲載の無料デスクトップアプリ3つでも、手持ちのパソコンでローカルチャットができます。',
        ],
        columns: [
          'アプリ',
          '対応環境',
          '価格とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'NoSignal AI',
            '対応環境': 'Windows、Mac、Linux',
            '価格とライセンス': '有料ハードウェア、オープンウェイトモデル',
            '主な違い': '地図と資料入りの完成品、米国限定',
          },
          {
            'アプリ': '[HilbertRaum](/ja/power-local-llm/hilbertraum-review)',
            '対応環境': 'Windows、Mac（Appleシリコン）、Linux',
            '価格とライセンス': '無料、GPL-3.0-or-later',
            '主な違い': '自分のUSBに入れて持ち運べる作業環境',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応環境': 'Windows、Mac、Linux',
            '価格とライセンス': '無料、Apache 2.0（派生版）',
            '主な違い': 'モデルを自分で選んで導入',
          },
          {
            'アプリ': '[GPT4All](/ja/power-local-llm/gpt4all-review)',
            '対応環境': 'Windows、Mac、Linux',
            '価格とライセンス': '無料、MIT',
            '主な違い': '初心者向けで、CPUのみでも動作',
          },
        ],
        note: '機能や価格は変わるため、選ぶ前に各プロジェクトを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'どこかでインターネットが必要ですか？',
            a: 'メーカーによれば動作には不要で、認証もアカウントも更新もありません。必要なのは注文するときだけです。',
          },
          {
            q: '古いノートパソコンでも使えますか？',
            a: '要件を満たす場合に限ります。RAMが8GB未満だと最低条件に届かず、Smartモードは16GBが推奨です。',
          },
          {
            q: 'カーナビや応急手当の講習の代わりになりますか？',
            a: 'なりません。メーカー自身が経路案内はおおよそのもので、案内は専門的助言ではないとしています。',
          },
          {
            q: '日本から注文できますか？',
            a: 'できません。発送は米国内の住所のみで、地図も米国50州だけです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総合評価',
        content: [
          'NoSignal AIは、モデル選びや設定をせずに、ローカルAIと資料を1本で持ちたい米国の購入者にとって、手頃で便利な選択肢に見えます。',
          '留意点として、PromptQuorumは実機を試しておらず、企業情報は少なく、確認したページに保証の記載は見つかりませんでした。モデルを自分でダウンロードできるなら、チャットは無料アプリで足ります。応急手当やサバイバルの回答は鵜呑みにせず確認してください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[NoSignal AI公式サイト](https://nosignalai.io) — 製品、価格、必要環境。',
          '[NoSignal AI よくある質問](https://nosignalai.io/faq) — モデル、オフライン利用、会話のプライバシー。',
          '[NoSignal AI 免責事項](https://nosignalai.io/disclaimer) — モデルのライセンス、責任の制限。',
          '[NoSignal AI 返品案内](https://nosignalai.io/returns) — 返金と交換。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[HilbertRaum: レビュー](/ja/power-local-llm/hilbertraum-review) — 持ち運べるオフラインAI環境。',
          '[Jan: レビュー](/ja/power-local-llm/jan-review) — 無料のオフラインチャットアプリ。',
          '[GPT4All: レビュー](/ja/power-local-llm/gpt4all-review) — 初心者向けのローカルチャットアプリ。',
          '[ローカルLLMソフトウェア総合ディレクトリ](/ja/directory) — その他のローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-zh.webp',
    title: 'NoSignal AI 评测：装在 U 盘里的离线 AI 聊天机器人',
    seoTitle: 'NoSignal AI 评测：装在U盘里的离线本地 AI',
    intro: 'NoSignal AI 是一款售价 29.99 美元的 USB-A 与 USB-C 双接口 U 盘，内置本地 AI 聊天机器人、生存手册和美国道路地图，在你自己的 Windows、Mac 或 Linux 电脑上运行。本评测介绍厂商公开的信息、配置要求、尚未核实的内容以及可对比的免费应用。',
    metaDescription: 'NoSignal AI 是一款 29.99 美元的本地 AI U 盘，可在 Windows、Mac、Linux 上离线聊天。本文说明配置要求、待确认事项和免费替代应用。',
    twitterDescription: 'NoSignal AI 评测：29.99 美元的离线本地 AI U 盘，附手册和美国地图。已核对厂商页面，未做实机测试。',
    audience: '身在美国、希望在断网或出行时有现成本地 AI 可用而不想自行配置的用户。',
    readTime: '阅读约4分钟',
    educationalLevel: '入门',
    affiliateDisclosure: false,
    primaryTerm: 'NoSignal AI 评测',
    targetKeywords: [
      'nosignal ai 评测',
      'nosignal ai u盘',
      '离线AI U盘',
      '本地AI U盘',
      '离线聊天机器人',
      '便携本地AI',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI 是一款装有两个开放权重 Qwen 模型的 U 盘，模型在所插的电脑上运行；厂商称无需安装即可完全离线聊天。** 仅发货到美国地址。本评测基于厂商公开页面，并非实机测试。',
    quickAnswerTop: {
      zh: {
        question: '如果想要不联网也能用的本地 AI，NoSignal AI 值得买吗？',
        answer: '如果你在美国、电脑内存至少 8GB，并且宁愿买现成的 U 盘也不想自己下载模型，它可以考虑。聊天功能免费应用同样能做到。',
        bullets: [
          '先检查电脑：macOS 14 或更高版本、64 位 Windows 10/11，或 64 位 Intel/AMD Linux。',
          '若想使用 Smart 模式中较大的模型，建议准备 16GB 内存。',
          '按厂商要求，需要电脑，手机不在支持范围内。',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '购买 NoSignal AI',
        anchor: 'get-it',
      },
      {
        label: '要点一览',
        anchor: 'at-a-glance',
      },
      {
        label: '产品介绍',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: '价格与配置要求',
        anchor: 'pricing',
      },
      {
        label: '隐私与待确认事项',
        anchor: 'privacy',
      },
      {
        label: '替代方案',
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
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AI 把本地 AI 聊天机器人、离线手册和美国地图装进一个 U 盘，在你自己的电脑上运行。',
          },
          {
            type: 'plain-terms',
            text: '插上后从 U 盘启动，厂商称回答由你的电脑自行生成。',
          },
        ],
        items: [
          '厂商标价 29.99 美元，美国境内免运费。',
          'U 盘内容：Qwen3.5 4B（Fast 模式）和 Qwen3.5 9B（Smart 模式）、生存指南、手册库以及 50 个州的道路地图。',
          '需要带空闲 USB-A 或 USB-C 接口的电脑，不需要独立显卡。',
          '离线：厂商称没有激活、登录或更新检查。',
          '厂商：NoSignal AI 自称美国公司；在查阅的页面中未找到法定公司名称或街道地址。',
          '创始人 Nile Korobkov 就该产品联系过 PromptQuorum。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '购买 NoSignal AI',
        content: [
          '**只在厂商官网销售，且仅发往美国地址。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': '官网',
            '链接': '[nosignalai.io](https://nosignalai.io)',
          },
          {
            '项目': '隐私政策',
            '链接': '[隐私政策](https://nosignalai.io/privacy)',
          },
          {
            '项目': '退货说明',
            '链接': '[退货说明](https://nosignalai.io/returns)',
          },
          {
            '项目': '免责声明',
            '链接': '[免责声明](https://nosignalai.io/disclaimer)',
          },
        ],
        note: '厂商称 1 至 2 周送达。未使用且保持原状的商品可在送达后 30 天内申请退款；损坏或无法启动的 U 盘予以更换。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '要点一览',
        columns: [
          '属性',
          'NoSignal AI',
        ],
        rows: [
          {
            '属性': '形态',
            'NoSignal AI': '32GB U 盘，含 USB-A 和 USB-C 接口，内容约 19.7GB',
          },
          {
            '属性': '当前批次',
            'NoSignal AI': '内容截至 2026年11月16日',
          },
          {
            '属性': '模型',
            'NoSignal AI': 'Qwen3.5 4B 和 Qwen3.5 9B，开放权重，厂商称为 Apache 2.0 许可',
          },
          {
            '属性': '支持系统',
            'NoSignal AI': 'macOS 14+（Apple 芯片或 Intel）、64 位 Windows 10/11、64 位 Intel/AMD Linux（glibc 2.28+）',
          },
          {
            '属性': '内存',
            'NoSignal AI': '最低 8GB，Smart 模式建议 16GB',
          },
          {
            '属性': '显卡',
            'NoSignal AI': '不需要',
          },
          {
            '属性': '离线可用',
            'NoSignal AI': '厂商称可以',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'NoSignal AI 是什么',
        content: [
          '**它是一个预先配置好的 U 盘：硬件里已装好聊天应用、两个模型和参考资料。** 打开对应系统的启动文件，即可在名为 NoSignal Offline AI 的应用中聊天。厂商称无需安装任何东西。',
          '除聊天外，还有生存栏目（水、火、急救、庇护、食物、电力与无线电、导航、信号）、80 多幅示意图、美国政府机构的公有领域手册，以及基于美国人口普查局 TIGER/Line 2025 数据的离线地图，支持搜索和大致的驾车路线。',
          '模型在你的电脑上运行，速度取决于电脑性能。PromptQuorum 没有使用过该 U 盘，不评价回答质量或速度。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与配置要求',
        content: [
          '**厂商标价 29.99 美元，美国境内免运费。** 查阅的页面未提到订阅费。美国以外不销售。',
          '你购买的是现成的整套方案。类似的开放权重模型可以通过桌面应用免费下载，但不含地图和手册。厂商规格表还提到复制到电脑时需约 14GB 空间，而列出的内容约为 19.7GB；如打算复制使用，请先向厂商确认。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与待确认事项',
        content: [
          '**厂商称对话保留在插着 U 盘的电脑上，不会发送到其服务器。** 购买属于普通网购：结账时收集姓名、邮箱、电话和收货地址。PromptQuorum 未检查网络流量。需要权衡的几点：',
        ],
        items: [
          '厂商称其为开源聊天机器人并注明了模型许可，但未找到该 U 盘应用的公开源码仓库。',
          '查阅的页面中未找到保修期限、公司法定名称或地址。',
          '免责声明称内容仅为一般参考，并非专业建议，并限制了责任。紧急情况请拨打急救电话（美国为 911）。',
          '厂商称模型自身知识截止于 2026 年初之前，该 U 盘不是实时新闻来源。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI 与替代方案对比',
        content: [
          '目录中的三款免费桌面应用同样能在你自己的电脑上进行本地聊天。',
        ],
        columns: [
          '应用',
          '平台',
          '价格模式与许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'NoSignal AI',
            '平台': 'Windows、Mac、Linux',
            '价格模式与许可': '付费硬件；开放权重模型',
            '主要区别': '附地图和手册的现成 U 盘；仅限美国',
          },
          {
            '应用': '[HilbertRaum](/zh/power-local-llm/hilbertraum-review)',
            '平台': 'Windows、Mac（Apple 芯片）、Linux',
            '价格模式与许可': '免费，GPL-3.0-or-later',
            '主要区别': '可放到自备 U 盘的便携工作区',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Windows、Mac、Linux',
            '价格模式与许可': '免费，Apache 2.0（变体）',
            '主要区别': '自行选择并下载模型',
          },
          {
            '应用': '[GPT4All](/zh/power-local-llm/gpt4all-review)',
            '平台': 'Windows、Mac、Linux',
            '价格模式与许可': '免费，MIT',
            '主要区别': '适合新手，仅用 CPU 即可运行',
          },
        ],
        note: '功能和价格会变化，选择前请查看各项目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '使用过程中需要联网吗？',
            a: '厂商称运行无需联网：不激活、不登录、不更新。只有下单时需要网络。',
          },
          {
            q: '老旧笔记本能用吗？',
            a: '前提是满足配置要求。内存低于 8GB 达不到最低标准，Smart 模式建议 16GB。',
          },
          {
            q: '能代替导航仪或急救培训吗？',
            a: '不能。厂商自己说明驾车路线只是大致参考，内容不属于专业建议。',
          },
          {
            q: '中国大陆可以订购吗？',
            a: '不可以。仅发往美国地址，地图也只覆盖美国 50 个州。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '对于希望在一个 U 盘里备好本地 AI 和参考资料、又不想挑模型或配置软件的美国买家，NoSignal AI 看起来价格低、使用方便。',
          '保留意见：PromptQuorum 未做任何实测，公司信息较少，查阅的页面中未找到保修说明；如果愿意自己下载模型，免费应用就能完成聊天。急救和生存类回答请先核实，不要盲目照做。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[NoSignal AI 官网](https://nosignalai.io) — 产品、价格、配置要求。',
          '[NoSignal AI 常见问题](https://nosignalai.io/faq) — 模型、离线使用、对话隐私。',
          '[NoSignal AI 免责声明](https://nosignalai.io/disclaimer) — 模型许可、责任限制。',
          '[NoSignal AI 退货说明](https://nosignalai.io/returns) — 退款与更换。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[HilbertRaum: 评测](/zh/power-local-llm/hilbertraum-review) — 便携的离线 AI 工作区。',
          '[Jan: 评测](/zh/power-local-llm/jan-review) — 免费的离线聊天应用。',
          '[GPT4All: 评测](/zh/power-local-llm/gpt4all-review) — 适合新手的本地聊天应用。',
          '[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-ar.webp',
    title: 'مراجعة NoSignal AI: روبوت دردشة دون اتصال على فلاشة USB',
    seoTitle: 'مراجعة NoSignal AI: ذكاء اصطناعي محلي على فلاشة USB',
    intro: 'NoSignal AI فلاشة بمنفذي USB-A وUSB-C سعرها 29.99 دولاراً، عليها روبوت دردشة بذكاء اصطناعي محلي وأدلة نجاة وخرائط طرق للولايات المتحدة، وتعمل على حاسوبك بنظام Windows أو Mac أو Linux. تعرض هذه المراجعة ما توثقه الشركة، والمتطلبات، وما لم يتم التحقق منه، وتطبيقات مجانية للمقارنة.',
    metaDescription: 'NoSignal AI فلاشة بسعر 29.99 دولاراً عليها روبوت دردشة بذكاء اصطناعي محلي يعمل دون اتصال على Windows وMac وLinux. المتطلبات والأسئلة المفتوحة والبدائل.',
    twitterDescription: 'مراجعة NoSignal AI: فلاشة بسعر 29.99 دولاراً بذكاء اصطناعي محلي وأدلة وخرائط أمريكية. فُحصت صفحات الشركة دون اختبار فعلي.',
    audience: 'المقيمون في الولايات المتحدة الذين يريدون روبوت دردشة محلياً جاهزاً لانقطاع الشبكة أو السفر دون إعداده بأنفسهم.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'مبتدئ',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة NoSignal AI',
    targetKeywords: [
      'مراجعة nosignal ai',
      'فلاشة nosignal ai',
      'فلاشة ذكاء اصطناعي دون إنترنت',
      'ذكاء اصطناعي محلي على USB',
      'روبوت دردشة دون اتصال',
      'ذكاء اصطناعي محلي محمول',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI فلاشة تحمل نموذجين من Qwen بأوزان مفتوحة يعملان على الحاسوب الذي توصلها به، وتقول الشركة إنها تتحاور دون اتصال تماماً ودون تثبيت.** الشحن إلى عناوين داخل الولايات المتحدة فقط. تعتمد هذه المراجعة على صفحات الشركة المنشورة، لا على اختبار فعلي.',
    quickAnswerTop: {
      ar: {
        question: 'هل تستحق NoSignal AI الشراء إن كنت تريد ذكاءً اصطناعياً محلياً يعمل دون اتصال؟',
        answer: 'قد تكون مناسبة إن كنت في الولايات المتحدة ولديك حاسوب بذاكرة 8 جيجابايت على الأقل وتفضّل فلاشة جاهزة على تنزيل النماذج بنفسك. التطبيقات المجانية توفر الدردشة أيضاً.',
        bullets: [
          'تحقق من حاسوبك أولاً: macOS 14 أو أحدث، أو Windows 10 أو 11 بمعمارية 64 بت، أو Linux بمعمارية 64 بت لمعالجات Intel/AMD.',
          'خطط لذاكرة 16 جيجابايت إن أردت النموذج الأكبر في وضع Smart.',
          'وفق متطلبات الشركة تحتاج إلى حاسوب لا إلى هاتف.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على NoSignal AI',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو المنتج',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: 'السعر والمتطلبات',
        anchor: 'pricing',
      },
      {
        label: 'الخصوصية والأسئلة المفتوحة',
        anchor: 'privacy',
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
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'تجمع NoSignal AI روبوت دردشة محلياً وأدلة تعمل دون اتصال وخرائط أمريكية على فلاشة تعمل على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'توصلها وتشغّلها من الفلاشة، وتقول الشركة إن حاسوبك هو الذي يكتب الإجابات.',
          },
        ],
        items: [
          'السعر وفق الشركة: 29.99 دولاراً مع شحن مجاني داخل الولايات المتحدة.',
          'على الفلاشة: Qwen3.5 4B (وضع Fast) وQwen3.5 9B (وضع Smart) وأدلة نجاة ومكتبة كتيبات وخرائط طرق للولايات الخمسين.',
          'تحتاج إلى حاسوب بمنفذ USB-A أو USB-C شاغر، ولا يلزم معالج رسوميات.',
          'دون اتصال: تقول الشركة إنه لا تفعيل ولا تسجيل دخول ولا فحص للتحديثات.',
          'الشركة: تصف NoSignal AI نفسها بأنها شركة أمريكية، ولم يُعثر في الصفحات التي فُحصت على اسم قانوني أو عنوان بريدي.',
          'راسل المؤسس Nile Korobkov موقع PromptQuorum بشأن المنتج.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على NoSignal AI',
        content: [
          '**تُباع من موقع الشركة وحده وتُشحن إلى عناوين داخل الولايات المتحدة فقط.**',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'الموقع الرسمي',
            'الرابط': '[nosignalai.io](https://nosignalai.io)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة الخصوصية](https://nosignalai.io/privacy)',
          },
          {
            'العنصر': 'الإرجاع',
            'الرابط': '[الإرجاع](https://nosignalai.io/returns)',
          },
          {
            'العنصر': 'إخلاء المسؤولية',
            'الرابط': '[إخلاء المسؤولية](https://nosignalai.io/disclaimer)',
          },
        ],
        note: 'تذكر الشركة أن التوصيل يستغرق أسبوعاً إلى أسبوعين. يمكن استرداد ثمن المنتج غير المستعمل وبحالته الأصلية خلال 30 يوماً من التسليم، وتُستبدل الفلاشة التالفة أو التي لا تعمل.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'الخاصية',
          'NoSignal AI',
        ],
        rows: [
          {
            'الخاصية': 'الشكل',
            'NoSignal AI': 'فلاشة 32 جيجابايت بمنفذي USB-A وUSB-C ومحتوى بنحو 19.7 جيجابايت',
          },
          {
            'الخاصية': 'الدفعة الحالية',
            'NoSignal AI': 'المحتوى مُعد بتاريخ 16 نوفمبر 2026',
          },
          {
            'الخاصية': 'النماذج',
            'NoSignal AI': 'Qwen3.5 4B وQwen3.5 9B بأوزان مفتوحة، برخصة Apache 2.0 وفق الشركة',
          },
          {
            'الخاصية': 'أنظمة التشغيل',
            'NoSignal AI': 'macOS 14 فأحدث (Apple silicon أو Intel) وWindows 10/11 بمعمارية 64 بت وLinux بمعمارية 64 بت لمعالجات Intel/AMD (glibc 2.28 فأحدث)',
          },
          {
            'الخاصية': 'الذاكرة',
            'NoSignal AI': '8 جيجابايت حداً أدنى، ويُنصح بـ16 لوضع Smart',
          },
          {
            'الخاصية': 'معالج الرسوميات',
            'NoSignal AI': 'غير لازم',
          },
          {
            'الخاصية': 'العمل دون اتصال',
            'NoSignal AI': 'نعم وفق الشركة',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'ما هي NoSignal AI',
        content: [
          '**هي فلاشة مُعدّة مسبقاً: عتاد يحتوي تطبيق دردشة ونموذجين ومواد مرجعية.** تفتح ملف التشغيل الخاص بنظامك وتتحاور في تطبيق اسمه NoSignal Offline AI. وتقول الشركة إنه لا يلزم تثبيت أي شيء.',
          'إضافة إلى الدردشة توجد أقسام للنجاة (الماء والنار والإسعافات الأولية والمأوى والطعام والطاقة والراديو والملاحة والإشارات) وأكثر من 80 مخططاً وكتيبات من الملك العام صادرة عن جهات أمريكية وخرائط دون اتصال مبنية على بيانات TIGER/Line 2025 من مكتب الإحصاء الأمريكي، مع بحث وإرشادات قيادة تقريبية.',
          'تعمل النماذج على حاسوبك، لذا تتوقف السرعة عليه. لم يستخدم PromptQuorum الفلاشة ولا يقيّم جودة الإجابات ولا السرعة.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والمتطلبات',
        content: [
          '**سعر الفلاشة 29.99 دولاراً وفق الشركة مع شحن مجاني داخل الولايات المتحدة.** لا تذكر الصفحات التي فُحصت أي اشتراك. ولا تُباع خارج الولايات المتحدة.',
          'ما تدفع مقابله هو الحزمة الجاهزة. يمكن تنزيل نماذج مشابهة بأوزان مفتوحة مجاناً عبر تطبيقات سطح المكتب، دون الخرائط والكتيبات. وتذكر ورقة المواصفات أيضاً نحو 14 جيجابايت من المساحة الحرة عند النسخ إلى الحاسوب مع أنها تذكر محتوى بنحو 19.7 جيجابايت، فاسأل الشركة قبل الاعتماد على النسخ.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والأسئلة المفتوحة',
        content: [
          '**تقول الشركة إن المحادثات تبقى على الحاسوب الموصولة به الفلاشة ولا تُرسل إلى خوادمها.** الشراء طلب عادي عبر الإنترنت يُجمع فيه الاسم والبريد والهاتف وعنوان الشحن. لم يفحص PromptQuorum حركة الشبكة. ما ينبغي مراعاته:',
        ],
        items: [
          'تصفه الشركة بأنه روبوت مفتوح المصدر وتذكر رخصة النماذج، لكن لم يُعثر على مستودع علني لشيفرة تطبيق الفلاشة.',
          'لم يُعثر في الصفحات التي فُحصت على مدة ضمان أو اسم قانوني أو عنوان.',
          'يقول إخلاء المسؤولية إن المحتوى إرشاد عام لا مشورة مهنية، ويحدّ من مسؤولية الشركة. في الطوارئ اتصل بالإسعاف (911 في الولايات المتحدة).',
          'تقول الشركة إن معرفة النماذج تنتهي قبل مطلع 2026 وإن الفلاشة ليست مصدراً للأخبار المباشرة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI مقابل البدائل',
        content: [
          'ثلاثة تطبيقات مجانية لسطح المكتب من الدليل توفر الدردشة المحلية على حاسوبك.',
        ],
        columns: [
          'التطبيق',
          'المنصات',
          'السعر والرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': 'NoSignal AI',
            'المنصات': 'Windows وMac وLinux',
            'السعر والرخصة': 'عتاد مدفوع ونماذج بأوزان مفتوحة',
            'الفرق الأساسي': 'فلاشة جاهزة مع خرائط وكتيبات، داخل الولايات المتحدة فقط',
          },
          {
            'التطبيق': '[HilbertRaum](/ar/power-local-llm/hilbertraum-review)',
            'المنصات': 'Windows وMac (Apple silicon) وLinux',
            'السعر والرخصة': 'مجاني، GPL-3.0-or-later',
            'الفرق الأساسي': 'بيئة محمولة تضعها على فلاشتك',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Windows وMac وLinux',
            'السعر والرخصة': 'مجاني، Apache 2.0 (نسخة معدلة)',
            'الفرق الأساسي': 'تختار النماذج وتنزلها بنفسك',
          },
          {
            'التطبيق': '[GPT4All](/ar/power-local-llm/gpt4all-review)',
            'المنصات': 'Windows وMac وLinux',
            'السعر والرخصة': 'مجاني، MIT',
            'الفرق الأساسي': 'سهل للمبتدئين ويعمل على المعالج وحده',
          },
        ],
        note: 'تتغير المزايا والأسعار، فتحقق من كل مشروع قبل القرار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تحتاج إلى الإنترنت في أي مرحلة؟',
            a: 'ليس للتشغيل وفق الشركة: لا تفعيل ولا حساب ولا تحديث. تحتاج إلى الاتصال عند الطلب فقط.',
          },
          {
            q: 'هل تعمل على حاسوب محمول قديم؟',
            a: 'فقط إن استوفى المتطلبات. أقل من 8 جيجابايت دون الحد الأدنى، ويُنصح بـ16 لوضع Smart.',
          },
          {
            q: 'هل تغني عن جهاز ملاحة أو دورة إسعافات أولية؟',
            a: 'لا. تصف الشركة إرشادات القيادة بأنها تقريبية ومحتواها بأنه ليس مشورة مهنية.',
          },
          {
            q: 'هل يمكن طلبها من الدول العربية؟',
            a: 'لا. الشحن إلى عناوين أمريكية فقط والخرائط تغطي الولايات الخمسين وحدها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'تبدو NoSignal AI خياراً منخفض التكلفة ومريحاً للمشترين في الولايات المتحدة الذين يريدون ذكاءً اصطناعياً محلياً ومواد مرجعية جاهزة على فلاشة دون اختيار نماذج أو إعداد برامج.',
          'التحفظات: لم يختبر PromptQuorum شيئاً، ومعلومات الشركة قليلة، ولم يُعثر على ضمان في الصفحات التي فُحصت، والتطبيقات المجانية تكفي للدردشة إن نزّلت نموذجاً بنفسك. تحقق من إجابات الإسعافات والنجاة ولا تتبعها دون تدقيق.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع NoSignal AI](https://nosignalai.io) — المنتج والسعر والمتطلبات.',
          '[الأسئلة الشائعة لدى NoSignal AI](https://nosignalai.io/faq) — النماذج والعمل دون اتصال وخصوصية المحادثات.',
          '[إخلاء مسؤولية NoSignal AI](https://nosignalai.io/disclaimer) — رخصة النماذج وحدود المسؤولية.',
          '[الإرجاع لدى NoSignal AI](https://nosignalai.io/returns) — الاسترداد والاستبدال.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[HilbertRaum: مراجعة](/ar/power-local-llm/hilbertraum-review) — بيئة ذكاء اصطناعي محمولة تعمل دون اتصال.',
          '[Jan: مراجعة](/ar/power-local-llm/jan-review) — تطبيق دردشة مجاني دون اتصال.',
          '[GPT4All: مراجعة](/ar/power-local-llm/gpt4all-review) — تطبيق دردشة محلي للمبتدئين.',
          '[الدليل الكامل لبرمجيات النماذج اللغوية المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-17',
    dateModified: '2026-12-17',
    next_refresh_due: '2027-06-17',
    theme: 'Easiest Desktop Apps',
    heroImage: '/images/nosignal-ai-review-hero-ko.webp',
    title: 'NoSignal AI 리뷰: USB에 담긴 오프라인 AI 챗봇',
    seoTitle: 'NoSignal AI 리뷰: USB 로컬 AI 챗봇',
    intro: 'NoSignal AI는 로컬 AI 챗봇, 생존 매뉴얼, 미국 도로 지도를 담은 29.99달러짜리 USB-A·USB-C 겸용 스틱입니다. 자신의 Windows, Mac, Linux 컴퓨터에서 실행됩니다. 이 리뷰는 제조사가 공개한 내용, 요구 사양, 확인되지 않은 점, 비교할 만한 무료 앱을 정리합니다.',
    metaDescription: 'NoSignal AI는 29.99달러 USB 스틱형 로컬 AI로 Windows·Mac·Linux에서 오프라인 작동합니다. 요구 사양, 미확인 사항, 무료 대안을 정리했습니다.',
    twitterDescription: 'NoSignal AI 리뷰: 로컬 AI, 매뉴얼, 미국 지도를 담은 29.99달러 USB. 제조사 페이지 확인, 실사용 테스트는 하지 않음.',
    audience: '정전이나 여행에 대비해 직접 설정하지 않고 바로 쓰는 로컬 AI를 원하는 미국 거주자.',
    readTime: '4분 읽기',
    educationalLevel: '초급',
    affiliateDisclosure: false,
    primaryTerm: 'NoSignal AI 리뷰',
    targetKeywords: [
      'nosignal ai 리뷰',
      'nosignal ai usb',
      '오프라인 AI USB',
      '로컬 AI USB',
      '오프라인 챗봇',
      '휴대용 로컬 AI',
    ],
    current_models_mentioned: [
      'Qwen3.5 4B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'USB flash drive',
      'Mac with Apple silicon',
    ],
    leadAnswerBlock: '**NoSignal AI는 오픈 웨이트 Qwen 모델 두 개를 담은 USB 스틱으로, 꽂은 컴퓨터에서 모델이 실행됩니다. 제조사에 따르면 설치 없이 완전히 오프라인으로 대화할 수 있습니다.** 미국 주소로만 배송합니다. 이 리뷰는 제조사의 공개 페이지를 바탕으로 하며 실사용 테스트는 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: '인터넷 없이 쓰는 로컬 AI를 원한다면 NoSignal AI를 살 만한가요?',
        answer: '미국에 있고 RAM 8GB 이상 컴퓨터가 있으며 모델을 직접 내려받기보다 완성된 스틱을 원한다면 고려할 만합니다. 채팅은 무료 앱으로도 가능합니다.',
        bullets: [
          '먼저 컴퓨터를 확인하세요: macOS 14 이상, 64비트 Windows 10/11 또는 64비트 Intel/AMD Linux.',
          'Smart 모드의 큰 모델을 쓰려면 RAM 16GB를 고려하세요.',
          '제조사 요구 사양상 휴대전화가 아니라 컴퓨터가 필요합니다.',
        ],
        updatedDate: '2026-12-17',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'NoSignal AI 구매',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: '제품 설명',
        anchor: 'what-is-nosignal-ai',
      },
      {
        label: '가격과 요구 사양',
        anchor: 'pricing',
      },
      {
        label: '개인정보와 미확인 사항',
        anchor: 'privacy',
      },
      {
        label: '대안',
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
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'NoSignal AI는 로컬 AI 챗봇, 오프라인 매뉴얼, 미국 지도를 USB 하나에 담아 내 컴퓨터에서 실행합니다.',
          },
          {
            type: 'plain-terms',
            text: '꽂고 USB에서 실행하면, 제조사에 따르면 답변은 컴퓨터가 직접 만듭니다.',
          },
        ],
        items: [
          '제조사 기준 가격은 29.99달러이며 미국 내 배송은 무료입니다.',
          '구성: Qwen3.5 4B(Fast 모드)와 Qwen3.5 9B(Smart 모드), 생존 가이드, 매뉴얼 모음, 50개 주 도로 지도.',
          'USB-A 또는 USB-C 포트가 있는 컴퓨터가 필요하며 GPU는 필요 없습니다.',
          '오프라인: 제조사는 활성화, 로그인, 업데이트 확인이 없다고 말합니다.',
          '제조사: NoSignal AI는 스스로 미국 회사라고 소개하지만 확인한 페이지에서는 법인명이나 주소를 찾지 못했습니다.',
          '창업자 Nile Korobkov가 이 제품에 대해 PromptQuorum에 연락했습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'NoSignal AI 구매',
        content: [
          '**제조사 웹사이트에서만 판매하며 미국 주소로만 배송합니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '링크': '[nosignalai.io](https://nosignalai.io)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[개인정보 처리방침](https://nosignalai.io/privacy)',
          },
          {
            '항목': '반품',
            '링크': '[반품](https://nosignalai.io/returns)',
          },
          {
            '항목': '면책 고지',
            '링크': '[면책 고지](https://nosignalai.io/disclaimer)',
          },
        ],
        note: '제조사는 배송에 1~2주가 걸린다고 안내합니다. 미사용 원상태 제품은 배송 후 30일 이내 환불을 요청할 수 있고, 파손되었거나 실행되지 않는 스틱은 교환해 줍니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'NoSignal AI',
        ],
        rows: [
          {
            '항목': '형태',
            'NoSignal AI': 'USB-A·USB-C를 갖춘 32GB 스틱, 콘텐츠 약 19.7GB',
          },
          {
            '항목': '현재 생산분',
            'NoSignal AI': '콘텐츠 기준일 2026년 11월 16일',
          },
          {
            '항목': '모델',
            'NoSignal AI': 'Qwen3.5 4B와 Qwen3.5 9B, 오픈 웨이트, 제조사 기준 Apache 2.0',
          },
          {
            '항목': '지원 환경',
            'NoSignal AI': 'macOS 14+(Apple silicon 또는 Intel), 64비트 Windows 10/11, 64비트 Intel/AMD Linux(glibc 2.28+)',
          },
          {
            '항목': 'RAM',
            'NoSignal AI': '최소 8GB, Smart 모드는 16GB 권장',
          },
          {
            '항목': 'GPU',
            'NoSignal AI': '필요 없음',
          },
          {
            '항목': '오프라인 작동',
            'NoSignal AI': '제조사에 따르면 가능',
          },
        ],
      },
      whatIs: {
        id: 'what-is-nosignal-ai',
        title: 'NoSignal AI란',
        content: [
          '**채팅 앱, 모델 두 개, 참고 자료가 미리 담긴 완성형 USB 스틱입니다.** 운영체제에 맞는 시작 파일을 열고 NoSignal Offline AI 앱에서 대화합니다. 제조사에 따르면 설치할 것은 없습니다.',
          '채팅 외에 물, 불, 응급처치, 은신처, 식량, 전력과 무전, 길찾기, 신호 등의 생존 항목, 80개가 넘는 도해, 미국 기관의 퍼블릭 도메인 매뉴얼, 미국 인구조사국 TIGER/Line 2025 데이터로 만든 오프라인 지도(검색과 대략적인 운전 경로 포함)가 있습니다.',
          '모델은 사용자의 컴퓨터에서 실행되므로 속도는 컴퓨터에 달려 있습니다. PromptQuorum은 이 스틱을 사용해 보지 않았으며 답변 품질이나 속도를 평가하지 않습니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 요구 사양',
        content: [
          '**제조사 기준 가격은 29.99달러이며 미국 내 배송은 무료입니다.** 확인한 페이지에는 구독료 언급이 없습니다. 미국 밖에서는 판매하지 않습니다.',
          '비용은 완성된 패키지에 대한 것입니다. 비슷한 오픈 웨이트 모델은 데스크톱 앱으로 무료로 받을 수 있지만 지도와 매뉴얼은 없습니다. 사양표에는 컴퓨터로 복사할 경우 여유 공간 약 14GB라는 내용도 있는데 콘텐츠는 약 19.7GB로 표기되어 있으니, 복사해서 쓸 계획이라면 먼저 문의하세요.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 미확인 사항',
        content: [
          '**제조사에 따르면 대화는 스틱을 꽂은 컴퓨터에 남고 제조사 서버로 전송되지 않습니다.** 구매는 일반 온라인 주문이며 이름, 이메일, 전화번호, 배송 주소를 수집합니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다. 고려할 점:',
        ],
        items: [
          '제조사는 오픈소스 챗봇이라고 소개하고 모델 라이선스를 밝히지만, 스틱 앱의 공개 소스 저장소는 찾지 못했습니다.',
          '확인한 페이지에서 보증 기간, 법인명, 주소를 찾지 못했습니다.',
          '면책 고지에 따르면 내용은 일반적인 안내이며 전문 조언이 아니고 책임도 제한됩니다. 긴급 상황에서는 응급 전화(미국 911)에 연락하세요.',
          '제조사에 따르면 모델의 지식은 2026년 초 이전까지이며 이 스틱은 실시간 뉴스 출처가 아닙니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'NoSignal AI와 대안 비교',
        content: [
          '디렉터리의 무료 데스크톱 앱 세 가지도 내 컴퓨터에서 로컬 채팅을 제공합니다.',
        ],
        columns: [
          '앱',
          '플랫폼',
          '가격 방식과 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': 'NoSignal AI',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 방식과 라이선스': '유료 하드웨어, 오픈 웨이트 모델',
            '주요 차이': '지도와 매뉴얼이 담긴 완성형 스틱, 미국 한정',
          },
          {
            '앱': '[HilbertRaum](/ko/power-local-llm/hilbertraum-review)',
            '플랫폼': 'Windows, Mac(Apple silicon), Linux',
            '가격 방식과 라이선스': '무료, GPL-3.0-or-later',
            '주요 차이': '내 USB에 담을 수 있는 휴대용 작업 공간',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 방식과 라이선스': '무료, Apache 2.0(변형)',
            '주요 차이': '모델을 직접 골라 내려받음',
          },
          {
            '앱': '[GPT4All](/ko/power-local-llm/gpt4all-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 방식과 라이선스': '무료, MIT',
            '주요 차이': '초보자 친화적이며 CPU만으로도 작동',
          },
        ],
        note: '기능과 가격은 바뀔 수 있으니 결정 전에 각 프로젝트를 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어느 시점에 인터넷이 필요한가요?',
            a: '제조사에 따르면 실행에는 필요 없습니다. 활성화, 계정, 업데이트가 없으며 주문할 때만 연결하면 됩니다.',
          },
          {
            q: '오래된 노트북에서도 되나요?',
            a: '요구 사양을 충족해야 합니다. RAM 8GB 미만은 최소 사양에 못 미치며 Smart 모드는 16GB를 권장합니다.',
          },
          {
            q: '내비게이션이나 응급처치 교육을 대신할 수 있나요?',
            a: '아닙니다. 제조사도 운전 경로는 대략적이며 안내는 전문 조언이 아니라고 밝힙니다.',
          },
          {
            q: '한국에서 주문할 수 있나요?',
            a: '없습니다. 미국 주소로만 배송하며 지도도 미국 50개 주만 포함합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: [
          'NoSignal AI는 모델을 고르거나 소프트웨어를 설정하지 않고 로컬 AI와 참고 자료를 USB 하나에 갖추려는 미국 구매자에게 저렴하고 편리한 선택으로 보입니다.',
          '다만 PromptQuorum은 직접 시험하지 않았고, 회사 정보가 적으며, 확인한 페이지에서 보증 안내를 찾지 못했습니다. 모델을 직접 내려받을 수 있다면 채팅은 무료 앱으로 충분합니다. 응급처치와 생존 관련 답변은 그대로 따르지 말고 확인하세요.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[NoSignal AI 웹사이트](https://nosignalai.io) — 제품, 가격, 요구 사양.',
          '[NoSignal AI 자주 묻는 질문](https://nosignalai.io/faq) — 모델, 오프라인 사용, 대화 개인정보.',
          '[NoSignal AI 면책 고지](https://nosignalai.io/disclaimer) — 모델 라이선스, 책임 제한.',
          '[NoSignal AI 반품 안내](https://nosignalai.io/returns) — 환불과 교환.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[HilbertRaum: 리뷰](/ko/power-local-llm/hilbertraum-review) — 휴대용 오프라인 AI 작업 공간.',
          '[Jan: 리뷰](/ko/power-local-llm/jan-review) — 무료 오프라인 채팅 앱.',
          '[GPT4All: 리뷰](/ko/power-local-llm/gpt4all-review) — 초보자용 로컬 채팅 앱.',
          '[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
