// Alzeo Review: open-source installer that turns an NVIDIA DGX Spark or GB10 box into a private AI server (alzeo.ai, github.com/hasso5703/alzeo)
// Slug: alzeo-review
// Companion to: lemonade-review, exo-review
// Sources (read 2026-12-25, no hands-on testing): alzeo.ai (home, enterprise, fr), GitHub README, docs/agents-and-network.md, docs/licenses.md, LICENSE (MIT), release v1.73.2 (2026-12-25), GitHub API. No HQ flag: no privacy policy or impressum (alzeo.ai/privacy, /terms, /imprint are 404); the project is run by an individual author.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      originalSource: 'https://alzeo.ai',
      nugget: {
        angle: 'agents on the box run shell commands without asking by default',
        fact: 'The maker’s own page says that opencode, as installed, starts from permissive defaults in which every tool, the shell included, runs without asking, and that with AGENT_AUTO=1 the Agent tab approves every tool call and your own deny rules do not hold.',
        sourceUrl: 'https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md',
        readDate: '2026-12-25',
      },
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-25',
      dateModified: '2026-12-25',
      next_refresh_due: '2027-06-25',
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo Review: Private AI Server for NVIDIA DGX Spark',
      seoTitle: 'Alzeo Review: Private AI Server for NVIDIA DGX Spark',
      intro: 'Alzeo is a free, MIT-licensed installer that sets up an NVIDIA DGX Spark, or another GB10 machine, as a private AI server with OpenAI- and Anthropic-compatible APIs and a browser cockpit. This review rests on the [official site](https://alzeo.ai), the [GitHub repository](https://github.com/hasso5703/alzeo), its [documentation](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) and its [release notes](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2), read on 25 December 2026; PromptQuorum has not installed or tested Alzeo, and all speeds quoted are the maker’s own.',
      metaDescription: 'Alzeo review: free open-source installer that turns a DGX Spark or GB10 box into a private AI server with OpenAI APIs. Check what its agents may run.',
      twitterDescription: 'Alzeo review: an MIT-licensed one-command installer for NVIDIA DGX Spark and GB10 machines. Hardware needs, default agent permissions and what is unverified.',
      audience: 'Owners of an NVIDIA DGX Spark or another GB10 machine who want to know what Alzeo installs, what it needs and which agent and network settings to check first.',
      readTime: '6 min read',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'Alzeo review',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo is a free open-source installer that turns an NVIDIA DGX Spark or another GB10 machine into a private AI server, with OpenAI- and Anthropic-compatible APIs, 24 model lanes and a browser cockpit.** **According to its own documentation, agents on the box run shell commands without asking by default, so check the permission settings first.**',
      quickAnswerTop: {
        en: {
          question: 'Does Alzeo run on a normal PC or Mac?',
          answer: 'No. The README describes it for a DGX Spark with 128 GB of unified memory, a 64 GB DGX Spark or another GB10 box on stock DGX OS. PromptQuorum did not test it on any machine.',
          bullets: [
            'One command, `curl -fsSL https://get.alzeo.ai | bash`, or clone the repository and run `./install.sh`.',
            'The default setup on a new 128 GB box downloads about 64 GB of models, according to the README.',
            'The maker says no prompt, image or video leaves the box unless you pick a hosted model in the Agent tab.',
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
          label: 'Before You Install Alzeo',
          anchor: 'before-you-install',
        },
        {
          label: 'What Is Alzeo?',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo is an installer that sets up a whole local AI server on an NVIDIA DGX Spark: models, engines, APIs and a web control panel.',
            },
            {
              type: 'plain-terms',
              text: 'You run one command on the box, and it installs and proves a set of models you then switch between in a browser.',
            },
          ],
          items: [
            'Release: v1.73.2 was published on 25 December 2026 and the latest commit read dates from the same day, so no stale-project warning applies.',
            'Licence: MIT for Alzeo itself; the models it installs carry their own licences, listed by the maker.',
            'Hardware: a DGX Spark or another GB10 machine on DGX OS; a 64 GB box gets the lanes that fit.',
            'Agents: opencode, Claude Code and other clients can use the box; the maker’s page lists what runs unasked.',
            'Maker: the project is run by an individual author who also offers paid installation and support; no country is stated, so no headquarters flag is shown.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Based on the official site, the repository, its documentation and release notes, read on 25 December 2026. PromptQuorum has not installed or tested Alzeo, so the maker’s speed and quality figures are not verified here.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Before You Install Alzeo',
          content: '**Five things to settle before you run it: the hardware, the install command, agent permissions, disk space and the licences of the models.**',
          items: [
            'Hardware: Alzeo is for an NVIDIA DGX Spark or another GB10 machine on stock DGX OS with Docker CE and the NVIDIA Container Toolkit, per the [README](https://github.com/hasso5703/alzeo#readme). It is not for ordinary PCs or Macs.',
            'Install command: the one-liner downloads a script from get.alzeo.ai, which redirects to GitHub, and the installer uses `sudo` steps. The maker offers a clone-and-run alternative; read the script before you run it.',
            'Agents: the [agents and network page](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) says opencode starts with permissive defaults in which every tool, the shell included, runs without asking, and that with AGENT_AUTO=1 your own deny rules do not hold. Set permissions before you give an agent a shell.',
            'Disk: the default Qwen4 35B-A3B setup on a new 128 GB box downloads about 64 GB, and the README gives about 2,061 GB for all weights; check the [install page](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk) first.',
            'Licences: Alzeo is MIT, but the models carry their own licences, some under conditions and one marked “not verified” in the maker’s [licence list](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md); optional lanes include variants with reduced refusals, which the maker says are never a default.',
            'Alternatives: [Lemonade](/power-local-llm/lemonade-review) and [Exo](/power-local-llm/exo-review) cover other hardware.',
          ],
          note: 'Each point is the project’s own statement; none was checked on a running copy.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'What Is Alzeo?',
          content: [
            '**Alzeo installs, pins and checks a private AI server on an NVIDIA DGX Spark or another GB10 machine.** The maker lists 24 lanes of text, vision, image, video with sound, speech, OCR and embeddings, served by SGLang, vLLM, llama.cpp and its own engine, with the lanes taking turns on the GPU. The software was called dgx-spark-qwen38 until 1 November 2026.',
            'Text lanes sit behind OpenAI- and Anthropic-compatible APIs through a proxy built for agent clients such as opencode, Claude Code and LiteLLM. A cockpit in the browser, reached on port 30090 with a one-time sign-in code, shows memory use, loads lanes and offers views for agents, images, video, speech and documents. The maker says every release is proved with real clients on a reference box.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          content: [
            '**Run the install command on the DGX Spark itself or over SSH, then open the cockpit in a browser.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Install',
              Details: '`curl -fsSL https://get.alzeo.ai | bash`, or clone the repository and run `./install.sh`; run it as your user, not as root',
            },
            {
              Option: 'Requirements',
              Details: 'DGX Spark or another GB10 box on stock DGX OS, with Docker CE and the NVIDIA Container Toolkit',
            },
            {
              Option: 'Price',
              Details: 'Software free, per the README; the author also offers paid installation and support, with no prices stated',
            },
            {
              Option: 'Website',
              Details: '[alzeo.ai](https://alzeo.ai)',
            },
            {
              Option: 'Source code',
              Details: '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo), MIT',
            },
          ],
          note: 'The latest release read for this review was v1.73.2, published on 25 December 2026. No privacy policy page was found on the site.',
        },
        features: {
          id: 'key-features',
          title: 'Features and Local Models',
          content: [
            'The list below comes from the README and the site; none of it has been tested, and every speed is the maker’s.',
          ],
          items: [
            '**Lanes.** 24 pinned model lanes, for example Qwen, Nemotron, Mistral, Liquid AI and Muse Glimmer text models, Qwen-Image and MiniMax image and video, speech, OCR and embeddings.',
            '**APIs.** OpenAI- and Anthropic-compatible endpoints for every text lane, through a keepalive proxy.',
            '**Cockpit.** A browser control panel for memory, lanes, an Agent view, and image, video, speech and document views.',
            '**Speed claims.** The README gives, for example, 60.68 tokens per second on one stream for Mistral 5 Nano and 118 for Qwen4 35B-A3B on a 128 GB Spark, measured by the maker.',
            '**Two boxes.** Two boxes can answer behind one address; one model across two boxes is listed as planned.',
            '**Updates.** The maker publishes releases very often, and the cockpit checks GitHub for new ones.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            'Owners of a DGX Spark or another GB10 machine who want a ready-made local server instead of assembling engines by hand.',
            'Developers who want opencode or Claude Code to use a model on their own desk.',
            'Teams that read the licence list and set agent permissions before use.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            'Every speed and quality figure; PromptQuorum ran no test and the numbers are the maker’s.',
            'The statement that no prompt, image or video leaves the box; PromptQuorum did not check the network traffic.',
            'Whether each model licence fits your use; the maker marks one as not verified.',
            'The author’s paid services: no prices or terms were stated on the pages read.',
            'Who runs the project: no company, address or country is stated, and no privacy policy page was found.',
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
              App: '[Lemonade](/power-local-llm/lemonade-review)',
              Platforms: 'Windows, Linux, Mac',
              'Price / license': 'Free; Apache 2.0',
              'Key difference': 'Local model server with an OpenAI-compatible API',
            },
            {
              App: '[Exo](/power-local-llm/exo-review)',
              Platforms: 'Mac, Linux',
              'Price / license': 'Free; Apache 2.0',
              'Key difference': 'Runs a model across several devices as one cluster',
            },
          ],
          note: 'Compare on the current project pages; PromptQuorum has not run these tools side by side.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Which machines does Alzeo support?',
              a: 'Per the README, an NVIDIA DGX Spark with 128 GB, a 64 GB DGX Spark with the lanes that fit it, or another GB10 box such as the ASUS Ascent GX10.',
            },
            {
              q: 'Is Alzeo free?',
              a: 'The software is free and MIT-licensed, according to the README. The author also offers paid installation and support for organizations; no prices were stated.',
            },
            {
              q: 'Do agents on the box run commands without asking?',
              a: 'The maker’s page says opencode starts with permissive defaults in which every tool, the shell included, runs without asking, and that AGENT_AUTO=1 approves every call. It lists deny rules the repository adds; check them before use.',
            },
            {
              q: 'Does anything leave the box?',
              a: 'The README says no prompt, image or video leaves it unless you pick one of opencode’s hosted models in the Agent tab. PromptQuorum did not check the traffic.',
            },
            {
              q: 'Is the install command safe to run?',
              a: 'It downloads a script and uses sudo steps. The maker offers a clone-and-run route; read the script first and run it only on a machine you can rebuild.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Alzeo is a free, MIT-licensed way to turn a DGX Spark or another GB10 box into a private AI server with OpenAI- and Anthropic-compatible APIs, 24 lanes and a browser cockpit. The catch is its narrow hardware target, a curl-to-bash install with sudo steps, agent defaults that run shell commands without asking, mixed model licences, speed figures that are all the maker’s own, a very fast release pace and an individual author with no stated country. It suits DGX Spark owners who read the install script, tighten agent permissions and check the licence list; owners of other hardware should look at the alternatives.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Alzeo site](https://alzeo.ai) — overview and organizations pages, read 25 December 2026',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README, licence and commits, read 25 December 2026',
            '[Agents and the network](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — what runs without asking, read 25 December 2026',
            '[Release v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — published 25 December 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Lemonade](/power-local-llm/lemonade-review) — local model server with an OpenAI-compatible API.',
            '[Exo](/power-local-llm/exo-review) — runs a model across several devices as one cluster.',
            '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Alzeo Review: Private AI Server for NVIDIA DGX Spark',
        description: 'Alzeo review: free open-source installer that turns a DGX Spark or GB10 box into a private AI server with OpenAI APIs. Check what its agents may run.',
        url: 'https://www.promptquorum.com/power-local-llm/alzeo-review',
        inLanguage: 'en',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: authorRef(),
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        educationalLevel: 'Advanced',
        proficiencyLevel: 'Advanced',
        audience: {
          '@type': 'Audience',
          audienceType: 'owners of an NVIDIA DGX Spark or another GB10 machine',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'Alzeo',
          },
          {
            '@type': 'Thing',
            name: 'NVIDIA DGX Spark',
          },
          {
            '@type': 'Thing',
            name: 'Private AI server',
          },
          {
            '@type': 'Thing',
            name: 'Local AI',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/alzeo-review',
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
            name: 'Alzeo Review',
            item: 'https://www.promptquorum.com/power-local-llm/alzeo-review',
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
      title: 'Alzeo Review: Privater KI-Server für NVIDIA DGX Spark',
      seoTitle: 'Alzeo Review: Privater KI-Server für NVIDIA DGX Spark',
      intro: 'Alzeo ist ein kostenloser Installer unter MIT-Lizenz, der eine NVIDIA DGX Spark oder eine andere GB10-Maschine als privaten KI-Server mit OpenAI- und Anthropic-kompatiblen APIs und einem Browser-Cockpit einrichtet. Dieser Test stützt sich auf die [offizielle Website](https://alzeo.ai), das [GitHub-Repository](https://github.com/hasso5703/alzeo), die [Dokumentation](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) und die [Release-Notes](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2), gelesen am 25. Dezember 2026; PromptQuorum hat Alzeo weder installiert noch getestet, alle genannten Geschwindigkeiten stammen vom Entwickler.',
      metaDescription: 'Alzeo Review: kostenloser Open-Source-Installer macht DGX Spark oder GB10 zum privaten KI-Server mit OpenAI-API. Prüfen Sie, was Agenten ausführen dürfen.',
      twitterDescription: 'Alzeo Review: Ein Ein-Befehl-Installer unter MIT für NVIDIA DGX Spark und GB10. Hardware, Standard-Rechte der Agenten und was ungeprüft ist.',
      audience: 'Besitzer einer NVIDIA DGX Spark oder einer anderen GB10-Maschine, die wissen wollen, was Alzeo installiert, was es braucht und welche Agenten- und Netzwerkeinstellungen zuerst zu prüfen sind.',
      readTime: '6 Min. Lesezeit',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'Alzeo Review',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo ist ein kostenloser Open-Source-Installer, der eine NVIDIA DGX Spark oder eine andere GB10-Maschine zu einem privaten KI-Server macht, mit OpenAI- und Anthropic-kompatiblen APIs, 24 Modell-Lanes und einem Browser-Cockpit.** **Laut eigener Dokumentation führen Agenten auf der Box Shell-Befehle standardmäßig ohne Nachfrage aus; prüfen Sie daher zuerst die Berechtigungen.**',
      quickAnswerTop: {
        de: {
          question: 'Läuft Alzeo auf einem normalen PC oder Mac?',
          answer: 'Nein. Das README beschreibt es für eine DGX Spark mit 128 GB einheitlichem Speicher, eine DGX Spark mit 64 GB oder eine andere GB10-Box mit dem Standard-DGX-OS. PromptQuorum hat es auf keinem Gerät getestet.',
          bullets: [
            'Ein Befehl, `curl -fsSL https://get.alzeo.ai | bash`, oder das Repository klonen und `./install.sh` ausführen.',
            'Die Standardeinrichtung auf einer neuen 128-GB-Box lädt laut README etwa 64 GB Modelle herunter.',
            'Der Entwickler sagt, dass kein Prompt, Bild oder Video die Box verlässt, sofern Sie im Agent-Tab kein gehostetes Modell wählen.',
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
          label: 'Vor der Installation von Alzeo',
          anchor: 'before-you-install',
        },
        {
          label: 'Was ist Alzeo?',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo ist ein Installer, der auf einer NVIDIA DGX Spark einen kompletten lokalen KI-Server einrichtet: Modelle, Engines, APIs und ein Web-Bedienfeld.',
            },
            {
              type: 'plain-terms',
              text: 'Sie führen einen Befehl auf der Box aus, er installiert und prüft eine Reihe von Modellen, zwischen denen Sie im Browser wechseln.',
            },
          ],
          items: [
            'Release: v1.73.2 erschien am 25. Dezember 2026 und der neueste gelesene Commit stammt vom selben Tag; eine Warnung vor veralteten Projekten gilt daher nicht.',
            'Lizenz: MIT für Alzeo selbst; die installierten Modelle haben eigene Lizenzen, die der Entwickler auflistet.',
            'Hardware: eine DGX Spark oder eine andere GB10-Maschine mit DGX OS; eine 64-GB-Box bekommt die passenden Lanes.',
            'Agenten: opencode, Claude Code und andere Clients können die Box nutzen; die Seite des Entwicklers listet auf, was ohne Nachfrage läuft.',
            'Entwickler: eine Einzelperson, die auch bezahlte Installation und Support anbietet; ein Land ist nicht genannt, daher wird keine Länderflagge angezeigt.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Grundlage sind die offizielle Website, das Repository, die Dokumentation und die Release-Notes, gelesen am 25. Dezember 2026. PromptQuorum hat Alzeo weder installiert noch getestet; die Geschwindigkeits- und Qualitätswerte des Entwicklers sind hier nicht überprüft.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Vor der Installation von Alzeo',
          content: '**Fünf Dinge vor dem Start klären: die Hardware, den Installationsbefehl, die Agenten-Rechte, den Speicherplatz und die Lizenzen der Modelle.**',
          items: [
            'Hardware: Alzeo ist für eine NVIDIA DGX Spark oder eine andere GB10-Maschine mit dem Standard-DGX-OS, Docker CE und dem NVIDIA Container Toolkit gedacht, laut [README](https://github.com/hasso5703/alzeo#readme). Es ist nichts für gewöhnliche PCs oder Macs.',
            'Installationsbefehl: Der Einzeiler lädt ein Skript von get.alzeo.ai herunter, das auf GitHub weiterleitet, und der Installer nutzt `sudo`-Schritte. Der Entwickler bietet eine Alternative zum Klonen und Ausführen; lesen Sie das Skript, bevor Sie es starten.',
            'Agenten: Die [Seite zu Agenten und Netzwerk](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) sagt, dass opencode mit freizügigen Voreinstellungen startet, bei denen jedes Werkzeug samt Shell ohne Nachfrage läuft, und dass mit AGENT_AUTO=1 Ihre eigenen Sperrregeln nicht greifen. Legen Sie Berechtigungen fest, bevor Sie einem Agenten eine Shell geben.',
            'Speicherplatz: Die Standardeinrichtung mit Qwen4 35B-A3B lädt auf einer neuen 128-GB-Box etwa 64 GB herunter, und das README nennt etwa 2.061 GB für alle Gewichte; prüfen Sie zuerst die [Installationsseite](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk).',
            'Lizenzen: Alzeo steht unter MIT, die Modelle haben jedoch eigene Lizenzen, teils mit Bedingungen und eine in der [Lizenzliste](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md) des Entwicklers als „nicht verifiziert“ markiert; optionale Lanes enthalten Varianten mit weniger Verweigerungen, die laut Entwickler nie Standard sind.',
            'Alternativen: [Lemonade](/de/power-local-llm/lemonade-review) und [Exo](/de/power-local-llm/exo-review) decken andere Hardware ab.',
          ],
          note: 'Jeder Punkt ist eine Aussage des Projekts selbst; keiner wurde an einer laufenden Kopie geprüft.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'Was ist Alzeo?',
          content: [
            '**Alzeo installiert, fixiert und prüft einen privaten KI-Server auf einer NVIDIA DGX Spark oder einer anderen GB10-Maschine.** Der Entwickler listet 24 Lanes für Text, Bild-Verstehen, Bilder, Video mit Ton, Sprache, OCR und Embeddings, bedient von SGLang, vLLM, llama.cpp und einer eigenen Engine; die Lanes wechseln sich auf der GPU ab. Bis zum 1. November 2026 hieß die Software dgx-spark-qwen38.',
            'Die Text-Lanes liegen hinter OpenAI- und Anthropic-kompatiblen APIs über einen Proxy, der für Agent-Clients wie opencode, Claude Code und LiteLLM gebaut ist. Ein Cockpit im Browser, erreichbar auf Port 30090 mit einem einmaligen Anmeldecode, zeigt die Speichernutzung, lädt Lanes und bietet Ansichten für Agenten, Bilder, Video, Sprache und Dokumente. Der Entwickler sagt, jedes Release werde mit echten Clients auf einer Referenz-Box geprüft.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          content: [
            '**Führen Sie den Installationsbefehl auf der DGX Spark selbst oder per SSH aus und öffnen Sie dann das Cockpit im Browser.**',
          ],
          columns: [
            'Option',
            'Details',
          ],
          rows: [
            {
              Option: 'Installation',
              Details: '`curl -fsSL https://get.alzeo.ai | bash`, oder das Repository klonen und `./install.sh` ausführen; als Ihr Benutzer, nicht als root',
            },
            {
              Option: 'Voraussetzungen',
              Details: 'DGX Spark oder andere GB10-Box mit Standard-DGX-OS, Docker CE und NVIDIA Container Toolkit',
            },
            {
              Option: 'Preis',
              Details: 'Software kostenlos, laut README; der Autor bietet auch bezahlte Installation und Support an, Preise sind nicht genannt',
            },
            {
              Option: 'Website',
              Details: '[alzeo.ai](https://alzeo.ai)',
            },
            {
              Option: 'Quellcode',
              Details: '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo), MIT',
            },
          ],
          note: 'Das neueste gelesene Release war v1.73.2 vom 25. Dezember 2026. Auf der Website wurde keine Datenschutzerklärung gefunden.',
        },
        features: {
          id: 'key-features',
          title: 'Funktionen und lokale Modelle',
          content: [
            'Die Liste stammt aus dem README und von der Website; nichts davon wurde getestet, und jede Geschwindigkeit ist die des Entwicklers.',
          ],
          items: [
            '**Lanes.** 24 fixierte Modell-Lanes, zum Beispiel Textmodelle von Qwen, Nemotron, Mistral, Liquid AI und Muse Glimmer, Qwen-Image sowie MiniMax für Bild und Video, Sprache, OCR und Embeddings.',
            '**APIs.** OpenAI- und Anthropic-kompatible Endpunkte für jede Text-Lane über einen Keepalive-Proxy.',
            '**Cockpit.** Ein Browser-Bedienfeld für Speicher, Lanes, eine Agent-Ansicht sowie Ansichten für Bild, Video, Sprache und Dokumente.',
            '**Geschwindigkeitsangaben.** Das README nennt zum Beispiel 60,68 Token pro Sekunde bei einem Strom für Mistral 5 Nano und 118 für Qwen4 35B-A3B auf einer 128-GB-Spark, vom Entwickler gemessen.',
            '**Zwei Boxen.** Zwei Boxen können hinter einer Adresse antworten; ein Modell über zwei Boxen ist als geplant gelistet.',
            '**Updates.** Der Entwickler veröffentlicht sehr häufig Releases, und das Cockpit prüft GitHub auf neue.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es geeignet ist',
          items: [
            'Besitzer einer DGX Spark oder anderen GB10-Maschine, die einen fertigen lokalen Server statt selbst zusammengestellter Engines wollen.',
            'Entwickler, die opencode oder Claude Code ein Modell auf dem eigenen Schreibtisch nutzen lassen wollen.',
            'Teams, die die Lizenzliste lesen und Agenten-Rechte vor der Nutzung festlegen.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            'Jede Geschwindigkeits- und Qualitätsangabe; PromptQuorum hat nichts getestet, die Zahlen stammen vom Entwickler.',
            'Die Aussage, dass kein Prompt, Bild oder Video die Box verlässt; PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
            'Ob jede Modelllizenz zu Ihrer Nutzung passt; der Entwickler markiert eine als nicht verifiziert.',
            'Die bezahlten Leistungen des Autors: Preise oder Bedingungen standen auf den gelesenen Seiten nicht.',
            'Wer das Projekt betreibt: Weder Firma noch Adresse oder Land sind genannt, und eine Datenschutzerklärung wurde nicht gefunden.',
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
              App: '[Lemonade](/de/power-local-llm/lemonade-review)',
              Plattformen: 'Windows, Linux, Mac',
              'Preis / Lizenz': 'Kostenlos; Apache 2.0',
              'Wichtigster Unterschied': 'Lokaler Modellserver mit OpenAI-kompatibler API',
            },
            {
              App: '[Exo](/de/power-local-llm/exo-review)',
              Plattformen: 'Mac, Linux',
              'Preis / Lizenz': 'Kostenlos; Apache 2.0',
              'Wichtigster Unterschied': 'Führt ein Modell über mehrere Geräte als ein Cluster aus',
            },
          ],
          note: 'Prüfen Sie die aktuellen Projektseiten; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Welche Maschinen unterstützt Alzeo?',
              a: 'Laut README eine NVIDIA DGX Spark mit 128 GB, eine DGX Spark mit 64 GB mit den passenden Lanes oder eine andere GB10-Box wie die ASUS Ascent GX10.',
            },
            {
              q: 'Ist Alzeo kostenlos?',
              a: 'Die Software ist laut README kostenlos und unter MIT lizenziert. Der Autor bietet Organisationen auch bezahlte Installation und Support an; Preise sind nicht genannt.',
            },
            {
              q: 'Führen Agenten auf der Box Befehle ohne Nachfrage aus?',
              a: 'Die Seite des Entwicklers sagt, opencode starte mit freizügigen Voreinstellungen, bei denen jedes Werkzeug samt Shell ohne Nachfrage läuft, und AGENT_AUTO=1 genehmige jeden Aufruf. Sie listet Sperrregeln, die das Repository ergänzt; prüfen Sie diese vor der Nutzung.',
            },
            {
              q: 'Verlässt irgendetwas die Box?',
              a: 'Das README sagt, kein Prompt, Bild oder Video verlasse sie, außer Sie wählen im Agent-Tab eines der gehosteten Modelle von opencode. PromptQuorum hat den Datenverkehr nicht geprüft.',
            },
            {
              q: 'Ist der Installationsbefehl sicher auszuführen?',
              a: 'Er lädt ein Skript herunter und nutzt sudo-Schritte. Der Entwickler bietet einen Weg zum Klonen und Ausführen; lesen Sie das Skript zuerst und starten Sie es nur auf einer Maschine, die Sie neu aufsetzen können.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: 'Alzeo ist ein kostenloser Weg unter MIT-Lizenz, eine DGX Spark oder eine andere GB10-Box in einen privaten KI-Server mit OpenAI- und Anthropic-kompatiblen APIs, 24 Lanes und einem Browser-Cockpit zu verwandeln. Der Haken: das enge Hardwareziel, eine Installation per curl-zu-bash mit sudo-Schritten, Agenten-Voreinstellungen, die Shell-Befehle ohne Nachfrage ausführen, gemischte Modelllizenzen, Geschwindigkeitsangaben nur vom Entwickler, ein sehr schnelles Release-Tempo und eine Einzelperson ohne genanntes Land. Es passt zu DGX-Spark-Besitzern, die das Installationsskript lesen, Agenten-Rechte verschärfen und die Lizenzliste prüfen; Besitzer anderer Hardware sollten die Alternativen ansehen.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Alzeo-Website](https://alzeo.ai) — Übersicht und Seite für Organisationen, gelesen am 25. Dezember 2026',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README, Lizenz und Commits, gelesen am 25. Dezember 2026',
            '[Agenten und Netzwerk](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — was ohne Nachfrage läuft, gelesen am 25. Dezember 2026',
            '[Release v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — veröffentlicht am 25. Dezember 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Lemonade](/de/power-local-llm/lemonade-review) — lokaler Modellserver mit OpenAI-kompatibler API.',
            '[Exo](/de/power-local-llm/exo-review) — führt ein Modell über mehrere Geräte als Cluster aus.',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo Review: servidor de IA privado para DGX Spark',
      seoTitle: 'Alzeo Review: servidor de IA privado para DGX Spark',
      intro: 'Alzeo es un instalador gratuito con licencia MIT que configura una NVIDIA DGX Spark, u otra máquina GB10, como servidor de IA privado con API compatibles con OpenAI y Anthropic y un panel en el navegador. Esta reseña se basa en el [sitio oficial](https://alzeo.ai), el [repositorio de GitHub](https://github.com/hasso5703/alzeo), su [documentación](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) y sus [notas de versión](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Alzeo, y todas las velocidades citadas son del propio autor.',
      metaDescription: 'Reseña de Alzeo: instalador gratuito de código abierto que convierte una DGX Spark o GB10 en servidor de IA privado con API OpenAI. Revisa los permisos.',
      twitterDescription: 'Reseña de Alzeo: instalador MIT de un solo comando para NVIDIA DGX Spark y GB10. Hardware, permisos de agentes por defecto y lo que no está verificado.',
      audience: 'Propietarios de una NVIDIA DGX Spark u otra máquina GB10 que quieren saber qué instala Alzeo, qué necesita y qué ajustes de agentes y red revisar primero.',
      readTime: '6 min de lectura',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de Alzeo',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo es un instalador gratuito de código abierto que convierte una NVIDIA DGX Spark u otra máquina GB10 en un servidor de IA privado, con API compatibles con OpenAI y Anthropic, 24 carriles de modelos y un panel en el navegador.** **Según su propia documentación, los agentes de la caja ejecutan comandos de shell sin preguntar por defecto, así que revisa primero los permisos.**',
      quickAnswerTop: {
        es: {
          question: '¿Funciona Alzeo en un PC o Mac normal?',
          answer: 'No. El README lo describe para una DGX Spark con 128 GB de memoria unificada, una DGX Spark de 64 GB u otra caja GB10 con DGX OS estándar. PromptQuorum no lo probó en ninguna máquina.',
          bullets: [
            'Un comando, `curl -fsSL https://get.alzeo.ai | bash`, o clonar el repositorio y ejecutar `./install.sh`.',
            'La instalación por defecto en una caja nueva de 128 GB descarga unos 64 GB de modelos, según el README.',
            'El autor dice que ningún prompt, imagen o vídeo sale de la caja salvo que elijas un modelo alojado en la pestaña Agent.',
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
          label: 'Antes de instalar Alzeo',
          anchor: 'before-you-install',
        },
        {
          label: '¿Qué es Alzeo?',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo es un instalador que monta en una NVIDIA DGX Spark un servidor de IA local completo: modelos, motores, API y un panel web.',
            },
            {
              type: 'plain-terms',
              text: 'Ejecutas un comando en la caja, que instala y comprueba un conjunto de modelos entre los que cambias desde el navegador.',
            },
          ],
          items: [
            'Versión: la v1.73.2 se publicó el 25 de diciembre de 2026 y el último commit leído es del mismo día, por lo que no se aplica el aviso de proyecto abandonado.',
            'Licencia: MIT para Alzeo; los modelos que instala tienen sus propias licencias, que el autor enumera.',
            'Hardware: una DGX Spark u otra máquina GB10 con DGX OS; una caja de 64 GB recibe los carriles que le caben.',
            'Agentes: opencode, Claude Code y otros clientes pueden usar la caja; la página del autor enumera lo que se ejecuta sin preguntar.',
            'Autor: una persona que también ofrece instalación y soporte de pago; no se indica país, por lo que no se muestra bandera de sede.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Basado en el sitio oficial, el repositorio, su documentación y sus notas de versión, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Alzeo, así que las cifras de velocidad y calidad del autor no están verificadas aquí.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar Alzeo',
          content: '**Cinco cosas que resolver antes de ejecutarlo: el hardware, el comando de instalación, los permisos de los agentes, el espacio en disco y las licencias de los modelos.**',
          items: [
            'Hardware: Alzeo es para una NVIDIA DGX Spark u otra máquina GB10 con DGX OS estándar, Docker CE y el NVIDIA Container Toolkit, según el [README](https://github.com/hasso5703/alzeo#readme). No es para PC ni Mac corrientes.',
            'Comando de instalación: la línea única descarga un script de get.alzeo.ai, que redirige a GitHub, y el instalador usa pasos con `sudo`. El autor ofrece una alternativa de clonar y ejecutar; lee el script antes de lanzarlo.',
            'Agentes: la [página de agentes y red](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) dice que opencode arranca con valores permisivos en los que cada herramienta, shell incluida, se ejecuta sin preguntar, y que con AGENT_AUTO=1 tus propias reglas de denegación no se aplican. Define los permisos antes de dar una shell a un agente.',
            'Disco: la instalación por defecto con Qwen4 35B-A3B en una caja nueva de 128 GB descarga unos 64 GB y el README da unos 2.061 GB para todos los pesos; revisa antes la [página de instalación](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk).',
            'Licencias: Alzeo es MIT, pero los modelos tienen sus propias licencias, algunas con condiciones y una marcada como «no verificada» en la [lista de licencias](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md) del autor; los carriles opcionales incluyen variantes con menos rechazos, que según el autor nunca son la opción por defecto.',
            'Alternativas: [Lemonade](/es/power-local-llm/lemonade-review) y [Exo](/es/power-local-llm/exo-review) cubren otro hardware.',
          ],
          note: 'Cada punto es una afirmación del propio proyecto; ninguno se comprobó en una copia en funcionamiento.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: '¿Qué es Alzeo?',
          content: [
            '**Alzeo instala, fija y comprueba un servidor de IA privado en una NVIDIA DGX Spark u otra máquina GB10.** El autor enumera 24 carriles de texto, visión, imagen, vídeo con sonido, voz, OCR y embeddings, servidos por SGLang, vLLM, llama.cpp y un motor propio, con los carriles turnándose en la GPU. El software se llamó dgx-spark-qwen38 hasta el 1 de noviembre de 2026.',
            'Los carriles de texto quedan tras API compatibles con OpenAI y Anthropic mediante un proxy pensado para clientes de agentes como opencode, Claude Code y LiteLLM. Un panel en el navegador, accesible en el puerto 30090 con un código de acceso de un solo uso, muestra el uso de memoria, carga carriles y ofrece vistas para agentes, imágenes, vídeo, voz y documentos. El autor dice que cada versión se prueba con clientes reales en una caja de referencia.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo conseguirlo',
          content: [
            '**Ejecuta el comando de instalación en la propia DGX Spark o por SSH y abre después el panel en el navegador.**',
          ],
          columns: [
            'Opción',
            'Detalles',
          ],
          rows: [
            {
              'Opción': 'Instalación',
              Detalles: '`curl -fsSL https://get.alzeo.ai | bash`, o clonar el repositorio y ejecutar `./install.sh`; como tu usuario, no como root',
            },
            {
              'Opción': 'Requisitos',
              Detalles: 'DGX Spark u otra caja GB10 con DGX OS estándar, Docker CE y NVIDIA Container Toolkit',
            },
            {
              'Opción': 'Precio',
              Detalles: 'Software gratis, según el README; el autor también ofrece instalación y soporte de pago, sin precios indicados',
            },
            {
              'Opción': 'Web',
              Detalles: '[alzeo.ai](https://alzeo.ai)',
            },
            {
              'Opción': 'Código fuente',
              Detalles: '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo), MIT',
            },
          ],
          note: 'La última versión leída fue la v1.73.2, publicada el 25 de diciembre de 2026. No se encontró una página de política de privacidad en el sitio.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones y modelos locales',
          content: [
            'La lista procede del README y del sitio; nada de ello se ha probado y toda velocidad es del autor.',
          ],
          items: [
            '**Carriles.** 24 carriles de modelos fijados, por ejemplo modelos de texto de Qwen, Nemotron, Mistral, Liquid AI y Muse Glimmer, Qwen-Image y MiniMax para imagen y vídeo, voz, OCR y embeddings.',
            '**API.** Puntos de acceso compatibles con OpenAI y Anthropic para cada carril de texto, mediante un proxy keepalive.',
            '**Panel.** Un panel en el navegador para memoria, carriles, una vista de agente y vistas de imagen, vídeo, voz y documentos.',
            '**Cifras de velocidad.** El README da, por ejemplo, 60,68 tokens por segundo con un flujo para Mistral 5 Nano y 118 para Qwen4 35B-A3B en una Spark de 128 GB, medidos por el autor.',
            '**Dos cajas.** Dos cajas pueden responder tras una dirección; un modelo repartido entre dos cajas figura como planificado.',
            '**Actualizaciones.** El autor publica versiones muy a menudo y el panel consulta GitHub en busca de nuevas.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            'Propietarios de una DGX Spark u otra máquina GB10 que quieren un servidor local ya hecho en lugar de montar motores a mano.',
            'Desarrolladores que quieren que opencode o Claude Code usen un modelo en su propio escritorio.',
            'Equipos que leen la lista de licencias y definen los permisos de los agentes antes de usarlo.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            'Cada cifra de velocidad y calidad; PromptQuorum no probó nada y los números son del autor.',
            'La afirmación de que ningún prompt, imagen o vídeo sale de la caja; PromptQuorum no comprobó el tráfico de red.',
            'Si cada licencia de modelo encaja con tu uso; el autor marca una como no verificada.',
            'Los servicios de pago del autor: las páginas leídas no indican precios ni condiciones.',
            'Quién gestiona el proyecto: no se indica empresa, dirección ni país, y no se encontró política de privacidad.',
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
              App: '[Lemonade](/es/power-local-llm/lemonade-review)',
              Plataformas: 'Windows, Linux, Mac',
              'Precio / licencia': 'Gratis; Apache 2.0',
              'Diferencia clave': 'Servidor local de modelos con una API compatible con OpenAI',
            },
            {
              App: '[Exo](/es/power-local-llm/exo-review)',
              Plataformas: 'Mac, Linux',
              'Precio / licencia': 'Gratis; Apache 2.0',
              'Diferencia clave': 'Ejecuta un modelo repartido entre varios dispositivos como un clúster',
            },
          ],
          note: 'Compara en las páginas actuales de cada proyecto; PromptQuorum no los ha ejecutado en paralelo.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Qué máquinas admite Alzeo?',
              a: 'Según el README, una NVIDIA DGX Spark de 128 GB, una DGX Spark de 64 GB con los carriles que le caben u otra caja GB10 como la ASUS Ascent GX10.',
            },
            {
              q: '¿Es gratis Alzeo?',
              a: 'El software es gratis y con licencia MIT, según el README. El autor también ofrece a organizaciones instalación y soporte de pago; no se indican precios.',
            },
            {
              q: '¿Ejecutan comandos los agentes de la caja sin preguntar?',
              a: 'La página del autor dice que opencode arranca con valores permisivos en los que cada herramienta, shell incluida, se ejecuta sin preguntar, y que AGENT_AUTO=1 aprueba cada llamada. Enumera reglas de denegación que añade el repositorio; revísalas antes de usarlo.',
            },
            {
              q: '¿Sale algo de la caja?',
              a: 'El README dice que ningún prompt, imagen o vídeo sale salvo que elijas uno de los modelos alojados de opencode en la pestaña Agent. PromptQuorum no comprobó el tráfico.',
            },
            {
              q: '¿Es seguro ejecutar el comando de instalación?',
              a: 'Descarga un script y usa pasos con sudo. El autor ofrece una vía de clonar y ejecutar; lee primero el script y ejecútalo solo en una máquina que puedas reconstruir.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: 'Alzeo es una forma gratuita y con licencia MIT de convertir una DGX Spark u otra caja GB10 en un servidor de IA privado con API compatibles con OpenAI y Anthropic, 24 carriles y un panel en el navegador. La pega es su objetivo de hardware tan estrecho, una instalación con curl a bash y pasos con sudo, valores por defecto de los agentes que ejecutan comandos de shell sin preguntar, licencias de modelos mixtas, cifras de velocidad que son todas del autor, un ritmo de versiones muy rápido y un autor individual sin país indicado. Encaja con propietarios de DGX Spark que lean el script de instalación, endurezcan los permisos de los agentes y revisen la lista de licencias; quien tenga otro hardware debería mirar las alternativas.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Sitio de Alzeo](https://alzeo.ai) — resumen y página para organizaciones, leídos el 25 de diciembre de 2026',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README, licencia y commits, leídos el 25 de diciembre de 2026',
            '[Agentes y red](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — lo que se ejecuta sin preguntar, leído el 25 de diciembre de 2026',
            '[Versión v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — publicada el 25 de diciembre de 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Lemonade](/es/power-local-llm/lemonade-review) — servidor local de modelos con API compatible con OpenAI.',
            '[Exo](/es/power-local-llm/exo-review) — ejecuta un modelo repartido entre varios dispositivos como un clúster.',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo Review : serveur d’IA privé pour NVIDIA DGX Spark',
      seoTitle: 'Alzeo Review : serveur d’IA privé pour NVIDIA DGX Spark',
      intro: 'Alzeo est un installateur gratuit sous licence MIT qui configure une NVIDIA DGX Spark, ou une autre machine GB10, en serveur d’IA privé avec des API compatibles OpenAI et Anthropic et un cockpit dans le navigateur. Cet avis s’appuie sur le [site officiel](https://alzeo.ai/fr/), le [dépôt GitHub](https://github.com/hasso5703/alzeo), sa [documentation](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) et ses [notes de version](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2), lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Alzeo, et toutes les vitesses citées sont celles de l’auteur.',
      metaDescription: 'Avis Alzeo : installateur open source gratuit qui transforme une DGX Spark ou GB10 en serveur d’IA privé avec API OpenAI. Vérifiez les droits.',
      twitterDescription: 'Avis Alzeo : installateur MIT en une commande pour NVIDIA DGX Spark et GB10. Matériel, droits des agents par défaut et ce qui n’est pas vérifié.',
      audience: 'Propriétaires d’une NVIDIA DGX Spark ou d’une autre machine GB10 qui veulent savoir ce qu’Alzeo installe, ce qu’il demande et quels réglages d’agents et de réseau vérifier d’abord.',
      readTime: '6 min de lecture',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'avis Alzeo',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo est un installateur open source gratuit qui transforme une NVIDIA DGX Spark ou une autre machine GB10 en serveur d’IA privé, avec des API compatibles OpenAI et Anthropic, 24 voies de modèles et un cockpit dans le navigateur.** **Selon sa propre documentation, les agents de la machine exécutent des commandes shell sans demander par défaut ; vérifiez donc d’abord les autorisations.**',
      quickAnswerTop: {
        fr: {
          question: 'Alzeo fonctionne-t-il sur un PC ou un Mac ordinaire ?',
          answer: 'Non. Le README le décrit pour une DGX Spark de 128 Go de mémoire unifiée, une DGX Spark de 64 Go ou une autre machine GB10 sous DGX OS standard. PromptQuorum ne l’a testé sur aucune machine.',
          bullets: [
            'Une commande, `curl -fsSL https://get.alzeo.ai | bash`, ou cloner le dépôt et lancer `./install.sh`.',
            'L’installation par défaut sur une machine neuve de 128 Go télécharge environ 64 Go de modèles, d’après le README.',
            'L’auteur dit qu’aucun prompt, image ou vidéo ne quitte la machine sauf si vous choisissez un modèle hébergé dans l’onglet Agent.',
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
          label: 'Avant d’installer Alzeo',
          anchor: 'before-you-install',
        },
        {
          label: 'Qu’est-ce qu’Alzeo ?',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo est un installateur qui monte sur une NVIDIA DGX Spark un serveur d’IA local complet : modèles, moteurs, API et un panneau web.',
            },
            {
              type: 'plain-terms',
              text: 'Vous lancez une commande sur la machine, qui installe et vérifie un ensemble de modèles entre lesquels vous changez depuis le navigateur.',
            },
          ],
          items: [
            'Version : la v1.73.2 a été publiée le 25 décembre 2026 et le dernier commit lu date du même jour ; l’avertissement de projet inactif ne s’applique donc pas.',
            'Licence : MIT pour Alzeo ; les modèles installés ont leurs propres licences, que l’auteur énumère.',
            'Matériel : une DGX Spark ou une autre machine GB10 sous DGX OS ; une machine de 64 Go reçoit les voies qui lui conviennent.',
            'Agents : opencode, Claude Code et d’autres clients peuvent utiliser la machine ; la page de l’auteur liste ce qui s’exécute sans demander.',
            'Auteur : une personne qui propose aussi installation et support payants ; aucun pays n’est indiqué, donc aucun drapeau de siège n’est affiché.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'D’après le site officiel, le dépôt, sa documentation et ses notes de version, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Alzeo ; les chiffres de vitesse et de qualité de l’auteur ne sont pas vérifiés ici.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Avant d’installer Alzeo',
          content: '**Cinq points à régler avant de le lancer : le matériel, la commande d’installation, les droits des agents, l’espace disque et les licences des modèles.**',
          items: [
            'Matériel : Alzeo vise une NVIDIA DGX Spark ou une autre machine GB10 sous DGX OS standard avec Docker CE et le NVIDIA Container Toolkit, d’après le [README](https://github.com/hasso5703/alzeo#readme). Il n’est pas fait pour les PC ou Mac ordinaires.',
            'Commande d’installation : la ligne unique télécharge un script depuis get.alzeo.ai, qui redirige vers GitHub, et l’installateur utilise des étapes `sudo`. L’auteur propose une alternative de clonage et d’exécution ; lisez le script avant de le lancer.',
            'Agents : la [page sur les agents et le réseau](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) dit qu’opencode démarre avec des réglages permissifs où chaque outil, shell compris, s’exécute sans demander, et qu’avec AGENT_AUTO=1 vos propres règles d’interdiction ne tiennent pas. Réglez les autorisations avant de donner un shell à un agent.',
            'Disque : l’installation par défaut avec Qwen4 35B-A3B sur une machine neuve de 128 Go télécharge environ 64 Go, et le README donne environ 2 061 Go pour tous les poids ; consultez d’abord la [page d’installation](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk).',
            'Licences : Alzeo est sous MIT, mais les modèles ont leurs propres licences, certaines sous conditions et une marquée « non vérifiée » dans la [liste des licences](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md) de l’auteur ; des voies facultatives comprennent des variantes à refus réduits, qui ne sont jamais par défaut selon l’auteur.',
            'Alternatives : [Lemonade](/fr/power-local-llm/lemonade-review) et [Exo](/fr/power-local-llm/exo-review) couvrent d’autres matériels.',
          ],
          note: 'Chaque point est une déclaration du projet lui-même ; aucun n’a été vérifié sur une copie en fonctionnement.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'Qu’est-ce qu’Alzeo ?',
          content: [
            '**Alzeo installe, fige et vérifie un serveur d’IA privé sur une NVIDIA DGX Spark ou une autre machine GB10.** L’auteur liste 24 voies pour le texte, la vision, l’image, la vidéo avec son, la parole, l’OCR et les embeddings, servies par SGLang, vLLM, llama.cpp et un moteur maison, les voies se relayant sur le GPU. Le logiciel s’appelait dgx-spark-qwen38 jusqu’au 1er novembre 2026.',
            'Les voies de texte se trouvent derrière des API compatibles OpenAI et Anthropic via un proxy conçu pour les clients d’agents comme opencode, Claude Code et LiteLLM. Un cockpit dans le navigateur, accessible sur le port 30090 avec un code de connexion à usage unique, montre l’usage mémoire, charge les voies et offre des vues pour les agents, les images, la vidéo, la parole et les documents. L’auteur dit que chaque version est éprouvée avec de vrais clients sur une machine de référence.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où l’obtenir',
          content: [
            '**Lancez la commande d’installation sur la DGX Spark elle-même ou en SSH, puis ouvrez le cockpit dans un navigateur.**',
          ],
          columns: [
            'Option',
            'Détails',
          ],
          rows: [
            {
              Option: 'Installation',
              'Détails': '`curl -fsSL https://get.alzeo.ai | bash`, ou cloner le dépôt et lancer `./install.sh` ; avec votre utilisateur, pas en root',
            },
            {
              Option: 'Prérequis',
              'Détails': 'DGX Spark ou autre machine GB10 sous DGX OS standard, avec Docker CE et NVIDIA Container Toolkit',
            },
            {
              Option: 'Prix',
              'Détails': 'Logiciel gratuit, d’après le README ; l’auteur propose aussi installation et support payants, sans prix indiqués',
            },
            {
              Option: 'Site web',
              'Détails': '[alzeo.ai](https://alzeo.ai/fr/)',
            },
            {
              Option: 'Code source',
              'Détails': '[GitHub : hasso5703/alzeo](https://github.com/hasso5703/alzeo), MIT',
            },
          ],
          note: 'La dernière version lue était la v1.73.2, publiée le 25 décembre 2026. Aucune page de politique de confidentialité n’a été trouvée sur le site.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions et modèles locaux',
          content: [
            'La liste vient du README et du site ; rien n’a été testé et toute vitesse est celle de l’auteur.',
          ],
          items: [
            '**Voies.** 24 voies de modèles figées, par exemple des modèles de texte de Qwen, Nemotron, Mistral, Liquid AI et Muse Glimmer, Qwen-Image et MiniMax pour l’image et la vidéo, la parole, l’OCR et les embeddings.',
            '**API.** Points d’accès compatibles OpenAI et Anthropic pour chaque voie de texte, via un proxy keepalive.',
            '**Cockpit.** Un panneau dans le navigateur pour la mémoire, les voies, une vue d’agent et des vues d’image, de vidéo, de parole et de documents.',
            '**Chiffres de vitesse.** Le README donne par exemple 60,68 jetons par seconde sur un flux pour Mistral 5 Nano et 118 pour Qwen4 35B-A3B sur une Spark de 128 Go, mesurés par l’auteur.',
            '**Deux machines.** Deux machines peuvent répondre derrière une même adresse ; un modèle réparti sur deux machines est indiqué comme prévu.',
            '**Mises à jour.** L’auteur publie des versions très souvent et le cockpit consulte GitHub pour les nouvelles.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            'Les propriétaires d’une DGX Spark ou d’une autre machine GB10 qui veulent un serveur local prêt à l’emploi plutôt que d’assembler des moteurs à la main.',
            'Les développeurs qui veulent qu’opencode ou Claude Code utilisent un modèle sur leur propre bureau.',
            'Les équipes qui lisent la liste des licences et règlent les droits des agents avant usage.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            'Chaque chiffre de vitesse et de qualité ; PromptQuorum n’a rien testé et les chiffres viennent de l’auteur.',
            'L’affirmation qu’aucun prompt, image ou vidéo ne quitte la machine ; PromptQuorum n’a pas vérifié le trafic réseau.',
            'Si chaque licence de modèle convient à votre usage ; l’auteur en marque une comme non vérifiée.',
            'Les services payants de l’auteur : ni prix ni conditions n’apparaissaient sur les pages lues.',
            'Qui mène le projet : ni société, ni adresse, ni pays ne sont indiqués, et aucune politique de confidentialité n’a été trouvée.',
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
              Application: '[Lemonade](/fr/power-local-llm/lemonade-review)',
              Plateformes: 'Windows, Linux, Mac',
              'Prix / licence': 'Gratuit ; Apache 2.0',
              'Différence principale': 'Serveur local de modèles avec une API compatible OpenAI',
            },
            {
              Application: '[Exo](/fr/power-local-llm/exo-review)',
              Plateformes: 'Mac, Linux',
              'Prix / licence': 'Gratuit ; Apache 2.0',
              'Différence principale': 'Exécute un modèle réparti sur plusieurs appareils comme un cluster',
            },
          ],
          note: 'Comparez sur les pages actuelles ; PromptQuorum n’a pas lancé ces outils côte à côte.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'Quelles machines Alzeo prend-il en charge ?',
              a: 'D’après le README, une NVIDIA DGX Spark de 128 Go, une DGX Spark de 64 Go avec les voies qui lui conviennent, ou une autre machine GB10 comme l’ASUS Ascent GX10.',
            },
            {
              q: 'Alzeo est-il gratuit ?',
              a: 'Le logiciel est gratuit et sous licence MIT, d’après le README. L’auteur propose aussi aux organisations installation et support payants ; aucun prix n’est indiqué.',
            },
            {
              q: 'Les agents de la machine exécutent-ils des commandes sans demander ?',
              a: 'La page de l’auteur dit qu’opencode démarre avec des réglages permissifs où chaque outil, shell compris, s’exécute sans demander, et qu’AGENT_AUTO=1 approuve chaque appel. Elle liste des règles d’interdiction ajoutées par le dépôt ; vérifiez-les avant usage.',
            },
            {
              q: 'Quelque chose quitte-t-il la machine ?',
              a: 'Le README dit qu’aucun prompt, image ou vidéo ne la quitte sauf si vous choisissez l’un des modèles hébergés d’opencode dans l’onglet Agent. PromptQuorum n’a pas vérifié le trafic.',
            },
            {
              q: 'La commande d’installation est-elle sûre à lancer ?',
              a: 'Elle télécharge un script et utilise des étapes sudo. L’auteur propose une voie de clonage et d’exécution ; lisez d’abord le script et lancez-le seulement sur une machine que vous pouvez reconstruire.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: 'Alzeo est un moyen gratuit, sous licence MIT, de transformer une DGX Spark ou une autre machine GB10 en serveur d’IA privé avec des API compatibles OpenAI et Anthropic, 24 voies et un cockpit dans le navigateur. Le revers : une cible matérielle étroite, une installation par curl vers bash avec des étapes sudo, des réglages d’agents par défaut qui exécutent des commandes shell sans demander, des licences de modèles variées, des chiffres de vitesse qui viennent tous de l’auteur, un rythme de versions très rapide et un auteur individuel sans pays indiqué. Il convient aux propriétaires de DGX Spark qui lisent le script d’installation, durcissent les droits des agents et vérifient la liste des licences ; les propriétaires d’autres matériels devraient regarder les alternatives.',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Site Alzeo](https://alzeo.ai/fr/) — présentation et page pour les organisations, lues le 25 décembre 2026',
            '[GitHub : hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README, licence et commits, lus le 25 décembre 2026',
            '[Agents et réseau](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — ce qui s’exécute sans demander, lu le 25 décembre 2026',
            '[Version v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — publiée le 25 décembre 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'À lire aussi',
          items: [
            '[Lemonade](/fr/power-local-llm/lemonade-review) — serveur local de modèles avec API compatible OpenAI.',
            '[Exo](/fr/power-local-llm/exo-review) — exécute un modèle réparti sur plusieurs appareils comme un cluster.',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo レビュー: DGX Spark向けプライベートAIサーバー',
      seoTitle: 'Alzeo レビュー: DGX Spark向けプライベートAIサーバー',
      intro: 'Alzeoは、NVIDIA DGX SparkなどGB10搭載マシンを、OpenAIおよびAnthropic互換のAPIとブラウザのコックピットを備えたプライベートAIサーバーとして構成する、無料のMITライセンスのインストーラーです。このレビューは、2026年12月25日に確認した[公式サイト](https://alzeo.ai)、[GitHubリポジトリ](https://github.com/hasso5703/alzeo)、[ドキュメント](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md)、[リリースノート](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2)に基づいています。PromptQuorumはAlzeoをインストールもテストもしておらず、記載の速度はすべて開発者自身の数値です。',
      metaDescription: 'Alzeoレビュー: DGX SparkやGB10をOpenAI API対応のプライベートAIサーバーにする無料のオープンソースインストーラー。エージェントの実行権限を確認しましょう。',
      twitterDescription: 'Alzeoレビュー: NVIDIA DGX SparkとGB10向けのMITライセンスのワンコマンドインストーラー。必要なハードウェア、エージェントの初期権限、未検証の点。',
      audience: 'NVIDIA DGX Sparkなどのマシンを使っていて、Alzeoが何をインストールし、何が必要で、最初にどのエージェント・ネットワーク設定を確認すべきか知りたい読者向けです。',
      readTime: '6分で読める',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'Alzeo レビュー',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeoは、NVIDIA DGX SparkなどGB10搭載マシンを、OpenAI・Anthropic互換API、24のモデルレーン、ブラウザのコックピットを備えたプライベートAIサーバーにする無料のオープンソースインストーラーです。** **開発者自身のドキュメントによれば、本体上のエージェントは初期状態でシェルコマンドを確認なしに実行するため、まず権限設定を確認してください。**',
      quickAnswerTop: {
        ja: {
          question: 'Alzeoは一般的なPCやMacで動きますか?',
          answer: 'いいえ。READMEは、128 GBの統合メモリを持つDGX Spark、64 GBのDGX Spark、または標準のDGX OSを搭載した他のGB10マシン向けと説明しています。PromptQuorumはどのマシンでもテストしていません。',
          bullets: [
            'コマンドは1つで、`curl -fsSL https://get.alzeo.ai | bash`を実行するか、リポジトリをクローンして`./install.sh`を実行します。',
            'READMEによれば、新しい128 GBマシンでの初期セットアップは約64 GBのモデルをダウンロードします。',
            '開発者は、Agentタブでホスト型モデルを選ばない限り、プロンプト・画像・動画は本体から出ないと述べています。',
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
          label: 'Alzeoをインストールする前に',
          anchor: 'before-you-install',
        },
        {
          label: 'Alzeoとは?',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeoは、NVIDIA DGX Spark上にモデル、エンジン、API、Web管理画面まで含むローカルAIサーバー一式を構築するインストーラーです。',
            },
            {
              type: 'plain-terms',
              text: '本体で1つのコマンドを実行すると、複数のモデルをインストールして検証し、ブラウザから切り替えられるようになります。',
            },
          ],
          items: [
            'リリース: v1.73.2は2026年12月25日に公開され、確認した最新のコミットも同日のため、更新停止の警告は表示しません。',
            'ライセンス: Alzeo本体はMITで、インストールされるモデルには個別のライセンスがあり、開発者が一覧にしています。',
            'ハードウェア: DGX OSを搭載したDGX SparkなどのGB10マシン。64 GBのマシンには収まるレーンが入ります。',
            'エージェント: opencode、Claude Codeなどのクライアントが利用でき、開発者のページに確認なしで実行されるものが挙げられています。',
            '開発者: 有料の導入支援とサポートも提供する個人で、国の記載がないため所在国の旗は表示しません。',
          ],
          callouts: [
            {
              type: 'note',
              text: '2026年12月25日に確認した公式サイト、リポジトリ、ドキュメント、リリースノートに基づいています。PromptQuorumはAlzeoをインストールもテストもしていないため、開発者の速度と品質の数値は検証していません。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Alzeoをインストールする前に',
          content: '**実行前に決めておく5点は、ハードウェア、インストールコマンド、エージェントの権限、ディスク容量、モデルのライセンスです。**',
          items: [
            'ハードウェア: [README](https://github.com/hasso5703/alzeo#readme)によれば、AlzeoはDocker CEとNVIDIA Container Toolkitを備えた標準のDGX OS上のNVIDIA DGX SparkなどのGB10マシン向けです。一般的なPCやMac向けではありません。',
            'インストールコマンド: ワンライナーはGitHubへリダイレクトされるget.alzeo.aiからスクリプトをダウンロードし、インストーラーは`sudo`の手順を使います。開発者はクローンして実行する方法も案内しています。実行前にスクリプトを読んでください。',
            'エージェント: [エージェントとネットワークのページ](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md)によれば、opencodeはシェルを含むすべてのツールが確認なしで動く緩い初期設定で起動し、AGENT_AUTO=1ではご自身の拒否ルールが効きません。エージェントにシェルを渡す前に権限を設定してください。',
            'ディスク: 新しい128 GBマシンでのQwen4 35B-A3Bの初期セットアップは約64 GBをダウンロードし、READMEはすべての重みで約2,061 GBとしています。先に[インストールのページ](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk)を確認してください。',
            'ライセンス: AlzeoはMITですが、モデルには個別のライセンスがあり、条件つきのものや、開発者の[ライセンス一覧](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md)で「未検証」とされるものがあります。任意のレーンには拒否を減らしたバリアントが含まれ、開発者はこれを初期設定にはしないとしています。',
            '代替: [Lemonade](/ja/power-local-llm/lemonade-review)と[Exo](/ja/power-local-llm/exo-review)は別のハードウェアを対象とします。',
          ],
          note: '各項目はプロジェクト自身の説明であり、動作中のコピーでは確認していません。',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'Alzeoとは?',
          content: [
            '**Alzeoは、NVIDIA DGX SparkなどGB10搭載マシン上に、プライベートAIサーバーをインストールし、バージョンを固定し、検証します。** 開発者は、テキスト、視覚、画像、音声付き動画、音声、OCR、埋め込みの24のレーンを挙げ、SGLang、vLLM、llama.cpp、独自エンジンで提供し、レーンはGPUを交代で使うとしています。ソフトウェアは2026年11月1日までdgx-spark-qwen38という名前でした。',
            'テキストのレーンは、opencode、Claude Code、LiteLLMなどのエージェントクライアント向けに作られたプロキシを介して、OpenAI・Anthropic互換のAPIの背後にあります。ブラウザのコックピットはポート30090で、1回限りのサインインコードで開き、メモリ使用量の表示、レーンの読み込み、エージェント・画像・動画・音声・ドキュメントのビューを提供します。開発者は、各リリースを基準マシン上で実際のクライアントを使って検証していると述べています。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          content: [
            '**DGX Spark本体またはSSHでインストールコマンドを実行し、ブラウザでコックピットを開きます。**',
          ],
          columns: [
            '項目',
            '内容',
          ],
          rows: [
            {
              '項目': 'インストール',
              '内容': '`curl -fsSL https://get.alzeo.ai | bash`、またはリポジトリをクローンして`./install.sh`を実行。rootではなく自分のユーザーで実行します',
            },
            {
              '項目': '要件',
              '内容': '標準のDGX OSを搭載したDGX Sparkまたは他のGB10マシン、Docker CE、NVIDIA Container Toolkit',
            },
            {
              '項目': '価格',
              '内容': 'READMEによればソフトウェアは無料。開発者は有料の導入支援とサポートも提供しますが、価格は記載されていません',
            },
            {
              '項目': '公式サイト',
              '内容': '[alzeo.ai](https://alzeo.ai)',
            },
            {
              '項目': 'ソースコード',
              '内容': '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo)、MIT',
            },
          ],
          note: '確認した最新リリースは2026年12月25日公開のv1.73.2です。サイトにプライバシーポリシーのページは見つかりませんでした。',
        },
        features: {
          id: 'key-features',
          title: '機能とローカルモデル',
          content: [
            '以下の一覧はREADMEとサイトに基づくもので、いずれもテストしておらず、速度はすべて開発者の数値です。',
          ],
          items: [
            '**レーン。** 固定された24のモデルレーン。例: Qwen、Nemotron、Mistral、Liquid AI、Muse Glimmerのテキストモデル、Qwen-ImageとMiniMaxの画像・動画、音声、OCR、埋め込み。',
            '**API。** すべてのテキストレーンに対し、keepaliveプロキシ経由でOpenAI・Anthropic互換のエンドポイントを提供。',
            '**コックピット。** メモリ、レーン、Agentビュー、画像・動画・音声・ドキュメントのビューを備えたブラウザの管理画面。',
            '**速度の主張。** READMEには、128 GBのSparkで、Mistral 5 Nanoが1ストリームで60.68トークン毎秒、Qwen4 35B-A3Bが118と、開発者が測定した数値が例として載っています。',
            '**2台構成。** 2台を1つのアドレスの背後で応答させられます。2台にまたがる1モデルは計画中と記載されています。',
            '**更新。** 開発者は非常に頻繁にリリースを公開し、コックピットはGitHubで新しいリリースを確認します。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            'エンジンを手で組み立てる代わりに、完成したローカルサーバーを求めるDGX SparkなどのGB10マシンの所有者。',
            'opencodeやClaude Codeに自分の机上のモデルを使わせたい開発者。',
            'ライセンス一覧を読み、使用前にエージェントの権限を設定するチーム。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            'すべての速度と品質の数値。PromptQuorumはテストしておらず、数値は開発者のものです。',
            'プロンプト・画像・動画が本体から出ないという主張。PromptQuorumはネットワーク通信を確認していません。',
            '各モデルのライセンスが用途に合うかどうか。開発者は1つを未検証としています。',
            '開発者の有料サービス。確認したページには価格も条件もありませんでした。',
            'プロジェクトの運営者。会社名、住所、国の記載はなく、プライバシーポリシーも見つかりませんでした。',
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
              'アプリ': '[Lemonade](/ja/power-local-llm/lemonade-review)',
              '対応環境': 'Windows、Linux、Mac',
              '価格 / ライセンス': '無料、Apache 2.0',
              '主な違い': 'OpenAI互換APIを備えたローカルモデルサーバー',
            },
            {
              'アプリ': '[Exo](/ja/power-local-llm/exo-review)',
              '対応環境': 'Mac、Linux',
              '価格 / ライセンス': '無料、Apache 2.0',
              '主な違い': '複数のデバイスにまたがって1つのモデルをクラスターとして動かす',
            },
          ],
          note: '最新情報は各プロジェクトで確認してください。並べて実行した比較はしていません。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'Alzeoはどのマシンに対応していますか?',
              a: 'READMEによれば、128 GBのNVIDIA DGX Spark、収まるレーンが入る64 GBのDGX Spark、またはASUS Ascent GX10などの他のGB10マシンです。',
            },
            {
              q: 'Alzeoは無料ですか?',
              a: 'READMEによれば、ソフトウェアは無料でMITライセンスです。開発者は組織向けの有料の導入支援とサポートも提供しますが、価格は記載されていません。',
            },
            {
              q: '本体上のエージェントは確認なしでコマンドを実行しますか?',
              a: '開発者のページによれば、opencodeはシェルを含むすべてのツールが確認なしで動く緩い初期設定で起動し、AGENT_AUTO=1はすべての呼び出しを承認します。リポジトリが追加する拒否ルールも挙げられているので、使用前に確認してください。',
            },
            {
              q: '何か本体の外に出ますか?',
              a: 'READMEによれば、Agentタブでopencodeのホスト型モデルを選ばない限り、プロンプト・画像・動画は外に出ません。PromptQuorumは通信を確認していません。',
            },
            {
              q: 'インストールコマンドは安全に実行できますか?',
              a: 'スクリプトをダウンロードしてsudoの手順を使います。開発者はクローンして実行する方法も案内しています。まずスクリプトを読み、作り直せるマシンでのみ実行してください。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content: 'Alzeoは、DGX SparkなどGB10搭載マシンを、OpenAI・Anthropic互換API、24のレーン、ブラウザのコックピットを備えたプライベートAIサーバーにする、無料のMITライセンスの方法です。注意点は、狭いハードウェア対象、sudoの手順を含むcurlからbashへのインストール、シェルコマンドを確認なしで実行するエージェントの初期設定、混在するモデルのライセンス、すべて開発者自身の速度の数値、非常に速いリリースペース、国の記載がない個人の開発者です。インストールスクリプトを読み、エージェントの権限を厳しくし、ライセンス一覧を確認するDGX Sparkの所有者向けで、他のハードウェアの方は代替を検討してください。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[Alzeoサイト](https://alzeo.ai) — 概要と組織向けページ(2026年12月25日確認)',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README、ライセンス、コミット(2026年12月25日確認)',
            '[エージェントとネットワーク](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — 確認なしで実行されるもの(2026年12月25日確認)',
            '[リリースv1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — 2026年12月25日公開',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Lemonade](/ja/power-local-llm/lemonade-review) — OpenAI互換APIを備えたローカルモデルサーバー。',
            '[Exo](/ja/power-local-llm/exo-review) — 複数のデバイスにまたがって1つのモデルをクラスターとして動かすツール。',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo Review: servidor de IA privado para DGX Spark',
      seoTitle: 'Alzeo Review: servidor de IA privado para DGX Spark',
      intro: 'O Alzeo é um instalador gratuito com licença MIT que configura uma NVIDIA DGX Spark, ou outra máquina GB10, como servidor de IA privado com APIs compatíveis com OpenAI e Anthropic e um painel no navegador. Esta análise se baseia no [site oficial](https://alzeo.ai), no [repositório do GitHub](https://github.com/hasso5703/alzeo), na [documentação](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) e nas [notas de versão](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Alzeo, e todas as velocidades citadas são do próprio autor.',
      metaDescription: 'Análise do Alzeo: instalador gratuito de código aberto que transforma uma DGX Spark ou GB10 em servidor de IA privado com API OpenAI. Veja as permissões.',
      twitterDescription: 'Análise do Alzeo: instalador MIT de um comando para NVIDIA DGX Spark e GB10. Hardware, permissões padrão dos agentes e o que não foi verificado.',
      audience: 'Donos de uma NVIDIA DGX Spark ou de outra máquina GB10 que querem saber o que o Alzeo instala, o que exige e quais ajustes de agentes e rede conferir primeiro.',
      readTime: '6 min de leitura',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'análise do Alzeo',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**O Alzeo é um instalador gratuito de código aberto que transforma uma NVIDIA DGX Spark ou outra máquina GB10 em servidor de IA privado, com APIs compatíveis com OpenAI e Anthropic, 24 faixas de modelos e um painel no navegador.** **Segundo a própria documentação, os agentes da máquina executam comandos de shell sem perguntar por padrão; confira as permissões primeiro.**',
      quickAnswerTop: {
        pt: {
          question: 'O Alzeo roda em um PC ou Mac comum?',
          answer: 'Não. O README o descreve para uma DGX Spark com 128 GB de memória unificada, uma DGX Spark de 64 GB ou outra máquina GB10 com DGX OS padrão. A PromptQuorum não o testou em nenhuma máquina.',
          bullets: [
            'Um comando, `curl -fsSL https://get.alzeo.ai | bash`, ou clonar o repositório e rodar `./install.sh`.',
            'A instalação padrão em uma máquina nova de 128 GB baixa cerca de 64 GB de modelos, segundo o README.',
            'O autor diz que nenhum prompt, imagem ou vídeo sai da máquina, a menos que você escolha um modelo hospedado na aba Agent.',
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
          label: 'Antes de instalar o Alzeo',
          anchor: 'before-you-install',
        },
        {
          label: 'O que é o Alzeo?',
          anchor: 'what-is-alzeo',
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
              text: 'O Alzeo é um instalador que monta em uma NVIDIA DGX Spark um servidor de IA local completo: modelos, motores, APIs e um painel web.',
            },
            {
              type: 'plain-terms',
              text: 'Você roda um comando na máquina, que instala e verifica um conjunto de modelos entre os quais você alterna pelo navegador.',
            },
          ],
          items: [
            'Versão: a v1.73.2 foi publicada em 25 de dezembro de 2026 e o último commit lido é do mesmo dia, então o aviso de projeto parado não se aplica.',
            'Licença: MIT para o Alzeo; os modelos instalados têm licenças próprias, que o autor lista.',
            'Hardware: uma DGX Spark ou outra máquina GB10 com DGX OS; uma máquina de 64 GB recebe as faixas que cabem nela.',
            'Agentes: opencode, Claude Code e outros clientes podem usar a máquina; a página do autor lista o que roda sem perguntar.',
            'Autor: uma pessoa que também oferece instalação e suporte pagos; nenhum país é indicado, por isso nenhuma bandeira de sede é exibida.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Com base no site oficial, no repositório, na documentação e nas notas de versão, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Alzeo, então os números de velocidade e qualidade do autor não são verificados aqui.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Antes de instalar o Alzeo',
          content: '**Cinco pontos para resolver antes de rodar: o hardware, o comando de instalação, as permissões dos agentes, o espaço em disco e as licenças dos modelos.**',
          items: [
            'Hardware: o Alzeo é para uma NVIDIA DGX Spark ou outra máquina GB10 com DGX OS padrão, Docker CE e o NVIDIA Container Toolkit, segundo o [README](https://github.com/hasso5703/alzeo#readme). Não é para PCs ou Macs comuns.',
            'Comando de instalação: a linha única baixa um script de get.alzeo.ai, que redireciona ao GitHub, e o instalador usa etapas com `sudo`. O autor oferece uma alternativa de clonar e rodar; leia o script antes de executá-lo.',
            'Agentes: a [página de agentes e rede](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) diz que o opencode inicia com padrões permissivos em que toda ferramenta, inclusive o shell, roda sem perguntar, e que com AGENT_AUTO=1 suas próprias regras de bloqueio não valem. Defina as permissões antes de dar um shell a um agente.',
            'Disco: a instalação padrão com Qwen4 35B-A3B em uma máquina nova de 128 GB baixa cerca de 64 GB, e o README indica cerca de 2.061 GB para todos os pesos; veja antes a [página de instalação](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk).',
            'Licenças: o Alzeo é MIT, mas os modelos têm licenças próprias, algumas com condições e uma marcada como «não verificada» na [lista de licenças](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md) do autor; faixas opcionais incluem variantes com menos recusas, que segundo o autor nunca são o padrão.',
            'Alternativas: [Lemonade](/pt/power-local-llm/lemonade-review) e [Exo](/pt/power-local-llm/exo-review) cobrem outro hardware.',
          ],
          note: 'Cada ponto é uma afirmação do próprio projeto; nenhum foi verificado em uma cópia em execução.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'O que é o Alzeo?',
          content: [
            '**O Alzeo instala, fixa e verifica um servidor de IA privado em uma NVIDIA DGX Spark ou outra máquina GB10.** O autor lista 24 faixas de texto, visão, imagem, vídeo com som, fala, OCR e embeddings, servidas por SGLang, vLLM, llama.cpp e um motor próprio, com as faixas se revezando na GPU. O software se chamou dgx-spark-qwen38 até 1º de novembro de 2026.',
            'As faixas de texto ficam atrás de APIs compatíveis com OpenAI e Anthropic por meio de um proxy feito para clientes de agentes como opencode, Claude Code e LiteLLM. Um painel no navegador, acessado na porta 30090 com um código de acesso de uso único, mostra o uso de memória, carrega faixas e oferece telas para agentes, imagens, vídeo, fala e documentos. O autor diz que cada versão é provada com clientes reais em uma máquina de referência.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          content: [
            '**Rode o comando de instalação na própria DGX Spark ou por SSH e depois abra o painel no navegador.**',
          ],
          columns: [
            'Opção',
            'Detalhes',
          ],
          rows: [
            {
              'Opção': 'Instalação',
              Detalhes: '`curl -fsSL https://get.alzeo.ai | bash`, ou clonar o repositório e rodar `./install.sh`; com seu usuário, não como root',
            },
            {
              'Opção': 'Requisitos',
              Detalhes: 'DGX Spark ou outra máquina GB10 com DGX OS padrão, Docker CE e NVIDIA Container Toolkit',
            },
            {
              'Opção': 'Preço',
              Detalhes: 'Software gratuito, segundo o README; o autor também oferece instalação e suporte pagos, sem preços indicados',
            },
            {
              'Opção': 'Site',
              Detalhes: '[alzeo.ai](https://alzeo.ai)',
            },
            {
              'Opção': 'Código-fonte',
              Detalhes: '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo), MIT',
            },
          ],
          note: 'A última versão lida foi a v1.73.2, publicada em 25 de dezembro de 2026. Nenhuma página de política de privacidade foi encontrada no site.',
        },
        features: {
          id: 'key-features',
          title: 'Recursos e modelos locais',
          content: [
            'A lista vem do README e do site; nada disso foi testado e toda velocidade é do autor.',
          ],
          items: [
            '**Faixas.** 24 faixas de modelos fixadas, por exemplo modelos de texto de Qwen, Nemotron, Mistral, Liquid AI e Muse Glimmer, Qwen-Image e MiniMax para imagem e vídeo, fala, OCR e embeddings.',
            '**APIs.** Endpoints compatíveis com OpenAI e Anthropic para cada faixa de texto, por meio de um proxy keepalive.',
            '**Painel.** Um painel no navegador para memória, faixas, uma tela de agente e telas de imagem, vídeo, fala e documentos.',
            '**Números de velocidade.** O README informa, por exemplo, 60,68 tokens por segundo em um fluxo para o Mistral 5 Nano e 118 para o Qwen4 35B-A3B em uma Spark de 128 GB, medidos pelo autor.',
            '**Duas máquinas.** Duas máquinas podem responder atrás de um endereço; um modelo dividido entre duas máquinas aparece como planejado.',
            '**Atualizações.** O autor publica versões com muita frequência e o painel consulta o GitHub por novas.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é',
          items: [
            'Donos de uma DGX Spark ou outra máquina GB10 que querem um servidor local pronto em vez de montar motores à mão.',
            'Desenvolvedores que querem que o opencode ou o Claude Code usem um modelo na própria mesa.',
            'Equipes que leem a lista de licenças e definem as permissões dos agentes antes de usar.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            'Cada número de velocidade e qualidade; a PromptQuorum não testou nada e os números são do autor.',
            'A afirmação de que nenhum prompt, imagem ou vídeo sai da máquina; a PromptQuorum não verificou o tráfego de rede.',
            'Se cada licença de modelo serve ao seu uso; o autor marca uma como não verificada.',
            'Os serviços pagos do autor: preços e condições não constavam nas páginas lidas.',
            'Quem mantém o projeto: não há empresa, endereço nem país indicados, e nenhuma política de privacidade foi encontrada.',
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
              App: '[Lemonade](/pt/power-local-llm/lemonade-review)',
              Plataformas: 'Windows, Linux, Mac',
              'Preço / licença': 'Gratuito; Apache 2.0',
              'Principal diferença': 'Servidor local de modelos com uma API compatível com OpenAI',
            },
            {
              App: '[Exo](/pt/power-local-llm/exo-review)',
              Plataformas: 'Mac, Linux',
              'Preço / licença': 'Gratuito; Apache 2.0',
              'Principal diferença': 'Roda um modelo dividido entre vários dispositivos como um cluster',
            },
          ],
          note: 'Compare nas páginas atuais de cada projeto; a PromptQuorum não os executou lado a lado.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Quais máquinas o Alzeo suporta?',
              a: 'Segundo o README, uma NVIDIA DGX Spark de 128 GB, uma DGX Spark de 64 GB com as faixas que cabem nela ou outra máquina GB10 como a ASUS Ascent GX10.',
            },
            {
              q: 'O Alzeo é gratuito?',
              a: 'O software é gratuito e com licença MIT, segundo o README. O autor também oferece a organizações instalação e suporte pagos; preços não são indicados.',
            },
            {
              q: 'Os agentes da máquina rodam comandos sem perguntar?',
              a: 'A página do autor diz que o opencode inicia com padrões permissivos em que toda ferramenta, inclusive o shell, roda sem perguntar, e que AGENT_AUTO=1 aprova cada chamada. Ela lista regras de bloqueio que o repositório acrescenta; confira-as antes de usar.',
            },
            {
              q: 'Algo sai da máquina?',
              a: 'O README diz que nenhum prompt, imagem ou vídeo sai, a menos que você escolha um dos modelos hospedados do opencode na aba Agent. A PromptQuorum não verificou o tráfego.',
            },
            {
              q: 'O comando de instalação é seguro de rodar?',
              a: 'Ele baixa um script e usa etapas com sudo. O autor oferece um caminho de clonar e rodar; leia o script primeiro e execute-o só em uma máquina que você possa reconstruir.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: 'O Alzeo é um jeito gratuito, com licença MIT, de transformar uma DGX Spark ou outra máquina GB10 em servidor de IA privado com APIs compatíveis com OpenAI e Anthropic, 24 faixas e um painel no navegador. O problema é o alvo de hardware estreito, uma instalação com curl para bash e etapas com sudo, padrões de agentes que executam comandos de shell sem perguntar, licenças de modelos variadas, números de velocidade que são todos do autor, um ritmo de versões muito rápido e um autor individual sem país indicado. Serve a donos de DGX Spark que leiam o script de instalação, reforcem as permissões dos agentes e confiram a lista de licenças; donos de outro hardware devem olhar as alternativas.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Site do Alzeo](https://alzeo.ai) — visão geral e página para organizações, lidas em 25 de dezembro de 2026',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README, licença e commits, lidos em 25 de dezembro de 2026',
            '[Agentes e rede](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — o que roda sem perguntar, lido em 25 de dezembro de 2026',
            '[Versão v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — publicada em 25 de dezembro de 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[Lemonade](/pt/power-local-llm/lemonade-review) — servidor local de modelos com API compatível com OpenAI.',
            '[Exo](/pt/power-local-llm/exo-review) — roda um modelo dividido entre vários dispositivos como um cluster.',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'مراجعة Alzeo: خادم ذكاء اصطناعي خاص لـ NVIDIA DGX Spark',
      seoTitle: 'مراجعة Alzeo: خادم ذكاء اصطناعي خاص لـ NVIDIA DGX Spark',
      intro: 'Alzeo مثبّت مجاني بترخيص MIT يهيّئ جهاز NVIDIA DGX Spark أو جهاز GB10 آخر خادمَ ذكاء اصطناعي خاصًا بواجهات برمجية متوافقة مع OpenAI وAnthropic ولوحة تحكم في المتصفح. تستند هذه المراجعة إلى [الموقع الرسمي](https://alzeo.ai) و[مستودع GitHub](https://github.com/hasso5703/alzeo) و[الوثائق](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) و[ملاحظات الإصدار](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) التي قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره، وكل السرعات المذكورة من المطوّر نفسه.',
      metaDescription: 'مراجعة Alzeo: مثبّت مجاني مفتوح المصدر يحوّل DGX Spark أو GB10 إلى خادم ذكاء اصطناعي خاص بواجهة OpenAI. تحقق مما يُسمح للوكلاء بتنفيذه.',
      twitterDescription: 'مراجعة Alzeo: مثبّت MIT بأمر واحد لأجهزة NVIDIA DGX Spark وGB10. متطلبات العتاد وأذونات الوكلاء الافتراضية وما لم يُتحقق منه.',
      audience: 'أصحاب NVIDIA DGX Spark أو جهاز GB10 آخر الذين يريدون معرفة ما يثبّته Alzeo وما يتطلبه وأي إعدادات للوكلاء والشبكة ينبغي فحصها أولًا.',
      readTime: '6 دقائق للقراءة',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة Alzeo',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo مثبّت مجاني مفتوح المصدر يحوّل NVIDIA DGX Spark أو جهاز GB10 آخر إلى خادم ذكاء اصطناعي خاص بواجهات متوافقة مع OpenAI وAnthropic و24 مسارًا للنماذج ولوحة تحكم في المتصفح.** **بحسب وثائقه الخاصة، ينفّذ الوكلاء على الجهاز أوامر shell دون سؤال افتراضيًا، لذا افحص الأذونات أولًا.**',
      quickAnswerTop: {
        ar: {
          question: 'هل يعمل Alzeo على حاسوب أو Mac عادي؟',
          answer: 'لا. يصفه README لجهاز DGX Spark بذاكرة موحّدة 128 جيجابايت أو DGX Spark بذاكرة 64 جيجابايت أو جهاز GB10 آخر بنظام DGX OS القياسي. لم تختبره PromptQuorum على أي جهاز.',
          bullets: [
            'أمر واحد هو `curl -fsSL https://get.alzeo.ai | bash`، أو استنسخ المستودع ثم شغّل `./install.sh`.',
            'يحمّل الإعداد الافتراضي على جهاز جديد بسعة 128 جيجابايت نحو 64 جيجابايت من النماذج بحسب README.',
            'يقول المطوّر إنه لا يغادر الجهاز أي موجّه أو صورة أو فيديو ما لم تختر نموذجًا مستضافًا في تبويب Agent.',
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
          label: 'قبل تثبيت Alzeo',
          anchor: 'before-you-install',
        },
        {
          label: 'ما هو Alzeo؟',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo مثبّت يقيم على NVIDIA DGX Spark خادم ذكاء اصطناعي محليًا كاملًا: نماذج ومحركات وواجهات برمجية ولوحة ويب.',
            },
            {
              type: 'plain-terms',
              text: 'تشغّل أمرًا واحدًا على الجهاز فيثبّت مجموعة نماذج ويتحقق منها وتنتقل بينها من المتصفح.',
            },
          ],
          items: [
            'الإصدار: نُشر v1.73.2 في 25 ديسمبر 2026 وآخر التزام قُرئ في اليوم نفسه، فلا ينطبق تحذير المشروع المتوقف.',
            'الترخيص: MIT لـ Alzeo نفسه؛ وللنماذج المثبّتة تراخيصها الخاصة التي يسردها المطوّر.',
            'العتاد: DGX Spark أو جهاز GB10 آخر بنظام DGX OS؛ ويحصل جهاز 64 جيجابايت على المسارات التي تناسبه.',
            'الوكلاء: يمكن لـ opencode وClaude Code وغيرهما استخدام الجهاز؛ وتسرد صفحة المطوّر ما يعمل دون سؤال.',
            'المطوّر: فرد يقدّم أيضًا تثبيتًا ودعمًا مدفوعين؛ لم يُذكر بلد، لذا لا يُعرض علم للمقر.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'استنادًا إلى الموقع الرسمي والمستودع والوثائق وملاحظات الإصدار التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Alzeo ولم تختبره، لذا لم يُتحقق هنا من أرقام السرعة والجودة التي يذكرها المطوّر.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'قبل تثبيت Alzeo',
          content: '**خمسة أمور تحسمها قبل التشغيل: العتاد، وأمر التثبيت، وأذونات الوكلاء، ومساحة القرص، وتراخيص النماذج.**',
          items: [
            'العتاد: Alzeo مخصص لـ NVIDIA DGX Spark أو جهاز GB10 آخر بنظام DGX OS القياسي مع Docker CE وNVIDIA Container Toolkit بحسب [README](https://github.com/hasso5703/alzeo#readme). وليس لأجهزة الحاسوب أو Mac العادية.',
            'أمر التثبيت: ينزّل الأمر المختصر سكربتًا من get.alzeo.ai الذي يعيد التوجيه إلى GitHub، ويستخدم المثبّت خطوات `sudo`. ويوفّر المطوّر بديلًا بالاستنساخ والتشغيل؛ اقرأ السكربت قبل تشغيله.',
            'الوكلاء: تقول [صفحة الوكلاء والشبكة](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) إن opencode يبدأ بإعدادات متساهلة تعمل فيها كل أداة، بما فيها shell، دون سؤال، وإن قواعد المنع الخاصة بك لا تسري مع AGENT_AUTO=1. اضبط الأذونات قبل أن تمنح وكيلًا shell.',
            'القرص: يحمّل الإعداد الافتراضي Qwen4 35B-A3B على جهاز جديد بسعة 128 جيجابايت نحو 64 جيجابايت، ويذكر README نحو 2,061 جيجابايت لكل الأوزان؛ راجع [صفحة التثبيت](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk) أولًا.',
            'التراخيص: Alzeo بترخيص MIT لكن للنماذج تراخيصها الخاصة، بعضها بشروط وأحدها موسوم «غير متحقق منه» في [قائمة التراخيص](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md) لدى المطوّر؛ وتشمل المسارات الاختيارية نسخًا تقلّل الرفض، يقول المطوّر إنها ليست افتراضية أبدًا.',
            'البدائل: يغطي [Lemonade](/ar/power-local-llm/lemonade-review) و[Exo](/ar/power-local-llm/exo-review) عتادًا آخر.',
          ],
          note: 'كل نقطة هي إفادة من المشروع نفسه؛ ولم يُتحقق من أي منها على نسخة قيد التشغيل.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'ما هو Alzeo؟',
          content: [
            '**يثبّت Alzeo خادم ذكاء اصطناعي خاصًا على NVIDIA DGX Spark أو جهاز GB10 آخر ويثبّت إصداراته ويتحقق منه.** يسرد المطوّر 24 مسارًا للنصوص والرؤية والصور والفيديو بالصوت والكلام وOCR والتضمينات، تخدمها SGLang وvLLM وllama.cpp ومحرك خاص، وتتناوب المسارات على معالج الرسوميات. وكان اسم البرنامج dgx-spark-qwen38 حتى 1 نوفمبر 2026.',
            'تقع مسارات النصوص خلف واجهات متوافقة مع OpenAI وAnthropic عبر وسيط مصمم لعملاء الوكلاء مثل opencode وClaude Code وLiteLLM. وتعرض لوحة التحكم في المتصفح، على المنفذ 30090 برمز دخول لمرة واحدة، استهلاك الذاكرة وتحمّل المسارات وتقدّم عروضًا للوكلاء والصور والفيديو والكلام والمستندات. ويقول المطوّر إن كل إصدار يُختبر بعملاء حقيقيين على جهاز مرجعي.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'طريقة الحصول عليه',
          content: [
            '**شغّل أمر التثبيت على DGX Spark نفسه أو عبر SSH ثم افتح لوحة التحكم في المتصفح.**',
          ],
          columns: [
            'الخيار',
            'التفاصيل',
          ],
          rows: [
            {
              'الخيار': 'التثبيت',
              'التفاصيل': '`curl -fsSL https://get.alzeo.ai | bash` أو استنسخ المستودع وشغّل `./install.sh`؛ بحسابك لا بصفة root',
            },
            {
              'الخيار': 'المتطلبات',
              'التفاصيل': 'DGX Spark أو جهاز GB10 آخر بنظام DGX OS القياسي مع Docker CE وNVIDIA Container Toolkit',
            },
            {
              'الخيار': 'السعر',
              'التفاصيل': 'البرنامج مجاني بحسب README؛ ويقدّم المطوّر أيضًا تثبيتًا ودعمًا مدفوعين دون ذكر أسعار',
            },
            {
              'الخيار': 'الموقع',
              'التفاصيل': '[alzeo.ai](https://alzeo.ai)',
            },
            {
              'الخيار': 'الشيفرة المصدرية',
              'التفاصيل': '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo)، MIT',
            },
          ],
          note: 'آخر إصدار قُرئ هو v1.73.2 المنشور في 25 ديسمبر 2026. لم تُعثر في الموقع على صفحة سياسة خصوصية.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات والنماذج المحلية',
          content: [
            'القائمة من README والموقع؛ ولم يُختبر شيء منها وكل السرعات من المطوّر.',
          ],
          items: [
            '**المسارات.** 24 مسارًا مثبّتًا للنماذج، مثل نماذج نصية من Qwen وNemotron وMistral وLiquid AI وMuse Glimmer، وQwen-Image وMiniMax للصور والفيديو، والكلام وOCR والتضمينات.',
            '**الواجهات البرمجية.** نقاط وصول متوافقة مع OpenAI وAnthropic لكل مسار نصي عبر وسيط keepalive.',
            '**لوحة التحكم.** لوحة في المتصفح للذاكرة والمسارات وعرض الوكيل وعروض الصور والفيديو والكلام والمستندات.',
            '**ادعاءات السرعة.** يذكر README مثلًا 60.68 رمزًا في الثانية بمسار واحد لـ Mistral 5 Nano و118 لـ Qwen4 35B-A3B على Spark بسعة 128 جيجابايت، قاسها المطوّر.',
            '**جهازان.** يمكن لجهازين الرد خلف عنوان واحد؛ ونموذج واحد موزّع على جهازين مدرج ضمن المخطط.',
            '**التحديثات.** ينشر المطوّر إصدارات بوتيرة عالية جدًا وتتحقق لوحة التحكم من GitHub بحثًا عن الجديد.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            'أصحاب DGX Spark أو جهاز GB10 آخر الذين يريدون خادمًا محليًا جاهزًا بدل تجميع المحركات يدويًا.',
            'مطوّرون يريدون أن يستخدم opencode أو Claude Code نموذجًا على مكتبهم.',
            'فرق تقرأ قائمة التراخيص وتضبط أذونات الوكلاء قبل الاستخدام.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نتمكن من التحقق منه',
          items: [
            'كل رقم للسرعة والجودة؛ لم تجرِ PromptQuorum اختبارًا والأرقام من المطوّر.',
            'القول إنه لا يغادر الجهاز أي موجّه أو صورة أو فيديو؛ لم تفحص PromptQuorum حركة الشبكة.',
            'هل يناسب كل ترخيص نموذج استخدامك؛ يصف المطوّر أحدها بأنه غير متحقق منه.',
            'خدمات المطوّر المدفوعة: لم تذكر الصفحات المقروءة أسعارًا ولا شروطًا.',
            'من يدير المشروع: لا تُذكر شركة ولا عنوان ولا بلد، ولم تُعثر على سياسة خصوصية.',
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
              'التطبيق': '[Lemonade](/ar/power-local-llm/lemonade-review)',
              'المنصات': 'Windows وLinux وMac',
              'السعر / الترخيص': 'مجاني؛ Apache 2.0',
              'الفرق الأساسي': 'خادم نماذج محلي بواجهة برمجية متوافقة مع OpenAI',
            },
            {
              'التطبيق': '[Exo](/ar/power-local-llm/exo-review)',
              'المنصات': 'Mac وLinux',
              'السعر / الترخيص': 'مجاني؛ Apache 2.0',
              'الفرق الأساسي': 'يشغّل نموذجًا موزعًا على عدة أجهزة كعنقود واحد',
            },
          ],
          note: 'قارن عبر الصفحات الحالية لكل مشروع؛ لم نشغّل هذه الأدوات جنبًا إلى جنب.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'ما الأجهزة التي يدعمها Alzeo؟',
              a: 'بحسب README: NVIDIA DGX Spark بسعة 128 جيجابايت أو DGX Spark بسعة 64 جيجابايت بالمسارات التي تناسبه أو جهاز GB10 آخر مثل ASUS Ascent GX10.',
            },
            {
              q: 'هل Alzeo مجاني؟',
              a: 'البرنامج مجاني وبترخيص MIT بحسب README. ويقدّم المطوّر أيضًا للمؤسسات تثبيتًا ودعمًا مدفوعين؛ ولا تُذكر أسعار.',
            },
            {
              q: 'هل ينفّذ الوكلاء على الجهاز أوامر دون سؤال؟',
              a: 'تقول صفحة المطوّر إن opencode يبدأ بإعدادات متساهلة تعمل فيها كل أداة، بما فيها shell، دون سؤال، وإن AGENT_AUTO=1 يوافق على كل استدعاء. وتسرد قواعد منع يضيفها المستودع؛ راجعها قبل الاستخدام.',
            },
            {
              q: 'هل يغادر شيء الجهاز؟',
              a: 'يقول README إنه لا يغادره موجّه أو صورة أو فيديو ما لم تختر أحد نماذج opencode المستضافة في تبويب Agent. لم تفحص PromptQuorum حركة الشبكة.',
            },
            {
              q: 'هل تشغيل أمر التثبيت آمن؟',
              a: 'ينزّل سكربتًا ويستخدم خطوات sudo. ويوفّر المطوّر مسار الاستنساخ والتشغيل؛ اقرأ السكربت أولًا وشغّله على جهاز يمكنك إعادة بنائه فقط.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الحكم',
          content: 'Alzeo طريقة مجانية بترخيص MIT لتحويل DGX Spark أو جهاز GB10 آخر إلى خادم ذكاء اصطناعي خاص بواجهات متوافقة مع OpenAI وAnthropic و24 مسارًا ولوحة تحكم في المتصفح. العيب هو ضيق هدف العتاد، وتثبيت بـ curl إلى bash بخطوات sudo، وإعدادات افتراضية للوكلاء تنفّذ أوامر shell دون سؤال، وتراخيص نماذج متباينة، وأرقام سرعة كلها من المطوّر نفسه، ووتيرة إصدارات سريعة جدًا، ومطوّر فرد بلا بلد مذكور. يناسب أصحاب DGX Spark الذين يقرؤون سكربت التثبيت ويشدّدون أذونات الوكلاء ويراجعون قائمة التراخيص؛ أما أصحاب عتاد آخر فعليهم النظر في البدائل.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[موقع Alzeo](https://alzeo.ai) — نظرة عامة وصفحة المؤسسات، قُرئت في 25 ديسمبر 2026',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README والترخيص والالتزامات، قُرئت في 25 ديسمبر 2026',
            '[الوكلاء والشبكة](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — ما يعمل دون سؤال، قُرئ في 25 ديسمبر 2026',
            '[الإصدار v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — نُشر في 25 ديسمبر 2026',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[Lemonade](/ar/power-local-llm/lemonade-review) — خادم نماذج محلي بواجهة برمجية متوافقة مع OpenAI.',
            '[Exo](/ar/power-local-llm/exo-review) — يشغّل نموذجًا موزعًا على عدة أجهزة كعنقود واحد.',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo 评测：DGX Spark 私有 AI 服务器',
      seoTitle: 'Alzeo 评测：DGX Spark 私有 AI 服务器',
      intro: 'Alzeo 是一款免费的 MIT 许可安装器，可把 NVIDIA DGX Spark 或其他 GB10 机器配置成带有 OpenAI 和 Anthropic 兼容 API 以及浏览器控制台的私有 AI 服务器。本评测基于 2026 年 12 月 25 日阅读的[官方网站](https://alzeo.ai)、[GitHub 仓库](https://github.com/hasso5703/alzeo)、[文档](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md)和[发布说明](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2)；PromptQuorum 没有安装或测试 Alzeo，文中所有速度均为开发者自己的数据。',
      metaDescription: 'Alzeo 评测：免费开源安装器，把 DGX Spark 或 GB10 变成带 OpenAI API 的私有 AI 服务器。请先查看智能体默认可以执行什么命令。',
      twitterDescription: 'Alzeo 评测：面向 NVIDIA DGX Spark 和 GB10 的 MIT 许可一键安装器。硬件要求、智能体默认权限，以及未经核实之处。',
      audience: '拥有 NVIDIA DGX Spark 或其他 GB10 机器，想了解 Alzeo 会安装什么、需要什么，以及应先检查哪些智能体和网络设置的读者。',
      readTime: '阅读约6分钟',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'Alzeo 评测',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo 是一款免费的开源安装器，可把 NVIDIA DGX Spark 或其他 GB10 机器变成私有 AI 服务器，带有 OpenAI 和 Anthropic 兼容 API、24 条模型通道和浏览器控制台。** **据其自己的文档，机器上的智能体默认无需询问就会执行 shell 命令，因此请先检查权限设置。**',
      quickAnswerTop: {
        zh: {
          question: 'Alzeo 能在普通 PC 或 Mac 上运行吗？',
          answer: '不能。README 把它描述为面向 128 GB 统一内存的 DGX Spark、64 GB 的 DGX Spark，或运行标准 DGX OS 的其他 GB10 机器。PromptQuorum 没有在任何机器上测试。',
          bullets: [
            '一条命令：`curl -fsSL https://get.alzeo.ai | bash`，或克隆仓库后运行 `./install.sh`。',
            '据 README，在全新的 128 GB 机器上默认安装会下载约 64 GB 的模型。',
            '开发者称，除非您在 Agent 标签页中选择托管模型，否则任何提示词、图像或视频都不会离开机器。',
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
          label: '安装 Alzeo 之前',
          anchor: 'before-you-install',
        },
        {
          label: 'Alzeo 是什么？',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo 是一款安装器，在 NVIDIA DGX Spark 上搭建完整的本地 AI 服务器：模型、引擎、API 和网页管理面板。',
            },
            {
              type: 'plain-terms',
              text: '您在机器上运行一条命令，它会安装并验证一组模型，您再在浏览器里切换。',
            },
          ],
          items: [
            '发布：v1.73.2 于 2026 年 12 月 25 日发布，所读最新提交也在同一天，因此不适用停更警告。',
            '许可证：Alzeo 本身为 MIT；所安装的模型各有许可证，开发者列出了清单。',
            '硬件：运行 DGX OS 的 DGX Spark 或其他 GB10 机器；64 GB 机器获得装得下的通道。',
            '智能体：opencode、Claude Code 等客户端可使用该机器；开发者的页面列出了无需询问就会运行的内容。',
            '开发者：个人，同时提供付费安装和支持；未写明国家，因此不显示总部旗帜。',
          ],
          callouts: [
            {
              type: 'note',
              text: '依据 2026 年 12 月 25 日阅读的官方网站、仓库、文档和发布说明。PromptQuorum 没有安装或测试 Alzeo，因此这里没有核实开发者的速度和质量数据。',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: '安装 Alzeo 之前',
          content: '**运行前要先定下五件事：硬件、安装命令、智能体权限、磁盘空间和模型许可证。**',
          items: [
            '硬件：据 [README](https://github.com/hasso5703/alzeo#readme)，Alzeo 面向运行标准 DGX OS、带有 Docker CE 和 NVIDIA Container Toolkit 的 NVIDIA DGX Spark 或其他 GB10 机器，不适用于普通 PC 或 Mac。',
            '安装命令：这条单行命令会从 get.alzeo.ai 下载脚本（它重定向到 GitHub），安装器会使用 `sudo` 步骤。开发者提供克隆后运行的替代方式；运行前请先阅读脚本。',
            '智能体：[智能体与网络页面](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md)称，opencode 以宽松的默认设置启动，包括 shell 在内的每个工具都无需询问即可运行，并且在 AGENT_AUTO=1 下您自己的拒绝规则不生效。把 shell 交给智能体之前请先设置权限。',
            '磁盘：在全新的 128 GB 机器上，默认的 Qwen4 35B-A3B 配置会下载约 64 GB，README 给出全部权重约 2,061 GB；请先查看[安装页面](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk)。',
            '许可证：Alzeo 为 MIT，但模型各有许可证，有些附带条件，开发者的[许可证清单](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md)中有一项标为“未核实”；可选通道包括减少拒绝的变体，开发者称它们从不是默认选项。',
            '替代品：[Lemonade](/zh/power-local-llm/lemonade-review)和[Exo](/zh/power-local-llm/exo-review)面向其他硬件。',
          ],
          note: '每一点都是项目自己的说法；没有一项在运行中的副本上核实过。',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'Alzeo 是什么？',
          content: [
            '**Alzeo 在 NVIDIA DGX Spark 或其他 GB10 机器上安装、固定并验证一台私有 AI 服务器。** 开发者列出 24 条通道，涵盖文本、视觉、图像、带声音的视频、语音、OCR 和嵌入，由 SGLang、vLLM、llama.cpp 和自有引擎提供，各通道轮流使用 GPU。该软件在 2026 年 11 月 1 日之前名为 dgx-spark-qwen38。',
            '文本通道位于 OpenAI 和 Anthropic 兼容 API 之后，通过一个为 opencode、Claude Code 和 LiteLLM 等智能体客户端打造的代理提供。浏览器控制台在 30090 端口用一次性登录码打开，显示内存使用、加载通道，并提供智能体、图像、视频、语音和文档视图。开发者称每个版本都会在参考机器上用真实客户端验证。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          content: [
            '**在 DGX Spark 本机或通过 SSH 运行安装命令，然后在浏览器中打开控制台。**',
          ],
          columns: [
            '项目',
            '详情',
          ],
          rows: [
            {
              '项目': '安装',
              '详情': '`curl -fsSL https://get.alzeo.ai | bash`，或克隆仓库后运行 `./install.sh`；以您的用户身份运行，不要用 root',
            },
            {
              '项目': '要求',
              '详情': '运行标准 DGX OS 的 DGX Spark 或其他 GB10 机器，并带有 Docker CE 和 NVIDIA Container Toolkit',
            },
            {
              '项目': '价格',
              '详情': '据 README，软件免费；开发者还提供付费安装和支持，未写明价格',
            },
            {
              '项目': '官网',
              '详情': '[alzeo.ai](https://alzeo.ai)',
            },
            {
              '项目': '源代码',
              '详情': '[GitHub：hasso5703/alzeo](https://github.com/hasso5703/alzeo)，MIT',
            },
          ],
          note: '所读最新发布为 2026 年 12 月 25 日发布的 v1.73.2。网站上没有找到隐私政策页面。',
        },
        features: {
          id: 'key-features',
          title: '功能与本地模型',
          content: [
            '下列内容来自 README 和网站；均未测试，所有速度均为开发者的数据。',
          ],
          items: [
            '**通道。** 24 条固定的模型通道，例如 Qwen、Nemotron、Mistral、Liquid AI 和 Muse Glimmer 的文本模型，Qwen-Image 与 MiniMax 的图像和视频，以及语音、OCR 和嵌入。',
            '**API。** 通过 keepalive 代理为每条文本通道提供 OpenAI 和 Anthropic 兼容端点。',
            '**控制台。** 浏览器管理面板，含内存、通道、智能体视图，以及图像、视频、语音和文档视图。',
            '**速度声明。** README 举例称，在 128 GB 的 Spark 上，Mistral 5 Nano 单流为 60.68 词元每秒，Qwen4 35B-A3B 为 118，均由开发者测得。',
            '**两台机器。** 两台机器可在同一地址后应答；一个模型跨两台机器被列为计划中。',
            '**更新。** 开发者发布版本非常频繁，控制台会检查 GitHub 上的新版本。',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '拥有 DGX Spark 或其他 GB10 机器、想要现成本地服务器而不是手动搭建引擎的人。',
            '想让 opencode 或 Claude Code 使用自己桌上模型的开发者。',
            '会阅读许可证清单并在使用前设置智能体权限的团队。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '所有速度和质量数据；PromptQuorum 没有测试，数字来自开发者。',
            '提示词、图像或视频都不会离开机器的说法；PromptQuorum 没有检查网络流量。',
            '每个模型许可证是否适合您的用途；开发者把其中一项标为未核实。',
            '开发者的付费服务：所读页面没有价格或条款。',
            '谁在运营该项目：未写明公司、地址或国家，也没有找到隐私政策。',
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
              '应用': '[Lemonade](/zh/power-local-llm/lemonade-review)',
              '平台': 'Windows、Linux、Mac',
              '价格 / 许可证': '免费；Apache 2.0',
              '主要区别': '带 OpenAI 兼容 API 的本地模型服务器',
            },
            {
              '应用': '[Exo](/zh/power-local-llm/exo-review)',
              '平台': 'Mac、Linux',
              '价格 / 许可证': '免费；Apache 2.0',
              '主要区别': '把一个模型分布到多台设备上作为集群运行',
            },
          ],
          note: '请以各项目当前页面为准；我们没有并排运行比较。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'Alzeo 支持哪些机器？',
              a: '据 README，128 GB 的 NVIDIA DGX Spark、获得适配通道的 64 GB DGX Spark，或华硕 Ascent GX10 等其他 GB10 机器。',
            },
            {
              q: 'Alzeo 免费吗？',
              a: '据 README，软件免费并采用 MIT 许可。开发者还为组织提供付费安装和支持；未写明价格。',
            },
            {
              q: '机器上的智能体会不经询问就运行命令吗？',
              a: '开发者的页面称，opencode 以宽松的默认设置启动，包括 shell 在内的每个工具都无需询问即可运行，AGENT_AUTO=1 会批准每次调用。页面还列出了仓库添加的拒绝规则；使用前请核对。',
            },
            {
              q: '有什么会离开机器吗？',
              a: 'README 称，除非您在 Agent 标签页中选择 opencode 的托管模型，否则任何提示词、图像或视频都不会离开。PromptQuorum 没有检查网络流量。',
            },
            {
              q: '运行安装命令安全吗？',
              a: '它会下载脚本并使用 sudo 步骤。开发者提供克隆后运行的方式；请先阅读脚本，并只在可以重建的机器上运行。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: 'Alzeo 是一种免费、采用 MIT 许可的方式，把 DGX Spark 或其他 GB10 机器变成带有 OpenAI 和 Anthropic 兼容 API、24 条通道和浏览器控制台的私有 AI 服务器。缺点是硬件目标很窄、通过 curl 到 bash 并含 sudo 步骤的安装、默认无需询问就执行 shell 命令的智能体设置、混杂的模型许可证、全部来自开发者自己的速度数据、非常快的发布节奏，以及未写明国家的个人开发者。它适合会阅读安装脚本、收紧智能体权限并核对许可证清单的 DGX Spark 用户；其他硬件的用户应看看替代品。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[Alzeo 网站](https://alzeo.ai) — 概览和面向组织的页面，2026 年 12 月 25 日阅读',
            '[GitHub：hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README、许可证和提交，2026 年 12 月 25 日阅读',
            '[智能体与网络](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — 无需询问就会运行的内容，2026 年 12 月 25 日阅读',
            '[发布 v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — 2026 年 12 月 25 日发布',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Lemonade](/zh/power-local-llm/lemonade-review) — 带 OpenAI 兼容 API 的本地模型服务器。',
            '[Exo](/zh/power-local-llm/exo-review) — 把一个模型分布到多台设备上作为集群运行。',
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
      theme: 'Local AI Agents & Tool Use',
      title: 'Alzeo 리뷰: DGX Spark용 프라이빗 AI 서버',
      seoTitle: 'Alzeo 리뷰: DGX Spark용 프라이빗 AI 서버',
      intro: 'Alzeo는 NVIDIA DGX Spark나 다른 GB10 기기를 OpenAI·Anthropic 호환 API와 브라우저 콕핏을 갖춘 프라이빗 AI 서버로 구성하는 무료 MIT 라이선스 설치 프로그램입니다. 이 리뷰는 2026년 12월 25일에 확인한 [공식 사이트](https://alzeo.ai), [GitHub 저장소](https://github.com/hasso5703/alzeo), [문서](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md), [릴리스 노트](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2)를 바탕으로 합니다. PromptQuorum은 Alzeo를 설치하거나 테스트하지 않았으며, 인용한 속도는 모두 개발자 본인의 수치입니다.',
      metaDescription: 'Alzeo 리뷰: DGX Spark나 GB10을 OpenAI API가 있는 프라이빗 AI 서버로 만드는 무료 오픈소스 설치 프로그램. 에이전트 실행 권한부터 확인하십시오.',
      twitterDescription: 'Alzeo 리뷰: NVIDIA DGX Spark와 GB10용 MIT 라이선스 원커맨드 설치 프로그램. 하드웨어 요구 사항, 에이전트 기본 권한, 검증되지 않은 점.',
      audience: 'NVIDIA DGX Spark나 다른 GB10 기기를 쓰며 Alzeo가 무엇을 설치하고 무엇이 필요한지, 어떤 에이전트·네트워크 설정을 먼저 확인해야 하는지 알고 싶은 독자를 위한 글입니다.',
      readTime: '6분 읽기',
      educationalLevel: 'Advanced',
      affiliateDisclosure: false,
      primaryTerm: 'Alzeo 리뷰',
      targetKeywords: [
        'alzeo review',
        'dgx spark local llm server',
        'alzeo dgx spark',
        'gb10 private ai server',
        'dgx spark openai compatible api',
        'run llm on dgx spark',
      ],
      current_models_mentioned: [
        'Qwen',
        'Mistral',
        'Nemotron',
        'Gemma',
      ],
      current_hardware_mentioned: [
        'NVIDIA DGX Spark',
        'GB10',
        'ASUS Ascent GX10',
      ],
      leadAnswerBlock: '**Alzeo는 NVIDIA DGX Spark나 다른 GB10 기기를 OpenAI·Anthropic 호환 API, 24개 모델 레인, 브라우저 콕핏을 갖춘 프라이빗 AI 서버로 만드는 무료 오픈소스 설치 프로그램입니다.** **자체 문서에 따르면 기기의 에이전트는 기본적으로 셸 명령을 묻지 않고 실행하므로 먼저 권한 설정을 확인하십시오.**',
      quickAnswerTop: {
        ko: {
          question: 'Alzeo는 일반 PC나 Mac에서 실행되나요?',
          answer: '아니요. README는 통합 메모리 128 GB의 DGX Spark, 64 GB의 DGX Spark, 또는 표준 DGX OS를 쓰는 다른 GB10 기기용으로 설명합니다. PromptQuorum은 어떤 기기에서도 테스트하지 않았습니다.',
          bullets: [
            '명령 하나, `curl -fsSL https://get.alzeo.ai | bash`를 실행하거나 저장소를 클론해 `./install.sh`를 실행합니다.',
            'README에 따르면 새 128 GB 기기의 기본 설정은 약 64 GB의 모델을 내려받습니다.',
            '개발자는 Agent 탭에서 호스팅 모델을 고르지 않는 한 프롬프트, 이미지, 영상이 기기를 떠나지 않는다고 말합니다.',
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
          label: 'Alzeo를 설치하기 전에',
          anchor: 'before-you-install',
        },
        {
          label: 'Alzeo란?',
          anchor: 'what-is-alzeo',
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
              text: 'Alzeo는 NVIDIA DGX Spark에 모델, 엔진, API, 웹 관리 화면을 갖춘 로컬 AI 서버 전체를 구성해 주는 설치 프로그램입니다.',
            },
            {
              type: 'plain-terms',
              text: '기기에서 명령 하나를 실행하면 여러 모델을 설치하고 검증하며, 브라우저에서 그 사이를 전환할 수 있습니다.',
            },
          ],
          items: [
            '릴리스: v1.73.2는 2026년 12월 25일에 공개되었고 확인한 최신 커밋도 같은 날이므로 업데이트 중단 경고는 적용되지 않습니다.',
            '라이선스: Alzeo 자체는 MIT이며, 설치되는 모델은 각자의 라이선스를 가지고 개발자가 목록으로 정리해 두었습니다.',
            '하드웨어: DGX OS를 쓰는 DGX Spark나 다른 GB10 기기. 64 GB 기기에는 들어가는 레인이 설치됩니다.',
            '에이전트: opencode, Claude Code 등의 클라이언트가 이 기기를 쓸 수 있으며, 개발자의 페이지에 묻지 않고 실행되는 것이 나열되어 있습니다.',
            '개발자: 유료 설치와 지원도 제공하는 개인이며 국가가 적혀 있지 않아 본사 국기는 표시하지 않습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: '2026년 12월 25일에 확인한 공식 사이트, 저장소, 문서, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 Alzeo를 설치하거나 테스트하지 않았으므로 개발자의 속도와 품질 수치는 여기서 검증하지 않았습니다.',
            },
          ],
        },
        beforeYouInstall: {
          id: 'before-you-install',
          title: 'Alzeo를 설치하기 전에',
          content: '**실행 전에 정할 다섯 가지는 하드웨어, 설치 명령, 에이전트 권한, 디스크 공간, 모델 라이선스입니다.**',
          items: [
            '하드웨어: [README](https://github.com/hasso5703/alzeo#readme)에 따르면 Alzeo는 Docker CE와 NVIDIA Container Toolkit이 있는 표준 DGX OS의 NVIDIA DGX Spark나 다른 GB10 기기용입니다. 일반 PC나 Mac용이 아닙니다.',
            '설치 명령: 한 줄 명령은 GitHub로 리디렉션되는 get.alzeo.ai에서 스크립트를 내려받고, 설치 프로그램은 `sudo` 단계를 사용합니다. 개발자는 클론해서 실행하는 대안도 제공하니 실행 전에 스크립트를 읽으십시오.',
            '에이전트: [에이전트와 네트워크 페이지](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md)에 따르면 opencode는 셸을 포함한 모든 도구가 묻지 않고 실행되는 느슨한 기본값으로 시작하며, AGENT_AUTO=1에서는 사용자의 거부 규칙이 적용되지 않습니다. 에이전트에 셸을 주기 전에 권한을 설정하십시오.',
            '디스크: 새 128 GB 기기에서 기본 Qwen4 35B-A3B 설정은 약 64 GB를 내려받고, README는 모든 가중치에 약 2,061 GB를 제시합니다. 먼저 [설치 페이지](https://github.com/hasso5703/alzeo/blob/main/docs/install.md#free-disk)를 확인하십시오.',
            '라이선스: Alzeo는 MIT이지만 모델은 각자의 라이선스를 가지며, 일부는 조건이 있고 하나는 개발자의 [라이선스 목록](https://github.com/hasso5703/alzeo/blob/main/docs/licenses.md)에서 “미검증”으로 표시됩니다. 선택적 레인에는 거부를 줄인 변형이 있으며 개발자는 이를 기본값으로 두지 않는다고 합니다.',
            '대안: [Lemonade](/ko/power-local-llm/lemonade-review)와 [Exo](/ko/power-local-llm/exo-review)는 다른 하드웨어를 다룹니다.',
          ],
          note: '각 항목은 프로젝트 자체의 설명이며 실행 중인 사본에서 확인하지 않았습니다.',
        },
        overview: {
          id: 'what-is-alzeo',
          title: 'Alzeo란?',
          content: [
            '**Alzeo는 NVIDIA DGX Spark나 다른 GB10 기기에 프라이빗 AI 서버를 설치하고, 버전을 고정하고, 검증합니다.** 개발자는 텍스트, 비전, 이미지, 소리가 있는 영상, 음성, OCR, 임베딩의 24개 레인을 나열하며 SGLang, vLLM, llama.cpp, 자체 엔진이 제공하고 레인은 GPU를 번갈아 씁니다. 이 소프트웨어는 2026년 11월 1일까지 dgx-spark-qwen38이라는 이름이었습니다.',
            '텍스트 레인은 opencode, Claude Code, LiteLLM 같은 에이전트 클라이언트를 위해 만든 프록시를 통해 OpenAI·Anthropic 호환 API 뒤에 있습니다. 브라우저 콕핏은 30090 포트에서 일회용 로그인 코드로 열리며 메모리 사용량을 보여 주고 레인을 불러오며 에이전트, 이미지, 영상, 음성, 문서 화면을 제공합니다. 개발자는 모든 릴리스를 기준 기기에서 실제 클라이언트로 검증한다고 말합니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '설치 방법',
          content: [
            '**DGX Spark 본체나 SSH에서 설치 명령을 실행한 뒤 브라우저에서 콕핏을 여십시오.**',
          ],
          columns: [
            '항목',
            '내용',
          ],
          rows: [
            {
              '항목': '설치',
              '내용': '`curl -fsSL https://get.alzeo.ai | bash` 또는 저장소를 클론해 `./install.sh` 실행. root가 아닌 본인 사용자로 실행합니다',
            },
            {
              '항목': '요구 사항',
              '내용': '표준 DGX OS의 DGX Spark나 다른 GB10 기기, Docker CE, NVIDIA Container Toolkit',
            },
            {
              '항목': '가격',
              '내용': 'README에 따르면 소프트웨어는 무료이며, 개발자는 유료 설치와 지원도 제공하지만 가격은 적혀 있지 않습니다',
            },
            {
              '항목': '웹사이트',
              '내용': '[alzeo.ai](https://alzeo.ai)',
            },
            {
              '항목': '소스 코드',
              '내용': '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo), MIT',
            },
          ],
          note: '확인한 최신 릴리스는 2026년 12월 25일에 공개된 v1.73.2입니다. 사이트에서 개인정보 처리방침 페이지는 찾지 못했습니다.',
        },
        features: {
          id: 'key-features',
          title: '기능과 로컬 모델',
          content: [
            '아래 목록은 README와 사이트에서 가져온 것이며 어느 것도 테스트하지 않았고 모든 속도는 개발자의 수치입니다.',
          ],
          items: [
            '**레인.** 고정된 24개 모델 레인. 예: Qwen, Nemotron, Mistral, Liquid AI, Muse Glimmer 텍스트 모델, Qwen-Image와 MiniMax의 이미지·영상, 음성, OCR, 임베딩.',
            '**API.** keepalive 프록시를 통해 모든 텍스트 레인에 OpenAI·Anthropic 호환 엔드포인트 제공.',
            '**콕핏.** 메모리, 레인, Agent 화면, 이미지·영상·음성·문서 화면을 갖춘 브라우저 관리 패널.',
            '**속도 주장.** README에는 128 GB Spark에서 Mistral 5 Nano가 단일 스트림 60.68토큰/초, Qwen4 35B-A3B가 118토큰/초로 개발자가 측정한 값이 예로 나옵니다.',
            '**기기 두 대.** 두 대를 하나의 주소 뒤에서 응답하게 할 수 있으며, 두 대에 걸친 하나의 모델은 계획 중으로 표시됩니다.',
            '**업데이트.** 개발자는 릴리스를 매우 자주 내며 콕핏은 GitHub에서 새 릴리스를 확인합니다.',
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '누구에게 적합한가',
          items: [
            '엔진을 손수 조립하는 대신 완성된 로컬 서버를 원하는 DGX Spark나 다른 GB10 기기 소유자.',
            'opencode나 Claude Code가 자기 책상의 모델을 쓰게 하려는 개발자.',
            '라이선스 목록을 읽고 사용 전에 에이전트 권한을 설정하는 팀.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 사항',
          items: [
            '모든 속도와 품질 수치. PromptQuorum은 테스트하지 않았고 수치는 개발자의 것입니다.',
            '프롬프트, 이미지, 영상이 기기를 떠나지 않는다는 주장. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다.',
            '각 모델 라이선스가 사용 목적에 맞는지. 개발자는 하나를 미검증으로 표시합니다.',
            '개발자의 유료 서비스. 확인한 페이지에는 가격이나 조건이 없었습니다.',
            '프로젝트 운영자. 회사, 주소, 국가가 적혀 있지 않고 개인정보 처리방침도 찾지 못했습니다.',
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
              '앱': '[Lemonade](/ko/power-local-llm/lemonade-review)',
              '플랫폼': 'Windows, Linux, Mac',
              '가격 / 라이선스': '무료, Apache 2.0',
              '주요 차이': 'OpenAI 호환 API를 갖춘 로컬 모델 서버',
            },
            {
              '앱': '[Exo](/ko/power-local-llm/exo-review)',
              '플랫폼': 'Mac, Linux',
              '가격 / 라이선스': '무료, Apache 2.0',
              '주요 차이': '하나의 모델을 여러 기기에 걸쳐 클러스터로 실행',
            },
          ],
          note: '각 프로젝트의 최신 페이지를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'Alzeo는 어떤 기기를 지원하나요?',
              a: 'README에 따르면 128 GB의 NVIDIA DGX Spark, 맞는 레인이 설치되는 64 GB의 DGX Spark, 또는 ASUS Ascent GX10 같은 다른 GB10 기기입니다.',
            },
            {
              q: 'Alzeo는 무료인가요?',
              a: 'README에 따르면 소프트웨어는 무료이며 MIT 라이선스입니다. 개발자는 조직용 유료 설치와 지원도 제공하지만 가격은 적혀 있지 않습니다.',
            },
            {
              q: '기기의 에이전트가 묻지 않고 명령을 실행하나요?',
              a: '개발자의 페이지에 따르면 opencode는 셸을 포함한 모든 도구가 묻지 않고 실행되는 느슨한 기본값으로 시작하며 AGENT_AUTO=1은 모든 호출을 승인합니다. 저장소가 추가하는 거부 규칙도 나열되어 있으니 사용 전에 확인하십시오.',
            },
            {
              q: '기기 밖으로 나가는 것이 있나요?',
              a: 'README에 따르면 Agent 탭에서 opencode의 호스팅 모델을 고르지 않는 한 프롬프트, 이미지, 영상은 나가지 않습니다. PromptQuorum은 트래픽을 확인하지 않았습니다.',
            },
            {
              q: '설치 명령을 실행해도 안전한가요?',
              a: '스크립트를 내려받아 sudo 단계를 사용합니다. 개발자는 클론해서 실행하는 방법도 제공하므로 먼저 스크립트를 읽고 다시 구성할 수 있는 기기에서만 실행하십시오.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content: 'Alzeo는 DGX Spark나 다른 GB10 기기를 OpenAI·Anthropic 호환 API, 24개 레인, 브라우저 콕핏을 갖춘 프라이빗 AI 서버로 만드는 무료 MIT 라이선스 방법입니다. 단점은 좁은 하드웨어 대상, sudo 단계가 있는 curl-to-bash 설치, 셸 명령을 묻지 않고 실행하는 에이전트 기본값, 섞여 있는 모델 라이선스, 모두 개발자 본인의 속도 수치, 매우 빠른 릴리스 속도, 국가가 적혀 있지 않은 개인 개발자입니다. 설치 스크립트를 읽고 에이전트 권한을 강화하며 라이선스 목록을 확인하는 DGX Spark 소유자에게 맞고, 다른 하드웨어를 쓴다면 대안을 살펴보십시오.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[Alzeo 사이트](https://alzeo.ai) — 개요와 조직용 페이지(2026년 12월 25일 확인)',
            '[GitHub: hasso5703/alzeo](https://github.com/hasso5703/alzeo) — README, 라이선스, 커밋(2026년 12월 25일 확인)',
            '[에이전트와 네트워크](https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md) — 묻지 않고 실행되는 것(2026년 12월 25일 확인)',
            '[릴리스 v1.73.2](https://github.com/hasso5703/alzeo/releases/tag/v1.73.2) — 2026년 12월 25일 공개',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Lemonade](/ko/power-local-llm/lemonade-review) — OpenAI 호환 API를 갖춘 로컬 모델 서버.',
            '[Exo](/ko/power-local-llm/exo-review) — 하나의 모델을 여러 기기에 걸쳐 클러스터로 실행하는 도구.',
            '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
          ],
        },
      },
    },
}
