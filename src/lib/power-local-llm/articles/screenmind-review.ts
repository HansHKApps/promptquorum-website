// ScreenMind Review: open-source Python app that records your screen and searches it with a local Gemma 4 model (screenmind.space, github.com/ayushh0110/ScreenMind)
// Slug: screenmind-review
// Companion to: screenpipe-review, perfect-memory-review
// Sources (read 2026-12-25, no hands-on testing): screenmind.space (home, install, features, chat-search, voice-meetings, agents, mcp, privacy), GitHub README, LICENSE (MIT), release v0.3.0 notes (2026-12-10), GitHub API, PyPI. No HQ flag: no privacy policy with a company or country, no impressum.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://screenmind.space/',
      nugget: {
        angle: 'older versions let any web page reach the local dashboard',
        fact: 'According to the maker’s notes for version 0.3.0, before that release any web page you visited could send requests to the local dashboard at 127.0.0.1:7777 and change settings, and a PIN could be replaced without logging in.',
        sourceUrl: 'https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Productivity & Knowledge Tools',
      title: 'ScreenMind Review: Why Version 0.3.0 or Newer Matters',
      seoTitle: 'ScreenMind Review: Why Version 0.3.0 or Newer Matters',
      intro: 'ScreenMind is a free, MIT-licensed Python app by an individual developer that takes screenshots of your computer, reads them with a local Gemma 4 model and lets you search and chat about that history. This review rests on the [official site](https://screenmind.space/), the [GitHub repository](https://github.com/ayushh0110/ScreenMind) and its [release notes](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0), read on 25 December 2026; PromptQuorum has not installed or tested ScreenMind.',
      metaDescription: 'ScreenMind review: open-source Python app that records your screen and searches it with a local Gemma 4 model. Older versions had local security gaps.',
      twitterDescription: 'ScreenMind review: a local screen-history app whose maker disclosed and fixed local security gaps in version 0.3.0. What to check before you install it.',
      audience: 'Readers who want a searchable record of their screen on their own computer and need to know the version, privacy settings and legal points to check first.',
      readTime: '6 min read',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ScreenMind review',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind is a free open-source app that records your screen at intervals and lets a Gemma 4 model running on your own computer search and summarise the history.** **According to its maker, versions before 0.3.0 had local security gaps, so use 0.3.0 or newer.**',
      quickAnswerTop: {
        en: {
          question: 'Is ScreenMind safe to run?',
          answer: 'The maker’s own notes for version 0.3.0 describe fixed holes in the local dashboard, the PIN setup and the agent file access, so older versions should be updated. PromptQuorum has not audited the code.',
          bullets: [
            'Needs Python 3.10 or newer; a graphics card with 4 GB of memory is recommended, according to the README.',
            'Runs on Windows, macOS and Linux; global hotkeys are not supported on macOS, per the README.',
            'Screen history can hold passwords and private messages, so set retention and blocked apps first.',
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
          label: 'Before You Install ScreenMind',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is ScreenMind?',
          anchor: 'what-is-screenmind',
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
              text: 'ScreenMind is a Python program that keeps a searchable, AI-described history of what was on your screen, with the AI running on your own machine.',
            },
            {
              type: 'plain-terms',
              text: 'You install it with pip, it downloads a Gemma 4 model, and you ask questions about your past screen activity in a local web dashboard.',
            },
          ],
          items: [
            'Release: version 0.3.0 was published on 10 December 2026 and the latest commit read dates from 23 December 2026, so no stale-project warning applies.',
            'Licence: MIT, according to the repository.',
            'Fixed in 0.3.0: local dashboard open to web pages, replaceable PIN and agent file access outside its folder, per the maker.',
            'Extras: voice memos, meeting transcription (off by default), agents and an MCP server.',
            'Maker: an individual developer; no company or country is stated on the pages read, so no headquarters flag is shown.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Based on the official site, the repository and its release notes, read on 25 December 2026. PromptQuorum has not installed or tested ScreenMind, so accuracy and speed are not judged here.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install ScreenMind',
          content: '**Five things to settle before you install: the version, what the history will contain, the laws on recording, the hardware and where the data goes.**',
          items: [
            'Version: the [0.3.0 release notes](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) say that before this version any web page you visited could change the dashboard settings through your browser and, by a DNS trick, read data; that a PIN could be replaced without logging in; and that agent routes could touch files outside the agents folder. Install 0.3.0 or newer.',
            'History: ScreenMind saves screenshots and the text read from them, so it can hold passwords, banking pages and private chats. Retention defaults to 7 days, and the README lists encryption at rest as off by default; the maker also describes blocked apps, incognito mode and a filter for card numbers and keys.',
            'Recording: voice memos and meeting transcription record audio. Whether you may record a call or a colleague’s screen depends on your country and on who agrees; check this first, because PromptQuorum gives no legal advice.',
            'Hardware: the README recommends a graphics card with 4 GB of memory and says the CPU also works; the download of the AI packages is about 2.5 GB, and the model needs about 2 GB (README) or about 5 GB (install page) of disk.',
            'Network: according to the README the network is used only to download llama-server and models and for integrations you turn on.',
            'Alternatives: [Screenpipe](/power-local-llm/screenpipe-review) and [Perfect Memory](/power-local-llm/perfect-memory-review) do similar jobs with installers.',
          ],
          note: 'Each point is the project’s own statement; none was checked on a running copy.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'What Is ScreenMind?',
          content: [
            '**ScreenMind is a program that runs in the background, saves screenshots when the screen changes and lets an AI describe them so you can search them later.** Its pages describe an OCR step plus a Gemma 4 vision model, a search that combines meaning and keywords, and a chat that remembers earlier questions. You use it in a dashboard at 127.0.0.1:7777 in your browser.',
            'It also offers voice memos with a hotkey, optional meeting transcription for Zoom, Teams, Webex, Slack, Discord and Google Meet, agents written in Markdown or Python, integrations such as Obsidian and Notion, and an MCP server that lets an AI client query the history. The AI runs through llama.cpp’s llama-server on your computer, and you can point it at one you already run.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**Install it with pip, start it with the screenmind command and open the local dashboard in your browser.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Install',
              Details: '`pip install screenmind` with Python 3.10 or newer; on first run it asks to install about 2.5 GB of AI packages',
            },
            {
              Option: 'Run',
              Details: '`screenmind`, then open `http://127.0.0.1:7777`; the Model Hub downloads Gemma 4 variants',
            },
            {
              Option: 'Price',
              Details: 'Free, according to the repository and the site',
            },
            {
              Option: 'Website',
              Details: '[screenmind.space](https://screenmind.space/)',
            },
            {
              Option: 'Privacy policy',
              Details: '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              Option: 'Source code',
              Details: '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind), MIT',
            },
          ],
          note: 'The latest release read for this review was v0.3.0, published on 10 December 2026; the latest commit read dates from 23 December 2026.',
        },
        features: {
          id: 'key-features',
          title: 'Features and Local Models',
          content: [
            'The list below comes from the site, the README and the release notes; none of it has been tested.',
          ],
          items: [
            '**Smart capture.** Screenshots are taken when the screen changes, using image fingerprints to skip near-duplicates, then read with OCR and a Gemma 4 model.',
            '**Search and chat.** Hybrid search over meaning and keywords, plus a chat with memory, in the dashboard.',
            '**Voice and meetings.** A voice-memo hotkey, and meeting transcription in 15-second chunks with a summary of topics, decisions and action items; meeting recording is off by default.',
            '**Agents and MCP.** Agents written in Markdown or Python, and an MCP server with tools such as search_screen and get_daily_summary for clients like Claude Desktop or Cursor.',
            '**Privacy controls.** Blocked apps, incognito mode, a PIN lock, optional encryption at rest and a filter for card numbers, social security numbers and API keys, according to the maker.',
            '**Models.** Gemma 4 E2B, E4B and 12B GGUF files from the Model Hub, or your own llama-server.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            'People who want a free, source-available screen history that runs on their own machine and who are comfortable with Python and pip.',
            'Developers who want to query their screen history from an AI client through MCP.',
            'Readers who will update to 0.3.0 or newer and set retention and blocked apps before use.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            'Whether the 0.3.0 fixes close every gap; PromptQuorum did not audit the code or test the app.',
            'Accuracy and speed of the Gemma 4 vision, search and transcription on your hardware.',
            'The maker’s 6,500+ downloads and zero-telemetry statements are the maker’s own claims.',
            'Meeting transcription: recent open issues on the repository concern it.',
            'Who the developer is beyond a name in the licence; no company, address or country is stated on the pages read.',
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
              App: '[Screenpipe](/power-local-llm/screenpipe-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Free plan, paid plans; source-available',
              'Key difference': 'Screen and audio recorder with a timeline, a local API and an MCP server, as an installer',
            },
            {
              App: '[Perfect Memory](/power-local-llm/perfect-memory-review)',
              Platforms: 'Mac, Windows',
              'Price / license': 'Free plan, paid Pro; closed source',
              'Key difference': 'Screen and meeting memory app that can use Ollama, LM Studio or Jan for local answers',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Which ScreenMind version should I use?',
              a: 'Version 0.3.0 or newer. The maker’s release notes say 0.3.0 fixed a dashboard that web pages could reach, a PIN that could be replaced without login and agent file access outside its folder.',
            },
            {
              q: 'Does ScreenMind send my screen to the cloud?',
              a: 'The README says no telemetry and that the network is used only to download llama-server and models and for integrations you turn on. PromptQuorum did not check the traffic.',
            },
            {
              q: 'Is it legal to record meetings with ScreenMind?',
              a: 'It depends on your country and on who must agree to a recording. Meeting transcription is off by default; check the rules for your case, because this page is not legal advice.',
            },
            {
              q: 'Can I use it without a graphics card?',
              a: 'The README says a graphics card with 4 GB of memory is recommended and that the CPU also works. Speed on a CPU was not tested.',
            },
            {
              q: 'How do I keep old history from piling up?',
              a: 'Retention deletes data older than a set number of days; the default is 7, and 0 keeps everything, per the README.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'ScreenMind is a young, free, MIT-licensed way to keep a searchable screen history with a local Gemma 4 model, with voice memos, optional meeting transcription, agents and an MCP server. The catch is that its own release notes describe local security gaps before 0.3.0, the project is only months old, it is run by an individual and PromptQuorum has not tested any of it. It suits technical readers who install 0.3.0 or newer, set a short retention and blocked apps and check the recording laws that apply to them; people who want an installer and a company behind the product should look at the alternatives.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[ScreenMind site](https://screenmind.space/) — features, install and privacy pages, read 25 December 2026',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README, licence and commits, read 25 December 2026',
            '[Release v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — security fixes, published 10 December 2026',
            '[ScreenMind on PyPI](https://pypi.org/project/screenmind/) — package, version 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Screenpipe](/power-local-llm/screenpipe-review) — screen and audio recorder with a timeline and an MCP server.',
            '[Perfect Memory](/power-local-llm/perfect-memory-review) — screen and meeting memory app with optional local AI.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'ScreenMind Review: Why Version 0.3.0 or Newer Matters',
        description: 'ScreenMind review: open-source Python app that records your screen and searches it with a local Gemma 4 model. Older versions had local security gaps.',
        url: 'https://www.promptquorum.com/power-local-llm/screenmind-review',
        inLanguage: 'en',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: authorRef(),
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        educationalLevel: 'Intermediate',
        proficiencyLevel: 'Intermediate',
        audience: {
          '@type': 'Audience',
          audienceType: 'people evaluating a local screen-history app',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'ScreenMind',
          },
          {
            '@type': 'Thing',
            name: 'Screen memory',
          },
          {
            '@type': 'Thing',
            name: 'Local AI',
          },
          {
            '@type': 'Thing',
            name: 'MCP server',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/screenmind-review',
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
            name: 'ScreenMind Review',
            item: 'https://www.promptquorum.com/power-local-llm/screenmind-review',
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
      title: 'ScreenMind Review: Warum Version 0.3.0 oder neuer zählt',
      seoTitle: 'ScreenMind Review: Warum Version 0.3.0 oder neuer zählt',
      intro: 'ScreenMind ist eine kostenlose Python-App unter MIT-Lizenz von einem Einzelentwickler, die Screenshots Ihres Computers macht, sie mit einem lokalen Gemma-4-Modell auswertet und Suche sowie Chat über diesen Verlauf bietet. Dieser Test stützt sich auf die [offizielle Website](https://screenmind.space/), das [GitHub-Repository](https://github.com/ayushh0110/ScreenMind) und die [Release-Notes](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0), gelesen am 25. Dezember 2026; PromptQuorum hat ScreenMind weder installiert noch getestet.',
      metaDescription: 'ScreenMind Review: Open-Source-App, die Ihren Bildschirm aufzeichnet und mit lokalem Gemma-4-Modell durchsucht. Ältere Versionen hatten Sicherheitslücken.',
      twitterDescription: 'ScreenMind Review: Eine lokale Bildschirmverlauf-App, deren Entwickler Sicherheitslücken in Version 0.3.0 offenlegte und schloss. Was Sie vor der Installation prüfen sollten.',
      audience: 'Leser, die einen durchsuchbaren Bildschirmverlauf auf dem eigenen Computer wollen und wissen müssen, welche Version, Datenschutzeinstellungen und rechtlichen Punkte sie zuerst prüfen sollten.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ScreenMind Review',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind ist eine kostenlose Open-Source-App, die Ihren Bildschirm in Abständen aufzeichnet und ein auf Ihrem Computer laufendes Gemma-4-Modell den Verlauf durchsuchen und zusammenfassen lässt.** **Laut Entwickler hatten Versionen vor 0.3.0 lokale Sicherheitslücken; nutzen Sie daher 0.3.0 oder neuer.**',
      quickAnswerTop: {
        de: {
          question: 'Ist ScreenMind sicher zu betreiben?',
          answer: 'Die Release-Notes des Entwicklers zu Version 0.3.0 beschreiben behobene Lücken im lokalen Dashboard, bei der PIN-Einrichtung und beim Dateizugriff der Agenten; ältere Versionen sollten daher aktualisiert werden. PromptQuorum hat den Code nicht geprüft.',
          bullets: [
            'Benötigt Python 3.10 oder neuer; laut README wird eine Grafikkarte mit 4 GB Speicher empfohlen.',
            'Läuft unter Windows, macOS und Linux; globale Hotkeys werden laut README unter macOS nicht unterstützt.',
            'Der Bildschirmverlauf kann Passwörter und private Nachrichten enthalten; legen Sie zuerst Aufbewahrung und gesperrte Apps fest.',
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
          label: 'Vor der Installation von ScreenMind',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist ScreenMind?',
          anchor: 'what-is-screenmind',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Funktionen und lokale Modelle',
          anchor: 'key-features',
        },
        {
          label: 'Für wen es geeignet ist',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Alternativen und Konkurrenten',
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
              text: 'ScreenMind ist ein Python-Programm, das einen durchsuchbaren, von KI beschriebenen Verlauf Ihres Bildschirms führt, wobei die KI auf Ihrem eigenen Rechner läuft.',
            },
            {
              type: 'plain-terms',
              text: 'Sie installieren es mit pip, es lädt ein Gemma-4-Modell herunter, und Sie stellen in einem lokalen Web-Dashboard Fragen zu Ihrer früheren Bildschirmaktivität.',
            },
          ],
          items: [
            'Release: Version 0.3.0 erschien am 10. Dezember 2026, der neueste gelesene Commit stammt vom 23. Dezember 2026; eine Warnung vor veralteten Projekten gilt daher nicht.',
            'Lizenz: MIT, laut Repository.',
            'In 0.3.0 behoben: für Webseiten offenes lokales Dashboard, ersetzbare PIN und Agenten-Dateizugriff außerhalb des eigenen Ordners, laut Entwickler.',
            'Extras: Sprachnotizen, Meeting-Transkription (standardmäßig aus), Agenten und ein MCP-Server.',
            'Entwickler: eine Einzelperson; auf den gelesenen Seiten steht weder Firma noch Land, daher wird keine Länderflagge angezeigt.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Grundlage sind die offizielle Website, das Repository und die Release-Notes, gelesen am 25. Dezember 2026. PromptQuorum hat ScreenMind weder installiert noch getestet; Genauigkeit und Geschwindigkeit werden hier nicht bewertet.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von ScreenMind',
          content: '**Fünf Dinge vorab klären: die Version, was der Verlauf enthalten wird, die Gesetze zur Aufzeichnung, die Hardware und wohin die Daten gehen.**',
          items: [
            'Version: Die [Release-Notes zu 0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) sagen, dass vor dieser Version jede besuchte Webseite über Ihren Browser die Dashboard-Einstellungen ändern und per DNS-Trick Daten lesen konnte, dass eine PIN ohne Anmeldung ersetzbar war und dass Agenten-Routen Dateien außerhalb des Agenten-Ordners berühren konnten. Installieren Sie 0.3.0 oder neuer.',
            'Verlauf: ScreenMind speichert Screenshots und den daraus gelesenen Text, kann also Passwörter, Bankseiten und private Chats enthalten. Die Aufbewahrung beträgt standardmäßig 7 Tage, und laut README ist die Verschlüsselung im Ruhezustand standardmäßig aus; der Entwickler nennt außerdem gesperrte Apps, einen Inkognito-Modus und einen Filter für Kartennummern und Schlüssel.',
            'Aufzeichnung: Sprachnotizen und Meeting-Transkription nehmen Audio auf. Ob Sie ein Gespräch oder den Bildschirm von Kollegen aufzeichnen dürfen, hängt von Ihrem Land und von der Zustimmung der Beteiligten ab; prüfen Sie das zuerst, denn PromptQuorum gibt keine Rechtsberatung.',
            'Hardware: Das README empfiehlt eine Grafikkarte mit 4 GB Speicher und sagt, dass auch die CPU funktioniert; der Download der KI-Pakete beträgt etwa 2,5 GB, das Modell braucht laut README etwa 2 GB, laut Installationsseite etwa 5 GB Speicherplatz.',
            'Netzwerk: Laut README wird das Netzwerk nur zum Herunterladen von llama-server und Modellen und für von Ihnen aktivierte Integrationen genutzt.',
            'Alternativen: [Screenpipe](/de/power-local-llm/screenpipe-review) und [Perfect Memory](/de/power-local-llm/perfect-memory-review) leisten Ähnliches mit Installer.',
          ],
          note: 'Jeder Punkt ist eine Aussage des Projekts selbst; keiner wurde an einer laufenden Kopie geprüft.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'Was ist ScreenMind?',
          content: [
            '**ScreenMind ist ein Programm, das im Hintergrund läuft, bei Bildschirmänderungen Screenshots speichert und von einer KI beschreiben lässt, damit Sie sie später durchsuchen können.** Die Seiten beschreiben einen OCR-Schritt plus ein Gemma-4-Bildmodell, eine Suche über Bedeutung und Stichwörter und einen Chat, der sich frühere Fragen merkt. Bedient wird es in einem Dashboard unter 127.0.0.1:7777 im Browser.',
            'Dazu kommen Sprachnotizen per Hotkey, optionale Meeting-Transkription für Zoom, Teams, Webex, Slack, Discord und Google Meet, Agenten in Markdown oder Python, Integrationen wie Obsidian und Notion und ein MCP-Server, über den ein KI-Client den Verlauf abfragen kann. Die KI läuft über llama-server von llama.cpp auf Ihrem Rechner; Sie können auch einen bereits laufenden verwenden.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**Installieren Sie es mit pip, starten Sie es mit dem Befehl screenmind und öffnen Sie das lokale Dashboard im Browser.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Installation',
              Details: '`pip install screenmind` mit Python 3.10 oder neuer; beim ersten Start werden etwa 2,5 GB KI-Pakete zur Installation angeboten',
            },
            {
              Option: 'Start',
              Details: '`screenmind`, dann `http://127.0.0.1:7777` öffnen; der Model Hub lädt Gemma-4-Varianten herunter',
            },
            {
              Option: 'Preis',
              Details: 'Kostenlos, laut Repository und Website',
            },
            {
              Option: 'Website',
              Details: '[screenmind.space](https://screenmind.space/)',
            },
            {
              Option: 'Datenschutz',
              Details: '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              Option: 'Quellcode',
              Details: '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind), MIT',
            },
          ],
          note: 'Das neueste gelesene Release war v0.3.0 vom 10. Dezember 2026; der neueste gelesene Commit stammt vom 23. Dezember 2026.',
        },
        features: {
          id: 'key-features',
          title: 'Funktionen und lokale Modelle',
          content: [
            'Die Liste stammt von der Website, dem README und den Release-Notes; nichts davon wurde getestet.',
          ],
          items: [
            '**Intelligente Aufnahme.** Screenshots entstehen bei Bildschirmänderungen; Bild-Fingerabdrücke überspringen Beinahe-Duplikate, danach folgen OCR und ein Gemma-4-Modell.',
            '**Suche und Chat.** Hybride Suche über Bedeutung und Stichwörter sowie ein Chat mit Gedächtnis im Dashboard.',
            '**Sprache und Meetings.** Ein Hotkey für Sprachnotizen und Meeting-Transkription in 15-Sekunden-Abschnitten mit Zusammenfassung von Themen, Entscheidungen und Aufgaben; die Meeting-Aufnahme ist standardmäßig aus.',
            '**Agenten und MCP.** Agenten in Markdown oder Python und ein MCP-Server mit Werkzeugen wie search_screen und get_daily_summary für Clients wie Claude Desktop oder Cursor.',
            '**Datenschutz-Optionen.** Gesperrte Apps, Inkognito-Modus, PIN-Sperre, optionale Verschlüsselung im Ruhezustand und ein Filter für Kartennummern, Sozialversicherungsnummern und API-Schlüssel, laut Entwickler.',
            '**Modelle.** Gemma-4-Dateien E2B, E4B und 12B (GGUF) aus dem Model Hub oder Ihr eigener llama-server.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            'Menschen, die einen kostenlosen, quelloffenen Bildschirmverlauf auf dem eigenen Rechner wollen und mit Python und pip vertraut sind.',
            'Entwickler, die ihren Bildschirmverlauf über MCP aus einem KI-Client abfragen möchten.',
            'Leser, die auf 0.3.0 oder neuer aktualisieren und vor der Nutzung Aufbewahrung und gesperrte Apps festlegen.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            'Ob die Korrekturen in 0.3.0 alle Lücken schließen; PromptQuorum hat weder den Code geprüft noch die App getestet.',
            'Genauigkeit und Geschwindigkeit von Gemma-4-Bildanalyse, Suche und Transkription auf Ihrer Hardware.',
            'Die Angaben des Entwicklers zu mehr als 6.500 Downloads und null Telemetrie sind seine eigenen Aussagen.',
            'Meeting-Transkription: Aktuelle offene Issues im Repository betreffen sie.',
            'Wer der Entwickler über einen Namen in der Lizenz hinaus ist; auf den gelesenen Seiten stehen weder Firma noch Adresse noch Land.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Alternativen und Konkurrenten',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Wichtigster Unterschied',
          ],
          rows: [
            {
              App: '[Screenpipe](/de/power-local-llm/screenpipe-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Gratis-Tarif, Bezahltarife; quelltextverfügbar',
              'Wichtigster Unterschied': 'Bildschirm- und Audio-Recorder mit Zeitleiste, lokaler API und MCP-Server, als Installer',
            },
            {
              App: '[Perfect Memory](/de/power-local-llm/perfect-memory-review)',
              Plattformen: 'Mac, Windows',
              'Preis / Lizenz': 'Gratis-Tarif, kostenpflichtiges Pro; Closed Source',
              'Wichtigster Unterschied': 'Gedächtnis-App für Bildschirm und Meetings, die für lokale Antworten Ollama, LM Studio oder Jan nutzen kann',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Welche ScreenMind-Version sollte ich nutzen?',
              a: 'Version 0.3.0 oder neuer. Laut den Release-Notes des Entwicklers behob 0.3.0 ein Dashboard, das Webseiten erreichen konnten, eine PIN, die ohne Anmeldung ersetzbar war, und Agenten-Dateizugriff außerhalb des eigenen Ordners.',
            },
            {
              q: 'Schickt ScreenMind meinen Bildschirm in die Cloud?',
              a: 'Das README sagt, es gebe keine Telemetrie und das Netzwerk werde nur zum Herunterladen von llama-server und Modellen und für von Ihnen aktivierte Integrationen genutzt. PromptQuorum hat den Datenverkehr nicht geprüft.',
            },
            {
              q: 'Ist es legal, Meetings mit ScreenMind aufzuzeichnen?',
              a: 'Das hängt von Ihrem Land ab und davon, wer einer Aufzeichnung zustimmen muss. Die Meeting-Transkription ist standardmäßig aus; prüfen Sie die Regeln für Ihren Fall, denn diese Seite ist keine Rechtsberatung.',
            },
            {
              q: 'Funktioniert es ohne Grafikkarte?',
              a: 'Laut README wird eine Grafikkarte mit 4 GB Speicher empfohlen, und die CPU funktioniert ebenfalls. Die Geschwindigkeit auf einer CPU wurde nicht getestet.',
            },
            {
              q: 'Wie verhindere ich, dass sich alter Verlauf ansammelt?',
              a: 'Die Aufbewahrung löscht Daten, die älter als eine festgelegte Anzahl Tage sind; Standard ist 7, und 0 behält alles, laut README.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'ScreenMind ist ein junger, kostenloser Weg unter MIT-Lizenz, einen durchsuchbaren Bildschirmverlauf mit einem lokalen Gemma-4-Modell zu führen, mit Sprachnotizen, optionaler Meeting-Transkription, Agenten und MCP-Server. Der Haken: Die eigenen Release-Notes beschreiben lokale Sicherheitslücken vor 0.3.0, das Projekt ist erst Monate alt, wird von einer Einzelperson betrieben, und PromptQuorum hat nichts davon getestet. Es passt zu technisch versierten Lesern, die 0.3.0 oder neuer installieren, eine kurze Aufbewahrung und gesperrte Apps einstellen und die für sie geltenden Aufzeichnungsgesetze prüfen; wer einen Installer und ein Unternehmen dahinter will, sollte die Alternativen ansehen.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[ScreenMind-Website](https://screenmind.space/) — Funktions-, Installations- und Datenschutzseiten, gelesen am 25. Dezember 2026',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README, Lizenz und Commits, gelesen am 25. Dezember 2026',
            '[Release v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — Sicherheitskorrekturen, veröffentlicht am 10. Dezember 2026',
            '[ScreenMind auf PyPI](https://pypi.org/project/screenmind/) — Paket, Version 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Screenpipe](/de/power-local-llm/screenpipe-review) — Bildschirm- und Audio-Recorder mit Zeitleiste und MCP-Server.',
            '[Perfect Memory](/de/power-local-llm/perfect-memory-review) — Gedächtnis-App für Bildschirm und Meetings mit optionaler lokaler KI.',
            '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
      title: 'ScreenMind Review: por qué importa la versión 0.3.0 o más',
      seoTitle: 'ScreenMind Review: por qué importa la versión 0.3.0 o más',
      intro: 'ScreenMind es una app gratuita en Python con licencia MIT, creada por un desarrollador individual, que hace capturas de tu ordenador, las lee con un modelo Gemma 4 local y te deja buscar y chatear sobre ese historial. Esta reseña se basa en el [sitio oficial](https://screenmind.space/), el [repositorio de GitHub](https://github.com/ayushh0110/ScreenMind) y sus [notas de versión](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado ScreenMind.',
      metaDescription: 'Reseña de ScreenMind: app de código abierto que graba tu pantalla y la consulta con Gemma 4 local. Las versiones antiguas tenían fallos de seguridad.',
      twitterDescription: 'Reseña de ScreenMind: app local de historial de pantalla cuyo autor reveló y corrigió fallos de seguridad en la versión 0.3.0. Qué comprobar antes de instalarla.',
      audience: 'Lectores que quieren un registro buscable de su pantalla en su propio ordenador y necesitan saber qué versión, ajustes de privacidad y puntos legales revisar primero.',
      readTime: '6 min de lectura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de ScreenMind',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind es una app gratuita de código abierto que guarda tu pantalla a intervalos y deja que un modelo Gemma 4 que corre en tu ordenador busque y resuma el historial.** **Según su autor, las versiones anteriores a la 0.3.0 tenían fallos de seguridad locales, así que usa la 0.3.0 o una posterior.**',
      quickAnswerTop: {
        es: {
          question: '¿Es seguro ejecutar ScreenMind?',
          answer: 'Las notas de la versión 0.3.0 del autor describen fallos corregidos en el panel local, en la configuración del PIN y en el acceso a archivos de los agentes, por lo que conviene actualizar las versiones antiguas. PromptQuorum no ha auditado el código.',
          bullets: [
            'Necesita Python 3.10 o superior; según el README se recomienda una tarjeta gráfica con 4 GB de memoria.',
            'Funciona en Windows, macOS y Linux; según el README, los atajos globales no son compatibles en macOS.',
            'El historial puede contener contraseñas y mensajes privados, así que define primero la retención y las apps bloqueadas.',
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
          label: 'Antes de instalar ScreenMind',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es ScreenMind?',
          anchor: 'what-is-screenmind',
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
              text: 'ScreenMind es un programa en Python que guarda un historial buscable de tu pantalla, descrito por una IA que corre en tu propio equipo.',
            },
            {
              type: 'plain-terms',
              text: 'Lo instalas con pip, descarga un modelo Gemma 4 y haces preguntas sobre tu actividad pasada en un panel web local.',
            },
          ],
          items: [
            'Versión: la 0.3.0 se publicó el 10 de diciembre de 2026 y el último commit leído es del 23 de diciembre de 2026, por lo que no se aplica el aviso de proyecto abandonado.',
            'Licencia: MIT, según el repositorio.',
            'Corregido en la 0.3.0: panel local abierto a páginas web, PIN sustituible y acceso de los agentes a archivos fuera de su carpeta, según el autor.',
            'Extras: notas de voz, transcripción de reuniones (desactivada por defecto), agentes y un servidor MCP.',
            'Autor: una persona; las páginas leídas no indican empresa ni país, por lo que no se muestra bandera de sede.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Basado en el sitio oficial, el repositorio y sus notas de versión, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado ScreenMind, así que aquí no se juzgan precisión ni velocidad.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar ScreenMind',
          content: '**Cinco cosas que resolver antes de instalar: la versión, qué contendrá el historial, las leyes sobre grabación, el hardware y adónde van los datos.**',
          items: [
            'Versión: las [notas de la 0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) dicen que antes de esa versión cualquier página web que visitaras podía cambiar los ajustes del panel desde tu navegador y, con un truco de DNS, leer datos; que un PIN se podía sustituir sin iniciar sesión; y que las rutas de los agentes podían tocar archivos fuera de su carpeta. Instala la 0.3.0 o una posterior.',
            'Historial: ScreenMind guarda capturas y el texto leído de ellas, así que puede contener contraseñas, páginas bancarias y chats privados. La retención por defecto es de 7 días y, según el README, el cifrado en reposo viene desactivado; el autor menciona además apps bloqueadas, modo incógnito y un filtro de números de tarjeta y claves.',
            'Grabación: las notas de voz y la transcripción de reuniones graban audio. Si puedes grabar una llamada o la pantalla de un compañero depende de tu país y de quién deba consentir; compruébalo primero, porque PromptQuorum no da asesoramiento legal.',
            'Hardware: el README recomienda una tarjeta gráfica con 4 GB de memoria y dice que la CPU también sirve; la descarga de los paquetes de IA es de unos 2,5 GB y el modelo necesita unos 2 GB (README) o unos 5 GB (página de instalación) de disco.',
            'Red: según el README, la red solo se usa para descargar llama-server y modelos y para las integraciones que actives.',
            'Alternativas: [Screenpipe](/es/power-local-llm/screenpipe-review) y [Perfect Memory](/es/power-local-llm/perfect-memory-review) hacen algo parecido con instalador.',
          ],
          note: 'Cada punto es una afirmación del propio proyecto; ninguno se comprobó en una copia en funcionamiento.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: '¿Qué es ScreenMind?',
          content: [
            '**ScreenMind es un programa que corre en segundo plano, guarda capturas cuando cambia la pantalla y hace que una IA las describa para que puedas buscarlas después.** Sus páginas describen un paso de OCR más un modelo de visión Gemma 4, una búsqueda que combina significado y palabras clave y un chat que recuerda preguntas anteriores. Se usa en un panel en 127.0.0.1:7777 desde el navegador.',
            'También ofrece notas de voz con un atajo, transcripción opcional de reuniones de Zoom, Teams, Webex, Slack, Discord y Google Meet, agentes escritos en Markdown o Python, integraciones como Obsidian y Notion y un servidor MCP para que un cliente de IA consulte el historial. La IA corre con llama-server de llama.cpp en tu equipo, y puedes apuntar a uno que ya tengas.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Instálalo con pip, ejecútalo con el comando screenmind y abre el panel local en el navegador.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Instalación',
              Detalles: '`pip install screenmind` con Python 3.10 o superior; la primera vez ofrece instalar unos 2,5 GB de paquetes de IA',
            },
            {
              'Opción': 'Ejecución',
              Detalles: '`screenmind` y abre `http://127.0.0.1:7777`; el Model Hub descarga variantes de Gemma 4',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Gratis, según el repositorio y el sitio',
            },
            {
              'Opción': 'Web',
              Detalles: '[screenmind.space](https://screenmind.space/)',
            },
            {
              'Opción': 'Privacidad',
              Detalles: '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind), MIT',
            },
          ],
          note: 'La última versión leída fue la v0.3.0, publicada el 10 de diciembre de 2026; el último commit leído es del 23 de diciembre de 2026.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones y modelos locales',
          content: [
            'La lista procede del sitio, del README y de las notas de versión; nada de ello se ha probado.',
          ],
          items: [
            '**Captura inteligente.** Las capturas se hacen cuando cambia la pantalla, con huellas de imagen para omitir casi duplicados, y luego se leen con OCR y un modelo Gemma 4.',
            '**Búsqueda y chat.** Búsqueda híbrida por significado y palabras clave, y un chat con memoria en el panel.',
            '**Voz y reuniones.** Un atajo para notas de voz y transcripción de reuniones en tramos de 15 segundos con resumen de temas, decisiones y tareas; la grabación de reuniones viene desactivada.',
            '**Agentes y MCP.** Agentes en Markdown o Python y un servidor MCP con herramientas como search_screen y get_daily_summary para clientes como Claude Desktop o Cursor.',
            '**Controles de privacidad.** Apps bloqueadas, modo incógnito, bloqueo con PIN, cifrado en reposo opcional y un filtro de números de tarjeta, de seguridad social y claves de API, según el autor.',
            '**Modelos.** Archivos GGUF de Gemma 4 E2B, E4B y 12B desde el Model Hub, o tu propio llama-server.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            'Personas que quieren un historial de pantalla gratuito y de código abierto en su propio equipo y se manejan con Python y pip.',
            'Desarrolladores que quieren consultar su historial de pantalla desde un cliente de IA mediante MCP.',
            'Lectores que actualizarán a la 0.3.0 o posterior y definirán retención y apps bloqueadas antes de usarlo.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            'Si las correcciones de la 0.3.0 cierran todos los fallos; PromptQuorum no auditó el código ni probó la app.',
            'Precisión y velocidad de la visión de Gemma 4, la búsqueda y la transcripción en tu hardware.',
            'Las cifras del autor sobre más de 6.500 descargas y cero telemetría son afirmaciones propias.',
            'Transcripción de reuniones: incidencias abiertas recientes del repositorio se refieren a ella.',
            'Quién es el desarrollador más allá de un nombre en la licencia; las páginas leídas no indican empresa, dirección ni país.',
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
              App: '[Screenpipe](/es/power-local-llm/screenpipe-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Plan gratuito y de pago; código disponible',
              'Diferencia clave': 'Grabador de pantalla y audio con línea de tiempo, API local y servidor MCP, con instalador',
            },
            {
              App: '[Perfect Memory](/es/power-local-llm/perfect-memory-review)',
              Plataformas: 'Mac, Windows',
              'Precio / licencia': 'Plan gratuito, Pro de pago; código cerrado',
              'Diferencia clave': 'App de memoria de pantalla y reuniones que puede usar Ollama, LM Studio o Jan para respuestas locales',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Qué versión de ScreenMind debo usar?',
              a: 'La 0.3.0 o una posterior. Según las notas del autor, la 0.3.0 corrigió un panel al que podían llegar páginas web, un PIN sustituible sin iniciar sesión y el acceso de los agentes a archivos fuera de su carpeta.',
            },
            {
              q: '¿ScreenMind envía mi pantalla a la nube?',
              a: 'El README dice que no hay telemetría y que la red solo se usa para descargar llama-server y modelos y para las integraciones que actives. PromptQuorum no comprobó el tráfico.',
            },
            {
              q: '¿Es legal grabar reuniones con ScreenMind?',
              a: 'Depende de tu país y de quién deba aceptar una grabación. La transcripción de reuniones viene desactivada; consulta las normas de tu caso, porque esta página no es asesoramiento legal.',
            },
            {
              q: '¿Puedo usarlo sin tarjeta gráfica?',
              a: 'El README recomienda una tarjeta gráfica con 4 GB de memoria y dice que la CPU también funciona. No se probó la velocidad en CPU.',
            },
            {
              q: '¿Cómo evito que se acumule historial antiguo?',
              a: 'La retención borra los datos con más de un número de días fijado; por defecto 7, y 0 lo conserva todo, según el README.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'ScreenMind es una forma joven, gratuita y con licencia MIT de mantener un historial de pantalla buscable con un modelo Gemma 4 local, con notas de voz, transcripción opcional de reuniones, agentes y servidor MCP. La pega es que sus propias notas describen fallos de seguridad locales antes de la 0.3.0, el proyecto tiene solo unos meses, lo lleva una persona y PromptQuorum no ha probado nada. Encaja con lectores técnicos que instalen la 0.3.0 o posterior, fijen una retención corta y apps bloqueadas y comprueben las leyes de grabación que les afecten; quien quiera instalador y una empresa detrás debería mirar las alternativas.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio de ScreenMind](https://screenmind.space/) — páginas de funciones, instalación y privacidad, leídas el 25 de diciembre de 2026',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README, licencia y commits, leídos el 25 de diciembre de 2026',
            '[Versión v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — correcciones de seguridad, publicada el 10 de diciembre de 2026',
            '[ScreenMind en PyPI](https://pypi.org/project/screenmind/) — paquete, versión 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Screenpipe](/es/power-local-llm/screenpipe-review) — grabador de pantalla y audio con línea de tiempo y servidor MCP.',
            '[Perfect Memory](/es/power-local-llm/perfect-memory-review) — app de memoria de pantalla y reuniones con IA local opcional.',
            '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
      title: 'ScreenMind Review : pourquoi la version 0.3.0 compte',
      seoTitle: 'ScreenMind Review : pourquoi la version 0.3.0 compte',
      intro: 'ScreenMind est une application Python gratuite sous licence MIT, créée par un développeur individuel, qui prend des captures de votre ordinateur, les lit avec un modèle Gemma 4 local et vous laisse chercher et discuter à partir de cet historique. Cet avis s’appuie sur le [site officiel](https://screenmind.space/), le [dépôt GitHub](https://github.com/ayushh0110/ScreenMind) et ses [notes de version](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0), lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé ScreenMind.',
      metaDescription: 'Avis ScreenMind : appli open source qui enregistre votre écran et le fouille avec un modèle Gemma 4 local. Les anciennes versions avaient des failles.',
      twitterDescription: 'Avis ScreenMind : une appli locale d’historique d’écran dont l’auteur a révélé et corrigé des failles de sécurité dans la version 0.3.0. À vérifier avant installation.',
      audience: 'Lecteurs qui veulent un historique consultable de leur écran sur leur propre ordinateur et doivent savoir quelle version, quels réglages de confidentialité et quels points juridiques vérifier d’abord.',
      readTime: '6 min de lecture',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'avis ScreenMind',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind est une appli open source gratuite qui enregistre votre écran à intervalles et laisse un modèle Gemma 4 tournant sur votre ordinateur chercher et résumer l’historique.** **Selon son auteur, les versions antérieures à la 0.3.0 avaient des failles de sécurité locales ; utilisez donc la 0.3.0 ou une version plus récente.**',
      quickAnswerTop: {
        fr: {
          question: 'ScreenMind est-il sûr à utiliser ?',
          answer: 'Les notes de la version 0.3.0 de l’auteur décrivent des failles corrigées dans le tableau de bord local, la configuration du code PIN et l’accès aux fichiers des agents ; il faut donc mettre à jour les anciennes versions. PromptQuorum n’a pas audité le code.',
          bullets: [
            'Nécessite Python 3.10 ou plus ; d’après le README, une carte graphique avec 4 Go de mémoire est recommandée.',
            'Fonctionne sous Windows, macOS et Linux ; d’après le README, les raccourcis globaux ne sont pas pris en charge sous macOS.',
            'L’historique peut contenir des mots de passe et des messages privés ; réglez d’abord la rétention et les applis bloquées.',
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
          label: 'Avant d’installer ScreenMind',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce que ScreenMind ?',
          anchor: 'what-is-screenmind',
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
          label: 'Pour qui',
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
              text: 'ScreenMind est un programme Python qui tient un historique consultable de votre écran, décrit par une IA qui tourne sur votre propre machine.',
            },
            {
              type: 'plain-terms',
              text: 'Vous l’installez avec pip, il télécharge un modèle Gemma 4, et vous posez des questions sur votre activité passée dans un tableau de bord web local.',
            },
          ],
          items: [
            'Version : la 0.3.0 a été publiée le 10 décembre 2026 et le dernier commit lu date du 23 décembre 2026 ; l’avertissement de projet inactif ne s’applique donc pas.',
            'Licence : MIT, d’après le dépôt.',
            'Corrigé dans la 0.3.0 : tableau de bord local ouvert aux pages web, code PIN remplaçable et accès des agents à des fichiers hors de leur dossier, selon l’auteur.',
            'Extras : notes vocales, transcription de réunions (désactivée par défaut), agents et serveur MCP.',
            'Auteur : une personne ; les pages lues n’indiquent ni société ni pays, donc aucun drapeau de siège n’est affiché.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'D’après le site officiel, le dépôt et ses notes de version, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé ScreenMind ; la précision et la vitesse ne sont donc pas jugées ici.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer ScreenMind',
          content: '**Cinq points à régler avant l’installation : la version, le contenu de l’historique, les lois sur l’enregistrement, le matériel et la destination des données.**',
          items: [
            'Version : les [notes de la 0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) indiquent qu’avant cette version, toute page web visitée pouvait modifier les réglages du tableau de bord via votre navigateur et, par une ruse DNS, lire des données ; qu’un code PIN pouvait être remplacé sans connexion ; et que les routes des agents pouvaient toucher des fichiers hors de leur dossier. Installez la 0.3.0 ou plus récente.',
            'Historique : ScreenMind enregistre des captures et le texte qui en est lu ; il peut donc contenir mots de passe, pages bancaires et conversations privées. La rétention est de 7 jours par défaut et, d’après le README, le chiffrement au repos est désactivé par défaut ; l’auteur mentionne aussi des applis bloquées, un mode incognito et un filtre de numéros de carte et de clés.',
            'Enregistrement : les notes vocales et la transcription de réunions enregistrent du son. Savoir si vous pouvez enregistrer un appel ou l’écran d’un collègue dépend de votre pays et de qui doit consentir ; vérifiez-le d’abord, car PromptQuorum ne donne pas de conseil juridique.',
            'Matériel : le README recommande une carte graphique avec 4 Go de mémoire et dit que le processeur fonctionne aussi ; le téléchargement des paquets d’IA est d’environ 2,5 Go et le modèle demande environ 2 Go (README) ou environ 5 Go (page d’installation) d’espace disque.',
            'Réseau : d’après le README, le réseau sert uniquement à télécharger llama-server et les modèles et pour les intégrations que vous activez.',
            'Alternatives : [Screenpipe](/fr/power-local-llm/screenpipe-review) et [Perfect Memory](/fr/power-local-llm/perfect-memory-review) font des choses proches avec un installeur.',
          ],
          note: 'Chaque point est une déclaration du projet lui-même ; aucun n’a été vérifié sur une copie en fonctionnement.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'Qu’est-ce que ScreenMind ?',
          content: [
            '**ScreenMind est un programme qui tourne en arrière-plan, enregistre des captures quand l’écran change et fait décrire celles-ci par une IA pour que vous puissiez les rechercher plus tard.** Ses pages décrivent une étape d’OCR et un modèle de vision Gemma 4, une recherche qui combine sens et mots-clés et un chat qui se souvient des questions précédentes. On l’utilise dans un tableau de bord à 127.0.0.1:7777 depuis le navigateur.',
            'Il propose aussi des notes vocales avec un raccourci, une transcription facultative des réunions Zoom, Teams, Webex, Slack, Discord et Google Meet, des agents écrits en Markdown ou en Python, des intégrations comme Obsidian et Notion et un serveur MCP qui permet à un client IA d’interroger l’historique. L’IA passe par le llama-server de llama.cpp sur votre machine, et vous pouvez en indiquer un que vous faites déjà tourner.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Installez-le avec pip, lancez-le avec la commande screenmind et ouvrez le tableau de bord local dans le navigateur.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Installation',
              'Détails': '`pip install screenmind` avec Python 3.10 ou plus ; au premier lancement, il propose d’installer environ 2,5 Go de paquets d’IA',
            },
            {
              Option: 'Lancement',
              'Détails': '`screenmind`, puis ouvrir `http://127.0.0.1:7777` ; le Model Hub télécharge des variantes de Gemma 4',
            },
            {
              Option: 'Prix',
              'Détails': 'Gratuit, d’après le dépôt et le site',
            },
            {
              Option: 'Site web',
              'Détails': '[screenmind.space](https://screenmind.space/)',
            },
            {
              Option: 'Confidentialité',
              'Détails': '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              Option: 'Code source',
              'Détails': '[GitHub : ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind), MIT',
            },
          ],
          note: 'La dernière version lue était la v0.3.0, publiée le 10 décembre 2026 ; le dernier commit lu date du 23 décembre 2026.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions et modèles locaux',
          content: [
            'La liste vient du site, du README et des notes de version ; rien n’a été testé.',
          ],
          items: [
            '**Capture intelligente.** Des captures sont prises quand l’écran change, avec des empreintes d’image pour ignorer les quasi-doublons, puis lues par OCR et un modèle Gemma 4.',
            '**Recherche et chat.** Recherche hybride par sens et mots-clés, et chat avec mémoire dans le tableau de bord.',
            '**Voix et réunions.** Un raccourci pour les notes vocales et une transcription de réunion par tranches de 15 secondes avec résumé des sujets, décisions et actions ; l’enregistrement des réunions est désactivé par défaut.',
            '**Agents et MCP.** Agents en Markdown ou Python et serveur MCP avec des outils comme search_screen et get_daily_summary pour des clients tels que Claude Desktop ou Cursor.',
            '**Contrôles de confidentialité.** Applis bloquées, mode incognito, verrou par PIN, chiffrement au repos facultatif et filtre de numéros de carte, de sécurité sociale et de clés d’API, selon l’auteur.',
            '**Modèles.** Fichiers GGUF Gemma 4 E2B, E4B et 12B depuis le Model Hub, ou votre propre llama-server.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            'Les personnes qui veulent un historique d’écran gratuit et open source sur leur propre machine et qui connaissent Python et pip.',
            'Les développeurs qui veulent interroger leur historique d’écran depuis un client IA via MCP.',
            'Les lecteurs qui passeront à la 0.3.0 ou plus récente et régleront rétention et applis bloquées avant usage.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            'Si les correctifs de la 0.3.0 ferment toutes les failles ; PromptQuorum n’a ni audité le code ni testé l’appli.',
            'Précision et vitesse de la vision Gemma 4, de la recherche et de la transcription sur votre matériel.',
            'Les chiffres de l’auteur (plus de 6 500 téléchargements, zéro télémétrie) sont ses propres affirmations.',
            'Transcription de réunions : des tickets ouverts récents du dépôt la concernent.',
            'Qui est le développeur au-delà d’un nom dans la licence ; les pages lues n’indiquent ni société, ni adresse, ni pays.',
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
              Application: '[Screenpipe](/fr/power-local-llm/screenpipe-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Offre gratuite et payantes ; code consultable',
              'Différence principale': 'Enregistreur d’écran et d’audio avec chronologie, API locale et serveur MCP, avec installeur',
            },
            {
              Application: '[Perfect Memory](/fr/power-local-llm/perfect-memory-review)',
              Plateformes: 'Mac, Windows',
              'Prix / licence': 'Offre gratuite, Pro payant ; code fermé',
              'Différence principale': 'Appli de mémoire d’écran et de réunions pouvant utiliser Ollama, LM Studio ou Jan pour des réponses locales',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Quelle version de ScreenMind utiliser ?',
              a: 'La 0.3.0 ou plus récente. D’après les notes de l’auteur, la 0.3.0 a corrigé un tableau de bord accessible aux pages web, un code PIN remplaçable sans connexion et l’accès des agents à des fichiers hors de leur dossier.',
            },
            {
              q: 'ScreenMind envoie-t-il mon écran dans le cloud ?',
              a: 'Le README dit qu’il n’y a pas de télémétrie et que le réseau sert uniquement à télécharger llama-server et les modèles et pour les intégrations que vous activez. PromptQuorum n’a pas vérifié le trafic.',
            },
            {
              q: 'Est-il légal d’enregistrer des réunions avec ScreenMind ?',
              a: 'Cela dépend de votre pays et de qui doit consentir à un enregistrement. La transcription de réunions est désactivée par défaut ; vérifiez les règles de votre cas, car cette page n’est pas un conseil juridique.',
            },
            {
              q: 'Peut-on l’utiliser sans carte graphique ?',
              a: 'Le README recommande une carte graphique avec 4 Go de mémoire et dit que le processeur fonctionne aussi. La vitesse sur processeur n’a pas été testée.',
            },
            {
              q: 'Comment éviter l’accumulation d’un vieil historique ?',
              a: 'La rétention supprime les données plus anciennes qu’un nombre de jours fixé ; 7 par défaut, et 0 garde tout, d’après le README.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'ScreenMind est un moyen jeune, gratuit et sous licence MIT de tenir un historique d’écran consultable avec un modèle Gemma 4 local, avec notes vocales, transcription facultative des réunions, agents et serveur MCP. Le revers : ses propres notes de version décrivent des failles de sécurité locales avant la 0.3.0, le projet n’a que quelques mois, il est mené par une personne et PromptQuorum n’a rien testé. Il convient aux lecteurs techniques qui installent la 0.3.0 ou plus récente, fixent une rétention courte et des applis bloquées et vérifient les lois d’enregistrement qui les concernent ; qui veut un installeur et une société derrière le produit devrait regarder les alternatives.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site ScreenMind](https://screenmind.space/) — pages fonctions, installation et confidentialité, lues le 25 décembre 2026',
            '[GitHub : ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README, licence et commits, lus le 25 décembre 2026',
            '[Version v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — correctifs de sécurité, publiée le 10 décembre 2026',
            '[ScreenMind sur PyPI](https://pypi.org/project/screenmind/) — paquet, version 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[Screenpipe](/fr/power-local-llm/screenpipe-review) — enregistreur d’écran et d’audio avec chronologie et serveur MCP.',
            '[Perfect Memory](/fr/power-local-llm/perfect-memory-review) — appli de mémoire d’écran et de réunions avec IA locale facultative.',
            '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
      title: 'ScreenMind レビュー: 0.3.0以降が必要な理由',
      seoTitle: 'ScreenMind レビュー: 0.3.0以降が必要な理由',
      intro: 'ScreenMindは、個人開発者によるMITライセンスの無料Pythonアプリで、パソコンの画面をキャプチャし、ローカルのGemma 4モデルで読み取って、その履歴を検索・チャットできるようにします。このレビューは、2026年12月25日に確認した[公式サイト](https://screenmind.space/)、[GitHubリポジトリ](https://github.com/ayushh0110/ScreenMind)、[リリースノート](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0)に基づいています。PromptQuorumはScreenMindをインストールもテストもしていません。',
      metaDescription: 'ScreenMindレビュー: 画面を記録しローカルのGemma 4モデルで検索するオープンソースアプリ。旧バージョンにはローカルのセキュリティ上の問題がありました。',
      twitterDescription: 'ScreenMindレビュー: 開発者がバージョン0.3.0でローカルのセキュリティ上の問題を公表し修正した画面履歴アプリ。インストール前の確認点。',
      audience: '自分のパソコン上で検索できる画面の記録を求め、最初にどのバージョン、プライバシー設定、法的な点を確認すべきか知りたい読者向けです。',
      readTime: '6分で読める',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ScreenMind レビュー',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMindは、画面を一定間隔で記録し、お使いのパソコン上で動くGemma 4モデルが履歴を検索・要約する無料のオープンソースアプリです。** **開発者によると、0.3.0より前のバージョンにはローカルのセキュリティ上の問題があったため、0.3.0以降を使ってください。**',
      quickAnswerTop: {
        ja: {
          question: 'ScreenMindは安全に動かせますか?',
          answer: '開発者のバージョン0.3.0のリリースノートには、ローカルのダッシュボード、PIN設定、エージェントのファイルアクセスの問題を修正したと記載されています。古いバージョンは更新してください。PromptQuorumはコードを監査していません。',
          bullets: [
            'Python 3.10以降が必要です。READMEでは4 GBのメモリを持つグラフィックカードが推奨されています。',
            'Windows、macOS、Linuxで動作します。READMEによれば、macOSではグローバルホットキーに対応していません。',
            '画面の履歴にはパスワードや私的なメッセージが含まれ得るため、まず保存期間とブロックするアプリを設定してください。',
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
          label: 'ScreenMindをインストールする前に',
          anchor: 'before-you-install',
        },
        {
          label: 'ScreenMindとは?',
          anchor: 'what-is-screenmind',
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
          label: '向いている人',
          anchor: 'who-should-use',
        },
        {
          label: '確認できなかったこと',
          anchor: 'who-should-not-use',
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
              text: 'ScreenMindは、画面に映ったものをAIが説明した検索可能な履歴として残すPythonプログラムで、AIはお使いのマシン上で動きます。',
            },
            {
              type: 'plain-terms',
              text: 'pipでインストールするとGemma 4モデルをダウンロードし、ローカルのWebダッシュボードで過去の画面操作について質問できます。',
            },
          ],
          items: [
            'リリース: バージョン0.3.0は2026年12月10日に公開され、確認した最新のコミットは2026年12月23日付のため、更新停止の警告は表示しません。',
            'ライセンス: リポジトリによればMITです。',
            '0.3.0で修正: Webページから到達できるローカルダッシュボード、置き換え可能なPIN、フォルダ外へのエージェントのファイルアクセス(開発者による)。',
            '追加機能: ボイスメモ、会議の文字起こし(初期状態ではオフ)、エージェント、MCPサーバー。',
            '開発者: 個人です。確認したページには会社名も国も記載がないため、所在国の旗は表示しません。',
          ],
          callouts: [
            {
              type: 'note',
              text: '2026年12月25日に確認した公式サイト、リポジトリ、リリースノートに基づいています。PromptQuorumはScreenMindをインストールもテストもしていないため、精度と速度は評価していません。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'ScreenMindをインストールする前に',
          content: '**インストール前に決めておく5点は、バージョン、履歴に含まれるもの、録音に関する法律、ハードウェア、データの行き先です。**',
          items: [
            'バージョン: [0.3.0のリリースノート](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0)によると、このバージョンより前は、訪問した任意のWebページがブラウザ経由でダッシュボードの設定を変更でき、DNSの手口でデータを読み取れたこと、ログインなしでPINを置き換えられたこと、エージェントのルートがエージェント用フォルダ外のファイルに触れられたことが記されています。0.3.0以降をインストールしてください。',
            '履歴: ScreenMindはスクリーンショットとそこから読み取ったテキストを保存するため、パスワード、銀行のページ、私的なチャットが含まれ得ます。保存期間の初期値は7日で、READMEでは保存データの暗号化は初期状態でオフです。開発者はブロックするアプリ、シークレットモード、カード番号やキーのフィルターも挙げています。',
            '録音: ボイスメモと会議の文字起こしは音声を録音します。通話や同僚の画面を録音してよいかは、国と、誰の同意が必要かによって異なります。PromptQuorumは法的助言をしないため、最初に確認してください。',
            'ハードウェア: READMEは4 GBのメモリを持つグラフィックカードを推奨し、CPUでも動くとしています。AIパッケージのダウンロードは約2.5 GBで、モデルにはREADMEで約2 GB、インストールページで約5 GBのディスク容量が必要とされています。',
            'ネットワーク: READMEによれば、ネットワークはllama-serverとモデルのダウンロード、およびオンにした連携にのみ使われます。',
            '代替: [Screenpipe](/ja/power-local-llm/screenpipe-review)と[Perfect Memory](/ja/power-local-llm/perfect-memory-review)は、インストーラー付きで同様の用途に使えます。',
          ],
          note: '各項目はプロジェクト自身の説明であり、動作中のコピーでは確認していません。',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'ScreenMindとは?',
          content: [
            '**ScreenMindはバックグラウンドで動き、画面が変わるとスクリーンショットを保存し、AIに内容を説明させて後から検索できるようにするプログラムです。** サイトでは、OCRとGemma 4の画像モデル、意味とキーワードを組み合わせた検索、以前の質問を覚えるチャットが説明されています。操作はブラウザで127.0.0.1:7777のダッシュボードを開いて行います。',
            'ほかに、ホットキーによるボイスメモ、Zoom、Teams、Webex、Slack、Discord、Google Meetの会議を対象とした任意の文字起こし、MarkdownやPythonで書くエージェント、ObsidianやNotionなどとの連携、AIクライアントが履歴を照会できるMCPサーバーがあります。AIはお使いのマシン上のllama.cppのllama-server経由で動き、すでに動かしているものを指定することもできます。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**pipでインストールし、screenmindコマンドで起動して、ローカルのダッシュボードをブラウザで開きます。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': 'インストール',
              '内容': 'Python 3.10以降で`pip install screenmind`。初回起動時に約2.5 GBのAIパッケージのインストールを案内されます',
            },
            {
              '項目': '起動',
              '内容': '`screenmind`を実行し、`http://127.0.0.1:7777`を開きます。Model HubからGemma 4の各種モデルをダウンロードできます',
            },
            {
              '項目': '価格',
              '内容': 'リポジトリとサイトによれば無料です',
            },
            {
              '項目': '公式サイト',
              '内容': '[screenmind.space](https://screenmind.space/)',
            },
            {
              '項目': 'プライバシー',
              '内容': '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              '項目': 'ソースコード',
              '内容': '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind)、MIT',
            },
          ],
          note: '確認した最新リリースは2026年12月10日公開のv0.3.0で、確認した最新コミットは2026年12月23日付です。',
        },
        features: {
          id: 'key-features',
          title: '機能とローカルモデル',
          content: [
            '以下の一覧はサイト、README、リリースノートに基づくもので、いずれもテストしていません。',
          ],
          items: [
            '**スマートキャプチャ。** 画面が変わるとスクリーンショットを撮り、画像のフィンガープリントでほぼ同一のものを除外し、OCRとGemma 4モデルで読み取ります。',
            '**検索とチャット。** 意味とキーワードを組み合わせたハイブリッド検索と、記憶を持つチャットをダッシュボードで使えます。',
            '**音声と会議。** ボイスメモ用ホットキーと、15秒ごとの会議の文字起こしに加え、話題・決定事項・アクション項目の要約があります。会議の録音は初期状態でオフです。',
            '**エージェントとMCP。** MarkdownまたはPythonのエージェントと、search_screenやget_daily_summaryなどのツールを持つMCPサーバーがあり、Claude DesktopやCursorなどから使えます。',
            '**プライバシー管理。** ブロックするアプリ、シークレットモード、PINロック、任意の保存データ暗号化、カード番号・社会保障番号・APIキーのフィルター(開発者による)。',
            '**モデル。** Model HubのGemma 4 E2B、E4B、12BのGGUFファイル、または自分のllama-serverを使えます。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            '自分のマシン上で無料・オープンソースの画面履歴を使いたく、Pythonとpipに慣れている人。',
            'MCP経由でAIクライアントから画面履歴を照会したい開発者。',
            '0.3.0以降に更新し、使用前に保存期間とブロックするアプリを設定する読者。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            '0.3.0の修正がすべての問題を解消しているかどうか。PromptQuorumはコードの監査もアプリのテストもしていません。',
            'お使いのハードウェアでのGemma 4の画像解析、検索、文字起こしの精度と速度。',
            '開発者が述べる6,500回超のダウンロードとテレメトリーなしは、開発者自身の主張です。',
            '会議の文字起こし: リポジトリの最近のオープンなissueがこれに関するものです。',
            'ライセンスに記された名前以外の開発者の素性。確認したページには会社名、住所、国の記載がありません。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '競合と代替ツール',
          columns: [
            'アプリ',
            '対応環境',
            '価格 / ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': '[Screenpipe](/ja/power-local-llm/screenpipe-review)',
              '対応環境': 'Mac、Windows、Linux',
              '価格 / ライセンス': '無料プランと有料プラン、ソース公開',
              '主な違い': 'タイムライン、ローカルAPI、MCPサーバーを備えた画面・音声レコーダー(インストーラー付き)',
            },
            {
              'アプリ': '[Perfect Memory](/ja/power-local-llm/perfect-memory-review)',
              '対応環境': 'Mac、Windows',
              '価格 / ライセンス': '無料プランと有料Pro、クローズドソース',
              '主な違い': 'ローカルでの回答にOllama、LM Studio、Janを使える画面・会議の記憶アプリ',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'どのバージョンのScreenMindを使うべきですか?',
              a: '0.3.0以降です。開発者のリリースノートによれば、0.3.0ではWebページから到達できたダッシュボード、ログインなしで置き換えられたPIN、フォルダ外へのエージェントのファイルアクセスが修正されました。',
            },
            {
              q: 'ScreenMindは画面をクラウドに送りますか?',
              a: 'READMEには、テレメトリーはなく、ネットワークはllama-serverとモデルのダウンロードおよびオンにした連携にのみ使うと記載されています。PromptQuorumは通信を確認していません。',
            },
            {
              q: 'ScreenMindで会議を録音するのは合法ですか?',
              a: 'お住まいの国と、録音に誰の同意が必要かによって異なります。会議の文字起こしは初期状態でオフです。このページは法的助言ではないため、ご自身の場合のルールを確認してください。',
            },
            {
              q: 'グラフィックカードなしで使えますか?',
              a: 'READMEは4 GBのメモリを持つグラフィックカードを推奨し、CPUでも動くとしています。CPUでの速度はテストしていません。',
            },
            {
              q: '古い履歴が溜まるのを防ぐには?',
              a: '保存期間の設定で、指定した日数より古いデータが削除されます。READMEによれば初期値は7日で、0にするとすべて保持します。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'ScreenMindは、ローカルのGemma 4モデルで検索できる画面履歴を残す、新しい無料のMITライセンスの方法で、ボイスメモ、任意の会議文字起こし、エージェント、MCPサーバーを備えます。注意点は、自身のリリースノートが0.3.0より前のローカルなセキュリティ上の問題を記していること、プロジェクトがまだ数か月であること、個人が運営していること、PromptQuorumが何もテストしていないことです。0.3.0以降をインストールし、短い保存期間とブロックするアプリを設定し、該当する録音の法律を確認できる技術者向けです。インストーラーと会社の後ろ盾を求める人は代替を検討してください。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[ScreenMindサイト](https://screenmind.space/) — 機能、インストール、プライバシーのページ(2026年12月25日確認)',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README、ライセンス、コミット(2026年12月25日確認)',
            '[リリースv0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — セキュリティ修正(2026年12月10日公開)',
            '[PyPIのScreenMind](https://pypi.org/project/screenmind/) — パッケージ、バージョン0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Screenpipe](/ja/power-local-llm/screenpipe-review) — タイムラインとMCPサーバーを備えた画面・音声レコーダー。',
            '[Perfect Memory](/ja/power-local-llm/perfect-memory-review) — ローカルAIを任意で使える画面・会議の記憶アプリ。',
            '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
      title: 'ScreenMind Review: por que a versão 0.3.0 ou mais importa',
      seoTitle: 'ScreenMind Review: por que a versão 0.3.0 ou mais importa',
      intro: 'O ScreenMind é um app gratuito em Python com licença MIT, feito por um desenvolvedor individual, que tira capturas do seu computador, lê essas imagens com um modelo Gemma 4 local e permite buscar e conversar sobre esse histórico. Esta análise se baseia no [site oficial](https://screenmind.space/), no [repositório do GitHub](https://github.com/ayushh0110/ScreenMind) e nas [notas de versão](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o ScreenMind.',
      metaDescription: 'Análise do ScreenMind: app de código aberto que grava sua tela e a consulta com um modelo Gemma 4 local. Versões antigas tinham falhas de segurança locais.',
      twitterDescription: 'Análise do ScreenMind: app local de histórico de tela cujo autor revelou e corrigiu falhas de segurança na versão 0.3.0. O que verificar antes de instalar.',
      audience: 'Leitores que querem um registro pesquisável da tela no próprio computador e precisam saber qual versão, quais ajustes de privacidade e quais pontos legais conferir primeiro.',
      readTime: '6 min de leitura',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'análise do ScreenMind',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**O ScreenMind é um app gratuito de código aberto que registra sua tela em intervalos e deixa um modelo Gemma 4 rodando no seu computador pesquisar e resumir o histórico.** **Segundo o autor, versões anteriores à 0.3.0 tinham falhas de segurança locais; use a 0.3.0 ou mais recente.**',
      quickAnswerTop: {
        pt: {
          question: 'É seguro rodar o ScreenMind?',
          answer: 'As notas da versão 0.3.0 do autor descrevem falhas corrigidas no painel local, na configuração do PIN e no acesso a arquivos pelos agentes; por isso versões antigas devem ser atualizadas. A PromptQuorum não auditou o código.',
          bullets: [
            'Exige Python 3.10 ou mais recente; o README recomenda uma placa de vídeo com 4 GB de memória.',
            'Roda no Windows, macOS e Linux; segundo o README, atalhos globais não são compatíveis no macOS.',
            'O histórico pode conter senhas e mensagens privadas; defina antes a retenção e os apps bloqueados.',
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
          label: 'Antes de instalar o ScreenMind',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o ScreenMind?',
          anchor: 'what-is-screenmind',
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
              text: 'O ScreenMind é um programa em Python que mantém um histórico pesquisável da sua tela, descrito por uma IA que roda na sua própria máquina.',
            },
            {
              type: 'plain-terms',
              text: 'Você instala com pip, ele baixa um modelo Gemma 4 e você faz perguntas sobre sua atividade passada em um painel web local.',
            },
          ],
          items: [
            'Versão: a 0.3.0 foi publicada em 10 de dezembro de 2026 e o último commit lido é de 23 de dezembro de 2026, então o aviso de projeto parado não se aplica.',
            'Licença: MIT, segundo o repositório.',
            'Corrigido na 0.3.0: painel local acessível a páginas web, PIN substituível e acesso dos agentes a arquivos fora da própria pasta, segundo o autor.',
            'Extras: notas de voz, transcrição de reuniões (desligada por padrão), agentes e um servidor MCP.',
            'Autor: uma pessoa; as páginas lidas não citam empresa nem país, por isso nenhuma bandeira de sede é exibida.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Com base no site oficial, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o ScreenMind, então precisão e velocidade não são avaliadas aqui.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o ScreenMind',
          content: '**Cinco pontos para resolver antes de instalar: a versão, o que o histórico vai conter, as leis sobre gravação, o hardware e para onde vão os dados.**',
          items: [
            'Versão: as [notas da 0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) dizem que, antes dessa versão, qualquer página web visitada podia alterar as configurações do painel pelo seu navegador e, com um truque de DNS, ler dados; que um PIN podia ser substituído sem login; e que as rotas dos agentes podiam tocar arquivos fora da pasta dos agentes. Instale a 0.3.0 ou mais recente.',
            'Histórico: o ScreenMind guarda capturas de tela e o texto lido delas, então pode conter senhas, páginas de banco e conversas privadas. A retenção padrão é de 7 dias e, segundo o README, a criptografia em repouso vem desligada; o autor também cita apps bloqueados, modo anônimo e um filtro de números de cartão e chaves.',
            'Gravação: notas de voz e transcrição de reuniões gravam áudio. Se você pode gravar uma chamada ou a tela de um colega depende do seu país e de quem precisa concordar; confira isso primeiro, pois a PromptQuorum não dá aconselhamento jurídico.',
            'Hardware: o README recomenda uma placa de vídeo com 4 GB de memória e diz que a CPU também funciona; o download dos pacotes de IA é de cerca de 2,5 GB e o modelo precisa de cerca de 2 GB (README) ou cerca de 5 GB (página de instalação) de disco.',
            'Rede: segundo o README, a rede é usada só para baixar o llama-server e modelos e para integrações que você ativar.',
            'Alternativas: [Screenpipe](/pt/power-local-llm/screenpipe-review) e [Perfect Memory](/pt/power-local-llm/perfect-memory-review) fazem algo parecido com instalador.',
          ],
          note: 'Cada ponto é uma afirmação do próprio projeto; nenhum foi verificado em uma cópia em execução.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'O que é o ScreenMind?',
          content: [
            '**O ScreenMind é um programa que roda em segundo plano, salva capturas quando a tela muda e faz uma IA descrevê-las para que você as pesquise depois.** Suas páginas descrevem uma etapa de OCR mais um modelo de visão Gemma 4, uma busca que combina significado e palavras-chave e um chat que lembra perguntas anteriores. Ele é usado em um painel em 127.0.0.1:7777 no navegador.',
            'Também oferece notas de voz por atalho, transcrição opcional de reuniões do Zoom, Teams, Webex, Slack, Discord e Google Meet, agentes escritos em Markdown ou Python, integrações como Obsidian e Notion e um servidor MCP para que um cliente de IA consulte o histórico. A IA roda pelo llama-server do llama.cpp no seu computador, e você pode apontar para um que já use.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**Instale com pip, inicie com o comando screenmind e abra o painel local no navegador.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Instalação',
              Detalhes: '`pip install screenmind` com Python 3.10 ou mais recente; na primeira execução oferece instalar cerca de 2,5 GB de pacotes de IA',
            },
            {
              'Opção': 'Execução',
              Detalhes: '`screenmind` e abra `http://127.0.0.1:7777`; o Model Hub baixa variantes do Gemma 4',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Gratuito, segundo o repositório e o site',
            },
            {
              'Opção': 'Site',
              Detalhes: '[screenmind.space](https://screenmind.space/)',
            },
            {
              'Opção': 'Privacidade',
              Detalhes: '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind), MIT',
            },
          ],
          note: 'A última versão lida foi a v0.3.0, publicada em 10 de dezembro de 2026; o último commit lido é de 23 de dezembro de 2026.',
        },
        features: {
          id: 'key-features',
          title: 'Recursos e modelos locais',
          content: [
            'A lista vem do site, do README e das notas de versão; nada disso foi testado.',
          ],
          items: [
            '**Captura inteligente.** Capturas são feitas quando a tela muda, com impressões digitais de imagem para descartar quase duplicatas, e depois lidas com OCR e um modelo Gemma 4.',
            '**Busca e chat.** Busca híbrida por significado e palavras-chave e um chat com memória no painel.',
            '**Voz e reuniões.** Um atalho para notas de voz e transcrição de reuniões em trechos de 15 segundos com resumo de temas, decisões e tarefas; a gravação de reuniões vem desligada.',
            '**Agentes e MCP.** Agentes em Markdown ou Python e um servidor MCP com ferramentas como search_screen e get_daily_summary para clientes como Claude Desktop ou Cursor.',
            '**Controles de privacidade.** Apps bloqueados, modo anônimo, bloqueio por PIN, criptografia em repouso opcional e um filtro de números de cartão, de seguro social e de chaves de API, segundo o autor.',
            '**Modelos.** Arquivos GGUF do Gemma 4 E2B, E4B e 12B pelo Model Hub, ou o seu próprio llama-server.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            'Pessoas que querem um histórico de tela gratuito e de código aberto na própria máquina e que se sentem à vontade com Python e pip.',
            'Desenvolvedores que querem consultar o histórico de tela por um cliente de IA via MCP.',
            'Leitores que atualizarão para a 0.3.0 ou mais recente e definirão retenção e apps bloqueados antes do uso.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            'Se as correções da 0.3.0 fecham todas as falhas; a PromptQuorum não auditou o código nem testou o app.',
            'Precisão e velocidade da visão do Gemma 4, da busca e da transcrição no seu hardware.',
            'Os números do autor, mais de 6.500 downloads e zero telemetria, são afirmações dele.',
            'Transcrição de reuniões: issues abertas recentes do repositório tratam dela.',
            'Quem é o desenvolvedor além de um nome na licença; as páginas lidas não citam empresa, endereço nem país.',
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
              App: '[Screenpipe](/pt/power-local-llm/screenpipe-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Plano gratuito e planos pagos; código disponível',
              'Principal diferença': 'Gravador de tela e áudio com linha do tempo, API local e servidor MCP, com instalador',
            },
            {
              App: '[Perfect Memory](/pt/power-local-llm/perfect-memory-review)',
              Plataformas: 'Mac, Windows',
              'Preço / licença': 'Plano gratuito, Pro pago; código fechado',
              'Principal diferença': 'App de memória de tela e reuniões que pode usar Ollama, LM Studio ou Jan para respostas locais',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Qual versão do ScreenMind devo usar?',
              a: 'A 0.3.0 ou mais recente. Segundo as notas do autor, a 0.3.0 corrigiu um painel que páginas web conseguiam alcançar, um PIN substituível sem login e o acesso dos agentes a arquivos fora da própria pasta.',
            },
            {
              q: 'O ScreenMind envia minha tela para a nuvem?',
              a: 'O README diz que não há telemetria e que a rede é usada só para baixar o llama-server e modelos e para integrações que você ativar. A PromptQuorum não verificou o tráfego.',
            },
            {
              q: 'É legal gravar reuniões com o ScreenMind?',
              a: 'Depende do seu país e de quem precisa concordar com uma gravação. A transcrição de reuniões vem desligada; confira as regras do seu caso, pois esta página não é aconselhamento jurídico.',
            },
            {
              q: 'Posso usar sem placa de vídeo?',
              a: 'O README recomenda uma placa de vídeo com 4 GB de memória e diz que a CPU também funciona. A velocidade em CPU não foi testada.',
            },
            {
              q: 'Como evito acumular histórico antigo?',
              a: 'A retenção apaga dados mais antigos que um número de dias definido; o padrão é 7 e 0 mantém tudo, segundo o README.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O ScreenMind é um jeito novo, gratuito e com licença MIT de manter um histórico de tela pesquisável com um modelo Gemma 4 local, com notas de voz, transcrição opcional de reuniões, agentes e servidor MCP. O problema é que as próprias notas de versão descrevem falhas de segurança locais antes da 0.3.0, o projeto tem poucos meses, é mantido por uma pessoa e a PromptQuorum não testou nada. Serve a leitores técnicos que instalem a 0.3.0 ou mais recente, definam retenção curta e apps bloqueados e verifiquem as leis de gravação que se aplicam a eles; quem quer instalador e uma empresa por trás deve olhar as alternativas.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do ScreenMind](https://screenmind.space/) — páginas de recursos, instalação e privacidade, lidas em 25 de dezembro de 2026',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README, licença e commits, lidos em 25 de dezembro de 2026',
            '[Versão v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — correções de segurança, publicada em 10 de dezembro de 2026',
            '[ScreenMind no PyPI](https://pypi.org/project/screenmind/) — pacote, versão 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[Screenpipe](/pt/power-local-llm/screenpipe-review) — gravador de tela e áudio com linha do tempo e servidor MCP.',
            '[Perfect Memory](/pt/power-local-llm/perfect-memory-review) — app de memória de tela e reuniões com IA local opcional.',
            '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
      title: 'مراجعة ScreenMind: لماذا يهم الإصدار 0.3.0 أو الأحدث',
      seoTitle: 'مراجعة ScreenMind: لماذا يهم الإصدار 0.3.0 أو الأحدث',
      intro: 'ScreenMind تطبيق Python مجاني بترخيص MIT من مطوّر فرد، يلتقط صورًا لشاشة حاسوبك ويقرؤها بنموذج Gemma 4 محلي ويتيح لك البحث والدردشة حول هذا السجل. تستند هذه المراجعة إلى [الموقع الرسمي](https://screenmind.space/) و[مستودع GitHub](https://github.com/ayushh0110/ScreenMind) و[ملاحظات الإصدار](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق ScreenMind ولم تختبره.',
      metaDescription: 'مراجعة ScreenMind: تطبيق مفتوح المصدر يسجّل شاشتك ويبحث فيها بنموذج Gemma 4 محلي. كانت في الإصدارات الأقدم ثغرات أمنية محلية.',
      twitterDescription: 'مراجعة ScreenMind: تطبيق محلي لسجل الشاشة كشف مطوّره ثغرات أمنية وأصلحها في الإصدار 0.3.0. ما يجب التحقق منه قبل التثبيت.',
      audience: 'قرّاء يريدون سجلًا قابلًا للبحث لشاشتهم على حاسوبهم ويحتاجون إلى معرفة الإصدار وإعدادات الخصوصية والنقاط القانونية التي ينبغي التحقق منها أولًا.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة ScreenMind',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind تطبيق مجاني مفتوح المصدر يسجّل شاشتك على فترات ويترك نموذج Gemma 4 الذي يعمل على حاسوبك يبحث في السجل ويلخّصه.** **بحسب مطوّره، كانت في الإصدارات قبل 0.3.0 ثغرات أمنية محلية، لذا استخدم 0.3.0 أو أحدث.**',
      quickAnswerTop: {
        ar: {
          question: 'هل تشغيل ScreenMind آمن؟',
          answer: 'تصف ملاحظات المطوّر للإصدار 0.3.0 ثغرات أُصلحت في اللوحة المحلية وإعداد رمز PIN ووصول الوكلاء إلى الملفات، ولذلك ينبغي تحديث الإصدارات الأقدم. لم تدقّق PromptQuorum الشيفرة.',
          bullets: [
            'يتطلب Python 3.10 أو أحدث؛ ويوصي README ببطاقة رسوميات بذاكرة 4 جيجابايت.',
            'يعمل على Windows وmacOS وLinux؛ وبحسب README لا تُدعم الاختصارات العامة على macOS.',
            'قد يحتوي سجل الشاشة على كلمات مرور ورسائل خاصة، فاضبط مدة الاحتفاظ والتطبيقات المحظورة أولًا.',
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
          label: 'قبل تثبيت ScreenMind',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو ScreenMind؟',
          anchor: 'what-is-screenmind',
        },
        {
          label: 'طريقة الحصول عليه',
          anchor: 'get-it',
        },
        {
          label: 'الميزات والنماذج المحلية',
          anchor: 'key-features',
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
          label: 'المنافسون والبدائل',
          anchor: 'vs-alternatives',
        },
        {
          label: 'الأسئلة الشائعة',
          anchor: 'faq',
        },
        {
          label: 'الحكم',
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
              text: 'ScreenMind برنامج Python يحتفظ بسجل قابل للبحث لما ظهر على شاشتك، يصفه ذكاء اصطناعي يعمل على جهازك.',
            },
            {
              type: 'plain-terms',
              text: 'تثبّته بأمر pip فينزّل نموذج Gemma 4، ثم تطرح أسئلة عن نشاطك السابق في لوحة ويب محلية.',
            },
          ],
          items: [
            'الإصدار: نُشر 0.3.0 في 10 ديسمبر 2026 وآخر التزام قُرئ يعود إلى 23 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: MIT بحسب المستودع.',
            'أُصلح في 0.3.0: لوحة محلية مفتوحة لصفحات الويب، ورمز PIN قابل للاستبدال، ووصول الوكلاء إلى ملفات خارج مجلدهم، بحسب المطوّر.',
            'إضافات: مذكرات صوتية، ونسخ الاجتماعات (معطّل افتراضيًا)، ووكلاء، وخادم MCP.',
            'المطوّر: فرد؛ لا تذكر الصفحات المقروءة شركة ولا بلدًا، لذا لا يُعرض علم للمقر.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'استنادًا إلى الموقع الرسمي والمستودع وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق ScreenMind ولم تختبره، لذا لا يُحكم هنا على الدقة أو السرعة.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت ScreenMind',
          content: '**خمسة أمور تحسمها قبل التثبيت: الإصدار، وما سيحتويه السجل، وقوانين التسجيل، والعتاد، ووجهة البيانات.**',
          items: [
            'الإصدار: تقول [ملاحظات 0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) إنه قبل هذا الإصدار كان بوسع أي صفحة ويب تزورها تغيير إعدادات اللوحة عبر متصفحك وقراءة البيانات بحيلة DNS، وإن رمز PIN كان يمكن استبداله دون تسجيل دخول، وإن مسارات الوكلاء كانت تستطيع لمس ملفات خارج مجلد الوكلاء. ثبّت 0.3.0 أو أحدث.',
            'السجل: يحفظ ScreenMind لقطات الشاشة والنص المقروء منها، فقد يحتوي على كلمات مرور وصفحات مصرفية ومحادثات خاصة. مدة الاحتفاظ الافتراضية 7 أيام، ويذكر README أن التشفير أثناء التخزين معطّل افتراضيًا؛ كما يذكر المطوّر تطبيقات محظورة ووضع التصفح الخفي ومرشحًا لأرقام البطاقات والمفاتيح.',
            'التسجيل: المذكرات الصوتية ونسخ الاجتماعات يسجّلان الصوت. وجواز تسجيل مكالمة أو شاشة زميل يتوقف على بلدك وعلى من يجب أن يوافق؛ تحقق من ذلك أولًا لأن PromptQuorum لا تقدّم استشارة قانونية.',
            'العتاد: يوصي README ببطاقة رسوميات بذاكرة 4 جيجابايت ويقول إن المعالج يعمل أيضًا؛ وتنزيل حزم الذكاء الاصطناعي نحو 2.5 جيجابايت، ويحتاج النموذج إلى نحو 2 جيجابايت (README) أو نحو 5 جيجابايت (صفحة التثبيت) من القرص.',
            'الشبكة: بحسب README تُستخدم الشبكة فقط لتنزيل llama-server والنماذج وللتكاملات التي تفعّلها.',
            'البدائل: يؤدي [Screenpipe](/ar/power-local-llm/screenpipe-review) و[Perfect Memory](/ar/power-local-llm/perfect-memory-review) مهامّ مشابهة بمثبّت جاهز.',
          ],
          note: 'كل نقطة هي إفادة من المشروع نفسه؛ ولم يُتحقق من أي منها على نسخة قيد التشغيل.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'ما هو ScreenMind؟',
          content: [
            '**ScreenMind برنامج يعمل في الخلفية ويحفظ لقطات عند تغيّر الشاشة ويجعل ذكاءً اصطناعيًا يصفها لتبحث فيها لاحقًا.** تصف صفحاته خطوة OCR مع نموذج رؤية Gemma 4، وبحثًا يجمع المعنى والكلمات المفتاحية، ودردشة تتذكر الأسئلة السابقة. يُستخدم في لوحة على العنوان 127.0.0.1:7777 من المتصفح.',
            'ويقدّم أيضًا مذكرات صوتية باختصار، ونسخًا اختياريًا لاجتماعات Zoom وTeams وWebex وSlack وDiscord وGoogle Meet، ووكلاء مكتوبين بـ Markdown أو Python، وتكاملات مثل Obsidian وNotion، وخادم MCP يتيح لعميل ذكاء اصطناعي الاستعلام عن السجل. ويعمل الذكاء الاصطناعي عبر llama-server من llama.cpp على جهازك، ويمكنك توجيهه إلى خادم تشغّله بالفعل.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**ثبّته بأمر pip وشغّله بالأمر screenmind وافتح اللوحة المحلية في المتصفح.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'التثبيت',
              'التفاصيل': '`pip install screenmind` مع Python 3.10 أو أحدث؛ وعند أول تشغيل يعرض تثبيت نحو 2.5 جيجابايت من حزم الذكاء الاصطناعي',
            },
            {
              'الخيار': 'التشغيل',
              'التفاصيل': '`screenmind` ثم افتح `http://127.0.0.1:7777`؛ وينزّل Model Hub نسخًا من Gemma 4',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'مجاني بحسب المستودع والموقع',
            },
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[screenmind.space](https://screenmind.space/)',
            },
            {
              'الخيار': 'الخصوصية',
              'التفاصيل': '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind)، MIT',
            },
          ],
          note: 'آخر إصدار قُرئ هو v0.3.0 المنشور في 10 ديسمبر 2026، وآخر التزام قُرئ يعود إلى 23 ديسمبر 2026.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات والنماذج المحلية',
          content: [
            'القائمة من الموقع وREADME وملاحظات الإصدار؛ ولم يُختبر شيء منها.',
          ],
          items: [
            '**التقاط ذكي.** تُلتقط الشاشة عند تغيّرها، وتتجاوز بصمات الصور شبه المكرر، ثم تُقرأ بـ OCR ونموذج Gemma 4.',
            '**البحث والدردشة.** بحث هجين بالمعنى والكلمات المفتاحية، ودردشة ذات ذاكرة في اللوحة.',
            '**الصوت والاجتماعات.** اختصار للمذكرات الصوتية، ونسخ الاجتماعات على مقاطع من 15 ثانية مع ملخص للمواضيع والقرارات والمهام؛ وتسجيل الاجتماعات معطّل افتراضيًا.',
            '**الوكلاء وMCP.** وكلاء بـ Markdown أو Python وخادم MCP بأدوات مثل search_screen وget_daily_summary لعملاء مثل Claude Desktop أو Cursor.',
            '**ضوابط الخصوصية.** تطبيقات محظورة، ووضع التصفح الخفي، وقفل PIN، وتشفير اختياري أثناء التخزين، ومرشح لأرقام البطاقات والضمان الاجتماعي ومفاتيح API، بحسب المطوّر.',
            '**النماذج.** ملفات GGUF لـ Gemma 4 بحجم E2B وE4B و12B من Model Hub، أو llama-server الخاص بك.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            'من يريد سجل شاشة مجانيًا ومفتوح المصدر على جهازه ويرتاح لاستخدام Python وpip.',
            'مطوّرون يريدون الاستعلام عن سجل الشاشة من عميل ذكاء اصطناعي عبر MCP.',
            'قرّاء سيحدّثون إلى 0.3.0 أو أحدث ويضبطون الاحتفاظ والتطبيقات المحظورة قبل الاستخدام.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            'هل تسدّ إصلاحات 0.3.0 كل الثغرات؛ لم تدقّق PromptQuorum الشيفرة ولم تختبر التطبيق.',
            'دقة وسرعة رؤية Gemma 4 والبحث والنسخ على عتادك.',
            'أرقام المطوّر عن أكثر من 6,500 تنزيل وانعدام القياس عن بُعد هي ادعاءاته.',
            'نسخ الاجتماعات: تتعلق بها مسائل مفتوحة حديثة في المستودع.',
            'من هو المطوّر بعد الاسم في الترخيص؛ لا تذكر الصفحات المقروءة شركة ولا عنوانًا ولا بلدًا.',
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
              'التطبيق': '[Screenpipe](/ar/power-local-llm/screenpipe-review)',
              'المنصات': 'Mac وWindows وLinux',
              'السعر / الترخيص': 'خطة مجانية وخطط مدفوعة؛ الشيفرة متاحة',
              'الفرق الأساسي': 'مسجّل شاشة وصوت بخط زمني وAPI محلية وخادم MCP، بمثبّت جاهز',
            },
            {
              'التطبيق': '[Perfect Memory](/ar/power-local-llm/perfect-memory-review)',
              'المنصات': 'Mac وWindows',
              'السعر / الترخيص': 'خطة مجانية وPro مدفوعة؛ مغلق المصدر',
              'الفرق الأساسي': 'تطبيق ذاكرة للشاشة والاجتماعات يمكنه استخدام Ollama أو LM Studio أو Jan لإجابات محلية',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'أي إصدار من ScreenMind أستخدم؟',
              a: 'الإصدار 0.3.0 أو أحدث. بحسب ملاحظات المطوّر، أصلح 0.3.0 لوحة كانت صفحات الويب تصل إليها، ورمز PIN قابلًا للاستبدال دون تسجيل دخول، ووصول الوكلاء إلى ملفات خارج مجلدهم.',
            },
            {
              q: 'هل يرسل ScreenMind شاشتي إلى السحابة؟',
              a: 'يقول README إنه لا قياس عن بُعد وإن الشبكة تُستخدم فقط لتنزيل llama-server والنماذج وللتكاملات التي تفعّلها. لم تفحص PromptQuorum حركة الشبكة.',
            },
            {
              q: 'هل تسجيل الاجتماعات بـ ScreenMind قانوني؟',
              a: 'يتوقف على بلدك وعلى من يجب أن يوافق على التسجيل. نسخ الاجتماعات معطّل افتراضيًا؛ تحقق من القواعد في حالتك لأن هذه الصفحة ليست استشارة قانونية.',
            },
            {
              q: 'هل يعمل دون بطاقة رسوميات؟',
              a: 'يوصي README ببطاقة رسوميات بذاكرة 4 جيجابايت ويقول إن المعالج يعمل أيضًا. لم تُختبر السرعة على المعالج.',
            },
            {
              q: 'كيف أمنع تراكم السجل القديم؟',
              a: 'يحذف الاحتفاظ البيانات الأقدم من عدد أيام محدد؛ الافتراضي 7 والقيمة 0 تبقي كل شيء، بحسب README.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'ScreenMind طريقة جديدة ومجانية وبترخيص MIT للاحتفاظ بسجل شاشة قابل للبحث بنموذج Gemma 4 محلي، مع مذكرات صوتية ونسخ اختياري للاجتماعات ووكلاء وخادم MCP. العيب أن ملاحظات الإصدار نفسها تصف ثغرات أمنية محلية قبل 0.3.0، وأن المشروع عمره أشهر فقط ويديره فرد، ولم تختبر PromptQuorum شيئًا منه. يناسب القرّاء التقنيين الذين يثبّتون 0.3.0 أو أحدث ويضبطون احتفاظًا قصيرًا وتطبيقات محظورة ويراجعون قوانين التسجيل المنطبقة عليهم؛ ومن يريد مثبّتًا وشركة خلف المنتج فليطّلع على البدائل.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع ScreenMind](https://screenmind.space/) — صفحات الميزات والتثبيت والخصوصية، قُرئت في 25 ديسمبر 2026',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README والترخيص والالتزامات، قُرئت في 25 ديسمبر 2026',
            '[الإصدار v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — إصلاحات أمنية، نُشر في 10 ديسمبر 2026',
            '[ScreenMind على PyPI](https://pypi.org/project/screenmind/) — الحزمة، الإصدار 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[Screenpipe](/ar/power-local-llm/screenpipe-review) — مسجّل شاشة وصوت بخط زمني وخادم MCP.',
            '[Perfect Memory](/ar/power-local-llm/perfect-memory-review) — تطبيق ذاكرة للشاشة والاجتماعات بذكاء اصطناعي محلي اختياري.',
            '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
      title: 'ScreenMind 评测：为何需要 0.3.0 及以上版本',
      seoTitle: 'ScreenMind 评测：为何需要 0.3.0 及以上版本',
      intro: 'ScreenMind 是一款由个人开发者制作的免费 MIT 许可 Python 应用，会截取您电脑的屏幕，用本地 Gemma 4 模型读取，并让您搜索这些历史记录并与之对话。本评测基于 2026 年 12 月 25 日阅读的[官方网站](https://screenmind.space/)、[GitHub 仓库](https://github.com/ayushh0110/ScreenMind)及其[发布说明](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0)；PromptQuorum 没有安装或测试 ScreenMind。',
      metaDescription: 'ScreenMind 评测：开源 Python 应用，记录屏幕并用本地 Gemma 4 模型搜索。旧版本存在本地安全漏洞，安装前请先核对版本。',
      twitterDescription: 'ScreenMind 评测：一款本地屏幕历史应用，开发者在 0.3.0 版本中公开并修复了本地安全漏洞。安装前需要核对什么。',
      audience: '想在自己电脑上拥有可搜索的屏幕记录，并需要先弄清该核对哪个版本、哪些隐私设置和法律问题的读者。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ScreenMind 评测',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind 是一款免费的开源应用，会定时记录您的屏幕，并让运行在您电脑上的 Gemma 4 模型搜索和总结这些历史。** **据开发者称，0.3.0 之前的版本存在本地安全漏洞，因此请使用 0.3.0 或更新版本。**',
      quickAnswerTop: {
        zh: {
          question: 'ScreenMind 运行起来安全吗？',
          answer: '开发者的 0.3.0 版本说明描述了本地仪表板、PIN 设置和智能体文件访问方面已修复的漏洞，因此旧版本应当更新。PromptQuorum 没有审计代码。',
          bullets: [
            '需要 Python 3.10 或更新版本；README 推荐配备 4 GB 显存的显卡。',
            '支持 Windows、macOS 和 Linux；据 README，macOS 不支持全局热键。',
            '屏幕历史可能包含密码和私人消息，请先设置保留时间和屏蔽应用。',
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
          label: '安装 ScreenMind 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'ScreenMind 是什么？',
          anchor: 'what-is-screenmind',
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
          label: '适合谁',
          anchor: 'who-should-use',
        },
        {
          label: '我们未能核实的内容',
          anchor: 'who-should-not-use',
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
              text: 'ScreenMind 是一个 Python 程序，保存可搜索的屏幕历史，并由运行在您自己机器上的 AI 加以描述。',
            },
            {
              type: 'plain-terms',
              text: '用 pip 安装后它会下载 Gemma 4 模型，您可以在本地网页仪表板里询问过去的屏幕活动。',
            },
          ],
          items: [
            '发布：0.3.0 版本于 2026 年 12 月 10 日发布，所读最新提交为 2026 年 12 月 23 日，因此不适用停更警告。',
            '许可证：据仓库为 MIT。',
            '0.3.0 中已修复：网页可访问的本地仪表板、可被替换的 PIN，以及智能体访问其文件夹之外的文件，据开发者称。',
            '附加功能：语音备忘、会议转写（默认关闭）、智能体和 MCP 服务器。',
            '开发者：个人；所读页面未写明公司或国家，因此不显示总部旗帜。',
          ],
          callouts: [
            {
              type: 'note',
              text: '依据 2026 年 12 月 25 日阅读的官方网站、仓库及其发布说明。PromptQuorum 没有安装或测试 ScreenMind，因此这里不评判准确度和速度。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 ScreenMind 之前',
          content: '**安装前要先定下五件事：版本、历史中会包含什么、录制相关法律、硬件，以及数据去向。**',
          items: [
            '版本：[0.3.0 发布说明](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0)称，在此版本之前，您访问的任何网页都可以通过浏览器修改仪表板设置，并借助 DNS 手法读取数据；PIN 可以不登录就被替换；智能体路由可以接触智能体文件夹之外的文件。请安装 0.3.0 或更新版本。',
            '历史：ScreenMind 保存截图和从中读取的文字，因此可能包含密码、银行页面和私人聊天。保留时间默认为 7 天，据 README，静态加密默认关闭；开发者还提到屏蔽应用、隐身模式以及银行卡号和密钥过滤器。',
            '录制：语音备忘和会议转写会录音。能否录制通话或同事的屏幕，取决于您所在的国家以及需要谁同意；请先核实，因为 PromptQuorum 不提供法律意见。',
            '硬件：README 推荐配备 4 GB 显存的显卡，并称 CPU 也可运行；AI 包下载约 2.5 GB，模型需要约 2 GB（README）或约 5 GB（安装页）磁盘空间。',
            '网络：据 README，网络仅用于下载 llama-server 和模型，以及您开启的集成。',
            '替代品：[Screenpipe](/zh/power-local-llm/screenpipe-review)和[Perfect Memory](/zh/power-local-llm/perfect-memory-review)用安装程序提供类似功能。',
          ],
          note: '每一点都是项目自己的说法；没有一项在运行中的副本上核实过。',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'ScreenMind 是什么？',
          content: [
            '**ScreenMind 是一个在后台运行的程序，屏幕变化时保存截图，并让 AI 加以描述，方便您日后搜索。** 其页面描述了 OCR 加 Gemma 4 视觉模型、结合语义与关键词的搜索，以及能记住先前问题的聊天。您在浏览器里打开 127.0.0.1:7777 的仪表板来使用。',
            '它还提供热键语音备忘、对 Zoom、Teams、Webex、Slack、Discord 和 Google Meet 会议的可选转写、用 Markdown 或 Python 编写的智能体、Obsidian 和 Notion 等集成，以及让 AI 客户端查询历史的 MCP 服务器。AI 通过您电脑上 llama.cpp 的 llama-server 运行，您也可以指向已在运行的服务器。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**用 pip 安装，用 screenmind 命令启动，然后在浏览器中打开本地仪表板。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '安装',
              '详情': '在 Python 3.10 或更新版本下运行 `pip install screenmind`；首次运行会提示安装约 2.5 GB 的 AI 包',
            },
            {
              '项目': '运行',
              '详情': '执行 `screenmind`，再打开 `http://127.0.0.1:7777`；Model Hub 可下载 Gemma 4 变体',
            },
            {
              '项目': '价格',
              '详情': '据仓库和网站免费',
            },
            {
              '项目': '官网',
              '详情': '[screenmind.space](https://screenmind.space/)',
            },
            {
              '项目': '隐私政策',
              '详情': '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              '项目': '源代码',
              '详情': '[GitHub：ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind)，MIT',
            },
          ],
          note: '所读最新发布为 2026 年 12 月 10 日发布的 v0.3.0；所读最新提交为 2026 年 12 月 23 日。',
        },
        features: {
          id: 'key-features',
          title: '功能与本地模型',
          content: [
            '下列内容来自网站、README 和发布说明；均未测试。',
          ],
          items: [
            '**智能截取。** 屏幕变化时截图，用图像指纹跳过近似重复，再用 OCR 和 Gemma 4 模型读取。',
            '**搜索与聊天。** 在仪表板中提供按语义和关键词的混合搜索，以及带记忆的聊天。',
            '**语音与会议。** 语音备忘热键，会议按 15 秒片段转写，并总结议题、决定和待办；会议录制默认关闭。',
            '**智能体与 MCP。** 用 Markdown 或 Python 编写的智能体，以及带有 search_screen 和 get_daily_summary 等工具的 MCP 服务器，可供 Claude Desktop 或 Cursor 等客户端使用。',
            '**隐私控制。** 屏蔽应用、隐身模式、PIN 锁、可选的静态加密，以及银行卡号、社保号和 API 密钥过滤器，据开发者称。',
            '**模型。** 来自 Model Hub 的 Gemma 4 E2B、E4B 和 12B GGUF 文件，或您自己的 llama-server。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '想在自己机器上使用免费开源屏幕历史、并熟悉 Python 和 pip 的人。',
            '想通过 MCP 从 AI 客户端查询屏幕历史的开发者。',
            '会更新到 0.3.0 或更新版本，并在使用前设置保留时间和屏蔽应用的读者。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '0.3.0 的修复是否堵住了所有漏洞；PromptQuorum 没有审计代码，也没有测试应用。',
            'Gemma 4 视觉分析、搜索和转写在您硬件上的准确度与速度。',
            '开发者所称 6,500 次以上下载和零遥测，是其自己的说法。',
            '会议转写：仓库近期的未解决问题与之相关。',
            '许可证中的名字之外，开发者是谁；所读页面未写明公司、地址或国家。',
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
              '应用': '[Screenpipe](/zh/power-local-llm/screenpipe-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '免费计划与付费计划；源码可见',
              '主要区别': '带时间线、本地 API 和 MCP 服务器的屏幕与音频记录器，提供安装程序',
            },
            {
              '应用': '[Perfect Memory](/zh/power-local-llm/perfect-memory-review)',
              '平台': 'Mac、Windows',
              '价格 / 许可证': '免费计划，付费 Pro；闭源',
              '主要区别': '屏幕与会议记忆应用，可用 Ollama、LM Studio 或 Jan 提供本地回答',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: '应该使用哪个版本的 ScreenMind？',
              a: '0.3.0 或更新版本。据开发者的发布说明，0.3.0 修复了网页可访问的仪表板、可不登录就被替换的 PIN，以及智能体访问其文件夹之外的文件。',
            },
            {
              q: 'ScreenMind 会把我的屏幕发到云端吗？',
              a: 'README 称没有遥测，网络仅用于下载 llama-server 和模型以及您开启的集成。PromptQuorum 没有检查网络流量。',
            },
            {
              q: '用 ScreenMind 录制会议合法吗？',
              a: '取决于您所在的国家以及录制需要谁同意。会议转写默认关闭；请核对适用于您情况的规定，因为本页不构成法律意见。',
            },
            {
              q: '没有显卡能用吗？',
              a: 'README 推荐配备 4 GB 显存的显卡，并称 CPU 也可运行。没有测试 CPU 上的速度。',
            },
            {
              q: '如何避免旧历史堆积？',
              a: '保留设置会删除超过设定天数的数据；据 README，默认为 7 天，设为 0 则全部保留。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'ScreenMind 是一种较新的、免费且采用 MIT 许可的方式，用本地 Gemma 4 模型保存可搜索的屏幕历史，并带有语音备忘、可选的会议转写、智能体和 MCP 服务器。缺点是其自己的发布说明描述了 0.3.0 之前的本地安全漏洞，项目只有几个月，由个人运营，而且 PromptQuorum 没有测试其中任何内容。它适合会安装 0.3.0 或更新版本、设置较短保留时间和屏蔽应用、并核对适用录制法律的技术型读者；想要安装程序和公司背书的人应看看替代品。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[ScreenMind 网站](https://screenmind.space/) — 功能、安装和隐私页面，2026 年 12 月 25 日阅读',
            '[GitHub：ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README、许可证和提交，2026 年 12 月 25 日阅读',
            '[发布 v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — 安全修复，2026 年 12 月 10 日发布',
            '[PyPI 上的 ScreenMind](https://pypi.org/project/screenmind/) — 软件包，版本 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Screenpipe](/zh/power-local-llm/screenpipe-review) — 带时间线和 MCP 服务器的屏幕与音频记录器。',
            '[Perfect Memory](/zh/power-local-llm/perfect-memory-review) — 可选用本地 AI 的屏幕与会议记忆应用。',
            '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
      title: 'ScreenMind 리뷰: 0.3.0 이상이 필요한 이유',
      seoTitle: 'ScreenMind 리뷰: 0.3.0 이상이 필요한 이유',
      intro: 'ScreenMind는 개인 개발자가 만든 MIT 라이선스의 무료 Python 앱으로, 컴퓨터 화면을 캡처해 로컬 Gemma 4 모델로 읽고 그 기록을 검색하고 대화할 수 있게 합니다. 이 리뷰는 2026년 12월 25일에 확인한 [공식 사이트](https://screenmind.space/), [GitHub 저장소](https://github.com/ayushh0110/ScreenMind), [릴리스 노트](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0)를 바탕으로 합니다. PromptQuorum은 ScreenMind를 설치하거나 테스트하지 않았습니다.',
      metaDescription: 'ScreenMind 리뷰: 화면을 기록하고 로컬 Gemma 4 모델로 검색하는 오픈소스 앱. 이전 버전에는 로컬 보안 문제가 있었습니다.',
      twitterDescription: 'ScreenMind 리뷰: 개발자가 0.3.0에서 로컬 보안 문제를 공개하고 고친 화면 기록 앱. 설치 전에 확인할 점.',
      audience: '자신의 컴퓨터에서 검색 가능한 화면 기록을 원하고, 어떤 버전과 개인정보 설정, 법적 사항을 먼저 확인해야 하는지 알고 싶은 독자를 위한 글입니다.',
      readTime: '6분 읽기',
      educationalLevel: 'Intermediate',
      affiliateDisclosure: false,
      primaryTerm: 'ScreenMind 리뷰',
      targetKeywords: [
        'screenmind review',
        'screenmind open source',
        'screenmind gemma 4',
        'local screen memory app',
        'screenmind mcp server',
        'screenmind pip install',
      ],
      current_models_mentioned: [
        'Gemma 4',
      ],
      current_hardware_mentioned: [
        'NVIDIA GPU',
        'CPU',
      ],
      leadAnswerBlock: '**ScreenMind는 화면을 일정 간격으로 기록하고, 사용자의 컴퓨터에서 실행되는 Gemma 4 모델이 기록을 검색하고 요약하게 하는 무료 오픈소스 앱입니다.** **개발자에 따르면 0.3.0 이전 버전에는 로컬 보안 문제가 있었으므로 0.3.0 이상을 사용하십시오.**',
      quickAnswerTop: {
        ko: {
          question: 'ScreenMind를 실행해도 안전한가요?',
          answer: '개발자의 0.3.0 릴리스 노트에는 로컬 대시보드, PIN 설정, 에이전트의 파일 접근에서 고친 문제가 적혀 있으므로 이전 버전은 업데이트해야 합니다. PromptQuorum은 코드를 감사하지 않았습니다.',
          bullets: [
            'Python 3.10 이상이 필요하며, README는 메모리 4 GB의 그래픽 카드를 권장합니다.',
            'Windows, macOS, Linux에서 실행되며, README에 따르면 macOS는 전역 단축키를 지원하지 않습니다.',
            '화면 기록에는 비밀번호와 개인 메시지가 담길 수 있으므로 먼저 보관 기간과 차단할 앱을 설정하십시오.',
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
          label: 'ScreenMind를 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'ScreenMind란?',
          anchor: 'what-is-screenmind',
        },
        {
          label: '설치 방법',
          anchor: 'get-it',
        },
        {
          label: '기능과 로컬 모델',
          anchor: 'key-features',
        },
        {
          label: '누구에게 적합한가',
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
              text: 'ScreenMind는 화면에 나타난 내용을 AI가 설명한 검색 가능한 기록으로 남기는 Python 프로그램이며, AI는 사용자의 기기에서 실행됩니다.',
            },
            {
              type: 'plain-terms',
              text: 'pip로 설치하면 Gemma 4 모델을 내려받고, 로컬 웹 대시보드에서 과거 화면 활동에 대해 질문할 수 있습니다.',
            },
          ],
          items: [
            '릴리스: 0.3.0은 2026년 12월 10일에 공개되었고 확인한 최신 커밋은 2026년 12월 23일이므로 업데이트 중단 경고는 적용되지 않습니다.',
            '라이선스: 저장소에 따르면 MIT입니다.',
            '0.3.0에서 수정: 웹페이지가 접근할 수 있던 로컬 대시보드, 교체할 수 있던 PIN, 에이전트가 자기 폴더 밖 파일에 접근하던 문제(개발자 설명).',
            '부가 기능: 음성 메모, 회의 전사(기본 꺼짐), 에이전트, MCP 서버.',
            '개발자: 개인이며 확인한 페이지에 회사나 국가가 적혀 있지 않아 본사 국기는 표시하지 않습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: '2026년 12월 25일에 확인한 공식 사이트, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 ScreenMind를 설치하거나 테스트하지 않았으므로 정확도와 속도는 평가하지 않습니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'ScreenMind를 설치하기 전에',
          content: '**설치 전에 정할 다섯 가지는 버전, 기록에 담길 내용, 녹화 관련 법, 하드웨어, 데이터의 행선지입니다.**',
          items: [
            '버전: [0.3.0 릴리스 노트](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0)에 따르면 이 버전 이전에는 방문한 어떤 웹페이지든 브라우저를 통해 대시보드 설정을 바꿀 수 있었고 DNS 수법으로 데이터를 읽을 수 있었으며, PIN을 로그인 없이 교체할 수 있었고, 에이전트 경로가 에이전트 폴더 밖의 파일을 건드릴 수 있었습니다. 0.3.0 이상을 설치하십시오.',
            '기록: ScreenMind는 스크린샷과 거기서 읽은 텍스트를 저장하므로 비밀번호, 은행 페이지, 개인 채팅이 담길 수 있습니다. 보관 기간 기본값은 7일이며 README에 따르면 저장 데이터 암호화는 기본으로 꺼져 있습니다. 개발자는 차단 앱, 시크릿 모드, 카드 번호와 키 필터도 언급합니다.',
            '녹화: 음성 메모와 회의 전사는 오디오를 녹음합니다. 통화나 동료의 화면을 녹화해도 되는지는 국가와 누구의 동의가 필요한지에 따라 다릅니다. PromptQuorum은 법률 자문을 하지 않으므로 먼저 확인하십시오.',
            '하드웨어: README는 메모리 4 GB의 그래픽 카드를 권장하며 CPU로도 동작한다고 합니다. AI 패키지 다운로드는 약 2.5 GB이고 모델에는 README 기준 약 2 GB, 설치 페이지 기준 약 5 GB의 디스크 공간이 필요합니다.',
            '네트워크: README에 따르면 네트워크는 llama-server와 모델 다운로드, 그리고 사용자가 켠 연동에만 쓰입니다.',
            '대안: [Screenpipe](/ko/power-local-llm/screenpipe-review)와 [Perfect Memory](/ko/power-local-llm/perfect-memory-review)는 설치 프로그램으로 비슷한 일을 합니다.',
          ],
          note: '각 항목은 프로젝트 자체의 설명이며 실행 중인 사본에서 확인하지 않았습니다.',
        },
        overview: {
          id: 'what-is-screenmind',
          title: 'ScreenMind란?',
          content: [
            '**ScreenMind는 백그라운드에서 실행되며 화면이 바뀔 때 스크린샷을 저장하고 AI가 내용을 설명하게 하여 나중에 검색할 수 있게 하는 프로그램입니다.** 사이트에는 OCR과 Gemma 4 비전 모델, 의미와 키워드를 함께 쓰는 검색, 이전 질문을 기억하는 채팅이 설명되어 있습니다. 브라우저에서 127.0.0.1:7777 대시보드를 열어 사용합니다.',
            '그 밖에 단축키 음성 메모, Zoom, Teams, Webex, Slack, Discord, Google Meet 회의의 선택적 전사, Markdown 또는 Python으로 작성하는 에이전트, Obsidian·Notion 같은 연동, AI 클라이언트가 기록을 조회할 수 있는 MCP 서버가 있습니다. AI는 사용자의 기기에서 llama.cpp의 llama-server로 실행되며, 이미 실행 중인 서버를 지정할 수도 있습니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**pip로 설치하고 screenmind 명령으로 시작한 뒤 브라우저에서 로컬 대시보드를 여십시오.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '설치',
              '내용': 'Python 3.10 이상에서 `pip install screenmind`. 처음 실행하면 약 2.5 GB의 AI 패키지 설치를 안내합니다',
            },
            {
              '항목': '실행',
              '내용': '`screenmind`를 실행한 뒤 `http://127.0.0.1:7777`을 엽니다. Model Hub에서 Gemma 4 변형을 내려받습니다',
            },
            {
              '항목': '가격',
              '내용': '저장소와 사이트에 따르면 무료입니다',
            },
            {
              '항목': '웹사이트',
              '내용': '[screenmind.space](https://screenmind.space/)',
            },
            {
              '항목': '개인정보',
              '내용': '[screenmind.space/privacy](https://screenmind.space/privacy/)',
            },
            {
              '항목': '소스 코드',
              '내용': '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind), MIT',
            },
          ],
          note: '확인한 최신 릴리스는 2026년 12월 10일에 공개된 v0.3.0이며, 확인한 최신 커밋은 2026년 12월 23일입니다.',
        },
        features: {
          id: 'key-features',
          title: '기능과 로컬 모델',
          content: [
            '아래 목록은 사이트, README, 릴리스 노트에서 가져온 것이며 어느 것도 테스트하지 않았습니다.',
          ],
          items: [
            '**스마트 캡처.** 화면이 바뀔 때 스크린샷을 찍고 이미지 지문으로 거의 같은 것을 건너뛴 뒤 OCR과 Gemma 4 모델로 읽습니다.',
            '**검색과 채팅.** 의미와 키워드를 함께 쓰는 하이브리드 검색과 기억하는 채팅을 대시보드에서 제공합니다.',
            '**음성과 회의.** 음성 메모 단축키와 15초 단위 회의 전사, 주제·결정·할 일 요약이 있으며 회의 녹음은 기본으로 꺼져 있습니다.',
            '**에이전트와 MCP.** Markdown 또는 Python 에이전트와 search_screen, get_daily_summary 같은 도구를 가진 MCP 서버를 Claude Desktop, Cursor 같은 클라이언트에서 쓸 수 있습니다.',
            '**개인정보 제어.** 차단 앱, 시크릿 모드, PIN 잠금, 선택적 저장 데이터 암호화, 카드 번호·사회보장번호·API 키 필터(개발자 설명).',
            '**모델.** Model Hub의 Gemma 4 E2B, E4B, 12B GGUF 파일 또는 직접 운영하는 llama-server.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            '자신의 기기에서 무료 오픈소스 화면 기록을 쓰고 싶고 Python과 pip에 익숙한 사람.',
            'MCP로 AI 클라이언트에서 화면 기록을 조회하려는 개발자.',
            '0.3.0 이상으로 업데이트하고 사용 전에 보관 기간과 차단 앱을 설정할 독자.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '0.3.0의 수정이 모든 문제를 막았는지. PromptQuorum은 코드를 감사하지도 앱을 테스트하지도 않았습니다.',
            '사용자의 하드웨어에서 Gemma 4 비전, 검색, 전사의 정확도와 속도.',
            '개발자가 말하는 6,500회 이상 다운로드와 무텔레메트리는 개발자 자신의 주장입니다.',
            '회의 전사: 저장소의 최근 열린 이슈가 이에 관한 것입니다.',
            '라이선스에 적힌 이름 외에 개발자가 누구인지. 확인한 페이지에는 회사, 주소, 국가가 없습니다.',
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
              '앱': '[Screenpipe](/ko/power-local-llm/screenpipe-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료 플랜과 유료 플랜, 소스 공개',
              '주요 차이': '타임라인, 로컬 API, MCP 서버를 갖춘 화면·오디오 녹화기(설치 프로그램 제공)',
            },
            {
              '앱': '[Perfect Memory](/ko/power-local-llm/perfect-memory-review)',
              '플랫폼': 'Mac, Windows',
              '가격 / 라이선스': '무료 플랜과 유료 Pro, 비공개 소스',
              '주요 차이': '로컬 답변에 Ollama, LM Studio, Jan을 쓸 수 있는 화면·회의 기억 앱',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: '어떤 ScreenMind 버전을 써야 하나요?',
              a: '0.3.0 이상입니다. 개발자의 릴리스 노트에 따르면 0.3.0은 웹페이지가 접근할 수 있던 대시보드, 로그인 없이 교체할 수 있던 PIN, 에이전트가 자기 폴더 밖 파일에 접근하던 문제를 고쳤습니다.',
            },
            {
              q: 'ScreenMind가 화면을 클라우드로 보내나요?',
              a: 'README는 텔레메트리가 없고 네트워크는 llama-server와 모델 다운로드 및 사용자가 켠 연동에만 쓰인다고 합니다. PromptQuorum은 트래픽을 확인하지 않았습니다.',
            },
            {
              q: 'ScreenMind로 회의를 녹화하는 것은 합법인가요?',
              a: '국가와 녹화에 누구의 동의가 필요한지에 따라 다릅니다. 회의 전사는 기본으로 꺼져 있습니다. 이 페이지는 법률 자문이 아니므로 해당 경우의 규정을 확인하십시오.',
            },
            {
              q: '그래픽 카드 없이 쓸 수 있나요?',
              a: 'README는 메모리 4 GB의 그래픽 카드를 권장하며 CPU로도 동작한다고 합니다. CPU에서의 속도는 테스트하지 않았습니다.',
            },
            {
              q: '오래된 기록이 쌓이지 않게 하려면?',
              a: '보관 기간 설정은 정해진 일수보다 오래된 데이터를 삭제합니다. README에 따르면 기본값은 7일이고 0이면 모두 보관합니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'ScreenMind는 로컬 Gemma 4 모델로 검색 가능한 화면 기록을 남기는 새롭고 무료인 MIT 라이선스 방법으로, 음성 메모, 선택적 회의 전사, 에이전트, MCP 서버를 갖췄습니다. 단점은 자체 릴리스 노트가 0.3.0 이전의 로컬 보안 문제를 설명한다는 점, 프로젝트가 몇 달밖에 되지 않았고 개인이 운영한다는 점, PromptQuorum이 아무것도 테스트하지 않았다는 점입니다. 0.3.0 이상을 설치하고 짧은 보관 기간과 차단 앱을 설정하며 해당 녹화 법을 확인할 수 있는 기술 독자에게 맞습니다. 설치 프로그램과 회사의 뒷받침을 원한다면 대안을 살펴보십시오.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[ScreenMind 사이트](https://screenmind.space/) — 기능, 설치, 개인정보 페이지(2026년 12월 25일 확인)',
            '[GitHub: ayushh0110/ScreenMind](https://github.com/ayushh0110/ScreenMind) — README, 라이선스, 커밋(2026년 12월 25일 확인)',
            '[릴리스 v0.3.0](https://github.com/ayushh0110/ScreenMind/releases/tag/v0.3.0) — 보안 수정(2026년 12월 10일 공개)',
            '[PyPI의 ScreenMind](https://pypi.org/project/screenmind/) — 패키지, 버전 0.3.0',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Screenpipe](/ko/power-local-llm/screenpipe-review) — 타임라인과 MCP 서버를 갖춘 화면·오디오 녹화기.',
            '[Perfect Memory](/ko/power-local-llm/perfect-memory-review) — 로컬 AI를 선택적으로 쓸 수 있는 화면·회의 기억 앱.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
