// napari Chat Assistant Review: local-model assistant inside napari
// Slug: napari-chat-assistant-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/wulinteousa2-hash/napari-chat-assistant (README, user-guide.md,
// system-design.md, tested_models.md, CHANGELOG.md, pyproject.toml, LICENSE), PyPI JSON record, napari-hub.org plugin page (HTTP 200).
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
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://github.com/wulinteousa2-hash/napari-chat-assistant',
    nugget: {"angle": "ask a local model to inspect layers, run image tools and write Python inside napari", "fact": "napari Chat Assistant lets you ask a local model to inspect layers, run image tools and write Python inside napari.", "sourceUrl": "https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md", "readDate": "2026-12-25"},
    title: 'napari Chat Assistant: Local AI Help for Microscopy',
    seoTitle: 'napari Chat Assistant: Local AI Help for Microscopy',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) is an MIT-licensed plugin that adds a chat panel to the napari image viewer and drives it with a local Ollama or llama.cpp model. Wulin Teo develops it. This review rests on the repository, its user guide and changelog and the PyPI record; PromptQuorum has not installed or tested the plugin.',
    metaDescription: 'napari Chat Assistant lets you ask a local model to inspect layers, run image tools and write Python inside napari. Requirements and result checks.',
    twitterDescription: 'napari Chat Assistant lets you ask a local model to inspect layers, run image tools and write Python inside napari. Requirements and result checks.',
    audience: 'Researchers who analyse microscopy images in napari and want to know what a local-model assistant does, needs and leaves unverified.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'napari chat assistant review',
    targetKeywords: [
      'napari chat assistant review',
      'napari chat assistant',
      'napari ai plugin',
      'napari ollama',
      'local llm microscopy image analysis',
      'napari llama.cpp',
      'napari myelin quantification',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistant lets you ask a local model to inspect layers, run image tools and write Python inside napari.** **Exact result checking covers ordinary NumPy arrays of up to one million elements, so verify larger results yourself.**',
    quickAnswerTop: {
      en: {
        question: 'Does napari Chat Assistant need a cloud API?',
        answer: 'No cloud account is required in the documented setup: you connect it to an Ollama or llama.cpp server, which the instructions run on your own machine.',
        bullets: [
          'Free plugin under the MIT licence.',
          'Installed with pip into the Python environment that launches napari.',
          'Needs Python 3.11 or later and a model server.',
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
        label: 'Before You Install napari Chat Assistant',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is napari Chat Assistant?',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'Install and Requirements',
        anchor: 'get-it',
      },
      {
        label: 'Running Code, Data and Privacy',
        anchor: 'data',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant is a plugin that turns plain-language requests into image-analysis actions or Python in napari.',
          },
          {
            type: 'plain-terms',
            text: 'You type what you want done with the open image, and a model on your computer picks a tool or drafts code for you to check.',
          },
        ],
        items: [
          'Latest version: 3.0.0, dated 2 December 2026, adding llama.cpp support and nerve fiber morphometry.',
          'The package classifies itself as alpha.',
          'The plugin selects a 30B-parameter Ollama model by default; smaller tags such as qwen2.5:7b were also exercised by the developer.',
          'Maker: Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review: PromptQuorum did not run the plugin or judge the accuracy of any analysis. It is not a validated scientific or medical tool on the basis of this page.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install napari Chat Assistant',
        content: '**Plan the model server and the review habit before you install.**',
        items: [
          'Model: the default tag is large; check that your hardware can run it or pick a smaller one.',
          'Code: built-in actions can run straight from your prompt, so work on copies of data you care about.',
          'Results: confirm any measurement yourself before using it.',
          'Environment: the plugin must be installed where napari itself runs.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'What Is napari Chat Assistant?',
        content: [
          '**The assistant reads the layer context from the viewer, then either calls a built-in tool or proposes Python.** Built-in work includes inspection, thresholds, denoising, mask cleanup, measurements and projections. An Actions and Shortcuts library stores repeatable steps, and an experimental Agent mode allows up to three model calls per request.',
          'Version 3.0.0 adds a nerve fiber workflow that uses the separate Myelin Quantifier plugin: it proposes a nerve outline for you to edit, reports fiber counts and g-ratio, and exports CSV. SAM2 and voice input are optional. See the [changelog](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Install and Requirements',
        content: [
          '**Installation is one pip command, plus a model server that you run separately.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Install',
            Details: '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            Item: 'Open it',
            Details: 'Plugins, Chat Assistant, Local Chat Assistant',
          },
          {
            Item: 'Python',
            Details: '3.11 or later, same environment as napari',
          },
          {
            Item: 'Model server',
            Details: 'Ollama or llama.cpp',
          },
          {
            Item: 'Price and licence',
            Details: 'Free, MIT',
          },
          {
            Item: 'Plugin page',
            Details: '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            Item: 'Package',
            Details: '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            Item: 'Source code',
            Details: '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            Item: 'Privacy policy',
            Details: 'None found for the plugin',
          },
        ],
        note: 'Connection settings are in the [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme); the developer\'s model notes are in [tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md) and are not a benchmark.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Running Code, Data and Privacy',
        content: [
          '**Generated code is not run just because it appears in chat: you review it and click Run Code, which executes it inside napari.** Failed code can leave partial changes, and the plugin does not roll them back automatically.',
          'The [user guide](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md) says other code is reported as finished but unverified unless a task-specific rule applies, and that a final model reply does not verify that a task succeeded. In Agent mode, generated code is only staged for review.',
          'Requests go to the server address you set; the documented addresses are on localhost. Pointing it at another machine would send your prompts and layer context there. The [design notes](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md) say telemetry is kept locally, its preference is off by default, and there is no central analytics backend.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These statements come from the project documents. PromptQuorum has not audited the code or its network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**napari users in research** who want help drafting analysis steps and can check the output.',
          '**Labs that keep images on their own machines** and can run a local model.',
          '**Not for unattended or clinical use:** the alpha label and the limited verification argue against it.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'Platforms',
          'Price / licence',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[AIPOCH Open-Science](/power-local-llm/aipoch-open-science-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / licence': 'Free / Apache-2.0',
            'Key difference': 'Research workbench where an agent runs Python and R; not tied to napari',
          },
          {
            Tool: '[BambooAI](/power-local-llm/bambooai-review)',
            Platforms: 'Mac, Windows, Linux (Docker)',
            'Price / licence': 'Freemium / MIT',
            'Key difference': 'Data analysis of tables with a model that writes and runs Python',
          },
        ],
        note: 'Neither was compared with the plugin on the same task; they solve different parts of research analysis.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does it work with image data only?',
            a: 'It is built around napari layers, such as images, labels, points and shapes. It does not attach image inputs to the model, according to the developer\'s model notes.',
          },
          {
            q: 'Can I use a model that understands images?',
            a: 'The developer lists a vision model as tested for chat only, because the plugin does not currently send it images.',
          },
          {
            q: 'Can I stop a long request?',
            a: 'Yes, Stop requests cancellation, but changes already applied stay and a model call may keep computing until it returns.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'napari Chat Assistant is worth trying if you already work in napari and want a local model to draft and run analysis steps you will inspect. Skip it if you need validated results without checking them. It is an alpha project from one developer, and neither its analysis accuracy nor its speed was tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GitHub repository](https://github.com/wulinteousa2-hash/napari-chat-assistant): README and licence.',
          '[User guide](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md): modes, code execution and verification limits.',
          '[Changelog](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md): version 3.0.0, 2 December 2026.',
          '[PyPI project page](https://pypi.org/project/napari-chat-assistant/): published releases.',
          '[System design notes](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md): telemetry and architecture.',
          '[Tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md): the developer\'s model observations.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AIPOCH Open-Science Review](/power-local-llm/aipoch-open-science-review): a research agent workbench.',
          '[BambooAI Review](/power-local-llm/bambooai-review): data analysis with visible Python.',
          '[Local AI Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'napari Chat Assistant: Local AI Help for Microscopy',
      description: 'napari Chat Assistant lets you ask a local model to inspect layers, run image tools and write Python inside napari. Requirements and result checks.',
      url: 'https://www.promptquorum.com/power-local-llm/napari-chat-assistant-review',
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
        audienceType: 'Researchers who analyse microscopy images in napari and want to know what a local-model assistant does, needs and leaves unverified.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'napari Chat Assistant',
        },
        {
          '@type': 'Thing',
          name: 'napari',
        },
        {
          '@type': 'Thing',
          name: 'Microscopy image analysis',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/napari-chat-assistant-review',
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
          name: 'napari Chat Assistant Review',
          item: 'https://www.promptquorum.com/power-local-llm/napari-chat-assistant-review',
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
    title: 'napari Chat Assistant: Lokale KI-Hilfe für Mikroskopie',
    seoTitle: 'napari Chat Assistant: Lokale KI-Hilfe für Mikroskopie',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) ist ein Plugin unter MIT-Lizenz, das dem Bildbetrachter napari ein Chatfenster hinzufügt und ihn mit einem lokalen Ollama- oder llama.cpp-Modell steuert. Entwickelt wird es von Wulin Teo. Grundlage sind Repository, Benutzerhandbuch, Änderungsprotokoll und PyPI-Eintrag; PromptQuorum hat das Plugin weder installiert noch getestet.',
    metaDescription: 'napari Chat Assistant lässt ein lokales Modell Ebenen prüfen, Bildwerkzeuge ausführen und Python in napari schreiben. Voraussetzungen und Ergebnisprüfung.',
    twitterDescription: 'napari Chat Assistant lässt ein lokales Modell Ebenen prüfen, Bildwerkzeuge ausführen und Python in napari schreiben. Voraussetzungen und Ergebnisprüfung.',
    audience: 'Forschende, die Mikroskopiebilder in napari auswerten und wissen wollen, was ein Assistent mit lokalem Modell tut, braucht und ungeprüft lässt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'napari chat assistant test',
    targetKeywords: [
      'napari chat assistant test',
      'napari chat assistant',
      'napari ki plugin',
      'napari ollama',
      'lokales llm mikroskopie bildanalyse',
      'napari llama.cpp',
      'napari myelin quantifizierung',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistant lässt ein lokales Modell in napari Ebenen untersuchen, Bildwerkzeuge ausführen und Python schreiben.** **Die exakte Ergebnisprüfung deckt normale NumPy-Arrays bis eine Million Elemente ab; größere Ergebnisse prüfen Sie selbst.**',
    quickAnswerTop: {
      de: {
        question: 'Braucht napari Chat Assistant eine Cloud-API?',
        answer: 'In der dokumentierten Einrichtung ist kein Cloud-Konto nötig: Sie verbinden es mit einem Ollama- oder llama.cpp-Server, den die Anleitung auf Ihrem Rechner starten lässt.',
        bullets: [
          'Kostenloses Plugin unter MIT-Lizenz.',
          'Wird per pip in die Python-Umgebung installiert, die napari startet.',
          'Braucht Python 3.11 oder neuer und einen Modellserver.',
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
        label: 'Vor der Installation von napari Chat Assistant',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist napari Chat Assistant?',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'Installation und Voraussetzungen',
        anchor: 'get-it',
      },
      {
        label: 'Codeausführung, Daten und Datenschutz',
        anchor: 'data',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant ist ein Plugin, das Anfragen in Alltagssprache in Bildanalyse-Aktionen oder Python in napari übersetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie schreiben, was mit dem geöffneten Bild passieren soll, und ein Modell auf Ihrem Rechner wählt ein Werkzeug oder entwirft Code zur Kontrolle.',
          },
        ],
        items: [
          'Neueste Version: 3.0.0 vom 2. Dezember 2026, mit llama.cpp-Unterstützung und Nervenfaser-Morphometrie.',
          'Das Paket stuft sich selbst als Alpha ein.',
          'Standardmäßig wählt das Plugin ein Ollama-Modell mit 30 Milliarden Parametern; der Entwickler hat auch kleinere wie qwen2.5:7b erprobt.',
          'Autor: Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasierter Bericht: PromptQuorum hat das Plugin nicht ausgeführt und die Genauigkeit von Analysen nicht beurteilt. Aus dieser Seite folgt keine wissenschaftliche oder medizinische Validierung.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von napari Chat Assistant',
        content: '**Planen Sie vor der Installation den Modellserver und die Kontrolle der Ergebnisse ein.**',
        items: [
          'Modell: Der Standard ist groß; prüfen Sie, ob Ihre Hardware ihn schafft, oder wählen Sie ein kleineres.',
          'Code: Eingebaute Aktionen können direkt aus der Eingabe laufen, arbeiten Sie daher mit Kopien wichtiger Daten.',
          'Ergebnisse: Kontrollieren Sie jede Messung selbst, bevor Sie sie verwenden.',
          'Umgebung: Das Plugin muss dort installiert sein, wo napari läuft.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'Was ist napari Chat Assistant?',
        content: [
          '**Der Assistent liest den Ebenenkontext des Betrachters und ruft dann ein eingebautes Werkzeug auf oder schlägt Python vor.** Zu den Werkzeugen gehören Inspektion, Schwellenwerte, Entrauschen, Maskenbereinigung, Messungen und Projektionen. Eine Bibliothek aus Actions und Shortcuts speichert wiederholbare Schritte, ein experimenteller Agentenmodus erlaubt bis zu drei Modellaufrufe je Anfrage.',
          'Version 3.0.0 bringt einen Ablauf für Nervenfasern, der das separate Plugin Myelin Quantifier nutzt: Er schlägt einen Nervenumriss zum Bearbeiten vor, meldet Faserzahlen und g-Ratio und exportiert CSV. SAM2 und Spracheingabe sind optional. Siehe das [Änderungsprotokoll](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Installation und Voraussetzungen',
        content: [
          '**Installiert wird mit einem pip-Befehl, dazu kommt ein Modellserver, den Sie selbst betreiben.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Installation',
            Angaben: '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            Punkt: 'Öffnen',
            Angaben: 'Plugins, Chat Assistant, Local Chat Assistant',
          },
          {
            Punkt: 'Python',
            Angaben: '3.11 oder neuer, dieselbe Umgebung wie napari',
          },
          {
            Punkt: 'Modellserver',
            Angaben: 'Ollama oder llama.cpp',
          },
          {
            Punkt: 'Preis und Lizenz',
            Angaben: 'kostenlos, MIT',
          },
          {
            Punkt: 'Plugin-Seite',
            Angaben: '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            Punkt: 'Paket',
            Angaben: '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: 'für das Plugin keine gefunden',
          },
        ],
        note: 'Die Verbindungseinstellungen stehen im [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme); die Modellnotizen des Entwicklers unter [tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md) sind kein Benchmark.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Codeausführung, Daten und Datenschutz',
        content: [
          '**Erzeugter Code läuft nicht schon, weil er im Chat erscheint: Sie prüfen ihn und klicken auf Run Code, dann wird er in napari ausgeführt.** Fehlgeschlagener Code kann Teiländerungen hinterlassen, die das Plugin nicht automatisch zurücknimmt.',
          'Laut [Benutzerhandbuch](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md) wird sonstiger Code als beendet, aber ungeprüft gemeldet, sofern keine aufgabenspezifische Regel greift, und eine abschließende Modellantwort belegt keinen Erfolg. Im Agentenmodus wird erzeugter Code nur zur Prüfung bereitgelegt.',
          'Anfragen gehen an die von Ihnen eingestellte Serveradresse; die dokumentierten Adressen liegen auf localhost. Ein anderer Rechner würde Ihre Eingaben und den Ebenenkontext erhalten. Laut [Architekturnotizen](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md) bleibt die Telemetrie lokal, ist standardmäßig aus, und es gibt keinen zentralen Analyse-Server.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben stammen aus den Projektdokumenten. PromptQuorum hat weder Code noch Netzwerkverkehr geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**napari-Nutzer in der Forschung**, die Hilfe beim Entwerfen von Analyseschritten wollen und die Ausgabe prüfen können.',
          '**Labore, die Bilder auf eigenen Rechnern behalten** und ein lokales Modell betreiben können.',
          '**Nicht für unbeaufsichtigten oder klinischen Einsatz:** Das Alpha-Etikett und die begrenzte Prüfung sprechen dagegen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'Werkzeug',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtiger Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[AIPOCH Open-Science](/de/power-local-llm/aipoch-open-science-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'kostenlos / Apache-2.0',
            'Wichtiger Unterschied': 'Forschungsumgebung mit Agent für Python und R; nicht an napari gebunden',
          },
          {
            Werkzeug: '[BambooAI](/de/power-local-llm/bambooai-review)',
            Plattformen: 'Mac, Windows, Linux (Docker)',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wichtiger Unterschied': 'Tabellenanalyse, bei der ein Modell Python schreibt und ausführt',
          },
        ],
        note: 'Keines wurde an derselben Aufgabe mit dem Plugin verglichen; sie lösen andere Teile der Forschungsanalyse.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Arbeitet es nur mit Bilddaten?',
            a: 'Es ist auf napari-Ebenen wie Bilder, Labels, Punkte und Formen ausgelegt. Laut den Modellnotizen des Entwicklers werden dem Modell keine Bilder angehängt.',
          },
          {
            q: 'Kann ich ein bildverstehendes Modell nutzen?',
            a: 'Der Entwickler führt ein Vision-Modell nur als im Chat getestet, weil das Plugin ihm derzeit keine Bilder sendet.',
          },
          {
            q: 'Lässt sich eine lange Anfrage abbrechen?',
            a: 'Ja, Stop fordert den Abbruch an; bereits angewendete Änderungen bleiben, und ein Modellaufruf kann bis zu seiner Antwort weiterrechnen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'napari Chat Assistant lohnt einen Versuch, wenn Sie ohnehin in napari arbeiten und ein lokales Modell Analyseschritte entwerfen und ausführen lassen wollen, die Sie prüfen. Wer validierte Ergebnisse ohne Kontrolle braucht, sollte verzichten. Es ist ein Alpha-Projekt eines Entwicklers; Genauigkeit und Tempo wurden hier nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[GitHub-Repository](https://github.com/wulinteousa2-hash/napari-chat-assistant): README und Lizenz.',
          '[Benutzerhandbuch](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md): Modi, Codeausführung und Grenzen der Prüfung.',
          '[Änderungsprotokoll](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md): Version 3.0.0, 2. Dezember 2026.',
          '[PyPI-Projektseite](https://pypi.org/project/napari-chat-assistant/): veröffentlichte Versionen.',
          '[Architekturnotizen](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md): Telemetrie und Aufbau.',
          '[Getestete Modelle](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md): Beobachtungen des Entwicklers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[AIPOCH Open-Science im Test](/de/power-local-llm/aipoch-open-science-review): Agenten-Arbeitsumgebung für Forschung.',
          '[BambooAI im Test](/de/power-local-llm/bambooai-review): Datenanalyse mit sichtbarem Python.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog lokaler KI-Werkzeuge.',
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
    title: 'napari Chat Assistant : aide IA locale pour la microscopie',
    seoTitle: 'napari Chat Assistant : aide IA locale pour la microscopie',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) est un plugin sous licence MIT qui ajoute un panneau de discussion à la visionneuse d’images napari et la pilote avec un modèle local Ollama ou llama.cpp. Wulin Teo le développe. Ce test repose sur le dépôt, le guide, le journal des modifications et la fiche PyPI ; PromptQuorum ne l’a ni installé ni essayé.',
    metaDescription: 'napari Chat Assistant laisse un modèle local inspecter les couches, lancer des outils d’image et écrire du Python dans napari.',
    twitterDescription: 'napari Chat Assistant laisse un modèle local inspecter les couches, lancer des outils d’image et écrire du Python dans napari.',
    audience: 'Chercheurs qui analysent des images de microscopie dans napari et veulent savoir ce qu’un assistant local fait, exige et laisse non vérifié.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test napari chat assistant',
    targetKeywords: [
      'test napari chat assistant',
      'napari chat assistant',
      'plugin ia napari',
      'napari ollama',
      'llm local analyse d’images microscopie',
      'napari llama.cpp',
      'quantification myéline napari',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistant permet de demander à un modèle local d’inspecter des calques, de lancer des outils d’image et d’écrire du Python dans napari.** **La vérification exacte des résultats couvre les tableaux NumPy ordinaires jusqu’à un million d’éléments ; vérifiez vous-même les résultats plus grands.**',
    quickAnswerTop: {
      fr: {
        question: 'napari Chat Assistant nécessite-t-il une API cloud ?',
        answer: 'La configuration documentée ne demande aucun compte cloud : on le relie à un serveur Ollama ou llama.cpp que les instructions font tourner sur votre machine.',
        bullets: [
          'Plugin gratuit sous licence MIT.',
          'S’installe avec pip dans l’environnement Python qui lance napari.',
          'Demande Python 3.11 ou plus et un serveur de modèle.',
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
        label: 'Avant d’installer napari Chat Assistant',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que napari Chat Assistant ?',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'Installation et configuration',
        anchor: 'get-it',
      },
      {
        label: 'Exécution du code, données et confidentialité',
        anchor: 'data',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant est un plugin qui transforme une demande en langage courant en action d’analyse d’image ou en code Python dans napari.',
          },
          {
            type: 'plain-terms',
            text: 'Vous écrivez ce que vous voulez faire avec l’image ouverte, et un modèle sur votre ordinateur choisit un outil ou rédige un code à contrôler.',
          },
        ],
        items: [
          'Dernière version : 3.0.0, datée du 2 décembre 2026, avec la prise en charge de llama.cpp et la morphométrie des fibres nerveuses.',
          'Le paquet se déclare lui-même en phase alpha.',
          'Par défaut, le plugin choisit un modèle Ollama de 30 milliards de paramètres ; le développeur a aussi essayé des modèles plus petits comme qwen2.5:7b.',
          'Auteur : Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Test fondé sur les sources : PromptQuorum n’a pas exécuté le plugin ni évalué la justesse d’une analyse. Cette page ne vaut pas validation scientifique ou médicale.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer napari Chat Assistant',
        content: '**Prévoyez le serveur de modèle et le contrôle des résultats avant d’installer.**',
        items: [
          'Modèle : le choix par défaut est volumineux ; vérifiez que votre matériel suit ou prenez-en un plus petit.',
          'Code : les actions intégrées peuvent s’exécuter directement depuis la demande, travaillez donc sur des copies.',
          'Résultats : vérifiez vous-même chaque mesure avant de l’utiliser.',
          'Environnement : le plugin doit être installé là où napari tourne.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'Qu’est-ce que napari Chat Assistant ?',
        content: [
          '**L’assistant lit le contexte des calques puis appelle un outil intégré ou propose du Python.** Les outils couvrent l’inspection, le seuillage, le débruitage, le nettoyage de masques, les mesures et les projections. Une bibliothèque d’Actions et de Shortcuts conserve les étapes répétables, et un mode agent expérimental permet jusqu’à trois appels au modèle par demande.',
          'La version 3.0.0 ajoute un flux pour les fibres nerveuses qui utilise le plugin distinct Myelin Quantifier : il propose un contour de nerf à corriger, indique le nombre de fibres et le rapport g et exporte en CSV. SAM2 et la saisie vocale sont facultatifs. Voir le [journal des modifications](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Installation et configuration',
        content: [
          '**L’installation tient en une commande pip, plus un serveur de modèle que vous faites tourner à part.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Installation',
            Détails: '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            'Élément': 'Ouverture',
            Détails: 'Plugins, Chat Assistant, Local Chat Assistant',
          },
          {
            'Élément': 'Python',
            Détails: '3.11 ou plus, même environnement que napari',
          },
          {
            'Élément': 'Serveur de modèle',
            Détails: 'Ollama ou llama.cpp',
          },
          {
            'Élément': 'Prix et licence',
            Détails: 'gratuit, MIT',
          },
          {
            'Élément': 'Page du plugin',
            Détails: '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            'Élément': 'Paquet',
            Détails: '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            'Élément': 'Code source',
            Détails: '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Détails: 'aucune trouvée pour le plugin',
          },
        ],
        note: 'Les réglages de connexion figurent dans le [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme) ; les notes de modèles du développeur ([tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)) ne sont pas un banc d’essai.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Exécution du code, données et confidentialité',
        content: [
          '**Le code généré ne s’exécute pas du seul fait qu’il apparaît : vous le relisez et cliquez sur Run Code, il s’exécute alors dans napari.** Un code qui échoue peut laisser des modifications partielles, sans retour en arrière automatique.',
          'D’après le [guide](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md), les autres codes sont signalés comme terminés mais non vérifiés, sauf règle propre à la tâche, et la réponse finale du modèle ne prouve pas la réussite. En mode agent, le code généré est seulement mis en attente de relecture.',
          'Les requêtes partent vers l’adresse de serveur choisie ; les adresses documentées sont en localhost. Une autre machine recevrait vos demandes et le contexte des calques. Selon les [notes de conception](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md), la télémétrie reste locale, est désactivée par défaut et il n’existe pas de serveur central de statistiques.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces informations viennent des documents du projet. PromptQuorum n’a audité ni le code ni le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Les utilisateurs de napari en recherche** qui veulent de l’aide pour rédiger des étapes d’analyse et peuvent contrôler le résultat.',
          '**Les laboratoires qui gardent les images sur leurs machines** et savent faire tourner un modèle local.',
          '**Pas pour un usage sans surveillance ou clinique :** le statut alpha et la vérification limitée s’y opposent.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[AIPOCH Open-Science](/fr/power-local-llm/aipoch-open-science-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'gratuit / Apache-2.0',
            'Différence principale': 'Atelier de recherche où un agent exécute Python et R, sans lien avec napari',
          },
          {
            Outil: '[BambooAI](/fr/power-local-llm/bambooai-review)',
            Plateformes: 'Mac, Windows, Linux (Docker)',
            'Prix / licence': 'freemium / MIT',
            'Différence principale': 'Analyse de tableaux avec un modèle qui écrit et exécute du Python',
          },
        ],
        note: 'Aucun n’a été comparé au plugin sur la même tâche ; ils couvrent d’autres parties de l’analyse de recherche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Fonctionne-t-il seulement avec des images ?',
            a: 'Il s’articule autour des calques napari : images, labels, points et formes. D’après les notes du développeur, aucune image n’est jointe au modèle.',
          },
          {
            q: 'Puis-je utiliser un modèle de vision ?',
            a: 'Le développeur en cite un testé en discussion seulement, car le plugin ne lui envoie pas d’images actuellement.',
          },
          {
            q: 'Peut-on arrêter une longue requête ?',
            a: 'Oui, Stop demande l’annulation ; les changements déjà appliqués restent et un appel au modèle peut continuer jusqu’à sa réponse.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'napari Chat Assistant mérite un essai si vous travaillez déjà dans napari et voulez qu’un modèle local prépare et lance des étapes que vous vérifierez. Passez votre chemin s’il vous faut des résultats validés sans contrôle. C’est un projet alpha d’un seul développeur, et ni sa justesse ni sa vitesse n’ont été testées ici.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant) : README et licence.',
          '[Guide d’utilisation](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md) : modes, exécution du code et limites de vérification.',
          '[Journal des modifications](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md) : version 3.0.0, 2 décembre 2026.',
          '[Page PyPI](https://pypi.org/project/napari-chat-assistant/) : versions publiées.',
          '[Notes de conception](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md) : télémétrie et architecture.',
          '[Modèles testés](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md) : observations du développeur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test d’AIPOCH Open-Science](/fr/power-local-llm/aipoch-open-science-review) : un atelier de recherche avec agent.',
          '[Test de BambooAI](/fr/power-local-llm/bambooai-review) : analyse de données avec Python visible.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : tout le catalogue d’outils d’IA locale.',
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
    title: 'napari Chat Assistant: ayuda de IA local para microscopía',
    seoTitle: 'napari Chat Assistant: ayuda de IA local para microscopía',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) es un plugin con licencia MIT que añade un panel de chat al visor de imágenes napari y lo maneja con un modelo local de Ollama o llama.cpp. Lo desarrolla Wulin Teo. Este análisis se basa en el repositorio, la guía de usuario, el registro de cambios y PyPI; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'napari Chat Assistant permite que un modelo local inspeccione capas, ejecute herramientas de imagen y escriba Python dentro de napari.',
    twitterDescription: 'napari Chat Assistant permite que un modelo local inspeccione capas, ejecute herramientas de imagen y escriba Python dentro de napari.',
    audience: 'Investigadores que analizan imágenes de microscopía en napari y quieren saber qué hace un asistente local, qué exige y qué deja sin verificar.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis napari chat assistant',
    targetKeywords: [
      'análisis napari chat assistant',
      'napari chat assistant',
      'plugin de ia napari',
      'napari ollama',
      'llm local análisis de imágenes microscopía',
      'napari llama.cpp',
      'cuantificación de mielina napari',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistant permite pedir a un modelo local que inspeccione capas, ejecute herramientas de imagen y escriba Python dentro de napari.** **La comprobación exacta cubre arrays NumPy normales de hasta un millón de elementos; comprueba tú mismo los resultados mayores.**',
    quickAnswerTop: {
      es: {
        question: '¿napari Chat Assistant necesita una API en la nube?',
        answer: 'La configuración documentada no pide cuenta en la nube: se conecta a un servidor Ollama o llama.cpp que las instrucciones ejecutan en tu propio equipo.',
        bullets: [
          'Plugin gratuito con licencia MIT.',
          'Se instala con pip en el entorno Python que arranca napari.',
          'Necesita Python 3.11 o posterior y un servidor de modelos.',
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
        label: 'Antes de instalar napari Chat Assistant',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es napari Chat Assistant?',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'Instalación y requisitos',
        anchor: 'get-it',
      },
      {
        label: 'Ejecución de código, datos y privacidad',
        anchor: 'data',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant es un plugin que convierte peticiones en lenguaje normal en acciones de análisis de imagen o en Python dentro de napari.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes lo que quieres hacer con la imagen abierta y un modelo en tu equipo elige una herramienta o redacta código para que lo revises.',
          },
        ],
        items: [
          'Última versión: 3.0.0, con fecha 2 de diciembre de 2026, con soporte para llama.cpp y morfometría de fibras nerviosas.',
          'El propio paquete se clasifica como alfa.',
          'Por defecto selecciona un modelo de Ollama de 30.000 millones de parámetros; el desarrollador también probó otros menores como qwen2.5:7b.',
          'Autor: Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes: PromptQuorum no ha ejecutado el plugin ni juzgado la exactitud de ningún análisis. Esta página no equivale a una validación científica o médica.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar napari Chat Assistant',
        content: '**Antes de instalar, prevé el servidor de modelos y la revisión de resultados.**',
        items: [
          'Modelo: el predeterminado es grande; comprueba que tu hardware puede con él o elige uno menor.',
          'Código: las acciones integradas pueden ejecutarse directamente desde la petición, así que trabaja con copias.',
          'Resultados: verifica cada medida antes de usarla.',
          'Entorno: el plugin debe instalarse donde se ejecuta napari.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: '¿Qué es napari Chat Assistant?',
        content: [
          '**El asistente lee el contexto de capas del visor y luego llama a una herramienta integrada o propone Python.** Hay inspección, umbrales, reducción de ruido, limpieza de máscaras, medidas y proyecciones. Una biblioteca de Actions y Shortcuts guarda pasos repetibles, y un modo agente experimental permite hasta tres llamadas al modelo por petición.',
          'La versión 3.0.0 añade un flujo para fibras nerviosas que usa el plugin aparte Myelin Quantifier: propone un contorno de nervio para editar, informa del número de fibras y la razón g y exporta a CSV. SAM2 y la entrada de voz son opcionales. Consulta el [registro de cambios](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Instalación y requisitos',
        content: [
          '**Se instala con un comando pip, más un servidor de modelos que ejecutas por separado.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Instalación',
            Detalles: '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            Elemento: 'Abrir',
            Detalles: 'Plugins, Chat Assistant, Local Chat Assistant',
          },
          {
            Elemento: 'Python',
            Detalles: '3.11 o posterior, mismo entorno que napari',
          },
          {
            Elemento: 'Servidor de modelos',
            Detalles: 'Ollama o llama.cpp',
          },
          {
            Elemento: 'Precio y licencia',
            Detalles: 'gratis, MIT',
          },
          {
            Elemento: 'Página del plugin',
            Detalles: '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            Elemento: 'Paquete',
            Detalles: '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            Elemento: 'Código fuente',
            Detalles: '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            Elemento: 'Política de privacidad',
            Detalles: 'no se encontró ninguna para el plugin',
          },
        ],
        note: 'Los ajustes de conexión están en el [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme); las notas de modelos del desarrollador ([tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)) no son un benchmark.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Ejecución de código, datos y privacidad',
        content: [
          '**El código generado no se ejecuta solo por aparecer en el chat: lo revisas y pulsas Run Code, y entonces corre dentro de napari.** Un código fallido puede dejar cambios parciales, que el plugin no revierte automáticamente.',
          'Según la [guía de usuario](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md), el resto del código se informa como terminado pero sin verificar salvo que exista una regla específica, y la respuesta final del modelo no demuestra el éxito. En modo agente, el código generado solo queda pendiente de revisión.',
          'Las peticiones van a la dirección de servidor que fijes; las documentadas son localhost. Otra máquina recibiría tus peticiones y el contexto de capas. Las [notas de diseño](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md) dicen que la telemetría se guarda en local, está desactivada por defecto y no hay servidor central de analíticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son datos de los documentos del proyecto. PromptQuorum no ha auditado el código ni el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de napari en investigación** que quieren ayuda para redactar pasos de análisis y pueden revisar el resultado.',
          '**Laboratorios que guardan las imágenes en sus equipos** y pueden ejecutar un modelo local.',
          '**No para uso desatendido ni clínico:** el estado alfa y la verificación limitada lo desaconsejan.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            Herramienta: '[AIPOCH Open-Science](/es/power-local-llm/aipoch-open-science-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'gratis / Apache-2.0',
            'Diferencia clave': 'Banco de investigación donde un agente ejecuta Python y R, sin relación con napari',
          },
          {
            Herramienta: '[BambooAI](/es/power-local-llm/bambooai-review)',
            Plataformas: 'Mac, Windows, Linux (Docker)',
            'Precio / licencia': 'freemium / MIT',
            'Diferencia clave': 'Análisis de tablas con un modelo que escribe y ejecuta Python',
          },
        ],
        note: 'Ninguno se comparó con el plugin en la misma tarea; resuelven otras partes del análisis de investigación.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Solo trabaja con imágenes?',
            a: 'Gira en torno a las capas de napari: imágenes, etiquetas, puntos y formas. Según las notas del desarrollador, no adjunta imágenes al modelo.',
          },
          {
            q: '¿Puedo usar un modelo de visión?',
            a: 'El desarrollador cita uno probado solo en chat, porque el plugin no le envía imágenes por ahora.',
          },
          {
            q: '¿Puedo detener una petición larga?',
            a: 'Sí, Stop pide la cancelación; los cambios ya aplicados se quedan y una llamada al modelo puede seguir hasta responder.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'napari Chat Assistant merece una prueba si ya trabajas en napari y quieres que un modelo local redacte y ejecute pasos que vas a revisar. Descártalo si necesitas resultados validados sin comprobarlos. Es un proyecto en fase alfa de un solo desarrollador, y aquí no se probaron ni su exactitud ni su velocidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio en GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant): README y licencia.',
          '[Guía de usuario](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md): modos, ejecución de código y límites de verificación.',
          '[Registro de cambios](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md): versión 3.0.0, 2 de diciembre de 2026.',
          '[Página en PyPI](https://pypi.org/project/napari-chat-assistant/): versiones publicadas.',
          '[Notas de diseño](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md): telemetría y arquitectura.',
          '[Modelos probados](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md): observaciones del desarrollador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de AIPOCH Open-Science](/es/power-local-llm/aipoch-open-science-review): banco de investigación con agente.',
          '[Análisis de BambooAI](/es/power-local-llm/bambooai-review): análisis de datos con Python visible.',
          '[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local.',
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
    title: 'napari Chat Assistant: ajuda de IA local para microscopia',
    seoTitle: 'napari Chat Assistant: ajuda de IA local para microscopia',
    intro: 'O [napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) é um plugin sob licença MIT que adiciona um painel de chat ao visualizador de imagens napari e o comanda com um modelo local do Ollama ou llama.cpp. Quem desenvolve é Wulin Teo. Esta análise se baseia no repositório, no guia do usuário, no changelog e no PyPI; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'napari Chat Assistant deixa um modelo local inspecionar camadas, executar ferramentas de imagem e escrever Python dentro do napari.',
    twitterDescription: 'napari Chat Assistant deixa um modelo local inspecionar camadas, executar ferramentas de imagem e escrever Python dentro do napari.',
    audience: 'Pesquisadores que analisam imagens de microscopia no napari e querem saber o que um assistente local faz, exige e deixa sem verificar.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise napari chat assistant',
    targetKeywords: [
      'análise napari chat assistant',
      'napari chat assistant',
      'plugin de ia napari',
      'napari ollama',
      'llm local análise de imagens microscopia',
      'napari llama.cpp',
      'quantificação de mielina napari',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**O napari Chat Assistant permite pedir a um modelo local que inspecione camadas, execute ferramentas de imagem e escreva Python dentro do napari.** **A verificação exata cobre arrays NumPy comuns de até um milhão de elementos; confira você mesmo os resultados maiores.**',
    quickAnswerTop: {
      pt: {
        question: 'O napari Chat Assistant precisa de uma API na nuvem?',
        answer: 'A configuração documentada não pede conta na nuvem: ele se conecta a um servidor Ollama ou llama.cpp que as instruções executam na sua máquina.',
        bullets: [
          'Plugin gratuito sob licença MIT.',
          'Instalado com pip no ambiente Python que abre o napari.',
          'Exige Python 3.11 ou mais novo e um servidor de modelos.',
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
        label: 'Antes de instalar o napari Chat Assistant',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o napari Chat Assistant?',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'Instalação e requisitos',
        anchor: 'get-it',
      },
      {
        label: 'Execução de código, dados e privacidade',
        anchor: 'data',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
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
            text: 'O napari Chat Assistant é um plugin que transforma pedidos em linguagem comum em ações de análise de imagem ou em Python no napari.',
          },
          {
            type: 'plain-terms',
            text: 'Você escreve o que quer fazer com a imagem aberta e um modelo no seu computador escolhe uma ferramenta ou rascunha código para você conferir.',
          },
        ],
        items: [
          'Versão mais recente: 3.0.0, datada de 2 de dezembro de 2026, com suporte ao llama.cpp e morfometria de fibras nervosas.',
          'O próprio pacote se classifica como alfa.',
          'Por padrão ele seleciona um modelo do Ollama com 30 bilhões de parâmetros; o desenvolvedor também experimentou menores, como qwen2.5:7b.',
          'Autor: Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes: o PromptQuorum não executou o plugin nem julgou a exatidão de nenhuma análise. Esta página não equivale a validação científica ou médica.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o napari Chat Assistant',
        content: '**Planeje o servidor de modelos e a conferência dos resultados antes de instalar.**',
        items: [
          'Modelo: o padrão é grande; veja se seu hardware aguenta ou escolha um menor.',
          'Código: ações embutidas podem rodar direto a partir do pedido, então trabalhe em cópias.',
          'Resultados: confira cada medição antes de usar.',
          'Ambiente: o plugin precisa estar onde o napari roda.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'O que é o napari Chat Assistant?',
        content: [
          '**O assistente lê o contexto das camadas e então chama uma ferramenta embutida ou propõe Python.** Há inspeção, limiarização, redução de ruído, limpeza de máscaras, medições e projeções. Uma biblioteca de Actions e Shortcuts guarda passos repetíveis, e um modo agente experimental permite até três chamadas ao modelo por pedido.',
          'A versão 3.0.0 adiciona um fluxo para fibras nervosas que usa o plugin separado Myelin Quantifier: propõe um contorno do nervo para editar, informa a contagem de fibras e a razão g e exporta CSV. SAM2 e entrada por voz são opcionais. Veja o [changelog](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Instalação e requisitos',
        content: [
          '**A instalação é um comando pip, mais um servidor de modelos que você executa à parte.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Instalação',
            Detalhes: '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            Item: 'Abrir',
            Detalhes: 'Plugins, Chat Assistant, Local Chat Assistant',
          },
          {
            Item: 'Python',
            Detalhes: '3.11 ou mais novo, mesmo ambiente do napari',
          },
          {
            Item: 'Servidor de modelos',
            Detalhes: 'Ollama ou llama.cpp',
          },
          {
            Item: 'Preço e licença',
            Detalhes: 'grátis, MIT',
          },
          {
            Item: 'Página do plugin',
            Detalhes: '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            Item: 'Pacote',
            Detalhes: '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: 'nenhuma encontrada para o plugin',
          },
        ],
        note: 'Os ajustes de conexão estão no [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme); as notas de modelos do desenvolvedor ([tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)) não são um benchmark.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'Execução de código, dados e privacidade',
        content: [
          '**O código gerado não roda só por aparecer no chat: você revisa e clica em Run Code, e então ele é executado dentro do napari.** Código com falha pode deixar mudanças parciais, que o plugin não desfaz automaticamente.',
          'Segundo o [guia do usuário](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md), os demais códigos são informados como concluídos, porém não verificados, salvo regra específica, e a resposta final do modelo não comprova sucesso. No modo agente, o código gerado só fica aguardando revisão.',
          'Os pedidos vão para o endereço de servidor que você definir; os documentados são localhost. Outra máquina receberia seus pedidos e o contexto das camadas. As [notas de projeto](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md) dizem que a telemetria fica local, é desligada por padrão e não há servidor central de análises.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São informações dos documentos do projeto. O PromptQuorum não auditou o código nem o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Usuários do napari em pesquisa** que querem ajuda para montar passos de análise e conseguem conferir o resultado.',
          '**Laboratórios que mantêm as imagens nas próprias máquinas** e conseguem rodar um modelo local.',
          '**Não para uso sem supervisão ou clínico:** o estágio alfa e a verificação limitada pesam contra.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[AIPOCH Open-Science](/pt/power-local-llm/aipoch-open-science-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'grátis / Apache-2.0',
            'Principal diferença': 'Bancada de pesquisa em que um agente executa Python e R, sem ligação com o napari',
          },
          {
            Ferramenta: '[BambooAI](/pt/power-local-llm/bambooai-review)',
            Plataformas: 'Mac, Windows, Linux (Docker)',
            'Preço / licença': 'freemium / MIT',
            'Principal diferença': 'Análise de tabelas com um modelo que escreve e executa Python',
          },
        ],
        note: 'Nenhum foi comparado ao plugin na mesma tarefa; eles resolvem outras partes da análise de pesquisa.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Ele trabalha só com imagens?',
            a: 'É construído em torno das camadas do napari: imagens, rótulos, pontos e formas. Segundo as notas do desenvolvedor, não anexa imagens ao modelo.',
          },
          {
            q: 'Posso usar um modelo de visão?',
            a: 'O desenvolvedor lista um testado apenas em chat, porque o plugin ainda não envia imagens a ele.',
          },
          {
            q: 'Dá para interromper um pedido longo?',
            a: 'Sim, Stop solicita o cancelamento; mudanças já aplicadas permanecem e uma chamada ao modelo pode continuar até responder.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O napari Chat Assistant vale um teste se você já trabalha no napari e quer que um modelo local rascunhe e execute passos que você vai conferir. Deixe de lado se precisa de resultados validados sem conferência. É um projeto alfa de um único desenvolvedor, e nem a exatidão nem a velocidade foram testadas aqui.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório no GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant): README e licença.',
          '[Guia do usuário](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md): modos, execução de código e limites de verificação.',
          '[Changelog](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md): versão 3.0.0, 2 de dezembro de 2026.',
          '[Página no PyPI](https://pypi.org/project/napari-chat-assistant/): versões publicadas.',
          '[Notas de projeto](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md): telemetria e arquitetura.',
          '[Modelos testados](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md): observações do desenvolvedor.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do AIPOCH Open-Science](/pt/power-local-llm/aipoch-open-science-review): bancada de pesquisa com agente.',
          '[Análise do BambooAI](/pt/power-local-llm/bambooai-review): análise de dados com Python visível.',
          '[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    title: 'napari Chat Assistant：顕微鏡のローカルAI',
    seoTitle: 'napari Chat Assistant：顕微鏡のローカルAI',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant)は、画像ビューアーnapariにチャットパネルを追加し、ローカルのOllamaまたはllama.cppのモデルで操作するMITライセンスのプラグインです。開発者はWulin Teo氏です。本レビューはリポジトリ、ユーザーガイド、変更履歴、PyPIの情報に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'napari Chat Assistantは、ローカルモデルにレイヤーの確認、画像ツールの実行、napari内でのPython記述を任せられます。要件と結果の確認方法を解説します。',
    twitterDescription: 'napari Chat Assistantは、ローカルモデルにレイヤーの確認、画像ツールの実行、napari内でのPython記述を任せられます。要件と結果の確認方法を解説します。',
    audience: 'napariで顕微鏡画像を解析し、ローカルモデルのアシスタントが何をし、何を必要とし、何を検証しないかを知りたい研究者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'napari chat assistant レビュー',
    targetKeywords: [
      'napari chat assistant レビュー',
      'napari chat assistant',
      'napari ai プラグイン',
      'napari ollama',
      'ローカルllm 顕微鏡 画像解析',
      'napari llama.cpp',
      'napari ミエリン 定量',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistantは、ローカルモデルにレイヤーの確認、画像ツールの実行、Pythonの作成をnapari上で依頼できるプラグインです。** **厳密な結果検証は100万要素以下の通常のNumPy配列が対象なので、それより大きい結果は自分で確認してください。**',
    quickAnswerTop: {
      ja: {
        question: 'napari Chat AssistantはクラウドAPIが必要ですか？',
        answer: '文書化された構成ではクラウドのアカウントは不要です。お使いのPCで動かすOllamaまたはllama.cppのサーバーに接続します。',
        bullets: [
          'MITライセンスの無料プラグイン。',
          'napariを起動するPython環境にpipでインストール。',
          'Python 3.11以上とモデルサーバーが必要。',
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
        label: 'napari Chat Assistantを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'napari Chat Assistantとは',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'インストールと動作要件',
        anchor: 'get-it',
      },
      {
        label: 'コード実行・データ・プライバシー',
        anchor: 'data',
      },
      {
        label: 'どんな人向けか',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistantは、日常の言葉の依頼をnapari上の画像解析操作やPythonに変えるプラグインです。',
          },
          {
            type: 'plain-terms',
            text: '開いている画像にしたいことを書くと、PC上のモデルがツールを選ぶか、確認用のコードを作ります。',
          },
        ],
        items: [
          '最新版は2026年12月2日付の3.0.0で、llama.cpp対応と神経線維の形態計測が追加されました。',
          'パッケージ自身がアルファ版と分類しています。',
          '初期状態では300億パラメータのOllamaモデルが選ばれます。開発者はqwen2.5:7bなどの小さいモデルも試しています。',
          '開発者：Wulin Teo氏。',
        ],
        callouts: [
          {
            type: 'note',
            text: '資料に基づくレビューです。PromptQuorumはプラグインを実行しておらず、解析の正確さは判断していません。このページは科学的・医学的な検証を意味しません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'napari Chat Assistantを入れる前に',
        content: '**導入前に、モデルサーバーと結果の確認方法を決めておきましょう。**',
        items: [
          'モデル：初期設定は大きいため、ハードウェアが対応できるか確認するか、小さいものを選びます。',
          'コード：組み込み操作は依頼から直接実行されることがあるので、大切なデータはコピーで作業します。',
          '結果：測定値は使う前に自分で確かめます。',
          '環境：napariが動く環境にプラグインを入れる必要があります。',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'napari Chat Assistantとは',
        content: [
          '**アシスタントはビューアーのレイヤー情報を読み、組み込みツールを呼ぶかPythonを提案します。** 確認、しきい値処理、ノイズ除去、マスク整理、計測、投影などがあります。ActionsとShortcutsのライブラリに繰り返し手順を保存でき、実験的なAgentモードは1回の依頼で最大3回モデルを呼び出します。',
          '3.0.0では別プラグインのMyelin Quantifierを使う神経線維の手順が加わりました。編集できる神経の輪郭を提案し、線維数とg比を報告してCSVに出力します。SAM2と音声入力は任意です。詳しくは[変更履歴](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md)を参照してください。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'インストールと動作要件',
        content: [
          '**pipコマンド1つでインストールし、モデルサーバーは別に起動します。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'インストール',
            '内容': '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            '項目': '起動',
            '内容': 'Plugins、Chat Assistant、Local Chat Assistant',
          },
          {
            '項目': 'Python',
            '内容': '3.11以上、napariと同じ環境',
          },
          {
            '項目': 'モデルサーバー',
            '内容': 'Ollamaまたはllama.cpp',
          },
          {
            '項目': '価格とライセンス',
            '内容': '無料、MIT',
          },
          {
            '項目': 'プラグインページ',
            '内容': '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            '項目': 'パッケージ',
            '内容': '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': 'プラグイン用は見つからず',
          },
        ],
        note: '接続設定は[README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme)にあります。開発者のモデルメモ（[tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)）はベンチマークではありません。',
      },
      dataPrivacy: {
        id: 'data',
        title: 'コード実行・データ・プライバシー',
        content: [
          '**生成されたコードは、チャットに表示されただけでは実行されません。確認してRun Codeを押すと、napari内で実行されます。** 失敗したコードは一部の変更を残すことがあり、自動では元に戻りません。',
          '[ユーザーガイド](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md)によると、その他のコードは専用の判定がない限り「完了・未検証」と表示され、モデルの最後の返答は成功の証明になりません。Agentモードでは生成コードは確認待ちになるだけです。',
          '依頼は設定したサーバーのアドレスに送られます。文書にある既定値はlocalhostです。別のマシンを指定すると、依頼とレイヤー情報がそこへ送られます。[設計メモ](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md)では、テレメトリーはローカル保存で既定はオフ、中央の分析サーバーはないとされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト文書の記述です。PromptQuorumはコードや通信を監査していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'どんな人向けか',
        items: [
          '**研究でnapariを使う人**で、解析手順の下書きを助けてほしく、出力を確認できる人。',
          '**画像を手元のPCに置きたい研究室**で、ローカルモデルを運用できるところ。',
          '**無人運用や臨床用途には向きません。** アルファ版であり、検証も限定的だからです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[AIPOCH Open-Science](/ja/power-local-llm/aipoch-open-science-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'エージェントがPythonとRを実行する研究ワークベンチ。napariとは別',
          },
          {
            'ツール': '[BambooAI](/ja/power-local-llm/bambooai-review)',
            '対応OS': 'Mac、Windows、Linux（Docker）',
            '価格／ライセンス': 'フリーミアム／MIT',
            '主な違い': 'モデルがPythonを書いて実行する表データ分析',
          },
        ],
        note: '同じ課題でプラグインと比較してはいません。研究解析の別の部分を担うツールです。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '画像データだけを扱いますか？',
            a: '画像、ラベル、点、図形などのnapariレイヤーを中心にしています。開発者のモデルメモによると、モデルに画像は添付しません。',
          },
          {
            q: '画像を理解するモデルは使えますか？',
            a: '開発者は視覚モデルをチャットでのみ試したとしています。現状では画像を送らないためです。',
          },
          {
            q: '長い処理は止められますか？',
            a: 'はい。Stopで中止を要求できます。適用済みの変更は残り、モデル呼び出しは応答まで計算を続けることがあります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'napari Chat Assistantは、すでにnapariを使い、ローカルモデルに解析手順を作らせて自分で確認したい人なら試す価値があります。確認なしで検証済みの結果が必要なら見送りましょう。一人の開発者によるアルファ版で、正確さも速度もここでは試していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GitHubリポジトリ](https://github.com/wulinteousa2-hash/napari-chat-assistant)：READMEとライセンス。',
          '[ユーザーガイド](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md)：各モード、コード実行、検証の限界。',
          '[変更履歴](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md)：バージョン3.0.0（2026年12月2日）。',
          '[PyPIのページ](https://pypi.org/project/napari-chat-assistant/)：公開されたリリース。',
          '[設計メモ](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md)：テレメトリーと構成。',
          '[試したモデル](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)：開発者の所感。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AIPOCH Open-Scienceレビュー](/ja/power-local-llm/aipoch-open-science-review)：研究用エージェント環境。',
          '[BambooAIレビュー](/ja/power-local-llm/bambooai-review)：Pythonが見えるデータ分析。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。',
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
    title: 'napari Chat Assistant：显微图像本地 AI',
    seoTitle: 'napari Chat Assistant：显微图像本地 AI',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) 是一个 MIT 许可证插件，为图像查看器 napari 增加聊天面板，用本地的 Ollama 或 llama.cpp 模型来操作它。开发者是 Wulin Teo。本评测依据代码仓库、用户指南、更新日志和 PyPI 记录；PromptQuorum 没有安装或测试过该插件。',
    metaDescription: 'napari Chat Assistant 让本地模型在 napari 中检查图层、运行图像工具并编写 Python。介绍使用要求与结果核对方式。',
    twitterDescription: 'napari Chat Assistant 让本地模型在 napari 中检查图层、运行图像工具并编写 Python。介绍使用要求与结果核对方式。',
    audience: '在 napari 中分析显微图像、想了解本地模型助手能做什么、需要什么、哪些结果未经核验的研究人员。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'napari chat assistant 评测',
    targetKeywords: [
      'napari chat assistant 评测',
      'napari chat assistant',
      'napari ai 插件',
      'napari ollama',
      '本地大模型 显微图像分析',
      'napari llama.cpp',
      'napari 髓鞘定量',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistant 让你在 napari 里请本地模型检查图层、运行图像工具和编写 Python。** **精确的结果核对涵盖不超过一百万个元素的普通 NumPy 数组，更大的结果请自行验证。**',
    quickAnswerTop: {
      zh: {
        question: 'napari Chat Assistant 需要云端 API 吗？',
        answer: '按文档的配置不需要云账号：它连接到在你自己电脑上运行的 Ollama 或 llama.cpp 服务器。',
        bullets: [
          'MIT 许可证的免费插件。',
          '用 pip 安装到启动 napari 的 Python 环境中。',
          '需要 Python 3.11 或更高版本和一个模型服务器。',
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
        label: '安装 napari Chat Assistant 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'napari Chat Assistant 是什么',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: '安装与系统要求',
        anchor: 'get-it',
      },
      {
        label: '代码执行、数据与隐私',
        anchor: 'data',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant 是一个插件，把自然语言请求变成 napari 中的图像分析操作或 Python 代码。',
          },
          {
            type: 'plain-terms',
            text: '你写下想对打开的图像做什么，电脑上的模型选择工具或起草代码供你检查。',
          },
        ],
        items: [
          '最新版本为 2026 年 12 月 2 日的 3.0.0，新增 llama.cpp 支持和神经纤维形态测量。',
          '软件包自行标注为 alpha 阶段。',
          '插件默认选用一个 300 亿参数的 Ollama 模型；开发者也试过 qwen2.5:7b 等较小的模型。',
          '作者：Wulin Teo。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于公开资料：PromptQuorum 没有运行插件，也未判断任何分析的准确性。本页不代表科学或医学验证。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 napari Chat Assistant 之前',
        content: '**安装前先安排好模型服务器和结果复核方式。**',
        items: [
          '模型：默认模型很大，请确认硬件能否运行，或换小一些的。',
          '代码：内置操作可能直接由你的请求执行，重要数据请用副本。',
          '结果：任何测量值使用前都要自己核对。',
          '环境：插件必须装在运行 napari 的环境里。',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'napari Chat Assistant 是什么',
        content: [
          '**助手读取查看器中的图层信息，然后调用内置工具或提出 Python 代码。** 内置功能包括检查、阈值、去噪、掩膜清理、测量和投影。Actions 和 Shortcuts 库保存可重复步骤，实验性的 Agent 模式每个请求最多调用模型三次。',
          '3.0.0 版加入神经纤维流程，使用单独的 Myelin Quantifier 插件：先给出可编辑的神经轮廓，再报告纤维数量和 g 比值，并导出 CSV。SAM2 和语音输入为可选项。见[更新日志](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '安装与系统要求',
        content: [
          '**一条 pip 命令即可安装，模型服务器需另行运行。**',
        ],
        columns: [
          '项目',
          '内容',
        ],
        rows: [
          {
            '项目': '安装',
            '内容': '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            '项目': '打开方式',
            '内容': 'Plugins、Chat Assistant、Local Chat Assistant',
          },
          {
            '项目': 'Python',
            '内容': '3.11 或更高，与 napari 同一环境',
          },
          {
            '项目': '模型服务器',
            '内容': 'Ollama 或 llama.cpp',
          },
          {
            '项目': '价格与许可证',
            '内容': '免费，MIT',
          },
          {
            '项目': '插件页面',
            '内容': '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            '项目': '软件包',
            '内容': '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            '项目': '源代码',
            '内容': '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            '项目': '隐私政策',
            '内容': '未找到针对该插件的政策',
          },
        ],
        note: '连接设置见 [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme)；开发者的模型记录（[tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)）并非基准测试。',
      },
      dataPrivacy: {
        id: 'data',
        title: '代码执行、数据与隐私',
        content: [
          '**生成的代码不会仅因出现在聊天里就运行：你审阅后点击 Run Code，它才在 napari 内执行。** 失败的代码可能留下部分改动，插件不会自动回滚。',
          '[用户指南](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md)称，其他代码若没有专门的判定规则，会报告为“已完成、未核验”，模型的最后回复也不能证明任务成功。Agent 模式下生成的代码只是等待审阅。',
          '请求发往你设置的服务器地址，文档中的默认地址是 localhost。若指向另一台机器，你的提示和图层信息会发到那里。[设计说明](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md)称遥测数据保存在本地、默认关闭，且没有中央分析后台。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自项目文档。PromptQuorum 未审计其代码或网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**做研究的 napari 用户**，希望有人帮忙起草分析步骤，并能自行核对输出。',
          '**把图像留在本机的实验室**，并能运行本地模型。',
          '**不适合无人值守或临床用途**：alpha 状态和有限的核验都不支持。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[AIPOCH Open-Science](/zh/power-local-llm/aipoch-open-science-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '代理运行 Python 和 R 的研究工作台，与 napari 无关',
          },
          {
            '工具': '[BambooAI](/zh/power-local-llm/bambooai-review)',
            '平台': 'Mac、Windows、Linux（Docker）',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '模型编写并运行 Python 的表格数据分析',
          },
        ],
        note: '以上工具没有与本插件做同任务对比；它们解决研究分析的不同环节。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它只处理图像吗？',
            a: '它围绕 napari 图层工作，如图像、标签、点和形状。按开发者的模型记录，不会把图像附给模型。',
          },
          {
            q: '能用看图模型吗？',
            a: '开发者称某个视觉模型只在聊天中试过，因为插件目前不向它发送图像。',
          },
          {
            q: '能停止耗时的请求吗？',
            a: '可以，Stop 会请求取消；已应用的改动会保留，模型调用可能继续计算到返回为止。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你本来就用 napari，希望本地模型起草并运行你会核对的分析步骤，napari Chat Assistant 值得一试。如果需要无需核对的验证结果，请跳过。它是单人开发的 alpha 项目，本文未测试其准确性和速度。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[GitHub 仓库](https://github.com/wulinteousa2-hash/napari-chat-assistant)：README 和许可证。',
          '[用户指南](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md)：各模式、代码执行和核验限制。',
          '[更新日志](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md)：3.0.0 版（2026 年 12 月 2 日）。',
          '[PyPI 页面](https://pypi.org/project/napari-chat-assistant/)：已发布版本。',
          '[设计说明](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md)：遥测与架构。',
          '[试用过的模型](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)：开发者的记录。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[AIPOCH Open-Science 评测](/zh/power-local-llm/aipoch-open-science-review)：带代理的研究工作台。',
          '[BambooAI 评测](/zh/power-local-llm/bambooai-review)：Python 过程可见的数据分析。',
          '[本地 AI 软件目录](/zh/directory)：完整的本地 AI 工具清单。',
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
    title: 'napari Chat Assistant: مساعد ذكاء محلي للمجهر',
    seoTitle: 'napari Chat Assistant: مساعد ذكاء محلي للمجهر',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant) إضافة برخصة MIT تضيف لوحة محادثة إلى عارض الصور napari وتتحكم فيه بنموذج محلي عبر Ollama أو llama.cpp. يطوّرها Wulin Teo. تستند هذه المراجعة إلى المستودع ودليل المستخدم وسجل التغييرات وPyPI، ولم يثبّتها PromptQuorum ولم يختبرها.',
    metaDescription: 'يتيح napari Chat Assistant لنموذج محلي فحص الطبقات وتشغيل أدوات الصور وكتابة Python داخل napari. المتطلبات وطرق التحقق من النتائج.',
    twitterDescription: 'يتيح napari Chat Assistant لنموذج محلي فحص الطبقات وتشغيل أدوات الصور وكتابة Python داخل napari. المتطلبات وطرق التحقق من النتائج.',
    audience: 'الباحثون الذين يحللون صور المجهر في napari ويريدون معرفة ما يفعله مساعد بنموذج محلي وما يحتاجه وما يتركه دون تحقق.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة napari chat assistant',
    targetKeywords: [
      'مراجعة napari chat assistant',
      'napari chat assistant',
      'إضافة ذكاء اصطناعي napari',
      'napari ollama',
      'نموذج محلي لتحليل صور المجهر',
      'napari llama.cpp',
      'قياس الميالين napari',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**تتيح napari Chat Assistant أن تطلب من نموذج محلي فحص الطبقات وتشغيل أدوات الصور وكتابة Python داخل napari.** **يغطي التحقق الدقيق من النتائج مصفوفات NumPy العادية حتى مليون عنصر، لذا تحقق بنفسك من النتائج الأكبر.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تحتاج napari Chat Assistant إلى واجهة سحابية؟',
        answer: 'لا يتطلب الإعداد الموثّق حساباً سحابياً: تتصل بخادم Ollama أو llama.cpp تشغّله التعليمات على جهازك.',
        bullets: [
          'إضافة مجانية برخصة MIT.',
          'تُثبَّت بأمر pip في بيئة Python التي تشغّل napari.',
          'تتطلب Python 3.11 أو أحدث وخادم نماذج.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت napari Chat Assistant',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هي napari Chat Assistant؟',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: 'التثبيت والمتطلبات',
        anchor: 'get-it',
      },
      {
        label: 'تشغيل الشيفرة والبيانات والخصوصية',
        anchor: 'data',
      },
      {
        label: 'لمن تناسب',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant إضافة تحوّل الطلبات بلغة عادية إلى إجراءات تحليل صور أو شيفرة Python داخل napari.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب ما تريد فعله بالصورة المفتوحة، فيختار نموذج على حاسوبك أداة أو يصوغ شيفرة تراجعها.',
          },
        ],
        items: [
          'أحدث إصدار: 3.0.0 بتاريخ 2 ديسمبر 2026، ويضيف دعم llama.cpp وقياس شكل الألياف العصبية.',
          'تصنّف الحزمة نفسها بأنها في مرحلة ألفا.',
          'تختار الإضافة افتراضياً نموذج Ollama بثلاثين مليار معامل، وجرّب المطوّر نماذج أصغر مثل qwen2.5:7b.',
          'المطوّر: Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر: لم يشغّل PromptQuorum الإضافة ولم يحكم على دقة أي تحليل. ولا تمثل هذه الصفحة اعتماداً علمياً أو طبياً.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت napari Chat Assistant',
        content: '**رتّب خادم النماذج وطريقة مراجعة النتائج قبل التثبيت.**',
        items: [
          'النموذج: الافتراضي كبير، فتأكد من قدرة عتادك أو اختر أصغر.',
          'الشيفرة: قد تعمل الإجراءات المدمجة مباشرة من طلبك، فاعمل على نسخ من بياناتك المهمة.',
          'النتائج: تحقّق من أي قياس بنفسك قبل استخدامه.',
          'البيئة: يجب تثبيت الإضافة حيث يعمل napari.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'ما هي napari Chat Assistant؟',
        content: [
          '**يقرأ المساعد سياق الطبقات في العارض ثم يستدعي أداة مدمجة أو يقترح شيفرة Python.** تشمل الأدوات الفحص والعتبات وإزالة الضوضاء وتنظيف الأقنعة والقياسات والإسقاطات. تحفظ مكتبة Actions وShortcuts الخطوات المتكررة، ويسمح وضع Agent التجريبي بثلاثة استدعاءات للنموذج على الأكثر لكل طلب.',
          'يضيف الإصدار 3.0.0 مساراً للألياف العصبية يستخدم إضافة Myelin Quantifier المنفصلة: يقترح حدّاً للعصب قابلاً للتعديل، ويذكر عدد الألياف ونسبة g، ويصدّر CSV. وتبقى SAM2 والإدخال الصوتي اختياريين. راجع [سجل التغييرات](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'التثبيت والمتطلبات',
        content: [
          '**التثبيت أمر pip واحد، إضافة إلى خادم نماذج تشغّله بنفسك.**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'التثبيت',
            'التفاصيل': '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            'البند': 'طريقة الفتح',
            'التفاصيل': 'Plugins ثم Chat Assistant ثم Local Chat Assistant',
          },
          {
            'البند': 'Python',
            'التفاصيل': '3.11 أو أحدث في بيئة napari نفسها',
          },
          {
            'البند': 'خادم النماذج',
            'التفاصيل': 'Ollama أو llama.cpp',
          },
          {
            'البند': 'السعر والرخصة',
            'التفاصيل': 'مجانية، MIT',
          },
          {
            'البند': 'صفحة الإضافة',
            'التفاصيل': '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            'البند': 'الحزمة',
            'التفاصيل': '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': 'لم يُعثر على سياسة خاصة بالإضافة',
          },
        ],
        note: 'إعدادات الاتصال في [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme)، وملاحظات المطوّر عن النماذج ([tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md)) ليست اختبار أداء.',
      },
      dataPrivacy: {
        id: 'data',
        title: 'تشغيل الشيفرة والبيانات والخصوصية',
        content: [
          '**لا تعمل الشيفرة المولّدة لمجرد ظهورها في المحادثة: تراجعها وتضغط Run Code فتُنفَّذ داخل napari.** وقد تترك الشيفرة الفاشلة تغييرات جزئية لا تتراجع عنها الإضافة تلقائياً.',
          'بحسب [دليل المستخدم](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md) تُبلَّغ الشيفرة الأخرى على أنها انتهت دون تحقق ما لم توجد قاعدة خاصة بالمهمة، ولا يُعد رد النموذج الأخير دليلاً على النجاح. وفي وضع Agent تُجهَّز الشيفرة المولّدة للمراجعة فقط.',
          'تذهب الطلبات إلى عنوان الخادم الذي تحدده، والعناوين الموثّقة هي localhost. توجيهها إلى جهاز آخر يرسل طلباتك وسياق الطبقات إليه. تقول [ملاحظات التصميم](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md) إن القياسات محفوظة محلياً ومعطّلة افتراضياً ولا يوجد خادم تحليلات مركزي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه المعلومات من وثائق المشروع. لم يدقّق PromptQuorum الشيفرة ولا حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن تناسب',
        items: [
          '**مستخدمو napari في البحث** الذين يريدون عوناً في صياغة خطوات التحليل ويستطيعون مراجعة الناتج.',
          '**المختبرات التي تبقي الصور على أجهزتها** وتستطيع تشغيل نموذج محلي.',
          '**لا تناسب الاستخدام دون إشراف أو السريري:** فحالة ألفا والتحقق المحدود لا يدعمان ذلك.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'الأنظمة',
          'السعر / الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'الأداة': '[AIPOCH Open-Science](/ar/power-local-llm/aipoch-open-science-review)',
            'الأنظمة': 'Mac، Windows، Linux',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'منصة بحث ينفّذ فيها وكيل Python وR، ولا ترتبط بـ napari',
          },
          {
            'الأداة': '[BambooAI](/ar/power-local-llm/bambooai-review)',
            'الأنظمة': 'Mac، Windows، Linux (Docker)',
            'السعر / الرخصة': 'مجاني مع ميزات مدفوعة / MIT',
            'الفرق الأساسي': 'تحليل جداول يكتب فيه النموذج Python وينفّذها',
          },
        ],
        note: 'لم يُقارَن أي منهما بالإضافة على المهمة نفسها، فكل منهما يغطي جانباً آخر من التحليل البحثي.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تعمل مع الصور فقط؟',
            a: 'تقوم على طبقات napari مثل الصور والتسميات والنقاط والأشكال. وبحسب ملاحظات المطوّر لا تُرفق الصور بالنموذج.',
          },
          {
            q: 'هل أستطيع استخدام نموذج يفهم الصور؟',
            a: 'يذكر المطوّر نموذج رؤية جُرّب في المحادثة فقط، لأن الإضافة لا ترسل إليه صوراً حالياً.',
          },
          {
            q: 'هل يمكن إيقاف طلب طويل؟',
            a: 'نعم، يطلب زر Stop الإلغاء، وتبقى التغييرات المطبّقة، وقد يستمر استدعاء النموذج حتى يعود.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'تستحق napari Chat Assistant التجربة إن كنت تعمل في napari أصلاً وتريد نموذجاً محلياً يصوغ خطوات التحليل وينفّذها وأنت تراجعها. تجنّبها إن كنت تحتاج نتائج معتمدة دون مراجعة. إنها مشروع ألفا لمطوّر واحد، ولم تُختبر هنا دقتها ولا سرعتها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant): ملف README والرخصة.',
          '[دليل المستخدم](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md): الأوضاع وتنفيذ الشيفرة وحدود التحقق.',
          '[سجل التغييرات](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md): الإصدار 3.0.0، 2 ديسمبر 2026.',
          '[صفحة PyPI](https://pypi.org/project/napari-chat-assistant/): الإصدارات المنشورة.',
          '[ملاحظات التصميم](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md): القياسات والبنية.',
          '[النماذج المجرّبة](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md): ملاحظات المطوّر.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة AIPOCH Open-Science](/ar/power-local-llm/aipoch-open-science-review): منصة بحث بوكيل.',
          '[مراجعة BambooAI](/ar/power-local-llm/bambooai-review): تحليل بيانات مع Python ظاهرة.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'napari Chat Assistant: 현미경 이미지용 로컬 AI',
    seoTitle: 'napari Chat Assistant: 현미경 이미지용 로컬 AI',
    intro: '[napari Chat Assistant](https://napari-hub.org/plugins/napari-chat-assistant)는 이미지 뷰어 napari에 채팅 패널을 추가하고 로컬 Ollama 또는 llama.cpp 모델로 조작하는 MIT 라이선스 플러그인입니다. 개발자는 Wulin Teo입니다. 이 리뷰는 저장소, 사용자 가이드, 변경 기록, PyPI 정보를 근거로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'napari Chat Assistant는 로컬 모델이 napari 안에서 레이어를 살피고 이미지 도구를 실행하며 Python을 작성하게 합니다. 요구 사항과 결과 확인 방법을 다룹니다.',
    twitterDescription: 'napari Chat Assistant는 로컬 모델이 napari 안에서 레이어를 살피고 이미지 도구를 실행하며 Python을 작성하게 합니다. 요구 사항과 결과 확인 방법을 다룹니다.',
    audience: 'napari에서 현미경 이미지를 분석하며, 로컬 모델 도우미가 무엇을 하고 필요로 하며 무엇을 검증하지 않는지 알고 싶은 연구자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'napari chat assistant 리뷰',
    targetKeywords: [
      'napari chat assistant 리뷰',
      'napari chat assistant',
      'napari ai 플러그인',
      'napari ollama',
      '로컬 llm 현미경 이미지 분석',
      'napari llama.cpp',
      'napari 수초 정량화',
    ],
    current_models_mentioned: [
      'nemotron-cascade-2:30b',
      'qwen2.5:7b',
    ],
    current_hardware_mentioned: [
      'Workstation',
    ],
    leadAnswerBlock: '**napari Chat Assistant는 로컬 모델에게 napari 안에서 레이어 확인, 이미지 도구 실행, Python 작성을 요청할 수 있게 해 줍니다.** **정확한 결과 검증은 100만 개 이하 요소의 일반 NumPy 배열을 대상으로 하므로, 더 큰 결과는 직접 확인하세요.**',
    quickAnswerTop: {
      ko: {
        question: 'napari Chat Assistant에 클라우드 API가 필요합니까?',
        answer: '문서의 설정 방식에서는 클라우드 계정이 필요 없습니다. 사용자 컴퓨터에서 실행하는 Ollama 또는 llama.cpp 서버에 연결합니다.',
        bullets: [
          'MIT 라이선스의 무료 플러그인입니다.',
          'napari를 실행하는 Python 환경에 pip로 설치합니다.',
          'Python 3.11 이상과 모델 서버가 필요합니다.',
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
        label: 'napari Chat Assistant 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'napari Chat Assistant란 무엇입니까',
        anchor: 'what-is-napari-chat-assistant',
      },
      {
        label: '설치와 요구 사항',
        anchor: 'get-it',
      },
      {
        label: '코드 실행, 데이터, 개인정보',
        anchor: 'data',
      },
      {
        label: '어떤 사람에게 맞습니까',
        anchor: 'who-should-use',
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
            text: 'napari Chat Assistant는 일상 언어 요청을 napari의 이미지 분석 작업이나 Python 코드로 바꿔 주는 플러그인입니다.',
          },
          {
            type: 'plain-terms',
            text: '열린 이미지에 하고 싶은 일을 입력하면 컴퓨터의 모델이 도구를 고르거나 검토용 코드를 작성합니다.',
          },
        ],
        items: [
          '최신 버전은 2026년 12월 2일자 3.0.0이며 llama.cpp 지원과 신경섬유 형태 측정이 추가되었습니다.',
          '패키지는 스스로를 알파 단계로 분류합니다.',
          '플러그인은 기본으로 300억 파라미터 Ollama 모델을 선택하며, 개발자는 qwen2.5:7b 같은 작은 모델도 사용해 보았습니다.',
          '개발자: Wulin Teo.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자료에 근거한 리뷰입니다. PromptQuorum은 플러그인을 실행하지 않았고 분석 정확성을 판단하지 않았습니다. 이 페이지는 과학적·의학적 검증을 의미하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'napari Chat Assistant 설치 전 확인',
        content: '**설치 전에 모델 서버와 결과 확인 방법을 정하십시오.**',
        items: [
          '모델: 기본 모델이 크므로 하드웨어가 감당하는지 확인하거나 더 작은 것을 고르십시오.',
          '코드: 내장 작업은 요청만으로 바로 실행될 수 있으니 중요한 데이터는 사본으로 작업하십시오.',
          '결과: 측정값은 사용하기 전에 직접 확인하십시오.',
          '환경: 플러그인은 napari가 실행되는 환경에 설치해야 합니다.',
        ],
      },
      overview: {
        id: 'what-is-napari-chat-assistant',
        title: 'napari Chat Assistant란 무엇입니까',
        content: [
          '**도우미는 뷰어의 레이어 정보를 읽고 내장 도구를 호출하거나 Python을 제안합니다.** 확인, 임계값 처리, 노이즈 제거, 마스크 정리, 측정, 투영 기능이 있습니다. Actions와 Shortcuts 라이브러리에 반복 작업을 저장하며, 실험적 Agent 모드는 요청당 최대 세 번 모델을 호출합니다.',
          '3.0.0 버전은 별도 플러그인 Myelin Quantifier를 사용하는 신경섬유 작업 흐름을 추가했습니다. 편집 가능한 신경 윤곽을 제안하고 섬유 수와 g-ratio를 보고하며 CSV로 내보냅니다. SAM2와 음성 입력은 선택 사항입니다. [변경 기록](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md)을 참고하십시오.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치와 요구 사항',
        content: [
          '**pip 명령 하나로 설치하고, 모델 서버는 따로 실행합니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '설치',
            '내용': '`python -m pip install --upgrade napari-chat-assistant`',
          },
          {
            '항목': '여는 방법',
            '내용': 'Plugins, Chat Assistant, Local Chat Assistant',
          },
          {
            '항목': 'Python',
            '내용': '3.11 이상, napari와 같은 환경',
          },
          {
            '항목': '모델 서버',
            '내용': 'Ollama 또는 llama.cpp',
          },
          {
            '항목': '가격과 라이선스',
            '내용': '무료, MIT',
          },
          {
            '항목': '플러그인 페이지',
            '내용': '[napari hub](https://napari-hub.org/plugins/napari-chat-assistant)',
          },
          {
            '항목': '패키지',
            '내용': '[PyPI](https://pypi.org/project/napari-chat-assistant/)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/wulinteousa2-hash/napari-chat-assistant)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '플러그인용 문서를 찾지 못함',
          },
        ],
        note: '연결 설정은 [README](https://github.com/wulinteousa2-hash/napari-chat-assistant#readme)에 있습니다. 개발자의 모델 메모([tested models](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md))는 벤치마크가 아닙니다.',
      },
      dataPrivacy: {
        id: 'data',
        title: '코드 실행, 데이터, 개인정보',
        content: [
          '**생성된 코드는 채팅에 표시되었다고 실행되지 않습니다. 검토한 뒤 Run Code를 누르면 napari 안에서 실행됩니다.** 실패한 코드는 일부 변경을 남길 수 있으며 자동으로 되돌리지 않습니다.',
          '[사용자 가이드](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md)에 따르면 다른 코드는 작업별 규칙이 없으면 완료되었지만 검증되지 않음으로 보고되며, 모델의 마지막 답변은 성공을 증명하지 않습니다. Agent 모드에서 생성 코드는 검토 대기 상태가 될 뿐입니다.',
          '요청은 설정한 서버 주소로 전송되며 문서의 주소는 localhost입니다. 다른 컴퓨터를 지정하면 요청과 레이어 정보가 그곳으로 갑니다. [설계 노트](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md)에 따르면 텔레메트리는 로컬에 저장되고 기본적으로 꺼져 있으며 중앙 분석 서버가 없습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 문서의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '어떤 사람에게 맞습니까',
        items: [
          '**연구에 napari를 쓰는 사용자** 중 분석 단계 초안에 도움이 필요하고 출력을 확인할 수 있는 분.',
          '**이미지를 자체 컴퓨터에 두는 연구실**로 로컬 모델을 운영할 수 있는 곳.',
          '**무인 또는 임상 용도에는 적합하지 않습니다.** 알파 상태이고 검증이 제한적이기 때문입니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[AIPOCH Open-Science](/ko/power-local-llm/aipoch-open-science-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '에이전트가 Python과 R을 실행하는 연구 워크벤치로 napari와는 별개',
          },
          {
            '도구': '[BambooAI](/ko/power-local-llm/bambooai-review)',
            '플랫폼': 'Mac, Windows, Linux (Docker)',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '모델이 Python을 작성해 실행하는 표 데이터 분석',
          },
        ],
        note: '같은 과제로 플러그인과 비교하지 않았으며, 연구 분석의 다른 부분을 다루는 도구입니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '이미지만 다룹니까?',
            a: '이미지, 라벨, 점, 도형 같은 napari 레이어를 중심으로 합니다. 개발자의 모델 메모에 따르면 모델에 이미지를 첨부하지 않습니다.',
          },
          {
            q: '이미지를 이해하는 모델을 쓸 수 있습니까?',
            a: '개발자는 비전 모델을 채팅에서만 시험했다고 적었는데, 현재 플러그인이 이미지를 보내지 않기 때문입니다.',
          },
          {
            q: '오래 걸리는 요청을 멈출 수 있습니까?',
            a: '예, Stop이 취소를 요청합니다. 이미 적용된 변경은 남고 모델 호출은 응답할 때까지 계산을 이어갈 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'napari Chat Assistant는 이미 napari를 쓰며 로컬 모델이 분석 단계를 만들고 실행하면 직접 확인할 분에게 시도해 볼 만합니다. 확인 없이 검증된 결과가 필요하면 건너뛰십시오. 한 명이 개발하는 알파 프로젝트이며 정확성과 속도는 여기서 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub 저장소](https://github.com/wulinteousa2-hash/napari-chat-assistant): README와 라이선스.',
          '[사용자 가이드](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/user-guide.md): 모드, 코드 실행, 검증 한계.',
          '[변경 기록](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/CHANGELOG.md): 버전 3.0.0(2026년 12월 2일).',
          '[PyPI 페이지](https://pypi.org/project/napari-chat-assistant/): 게시된 릴리스.',
          '[설계 노트](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/system-design.md): 텔레메트리와 구조.',
          '[시험한 모델](https://github.com/wulinteousa2-hash/napari-chat-assistant/blob/main/docs/tested_models.md): 개발자의 관찰.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[AIPOCH Open-Science 리뷰](/ko/power-local-llm/aipoch-open-science-review): 에이전트 연구 워크벤치.',
          '[BambooAI 리뷰](/ko/power-local-llm/bambooai-review): Python 과정이 보이는 데이터 분석.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
