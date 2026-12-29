// MiBee NVR Review
// Slug: mibee-nvr-review
// Sources read 2026-12-25, no hands-on testing: nvr.mickeybee.cn (home, privacy), github.com/Mi-Bee-Studio/MiBeeNvr (README, docs/en, releases). AGPL-3.0, no prices. No founder badge.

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
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://nvr.mickeybee.cn',
    nugget: {"angle": "cloud-free IP camera recording with built-in AI object detection in the browser", "fact": "MiBee NVR is an AGPL-3.0 network video recorder for RTSP and ONVIF cameras; recording runs on the server and the built-in AI detection runs in the browser that is watching.", "sourceUrl": "https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md", "readDate": "2026-12-25"},
    title: 'MiBee NVR Review: Cloud-Free IP Camera Recording With AI',
    seoTitle: 'MiBee NVR Review: Cloud-Free IP Camera Recording With AI',
    intro: 'MiBee NVR is an open-source network video recorder that runs on small ARM boards, NAS systems and PCs. Its built-in object detection does not run on the recorder: according to [the tuning guide](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), it runs in your browser and pauses when the tab is in the background. PromptQuorum has not installed or tested it.',
    metaDescription: 'MiBee NVR is an AGPL-3.0 network video recorder for RTSP and ONVIF cameras with a web interface and built-in AI object detection, no cloud needed.',
    twitterDescription: 'MiBee NVR is an AGPL-3.0 network video recorder for RTSP and ONVIF cameras with a web interface and built-in AI object detection, no cloud needed.',
    audience: 'Home users and small shops who want to record IP cameras on their own hardware and need to know how AI detection works.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR review',
    targetKeywords: [
      'MiBee NVR review',
      'mibee nvr',
      'mibeenvr',
      'self-hosted nvr raspberry pi',
      'nvr object detection',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR is an AGPL-3.0 network video recorder for RTSP and ONVIF cameras with a web interface.** **Recording runs on the server; the built-in AI detection runs in the browser that is watching.**',
    quickAnswerTop: {
      en: {
        question: 'Does MiBee NVR detect people around the clock?',
        answer: 'Not with the built-in detection alone. It runs in the browser and auto-pauses in a background tab. For analysis on a server, the project offers a separate companion called MiBeeVision.',
        bullets: [
          'Free and open source under AGPL-3.0.',
          'Installers for Windows, macOS and Linux packages.',
          'AI detection is off by default.',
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
        label: 'Before You Install MiBee NVR',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is MiBee NVR?',
        anchor: 'what-is-mibee-nvr',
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
            text: 'MiBee NVR is a self-hosted program that records network cameras and shows them in a web interface.',
          },
          {
            type: 'plain-terms',
            text: 'It turns a small computer at home into the recorder for your IP cameras, so footage is saved on your own disk.',
          },
        ],
        items: [
          'Maintenance: version [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) is dated 22 December 2026, so no stale-project warning applies.',
          'Cameras: RTSP, ONVIF, Xiaomi models and GB/T 28181 are listed.',
          'Home: a Home Assistant integration is included.',
          'Low-power hardware: the project names a Raspberry Pi 3B as its minimum baseline.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install MiBee NVR',
        content: [
          '**Decide where detection has to happen before you choose this recorder.**',
        ],
        items: [
          'Detection: the built-in YOLO11 detection runs [in the browser](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) and pauses when the tab is backgrounded. Do not plan alerts around it without an open viewer or a server companion.',
          'Companion: [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) is described as free, limited to one camera, CPU only, on Linux x86_64 or ARM64. It is a separate download.',
          'Desktop apps: they listen only on your own computer and skip the password there. Set a password before [opening access to the network](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md).',
          'Download on first use: the browser inference file of about 27 MB is fetched from a public CDN unless you set a mirror or copy it by hand.',
          'Law: filming neighbours or public space can breach data-protection rules. Check your local law before mounting cameras; this is not legal advice.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested MiBee NVR.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'What Is MiBee NVR?',
        content: [
          '**MiBee NVR is a single Go program with a built-in web interface.** It discovers ONVIF cameras, records them and serves live view and playback.',
          'The vendor footer on [nvr.mickeybee.cn](https://nvr.mickeybee.cn) names a company in Guangzhou. The site, partly in Chinese, showed version 0.17.0 when read, one release behind GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Pick the desktop installer, a Linux package or Docker.** The web interface uses port 9090.',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Website privacy page](https://nvr.mickeybee.cn/privacy)',
          },
          {
            Option: 'Windows',
            'How to get it': '[Setup .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'macOS 13+',
            'How to get it': '[Universal .dmg](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'Linux',
            'How to get it': '[deb and rpm packages](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'Docker',
            'How to get it': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            Option: 'Source code',
            'How to get it': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr), AGPL-3.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free',
          },
        ],
        note: 'The macOS guide says Gatekeeper may warn about an unidentified developer. Releases up to 0.10.1 were MIT-licensed.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The project documents these functions.**',
        ],
        items: [
          '**Recording:** continuous or adaptive, which the project says saves disk space in calm scenes.',
          '**Viewing:** WebRTC, HLS and other stream types, with a timeline for playback.',
          '**Smart home:** Home Assistant integration and MQTT.',
          '**Remote access:** via Tailscale, Cloudflare Tunnel, WireGuard or the built-in P2P client.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project describes it as self-hosted with no cloud required.** Recordings are stored on your machine; remote access, Xiaomi camera sign-in or external storage involve outside services.',
          'The privacy page covers the website, not the program: it describes first-party, cookie-free visit statistics.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Owners of small ARM boards or NAS boxes** who mainly need reliable recording.',
          '**Viewers with a dashboard left in the foreground** who want boxes around people and vehicles.',
          '**Not for you** if unattended AI alerts are the main requirement.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[Frigate](/power-local-llm/frigate-review)',
            'What it is': 'NVR with object detection on the server',
            'Choose it when': 'you want detection without an open browser',
          },
          {
            Tool: '[Viseron](/power-local-llm/viseron-review)',
            'What it is': 'Self-hosted NVR with computer-vision features',
            'Choose it when': 'you want configurable server-side detectors',
          },
          {
            Tool: '[LightNVR](/power-local-llm/lightnvr-review)',
            'What it is': 'Lightweight NVR with a web interface',
            'Choose it when': 'you want another small recorder',
          },
          {
            Tool: '[ZoneMinder](/power-local-llm/zoneminder-review)',
            'What it is': 'Long-established surveillance system',
            'Choose it when': 'you want a mature Linux setup',
          },
        ],
        note: 'We have not compared recording stability or detection accuracy.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is MiBee NVR free?',
            a: 'Yes, it is AGPL-3.0 software. Running it carries no licence obligations according to the project; distributing changed versions does.',
          },
          {
            q: 'Do I need a GPU?',
            a: 'No server GPU is listed as required. Browser detection can use WebGPU and otherwise falls back to the CPU.',
          },
          {
            q: 'Does it need the internet?',
            a: 'Recording is local. Downloading the program and the inference file needs a connection.',
          },
          {
            q: 'Which languages does the web interface have?',
            a: 'The README lists Chinese, English, Russian and Japanese.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MiBee NVR is worth a look if you want a small self-hosted recorder with installers for common systems. Do not treat the built-in detection as a round-the-clock alarm: it depends on an active browser tab.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), official website.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), installation, features and licence.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), where detection runs and when it pauses.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), desktop installers and access model.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), feature list and companion.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), release of 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Frigate Review](/power-local-llm/frigate-review), server-side detection.',
          '[LightNVR Review](/power-local-llm/lightnvr-review), a lightweight recorder.',
          '[Scrypted Review](/power-local-llm/scrypted-review), a camera platform with plugins.',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'MiBee NVR Review: Cloud-Free IP Camera Recording With AI',
      description: 'MiBee NVR is an AGPL-3.0 network video recorder for RTSP and ONVIF cameras with a web interface and built-in AI object detection, no cloud needed.',
      url: 'https://www.promptquorum.com/power-local-llm/mibee-nvr-review',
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
        audienceType: 'Home users and small shops who want to record IP cameras on their own hardware and need to know how AI detection works.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'MiBee NVR',
        },
        {
          '@type': 'Thing',
          name: 'Network video recorder',
        },
        {
          '@type': 'Thing',
          name: 'Object detection',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mibee-nvr-review',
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
          name: 'MiBee NVR Review',
          item: 'https://www.promptquorum.com/power-local-llm/mibee-nvr-review',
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
    title: 'MiBee NVR im Check: Kamera-Recorder ohne Cloud mit KI',
    seoTitle: 'MiBee NVR im Check: Kamera-Recorder ohne Cloud mit KI',
    intro: 'MiBee NVR ist ein quelloffener Netzwerk-Videorekorder für kleine ARM-Boards, NAS und PCs. Die eingebaute Objekterkennung läuft nicht auf dem Rekorder: Laut [Tuning-Anleitung](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) läuft sie in Ihrem Browser und pausiert, wenn der Tab im Hintergrund ist. PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'MiBee NVR ist ein AGPL-3.0-Netzwerkrekorder für RTSP- und ONVIF-Kameras mit Weboberfläche und integrierter KI-Objekterkennung, ganz ohne Cloud.',
    twitterDescription: 'MiBee NVR ist ein AGPL-3.0-Netzwerkrekorder für RTSP- und ONVIF-Kameras mit Weboberfläche und integrierter KI-Objekterkennung, ganz ohne Cloud.',
    audience: 'Privatnutzer und kleine Geschäfte, die IP-Kameras auf eigener Hardware aufzeichnen und wissen wollen, wie die KI-Erkennung arbeitet.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR Test',
    targetKeywords: [
      'MiBee NVR Test',
      'mibee nvr',
      'mibeenvr',
      'nvr raspberry pi selbst hosten',
      'nvr objekterkennung',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR ist ein Netzwerk-Videorekorder unter AGPL-3.0 für RTSP- und ONVIF-Kameras mit Weboberfläche.** **Die Aufzeichnung läuft auf dem Server, die eingebaute KI-Erkennung im zuschauenden Browser.**',
    quickAnswerTop: {
      de: {
        question: 'Erkennt MiBee NVR Personen rund um die Uhr?',
        answer: 'Mit der eingebauten Erkennung allein nicht. Sie läuft im Browser und pausiert im Hintergrund-Tab. Für die Analyse auf einem Server bietet das Projekt das separate Zusatzprogramm MiBeeVision an.',
        bullets: [
          'Kostenlos und quelloffen unter AGPL-3.0.',
          'Installer für Windows und macOS, Pakete für Linux.',
          'Die KI-Erkennung ist standardmäßig aus.',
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
        label: 'Bevor Sie MiBee NVR installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist MiBee NVR?',
        anchor: 'what-is-mibee-nvr',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die Software eignet',
        anchor: 'who-should-use',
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
            text: 'MiBee NVR ist ein selbst betriebenes Programm, das Netzwerkkameras aufzeichnet und im Browser anzeigt.',
          },
          {
            type: 'plain-terms',
            text: 'Es macht aus einem kleinen Rechner zu Hause den Rekorder für Ihre IP-Kameras; die Aufnahmen liegen auf Ihrer eigenen Festplatte.',
          },
        ],
        items: [
          'Pflege: Version [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) stammt vom 22. Dezember 2026, daher keine Warnung wegen Stillstands.',
          'Kameras: RTSP, ONVIF, Xiaomi-Modelle und GB/T 28181 sind genannt.',
          'Smart Home: eine Home-Assistant-Integration ist enthalten.',
          'Sparsame Hardware: Das Projekt nennt den Raspberry Pi 3B als Mindestbasis.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie MiBee NVR installieren',
        content: [
          '**Klären Sie vor der Wahl, wo die Erkennung laufen muss.**',
        ],
        items: [
          'Erkennung: Die eingebaute YOLO11-Erkennung läuft [im Browser](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) und pausiert im Hintergrund-Tab. Planen Sie ohne offene Ansicht oder Server-Zusatz keine Alarme damit.',
          'Zusatzprogramm: [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) wird als kostenlos beschrieben, auf eine Kamera begrenzt, nur CPU, für Linux x86_64 oder ARM64. Es ist ein eigener Download.',
          'Desktop-Apps: Sie sind nur auf dem eigenen Rechner erreichbar und verlangen dort kein Passwort. Setzen Sie eines, bevor Sie [den Zugriff im Netzwerk öffnen](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md).',
          'Nachladen: Die rund 27 MB große Inferenzdatei für den Browser kommt von einem öffentlichen CDN, sofern Sie keinen Spiegel setzen oder sie selbst kopieren.',
          'Recht: Das Filmen von Nachbarn oder öffentlichem Raum kann gegen Datenschutzrecht verstoßen. Prüfen Sie vor der Montage die Regeln an Ihrem Ort; dies ist keine Rechtsberatung.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat MiBee NVR weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'Was ist MiBee NVR?',
        content: [
          '**MiBee NVR ist ein einzelnes Go-Programm mit eingebauter Weboberfläche.** Es findet ONVIF-Kameras, zeichnet sie auf und bietet Live-Ansicht und Wiedergabe.',
          'Die Fußzeile von [nvr.mickeybee.cn](https://nvr.mickeybee.cn) nennt ein Unternehmen in Guangzhou. Die teils chinesische Seite zeigte beim Lesen Version 0.17.0, eine Version hinter GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Wählen Sie Desktop-Installer, Linux-Paket oder Docker.** Die Weboberfläche nutzt Port 9090.',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            Option: 'Datenschutz',
            Bezug: '[Datenschutzseite der Website](https://nvr.mickeybee.cn/privacy)',
          },
          {
            Option: 'Windows',
            Bezug: '[Setup-.exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'macOS 13+',
            Bezug: '[Universal-.dmg](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'Linux',
            Bezug: '[deb- und rpm-Pakete](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'Docker',
            Bezug: '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            Option: 'Quellcode',
            Bezug: '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr), AGPL-3.0',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos',
          },
        ],
        note: 'Laut macOS-Anleitung kann Gatekeeper vor einem nicht verifizierten Entwickler warnen. Versionen bis 0.10.1 standen unter MIT.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Das Projekt dokumentiert diese Funktionen.**',
        ],
        items: [
          '**Aufzeichnung:** durchgehend oder adaptiv; laut Projekt spart Letzteres bei ruhigen Szenen Speicher.',
          '**Ansicht:** WebRTC, HLS und weitere Streamarten, Wiedergabe über eine Zeitleiste.',
          '**Smart Home:** Home-Assistant-Integration und MQTT.',
          '**Fernzugriff:** über Tailscale, Cloudflare Tunnel, WireGuard oder den eingebauten P2P-Client.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Das Projekt beschreibt es als selbst betrieben ohne Cloud-Zwang.** Aufnahmen liegen auf Ihrem Rechner; Fernzugriff, die Xiaomi-Anmeldung oder externer Speicher beziehen fremde Dienste ein.',
          'Die Datenschutzseite betrifft die Website, nicht das Programm: Sie beschreibt eigene Besuchsstatistik ohne Cookies.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Besitzer kleiner ARM-Boards oder NAS**, die vor allem zuverlässig aufzeichnen wollen.',
          '**Wer ein Dashboard im Vordergrund offen lässt** und Rahmen um Personen und Fahrzeuge möchte.',
          '**Nichts für Sie**, wenn unbeaufsichtigte KI-Alarme die Hauptsache sind.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Programm',
          'Was es ist',
          'Passend, wenn',
        ],
        rows: [
          {
            Programm: '[Frigate](/de/power-local-llm/frigate-review)',
            'Was es ist': 'NVR mit Objekterkennung auf dem Server',
            'Passend, wenn': 'Erkennung ohne offenen Browser laufen soll',
          },
          {
            Programm: '[Viseron](/de/power-local-llm/viseron-review)',
            'Was es ist': 'Selbst gehosteter NVR mit Computer-Vision-Funktionen',
            'Passend, wenn': 'Sie serverseitige Detektoren konfigurieren wollen',
          },
          {
            Programm: '[LightNVR](/de/power-local-llm/lightnvr-review)',
            'Was es ist': 'Schlanker NVR mit Weboberfläche',
            'Passend, wenn': 'Sie einen weiteren kleinen Rekorder suchen',
          },
          {
            Programm: '[ZoneMinder](/de/power-local-llm/zoneminder-review)',
            'Was es ist': 'Seit Langem etabliertes Überwachungssystem',
            'Passend, wenn': 'Sie ein gereiftes Linux-System wollen',
          },
        ],
        note: 'Aufnahmestabilität und Erkennungsgenauigkeit haben wir nicht verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist MiBee NVR kostenlos?',
            a: 'Ja, es ist Software unter AGPL-3.0. Die bloße Nutzung bringt laut Projekt keine Lizenzpflichten mit sich, das Verbreiten geänderter Versionen schon.',
          },
          {
            q: 'Brauche ich eine GPU?',
            a: 'Eine Server-GPU ist nicht als Voraussetzung genannt. Die Browser-Erkennung kann WebGPU nutzen und weicht sonst auf die CPU aus.',
          },
          {
            q: 'Braucht es Internet?',
            a: 'Die Aufzeichnung ist lokal. Für den Download von Programm und Inferenzdatei ist eine Verbindung nötig.',
          },
          {
            q: 'Welche Sprachen hat die Oberfläche?',
            a: 'Die README nennt Chinesisch, Englisch, Russisch und Japanisch; Deutsch ist nicht aufgeführt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'MiBee NVR ist einen Blick wert, wenn Sie einen kleinen selbst betriebenen Rekorder mit Installern für gängige Systeme suchen. Die eingebaute Erkennung ist kein Alarm rund um die Uhr: Sie hängt an einem aktiven Browser-Tab.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), offizielle Website.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), Installation, Funktionen und Lizenz.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), Ort der Erkennung und Pausieren.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), Desktop-Installer und Zugriffsmodell.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), Funktionsliste und Zusatzprogramm.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), Version vom 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Frigate Review](/de/power-local-llm/frigate-review), Erkennung auf dem Server.',
          '[LightNVR Review](/de/power-local-llm/lightnvr-review), ein schlanker Rekorder.',
          '[Scrypted Review](/de/power-local-llm/scrypted-review), eine Kameraplattform mit Plugins.',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    title: 'MiBee NVR : enregistreur de caméras IP sans cloud, avec IA',
    seoTitle: 'MiBee NVR : enregistreur de caméras IP sans cloud, avec IA',
    intro: 'MiBee NVR est un enregistreur vidéo réseau open source pour petites cartes ARM, NAS et PC. Sa détection d’objets intégrée ne tourne pas sur l’enregistreur : selon [le guide de réglage](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), elle s’exécute dans votre navigateur et se met en pause quand l’onglet passe en arrière-plan. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'MiBee NVR est un enregistreur vidéo réseau AGPL-3.0 pour caméras RTSP et ONVIF, avec interface web et détection d’objets par IA intégrée, sans cloud.',
    twitterDescription: 'MiBee NVR est un enregistreur vidéo réseau AGPL-3.0 pour caméras RTSP et ONVIF, avec interface web et détection d’objets par IA intégrée, sans cloud.',
    audience: 'Particuliers et petits commerces qui enregistrent des caméras IP sur leur matériel et veulent comprendre la détection par IA.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis MiBee NVR',
    targetKeywords: [
      'avis MiBee NVR',
      'mibee nvr',
      'mibeenvr',
      'nvr auto-hébergé raspberry pi',
      'nvr détection d’objets',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR est un enregistreur vidéo réseau sous AGPL-3.0 pour caméras RTSP et ONVIF, avec interface web.** **L’enregistrement se fait sur le serveur, la détection intégrée dans le navigateur qui regarde.**',
    quickAnswerTop: {
      fr: {
        question: 'MiBee NVR détecte-t-il les personnes en permanence ?',
        answer: 'Pas avec la seule détection intégrée. Elle tourne dans le navigateur et se suspend dans un onglet en arrière-plan. Pour une analyse côté serveur, le projet propose un module séparé, MiBeeVision.',
        bullets: [
          'Gratuit et open source sous AGPL-3.0.',
          'Installateurs Windows et macOS, paquets Linux.',
          'La détection par IA est désactivée par défaut.',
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
        label: 'Avant d’installer MiBee NVR',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que MiBee NVR ?',
        anchor: 'what-is-mibee-nvr',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse l’outil',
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
            text: 'MiBee NVR est un programme auto-hébergé qui enregistre des caméras réseau et les affiche dans une interface web.',
          },
          {
            type: 'plain-terms',
            text: 'Il transforme un petit ordinateur chez vous en enregistreur pour vos caméras IP ; les images restent sur votre disque.',
          },
        ],
        items: [
          'Suivi : la version [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) date du 22 décembre 2026, aucun avertissement de projet inactif.',
          'Caméras : RTSP, ONVIF, modèles Xiaomi et GB/T 28181 sont cités.',
          'Maison connectée : une intégration Home Assistant est incluse.',
          'Matériel modeste : le projet cite le Raspberry Pi 3B comme base minimale.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer MiBee NVR',
        content: [
          '**Décidez où la détection doit se faire avant de choisir cet enregistreur.**',
        ],
        items: [
          'Détection : la détection YOLO11 intégrée tourne [dans le navigateur](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) et se suspend en arrière-plan. Ne comptez pas sur elle pour des alertes sans écran ouvert ni module serveur.',
          'Module : [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) est présenté comme gratuit, limité à une caméra, sur CPU, pour Linux x86_64 ou ARM64. C’est un téléchargement séparé.',
          'Applications de bureau : elles n’écoutent que sur votre ordinateur et n’y demandent pas de mot de passe. Définissez-en un avant [d’ouvrir l’accès au réseau](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md).',
          'Téléchargement ultérieur : le fichier d’inférence d’environ 27 Mo vient d’un CDN public, sauf miroir configuré ou copie manuelle.',
          'Droit : filmer des voisins ou l’espace public peut enfreindre la protection des données. Vérifiez les règles locales avant de poser des caméras ; ceci n’est pas un conseil juridique.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MiBee NVR.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'Qu’est-ce que MiBee NVR ?',
        content: [
          '**MiBee NVR est un programme Go unique avec interface web intégrée.** Il détecte les caméras ONVIF, les enregistre et propose direct et relecture.',
          'Le pied de page de [nvr.mickeybee.cn](https://nvr.mickeybee.cn) nomme une entreprise de Guangzhou. Le site, en partie en chinois, affichait la version 0.17.0, une de moins que GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Choisissez l’installateur de bureau, un paquet Linux ou Docker.** L’interface web utilise le port 9090.',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Page de confidentialité du site](https://nvr.mickeybee.cn/privacy)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Installateur .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'macOS 13+',
            'Comment l’obtenir': '[.dmg universel](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[Paquets deb et rpm](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr), AGPL-3.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit',
          },
        ],
        note: 'Le guide macOS indique que Gatekeeper peut signaler un développeur non identifié. Les versions jusqu’à 0.10.1 étaient sous MIT.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Le projet documente ces fonctions.**',
        ],
        items: [
          '**Enregistrement :** continu ou adaptatif, ce dernier économisant du disque dans les scènes calmes selon le projet.',
          '**Visionnage :** WebRTC, HLS et d’autres flux, avec une frise de relecture.',
          '**Domotique :** intégration Home Assistant et MQTT.',
          '**Accès distant :** via Tailscale, Cloudflare Tunnel, WireGuard ou le client P2P intégré.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**Le projet le décrit comme auto-hébergé, sans cloud obligatoire.** Les enregistrements sont sur votre machine ; l’accès distant, la connexion Xiaomi ou un stockage externe font intervenir des services tiers.',
          'La page de confidentialité concerne le site, pas le programme : elle décrit des statistiques de visite maison sans cookies.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’outil',
        items: [
          '**Les possesseurs de cartes ARM ou de NAS** qui veulent avant tout enregistrer.',
          '**Ceux qui laissent un tableau de bord au premier plan** et veulent des cadres sur les personnes et véhicules.',
          '**Pas pour vous** si des alertes IA sans surveillance sont essentielles.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c’est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[Frigate](/fr/power-local-llm/frigate-review)',
            'Ce que c’est': 'NVR avec détection d’objets sur le serveur',
            'À choisir si': 'la détection doit fonctionner sans navigateur ouvert',
          },
          {
            Outil: '[Viseron](/fr/power-local-llm/viseron-review)',
            'Ce que c’est': 'NVR auto-hébergé avec vision par ordinateur',
            'À choisir si': 'vous voulez configurer des détecteurs côté serveur',
          },
          {
            Outil: '[LightNVR](/fr/power-local-llm/lightnvr-review)',
            'Ce que c’est': 'NVR léger avec interface web',
            'À choisir si': 'vous cherchez un autre petit enregistreur',
          },
          {
            Outil: '[ZoneMinder](/fr/power-local-llm/zoneminder-review)',
            'Ce que c’est': 'Système de vidéosurveillance établi de longue date',
            'À choisir si': 'vous voulez une installation Linux éprouvée',
          },
        ],
        note: 'Nous n’avons comparé ni la stabilité d’enregistrement ni la précision de détection.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MiBee NVR est-il gratuit ?',
            a: 'Oui, c’est un logiciel sous AGPL-3.0. Selon le projet, l’utiliser n’impose rien ; diffuser des versions modifiées impose des obligations.',
          },
          {
            q: 'Faut-il un GPU ?',
            a: 'Aucun GPU serveur n’est indiqué comme requis. La détection dans le navigateur peut utiliser WebGPU, sinon le CPU.',
          },
          {
            q: 'Faut-il internet ?',
            a: 'L’enregistrement est local. Télécharger le programme et le fichier d’inférence demande une connexion.',
          },
          {
            q: 'Quelles langues propose l’interface ?',
            a: 'Le README cite chinois, anglais, russe et japonais ; le français n’y figure pas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MiBee NVR mérite un coup d’œil si vous cherchez un petit enregistreur auto-hébergé avec installateurs pour les systèmes courants. La détection intégrée n’est pas une alarme permanente : elle dépend d’un onglet actif.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), site officiel.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), installation, fonctions et licence.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), lieu de la détection et mise en pause.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), installateurs de bureau et accès.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), liste des fonctions et module.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), version du 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Frigate Review](/fr/power-local-llm/frigate-review), détection côté serveur.',
          '[LightNVR Review](/fr/power-local-llm/lightnvr-review), un enregistreur léger.',
          '[Scrypted Review](/fr/power-local-llm/scrypted-review), une plateforme caméra à extensions.',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    title: 'MiBee NVR: grabador de cámaras IP sin nube, con IA',
    seoTitle: 'MiBee NVR: grabador de cámaras IP sin nube, con IA',
    intro: 'MiBee NVR es un grabador de vídeo en red de código abierto para placas ARM pequeñas, NAS y PC. Su detección de objetos integrada no se ejecuta en el grabador: según [la guía de ajuste](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), funciona en tu navegador y se pausa cuando la pestaña está en segundo plano. PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'MiBee NVR es un grabador de vídeo en red AGPL-3.0 para cámaras RTSP y ONVIF con interfaz web y detección de objetos con IA integrada.',
    twitterDescription: 'MiBee NVR es un grabador de vídeo en red AGPL-3.0 para cámaras RTSP y ONVIF con interfaz web y detección de objetos con IA integrada.',
    audience: 'Usuarios domésticos y pequeños comercios que graban cámaras IP en su propio equipo y quieren saber cómo funciona la detección.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR opinión',
    targetKeywords: [
      'MiBee NVR opinión',
      'mibee nvr',
      'mibeenvr',
      'nvr autoalojado raspberry pi',
      'nvr detección de objetos',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR es un grabador de vídeo en red bajo AGPL-3.0 para cámaras RTSP y ONVIF, con interfaz web.** **La grabación se hace en el servidor; la detección integrada, en el navegador que mira.**',
    quickAnswerTop: {
      es: {
        question: '¿MiBee NVR detecta personas las 24 horas?',
        answer: 'No solo con la detección integrada. Funciona en el navegador y se pausa en una pestaña en segundo plano. Para analizar en un servidor, el proyecto ofrece un complemento aparte, MiBeeVision.',
        bullets: [
          'Gratis y de código abierto bajo AGPL-3.0.',
          'Instaladores para Windows y macOS, paquetes para Linux.',
          'La detección con IA viene desactivada.',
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
        label: 'Antes de instalar MiBee NVR',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es MiBee NVR?',
        anchor: 'what-is-mibee-nvr',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'A quién le conviene',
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
            text: 'MiBee NVR es un programa autoalojado que graba cámaras de red y las muestra en una interfaz web.',
          },
          {
            type: 'plain-terms',
            text: 'Convierte un ordenador pequeño en casa en el grabador de tus cámaras IP; las imágenes se guardan en tu propio disco.',
          },
        ],
        items: [
          'Mantenimiento: la versión [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) es del 22 de diciembre de 2026, así que no hay aviso de proyecto parado.',
          'Cámaras: se citan RTSP, ONVIF, modelos Xiaomi y GB/T 28181.',
          'Hogar: incluye integración con Home Assistant.',
          'Hardware modesto: el proyecto señala la Raspberry Pi 3B como base mínima.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar MiBee NVR',
        content: [
          '**Decide dónde debe hacerse la detección antes de elegir este grabador.**',
        ],
        items: [
          'Detección: la detección YOLO11 integrada funciona [en el navegador](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) y se pausa en segundo plano. No cuentes con ella para alertas sin un visor abierto o un complemento en servidor.',
          'Complemento: [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) se describe como gratuito, limitado a una cámara, solo CPU, en Linux x86_64 o ARM64. Se descarga aparte.',
          'Apps de escritorio: solo escuchan en tu equipo y allí no piden contraseña. Pon una antes de [abrir el acceso a la red](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md).',
          'Descarga posterior: el archivo de inferencia de unos 27 MB llega desde un CDN público, salvo que configures un espejo o lo copies a mano.',
          'Normativa: grabar a vecinos o la vía pública puede vulnerar la protección de datos. Revisa la ley de tu zona antes de instalar cámaras; esto no es asesoramiento legal.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MiBee NVR.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: '¿Qué es MiBee NVR?',
        content: [
          '**MiBee NVR es un único programa en Go con interfaz web integrada.** Descubre cámaras ONVIF, las graba y ofrece directo y reproducción.',
          'El pie de [nvr.mickeybee.cn](https://nvr.mickeybee.cn) nombra una empresa de Guangzhou. El sitio, en parte en chino, mostraba la versión 0.17.0, una por detrás de GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Elige el instalador de escritorio, un paquete Linux o Docker.** La interfaz web usa el puerto 9090.',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Página de privacidad del sitio](https://nvr.mickeybee.cn/privacy)',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[Instalador .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'Opción': 'macOS 13+',
            'Cómo obtenerlo': '[.dmg universal](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'Opción': 'Linux',
            'Cómo obtenerlo': '[Paquetes deb y rpm](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr), AGPL-3.0',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis',
          },
        ],
        note: 'La guía de macOS indica que Gatekeeper puede avisar de un desarrollador no identificado. Hasta la 0.10.1 la licencia era MIT.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**El proyecto documenta estas funciones.**',
        ],
        items: [
          '**Grabación:** continua o adaptativa; según el proyecto, esta ahorra disco en escenas tranquilas.',
          '**Visionado:** WebRTC, HLS y otros flujos, con línea de tiempo para reproducir.',
          '**Domótica:** integración con Home Assistant y MQTT.',
          '**Acceso remoto:** con Tailscale, Cloudflare Tunnel, WireGuard o el cliente P2P integrado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El proyecto lo describe como autoalojado y sin nube obligatoria.** Las grabaciones están en tu equipo; el acceso remoto, el inicio de sesión de Xiaomi o el almacenamiento externo implican servicios ajenos.',
          'La página de privacidad trata del sitio web, no del programa: describe estadísticas propias sin cookies.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene',
        items: [
          '**Quienes tienen placas ARM o un NAS** y sobre todo quieren grabar.',
          '**Quienes dejan un panel en primer plano** y quieren recuadros en personas y vehículos.',
          '**No es para ti** si lo principal son alertas de IA sin supervisión.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígela si',
        ],
        rows: [
          {
            Herramienta: '[Frigate](/es/power-local-llm/frigate-review)',
            'Qué es': 'NVR con detección de objetos en el servidor',
            'Elígela si': 'quieres detección sin navegador abierto',
          },
          {
            Herramienta: '[Viseron](/es/power-local-llm/viseron-review)',
            'Qué es': 'NVR autoalojado con visión por computador',
            'Elígela si': 'quieres configurar detectores en el servidor',
          },
          {
            Herramienta: '[LightNVR](/es/power-local-llm/lightnvr-review)',
            'Qué es': 'NVR ligero con interfaz web',
            'Elígela si': 'buscas otro grabador pequeño',
          },
          {
            Herramienta: '[ZoneMinder](/es/power-local-llm/zoneminder-review)',
            'Qué es': 'Sistema de vigilancia consolidado',
            'Elígela si': 'quieres una instalación Linux madura',
          },
        ],
        note: 'No hemos comparado la estabilidad de grabación ni la precisión de detección.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿MiBee NVR es gratis?',
            a: 'Sí, es software AGPL-3.0. Según el proyecto, usarlo no impone obligaciones; distribuir versiones modificadas sí.',
          },
          {
            q: '¿Necesito GPU?',
            a: 'No se indica que haga falta GPU en el servidor. La detección del navegador puede usar WebGPU y, si no, la CPU.',
          },
          {
            q: '¿Necesita internet?',
            a: 'La grabación es local. Descargar el programa y el archivo de inferencia requiere conexión.',
          },
          {
            q: '¿Qué idiomas tiene la interfaz?',
            a: 'El README cita chino, inglés, ruso y japonés; el español no aparece.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'MiBee NVR merece atención si buscas un grabador pequeño autoalojado con instaladores para los sistemas habituales. La detección integrada no es una alarma permanente: depende de una pestaña activa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), sitio oficial.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), instalación, funciones y licencia.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), dónde se detecta y cuándo se pausa.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), instaladores de escritorio y acceso.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), lista de funciones y complemento.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), versión del 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Frigate Review](/es/power-local-llm/frigate-review), detección en el servidor.',
          '[LightNVR Review](/es/power-local-llm/lightnvr-review), un grabador ligero.',
          '[Scrypted Review](/es/power-local-llm/scrypted-review), una plataforma de cámaras con plugins.',
          '[Directorio de software de IA local](/es/directory)',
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
    title: 'MiBee NVR: gravador de câmeras IP sem nuvem, com IA',
    seoTitle: 'MiBee NVR: gravador de câmeras IP sem nuvem, com IA',
    intro: 'O MiBee NVR é um gravador de vídeo em rede de código aberto para pequenas placas ARM, NAS e PCs. A detecção de objetos integrada não roda no gravador: segundo [o guia de ajuste](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), ela roda no seu navegador e pausa quando a aba fica em segundo plano. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'MiBee NVR é um gravador de vídeo em rede AGPL-3.0 para câmeras RTSP e ONVIF com interface web e detecção de objetos por IA integrada.',
    twitterDescription: 'MiBee NVR é um gravador de vídeo em rede AGPL-3.0 para câmeras RTSP e ONVIF com interface web e detecção de objetos por IA integrada.',
    audience: 'Usuários domésticos e pequenos comércios que gravam câmeras IP no próprio equipamento e querem entender a detecção por IA.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR análise',
    targetKeywords: [
      'MiBee NVR análise',
      'mibee nvr',
      'mibeenvr',
      'nvr auto-hospedado raspberry pi',
      'nvr detecção de objetos',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**O MiBee NVR é um gravador de vídeo em rede sob AGPL-3.0 para câmeras RTSP e ONVIF, com interface web.** **A gravação acontece no servidor; a detecção integrada, no navegador que assiste.**',
    quickAnswerTop: {
      pt: {
        question: 'O MiBee NVR detecta pessoas o tempo todo?',
        answer: 'Não apenas com a detecção integrada. Ela roda no navegador e pausa em uma aba em segundo plano. Para análise no servidor, o projeto oferece um complemento separado, o MiBeeVision.',
        bullets: [
          'Gratuito e de código aberto sob AGPL-3.0.',
          'Instaladores para Windows e macOS, pacotes para Linux.',
          'A detecção por IA vem desligada.',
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
        label: 'Antes de instalar o MiBee NVR',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o MiBee NVR?',
        anchor: 'what-is-mibee-nvr',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve',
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
            text: 'O MiBee NVR é um programa auto-hospedado que grava câmeras de rede e as mostra em uma interface web.',
          },
          {
            type: 'plain-terms',
            text: 'Ele transforma um computador pequeno em casa no gravador das suas câmeras IP; as imagens ficam no seu próprio disco.',
          },
        ],
        items: [
          'Manutenção: a versão [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) é de 22 de dezembro de 2026, portanto não há aviso de projeto parado.',
          'Câmeras: são citados RTSP, ONVIF, modelos Xiaomi e GB/T 28181.',
          'Casa: há integração com Home Assistant.',
          'Hardware modesto: o projeto aponta o Raspberry Pi 3B como base mínima.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o MiBee NVR',
        content: [
          '**Decida onde a detecção precisa acontecer antes de escolher este gravador.**',
        ],
        items: [
          'Detecção: a detecção YOLO11 integrada roda [no navegador](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) e pausa em segundo plano. Não conte com ela para alertas sem uma tela aberta ou um complemento no servidor.',
          'Complemento: o [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) é descrito como gratuito, limitado a uma câmera, só CPU, em Linux x86_64 ou ARM64. É um download separado.',
          'Apps de desktop: só escutam no seu computador e ali não pedem senha. Defina uma antes de [abrir o acesso à rede](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md).',
          'Download posterior: o arquivo de inferência de cerca de 27 MB vem de um CDN público, salvo se você configurar um espelho ou copiá-lo manualmente.',
          'Lei: filmar vizinhos ou áreas públicas pode violar regras de proteção de dados. Confira a lei local antes de instalar câmeras; isto não é aconselhamento jurídico.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MiBee NVR.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'O que é o MiBee NVR?',
        content: [
          '**O MiBee NVR é um único programa em Go com interface web integrada.** Ele descobre câmeras ONVIF, grava e oferece ao vivo e reprodução.',
          'O rodapé de [nvr.mickeybee.cn](https://nvr.mickeybee.cn) cita uma empresa de Guangzhou. O site, em parte em chinês, mostrava a versão 0.17.0, uma atrás do GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Escolha o instalador de desktop, um pacote Linux ou Docker.** A interface web usa a porta 9090.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Página de privacidade do site](https://nvr.mickeybee.cn/privacy)',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Instalador .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'Opção': 'macOS 13+',
            'Como obter': '[.dmg universal](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[Pacotes deb e rpm](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr), AGPL-3.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito',
          },
        ],
        note: 'O guia do macOS informa que o Gatekeeper pode alertar sobre desenvolvedor não identificado. Até a 0.10.1 a licença era MIT.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**O projeto documenta estas funções.**',
        ],
        items: [
          '**Gravação:** contínua ou adaptativa; segundo o projeto, esta economiza disco em cenas calmas.',
          '**Visualização:** WebRTC, HLS e outros fluxos, com linha do tempo para reprodução.',
          '**Automação:** integração com Home Assistant e MQTT.',
          '**Acesso remoto:** via Tailscale, Cloudflare Tunnel, WireGuard ou o cliente P2P integrado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O projeto o descreve como auto-hospedado, sem nuvem obrigatória.** As gravações ficam no seu equipamento; acesso remoto, login Xiaomi ou armazenamento externo envolvem serviços de terceiros.',
          'A página de privacidade trata do site, não do programa: descreve estatísticas próprias sem cookies.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem tem placas ARM ou NAS** e quer principalmente gravar.',
          '**Quem deixa um painel em primeiro plano** e quer marcações em pessoas e veículos.',
          '**Não é para você** se o principal são alertas de IA sem supervisão.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[Frigate](/pt/power-local-llm/frigate-review)',
            'O que é': 'NVR com detecção de objetos no servidor',
            'Escolha quando': 'a detecção precisa funcionar sem navegador aberto',
          },
          {
            Ferramenta: '[Viseron](/pt/power-local-llm/viseron-review)',
            'O que é': 'NVR auto-hospedado com visão computacional',
            'Escolha quando': 'você quer configurar detectores no servidor',
          },
          {
            Ferramenta: '[LightNVR](/pt/power-local-llm/lightnvr-review)',
            'O que é': 'NVR leve com interface web',
            'Escolha quando': 'você procura outro gravador pequeno',
          },
          {
            Ferramenta: '[ZoneMinder](/pt/power-local-llm/zoneminder-review)',
            'O que é': 'Sistema de vigilância consolidado',
            'Escolha quando': 'você quer uma instalação Linux madura',
          },
        ],
        note: 'Não comparamos estabilidade de gravação nem precisão de detecção.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MiBee NVR é gratuito?',
            a: 'Sim, é software AGPL-3.0. Segundo o projeto, usá-lo não impõe obrigações; distribuir versões modificadas impõe.',
          },
          {
            q: 'Preciso de GPU?',
            a: 'Não há GPU de servidor listada como obrigatória. A detecção no navegador pode usar WebGPU e, se não, a CPU.',
          },
          {
            q: 'Precisa de internet?',
            a: 'A gravação é local. Baixar o programa e o arquivo de inferência exige conexão.',
          },
          {
            q: 'Quais idiomas a interface tem?',
            a: 'O README cita chinês, inglês, russo e japonês; o português não aparece.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O MiBee NVR merece atenção se você quer um gravador pequeno e auto-hospedado com instaladores para os sistemas comuns. A detecção integrada não é um alarme permanente: depende de uma aba ativa.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), site oficial.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), instalação, funções e licença.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), onde a detecção roda e quando pausa.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), instaladores de desktop e acesso.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), lista de funções e complemento.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), versão de 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Frigate Review](/pt/power-local-llm/frigate-review), detecção no servidor.',
          '[LightNVR Review](/pt/power-local-llm/lightnvr-review), um gravador leve.',
          '[Scrypted Review](/pt/power-local-llm/scrypted-review), uma plataforma de câmeras com plugins.',
          '[Diretório de software de IA local](/pt/directory)',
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
    title: 'MiBee NVR：クラウド不要のAI対応カメラ録画',
    seoTitle: 'MiBee NVR：クラウド不要のAI対応カメラ録画',
    intro: 'MiBee NVRは、小型ARMボードやNAS、PCで動くオープンソースのネットワークビデオレコーダーです。内蔵の物体検出はレコーダー側ではなく、[調整ガイド](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md)によるとブラウザー上で動き、タブが背面になると一時停止します。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'MiBee NVRはRTSP/ONVIFカメラ向けのAGPL-3.0ネットワークビデオレコーダーで、Web画面と内蔵のAI物体検出を備え、クラウドは不要です。',
    twitterDescription: 'MiBee NVRはRTSP/ONVIFカメラ向けのAGPL-3.0ネットワークビデオレコーダーで、Web画面と内蔵のAI物体検出を備え、クラウドは不要です。',
    audience: '自分の機器でIPカメラを録画し、AI検出の仕組みを知りたい家庭や小規模店舗の方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR レビュー',
    targetKeywords: [
      'MiBee NVR レビュー',
      'mibee nvr',
      'mibeenvr',
      'nvr raspberry pi 自前運用',
      'nvr 物体検出',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVRは、RTSP・ONVIFカメラ向けのAGPL-3.0ネットワークビデオレコーダーで、Web画面を備えます。** **録画はサーバーで行い、内蔵のAI検出は視聴中のブラウザーで動きます。**',
    quickAnswerTop: {
      ja: {
        question: 'MiBee NVRは常時、人物を検出しますか？',
        answer: '内蔵検出だけではできません。ブラウザー上で動き、背面タブでは一時停止します。サーバーで解析する場合は、別配布の補助プログラムMiBeeVisionがあります。',
        bullets: [
          'AGPL-3.0の無料オープンソースです。',
          'WindowsとmacOSのインストーラー、Linuxパッケージがあります。',
          'AI検出は初期状態でオフです。',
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
        label: 'MiBee NVRを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'MiBee NVRとは',
        anchor: 'what-is-mibee-nvr',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '主な機能',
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
        label: '競合と代替手段',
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
            text: 'MiBee NVRは、ネットワークカメラを録画してWeb画面に表示する自前運用型のプログラムです。',
          },
          {
            type: 'plain-terms',
            text: '家の小さなコンピューターをIPカメラの録画機にでき、映像は自分のディスクに保存されます。',
          },
        ],
        items: [
          '保守状況：[0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)は2026年12月22日付けのため、更新停止の警告はありません。',
          '対応カメラ：RTSP、ONVIF、Xiaomi機、GB/T 28181が挙げられています。',
          'スマートホーム：Home Assistant連携があります。',
          '日本語画面：READMEはWeb画面の言語に日本語を挙げています。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MiBee NVRを導入する前に',
        content: [
          '**検出をどこで実行する必要があるかを先に決めてください。**',
        ],
        items: [
          '検出：内蔵のYOLO11検出は[ブラウザーで実行](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md)され、背面タブでは止まります。画面を開くかサーバー側の補助がなければ、通知用途に頼らないでください。',
          '補助プログラム：[MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md)は無料、カメラ1台まで、CPUのみ、Linux x86_64またはARM64向けと説明され、別途ダウンロードします。',
          'デスクトップ版：自分のPCからのみ接続でき、そこではパスワードを求めません。[ネットワークに公開する](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md)前に設定してください。',
          '追加ダウンロード：約27 MBの推論ファイルは、ミラー指定や手動コピーをしなければ公開CDNから取得します。',
          '法令：隣家や公道を撮影すると、個人情報やプライバシーの規則に抵触する場合があります。設置前に地域の法令を確認してください。これは法的助言ではありません。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはMiBee NVRをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'MiBee NVRとは',
        content: [
          '**MiBee NVRはWeb画面を内蔵した単一のGoプログラムです。** ONVIFカメラを検出して録画し、ライブ表示と再生ができます。',
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)のフッターには広州の企業名があります。一部中国語の同サイトは、確認時点でGitHubより1つ前の0.17.0を表示していました。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**デスクトップ用インストーラー、Linuxパッケージ、Dockerから選びます。** Web画面はポート9090です。',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            '項目': 'プライバシー',
            '入手先': '[サイトのプライバシーページ](https://nvr.mickeybee.cn/privacy)',
          },
          {
            '項目': 'Windows',
            '入手先': '[セットアップ.exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '項目': 'macOS 13以降',
            '入手先': '[ユニバーサル.dmg](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '項目': 'Linux',
            '入手先': '[debとrpmパッケージ](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '項目': 'Docker',
            '入手先': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr)、AGPL-3.0',
          },
          {
            '項目': '価格',
            '入手先': '無料',
          },
        ],
        note: 'macOSの説明では、Gatekeeperが未確認の開発元として警告する場合があります。0.10.1まではMITライセンスでした。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**プロジェクトは次の機能を記載しています。**',
        ],
        items: [
          '**録画：**常時録画と適応録画。後者は動きの少ない場面で容量を節約するとされます。',
          '**視聴：**WebRTCやHLSなどの配信形式と、再生用タイムライン。',
          '**連携：**Home AssistantとMQTT。',
          '**外部アクセス：**Tailscale、Cloudflare Tunnel、WireGuard、内蔵P2Pクライアント。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトは、クラウド不要の自前運用型と説明しています。** 録画は手元の機器に残ります。外部アクセス、Xiaomiのログイン、外部ストレージを使うと第三者のサービスが関わります。',
          'プライバシーページはプログラムではなくサイトが対象で、Cookieを使わない自社アクセス統計を説明しています。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**小型ARMボードやNASを持ち、**まず録画を重視する方。',
          '**画面を前面に出したままにでき、**人物や車両の枠表示を使いたい方。',
          '**無人でのAI通知が最重要の方には向きません。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替手段',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[Frigate](/ja/power-local-llm/frigate-review)',
            '概要': 'サーバー側で物体検出するNVR',
            '選ぶ場面': 'ブラウザーを開かずに検出したい',
          },
          {
            'ツール': '[Viseron](/ja/power-local-llm/viseron-review)',
            '概要': '画像認識機能を持つ自前運用NVR',
            '選ぶ場面': 'サーバー側の検出器を設定したい',
          },
          {
            'ツール': '[LightNVR](/ja/power-local-llm/lightnvr-review)',
            '概要': 'Web画面を持つ軽量NVR',
            '選ぶ場面': '別の小型レコーダーを探している',
          },
          {
            'ツール': '[ZoneMinder](/ja/power-local-llm/zoneminder-review)',
            '概要': '長く使われている監視システム',
            '選ぶ場面': '成熟したLinux環境がほしい',
          },
        ],
        note: '録画の安定性や検出精度は比較していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MiBee NVRは無料ですか？',
            a: 'はい、AGPL-3.0のソフトウェアです。プロジェクトによると利用自体に義務はなく、改変版の配布には義務があります。',
          },
          {
            q: 'GPUは必要ですか？',
            a: 'サーバー用GPUは必須とされていません。ブラウザー検出はWebGPUを使え、使えなければCPUで動きます。',
          },
          {
            q: 'インターネットは必要ですか？',
            a: '録画はローカルです。本体と推論ファイルのダウンロードには接続が必要です。',
          },
          {
            q: '画面は日本語に対応していますか？',
            a: 'READMEは対応言語に中国語、英語、ロシア語、日本語を挙げています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '主要OS向けインストーラーを持つ小型の自前運用レコーダーを探すなら候補になります。内蔵検出はアクティブなタブに依存するため、24時間の警報装置とは考えないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), 公式サイト。',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), 導入、機能、ライセンス。',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), 検出の実行場所と一時停止。',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), デスクトップ版とアクセス方式。',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), 機能一覧と補助プログラム。',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), 2026年12月22日のリリース。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Frigate Review](/ja/power-local-llm/frigate-review), サーバー側で検出。',
          '[LightNVR Review](/ja/power-local-llm/lightnvr-review), 軽量レコーダー。',
          '[Scrypted Review](/ja/power-local-llm/scrypted-review), プラグイン式カメラ基盤。',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    title: 'MiBee NVR：无需云端的 AI 摄像头录像',
    seoTitle: 'MiBee NVR：无需云端的 AI 摄像头录像',
    intro: 'MiBee NVR 是一款开源网络录像机，可运行在小型 ARM 开发板、NAS 和电脑上。它内置的目标检测并不在录像机上运行：据[调优指南](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md)，检测在你的浏览器中执行，标签页转入后台时会暂停。PromptQuorum 未安装或测试过它。',
    metaDescription: 'MiBee NVR 是面向 RTSP 和 ONVIF 摄像头的 AGPL-3.0 网络录像机，带网页界面和内置 AI 物体检测，无需云端。',
    twitterDescription: 'MiBee NVR 是面向 RTSP 和 ONVIF 摄像头的 AGPL-3.0 网络录像机，带网页界面和内置 AI 物体检测，无需云端。',
    audience: '希望在自己的硬件上录制 IP 摄像头、并想了解 AI 检测方式的家庭和小型店铺用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR 评测',
    targetKeywords: [
      'MiBee NVR 评测',
      'mibee nvr',
      '蜂录 nvr',
      '树莓派 nvr 自托管',
      'nvr 目标检测',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR 是采用 AGPL-3.0 的网络录像机，支持 RTSP 和 ONVIF 摄像头，带网页界面。** **录像在服务端完成，内置 AI 检测在正在观看的浏览器中运行。**',
    quickAnswerTop: {
      zh: {
        question: 'MiBee NVR 能全天候识别人吗？',
        answer: '仅靠内置检测不行。它在浏览器中运行，标签页在后台时会自动暂停。若要在服务端分析，项目另提供配套程序 MiBeeVision。',
        bullets: [
          'AGPL-3.0 开源免费。',
          '提供 Windows、macOS 安装包和 Linux 软件包。',
          'AI 检测默认关闭。',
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
        label: '安装 MiBee NVR 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'MiBee NVR 是什么？',
        anchor: 'what-is-mibee-nvr',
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
            text: 'MiBee NVR 是一款自托管程序，用于录制网络摄像头并在网页中查看。',
          },
          {
            type: 'plain-terms',
            text: '它把家里的一台小电脑变成 IP 摄像头的录像机，视频保存在你自己的硬盘上。',
          },
        ],
        items: [
          '维护情况：[0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) 版本日期为 2026年12月22日，因此无停更警告。',
          '摄像头：列出 RTSP、ONVIF、小米机型和 GB/T 28181。',
          '智能家居：内置 Home Assistant 集成。',
          '低功耗硬件：项目以树莓派 3B 作为最低基线。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 MiBee NVR 之前',
        content: [
          '**选用之前，先想清楚检测必须在哪里运行。**',
        ],
        items: [
          '检测：内置 YOLO11 检测在[浏览器中运行](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md)，标签页转入后台时暂停。没有打开的画面或服务端配套时，不要指望它发告警。',
          '配套程序：[MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) 被描述为免费、限单路摄像头、仅 CPU、支持 Linux x86_64 或 ARM64，需单独下载。',
          '桌面版：仅监听本机且本机免密。在[开放局域网访问](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md)之前请先设置密码。',
          '后续下载：约 27 MB 的浏览器推理文件默认从公共 CDN 获取，可改用镜像或手动复制。',
          '法律提示：拍摄邻居或公共区域可能违反个人信息保护规定。安装摄像头前请查阅当地法律；本文不构成法律建议。',
        ],
        note: '阅读日期为 2026年12月25日；PromptQuorum 未安装或测试 MiBee NVR。',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'MiBee NVR 是什么？',
        content: [
          '**MiBee NVR 是内置网页界面的单一 Go 程序。** 它发现 ONVIF 摄像头、录像，并提供实时画面与回放。',
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn) 页脚署名为一家广州公司。阅读时该网站显示 0.17.0，比 GitHub 落后一个版本。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可选桌面安装包、Linux 软件包或 Docker。** 网页界面使用 9090 端口。',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[网站隐私页面](https://nvr.mickeybee.cn/privacy)',
          },
          {
            '项目': 'Windows',
            '获取方式': '[安装程序 .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '项目': 'macOS 13+',
            '获取方式': '[通用 .dmg](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '项目': 'Linux',
            '获取方式': '[deb 与 rpm 包](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '项目': 'Docker',
            '获取方式': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            '项目': '源代码',
            '获取方式': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr)，AGPL-3.0',
          },
          {
            '项目': '价格',
            '获取方式': '免费',
          },
        ],
        note: 'macOS 说明指出 Gatekeeper 可能提示开发者身份不明。0.10.1 及之前版本采用 MIT。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**项目文档列出以下功能。**',
        ],
        items: [
          '**录像：**连续或自适应录制，项目称后者在静止场景可节省磁盘。',
          '**观看：**支持 WebRTC、HLS 等流，带时间轴回放。',
          '**智能家居：**Home Assistant 集成与 MQTT。',
          '**远程访问：**Tailscale、Cloudflare Tunnel、WireGuard 或内置 P2P 客户端。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称其为无需云端的自托管软件。** 录像保存在本机；远程访问、小米账号登录或外部存储会涉及第三方服务。',
          '该隐私政策针对网站而非程序：说明的是不使用 Cookie 的第一方访问统计。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**拥有 ARM 开发板或 NAS、**以录像为主的用户。',
          '**可让监控页面保持前台、**希望看到人和车辆框选的用户。',
          '**若无人值守的 AI 告警是首要需求，则不适合。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '类型',
          '适用情形',
        ],
        rows: [
          {
            '工具': '[Frigate](/zh/power-local-llm/frigate-review)',
            '类型': '在服务端做目标检测的 NVR',
            '适用情形': '希望不开浏览器也能检测',
          },
          {
            '工具': '[Viseron](/zh/power-local-llm/viseron-review)',
            '类型': '带计算机视觉功能的自托管 NVR',
            '适用情形': '想配置服务端检测器',
          },
          {
            '工具': '[LightNVR](/zh/power-local-llm/lightnvr-review)',
            '类型': '带网页界面的轻量 NVR',
            '适用情形': '想找另一款小型录像机',
          },
          {
            '工具': '[ZoneMinder](/zh/power-local-llm/zoneminder-review)',
            '类型': '历史悠久的监控系统',
            '适用情形': '需要成熟的 Linux 方案',
          },
        ],
        note: '我们未比较录像稳定性和检测准确率。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MiBee NVR 免费吗？',
            a: '免费，它采用 AGPL-3.0。项目称单纯使用没有义务，分发修改版则有义务。',
          },
          {
            q: '需要 GPU 吗？',
            a: '未要求服务端 GPU。浏览器检测可用 WebGPU，否则回退到 CPU。',
          },
          {
            q: '需要联网吗？',
            a: '录像在本地完成。下载程序和推理文件需要网络。',
          },
          {
            q: '界面支持哪些语言？',
            a: 'README 列出中文、英语、俄语和日语。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想要一款带常见系统安装包的小型自托管录像机，MiBee NVR 值得一看。内置检测依赖处于前台的标签页，不要把它当作全天候报警器。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), 官方网站。',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), 安装、功能与许可证。',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), 检测运行位置与暂停条件。',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), 桌面版与访问方式。',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), 功能列表与配套程序。',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), 2026年12月22日发布。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Frigate Review](/zh/power-local-llm/frigate-review), 服务端检测。',
          '[LightNVR Review](/zh/power-local-llm/lightnvr-review), 轻量录像机。',
          '[Scrypted Review](/zh/power-local-llm/scrypted-review), 带插件的摄像头平台。',
          '[本地 AI 软件目录](/zh/directory)',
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
    title: 'MiBee NVR: تسجيل كاميرات IP بلا سحابة مع ذكاء اصطناعي',
    seoTitle: 'MiBee NVR: تسجيل كاميرات IP بلا سحابة مع ذكاء اصطناعي',
    intro: 'MiBee NVR مسجّل فيديو شبكي مفتوح المصدر يعمل على لوحات ARM الصغيرة وأجهزة NAS والحواسيب. كشف الأجسام المدمج فيه لا يعمل على المسجّل نفسه: وفق [دليل الضبط](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) يعمل داخل متصفحك ويتوقف مؤقتاً عندما يصبح التبويب في الخلفية. لم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'MiBee NVR مسجّل فيديو شبكي بترخيص AGPL-3.0 لكاميرات RTSP وONVIF بواجهة ويب وكشف أجسام مدمج بالذكاء الاصطناعي، دون حاجة إلى سحابة.',
    twitterDescription: 'MiBee NVR مسجّل فيديو شبكي بترخيص AGPL-3.0 لكاميرات RTSP وONVIF بواجهة ويب وكشف أجسام مدمج بالذكاء الاصطناعي، دون حاجة إلى سحابة.',
    audience: 'المستخدمون المنزليون والمتاجر الصغيرة الذين يسجلون كاميرات IP على أجهزتهم ويريدون فهم طريقة الكشف.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة MiBee NVR',
    targetKeywords: [
      'مراجعة MiBee NVR',
      'mibee nvr',
      'mibeenvr',
      'مسجل كاميرات ذاتي الاستضافة',
      'كشف الأجسام nvr',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR مسجّل فيديو شبكي برخصة AGPL-3.0 لكاميرات RTSP وONVIF مع واجهة ويب.** **التسجيل يجري على الخادم، والكشف المدمج يجري في المتصفح الذي يشاهد.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يكشف MiBee NVR الأشخاص على مدار الساعة؟',
        answer: 'ليس بالكشف المدمج وحده. فهو يعمل في المتصفح ويتوقف في التبويب الخلفي. وللتحليل على خادم يقدم المشروع برنامجاً مساعداً منفصلاً اسمه MiBeeVision.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة AGPL-3.0.',
          'مثبّتات لنظامي Windows وmacOS وحزم لنظام Linux.',
          'الكشف بالذكاء الاصطناعي معطّل افتراضياً.',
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
        label: 'قبل تثبيت MiBee NVR',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو MiBee NVR؟',
        anchor: 'what-is-mibee-nvr',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما الذي يقدمه',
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
        label: 'مقالات ذات صلة',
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
            text: 'MiBee NVR برنامج ذاتي الاستضافة يسجّل كاميرات الشبكة ويعرضها في واجهة ويب.',
          },
          {
            type: 'plain-terms',
            text: 'يحوّل حاسوباً صغيراً في المنزل إلى مسجّل لكاميرات IP، وتبقى اللقطات على قرصك.',
          },
        ],
        items: [
          'الصيانة: تاريخ الإصدار [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) هو 22 ديسمبر 2026، فلا تحذير من توقف المشروع.',
          'الكاميرات: يذكر RTSP وONVIF وطرازات Xiaomi وGB/T 28181.',
          'المنزل الذكي: يتضمن تكاملاً مع Home Assistant.',
          'العتاد المتواضع: يذكر المشروع Raspberry Pi 3B كحد أدنى.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت MiBee NVR',
        content: [
          '**حدّد أين يجب أن يجري الكشف قبل اختيار هذا المسجّل.**',
        ],
        items: [
          'الكشف: كشف YOLO11 المدمج يعمل [داخل المتصفح](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md) ويتوقف في الخلفية. لا تعتمد عليه في التنبيهات دون شاشة مفتوحة أو برنامج على الخادم.',
          'البرنامج المساعد: يوصف [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md) بأنه مجاني ومحدود بكاميرا واحدة ويعمل على المعالج فقط في Linux x86_64 أو ARM64، ويُنزَّل منفصلاً.',
          'تطبيقات سطح المكتب: تستمع على جهازك فقط ولا تطلب كلمة مرور منه. عيّن كلمة مرور قبل [فتح الوصول للشبكة](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md).',
          'تنزيل لاحق: ملف الاستدلال بحجم 27 MB تقريباً يُجلب من CDN عام ما لم تحدد مرآة أو تنسخه يدوياً.',
          'القانون: قد يخالف تصوير الجيران أو الأماكن العامة قواعد حماية البيانات. راجع القانون المحلي قبل تركيب الكاميرات؛ وهذا ليس استشارة قانونية.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج MiBee NVR ولم تختبره.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'ما هو MiBee NVR؟',
        content: [
          '**MiBee NVR برنامج Go واحد بواجهة ويب مدمجة.** يكتشف كاميرات ONVIF ويسجلها ويوفر البث المباشر وإعادة التشغيل.',
          'يذكر تذييل [nvr.mickeybee.cn](https://nvr.mickeybee.cn) شركة في Guangzhou. وكان الموقع، المكتوب جزئياً بالصينية، يعرض الإصدار 0.17.0 المتأخر بإصدار عن GitHub.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**اختر مثبّت سطح المكتب أو حزمة Linux أو Docker.** تستخدم واجهة الويب المنفذ 9090.',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول عليه': '[صفحة خصوصية الموقع](https://nvr.mickeybee.cn/privacy)',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[مثبّت .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'الخيار': 'macOS 13+',
            'طريقة الحصول عليه': '[ملف .dmg شامل](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول عليه': '[حزم deb وrpm](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr)، AGPL-3.0',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني',
          },
        ],
        note: 'يذكر دليل macOS أن Gatekeeper قد يحذّر من مطوّر غير معرّف. الإصدارات حتى 0.10.1 كانت برخصة MIT.',
      },
      features: {
        id: 'key-features',
        title: 'ما الذي يقدمه',
        content: [
          '**يوثّق المشروع هذه الوظائف.**',
        ],
        items: [
          '**التسجيل:** مستمر أو تكيّفي، ويقول المشروع إن الثاني يوفر مساحة في المشاهد الهادئة.',
          '**المشاهدة:** WebRTC وHLS وأنواع بث أخرى مع خط زمني.',
          '**المنزل الذكي:** تكامل Home Assistant وMQTT.',
          '**الوصول عن بُعد:** عبر Tailscale أو Cloudflare Tunnel أو WireGuard أو عميل P2P المدمج.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**يصفه المشروع بأنه ذاتي الاستضافة دون اشتراط السحابة.** التسجيلات على جهازك؛ أما الوصول عن بُعد أو تسجيل دخول Xiaomi أو التخزين الخارجي فتشرك خدمات أخرى.',
          'صفحة الخصوصية تخص الموقع لا البرنامج: وتصف إحصاءات زيارات ذاتية دون ملفات تعريف الارتباط.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب لوحات ARM أو أجهزة NAS** الذين يريدون التسجيل أولاً.',
          '**من يُبقي لوحة المراقبة في الواجهة** ويريد تأطير الأشخاص والمركبات.',
          '**لا يناسبك** إن كانت تنبيهات الذكاء الاصطناعي دون مراقبة هي المطلب الأساسي.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اخترها عندما',
        ],
        rows: [
          {
            'الأداة': '[Frigate](/ar/power-local-llm/frigate-review)',
            'ما هي': 'مسجّل بكشف أجسام على الخادم',
            'اخترها عندما': 'تريد كشفاً دون متصفح مفتوح',
          },
          {
            'الأداة': '[Viseron](/ar/power-local-llm/viseron-review)',
            'ما هي': 'مسجّل ذاتي الاستضافة بوظائف الرؤية الحاسوبية',
            'اخترها عندما': 'تريد ضبط كواشف على الخادم',
          },
          {
            'الأداة': '[LightNVR](/ar/power-local-llm/lightnvr-review)',
            'ما هي': 'مسجّل خفيف بواجهة ويب',
            'اخترها عندما': 'تبحث عن مسجّل صغير آخر',
          },
          {
            'الأداة': '[ZoneMinder](/ar/power-local-llm/zoneminder-review)',
            'ما هي': 'نظام مراقبة راسخ منذ زمن',
            'اخترها عندما': 'تريد إعداد Linux ناضجاً',
          },
        ],
        note: 'لم نقارن ثبات التسجيل ولا دقة الكشف.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل MiBee NVR مجاني؟',
            a: 'نعم، برخصة AGPL-3.0. ووفق المشروع لا يفرض مجرد الاستخدام التزامات، بينما يفرضها توزيع نسخ معدّلة.',
          },
          {
            q: 'هل أحتاج إلى GPU؟',
            a: 'لا تُذكر GPU على الخادم كشرط. يمكن لكشف المتصفح استخدام WebGPU وإلا فالمعالج.',
          },
          {
            q: 'هل يحتاج إلى الإنترنت؟',
            a: 'التسجيل محلي. تنزيل البرنامج وملف الاستدلال يتطلب اتصالاً.',
          },
          {
            q: 'ما لغات الواجهة؟',
            a: 'يذكر ملف README الصينية والإنجليزية والروسية واليابانية، ولا يذكر العربية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق MiBee NVR النظر إن أردت مسجّلاً صغيراً ذاتي الاستضافة بمثبّتات للأنظمة الشائعة. لا تعدّ الكشف المدمج إنذاراً دائماً، فهو مرتبط بتبويب نشط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), الموقع الرسمي.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), التثبيت والوظائف والرخصة.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), مكان الكشف ومتى يتوقف.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), مثبّتات سطح المكتب ونموذج الوصول.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), قائمة الوظائف والبرنامج المساعد.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), إصدار 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[Frigate Review](/ar/power-local-llm/frigate-review), كشف على الخادم.',
          '[LightNVR Review](/ar/power-local-llm/lightnvr-review), مسجّل خفيف.',
          '[Scrypted Review](/ar/power-local-llm/scrypted-review), منصة كاميرات بإضافات.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'MiBee NVR: 클라우드 없는 AI IP 카메라 녹화',
    seoTitle: 'MiBee NVR: 클라우드 없는 AI IP 카메라 녹화',
    intro: 'MiBee NVR은 소형 ARM 보드, NAS, PC에서 동작하는 오픈소스 네트워크 비디오 녹화기입니다. 내장 객체 감지는 녹화기에서 실행되지 않습니다. [튜닝 가이드](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md)에 따르면 브라우저에서 실행되며 탭이 백그라운드로 가면 일시 중지됩니다. PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'MiBee NVR은 RTSP·ONVIF 카메라용 AGPL-3.0 네트워크 비디오 레코더로, 웹 인터페이스와 내장 AI 객체 감지를 갖췄고 클라우드가 필요 없습니다.',
    twitterDescription: 'MiBee NVR은 RTSP·ONVIF 카메라용 AGPL-3.0 네트워크 비디오 레코더로, 웹 인터페이스와 내장 AI 객체 감지를 갖췄고 클라우드가 필요 없습니다.',
    audience: '자체 장비로 IP 카메라를 녹화하면서 AI 감지 방식을 알고 싶은 가정과 소규모 매장 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MiBee NVR 리뷰',
    targetKeywords: [
      'MiBee NVR 리뷰',
      'mibee nvr',
      'mibeenvr',
      '라즈베리파이 nvr 자체 호스팅',
      'nvr 객체 감지',
    ],
    current_models_mentioned: [
      'YOLO11',
    ],
    current_hardware_mentioned: [
      'Raspberry Pi 3B',
    ],
    leadAnswerBlock: '**MiBee NVR은 RTSP·ONVIF 카메라용 AGPL-3.0 네트워크 비디오 녹화기로 웹 화면을 제공합니다.** **녹화는 서버에서, 내장 AI 감지는 시청 중인 브라우저에서 실행됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'MiBee NVR은 24시간 사람을 감지합니까?',
        answer: '내장 감지만으로는 아닙니다. 브라우저에서 실행되며 백그라운드 탭에서는 자동으로 멈춥니다. 서버 분석이 필요하면 별도 보조 프로그램 MiBeeVision이 있습니다.',
        bullets: [
          'AGPL-3.0 무료 오픈소스입니다.',
          'Windows·macOS 설치 파일과 Linux 패키지를 제공합니다.',
          'AI 감지는 기본적으로 꺼져 있습니다.',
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
        label: 'MiBee NVR 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'MiBee NVR란?',
        anchor: 'what-is-mibee-nvr',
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
        label: '누구에게 맞나',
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
            text: 'MiBee NVR은 네트워크 카메라를 녹화해 웹 화면에 보여 주는 자체 호스팅 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '집의 작은 컴퓨터를 IP 카메라 녹화기로 만들며 영상은 본인 디스크에 저장됩니다.',
          },
        ],
        items: [
          '유지 관리: [0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1) 버전은 2026년 12월 22일자이므로 중단 경고가 없습니다.',
          '카메라: RTSP, ONVIF, Xiaomi 기종, GB/T 28181이 명시되어 있습니다.',
          '스마트 홈: Home Assistant 연동을 포함합니다.',
          '화면 언어: README는 중국어, 영어, 러시아어, 일본어를 나열하며 한국어는 없습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MiBee NVR 설치 전에 확인할 것',
        content: [
          '**녹화기를 고르기 전에 감지가 어디서 실행되어야 하는지 정하십시오.**',
        ],
        items: [
          '감지: 내장 YOLO11 감지는 [브라우저에서 실행](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md)되며 백그라운드 탭에서는 멈춥니다. 화면을 열어 두거나 서버 보조 프로그램이 없다면 알림 용도로 믿지 마십시오.',
          '보조 프로그램: [MiBeeVision Lite](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md)는 무료, 카메라 1대 제한, CPU 전용, Linux x86_64 또는 ARM64용으로 설명되며 따로 내려받습니다.',
          '데스크톱 앱: 본인 컴퓨터에서만 접속되며 거기서는 비밀번호를 묻지 않습니다. [네트워크에 열기](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md) 전에 비밀번호를 설정하십시오.',
          '추가 다운로드: 약 27 MB의 추론 파일은 미러를 지정하거나 직접 복사하지 않으면 공용 CDN에서 받습니다.',
          '법률: 이웃이나 공공장소를 촬영하면 개인정보 보호 규정에 어긋날 수 있습니다. 카메라를 설치하기 전에 지역 법령을 확인하십시오. 이는 법률 자문이 아닙니다.',
        ],
        note: '2026년 12월 25일에 확인했으며 PromptQuorum은 MiBee NVR을 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mibee-nvr',
        title: 'MiBee NVR란?',
        content: [
          '**MiBee NVR은 웹 화면을 내장한 단일 Go 프로그램입니다.** ONVIF 카메라를 찾아 녹화하고 실시간 보기와 재생을 제공합니다.',
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn) 하단에는 광저우 소재 회사명이 있습니다. 일부 중국어인 이 사이트는 확인 당시 GitHub보다 한 단계 낮은 0.17.0을 표시했습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**데스크톱 설치 파일, Linux 패키지, Docker 중에서 고르십시오.** 웹 화면은 9090 포트를 씁니다.',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 방법': '[nvr.mickeybee.cn](https://nvr.mickeybee.cn)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[사이트 개인정보 페이지](https://nvr.mickeybee.cn/privacy)',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[설치 .exe](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '항목': 'macOS 13 이상',
            '받는 방법': '[유니버설 .dmg](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[deb·rpm 패키지](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1)',
          },
          {
            '항목': 'Docker',
            '받는 방법': '`docker run -d -p 9090:9090 -v ./data:/data mibeestudio/mibee-nvr:latest`',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[Mi-Bee-Studio/MiBeeNvr](https://github.com/Mi-Bee-Studio/MiBeeNvr), AGPL-3.0',
          },
          {
            '항목': '가격',
            '받는 방법': '무료',
          },
        ],
        note: 'macOS 안내에 따르면 Gatekeeper가 확인되지 않은 개발자라고 경고할 수 있습니다. 0.10.1까지는 MIT 라이선스였습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**프로젝트 문서에 있는 기능입니다.**',
        ],
        items: [
          '**녹화:** 상시 녹화와 적응형 녹화. 후자는 정적인 장면에서 용량을 아낀다고 합니다.',
          '**보기:** WebRTC, HLS 등 여러 스트림과 재생 타임라인.',
          '**스마트 홈:** Home Assistant 연동과 MQTT.',
          '**원격 접속:** Tailscale, Cloudflare Tunnel, WireGuard 또는 내장 P2P 클라이언트.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트는 클라우드가 필요 없는 자체 호스팅 소프트웨어라고 설명합니다.** 녹화는 본인 장비에 남으며 원격 접속, Xiaomi 로그인, 외부 저장소는 외부 서비스를 거칩니다.',
          '개인정보 페이지는 프로그램이 아니라 웹사이트에 관한 것으로 쿠키 없는 자체 방문 통계를 설명합니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 맞나',
        items: [
          '**ARM 보드나 NAS가 있고** 녹화가 우선인 사용자.',
          '**감시 화면을 앞에 띄워 둘 수 있고** 사람과 차량 표시를 원하는 사용자.',
          '**무인 AI 알림이 핵심이라면 맞지 않습니다.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '설명',
          '선택할 때',
        ],
        rows: [
          {
            '도구': '[Frigate](/ko/power-local-llm/frigate-review)',
            '설명': '서버에서 객체를 감지하는 NVR',
            '선택할 때': '브라우저 없이 감지해야 할 때',
          },
          {
            '도구': '[Viseron](/ko/power-local-llm/viseron-review)',
            '설명': '컴퓨터 비전 기능이 있는 자체 호스팅 NVR',
            '선택할 때': '서버 감지기를 설정하려 할 때',
          },
          {
            '도구': '[LightNVR](/ko/power-local-llm/lightnvr-review)',
            '설명': '웹 화면을 갖춘 경량 NVR',
            '선택할 때': '다른 소형 녹화기를 찾을 때',
          },
          {
            '도구': '[ZoneMinder](/ko/power-local-llm/zoneminder-review)',
            '설명': '오래 쓰여 온 감시 시스템',
            '선택할 때': '성숙한 Linux 환경을 원할 때',
          },
        ],
        note: '녹화 안정성과 감지 정확도는 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MiBee NVR은 무료입니까?',
            a: '예, AGPL-3.0 소프트웨어입니다. 프로젝트에 따르면 단순 사용에는 의무가 없고 수정본 배포에는 의무가 있습니다.',
          },
          {
            q: 'GPU가 필요합니까?',
            a: '서버 GPU는 필수로 안내되지 않습니다. 브라우저 감지는 WebGPU를 쓸 수 있고 없으면 CPU를 씁니다.',
          },
          {
            q: '인터넷이 필요합니까?',
            a: '녹화는 로컬에서 됩니다. 프로그램과 추론 파일을 받을 때는 연결이 필요합니다.',
          },
          {
            q: '한국어 화면이 있습니까?',
            a: 'README의 언어 목록에는 한국어가 없습니다. 영어 화면을 사용해야 할 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '주요 운영체제용 설치 파일이 있는 소형 자체 호스팅 녹화기를 찾는다면 살펴볼 만합니다. 내장 감지는 활성 탭에 의존하므로 24시간 경보 장치로 여기지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[nvr.mickeybee.cn](https://nvr.mickeybee.cn), 공식 웹사이트.',
          '[README](https://github.com/Mi-Bee-Studio/MiBeeNvr#readme), 설치, 기능, 라이선스.',
          '[ai-detection-tuning.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md), 감지 실행 위치와 일시 중지.',
          '[desktop.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md), 데스크톱 설치 파일과 접속 방식.',
          '[features.md](https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/features.md), 기능 목록과 보조 프로그램.',
          '[v0.17.1](https://github.com/Mi-Bee-Studio/MiBeeNvr/releases/tag/v0.17.1), 2026년 12월 22일 릴리스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Frigate Review](/ko/power-local-llm/frigate-review), 서버 측 감지.',
          '[LightNVR Review](/ko/power-local-llm/lightnvr-review), 경량 녹화기.',
          '[Scrypted Review](/ko/power-local-llm/scrypted-review), 플러그인 카메라 플랫폼.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
