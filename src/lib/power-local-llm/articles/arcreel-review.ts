// ArcReel Review: open-source AI video workspace (arc-reel.com, github.com/ArcReel/ArcReel)
// Slug: arcreel-review
// Companion to: comfyui-review, moneyprinterturbo-review, short-video-factory-review
// Sources (read 2026-12-25, no hands-on testing): arc-reel.com/en + /en/privacy, GitHub README, releases, NOTICE, SECURITY.md,
// docs sources in the repo (getting-started, deployment, providers, comfyui, faq), GitHub API. No impressum found, no HQ flag.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://arc-reel.com/en/',
    nugget: {
      angle: 'the default setup runs on cloud APIs',
      fact: 'The getting-started guide says the default workflow uses remote model APIs and normally needs no local GPU, and that text, image, video and narration calls can incur charges.',
      sourceUrl: 'https://docs.arc-reel.com/en/guide/getting-started',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'ArcReel Review: The Default Setup Runs on Cloud APIs',
    seoTitle: 'ArcReel Review: The Default Setup Runs on Cloud APIs',
    intro: 'ArcReel is an open-source workspace that turns a novel, a script, product material or an idea into short videos with the help of an AI agent. The app runs on your own computer or server, but its standard setup sends the generation work to outside model services. This review rests on the [official site](https://arc-reel.com), the repository and the project documentation; PromptQuorum has not installed or tested ArcReel.',
    metaDescription: 'ArcReel review: open-source AI video workspace for Mac, Windows and Docker. By default it calls model APIs that can bill; local ComfyUI is optional.',
    twitterDescription: 'ArcReel review: you run the video workspace yourself, but by default the models run elsewhere and calls can cost money.',
    audience: 'Creators who want to know what ArcReel runs on their own machine, what it sends to outside model services and what that can cost.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ArcReel review',
    targetKeywords: [
      'arcreel review',
      'arcreel',
      'arcreel desktop',
      'arcreel comfyui',
      'ai video agent open source',
      'novel to video ai',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel is a free, AGPL-3.0 AI video workspace that you install on a Mac or Windows PC, or host with Docker.** **By default the text, image, video and voice models are remote services that can bill you; a local graphics card is used only if you connect a local model service.**',
    quickAnswerTop: {
      en: {
        question: 'Does ArcReel generate video on your own computer?',
        answer: 'Not by default. The project stores your work locally, while its guide says the standard workflow calls remote model APIs.',
        bullets: [
          'Desktop beta for Apple Silicon Macs and 64-bit Windows.',
          'ComfyUI workflows can serve as image or video endpoints.',
          'Anonymous diagnostics are switched on until you turn them off.',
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
        label: 'Before You Install ArcReel',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is ArcReel?',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel is an open-source studio in which an AI agent plans a short video and you review each stage before the final cut.',
          },
          {
            type: 'plain-terms',
            text: 'You give it a story or product pictures, it drafts the script and shots, and outside AI services usually draw the pictures and video.',
          },
        ],
        items: [
          'The maker lists three kinds of project: narration, drama and advertising.',
          'An agent can handle script, assets, storyboard and editing, and each stage can be edited or redone.',
          'Finished work exports as MP4 or as a draft for the mainland China edition of Jianying.',
          'Local generation is possible through a ComfyUI service that you set up yourself.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own pages, read on 25 December 2026. PromptQuorum has not installed or tested ArcReel, so output quality is not judged here.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install ArcReel',
        content: '**Four things to settle before you install: model costs, the unsigned Windows installer, diagnostics and network exposure.**',
        items: [
          'Cost: the [getting-started guide](https://docs.arc-reel.com/en/guide/getting-started) says text, image, video and narration calls can incur charges. ArcReel shows an estimate before you submit and keeps usage records.',
          'Windows: according to the guide, the installer is currently unsigned, so SmartScreen may warn you. The macOS app is signed and notarized.',
          'Diagnostics: the [privacy policy](https://arc-reel.com/en/privacy/) says desktop and self-hosted installs send anonymous usage and error reports by default. Setting `DO_NOT_TRACK=1` disables them, per the [deployment guide](https://docs.arc-reel.com/en/ops/deployment).',
          'Network: the same guide says the default Docker Compose file publishes port 1241 on all network interfaces. The project says direct exposure to the internet is not supported.',
          'Alternatives: [ComfyUI](/power-local-llm/comfyui-review) if you want to build the generation pipeline on your own GPU yourself.',
        ],
        note: 'Each point is the project’s own statement; none was checked in a running copy.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'What Is ArcReel?',
        content: [
          '**ArcReel is a web-style studio, packaged as a desktop app or a Docker service, that carries a video project from source text to final cut.** You keep character, look, scene, prop and product references and reuse them across shots, compare several takes and restore earlier versions.',
          'The embedded agent can run on an API provider, a custom local command-line agent, or an optional sign-in with a Claude Code, Codex or Antigravity subscription; check your provider’s terms before using a subscription this way. Outside clients can also connect through the `/mcp` endpoint.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The desktop installers are on the project site and on GitHub Releases; Docker covers Linux, Intel Macs and servers.**',
        ],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'macOS',
            Details: '`.dmg` for Apple Silicon only, beta: [download](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Option: 'Windows',
            Details: 'x64 setup `.exe`, beta: [download](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Option: 'Docker',
            Details: '[Compose files and steps](https://docs.arc-reel.com/en/guide/getting-started), at least 2 GB free memory',
          },
          {
            Option: 'Price',
            Details: 'Free software; model calls billed by your providers',
          },
          {
            Option: 'Website',
            Details: '[arc-reel.com](https://arc-reel.com)',
          },
          {
            Option: 'Privacy policy',
            Details: '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            Option: 'Source code',
            Details: '[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 with added attribution terms',
          },
        ],
        note: 'The latest release read for this review was 1.1.0, published on 25 December 2026. The [NOTICE file](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) adds attribution duties for modified versions, and the maker offers a separate commercial licence.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Models',
        content: [
          '**The list below comes from the project documentation; none of it has been tested.**',
        ],
        items: [
          '**Two ways to make shots.** Storyboard-to-video or reference-to-video, with voiceover generated alongside.',
          '**Timeline editor.** Arrange multi-track cuts inside the studio before export.',
          '**Approval levels.** The embedded agent’s permissions are configurable; external MCP hosts apply their own.',
          '**ComfyUI as a local engine.** You import an API-format workflow that already runs in [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) and map its nodes. Your hardware then has to carry the models that workflow uses.',
          '**Other endpoints.** Custom providers take a base URL, so a service you run yourself can be added if it speaks a supported protocol.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          'Creators who want an agent to draft a multi-shot video but approve the steps themselves.',
          'People already paying for image and video APIs who want one place to manage references and takes.',
          'ComfyUI users who want script and storyboard tooling around their own workflows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          'Video quality and how well characters stay consistent across shots.',
          'What a finished episode costs; that depends on the providers and models you choose.',
          'How much graphics memory a local setup needs; the workflow you bring decides it.',
          'CapCut import: the project itself says this is not yet verified.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL 3.0',
            'Key difference': 'A node editor that runs the models itself; no script or agent layer is its focus',
          },
          {
            App: '[MoneyPrinterTurbo](/power-local-llm/moneyprinterturbo-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Turns a topic into a narrated short clip with less manual control',
          },
          {
            App: '[AI Short Video Factory](/power-local-llm/short-video-factory-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Builds shorts from your own video clips plus script and voice-over',
          },
        ],
        note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use ArcReel without any paid service?',
            a: 'Only if every step you need has a local or free provider. The documentation shows ComfyUI for images and video, but does not promise a fully offline pipeline.',
          },
          {
            q: 'Where does the desktop app keep projects?',
            a: 'In `~/Library/Application Support/ArcReel/data` on macOS and `%LOCALAPPDATA%\\ArcReel\\data` on Windows, according to the guide.',
          },
          {
            q: 'Can a team share one instance?',
            a: 'The security policy says instances shared by users who do not trust each other are unsupported, because there is no per-user access control.',
          },
          {
            q: 'What happens to my prompts and media?',
            a: 'The privacy policy says project files and keys stay on your device or configured storage, and that model requests go straight to the providers you choose.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ArcReel suits creators who want a structured, reviewable path from story to short video and accept that the heavy generation usually happens at a paid provider. It is a young desktop beta with an unsigned Windows build. For work that must stay on your own hardware, plan on building the ComfyUI side first and check every provider setting.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — product page, read 25 December 2026',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, releases, NOTICE and security policy, read 25 December 2026',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — install and cost notes',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, ports and environment variables',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — local workflow connection',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — data handling and diagnostics',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[ComfyUI](/power-local-llm/comfyui-review) — run image and video models on your own GPU.',
          '[MoneyPrinterTurbo](/power-local-llm/moneyprinterturbo-review) — automated narrated short videos.',
          '[AI Short Video Factory](/power-local-llm/short-video-factory-review) — shorts assembled from your own clips.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ArcReel Review: The Default Setup Runs on Cloud APIs',
      description: 'ArcReel review: open-source AI video workspace for Mac, Windows and Docker. By default it calls model APIs that can bill; local ComfyUI is optional.',
      url: 'https://www.promptquorum.com/power-local-llm/arcreel-review',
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
        audienceType: 'Creators evaluating a self-run AI video workspace',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'ArcReel',
        },
        {
          '@type': 'Thing',
          name: 'AI video creation',
        },
        {
          '@type': 'Thing',
          name: 'ComfyUI',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/arcreel-review',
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
          name: 'ArcReel Review',
          item: 'https://www.promptquorum.com/power-local-llm/arcreel-review',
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
    theme: 'Image & Video Generation',
    title: 'ArcReel Review: Standardmäßig laufen die Modelle in der Cloud',
    seoTitle: 'ArcReel Review: Standard-Setup läuft über Cloud-APIs',
    intro: 'ArcReel ist ein quelloffener Arbeitsbereich, der mit Hilfe eines KI-Agenten aus einem Roman, einem Drehbuch, Produktmaterial oder einer Idee kurze Videos macht. Die Anwendung läuft auf Ihrem eigenen Rechner oder Server, das Standard-Setup schickt die Erzeugung jedoch an externe Modelldienste. Grundlage sind die [offizielle Website](https://arc-reel.com), das Repository und die Projektdokumentation; PromptQuorum hat ArcReel weder installiert noch getestet.',
    metaDescription: 'ArcReel Review: quelloffene KI-Videowerkstatt für Mac, Windows und Docker. Standardmäßig ruft es Modell-APIs auf, die abrechnen; ComfyUI ist optional.',
    twitterDescription: 'ArcReel: Den Videoarbeitsplatz betreiben Sie selbst, die Modelle laufen standardmäßig anderswo und können Geld kosten.',
    audience: 'Kreative, die wissen wollen, was ArcReel auf dem eigenen Rechner ausführt, was an externe Modelldienste geht und was das kosten kann.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ArcReel Review',
    targetKeywords: [
      'arcreel review',
      'arcreel',
      'arcreel desktop',
      'arcreel comfyui',
      'ki video agent open source',
      'roman zu video ki',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel ist eine kostenlose KI-Videowerkstatt unter AGPL-3.0, die Sie auf Mac oder Windows installieren oder per Docker hosten.** **Standardmäßig sind die Text-, Bild-, Video- und Sprachmodelle externe Dienste, die abrechnen können; eine eigene Grafikkarte zählt erst, wenn Sie einen lokalen Modelldienst anbinden.**',
    quickAnswerTop: {
      de: {
        question: 'Erzeugt ArcReel Videos auf dem eigenen Rechner?',
        answer: 'Nicht in der Voreinstellung. Das Projekt speichert Ihre Arbeit lokal, der Standardablauf ruft laut Anleitung aber externe Modell-APIs auf.',
        bullets: [
          'Desktop-Beta für Macs mit Apple Silicon und 64-Bit-Windows.',
          'ComfyUI-Workflows können als Bild- oder Video-Endpunkt dienen.',
          'Anonyme Diagnosedaten sind aktiv, bis Sie sie abschalten.',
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
        label: 'Bevor Sie ArcReel installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist ArcReel?',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel ist ein quelloffenes Studio, in dem ein KI-Agent ein kurzes Video plant und Sie jede Stufe vor dem Schnitt prüfen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie liefern eine Geschichte oder Produktbilder, ArcReel entwirft Text und Einstellungen, und meist erzeugen externe KI-Dienste die Bilder und Videos.',
          },
        ],
        items: [
          'Der Anbieter nennt drei Projektarten: Erzählvideo, Drama und Werbung.',
          'Ein Agent kann Drehbuch, Material, Storyboard und Schnitt übernehmen; jede Stufe lässt sich ändern oder neu erzeugen.',
          'Ergebnisse werden als MP4 oder als Entwurf für die festlandchinesische Ausgabe von Jianying exportiert.',
          'Lokale Erzeugung geht über einen ComfyUI-Dienst, den Sie selbst einrichten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der Projektseiten am 25. Dezember 2026. PromptQuorum hat ArcReel weder installiert noch getestet; die Ergebnisqualität wird hier nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie ArcReel installieren',
        content: '**Vier Punkte vor der Installation: Modellkosten, der unsignierte Windows-Installer, Diagnosedaten und die Netzwerkfreigabe.**',
        items: [
          'Kosten: Laut [Einstiegsanleitung](https://docs.arc-reel.com/en/guide/getting-started) können Aufrufe für Text, Bild, Video und Vertonung Gebühren verursachen. Vor dem Absenden zeigt ArcReel eine Schätzung und führt Nutzungsprotokolle.',
          'Windows: Laut Anleitung ist der Installer derzeit nicht signiert, SmartScreen kann also warnen. Die macOS-App ist signiert und notarisiert.',
          'Diagnose: Laut [Datenschutzerklärung](https://arc-reel.com/en/privacy/) senden Desktop- und selbst gehostete Installationen standardmäßig anonyme Nutzungs- und Fehlerberichte. `DO_NOT_TRACK=1` schaltet sie laut [Betriebsanleitung](https://docs.arc-reel.com/en/ops/deployment) ab.',
          'Netzwerk: Dieselbe Anleitung sagt, dass die Standard-Compose-Datei Port 1241 auf allen Netzwerkschnittstellen öffnet. Direkter Betrieb im Internet wird laut Projekt nicht unterstützt.',
          'Alternative: [ComfyUI](/de/power-local-llm/comfyui-review), wenn Sie die Erzeugung auf der eigenen GPU selbst aufbauen wollen.',
        ],
        note: 'Alle Punkte sind Angaben des Projekts; keiner wurde an einer laufenden Kopie geprüft.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'Was ist ArcReel?',
        content: [
          '**ArcReel ist ein browserartiges Studio, verpackt als Desktop-App oder Docker-Dienst, das ein Videoprojekt vom Ausgangstext bis zum fertigen Schnitt führt.** Referenzen zu Figuren, Looks, Szenen, Requisiten und Produkten lassen sich über Einstellungen hinweg wiederverwenden, Varianten vergleichen und ältere Stände zurückholen.',
          'Der eingebaute Agent kann über einen API-Anbieter, ein eigenes lokales Kommandozeilenprogramm oder optional über die Anmeldung mit einem Claude-Code-, Codex- oder Antigravity-Abo laufen; prüfen Sie vorher die Bedingungen Ihres Anbieters. Externe Clients verbinden sich über den Endpunkt `/mcp`.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Desktop-Installer gibt es auf der Projektseite und bei GitHub Releases; Docker deckt Linux, Intel-Macs und Server ab.**',
        ],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'macOS',
            Details: '`.dmg` nur für Apple Silicon, Beta: [Download](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Option: 'Windows',
            Details: 'Setup-`.exe` (x64), Beta: [Download](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Option: 'Docker',
            Details: '[Compose-Dateien und Schritte](https://docs.arc-reel.com/en/guide/getting-started), mindestens 2 GB freier Speicher',
          },
          {
            Option: 'Preis',
            Details: 'Software kostenlos; Modellaufrufe rechnet Ihr Anbieter ab',
          },
          {
            Option: 'Website',
            Details: '[arc-reel.com](https://arc-reel.com)',
          },
          {
            Option: 'Datenschutz',
            Details: '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            Option: 'Quellcode',
            Details: '[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 mit Zusatzklauseln zur Namensnennung',
          },
        ],
        note: 'Die neueste gelesene Version ist 1.1.0 vom 25. Dezember 2026. Die [NOTICE-Datei](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) ergänzt Nennungspflichten für veränderte Versionen; der Anbieter vergibt auch eine gesonderte kommerzielle Lizenz.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokale Modelle',
        content: ['**Die Liste stammt aus der Projektdokumentation; nichts davon wurde getestet.**'],
        items: [
          '**Zwei Wege zur Einstellung.** Vom Storyboard zum Video oder von Referenzen zum Video, mit passender Vertonung.',
          '**Zeitleisten-Editor.** Mehrspuriger Schnitt im Studio vor dem Export.',
          '**Freigabestufen.** Die Rechte des eingebauten Agenten sind einstellbar; externe MCP-Hosts regeln das selbst.',
          '**ComfyUI als lokale Engine.** Sie importieren einen Workflow im API-Format, der bereits in [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) läuft, und ordnen seine Knoten zu. Ihre Hardware muss dann die verwendeten Modelle tragen.',
          '**Weitere Endpunkte.** Eigene Anbieter erhalten eine Basis-URL; so lässt sich auch ein selbst betriebener Dienst mit unterstütztem Protokoll eintragen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          'Kreative, die einen Agenten Videos mit vielen Einstellungen entwerfen lassen und die Schritte selbst freigeben.',
          'Wer bereits für Bild- und Video-APIs zahlt und Referenzen und Varianten an einem Ort verwalten will.',
          'ComfyUI-Nutzer, die Drehbuch- und Storyboard-Werkzeuge um eigene Workflows herum suchen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          'Videoqualität und wie stabil Figuren über Einstellungen hinweg bleiben.',
          'Was eine fertige Folge kostet; das hängt von Anbietern und Modellen ab.',
          'Wie viel Grafikspeicher ein lokales Setup braucht; das bestimmt Ihr Workflow.',
          'Import in CapCut: Das Projekt selbst nennt ihn noch ungeprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Konkurrenten',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[ComfyUI](/de/power-local-llm/comfyui-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL 3.0',
            'Wichtigster Unterschied': 'Knoteneditor, der die Modelle selbst ausführt; Drehbuch und Agent stehen nicht im Mittelpunkt',
          },
          {
            App: '[MoneyPrinterTurbo](/de/power-local-llm/moneyprinterturbo-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Macht aus einem Thema ein vertontes Kurzvideo mit weniger Handarbeit',
          },
          {
            App: '[AI Short Video Factory](/de/power-local-llm/short-video-factory-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Baut Kurzvideos aus eigenen Clips mit Skript und Sprecher',
          },
        ],
        note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Geht ArcReel ganz ohne Bezahldienst?',
            a: 'Nur wenn jeder benötigte Schritt einen lokalen oder kostenlosen Anbieter hat. Die Dokumentation zeigt ComfyUI für Bild und Video, verspricht aber keinen vollständig lokalen Ablauf.',
          },
          {
            q: 'Wo speichert die Desktop-App Projekte?',
            a: 'Laut Anleitung in `~/Library/Application Support/ArcReel/data` (macOS) und `%LOCALAPPDATA%\\ArcReel\\data` (Windows).',
          },
          {
            q: 'Kann ein Team eine Instanz teilen?',
            a: 'Laut Sicherheitsrichtlinie werden Instanzen für Nutzer, die einander nicht vertrauen, nicht unterstützt, weil es keine Rechtetrennung je Nutzer gibt.',
          },
          {
            q: 'Was passiert mit Prompts und Medien?',
            a: 'Laut Datenschutzerklärung bleiben Projektdateien und Schlüssel auf Ihrem Gerät oder im eingestellten Speicher; Modellanfragen gehen direkt an die gewählten Anbieter.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'ArcReel passt zu Kreativen, die einen gegliederten, prüfbaren Weg von der Geschichte zum Kurzvideo wollen und akzeptieren, dass die rechenintensive Erzeugung meist bei einem Bezahlanbieter läuft. Die Desktop-App ist eine junge Beta, der Windows-Build unsigniert. Wer auf eigener Hardware bleiben muss, sollte zuerst die ComfyUI-Seite aufbauen und jede Anbietereinstellung prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — Produktseite, gelesen am 25. Dezember 2026',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, Releases, NOTICE und Sicherheitsrichtlinie, gelesen am 25. Dezember 2026',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — Installation und Kostenhinweise',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, Ports und Umgebungsvariablen',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — Anbindung lokaler Workflows',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — Datenverarbeitung und Diagnose',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[ComfyUI](/de/power-local-llm/comfyui-review) — Bild- und Videomodelle auf der eigenen GPU ausführen.',
          '[MoneyPrinterTurbo](/de/power-local-llm/moneyprinterturbo-review) — automatisch vertonte Kurzvideos.',
          '[AI Short Video Factory](/de/power-local-llm/short-video-factory-review) — Kurzvideos aus eigenen Clips.',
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
    theme: 'Image & Video Generation',
    title: 'Reseña de ArcReel: por defecto los modelos están en la nube',
    seoTitle: 'ArcReel: por defecto usa APIs de modelos en la nube',
    intro: 'ArcReel es un espacio de trabajo de código abierto que, con ayuda de un agente de IA, convierte una novela, un guion, material de producto o una idea en vídeos cortos. La aplicación se ejecuta en tu equipo o servidor, pero la configuración estándar envía la generación a servicios externos. Esta reseña se basa en la [web oficial](https://arc-reel.com), el repositorio y la documentación; PromptQuorum no ha instalado ni probado ArcReel.',
    metaDescription: 'Reseña de ArcReel: estudio de vídeo con IA de código abierto para Mac, Windows y Docker. Por defecto llama a APIs que pueden cobrar; ComfyUI es opcional.',
    twitterDescription: 'ArcReel: el estudio de vídeo lo ejecutas tú, pero por defecto los modelos funcionan fuera y las llamadas pueden costar dinero.',
    audience: 'Creadores que quieren saber qué ejecuta ArcReel en su equipo, qué envía a servicios externos y cuánto puede costar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña ArcReel',
    targetKeywords: [
      'arcreel',
      'arcreel reseña',
      'arcreel escritorio',
      'arcreel comfyui',
      'agente de video ia open source',
      'novela a video ia',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel es un estudio de vídeo con IA gratuito, con licencia AGPL-3.0, que se instala en Mac o Windows o se aloja con Docker.** **Por defecto, los modelos de texto, imagen, vídeo y voz son servicios remotos que pueden cobrarte; tu tarjeta gráfica solo cuenta si conectas un servicio de modelos local.**',
    quickAnswerTop: {
      es: {
        question: '¿ArcReel genera los vídeos en tu propio equipo?',
        answer: 'No de forma predeterminada. El proyecto guarda tu trabajo en local, pero su guía dice que el flujo estándar llama a APIs de modelos remotas.',
        bullets: [
          'Aplicación de escritorio en beta para Mac con Apple Silicon y Windows de 64 bits.',
          'Los flujos de ComfyUI pueden actuar como endpoint de imagen o vídeo.',
          'El diagnóstico anónimo está activado hasta que lo desactives.',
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
        label: 'Antes de instalar ArcReel',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es ArcReel?',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel es un estudio de código abierto donde un agente de IA planifica un vídeo corto y tú revisas cada fase antes del montaje.',
          },
          {
            type: 'plain-terms',
            text: 'Le das una historia o fotos de producto, redacta el guion y los planos, y normalmente servicios de IA externos crean las imágenes y el vídeo.',
          },
        ],
        items: [
          'El proyecto enumera tres tipos: narración, ficción dramatizada y publicidad.',
          'Un agente puede encargarse de guion, recursos, storyboard y montaje; cada fase se puede editar o repetir.',
          'El resultado se exporta como MP4 o como borrador para la edición de China continental de Jianying.',
          'La generación local es posible mediante un servicio ComfyUI que configuras tú.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en las páginas del proyecto leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado ArcReel, así que aquí no se valora la calidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar ArcReel',
        content: '**Cuatro puntos antes de instalar: coste de los modelos, instalador de Windows sin firmar, diagnóstico y exposición en red.**',
        items: [
          'Coste: la [guía de inicio](https://docs.arc-reel.com/en/guide/getting-started) indica que las llamadas de texto, imagen, vídeo y narración pueden generar cargos. ArcReel muestra una estimación antes de enviar y guarda registros de uso.',
          'Windows: según la guía, el instalador aún no está firmado, así que SmartScreen puede avisar. La app de macOS está firmada y notarizada.',
          'Diagnóstico: la [política de privacidad](https://arc-reel.com/en/privacy/) dice que las instalaciones de escritorio y autoalojadas envían por defecto informes anónimos de uso y errores. `DO_NOT_TRACK=1` los desactiva, según la [guía de despliegue](https://docs.arc-reel.com/en/ops/deployment).',
          'Red: la misma guía explica que el Compose por defecto publica el puerto 1241 en todas las interfaces. El proyecto no admite exponerlo directamente a internet.',
          'Alternativa: [ComfyUI](/es/power-local-llm/comfyui-review) si quieres construir tú la generación en tu propia GPU.',
        ],
        note: 'Cada punto es una afirmación del proyecto; ninguno se comprobó en una copia en marcha.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: '¿Qué es ArcReel?',
        content: [
          '**ArcReel es un estudio con interfaz web, empaquetado como aplicación de escritorio o servicio Docker, que lleva un proyecto de vídeo desde el texto de partida hasta el montaje final.** Guarda referencias de personajes, estilismo, escenas, objetos y productos para reutilizarlas entre planos, comparar tomas y recuperar versiones anteriores.',
          'El agente integrado puede funcionar con un proveedor de API, un agente local de línea de comandos o, de forma opcional, con el inicio de sesión de una suscripción a Claude Code, Codex o Antigravity; revisa antes las condiciones de tu proveedor. También admite clientes externos por el endpoint `/mcp`.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores de escritorio están en la web del proyecto y en GitHub Releases; Docker cubre Linux, Mac con Intel y servidores.**',
        ],
        columns: ['Opción', 'Detalles'],
        rows: [
          {
            Opción: 'macOS',
            Detalles: '`.dmg` solo para Apple Silicon, beta: [descargar](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Opción: 'Windows',
            Detalles: 'Instalador `.exe` x64, beta: [descargar](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Opción: 'Docker',
            Detalles: '[Archivos Compose y pasos](https://docs.arc-reel.com/en/guide/getting-started), al menos 2 GB de memoria libre',
          },
          {
            Opción: 'Precio',
            Detalles: 'Software gratuito; los proveedores cobran los modelos',
          },
          {
            Opción: 'Web',
            Detalles: '[arc-reel.com](https://arc-reel.com)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 con cláusulas de atribución',
          },
        ],
        note: 'La versión más reciente consultada es la 1.1.0, publicada el 25 de diciembre de 2026. El [archivo NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) añade deberes de atribución para versiones modificadas y el autor ofrece una licencia comercial aparte.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modelos locales',
        content: ['**La lista sale de la documentación del proyecto; nada se ha probado.**'],
        items: [
          '**Dos formas de crear planos.** De storyboard a vídeo o de referencias a vídeo, con voz en off.',
          '**Editor de línea de tiempo.** Montaje multipista dentro del estudio antes de exportar.',
          '**Niveles de aprobación.** Los permisos del agente integrado son configurables; los hosts MCP externos aplican los suyos.',
          '**ComfyUI como motor local.** Importas un flujo en formato API que ya funcione en [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) y asignas sus nodos. Tu hardware tendrá que soportar los modelos que use.',
          '**Otros endpoints.** Los proveedores personalizados admiten una URL base, así que puedes añadir un servicio propio si usa un protocolo compatible.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          'Creadores que quieren que un agente proponga vídeos de varios planos y aprobar ellos los pasos.',
          'Quien ya paga APIs de imagen y vídeo y quiere gestionar referencias y tomas en un solo sitio.',
          'Usuarios de ComfyUI que buscan guion y storyboard alrededor de sus propios flujos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          'La calidad del vídeo y la constancia de los personajes entre planos.',
          'Cuánto cuesta un episodio terminado; depende de proveedores y modelos.',
          'Cuánta memoria gráfica necesita un montaje local; la decide tu flujo.',
          'La importación en CapCut, que el propio proyecto da por no verificada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[ComfyUI](/es/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL 3.0',
            'Diferencia clave': 'Editor de nodos que ejecuta él los modelos; el guion y el agente no son su foco',
          },
          {
            App: '[MoneyPrinterTurbo](/es/power-local-llm/moneyprinterturbo-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Convierte un tema en un corto narrado con menos control manual',
          },
          {
            App: '[AI Short Video Factory](/es/power-local-llm/short-video-factory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Monta cortos con tus propios clips, guion y locución',
          },
        ],
        note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar ArcReel sin ningún servicio de pago?',
            a: 'Solo si cada paso que necesitas tiene un proveedor local o gratuito. La documentación muestra ComfyUI para imagen y vídeo, pero no promete un flujo totalmente sin conexión.',
          },
          {
            q: '¿Dónde guarda los proyectos la app de escritorio?',
            a: 'Según la guía, en `~/Library/Application Support/ArcReel/data` en macOS y en `%LOCALAPPDATA%\\ArcReel\\data` en Windows.',
          },
          {
            q: '¿Puede un equipo compartir una instancia?',
            a: 'La política de seguridad dice que no se admiten instancias compartidas por usuarios que no confían entre sí, porque no hay control de acceso por usuario.',
          },
          {
            q: '¿Qué pasa con mis prompts y archivos?',
            a: 'La política de privacidad afirma que archivos y claves permanecen en tu dispositivo o almacenamiento configurado y que las peticiones van directas a los proveedores que elijas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'ArcReel encaja con creadores que quieren un camino ordenado y revisable desde la historia hasta el corto y aceptan que la generación pesada suele ocurrir en un proveedor de pago. El escritorio es una beta reciente y la versión de Windows no está firmada. Si el trabajo debe quedarse en tu hardware, monta primero la parte de ComfyUI y revisa cada ajuste de proveedor.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — página del producto, leída el 25 de diciembre de 2026',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, versiones, NOTICE y política de seguridad, leídos el 25 de diciembre de 2026',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — instalación y costes',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, puertos y variables de entorno',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — conexión de flujos locales',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — tratamiento de datos y diagnóstico',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[ComfyUI](/es/power-local-llm/comfyui-review) — ejecutar modelos de imagen y vídeo en tu GPU.',
          '[MoneyPrinterTurbo](/es/power-local-llm/moneyprinterturbo-review) — vídeos cortos narrados automáticos.',
          '[AI Short Video Factory](/es/power-local-llm/short-video-factory-review) — cortos montados con tus clips.',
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
    theme: 'Image & Video Generation',
    title: 'Avis ArcReel : par défaut, les modèles sont dans le cloud',
    seoTitle: 'ArcReel : par défaut, des API de modèles en ligne',
    intro: 'ArcReel est un atelier open source qui, avec l’aide d’un agent d’IA, transforme un roman, un scénario, des visuels produit ou une idée en courtes vidéos. L’application tourne sur votre ordinateur ou votre serveur, mais la configuration standard confie la génération à des services externes. Cet avis s’appuie sur le [site officiel](https://arc-reel.com), le dépôt et la documentation ; PromptQuorum n’a ni installé ni testé ArcReel.',
    metaDescription: 'Avis ArcReel : atelier vidéo IA open source pour Mac, Windows et Docker. Par défaut, il appelle des API pouvant facturer ; ComfyUI reste optionnel.',
    twitterDescription: 'ArcReel : vous faites tourner l’atelier, mais par défaut les modèles sont ailleurs et les appels peuvent être facturés.',
    audience: 'Créateurs qui veulent savoir ce qu’ArcReel exécute chez eux, ce qui part vers des services externes et ce que cela peut coûter.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis ArcReel',
    targetKeywords: [
      'arcreel',
      'avis arcreel',
      'arcreel bureau',
      'arcreel comfyui',
      'agent vidéo ia open source',
      'roman en vidéo ia',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel est un atelier vidéo IA gratuit sous licence AGPL-3.0, à installer sur Mac ou Windows ou à héberger avec Docker.** **Par défaut, les modèles de texte, d’image, de vidéo et de voix sont des services distants qui peuvent facturer ; votre carte graphique n’intervient que si vous reliez un service de modèles local.**',
    quickAnswerTop: {
      fr: {
        question: 'ArcReel génère-t-il les vidéos sur votre machine ?',
        answer: 'Pas par défaut. Le projet conserve votre travail en local, mais son guide indique que le flux standard appelle des API de modèles distantes.',
        bullets: [
          'Application de bureau en bêta pour Mac Apple Silicon et Windows 64 bits.',
          'Des workflows ComfyUI peuvent servir d’endpoint image ou vidéo.',
          'Les diagnostics anonymes sont actifs tant que vous ne les coupez pas.',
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
        label: 'Avant d’installer ArcReel',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que ArcReel ?',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel est un studio open source où un agent d’IA prépare une courte vidéo et où vous validez chaque étape avant le montage.',
          },
          {
            type: 'plain-terms',
            text: 'Vous fournissez une histoire ou des photos produit, il rédige le script et les plans, et des services d’IA externes créent en général images et vidéos.',
          },
        ],
        items: [
          'Le projet cite trois types : narration, fiction dramatique et publicité.',
          'Un agent peut gérer script, ressources, storyboard et montage ; chaque étape reste modifiable.',
          'Le résultat s’exporte en MP4 ou en brouillon pour l’édition de Chine continentale de Jianying.',
          'La génération locale passe par un service ComfyUI que vous installez vous-même.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après les pages du projet lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé ArcReel ; la qualité n’est donc pas jugée ici.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer ArcReel',
        content: '**Quatre points avant d’installer : coût des modèles, installateur Windows non signé, diagnostics et exposition réseau.**',
        items: [
          'Coût : selon le [guide de démarrage](https://docs.arc-reel.com/en/guide/getting-started), les appels texte, image, vidéo et narration peuvent être facturés. ArcReel affiche une estimation avant envoi et garde un historique d’usage.',
          'Windows : d’après le guide, l’installateur n’est pas signé pour l’instant, SmartScreen peut donc avertir. L’application macOS est signée et notariée.',
          'Diagnostics : la [politique de confidentialité](https://arc-reel.com/en/privacy/) indique que les installations de bureau et auto-hébergées envoient par défaut des rapports anonymes d’usage et d’erreurs. `DO_NOT_TRACK=1` les coupe, selon le [guide de déploiement](https://docs.arc-reel.com/en/ops/deployment).',
          'Réseau : le même guide précise que le Compose par défaut ouvre le port 1241 sur toutes les interfaces. Le projet ne prend pas en charge une exposition directe sur Internet.',
          'Alternative : [ComfyUI](/fr/power-local-llm/comfyui-review) si vous voulez construire vous-même la génération sur votre GPU.',
        ],
        note: 'Chaque point vient du projet ; aucun n’a été vérifié sur une installation en marche.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'Qu’est-ce que ArcReel ?',
        content: [
          '**ArcReel est un studio à interface web, livré en application de bureau ou service Docker, qui mène un projet vidéo du texte source au montage final.** Il conserve les références de personnages, de tenues, de décors, d’accessoires et de produits pour les réutiliser d’un plan à l’autre, comparer des prises et revenir en arrière.',
          'L’agent intégré peut s’appuyer sur un fournisseur d’API, un agent local en ligne de commande ou, en option, la connexion d’un abonnement Claude Code, Codex ou Antigravity ; vérifiez d’abord les conditions de votre fournisseur. Des clients externes se connectent via l’endpoint `/mcp`.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Les installateurs sont sur le site du projet et sur GitHub Releases ; Docker couvre Linux, les Mac Intel et les serveurs.**',
        ],
        columns: ['Option', 'Détails'],
        rows: [
          {
            Option: 'macOS',
            Détails: '`.dmg` Apple Silicon uniquement, bêta : [télécharger](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Option: 'Windows',
            Détails: 'Installateur `.exe` x64, bêta : [télécharger](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Option: 'Docker',
            Détails: '[Fichiers Compose et étapes](https://docs.arc-reel.com/en/guide/getting-started), au moins 2 Go de mémoire libre',
          },
          {
            Option: 'Prix',
            Détails: 'Logiciel gratuit ; modèles facturés par vos fournisseurs',
          },
          {
            Option: 'Site web',
            Détails: '[arc-reel.com](https://arc-reel.com)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            Option: 'Code source',
            Détails: '[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 avec clauses d’attribution',
          },
        ],
        note: 'La dernière version consultée est la 1.1.0, publiée le 25 décembre 2026. Le [fichier NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) ajoute des obligations d’attribution pour les versions modifiées ; l’auteur propose aussi une licence commerciale.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et modèles locaux',
        content: ['**La liste vient de la documentation du projet ; rien n’a été testé.**'],
        items: [
          '**Deux façons de produire un plan.** Du storyboard à la vidéo ou des références à la vidéo, avec voix off.',
          '**Éditeur de timeline.** Montage multipiste dans le studio avant export.',
          '**Niveaux de validation.** Les permissions de l’agent intégré se règlent ; les hôtes MCP externes appliquent les leurs.',
          '**ComfyUI comme moteur local.** Vous importez un workflow au format API qui fonctionne déjà dans [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) et associez ses nœuds. Votre matériel doit alors supporter ses modèles.',
          '**Autres endpoints.** Un fournisseur personnalisé accepte une URL de base : un service que vous hébergez peut être ajouté s’il parle un protocole pris en charge.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          'Créateurs qui veulent qu’un agent propose une vidéo à plusieurs plans tout en validant eux-mêmes les étapes.',
          'Ceux qui paient déjà des API image et vidéo et veulent gérer références et prises au même endroit.',
          'Utilisateurs de ComfyUI cherchant script et storyboard autour de leurs workflows.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          'La qualité vidéo et la constance des personnages entre les plans.',
          'Le coût d’un épisode fini, qui dépend des fournisseurs et modèles.',
          'La mémoire graphique requise en local, fixée par votre workflow.',
          'L’import dans CapCut, que le projet dit non vérifié.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[ComfyUI](/fr/power-local-llm/comfyui-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL 3.0',
            'Différence principale': 'Éditeur nodal qui exécute lui-même les modèles ; script et agent ne sont pas son objet',
          },
          {
            Application: '[MoneyPrinterTurbo](/fr/power-local-llm/moneyprinterturbo-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Transforme un sujet en court narré avec moins de contrôle manuel',
          },
          {
            Application: '[AI Short Video Factory](/fr/power-local-llm/short-video-factory-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Monte des shorts à partir de vos clips, script et voix',
          },
        ],
        note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser ArcReel sans service payant ?',
            a: 'Seulement si chaque étape nécessaire dispose d’un fournisseur local ou gratuit. La documentation montre ComfyUI pour l’image et la vidéo, sans promettre une chaîne entièrement hors ligne.',
          },
          {
            q: 'Où l’application de bureau range-t-elle les projets ?',
            a: 'Selon le guide, dans `~/Library/Application Support/ArcReel/data` sur macOS et `%LOCALAPPDATA%\\ArcReel\\data` sur Windows.',
          },
          {
            q: 'Une équipe peut-elle partager une instance ?',
            a: 'La politique de sécurité indique que le partage entre utilisateurs qui ne se font pas confiance n’est pas pris en charge, faute de contrôle d’accès par utilisateur.',
          },
          {
            q: 'Que deviennent mes prompts et médias ?',
            a: 'La politique de confidentialité affirme que fichiers et clés restent sur votre appareil ou stockage configuré et que les requêtes partent directement chez les fournisseurs choisis.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ArcReel convient aux créateurs qui veulent un chemin structuré et vérifiable de l’histoire à la courte vidéo et acceptent que la génération lourde se fasse le plus souvent chez un fournisseur payant. La version de bureau est une bêta récente et le build Windows n’est pas signé. Pour rester sur votre matériel, préparez d’abord la partie ComfyUI et vérifiez chaque réglage de fournisseur.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — page produit, lue le 25 décembre 2026',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, versions, NOTICE et politique de sécurité, lus le 25 décembre 2026',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — installation et coûts',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, ports et variables d’environnement',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — connexion des workflows locaux',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — traitement des données et diagnostics',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[ComfyUI](/fr/power-local-llm/comfyui-review) — exécuter des modèles image et vidéo sur votre GPU.',
          '[MoneyPrinterTurbo](/fr/power-local-llm/moneyprinterturbo-review) — courtes vidéos narrées automatiques.',
          '[AI Short Video Factory](/fr/power-local-llm/short-video-factory-review) — shorts montés à partir de vos clips.',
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
    theme: 'Image & Video Generation',
    title: 'ArcReelレビュー：標準設定ではモデルはクラウド側で動きます',
    seoTitle: 'ArcReelレビュー：標準ではクラウドAPIを使います',
    intro: 'ArcReelは、小説、脚本、商品素材、アイデアをもとにAIエージェントの支援で短い動画を作る、オープンソースの作業環境です。アプリは自分のPCやサーバーで動きますが、標準設定では生成処理を外部のモデルサービスに送ります。本記事は[公式サイト](https://arc-reel.com)、リポジトリ、ドキュメントに基づきます。PromptQuorumはArcReelをインストールもテストもしていません。',
    metaDescription: 'ArcReelレビュー：Mac、Windows、Dockerで使えるオープンソースのAI動画制作環境。標準では課金され得るモデルAPIを呼び出し、ローカルのComfyUIは任意です。',
    twitterDescription: 'ArcReel：作業環境は自分で動かせますが、標準ではモデルは外部にあり、呼び出しに費用がかかる場合があります。',
    audience: 'ArcReelが手元で何を実行し、何を外部に送り、費用がどうなり得るかを知りたい制作者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ArcReel レビュー',
    targetKeywords: [
      'arcreel レビュー',
      'arcreel',
      'arcreel デスクトップ',
      'arcreel comfyui',
      'ai 動画 エージェント オープンソース',
      '小説 動画化 ai',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReelはAGPL-3.0の無料AI動画制作環境で、MacやWindowsに入れるか、Dockerで自己ホストします。** **標準では文章・画像・動画・音声の各モデルは課金され得る外部サービスで、自分のGPUが使われるのはローカルのモデルサービスを接続した場合だけです。**',
    quickAnswerTop: {
      ja: {
        question: 'ArcReelは自分のPCで動画を生成しますか？',
        answer: '標準設定ではしません。作業データは手元に保存されますが、ガイドによれば通常の流れは外部のモデルAPIを呼び出します。',
        bullets: [
          'デスクトップ版（ベータ）はApple SiliconのMacと64ビットWindows向けです。',
          'ComfyUIのワークフローを画像・動画のエンドポイントにできます。',
          '匿名の診断送信は、止めるまで有効です。',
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
        label: 'ArcReelをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'ArcReelとは',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReelは、AIエージェントが短編動画を組み立て、仕上げ前に各段階を自分で確認するオープンソースのスタジオです。',
          },
          {
            type: 'plain-terms',
            text: '物語や商品写真を渡すと台本とカット案を作り、画像や動画の生成は通常、外部のAIサービスが担います。',
          },
        ],
        items: [
          '公式にはナレーション、ドラマ、広告の3種類に対応するとされています。',
          '台本、素材、絵コンテ、編集をエージェントに任せられ、各段階は修正や作り直しができます。',
          '完成品はMP4、または中国本土版の剪映（Jianying）向け下書きとして書き出せます。',
          '自分で用意したComfyUIサービス経由ならローカル生成も可能です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認したプロジェクトの公開情報に基づきます。インストールもテストもしていないため、生成品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ArcReelをインストールする前に',
        content: '**導入前に確認したいのは、モデル費用、未署名のWindowsインストーラー、診断送信、ネットワーク公開の4点です。**',
        items: [
          '費用：[入門ガイド](https://docs.arc-reel.com/en/guide/getting-started)によると、文章・画像・動画・ナレーションの呼び出しには料金が発生する場合があります。送信前に見積もりが表示され、利用履歴も残ります。',
          'Windows：ガイドによればインストーラーは現在未署名のため、SmartScreenの警告が出ることがあります。macOS版は署名と公証済みです。',
          '診断：[プライバシーポリシー](https://arc-reel.com/en/privacy/)によると、デスクトップ版と自己ホスト版は匿名の利用・エラー情報を標準で送信します。[運用ガイド](https://docs.arc-reel.com/en/ops/deployment)では`DO_NOT_TRACK=1`で停止できます。',
          'ネットワーク：同じガイドによれば、標準のDocker Composeはポート1241を全インターフェースに公開します。インターネットへの直接公開は非対応とされています。',
          '代替案：生成の流れを自分のGPUで組みたいなら[ComfyUI](/ja/power-local-llm/comfyui-review)があります。',
        ],
        note: 'いずれもプロジェクト側の説明で、実際の動作では確認していません。',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'ArcReelとは',
        content: [
          '**ArcReelは、デスクトップアプリまたはDockerサービスとして提供されるWeb風のスタジオで、元の文章から完成した編集までを一つの企画で進めます。** 人物、衣装、場面、小道具、商品の参照画像をカット間で再利用し、複数の候補を比べ、以前の版に戻せます。',
          '内蔵エージェントはAPIプロバイダー、ローカルのコマンドライン型エージェント、または任意でClaude Code、Codex、Antigravityの契約アカウントのログインで動かせます。契約アカウントを使う前に提供元の規約を確認してください。外部クライアントは`/mcp`から接続できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**デスクトップ版はプロジェクトのサイトとGitHub Releasesで配布されています。LinuxやIntel Mac、サーバーではDockerを使います。**',
        ],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': 'macOS',
            '内容': 'Apple Silicon専用`.dmg`（ベータ）：[ダウンロード](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            '項目': 'Windows',
            '内容': 'x64の`.exe`（ベータ）：[ダウンロード](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            '項目': 'Docker',
            '内容': '[Composeファイルと手順](https://docs.arc-reel.com/en/guide/getting-started)、空きメモリ2GB以上',
          },
          {
            '項目': '価格',
            '内容': 'ソフトは無料。モデル利用料は各提供元が請求',
          },
          {
            '項目': '公式サイト',
            '内容': '[arc-reel.com](https://arc-reel.com)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/ArcReel/ArcReel)、帰属表示の追加条件付きAGPL-3.0',
          },
        ],
        note: '確認した最新版は1.1.0（2026年12月25日公開）です。[NOTICEファイル](https://github.com/ArcReel/ArcReel/blob/main/NOTICE)は改変版に表示義務を追加しており、別途の商用ライセンスも用意されています。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモデル',
        content: ['**以下はドキュメントの記載で、いずれも未検証です。**'],
        items: [
          '**2通りのカット生成。** 絵コンテから動画、または参照画像から動画を作り、ナレーションも付けられます。',
          '**タイムライン編集。** 書き出し前にスタジオ内でマルチトラック編集ができます。',
          '**承認レベル。** 内蔵エージェントの権限は設定でき、外部のMCPホストは各自の仕組みに従います。',
          '**ローカルエンジンとしてのComfyUI。** [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui)で動作済みのAPI形式ワークフローを読み込み、ノードを割り当てます。そのモデルを動かせる機器が必要です。',
          '**その他の接続先。** 独自プロバイダーにはベースURLを指定でき、対応プロトコルなら自前のサービスも追加できます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          'エージェントに複数カットの動画案を作らせ、工程は自分で承認したい制作者。',
          '画像・動画APIをすでに有料利用し、参照素材と候補を一か所で管理したい人。',
          '自分のワークフローに台本や絵コンテの道具を加えたいComfyUI利用者。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '動画の品質と、カットをまたぐ人物の一貫性。',
          '1話分の費用。提供元とモデル次第です。',
          'ローカル構成に必要なVRAM。使うワークフローで決まります。',
          'CapCutへの読み込み。プロジェクト自身が未検証としています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[ComfyUI](/ja/power-local-llm/comfyui-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / GPL 3.0',
            '主な違い': 'モデルを自ら実行するノードエディター。台本やエージェントは主眼ではありません',
          },
          {
            'アプリ': '[MoneyPrinterTurbo](/ja/power-local-llm/moneyprinterturbo-review)',
            '対応環境': 'Mac、Windows、Linux、自己ホスト',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'テーマからナレーション付き短編を作り、手作業の調整は少なめ',
          },
          {
            'アプリ': '[AI Short Video Factory](/ja/power-local-llm/short-video-factory-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / AGPL-3.0',
            '主な違い': '手持ちの動画素材に台本と音声を加えて短編を作成',
          },
        ],
        note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '有料サービスなしで使えますか？',
            a: '必要な工程すべてにローカルか無料の提供元がある場合に限られます。ドキュメントは画像と動画でのComfyUI利用を示しますが、完全オフラインの構成は保証していません。',
          },
          {
            q: 'デスクトップ版の保存先はどこですか？',
            a: 'ガイドによると、macOSは`~/Library/Application Support/ArcReel/data`、Windowsは`%LOCALAPPDATA%\\ArcReel\\data`です。',
          },
          {
            q: 'チームで1つの環境を共有できますか？',
            a: 'セキュリティ方針では、互いに信頼できない利用者の共有は非対応です。利用者ごとのアクセス制御がないためです。',
          },
          {
            q: 'プロンプトや素材はどう扱われますか？',
            a: 'プライバシーポリシーでは、プロジェクトのファイルとキーは端末や指定した保存先に残り、モデルへの要求は選んだ提供元へ直接送られるとしています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'ArcReelは、物語から短編動画までを確認しながら進めたい制作者に向き、重い生成は有料の提供元で行うのが通常だと理解できる人に適しています。デスクトップ版は新しいベータで、Windows版は未署名です。手元の機器で完結させたい場合は、まずComfyUI側を整え、提供元の設定を一つずつ確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — 製品ページ（2026年12月25日確認）',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README、リリース、NOTICE、セキュリティ方針（2026年12月25日確認）',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — 導入と費用の説明',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker、ポート、環境変数',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — ローカルワークフローの接続',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — データの扱いと診断',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ComfyUI](/ja/power-local-llm/comfyui-review) — 画像・動画モデルを自分のGPUで実行。',
          '[MoneyPrinterTurbo](/ja/power-local-llm/moneyprinterturbo-review) — ナレーション付き短編の自動生成。',
          '[AI Short Video Factory](/ja/power-local-llm/short-video-factory-review) — 手持ちの素材から短編を作成。',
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
    theme: 'Image & Video Generation',
    title: 'Análise do ArcReel: por padrão, os modelos ficam na nuvem',
    seoTitle: 'ArcReel: por padrão usa APIs de modelos na nuvem',
    intro: 'O ArcReel é um espaço de trabalho de código aberto que, com ajuda de um agente de IA, transforma um romance, um roteiro, material de produto ou uma ideia em vídeos curtos. O aplicativo roda no seu computador ou servidor, mas a configuração padrão envia a geração para serviços externos. Esta análise se baseia no [site oficial](https://arc-reel.com), no repositório e na documentação; a PromptQuorum não instalou nem testou o ArcReel.',
    metaDescription: 'Análise do ArcReel: estúdio de vídeo com IA de código aberto para Mac, Windows e Docker. Por padrão chama APIs que podem cobrar; o ComfyUI é opcional.',
    twitterDescription: 'ArcReel: você roda o estúdio de vídeo, mas por padrão os modelos ficam fora e as chamadas podem custar dinheiro.',
    audience: 'Criadores que querem saber o que o ArcReel executa na própria máquina, o que envia para serviços externos e quanto isso pode custar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise ArcReel',
    targetKeywords: [
      'arcreel',
      'arcreel análise',
      'arcreel desktop',
      'arcreel comfyui',
      'agente de vídeo ia open source',
      'romance para vídeo ia',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**O ArcReel é um estúdio de vídeo com IA gratuito, sob AGPL-3.0, que você instala no Mac ou Windows ou hospeda com Docker.** **Por padrão, os modelos de texto, imagem, vídeo e voz são serviços remotos que podem cobrar; sua placa de vídeo só entra em cena se você conectar um serviço de modelos local.**',
    quickAnswerTop: {
      pt: {
        question: 'O ArcReel gera vídeos no seu próprio computador?',
        answer: 'Não por padrão. O projeto guarda seu trabalho localmente, mas o guia diz que o fluxo padrão chama APIs de modelos remotas.',
        bullets: [
          'App de desktop em beta para Macs com Apple Silicon e Windows de 64 bits.',
          'Fluxos do ComfyUI podem servir como endpoint de imagem ou vídeo.',
          'Os diagnósticos anônimos ficam ligados até você desativar.',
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
        label: 'Antes de instalar o ArcReel',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o ArcReel?',
        anchor: 'what-is-arcreel',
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
            text: 'O ArcReel é um estúdio de código aberto em que um agente de IA planeja um vídeo curto e você revisa cada etapa antes da edição final.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega uma história ou fotos de produto, ele redige o roteiro e os planos, e em geral serviços de IA externos criam imagens e vídeo.',
          },
        ],
        items: [
          'O projeto cita três tipos: narração, dramaturgia e publicidade.',
          'Um agente pode cuidar de roteiro, materiais, storyboard e edição; cada etapa pode ser ajustada ou refeita.',
          'O resultado sai em MP4 ou como rascunho para a edição da China continental do Jianying.',
          'A geração local é possível por um serviço ComfyUI configurado por você.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base nas páginas do projeto lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o ArcReel; a qualidade não é avaliada aqui.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o ArcReel',
        content: '**Quatro pontos antes de instalar: custo dos modelos, instalador do Windows sem assinatura, diagnósticos e exposição na rede.**',
        items: [
          'Custo: o [guia inicial](https://docs.arc-reel.com/en/guide/getting-started) diz que chamadas de texto, imagem, vídeo e narração podem gerar cobranças. O ArcReel mostra uma estimativa antes do envio e registra o uso.',
          'Windows: segundo o guia, o instalador ainda não é assinado, então o SmartScreen pode alertar. O app para macOS é assinado e notarizado.',
          'Diagnósticos: a [política de privacidade](https://arc-reel.com/en/privacy/) informa que instalações desktop e auto-hospedadas enviam por padrão relatórios anônimos de uso e erros. `DO_NOT_TRACK=1` desativa, conforme o [guia de implantação](https://docs.arc-reel.com/en/ops/deployment).',
          'Rede: o mesmo guia diz que o Compose padrão publica a porta 1241 em todas as interfaces. O projeto não dá suporte a exposição direta na internet.',
          'Alternativa: [ComfyUI](/pt/power-local-llm/comfyui-review), se você quiser montar a geração na sua própria GPU.',
        ],
        note: 'Cada ponto é uma informação do projeto; nenhum foi conferido em uma instalação em execução.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'O que é o ArcReel?',
        content: [
          '**O ArcReel é um estúdio com interface web, entregue como app de desktop ou serviço Docker, que leva um projeto de vídeo do texto de origem ao corte final.** Ele guarda referências de personagens, visuais, cenários, objetos e produtos para reaproveitar entre planos, comparar tomadas e voltar a versões anteriores.',
          'O agente embutido pode usar um provedor de API, um agente local de linha de comando ou, opcionalmente, o login de uma assinatura do Claude Code, Codex ou Antigravity; confira antes os termos do seu provedor. Clientes externos se conectam pelo endpoint `/mcp`.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os instaladores de desktop estão no site do projeto e no GitHub Releases; o Docker atende Linux, Macs Intel e servidores.**',
        ],
        columns: ['Opção', 'Detalhes'],
        rows: [
          {
            Opção: 'macOS',
            Detalhes: '`.dmg` só para Apple Silicon, beta: [baixar](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Opção: 'Windows',
            Detalhes: 'Instalador `.exe` x64, beta: [baixar](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            Opção: 'Docker',
            Detalhes: '[Arquivos Compose e passos](https://docs.arc-reel.com/en/guide/getting-started), pelo menos 2 GB de memória livre',
          },
          {
            Opção: 'Preço',
            Detalhes: 'Software gratuito; os provedores cobram os modelos',
          },
          {
            Opção: 'Site',
            Detalhes: '[arc-reel.com](https://arc-reel.com)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/ArcReel/ArcReel), AGPL-3.0 com termos de atribuição',
          },
        ],
        note: 'A versão mais recente consultada é a 1.1.0, publicada em 25 de dezembro de 2026. O [arquivo NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) acrescenta obrigações de atribuição para versões modificadas, e o autor oferece licença comercial à parte.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modelos locais',
        content: ['**A lista vem da documentação do projeto; nada foi testado.**'],
        items: [
          '**Duas formas de gerar planos.** Do storyboard para vídeo ou de referências para vídeo, com narração.',
          '**Editor de linha do tempo.** Edição multipista no próprio estúdio antes de exportar.',
          '**Níveis de aprovação.** As permissões do agente embutido são ajustáveis; hosts MCP externos aplicam as deles.',
          '**ComfyUI como motor local.** Você importa um fluxo em formato API que já funcione no [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) e mapeia os nós. Seu hardware precisa dar conta dos modelos usados.',
          '**Outros endpoints.** Provedores personalizados aceitam uma URL base, então um serviço próprio pode ser incluído se falar um protocolo suportado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          'Criadores que querem um agente rascunhando vídeos com vários planos, mas aprovando as etapas.',
          'Quem já paga APIs de imagem e vídeo e quer gerir referências e tomadas num só lugar.',
          'Usuários de ComfyUI que buscam roteiro e storyboard em torno dos próprios fluxos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          'A qualidade do vídeo e a consistência dos personagens entre planos.',
          'Quanto custa um episódio pronto; depende dos provedores e modelos.',
          'Quanta VRAM uma montagem local exige; isso depende do seu fluxo.',
          'A importação no CapCut, que o próprio projeto diz não ter verificado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[ComfyUI](/pt/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL 3.0',
            'Principal diferença': 'Editor de nós que executa os modelos; roteiro e agente não são o foco',
          },
          {
            App: '[MoneyPrinterTurbo](/pt/power-local-llm/moneyprinterturbo-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Transforma um tema em curta narrado com menos controle manual',
          },
          {
            App: '[AI Short Video Factory](/pt/power-local-llm/short-video-factory-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Monta vídeos curtos com seus clipes, roteiro e locução',
          },
        ],
        note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Dá para usar o ArcReel sem serviço pago?',
            a: 'Só se cada etapa necessária tiver um provedor local ou gratuito. A documentação mostra o ComfyUI para imagem e vídeo, sem prometer um fluxo totalmente offline.',
          },
          {
            q: 'Onde o app de desktop guarda os projetos?',
            a: 'Segundo o guia, em `~/Library/Application Support/ArcReel/data` no macOS e `%LOCALAPPDATA%\\ArcReel\\data` no Windows.',
          },
          {
            q: 'Uma equipe pode compartilhar uma instância?',
            a: 'A política de segurança diz que instâncias compartilhadas por usuários que não confiam entre si não são suportadas, pois não há controle de acesso por usuário.',
          },
          {
            q: 'O que acontece com meus prompts e arquivos?',
            a: 'A política de privacidade afirma que arquivos e chaves ficam no seu dispositivo ou armazenamento configurado e que os pedidos vão direto aos provedores escolhidos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O ArcReel serve a criadores que querem um caminho organizado e revisável da história ao vídeo curto e aceitam que a geração pesada costuma acontecer em um provedor pago. O desktop é um beta recente e a versão do Windows não é assinada. Se o trabalho precisa ficar no seu hardware, monte primeiro o lado ComfyUI e confira cada ajuste de provedor.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — página do produto, lida em 25 de dezembro de 2026',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, versões, NOTICE e política de segurança, lidos em 25 de dezembro de 2026',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — instalação e custos',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, portas e variáveis de ambiente',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — conexão de fluxos locais',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — tratamento de dados e diagnósticos',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[ComfyUI](/pt/power-local-llm/comfyui-review) — rode modelos de imagem e vídeo na sua GPU.',
          '[MoneyPrinterTurbo](/pt/power-local-llm/moneyprinterturbo-review) — vídeos curtos narrados automáticos.',
          '[AI Short Video Factory](/pt/power-local-llm/short-video-factory-review) — vídeos montados com seus clipes.',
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
    theme: 'Image & Video Generation',
    title: 'مراجعة ArcReel: النماذج تعمل في السحابة افتراضيًا',
    seoTitle: 'مراجعة ArcReel: الإعداد الافتراضي يعتمد واجهات سحابية',
    intro: 'ArcReel مساحة عمل مفتوحة المصدر تحوّل رواية أو سيناريو أو مواد منتج أو فكرة إلى مقاطع فيديو قصيرة بمساعدة وكيل ذكاء اصطناعي. يعمل التطبيق على حاسوبك أو خادمك، لكن الإعداد القياسي يرسل التوليد إلى خدمات نماذج خارجية. تستند هذه المراجعة إلى [الموقع الرسمي](https://arc-reel.com) والمستودع والتوثيق؛ ولم تقم PromptQuorum بتثبيت ArcReel أو اختباره.',
    metaDescription: 'مراجعة ArcReel: استوديو فيديو بالذكاء الاصطناعي مفتوح المصدر لأنظمة Mac وWindows وDocker. يستدعي افتراضيًا واجهات قد تُحاسبك، وComfyUI المحلي اختياري.',
    twitterDescription: 'ArcReel: تشغّل الاستوديو بنفسك، لكن النماذج تعمل افتراضيًا في الخارج وقد تكلّف استدعاءاتها مالًا.',
    audience: 'صنّاع محتوى يريدون معرفة ما يشغّله ArcReel على أجهزتهم وما يرسله إلى خدمات خارجية وكلفة ذلك.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة ArcReel',
    targetKeywords: [
      'arcreel',
      'مراجعة arcreel',
      'arcreel لسطح المكتب',
      'arcreel comfyui',
      'وكيل فيديو ذكاء اصطناعي مفتوح المصدر',
      'تحويل الرواية إلى فيديو',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel استوديو فيديو بالذكاء الاصطناعي مجاني برخصة AGPL-3.0، تثبّته على Mac أو Windows أو تستضيفه عبر Docker.** **افتراضيًا تكون نماذج النص والصورة والفيديو والصوت خدمات بعيدة قد تُحاسبك؛ ولا تعمل بطاقتك الرسومية إلا إذا ربطت خدمة نماذج محلية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يولّد ArcReel الفيديو على حاسوبك؟',
        answer: 'ليس افتراضيًا. يحفظ المشروع عملك محليًا، لكن دليله يقول إن المسار القياسي يستدعي واجهات نماذج بعيدة.',
        bullets: [
          'تطبيق سطح مكتب تجريبي لأجهزة Mac بمعالج Apple Silicon وWindows 64 بت.',
          'يمكن استخدام مسارات ComfyUI نقطة اتصال للصور أو الفيديو.',
          'التشخيص المجهول مفعّل إلى أن توقفه.',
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
        label: 'قبل تثبيت ArcReel',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو ArcReel؟',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel استوديو مفتوح المصدر يخطط فيه وكيل ذكاء اصطناعي لفيديو قصير وتراجع أنت كل مرحلة قبل المونتاج النهائي.',
          },
          {
            type: 'plain-terms',
            text: 'تقدّم قصة أو صور منتج، فيكتب النص واللقطات، وغالبًا ما تنتج خدمات ذكاء اصطناعي خارجية الصور والفيديو.',
          },
        ],
        items: [
          'يذكر المشروع ثلاثة أنواع: السرد والدراما والإعلان.',
          'يستطيع الوكيل إدارة النص والمواد ولوحة القصة والمونتاج، ويمكن تعديل كل مرحلة أو إعادتها.',
          'يُصدَّر الناتج بصيغة MP4 أو مسودة لنسخة Jianying الخاصة بالبر الرئيسي الصيني.',
          'التوليد المحلي ممكن عبر خدمة ComfyUI تُعدّها بنفسك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى صفحات المشروع المقروءة في 25 ديسمبر 2026. لم نثبّت ArcReel ولم نختبره، لذا لا نقيّم جودة المخرجات هنا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت ArcReel',
        content: '**أربعة أمور قبل التثبيت: كلفة النماذج، ومثبّت Windows غير الموقّع، وبيانات التشخيص، والانكشاف على الشبكة.**',
        items: [
          'الكلفة: يذكر [دليل البدء](https://docs.arc-reel.com/en/guide/getting-started) أن استدعاءات النص والصورة والفيديو والتعليق الصوتي قد تترتب عليها رسوم. يعرض ArcReel تقديرًا قبل الإرسال ويحتفظ بسجل الاستخدام.',
          'Windows: وفق الدليل، المثبّت غير موقّع حاليًا، فقد يظهر تحذير SmartScreen. أما تطبيق macOS فموقّع وموثّق.',
          'التشخيص: تقول [سياسة الخصوصية](https://arc-reel.com/en/privacy/) إن نسخ سطح المكتب والمستضافة ذاتيًا ترسل افتراضيًا تقارير مجهولة عن الاستخدام والأخطاء. ويوقفها `DO_NOT_TRACK=1` بحسب [دليل النشر](https://docs.arc-reel.com/en/ops/deployment).',
          'الشبكة: يذكر الدليل نفسه أن ملف Compose الافتراضي ينشر المنفذ 1241 على جميع الواجهات. ولا يدعم المشروع تعريضه للإنترنت مباشرة.',
          'بديل: [ComfyUI](/ar/power-local-llm/comfyui-review) إن أردت بناء التوليد على بطاقتك الرسومية بنفسك.',
        ],
        note: 'كل نقطة من أقوال المشروع نفسه، ولم يُتحقق منها على نسخة عاملة.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'ما هو ArcReel؟',
        content: [
          '**ArcReel استوديو بواجهة ويب يأتي تطبيقًا لسطح المكتب أو خدمة Docker، ويقود مشروع الفيديو من النص الأصلي إلى المونتاج النهائي.** يحفظ مراجع الشخصيات والمظهر والمشاهد والأدوات والمنتجات لإعادة استخدامها بين اللقطات، ومقارنة المحاولات واستعادة النسخ السابقة.',
          'يمكن للوكيل المدمج العمل عبر مزوّد API أو وكيل سطر أوامر محلي، أو اختياريًا بتسجيل دخول اشتراك Claude Code أو Codex أو Antigravity؛ راجع شروط مزوّدك قبل ذلك. ويمكن لعملاء خارجيين الاتصال عبر `/mcp`.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**مثبّتات سطح المكتب على موقع المشروع وصفحة GitHub Releases، ويغطي Docker أنظمة Linux وأجهزة Mac بمعالج Intel والخوادم.**',
        ],
        columns: ['الخيار', 'التفاصيل'],
        rows: [
          {
            'الخيار': 'macOS',
            'التفاصيل': 'ملف `.dmg` لأجهزة Apple Silicon فقط، تجريبي: [تنزيل](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            'الخيار': 'Windows',
            'التفاصيل': 'مثبّت `.exe` بمعمارية x64، تجريبي: [تنزيل](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            'الخيار': 'Docker',
            'التفاصيل': '[ملفات Compose والخطوات](https://docs.arc-reel.com/en/guide/getting-started)، ذاكرة متاحة 2 GB على الأقل',
          },
          {
            'الخيار': 'السعر',
            'التفاصيل': 'البرنامج مجاني، ومزوّدوك يحاسبون على النماذج',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[arc-reel.com](https://arc-reel.com)',
          },
          {
            'الخيار': 'الخصوصية',
            'التفاصيل': '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/ArcReel/ArcReel)، رخصة AGPL-3.0 مع شروط إضافية لنسب العمل',
          },
        ],
        note: 'أحدث إصدار اطّلعنا عليه هو 1.1.0 المنشور في 25 ديسمبر 2026. يضيف [ملف NOTICE](https://github.com/ArcReel/ArcReel/blob/main/NOTICE) التزامات نسب على النسخ المعدّلة، ويعرض المطوّر رخصة تجارية منفصلة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والنماذج المحلية',
        content: ['**القائمة مأخوذة من توثيق المشروع ولم يُختبر منها شيء.**'],
        items: [
          '**طريقتان لإنتاج اللقطات.** من لوحة القصة إلى الفيديو أو من المراجع إلى الفيديو، مع تعليق صوتي.',
          '**محرر خط زمني.** مونتاج متعدد المسارات داخل الاستوديو قبل التصدير.',
          '**مستويات الموافقة.** صلاحيات الوكيل المدمج قابلة للضبط، ومضيفو MCP الخارجيون يطبّقون قواعدهم.',
          '**ComfyUI محركًا محليًا.** تستورد مسارًا بصيغة API يعمل أصلًا في [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) وتربط عقده، وعلى عتادك حينئذ تحمّل نماذجه.',
          '**نقاط اتصال أخرى.** يقبل المزوّد المخصّص عنوانًا أساسيًا، فيمكن إضافة خدمة تشغّلها بنفسك إن دعمت بروتوكولًا متوافقًا.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          'صنّاع محتوى يريدون وكيلًا يقترح فيديو متعدد اللقطات مع موافقتهم على الخطوات.',
          'من يدفعون أصلًا مقابل واجهات الصور والفيديو ويريدون إدارة المراجع والمحاولات في مكان واحد.',
          'مستخدمو ComfyUI الباحثون عن أدوات النص ولوحة القصة حول مساراتهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          'جودة الفيديو ومدى ثبات الشخصيات بين اللقطات.',
          'كلفة حلقة مكتملة، فهي رهن بالمزوّدين والنماذج.',
          'مقدار ذاكرة الرسوميات المطلوبة محليًا، ويحدده مسارك.',
          'الاستيراد في CapCut، إذ يقول المشروع نفسه إنه لم يتحقق منه.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[ComfyUI](/ar/power-local-llm/comfyui-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / GPL 3.0',
            'الفرق الأساسي': 'محرر عقد يشغّل النماذج بنفسه، وليس النص والوكيل محور اهتمامه',
          },
          {
            'التطبيق': '[MoneyPrinterTurbo](/ar/power-local-llm/moneyprinterturbo-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يحوّل موضوعًا إلى مقطع قصير مع تعليق وتحكم يدوي أقل',
          },
          {
            'التطبيق': '[AI Short Video Factory](/ar/power-local-llm/short-video-factory-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأساسي': 'يركّب مقاطع قصيرة من لقطاتك مع نص وتعليق صوتي',
          },
        ],
        note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام ArcReel دون أي خدمة مدفوعة؟',
            a: 'فقط إن توفر لكل خطوة تحتاجها مزوّد محلي أو مجاني. يعرض التوثيق ComfyUI للصور والفيديو، لكنه لا يعد بمسار يعمل دون اتصال بالكامل.',
          },
          {
            q: 'أين يحفظ تطبيق سطح المكتب المشاريع؟',
            a: 'بحسب الدليل في `~/Library/Application Support/ArcReel/data` على macOS وفي `%LOCALAPPDATA%\\ArcReel\\data` على Windows.',
          },
          {
            q: 'هل يمكن لفريق مشاركة نسخة واحدة؟',
            a: 'تقول سياسة الأمان إن مشاركة مستخدمين لا يثق بعضهم ببعض غير مدعومة، لغياب التحكم في الوصول لكل مستخدم.',
          },
          {
            q: 'ماذا يحدث لمطالباتي ووسائطي؟',
            a: 'تقول سياسة الخصوصية إن ملفات المشروع والمفاتيح تبقى على جهازك أو التخزين الذي تضبطه، وإن الطلبات تذهب مباشرة إلى المزوّدين الذين تختارهم.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يناسب ArcReel من يريد مسارًا منظمًا قابلًا للمراجعة من القصة إلى الفيديو القصير ويقبل أن التوليد الثقيل يجري غالبًا لدى مزوّد مدفوع. تطبيق سطح المكتب نسخة تجريبية حديثة، ونسخة Windows غير موقّعة. إن وجب أن يبقى العمل على عتادك فجهّز جانب ComfyUI أولًا وراجع إعداد كل مزوّد.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — صفحة المنتج، قُرئت في 25 ديسمبر 2026',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README والإصدارات وNOTICE وسياسة الأمان، قُرئت في 25 ديسمبر 2026',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — ملاحظات التثبيت والكلفة',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker والمنافذ ومتغيرات البيئة',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — ربط المسارات المحلية',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — معالجة البيانات والتشخيص',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[ComfyUI](/ar/power-local-llm/comfyui-review) — تشغيل نماذج الصور والفيديو على بطاقتك.',
          '[MoneyPrinterTurbo](/ar/power-local-llm/moneyprinterturbo-review) — مقاطع قصيرة معلّقة آليًا.',
          '[AI Short Video Factory](/ar/power-local-llm/short-video-factory-review) — مقاطع قصيرة من لقطاتك.',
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
    theme: 'Image & Video Generation',
    title: 'ArcReel 评测：默认设置下模型运行在云端',
    seoTitle: 'ArcReel 评测：默认设置下调用云端模型接口',
    intro: 'ArcReel 是一款开源创作工作台，借助 AI 智能体把小说、剧本、商品素材或一个想法做成短视频。程序运行在你自己的电脑或服务器上，但标准配置会把生成任务交给外部模型服务。本文依据[官方网站](https://arc-reel.com)、代码仓库和项目文档撰写；PromptQuorum 未安装也未测试 ArcReel。',
    metaDescription: 'ArcReel 评测：支持 Mac、Windows 和 Docker 的开源 AI 视频工作台。默认调用可能收费的模型接口，本地 ComfyUI 为可选项；本文说明安装前应核对的费用、签名与诊断数据问题。',
    twitterDescription: 'ArcReel：工作台由你自己运行，但默认模型在别处，调用可能产生费用。',
    audience: '想了解 ArcReel 在本机运行什么、向外部服务发送什么以及可能花费多少的创作者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ArcReel 评测',
    targetKeywords: ['arcreel 评测', 'arcreel', 'arcreel 桌面版', 'arcreel comfyui', '开源 ai 视频智能体', '小说转视频 ai', 'arcreel docker'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel 是采用 AGPL-3.0 许可的免费 AI 视频工作台，可安装在 Mac 或 Windows 上，也可用 Docker 自行部署。** **默认情况下，文本、图像、视频和配音模型都是可能收费的远程服务；只有接入本地模型服务时才会用到你自己的显卡。**',
    quickAnswerTop: {
      zh: {
        question: 'ArcReel 会在你自己的电脑上生成视频吗？',
        answer: '默认不会。项目文件保存在本地，但官方指南称标准流程调用远程模型接口。',
        bullets: [
          '桌面版（测试版）支持 Apple Silicon Mac 和 64 位 Windows。',
          'ComfyUI 工作流可作为图像或视频调用端点。',
          '匿名诊断默认开启，需自行关闭。',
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
        label: '安装 ArcReel 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'ArcReel 是什么？',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel 是一个开源工作室：AI 智能体规划短视频，你在成片前逐阶段审核。',
          },
          {
            type: 'plain-terms',
            text: '你提供故事或商品图，它写脚本和分镜，画面和视频通常由外部 AI 服务生成。',
          },
        ],
        items: [
          '官方列出三类项目：旁白解说、剧情和广告。',
          '智能体可处理脚本、素材、分镜和剪辑，每个阶段都能修改或重做。',
          '成品可导出 MP4，或中国大陆版剪映草稿。',
          '通过自行搭建的 ComfyUI 服务可以实现本地生成。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日读取的项目公开页面。我们未安装也未测试，因此不评价生成质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 ArcReel 之前',
        content: '**安装前要弄清四件事：模型费用、未签名的 Windows 安装包、诊断数据和网络暴露。**',
        items: [
          '费用：[入门指南](https://docs.arc-reel.com/en/guide/getting-started)称文本、图像、视频和配音调用可能产生费用。提交前会显示预估，并保留用量记录。',
          'Windows：指南称安装包目前未签名，SmartScreen 可能提示警告。macOS 版已签名并经过公证。',
          '诊断：[隐私政策](https://arc-reel.com/en/privacy/)称桌面版和自部署版默认发送匿名使用与错误报告。按[部署文档](https://docs.arc-reel.com/en/ops/deployment)设置 `DO_NOT_TRACK=1` 可关闭。',
          '网络：同一文档说明默认 Compose 会在所有网络接口开放 1241 端口。项目不支持直接暴露到互联网。',
          '替代方案：如果想自己在本机显卡上搭建生成流程，可看 [ComfyUI](/zh/power-local-llm/comfyui-review)。',
        ],
        note: '以上均为项目方说法，未在实际运行的版本上核实。',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'ArcReel 是什么？',
        content: [
          '**ArcReel 是网页式工作室，打包为桌面应用或 Docker 服务，把一个视频项目从原文带到成片。** 人物、造型、场景、道具和商品参考可跨镜头复用，可对比多个候选并回到旧版本。',
          '内置智能体可使用 API 供应商、本地命令行智能体，或可选地用 Claude Code、Codex、Antigravity 订阅账号登录；使用订阅前请先核对供应商条款。外部客户端可通过 `/mcp` 接入。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**桌面安装包在项目网站和 GitHub Releases 提供；Linux、Intel Mac 和服务器使用 Docker。**'],
        columns: ['项目', '详情'],
        rows: [
          {
            '项目': 'macOS',
            '详情': '仅限 Apple Silicon 的 `.dmg`（测试版）：[下载](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            '项目': 'Windows',
            '详情': 'x64 `.exe` 安装包（测试版）：[下载](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            '项目': 'Docker',
            '详情': '[Compose 文件与步骤](https://docs.arc-reel.com/en/guide/getting-started)，可用内存至少 2 GB',
          },
          {
            '项目': '价格',
            '详情': '软件免费，模型调用由供应商收费',
          },
          {
            '项目': '官网',
            '详情': '[arc-reel.com](https://arc-reel.com)',
          },
          {
            '项目': '隐私政策',
            '详情': '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            '项目': '源代码',
            '详情': '[GitHub](https://github.com/ArcReel/ArcReel)，AGPL-3.0 并附加署名条款',
          },
        ],
        note: '本文读取到的最新版本是 1.1.0，发布于 2026年12月25日。[NOTICE 文件](https://github.com/ArcReel/ArcReel/blob/main/NOTICE)对修改版增加了署名义务，作者另提供商业许可。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模型',
        content: ['**以下内容来自项目文档，均未经测试。**'],
        items: [
          '**两种镜头生成方式。** 分镜转视频或参考素材转视频，并可生成旁白。',
          '**时间线剪辑。** 导出前可在工作室内做多轨剪辑。',
          '**审批级别。** 内置智能体权限可配置；外部 MCP 宿主按自身规则处理。',
          '**用 ComfyUI 作本地引擎。** 导入在 [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui) 中已能运行的 API 格式工作流并绑定节点，硬件需能承载其中的模型。',
          '**其他端点。** 自定义供应商可填写基础地址，只要协议受支持，自建服务也能接入。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '希望智能体起草多镜头视频、但由自己逐步审批的创作者。',
          '已在付费使用图像和视频接口、想集中管理参考素材与候选的人。',
          '想在自己工作流外围补上脚本和分镜工具的 ComfyUI 用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: ['视频质量，以及人物在镜头间的一致性。', '一集成片的花费，取决于供应商和模型。', '本地方案需要多少显存，取决于所用工作流。', '导入 CapCut：项目自己称尚未验证。'],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[ComfyUI](/zh/power-local-llm/comfyui-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / GPL 3.0',
            '主要区别': '节点编辑器，自己运行模型；脚本和智能体不是重点',
          },
          {
            '应用': '[MoneyPrinterTurbo](/zh/power-local-llm/moneyprinterturbo-review)',
            '平台': 'Mac、Windows、Linux、自部署',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '从主题生成带旁白的短片，人工控制较少',
          },
          {
            '应用': '[AI Short Video Factory](/zh/power-local-llm/short-video-factory-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '用自己的视频素材配脚本和配音做短片',
          },
        ],
        note: '请以各项目当前页面为准；我们没有并排运行比较。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能完全不用付费服务吗？',
            a: '只有当所需每一步都有本地或免费供应商时才行。文档展示了用 ComfyUI 生成图像和视频，但没有承诺全流程离线。',
          },
          {
            q: '桌面版把项目存在哪里？',
            a: '指南称 macOS 在 `~/Library/Application Support/ArcReel/data`，Windows 在 `%LOCALAPPDATA%\\ArcReel\\data`。',
          },
          {
            q: '团队可以共用一个实例吗？',
            a: '安全政策称不支持互不信任的用户共用，因为没有按用户划分的访问控制。',
          },
          {
            q: '提示词和素材如何处理？',
            a: '隐私政策称项目文件和密钥留在你的设备或配置的存储中，模型请求直接发给你选择的供应商。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'ArcReel 适合想要一条可审核的“故事到短视频”路径、并接受繁重生成通常由付费供应商完成的创作者。桌面版是较新的测试版，Windows 版未签名。若内容必须留在自己的硬件上，请先搭好 ComfyUI 部分，并逐一检查供应商设置。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — 产品页面，2026年12月25日读取',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README、发布记录、NOTICE 与安全政策，2026年12月25日读取',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — 安装与费用说明',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker、端口与环境变量',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — 本地工作流接入',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — 数据处理与诊断',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[ComfyUI](/zh/power-local-llm/comfyui-review) — 在自己的显卡上运行图像和视频模型。',
          '[MoneyPrinterTurbo](/zh/power-local-llm/moneyprinterturbo-review) — 自动生成带旁白的短视频。',
          '[AI Short Video Factory](/zh/power-local-llm/short-video-factory-review) — 用自己的素材拼成短片。',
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
    theme: 'Image & Video Generation',
    title: 'ArcReel 리뷰: 기본 설정에서는 모델이 클라우드에서 실행됩니다',
    seoTitle: 'ArcReel 리뷰: 기본 설정은 클라우드 모델 API',
    intro: 'ArcReel은 AI 에이전트의 도움으로 소설, 대본, 상품 소재나 아이디어를 짧은 영상으로 만드는 오픈소스 작업 공간입니다. 앱은 내 컴퓨터나 서버에서 실행되지만, 표준 설정은 생성 작업을 외부 모델 서비스에 맡깁니다. 이 글은 [공식 사이트](https://arc-reel.com), 저장소, 프로젝트 문서를 바탕으로 합니다. PromptQuorum은 ArcReel을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'ArcReel 리뷰: Mac, Windows, Docker용 오픈소스 AI 영상 작업 공간. 기본 설정은 유료일 수 있는 모델 API를 호출하며 로컬 ComfyUI는 선택 사항입니다.',
    twitterDescription: 'ArcReel: 작업 공간은 직접 실행하지만 기본적으로 모델은 외부에 있고 호출에 비용이 들 수 있습니다.',
    audience: 'ArcReel이 내 컴퓨터에서 무엇을 실행하고 외부에 무엇을 보내며 비용이 얼마나 들 수 있는지 알고 싶은 창작자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ArcReel 리뷰',
    targetKeywords: [
      'arcreel 리뷰',
      'arcreel',
      'arcreel 데스크톱',
      'arcreel comfyui',
      '오픈소스 ai 영상 에이전트',
      '소설 영상 변환 ai',
      'arcreel docker',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'GPU'],
    leadAnswerBlock: '**ArcReel은 AGPL-3.0 라이선스의 무료 AI 영상 작업 공간으로, Mac이나 Windows에 설치하거나 Docker로 직접 호스팅합니다.** **기본적으로 텍스트·이미지·영상·음성 모델은 요금이 청구될 수 있는 원격 서비스이며, 로컬 모델 서비스를 연결해야 내 그래픽카드가 쓰입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'ArcReel은 내 컴퓨터에서 영상을 생성합니까?',
        answer: '기본 설정에서는 그렇지 않습니다. 작업 파일은 로컬에 저장되지만 안내서에 따르면 표준 흐름은 원격 모델 API를 호출합니다.',
        bullets: [
          '데스크톱 베타는 Apple Silicon Mac과 64비트 Windows를 지원합니다.',
          'ComfyUI 워크플로를 이미지·영상 엔드포인트로 쓸 수 있습니다.',
          '익명 진단 전송은 끄기 전까지 켜져 있습니다.',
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
        label: 'ArcReel 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'ArcReel란?',
        anchor: 'what-is-arcreel',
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
            text: 'ArcReel은 AI 에이전트가 짧은 영상을 기획하고 최종 편집 전에 사용자가 각 단계를 검토하는 오픈소스 스튜디오입니다.',
          },
          {
            type: 'plain-terms',
            text: '이야기나 상품 사진을 주면 대본과 장면을 짜고, 이미지와 영상은 보통 외부 AI 서비스가 만듭니다.',
          },
        ],
        items: [
          '프로젝트는 내레이션, 드라마, 광고 세 가지 유형을 안내합니다.',
          '에이전트가 대본, 소재, 스토리보드, 편집을 맡을 수 있고 각 단계를 수정하거나 다시 만들 수 있습니다.',
          '결과물은 MP4 또는 중국 본토판 Jianying 초안으로 내보냅니다.',
          '직접 구축한 ComfyUI 서비스를 통하면 로컬 생성이 가능합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 프로젝트 공개 자료 기준입니다. 설치와 테스트를 하지 않아 결과 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ArcReel 설치 전에 확인할 것',
        content: '**설치 전에 모델 비용, 서명되지 않은 Windows 설치 파일, 진단 데이터, 네트워크 노출 네 가지를 확인하십시오.**',
        items: [
          '비용: [시작 안내서](https://docs.arc-reel.com/en/guide/getting-started)에 따르면 텍스트, 이미지, 영상, 내레이션 호출에는 요금이 발생할 수 있습니다. 제출 전에 예상 비용을 보여 주고 사용 기록을 남깁니다.',
          'Windows: 안내서에 따르면 설치 파일은 아직 서명되지 않아 SmartScreen 경고가 나타날 수 있습니다. macOS 앱은 서명과 공증을 거쳤습니다.',
          '진단: [개인정보처리방침](https://arc-reel.com/en/privacy/)은 데스크톱과 자체 호스팅 설치가 기본적으로 익명 사용·오류 보고를 보낸다고 밝힙니다. [배포 안내서](https://docs.arc-reel.com/en/ops/deployment)에 따르면 `DO_NOT_TRACK=1`로 끌 수 있습니다.',
          '네트워크: 같은 안내서에 따르면 기본 Compose 파일은 1241 포트를 모든 인터페이스에 엽니다. 인터넷에 직접 노출하는 구성은 지원하지 않습니다.',
          '대안: 내 GPU에서 생성 과정을 직접 구성하려면 [ComfyUI](/ko/power-local-llm/comfyui-review)가 있습니다.',
        ],
        note: '모두 프로젝트 측 설명이며 실행 중인 설치본에서 확인하지는 않았습니다.',
      },
      overview: {
        id: 'what-is-arcreel',
        title: 'ArcReel란?',
        content: [
          '**ArcReel은 데스크톱 앱이나 Docker 서비스로 제공되는 웹 방식 스튜디오로, 원문에서 최종 편집까지 영상 프로젝트를 이끕니다.** 인물, 의상, 장면, 소품, 상품 참조를 장면마다 재사용하고 여러 후보를 비교하며 이전 버전으로 되돌릴 수 있습니다.',
          '내장 에이전트는 API 제공업체, 로컬 명령줄 에이전트, 또는 선택적으로 Claude Code·Codex·Antigravity 구독 계정 로그인으로 구동합니다. 구독을 이렇게 쓰기 전에 제공업체 약관을 확인하십시오. 외부 클라이언트는 `/mcp`로 연결합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**데스크톱 설치 파일은 프로젝트 사이트와 GitHub Releases에 있으며, Linux·Intel Mac·서버는 Docker를 사용합니다.**',
        ],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': 'macOS',
            '내용': 'Apple Silicon 전용 `.dmg` 베타: [다운로드](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            '항목': 'Windows',
            '내용': 'x64 설치 `.exe` 베타: [다운로드](https://github.com/ArcReel/ArcReel/releases/latest)',
          },
          {
            '항목': 'Docker',
            '내용': '[Compose 파일과 절차](https://docs.arc-reel.com/en/guide/getting-started), 여유 메모리 2 GB 이상',
          },
          {
            '항목': '가격',
            '내용': '소프트웨어는 무료, 모델 호출은 제공업체가 청구',
          },
          {
            '항목': '웹사이트',
            '내용': '[arc-reel.com](https://arc-reel.com)',
          },
          {
            '항목': '개인정보',
            '내용': '[arc-reel.com/en/privacy](https://arc-reel.com/en/privacy/)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/ArcReel/ArcReel), 저작자 표시 조건이 추가된 AGPL-3.0',
          },
        ],
        note: '확인한 최신 버전은 2026년 12월 25일에 공개된 1.1.0입니다. [NOTICE 파일](https://github.com/ArcReel/ArcReel/blob/main/NOTICE)은 수정 버전에 표시 의무를 더하며, 별도의 상업용 라이선스도 제공합니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모델',
        content: ['**아래 목록은 프로젝트 문서 내용이며 직접 확인하지 않았습니다.**'],
        items: [
          '**두 가지 장면 생성 방식.** 스토리보드에서 영상 또는 참조에서 영상으로 만들고 내레이션을 붙입니다.',
          '**타임라인 편집기.** 내보내기 전에 스튜디오에서 멀티트랙 편집을 합니다.',
          '**승인 단계.** 내장 에이전트 권한은 설정할 수 있고 외부 MCP 호스트는 자체 방식을 따릅니다.',
          '**로컬 엔진으로서의 ComfyUI.** [ComfyUI](https://docs.arc-reel.com/en/guide/comfyui)에서 이미 동작하는 API 형식 워크플로를 가져와 노드를 연결합니다. 해당 모델을 감당할 하드웨어가 필요합니다.',
          '**기타 엔드포인트.** 사용자 정의 제공업체에 기본 URL을 넣을 수 있어, 지원 프로토콜이면 직접 운영하는 서비스도 추가됩니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '에이전트에게 여러 장면의 영상 초안을 맡기되 단계는 직접 승인하려는 창작자.',
          '이미지·영상 API를 이미 유료로 쓰며 참조와 후보를 한곳에서 관리하려는 사람.',
          '자신의 워크플로에 대본과 스토리보드 도구를 더하려는 ComfyUI 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '영상 품질과 장면 간 인물 일관성.',
          '완성된 한 편의 비용. 제공업체와 모델에 따라 다릅니다.',
          '로컬 구성에 필요한 VRAM. 사용하는 워크플로가 정합니다.',
          'CapCut 가져오기. 프로젝트 스스로 아직 검증하지 않았다고 밝힙니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[ComfyUI](/ko/power-local-llm/comfyui-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL 3.0',
            '주요 차이': '모델을 직접 실행하는 노드 편집기로, 대본과 에이전트가 중심은 아닙니다',
          },
          {
            '앱': '[MoneyPrinterTurbo](/ko/power-local-llm/moneyprinterturbo-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '주제를 내레이션 쇼츠로 바꾸며 수동 조정이 적습니다',
          },
          {
            '앱': '[AI Short Video Factory](/ko/power-local-llm/short-video-factory-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': '내 영상 클립에 대본과 음성을 더해 쇼츠를 만듭니다',
          },
        ],
        note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '유료 서비스 없이 쓸 수 있습니까?',
            a: '필요한 모든 단계에 로컬 또는 무료 제공업체가 있을 때만 가능합니다. 문서는 이미지와 영상에 ComfyUI를 쓰는 방법을 보여 주지만 완전 오프라인 흐름을 약속하지는 않습니다.',
          },
          {
            q: '데스크톱 앱은 프로젝트를 어디에 저장합니까?',
            a: '안내서에 따르면 macOS는 `~/Library/Application Support/ArcReel/data`, Windows는 `%LOCALAPPDATA%\\ArcReel\\data`입니다.',
          },
          {
            q: '팀이 하나의 인스턴스를 공유할 수 있습니까?',
            a: '보안 정책에 따르면 사용자별 접근 제어가 없어 서로 신뢰하지 않는 사용자 간 공유는 지원하지 않습니다.',
          },
          {
            q: '프롬프트와 미디어는 어떻게 처리됩니까?',
            a: '개인정보처리방침은 프로젝트 파일과 키가 기기나 설정한 저장소에 남고 모델 요청은 선택한 제공업체로 직접 간다고 설명합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'ArcReel은 이야기에서 짧은 영상까지 검토 가능한 단계를 원하고, 무거운 생성이 대개 유료 제공업체에서 이뤄진다는 점을 받아들이는 창작자에게 맞습니다. 데스크톱 앱은 최근의 베타이며 Windows 빌드는 서명되지 않았습니다. 작업이 내 하드웨어에 남아야 한다면 ComfyUI 쪽을 먼저 갖추고 제공업체 설정을 하나씩 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[arc-reel.com](https://arc-reel.com/en/) — 제품 페이지, 2026년 12월 25일 확인',
          '[GitHub: ArcReel/ArcReel](https://github.com/ArcReel/ArcReel) — README, 릴리스, NOTICE, 보안 정책, 2026년 12월 25일 확인',
          '[Getting Started](https://docs.arc-reel.com/en/guide/getting-started) — 설치와 비용 안내',
          '[Deployment and Operations](https://docs.arc-reel.com/en/ops/deployment) — Docker, 포트, 환경 변수',
          '[ComfyUI workflow guide](https://docs.arc-reel.com/en/guide/comfyui) — 로컬 워크플로 연결',
          '[Privacy Policy](https://arc-reel.com/en/privacy/) — 데이터 처리와 진단',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[ComfyUI](/ko/power-local-llm/comfyui-review) — 내 GPU에서 이미지·영상 모델 실행.',
          '[MoneyPrinterTurbo](/ko/power-local-llm/moneyprinterturbo-review) — 내레이션 쇼츠 자동 제작.',
          '[AI Short Video Factory](/ko/power-local-llm/short-video-factory-review) — 내 클립으로 만드는 쇼츠.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
