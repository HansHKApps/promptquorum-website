// My Virtual Office Review: The Free Demo Stops at 3 Agents
// Slug: my-virtual-office-review
// Companion to: munder-difflin-review, mission-control-review, paperclip-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): myvirtualoffice.ai, github.com/eliautobot/my-virtual-office (README, LICENSE,
// app/license.py, app/index.html, docs/UPDATING.md, docs/RELEASE-NOTES-0.23.0.md, docker-compose.yml). /privacy, /terms and /impressum
// on the site return the homepage. The USD licence is vendor-billed (no local price). Last upstream update 2026-12-24. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://myvirtualoffice.ai/',
    nugget: {
      angle: 'free demo stops at 3 agents',
      fact: 'The free demo allows up to 3 agents and locks Agent Studio, the office editor, cron jobs, the SMS panel and the agent browser.',
      sourceUrl: 'https://github.com/eliautobot/my-virtual-office#demo-and-full-license',
      readDate: '2026-12-25',
    },
    theme: 'Local AI Agents & Tool Use',
    title: 'My Virtual Office Review: The Free Demo Stops at 3 Agents',
    seoTitle: 'My Virtual Office Review: The Free Demo Stops at 3 Agents',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/) is a self-hosted web app that shows your AI agents as characters in an office, where you can chat with them and answer their approval requests. It runs no model itself; it connects to agent tools you already use. This review is based on the maker\'s website, README and source code, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'My Virtual Office shows AI agents as office workers. The free demo allows 3 agents; without a passcode, anyone who reaches its port can use it.',
    twitterDescription: 'My Virtual Office review: a self-hosted office view of your AI agents. Demo limits, licence price, passcode and missing privacy page.',
    audience: 'People who run AI agent tools and want to know what My Virtual Office shows, what the free demo leaves out and what to secure first.',
    readTime: '4 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'My Virtual Office review',
    targetKeywords: [
      'my virtual office review',
      'myvirtualoffice.ai',
      'my virtual office ai agents',
      'virtual office for openclaw',
      'my virtual office demo limit',
      'self-hosted agent office',
      'agent dashboard local ai',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Office is free to try with up to 3 agents; more agents, Agent Studio and the office editor need a paid licence key.** **It can make real agents do work, so set a passcode before anyone else can reach it.**',
    quickAnswerTop: {
      en: {
        question: 'Does My Virtual Office run AI models itself?',
        answer: 'No. It connects to agent tools such as OpenClaw, Hermes, Codex or Claude Code, and the models are whatever those tools use. Whether your prompts stay on your own hardware depends on that choice.',
        bullets: [
          'The source code labels Ollama and LM Studio as local model providers.',
          'Docker images are published for x86_64 and ARM64, including the Raspberry Pi 5.',
          'The interface comes in 12 languages.',
          'The office can be shown in 2D or 3D.',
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
        label: 'Before You Install My Virtual Office',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is My Virtual Office?',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Get in the Office',
        anchor: 'key-features',
      },
      {
        label: 'Security and Your Data',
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
            text: 'My Virtual Office is a self-hosted browser office that shows what your AI agents are doing and lets you chat with them.',
          },
          {
            type: 'plain-terms',
            text: 'Instead of reading logs, you watch your agents at desks and click one to talk to it or approve a step.',
          },
        ],
        items: [
          'Version: 0.23.0, released on 24 December 2026, so no stale-project warning applies.',
          'Licence: AGPL-3.0-or-later, with commercial licensing offered separately.',
          'Hosting: you run the server yourself with Docker or Python.',
          'Price: the maker\'s site lists $9.99 once for the Early Bird full build.',
          'Legal pages: we found no privacy policy or terms page.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the website, README and source code, read on 25 December 2026. PromptQuorum has not installed or run My Virtual Office.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install My Virtual Office',
        content: '**Check the demo limits and what the container can reach on your machine.**',
        items: [
          'What the front page does not spell out: per the [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), the demo also locks cron jobs, the SMS panel and the agent browser.',
          'Known limit: the [0.23.0 notes](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) say Antigravity was tested only up to its sign-in with the real program, and Claude Code with an Anthropic key the same way.',
          'Be careful: the Docker Compose file mounts your OpenClaw folder and, by default read-write, your Hermes folder into the container.',
          'Alternatives: [Munder Difflin](/power-local-llm/munder-difflin-review), [Mission Control](/power-local-llm/mission-control-review) or [Paperclip](/power-local-llm/paperclip-review), depending on whether you want an office view or a task dashboard.',
          'What this page adds: demo limits, network exposure and the missing legal pages in one place.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'What Is My Virtual Office?',
        content: [
          '**My Virtual Office puts your AI agents on one browser page drawn as an office.** Per the README, the agents move according to their real work: the command they run, the file they edit or the approval they wait for.',
          'It connects to OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode and Antigravity. The latest release added a Company view for handing work between agents, plus group chats.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**My Virtual Office is installed from GitHub with Docker Compose or plain Python.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'How to get it': 'Clone, run docker compose up -d, open /setup on port 8090',
          },
          {
            Option: 'Without Docker',
            'How to get it': 'Python 3 plus Node.js 22.19 or newer, per the README',
          },
          {
            Option: 'Price',
            'How to get it': 'Free demo, or the paid key sold through the website',
          },
          {
            Option: 'Website',
            'How to get it': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found',
          },
        ],
        note: 'A terminal is required. Per the README, the licence key is checked once online with Lemon Squeezy and then works offline.',
      },
      features: {
        id: 'key-features',
        title: 'What You Get in the Office',
        content: [
          '**These features come from the README and release notes; none has been tested.**',
        ],
        items: [
          '**Chat.** Talk to one agent or a whole group, with files and voice input.',
          '**Approvals and permissions.** Requests waiting for you appear in the office; Codex and Claude Code agents have their own permission settings.',
          '**Agent PC.** A read-only view of each agent\'s workspace files.',
          '**Organisation.** Projects, meetings, a skills library and branches that group agents.',
          '**Languages.** English, Spanish, Brazilian Portuguese, Chinese, Japanese, Hindi, German, Korean, Russian, French, Indonesian and Thai.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Security and Your Data',
        content: [
          '**Without a passcode, anyone who can reach the office port, 8090 by default, can use it.** The README advises a passcode on shared networks, a private network such as Tailscale for remote access and no direct exposure to the internet.',
          'Settings and provider secrets are kept in the office\'s data folder. While the office is open, the server also asks GitHub about twice a day for a newer release; this can be turned off in Settings or with VO_UPDATE_CHECK=0. What your agents send to a model provider is decided by each agent tool.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'We found no privacy policy or terms page: on 25 December 2026 those addresses on myvirtualoffice.ai showed the homepage. The statements above come from the README and code; PromptQuorum has not inspected network traffic.',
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
            App: '[Munder Difflin](/power-local-llm/munder-difflin-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free app, paid Pro / MIT Classic edition',
            'Key difference': 'Desktop office running coding agents from your CLIs',
          },
          {
            App: '[Mission Control](/power-local-llm/mission-control-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Dashboard to dispatch tasks, review runs, track spend',
          },
          {
            App: '[Paperclip](/power-local-llm/paperclip-review)',
            Platforms: 'Self-hosted, browser',
            'Price / license': 'Free / MIT',
            'Key difference': 'Control plane with org chart, goals, budgets and approvals',
          },
        ],
        note: 'Facts from each app\'s PromptQuorum entry; none was tested against My Virtual Office.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use My Virtual Office without OpenClaw?',
            a: 'Yes. OpenClaw is one of several providers; Hermes, Codex, OpenCode and others connect from the Agent Providers window.',
          },
          {
            q: 'Is My Virtual Office open source if there is a paid key?',
            a: 'The code is published under an open-source licence. The key unlocks premium features of the self-hosted app.',
          },
          {
            q: 'Does My Virtual Office run on a Raspberry Pi?',
            a: 'The README says ARM64 images cover such boards; the optional agent browser recipe is x86_64 only.',
          },
          {
            q: 'How do I update My Virtual Office?',
            a: 'Back up the data volume, then run docker compose pull virtual-office and docker compose up -d virtual-office.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'My Virtual Office suits people who already run agent tools and want to see and steer them from a single page. Try the demo first and weigh the missing legal pages before paying. Without an agent tool already running, there is little for it to show.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — product description, price and plans, read 25 December 2026.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — install steps, demo limits, security and features, read 25 December 2026.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — demo limits and licence activation code, read 25 December 2026.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — release of 24 December 2026 and known limits, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Munder Difflin](/power-local-llm/munder-difflin-review) — another office-style view of coding agents.',
          '[Mission Control](/power-local-llm/mission-control-review) — a dashboard for dispatching and reviewing agent tasks.',
          '[Paperclip](/power-local-llm/paperclip-review) — a control plane with budgets and approvals.',
          '[OpenClaw](/power-local-llm/openclaw-review) — one of the agent tools the office connects to.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'My Virtual Office Review: The Free Demo Stops at 3 Agents',
      description: 'My Virtual Office shows AI agents as office workers. The free demo allows 3 agents; without a passcode, anyone who reaches its port can use it.',
      url: 'https://www.promptquorum.com/power-local-llm/my-virtual-office-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People running AI agent tools who want one self-hosted view of them',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'My Virtual Office',
          url: 'https://myvirtualoffice.ai/',
          softwareVersion: '0.23.0',
          operatingSystem: 'Linux, macOS, Windows',
          applicationCategory: 'DeveloperApplication',
          license: 'https://www.gnu.org/licenses/agpl-3.0.html',
        },
        {
          '@type': 'Thing',
          name: 'AI agent monitoring',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/my-virtual-office-review',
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
          name: 'My Virtual Office Review',
          item: 'https://www.promptquorum.com/power-local-llm/my-virtual-office-review',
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
    title: 'My Virtual Office Test-Check: Gratis-Demo nur 3 Agenten',
    seoTitle: 'My Virtual Office Test-Check: Gratis-Demo nur 3 Agenten',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/) ist eine selbst gehostete Web-App, die Ihre KI-Agenten als Figuren in einem Büro zeigt. Dort können Sie mit ihnen chatten und Freigaben beantworten. Ein eigenes Modell führt die App nicht aus; sie verbindet sich mit Agenten-Werkzeugen, die Sie schon nutzen. Grundlage sind Website, README und Quellcode, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'My Virtual Office zeigt KI-Agenten als Büroteam. Die Gratis-Demo erlaubt 3 Agenten, und ohne Passcode kann jeder mit Portzugriff das Büro bedienen.',
    twitterDescription: 'My Virtual Office im Check: selbst gehostetes Büro für KI-Agenten. Demo-Grenzen, Lizenzpreis, Passcode und fehlende Datenschutzseite.',
    audience: 'Alle, die Agenten-Werkzeuge betreiben und wissen möchten, was My Virtual Office zeigt, was der Gratis-Demo fehlt und was zuerst abzusichern ist.',
    readTime: '4 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'My Virtual Office Erfahrungen',
    targetKeywords: [
      'my virtual office erfahrungen',
      'myvirtualoffice.ai',
      'my virtual office ki agenten',
      'virtuelles büro für openclaw',
      'my virtual office demo grenze',
      'selbst gehostetes agenten büro',
      'agenten dashboard lokale ki',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Office lässt sich kostenlos mit bis zu 3 Agenten ausprobieren; mehr Agenten, Agent Studio und der Büro-Editor verlangen einen kostenpflichtigen Lizenzschlüssel.** **Die App kann echte Agenten arbeiten lassen, setzen Sie also einen Passcode, bevor andere sie erreichen.**',
    quickAnswerTop: {
      de: {
        question: 'Führt My Virtual Office selbst KI-Modelle aus?',
        answer: 'Nein. Die App verbindet sich mit Werkzeugen wie OpenClaw, Hermes, Codex oder Claude Code, und es gelten deren Modelle. Ob Ihre Prompts auf eigener Hardware bleiben, hängt von dieser Wahl ab.',
        bullets: [
          'Der Quellcode führt Ollama und LM Studio als lokale Modellanbieter.',
          'Docker-Images gibt es für x86_64 und ARM64, auch für den Raspberry Pi 5.',
          'Die Oberfläche gibt es in 12 Sprachen.',
          'Das Büro lässt sich in 2D oder 3D anzeigen.',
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
        label: 'Bevor Sie My Virtual Office installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist My Virtual Office?',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: 'Herunterladen',
        anchor: 'get-it',
      },
      {
        label: 'Was das Büro bietet',
        anchor: 'key-features',
      },
      {
        label: 'Sicherheit und Ihre Daten',
        anchor: 'privacy',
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
            text: 'My Virtual Office ist ein selbst gehostetes Büro im Browser, das zeigt, was Ihre KI-Agenten tun, und Chats mit ihnen erlaubt.',
          },
          {
            type: 'plain-terms',
            text: 'Statt Protokolle zu lesen, sehen Sie Ihre Agenten am Schreibtisch und klicken einen an, um mit ihm zu sprechen oder einen Schritt zu erlauben.',
          },
        ],
        items: [
          'Version: 0.23.0 vom 24. Dezember 2026, daher gilt keine Inaktivitätswarnung.',
          'Lizenz: AGPL-3.0-or-later; gewerbliche Lizenzen werden gesondert angeboten.',
          'Betrieb: Den Server betreiben Sie selbst mit Docker oder Python.',
          'Preis: Die Website nennt einmalig $9.99 für die Early-Bird-Vollversion.',
          'Rechtliches: Wir haben weder Datenschutzerklärung noch Nutzungsbedingungen gefunden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, README und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat My Virtual Office nicht installiert oder ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie My Virtual Office installieren',
        content: '**Prüfen Sie die Grenzen der Demo und worauf der Container zugreifen kann.**',
        items: [
          'Was die Startseite nicht ausspricht: Laut [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license) sperrt die Demo auch Cron-Jobs, SMS-Panel und Agent-Browser.',
          'Bekannte Grenze: Laut den [Hinweisen zu 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) wurde Antigravity mit dem echten Programm nur bis zur Anmeldung getestet, Claude Code mit Anthropic-Schlüssel ebenso.',
          'Vorsicht: Die Docker-Compose-Datei bindet Ihren OpenClaw-Ordner und, standardmäßig mit Schreibrecht, Ihren Hermes-Ordner in den Container ein.',
          'Alternativen: [Munder Difflin](/de/power-local-llm/munder-difflin-review), [Mission Control](/de/power-local-llm/mission-control-review) oder [Paperclip](/de/power-local-llm/paperclip-review), je nachdem, ob Sie eine Büroansicht oder ein Aufgaben-Dashboard wollen.',
          'Was diese Seite ergänzt: Demo-Grenzen, Netzwerkzugriff und fehlende Rechtstexte an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'Was ist My Virtual Office?',
        content: [
          '**My Virtual Office stellt Ihre KI-Agenten auf einer als Büro gezeichneten Browserseite dar.** Laut README bewegen sie sich passend zu ihrer echten Arbeit: zum ausgeführten Befehl, zur bearbeiteten Datei oder zur erwarteten Freigabe.',
          'Die App verbindet sich mit OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode und Antigravity. Die neueste Version brachte eine Company-Ansicht zur Arbeitsübergabe zwischen Agenten sowie Gruppenchats.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen',
        content: [
          '**My Virtual Office wird von GitHub mit Docker Compose oder reinem Python installiert.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'So bekommen Sie es': 'Klonen, docker compose up -d, dann /setup auf Port 8090',
          },
          {
            Option: 'Ohne Docker',
            'So bekommen Sie es': 'Python 3 und Node.js 22.19 oder neuer, laut README',
          },
          {
            Option: 'Preis',
            'So bekommen Sie es': 'Gratis-Demo oder der über die Website verkaufte Schlüssel',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': 'Keine gefunden',
          },
        ],
        note: 'Sie brauchen ein Terminal. Laut README wird der Lizenzschlüssel einmal online bei Lemon Squeezy geprüft und funktioniert dann offline. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      features: {
        id: 'key-features',
        title: 'Was das Büro bietet',
        content: [
          '**Diese Funktionen stammen aus README und Versionshinweisen und wurden nicht getestet.**',
        ],
        items: [
          '**Chat.** Mit einem Agenten oder einer Gruppe sprechen, mit Dateien und Spracheingabe.',
          '**Freigaben und Rechte.** Offene Anfragen erscheinen im Büro; Codex- und Claude-Code-Agenten haben eigene Rechte-Einstellungen.',
          '**Agent PC.** Nur lesender Blick auf die Arbeitsdateien jedes Agenten.',
          '**Organisation.** Projekte, Meetings, eine Skill-Bibliothek und Abteilungen, die Agenten gruppieren.',
          '**Sprachen.** Englisch, Spanisch, brasilianisches Portugiesisch, Chinesisch, Japanisch, Hindi, Deutsch, Koreanisch, Russisch, Französisch, Indonesisch und Thai.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Sicherheit und Ihre Daten',
        content: [
          '**Ohne Passcode kann jeder, der den Port des Büros erreicht (standardmäßig 8090), es bedienen.** Die README rät in geteilten Netzen zum Passcode, für Fernzugriff zu einem privaten Netz wie Tailscale und davon ab, das Büro direkt ins Internet zu stellen.',
          'Einstellungen und Anbieter-Geheimnisse liegen im Datenordner der App. Solange das Büro geöffnet ist, fragt der Server etwa zweimal täglich bei GitHub nach einer neuen Version; das lässt sich in den Einstellungen oder mit VO_UPDATE_CHECK=0 abschalten. Was Ihre Agenten an einen Modellanbieter senden, bestimmt das jeweilige Werkzeug.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Wir haben weder Datenschutzerklärung noch Nutzungsbedingungen gefunden: Am 25. Dezember 2026 zeigten diese Adressen auf myvirtualoffice.ai die Startseite. Die Angaben oben stammen aus README und Code; PromptQuorum hat keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[Munder Difflin](/de/power-local-llm/munder-difflin-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'App gratis, Pro kostenpflichtig / MIT (Classic)',
            'Wichtigster Unterschied': 'Desktop-Büro für Coding-Agenten aus Ihren CLIs',
          },
          {
            App: '[Mission Control](/de/power-local-llm/mission-control-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Dashboard für Aufgaben, Laufprüfung und Kosten',
          },
          {
            App: '[Paperclip](/de/power-local-llm/paperclip-review)',
            Plattformen: 'Selbst gehostet, Browser',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Steuerzentrale: Organigramm, Ziele, Budgets, Freigaben',
          },
        ],
        note: 'Angaben aus den jeweiligen PromptQuorum-Einträgen; nichts davon wurde gegen My Virtual Office getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich My Virtual Office ohne OpenClaw nutzen?',
            a: 'Ja. OpenClaw ist nur einer von mehreren Anbietern; Hermes, Codex, OpenCode und weitere werden im Fenster Agent Providers verbunden.',
          },
          {
            q: 'Ist My Virtual Office trotz Bezahlschlüssel Open Source?',
            a: 'Der Code steht unter einer Open-Source-Lizenz. Der Schlüssel schaltet Premiumfunktionen der selbst gehosteten App frei.',
          },
          {
            q: 'Läuft My Virtual Office auf dem Raspberry Pi?',
            a: 'Laut README decken die ARM64-Images solche Boards ab; das optionale Agent-Browser-Rezept läuft nur auf x86_64.',
          },
          {
            q: 'Wie aktualisiere ich My Virtual Office?',
            a: 'Datenvolume sichern, dann docker compose pull virtual-office und docker compose up -d virtual-office ausführen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'My Virtual Office passt zu Nutzern, die bereits Agenten-Werkzeuge betreiben und sie auf einer Seite sehen und steuern möchten. Testen Sie zuerst die Demo und wägen Sie vor dem Kauf die fehlenden Rechtstexte ab. Ohne laufendes Agenten-Werkzeug gibt es wenig zu sehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — Produktbeschreibung, Preis und Varianten, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — Installation, Demo-Grenzen, Sicherheit und Funktionen, gelesen am 25. Dezember 2026.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — Code zu Demo-Grenzen und Lizenzaktivierung, gelesen am 25. Dezember 2026.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — Version vom 24. Dezember 2026 und bekannte Grenzen, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Munder Difflin](/de/power-local-llm/munder-difflin-review) — eine weitere Büroansicht für Coding-Agenten.',
          '[Mission Control](/de/power-local-llm/mission-control-review) — ein Dashboard zum Verteilen und Prüfen von Agentenaufgaben.',
          '[Paperclip](/de/power-local-llm/paperclip-review) — eine Steuerzentrale mit Budgets und Freigaben.',
          '[OpenClaw](/de/power-local-llm/openclaw-review) — eines der Werkzeuge, mit denen sich das Büro verbindet.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'My Virtual Office : la démo gratuite s’arrête à 3 agents',
    seoTitle: 'My Virtual Office : la démo gratuite s’arrête à 3 agents',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/) est une application web auto-hébergée qui affiche vos agents IA comme des personnages dans un bureau, où vous pouvez leur parler et répondre à leurs demandes de validation. Elle n’exécute aucun modèle : elle se connecte aux outils d’agents que vous utilisez déjà. Cette fiche repose sur le site, le README et le code source, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'My Virtual Office affiche vos agents IA dans un bureau. La démo gratuite en accepte 3, et sans code, quiconque atteint son port peut l’utiliser.',
    twitterDescription: 'Avis My Virtual Office : un bureau auto-hébergé pour agents IA. Limites de la démo, prix, code d’accès et page de confidentialité absente.',
    audience: 'Les utilisateurs d’outils d’agents IA qui veulent savoir ce que montre My Virtual Office, ce que la démo n’inclut pas et ce qu’il faut sécuriser d’abord.',
    readTime: '4 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis My Virtual Office',
    targetKeywords: [
      'avis my virtual office',
      'myvirtualoffice.ai',
      'my virtual office agents ia',
      'bureau virtuel pour openclaw',
      'limite démo my virtual office',
      'bureau d’agents auto-hébergé',
      'tableau de bord agents ia locale',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Office s’essaie gratuitement avec 3 agents au plus ; davantage d’agents, Agent Studio et l’éditeur de bureau exigent une clé de licence payante.** **L’application peut faire agir de vrais agents : définissez un code d’accès avant que d’autres puissent l’atteindre.**',
    quickAnswerTop: {
      fr: {
        question: 'My Virtual Office exécute-t-il des modèles d’IA ?',
        answer: 'Non. Il se connecte à des outils comme OpenClaw, Hermes, Codex ou Claude Code, et les modèles sont ceux de ces outils. Que vos prompts restent sur votre matériel dépend de ce choix.',
        bullets: [
          'Le code source désigne Ollama et LM Studio comme fournisseurs de modèles locaux.',
          'Des images Docker existent pour x86_64 et ARM64, dont le Raspberry Pi 5.',
          'L’interface est proposée en 12 langues.',
          'Le bureau s’affiche en 2D ou en 3D.',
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
        label: 'Avant d’installer My Virtual Office',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que My Virtual Office ?',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Ce que propose le bureau',
        anchor: 'key-features',
      },
      {
        label: 'Sécurité et vos données',
        anchor: 'privacy',
      },
      {
        label: 'Alternatives et concurrents',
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
            text: 'My Virtual Office est un bureau auto-hébergé dans le navigateur qui montre l’activité de vos agents IA et permet de leur parler.',
          },
          {
            type: 'plain-terms',
            text: 'Au lieu de lire des journaux, vous voyez vos agents à leur poste et en cliquez un pour lui parler ou valider une étape.',
          },
        ],
        items: [
          'Version : 0.23.0 du 24 décembre 2026, aucun avertissement d’inactivité ne s’applique.',
          'Licence : AGPL-3.0-or-later, avec une licence commerciale proposée à part.',
          'Hébergement : vous faites tourner le serveur vous-même avec Docker ou Python.',
          'Prix : le site affiche $9.99 en une fois pour la version complète Early Bird.',
          'Pages légales : nous n’avons trouvé ni politique de confidentialité ni conditions.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette fiche repose sur le site, le README et le code source, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté My Virtual Office.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer My Virtual Office',
        content: '**Vérifiez les limites de la démo et ce que le conteneur peut atteindre sur votre machine.**',
        items: [
          'Ce que la page d’accueil ne dit pas clairement : selon le [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), la démo bloque aussi les tâches cron, le panneau SMS et le navigateur d’agent.',
          'Limite connue : les [notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) indiquent qu’Antigravity n’a été testé avec le vrai programme que jusqu’à la connexion, et Claude Code avec une clé Anthropic de même.',
          'Prudence : le fichier Docker Compose monte dans le conteneur votre dossier OpenClaw et, en lecture-écriture par défaut, votre dossier Hermes.',
          'Alternatives : [Munder Difflin](/fr/power-local-llm/munder-difflin-review), [Mission Control](/fr/power-local-llm/mission-control-review) ou [Paperclip](/fr/power-local-llm/paperclip-review), selon que vous voulez une vue bureau ou un tableau de tâches.',
          'Ce que cette page ajoute : limites de la démo, exposition réseau et pages légales absentes au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'Qu’est-ce que My Virtual Office ?',
        content: [
          '**My Virtual Office réunit vos agents IA sur une page web dessinée comme un bureau.** Selon le README, ils bougent d’après leur travail réel : la commande lancée, le fichier modifié ou la validation attendue.',
          'Il se connecte à OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode et Antigravity. La dernière version a ajouté une vue Company pour transmettre du travail entre agents, et des discussions de groupe.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**My Virtual Office s’installe depuis GitHub avec Docker Compose ou Python seul.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Docker Compose',
            'Comment l’obtenir': 'Cloner, docker compose up -d, puis /setup sur le port 8090',
          },
          {
            Option: 'Sans Docker',
            'Comment l’obtenir': 'Python 3 et Node.js 22.19 ou plus récent, selon le README',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Démo gratuite, ou la clé vendue via le site',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune trouvée',
          },
        ],
        note: 'Un terminal est nécessaire. Selon le README, la clé est vérifiée une fois en ligne auprès de Lemon Squeezy puis fonctionne hors ligne. Prix en dollars US ; les prix en France peuvent varier.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que propose le bureau',
        content: [
          '**Ces fonctions viennent du README et des notes de version et n’ont pas été testées.**',
        ],
        items: [
          '**Discussion.** Parlez à un agent ou à un groupe, avec fichiers et dictée.',
          '**Validations et droits.** Les demandes en attente apparaissent dans le bureau ; les agents Codex et Claude Code ont leurs propres réglages de droits.',
          '**Agent PC.** Vue en lecture seule des fichiers de travail de chaque agent.',
          '**Organisation.** Projets, réunions, bibliothèque de compétences et services qui regroupent les agents.',
          '**Langues.** Anglais, espagnol, portugais du Brésil, chinois, japonais, hindi, allemand, coréen, russe, français, indonésien et thaï.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Sécurité et vos données',
        content: [
          '**Sans code d’accès, toute personne qui atteint le port du bureau, 8090 par défaut, peut l’utiliser.** Le README conseille un code sur un réseau partagé, un réseau privé comme Tailscale pour l’accès distant et aucune exposition directe à internet.',
          'Les réglages et secrets des fournisseurs restent dans le dossier de données. Tant que le bureau est ouvert, le serveur demande aussi à GitHub environ deux fois par jour s’il existe une version plus récente ; cela se désactive dans les réglages ou avec VO_UPDATE_CHECK=0. Ce que vos agents envoient à un fournisseur de modèle dépend de chaque outil.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nous n’avons trouvé ni politique de confidentialité ni conditions : le 25 décembre 2026, ces adresses sur myvirtualoffice.ai affichaient la page d’accueil. Les indications ci-dessus viennent du README et du code ; PromptQuorum n’a analysé aucun trafic réseau.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives et concurrents',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[Munder Difflin](/fr/power-local-llm/munder-difflin-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Application gratuite, Pro payant / MIT (Classic)',
            'Différence principale': 'App de bureau pour des agents de code depuis vos CLI',
          },
          {
            Application: '[Mission Control](/fr/power-local-llm/mission-control-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Tableau de bord : tâches, exécutions et coûts',
          },
          {
            Application: '[Paperclip](/fr/power-local-llm/paperclip-review)',
            Plateformes: 'Auto-hébergé, navigateur',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Pilotage : organigramme, objectifs, budgets, validations',
          },
        ],
        note: 'Informations issues des fiches PromptQuorum de chaque application ; aucune n’a été testée face à My Virtual Office.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser My Virtual Office sans OpenClaw ?',
            a: 'Oui. OpenClaw n’est qu’un fournisseur parmi d’autres ; Hermes, Codex, OpenCode et les autres se connectent dans la fenêtre Agent Providers.',
          },
          {
            q: 'My Virtual Office est-il open source malgré la clé payante ?',
            a: 'Le code est publié sous une licence open source. La clé débloque les fonctions premium de l’application auto-hébergée.',
          },
          {
            q: 'My Virtual Office tourne-t-il sur Raspberry Pi ?',
            a: 'Selon le README, les images ARM64 couvrent ce type de carte ; la recette facultative du navigateur d’agent est réservée à x86_64.',
          },
          {
            q: 'Comment mettre à jour My Virtual Office ?',
            a: 'Sauvegardez le volume de données, puis lancez docker compose pull virtual-office et docker compose up -d virtual-office.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'My Virtual Office convient à ceux qui font déjà tourner des outils d’agents et veulent les voir et les piloter depuis une seule page. Essayez d’abord la démo et pesez l’absence de pages légales avant de payer. Sans outil d’agent déjà actif, il y a peu à afficher.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — description, prix et formules, lu le 25 décembre 2026.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — installation, limites de la démo, sécurité et fonctions, lu le 25 décembre 2026.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — code des limites de la démo et de l’activation, lu le 25 décembre 2026.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — version du 24 décembre 2026 et limites connues, lu le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Munder Difflin](/fr/power-local-llm/munder-difflin-review) — une autre vue bureau pour agents de code.',
          '[Mission Control](/fr/power-local-llm/mission-control-review) — un tableau de bord pour répartir et relire les tâches.',
          '[Paperclip](/fr/power-local-llm/paperclip-review) — un centre de pilotage avec budgets et validations.',
          '[OpenClaw](/fr/power-local-llm/openclaw-review) — l’un des outils auxquels le bureau se connecte.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'My Virtual Office: la demo gratis se queda en 3 agentes',
    seoTitle: 'My Virtual Office: la demo gratis se queda en 3 agentes',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/) es una aplicación web autoalojada que muestra tus agentes de IA como personajes en una oficina, donde puedes hablar con ellos y responder a sus solicitudes de aprobación. No ejecuta ningún modelo: se conecta a las herramientas de agentes que ya usas. Esta reseña se basa en el sitio, el README y el código fuente, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'My Virtual Office muestra tus agentes de IA en una oficina. La demo gratis admite 3, y sin código, cualquiera que llegue a su puerto puede usarla.',
    twitterDescription: 'Reseña de My Virtual Office: oficina autoalojada para agentes de IA. Límites de la demo, precio, código de acceso y falta de privacidad.',
    audience: 'Quienes usan herramientas de agentes de IA y quieren saber qué muestra My Virtual Office, qué deja fuera la demo y qué proteger primero.',
    readTime: '4 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña My Virtual Office',
    targetKeywords: [
      'my virtual office reseña',
      'myvirtualoffice.ai',
      'my virtual office agentes ia',
      'oficina virtual para openclaw',
      'límite demo my virtual office',
      'oficina de agentes autoalojada',
      'panel de agentes ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Office se puede probar gratis con un máximo de 3 agentes; más agentes, Agent Studio y el editor de oficina requieren una clave de licencia de pago.** **Puede hacer trabajar a agentes reales, así que pon un código de acceso antes de que otros lleguen a ella.**',
    quickAnswerTop: {
      es: {
        question: '¿My Virtual Office ejecuta modelos de IA?',
        answer: 'No. Se conecta a herramientas como OpenClaw, Hermes, Codex o Claude Code, y los modelos son los que usen esas herramientas. Que tus prompts se queden en tu equipo depende de esa elección.',
        bullets: [
          'El código fuente marca Ollama y LM Studio como proveedores de modelos locales.',
          'Hay imágenes Docker para x86_64 y ARM64, incluida la Raspberry Pi 5.',
          'La interfaz está en 12 idiomas.',
          'La oficina se puede ver en 2D o en 3D.',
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
        label: 'Antes de instalar My Virtual Office',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es My Virtual Office?',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué ofrece la oficina',
        anchor: 'key-features',
      },
      {
        label: 'Seguridad y tus datos',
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
            text: 'My Virtual Office es una oficina autoalojada en el navegador que muestra qué hacen tus agentes de IA y permite hablar con ellos.',
          },
          {
            type: 'plain-terms',
            text: 'En vez de leer registros, ves a tus agentes en su mesa y haces clic en uno para hablarle o aprobar un paso.',
          },
        ],
        items: [
          'Versión: 0.23.0 del 24 de diciembre de 2026, así que no corresponde aviso de inactividad.',
          'Licencia: AGPL-3.0-or-later, con licencia comercial aparte.',
          'Alojamiento: tú ejecutas el servidor con Docker o Python.',
          'Precio: el sitio indica $9.99 en un solo pago para la versión completa Early Bird.',
          'Páginas legales: no encontramos política de privacidad ni condiciones.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio, el README y el código fuente, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado My Virtual Office.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar My Virtual Office',
        content: '**Revisa los límites de la demo y a qué puede acceder el contenedor en tu equipo.**',
        items: [
          'Lo que la portada no dice claramente: según el [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), la demo también bloquea las tareas cron, el panel SMS y el navegador del agente.',
          'Límite conocido: las [notas de 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) dicen que Antigravity solo se probó con el programa real hasta el inicio de sesión, y Claude Code con clave de Anthropic igual.',
          'Cuidado: el archivo Docker Compose monta en el contenedor tu carpeta de OpenClaw y, con lectura y escritura por defecto, la de Hermes.',
          'Alternativas: [Munder Difflin](/es/power-local-llm/munder-difflin-review), [Mission Control](/es/power-local-llm/mission-control-review) o [Paperclip](/es/power-local-llm/paperclip-review), según quieras una vista de oficina o un panel de tareas.',
          'Qué aporta esta página: límites de la demo, exposición en red y ausencia de textos legales en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: '¿Qué es My Virtual Office?',
        content: [
          '**My Virtual Office reúne tus agentes de IA en una página del navegador dibujada como oficina.** Según el README, se mueven según su trabajo real: la orden que ejecutan, el archivo que editan o la aprobación que esperan.',
          'Se conecta a OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode y Antigravity. La última versión añadió una vista Company para pasar trabajo entre agentes y chats de grupo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**My Virtual Office se instala desde GitHub con Docker Compose o solo con Python.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            Opción: 'Docker Compose',
            'Cómo obtenerlo': 'Clona, docker compose up -d y abre /setup en el puerto 8090',
          },
          {
            Opción: 'Sin Docker',
            'Cómo obtenerlo': 'Python 3 y Node.js 22.19 o posterior, según el README',
          },
          {
            Opción: 'Precio',
            'Cómo obtenerlo': 'Demo gratis, o la clave que se vende en el sitio',
          },
          {
            Opción: 'Sitio web',
            'Cómo obtenerlo': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            Opción: 'Código fuente',
            'Cómo obtenerlo': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró',
          },
        ],
        note: 'Necesitas una terminal. Según el README, la clave se comprueba una vez en línea con Lemon Squeezy y después funciona sin conexión. Los precios en tu país pueden variar según impuestos locales.',
      },
      features: {
        id: 'key-features',
        title: 'Qué ofrece la oficina',
        content: [
          '**Estas funciones proceden del README y las notas de versión y no se han probado.**',
        ],
        items: [
          '**Chat.** Habla con un agente o con un grupo, con archivos y dictado.',
          '**Aprobaciones y permisos.** Las solicitudes pendientes aparecen en la oficina; los agentes de Codex y Claude Code tienen sus propios permisos.',
          '**Agent PC.** Vista de solo lectura de los archivos de trabajo de cada agente.',
          '**Organización.** Proyectos, reuniones, biblioteca de habilidades y sucursales que agrupan agentes.',
          '**Idiomas.** Inglés, español, portugués de Brasil, chino, japonés, hindi, alemán, coreano, ruso, francés, indonesio y tailandés.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Seguridad y tus datos',
        content: [
          '**Sin código de acceso, cualquiera que llegue al puerto de la oficina, 8090 por defecto, puede usarla.** El README recomienda un código en redes compartidas, una red privada como Tailscale para el acceso remoto y no exponerla directamente a internet.',
          'Los ajustes y secretos de los proveedores se guardan en la carpeta de datos. Mientras la oficina está abierta, el servidor pregunta a GitHub unas dos veces al día si hay versión nueva; se puede desactivar en Ajustes o con VO_UPDATE_CHECK=0. Lo que tus agentes envían a un proveedor de modelos lo decide cada herramienta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No encontramos política de privacidad ni condiciones: el 25 de diciembre de 2026 esas direcciones de myvirtualoffice.ai mostraban la portada. Lo anterior procede del README y del código; PromptQuorum no ha analizado tráfico de red.',
          },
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
            Aplicación: '[Munder Difflin](/es/power-local-llm/munder-difflin-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'App gratis, Pro de pago / MIT (Classic)',
            'Diferencia principal': 'Oficina de escritorio con agentes de código de tus CLI',
          },
          {
            Aplicación: '[Mission Control](/es/power-local-llm/mission-control-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Panel de tareas, ejecuciones y gasto',
          },
          {
            Aplicación: '[Paperclip](/es/power-local-llm/paperclip-review)',
            Plataformas: 'Autoalojada, navegador',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Organigrama, objetivos, presupuestos y aprobaciones',
          },
        ],
        note: 'Datos de las fichas de PromptQuorum de cada app; ninguna se probó frente a My Virtual Office.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar My Virtual Office sin OpenClaw?',
            a: 'Sí. OpenClaw es uno de varios proveedores; Hermes, Codex, OpenCode y otros se conectan en la ventana Agent Providers.',
          },
          {
            q: '¿My Virtual Office es de código abierto aunque haya clave de pago?',
            a: 'El código se publica con una licencia de código abierto. La clave desbloquea funciones premium de la app autoalojada.',
          },
          {
            q: '¿My Virtual Office funciona en Raspberry Pi?',
            a: 'Según el README, las imágenes ARM64 cubren ese tipo de placa; la receta opcional del navegador del agente es solo para x86_64.',
          },
          {
            q: '¿Cómo actualizo My Virtual Office?',
            a: 'Haz copia del volumen de datos y ejecuta docker compose pull virtual-office y docker compose up -d virtual-office.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'My Virtual Office encaja con quien ya ejecuta herramientas de agentes y quiere verlas y dirigirlas desde una sola página. Prueba primero la demo y valora la falta de textos legales antes de pagar. Sin una herramienta de agentes en marcha, tiene poco que mostrar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — descripción, precio y planes, leído el 25 de diciembre de 2026.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — instalación, límites de la demo, seguridad y funciones, leído el 25 de diciembre de 2026.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — código de los límites de la demo y la activación, leído el 25 de diciembre de 2026.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — versión del 24 de diciembre de 2026 y límites conocidos, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Munder Difflin](/es/power-local-llm/munder-difflin-review) — otra vista de oficina para agentes de programación.',
          '[Mission Control](/es/power-local-llm/mission-control-review) — un panel para repartir y revisar tareas de agentes.',
          '[Paperclip](/es/power-local-llm/paperclip-review) — un centro de control con presupuestos y aprobaciones.',
          '[OpenClaw](/es/power-local-llm/openclaw-review) — una de las herramientas a las que se conecta la oficina.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'My Virtual Office: a demo grátis para em 3 agentes',
    seoTitle: 'My Virtual Office: a demo grátis para em 3 agentes',
    intro: 'O [My Virtual Office](https://myvirtualoffice.ai/) é um aplicativo web auto-hospedado que mostra seus agentes de IA como personagens em um escritório, onde você conversa com eles e responde a pedidos de aprovação. Ele não executa nenhum modelo: conecta-se às ferramentas de agentes que você já usa. Esta análise se baseia no site, no README e no código-fonte, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o aplicativo.',
    metaDescription: 'O My Virtual Office mostra seus agentes de IA em um escritório. A demo grátis aceita 3, e sem senha de acesso quem alcançar a porta dele pode usá-lo.',
    twitterDescription: 'Análise do My Virtual Office: escritório auto-hospedado para agentes de IA. Limites da demo, preço, senha e página de privacidade ausente.',
    audience: 'Quem usa ferramentas de agentes de IA e quer saber o que o My Virtual Office mostra, o que a demo deixa de fora e o que proteger primeiro.',
    readTime: '4 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise My Virtual Office',
    targetKeywords: [
      'my virtual office análise',
      'myvirtualoffice.ai',
      'my virtual office agentes de ia',
      'escritório virtual para openclaw',
      'limite da demo my virtual office',
      'escritório de agentes auto-hospedado',
      'painel de agentes ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**O My Virtual Office pode ser testado de graça com até 3 agentes; mais agentes, o Agent Studio e o editor do escritório exigem uma chave de licença paga.** **Ele pode colocar agentes reais para trabalhar, então defina uma senha antes que outras pessoas consigam acessá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'O My Virtual Office executa modelos de IA?',
        answer: 'Não. Ele se conecta a ferramentas como OpenClaw, Hermes, Codex ou Claude Code, e os modelos são os que essas ferramentas usam. Se os seus prompts ficam no seu hardware depende dessa escolha.',
        bullets: [
          'O código-fonte identifica Ollama e LM Studio como provedores de modelos locais.',
          'Há imagens Docker para x86_64 e ARM64, incluindo o Raspberry Pi 5.',
          'A interface vem em 12 idiomas.',
          'O escritório pode ser exibido em 2D ou 3D.',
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
        label: 'Antes de instalar o My Virtual Office',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o My Virtual Office?',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que o escritório oferece',
        anchor: 'key-features',
      },
      {
        label: 'Segurança e seus dados',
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
            text: 'O My Virtual Office é um escritório auto-hospedado no navegador que mostra o que seus agentes de IA fazem e permite conversar com eles.',
          },
          {
            type: 'plain-terms',
            text: 'Em vez de ler logs, você vê seus agentes nas mesas e clica em um para falar com ele ou aprovar um passo.',
          },
        ],
        items: [
          'Versão: 0.23.0, de 24 de dezembro de 2026, portanto não há aviso de inatividade.',
          'Licença: AGPL-3.0-or-later, com licença comercial à parte.',
          'Hospedagem: você roda o servidor com Docker ou Python.',
          'Preço: o site informa $9.99 em pagamento único pela versão completa Early Bird.',
          'Páginas legais: não encontramos política de privacidade nem termos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site, no README e no código-fonte, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou o My Virtual Office.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o My Virtual Office',
        content: '**Confira os limites da demo e o que o contêiner pode acessar na sua máquina.**',
        items: [
          'O que a página inicial não deixa claro: segundo o [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), a demo também bloqueia as tarefas cron, o painel de SMS e o navegador do agente.',
          'Limite conhecido: as [notas da 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) dizem que o Antigravity só foi testado com o programa real até o login, e o Claude Code com chave da Anthropic também.',
          'Atenção: o arquivo Docker Compose monta no contêiner a sua pasta do OpenClaw e, com leitura e escrita por padrão, a pasta do Hermes.',
          'Alternativas: [Munder Difflin](/pt/power-local-llm/munder-difflin-review), [Mission Control](/pt/power-local-llm/mission-control-review) ou [Paperclip](/pt/power-local-llm/paperclip-review), conforme você queira uma visão de escritório ou um painel de tarefas.',
          'O que esta página acrescenta: limites da demo, exposição na rede e falta de textos legais em um só lugar.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'O que é o My Virtual Office?',
        content: [
          '**O My Virtual Office reúne seus agentes de IA em uma página do navegador desenhada como escritório.** Segundo o README, eles se movem conforme o trabalho real: o comando que executam, o arquivo que editam ou a aprovação que aguardam.',
          'Ele se conecta a OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode e Antigravity. A versão mais recente trouxe uma visão Company para passar trabalho entre agentes e chats em grupo.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O My Virtual Office é instalado a partir do GitHub com Docker Compose ou só com Python.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Docker Compose',
            'Como obter': 'Clone, rode docker compose up -d, abra /setup na porta 8090',
          },
          {
            Opção: 'Sem Docker',
            'Como obter': 'Python 3 e Node.js 22.19 ou mais novo, segundo o README',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Demo grátis, ou a chave vendida no site',
          },
          {
            Opção: 'Site',
            'Como obter': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': 'Nenhuma encontrada',
          },
        ],
        note: 'É preciso usar o terminal. Segundo o README, a chave é verificada uma vez on-line na Lemon Squeezy e depois funciona off-line. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      features: {
        id: 'key-features',
        title: 'O que o escritório oferece',
        content: [
          '**Estes recursos vêm do README e das notas de versão e não foram testados.**',
        ],
        items: [
          '**Chat.** Converse com um agente ou um grupo, com arquivos e ditado.',
          '**Aprovações e permissões.** Os pedidos pendentes aparecem no escritório; agentes Codex e Claude Code têm permissões próprias.',
          '**Agent PC.** Visão somente leitura dos arquivos de trabalho de cada agente.',
          '**Organização.** Projetos, reuniões, biblioteca de habilidades e filiais que agrupam agentes.',
          '**Idiomas.** Inglês, espanhol, português do Brasil, chinês, japonês, híndi, alemão, coreano, russo, francês, indonésio e tailandês.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Segurança e seus dados',
        content: [
          '**Sem senha, qualquer pessoa que alcance a porta do escritório, 8090 por padrão, pode usá-lo.** O README recomenda senha em redes compartilhadas, uma rede privada como Tailscale para acesso remoto e nada de exposição direta à internet.',
          'Configurações e segredos dos provedores ficam na pasta de dados. Enquanto o escritório está aberto, o servidor também consulta o GitHub cerca de duas vezes por dia por uma versão nova; dá para desligar nas configurações ou com VO_UPDATE_CHECK=0. O que seus agentes enviam a um provedor de modelo depende de cada ferramenta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não encontramos política de privacidade nem termos: em 25 de dezembro de 2026 esses endereços no myvirtualoffice.ai mostravam a página inicial. As informações acima vêm do README e do código; a PromptQuorum não analisou tráfego de rede.',
          },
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
            Aplicativo: '[Munder Difflin](/pt/power-local-llm/munder-difflin-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Aplicativo grátis, Pro pago / MIT (Classic)',
            'Principal diferença': 'Escritório de desktop com agentes de código das CLIs',
          },
          {
            Aplicativo: '[Mission Control](/pt/power-local-llm/mission-control-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Painel de tarefas, execuções e custos',
          },
          {
            Aplicativo: '[Paperclip](/pt/power-local-llm/paperclip-review)',
            Plataformas: 'Auto-hospedado, navegador',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Central com organograma, metas, orçamentos e aprovações',
          },
        ],
        note: 'Dados das fichas da PromptQuorum de cada aplicativo; nenhum foi testado contra o My Virtual Office.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o My Virtual Office sem o OpenClaw?',
            a: 'Sim. O OpenClaw é um de vários provedores; Hermes, Codex, OpenCode e outros se conectam na janela Agent Providers.',
          },
          {
            q: 'O My Virtual Office é open source mesmo com chave paga?',
            a: 'O código é publicado sob uma licença open source. A chave libera recursos premium do aplicativo auto-hospedado.',
          },
          {
            q: 'O My Virtual Office roda em Raspberry Pi?',
            a: 'Segundo o README, as imagens ARM64 atendem esse tipo de placa; a receita opcional do navegador do agente é só para x86_64.',
          },
          {
            q: 'Como atualizo o My Virtual Office?',
            a: 'Faça backup do volume de dados e rode docker compose pull virtual-office e docker compose up -d virtual-office.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O My Virtual Office serve para quem já roda ferramentas de agentes e quer vê-las e comandá-las em uma única página. Teste a demo primeiro e pese a falta de textos legais antes de pagar. Sem uma ferramenta de agentes em funcionamento, há pouco a mostrar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — descrição, preço e planos, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — instalação, limites da demo, segurança e recursos, lido em 25 de dezembro de 2026.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — código dos limites da demo e da ativação, lido em 25 de dezembro de 2026.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — versão de 24 de dezembro de 2026 e limites conhecidos, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Munder Difflin](/pt/power-local-llm/munder-difflin-review) — outra visão de escritório para agentes de código.',
          '[Mission Control](/pt/power-local-llm/mission-control-review) — um painel para distribuir e revisar tarefas de agentes.',
          '[Paperclip](/pt/power-local-llm/paperclip-review) — uma central com orçamentos e aprovações.',
          '[OpenClaw](/pt/power-local-llm/openclaw-review) — uma das ferramentas às quais o escritório se conecta.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'My Virtual Office：無料デモは3体まで',
    seoTitle: 'My Virtual Office：無料デモは3体まで',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/)は、AIエージェントをオフィスの人物として表示するセルフホスト型のWebアプリで、会話や承認依頼への回答ができます。モデル自体は実行せず、すでに使っているエージェントツールに接続します。本記事は2026年12月25日に読んだ公式サイト、README、ソースコードに基づきます。PromptQuorumは導入も試用もしていません。',
    metaDescription: 'My Virtual OfficeはAIエージェントをオフィス画面で表示するツール。無料デモは3体までで、パスコードがないとポートに接続できる誰でも操作できます。',
    twitterDescription: 'My Virtual Officeレビュー。AIエージェント用のセルフホスト型オフィス画面。デモの制限、価格、パスコード、プライバシーポリシーの不在を確認。',
    audience: 'AIエージェントツールを使っていて、何が表示されるのか、無料デモに何がないのか、まず何を守るべきかを知りたい方向けです。',
    readTime: '4分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'My Virtual Office レビュー',
    targetKeywords: [
      'my virtual office レビュー',
      'myvirtualoffice.ai',
      'my virtual office aiエージェント',
      'openclaw 仮想オフィス',
      'my virtual office デモ 制限',
      'セルフホスト エージェント オフィス',
      'エージェント ダッシュボード ローカルAI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Officeはエージェント3体まで無料で試せます。それ以上の体数、Agent Studio、オフィス編集には有料のライセンスキーが必要です。** **実際のエージェントを動かせるため、他の人が接続できる状態にする前にパスコードを設定してください。**',
    quickAnswerTop: {
      ja: {
        question: 'My Virtual OfficeはAIモデルを実行しますか？',
        answer: 'いいえ。OpenClaw、Hermes、Codex、Claude Codeなどのツールに接続し、使うモデルはそのツール次第です。プロンプトが自分のハードウェア内にとどまるかもその選択で決まります。',
        bullets: [
          'ソースコードはOllamaとLM Studioをローカルモデル提供元として扱っています。',
          'Dockerイメージはx86_64とARM64向けで、Raspberry Pi 5にも対応します。',
          '画面の言語は日本語を含む12言語です。',
          'オフィスは2Dでも3Dでも表示できます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'My Virtual Officeを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'My Virtual Officeとは',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'オフィスでできること',
        anchor: 'key-features',
      },
      {
        label: 'セキュリティとデータ',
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
            text: 'My Virtual Officeは、AIエージェントの作業を表示し会話できるセルフホスト型のブラウザ内オフィスです。',
          },
          {
            type: 'plain-terms',
            text: 'ログを読む代わりに、机に向かうエージェントを眺め、クリックして話しかけたり手順を承認したりします。',
          },
        ],
        items: [
          'バージョン：2026年12月24日公開の0.23.0で、更新停止の警告対象ではありません。',
          'ライセンス：AGPL-3.0-or-laterで、商用ライセンスは別途提供されます。',
          '運用：サーバーはDockerかPythonで自分で動かします。',
          '価格：公式サイトはEarly Bird完全版を買い切り$9.99としています。',
          '法的ページ：プライバシーポリシーも利用規約も見つかりませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事は公式サイト、README、ソースコードを2026年12月25日に読んでまとめたものです。PromptQuorumはMy Virtual Officeを導入も実行もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'My Virtual Officeを導入する前に',
        content: '**デモの制限と、コンテナがPCのどこに触れるかを確認してください。**',
        items: [
          'トップページで明言されていない点：[README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license)によると、デモではcronジョブ、SMSパネル、エージェントブラウザも使えません。',
          '既知の制限：[0.23.0の変更履歴](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md)によると、Antigravityは実物のプログラムではサインインまでしか試されておらず、AnthropicキーでのClaude Codeも同様です。',
          '注意点：Docker Composeの設定は、OpenClawのフォルダと、既定で読み書き可能なHermesのフォルダをコンテナに接続します。',
          '代替：オフィス表示かタスク管理画面かで、[Munder Difflin](/ja/power-local-llm/munder-difflin-review)、[Mission Control](/ja/power-local-llm/mission-control-review)、[Paperclip](/ja/power-local-llm/paperclip-review)があります。',
          '本ページの補足：デモの制限、ネットワーク公開、法的ページの不在を一か所にまとめています。',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'My Virtual Officeとは',
        content: [
          '**My Virtual Officeは、AIエージェントをオフィス風に描いた1つのブラウザ画面に集めます。** READMEによると、実行中のコマンド、編集中のファイル、待っている承認といった実際の作業に合わせて動きます。',
          'OpenClaw、Hermes、MausBot、nanobot、Agent Zero、Paperclip、Letta、Codex、Claude Code、OpenCode、Antigravityに接続します。最新版ではエージェント間で作業を受け渡すCompany画面とグループチャットが追加されました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**My Virtual OfficeはGitHubから、Docker ComposeかPythonで導入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Docker Compose',
            '入手方法': '複製して docker compose up -d を実行、ポート8090の /setup を開く',
          },
          {
            '項目': 'Dockerなし',
            '入手方法': 'READMEによるとPython 3とNode.js 22.19以降',
          },
          {
            '項目': '価格',
            '入手方法': '無料デモ、または公式サイトで販売されるキー',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '見つかりません',
          },
        ],
        note: '端末操作が必要です。READMEによると、キーはLemon Squeezyで一度だけオンライン確認し、その後はオフラインで使えます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      features: {
        id: 'key-features',
        title: 'オフィスでできること',
        content: [
          '**以下はREADMEと変更履歴の記載で、試用はしていません。**',
        ],
        items: [
          '**チャット。** 1体またはグループと、ファイルや音声入力を使って会話します。',
          '**承認と権限。** 待っている依頼がオフィスに表示されます。CodexとClaude Codeのエージェントには個別の権限設定があります。',
          '**Agent PC。** 各エージェントの作業ファイルを読み取り専用で確認できます。',
          '**組織管理。** プロジェクト、会議、スキルライブラリ、エージェントをまとめる部門があります。',
          '**言語。** 英語、スペイン語、ブラジルポルトガル語、中国語、日本語、ヒンディー語、ドイツ語、韓国語、ロシア語、フランス語、インドネシア語、タイ語。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'セキュリティとデータ',
        content: [
          '**パスコードがないと、オフィスのポート（既定は8090）に接続できる人は誰でも操作できます。** READMEは共有ネットワークではパスコードを、外部からの接続にはTailscaleのような私設ネットワークを勧め、インターネットへの直接公開を避けるよう述べています。',
          '設定と各提供元の秘密情報はデータフォルダに保存されます。オフィスを開いている間、サーバーは1日に約2回GitHubに新しいリリースを問い合わせます。設定かVO_UPDATE_CHECK=0で停止できます。エージェントがモデル提供元に送る内容は各ツールが決めます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プライバシーポリシーと利用規約は見つかりませんでした。2026年12月25日の時点で、myvirtualoffice.aiの該当アドレスはトップページを表示していました。上記はREADMEとコードの内容で、PromptQuorumは通信内容を調査していません。',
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
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Munder Difflin](/ja/power-local-llm/munder-difflin-review)',
            '対応環境': 'macOS, Windows, Linux',
            '価格／ライセンス': '本体無料、Proは有料／MIT（Classic版）',
            '主な違い': '手元のCLIからコーディングエージェントのチームを動かすデスクトップのオフィス',
          },
          {
            'アプリ': '[Mission Control](/ja/power-local-llm/mission-control-review)',
            '対応環境': 'macOS, Windows, Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'タスクの割り当て、実行の確認、費用の追跡を行う管理画面',
          },
          {
            'アプリ': '[Paperclip](/ja/power-local-llm/paperclip-review)',
            '対応環境': 'セルフホスト、ブラウザ',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '組織図、目標、予算、承認を扱う統括ツール',
          },
        ],
        note: '各アプリのPromptQuorum掲載情報に基づきます。My Virtual Officeとの比較試験はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'OpenClawがなくてもMy Virtual Officeは使えますか？',
            a: '使えます。OpenClawは提供元の一つで、Hermes、Codex、OpenCodeなどもAgent Providers画面から接続できます。',
          },
          {
            q: '有料キーがあってもMy Virtual Officeはオープンソースですか？',
            a: 'コードはオープンソースライセンスで公開されています。キーはセルフホスト版の有料機能を解除します。',
          },
          {
            q: 'My Virtual OfficeはRaspberry Piで動きますか？',
            a: 'READMEによるとARM64イメージがこうしたボードに対応します。任意のエージェントブラウザ構成はx86_64専用です。',
          },
          {
            q: 'My Virtual Officeはどう更新しますか？',
            a: 'データボリュームをバックアップしてから、docker compose pull virtual-office と docker compose up -d virtual-office を実行します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'すでにエージェントツールを動かしていて、一つの画面で見て指示したい方に向いています。まずデモを試し、支払う前に法的ページがない点を考慮してください。動いているエージェントがなければ、表示するものはほとんどありません。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — 製品説明、価格、プラン（2026年12月25日閲覧）。',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — 導入手順、デモの制限、セキュリティ、機能（2026年12月25日閲覧）。',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — デモ制限とライセンス認証のコード（2026年12月25日閲覧）。',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — 2026年12月24日のリリースと既知の制限（2026年12月25日閲覧）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Munder Difflin](/ja/power-local-llm/munder-difflin-review) — コーディングエージェント向けの別のオフィス型画面。',
          '[Mission Control](/ja/power-local-llm/mission-control-review) — タスクの割り当てと確認を行う管理画面。',
          '[Paperclip](/ja/power-local-llm/paperclip-review) — 予算と承認を扱う統括ツール。',
          '[OpenClaw](/ja/power-local-llm/openclaw-review) — このオフィスが接続するツールの一つ。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'My Virtual Office评测：免费演示仅限3个智能体',
    seoTitle: 'My Virtual Office评测：免费演示仅限3个智能体',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/) 是一款自托管网页应用，把你的 AI 智能体显示为办公室里的角色，你可以和它们聊天并处理审批请求。它本身不运行任何模型，而是连接你已在使用的智能体工具。本文依据 2026年12月25日阅读的官网、README 和源代码；PromptQuorum 未安装或测试过它。',
    metaDescription: 'My Virtual Office 把 AI 智能体显示在虚拟办公室里。免费演示只支持3个智能体；不设置访问密码时，任何能连到其端口的人都能操作它。',
    twitterDescription: 'My Virtual Office 评测：自托管的 AI 智能体办公室界面。了解演示限制、许可价格、访问密码和缺失的隐私政策。',
    audience: '使用 AI 智能体工具、想了解 My Virtual Office 能显示什么、免费演示缺少什么以及首先要保护什么的用户。',
    readTime: '阅读约4分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'My Virtual Office 评测',
    targetKeywords: [
      'my virtual office 评测',
      'myvirtualoffice.ai',
      'my virtual office ai 智能体',
      'openclaw 虚拟办公室',
      'my virtual office 演示限制',
      '自托管智能体办公室',
      '智能体面板 本地AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Office 可免费试用最多 3 个智能体；更多智能体、Agent Studio 和办公室编辑器需要付费许可密钥。** **它能让真实的智能体执行任务，因此在他人能访问之前请先设置访问密码。**',
    quickAnswerTop: {
      zh: {
        question: 'My Virtual Office 自己运行 AI 模型吗？',
        answer: '不运行。它连接 OpenClaw、Hermes、Codex 或 Claude Code 等工具，用什么模型由这些工具决定。提示词是否留在自己的硬件上，也取决于这一选择。',
        bullets: [
          '源代码把 Ollama 和 LM Studio 标为本地模型提供方。',
          '提供 x86_64 和 ARM64 的 Docker 镜像，包括 Raspberry Pi 5。',
          '界面提供 12 种语言。',
          '办公室可以用 2D 或 3D 显示。',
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
        label: '安装 My Virtual Office 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'My Virtual Office 是什么？',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '办公室里能做什么',
        anchor: 'key-features',
      },
      {
        label: '安全与数据',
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
            text: 'My Virtual Office 是自托管的浏览器“办公室”，展示 AI 智能体在做什么，并可与它们聊天。',
          },
          {
            type: 'plain-terms',
            text: '不用读日志，你看到智能体坐在工位上，点一下就能和它对话或批准某一步。',
          },
        ],
        items: [
          '版本：2026年12月24日发布的 0.23.0，因此不适用停更警告。',
          '许可证：AGPL-3.0-or-later，另有单独的商业许可。',
          '部署：服务器由你用 Docker 或 Python 自行运行。',
          '价格：官网标注 Early Bird 完整版一次性收费 $9.99。',
          '法律页面：没有找到隐私政策或服务条款。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据 2026年12月25日阅读的官网、README 和源代码。PromptQuorum 未安装或运行过 My Virtual Office。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 My Virtual Office 之前',
        content: '**请先确认演示限制，以及容器能访问你电脑上的哪些内容。**',
        items: [
          '首页没有写明的一点：据 [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license)，演示版还锁定 cron 任务、短信面板和智能体浏览器。',
          '已知限制：[0.23.0 版本说明](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md)称，Antigravity 仅用真实程序测试到登录为止，使用 Anthropic 密钥的 Claude Code 也是如此。',
          '需要留意：Docker Compose 文件会把你的 OpenClaw 文件夹以及默认可读写的 Hermes 文件夹挂载进容器。',
          '替代方案：按你想要办公室视图还是任务面板，可看 [Munder Difflin](/zh/power-local-llm/munder-difflin-review)、[Mission Control](/zh/power-local-llm/mission-control-review) 或 [Paperclip](/zh/power-local-llm/paperclip-review)。',
          '本页的补充：把演示限制、网络暴露和缺失的法律页面集中说明。',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'My Virtual Office 是什么？',
        content: [
          '**My Virtual Office 把你的 AI 智能体放到一个画成办公室的网页上。** 据 README，它们按实际工作行动：正在运行的命令、正在编辑的文件或等待中的审批。',
          '它可连接 OpenClaw、Hermes、MausBot、nanobot、Agent Zero、Paperclip、Letta、Codex、Claude Code、OpenCode 和 Antigravity。最新版本加入了在智能体间交接工作的 Company 视图和群聊。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**My Virtual Office 从 GitHub 安装，可用 Docker Compose 或纯 Python。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': 'Docker Compose',
            '获取方式': '克隆仓库，运行 docker compose up -d，打开 8090 端口的 /setup',
          },
          {
            '项目': '不用 Docker',
            '获取方式': '据 README，需要 Python 3 和 Node.js 22.19 或更新版本',
          },
          {
            '项目': '价格',
            '获取方式': '免费演示，或在官网购买密钥',
          },
          {
            '项目': '官网',
            '获取方式': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '未找到',
          },
        ],
        note: '需要使用终端。据 README，许可密钥会在线向 Lemon Squeezy 校验一次，之后可离线使用。',
      },
      features: {
        id: 'key-features',
        title: '办公室里能做什么',
        content: [
          '**以下功能来自 README 和版本说明，均未经测试。**',
        ],
        items: [
          '**聊天。** 可与单个智能体或一组对话，支持文件和语音输入。',
          '**审批与权限。** 等待处理的请求显示在办公室中；Codex 和 Claude Code 智能体有各自的权限设置。',
          '**Agent PC。** 只读查看每个智能体的工作文件。',
          '**组织管理。** 项目、会议、技能库，以及给智能体分组的部门。',
          '**语言。** 英语、西班牙语、巴西葡萄牙语、中文、日语、印地语、德语、韩语、俄语、法语、印尼语和泰语。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '安全与数据',
        content: [
          '**不设置访问密码时，任何能连到办公室端口（默认 8090）的人都能使用它。** README 建议在共享网络中设置密码，远程访问用 Tailscale 之类的私有网络，不要直接暴露到互联网。',
          '设置和提供方密钥保存在数据文件夹中。办公室打开期间，服务器每天约两次向 GitHub 查询新版本；可在设置里或用 VO_UPDATE_CHECK=0 关闭。智能体向模型提供方发送什么，由各工具决定。',
        ],
        callouts: [
          {
            type: 'note',
            text: '我们没有找到隐私政策或服务条款：2026年12月25日时，myvirtualoffice.ai 上的相应地址显示的是首页。以上内容来自 README 和代码；PromptQuorum 未检查网络流量。',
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
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Munder Difflin](/zh/power-local-llm/munder-difflin-review)',
            '平台': 'macOS, Windows, Linux',
            '价格／许可证': '应用免费，Pro 付费／MIT（Classic 版）',
            '主要区别': '从你的命令行工具运行编程智能体团队的桌面“办公室”',
          },
          {
            '应用': '[Mission Control](/zh/power-local-llm/mission-control-review)',
            '平台': 'macOS, Windows, Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': '分派任务、查看运行记录并跟踪花费的面板',
          },
          {
            '应用': '[Paperclip](/zh/power-local-llm/paperclip-review)',
            '平台': '自托管，浏览器',
            '价格／许可证': '免费／MIT',
            '主要区别': '带组织架构、目标、预算和审批的管理中枢',
          },
        ],
        note: '信息来自各应用在 PromptQuorum 的条目；均未与 My Virtual Office 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不用 OpenClaw 也能使用 My Virtual Office 吗？',
            a: '可以。OpenClaw 只是提供方之一；Hermes、Codex、OpenCode 等可在 Agent Providers 窗口中连接。',
          },
          {
            q: '有付费密钥，My Virtual Office 还算开源吗？',
            a: '代码以开源许可证发布。密钥用于解锁自托管应用的高级功能。',
          },
          {
            q: 'My Virtual Office 能在 Raspberry Pi 上运行吗？',
            a: '据 README，ARM64 镜像支持这类开发板；可选的智能体浏览器方案仅支持 x86_64。',
          },
          {
            q: '如何更新 My Virtual Office？',
            a: '先备份数据卷，再运行 docker compose pull virtual-office 和 docker compose up -d virtual-office。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你已经在运行智能体工具，想在一个页面上查看和指挥它们，它比较合适。先试演示版，付费前把缺少法律页面这一点考虑进去。没有正在运行的智能体工具时，它没有多少可展示的内容。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — 产品说明、价格与版本，2026年12月25日阅读。',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — 安装步骤、演示限制、安全与功能，2026年12月25日阅读。',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — 演示限制与许可激活代码，2026年12月25日阅读。',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — 2026年12月24日的版本与已知限制，2026年12月25日阅读。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Munder Difflin](/zh/power-local-llm/munder-difflin-review) — 另一款办公室风格的编程智能体界面。',
          '[Mission Control](/zh/power-local-llm/mission-control-review) — 用于分派和检查智能体任务的面板。',
          '[Paperclip](/zh/power-local-llm/paperclip-review) — 带预算和审批的管理中枢。',
          '[OpenClaw](/zh/power-local-llm/openclaw-review) — 这个办公室可连接的工具之一。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة My Virtual Office: النسخة المجانية لثلاثة وكلاء',
    seoTitle: 'مراجعة My Virtual Office: النسخة المجانية لثلاثة وكلاء',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/) تطبيق ويب تستضيفه بنفسك يعرض وكلاء الذكاء الاصطناعي لديك كشخصيات في مكتب، حيث تحادثهم وتجيب عن طلبات الموافقة. لا يشغّل أي نموذج بنفسه، بل يتصل بأدوات الوكلاء التي تستخدمها بالفعل. تستند هذه المراجعة إلى الموقع وملف README والشيفرة المصدرية، وقُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'يعرض My Virtual Office وكلاء الذكاء الاصطناعي في مكتب. النسخة المجانية لثلاثة وكلاء، ودون رمز دخول يستخدمه كل من يصل إلى منفذه.',
    twitterDescription: 'مراجعة My Virtual Office: مكتب مستضاف ذاتيًا لوكلاء الذكاء الاصطناعي. حدود النسخة المجانية والسعر ورمز الدخول وغياب سياسة الخصوصية.',
    audience: 'من يستخدم أدوات وكلاء الذكاء الاصطناعي ويريد معرفة ما يعرضه My Virtual Office وما تفتقر إليه النسخة المجانية وما يجب تأمينه أولًا.',
    readTime: '4 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة My Virtual Office',
    targetKeywords: [
      'مراجعة my virtual office',
      'myvirtualoffice.ai',
      'my virtual office وكلاء الذكاء الاصطناعي',
      'مكتب افتراضي لـ openclaw',
      'حدود النسخة المجانية my virtual office',
      'مكتب وكلاء مستضاف ذاتيًا',
      'لوحة وكلاء ذكاء اصطناعي محلي',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**يمكن تجربة My Virtual Office مجانًا بثلاثة وكلاء كحد أقصى؛ أما المزيد من الوكلاء وAgent Studio ومحرر المكتب فتحتاج إلى مفتاح ترخيص مدفوع.** **بإمكانه جعل وكلاء حقيقيين ينفذون أعمالًا، فضع رمز دخول قبل أن يصل إليه غيرك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل My Virtual Office نماذج ذكاء اصطناعي؟',
        answer: 'لا. يتصل بأدوات مثل OpenClaw وHermes وCodex وClaude Code، والنماذج هي ما تستخدمه تلك الأدوات. وبقاء طلباتك على عتادك الخاص يتوقف على هذا الاختيار.',
        bullets: [
          'تصنّف الشيفرة المصدرية Ollama وLM Studio مزودين محليين للنماذج.',
          'تتوفر صور Docker لمعماريتي x86_64 وARM64، ومنها Raspberry Pi 5.',
          'الواجهة متاحة بـ 12 لغة.',
          'يمكن عرض المكتب بشكل ثنائي أو ثلاثي الأبعاد.',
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
        label: 'قبل تثبيت My Virtual Office',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو My Virtual Office؟',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما يقدمه المكتب',
        anchor: 'key-features',
      },
      {
        label: 'الأمان وبياناتك',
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
            text: 'My Virtual Office مكتب تستضيفه بنفسك داخل المتصفح، يعرض ما يفعله وكلاؤك ويتيح محادثتهم.',
          },
          {
            type: 'plain-terms',
            text: 'بدل قراءة السجلات ترى وكلاءك على مكاتبهم وتنقر أحدهم لتحدثه أو توافق على خطوة.',
          },
        ],
        items: [
          'الإصدار: 0.23.0 بتاريخ 24 ديسمبر 2026، لذا لا ينطبق تحذير التوقف عن التطوير.',
          'الترخيص: AGPL-3.0-or-later، مع ترخيص تجاري منفصل.',
          'الاستضافة: تشغّل الخادم بنفسك عبر Docker أو Python.',
          'السعر: يذكر الموقع $9.99 دفعة واحدة لنسخة Early Bird الكاملة.',
          'الصفحات القانونية: لم نجد سياسة خصوصية ولا شروط استخدام.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى الموقع وREADME والشيفرة المصدرية، وقُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت My Virtual Office',
        content: '**تحقق من حدود النسخة المجانية ومما يستطيع الحاوي الوصول إليه على جهازك.**',
        items: [
          'ما لا توضحه الصفحة الرئيسية: بحسب [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license) تقفل النسخة التجريبية أيضًا مهام cron ولوحة الرسائل ومتصفح الوكيل.',
          'قيد معروف: تذكر [ملاحظات 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) أن Antigravity اختُبر مع برنامجه الحقيقي حتى تسجيل الدخول فقط، وكذلك Claude Code بمفتاح Anthropic.',
          'انتبه: يربط ملف Docker Compose مجلد OpenClaw ومجلد Hermes (بصلاحية القراءة والكتابة افتراضيًا) داخل الحاوي.',
          'البدائل: [Munder Difflin](/ar/power-local-llm/munder-difflin-review) أو [Mission Control](/ar/power-local-llm/mission-control-review) أو [Paperclip](/ar/power-local-llm/paperclip-review) بحسب ما تريد: عرض مكتبي أو لوحة مهام.',
          'ما تضيفه هذه الصفحة: حدود النسخة المجانية والانكشاف على الشبكة وغياب النصوص القانونية في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'ما هو My Virtual Office؟',
        content: [
          '**يجمع My Virtual Office وكلاءك في صفحة متصفح مرسومة على هيئة مكتب.** وبحسب README يتحركون وفق عملهم الفعلي: الأمر الذي ينفذونه أو الملف الذي يعدلونه أو الموافقة التي ينتظرونها.',
          'يتصل بـ OpenClaw وHermes وMausBot وnanobot وAgent Zero وPaperclip وLetta وCodex وClaude Code وOpenCode وAntigravity. وأضاف أحدث إصدار عرض Company لتسليم العمل بين الوكلاء ومحادثات جماعية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**يُثبَّت My Virtual Office من GitHub عبر Docker Compose أو Python مباشرة.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Docker Compose',
            'كيف تحصل عليه': 'انسخ ونفّذ docker compose up -d ثم /setup على المنفذ 8090',
          },
          {
            'الخيار': 'دون Docker',
            'كيف تحصل عليه': 'Python 3 مع Node.js 22.19 أو أحدث بحسب README',
          },
          {
            'الخيار': 'السعر',
            'كيف تحصل عليه': 'نسخة تجريبية مجانية، أو المفتاح المبيع عبر الموقع',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': 'لم يُعثر على واحدة',
          },
        ],
        note: 'يلزم استخدام سطر الأوامر. وبحسب README يُتحقق من المفتاح مرة واحدة عبر الإنترنت لدى Lemon Squeezy ثم يعمل دون اتصال.',
      },
      features: {
        id: 'key-features',
        title: 'ما يقدمه المكتب',
        content: [
          '**هذه الميزات مأخوذة من README وملاحظات الإصدار ولم تُختبر.**',
        ],
        items: [
          '**المحادثة.** حدّث وكيلًا واحدًا أو مجموعة مع الملفات والإملاء الصوتي.',
          '**الموافقات والصلاحيات.** تظهر الطلبات المنتظرة في المكتب؛ ولوكلاء Codex وClaude Code إعدادات صلاحيات خاصة.',
          '**Agent PC.** عرض للقراءة فقط لملفات عمل كل وكيل.',
          '**التنظيم.** مشاريع واجتماعات ومكتبة مهارات وفروع تجمع الوكلاء.',
          '**اللغات.** الإنجليزية والإسبانية والبرتغالية البرازيلية والصينية واليابانية والهندية والألمانية والكورية والروسية والفرنسية والإندونيسية والتايلاندية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأمان وبياناتك',
        content: [
          '**دون رمز دخول يستطيع كل من يصل إلى منفذ المكتب، وهو 8090 افتراضيًا، استخدامه.** ينصح README برمز دخول في الشبكات المشتركة، وبشبكة خاصة مثل Tailscale للوصول عن بعد، وبعدم كشفه مباشرة للإنترنت.',
          'تُحفظ الإعدادات وأسرار المزودين في مجلد البيانات. وأثناء فتح المكتب يسأل الخادم GitHub نحو مرتين يوميًا عن إصدار أحدث؛ ويمكن إيقاف ذلك من الإعدادات أو بـ VO_UPDATE_CHECK=0. أما ما يرسله وكلاؤك إلى مزود النموذج فتقرره كل أداة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نجد سياسة خصوصية ولا شروط استخدام: في 25 ديسمبر 2026 كانت تلك العناوين على myvirtualoffice.ai تعرض الصفحة الرئيسية. المعلومات أعلاه من README والشيفرة؛ ولم تفحص PromptQuorum حركة الشبكة.',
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
            'التطبيق': '[Munder Difflin](/ar/power-local-llm/munder-difflin-review)',
            'المنصات': 'macOS, Windows, Linux',
            'السعر / الترخيص': 'تطبيق مجاني وPro مدفوع / MIT (إصدار Classic)',
            'الفرق الرئيسي': 'مكتب سطح مكتب لفريق وكلاء برمجة من أدواتك',
          },
          {
            'التطبيق': '[Mission Control](/ar/power-local-llm/mission-control-review)',
            'المنصات': 'macOS, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'لوحة لتوزيع المهام ومراجعة التنفيذ ومتابعة الإنفاق',
          },
          {
            'التطبيق': '[Paperclip](/ar/power-local-llm/paperclip-review)',
            'المنصات': 'مستضاف ذاتيًا، متصفح',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مركز تحكم بهيكل تنظيمي وأهداف وميزانيات وموافقات',
          },
        ],
        note: 'المعلومات من صفحات PromptQuorum لكل تطبيق؛ ولم يُختبر أي منها مقابل My Virtual Office.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام My Virtual Office دون OpenClaw؟',
            a: 'نعم. OpenClaw أحد المزودين فقط؛ ويتصل Hermes وCodex وOpenCode وغيرها من نافذة Agent Providers.',
          },
          {
            q: 'هل My Virtual Office مفتوح المصدر رغم المفتاح المدفوع؟',
            a: 'تُنشر الشيفرة برخصة مفتوحة المصدر. والمفتاح يفتح الميزات المدفوعة في التطبيق المستضاف ذاتيًا.',
          },
          {
            q: 'هل يعمل My Virtual Office على Raspberry Pi؟',
            a: 'بحسب README تشمل صور ARM64 هذا النوع من اللوحات؛ أما وصفة متصفح الوكيل الاختيارية فلمعمارية x86_64 فقط.',
          },
          {
            q: 'كيف أحدّث My Virtual Office؟',
            a: 'انسخ وحدة البيانات احتياطيًا ثم نفّذ docker compose pull virtual-office و docker compose up -d virtual-office.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب My Virtual Office من يشغّل أدوات وكلاء بالفعل ويريد رؤيتها وتوجيهها من صفحة واحدة. جرّب النسخة المجانية أولًا، وخذ غياب النصوص القانونية في الحسبان قبل الدفع. ودون أداة وكلاء قيد التشغيل لن تجد فيه الكثير.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — وصف المنتج والسعر والخطط، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — خطوات التثبيت وحدود النسخة المجانية والأمان والميزات، قُرئ في 25 ديسمبر 2026.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — شيفرة حدود النسخة المجانية وتفعيل الترخيص، قُرئ في 25 ديسمبر 2026.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — إصدار 24 ديسمبر 2026 والقيود المعروفة، قُرئ في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Munder Difflin](/ar/power-local-llm/munder-difflin-review) — عرض مكتبي آخر لوكلاء البرمجة.',
          '[Mission Control](/ar/power-local-llm/mission-control-review) — لوحة لتوزيع مهام الوكلاء ومراجعتها.',
          '[Paperclip](/ar/power-local-llm/paperclip-review) — مركز تحكم بميزانيات وموافقات.',
          '[OpenClaw](/ar/power-local-llm/openclaw-review) — إحدى الأدوات التي يتصل بها المكتب.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    title: 'My Virtual Office 리뷰: 무료 데모는 에이전트 3개까지',
    seoTitle: 'My Virtual Office 리뷰: 무료 데모는 에이전트 3개까지',
    intro: '[My Virtual Office](https://myvirtualoffice.ai/)는 AI 에이전트를 사무실 속 캐릭터로 보여 주는 셀프 호스팅 웹 앱으로, 에이전트와 대화하고 승인 요청에 답할 수 있습니다. 모델을 직접 실행하지 않고 이미 쓰는 에이전트 도구에 연결합니다. 이 글은 2026년 12월 25일에 읽은 공식 사이트, README, 소스 코드를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'My Virtual Office는 AI 에이전트를 가상 사무실로 보여 줍니다. 무료 데모는 3개까지이며, 암호가 없으면 해당 포트에 접속하는 누구나 쓸 수 있습니다.',
    twitterDescription: 'My Virtual Office 리뷰: AI 에이전트용 셀프 호스팅 사무실 화면. 데모 제한, 라이선스 가격, 암호, 개인정보 처리방침 부재를 확인합니다.',
    audience: 'AI 에이전트 도구를 쓰면서 무엇이 화면에 보이는지, 무료 데모에 무엇이 없는지, 먼저 무엇을 보호해야 하는지 알고 싶은 분을 위한 글입니다.',
    readTime: '4분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'My Virtual Office 리뷰',
    targetKeywords: [
      'my virtual office 리뷰',
      'myvirtualoffice.ai',
      'my virtual office ai 에이전트',
      'openclaw 가상 사무실',
      'my virtual office 데모 제한',
      '셀프 호스팅 에이전트 사무실',
      '에이전트 대시보드 로컬 AI',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Raspberry Pi 5',
    ],
    leadAnswerBlock: '**My Virtual Office는 에이전트 3개까지 무료로 써 볼 수 있습니다. 그 이상의 에이전트, Agent Studio, 사무실 편집기에는 유료 라이선스 키가 필요합니다.** **실제 에이전트를 움직일 수 있으므로 다른 사람이 접속하기 전에 암호를 설정하시기 바랍니다.**',
    quickAnswerTop: {
      ko: {
        question: 'My Virtual Office가 AI 모델을 직접 실행합니까?',
        answer: '아닙니다. OpenClaw, Hermes, Codex, Claude Code 같은 도구에 연결하며 모델은 그 도구가 쓰는 것입니다. 프롬프트가 내 하드웨어에 머무는지도 이 선택에 달려 있습니다.',
        bullets: [
          '소스 코드는 Ollama와 LM Studio를 로컬 모델 제공처로 표시합니다.',
          'x86_64와 ARM64용 Docker 이미지가 있으며 Raspberry Pi 5도 포함됩니다.',
          '화면 언어는 한국어를 포함해 12개입니다.',
          '사무실은 2D 또는 3D로 볼 수 있습니다.',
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
        label: 'My Virtual Office 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'My Virtual Office란 무엇입니까?',
        anchor: 'what-is-my-virtual-office',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '사무실에서 할 수 있는 일',
        anchor: 'key-features',
      },
      {
        label: '보안과 데이터',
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
        label: '평가',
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
            text: 'My Virtual Office는 AI 에이전트가 하는 일을 보여 주고 대화할 수 있는 셀프 호스팅 브라우저 사무실입니다.',
          },
          {
            type: 'plain-terms',
            text: '로그를 읽는 대신 책상에 앉은 에이전트를 보고, 하나를 눌러 말을 걸거나 단계를 승인합니다.',
          },
        ],
        items: [
          '버전: 2026년 12월 24일에 나온 0.23.0이므로 중단 경고 대상이 아닙니다.',
          '라이선스: AGPL-3.0-or-later이며 상업용 라이선스는 별도로 제공됩니다.',
          '운영: 서버는 Docker나 Python으로 직접 돌립니다.',
          '가격: 공식 사이트는 Early Bird 전체 버전을 1회 $9.99로 안내합니다.',
          '법적 페이지: 개인정보 처리방침과 이용약관을 찾지 못했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 글은 2026년 12월 25일에 읽은 공식 사이트, README, 소스 코드를 바탕으로 합니다. PromptQuorum은 My Virtual Office를 설치하거나 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'My Virtual Office 설치 전에',
        content: '**데모 제한과 컨테이너가 내 컴퓨터의 무엇에 접근하는지 확인하시기 바랍니다.**',
        items: [
          '첫 화면에 분명히 적히지 않은 점: [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license)에 따르면 데모에서는 cron 작업, SMS 패널, 에이전트 브라우저도 잠깁니다.',
          '알려진 제한: [0.23.0 릴리스 노트](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md)에 따르면 Antigravity는 실제 프로그램으로 로그인 단계까지만 시험했고, Anthropic 키를 쓰는 Claude Code도 마찬가지입니다.',
          '주의할 점: Docker Compose 파일은 OpenClaw 폴더와, 기본값이 읽기·쓰기인 Hermes 폴더를 컨테이너에 연결합니다.',
          '대안: 사무실 화면을 원하는지 작업 대시보드를 원하는지에 따라 [Munder Difflin](/ko/power-local-llm/munder-difflin-review), [Mission Control](/ko/power-local-llm/mission-control-review), [Paperclip](/ko/power-local-llm/paperclip-review)가 있습니다.',
          '이 페이지가 더하는 것: 데모 제한, 네트워크 노출, 법적 페이지 부재를 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-my-virtual-office',
        title: 'My Virtual Office란 무엇입니까?',
        content: [
          '**My Virtual Office는 AI 에이전트를 사무실처럼 그린 브라우저 화면 한곳에 모읍니다.** README에 따르면 실행 중인 명령, 편집 중인 파일, 기다리는 승인 같은 실제 작업에 맞춰 움직입니다.',
          'OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode, Antigravity에 연결합니다. 최신 버전에는 에이전트끼리 일을 넘기는 Company 화면과 그룹 채팅이 추가되었습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**My Virtual Office는 GitHub에서 받아 Docker Compose나 Python으로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Docker Compose',
            '받는 방법': '복제 후 docker compose up -d, 8090 포트의 /setup 열기',
          },
          {
            '항목': 'Docker 없이',
            '받는 방법': 'README에 따르면 Python 3과 Node.js 22.19 이상',
          },
          {
            '항목': '가격',
            '받는 방법': '무료 데모 또는 웹사이트에서 판매하는 키',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[myvirtualoffice.ai](https://myvirtualoffice.ai/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '찾지 못함',
          },
        ],
        note: '터미널 사용이 필요합니다. README에 따르면 키는 Lemon Squeezy에서 한 번 온라인 확인한 뒤 오프라인에서 동작합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '사무실에서 할 수 있는 일',
        content: [
          '**아래 기능은 README와 릴리스 노트에서 가져온 것이며 시험하지 않았습니다.**',
        ],
        items: [
          '**채팅.** 에이전트 하나 또는 여럿과 파일, 음성 입력을 써서 대화합니다.',
          '**승인과 권한.** 대기 중인 요청이 사무실에 표시되며 Codex와 Claude Code 에이전트는 자체 권한 설정이 있습니다.',
          '**Agent PC.** 각 에이전트의 작업 파일을 읽기 전용으로 봅니다.',
          '**조직 관리.** 프로젝트, 회의, 스킬 라이브러리, 에이전트를 묶는 지점이 있습니다.',
          '**언어.** 영어, 스페인어, 브라질 포르투갈어, 중국어, 일본어, 힌디어, 독일어, 한국어, 러시아어, 프랑스어, 인도네시아어, 태국어.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '보안과 데이터',
        content: [
          '**암호가 없으면 사무실 포트(기본 8090)에 접속할 수 있는 누구나 사용할 수 있습니다.** README는 공유 네트워크에서는 암호를, 원격 접속에는 Tailscale 같은 사설 네트워크를 권하며 인터넷에 직접 노출하지 말라고 합니다.',
          '설정과 제공처 비밀 정보는 데이터 폴더에 저장됩니다. 사무실이 열려 있는 동안 서버는 하루 두 번쯤 GitHub에 새 릴리스를 확인합니다. 설정이나 VO_UPDATE_CHECK=0으로 끌 수 있습니다. 에이전트가 모델 제공처에 보내는 내용은 각 도구가 정합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개인정보 처리방침과 이용약관을 찾지 못했습니다. 2026년 12월 25일 기준으로 myvirtualoffice.ai의 해당 주소는 첫 화면을 보여 주었습니다. 위 내용은 README와 코드에 근거하며 PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Munder Difflin](/ko/power-local-llm/munder-difflin-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '앱 무료, Pro 유료 / MIT(Classic 판)',
            '핵심 차이': '사용 중인 CLI로 코딩 에이전트 팀을 돌리는 데스크톱 사무실',
          },
          {
            '앱': '[Mission Control](/ko/power-local-llm/mission-control-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '작업 배분, 실행 검토, 비용 추적을 위한 대시보드',
          },
          {
            '앱': '[Paperclip](/ko/power-local-llm/paperclip-review)',
            '플랫폼': '셀프 호스팅, 브라우저',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '조직도, 목표, 예산, 승인을 다루는 관제 도구',
          },
        ],
        note: '각 앱의 PromptQuorum 항목에 근거하며, My Virtual Office와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'OpenClaw 없이 My Virtual Office를 쓸 수 있습니까?',
            a: '예. OpenClaw는 여러 제공처 중 하나이며 Hermes, Codex, OpenCode 등은 Agent Providers 창에서 연결합니다.',
          },
          {
            q: '유료 키가 있어도 My Virtual Office는 오픈 소스입니까?',
            a: '코드는 오픈 소스 라이선스로 공개되어 있습니다. 키는 셀프 호스팅 앱의 유료 기능을 풉니다.',
          },
          {
            q: 'My Virtual Office는 Raspberry Pi에서 동작합니까?',
            a: 'README에 따르면 ARM64 이미지가 이런 보드를 지원합니다. 선택 사항인 에이전트 브라우저 구성은 x86_64 전용입니다.',
          },
          {
            q: 'My Virtual Office는 어떻게 업데이트합니까?',
            a: '데이터 볼륨을 백업한 뒤 docker compose pull virtual-office와 docker compose up -d virtual-office를 실행합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '평가',
        content: '이미 에이전트 도구를 돌리면서 한 화면에서 보고 지시하려는 분에게 맞습니다. 먼저 데모를 써 보고, 결제 전에 법적 페이지가 없다는 점을 고려하시기 바랍니다. 돌고 있는 에이전트 도구가 없으면 보여 줄 것이 거의 없습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[myvirtualoffice.ai](https://myvirtualoffice.ai/) — 제품 설명, 가격, 요금제. 2026년 12월 25일 확인.',
          '[README](https://github.com/eliautobot/my-virtual-office#readme) — 설치 절차, 데모 제한, 보안, 기능. 2026년 12월 25일 확인.',
          '[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) — 데모 제한과 라이선스 활성화 코드. 2026년 12월 25일 확인.',
          '[Release notes 0.23.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.23.0.md) — 2026년 12월 24일 릴리스와 알려진 제한. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Munder Difflin](/ko/power-local-llm/munder-difflin-review) — 코딩 에이전트를 위한 또 다른 사무실형 화면.',
          '[Mission Control](/ko/power-local-llm/mission-control-review) — 에이전트 작업을 배분하고 검토하는 대시보드.',
          '[Paperclip](/ko/power-local-llm/paperclip-review) — 예산과 승인을 다루는 관제 도구.',
          '[OpenClaw](/ko/power-local-llm/openclaw-review) — 이 사무실이 연결하는 도구 중 하나.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
