// ReMynd Review: closed-source desktop app (Mac, Windows) that records screen and calls; searchable index stored on the user's computer by default (local first), some features use the maker's cloud AI (hybrid).
// Slug: remynd-review
// Companion to: screenpipe-review, dayflow-review, sentient-os-review
// Facts verified 2026-12-15 against remyndai.com (home + index.md, llms.txt, /pricing, /security, /privacy-policy, /about, /cli, /downloaded) and the HTTP headers of the ReMynd.dmg installer
// (Last-Modified 2026-12-02). Not hands-on tested. No version number is published by the maker. Stale-project warning is OFF (installer 2026-12-02).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-en.webp',
    title: 'ReMynd Review: Local-First Screen and Call Memory for Mac and Windows',
    seoTitle: 'ReMynd Review: Local-First Screen Memory for AI Agents',
    intro: 'ReMynd is a desktop app that records your screen and your calls and keeps the searchable index on your computer. This review covers how to get it, what stays local, what goes to its cloud AI and what to check first.',
    metaDescription: 'ReMynd review: Mac and Windows app that records your screen and calls, keeps the index on your computer and lets Claude Code or Codex query it. Not hands-on tested.',
    twitterDescription: 'ReMynd review: local-first screen and call memory for Mac and Windows. The index stays on your computer; some features use a cloud AI. Free plan available.',
    audience: 'Mac and Windows users who want a searchable memory of their screen and calls, and developers who want Claude Code or Codex to know what they worked on.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'remynd review',
      'remynd',
      'remynd mac',
      'screen memory app',
      'rewind alternative mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd is a closed-source desktop app for Mac and Windows that records your screen and your calls, keeps the searchable index on your computer by default and lets you or an agent such as Claude Code or Codex ask about that history.** We class it as hybrid, local first: some features send text to the maker’s cloud AI. The maker publishes no version number, so this review rests on its public pages and installer, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is ReMynd a local AI app?',
        answer: 'Partly, by design: recordings, extracted text and the search index stay on your computer by default, but some features, such as call summaries, send text to ReMynd’s cloud AI.',
        bullets: [
          'Turn off automatic call summaries in Settings to keep call transcripts on your computer.',
          'Turn on Claude Code or Codex under Settings → Integrations to query your history.',
          'Backup of screen video is off by default and comes with paid plans.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get ReMynd',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What ReMynd Is',
        anchor: 'what-is-remynd',
      },
      {
        label: 'Local First',
        anchor: 'local-first',
      },
      {
        label: 'Connect Your Agent',
        anchor: 'connect-agents',
      },
      {
        label: 'Price',
        anchor: 'pricing',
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
            text: 'ReMynd records your screen and your calls and lets you search that history or ask questions about it, with the index stored on your computer by default.',
          },
          {
            type: 'plain-terms',
            text: 'According to the maker, recordings and text stay on your computer unless a feature sends text to its cloud AI, such as automatic call summaries, which you can turn off.',
          },
        ],
        items: [
          'On your computer: recordings, extracted text and the searchable index; text recognition runs on the device.',
          'Sent to the cloud AI: call transcripts for summaries on every plan (can be turned off); screen text for the daily narrative on paid plans.',
          'Agents: Claude Code, Codex and Claude Desktop can query your history through a local command line and MCP server.',
          'Cost: a free plan; paid plans from $12 per month add cloud backup and written-up work sessions.',
          'Platforms: Mac (Apple silicon, macOS 15 or later) and Windows 11. Closed source.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get ReMynd',
        content: [
          '**Download the installer from the maker’s website.** The Mac download is a .dmg and asks for your email address first; the site also offers a Windows 11 installer.',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Installer (Mac and Windows)',
            Link: '[Download ReMynd](https://remyndai.com/downloaded/)',
          },
          {
            Item: 'Website',
            Link: '[remyndai.com](https://remyndai.com)',
          },
          {
            Item: 'Privacy policy',
            Link: '[ReMynd privacy policy](https://remyndai.com/privacy-policy/)',
          },
          {
            Item: 'Security page',
            Link: '[ReMynd security page](https://remyndai.com/security/)',
          },
        ],
        note: 'The Mac app needs an Apple silicon chip (M1 or later) and macOS 15 or later; Windows 11 runs on x64 or ARM64. The command line and the local MCP server ship inside the app and are switched on under Settings → Integrations. We found no RAM figure.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'ReMynd',
        ],
        rows: [
          {
            Attribute: 'Version',
            ReMynd: 'Not published; installer file dated 2 December 2026',
          },
          {
            Attribute: 'Last upstream update',
            ReMynd: '2 December 2026',
          },
          {
            Attribute: 'Type',
            ReMynd: 'Desktop app with CLI and MCP server',
          },
          {
            Attribute: 'Runs',
            ReMynd: 'Hybrid, local first',
          },
          {
            Attribute: 'Works with local LLMs',
            ReMynd: 'Via a connected agent; own summaries use cloud AI',
          },
          {
            Attribute: 'Platform',
            ReMynd: 'Mac (Apple silicon, macOS 15+), Windows 11',
          },
          {
            Attribute: 'License',
            ReMynd: 'Proprietary (closed source)',
          },
          {
            Attribute: 'Price',
            ReMynd: 'Free; paid plans from $12/month',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'What ReMynd Is',
        content: [
          '**ReMynd records what is on your screen and what is said on your calls, then lets you search it or ask questions about it.** It is made by M37 Inc., trading as Move37; the privacy policy says the company is based in the United States.',
          'Features the maker describes include:',
        ],
        items: [
          'Screen memory: text recognition makes what you read searchable, and Control + Space opens search or ask.',
          'Calls: Zoom, Google Meet, Microsoft Teams and Slack Huddles are recorded and transcribed into the same timeline.',
          'Agent access: a read-only `remynd` command and a local MCP server let Claude Code, Codex and Claude Desktop search your history.',
          'Controls: pause capture, delete frames, block apps or URLs; password managers are excluded by default.',
          'ReMynd Teams: a per-seat plan with a weekly report on busywork; the maker says it is not employee monitoring.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local First, Not Local Only',
        content: [
          '**Recordings, extracted text and the searchable index are stored on your computer by default, and text recognition runs on the device (Apple Vision on a Mac), according to the maker.** The maker itself calls the app local first, not local only.',
          'Some features send text to ReMynd’s cloud AI, which the security page says uses zero-retention endpoints: automatic call summaries on every plan (on by default, switchable in Settings), the daily narrative on paid plans and some invited free accounts (no in-app switch yet; the maker turns it off on request by email), searches phrased as questions, and web lookups of people and companies, where zero retention does not cover the search step. The maker adds that this text is not checked for passwords or keys first.',
          'An agent you connect can run on your own local LLM, but ReMynd’s own call summaries and reports still use its cloud AI. Backup of screen video is off by default; you can use ReMynd Storage or a private bucket of your own. The maker states it is not SOC 2 certified, has no independent penetration test yet and relies on FileVault or BitLocker for encryption at rest. Crash reports and usage events go to third-party services, listed on the security page.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Connect Claude Code, Codex or a Local LLM',
        content: [
          '**Agents reach your history through a read-only `remynd` command and a local MCP server, both switched on in the app.** These steps summarize the maker’s command line page; we did not run them.',
        ],
        numberedItems: [
          'Install ReMynd, grant screen-recording permission and let it record; there is nothing to search until it has been running.',
          'Open Settings → Integrations and turn on the Claude or the Codex & ChatGPT switch.',
          'In a terminal run `~/.local/bin/remynd status`, then a search such as `remynd search "design review"`, or let your agent call it.',
          'To keep the agent local, point it at a local LLM; ReMynd’s own call summaries still use its cloud AI.',
        ],
        note: 'ReMynd cannot recover work from before it was installed. The maker says the MCP server speaks over stdio and does not listen on the network.',
      },
      pricing: {
        id: 'pricing',
        title: 'Price and License',
        content: [
          '**ReMynd is free for the full app on your computer, and paid plans start at $12 per month.** Free covers capture, search and AI questions with no card and no cloud storage or sync. Personal is $12/month or $120/year with 100 GB of cloud storage; Professional is $20/month or $200/year with 500 GB. On Mac the paid plans also write up your work as named sessions. ReMynd Teams is $30 per seat.',
          'These are the maker’s USD prices from its pricing page. The software is closed source. The maker also offers 3 months of ReMynd Pro free to people with a school email.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd vs. Alternatives',
        content: [
          'These three directory entries are also memory or context tools for your computer.',
        ],
        columns: [
          'App',
          'Form',
          'Price and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'ReMynd',
            Form: 'Desktop app, Mac and Windows',
            'Price and license': 'Freemium, closed source',
            'Key difference': 'Screen and call memory',
          },
          {
            App: '[Screenpipe](/power-local-llm/screenpipe-review)',
            Form: 'Desktop app',
            'Price and license': 'Freemium, source-available',
            'Key difference': 'Local REST API and MCP',
          },
          {
            App: '[Dayflow](/power-local-llm/dayflow-review)',
            Form: 'Mac app',
            'Price and license': 'Freemium, MIT',
            'Key difference': 'Timeline of your workday',
          },
          {
            App: '[Sentient OS](/power-local-llm/sentient-os-review)',
            Form: 'Mac app',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'Reads notes, mail and files',
          },
        ],
        note: 'Details on the other tools come from our directory entries and their research and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is ReMynd free?',
            a: 'Yes, for the main app: the Free plan covers capture, search and AI questions on your computer with no card. Paid plans add cloud storage, and on Mac, written-up work sessions.',
          },
          {
            q: 'Does my screen content leave my computer?',
            a: 'By default the index and recordings stay on your computer. According to the maker, call transcripts go to its cloud AI for summaries unless you turn that off, paid plans send screen text for the daily narrative, and an agent you connect sends what it reads to its own provider. The security page has the full table.',
          },
          {
            q: 'Does it record private windows or password managers?',
            a: 'According to the maker, private and incognito windows in supported browsers are left out by default and password manager apps start on the exclusion list. You can exclude other apps and sites and pause capture at any time.',
          },
          {
            q: 'Does it run on an Intel Mac?',
            a: 'The maker’s download page says it needs an Apple silicon Mac (M1 or later) with macOS 15 or later. Windows 11 is supported on x64 and ARM64.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'ReMynd is worth a look if you want a searchable memory of your screen and calls that Claude Code or Codex can query, and you accept a hybrid design in which some features use a cloud AI.',
          'Before relying on it, switch off automatic call summaries if calls should stay on your computer, check the exclusion list and make sure FileVault or BitLocker is on. It records calls, so the people on them may need to agree. We have not tested the app ourselves.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[ReMynd](https://remyndai.com/) — product summary and FAQ.',
          '[Security](https://remyndai.com/security/) — what leaves your computer and who receives it.',
          '[Privacy policy](https://remyndai.com/privacy-policy/) — controller, location, vendors.',
          '[Pricing](https://remyndai.com/pricing/) — plans and prices.',
          '[ReMynd on the command line](https://remyndai.com/cli/) — CLI and agent setup.',
          '[Download page](https://remyndai.com/downloaded/) — installer, system requirements and file date.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Screenpipe Review](/power-local-llm/screenpipe-review) — a searchable history of your screen and audio.',
          '[Dayflow Review](/power-local-llm/dayflow-review) — a Mac timeline of your workday.',
          '[Sentient OS Review](/power-local-llm/sentient-os-review) — an on-device personal AI for the Mac.',
          '[Local AI App Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-de.webp',
    title: 'ReMynd Review: Lokal-first-Gedächtnis für Bildschirm und Anrufe auf Mac und Windows',
    seoTitle: 'ReMynd Review: Lokales Bildschirm-Gedächtnis für KI-Agenten',
    intro: 'ReMynd ist eine Desktop-App, die Ihren Bildschirm und Ihre Anrufe aufzeichnet und den durchsuchbaren Index auf Ihrem Computer hält. Diese Rezension zeigt, wie Sie die App erhalten, was lokal bleibt, was an die Cloud-KI geht und was Sie zuerst prüfen sollten.',
    metaDescription: 'ReMynd Review: App für Mac und Windows, die Bildschirm und Anrufe aufzeichnet, den Index lokal hält und Claude Code oder Codex abfragen lässt. Nicht getestet.',
    twitterDescription: 'ReMynd Review: Lokal-first-Gedächtnis für Bildschirm und Anrufe auf Mac und Windows. Der Index bleibt auf Ihrem Computer; manche Funktionen nutzen eine Cloud-KI. Gratis-Tarif.',
    audience: 'Mac- und Windows-Nutzer, die ein durchsuchbares Gedächtnis für Bildschirm und Anrufe wollen, und Entwickler, deren Claude Code oder Codex wissen soll, woran sie gearbeitet haben.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'remynd test',
      'remynd',
      'remynd mac',
      'bildschirm-gedächtnis app',
      'rewind alternative mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd ist eine Closed-Source-Desktop-App für Mac und Windows, die Ihren Bildschirm und Ihre Anrufe aufzeichnet, den durchsuchbaren Index standardmäßig auf Ihrem Computer hält und es Ihnen oder einem Agenten wie Claude Code oder Codex ermöglicht, Fragen zu diesem Verlauf zu stellen.** Wir stufen sie als hybrid, Lokal-first ein: Manche Funktionen senden Text an die Cloud-KI des Herstellers. Der Hersteller veröffentlicht keine Versionsnummer; diese Rezension stützt sich daher auf seine öffentlichen Seiten und den Installer, nicht auf einen eigenen Test.',
    quickAnswerTop: {
      de: {
        question: 'Ist ReMynd eine App für lokale KI?',
        answer: 'Teilweise, und zwar von Grund auf: Aufzeichnungen, extrahierter Text und der Suchindex bleiben standardmäßig auf Ihrem Computer, doch manche Funktionen, etwa Anruf-Zusammenfassungen, senden Text an die Cloud-KI von ReMynd.',
        bullets: [
          'Schalten Sie die automatischen Anruf-Zusammenfassungen in den Einstellungen aus, damit Anruf-Transkripte auf Ihrem Computer bleiben.',
          'Aktivieren Sie Claude Code oder Codex unter Einstellungen → Integrations, um Ihren Verlauf abzufragen.',
          'Die Sicherung des Bildschirmvideos ist standardmäßig aus und gehört zu den Bezahltarifen.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'ReMynd installieren',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was ReMynd ist',
        anchor: 'what-is-remynd',
      },
      {
        label: 'Lokal zuerst',
        anchor: 'local-first',
      },
      {
        label: 'Agenten verbinden',
        anchor: 'connect-agents',
      },
      {
        label: 'Preis',
        anchor: 'pricing',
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
            text: 'ReMynd zeichnet Ihren Bildschirm und Ihre Anrufe auf und lässt Sie diesen Verlauf durchsuchen oder Fragen dazu stellen; der Index liegt standardmäßig auf Ihrem Computer.',
          },
          {
            type: 'plain-terms',
            text: 'Laut Hersteller bleiben Aufzeichnungen und Text auf Ihrem Computer, solange keine Funktion Text an die Cloud-KI sendet, etwa die automatischen Anruf-Zusammenfassungen, die Sie ausschalten können.',
          },
        ],
        items: [
          'Auf Ihrem Computer: Aufzeichnungen, extrahierter Text und der durchsuchbare Index; die Texterkennung läuft auf dem Gerät.',
          'An die Cloud-KI gesendet: Anruf-Transkripte für Zusammenfassungen in jedem Tarif (abschaltbar); Bildschirmtext für die Tageschronik in Bezahltarifen.',
          'Agenten: Claude Code, Codex und Claude Desktop können Ihren Verlauf über eine lokale Befehlszeile und einen MCP-Server abfragen.',
          'Kosten: ein Gratis-Tarif; Bezahltarife ab $12 pro Monat bringen Cloud-Sicherung und ausformulierte Arbeitssitzungen.',
          'Plattformen: Mac (Apple Silicon, macOS 15 oder neuer) und Windows 11. Closed Source.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'ReMynd installieren',
        content: [
          '**Laden Sie den Installer von der Website des Herstellers herunter.** Der Mac-Download ist eine .dmg-Datei und fragt zuerst nach Ihrer E-Mail-Adresse; die Website bietet auch einen Installer für Windows 11.',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Installer (Mac und Windows)',
            Link: '[ReMynd herunterladen](https://remyndai.com/downloaded/)',
          },
          {
            Eintrag: 'Website',
            Link: '[remyndai.com](https://remyndai.com)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[Datenschutzerklärung von ReMynd](https://remyndai.com/privacy-policy/)',
          },
          {
            Eintrag: 'Sicherheitsseite',
            Link: '[Sicherheitsseite von ReMynd](https://remyndai.com/security/)',
          },
        ],
        note: 'Die Mac-App braucht einen Apple-Silicon-Chip (M1 oder neuer) und macOS 15 oder neuer; Windows 11 läuft auf x64 oder ARM64. Die Befehlszeile und der lokale MCP-Server sind in der App enthalten und werden unter Einstellungen → Integrations eingeschaltet. Eine RAM-Angabe haben wir nicht gefunden.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'ReMynd',
        ],
        rows: [
          {
            Merkmal: 'Version',
            ReMynd: 'Nicht veröffentlicht; Installer vom 2. Dezember 2026',
          },
          {
            Merkmal: 'Letztes Upstream-Update',
            ReMynd: '2. Dezember 2026',
          },
          {
            Merkmal: 'Typ',
            ReMynd: 'Desktop-App mit CLI und MCP-Server',
          },
          {
            Merkmal: 'Betrieb',
            ReMynd: 'Hybrid, Lokal-first',
          },
          {
            Merkmal: 'Funktioniert mit lokalen LLMs',
            ReMynd: 'Über einen Agenten; eigene Zusammenfassungen per Cloud-KI',
          },
          {
            Merkmal: 'Plattform',
            ReMynd: 'Mac (Apple Silicon, macOS 15+), Windows 11',
          },
          {
            Merkmal: 'Lizenz',
            ReMynd: 'Proprietär (Closed Source)',
          },
          {
            Merkmal: 'Preis',
            ReMynd: 'Gratis; Bezahltarife ab $12/Monat',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'Was ReMynd ist',
        content: [
          '**ReMynd zeichnet auf, was auf Ihrem Bildschirm zu sehen ist und was in Ihren Anrufen gesagt wird, und lässt Sie es durchsuchen oder Fragen dazu stellen.** Die App stammt von M37 Inc. (handelt als Move37); laut Datenschutzerklärung hat das Unternehmen seinen Sitz in den USA.',
          'Zu den Funktionen, die der Hersteller beschreibt, gehören:',
        ],
        items: [
          'Bildschirm-Gedächtnis: Texterkennung macht Gelesenes durchsuchbar, und Control + Leertaste öffnet Suche oder Frage.',
          'Anrufe: Zoom, Google Meet, Microsoft Teams und Slack Huddles werden aufgezeichnet und in dieselbe Zeitleiste transkribiert.',
          'Agentenzugriff: ein schreibgeschützter Befehl `remynd` und ein lokaler MCP-Server lassen Claude Code, Codex und Claude Desktop Ihren Verlauf durchsuchen.',
          'Kontrolle: Aufnahme pausieren, Frames löschen, Apps oder URLs sperren; Passwortmanager sind standardmäßig ausgeschlossen.',
          'ReMynd Teams: ein Tarif pro Platz mit wöchentlichem Bericht über Routinearbeit; laut Hersteller keine Mitarbeiterüberwachung.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Lokal zuerst, nicht nur lokal',
        content: [
          '**Aufzeichnungen, extrahierter Text und der durchsuchbare Index liegen standardmäßig auf Ihrem Computer, und die Texterkennung läuft laut Hersteller auf dem Gerät (Apple Vision auf dem Mac).** Der Hersteller nennt die App selbst lokal zuerst, nicht nur lokal.',
          'Manche Funktionen senden Text an die Cloud-KI von ReMynd, die laut Sicherheitsseite Endpunkte ohne Datenspeicherung nutzt: automatische Anruf-Zusammenfassungen in jedem Tarif (standardmäßig an, in den Einstellungen abschaltbar), die Tageschronik in Bezahltarifen und auf einigen eingeladenen Gratis-Konten (noch kein Schalter in der App; der Hersteller schaltet sie auf Anfrage per E-Mail ab), als Frage formulierte Suchen sowie Web-Recherchen zu Personen und Unternehmen, bei denen die Nulldatenspeicherung den Suchschritt nicht abdeckt. Der Hersteller ergänzt, dass dieser Text vorher nicht auf Passwörter oder Schlüssel geprüft wird.',
          'Ein verbundener Agent kann auf Ihrem eigenen lokalen LLM laufen, doch die Anruf-Zusammenfassungen und Berichte von ReMynd nutzen weiterhin die Cloud-KI. Die Sicherung des Bildschirmvideos ist standardmäßig aus; Sie können ReMynd Storage oder einen eigenen privaten Bucket verwenden. Laut Hersteller ist ReMynd nicht SOC-2-zertifiziert, hat noch keinen unabhängigen Penetrationstest durchlaufen und setzt für die Verschlüsselung im Ruhezustand auf FileVault oder BitLocker. Absturzberichte und Nutzungsereignisse gehen an Drittdienste, die auf der Sicherheitsseite aufgelistet sind.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Claude Code, Codex oder ein lokales LLM verbinden',
        content: [
          '**Agenten erreichen Ihren Verlauf über einen schreibgeschützten Befehl `remynd` und einen lokalen MCP-Server, die beide in der App eingeschaltet werden.** Diese Schritte fassen die Befehlszeilen-Seite des Herstellers zusammen; wir haben sie nicht ausgeführt.',
        ],
        numberedItems: [
          'Installieren Sie ReMynd, erteilen Sie die Berechtigung zur Bildschirmaufnahme und lassen Sie es aufzeichnen; ohne Laufzeit gibt es nichts zu durchsuchen.',
          'Öffnen Sie Einstellungen → Integrations und schalten Sie den Schalter für Claude oder für Codex & ChatGPT ein.',
          'Führen Sie im Terminal `~/.local/bin/remynd status` aus, dann eine Suche wie `remynd search "design review"`, oder lassen Sie Ihren Agenten den Befehl aufrufen.',
          'Damit der Agent lokal bleibt, richten Sie ihn auf ein lokales LLM; die Anruf-Zusammenfassungen von ReMynd nutzen weiterhin die Cloud-KI.',
        ],
        note: 'ReMynd kann keine Arbeit vor der Installation wiederherstellen. Laut Hersteller spricht der MCP-Server über stdio und lauscht nicht im Netzwerk.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Lizenz',
        content: [
          '**Die komplette App auf Ihrem Computer ist kostenlos, und Bezahltarife beginnen bei $12 pro Monat.** Gratis umfasst Aufzeichnung, Suche und KI-Fragen ohne Karte und ohne Cloud-Speicher oder Sync. Personal kostet $12/Monat oder $120/Jahr mit 100 GB Cloud-Speicher; Professional $20/Monat oder $200/Jahr mit 500 GB. Auf dem Mac formulieren die Bezahltarife Ihre Arbeit zusätzlich als benannte Sitzungen aus. ReMynd Teams kostet $30 pro Platz.',
          'Das sind die USD-Preise des Herstellers von dessen Preisseite. Die Software ist Closed Source. Der Hersteller bietet außerdem 3 Monate ReMynd Pro gratis für Personen mit Schul-E-Mail-Adresse.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd im Vergleich zu Alternativen',
        content: [
          'Diese drei Verzeichniseinträge sind ebenfalls Gedächtnis- oder Kontext-Tools für Ihren Computer.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: 'ReMynd',
            Form: 'Desktop-App, Mac und Windows',
            'Preis und Lizenz': 'Freemium, Closed Source',
            Hauptunterschied: 'Gedächtnis für Bildschirm und Anrufe',
          },
          {
            App: '[Screenpipe](/de/power-local-llm/screenpipe-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Freemium, Source-available',
            Hauptunterschied: 'Lokale REST-API und MCP',
          },
          {
            App: '[Dayflow](/de/power-local-llm/dayflow-review)',
            Form: 'Mac-App',
            'Preis und Lizenz': 'Freemium, MIT',
            Hauptunterschied: 'Zeitleiste Ihres Arbeitstags',
          },
          {
            App: '[Sentient OS](/de/power-local-llm/sentient-os-review)',
            Form: 'Mac-App',
            'Preis und Lizenz': 'Gratis, AGPL-3.0',
            Hauptunterschied: 'Liest Notizen, Mails und Dateien',
          },
        ],
        note: 'Angaben zu den anderen Tools stammen aus unseren Verzeichniseinträgen und deren Recherche und können sich ändern; prüfen Sie jedes Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist ReMynd kostenlos?',
            a: 'Ja, die Haupt-App: Der Gratis-Tarif umfasst Aufzeichnung, Suche und KI-Fragen auf Ihrem Computer ohne Karte. Bezahltarife bringen Cloud-Speicher und auf dem Mac ausformulierte Arbeitssitzungen.',
          },
          {
            q: 'Verlässt mein Bildschirminhalt meinen Computer?',
            a: 'Standardmäßig bleiben Index und Aufzeichnungen auf Ihrem Computer. Laut Hersteller gehen Anruf-Transkripte für Zusammenfassungen an die Cloud-KI, sofern Sie das nicht ausschalten; Bezahltarife senden Bildschirmtext für die Tageschronik, und ein verbundener Agent sendet, was er liest, an seinen eigenen Anbieter. Die Sicherheitsseite enthält die vollständige Tabelle.',
          },
          {
            q: 'Zeichnet es private Fenster oder Passwortmanager auf?',
            a: 'Laut Hersteller werden private und Inkognito-Fenster in unterstützten Browsern standardmäßig ausgelassen, und Passwortmanager stehen zu Beginn auf der Ausschlussliste. Sie können weitere Apps und Websites ausschließen und die Aufnahme jederzeit pausieren.',
          },
          {
            q: 'Läuft es auf einem Intel-Mac?',
            a: 'Laut der Download-Seite des Herstellers braucht es einen Apple-Silicon-Mac (M1 oder neuer) mit macOS 15 oder neuer. Windows 11 wird auf x64 und ARM64 unterstützt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'ReMynd ist einen Blick wert, wenn Sie ein durchsuchbares Gedächtnis für Bildschirm und Anrufe wollen, das Claude Code oder Codex abfragen können, und ein hybrides Design akzeptieren, in dem manche Funktionen eine Cloud-KI nutzen.',
          'Schalten Sie vor dem Einsatz die automatischen Anruf-Zusammenfassungen aus, wenn Anrufe auf Ihrem Computer bleiben sollen, prüfen Sie die Ausschlussliste und achten Sie darauf, dass FileVault oder BitLocker aktiv ist. Die App zeichnet Anrufe auf, daher müssen die Beteiligten unter Umständen zustimmen. Wir haben die App nicht selbst getestet.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[ReMynd](https://remyndai.com/) — Produktübersicht und FAQ.',
          '[Sicherheit](https://remyndai.com/security/) — was Ihren Computer verlässt und wer es erhält.',
          '[Datenschutzerklärung](https://remyndai.com/privacy-policy/) — Verantwortlicher, Standort, Dienstleister.',
          '[Preise](https://remyndai.com/pricing/) — Tarife und Preise.',
          '[ReMynd auf der Befehlszeile](https://remyndai.com/cli/) — CLI und Agenten-Einrichtung.',
          '[Download-Seite](https://remyndai.com/downloaded/) — Installer, Systemanforderungen und Dateidatum.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Screenpipe Review](/de/power-local-llm/screenpipe-review) — ein durchsuchbarer Verlauf von Bildschirm und Audio.',
          '[Dayflow Review](/de/power-local-llm/dayflow-review) — eine Mac-Zeitleiste Ihres Arbeitstags.',
          '[Sentient OS Review](/de/power-local-llm/sentient-os-review) — eine persönliche On-Device-KI für den Mac.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — mehr Tools für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-es.webp',
    title: 'Reseña de ReMynd: memoria local de pantalla y llamadas para Mac y Windows',
    seoTitle: 'Reseña de ReMynd: memoria de pantalla local para agentes',
    intro: 'ReMynd es una app de escritorio que graba tu pantalla y tus llamadas y guarda el índice de búsqueda en tu equipo. Esta reseña explica cómo conseguirla, qué se queda en local, qué va a su IA en la nube y qué revisar primero.',
    metaDescription: 'Reseña de ReMynd: app para Mac y Windows que graba pantalla y llamadas, guarda el índice en tu equipo y deja que Claude Code o Codex lo consulten. Sin pruebas propias.',
    twitterDescription: 'Reseña de ReMynd: memoria local de pantalla y llamadas para Mac y Windows. El índice se queda en tu equipo; algunas funciones usan una IA en la nube. Plan gratuito.',
    audience: 'Usuarios de Mac y Windows que quieren una memoria con búsqueda de su pantalla y sus llamadas, y desarrolladores que quieren que Claude Code o Codex sepan en qué trabajaron.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'reseña remynd',
      'remynd',
      'remynd mac',
      'app memoria de pantalla',
      'alternativa a rewind mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd es una app de escritorio de código cerrado para Mac y Windows que graba tu pantalla y tus llamadas, guarda por defecto el índice de búsqueda en tu equipo y permite que tú o un agente como Claude Code o Codex preguntéis por ese historial.** La clasificamos como híbrida, primero local: algunas funciones envían texto a la IA en la nube del fabricante. El fabricante no publica un número de versión, así que esta reseña se basa en sus páginas públicas y su instalador, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Es ReMynd una app de IA local?',
        answer: 'En parte, por diseño: las grabaciones, el texto extraído y el índice de búsqueda se quedan por defecto en tu equipo, pero algunas funciones, como los resúmenes de llamadas, envían texto a la IA en la nube de ReMynd.',
        bullets: [
          'Desactiva los resúmenes automáticos de llamadas en Ajustes para que las transcripciones se queden en tu equipo.',
          'Activa Claude Code o Codex en Ajustes → Integrations para consultar tu historial.',
          'La copia de seguridad del vídeo de pantalla viene desactivada y forma parte de los planes de pago.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Cómo conseguir ReMynd',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es ReMynd',
        anchor: 'what-is-remynd',
      },
      {
        label: 'Primero en local',
        anchor: 'local-first',
      },
      {
        label: 'Conectar tu agente',
        anchor: 'connect-agents',
      },
      {
        label: 'Precio',
        anchor: 'pricing',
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
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ReMynd graba tu pantalla y tus llamadas y te deja buscar en ese historial o preguntarle cosas, con el índice guardado por defecto en tu equipo.',
          },
          {
            type: 'plain-terms',
            text: 'Según el fabricante, las grabaciones y el texto se quedan en tu equipo salvo que una función envíe texto a su IA en la nube, como los resúmenes automáticos de llamadas, que puedes desactivar.',
          },
        ],
        items: [
          'En tu equipo: grabaciones, texto extraído e índice de búsqueda; el reconocimiento de texto se ejecuta en el dispositivo.',
          'Enviado a la IA en la nube: transcripciones de llamadas para resúmenes en todos los planes (se pueden desactivar); texto de pantalla para la crónica diaria en los planes de pago.',
          'Agentes: Claude Code, Codex y Claude Desktop pueden consultar tu historial con una línea de comandos local y un servidor MCP.',
          'Coste: plan gratuito; los planes de pago desde $12 al mes añaden copia en la nube y sesiones de trabajo redactadas.',
          'Plataformas: Mac (Apple silicon, macOS 15 o posterior) y Windows 11. Código cerrado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguir ReMynd',
        content: [
          '**Descarga el instalador desde el sitio web del fabricante.** La descarga para Mac es un .dmg y primero pide tu correo electrónico; el sitio también ofrece un instalador para Windows 11.',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Instalador (Mac y Windows)',
            Enlace: '[Descargar ReMynd](https://remyndai.com/downloaded/)',
          },
          {
            Elemento: 'Sitio web',
            Enlace: '[remyndai.com](https://remyndai.com)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de ReMynd](https://remyndai.com/privacy-policy/)',
          },
          {
            Elemento: 'Página de seguridad',
            Enlace: '[Página de seguridad de ReMynd](https://remyndai.com/security/)',
          },
        ],
        note: 'La app para Mac necesita un chip Apple silicon (M1 o posterior) y macOS 15 o posterior; Windows 11 funciona en x64 o ARM64. La línea de comandos y el servidor MCP local vienen dentro de la app y se activan en Ajustes → Integrations. No encontramos ninguna cifra de RAM.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Atributo',
          'ReMynd',
        ],
        rows: [
          {
            Atributo: 'Versión',
            ReMynd: 'No publicada; instalador del 2 de diciembre de 2026',
          },
          {
            Atributo: 'Última actualización del proyecto',
            ReMynd: '2 de diciembre de 2026',
          },
          {
            Atributo: 'Tipo',
            ReMynd: 'App de escritorio con CLI y servidor MCP',
          },
          {
            Atributo: 'Ejecución',
            ReMynd: 'Híbrida, primero local',
          },
          {
            Atributo: 'Funciona con LLM locales',
            ReMynd: 'Con un agente; sus resúmenes usan IA en la nube',
          },
          {
            Atributo: 'Plataforma',
            ReMynd: 'Mac (Apple silicon, macOS 15+), Windows 11',
          },
          {
            Atributo: 'Licencia',
            ReMynd: 'Propietaria (código cerrado)',
          },
          {
            Atributo: 'Precio',
            ReMynd: 'Gratis; planes de pago desde $12/mes',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'Qué es ReMynd',
        content: [
          '**ReMynd graba lo que hay en tu pantalla y lo que se dice en tus llamadas, y te deja buscarlo o preguntarle por ello.** La desarrolla M37 Inc., que opera como Move37; según la política de privacidad, la empresa tiene su sede en Estados Unidos.',
          'Entre las funciones que describe el fabricante están:',
        ],
        items: [
          'Memoria de pantalla: el reconocimiento de texto hace buscable lo que lees, y Control + Espacio abre la búsqueda o la pregunta.',
          'Llamadas: Zoom, Google Meet, Microsoft Teams y Slack Huddles se graban y transcriben en la misma línea de tiempo.',
          'Acceso para agentes: un comando `remynd` de solo lectura y un servidor MCP local permiten que Claude Code, Codex y Claude Desktop busquen en tu historial.',
          'Controles: pausar la captura, borrar fotogramas, bloquear apps o URL; los gestores de contraseñas están excluidos por defecto.',
          'ReMynd Teams: un plan por puesto con un informe semanal sobre tareas repetitivas; según el fabricante, no es vigilancia de empleados.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Primero en local, no solo en local',
        content: [
          '**Las grabaciones, el texto extraído y el índice de búsqueda se guardan por defecto en tu equipo, y el reconocimiento de texto se ejecuta en el dispositivo (Apple Vision en Mac), según el fabricante.** El propio fabricante la llama primero local, no solo local.',
          'Algunas funciones envían texto a la IA en la nube de ReMynd, que según la página de seguridad usa endpoints sin retención de datos: los resúmenes automáticos de llamadas en todos los planes (activados por defecto, se desactivan en Ajustes), la crónica diaria en los planes de pago y en algunas cuentas gratuitas invitadas (aún sin interruptor en la app; el fabricante la desactiva a petición por correo), las búsquedas formuladas como preguntas y las consultas web sobre personas y empresas, donde la retención cero no cubre el paso de búsqueda. El fabricante añade que ese texto no se revisa antes en busca de contraseñas o claves.',
          'Un agente que conectes puede ejecutarse con tu propio LLM local, pero los resúmenes de llamadas y los informes de ReMynd siguen usando su IA en la nube. La copia del vídeo de pantalla viene desactivada; puedes usar ReMynd Storage o un bucket privado propio. El fabricante indica que no tiene certificación SOC 2, que aún no ha pasado una prueba de penetración independiente y que depende de FileVault o BitLocker para el cifrado en reposo. Los informes de fallos y los eventos de uso van a servicios de terceros, que se listan en la página de seguridad.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Conectar Claude Code, Codex o un LLM local',
        content: [
          '**Los agentes acceden a tu historial mediante un comando `remynd` de solo lectura y un servidor MCP local, ambos activados en la app.** Estos pasos resumen la página de línea de comandos del fabricante; no los hemos ejecutado.',
        ],
        numberedItems: [
          'Instala ReMynd, concede el permiso de grabación de pantalla y déjalo grabar; no hay nada que buscar hasta que lleve un tiempo funcionando.',
          'Abre Ajustes → Integrations y activa el interruptor de Claude o el de Codex & ChatGPT.',
          'En una terminal ejecuta `~/.local/bin/remynd status` y después una búsqueda como `remynd search "design review"`, o deja que tu agente lo llame.',
          'Para que el agente siga siendo local, apúntalo a un LLM local; los resúmenes de llamadas de ReMynd siguen usando su IA en la nube.',
        ],
        note: 'ReMynd no puede recuperar trabajo anterior a su instalación. Según el fabricante, el servidor MCP habla por stdio y no escucha en la red.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y licencia',
        content: [
          '**La app completa en tu equipo es gratuita y los planes de pago empiezan en $12 al mes.** El plan gratuito incluye captura, búsqueda y preguntas a la IA, sin tarjeta y sin almacenamiento en la nube ni sincronización. Personal cuesta $12/mes o $120/año con 100 GB en la nube; Professional, $20/mes o $200/año con 500 GB. En Mac, los planes de pago también redactan tu trabajo como sesiones con nombre. ReMynd Teams cuesta $30 por puesto.',
          'Son los precios en USD del fabricante según su página de precios. El software es de código cerrado. El fabricante también ofrece 3 meses de ReMynd Pro gratis con un correo escolar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd frente a las alternativas',
        content: [
          'Estas tres fichas del directorio también son herramientas de memoria o de contexto para tu equipo.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: 'ReMynd',
            Formato: 'App de escritorio, Mac y Windows',
            'Precio y licencia': 'Freemium, código cerrado',
            'Diferencia clave': 'Memoria de pantalla y llamadas',
          },
          {
            App: '[Screenpipe](/es/power-local-llm/screenpipe-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Freemium, código disponible',
            'Diferencia clave': 'API REST local y MCP',
          },
          {
            App: '[Dayflow](/es/power-local-llm/dayflow-review)',
            Formato: 'App para Mac',
            'Precio y licencia': 'Freemium, MIT',
            'Diferencia clave': 'Línea de tiempo de tu jornada',
          },
          {
            App: '[Sentient OS](/es/power-local-llm/sentient-os-review)',
            Formato: 'App para Mac',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Lee notas, correos y archivos',
          },
        ],
        note: 'Los detalles de las otras herramientas proceden de nuestras fichas del directorio y su investigación y pueden cambiar; revisa cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿ReMynd es gratis?',
            a: 'Sí, la app principal: el plan gratuito incluye captura, búsqueda y preguntas a la IA en tu equipo, sin tarjeta. Los planes de pago añaden almacenamiento en la nube y, en Mac, sesiones de trabajo redactadas.',
          },
          {
            q: '¿El contenido de mi pantalla sale de mi equipo?',
            a: 'Por defecto, el índice y las grabaciones se quedan en tu equipo. Según el fabricante, las transcripciones de llamadas van a su IA en la nube para los resúmenes salvo que lo desactives, los planes de pago envían texto de pantalla para la crónica diaria y un agente que conectes envía lo que lee a su propio proveedor. La página de seguridad tiene la tabla completa.',
          },
          {
            q: '¿Graba ventanas privadas o gestores de contraseñas?',
            a: 'Según el fabricante, las ventanas privadas y de incógnito de los navegadores compatibles se omiten por defecto y los gestores de contraseñas empiezan en la lista de exclusión. Puedes excluir otras apps y sitios y pausar la captura en cualquier momento.',
          },
          {
            q: '¿Funciona en un Mac con Intel?',
            a: 'Según la página de descarga del fabricante, necesita un Mac con Apple silicon (M1 o posterior) y macOS 15 o posterior. Windows 11 es compatible en x64 y ARM64.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'ReMynd merece una mirada si quieres una memoria con búsqueda de tu pantalla y tus llamadas que Claude Code o Codex puedan consultar, y aceptas un diseño híbrido en el que algunas funciones usan una IA en la nube.',
          'Antes de depender de ella, desactiva los resúmenes automáticos de llamadas si quieres que las llamadas se queden en tu equipo, revisa la lista de exclusión y comprueba que FileVault o BitLocker esté activo. Graba llamadas, así que quizá las personas que participan deban dar su consentimiento. No hemos probado la app nosotros mismos.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[ReMynd](https://remyndai.com/) — resumen del producto y preguntas frecuentes.',
          '[Seguridad](https://remyndai.com/security/) — qué sale de tu equipo y quién lo recibe.',
          '[Política de privacidad](https://remyndai.com/privacy-policy/) — responsable, ubicación, proveedores.',
          '[Precios](https://remyndai.com/pricing/) — planes y precios.',
          '[ReMynd en la línea de comandos](https://remyndai.com/cli/) — CLI y configuración de agentes.',
          '[Página de descarga](https://remyndai.com/downloaded/) — instalador, requisitos del sistema y fecha del archivo.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Screenpipe](/es/power-local-llm/screenpipe-review) — un historial con búsqueda de tu pantalla y tu audio.',
          '[Reseña de Dayflow](/es/power-local-llm/dayflow-review) — una línea de tiempo de tu jornada en Mac.',
          '[Reseña de Sentient OS](/es/power-local-llm/sentient-os-review) — una IA personal en el dispositivo para Mac.',
          '[Directorio de apps de IA local](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-fr.webp',
    title: 'Test de ReMynd : mémoire locale de l’écran et des appels pour Mac et Windows',
    seoTitle: 'Test de ReMynd : mémoire d’écran locale pour agents IA',
    intro: 'ReMynd est une application de bureau qui enregistre votre écran et vos appels et garde l’index consultable sur votre ordinateur. Ce test explique comment l’obtenir, ce qui reste en local, ce qui part vers son IA cloud et ce qu’il faut vérifier d’abord.',
    metaDescription: 'Test de ReMynd : application Mac et Windows qui enregistre écran et appels, garde l’index sur votre ordinateur et laisse Claude Code ou Codex l’interroger. Non testée.',
    twitterDescription: 'Test de ReMynd : mémoire locale de l’écran et des appels pour Mac et Windows. L’index reste sur votre ordinateur ; certaines fonctions utilisent une IA cloud. Offre gratuite.',
    audience: 'Utilisateurs de Mac et Windows qui veulent une mémoire consultable de leur écran et de leurs appels, et développeurs qui veulent que Claude Code ou Codex sachent sur quoi ils ont travaillé.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'test remynd',
      'remynd',
      'remynd mac',
      'application mémoire d’écran',
      'alternative rewind mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd est une application de bureau propriétaire pour Mac et Windows qui enregistre votre écran et vos appels, garde par défaut l’index consultable sur votre ordinateur et permet à vous ou à un agent comme Claude Code ou Codex d’interroger cet historique.** Nous la classons comme hybride, local d’abord : certaines fonctions envoient du texte à l’IA cloud de l’éditeur. L’éditeur ne publie aucun numéro de version ; ce test s’appuie donc sur ses pages publiques et son installateur, pas sur un essai pratique.',
    quickAnswerTop: {
      fr: {
        question: 'ReMynd est-elle une application d’IA locale ?',
        answer: 'En partie, par conception : les enregistrements, le texte extrait et l’index restent par défaut sur votre ordinateur, mais certaines fonctions, comme les résumés d’appels, envoient du texte à l’IA cloud de ReMynd.',
        bullets: [
          'Désactivez les résumés automatiques d’appels dans les réglages pour garder les transcriptions sur votre ordinateur.',
          'Activez Claude Code ou Codex dans Réglages → Integrations pour interroger votre historique.',
          'La sauvegarde de la vidéo d’écran est désactivée par défaut et fait partie des offres payantes.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir ReMynd',
        anchor: 'get-it',
      },
      {
        label: 'En bref',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qu’est-ce que ReMynd',
        anchor: 'what-is-remynd',
      },
      {
        label: 'Local d’abord',
        anchor: 'local-first',
      },
      {
        label: 'Connecter votre agent',
        anchor: 'connect-agents',
      },
      {
        label: 'Prix',
        anchor: 'pricing',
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
            text: 'ReMynd enregistre votre écran et vos appels et vous laisse chercher dans cet historique ou l’interroger, avec l’index stocké par défaut sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Selon l’éditeur, enregistrements et texte restent sur votre ordinateur tant qu’une fonction n’envoie pas de texte à son IA cloud, comme les résumés automatiques d’appels, que vous pouvez désactiver.',
          },
        ],
        items: [
          'Sur votre ordinateur : enregistrements, texte extrait et index consultable ; la reconnaissance de texte s’exécute sur l’appareil.',
          'Envoyé à l’IA cloud : transcriptions d’appels pour les résumés sur toutes les offres (désactivable) ; texte d’écran pour le récit quotidien sur les offres payantes.',
          'Agents : Claude Code, Codex et Claude Desktop peuvent interroger votre historique via une ligne de commande locale et un serveur MCP.',
          'Coût : une offre gratuite ; les offres payantes à partir de $12 par mois ajoutent la sauvegarde cloud et des sessions de travail rédigées.',
          'Plateformes : Mac (Apple silicon, macOS 15 ou ultérieur) et Windows 11. Code propriétaire.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir ReMynd',
        content: [
          '**Téléchargez l’installateur sur le site de l’éditeur.** Le téléchargement Mac est un .dmg et demande d’abord votre adresse e-mail ; le site propose aussi un installateur pour Windows 11.',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Installateur (Mac et Windows)',
            Lien: '[Télécharger ReMynd](https://remyndai.com/downloaded/)',
          },
          {
            'Élément': 'Site web',
            Lien: '[remyndai.com](https://remyndai.com)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité de ReMynd](https://remyndai.com/privacy-policy/)',
          },
          {
            'Élément': 'Page de sécurité',
            Lien: '[Page de sécurité de ReMynd](https://remyndai.com/security/)',
          },
        ],
        note: 'L’application Mac exige une puce Apple silicon (M1 ou ultérieure) et macOS 15 ou ultérieur ; Windows 11 fonctionne en x64 ou ARM64. La ligne de commande et le serveur MCP local sont fournis dans l’application et s’activent dans Réglages → Integrations. Nous n’avons trouvé aucun chiffre de RAM.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En bref',
        columns: [
          'Attribut',
          'ReMynd',
        ],
        rows: [
          {
            Attribut: 'Version',
            ReMynd: 'Non publiée ; installateur du 2 décembre 2026',
          },
          {
            Attribut: 'Dernière mise à jour amont',
            ReMynd: '2 décembre 2026',
          },
          {
            Attribut: 'Type',
            ReMynd: 'Application de bureau avec CLI et serveur MCP',
          },
          {
            Attribut: 'Exécution',
            ReMynd: 'Hybride, local d’abord',
          },
          {
            Attribut: 'Compatible LLM locaux',
            ReMynd: 'Via un agent ; ses résumés utilisent l’IA cloud',
          },
          {
            Attribut: 'Plateforme',
            ReMynd: 'Mac (Apple silicon, macOS 15+), Windows 11',
          },
          {
            Attribut: 'Licence',
            ReMynd: 'Propriétaire (code fermé)',
          },
          {
            Attribut: 'Prix',
            ReMynd: 'Gratuit ; offres payantes dès $12/mois',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'Qu’est-ce que ReMynd',
        content: [
          '**ReMynd enregistre ce qui s’affiche sur votre écran et ce qui se dit dans vos appels, puis vous laisse le rechercher ou l’interroger.** Elle est éditée par M37 Inc., qui exerce sous le nom Move37 ; selon la politique de confidentialité, l’entreprise est basée aux États-Unis.',
          'Parmi les fonctions décrites par l’éditeur :',
        ],
        items: [
          'Mémoire d’écran : la reconnaissance de texte rend consultable ce que vous lisez, et Control + Espace ouvre la recherche ou la question.',
          'Appels : Zoom, Google Meet, Microsoft Teams et Slack Huddles sont enregistrés et transcrits dans la même chronologie.',
          'Accès des agents : une commande `remynd` en lecture seule et un serveur MCP local permettent à Claude Code, Codex et Claude Desktop de chercher dans votre historique.',
          'Contrôles : mettre la capture en pause, supprimer des images, bloquer des applications ou des URL ; les gestionnaires de mots de passe sont exclus par défaut.',
          'ReMynd Teams : une offre par poste avec un rapport hebdomadaire sur les tâches répétitives ; selon l’éditeur, ce n’est pas de la surveillance des employés.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local d’abord, pas seulement local',
        content: [
          '**Les enregistrements, le texte extrait et l’index consultable sont stockés par défaut sur votre ordinateur, et la reconnaissance de texte s’exécute sur l’appareil (Apple Vision sur Mac), selon l’éditeur.** L’éditeur lui-même la décrit comme local d’abord, pas seulement local.',
          'Certaines fonctions envoient du texte à l’IA cloud de ReMynd, qui, selon la page de sécurité, utilise des points d’accès sans conservation des données : les résumés automatiques d’appels sur toutes les offres (activés par défaut, désactivables dans les réglages), le récit quotidien sur les offres payantes et sur certains comptes gratuits invités (pas encore d’interrupteur dans l’application ; l’éditeur le coupe sur demande par e-mail), les recherches formulées comme des questions et les recherches web sur des personnes et des entreprises, où la conservation nulle ne couvre pas l’étape de recherche. L’éditeur précise que ce texte n’est pas vérifié au préalable pour y repérer des mots de passe ou des clés.',
          'Un agent que vous connectez peut s’exécuter sur votre propre LLM local, mais les résumés d’appels et les rapports de ReMynd utilisent toujours son IA cloud. La sauvegarde de la vidéo d’écran est désactivée par défaut ; vous pouvez utiliser ReMynd Storage ou un bucket privé à vous. L’éditeur indique ne pas être certifié SOC 2, ne pas avoir encore réalisé de test d’intrusion indépendant et s’appuyer sur FileVault ou BitLocker pour le chiffrement au repos. Les rapports de plantage et les événements d’usage vont à des services tiers, listés sur la page de sécurité.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Connecter Claude Code, Codex ou un LLM local',
        content: [
          '**Les agents accèdent à votre historique via une commande `remynd` en lecture seule et un serveur MCP local, tous deux activés dans l’application.** Ces étapes résument la page de ligne de commande de l’éditeur ; nous ne les avons pas exécutées.',
        ],
        numberedItems: [
          'Installez ReMynd, accordez l’autorisation d’enregistrement d’écran et laissez-le enregistrer ; il n’y a rien à chercher tant qu’il n’a pas tourné un moment.',
          'Ouvrez Réglages → Integrations et activez l’interrupteur Claude ou Codex & ChatGPT.',
          'Dans un terminal, lancez `~/.local/bin/remynd status`, puis une recherche comme `remynd search "design review"`, ou laissez votre agent l’appeler.',
          'Pour garder l’agent en local, pointez-le vers un LLM local ; les résumés d’appels de ReMynd utilisent toujours son IA cloud.',
        ],
        note: 'ReMynd ne peut pas récupérer le travail antérieur à son installation. Selon l’éditeur, le serveur MCP communique par stdio et n’écoute pas sur le réseau.',
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et licence',
        content: [
          '**L’application complète sur votre ordinateur est gratuite, et les offres payantes commencent à $12 par mois.** L’offre gratuite couvre la capture, la recherche et les questions à l’IA, sans carte et sans stockage cloud ni synchronisation. Personal coûte $12/mois ou $120/an avec 100 Go de stockage cloud ; Professional $20/mois ou $200/an avec 500 Go. Sur Mac, les offres payantes rédigent aussi votre travail en sessions nommées. ReMynd Teams coûte $30 par poste.',
          'Ce sont les prix en USD de l’éditeur, tirés de sa page de tarifs. Le logiciel est propriétaire. L’éditeur offre aussi 3 mois de ReMynd Pro aux personnes disposant d’une adresse e-mail scolaire.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd face aux alternatives',
        content: [
          'Ces trois fiches de l’annuaire sont aussi des outils de mémoire ou de contexte pour votre ordinateur.',
        ],
        columns: [
          'Application',
          'Forme',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            Application: 'ReMynd',
            Forme: 'Application de bureau, Mac et Windows',
            'Prix et licence': 'Freemium, code fermé',
            'Différence clé': 'Mémoire d’écran et d’appels',
          },
          {
            Application: '[Screenpipe](/fr/power-local-llm/screenpipe-review)',
            Forme: 'Application de bureau',
            'Prix et licence': 'Freemium, code disponible',
            'Différence clé': 'API REST locale et MCP',
          },
          {
            Application: '[Dayflow](/fr/power-local-llm/dayflow-review)',
            Forme: 'Application Mac',
            'Prix et licence': 'Freemium, MIT',
            'Différence clé': 'Chronologie de votre journée',
          },
          {
            Application: '[Sentient OS](/fr/power-local-llm/sentient-os-review)',
            Forme: 'Application Mac',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Lit notes, e-mails et fichiers',
          },
        ],
        note: 'Les détails sur les autres outils viennent de nos fiches d’annuaire et de leurs recherches et peuvent changer ; vérifiez chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'ReMynd est-elle gratuite ?',
            a: 'Oui, pour l’application principale : l’offre gratuite couvre la capture, la recherche et les questions à l’IA sur votre ordinateur, sans carte. Les offres payantes ajoutent le stockage cloud et, sur Mac, des sessions de travail rédigées.',
          },
          {
            q: 'Le contenu de mon écran quitte-t-il mon ordinateur ?',
            a: 'Par défaut, l’index et les enregistrements restent sur votre ordinateur. Selon l’éditeur, les transcriptions d’appels partent vers son IA cloud pour les résumés sauf si vous le désactivez, les offres payantes envoient du texte d’écran pour le récit quotidien et un agent connecté envoie ce qu’il lit à son propre fournisseur. La page de sécurité contient le tableau complet.',
          },
          {
            q: 'Enregistre-t-elle les fenêtres privées ou les gestionnaires de mots de passe ?',
            a: 'Selon l’éditeur, les fenêtres privées et de navigation privée des navigateurs pris en charge sont ignorées par défaut et les gestionnaires de mots de passe figurent d’emblée sur la liste d’exclusion. Vous pouvez exclure d’autres applications et sites et mettre la capture en pause à tout moment.',
          },
          {
            q: 'Fonctionne-t-elle sur un Mac Intel ?',
            a: 'Selon la page de téléchargement de l’éditeur, il faut un Mac Apple silicon (M1 ou ultérieur) avec macOS 15 ou ultérieur. Windows 11 est pris en charge en x64 et ARM64.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'ReMynd vaut le coup d’œil si vous voulez une mémoire consultable de votre écran et de vos appels que Claude Code ou Codex peuvent interroger, et si vous acceptez une conception hybride où certaines fonctions utilisent une IA cloud.',
          'Avant de vous y fier, désactivez les résumés automatiques d’appels si les appels doivent rester sur votre ordinateur, vérifiez la liste d’exclusion et assurez-vous que FileVault ou BitLocker est activé. L’application enregistre les appels : les personnes concernées devront peut-être donner leur accord. Nous n’avons pas testé l’application nous-mêmes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[ReMynd](https://remyndai.com/) — présentation du produit et FAQ.',
          '[Sécurité](https://remyndai.com/security/) — ce qui quitte votre ordinateur et qui le reçoit.',
          '[Politique de confidentialité](https://remyndai.com/privacy-policy/) — responsable, localisation, prestataires.',
          '[Tarifs](https://remyndai.com/pricing/) — offres et prix.',
          '[ReMynd en ligne de commande](https://remyndai.com/cli/) — CLI et configuration des agents.',
          '[Page de téléchargement](https://remyndai.com/downloaded/) — installateur, configuration requise et date du fichier.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Screenpipe](/fr/power-local-llm/screenpipe-review) — un historique consultable de votre écran et de votre audio.',
          '[Test de Dayflow](/fr/power-local-llm/dayflow-review) — une chronologie Mac de votre journée de travail.',
          '[Test de Sentient OS](/fr/power-local-llm/sentient-os-review) — une IA personnelle sur l’appareil pour Mac.',
          '[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-ja.webp',
    title: 'ReMyndレビュー：MacとWindows向け、ローカル優先の画面・通話メモリ',
    seoTitle: 'ReMyndレビュー：AIエージェント向け画面メモリ',
    intro: 'ReMyndは、画面と通話を記録し、検索用インデックスをお使いのコンピューターに保存するデスクトップアプリです。このレビューでは、入手方法、ローカルに残るもの、クラウドAIに送られるもの、最初に確認すべき点を整理します。',
    metaDescription: 'ReMyndレビュー：画面と通話を記録し、インデックスを手元に保存して、Claude CodeやCodexから検索できるMac・Windowsアプリ。実機テストなし。',
    twitterDescription: 'ReMyndレビュー：MacとWindows向けのローカル優先の画面・通話メモリ。インデックスは手元に残り、一部機能はクラウドAIを使います。無料プランあり。',
    audience: '画面と通話を検索できる記憶として残したいMac・Windowsユーザーと、Claude CodeやCodexに作業内容を把握させたい開発者。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'remynd レビュー',
      'remynd',
      'remynd mac',
      '画面メモリ アプリ',
      'rewind 代替 mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMyndは、MacとWindows向けのクローズドソースのデスクトップアプリで、画面と通話を記録し、検索用インデックスを標準でお使いのコンピューターに保存し、ユーザーやClaude Code、Codexなどのエージェントがその履歴について質問できるようにします。** 当サイトではハイブリッド（ローカル優先）に分類します。一部の機能は開発元のクラウドAIにテキストを送ります。開発元はバージョン番号を公開していないため、このレビューは公開ページとインストーラーに基づいており、実機テストは行っていません。',
    quickAnswerTop: {
      ja: {
        question: 'ReMyndはローカルAIアプリですか？',
        answer: '設計上、一部はそうです。録画、抽出テキスト、検索インデックスは標準でお使いのコンピューターに残りますが、通話の要約などの一部機能はReMyndのクラウドAIにテキストを送ります。',
        bullets: [
          '通話の自動要約を設定でオフにすると、通話の文字起こしは手元に残ります。',
          '履歴を検索するには、設定 → IntegrationsでClaude CodeまたはCodexをオンにします。',
          '画面動画のバックアップは標準でオフで、有料プランに含まれます。',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'ReMyndの入手',
        anchor: 'get-it',
      },
      {
        label: '概要一覧',
        anchor: 'at-a-glance',
      },
      {
        label: 'ReMyndとは',
        anchor: 'what-is-remynd',
      },
      {
        label: 'ローカル優先',
        anchor: 'local-first',
      },
      {
        label: 'エージェントとの連携',
        anchor: 'connect-agents',
      },
      {
        label: '料金',
        anchor: 'pricing',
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
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ReMyndは画面と通話を記録し、その履歴の検索や質問ができます。インデックスは標準でお使いのコンピューターに保存されます。',
          },
          {
            type: 'plain-terms',
            text: '開発元によると、通話の自動要約のようにクラウドAIへテキストを送る機能を使わない限り、録画とテキストは手元に残ります。この要約はオフにできます。',
          },
        ],
        items: [
          'お使いのコンピューター：録画、抽出テキスト、検索インデックス。テキスト認識は端末上で動作します。',
          'クラウドAIへ送信：通話の文字起こし（要約用、全プラン、オフにできます）と、有料プランでは日次の記録文のための画面テキスト。',
          'エージェント：Claude Code、Codex、Claude Desktopは、ローカルのコマンドラインとMCPサーバー経由で履歴を検索できます。',
          '費用：無料プランあり。月額$12からの有料プランでクラウドバックアップと文章化された作業セッションが加わります。',
          '対応環境：Mac（Appleシリコン、macOS 15以降）とWindows 11。クローズドソース。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'ReMyndの入手',
        content: [
          '**開発元のウェブサイトからインストーラーをダウンロードします。** Mac版は.dmgファイルで、最初にメールアドレスの入力を求められます。サイトにはWindows 11用のインストーラーもあります。',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'インストーラー（MacとWindows）',
            'リンク': '[ReMyndをダウンロード](https://remyndai.com/downloaded/)',
          },
          {
            '項目': '公式サイト',
            'リンク': '[remyndai.com](https://remyndai.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[ReMyndのプライバシーポリシー](https://remyndai.com/privacy-policy/)',
          },
          {
            '項目': 'セキュリティページ',
            'リンク': '[ReMyndのセキュリティページ](https://remyndai.com/security/)',
          },
        ],
        note: 'Mac版にはAppleシリコン（M1以降）とmacOS 15以降が必要で、Windows 11はx64またはARM64で動作します。コマンドラインとローカルMCPサーバーはアプリに同梱されており、設定 → Integrationsでオンにします。RAMの記載は見つかりませんでした。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概要一覧',
        columns: [
          '項目',
          'ReMynd',
        ],
        rows: [
          {
            '項目': 'バージョン',
            ReMynd: '非公開（インストーラーは2026年12月2日付）',
          },
          {
            '項目': '最終アップデート',
            ReMynd: '2026年12月2日',
          },
          {
            '項目': '種類',
            ReMynd: 'デスクトップアプリ（CLI・MCPサーバー付き）',
          },
          {
            '項目': '動作方式',
            ReMynd: 'ハイブリッド、ローカル優先',
          },
          {
            '項目': 'ローカルLLM対応',
            ReMynd: '連携エージェント経由。自前の要約はクラウドAI',
          },
          {
            '項目': '対応環境',
            ReMynd: 'Mac（Appleシリコン、macOS 15以降）、Windows 11',
          },
          {
            '項目': 'ライセンス',
            ReMynd: 'プロプライエタリ（クローズドソース）',
          },
          {
            '項目': '価格',
            ReMynd: '無料。有料プランは月額$12から',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'ReMyndとは',
        content: [
          '**ReMyndは、画面に表示された内容と通話で話された内容を記録し、検索や質問ができるようにします。** 開発元はMove37名義で事業を行うM37 Inc.で、プライバシーポリシーによると本社は米国にあります。',
          '開発元が説明している機能には次のものがあります。',
        ],
        items: [
          '画面メモリ：テキスト認識で読んだ内容を検索でき、Control + Spaceで検索や質問を開きます。',
          '通話：Zoom、Google Meet、Microsoft Teams、Slack Huddlesを記録し、同じタイムラインに文字起こしします。',
          'エージェントからのアクセス：読み取り専用の`remynd`コマンドとローカルMCPサーバーで、Claude Code、Codex、Claude Desktopが履歴を検索できます。',
          '管理機能：記録の一時停止、フレームの削除、アプリやURLのブロック。パスワードマネージャーは標準で除外されます。',
          'ReMynd Teams：席ごとの料金プランで、定型業務の週次レポートを提供します。開発元は従業員の監視ではないとしています。',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'ローカル優先で、ローカル専用ではない',
        content: [
          '**開発元によると、録画、抽出テキスト、検索インデックスは標準でお使いのコンピューターに保存され、テキスト認識は端末上（MacではApple Vision）で動作します。** 開発元自身も、このアプリを「ローカル専用ではなくローカル優先」と説明しています。',
          '一部の機能はReMyndのクラウドAIにテキストを送ります。セキュリティページによると、クラウドAIはデータを保持しないエンドポイントを使います。対象は、全プランの通話の自動要約（標準でオン、設定でオフにできます）、有料プランと一部の招待された無料アカウントの日次の記録文（アプリ内のスイッチはまだなく、メールで依頼すると開発元がオフにします）、質問形式の検索、人物や企業のウェブ検索です。ウェブ検索ではデータ非保持が検索ステップには及びません。開発元は、このテキストは事前にパスワードやキーのチェックをしないとも述べています。',
          '連携したエージェントはお使いのローカルLLMで動かせますが、ReMynd自身の通話要約とレポートは引き続きクラウドAIを使います。画面動画のバックアップは標準でオフで、ReMynd Storageまたはご自身のプライベートバケットを使えます。開発元は、SOC 2認証を取得しておらず、独立したペネトレーションテストも未実施で、保存時の暗号化はFileVaultまたはBitLockerに頼っていると述べています。クラッシュレポートと利用イベントは、セキュリティページに挙げられた外部サービスに送られます。',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Claude Code、Codex、ローカルLLMとの連携',
        content: [
          '**エージェントは、読み取り専用の`remynd`コマンドとローカルMCPサーバーを通じて履歴にアクセスします。どちらもアプリ内でオンにします。** 以下の手順は開発元のコマンドラインのページを要約したもので、当サイトでは実行していません。',
        ],
        numberedItems: [
          'ReMyndをインストールし、画面収録の許可を与えて記録させます。しばらく動かすまで検索できる内容はありません。',
          '設定 → Integrationsを開き、ClaudeまたはCodex & ChatGPTのスイッチをオンにします。',
          'ターミナルで`~/.local/bin/remynd status`を実行し、続けて`remynd search "design review"`のように検索します。エージェントに呼び出させることもできます。',
          'エージェントをローカルに保つには、ローカルLLMを指定します。ReMyndの通話要約は引き続きクラウドAIを使います。',
        ],
        note: 'ReMyndは、インストール前の作業を復元できません。開発元によると、MCPサーバーはstdioで通信し、ネットワークでは待ち受けません。',
      },
      pricing: {
        id: 'pricing',
        title: '料金とライセンス',
        content: [
          '**お使いのコンピューター上のアプリ全体は無料で、有料プランは月額$12からです。** 無料プランでは、カード登録なしで記録、検索、AIへの質問が使えます。クラウドストレージと同期はありません。Personalは月額$12または年額$120で100 GBのクラウドストレージ、Professionalは月額$20または年額$200で500 GBです。Macでは、有料プランが作業を名前付きセッションとして文章化します。ReMynd Teamsは1席あたり$30です。',
          '価格は開発元の料金ページに記載された米ドル表記です。ソフトウェアはクローズドソースです。開発元は、学校のメールアドレスを持つ人にReMynd Proを3か月無料で提供しています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMyndと代替アプリの比較',
        content: [
          '次の3件のディレクトリ項目も、コンピューターの記憶やコンテキストを扱うツールです。',
        ],
        columns: [
          'アプリ',
          '形態',
          '価格とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'ReMynd',
            '形態': 'デスクトップアプリ（Mac・Windows）',
            '価格とライセンス': 'フリーミアム、クローズドソース',
            '主な違い': '画面と通話のメモリ',
          },
          {
            'アプリ': '[Screenpipe](/ja/power-local-llm/screenpipe-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': 'フリーミアム、ソース公開型',
            '主な違い': 'ローカルREST APIとMCP',
          },
          {
            'アプリ': '[Dayflow](/ja/power-local-llm/dayflow-review)',
            '形態': 'Macアプリ',
            '価格とライセンス': 'フリーミアム、MIT',
            '主な違い': '作業日のタイムライン',
          },
          {
            'アプリ': '[Sentient OS](/ja/power-local-llm/sentient-os-review)',
            '形態': 'Macアプリ',
            '価格とライセンス': '無料、AGPL-3.0',
            '主な違い': 'メモ・メール・ファイルを読む',
          },
        ],
        note: '他のツールの詳細は当サイトのディレクトリ項目とその調査に基づくもので、変更される場合があります。各プロジェクトでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ReMyndは無料ですか？',
            a: 'はい、メインのアプリは無料です。無料プランでは、カード登録なしで記録、検索、AIへの質問がお使いのコンピューター上で使えます。有料プランではクラウドストレージが加わり、Macでは文章化された作業セッションも付きます。',
          },
          {
            q: '画面の内容はコンピューターの外に出ますか？',
            a: '標準では、インデックスと録画はお使いのコンピューターに残ります。開発元によると、通話の文字起こしは要約のためにクラウドAIへ送られます（オフにできます）。有料プランでは日次の記録文のために画面テキストも送られ、連携したエージェントは読み取った内容を自分のプロバイダーに送ります。詳しい一覧はセキュリティページにあります。',
          },
          {
            q: 'プライベートウィンドウやパスワードマネージャーも記録しますか？',
            a: '開発元によると、対応ブラウザーのプライベートウィンドウとシークレットウィンドウは標準で除外され、パスワードマネージャーは最初から除外リストに入っています。他のアプリやサイトも除外でき、記録はいつでも一時停止できます。',
          },
          {
            q: 'IntelのMacで動きますか？',
            a: '開発元のダウンロードページによると、Appleシリコン（M1以降）のMacとmacOS 15以降が必要です。Windows 11はx64とARM64に対応しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '画面と通話の検索できる記憶がほしく、Claude CodeやCodexに参照させたい方で、一部の機能がクラウドAIを使うハイブリッド設計を受け入れられるなら、ReMyndは試す価値があります。',
          '頼りにする前に、通話をコンピューター内にとどめたいなら通話の自動要約をオフにし、除外リストを確認し、FileVaultまたはBitLockerがオンであることを確かめてください。通話を記録するため、相手の同意が必要になる場合があります。当サイトではこのアプリを自分でテストしていません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[ReMynd](https://remyndai.com/) — 製品概要とFAQ。',
          '[セキュリティ](https://remyndai.com/security/) — コンピューターの外に出るデータと受け取る相手。',
          '[プライバシーポリシー](https://remyndai.com/privacy-policy/) — 管理者、所在地、外部サービス。',
          '[料金](https://remyndai.com/pricing/) — プランと価格。',
          '[コマンドラインのReMynd](https://remyndai.com/cli/) — CLIとエージェントの設定。',
          '[ダウンロードページ](https://remyndai.com/downloaded/) — インストーラー、動作要件、ファイルの日付。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Screenpipeレビュー](/ja/power-local-llm/screenpipe-review) — 画面と音声の検索できる履歴。',
          '[Dayflowレビュー](/ja/power-local-llm/dayflow-review) — 作業日のMac向けタイムライン。',
          '[Sentient OSレビュー](/ja/power-local-llm/sentient-os-review) — Mac向けのオンデバイス個人AI。',
          '[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-zh.webp',
    title: 'ReMynd 评测：适用于 Mac 和 Windows 的本地优先屏幕与通话记忆',
    seoTitle: 'ReMynd 评测：面向 AI 智能体的屏幕记忆',
    intro: 'ReMynd 是一款桌面应用，会记录你的屏幕和通话，并把可搜索的索引保存在你的电脑上。本文介绍如何获取、哪些内容留在本地、哪些会发送到其云端 AI，以及首先要检查什么。',
    metaDescription: 'ReMynd 评测：记录屏幕和通话的 Mac/Windows 应用，索引保存在本地，可让 Claude Code 或 Codex 查询。未做实机测试。',
    twitterDescription: 'ReMynd 评测：适用于 Mac 和 Windows 的本地优先屏幕与通话记忆。索引留在你的电脑上，部分功能使用云端 AI。提供免费方案。',
    audience: '想要可搜索的屏幕与通话记忆的 Mac 和 Windows 用户，以及希望 Claude Code 或 Codex 了解自己工作内容的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'remynd 评测',
      'remynd',
      'remynd mac',
      '屏幕记忆应用',
      'rewind 替代 mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd 是一款适用于 Mac 和 Windows 的闭源桌面应用，会记录你的屏幕和通话，默认把可搜索索引保存在你的电脑上，你或 Claude Code、Codex 等智能体都可以就这些历史记录提问。** 我们将其归为混合型、本地优先：部分功能会把文本发送到开发方的云端 AI。开发方没有公布版本号，因此本文基于其公开页面和安装包，并非实机测试。',
    quickAnswerTop: {
      zh: {
        question: 'ReMynd 是本地 AI 应用吗？',
        answer: '部分是，这是其设计使然：录制内容、提取的文本和搜索索引默认保存在你的电脑上，但通话摘要等部分功能会把文本发送到 ReMynd 的云端 AI。',
        bullets: [
          '在设置中关闭自动通话摘要，通话转写就会留在你的电脑上。',
          '在设置 → Integrations 中开启 Claude Code 或 Codex，即可查询你的历史记录。',
          '屏幕视频备份默认关闭，包含在付费方案中。',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取 ReMynd',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: 'ReMynd 是什么',
        anchor: 'what-is-remynd',
      },
      {
        label: '本地优先',
        anchor: 'local-first',
      },
      {
        label: '连接你的智能体',
        anchor: 'connect-agents',
      },
      {
        label: '价格',
        anchor: 'pricing',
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
            text: 'ReMynd 会记录你的屏幕和通话，让你搜索这些历史记录或就其提问，索引默认保存在你的电脑上。',
          },
          {
            type: 'plain-terms',
            text: '据开发方称，除非某项功能把文本发送到其云端 AI（例如可以关闭的自动通话摘要），否则录制内容和文本都留在你的电脑上。',
          },
        ],
        items: [
          '在你的电脑上：录制内容、提取的文本和可搜索索引；文字识别在设备上运行。',
          '发送到云端 AI：通话转写（用于摘要，所有方案，可关闭）；付费方案中用于每日叙述的屏幕文本。',
          '智能体：Claude Code、Codex 和 Claude Desktop 可通过本地命令行和 MCP 服务器查询你的历史记录。',
          '费用：有免费方案；每月 $12 起的付费方案增加云备份和整理成文的工作会话。',
          '平台：Mac（Apple 芯片，macOS 15 或更高版本）和 Windows 11。闭源。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取 ReMynd',
        content: [
          '**从开发方网站下载安装包。** Mac 版是 .dmg 文件，下载前会先要求填写电子邮箱；网站也提供 Windows 11 安装包。',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': '安装包（Mac 和 Windows）',
            '链接': '[下载 ReMynd](https://remyndai.com/downloaded/)',
          },
          {
            '项目': '官方网站',
            '链接': '[remyndai.com](https://remyndai.com)',
          },
          {
            '项目': '隐私政策',
            '链接': '[ReMynd 隐私政策](https://remyndai.com/privacy-policy/)',
          },
          {
            '项目': '安全页面',
            '链接': '[ReMynd 安全页面](https://remyndai.com/security/)',
          },
        ],
        note: 'Mac 版需要 Apple 芯片（M1 或更新）和 macOS 15 或更高版本；Windows 11 支持 x64 或 ARM64。命令行和本地 MCP 服务器随应用提供，在设置 → Integrations 中开启。我们没有找到内存要求。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一览',
        columns: [
          '属性',
          'ReMynd',
        ],
        rows: [
          {
            '属性': '版本',
            ReMynd: '未公布；安装包文件日期为 2026年12月2日',
          },
          {
            '属性': '上游最近更新',
            ReMynd: '2026年12月2日',
          },
          {
            '属性': '类型',
            ReMynd: '桌面应用，附 CLI 和 MCP 服务器',
          },
          {
            '属性': '运行方式',
            ReMynd: '混合，本地优先',
          },
          {
            '属性': '支持本地 LLM',
            ReMynd: '通过连接的智能体；自带摘要用云端 AI',
          },
          {
            '属性': '平台',
            ReMynd: 'Mac（Apple 芯片，macOS 15+）、Windows 11',
          },
          {
            '属性': '许可证',
            ReMynd: '专有（闭源）',
          },
          {
            '属性': '价格',
            ReMynd: '免费；付费方案每月 $12 起',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'ReMynd 是什么',
        content: [
          '**ReMynd 会记录屏幕上的内容和通话中说的话，让你搜索或就其提问。** 它由 M37 Inc.（以 Move37 名义运营）开发；隐私政策称该公司位于美国。',
          '开发方介绍的功能包括：',
        ],
        items: [
          '屏幕记忆：文字识别让你读过的内容可搜索，按 Control + 空格键即可打开搜索或提问。',
          '通话：Zoom、Google Meet、Microsoft Teams 和 Slack Huddles 会被录制并转写到同一时间线。',
          '智能体访问：只读的 `remynd` 命令和本地 MCP 服务器让 Claude Code、Codex 和 Claude Desktop 搜索你的历史记录。',
          '控制：可暂停记录、删除帧、屏蔽应用或网址；密码管理器默认被排除。',
          'ReMynd Teams：按席位计费的方案，提供关于重复性杂务的每周报告；开发方称这不是员工监控。',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: '本地优先，而非仅限本地',
        content: [
          '**据开发方称，录制内容、提取的文本和可搜索索引默认保存在你的电脑上，文字识别在设备上运行（Mac 上为 Apple Vision）。** 开发方自己也称该应用是本地优先，而非仅限本地。',
          '部分功能会把文本发送到 ReMynd 的云端 AI，安全页面称其使用零留存端点：所有方案的自动通话摘要（默认开启，可在设置中关闭）、付费方案和部分受邀免费账户的每日叙述（应用内暂无开关；可发邮件请开发方关闭）、以问题形式提出的搜索，以及对人物和公司的网络查询（零留存不涵盖搜索环节）。开发方补充说，这些文本在发送前不会检查是否含有密码或密钥。',
          '你连接的智能体可以运行在你自己的本地 LLM 上，但 ReMynd 自带的通话摘要和报告仍使用其云端 AI。屏幕视频备份默认关闭；你可以使用 ReMynd Storage 或自己的私有存储桶。开发方表示尚未取得 SOC 2 认证，也还没有完成独立的渗透测试，静态加密依赖 FileVault 或 BitLocker。崩溃报告和使用事件会发送到第三方服务，安全页面列有清单。',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: '连接 Claude Code、Codex 或本地 LLM',
        content: [
          '**智能体通过只读的 `remynd` 命令和本地 MCP 服务器访问你的历史记录，二者都在应用内开启。** 以下步骤概括自开发方的命令行页面，我们没有实际运行。',
        ],
        numberedItems: [
          '安装 ReMynd，授予屏幕录制权限并让它开始记录；运行一段时间之前没有可搜索的内容。',
          '打开设置 → Integrations，开启 Claude 或 Codex & ChatGPT 开关。',
          '在终端运行 `~/.local/bin/remynd status`，然后进行搜索，例如 `remynd search "design review"`，也可以让你的智能体调用。',
          '要让智能体保持本地，请让它指向本地 LLM；ReMynd 自带的通话摘要仍使用其云端 AI。',
        ],
        note: 'ReMynd 无法恢复安装之前的工作内容。开发方称，MCP 服务器通过 stdio 通信，不在网络上监听。',
      },
      pricing: {
        id: 'pricing',
        title: '价格与许可',
        content: [
          '**你电脑上的完整应用免费，付费方案每月 $12 起。** 免费方案包含记录、搜索和 AI 提问，无需绑卡，没有云存储或同步。Personal 为每月 $12 或每年 $120，含 100 GB 云存储；Professional 为每月 $20 或每年 $200，含 500 GB。在 Mac 上，付费方案还会把你的工作整理成带名称的会话。ReMynd Teams 为每席位 $30。',
          '以上是开发方价格页面上的美元价格。软件为闭源。开发方还向使用学校邮箱的用户提供 3 个月免费的 ReMynd Pro。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd 与替代方案对比',
        content: [
          '以下三个目录条目同样是针对电脑的记忆或上下文工具。',
        ],
        columns: [
          '应用',
          '形态',
          '价格与许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'ReMynd',
            '形态': '桌面应用，Mac / Windows',
            '价格与许可': '免费增值，闭源',
            '主要区别': '屏幕与通话记忆',
          },
          {
            '应用': '[Screenpipe](/zh/power-local-llm/screenpipe-review)',
            '形态': '桌面应用',
            '价格与许可': '免费增值，源码可见',
            '主要区别': '本地 REST API 与 MCP',
          },
          {
            '应用': '[Dayflow](/zh/power-local-llm/dayflow-review)',
            '形态': 'Mac 应用',
            '价格与许可': '免费增值，MIT',
            '主要区别': '工作日时间线',
          },
          {
            '应用': '[Sentient OS](/zh/power-local-llm/sentient-os-review)',
            '形态': 'Mac 应用',
            '价格与许可': '免费，AGPL-3.0',
            '主要区别': '读取笔记、邮件和文件',
          },
        ],
        note: '其他工具的详情来自我们的目录条目及其调研，可能变化；请自行核对各项目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'ReMynd 免费吗？',
            a: '主应用免费：免费方案在你的电脑上提供记录、搜索和 AI 提问，无需绑卡。付费方案增加云存储，在 Mac 上还有整理成文的工作会话。',
          },
          {
            q: '我的屏幕内容会离开电脑吗？',
            a: '默认情况下，索引和录制内容留在你的电脑上。据开发方称，通话转写会发送到其云端 AI 生成摘要（除非你关闭）；付费方案会为每日叙述发送屏幕文本；你连接的智能体会把读取的内容发送给它自己的服务商。完整表格见安全页面。',
          },
          {
            q: '它会记录隐私窗口或密码管理器吗？',
            a: '据开发方称，受支持浏览器中的隐私窗口和无痕窗口默认被排除，密码管理器一开始就在排除列表中。你可以排除其他应用和网站，并随时暂停记录。',
          },
          {
            q: '能在 Intel Mac 上运行吗？',
            a: '据开发方的下载页面，需要 Apple 芯片（M1 或更新）的 Mac 和 macOS 15 或更高版本。Windows 11 支持 x64 和 ARM64。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你想要一份可搜索的屏幕与通话记忆，并让 Claude Code 或 Codex 查询，同时能接受部分功能使用云端 AI 的混合设计，ReMynd 值得一试。',
          '依赖它之前，如果希望通话内容留在电脑上，请关闭自动通话摘要，检查排除列表，并确认 FileVault 或 BitLocker 已开启。它会录制通话，通话中的其他人可能需要同意。我们没有亲自测试过这款应用。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[ReMynd](https://remyndai.com/) — 产品概述和常见问题。',
          '[安全](https://remyndai.com/security/) — 哪些数据会离开你的电脑以及谁会收到。',
          '[隐私政策](https://remyndai.com/privacy-policy/) — 数据控制方、所在地、服务商。',
          '[价格](https://remyndai.com/pricing/) — 方案与价格。',
          '[命令行中的 ReMynd](https://remyndai.com/cli/) — CLI 与智能体设置。',
          '[下载页面](https://remyndai.com/downloaded/) — 安装包、系统要求和文件日期。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Screenpipe 点评](/zh/power-local-llm/screenpipe-review) — 可搜索的屏幕和音频历史记录。',
          '[Dayflow 评测](/zh/power-local-llm/dayflow-review) — 你的工作日 Mac 时间线。',
          '[Sentient OS 评测](/zh/power-local-llm/sentient-os-review) — 面向 Mac 的端侧个人 AI。',
          '[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-pt.webp',
    title: 'Análise do ReMynd: memória local de tela e chamadas para Mac e Windows',
    seoTitle: 'Análise do ReMynd: memória de tela local para agentes',
    intro: 'O ReMynd é um app de desktop que grava sua tela e suas chamadas e mantém o índice de busca no seu computador. Esta análise mostra como obtê-lo, o que fica no local, o que vai para a IA na nuvem e o que conferir primeiro.',
    metaDescription: 'Análise do ReMynd: app para Mac e Windows que grava tela e chamadas, mantém o índice no seu computador e deixa Claude Code ou Codex consultá-lo. Sem teste prático.',
    twitterDescription: 'Análise do ReMynd: memória local de tela e chamadas para Mac e Windows. O índice fica no seu computador; algumas funções usam uma IA na nuvem. Plano gratuito.',
    audience: 'Usuários de Mac e Windows que querem uma memória pesquisável da tela e das chamadas, e desenvolvedores que querem que o Claude Code ou o Codex saibam em que trabalharam.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'análise remynd',
      'remynd',
      'remynd mac',
      'app memória de tela',
      'alternativa ao rewind mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O ReMynd é um app de desktop de código fechado para Mac e Windows que grava sua tela e suas chamadas, mantém por padrão o índice de busca no seu computador e permite que você ou um agente como o Claude Code ou o Codex perguntem sobre esse histórico.** Classificamos como híbrido, local primeiro: algumas funções enviam texto para a IA na nuvem do fabricante. O fabricante não publica número de versão, então esta análise se baseia nas páginas públicas e no instalador dele, não em teste prático.',
    quickAnswerTop: {
      pt: {
        question: 'O ReMynd é um app de IA local?',
        answer: 'Em parte, por projeto: as gravações, o texto extraído e o índice de busca ficam por padrão no seu computador, mas algumas funções, como os resumos de chamadas, enviam texto para a IA na nuvem do ReMynd.',
        bullets: [
          'Desative os resumos automáticos de chamadas nas Configurações para manter as transcrições no seu computador.',
          'Ative o Claude Code ou o Codex em Configurações → Integrations para consultar seu histórico.',
          'O backup do vídeo da tela vem desativado e faz parte dos planos pagos.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Como obter o ReMynd',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o ReMynd',
        anchor: 'what-is-remynd',
      },
      {
        label: 'Local primeiro',
        anchor: 'local-first',
      },
      {
        label: 'Conectar seu agente',
        anchor: 'connect-agents',
      },
      {
        label: 'Preço',
        anchor: 'pricing',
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
        label: 'Leitura relacionada',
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
            text: 'O ReMynd grava sua tela e suas chamadas e deixa você pesquisar esse histórico ou fazer perguntas sobre ele, com o índice guardado por padrão no seu computador.',
          },
          {
            type: 'plain-terms',
            text: 'Segundo o fabricante, gravações e texto ficam no seu computador, a menos que uma função envie texto à IA na nuvem dele, como os resumos automáticos de chamadas, que você pode desativar.',
          },
        ],
        items: [
          'No seu computador: gravações, texto extraído e índice de busca; o reconhecimento de texto roda no dispositivo.',
          'Enviado à IA na nuvem: transcrições de chamadas para resumos em todos os planos (dá para desativar); texto da tela para a narrativa diária nos planos pagos.',
          'Agentes: Claude Code, Codex e Claude Desktop podem consultar seu histórico por uma linha de comando local e um servidor MCP.',
          'Custo: um plano gratuito; os planos pagos a partir de $12 por mês acrescentam backup na nuvem e sessões de trabalho redigidas.',
          'Plataformas: Mac (Apple silicon, macOS 15 ou posterior) e Windows 11. Código fechado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o ReMynd',
        content: [
          '**Baixe o instalador no site do fabricante.** O download para Mac é um arquivo .dmg e pede primeiro o seu e-mail; o site também oferece um instalador para Windows 11.',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Instalador (Mac e Windows)',
            Link: '[Baixar o ReMynd](https://remyndai.com/downloaded/)',
          },
          {
            Item: 'Site',
            Link: '[remyndai.com](https://remyndai.com)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade do ReMynd](https://remyndai.com/privacy-policy/)',
          },
          {
            Item: 'Página de segurança',
            Link: '[Página de segurança do ReMynd](https://remyndai.com/security/)',
          },
        ],
        note: 'O app para Mac exige um chip Apple silicon (M1 ou posterior) e macOS 15 ou posterior; o Windows 11 roda em x64 ou ARM64. A linha de comando e o servidor MCP local vêm dentro do app e são ativados em Configurações → Integrations. Não encontramos nenhum valor de RAM.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'ReMynd',
        ],
        rows: [
          {
            Atributo: 'Versão',
            ReMynd: 'Não publicada; instalador de 2 de dezembro de 2026',
          },
          {
            Atributo: 'Última atualização do projeto',
            ReMynd: '2 de dezembro de 2026',
          },
          {
            Atributo: 'Tipo',
            ReMynd: 'App de desktop com CLI e servidor MCP',
          },
          {
            Atributo: 'Execução',
            ReMynd: 'Híbrido, local primeiro',
          },
          {
            Atributo: 'Funciona com LLMs locais',
            ReMynd: 'Via agente; resumos próprios usam IA na nuvem',
          },
          {
            Atributo: 'Plataforma',
            ReMynd: 'Mac (Apple silicon, macOS 15+), Windows 11',
          },
          {
            Atributo: 'Licença',
            ReMynd: 'Proprietária (código fechado)',
          },
          {
            Atributo: 'Preço',
            ReMynd: 'Grátis; planos pagos a partir de $12/mês',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'O que é o ReMynd',
        content: [
          '**O ReMynd grava o que aparece na sua tela e o que é dito nas suas chamadas, e deixa você pesquisar ou perguntar sobre isso.** Ele é feito pela M37 Inc., que atua como Move37; segundo a política de privacidade, a empresa fica nos Estados Unidos.',
          'Entre as funções que o fabricante descreve estão:',
        ],
        items: [
          'Memória de tela: o reconhecimento de texto torna pesquisável o que você leu, e Control + Espaço abre a busca ou a pergunta.',
          'Chamadas: Zoom, Google Meet, Microsoft Teams e Slack Huddles são gravados e transcritos na mesma linha do tempo.',
          'Acesso para agentes: um comando `remynd` somente leitura e um servidor MCP local permitem que Claude Code, Codex e Claude Desktop pesquisem seu histórico.',
          'Controles: pausar a captura, apagar quadros, bloquear apps ou URLs; gerenciadores de senhas são excluídos por padrão.',
          'ReMynd Teams: um plano por licença com relatório semanal sobre tarefas repetitivas; segundo o fabricante, não é monitoramento de funcionários.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local primeiro, não só local',
        content: [
          '**Gravações, texto extraído e índice de busca ficam por padrão no seu computador, e o reconhecimento de texto roda no dispositivo (Apple Vision no Mac), segundo o fabricante.** O próprio fabricante chama o app de local primeiro, não só local.',
          'Algumas funções enviam texto para a IA na nuvem do ReMynd, que, segundo a página de segurança, usa endpoints sem retenção de dados: os resumos automáticos de chamadas em todos os planos (ativados por padrão, desativáveis nas Configurações), a narrativa diária nos planos pagos e em algumas contas gratuitas convidadas (ainda sem chave no app; o fabricante a desativa a pedido por e-mail), buscas formuladas como perguntas e consultas na web sobre pessoas e empresas, em que a retenção zero não cobre a etapa de busca. O fabricante acrescenta que esse texto não é verificado antes em busca de senhas ou chaves.',
          'Um agente que você conecta pode rodar no seu próprio LLM local, mas os resumos de chamadas e os relatórios do ReMynd continuam usando a IA na nuvem dele. O backup do vídeo da tela vem desativado; você pode usar o ReMynd Storage ou um bucket privado seu. O fabricante informa que não tem certificação SOC 2, ainda não fez um teste de penetração independente e depende do FileVault ou do BitLocker para a criptografia em repouso. Relatórios de falhas e eventos de uso vão para serviços de terceiros, listados na página de segurança.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Conectar o Claude Code, o Codex ou um LLM local',
        content: [
          '**Os agentes acessam seu histórico por um comando `remynd` somente leitura e por um servidor MCP local, ambos ativados no app.** Estes passos resumem a página de linha de comando do fabricante; não os executamos.',
        ],
        numberedItems: [
          'Instale o ReMynd, conceda a permissão de gravação de tela e deixe-o gravar; não há nada para pesquisar até que ele esteja rodando há um tempo.',
          'Abra Configurações → Integrations e ative a chave do Claude ou a de Codex & ChatGPT.',
          'Em um terminal, execute `~/.local/bin/remynd status` e depois uma busca como `remynd search "design review"`, ou deixe seu agente chamá-lo.',
          'Para manter o agente local, aponte-o para um LLM local; os resumos de chamadas do ReMynd continuam usando a IA na nuvem dele.',
        ],
        note: 'O ReMynd não consegue recuperar trabalho anterior à instalação. Segundo o fabricante, o servidor MCP fala por stdio e não escuta na rede.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e licença',
        content: [
          '**O app completo no seu computador é gratuito, e os planos pagos começam em $12 por mês.** O plano gratuito cobre captura, busca e perguntas à IA, sem cartão e sem armazenamento na nuvem nem sincronização. O Personal custa $12/mês ou $120/ano com 100 GB na nuvem; o Professional, $20/mês ou $200/ano com 500 GB. No Mac, os planos pagos também redigem seu trabalho como sessões nomeadas. O ReMynd Teams custa $30 por licença.',
          'São os preços em USD do fabricante, da página de preços dele. O software é de código fechado. O fabricante também oferece 3 meses do ReMynd Pro grátis para quem tem e-mail escolar.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd e as alternativas',
        content: [
          'Estas três entradas do diretório também são ferramentas de memória ou de contexto para o seu computador.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: 'ReMynd',
            Formato: 'App de desktop, Mac e Windows',
            'Preço e licença': 'Freemium, código fechado',
            'Diferença principal': 'Memória de tela e chamadas',
          },
          {
            App: '[Screenpipe](/pt/power-local-llm/screenpipe-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Freemium, código disponível',
            'Diferença principal': 'API REST local e MCP',
          },
          {
            App: '[Dayflow](/pt/power-local-llm/dayflow-review)',
            Formato: 'App para Mac',
            'Preço e licença': 'Freemium, MIT',
            'Diferença principal': 'Linha do tempo do seu dia',
          },
          {
            App: '[Sentient OS](/pt/power-local-llm/sentient-os-review)',
            Formato: 'App para Mac',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Diferença principal': 'Lê notas, e-mails e arquivos',
          },
        ],
        note: 'Os detalhes das outras ferramentas vêm das nossas entradas do diretório e de sua pesquisa e podem mudar; confira cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O ReMynd é gratuito?',
            a: 'Sim, o app principal: o plano gratuito cobre captura, busca e perguntas à IA no seu computador, sem cartão. Os planos pagos acrescentam armazenamento na nuvem e, no Mac, sessões de trabalho redigidas.',
          },
          {
            q: 'O conteúdo da minha tela sai do meu computador?',
            a: 'Por padrão, o índice e as gravações ficam no seu computador. Segundo o fabricante, as transcrições de chamadas vão para a IA na nuvem dele para os resumos, a menos que você desative; os planos pagos enviam texto da tela para a narrativa diária, e um agente que você conecta envia o que lê ao próprio provedor. A página de segurança traz a tabela completa.',
          },
          {
            q: 'Ele grava janelas privadas ou gerenciadores de senhas?',
            a: 'Segundo o fabricante, janelas privadas e anônimas em navegadores compatíveis ficam de fora por padrão, e os gerenciadores de senhas já começam na lista de exclusão. Você pode excluir outros apps e sites e pausar a captura a qualquer momento.',
          },
          {
            q: 'Funciona em um Mac com Intel?',
            a: 'Segundo a página de download do fabricante, é preciso um Mac com Apple silicon (M1 ou posterior) e macOS 15 ou posterior. O Windows 11 é compatível em x64 e ARM64.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O ReMynd vale uma olhada se você quer uma memória pesquisável da tela e das chamadas que o Claude Code ou o Codex possam consultar, e aceita um projeto híbrido em que algumas funções usam uma IA na nuvem.',
          'Antes de depender dele, desative os resumos automáticos de chamadas se quiser que as chamadas fiquem no seu computador, confira a lista de exclusão e veja se o FileVault ou o BitLocker está ativado. Ele grava chamadas, então as pessoas envolvidas talvez precisem concordar. Não testamos o app por conta própria.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[ReMynd](https://remyndai.com/) — resumo do produto e FAQ.',
          '[Segurança](https://remyndai.com/security/) — o que sai do seu computador e quem recebe.',
          '[Política de privacidade](https://remyndai.com/privacy-policy/) — controlador, localização, fornecedores.',
          '[Preços](https://remyndai.com/pricing/) — planos e preços.',
          '[ReMynd na linha de comando](https://remyndai.com/cli/) — CLI e configuração de agentes.',
          '[Página de download](https://remyndai.com/downloaded/) — instalador, requisitos do sistema e data do arquivo.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Screenpipe](/pt/power-local-llm/screenpipe-review) — um histórico pesquisável da sua tela e do seu áudio.',
          '[Análise do Dayflow](/pt/power-local-llm/dayflow-review) — uma linha do tempo do seu dia de trabalho no Mac.',
          '[Análise do Sentient OS](/pt/power-local-llm/sentient-os-review) — uma IA pessoal no dispositivo para o Mac.',
          '[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-ar.webp',
    title: 'مراجعة ReMynd: ذاكرة محلية أولًا للشاشة والمكالمات على Mac وWindows',
    seoTitle: 'مراجعة ReMynd: ذاكرة شاشة محلية لوكلاء الذكاء الاصطناعي',
    intro: 'ReMynd تطبيق سطح مكتب يسجّل شاشتك ومكالماتك ويحتفظ بفهرس البحث على حاسوبك. تشرح هذه المراجعة كيفية الحصول عليه، وما يبقى محليًا، وما يُرسل إلى الذكاء الاصطناعي السحابي، وما يجب فحصه أولًا.',
    metaDescription: 'مراجعة ReMynd: تطبيق لنظامي Mac وWindows يسجّل الشاشة والمكالمات ويُبقي الفهرس على حاسوبك ويتيح لـ Claude Code أو Codex الاستعلام عنه. لم نختبره عمليًا.',
    twitterDescription: 'مراجعة ReMynd: ذاكرة محلية أولًا للشاشة والمكالمات على Mac وWindows. يبقى الفهرس على حاسوبك، وبعض الميزات تستخدم ذكاءً اصطناعيًا سحابيًا. تتوفر خطة مجانية.',
    audience: 'مستخدمو Mac وWindows الذين يريدون ذاكرة قابلة للبحث لشاشتهم ومكالماتهم، والمطورون الذين يريدون أن يعرف Claude Code أو Codex ما عملوا عليه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'مراجعة remynd',
      'remynd',
      'remynd mac',
      'تطبيق ذاكرة الشاشة',
      'بديل rewind على mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd تطبيق سطح مكتب مغلق المصدر لنظامي Mac وWindows يسجّل شاشتك ومكالماتك، ويحتفظ افتراضيًا بفهرس البحث على حاسوبك، ويتيح لك أو لوكيل مثل Claude Code أو Codex طرح أسئلة عن هذا السجل.** نصنّفه هجينًا ومحليًا أولًا: بعض الميزات ترسل نصًا إلى الذكاء الاصطناعي السحابي لدى الشركة المطوّرة. لا تنشر الشركة رقم إصدار، لذا تعتمد هذه المراجعة على صفحاتها العامة وملف التثبيت، وليس على اختبار عملي.',
    quickAnswerTop: {
      ar: {
        question: 'هل ReMynd تطبيق ذكاء اصطناعي محلي؟',
        answer: 'جزئيًا، وبحسب تصميمه: تبقى التسجيلات والنص المستخرج وفهرس البحث افتراضيًا على حاسوبك، لكن بعض الميزات، مثل ملخصات المكالمات، ترسل نصًا إلى الذكاء الاصطناعي السحابي لدى ReMynd.',
        bullets: [
          'أوقف الملخصات التلقائية للمكالمات من الإعدادات لتبقى نسخ المكالمات على حاسوبك.',
          'فعّل Claude Code أو Codex من الإعدادات ← Integrations للاستعلام عن سجلك.',
          'النسخ الاحتياطي لفيديو الشاشة متوقف افتراضيًا ويأتي ضمن الخطط المدفوعة.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على ReMynd',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو ReMynd',
        anchor: 'what-is-remynd',
      },
      {
        label: 'محلي أولًا',
        anchor: 'local-first',
      },
      {
        label: 'ربط الوكيل',
        anchor: 'connect-agents',
      },
      {
        label: 'السعر',
        anchor: 'pricing',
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
            text: 'يسجّل ReMynd شاشتك ومكالماتك ويتيح لك البحث في هذا السجل أو طرح أسئلة عنه، مع حفظ الفهرس افتراضيًا على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب الشركة المطوّرة، تبقى التسجيلات والنصوص على حاسوبك ما لم ترسل ميزة نصًا إلى ذكائها الاصطناعي السحابي، مثل الملخصات التلقائية للمكالمات التي يمكنك إيقافها.',
          },
        ],
        items: [
          'على حاسوبك: التسجيلات والنص المستخرج وفهرس البحث؛ ويعمل التعرف على النص على الجهاز.',
          'يُرسل إلى الذكاء الاصطناعي السحابي: نسخ المكالمات للملخصات في كل الخطط (يمكن إيقافه)، ونص الشاشة للسرد اليومي في الخطط المدفوعة.',
          'الوكلاء: يمكن لـ Claude Code وCodex وClaude Desktop الاستعلام عن سجلك عبر سطر أوامر محلي وخادم MCP.',
          'التكلفة: خطة مجانية؛ وتضيف الخطط المدفوعة بدءًا من $12 شهريًا نسخًا احتياطيًا سحابيًا وجلسات عمل مكتوبة.',
          'المنصات: Mac (Apple silicon، وmacOS 15 أو أحدث) وWindows 11. مغلق المصدر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على ReMynd',
        content: [
          '**نزّل ملف التثبيت من موقع الشركة المطوّرة.** تنزيل Mac ملف .dmg ويطلب بريدك الإلكتروني أولًا؛ ويقدّم الموقع أيضًا مثبّتًا لنظام Windows 11.',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'المثبّت (Mac وWindows)',
            'الرابط': '[تنزيل ReMynd](https://remyndai.com/downloaded/)',
          },
          {
            'العنصر': 'الموقع الإلكتروني',
            'الرابط': '[remyndai.com](https://remyndai.com)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية ReMynd](https://remyndai.com/privacy-policy/)',
          },
          {
            'العنصر': 'صفحة الأمان',
            'الرابط': '[صفحة أمان ReMynd](https://remyndai.com/security/)',
          },
        ],
        note: 'يتطلب تطبيق Mac شريحة Apple silicon (M1 أو أحدث) ونظام macOS 15 أو أحدث؛ ويعمل Windows 11 على x64 أو ARM64. يأتي سطر الأوامر وخادم MCP المحلي داخل التطبيق ويُفعَّلان من الإعدادات ← Integrations. لم نجد أي رقم لذاكرة RAM.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'السمة',
          'ReMynd',
        ],
        rows: [
          {
            'السمة': 'الإصدار',
            ReMynd: 'غير منشور؛ ملف التثبيت بتاريخ 2 ديسمبر 2026',
          },
          {
            'السمة': 'آخر تحديث للمشروع',
            ReMynd: '2 ديسمبر 2026',
          },
          {
            'السمة': 'النوع',
            ReMynd: 'تطبيق سطح مكتب مع CLI وخادم MCP',
          },
          {
            'السمة': 'طريقة التشغيل',
            ReMynd: 'هجين، محلي أولًا',
          },
          {
            'السمة': 'يعمل مع نماذج LLM محلية',
            ReMynd: 'عبر وكيل متصل؛ ملخصاته الخاصة سحابية',
          },
          {
            'السمة': 'المنصة',
            ReMynd: 'Mac (Apple silicon وmacOS 15+)، وWindows 11',
          },
          {
            'السمة': 'الترخيص',
            ReMynd: 'مملوك (مغلق المصدر)',
          },
          {
            'السمة': 'السعر',
            ReMynd: 'مجاني؛ الخطط المدفوعة من $12 شهريًا',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'ما هو ReMynd',
        content: [
          '**يسجّل ReMynd ما يظهر على شاشتك وما يُقال في مكالماتك، ثم يتيح لك البحث فيه أو طرح أسئلة عنه.** تطوّره شركة M37 Inc. التي تعمل باسم Move37؛ وتذكر سياسة الخصوصية أن مقر الشركة في الولايات المتحدة.',
          'من الميزات التي تصفها الشركة المطوّرة:',
        ],
        items: [
          'ذاكرة الشاشة: يجعل التعرف على النص ما قرأته قابلًا للبحث، ويفتح Control + Space البحث أو السؤال.',
          'المكالمات: تُسجَّل مكالمات Zoom وGoogle Meet وMicrosoft Teams وSlack Huddles وتُنسخ نصيًا في الخط الزمني نفسه.',
          'وصول الوكلاء: أمر `remynd` للقراءة فقط وخادم MCP محلي يتيحان لـ Claude Code وCodex وClaude Desktop البحث في سجلك.',
          'التحكم: إيقاف التسجيل مؤقتًا، وحذف الإطارات، وحظر التطبيقات أو الروابط؛ وتُستثنى مديرات كلمات المرور افتراضيًا.',
          'ReMynd Teams: خطة لكل مقعد مع تقرير أسبوعي عن الأعمال الروتينية؛ وتقول الشركة إنه ليس مراقبة للموظفين.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'محلي أولًا وليس محليًا فقط',
        content: [
          '**تُحفظ التسجيلات والنص المستخرج وفهرس البحث افتراضيًا على حاسوبك، ويعمل التعرف على النص على الجهاز (Apple Vision على Mac)، بحسب الشركة المطوّرة.** وتصف الشركة نفسها التطبيق بأنه محلي أولًا وليس محليًا فقط.',
          'ترسل بعض الميزات نصًا إلى الذكاء الاصطناعي السحابي لدى ReMynd، الذي تقول صفحة الأمان إنه يستخدم نقاط وصول بلا احتفاظ بالبيانات: الملخصات التلقائية للمكالمات في كل الخطط (مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات)، والسرد اليومي في الخطط المدفوعة وبعض الحسابات المجانية المدعوّة (لا يوجد مفتاح داخل التطبيق بعد؛ وتوقفه الشركة بطلب عبر البريد الإلكتروني)، والبحث المصاغ كسؤال، وعمليات البحث على الويب عن الأشخاص والشركات، حيث لا يشمل عدم الاحتفاظ خطوة البحث. وتضيف الشركة أن هذا النص لا يُفحص مسبقًا بحثًا عن كلمات مرور أو مفاتيح.',
          'يمكن للوكيل الذي تربطه أن يعمل على نموذج LLM محلي خاص بك، لكن ملخصات المكالمات والتقارير الخاصة بـ ReMynd تظل تستخدم ذكاءه الاصطناعي السحابي. النسخ الاحتياطي لفيديو الشاشة متوقف افتراضيًا؛ ويمكنك استخدام ReMynd Storage أو حاوية خاصة بك. وتذكر الشركة أنها غير حاصلة على شهادة SOC 2، ولم تُجرِ بعد اختبار اختراق مستقلًا، وتعتمد على FileVault أو BitLocker للتشفير أثناء التخزين. وتذهب تقارير الأعطال وأحداث الاستخدام إلى خدمات طرف ثالث مذكورة في صفحة الأمان.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'ربط Claude Code أو Codex أو نموذج LLM محلي',
        content: [
          '**يصل الوكلاء إلى سجلك عبر أمر `remynd` للقراءة فقط وخادم MCP محلي، ويُفعَّل كلاهما من داخل التطبيق.** تلخّص هذه الخطوات صفحة سطر الأوامر لدى الشركة؛ ولم ننفذها.',
        ],
        numberedItems: [
          'ثبّت ReMynd، وامنحه إذن تسجيل الشاشة، واتركه يسجّل؛ فلا شيء للبحث فيه قبل أن يعمل لفترة.',
          'افتح الإعدادات ← Integrations وفعّل مفتاح Claude أو مفتاح Codex & ChatGPT.',
          'في الطرفية شغّل `~/.local/bin/remynd status`، ثم بحثًا مثل `remynd search "design review"`، أو دع وكيلك يستدعيه.',
          'لإبقاء الوكيل محليًا وجّهه إلى نموذج LLM محلي؛ وتظل ملخصات المكالمات لدى ReMynd تستخدم ذكاءه الاصطناعي السحابي.',
        ],
        note: 'لا يستطيع ReMynd استرجاع عمل سابق لتثبيته. وتقول الشركة إن خادم MCP يتحدث عبر stdio ولا يستمع على الشبكة.',
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والترخيص',
        content: [
          '**التطبيق الكامل على حاسوبك مجاني، وتبدأ الخطط المدفوعة من $12 شهريًا.** تشمل الخطة المجانية التسجيل والبحث وأسئلة الذكاء الاصطناعي بلا بطاقة وبلا تخزين سحابي أو مزامنة. تبلغ Personal ‏$12 شهريًا أو $120 سنويًا مع 100 GB من التخزين السحابي؛ وProfessional ‏$20 شهريًا أو $200 سنويًا مع 500 GB. وعلى Mac تكتب الخطط المدفوعة عملك أيضًا في جلسات مسماة. أما ReMynd Teams فسعره $30 للمقعد.',
          'هذه أسعار الشركة المطوّرة بالدولار الأمريكي من صفحة الأسعار لديها. البرنامج مغلق المصدر. وتقدّم الشركة أيضًا 3 أشهر مجانية من ReMynd Pro لأصحاب البريد الإلكتروني المدرسي.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd مقارنة بالبدائل',
        content: [
          'هذه الإدخالات الثلاثة في الدليل هي أيضًا أدوات ذاكرة أو سياق لحاسوبك.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': 'ReMynd',
            'الشكل': 'تطبيق سطح مكتب، Mac وWindows',
            'السعر والترخيص': 'Freemium، مغلق المصدر',
            'الفرق الأبرز': 'ذاكرة الشاشة والمكالمات',
          },
          {
            'التطبيق': '[Screenpipe](/ar/power-local-llm/screenpipe-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'Freemium، متاح المصدر',
            'الفرق الأبرز': 'REST API محلي وMCP',
          },
          {
            'التطبيق': '[Dayflow](/ar/power-local-llm/dayflow-review)',
            'الشكل': 'تطبيق Mac',
            'السعر والترخيص': 'Freemium، MIT',
            'الفرق الأبرز': 'خط زمني ليوم عملك',
          },
          {
            'التطبيق': '[Sentient OS](/ar/power-local-llm/sentient-os-review)',
            'الشكل': 'تطبيق Mac',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الأبرز': 'يقرأ الملاحظات والبريد والملفات',
          },
        ],
        note: 'تفاصيل الأدوات الأخرى مأخوذة من إدخالات الدليل وأبحاثها وقد تتغير؛ تحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ReMynd مجاني؟',
            a: 'نعم للتطبيق الأساسي: تشمل الخطة المجانية التسجيل والبحث وأسئلة الذكاء الاصطناعي على حاسوبك بلا بطاقة. وتضيف الخطط المدفوعة تخزينًا سحابيًا وجلسات عمل مكتوبة على Mac.',
          },
          {
            q: 'هل يغادر محتوى شاشتي حاسوبي؟',
            a: 'افتراضيًا يبقى الفهرس والتسجيلات على حاسوبك. وبحسب الشركة، تذهب نسخ المكالمات إلى ذكائها الاصطناعي السحابي لإنشاء الملخصات ما لم توقف ذلك؛ وترسل الخطط المدفوعة نص الشاشة للسرد اليومي؛ ويرسل الوكيل الذي تربطه ما يقرؤه إلى مزوّده الخاص. تجد الجدول الكامل في صفحة الأمان.',
          },
          {
            q: 'هل يسجّل النوافذ الخاصة أو مديرات كلمات المرور؟',
            a: 'بحسب الشركة، تُستثنى النوافذ الخاصة ونوافذ التصفح المتخفي في المتصفحات المدعومة افتراضيًا، وتبدأ مديرات كلمات المرور في قائمة الاستثناء. ويمكنك استثناء تطبيقات ومواقع أخرى وإيقاف التسجيل مؤقتًا في أي وقت.',
          },
          {
            q: 'هل يعمل على Mac بمعالج Intel؟',
            a: 'بحسب صفحة التنزيل لدى الشركة، يحتاج إلى جهاز Mac بمعالج Apple silicon (M1 أو أحدث) ونظام macOS 15 أو أحدث. ويُدعم Windows 11 على x64 وARM64.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق ReMynd نظرة إن كنت تريد ذاكرة قابلة للبحث لشاشتك ومكالماتك يستعلم عنها Claude Code أو Codex، وتقبل تصميمًا هجينًا تستخدم فيه بعض الميزات ذكاءً اصطناعيًا سحابيًا.',
          'قبل الاعتماد عليه، أوقف الملخصات التلقائية للمكالمات إن أردت أن تبقى المكالمات على حاسوبك، وراجع قائمة الاستثناء، وتأكد من تفعيل FileVault أو BitLocker. وهو يسجّل المكالمات، لذا قد يلزم موافقة المشاركين فيها. لم نختبر التطبيق بأنفسنا.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ReMynd](https://remyndai.com/) — ملخص المنتج والأسئلة الشائعة.',
          '[الأمان](https://remyndai.com/security/) — ما يغادر حاسوبك ومن يستلمه.',
          '[سياسة الخصوصية](https://remyndai.com/privacy-policy/) — المتحكم في البيانات والموقع والمزوّدون.',
          '[الأسعار](https://remyndai.com/pricing/) — الخطط والأسعار.',
          '[ReMynd في سطر الأوامر](https://remyndai.com/cli/) — CLI وإعداد الوكلاء.',
          '[صفحة التنزيل](https://remyndai.com/downloaded/) — المثبّت ومتطلبات النظام وتاريخ الملف.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Screenpipe](/ar/power-local-llm/screenpipe-review) — سجل قابل للبحث لشاشتك وصوتك.',
          '[مراجعة Dayflow](/ar/power-local-llm/dayflow-review) — خط زمني على Mac ليوم عملك.',
          '[مراجعة Sentient OS](/ar/power-local-llm/sentient-os-review) — ذكاء اصطناعي شخصي على الجهاز لنظام Mac.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-15',
    dateModified: '2026-12-15',
    next_refresh_due: '2027-06-15',
    theme: 'Overview & Reference',
    heroImage: '/images/remynd-review-hero-ko.webp',
    title: 'ReMynd 리뷰: Mac과 Windows용 로컬 우선 화면·통화 메모리',
    seoTitle: 'ReMynd 리뷰: AI 에이전트용 화면 메모리',
    intro: 'ReMynd는 화면과 통화를 기록하고 검색 색인을 내 컴퓨터에 보관하는 데스크톱 앱입니다. 이 리뷰에서는 입수 방법, 로컬에 남는 것, 클라우드 AI로 전송되는 것, 먼저 확인할 사항을 다룹니다.',
    metaDescription: 'ReMynd 리뷰: 화면과 통화를 기록하고 색인을 내 컴퓨터에 보관하며 Claude Code나 Codex가 조회할 수 있는 Mac·Windows 앱. 직접 테스트하지 않았습니다.',
    twitterDescription: 'ReMynd 리뷰: Mac과 Windows용 로컬 우선 화면·통화 메모리. 색인은 내 컴퓨터에 남고 일부 기능은 클라우드 AI를 사용합니다. 무료 요금제가 있습니다.',
    audience: '화면과 통화를 검색 가능한 기억으로 남기고 싶은 Mac·Windows 사용자, 그리고 Claude Code나 Codex가 자신이 한 작업을 알기를 원하는 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'ReMynd review',
    targetKeywords: [
      'remynd 리뷰',
      'remynd',
      'remynd mac',
      '화면 메모리 앱',
      'rewind 대안 mac',
      'remynd claude code',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**ReMynd는 Mac과 Windows용 비공개 소스 데스크톱 앱으로, 화면과 통화를 기록하고 검색 색인을 기본적으로 내 컴퓨터에 보관하며, 사용자나 Claude Code, Codex 같은 에이전트가 그 기록에 대해 질문할 수 있게 합니다.** 당사는 하이브리드, 로컬 우선으로 분류합니다. 일부 기능은 개발사의 클라우드 AI로 텍스트를 보냅니다. 개발사가 버전 번호를 공개하지 않아, 이 리뷰는 공개 페이지와 설치 파일에 근거하며 직접 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'ReMynd는 로컬 AI 앱입니까?',
        answer: '설계상 일부는 그렇습니다. 녹화, 추출된 텍스트, 검색 색인은 기본적으로 내 컴퓨터에 남지만, 통화 요약 같은 일부 기능은 ReMynd의 클라우드 AI로 텍스트를 보냅니다.',
        bullets: [
          '설정에서 자동 통화 요약을 끄면 통화 전사본이 내 컴퓨터에 남습니다.',
          '기록을 조회하려면 설정 → Integrations에서 Claude Code 또는 Codex를 켭니다.',
          '화면 영상 백업은 기본적으로 꺼져 있으며 유료 요금제에 포함됩니다.',
        ],
        updatedDate: '2026-12-15',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'ReMynd 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'ReMynd란',
        anchor: 'what-is-remynd',
      },
      {
        label: '로컬 우선',
        anchor: 'local-first',
      },
      {
        label: '에이전트 연결',
        anchor: 'connect-agents',
      },
      {
        label: '가격',
        anchor: 'pricing',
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
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ReMynd는 화면과 통화를 기록하고 그 기록을 검색하거나 질문할 수 있게 하며, 색인은 기본적으로 내 컴퓨터에 저장됩니다.',
          },
          {
            type: 'plain-terms',
            text: '개발사에 따르면 자동 통화 요약처럼 클라우드 AI로 텍스트를 보내는 기능을 쓰지 않는 한 녹화와 텍스트는 내 컴퓨터에 남으며, 이 요약은 끌 수 있습니다.',
          },
        ],
        items: [
          '내 컴퓨터: 녹화, 추출된 텍스트, 검색 색인. 텍스트 인식은 기기에서 실행됩니다.',
          '클라우드 AI로 전송: 요약용 통화 전사본(모든 요금제, 끌 수 있음), 유료 요금제에서는 일일 서술용 화면 텍스트.',
          '에이전트: Claude Code, Codex, Claude Desktop이 로컬 명령줄과 MCP 서버로 기록을 조회할 수 있습니다.',
          '비용: 무료 요금제가 있으며, 월 $12부터인 유료 요금제는 클라우드 백업과 글로 정리된 작업 세션을 추가합니다.',
          '플랫폼: Mac(Apple 실리콘, macOS 15 이상)과 Windows 11. 비공개 소스.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'ReMynd 받기',
        content: [
          '**개발사 웹사이트에서 설치 파일을 내려받습니다.** Mac용은 .dmg 파일이며 먼저 이메일 주소를 요구합니다. 사이트에는 Windows 11용 설치 파일도 있습니다.',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': '설치 파일(Mac·Windows)',
            '링크': '[ReMynd 다운로드](https://remyndai.com/downloaded/)',
          },
          {
            '항목': '웹사이트',
            '링크': '[remyndai.com](https://remyndai.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[ReMynd 개인정보 처리방침](https://remyndai.com/privacy-policy/)',
          },
          {
            '항목': '보안 페이지',
            '링크': '[ReMynd 보안 페이지](https://remyndai.com/security/)',
          },
        ],
        note: 'Mac 앱에는 Apple 실리콘(M1 이상)과 macOS 15 이상이 필요하고, Windows 11은 x64 또는 ARM64에서 실행됩니다. 명령줄과 로컬 MCP 서버는 앱에 포함되어 있으며 설정 → Integrations에서 켭니다. RAM 수치는 찾지 못했습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'ReMynd',
        ],
        rows: [
          {
            '항목': '버전',
            ReMynd: '미공개, 설치 파일 날짜 2026년 12월 2일',
          },
          {
            '항목': '최근 업스트림 업데이트',
            ReMynd: '2026년 12월 2일',
          },
          {
            '항목': '유형',
            ReMynd: 'CLI·MCP 서버가 있는 데스크톱 앱',
          },
          {
            '항목': '실행 방식',
            ReMynd: '하이브리드, 로컬 우선',
          },
          {
            '항목': '로컬 LLM 지원',
            ReMynd: '연결한 에이전트 경유, 자체 요약은 클라우드 AI',
          },
          {
            '항목': '플랫폼',
            ReMynd: 'Mac(Apple 실리콘, macOS 15+), Windows 11',
          },
          {
            '항목': '라이선스',
            ReMynd: '독점(비공개 소스)',
          },
          {
            '항목': '가격',
            ReMynd: '무료, 유료는 월 $12부터',
          },
        ],
      },
      whatIs: {
        id: 'what-is-remynd',
        title: 'ReMynd란',
        content: [
          '**ReMynd는 화면에 표시된 내용과 통화에서 오간 말을 기록해 검색하거나 질문할 수 있게 합니다.** Move37이라는 이름으로 활동하는 M37 Inc.가 만들며, 개인정보 처리방침에 따르면 이 회사는 미국에 있습니다.',
          '개발사가 설명하는 기능은 다음과 같습니다.',
        ],
        items: [
          '화면 메모리: 텍스트 인식으로 읽은 내용을 검색할 수 있고, Control + Space로 검색이나 질문을 엽니다.',
          '통화: Zoom, Google Meet, Microsoft Teams, Slack Huddles를 녹음하고 같은 타임라인에 전사합니다.',
          '에이전트 접근: 읽기 전용 `remynd` 명령과 로컬 MCP 서버로 Claude Code, Codex, Claude Desktop이 기록을 검색합니다.',
          '제어: 기록 일시 중지, 프레임 삭제, 앱이나 URL 차단이 가능하며 비밀번호 관리자는 기본적으로 제외됩니다.',
          'ReMynd Teams: 좌석당 요금제로, 반복 업무에 대한 주간 보고서를 제공합니다. 개발사는 직원 감시가 아니라고 밝힙니다.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: '로컬 우선이지만 로컬 전용은 아님',
        content: [
          '**개발사에 따르면 녹화, 추출된 텍스트, 검색 색인은 기본적으로 내 컴퓨터에 저장되며 텍스트 인식은 기기에서(Mac에서는 Apple Vision) 실행됩니다.** 개발사 스스로도 이 앱을 로컬 전용이 아닌 로컬 우선이라고 설명합니다.',
          '일부 기능은 ReMynd의 클라우드 AI로 텍스트를 보내며, 보안 페이지에 따르면 이 AI는 데이터를 보관하지 않는 엔드포인트를 사용합니다. 해당 기능은 모든 요금제의 자동 통화 요약(기본 켜짐, 설정에서 끌 수 있음), 유료 요금제와 일부 초대된 무료 계정의 일일 서술(앱 안에 아직 스위치가 없으며 이메일로 요청하면 개발사가 끔), 질문 형태의 검색, 인물과 기업에 대한 웹 조회입니다. 웹 조회에서는 데이터 비보관이 검색 단계에는 적용되지 않습니다. 개발사는 이 텍스트를 보내기 전에 비밀번호나 키가 있는지 검사하지 않는다고 덧붙입니다.',
          '연결한 에이전트는 내 로컬 LLM에서 실행할 수 있지만, ReMynd 자체의 통화 요약과 보고서는 계속 클라우드 AI를 사용합니다. 화면 영상 백업은 기본적으로 꺼져 있으며 ReMynd Storage 또는 직접 마련한 비공개 버킷을 쓸 수 있습니다. 개발사는 SOC 2 인증이 없고, 독립적인 침투 테스트를 아직 마치지 않았으며, 저장 데이터 암호화는 FileVault나 BitLocker에 의존한다고 밝힙니다. 충돌 보고서와 사용 이벤트는 보안 페이지에 나열된 외부 서비스로 전송됩니다.',
        ],
      },
      setup: {
        id: 'connect-agents',
        title: 'Claude Code, Codex 또는 로컬 LLM 연결',
        content: [
          '**에이전트는 읽기 전용 `remynd` 명령과 로컬 MCP 서버를 통해 기록에 접근하며, 둘 다 앱에서 켭니다.** 아래 단계는 개발사의 명령줄 페이지를 요약한 것이며 당사가 실행해 보지는 않았습니다.',
        ],
        numberedItems: [
          'ReMynd를 설치하고 화면 기록 권한을 허용한 뒤 기록하게 둡니다. 한동안 실행하기 전에는 검색할 내용이 없습니다.',
          '설정 → Integrations를 열어 Claude 또는 Codex & ChatGPT 스위치를 켭니다.',
          '터미널에서 `~/.local/bin/remynd status`를 실행한 뒤 `remynd search "design review"` 같은 검색을 하거나, 에이전트가 호출하게 합니다.',
          '에이전트를 로컬로 유지하려면 로컬 LLM을 지정합니다. ReMynd 자체의 통화 요약은 계속 클라우드 AI를 사용합니다.',
        ],
        note: 'ReMynd는 설치 이전의 작업을 복구할 수 없습니다. 개발사에 따르면 MCP 서버는 stdio로 통신하며 네트워크에서 수신 대기하지 않습니다.',
      },
      pricing: {
        id: 'pricing',
        title: '가격과 라이선스',
        content: [
          '**내 컴퓨터에서 쓰는 전체 앱은 무료이며, 유료 요금제는 월 $12부터 시작합니다.** 무료 요금제에는 카드 없이 기록, 검색, AI 질문이 포함되며 클라우드 저장소와 동기화는 없습니다. Personal은 월 $12 또는 연 $120에 클라우드 저장소 100 GB, Professional은 월 $20 또는 연 $200에 500 GB입니다. Mac에서는 유료 요금제가 작업을 이름 붙은 세션으로 정리해 줍니다. ReMynd Teams는 좌석당 $30입니다.',
          '이 가격은 개발사 요금 페이지의 미국 달러 표기입니다. 소프트웨어는 비공개 소스입니다. 개발사는 학교 이메일이 있는 사용자에게 ReMynd Pro 3개월 무료도 제공합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'ReMynd와 대안 비교',
        content: [
          '다음 세 디렉터리 항목도 컴퓨터의 기억이나 맥락을 다루는 도구입니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격과 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': 'ReMynd',
            '형태': '데스크톱 앱, Mac·Windows',
            '가격과 라이선스': '프리미엄, 비공개 소스',
            '핵심 차이': '화면·통화 메모리',
          },
          {
            '앱': '[Screenpipe](/ko/power-local-llm/screenpipe-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '프리미엄, 소스 공개형',
            '핵심 차이': '로컬 REST API와 MCP',
          },
          {
            '앱': '[Dayflow](/ko/power-local-llm/dayflow-review)',
            '형태': 'Mac 앱',
            '가격과 라이선스': '프리미엄, MIT',
            '핵심 차이': '업무일 타임라인',
          },
          {
            '앱': '[Sentient OS](/ko/power-local-llm/sentient-os-review)',
            '형태': 'Mac 앱',
            '가격과 라이선스': '무료, AGPL-3.0',
            '핵심 차이': '메모·메일·파일을 읽음',
          },
        ],
        note: '다른 도구의 세부 정보는 당사 디렉터리 항목과 그 조사에서 가져온 것으로 바뀔 수 있으니 각 프로젝트를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'ReMynd는 무료입니까?',
            a: '네, 주요 앱은 무료입니다. 무료 요금제에는 카드 없이 내 컴퓨터에서 기록, 검색, AI 질문이 포함됩니다. 유료 요금제는 클라우드 저장소를 추가하며, Mac에서는 글로 정리된 작업 세션도 제공합니다.',
          },
          {
            q: '화면 내용이 내 컴퓨터 밖으로 나갑니까?',
            a: '기본적으로 색인과 녹화는 내 컴퓨터에 남습니다. 개발사에 따르면 통화 전사본은 끄지 않는 한 요약을 위해 클라우드 AI로 전송되고, 유료 요금제는 일일 서술을 위해 화면 텍스트를 보내며, 연결한 에이전트는 읽은 내용을 자체 제공업체로 보냅니다. 전체 표는 보안 페이지에 있습니다.',
          },
          {
            q: '비공개 창이나 비밀번호 관리자도 기록합니까?',
            a: '개발사에 따르면 지원되는 브라우저의 비공개·시크릿 창은 기본적으로 제외되고, 비밀번호 관리자는 처음부터 제외 목록에 들어 있습니다. 다른 앱과 사이트도 제외할 수 있고 기록은 언제든 일시 중지할 수 있습니다.',
          },
          {
            q: 'Intel Mac에서 실행됩니까?',
            a: '개발사의 다운로드 페이지에 따르면 Apple 실리콘(M1 이상) Mac과 macOS 15 이상이 필요합니다. Windows 11은 x64와 ARM64를 지원합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '화면과 통화를 검색할 수 있는 기억으로 남기고 Claude Code나 Codex가 조회하게 하고 싶으며, 일부 기능이 클라우드 AI를 쓰는 하이브리드 설계를 받아들일 수 있다면 ReMynd는 살펴볼 만합니다.',
          '의지하기 전에, 통화를 내 컴퓨터에만 두려면 자동 통화 요약을 끄고, 제외 목록을 확인하고, FileVault나 BitLocker가 켜져 있는지 확인하십시오. 통화를 기록하므로 상대방의 동의가 필요할 수 있습니다. 당사는 이 앱을 직접 테스트하지 않았습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[ReMynd](https://remyndai.com/) — 제품 개요와 FAQ.',
          '[보안](https://remyndai.com/security/) — 컴퓨터 밖으로 나가는 데이터와 수신자.',
          '[개인정보 처리방침](https://remyndai.com/privacy-policy/) — 관리자, 소재지, 협력 업체.',
          '[요금](https://remyndai.com/pricing/) — 요금제와 가격.',
          '[명령줄의 ReMynd](https://remyndai.com/cli/) — CLI와 에이전트 설정.',
          '[다운로드 페이지](https://remyndai.com/downloaded/) — 설치 파일, 시스템 요구 사항, 파일 날짜.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Screenpipe 리뷰](/ko/power-local-llm/screenpipe-review) — 화면과 오디오를 검색할 수 있는 기록.',
          '[Dayflow 리뷰](/ko/power-local-llm/dayflow-review) — Mac에서 보는 업무일 타임라인.',
          '[Sentient OS 리뷰](/ko/power-local-llm/sentient-os-review) — Mac용 온디바이스 개인 AI.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
