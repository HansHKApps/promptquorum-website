// Phosphene Review: free, open-source (MIT) Mac app for local AI video, images, songs and speech on Apple Silicon
// Slug: phosphene-review
// Facts verified 2026-12-11 against phosphene.video (home, /benchmarks, /pricing, /privacy, /terms, /contact), the GitHub README and API for mrbizarro/Phosphene (v5.2.5, 2026-12-11).
// Not hands-on tested, no network capture. Render times, privacy statements and licence scope of Hailuo H3 are attributed to the maker.
// Stale-project warning is OFF (last update 2026-12-11).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-en.webp',
    title: 'Phosphene Review: Free Local AI Video Generator for Apple Silicon Macs',
    seoTitle: 'Phosphene Review: Free Local AI Video Generator for Mac',
    intro: 'Phosphene is a free, open-source Mac app that makes video with sound, images, songs and speech on your own Apple Silicon Mac. This review covers what the maker documents, what it needs, what it costs, how long renders take, one model licence you should read, and the alternatives.',
    metaDescription: 'Phosphene is a free MIT-licensed Mac app for local AI video with sound, images and songs. Apple Silicon, 16 GB or more. Check the Hailuo H3 licence.',
    twitterDescription: 'Phosphene review: free, open-source local AI video generator for Apple Silicon Macs. Sources checked, not hands-on tested.',
    audience: 'Apple Silicon Mac owners with 16 GB of memory or more who want to generate video, images and music on their own machine.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene is a free, MIT-licensed Mac app that, according to its maker, generates video with sound, images, songs and speech entirely on an Apple Silicon Mac.** This review covers version 5.2.5, released on 11 December 2026, and rests on public pages, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Phosphene worth trying if you want local AI video on a Mac?',
        answer: 'It is worth a trial if you have an Apple Silicon Mac with 16 GB or more, can spare tens of gigabytes of disk and can wait minutes for a short clip.',
        bullets: [
          'Check your memory size first: larger sizes and several features need 48 GB or more.',
          'Plan for about 40 GB of free disk for the first install, according to the maker.',
          'Read the Hailuo H3 model licence before using that engine.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get Phosphene',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What It Is',
        anchor: 'what-is-phosphene',
      },
      {
        label: 'Price and Licences',
        anchor: 'pricing',
      },
      {
        label: 'Render Times',
        anchor: 'speed',
      },
      {
        label: 'Privacy and Limits',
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
            text: 'Phosphene is a free, open-source studio that runs video, image, music and speech models locally on Apple Silicon Macs.',
          },
          {
            type: 'plain-terms',
            text: 'You install one Mac app, download the models you want, and your Mac makes the clips itself, with no credits to buy.',
          },
        ],
        items: [
          'Price: free, with an optional paid Pro plan for extra speed-ups and features.',
          'Requirements, per the maker: Apple Silicon (M1 or newer) and at least 16 GB of memory.',
          'Main video engines: LTX-2.5 and, as an optional download, MiniMax H3 (Hailuo H3).',
          'Also included: image generation and editing, songs with vocals, text to speech, a timeline editor and character training.',
          'Licence catch: the maker states that the Hailuo H3 model licence does not cover the EU, the UK, South Korea or the US.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Phosphene',
        content: [
          '**The maker offers a Mac app signed and notarized by Apple, or an install through Pinokio.** Intel Macs and Windows are not supported; Linux on Apple Silicon exists only as a community port.',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Website',
            Link: '[phosphene.video](https://phosphene.video)',
          },
          {
            Item: 'Download',
            Link: '[Phosphene download page](https://phosphene.video/download/)',
          },
          {
            Item: 'Source code',
            Link: '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Phosphene privacy policy](https://phosphene.video/privacy/)',
          },
        ],
        note: 'Setup downloads no models by itself; you choose them afterwards.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'Phosphene',
        ],
        rows: [
          {
            Attribute: 'Version',
            Phosphene: '5.2.5',
          },
          {
            Attribute: 'Last updated',
            Phosphene: '11 December 2026 (GitHub release)',
          },
          {
            Attribute: 'App licence',
            Phosphene: 'MIT',
          },
          {
            Attribute: 'Where it runs',
            Phosphene: 'On your Mac, via MLX',
          },
          {
            Attribute: 'Works offline',
            Phosphene: 'Yes, after model downloads, per the maker',
          },
          {
            Attribute: 'Video generation',
            Phosphene: 'Yes, with sound',
          },
          {
            Attribute: 'Image editing',
            Phosphene: 'Yes',
          },
          {
            Attribute: 'Local API',
            Phosphene: 'Yes, HTTP and MCP',
          },
          {
            Attribute: 'Memory',
            Phosphene: '16 GB minimum',
          },
          {
            Attribute: 'Maker based in',
            Phosphene: 'Israel',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'What Phosphene Is',
        content: [
          '**It is a studio app that puts several open models behind one interface and runs them with Apple’s MLX framework.** The maker is an independent developer who goes by Mr Bizarro.',
          'For video it offers text-to-video, image-to-video, start and end frames, keyframes, clip extension and lip-sync. A storyboard mode has a local model write a shot list, and the timeline editor can export to DaVinci Resolve, Premiere Pro or After Effects.',
          'Beyond video it generates and edits images (including FLUX.2 klein, Qwen-Image-Edit and Ideogram 4), writes songs with YuE2, reads scripts aloud with Qwen3-TTS and trains a character LoRA from 15 to 50 photos. Training needs 24 GB of memory or more.',
          'Disk use is the main cost: the maker gives about 27.5 GB for LTX-2.5, roughly 23 to 75 GB for the Hailuo H3 packs and about 11 GB for music.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Price and Licences',
        content: [
          '**The app is free and open source under MIT; Pro costs $15 a month or $120 a year, or $199 once for three years.** The maker announces that from 29 December 2026 new buyers pay $19, $149 or $299. Pro adds some speed-ups and features, an iPhone remote control and priority support.',
          'The models carry their own licences, separate from the app’s MIT licence. According to the maker, the MiniMax licence for Hailuo H3 does not cover the EU, the UK, South Korea or the US, and the app asks you to accept the licence but does not check where you are. If you are in one of those places, read the licence before using that engine. The maker says LTX-2.5, images and music are not affected, and advises checking each model licence before commercial use.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Render Times',
        content: [
          '**Expect minutes per short clip.** The figures below are the maker’s own, measured on a Mac Studio with an M4 Max and 64 GB using version 5.0.4; PromptQuorum did not repeat them.',
        ],
        columns: [
          'Setting (5-second clip)',
          'Maker’s time',
        ],
        rows: [
          {
            'Setting (5-second clip)': 'LTX-2.5 Balanced, 1024×576',
            'Maker’s time': '2 min 26 s',
          },
          {
            'Setting (5-second clip)': 'LTX-2.5 High, 1024×576',
            'Maker’s time': '4 min 29 s',
          },
          {
            'Setting (5-second clip)': 'Hailuo H3 Standard, 768×448',
            'Maker’s time': '8 min 55 s',
          },
          {
            'Setting (5-second clip)': 'Hailuo H3 High, 1024×576',
            'Maker’s time': '14 min 29 s',
          },
        ],
        note: 'Smaller chips take longer. The maker publishes figures reported by users per chip on its [benchmarks page](https://phosphene.video/benchmarks/).',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Limits',
        content: [
          '**The maker says prompts, pictures, videos and songs are not uploaded, and that rendering works offline once the models are downloaded.** The app still connects to the internet, and PromptQuorum did not inspect its traffic. What to know:',
        ],
        items: [
          'Anonymous usage statistics (such as hardware class, features used and render success) are on by default; you can turn them off in Settings.',
          'The app checks for updates, and models are downloaded from their hosts.',
          'Support messages sent from the app include diagnostics unless you untick the box.',
          'The iPhone remote is a Pro feature; away from home its messages pass through a relay that the maker says cannot read them.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene vs. Alternatives',
        content: [
          'These apps from the directory are the natural comparison.',
        ],
        columns: [
          'App',
          'Platforms',
          'Price and licence',
          'Key difference',
        ],
        rows: [
          {
            App: 'Phosphene',
            Platforms: 'Mac (Apple Silicon)',
            'Price and licence': 'Free + paid Pro, MIT',
            'Key difference': 'Video with sound, images and music',
          },
          {
            App: '[DiffusionBear](/power-local-llm/diffusionbear-review)',
            Platforms: 'Mac (Apple Silicon)',
            'Price and licence': 'Free, MIT',
            'Key difference': 'Image studio only',
          },
          {
            App: '[Draw Things](/power-local-llm/draw-things-review)',
            Platforms: 'iPhone, iPad, Mac',
            'Price and licence': 'Free, with paid options',
            'Key difference': 'Also runs on iPhone and iPad',
          },
          {
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price and licence': 'Free, GPL-3.0',
            'Key difference': 'Node editor; more setup',
          },
        ],
        note: 'Third-party features and prices change; check each project before deciding.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Phosphene run on Windows or Intel Macs?',
            a: 'No. The maker supports Apple Silicon Macs only.',
          },
          {
            q: 'Can a 16 GB Mac make video with it?',
            a: 'According to the maker, yes, at smaller sizes. Full-size LTX-2.5 needs 48 GB or more.',
          },
          {
            q: 'Do I need an account or credits?',
            a: 'The maker says the free app needs no account or API key and has no per-render charge or watermark.',
          },
          {
            q: 'Can I use the videos commercially?',
            a: 'That depends on the licence of the model you used, not only on the app’s MIT licence. Check it before publishing commercially.',
          },
          {
            q: 'Can coding agents control it?',
            a: 'Yes. The maker documents a local HTTP and MCP interface for tools such as Claude Code, Codex and Cursor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Phosphene looks like a good free option to trial if you have an Apple Silicon Mac and want video with sound made on your own machine, with images and music in the same app.',
          'The reservations: downloads are large, renders are slow on smaller chips, usage statistics are on until you switch them off, the Hailuo H3 licence excludes several large markets, and the speed and privacy statements were not independently checked.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Phosphene website](https://phosphene.video) — website, features and FAQ.',
          '[Phosphene benchmarks](https://phosphene.video/benchmarks/) — render times.',
          '[Phosphene pricing](https://phosphene.video/pricing/) — plans and licence note.',
          '[Phosphene privacy policy](https://phosphene.video/privacy/) — data collected, maker and country.',
          '[Phosphene on GitHub](https://github.com/mrbizarro/phosphene) — source code, requirements, releases.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[DiffusionBear Review](/power-local-llm/diffusionbear-review) — a free local image studio for Apple Silicon Macs.',
          '[Draw Things Review](/power-local-llm/draw-things-review) — an image app for iPhone, iPad and Mac.',
          '[ComfyUI Review](/power-local-llm/comfyui-review) — the node-based alternative.',
          '[The Complete Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-de.webp',
    title: 'Phosphene Rezension: Kostenloser lokaler KI-Videogenerator für Macs mit Apple Silicon',
    seoTitle: 'Phosphene Rezension: Lokale KI-Videos gratis am Mac',
    intro: 'Phosphene ist eine kostenlose Open-Source-App, die Videos mit Ton, Bilder, Songs und Sprache auf Ihrem eigenen Mac mit Apple Silicon erzeugt. Diese Rezension zeigt, was der Entwickler dokumentiert, was die App braucht und kostet, wie lange das Rendern dauert, welche Modelllizenz Sie lesen sollten und welche Alternativen es gibt.',
    metaDescription: 'Phosphene ist eine kostenlose Mac-App (MIT) für lokale KI-Videos mit Ton, Bilder und Songs. Apple Silicon, ab 16 GB. Lizenz von Hailuo H3 prüfen.',
    twitterDescription: 'Phosphene Rezension: kostenloser lokaler KI-Videogenerator (Open Source) für Macs mit Apple Silicon. Quellen geprüft, nicht selbst getestet.',
    audience: 'Besitzer eines Macs mit Apple Silicon und mindestens 16 GB Speicher, die Videos, Bilder und Musik auf dem eigenen Rechner erzeugen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene ist eine kostenlose Mac-App unter MIT-Lizenz, die laut Entwickler Videos mit Ton, Bilder, Songs und Sprache vollständig auf einem Mac mit Apple Silicon erzeugt.** Diese Rezension bezieht sich auf Version 5.2.5 vom 11. Dezember 2026 und beruht auf öffentlichen Seiten, nicht auf eigenen Versuchen.',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich Phosphene für lokale KI-Videos auf dem Mac?',
        answer: 'Ein Versuch lohnt sich, wenn Sie einen Mac mit Apple Silicon und mindestens 16 GB haben, einige Dutzend Gigabyte Speicherplatz frei sind und Sie für einen kurzen Clip einige Minuten warten können.',
        bullets: [
          'Prüfen Sie zuerst Ihren Arbeitsspeicher: Größere Formate und mehrere Funktionen brauchen 48 GB oder mehr.',
          'Planen Sie laut Entwickler etwa 40 GB freien Speicherplatz für die Erstinstallation ein.',
          'Lesen Sie die Modelllizenz von Hailuo H3, bevor Sie diese Engine nutzen.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Phosphene laden',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was es ist',
        anchor: 'what-is-phosphene',
      },
      {
        label: 'Preis und Lizenzen',
        anchor: 'pricing',
      },
      {
        label: 'Renderzeiten',
        anchor: 'speed',
      },
      {
        label: 'Datenschutz und Grenzen',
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
            text: 'Phosphene ist ein kostenloses Open-Source-Studio, das Video-, Bild-, Musik- und Sprachmodelle lokal auf Macs mit Apple Silicon ausführt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine Mac-App, laden die gewünschten Modelle, und Ihr Mac erzeugt die Clips selbst, ohne dass Sie Guthaben kaufen müssen.',
          },
        ],
        items: [
          'Preis: kostenlos, mit optionalem Pro-Tarif für zusätzliche Beschleunigungen und Funktionen.',
          'Voraussetzungen laut Entwickler: Apple Silicon (M1 oder neuer) und mindestens 16 GB Arbeitsspeicher.',
          'Wichtigste Video-Engines: LTX-2.5 und, als optionaler Download, MiniMax H3 (Hailuo H3).',
          'Außerdem enthalten: Bilderzeugung und -bearbeitung, Songs mit Gesang, Text-to-Speech, ein Schnitt-Editor und Charaktertraining.',
          'Haken bei der Lizenz: Laut Entwickler gilt die Modelllizenz von Hailuo H3 nicht für die EU, das Vereinigte Königreich, Südkorea und die USA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Phosphene laden',
        content: [
          '**Der Entwickler bietet eine von Apple signierte und notarisierte Mac-App oder die Installation über Pinokio an.** Intel-Macs und Windows werden nicht unterstützt; Linux auf Apple Silicon gibt es nur als Community-Portierung.',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Website',
            Link: '[phosphene.video](https://phosphene.video)',
          },
          {
            Eintrag: 'Download',
            Link: '[Phosphene Download-Seite](https://phosphene.video/download/)',
          },
          {
            Eintrag: 'Quellcode',
            Link: '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[Phosphene Datenschutzerklärung](https://phosphene.video/privacy/)',
          },
        ],
        note: 'Die Einrichtung lädt selbst keine Modelle; Sie wählen sie anschließend aus.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'Phosphene',
        ],
        rows: [
          {
            Merkmal: 'Version',
            Phosphene: '5.2.5',
          },
          {
            Merkmal: 'Letzte Aktualisierung',
            Phosphene: '11. Dezember 2026 (GitHub-Release)',
          },
          {
            Merkmal: 'Lizenz der App',
            Phosphene: 'MIT',
          },
          {
            Merkmal: 'Wo sie läuft',
            Phosphene: 'Auf Ihrem Mac, über MLX',
          },
          {
            Merkmal: 'Offline nutzbar',
            Phosphene: 'Ja, nach den Modell-Downloads, laut Entwickler',
          },
          {
            Merkmal: 'Videoerzeugung',
            Phosphene: 'Ja, mit Ton',
          },
          {
            Merkmal: 'Bildbearbeitung',
            Phosphene: 'Ja',
          },
          {
            Merkmal: 'Lokale API',
            Phosphene: 'Ja, HTTP und MCP',
          },
          {
            Merkmal: 'Arbeitsspeicher',
            Phosphene: 'Mindestens 16 GB',
          },
          {
            Merkmal: 'Sitz des Entwicklers',
            Phosphene: 'Israel',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'Was Phosphene ist',
        content: [
          '**Es ist eine Studio-App, die mehrere offene Modelle unter einer Oberfläche bündelt und mit Apples MLX-Framework ausführt.** Entwickelt wird sie von einer Einzelperson, die als Mr Bizarro auftritt.',
          'Für Video bietet sie Text-zu-Video, Bild-zu-Video, Start- und Endbild, Keyframes, das Verlängern von Clips und Lippensynchronisation. Im Storyboard-Modus schreibt ein lokales Modell die Einstellungsliste, und der Editor exportiert nach DaVinci Resolve, Premiere Pro oder After Effects.',
          'Darüber hinaus erzeugt und bearbeitet sie Bilder (unter anderem mit FLUX.2 klein, Qwen-Image-Edit und Ideogram 4), komponiert Songs mit YuE2, spricht Texte mit Qwen3-TTS und trainiert eine Charakter-LoRA aus 15 bis 50 Fotos. Das Training braucht mindestens 24 GB Speicher.',
          'Der Speicherbedarf ist der größte Aufwand: Der Entwickler nennt etwa 27,5 GB für LTX-2.5, rund 23 bis 75 GB für die Hailuo-H3-Pakete und etwa 11 GB für Musik.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Lizenzen',
        content: [
          '**Die App ist kostenlos und Open Source unter MIT; Pro kostet 15 US-Dollar im Monat, 120 US-Dollar im Jahr oder einmalig 199 US-Dollar für drei Jahre.** Der Entwickler kündigt an, dass Neukunden ab dem 29. Dezember 2026 19, 149 bzw. 299 US-Dollar zahlen. Pro bietet einige Beschleunigungen und Funktionen, eine Fernsteuerung per iPhone und bevorzugten Support.',
          'Die Modelle haben eigene Lizenzen, unabhängig von der MIT-Lizenz der App. Laut Entwickler gilt die MiniMax-Lizenz für Hailuo H3 nicht für die EU, das Vereinigte Königreich, Südkorea und die USA; die App lässt Sie die Lizenz bestätigen, prüft aber nicht, wo Sie sind. Wenn Sie sich in einem dieser Gebiete befinden, lesen Sie die Lizenz, bevor Sie die Engine nutzen. Laut Entwickler sind LTX-2.5, Bilder und Musik davon nicht betroffen; er rät, vor kommerzieller Nutzung jede Modelllizenz zu prüfen.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Renderzeiten',
        content: [
          '**Rechnen Sie mit Minuten pro kurzem Clip.** Die folgenden Werte stammen vom Entwickler, gemessen auf einem Mac Studio mit M4 Max und 64 GB mit Version 5.0.4; PromptQuorum hat sie nicht nachgemessen.',
        ],
        columns: [
          'Einstellung (5-Sekunden-Clip)',
          'Zeit laut Entwickler',
        ],
        rows: [
          {
            'Einstellung (5-Sekunden-Clip)': 'LTX-2.5 Balanced, 1024×576',
            'Zeit laut Entwickler': '2 Min. 26 Sek.',
          },
          {
            'Einstellung (5-Sekunden-Clip)': 'LTX-2.5 High, 1024×576',
            'Zeit laut Entwickler': '4 Min. 29 Sek.',
          },
          {
            'Einstellung (5-Sekunden-Clip)': 'Hailuo H3 Standard, 768×448',
            'Zeit laut Entwickler': '8 Min. 55 Sek.',
          },
          {
            'Einstellung (5-Sekunden-Clip)': 'Hailuo H3 High, 1024×576',
            'Zeit laut Entwickler': '14 Min. 29 Sek.',
          },
        ],
        note: 'Kleinere Chips brauchen länger. Von Nutzern gemeldete Werte je Chip veröffentlicht der Entwickler auf seiner [Benchmark-Seite](https://phosphene.video/benchmarks/).',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Grenzen',
        content: [
          '**Laut Entwickler werden Prompts, Bilder, Videos und Songs nicht hochgeladen, und das Rendern funktioniert nach dem Modell-Download offline.** Die App verbindet sich dennoch mit dem Internet, und PromptQuorum hat ihren Datenverkehr nicht untersucht. Das sollten Sie wissen:',
        ],
        items: [
          'Anonyme Nutzungsstatistiken (etwa Hardwareklasse, genutzte Funktionen und Render-Erfolg) sind standardmäßig aktiv; in den Einstellungen lassen sie sich abschalten.',
          'Die App sucht nach Updates, und Modelle werden von ihren Anbietern heruntergeladen.',
          'Supportnachrichten aus der App enthalten Diagnosedaten, sofern Sie das Häkchen nicht entfernen.',
          'Die iPhone-Fernsteuerung ist eine Pro-Funktion; unterwegs laufen ihre Nachrichten über einen Relay-Server, der sie laut Entwickler nicht lesen kann.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene im Vergleich zu Alternativen',
        content: [
          'Diese Apps aus dem Verzeichnis bieten sich zum Vergleich an.',
        ],
        columns: [
          'App',
          'Plattformen',
          'Preis und Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: 'Phosphene',
            Plattformen: 'Mac (Apple Silicon)',
            'Preis und Lizenz': 'Gratis + Pro, MIT',
            'Wichtigster Unterschied': 'Video mit Ton, Bilder und Musik',
          },
          {
            App: '[DiffusionBear](/de/power-local-llm/diffusionbear-review)',
            Plattformen: 'Mac (Apple Silicon)',
            'Preis und Lizenz': 'Gratis, MIT',
            'Wichtigster Unterschied': 'Reines Bildstudio',
          },
          {
            App: '[Draw Things](/de/power-local-llm/draw-things-review)',
            Plattformen: 'iPhone, iPad, Mac',
            'Preis und Lizenz': 'Gratis, mit Bezahloptionen',
            'Wichtigster Unterschied': 'Läuft auch auf iPhone und iPad',
          },
          {
            App: '[ComfyUI](/de/power-local-llm/comfyui-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis und Lizenz': 'Gratis, GPL-3.0',
            'Wichtigster Unterschied': 'Node-Editor; mehr Einrichtung',
          },
        ],
        note: 'Funktionen und Preise Dritter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft Phosphene unter Windows oder auf Intel-Macs?',
            a: 'Nein. Der Entwickler unterstützt nur Macs mit Apple Silicon.',
          },
          {
            q: 'Kann ein Mac mit 16 GB damit Videos erzeugen?',
            a: 'Laut Entwickler ja, in kleineren Formaten. LTX-2.5 in voller Größe braucht mindestens 48 GB.',
          },
          {
            q: 'Brauche ich ein Konto oder Guthaben?',
            a: 'Laut Entwickler braucht die kostenlose App weder Konto noch API-Schlüssel und hat keine Gebühr pro Render und kein Wasserzeichen.',
          },
          {
            q: 'Darf ich die Videos kommerziell nutzen?',
            a: 'Das hängt von der Lizenz des verwendeten Modells ab, nicht nur von der MIT-Lizenz der App. Prüfen Sie sie vor einer kommerziellen Veröffentlichung.',
          },
          {
            q: 'Können Coding-Agenten die App steuern?',
            a: 'Ja. Der Entwickler dokumentiert eine lokale HTTP- und MCP-Schnittstelle für Werkzeuge wie Claude Code, Codex und Cursor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Phosphene wirkt wie eine gute kostenlose Option zum Ausprobieren, wenn Sie einen Mac mit Apple Silicon haben und Videos mit Ton auf dem eigenen Rechner erzeugen möchten, mit Bildern und Musik in derselben App.',
          'Die Vorbehalte: große Downloads, lange Renderzeiten auf kleineren Chips, standardmäßig aktive Nutzungsstatistiken, eine Hailuo-H3-Lizenz, die mehrere große Märkte ausschließt, und Angaben zu Tempo und Datenschutz, die nicht unabhängig geprüft wurden.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Phosphene Website](https://phosphene.video) — Website, Funktionen und FAQ.',
          '[Phosphene Benchmarks](https://phosphene.video/benchmarks/) — Renderzeiten.',
          '[Phosphene Preise](https://phosphene.video/pricing/) — Tarife und Lizenzhinweis.',
          '[Phosphene Datenschutzerklärung](https://phosphene.video/privacy/) — erhobene Daten, Entwickler und Land.',
          '[Phosphene auf GitHub](https://github.com/mrbizarro/phosphene) — Quellcode, Voraussetzungen, Releases.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[DiffusionBear Rezension](/de/power-local-llm/diffusionbear-review) — ein kostenloses lokales Bildstudio für Macs mit Apple Silicon.',
          '[Draw Things Rezension](/de/power-local-llm/draw-things-review) — eine Bild-App für iPhone, iPad und Mac.',
          '[ComfyUI Rezension](/de/power-local-llm/comfyui-review) — die Node-basierte Alternative.',
          '[Das Verzeichnis lokaler LLM-Software](/directory) — weitere lokale KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-fr.webp',
    title: 'Phosphene, notre avis : générateur de vidéo IA local et gratuit pour Mac Apple Silicon',
    seoTitle: 'Avis Phosphene : vidéo IA locale et gratuite sur Mac',
    intro: 'Phosphene est une application Mac libre et gratuite qui crée des vidéos avec son, des images, des chansons et de la voix sur votre propre Mac Apple Silicon. Cet article résume ce que documente le développeur, la configuration requise, le prix, les temps de rendu, une licence de modèle à lire et les alternatives.',
    metaDescription: 'Phosphene est une app Mac gratuite (MIT) de vidéo IA locale avec son, images et chansons. Apple Silicon, 16 Go minimum. Lisez la licence Hailuo H3.',
    twitterDescription: 'Phosphene, notre avis : générateur de vidéo IA local, libre et gratuit pour Mac Apple Silicon. Sources vérifiées, application non testée.',
    audience: 'Les possesseurs d’un Mac Apple Silicon avec au moins 16 Go de mémoire qui veulent générer vidéos, images et musique sur leur propre machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene est une application Mac gratuite sous licence MIT qui, selon son développeur, génère vidéos avec son, images, chansons et voix entièrement sur un Mac Apple Silicon.** Cet avis porte sur la version 5.2.5 du 11 décembre 2026 et s’appuie sur des pages publiques, pas sur un essai.',
    quickAnswerTop: {
      fr: {
        question: 'Phosphene vaut-il un essai pour la vidéo IA locale sur Mac ?',
        answer: 'Oui si vous avez un Mac Apple Silicon avec au moins 16 Go, quelques dizaines de gigaoctets libres et la patience d’attendre plusieurs minutes pour un court clip.',
        bullets: [
          'Vérifiez d’abord votre mémoire : les grands formats et plusieurs fonctions demandent 48 Go ou plus.',
          'Prévoyez environ 40 Go d’espace libre pour la première installation, selon le développeur.',
          'Lisez la licence du modèle Hailuo H3 avant d’utiliser ce moteur.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir Phosphene',
        anchor: 'get-it',
      },
      {
        label: 'En bref',
        anchor: 'at-a-glance',
      },
      {
        label: 'Présentation',
        anchor: 'what-is-phosphene',
      },
      {
        label: 'Prix et licences',
        anchor: 'pricing',
      },
      {
        label: 'Temps de rendu',
        anchor: 'speed',
      },
      {
        label: 'Confidentialité et limites',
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
            text: 'Phosphene est un studio libre et gratuit qui exécute en local des modèles de vidéo, d’image, de musique et de voix sur les Mac Apple Silicon.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une application, téléchargez les modèles voulus, et votre Mac fabrique les clips lui-même, sans crédits à acheter.',
          },
        ],
        items: [
          'Prix : gratuit, avec une offre Pro facultative pour des accélérations et fonctions supplémentaires.',
          'Configuration selon le développeur : Apple Silicon (M1 ou plus récent) et au moins 16 Go de mémoire.',
          'Principaux moteurs vidéo : LTX-2.5 et, en téléchargement facultatif, MiniMax H3 (Hailuo H3).',
          'Aussi inclus : génération et retouche d’images, chansons chantées, synthèse vocale, éditeur de montage et entraînement de personnages.',
          'Piège de licence : selon le développeur, la licence du modèle Hailuo H3 ne couvre pas l’UE, le Royaume-Uni, la Corée du Sud ni les États-Unis.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Phosphene',
        content: [
          '**Le développeur propose une application Mac signée et notariée par Apple, ou une installation via Pinokio.** Les Mac Intel et Windows ne sont pas pris en charge ; Linux sur Apple Silicon n’existe que sous forme de portage communautaire.',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Site officiel',
            Lien: '[phosphene.video](https://phosphene.video)',
          },
          {
            'Élément': 'Téléchargement',
            Lien: '[Page de téléchargement Phosphene](https://phosphene.video/download/)',
          },
          {
            'Élément': 'Code source',
            Lien: '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Confidentialité de Phosphene](https://phosphene.video/privacy/)',
          },
        ],
        note: 'L’installation ne télécharge aucun modèle ; vous les choisissez ensuite.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En bref',
        columns: [
          'Critère',
          'Phosphene',
        ],
        rows: [
          {
            'Critère': 'Version',
            Phosphene: '5.2.5',
          },
          {
            'Critère': 'Dernière mise à jour',
            Phosphene: '11 décembre 2026 (version GitHub)',
          },
          {
            'Critère': 'Licence de l’app',
            Phosphene: 'MIT',
          },
          {
            'Critère': 'Exécution',
            Phosphene: 'Sur votre Mac, via MLX',
          },
          {
            'Critère': 'Hors ligne',
            Phosphene: 'Oui, après téléchargement des modèles, selon le développeur',
          },
          {
            'Critère': 'Génération vidéo',
            Phosphene: 'Oui, avec son',
          },
          {
            'Critère': 'Retouche d’images',
            Phosphene: 'Oui',
          },
          {
            'Critère': 'API locale',
            Phosphene: 'Oui, HTTP et MCP',
          },
          {
            'Critère': 'Mémoire',
            Phosphene: '16 Go minimum',
          },
          {
            'Critère': 'Pays du développeur',
            Phosphene: 'Israël',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'Ce qu’est Phosphene',
        content: [
          '**C’est un studio qui réunit plusieurs modèles ouverts dans une seule interface et les exécute avec le framework MLX d’Apple.** Il est développé par un indépendant connu sous le nom de Mr Bizarro.',
          'Pour la vidéo : texte vers vidéo, image vers vidéo, images de début et de fin, images clés, prolongation de clips et synchronisation labiale. En mode storyboard, un modèle local écrit le découpage, et l’éditeur exporte vers DaVinci Resolve, Premiere Pro ou After Effects.',
          'Il génère et retouche aussi des images (dont FLUX.2 klein, Qwen-Image-Edit et Ideogram 4), compose des chansons avec YuE2, lit des textes avec Qwen3-TTS et entraîne une LoRA de personnage à partir de 15 à 50 photos. L’entraînement demande au moins 24 Go de mémoire.',
          'L’espace disque est le principal coût : le développeur indique environ 27.5 Go pour LTX-2.5, de 23 à 75 Go environ pour les packs Hailuo H3 et environ 11 Go pour la musique.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et licences',
        content: [
          '**L’application est gratuite et libre sous licence MIT ; Pro coûte 15 $ par mois, 120 $ par an ou 199 $ en une fois pour trois ans.** Le développeur annonce qu’à partir du 29 décembre 2026 les nouveaux clients paieront 19, 149 ou 299 $. Pro ajoute des accélérations et des fonctions, une télécommande iPhone et un support prioritaire.',
          'Les modèles ont leurs propres licences, distinctes de la licence MIT de l’application. Selon le développeur, la licence MiniMax de Hailuo H3 ne couvre pas l’UE, le Royaume-Uni, la Corée du Sud ni les États-Unis ; l’application vous demande de l’accepter mais ne vérifie pas où vous êtes. Si vous êtes dans l’une de ces zones, lisez la licence avant d’utiliser ce moteur. Le développeur précise que LTX-2.5, les images et la musique ne sont pas concernés et conseille de vérifier chaque licence avant un usage commercial.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Temps de rendu',
        content: [
          '**Comptez plusieurs minutes par court clip.** Les chiffres ci-dessous sont ceux du développeur, mesurés sur un Mac Studio M4 Max de 64 Go avec la version 5.0.4 ; PromptQuorum ne les a pas reproduits.',
        ],
        columns: [
          'Réglage (clip de 5 s)',
          'Temps annoncé',
        ],
        rows: [
          {
            'Réglage (clip de 5 s)': 'LTX-2.5 Balanced, 1024×576',
            'Temps annoncé': '2 min 26 s',
          },
          {
            'Réglage (clip de 5 s)': 'LTX-2.5 High, 1024×576',
            'Temps annoncé': '4 min 29 s',
          },
          {
            'Réglage (clip de 5 s)': 'Hailuo H3 Standard, 768×448',
            'Temps annoncé': '8 min 55 s',
          },
          {
            'Réglage (clip de 5 s)': 'Hailuo H3 High, 1024×576',
            'Temps annoncé': '14 min 29 s',
          },
        ],
        note: 'Les puces plus modestes sont plus lentes. Le développeur publie des chiffres par puce remontés par les utilisateurs sur sa [page de benchmarks](https://phosphene.video/benchmarks/).',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et limites',
        content: [
          '**Selon le développeur, vos prompts, images, vidéos et chansons ne sont pas envoyés, et le rendu fonctionne hors ligne une fois les modèles téléchargés.** L’application se connecte tout de même à Internet, et PromptQuorum n’a pas analysé son trafic. À savoir :',
        ],
        items: [
          'Les statistiques d’usage anonymes (type de matériel, fonctions utilisées, réussite des rendus) sont activées par défaut ; vous pouvez les couper dans les réglages.',
          'L’application vérifie les mises à jour, et les modèles sont téléchargés depuis leurs hébergeurs.',
          'Les messages au support envoyés depuis l’app joignent un diagnostic, sauf si vous décochez la case.',
          'La télécommande iPhone est une fonction Pro ; hors de chez vous, ses messages passent par un relais qui, selon le développeur, ne peut pas les lire.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene face aux alternatives',
        content: [
          'Ces applications de l’annuaire sont les comparaisons naturelles.',
        ],
        columns: [
          'Application',
          'Plateformes',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            Application: 'Phosphene',
            Plateformes: 'Mac (Apple Silicon)',
            'Prix et licence': 'Gratuit + Pro, MIT',
            'Différence clé': 'Vidéo avec son, images et musique',
          },
          {
            Application: '[DiffusionBear](/fr/power-local-llm/diffusionbear-review)',
            Plateformes: 'Mac (Apple Silicon)',
            'Prix et licence': 'Gratuit, MIT',
            'Différence clé': 'Studio d’images uniquement',
          },
          {
            Application: '[Draw Things](/fr/power-local-llm/draw-things-review)',
            Plateformes: 'iPhone, iPad, Mac',
            'Prix et licence': 'Gratuit, options payantes',
            'Différence clé': 'Fonctionne aussi sur iPhone et iPad',
          },
          {
            Application: '[ComfyUI](/fr/power-local-llm/comfyui-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix et licence': 'Gratuit, GPL-3.0',
            'Différence clé': 'Éditeur à nœuds ; plus de réglages',
          },
        ],
        note: 'Les fonctions et prix de tiers évoluent ; vérifiez chaque projet avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Phosphene fonctionne-t-il sous Windows ou sur Mac Intel ?',
            a: 'Non. Le développeur ne prend en charge que les Mac Apple Silicon.',
          },
          {
            q: 'Un Mac de 16 Go peut-il créer des vidéos avec ?',
            a: 'Selon le développeur, oui, dans des formats réduits. LTX-2.5 en pleine taille demande 48 Go ou plus.',
          },
          {
            q: 'Faut-il un compte ou des crédits ?',
            a: 'Selon le développeur, la version gratuite ne demande ni compte ni clé API, sans frais par rendu ni filigrane.',
          },
          {
            q: 'Puis-je utiliser les vidéos commercialement ?',
            a: 'Cela dépend de la licence du modèle utilisé, pas seulement de la licence MIT de l’application. Vérifiez-la avant toute publication commerciale.',
          },
          {
            q: 'Des agents de code peuvent-ils la piloter ?',
            a: 'Oui. Le développeur documente une interface locale HTTP et MCP pour des outils comme Claude Code, Codex et Cursor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Phosphene paraît être une bonne option gratuite à essayer si vous avez un Mac Apple Silicon et voulez créer des vidéos avec son sur votre machine, avec images et musique dans la même application.',
          'Les réserves : téléchargements lourds, rendus lents sur les puces modestes, statistiques activées par défaut, une licence Hailuo H3 qui exclut plusieurs grands marchés, et des affirmations sur la vitesse et la confidentialité non vérifiées de façon indépendante.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Phosphene](https://phosphene.video) — site, fonctions et FAQ.',
          '[Benchmarks Phosphene](https://phosphene.video/benchmarks/) — temps de rendu.',
          '[Tarifs Phosphene](https://phosphene.video/pricing/) — offres et note de licence.',
          '[Confidentialité Phosphene](https://phosphene.video/privacy/) — données collectées, développeur et pays.',
          '[Phosphene sur GitHub](https://github.com/mrbizarro/phosphene) — code source, configuration, versions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur DiffusionBear](/fr/power-local-llm/diffusionbear-review) — un studio d’images local gratuit pour Mac Apple Silicon.',
          '[Avis sur Draw Things](/fr/power-local-llm/draw-things-review) — une app d’images pour iPhone, iPad et Mac.',
          '[Avis sur ComfyUI](/fr/power-local-llm/comfyui-review) — l’alternative à nœuds.',
          '[L’annuaire des logiciels LLM locaux](/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-ja.webp',
    title: 'Phosphene レビュー：Apple Silicon Mac向けの無料ローカルAI動画生成アプリ',
    seoTitle: 'Phosphene レビュー：Macで使える無料のローカルAI動画生成',
    intro: 'Phosphene は、手元の Apple Silicon Mac で音声付き動画・画像・楽曲・読み上げを生成する無料のオープンソースアプリです。このレビューでは、開発者の説明、必要な環境、料金、生成時間、読んでおくべきモデルライセンス、代替アプリをまとめます。',
    metaDescription: 'Phosphene は音声付きAI動画・画像・楽曲をMac上で生成する無料アプリ（MIT）。Apple Silicon、メモリ16GB以上。Hailuo H3のライセンスは要確認。',
    twitterDescription: 'Phosphene レビュー：Apple Silicon Mac向けの無料オープンソースのローカルAI動画生成アプリ。公開情報を確認、実機テストはしていません。',
    audience: 'メモリ16GB以上の Apple Silicon Mac で、動画・画像・音楽を自分のマシンで生成したい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene は MIT ライセンスの無料 Mac アプリで、開発者によれば音声付き動画・画像・楽曲・音声読み上げをすべて Apple Silicon Mac 上で生成します。** 本レビューは2026年12月11日公開のバージョン5.2.5が対象で、実機テストではなく公開ページに基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'MacでローカルAI動画を作るなら Phosphene は試す価値がありますか？',
        answer: '16GB以上の Apple Silicon Mac と数十GBの空き容量があり、短いクリップに数分待てるなら試す価値があります。',
        bullets: [
          'まずメモリ容量を確認してください。大きなサイズや一部の機能は48GB以上が必要です。',
          '開発者によると、初回インストールには約40GBの空き容量が必要です。',
          'Hailuo H3 を使う前に、そのモデルライセンスを読んでください。',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '早見表',
        anchor: 'at-a-glance',
      },
      {
        label: 'Phosphene とは',
        anchor: 'what-is-phosphene',
      },
      {
        label: '料金とライセンス',
        anchor: 'pricing',
      },
      {
        label: '生成時間',
        anchor: 'speed',
      },
      {
        label: 'プライバシーと制限',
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
            text: 'Phosphene は、動画・画像・音楽・音声のモデルを Apple Silicon Mac でローカル実行する無料のオープンソーススタジオです。',
          },
          {
            type: 'plain-terms',
            text: 'Mac アプリを入れて必要なモデルをダウンロードすれば、クレジットを買わずに Mac 自身がクリップを作ります。',
          },
        ],
        items: [
          '料金：無料。追加の高速化と機能がある有料の Pro は任意です。',
          '必要環境（開発者による）：Apple Silicon（M1以降）とメモリ16GB以上。',
          '主な動画エンジン：LTX-2.5 と、追加ダウンロードの MiniMax H3（Hailuo H3）。',
          '画像の生成・編集、ボーカル入り楽曲、読み上げ、タイムライン編集、キャラクター学習も搭載。',
          'ライセンスの注意：開発者によると、Hailuo H3 のモデルライセンスは EU・英国・韓国・米国を対象外としています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Phosphene の入手方法',
        content: [
          '**開発者は Apple の署名と公証を受けた Mac アプリ、または Pinokio 経由のインストールを提供しています。** Intel Mac と Windows は非対応で、Apple Silicon 上の Linux はコミュニティ版のみです。',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': '公式サイト',
            'リンク': '[phosphene.video](https://phosphene.video)',
          },
          {
            '項目': 'ダウンロード',
            'リンク': '[Phosphene ダウンロードページ](https://phosphene.video/download/)',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[Phosphene プライバシーポリシー](https://phosphene.video/privacy/)',
          },
        ],
        note: 'セットアップ時点ではモデルはダウンロードされず、後から選びます。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '早見表',
        columns: [
          '項目',
          'Phosphene',
        ],
        rows: [
          {
            '項目': 'バージョン',
            Phosphene: '5.2.5',
          },
          {
            '項目': '最終更新',
            Phosphene: '2026年12月11日（GitHubリリース）',
          },
          {
            '項目': 'アプリのライセンス',
            Phosphene: 'MIT',
          },
          {
            '項目': '実行場所',
            Phosphene: 'Mac 上（MLX）',
          },
          {
            '項目': 'オフライン利用',
            Phosphene: 'モデル取得後は可能（開発者による）',
          },
          {
            '項目': '動画生成',
            Phosphene: '対応（音声付き）',
          },
          {
            '項目': '画像編集',
            Phosphene: '対応',
          },
          {
            '項目': 'ローカルAPI',
            Phosphene: '対応（HTTP・MCP）',
          },
          {
            '項目': 'メモリ',
            Phosphene: '16GB以上',
          },
          {
            '項目': '開発者の所在国',
            Phosphene: 'イスラエル',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'Phosphene とは',
        content: [
          '**複数のオープンモデルを1つの画面にまとめ、Apple の MLX フレームワークで実行するスタジオアプリです。** 開発者は Mr Bizarro と名乗る個人開発者です。',
          '動画では、テキストや画像からの生成、開始・終了フレーム指定、キーフレーム、クリップの延長、リップシンクに対応します。ストーリーボード機能ではローカルモデルがカット割りを作成し、編集画面は DaVinci Resolve、Premiere Pro、After Effects に書き出せます。',
          '画像の生成・編集（FLUX.2 klein、Qwen-Image-Edit、Ideogram 4 など）、YuE2 による作曲、Qwen3-TTS による読み上げ、15〜50枚の写真からのキャラクター LoRA 学習もできます。学習には24GB以上のメモリが必要です。',
          '負担になるのはディスク容量です。開発者の目安は LTX-2.5 が約27.5GB、Hailuo H3 の各パックが約23〜75GB、音楽が約11GBです。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '料金とライセンス',
        content: [
          '**アプリは MIT ライセンスの無料オープンソースです。Pro は月額15米ドル、年額120米ドル、または3年分の買い切り199米ドルです。** 開発者は、2026年12月29日以降の新規購入は19・149・299米ドルになると告知しています。Pro には一部の高速化と機能、iPhone からの遠隔操作、優先サポートが含まれます。',
          'モデルにはアプリの MIT とは別のライセンスがあります。開発者によると、Hailuo H3 の MiniMax ライセンスは EU・英国・韓国・米国を対象外としており、アプリは同意を求めますが所在地は確認しません。該当地域の方は、このエンジンを使う前にライセンスを読んでください。開発者は LTX-2.5・画像・音楽には影響しないとし、商用利用前に各モデルのライセンスを確認するよう勧めています。',
        ],
      },
      speed: {
        id: 'speed',
        title: '生成時間',
        content: [
          '**短いクリップ1本に数分かかります。** 以下は開発者がバージョン5.0.4を M4 Max・64GB の Mac Studio で測定した値で、PromptQuorum は再現していません。',
        ],
        columns: [
          '設定（5秒のクリップ）',
          '開発者の測定値',
        ],
        rows: [
          {
            '設定（5秒のクリップ）': 'LTX-2.5 Balanced、1024×576',
            '開発者の測定値': '2分26秒',
          },
          {
            '設定（5秒のクリップ）': 'LTX-2.5 High、1024×576',
            '開発者の測定値': '4分29秒',
          },
          {
            '設定（5秒のクリップ）': 'Hailuo H3 Standard、768×448',
            '開発者の測定値': '8分55秒',
          },
          {
            '設定（5秒のクリップ）': 'Hailuo H3 High、1024×576',
            '開発者の測定値': '14分29秒',
          },
        ],
        note: '性能の低いチップではさらに時間がかかります。利用者から寄せられたチップ別の値は[ベンチマークページ](https://phosphene.video/benchmarks/)に公開されています。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーと制限',
        content: [
          '**開発者によると、プロンプト・画像・動画・楽曲はアップロードされず、モデル取得後はオフラインで生成できます。** ただしアプリはインターネットに接続することがあり、PromptQuorum は通信を調査していません。知っておくべき点：',
        ],
        items: [
          '匿名の利用統計（ハードウェア区分、使用機能、生成の成否など）は初期状態で有効です。設定で無効にできます。',
          'アプリは更新を確認し、モデルは配布元からダウンロードします。',
          'アプリから送るサポート依頼には、チェックを外さない限り診断情報が含まれます。',
          'iPhone からの遠隔操作は Pro の機能で、外出先ではメッセージが中継サーバーを経由します（開発者は中継側では読めないとしています）。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene と代替アプリの比較',
        content: [
          'ディレクトリ掲載の次のアプリが比較対象になります。',
        ],
        columns: [
          'アプリ',
          '対応環境',
          '料金とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'Phosphene',
            '対応環境': 'Mac（Apple Silicon）',
            '料金とライセンス': '無料＋Pro、MIT',
            '主な違い': '音声付き動画・画像・音楽',
          },
          {
            'アプリ': '[DiffusionBear](/ja/power-local-llm/diffusionbear-review)',
            '対応環境': 'Mac（Apple Silicon）',
            '料金とライセンス': '無料、MIT',
            '主な違い': '画像生成専用',
          },
          {
            'アプリ': '[Draw Things](/ja/power-local-llm/draw-things-review)',
            '対応環境': 'iPhone、iPad、Mac',
            '料金とライセンス': '無料（有料オプションあり）',
            '主な違い': 'iPhone・iPadでも動作',
          },
          {
            'アプリ': '[ComfyUI](/ja/power-local-llm/comfyui-review)',
            '対応環境': 'Mac、Windows、Linux',
            '料金とライセンス': '無料、GPL-3.0',
            '主な違い': 'ノード編集型で設定が多め',
          },
        ],
        note: '他社の機能や料金は変わります。選ぶ前に各プロジェクトで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Windows や Intel Mac で動きますか？',
            a: 'いいえ。開発者が対応するのは Apple Silicon Mac のみです。',
          },
          {
            q: '16GBの Mac でも動画を作れますか？',
            a: '開発者によると、小さいサイズなら可能です。LTX-2.5 のフルサイズは48GB以上が必要です。',
          },
          {
            q: 'アカウントやクレジットは必要ですか？',
            a: '開発者によると、無料版はアカウントも APIキーも不要で、生成ごとの料金や透かしもありません。',
          },
          {
            q: '作った動画は商用利用できますか？',
            a: 'アプリの MIT ライセンスだけでなく、使ったモデルのライセンス次第です。商用公開の前に確認してください。',
          },
          {
            q: 'コーディングエージェントから操作できますか？',
            a: 'はい。開発者は Claude Code、Codex、Cursor などから使えるローカルの HTTP・MCP インターフェースを公開しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'Apple Silicon Mac を持ち、音声付き動画を自分のマシンで作りたいなら、画像と音楽も同じアプリで扱える Phosphene は試す価値のある無料の選択肢に見えます。',
          '注意点は、ダウンロードが大きいこと、小型チップでは生成が遅いこと、利用統計が初期状態で有効なこと、Hailuo H3 のライセンスが主要な市場を対象外としていること、そして速度やプライバシーの説明が第三者に検証されていないことです。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Phosphene 公式サイト](https://phosphene.video) — 公式サイト、機能、FAQ。',
          '[Phosphene ベンチマーク](https://phosphene.video/benchmarks/) — 生成時間。',
          '[Phosphene 料金](https://phosphene.video/pricing/) — 料金プランとライセンスの注記。',
          '[Phosphene プライバシーポリシー](https://phosphene.video/privacy/) — 収集データ、開発者と所在国。',
          '[GitHub の Phosphene](https://github.com/mrbizarro/phosphene) — ソースコード、必要環境、リリース。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[DiffusionBear レビュー](/ja/power-local-llm/diffusionbear-review) — Apple Silicon Mac向けの無料ローカル画像スタジオ。',
          '[Draw Things レビュー](/ja/power-local-llm/draw-things-review) — iPhone・iPad・Mac向けの画像アプリ。',
          '[ComfyUI レビュー](/ja/power-local-llm/comfyui-review) — ノード型の代替ツール。',
          '[ローカルLLMソフトウェア一覧](/directory) — その他のローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-zh.webp',
    title: 'Phosphene 评测：面向 Apple Silicon Mac 的免费本地 AI 视频生成器',
    seoTitle: 'Phosphene 评测：Mac 上免费的本地 AI 视频生成器',
    intro: 'Phosphene 是一款免费开源的 Mac 应用，可在你自己的 Apple Silicon Mac 上生成带声音的视频、图片、歌曲和语音。本文汇总开发者的说明、硬件要求、价格、渲染时间、一项需要阅读的模型许可以及替代方案。',
    metaDescription: 'Phosphene 是免费的 MIT 许可 Mac 应用，在本地生成带声音的 AI 视频、图片和歌曲。需 Apple Silicon 和 16 GB 以上内存，使用 Hailuo H3 前请看许可。',
    twitterDescription: 'Phosphene 评测：面向 Apple Silicon Mac 的免费开源本地 AI 视频生成器。已核对公开资料，未做实机测试。',
    audience: '拥有 16 GB 以上内存的 Apple Silicon Mac、希望在自己电脑上生成视频、图片和音乐的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene 是一款采用 MIT 许可的免费 Mac 应用，据开发者介绍，带声音的视频、图片、歌曲和语音全部在 Apple Silicon Mac 上生成。** 本评测针对 2026 年 12 月 11 日发布的 5.2.5 版，依据公开页面撰写，未做实机测试。',
    quickAnswerTop: {
      zh: {
        question: '想在 Mac 上本地生成 AI 视频，值得试试 Phosphene 吗？',
        answer: '如果你有 16 GB 以上内存的 Apple Silicon Mac、能腾出几十 GB 磁盘空间，并且愿意为一段短片等几分钟，那就值得一试。',
        bullets: [
          '先看内存大小：更大的画面和部分功能需要 48 GB 以上。',
          '据开发者说明，首次安装约需 40 GB 可用磁盘空间。',
          '使用 Hailuo H3 引擎前，请先阅读它的模型许可。',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取 Phosphene',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: '这是什么',
        anchor: 'what-is-phosphene',
      },
      {
        label: '价格与许可',
        anchor: 'pricing',
      },
      {
        label: '渲染时间',
        anchor: 'speed',
      },
      {
        label: '隐私与限制',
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
            text: 'Phosphene 是一款免费开源的工作室应用，在 Apple Silicon Mac 上本地运行视频、图像、音乐和语音模型。',
          },
          {
            type: 'plain-terms',
            text: '装一个 Mac 应用，下载需要的模型，片段就由你的 Mac 自己生成，不用购买点数。',
          },
        ],
        items: [
          '价格：免费；可选付费 Pro 套餐提供额外加速和功能。',
          '开发者给出的要求：Apple Silicon（M1 或更新）和至少 16 GB 内存。',
          '主要视频引擎：LTX-2.5，以及可选下载的 MiniMax H3（Hailuo H3）。',
          '还包括：图片生成与编辑、带人声的歌曲、文字转语音、时间线编辑器和角色训练。',
          '许可上的坑：据开发者说明，Hailuo H3 的模型许可不覆盖欧盟、英国、韩国和美国。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取 Phosphene',
        content: [
          '**开发者提供经 Apple 签名和公证的 Mac 应用，也可以通过 Pinokio 安装。** 不支持 Intel Mac 和 Windows；Apple Silicon 上的 Linux 版仅为社区移植。',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': '官方网站',
            '链接': '[phosphene.video](https://phosphene.video)',
          },
          {
            '项目': '下载',
            '链接': '[Phosphene 下载页](https://phosphene.video/download/)',
          },
          {
            '项目': '源代码',
            '链接': '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            '项目': '隐私政策',
            '链接': '[Phosphene 隐私政策](https://phosphene.video/privacy/)',
          },
        ],
        note: '安装过程本身不下载模型，之后由你自行选择。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一览',
        columns: [
          '属性',
          'Phosphene',
        ],
        rows: [
          {
            '属性': '版本',
            Phosphene: '5.2.5',
          },
          {
            '属性': '最近更新',
            Phosphene: '2026 年 12 月 11 日（GitHub 发布）',
          },
          {
            '属性': '应用许可',
            Phosphene: 'MIT',
          },
          {
            '属性': '运行位置',
            Phosphene: '在你的 Mac 上，基于 MLX',
          },
          {
            '属性': '离线可用',
            Phosphene: '下载模型后可以（开发者说法）',
          },
          {
            '属性': '视频生成',
            Phosphene: '支持，带声音',
          },
          {
            '属性': '图片编辑',
            Phosphene: '支持',
          },
          {
            '属性': '本地 API',
            Phosphene: '支持，HTTP 和 MCP',
          },
          {
            '属性': '内存',
            Phosphene: '至少 16 GB',
          },
          {
            '属性': '开发者所在国',
            Phosphene: '以色列',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'Phosphene 是什么',
        content: [
          '**它是一款把多个开放模型整合到同一界面、用 Apple 的 MLX 框架运行的工作室应用。** 开发者是一位署名 Mr Bizarro 的独立开发者。',
          '视频方面支持文生视频、图生视频、首尾帧、关键帧、片段延长和对口型。分镜模式由本地模型撰写镜头列表，时间线编辑器可导出到 DaVinci Resolve、Premiere Pro 或 After Effects。',
          '此外还能生成和编辑图片（包括 FLUX.2 klein、Qwen-Image-Edit 和 Ideogram 4）、用 YuE2 写歌、用 Qwen3-TTS 朗读文本，并用 15 到 50 张照片训练角色 LoRA。训练需要 24 GB 以上内存。',
          '主要代价是磁盘空间：开发者给出的数字是 LTX-2.5 约 27.5 GB、Hailuo H3 各套件约 23 到 75 GB、音乐约 11 GB。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '价格与许可',
        content: [
          '**应用本身免费开源（MIT）；Pro 为每月 $15、每年 $120，或一次性 $199 用三年。** 开发者公告称，2026 年 12 月 29 日起新购价格为 $19、$149 或 $299。Pro 增加部分加速和功能、iPhone 远程控制和优先支持。',
          '模型另有各自的许可，与应用的 MIT 许可无关。据开发者说明，Hailuo H3 的 MiniMax 许可不覆盖欧盟、英国、韩国和美国；应用会要求你接受许可，但不检查你的所在地。如果你身处这些地区，使用该引擎前请先阅读许可。开发者表示 LTX-2.5、图片和音乐不受影响，并建议商用前逐一核对模型许可。',
        ],
      },
      speed: {
        id: 'speed',
        title: '渲染时间',
        content: [
          '**一段短片通常要几分钟。** 以下数字来自开发者，用 5.0.4 版在配备 M4 Max、64 GB 的 Mac Studio 上测得；PromptQuorum 未做复测。',
        ],
        columns: [
          '设置（5 秒片段）',
          '开发者测得时间',
        ],
        rows: [
          {
            '设置（5 秒片段）': 'LTX-2.5 Balanced，1024×576',
            '开发者测得时间': '2 分 26 秒',
          },
          {
            '设置（5 秒片段）': 'LTX-2.5 High，1024×576',
            '开发者测得时间': '4 分 29 秒',
          },
          {
            '设置（5 秒片段）': 'Hailuo H3 Standard，768×448',
            '开发者测得时间': '8 分 55 秒',
          },
          {
            '设置（5 秒片段）': 'Hailuo H3 High，1024×576',
            '开发者测得时间': '14 分 29 秒',
          },
        ],
        note: '性能较弱的芯片更慢。开发者在[基准测试页面](https://phosphene.video/benchmarks/)公布了用户上报的各芯片数据。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私与限制',
        content: [
          '**开发者表示提示词、图片、视频和歌曲不会上传，模型下载完成后可离线渲染。** 应用仍会联网，PromptQuorum 未检查其网络流量。需要了解：',
        ],
        items: [
          '匿名使用统计（硬件类别、使用的功能、渲染是否成功等）默认开启，可在设置中关闭。',
          '应用会检查更新，模型从各自的托管方下载。',
          '从应用内发送的支持请求默认附带诊断信息，取消勾选即可不发。',
          'iPhone 远程控制是 Pro 功能；离家使用时消息经中继服务器转发，开发者称中继无法读取内容。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene 与替代方案对比',
        content: [
          '目录中的以下应用是自然的比较对象。',
        ],
        columns: [
          '应用',
          '平台',
          '价格与许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'Phosphene',
            '平台': 'Mac（Apple Silicon）',
            '价格与许可': '免费 + Pro，MIT',
            '主要区别': '带声音的视频、图片和音乐',
          },
          {
            '应用': '[DiffusionBear](/zh/power-local-llm/diffusionbear-review)',
            '平台': 'Mac（Apple Silicon）',
            '价格与许可': '免费，MIT',
            '主要区别': '仅做图片',
          },
          {
            '应用': '[Draw Things](/zh/power-local-llm/draw-things-review)',
            '平台': 'iPhone、iPad、Mac',
            '价格与许可': '免费，含付费选项',
            '主要区别': '也可在 iPhone 和 iPad 上运行',
          },
          {
            '应用': '[ComfyUI](/zh/power-local-llm/comfyui-review)',
            '平台': 'Mac、Windows、Linux',
            '价格与许可': '免费，GPL-3.0',
            '主要区别': '节点编辑器，配置更多',
          },
        ],
        note: '第三方功能和价格会变化，决定前请到各项目核对。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Phosphene 能在 Windows 或 Intel Mac 上运行吗？',
            a: '不能。开发者只支持 Apple Silicon Mac。',
          },
          {
            q: '16 GB 的 Mac 能用它生成视频吗？',
            a: '据开发者说明可以，但仅限较小尺寸。全尺寸 LTX-2.5 需要 48 GB 以上。',
          },
          {
            q: '需要账号或点数吗？',
            a: '据开发者说明，免费版不需要账号或 API 密钥，也没有按次收费和水印。',
          },
          {
            q: '生成的视频可以商用吗？',
            a: '这取决于所用模型的许可，而不只是应用的 MIT 许可。商用发布前请核对。',
          },
          {
            q: '编程智能体可以控制它吗？',
            a: '可以。开发者提供了本地 HTTP 和 MCP 接口，供 Claude Code、Codex、Cursor 等工具使用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你有 Apple Silicon Mac，想在自己的电脑上生成带声音的视频，并在同一个应用里做图片和音乐，Phosphene 看起来是值得一试的免费选择。',
          '需要保留的地方：下载量大、较弱芯片渲染慢、使用统计默认开启、Hailuo H3 许可排除了几个大市场，以及速度和隐私说法未经独立核实。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Phosphene 官网](https://phosphene.video) — 官网、功能与常见问题。',
          '[Phosphene 基准测试](https://phosphene.video/benchmarks/) — 渲染时间。',
          '[Phosphene 价格](https://phosphene.video/pricing/) — 套餐与许可说明。',
          '[Phosphene 隐私政策](https://phosphene.video/privacy/) — 收集的数据、开发者与国家。',
          '[GitHub 上的 Phosphene](https://github.com/mrbizarro/phosphene) — 源代码、系统要求与版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[DiffusionBear 评测](/zh/power-local-llm/diffusionbear-review) — 面向 Apple Silicon Mac 的免费本地图像工作室。',
          '[Draw Things 评测](/zh/power-local-llm/draw-things-review) — 适用于 iPhone、iPad 和 Mac 的图像应用。',
          '[ComfyUI 评测](/zh/power-local-llm/comfyui-review) — 基于节点的替代方案。',
          '[本地 LLM 软件目录](/directory) — 更多本地 AI 工具。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-es.webp',
    title: 'Reseña de Phosphene: generador de vídeo con IA local y gratuito para Mac con Apple Silicon',
    seoTitle: 'Phosphene: vídeo con IA local y gratis para tu Mac',
    intro: 'Phosphene es una app para Mac gratuita y de código abierto que crea vídeo con sonido, imágenes, canciones y voz en tu propio Mac con Apple Silicon. Esta reseña resume lo que documenta su desarrollador, los requisitos, el precio, los tiempos de render, una licencia de modelo que conviene leer y las alternativas.',
    metaDescription: 'Phosphene es una app gratuita (MIT) para Mac que crea vídeo con IA y sonido, imágenes y canciones en local. Desde 16 GB. Revisa la licencia de Hailuo H3.',
    twitterDescription: 'Reseña de Phosphene: generador de vídeo con IA local, gratuito y de código abierto para Mac con Apple Silicon. Fuentes revisadas, sin prueba propia.',
    audience: 'Usuarios de Mac con Apple Silicon y al menos 16 GB de memoria que quieren generar vídeo, imágenes y música en su propio equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene es una app para Mac gratuita con licencia MIT que, según su desarrollador, genera vídeo con sonido, imágenes, canciones y voz íntegramente en un Mac con Apple Silicon.** Esta reseña trata la versión 5.2.5, publicada el 11 de diciembre de 2026, y se basa en páginas públicas, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Merece la pena probar Phosphene para crear vídeo con IA local en un Mac?',
        answer: 'Sí, si tienes un Mac con Apple Silicon y 16 GB o más, decenas de gigabytes libres y paciencia para esperar varios minutos por un clip corto.',
        bullets: [
          'Mira primero tu memoria: los tamaños grandes y varias funciones piden 48 GB o más.',
          'Reserva unos 40 GB de disco para la primera instalación, según el desarrollador.',
          'Lee la licencia del modelo Hailuo H3 antes de usar ese motor.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Descargar Phosphene',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es',
        anchor: 'what-is-phosphene',
      },
      {
        label: 'Precio y licencias',
        anchor: 'pricing',
      },
      {
        label: 'Tiempos de render',
        anchor: 'speed',
      },
      {
        label: 'Privacidad y límites',
        anchor: 'privacy',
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
            text: 'Phosphene es un estudio gratuito y de código abierto que ejecuta en local modelos de vídeo, imagen, música y voz en Mac con Apple Silicon.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una app, descargas los modelos que quieras y tu Mac crea los clips por sí mismo, sin comprar créditos.',
          },
        ],
        items: [
          'Precio: gratis, con un plan Pro opcional con aceleraciones y funciones adicionales.',
          'Requisitos según el desarrollador: Apple Silicon (M1 o posterior) y al menos 16 GB de memoria.',
          'Motores de vídeo principales: LTX-2.5 y, como descarga opcional, MiniMax H3 (Hailuo H3).',
          'También incluye: generación y edición de imágenes, canciones con voz, texto a voz, editor de línea de tiempo y entrenamiento de personajes.',
          'Ojo con la licencia: según el desarrollador, la licencia del modelo Hailuo H3 no cubre la UE, el Reino Unido, Corea del Sur ni EE. UU.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Descargar Phosphene',
        content: [
          '**El desarrollador ofrece una app para Mac firmada y notarizada por Apple, o la instalación mediante Pinokio.** No admite Mac con Intel ni Windows; Linux en Apple Silicon solo existe como adaptación de la comunidad.',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Enlace: '[phosphene.video](https://phosphene.video)',
          },
          {
            Elemento: 'Descarga',
            Enlace: '[Página de descarga de Phosphene](https://phosphene.video/download/)',
          },
          {
            Elemento: 'Código fuente',
            Enlace: '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Privacidad de Phosphene](https://phosphene.video/privacy/)',
          },
        ],
        note: 'La instalación no descarga modelos; los eliges después.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Aspecto',
          'Phosphene',
        ],
        rows: [
          {
            Aspecto: 'Versión',
            Phosphene: '5.2.5',
          },
          {
            Aspecto: 'Última actualización',
            Phosphene: '11 de diciembre de 2026 (versión en GitHub)',
          },
          {
            Aspecto: 'Licencia de la app',
            Phosphene: 'MIT',
          },
          {
            Aspecto: 'Dónde se ejecuta',
            Phosphene: 'En tu Mac, con MLX',
          },
          {
            Aspecto: 'Sin conexión',
            Phosphene: 'Sí, tras descargar los modelos, según el desarrollador',
          },
          {
            Aspecto: 'Generación de vídeo',
            Phosphene: 'Sí, con sonido',
          },
          {
            Aspecto: 'Edición de imágenes',
            Phosphene: 'Sí',
          },
          {
            Aspecto: 'API local',
            Phosphene: 'Sí, HTTP y MCP',
          },
          {
            Aspecto: 'Memoria',
            Phosphene: '16 GB como mínimo',
          },
          {
            Aspecto: 'País del desarrollador',
            Phosphene: 'Israel',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'Qué es Phosphene',
        content: [
          '**Es un estudio que reúne varios modelos abiertos en una sola interfaz y los ejecuta con el framework MLX de Apple.** Lo desarrolla una persona independiente que firma como Mr Bizarro.',
          'En vídeo ofrece texto a vídeo, imagen a vídeo, fotograma inicial y final, fotogramas clave, ampliación de clips y sincronización labial. En el modo storyboard un modelo local escribe la lista de planos, y el editor exporta a DaVinci Resolve, Premiere Pro o After Effects.',
          'Además genera y edita imágenes (entre otros con FLUX.2 klein, Qwen-Image-Edit e Ideogram 4), compone canciones con YuE2, lee textos con Qwen3-TTS y entrena una LoRA de personaje con 15 a 50 fotos. El entrenamiento requiere 24 GB de memoria o más.',
          'El espacio en disco es el principal coste: el desarrollador indica unos 27.5 GB para LTX-2.5, entre 23 y 75 GB aproximadamente para los paquetes de Hailuo H3 y unos 11 GB para música.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y licencias',
        content: [
          '**La app es gratuita y de código abierto con licencia MIT; Pro cuesta 15 USD al mes, 120 USD al año o 199 USD en un solo pago por tres años.** El desarrollador anuncia que desde el 29 de diciembre de 2026 los nuevos compradores pagarán 19, 149 o 299 USD. Pro añade aceleraciones y funciones, control desde el iPhone y soporte prioritario.',
          'Los modelos tienen sus propias licencias, aparte de la licencia MIT de la app. Según el desarrollador, la licencia de MiniMax para Hailuo H3 no cubre la UE, el Reino Unido, Corea del Sur ni EE. UU.; la app te pide aceptarla pero no comprueba dónde estás. Si estás en alguno de esos lugares, lee la licencia antes de usar ese motor. El desarrollador afirma que LTX-2.5, las imágenes y la música no se ven afectados y aconseja revisar cada licencia antes de un uso comercial.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Tiempos de render',
        content: [
          '**Cuenta con minutos por cada clip corto.** Las cifras siguientes son del desarrollador, medidas en un Mac Studio con M4 Max y 64 GB con la versión 5.0.4; PromptQuorum no las ha reproducido.',
        ],
        columns: [
          'Ajuste (clip de 5 s)',
          'Tiempo declarado',
        ],
        rows: [
          {
            'Ajuste (clip de 5 s)': 'LTX-2.5 Balanced, 1024×576',
            'Tiempo declarado': '2 min 26 s',
          },
          {
            'Ajuste (clip de 5 s)': 'LTX-2.5 High, 1024×576',
            'Tiempo declarado': '4 min 29 s',
          },
          {
            'Ajuste (clip de 5 s)': 'Hailuo H3 Standard, 768×448',
            'Tiempo declarado': '8 min 55 s',
          },
          {
            'Ajuste (clip de 5 s)': 'Hailuo H3 High, 1024×576',
            'Tiempo declarado': '14 min 29 s',
          },
        ],
        note: 'Los chips menos potentes tardan más. El desarrollador publica cifras por chip enviadas por usuarios en su [página de benchmarks](https://phosphene.video/benchmarks/).',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y límites',
        content: [
          '**Según el desarrollador, los prompts, imágenes, vídeos y canciones no se suben, y el render funciona sin conexión una vez descargados los modelos.** Aun así la app se conecta a Internet, y PromptQuorum no ha analizado su tráfico. Conviene saber:',
        ],
        items: [
          'Las estadísticas de uso anónimas (tipo de equipo, funciones usadas, éxito de los renders) vienen activadas; puedes desactivarlas en Ajustes.',
          'La app busca actualizaciones y los modelos se descargan desde sus servidores de origen.',
          'Los mensajes de soporte enviados desde la app incluyen un diagnóstico salvo que desmarques la casilla.',
          'El control desde iPhone es una función Pro; fuera de casa sus mensajes pasan por un relé que, según el desarrollador, no puede leerlos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene frente a las alternativas',
        content: [
          'Estas apps del directorio son la comparación natural.',
        ],
        columns: [
          'App',
          'Plataformas',
          'Precio y licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: 'Phosphene',
            Plataformas: 'Mac (Apple Silicon)',
            'Precio y licencia': 'Gratis + Pro, MIT',
            'Diferencia principal': 'Vídeo con sonido, imágenes y música',
          },
          {
            App: '[DiffusionBear](/es/power-local-llm/diffusionbear-review)',
            Plataformas: 'Mac (Apple Silicon)',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia principal': 'Solo estudio de imágenes',
          },
          {
            App: '[Draw Things](/es/power-local-llm/draw-things-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Precio y licencia': 'Gratis, con opciones de pago',
            'Diferencia principal': 'También en iPhone y iPad',
          },
          {
            App: '[ComfyUI](/es/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio y licencia': 'Gratis, GPL-3.0',
            'Diferencia principal': 'Editor de nodos; más configuración',
          },
        ],
        note: 'Las funciones y precios de terceros cambian; revisa cada proyecto antes de decidir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Phosphene en Windows o en Mac con Intel?',
            a: 'No. El desarrollador solo admite Mac con Apple Silicon.',
          },
          {
            q: '¿Puede un Mac de 16 GB crear vídeo con él?',
            a: 'Según el desarrollador, sí, en tamaños pequeños. LTX-2.5 a tamaño completo necesita 48 GB o más.',
          },
          {
            q: '¿Necesito cuenta o créditos?',
            a: 'Según el desarrollador, la app gratuita no requiere cuenta ni clave de API y no cobra por render ni añade marca de agua.',
          },
          {
            q: '¿Puedo usar los vídeos comercialmente?',
            a: 'Depende de la licencia del modelo que uses, no solo de la licencia MIT de la app. Compruébala antes de publicar con fines comerciales.',
          },
          {
            q: '¿Pueden controlarlo los agentes de código?',
            a: 'Sí. El desarrollador documenta una interfaz local HTTP y MCP para herramientas como Claude Code, Codex y Cursor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Phosphene parece una buena opción gratuita para probar si tienes un Mac con Apple Silicon y quieres crear vídeo con sonido en tu propio equipo, con imágenes y música en la misma app.',
          'Las reservas: descargas grandes, renders lentos en chips modestos, estadísticas activadas hasta que las apagues, una licencia de Hailuo H3 que excluye varios mercados grandes y afirmaciones de velocidad y privacidad sin verificación independiente.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Phosphene](https://phosphene.video) — web, funciones y preguntas frecuentes.',
          '[Benchmarks de Phosphene](https://phosphene.video/benchmarks/) — tiempos de render.',
          '[Precios de Phosphene](https://phosphene.video/pricing/) — planes y nota de licencia.',
          '[Privacidad de Phosphene](https://phosphene.video/privacy/) — datos recogidos, desarrollador y país.',
          '[Phosphene en GitHub](https://github.com/mrbizarro/phosphene) — código fuente, requisitos y versiones.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de DiffusionBear](/es/power-local-llm/diffusionbear-review) — un estudio de imágenes local y gratuito para Mac con Apple Silicon.',
          '[Reseña de Draw Things](/es/power-local-llm/draw-things-review) — una app de imágenes para iPhone, iPad y Mac.',
          '[Reseña de ComfyUI](/es/power-local-llm/comfyui-review) — la alternativa basada en nodos.',
          '[El directorio de software LLM local](/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-pt.webp',
    title: 'Análise do Phosphene: gerador de vídeo com IA local e gratuito para Macs com Apple Silicon',
    seoTitle: 'Phosphene: vídeo com IA local e grátis no seu Mac',
    intro: 'O Phosphene é um app para Mac gratuito e de código aberto que cria vídeo com som, imagens, músicas e voz no seu próprio Mac com Apple Silicon. Esta análise resume o que o desenvolvedor documenta, os requisitos, o preço, os tempos de renderização, uma licença de modelo que vale a pena ler e as alternativas.',
    metaDescription: 'O Phosphene é um app grátis (MIT) para Mac que cria vídeo com IA e som, imagens e músicas localmente. A partir de 16 GB. Veja a licença do Hailuo H3.',
    twitterDescription: 'Análise do Phosphene: gerador de vídeo com IA local, gratuito e de código aberto para Macs com Apple Silicon. Fontes conferidas, sem teste próprio.',
    audience: 'Donos de Mac com Apple Silicon e pelo menos 16 GB de memória que querem gerar vídeo, imagens e música no próprio computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**O Phosphene é um app para Mac gratuito sob licença MIT que, segundo o desenvolvedor, gera vídeo com som, imagens, músicas e voz inteiramente em um Mac com Apple Silicon.** Esta análise trata da versão 5.2.5, lançada em 11 de dezembro de 2026, e se baseia em páginas públicas, não em testes próprios.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena testar o Phosphene para criar vídeo com IA local no Mac?',
        answer: 'Vale, se você tem um Mac com Apple Silicon e 16 GB ou mais, dezenas de gigabytes livres e paciência para esperar alguns minutos por um clipe curto.',
        bullets: [
          'Confira a memória primeiro: tamanhos maiores e vários recursos pedem 48 GB ou mais.',
          'Reserve cerca de 40 GB de disco para a primeira instalação, segundo o desenvolvedor.',
          'Leia a licença do modelo Hailuo H3 antes de usar esse motor.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Baixar o Phosphene',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é',
        anchor: 'what-is-phosphene',
      },
      {
        label: 'Preço e licenças',
        anchor: 'pricing',
      },
      {
        label: 'Tempos de renderização',
        anchor: 'speed',
      },
      {
        label: 'Privacidade e limites',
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
        label: 'Leia também',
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
            text: 'O Phosphene é um estúdio gratuito e de código aberto que executa localmente modelos de vídeo, imagem, música e voz em Macs com Apple Silicon.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um app, baixa os modelos que quiser e o próprio Mac cria os clipes, sem comprar créditos.',
          },
        ],
        items: [
          'Preço: grátis, com um plano Pro opcional com acelerações e recursos extras.',
          'Requisitos segundo o desenvolvedor: Apple Silicon (M1 ou mais novo) e pelo menos 16 GB de memória.',
          'Principais motores de vídeo: LTX-2.5 e, como download opcional, MiniMax H3 (Hailuo H3).',
          'Também inclui: geração e edição de imagens, músicas com vocal, texto para voz, editor de linha do tempo e treino de personagens.',
          'Atenção à licença: segundo o desenvolvedor, a licença do modelo Hailuo H3 não cobre a UE, o Reino Unido, a Coreia do Sul nem os EUA.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Baixar o Phosphene',
        content: [
          '**O desenvolvedor oferece um app para Mac assinado e autenticado pela Apple, ou a instalação pelo Pinokio.** Macs com Intel e Windows não são compatíveis; Linux em Apple Silicon existe apenas como versão da comunidade.',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Site',
            Link: '[phosphene.video](https://phosphene.video)',
          },
          {
            Item: 'Download',
            Link: '[Página de download do Phosphene](https://phosphene.video/download/)',
          },
          {
            Item: 'Código-fonte',
            Link: '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Privacidade do Phosphene](https://phosphene.video/privacy/)',
          },
        ],
        note: 'A instalação não baixa modelos; você os escolhe depois.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'Phosphene',
        ],
        rows: [
          {
            Atributo: 'Versão',
            Phosphene: '5.2.5',
          },
          {
            Atributo: 'Última atualização',
            Phosphene: '11 de dezembro de 2026 (versão no GitHub)',
          },
          {
            Atributo: 'Licença do app',
            Phosphene: 'MIT',
          },
          {
            Atributo: 'Onde roda',
            Phosphene: 'No seu Mac, via MLX',
          },
          {
            Atributo: 'Funciona offline',
            Phosphene: 'Sim, após baixar os modelos, segundo o desenvolvedor',
          },
          {
            Atributo: 'Geração de vídeo',
            Phosphene: 'Sim, com som',
          },
          {
            Atributo: 'Edição de imagens',
            Phosphene: 'Sim',
          },
          {
            Atributo: 'API local',
            Phosphene: 'Sim, HTTP e MCP',
          },
          {
            Atributo: 'Memória',
            Phosphene: 'Mínimo de 16 GB',
          },
          {
            Atributo: 'País do desenvolvedor',
            Phosphene: 'Israel',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'O que é o Phosphene',
        content: [
          '**É um estúdio que reúne vários modelos abertos em uma só interface e os executa com o framework MLX da Apple.** É desenvolvido por uma pessoa independente que assina como Mr Bizarro.',
          'Em vídeo, oferece texto para vídeo, imagem para vídeo, quadro inicial e final, quadros-chave, extensão de clipes e sincronia labial. No modo storyboard um modelo local escreve a lista de planos, e o editor exporta para DaVinci Resolve, Premiere Pro ou After Effects.',
          'Também gera e edita imagens (com FLUX.2 klein, Qwen-Image-Edit e Ideogram 4, entre outros), compõe músicas com YuE2, lê textos com Qwen3-TTS e treina uma LoRA de personagem com 15 a 50 fotos. O treino exige 24 GB de memória ou mais.',
          'O espaço em disco é o principal custo: o desenvolvedor indica cerca de 27.5 GB para o LTX-2.5, aproximadamente 23 a 75 GB para os pacotes do Hailuo H3 e cerca de 11 GB para música.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e licenças',
        content: [
          '**O app é gratuito e de código aberto sob MIT; o Pro custa US$ 15 por mês, US$ 120 por ano ou US$ 199 em pagamento único por três anos.** O desenvolvedor anuncia que, a partir de 29 de dezembro de 2026, novos compradores pagarão US$ 19, 149 ou 299. O Pro acrescenta acelerações e recursos, controle pelo iPhone e suporte prioritário.',
          'Os modelos têm licenças próprias, separadas da licença MIT do app. Segundo o desenvolvedor, a licença da MiniMax para o Hailuo H3 não cobre a UE, o Reino Unido, a Coreia do Sul nem os EUA; o app pede que você a aceite, mas não verifica onde você está. Se você está em um desses lugares, leia a licença antes de usar esse motor. O desenvolvedor diz que LTX-2.5, imagens e música não são afetados e recomenda conferir cada licença antes de uso comercial.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'Tempos de renderização',
        content: [
          '**Conte com minutos por clipe curto.** Os números abaixo são do próprio desenvolvedor, medidos em um Mac Studio com M4 Max e 64 GB na versão 5.0.4; o PromptQuorum não os reproduziu.',
        ],
        columns: [
          'Ajuste (clipe de 5 s)',
          'Tempo informado',
        ],
        rows: [
          {
            'Ajuste (clipe de 5 s)': 'LTX-2.5 Balanced, 1024×576',
            'Tempo informado': '2 min 26 s',
          },
          {
            'Ajuste (clipe de 5 s)': 'LTX-2.5 High, 1024×576',
            'Tempo informado': '4 min 29 s',
          },
          {
            'Ajuste (clipe de 5 s)': 'Hailuo H3 Standard, 768×448',
            'Tempo informado': '8 min 55 s',
          },
          {
            'Ajuste (clipe de 5 s)': 'Hailuo H3 High, 1024×576',
            'Tempo informado': '14 min 29 s',
          },
        ],
        note: 'Chips menores demoram mais. O desenvolvedor publica números por chip enviados por usuários na [página de benchmarks](https://phosphene.video/benchmarks/).',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e limites',
        content: [
          '**Segundo o desenvolvedor, prompts, imagens, vídeos e músicas não são enviados, e a renderização funciona offline depois que os modelos são baixados.** Ainda assim o app se conecta à internet, e o PromptQuorum não analisou o tráfego. O que saber:',
        ],
        items: [
          'Estatísticas de uso anônimas (tipo de hardware, recursos usados, sucesso das renderizações) vêm ativadas; dá para desligar nos Ajustes.',
          'O app verifica atualizações, e os modelos são baixados dos servidores de origem.',
          'Mensagens ao suporte enviadas pelo app incluem diagnóstico, a menos que você desmarque a caixa.',
          'O controle pelo iPhone é um recurso Pro; fora de casa, as mensagens passam por um retransmissor que, segundo o desenvolvedor, não consegue lê-las.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene vs. alternativas',
        content: [
          'Estes apps do diretório são a comparação natural.',
        ],
        columns: [
          'App',
          'Plataformas',
          'Preço e licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: 'Phosphene',
            Plataformas: 'Mac (Apple Silicon)',
            'Preço e licença': 'Grátis + Pro, MIT',
            'Principal diferença': 'Vídeo com som, imagens e música',
          },
          {
            App: '[DiffusionBear](/pt/power-local-llm/diffusionbear-review)',
            Plataformas: 'Mac (Apple Silicon)',
            'Preço e licença': 'Grátis, MIT',
            'Principal diferença': 'Só estúdio de imagens',
          },
          {
            App: '[Draw Things](/pt/power-local-llm/draw-things-review)',
            Plataformas: 'iPhone, iPad, Mac',
            'Preço e licença': 'Grátis, com opções pagas',
            'Principal diferença': 'Também roda em iPhone e iPad',
          },
          {
            App: '[ComfyUI](/pt/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço e licença': 'Grátis, GPL-3.0',
            'Principal diferença': 'Editor de nós; mais configuração',
          },
        ],
        note: 'Recursos e preços de terceiros mudam; confira cada projeto antes de decidir.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Phosphene roda no Windows ou em Macs com Intel?',
            a: 'Não. O desenvolvedor só oferece suporte a Macs com Apple Silicon.',
          },
          {
            q: 'Um Mac de 16 GB consegue gerar vídeo?',
            a: 'Segundo o desenvolvedor, sim, em tamanhos menores. O LTX-2.5 em tamanho total precisa de 48 GB ou mais.',
          },
          {
            q: 'Preciso de conta ou créditos?',
            a: 'Segundo o desenvolvedor, o app gratuito não exige conta nem chave de API e não cobra por renderização nem põe marca d’água.',
          },
          {
            q: 'Posso usar os vídeos comercialmente?',
            a: 'Depende da licença do modelo usado, não só da licença MIT do app. Confira antes de publicar para fins comerciais.',
          },
          {
            q: 'Agentes de código conseguem controlar o app?',
            a: 'Sim. O desenvolvedor documenta uma interface local HTTP e MCP para ferramentas como Claude Code, Codex e Cursor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Phosphene parece uma boa opção gratuita para testar se você tem um Mac com Apple Silicon e quer criar vídeo com som no próprio computador, com imagens e música no mesmo app.',
          'As ressalvas: downloads grandes, renderização lenta em chips menores, estatísticas ligadas até você desativar, uma licença do Hailuo H3 que exclui vários mercados grandes e afirmações de velocidade e privacidade sem verificação independente.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Phosphene](https://phosphene.video) — site, recursos e perguntas frequentes.',
          '[Benchmarks do Phosphene](https://phosphene.video/benchmarks/) — tempos de renderização.',
          '[Preços do Phosphene](https://phosphene.video/pricing/) — planos e nota de licença.',
          '[Privacidade do Phosphene](https://phosphene.video/privacy/) — dados coletados, desenvolvedor e país.',
          '[Phosphene no GitHub](https://github.com/mrbizarro/phosphene) — código-fonte, requisitos e versões.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do DiffusionBear](/pt/power-local-llm/diffusionbear-review) — um estúdio de imagens local e gratuito para Macs com Apple Silicon.',
          '[Análise do Draw Things](/pt/power-local-llm/draw-things-review) — um app de imagens para iPhone, iPad e Mac.',
          '[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — a alternativa baseada em nós.',
          '[O diretório de software LLM local](/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-ar.webp',
    title: 'مراجعة Phosphene: مولّد فيديو بالذكاء الاصطناعي محلي ومجاني لأجهزة Mac بمعالج Apple Silicon',
    seoTitle: 'مراجعة Phosphene: فيديو بالذكاء الاصطناعي محليًا على Mac',
    intro: 'Phosphene تطبيق Mac مجاني ومفتوح المصدر ينشئ فيديو مع الصوت وصورًا وأغاني وكلامًا على جهاز Mac بمعالج Apple Silicon. تعرض هذه المراجعة ما يوثّقه المطوّر، والمتطلبات، والسعر، وأوقات التوليد، وترخيص نموذج ينبغي قراءته، والبدائل.',
    metaDescription: 'Phosphene تطبيق Mac مجاني برخصة MIT ينشئ محليًا فيديو بالذكاء الاصطناعي مع الصوت وصورًا وأغاني. يتطلب Apple Silicon و16 GB. راجع ترخيص Hailuo H3.',
    twitterDescription: 'مراجعة Phosphene: مولّد فيديو محلي بالذكاء الاصطناعي، مجاني ومفتوح المصدر لأجهزة Apple Silicon. راجعنا المصادر دون اختبار عملي.',
    audience: 'أصحاب أجهزة Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر الراغبون في توليد الفيديو والصور والموسيقى على أجهزتهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene تطبيق Mac مجاني برخصة MIT يولّد، وفق مطوّره، الفيديو مع الصوت والصور والأغاني والكلام بالكامل على جهاز Mac بمعالج Apple Silicon.** تتناول هذه المراجعة الإصدار 5.2.5 الصادر في 11 ديسمبر 2026، وتستند إلى صفحات عامة لا إلى اختبار عملي.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق Phosphene التجربة لتوليد فيديو محليًا على Mac؟',
        answer: 'نعم إن كان لديك Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر، ومساحة تبلغ عشرات الغيغابايت، وتقبل الانتظار دقائق لمقطع قصير.',
        bullets: [
          'تحقق من حجم الذاكرة أولًا: الأحجام الأكبر وعدة ميزات تتطلب 48 GB أو أكثر.',
          'خصّص نحو 40 GB من المساحة للتثبيت الأول، وفق المطوّر.',
          'اقرأ ترخيص نموذج Hailuo H3 قبل استخدام هذا المحرك.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على Phosphene',
        anchor: 'get-it',
      },
      {
        label: 'لمحة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو',
        anchor: 'what-is-phosphene',
      },
      {
        label: 'السعر والتراخيص',
        anchor: 'pricing',
      },
      {
        label: 'أوقات التوليد',
        anchor: 'speed',
      },
      {
        label: 'الخصوصية والقيود',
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
            text: 'Phosphene استوديو مجاني ومفتوح المصدر يشغّل نماذج الفيديو والصور والموسيقى والكلام محليًا على أجهزة Apple Silicon.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا واحدًا وتنزّل النماذج التي تريدها، فيصنع جهازك المقاطع بنفسه دون شراء أرصدة.',
          },
        ],
        items: [
          'السعر: مجاني، مع خطة Pro مدفوعة اختيارية لتسريعات وميزات إضافية.',
          'المتطلبات وفق المطوّر: Apple Silicon (M1 أو أحدث) وذاكرة 16 GB على الأقل.',
          'محركا الفيديو الرئيسيان: LTX-2.5، وMiniMax H3 (Hailuo H3) كتنزيل اختياري.',
          'يشمل أيضًا: توليد الصور وتحريرها، وأغاني بصوت غنائي، وتحويل النص إلى كلام، ومحرر مونتاج، وتدريب الشخصيات.',
          'تنبيه الترخيص: وفق المطوّر، لا يشمل ترخيص نموذج Hailuo H3 الاتحاد الأوروبي ولا المملكة المتحدة ولا كوريا الجنوبية ولا الولايات المتحدة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Phosphene',
        content: [
          '**يقدّم المطوّر تطبيق Mac موقّعًا وموثّقًا من Apple، أو التثبيت عبر Pinokio.** لا يدعم أجهزة Mac بمعالج Intel ولا Windows، ونسخة Linux على Apple Silicon من إعداد المجتمع فقط.',
        ],
        columns: [
          'البند',
          'الرابط',
        ],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'الرابط': '[phosphene.video](https://phosphene.video)',
          },
          {
            'البند': 'التنزيل',
            'الرابط': '[صفحة تنزيل Phosphene](https://phosphene.video/download/)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'الرابط': '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            'البند': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية Phosphene](https://phosphene.video/privacy/)',
          },
        ],
        note: 'لا ينزّل الإعداد أي نماذج؛ تختارها بعد ذلك.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'لمحة سريعة',
        columns: [
          'الخاصية',
          'Phosphene',
        ],
        rows: [
          {
            'الخاصية': 'الإصدار',
            Phosphene: '5.2.5',
          },
          {
            'الخاصية': 'آخر تحديث',
            Phosphene: '11 ديسمبر 2026 (إصدار GitHub)',
          },
          {
            'الخاصية': 'ترخيص التطبيق',
            Phosphene: 'MIT',
          },
          {
            'الخاصية': 'مكان التشغيل',
            Phosphene: 'على جهازك عبر MLX',
          },
          {
            'الخاصية': 'دون اتصال',
            Phosphene: 'نعم بعد تنزيل النماذج، وفق المطوّر',
          },
          {
            'الخاصية': 'توليد الفيديو',
            Phosphene: 'نعم مع الصوت',
          },
          {
            'الخاصية': 'تحرير الصور',
            Phosphene: 'نعم',
          },
          {
            'الخاصية': 'واجهة API محلية',
            Phosphene: 'نعم، HTTP وMCP',
          },
          {
            'الخاصية': 'الذاكرة',
            Phosphene: '16 GB على الأقل',
          },
          {
            'الخاصية': 'بلد المطوّر',
            Phosphene: 'إسرائيل',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'ما هو Phosphene',
        content: [
          '**هو تطبيق استوديو يجمع عدة نماذج مفتوحة في واجهة واحدة ويشغّلها بإطار MLX من Apple.** يطوّره مطوّر مستقل يعرّف نفسه باسم Mr Bizarro.',
          'في الفيديو يوفّر التحويل من نص أو صورة إلى فيديو، وإطاري البداية والنهاية، والإطارات المفتاحية، وإطالة المقاطع، ومزامنة الشفاه. وفي وضع القصة المصورة يكتب نموذج محلي قائمة اللقطات، ويصدّر المحرر إلى DaVinci Resolve أو Premiere Pro أو After Effects.',
          'كما يولّد الصور ويحررها (منها FLUX.2 klein وQwen-Image-Edit وIdeogram 4)، ويؤلف الأغاني بنموذج YuE2، ويقرأ النصوص بنموذج Qwen3-TTS، ويدرّب LoRA لشخصية من 15 إلى 50 صورة. يتطلب التدريب ذاكرة 24 GB أو أكثر.',
          'المساحة هي الكلفة الأبرز: يذكر المطوّر نحو 27.5 GB لنموذج LTX-2.5، ونحو 23 إلى 75 GB لحزم Hailuo H3، ونحو 11 GB للموسيقى.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والتراخيص',
        content: [
          '**التطبيق مجاني ومفتوح المصدر برخصة MIT؛ وتكلف خطة Pro مبلغ $15 شهريًا أو $120 سنويًا أو $199 دفعة واحدة لثلاث سنوات.** يعلن المطوّر أن المشترين الجدد سيدفعون من 29 ديسمبر 2026 مبلغ $19 أو $149 أو $299. تضيف Pro بعض التسريعات والميزات، وتحكمًا من iPhone، ودعمًا ذا أولوية.',
          'للنماذج تراخيصها الخاصة المنفصلة عن رخصة MIT للتطبيق. ووفق المطوّر، لا يشمل ترخيص MiniMax لنموذج Hailuo H3 الاتحاد الأوروبي ولا المملكة المتحدة ولا كوريا الجنوبية ولا الولايات المتحدة، ويطلب التطبيق قبول الترخيص لكنه لا يتحقق من موقعك. إن كنت في إحدى هذه المناطق فاقرأ الترخيص قبل استخدام المحرك. ويقول المطوّر إن LTX-2.5 والصور والموسيقى غير متأثرة، وينصح بمراجعة ترخيص كل نموذج قبل الاستخدام التجاري.',
        ],
      },
      speed: {
        id: 'speed',
        title: 'أوقات التوليد',
        content: [
          '**توقّع دقائق لكل مقطع قصير.** الأرقام التالية للمطوّر، قيست على Mac Studio بمعالج M4 Max وذاكرة 64 GB بالإصدار 5.0.4، ولم يُعد PromptQuorum قياسها.',
        ],
        columns: [
          'الإعداد (مقطع 5 ثوانٍ)',
          'زمن المطوّر',
        ],
        rows: [
          {
            'الإعداد (مقطع 5 ثوانٍ)': 'LTX-2.5 Balanced، 1024×576',
            'زمن المطوّر': '2 د 26 ث',
          },
          {
            'الإعداد (مقطع 5 ثوانٍ)': 'LTX-2.5 High، 1024×576',
            'زمن المطوّر': '4 د 29 ث',
          },
          {
            'الإعداد (مقطع 5 ثوانٍ)': 'Hailuo H3 Standard، 768×448',
            'زمن المطوّر': '8 د 55 ث',
          },
          {
            'الإعداد (مقطع 5 ثوانٍ)': 'Hailuo H3 High، 1024×576',
            'زمن المطوّر': '14 د 29 ث',
          },
        ],
        note: 'المعالجات الأصغر أبطأ. وينشر المطوّر أرقامًا لكل معالج أرسلها المستخدمون في [صفحة قياسات الأداء](https://phosphene.video/benchmarks/).',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والقيود',
        content: [
          '**يقول المطوّر إن الأوامر النصية والصور والفيديوهات والأغاني لا تُرفع، وإن التوليد يعمل دون اتصال بعد تنزيل النماذج.** لكن التطبيق يتصل بالإنترنت، ولم يفحص PromptQuorum حركة بياناته. ما ينبغي معرفته:',
        ],
        items: [
          'إحصاءات الاستخدام المجهولة (مثل فئة العتاد والميزات المستخدمة ونجاح التوليد) مفعّلة افتراضيًا، ويمكن إيقافها من الإعدادات.',
          'يتحقق التطبيق من التحديثات، وتُنزَّل النماذج من مستضيفيها.',
          'تتضمن رسائل الدعم المرسلة من التطبيق بيانات تشخيصية ما لم تلغِ تحديد الخانة.',
          'التحكم من iPhone ميزة في Pro؛ وخارج المنزل تمر رسائله عبر خادم وسيط يقول المطوّر إنه لا يستطيع قراءتها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene مقارنة بالبدائل',
        content: [
          'هذه التطبيقات من الدليل هي المقارنة الطبيعية.',
        ],
        columns: [
          'التطبيق',
          'المنصات',
          'السعر والترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': 'Phosphene',
            'المنصات': 'Mac (Apple Silicon)',
            'السعر والترخيص': 'مجاني + Pro، MIT',
            'الفرق الأبرز': 'فيديو مع الصوت وصور وموسيقى',
          },
          {
            'التطبيق': '[DiffusionBear](/ar/power-local-llm/diffusionbear-review)',
            'المنصات': 'Mac (Apple Silicon)',
            'السعر والترخيص': 'مجاني، MIT',
            'الفرق الأبرز': 'للصور فقط',
          },
          {
            'التطبيق': '[Draw Things](/ar/power-local-llm/draw-things-review)',
            'المنصات': 'iPhone وiPad وMac',
            'السعر والترخيص': 'مجاني مع خيارات مدفوعة',
            'الفرق الأبرز': 'يعمل أيضًا على iPhone وiPad',
          },
          {
            'التطبيق': '[ComfyUI](/ar/power-local-llm/comfyui-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر والترخيص': 'مجاني، GPL-3.0',
            'الفرق الأبرز': 'محرر عُقد وإعداد أكثر',
          },
        ],
        note: 'تتغير ميزات الأطراف الأخرى وأسعارها؛ تحقق من كل مشروع قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Phosphene على Windows أو أجهزة Intel؟',
            a: 'لا. يدعم المطوّر أجهزة Mac بمعالج Apple Silicon فقط.',
          },
          {
            q: 'هل يستطيع Mac بذاكرة 16 GB توليد الفيديو؟',
            a: 'وفق المطوّر نعم، بأحجام أصغر. ويتطلب LTX-2.5 بالحجم الكامل 48 GB أو أكثر.',
          },
          {
            q: 'هل أحتاج إلى حساب أو أرصدة؟',
            a: 'وفق المطوّر لا يتطلب التطبيق المجاني حسابًا ولا مفتاح API، ولا رسوم لكل مقطع ولا علامة مائية.',
          },
          {
            q: 'هل يمكنني استخدام الفيديوهات تجاريًا؟',
            a: 'يتوقف ذلك على ترخيص النموذج المستخدم لا على رخصة MIT للتطبيق وحدها. تحقق منه قبل النشر التجاري.',
          },
          {
            q: 'هل يمكن لوكلاء البرمجة التحكم به؟',
            a: 'نعم. يوثّق المطوّر واجهة محلية عبر HTTP وMCP لأدوات مثل Claude Code وCodex وCursor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يبدو Phosphene خيارًا مجانيًا جيدًا للتجربة إن كان لديك Mac بمعالج Apple Silicon وتريد فيديو مع الصوت على جهازك، مع الصور والموسيقى في التطبيق نفسه.',
          'التحفظات: تنزيلات كبيرة، وتوليد بطيء على المعالجات الأصغر، وإحصاءات مفعّلة حتى توقفها، وترخيص Hailuo H3 يستثني أسواقًا كبيرة، وادعاءات السرعة والخصوصية لم تُراجع باستقلال.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Phosphene](https://phosphene.video) — الموقع والميزات والأسئلة الشائعة.',
          '[قياسات أداء Phosphene](https://phosphene.video/benchmarks/) — أوقات التوليد.',
          '[أسعار Phosphene](https://phosphene.video/pricing/) — الخطط وملاحظة الترخيص.',
          '[سياسة خصوصية Phosphene](https://phosphene.video/privacy/) — البيانات المجمعة والمطوّر والبلد.',
          '[Phosphene على GitHub](https://github.com/mrbizarro/phosphene) — الشيفرة المصدرية والمتطلبات والإصدارات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة DiffusionBear](/ar/power-local-llm/diffusionbear-review) — استوديو صور محلي مجاني لأجهزة Apple Silicon.',
          '[مراجعة Draw Things](/ar/power-local-llm/draw-things-review) — تطبيق صور لأجهزة iPhone وiPad وMac.',
          '[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — البديل القائم على العُقد.',
          '[دليل برامج LLM المحلية](/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-11',
    dateModified: '2026-12-11',
    next_refresh_due: '2027-06-11',
    theme: 'Image & Video Generation',
    heroImage: '/images/phosphene-review-hero-ko.webp',
    title: 'Phosphene 리뷰: Apple Silicon Mac용 무료 로컬 AI 영상 생성기',
    seoTitle: 'Phosphene 리뷰: Mac용 무료 로컬 AI 영상 생성기',
    intro: 'Phosphene은 사용자의 Apple Silicon Mac에서 소리가 있는 영상, 이미지, 노래, 음성을 만드는 무료 오픈소스 앱입니다. 이 리뷰는 개발자의 설명, 필요한 사양, 가격, 렌더링 시간, 꼭 읽어야 할 모델 라이선스, 대안을 정리합니다.',
    metaDescription: 'Phosphene은 소리가 있는 AI 영상, 이미지, 노래를 로컬로 만드는 무료 Mac 앱(MIT)입니다. 16GB 이상 필요, Hailuo H3 라이선스를 확인하세요.',
    twitterDescription: 'Phosphene 리뷰: Apple Silicon Mac용 무료 오픈소스 로컬 AI 영상 생성기. 공개 자료를 확인했으며 직접 테스트하지는 않았습니다.',
    audience: '메모리 16GB 이상의 Apple Silicon Mac에서 영상, 이미지, 음악을 직접 생성하려는 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Phosphene review',
    targetKeywords: [
      'phosphene review',
      'phosphene app',
      'phosphene mac',
      'local ai video generator mac',
      'ltx video mac',
      'phosphene benchmarks',
    ],
    current_models_mentioned: [
      'LTX-2.5',
      'MiniMax H3',
      'FLUX.2 klein',
      'Qwen-Image-Edit',
      'Ideogram 4',
      'YuE2',
      'Qwen3-TTS',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
      'M4 Max',
      '16 GB unified memory',
    ],
    leadAnswerBlock: '**Phosphene은 MIT 라이선스의 무료 Mac 앱으로, 개발자에 따르면 소리가 있는 영상, 이미지, 노래, 음성을 모두 Apple Silicon Mac에서 생성합니다.** 이 리뷰는 2026년 12월 11일에 나온 5.2.5 버전을 다루며, 직접 테스트가 아닌 공개 페이지를 근거로 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mac에서 로컬 AI 영상을 만들려면 Phosphene을 써 볼 만합니까?',
        answer: '16GB 이상의 Apple Silicon Mac과 수십 GB의 여유 공간이 있고 짧은 클립에 몇 분을 기다릴 수 있다면 써 볼 만합니다.',
        bullets: [
          '먼저 메모리 용량을 확인하십시오. 큰 해상도와 일부 기능은 48GB 이상이 필요합니다.',
          '개발자에 따르면 첫 설치에는 약 40GB의 여유 공간이 필요합니다.',
          'Hailuo H3 엔진을 쓰기 전에 해당 모델 라이선스를 읽으십시오.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Phosphene 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'Phosphene이란',
        anchor: 'what-is-phosphene',
      },
      {
        label: '가격과 라이선스',
        anchor: 'pricing',
      },
      {
        label: '렌더링 시간',
        anchor: 'speed',
      },
      {
        label: '개인정보와 한계',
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
            text: 'Phosphene은 영상, 이미지, 음악, 음성 모델을 Apple Silicon Mac에서 로컬로 실행하는 무료 오픈소스 스튜디오입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Mac 앱을 설치하고 원하는 모델을 내려받으면 크레딧 구매 없이 Mac이 직접 클립을 만듭니다.',
          },
        ],
        items: [
          '가격: 무료이며, 추가 가속과 기능이 있는 유료 Pro는 선택 사항입니다.',
          '개발자가 밝힌 사양: Apple Silicon(M1 이상)과 메모리 16GB 이상.',
          '주요 영상 엔진: LTX-2.5와 선택 다운로드인 MiniMax H3(Hailuo H3).',
          '이미지 생성·편집, 보컬이 있는 노래, 음성 합성, 타임라인 편집기, 캐릭터 학습도 포함합니다.',
          '라이선스 주의: 개발자에 따르면 Hailuo H3 모델 라이선스는 EU, 영국, 한국, 미국에는 적용되지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Phosphene 받기',
        content: [
          '**개발자는 Apple의 서명과 공증을 받은 Mac 앱, 또는 Pinokio를 통한 설치를 제공합니다.** Intel Mac과 Windows는 지원하지 않으며, Apple Silicon용 Linux는 커뮤니티 이식판만 있습니다.',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': '공식 웹사이트',
            '링크': '[phosphene.video](https://phosphene.video)',
          },
          {
            '항목': '다운로드',
            '링크': '[Phosphene 다운로드 페이지](https://phosphene.video/download/)',
          },
          {
            '항목': '소스 코드',
            '링크': '[mrbizarro/phosphene](https://github.com/mrbizarro/phosphene)',
          },
          {
            '항목': '개인정보처리방침',
            '링크': '[Phosphene 개인정보처리방침](https://phosphene.video/privacy/)',
          },
        ],
        note: '설치 과정에서는 모델을 받지 않으며, 이후에 직접 선택합니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'Phosphene',
        ],
        rows: [
          {
            '항목': '버전',
            Phosphene: '5.2.5',
          },
          {
            '항목': '최근 업데이트',
            Phosphene: '2026년 12월 11일(GitHub 릴리스)',
          },
          {
            '항목': '앱 라이선스',
            Phosphene: 'MIT',
          },
          {
            '항목': '실행 위치',
            Phosphene: '사용자의 Mac(MLX)',
          },
          {
            '항목': '오프라인 사용',
            Phosphene: '모델을 받은 뒤 가능(개발자 설명)',
          },
          {
            '항목': '영상 생성',
            Phosphene: '지원(소리 포함)',
          },
          {
            '항목': '이미지 편집',
            Phosphene: '지원',
          },
          {
            '항목': '로컬 API',
            Phosphene: '지원(HTTP, MCP)',
          },
          {
            '항목': '메모리',
            Phosphene: '16GB 이상',
          },
          {
            '항목': '개발자 소재국',
            Phosphene: '이스라엘',
          },
        ],
      },
      whatIs: {
        id: 'what-is-phosphene',
        title: 'Phosphene이란',
        content: [
          '**여러 공개 모델을 하나의 화면에 모아 Apple의 MLX 프레임워크로 실행하는 스튜디오 앱입니다.** Mr Bizarro라는 이름의 개인 개발자가 만듭니다.',
          '영상에서는 텍스트·이미지 기반 생성, 시작·끝 프레임, 키프레임, 클립 연장, 립싱크를 지원합니다. 스토리보드 모드에서는 로컬 모델이 컷 목록을 작성하고, 편집기는 DaVinci Resolve, Premiere Pro, After Effects로 내보냅니다.',
          '이미지 생성·편집(FLUX.2 klein, Qwen-Image-Edit, Ideogram 4 등), YuE2 작곡, Qwen3-TTS 음성 읽기, 사진 15~50장으로 하는 캐릭터 LoRA 학습도 가능합니다. 학습에는 24GB 이상의 메모리가 필요합니다.',
          '가장 큰 부담은 저장 공간입니다. 개발자 기준으로 LTX-2.5는 약 27.5GB, Hailuo H3 패키지는 약 23~75GB, 음악은 약 11GB입니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '가격과 라이선스',
        content: [
          '**앱은 MIT 라이선스의 무료 오픈소스이며, Pro는 월 $15, 연 $120 또는 3년 일시불 $199입니다.** 개발자는 2026년 12월 29일부터 신규 구매 가격이 $19, $149, $299가 된다고 알렸습니다. Pro에는 일부 가속과 기능, iPhone 원격 제어, 우선 지원이 포함됩니다.',
          '모델에는 앱의 MIT와 별개인 라이선스가 있습니다. 개발자에 따르면 Hailuo H3의 MiniMax 라이선스는 EU, 영국, 한국, 미국에는 적용되지 않으며, 앱은 동의를 요청하지만 사용자의 위치를 확인하지 않습니다. 한국을 포함한 해당 지역 사용자는 이 엔진을 쓰기 전에 라이선스를 읽으십시오. 개발자는 LTX-2.5, 이미지, 음악은 영향이 없다고 하며, 상업적으로 쓰기 전에 모델별 라이선스를 확인하라고 안내합니다.',
        ],
      },
      speed: {
        id: 'speed',
        title: '렌더링 시간',
        content: [
          '**짧은 클립 하나에 몇 분이 걸립니다.** 아래는 개발자가 M4 Max 64GB Mac Studio에서 5.0.4 버전으로 측정한 값이며, PromptQuorum은 재현하지 않았습니다.',
        ],
        columns: [
          '설정(5초 클립)',
          '개발자 측정 시간',
        ],
        rows: [
          {
            '설정(5초 클립)': 'LTX-2.5 Balanced, 1024×576',
            '개발자 측정 시간': '2분 26초',
          },
          {
            '설정(5초 클립)': 'LTX-2.5 High, 1024×576',
            '개발자 측정 시간': '4분 29초',
          },
          {
            '설정(5초 클립)': 'Hailuo H3 Standard, 768×448',
            '개발자 측정 시간': '8분 55초',
          },
          {
            '설정(5초 클립)': 'Hailuo H3 High, 1024×576',
            '개발자 측정 시간': '14분 29초',
          },
        ],
        note: '성능이 낮은 칩은 더 오래 걸립니다. 사용자가 보고한 칩별 수치는 개발자의 [벤치마크 페이지](https://phosphene.video/benchmarks/)에 있습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 한계',
        content: [
          '**개발자는 프롬프트, 사진, 영상, 노래가 업로드되지 않으며 모델을 받은 뒤에는 오프라인으로 렌더링된다고 밝힙니다.** 다만 앱은 인터넷에 연결하며, PromptQuorum은 통신 내용을 조사하지 않았습니다. 알아 둘 점:',
        ],
        items: [
          '익명 사용 통계(하드웨어 등급, 사용 기능, 렌더 성공 여부 등)는 기본으로 켜져 있으며 설정에서 끌 수 있습니다.',
          '앱은 업데이트를 확인하고, 모델은 각 호스트에서 내려받습니다.',
          '앱에서 보내는 지원 요청에는 체크를 해제하지 않으면 진단 정보가 포함됩니다.',
          'iPhone 원격 제어는 Pro 기능이며, 외부에서는 메시지가 중계 서버를 거칩니다(개발자는 중계 서버가 내용을 읽을 수 없다고 합니다).',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Phosphene과 대안 비교',
        content: [
          '디렉터리의 다음 앱들이 비교 대상입니다.',
        ],
        columns: [
          '앱',
          '플랫폼',
          '가격과 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': 'Phosphene',
            '플랫폼': 'Mac(Apple Silicon)',
            '가격과 라이선스': '무료 + Pro, MIT',
            '주요 차이': '소리 있는 영상, 이미지, 음악',
          },
          {
            '앱': '[DiffusionBear](/ko/power-local-llm/diffusionbear-review)',
            '플랫폼': 'Mac(Apple Silicon)',
            '가격과 라이선스': '무료, MIT',
            '주요 차이': '이미지 전용',
          },
          {
            '앱': '[Draw Things](/ko/power-local-llm/draw-things-review)',
            '플랫폼': 'iPhone, iPad, Mac',
            '가격과 라이선스': '무료, 유료 옵션 있음',
            '주요 차이': 'iPhone과 iPad에서도 실행',
          },
          {
            '앱': '[ComfyUI](/ko/power-local-llm/comfyui-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격과 라이선스': '무료, GPL-3.0',
            '주요 차이': '노드 편집기, 설정이 더 필요',
          },
        ],
        note: '타사 기능과 가격은 바뀌므로 선택 전에 각 프로젝트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Windows나 Intel Mac에서 실행됩니까?',
            a: '아니요. 개발자는 Apple Silicon Mac만 지원합니다.',
          },
          {
            q: '16GB Mac으로도 영상을 만들 수 있습니까?',
            a: '개발자에 따르면 작은 해상도로는 가능합니다. LTX-2.5 최대 크기는 48GB 이상이 필요합니다.',
          },
          {
            q: '계정이나 크레딧이 필요합니까?',
            a: '개발자에 따르면 무료 앱은 계정이나 API 키가 필요 없고, 렌더당 요금과 워터마크도 없습니다.',
          },
          {
            q: '만든 영상을 상업적으로 쓸 수 있습니까?',
            a: '앱의 MIT 라이선스뿐 아니라 사용한 모델의 라이선스에 달려 있습니다. 상업적 게시 전에 확인하십시오.',
          },
          {
            q: '코딩 에이전트로 제어할 수 있습니까?',
            a: '예. 개발자는 Claude Code, Codex, Cursor 등을 위한 로컬 HTTP·MCP 인터페이스를 문서화했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'Apple Silicon Mac이 있고 소리가 있는 영상을 직접 만들고 싶다면, 이미지와 음악까지 한 앱에서 다루는 Phosphene은 써 볼 만한 무료 선택지로 보입니다.',
          '유의할 점은 큰 다운로드 용량, 저사양 칩의 느린 렌더링, 기본으로 켜진 사용 통계, 한국을 비롯한 주요 시장을 제외하는 Hailuo H3 라이선스, 그리고 속도와 개인정보 관련 설명이 독립적으로 검증되지 않았다는 점입니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Phosphene 웹사이트](https://phosphene.video) — 웹사이트, 기능, FAQ.',
          '[Phosphene 벤치마크](https://phosphene.video/benchmarks/) — 렌더링 시간.',
          '[Phosphene 요금](https://phosphene.video/pricing/) — 요금제와 라이선스 안내.',
          '[Phosphene 개인정보처리방침](https://phosphene.video/privacy/) — 수집 데이터, 개발자와 국가.',
          '[GitHub의 Phosphene](https://github.com/mrbizarro/phosphene) — 소스 코드, 요구 사양, 릴리스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[DiffusionBear 리뷰](/ko/power-local-llm/diffusionbear-review) — Apple Silicon Mac용 무료 로컬 이미지 스튜디오.',
          '[Draw Things 리뷰](/ko/power-local-llm/draw-things-review) — iPhone, iPad, Mac용 이미지 앱.',
          '[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — 노드 기반 대안.',
          '[로컬 LLM 소프트웨어 디렉터리](/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
