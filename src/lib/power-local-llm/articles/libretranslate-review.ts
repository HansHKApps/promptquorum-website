// LibreTranslate Review: free, open-source (AGPL-3.0) self-hosted machine translation server with a web interface and REST API, powered by Argos Translate
// Slug: libretranslate-review
// Companion to: argos-translate-review, translate-books-with-llms-review, on-device-ai-translator-review
// Facts read 2026-12-23 (refresh; first written 2026-11-19) from libretranslate.com, docs.libretranslate.com (quickstart, installation, API usage, language models, MCP server, integrations, FAQ), GitHub LibreTranslate/LibreTranslate (README, TRADEMARK.md, API: stars, releases 1.10.0 and 1.11.0, commits), LTEngine README, Argos Translate README, PyPI libretranslate 1.11.0 (2026-12-14), portal.libretranslate.com (plans, FAQ, privacy.html last updated 2025-09-23), the public instance's /frontend/settings, the Railway template page, MachineTranslation.com (2026-03-19) and mustafa.net, plus the third-party Localhosted listing.
// Not hands-on tested. Stale-project warning is OFF: last upstream update 2026-12-22 (newest push, code merge; latest release 1.11.0 on 2026-12-14), 1 day before 2026-12-23.
// HQ flag US: postal address in St Petersburg, Florida, in the privacy policy (hqCountrySource on the tile).
// geo-translation: applied to all 8 non-EN blocks (docs/geo-translation.md read in full). Prices stay in USD as listed on the portal (no conversion).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const ST = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-en.webp',
    title: 'LibreTranslate Review: Free Self-Hosted Translation API and Web Interface',
    seoTitle: 'LibreTranslate Review: Free Self-Hosted Translator',
    intro: 'LibreTranslate is an AGPL-3.0 machine translation server that you run yourself: you install it with pip or Docker, it serves a web interface and a REST API on your own machine, and its translation engine is the Argos Translate library, so text is translated by models you download rather than by Google or Azure. The project also runs a paid hosted API at [libretranslate.com](https://libretranslate.com). This review covers what the website, documentation, PyPI page, GitHub repository and hosted-service privacy policy say, what the install involves and how LibreTranslate compares with other translation tools in the directory.',
    metaDescription: 'LibreTranslate review: free AGPL-3.0 translation API and web UI you host yourself, powered by Argos Translate. Pip or Docker install. Not tested.',
    twitterDescription: 'LibreTranslate review: free open-source translation server with a web interface and REST API. Install, privacy, hosted plans, limits and alternatives.',
    audience: 'Developers and teams who want a free, open-source translation server they host themselves instead of a cloud translation service — covers install, languages, privacy, hosted plans, maintenance, limits and alternatives.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'libretranslate review',
      'libretranslate self-hosted',
      'libretranslate docker',
      'libretranslate api',
      'self-hosted translation api',
      'open source translation server',
      'libretranslate vs argos translate',
      'libretranslate download',
      'does libretranslate use ai',
      'libretranslate hardware requirements',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate is a free, open-source (AGPL-3.0) translation server with a web UI and REST API; per its README it is self-hosted and runs on the Argos Translate engine.** Version 1.11.0 is from 14 December 2026. Based on written sources read on 23 December 2026, not tested.',
    quickAnswerTop: {
      en: {
        question: 'Is LibreTranslate a local translation tool?',
        answer: 'Yes, when you host it yourself: the README calls it entirely self-hosted, and the documentation runs it on your own machine with Argos Translate models, so text stays on your server. The public site and the paid API are the project\'s hosted service instead, where text goes to that service. PromptQuorum did not inspect network traffic or test either, so this is the project\'s own description.',
        bullets: [
          'It is a server, not a desktop app: install it with `pip install libretranslate` or Docker, start it, then open `http://localhost:5000`.',
          'According to its docs, the REST API covers translation, language detection, file translation and language lists; no API key is needed unless key checks are switched on.',
          'Per the docs, languages are models loaded at start-up: the default loads all available ones and `--load-only` limits them.',
          'The hosted API is a separate paid service with no free key, according to the project\'s portal.',
          'Version 1.11.0 is from 14 December 2026, and the docs list no hardware requirements. PromptQuorum did not test any of this.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'Get LibreTranslate', anchor: 'get-it' },
      { label: 'LibreTranslate at a Glance', anchor: 'at-a-glance' },
      { label: 'What LibreTranslate Is', anchor: 'what-is-libretranslate' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'Languages, Models and Hardware', anchor: 'models-hardware' },
      { label: 'Privacy, License and Cost', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'LibreTranslate vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use LibreTranslate', anchor: 'who-should-use' },
      { label: 'Who Should Not Use LibreTranslate', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate is a translation service you host yourself, with a web interface and a REST API, and per its README it translates with the open-source Argos Translate engine.',
          },
          {
            type: 'plain-terms',
            text: 'Think of running your own small translation website on your computer or server: you install it once, language models are loaded, and your apps or browser send text to it instead of to an online service.',
          },
        ],
        items: [
          'Local claim: a self-hosted install translates with Argos Translate models on your own server; installing it uses the internet, and the documentation does not say when models are first downloaded.',
          `License and project: AGPL-3.0, open code published by LibreTranslate Contributors on GitHub, with ${ST.en('libretranslate')} stars.`,
          'Install: one pip command or a Docker script, then a browser at port 5000; it is a terminal tool, not a double-click app.',
          'Maintenance: version 1.11.0 is dated 14 December 2026 ([GitHub releases](https://github.com/LibreTranslate/LibreTranslate/releases), read on 23 December 2026) and the repository last changed on 22 December 2026. The release notes list one fix, for a gunicorn worker exit hang.',
          'Gaps: the docs list no hardware requirements (a hosting vendor\'s template gives sizing, see below), there is no installer, and this review has no translation-quality benchmark.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'Get LibreTranslate',
        content: [
          '**LibreTranslate has no installer: you run it as a Python package or in Docker, so a terminal is required.** The quickstart is `pip install libretranslate` followed by `libretranslate`, which serves the web interface at `http://localhost:5000`.',
        ],
        columns: ['Platform', 'Get It'],
        rows: [
          {
            Platform: 'Python package (pip)',
            'Get It': '`pip install libretranslate`, then `libretranslate` — see the [PyPI page](https://pypi.org/project/libretranslate/)',
          },
          {
            Platform: 'Docker',
            'Get It': 'Clone the repository, then run `./run.sh` (Linux and macOS) or `run.bat` (Windows)',
          },
          {
            Platform: 'Docker with NVIDIA GPU',
            'Get It': '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            Platform: 'Gunicorn and Kubernetes',
            'Get It': 'Gunicorn command and Helm chart in the [installation guide](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            Platform: 'Documentation',
            'Get It': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            Platform: 'Website',
            'Get It': '[libretranslate.com](https://libretranslate.com) — also the hosted web interface (text goes to that service)',
          },
          {
            Platform: 'Hosted API keys',
            'Get It': '[portal.libretranslate.com](https://portal.libretranslate.com) — paid plans',
          },
          {
            Platform: 'Privacy policy',
            'Get It': '[Hosted-service privacy policy](https://portal.libretranslate.com/privacy.html)',
          },
          {
            Platform: 'Source code',
            'Get It': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) — AGPL-3.0',
          },
        ],
        note: 'Current version **1.11.0**, released on 14 December 2026 ([GitHub releases](https://github.com/LibreTranslate/LibreTranslate/releases), read on 23 December 2026); the repository last changed on 22 December 2026. You need a terminal and Python or Docker. PromptQuorum found no .dmg, .exe, store listing or release assets. The privacy policy covers the hosted service, not your own server.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate at a Glance',
        columns: ['Attribute', 'LibreTranslate'],
        rows: [
          {
            Attribute: 'Platform',
            LibreTranslate: 'Python or Docker on macOS, Windows and Linux; Helm chart for Kubernetes',
          },
          {
            Attribute: 'Price',
            LibreTranslate: 'Free software; the hosted API is paid',
          },
          {
            Attribute: 'License',
            LibreTranslate: 'AGPL-3.0, open source',
          },
          {
            Attribute: 'Runs',
            LibreTranslate: 'On your own server with Argos Translate models; a hosted service also exists',
          },
          {
            Attribute: 'Interfaces',
            LibreTranslate: 'Web interface, REST API, command line',
          },
          {
            Attribute: 'Languages',
            LibreTranslate: 'The models you load; the public site listed 51 language codes',
          },
          {
            Attribute: 'Last update',
            LibreTranslate: '1.11.0 on 14 December 2026; repository 22 December',
          },
          {
            Attribute: 'Local API server',
            LibreTranslate: 'Yes: the REST API is the product',
          },
          {
            Attribute: 'GPU',
            LibreTranslate: 'Optional, through a CUDA Docker Compose file',
          },
        ],
        note: 'The language count is from the public site\'s language list, read on 23 December 2026 (51 language codes), and changes as models are added. A self-hosted server offers the languages it loaded. "Not stated" means unknown, not unsupported.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'What LibreTranslate Is',
        content: [
          '**LibreTranslate is a translation service you run yourself, not a translation model of its own.** The README describes it as a free and open-source machine translation API that is entirely self-hosted and, unlike other APIs, does not rely on proprietary software such as Google or Azure; the engine is the open-source [Argos Translate](https://github.com/argosopentech/argos-translate) library, reviewed separately in the [Argos Translate review](/power-local-llm/argos-translate-review). LibreTranslate adds a web interface, a REST API and request limits on top.',
          'The API documentation lists endpoints for translation, language detection, file translation, the language list, suggestions and a health check. A source language of `auto` detects the language, `format` set to `html` keeps markup and `alternatives` returns extra candidates. Optional settings include character limits, rate limits per client, API keys, a switch to turn the web interface off and a translation cache.',
          'The project is community-built: the website credits LibreTranslate Contributors, and the interface is translated through Weblate. The name is also used for a paid hosted API run from the project\'s own site. The listing on [Localhosted](https://localhosted.com/libretranslate), an independent directory, is unclaimed by the project. This review draws on written sources only; it involved no hands-on testing, so translation quality and speed are not rated.',
          'Version 1.10.0 (24 November 2026) added glossaries according to its [release notes](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0), and the [API docs](https://docs.libretranslate.com/guides/api_usage/) describe a `glossary` parameter with up to 200 entries. The docs also describe an [MCP server](https://docs.libretranslate.com/guides/mcp_server/) (npm package `@libretranslate/mcp`) whose default address is the hosted [libretranslate.com](https://libretranslate.com), which needs an API key there, and list [integrations](https://docs.libretranslate.com/guides/integrations/) such as a Discourse plugin and Firefox extensions. PromptQuorum read these pages on 23 December 2026 and did not test any of these features.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Setup is a pip install, one command to start the server and a browser tab.** The steps follow the quickstart in the documentation.',
        ],
        numberedItems: [
          {
            title: 'Install the package',
            whyItMatters: 'Run `pip install libretranslate` in an environment with Python 3.8 or later.',
          },
          {
            title: 'Start the server',
            whyItMatters: 'Run `libretranslate`; it listens on 127.0.0.1, port 5000, by default. Add `--load-only en,es,fr` to load fewer languages and start faster.',
          },
          {
            title: 'Open the web interface',
            whyItMatters: 'Browse to `http://localhost:5000` to translate text or files.',
          },
          {
            title: 'Call the API',
            whyItMatters: 'Send `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`; the quickstart shows the answer `{"translatedText":"Hola"}`.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Languages, Models and Hardware',
        content: [
          '**By default a self-hosted LibreTranslate installs support for all available languages, and `--load-only` limits which ones load.** The [docs\' language page](https://docs.libretranslate.com/guides/supported_languages/) lists 98 language pairs with model sizes from 62 to 272 MB, including 115 MB each for English to Japanese and English to Korean (read on 23 December 2026). The public site\'s language list showed 51 language codes that day. Where no direct pair exists, the docs say the program pivots, usually through English, and the [Argos Translate README](https://github.com/argosopentech/argos-translate) notes some loss of quality. PromptQuorum did not measure model sizes, start-up time or translation quality.',
          'The docs list no RAM, disk or CPU requirements. [Railway](https://railway.com/deploy/libretranslate-translation), a hosting vendor, gives its own template sizing (read on 23 December 2026): 1 vCPU, 2 GB RAM and 1 GB storage for 3 languages; 2 vCPU, 4 GB and 3 GB for 11 languages; 8 GB or more RAM and about 10 GB storage for 30+ languages. These are a third party\'s figures, not the project\'s, and PromptQuorum did not test them.',
          'GPU acceleration is described with a separate Docker Compose file for CUDA 12.4.1 and the NVIDIA Docker runtime, so the pip quick start runs without a GPU. Defaults to know: the `libretranslate` command listens on 127.0.0.1 only, uses four threads and has no character or request limits until you set them. Docker differs: the image\'s entrypoint script replaces the default 127.0.0.1 with 0.0.0.0 (all interfaces) inside the container, and the project\'s `docker-compose.yml` maps port 5000:5000 without naming a host address (both read in the repository on 23 December 2026), so a Docker install can be reachable from your network unless you restrict it. For production, the [installation guide](https://docs.libretranslate.com/guides/installation/) recommends Gunicorn or Docker to avoid memory leaks.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy, License and Cost',
        content: [
          '**According to the README, LibreTranslate is entirely self-hosted and translates with the Argos Translate library, so a server you run translates text on your own machine.** An independent listing on Localhosted notes the difference: text typed into the public website goes to the hosted service, while a self-hosted deployment processes it on your server. PromptQuorum did not examine network traffic or what the dependencies fetch, so this is the project\'s own description.',
          'For the hosted service, the [privacy policy](https://portal.libretranslate.com/privacy.html), dated 23 September 2025 and read on 23 December 2026, says it does not store or log translation texts, records IP addresses together with API keys for 2 days to prevent abuse, uses Stripe for payments and uses no tracking technologies, although cookies may hold authentication or fraud-detection data. It gives a postal address in St Petersburg, Florida, United States. These are the project\'s statements; PromptQuorum could not verify them.',
          'The software is free under the AGPL-3.0, which carries obligations if you modify it and offer it to others over a network, so read the license text first; a separate [trademark policy](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md) governs use of the name. Hosted API keys are paid: the portal lists three plans at $14, $29 and $58 per month, no free keys, a 7-day money-back guarantee and a limit of 2,000 characters per call. Its FAQ says you do not have to pay and can host your own server, though running one at the same performance may cost more than a key.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            Benefit: 'You host it',
            'What it means in real use': 'Text can stay on your own server.',
            'Limitation / caveat': 'Needs a terminal, Python or Docker; the privacy policy covers only the hosted service.',
          },
          {
            Benefit: 'Free and open source',
            'What it means in real use': 'AGPL-3.0 code and no per-word fee.',
            'Limitation / caveat': 'Modified versions offered over a network carry AGPL obligations.',
          },
          {
            Benefit: 'REST API plus web interface',
            'What it means in real use': 'One server serves your apps and a browser page.',
            'Limitation / caveat': 'You configure API keys, limits and the interface yourself.',
          },
          {
            Benefit: 'Open engine',
            'What it means in real use': 'Argos Translate models instead of Google or Azure.',
            'Limitation / caveat': 'Translation quality was not tested.',
          },
          {
            Benefit: 'Optional GPU',
            'What it means in real use': 'A CUDA Compose file is provided.',
            'Limitation / caveat': 'No speed figures are published here.',
          },
          {
            Benefit: 'Active repository',
            'What it means in real use': 'Release 1.10.0 on 24 November and 1.11.0 on 14 December 2026; commits to 22 December.',
            'Limitation / caveat': 'The 1.11.0 notes list one fix. Recent commits mix code fixes and interface translations.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate vs. Alternatives',
        content: [
          'The closest translation tools in the directory are the engine LibreTranslate is built on, a book translation pipeline and an iPhone app. LTEngine, from the same GitHub organization, is not in the directory and is listed because its README describes a LibreTranslate-compatible API.',
        ],
        columns: ['App', 'Platforms', 'Price and license', 'Role', 'Key difference'],
        rows: [
          {
            App: 'LibreTranslate',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price and license': 'Free, AGPL-3.0',
            Role: 'Translation server and API',
            'Key difference': 'Web interface and REST API on your own server',
          },
          {
            App: '[Argos Translate](/power-local-llm/argos-translate-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price and license': 'Free, MIT',
            Role: 'Offline translation library',
            'Key difference': 'Its engine; Python and command line only',
          },
          {
            App: '[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price and license': 'Free, AGPL-3.0',
            Role: 'Book and document translation',
            'Key difference': 'Local or cloud language model, not a translation engine',
          },
          {
            App: '[On-Device AI Translator](/power-local-llm/on-device-ai-translator-review)',
            Platforms: 'iPhone',
            'Price and license': 'Freemium, closed source',
            Role: 'Phone translation app',
            'Key difference': 'Runs language models on the device; an app, not a server',
          },
          {
            'App': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            'Platforms': 'Self-hosted (Rust)',
            'Price and license': 'Free, AGPL-3.0',
            'Role': 'LLM translation server',
            'Key difference': 'LibreTranslate-compatible API; LLMs via llama.cpp',
          },
        ],
        note: 'Platform, price, and feature details for third-party apps change frequently. Verify current specifics on each project\'s own page before deciding.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use LibreTranslate',
        items: [
          '**Developers.** The REST API suits scripts, apps and pipelines that need translation under your control.',
          '**Teams that keep text in-house.** A self-hosted server processes text on your own machine, per the README.',
          '**Open-source users.** The AGPL-3.0 code is public and the software costs nothing.',
          '**Homelab and Docker users.** Docker, Compose and Helm paths are documented.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use LibreTranslate',
        items: [
          '**Anyone who wants a double-click app.** There is no installer; setup uses pip or Docker.',
          '**Readers who need proven quality.** PromptQuorum did not test accuracy or speed.',
          '**Anyone who wants a free hosted API.** The portal offers paid plans and no free keys.',
          '**Phone users.** Look at On-Device AI Translator for iPhone instead.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does LibreTranslate work offline?',
            a: 'The README describes it as entirely self-hosted and the website says offline capable, so a server you run translates with installed models. Installation needs the network, and PromptQuorum did not test it disconnected.',
          },
          {
            q: 'Is LibreTranslate the same as Argos Translate?',
            a: 'No. Argos Translate is the open-source translation library that powers LibreTranslate\'s engine; LibreTranslate adds the web interface, REST API and limits. Each is its own project.',
          },
          {
            q: 'Do I need an API key?',
            a: 'Not for a server you run: key checks are off by default, and `--api-keys` switches them on. To make a key mandatory, the docs say to set `--req-limit 0` together with `--api-keys`. The hosted API on the project\'s portal needs a paid key.',
          },
          {
            q: 'Can it translate files and detect languages?',
            a: 'The API reference lists `/translate_file` and `/detect`, and setting the source to `auto` detects the language. The public instance\'s settings, read on 23 December 2026, list these file formats: .txt, .odt, .odp, .docx, .pptx, .epub, .html, .srt and .pdf. A self-hosted server can switch file translation off with `--disable-files-translation`. A self-hosted server\'s list can differ. PromptQuorum did not test the formats.',
          },
          {
            q: 'Does it need a GPU?',
            a: 'No requirement is stated. GPU use is documented through a separate Docker Compose file for CUDA 12.4.1; the pip quickstart does not mention a GPU.',
          },
          {
            q: 'Does LibreTranslate use AI?',
            a: 'LibreTranslate translates with Argos Translate, which according to its [README](https://github.com/argosopentech/argos-translate) uses OpenNMT for translations. The same GitHub organization publishes [LTEngine](https://github.com/LibreTranslate/LTEngine), which its README describes as a local AI translation API built on large language models via llama.cpp and compatible with LibreTranslate. PromptQuorum read both on 23 December 2026 and tested neither.',
          },
          {
            q: 'How accurate is LibreTranslate?',
            a: 'PromptQuorum has no accuracy benchmark and did not test translation quality. The Argos Translate README notes that translating through an intermediate language costs some quality. [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate), a competing commercial vendor, wrote on 19 March 2026 that accuracy varies by language pair and is less consistent for technical, legal and low-resource pairs, and an independent [homelab write-up](https://mustafa.net/tools/ai/libretranslate/) found quality below the big cloud services for complex text. Both are opinions without a published method, read on 23 December 2026. Test your own language pair.',
          },
          {
            q: 'Is LibreTranslate totally free?',
            a: 'There is no charge for the code, which is licensed under AGPL-3.0, and running it yourself costs only your own server. The hosted API on libretranslate.com needs a paid key: the [portal](https://portal.libretranslate.com) lists $14, $29 and $58 a month, each call limited to 2,000 characters, with no free key (read on 23 December 2026; billed by the vendor in US dollars). The portal FAQ says a server with the same performance may cost more than a key. Read the license first, since AGPL attaches conditions to network services; this is not legal advice.',
          },
          {
            q: 'How do I download and update LibreTranslate?',
            a: 'There is no installer or download page. Per the [docs](https://docs.libretranslate.com/guides/installation/), install with `pip install libretranslate` or run the Docker image, and update with `pip install -U libretranslate` or `docker pull libretranslate/libretranslate`; language models update separately with `--update-models`. The newest GitHub release read on 23 December 2026 is 1.11.0 and carries no attached files. PromptQuorum did not run the update commands.',
          },
          {
            q: 'What are the hardware requirements for LibreTranslate (RAM and disk space)?',
            a: 'The docs state no requirement. Their [language page](https://docs.libretranslate.com/guides/supported_languages/) lists model sizes of 62 to 272 MB per pair (read on 23 December 2026). The hosting vendor [Railway](https://railway.com/deploy/libretranslate-translation) gives sizing in its own template: 2 GB RAM for 3 languages, 4 GB for 11 languages and 8 GB or more for 30+ languages. PromptQuorum did not measure memory use.',
          },
          {
            q: 'Can I use LibreTranslate from Python?',
            a: 'The package installs from [PyPI](https://pypi.org/project/libretranslate/) and requires Python 3.8 or newer according to the docs. The [API docs](https://docs.libretranslate.com/guides/api_usage/) list language bindings, including a Python one, and any HTTP client can call the `/translate` endpoint. PromptQuorum did not test the bindings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'LibreTranslate suits readers who want to host a free, open-source translation server with a web interface for people and a REST API for software. It has an AGPL-3.0 license, a PyPI package (1.11.0, released on 14 December 2026), Docker, Compose and Helm paths, and the repository was still changing on 22 December 2026 (read on 23 December 2026).',
          'The caveats are scope and verification: there is no installer, the docs list no hardware requirements, and PromptQuorum did not test the quality and privacy claims. The hosted API plans are a separate paid service. Before building on it, try one language pair with a small text.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LibreTranslate website](https://libretranslate.com) — product overview, language list and web interface.',
          '[Documentation](https://docs.libretranslate.com) — quickstart, installation, arguments and API usage.',
          '[GitHub repository](https://github.com/LibreTranslate/LibreTranslate) — README, AGPL-3.0 license, trademark policy and commit history.',
          '[PyPI project page](https://pypi.org/project/libretranslate/) — version 1.11.0 and its upload date.',
          '[API portal](https://portal.libretranslate.com) — hosted plans, prices and FAQ.',
          '[Hosted-service privacy policy](https://portal.libretranslate.com/privacy.html) — data handling and postal address, dated 23 September 2025.',
          '[Localhosted listing](https://localhosted.com/libretranslate) — independent listing, unclaimed by the project.',
          '[GitHub releases](https://github.com/LibreTranslate/LibreTranslate/releases) — versions 1.10.0 and 1.11.0 with release notes and dates.',
          '[Language models page](https://docs.libretranslate.com/guides/supported_languages/) — language pairs and model sizes.',
          '[Argos Translate repository](https://github.com/argosopentech/argos-translate) — README on the OpenNMT engine and pivot translation.',
          '[LTEngine repository](https://github.com/LibreTranslate/LTEngine) — README of the LLM-based, LibreTranslate-compatible server.',
          '[Railway template](https://railway.com/deploy/libretranslate-translation) — a hosting vendor\'s sizing figures.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — a competing vendor\'s view on accuracy, dated 19 March 2026.',
          '[mustafa.net homelab write-up](https://mustafa.net/tools/ai/libretranslate/) — an independent user\'s impressions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Argos Translate Review](/power-local-llm/argos-translate-review) — the open-source offline translation library behind LibreTranslate\'s engine.',
          '[TranslateBooksWithLLMs Review](/power-local-llm/translate-books-with-llms-review) — translating whole books with a local or cloud model.',
          '[On-Device AI Translator Review](/power-local-llm/on-device-ai-translator-review) — offline language-model translation for iPhone.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local AI tools across platforms.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-de.webp',
    title: 'LibreTranslate Rezension: Kostenlose selbst gehostete Übersetzungs-API mit Weboberfläche',
    seoTitle: 'LibreTranslate Rezension: Kostenloser Übersetzungsserver',
    intro: 'LibreTranslate ist ein kostenloser, quelloffener (AGPL-3.0) Server für maschinelle Übersetzung: Sie installieren ihn mit pip oder Docker, er stellt auf Ihrem eigenen Rechner eine Weboberfläche und eine REST-API bereit, und seine Übersetzungs-Engine ist die Bibliothek Argos Translate. Texte werden also von Modellen übersetzt, die Sie herunterladen, und nicht von Google oder Azure. Das Projekt betreibt außerdem eine kostenpflichtige gehostete API unter [libretranslate.com](https://libretranslate.com). Diese Rezension fasst zusammen, was Website, Dokumentation, PyPI-Seite, GitHub-Repository und Datenschutzerklärung des gehosteten Dienstes sagen, was die Installation erfordert und wie sich LibreTranslate zu anderen Übersetzungswerkzeugen im Verzeichnis verhält.',
    metaDescription: 'LibreTranslate Rezension: kostenlose AGPL-3.0-Übersetzungs-API mit Weboberfläche zum Selbsthosten, auf Basis von Argos Translate. Nicht getestet.',
    twitterDescription: 'LibreTranslate Rezension: kostenloser Open-Source-Übersetzungsserver mit Weboberfläche und REST-API. Installation, Datenschutz, gehostete Tarife, Grenzen, Alternativen.',
    audience: 'Entwickler und Teams, die statt eines Cloud-Übersetzungsdienstes einen kostenlosen, quelloffenen Übersetzungsserver selbst hosten möchten — behandelt Installation, Sprachen, Datenschutz, gehostete Tarife, Wartung, Grenzen und Alternativen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'libretranslate rezension',
      'libretranslate selbst hosten',
      'libretranslate docker',
      'libretranslate api',
      'selbst gehostete übersetzungs-api',
      'open-source übersetzungsserver',
      'libretranslate vs argos translate',
      'libretranslate download',
      'libretranslate übersetzungsserver',
      'libretranslate hardware-anforderungen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate ist ein kostenloser Open-Source-Übersetzungsserver (AGPL-3.0) mit Weboberfläche und REST-API; laut README läuft er selbst gehostet auf der Argos-Translate-Engine.** Version 1.11.0 stammt vom 14. Dezember 2026. Beruht auf schriftlichen Quellen, gelesen am 23. Dezember 2026, nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Ist LibreTranslate ein lokales Übersetzungswerkzeug?',
        answer: 'Ja, wenn Sie es selbst hosten: Das README nennt es vollständig selbst gehostet, und die Dokumentation betreibt es auf Ihrem eigenen Rechner mit Argos-Translate-Modellen, sodass der Text auf Ihrem Server bleibt. Die öffentliche Website und die kostenpflichtige API sind dagegen der gehostete Dienst des Projekts, bei dem der Text an diesen Dienst geht. PromptQuorum hat weder den Netzwerkverkehr geprüft noch eines von beiden getestet; dies ist die Darstellung des Projekts.',
        bullets: [
          'Es ist ein Server, keine Desktop-App: Sie installieren es mit `pip install libretranslate` oder Docker, starten es und öffnen dann `http://localhost:5000`.',
          'Laut Dokumentation deckt die REST-API Übersetzung, Spracherkennung, Dateiübersetzung und Sprachlisten ab; ein API-Schlüssel ist nur nötig, wenn Sie die Schlüsselprüfung einschalten.',
          'Laut Dokumentation sind Sprachen Modelle, die beim Start geladen werden: standardmäßig alle verfügbaren, mit `--load-only` weniger.',
          'Die gehostete API ist laut dem Portal des Projekts ein separater, kostenpflichtiger Dienst ohne kostenlosen Schlüssel.',
          'Version 1.11.0 stammt vom 14. Dezember 2026, und die Dokumentation nennt keine Hardware-Anforderungen. PromptQuorum hat nichts davon getestet.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'LibreTranslate herunterladen', anchor: 'get-it' },
      { label: 'LibreTranslate im Überblick', anchor: 'at-a-glance' },
      { label: 'Was LibreTranslate ist', anchor: 'what-is-libretranslate' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Sprachen, Modelle und Hardware', anchor: 'models-hardware' },
      { label: 'Datenschutz, Lizenz und Kosten', anchor: 'privacy' },
      { label: 'Abwägungen: Vorteile und Einschränkungen', anchor: 'tradeoffs' },
      { label: 'LibreTranslate im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
      { label: 'Für wen LibreTranslate geeignet ist', anchor: 'who-should-use' },
      { label: 'Für wen LibreTranslate nicht geeignet ist', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate ist ein kostenloser, quelloffener Übersetzungsserver mit Weboberfläche und REST-API, den Sie laut README selbst hosten und der mit der Open-Source-Engine Argos Translate übersetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich vor, Sie betreiben eine kleine eigene Übersetzungswebsite auf Ihrem Computer oder Server: Sie installieren sie einmal, die Sprachmodelle werden geladen, und Ihre Apps oder Ihr Browser schicken Text dorthin statt an einen Online-Dienst.',
          },
        ],
        items: [
          'Lokal-Aussage: Eine selbst gehostete Installation übersetzt mit Argos-Translate-Modellen auf Ihrem eigenen Server; die Installation nutzt das Internet, und die Dokumentation sagt nicht, wann die Modelle erstmals heruntergeladen werden.',
          `Lizenz und Projekt: AGPL-3.0, offener Code von LibreTranslate Contributors auf GitHub, mit ${ST.de('libretranslate')} Sternen.`,
          'Installation: ein pip-Befehl oder ein Docker-Skript, dann ein Browser auf Port 5000; es ist ein Terminal-Werkzeug, keine App zum Doppelklicken.',
          'Wartung: Version 1.11.0 ist auf den 14. Dezember 2026 datiert ([GitHub-Releases](https://github.com/LibreTranslate/LibreTranslate/releases), gelesen am 23. Dezember 2026), das Repository wurde zuletzt am 22. Dezember 2026 geändert. Die Release-Notizen nennen eine einzige Korrektur, für ein Hängen beim Beenden eines Gunicorn-Workers.',
          'Lücken: Die Dokumentation nennt keine Hardware-Anforderungen (die Vorlage eines Hosting-Anbieters nennt Richtwerte, siehe unten), es gibt kein Installationsprogramm, und diese Rezension enthält keinen Maßstab für die Übersetzungsqualität.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'LibreTranslate herunterladen',
        content: [
          '**LibreTranslate hat kein Installationsprogramm: Sie betreiben es als Python-Paket oder in Docker, daher ist ein Terminal nötig.** Der Schnellstart lautet `pip install libretranslate` und danach `libretranslate`; das stellt die Weboberfläche unter `http://localhost:5000` bereit.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            Plattform: 'Python-Paket (pip)',
            Bezugsquelle: '`pip install libretranslate`, dann `libretranslate` — siehe [PyPI-Seite](https://pypi.org/project/libretranslate/)',
          },
          {
            Plattform: 'Docker',
            Bezugsquelle: 'Repository klonen, dann `./run.sh` (Linux und macOS) oder `run.bat` (Windows) ausführen',
          },
          {
            Plattform: 'Docker mit NVIDIA-GPU',
            Bezugsquelle: '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            Plattform: 'Gunicorn und Kubernetes',
            Bezugsquelle: 'Gunicorn-Befehl und Helm-Chart in der [Installationsanleitung](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            Plattform: 'Dokumentation',
            Bezugsquelle: '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            Plattform: 'Website',
            Bezugsquelle: '[libretranslate.com](https://libretranslate.com) — zugleich gehostete Weboberfläche (Text geht an diesen Dienst)',
          },
          {
            Plattform: 'Gehostete API-Schlüssel',
            Bezugsquelle: '[portal.libretranslate.com](https://portal.libretranslate.com) — kostenpflichtige Tarife',
          },
          {
            Plattform: 'Datenschutzerklärung',
            Bezugsquelle: '[Datenschutzerklärung des gehosteten Dienstes](https://portal.libretranslate.com/privacy.html)',
          },
          {
            Plattform: 'Quellcode',
            Bezugsquelle: '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) — AGPL-3.0',
          },
        ],
        note: 'Aktuelle Version **1.11.0**, veröffentlicht am 14. Dezember 2026 ([GitHub-Releases](https://github.com/LibreTranslate/LibreTranslate/releases), gelesen am 23. Dezember 2026); das Repository wurde zuletzt am 22. Dezember 2026 geändert. Sie brauchen ein Terminal und Python oder Docker. PromptQuorum fand keine .dmg, keine .exe, keinen Store-Eintrag und keine Release-Dateien. Die Datenschutzerklärung betrifft den gehosteten Dienst, nicht Ihren eigenen Server.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate im Überblick',
        columns: ['Merkmal', 'LibreTranslate'],
        rows: [
          {
            Merkmal: 'Plattform',
            LibreTranslate: 'Python oder Docker unter macOS, Windows und Linux; Helm-Chart für Kubernetes',
          },
          {
            Merkmal: 'Preis',
            LibreTranslate: 'Kostenlose Software; die gehostete API ist kostenpflichtig',
          },
          {
            Merkmal: 'Lizenz',
            LibreTranslate: 'AGPL-3.0, Open Source',
          },
          {
            Merkmal: 'Läuft',
            LibreTranslate: 'Auf Ihrem eigenen Server mit Argos-Translate-Modellen; zusätzlich gibt es einen gehosteten Dienst',
          },
          {
            Merkmal: 'Oberflächen',
            LibreTranslate: 'Weboberfläche, REST-API, Kommandozeile',
          },
          {
            Merkmal: 'Sprachen',
            LibreTranslate: 'Die geladenen Modelle; die öffentliche Website listete 51 Sprachcodes',
          },
          {
            Merkmal: 'Letzte Aktualisierung',
            LibreTranslate: 'Version 1.11.0 am 14. Dezember 2026; Repository 22. Dezember',
          },
          {
            Merkmal: 'Lokaler API-Server',
            LibreTranslate: 'Ja: die REST-API ist das Produkt',
          },
          {
            Merkmal: 'GPU',
            LibreTranslate: 'Optional, über eine CUDA-Docker-Compose-Datei',
          },
        ],
        note: 'Die Sprachanzahl stammt aus der Sprachliste der öffentlichen Website, gelesen am 23. Dezember 2026 (51 Sprachcodes), und ändert sich mit neuen Modellen. Ein selbst gehosteter Server bietet die Sprachen, die er geladen hat. „Nicht angegeben“ bedeutet unbekannt, nicht nicht unterstützt.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'Was LibreTranslate ist',
        content: [
          '**LibreTranslate ist ein Übersetzungsdienst, den Sie selbst betreiben, kein eigenes Übersetzungsmodell.** Das README beschreibt es als kostenlose, quelloffene API für maschinelle Übersetzung, die vollständig selbst gehostet wird und sich anders als andere APIs nicht auf proprietäre Software wie Google oder Azure stützt; die Engine ist die Open-Source-Bibliothek [Argos Translate](https://github.com/argosopentech/argos-translate), die separat in der [Rezension zu Argos Translate](/de/power-local-llm/argos-translate-review) behandelt wird. LibreTranslate ergänzt eine Weboberfläche, eine REST-API und Anfragelimits.',
          'Die API-Dokumentation nennt Endpunkte für Übersetzung, Spracherkennung, Dateiübersetzung, die Sprachliste, Vorschläge und eine Statusabfrage. Mit der Quellsprache `auto` wird die Sprache erkannt, `format` auf `html` erhält Markup, und `alternatives` liefert weitere Kandidaten. Optionale Einstellungen sind Zeichenlimits, Anfragelimits pro Client, API-Schlüssel, ein Schalter zum Abschalten der Weboberfläche und ein Übersetzungs-Cache.',
          'Das Projekt wird von einer Community getragen: Die Website nennt LibreTranslate Contributors, und die Oberfläche wird über Weblate übersetzt. Der Name steht außerdem für eine kostenpflichtige gehostete API auf der Website des Projekts. Der Eintrag bei [Localhosted](https://localhosted.com/libretranslate), einem unabhängigen Verzeichnis, wird vom Projekt nicht betreut. Diese Rezension stützt sich nur auf schriftliche Quellen und umfasste keine eigenen Tests; Übersetzungsqualität und Geschwindigkeit werden daher nicht bewertet.',
          'Version 1.10.0 (24. November 2026) führte laut den [Release-Notizen](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0) Glossare ein, und die [API-Dokumentation](https://docs.libretranslate.com/guides/api_usage/) beschreibt einen Parameter `glossary` mit bis zu 200 Einträgen. Die Dokumentation beschreibt außerdem einen [MCP-Server](https://docs.libretranslate.com/guides/mcp_server/) (npm-Paket `@libretranslate/mcp`), dessen Standardadresse der gehostete Dienst [libretranslate.com](https://libretranslate.com) ist, der dort einen API-Schlüssel verlangt, und listet [Integrationen](https://docs.libretranslate.com/guides/integrations/) wie ein Discourse-Plugin und Firefox-Erweiterungen auf. PromptQuorum hat diese Seiten am 23. Dezember 2026 gelesen und keine dieser Funktionen getestet.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Die Einrichtung besteht aus einer pip-Installation, einem Befehl zum Starten des Servers und einem Browser-Tab.** Die Schritte folgen dem Schnellstart der Dokumentation.',
        ],
        numberedItems: [
          {
            title: 'Paket installieren',
            whyItMatters: 'Führen Sie `pip install libretranslate` in einer Umgebung mit Python 3.8 oder neuer aus.',
          },
          {
            title: 'Server starten',
            whyItMatters: 'Führen Sie `libretranslate` aus; standardmäßig lauscht es auf 127.0.0.1, Port 5000. Mit `--load-only en,es,fr` laden Sie weniger Sprachen und starten schneller.',
          },
          {
            title: 'Weboberfläche öffnen',
            whyItMatters: 'Rufen Sie `http://localhost:5000` im Browser auf, um Text oder Dateien zu übersetzen.',
          },
          {
            title: 'API aufrufen',
            whyItMatters: 'Senden Sie `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`; der Schnellstart zeigt die Antwort `{"translatedText":"Hola"}`.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Sprachen, Modelle und Hardware',
        content: [
          '**Standardmäßig installiert ein selbst gehostetes LibreTranslate die Unterstützung für alle verfügbaren Sprachen, und `--load-only` begrenzt, welche geladen werden.** Die [Sprachseite der Dokumentation](https://docs.libretranslate.com/guides/supported_languages/) listet 98 Sprachpaare mit Modellgrößen von 62 bis 272 MB auf, darunter je 115 MB für Englisch–Japanisch und Englisch–Koreanisch (gelesen am 23. Dezember 2026). Die Sprachliste der öffentlichen Website zeigte an diesem Tag 51 Sprachcodes. Wo es kein direktes Paar gibt, wechselt das Programm laut Dokumentation meist über Englisch, und das [README von Argos Translate](https://github.com/argosopentech/argos-translate) nennt dabei einen gewissen Qualitätsverlust. PromptQuorum hat weder Modellgrößen noch Startzeit noch Übersetzungsqualität gemessen.',
          'Die Dokumentation nennt keine Anforderungen an RAM, Speicherplatz oder CPU. [Railway](https://railway.com/deploy/libretranslate-translation), ein Hosting-Anbieter, nennt in seiner eigenen Vorlage Richtwerte (gelesen am 23. Dezember 2026): 1 vCPU, 2 GB RAM und 1 GB Speicher für 3 Sprachen; 2 vCPU, 4 GB und 3 GB für 11 Sprachen; mindestens 8 GB RAM und rund 10 GB Speicher für mehr als 30 Sprachen. Das sind Zahlen eines Dritten, nicht des Projekts, und PromptQuorum hat sie nicht getestet.',
          'GPU-Beschleunigung wird über eine eigene Docker-Compose-Datei für CUDA 12.4.1 und die NVIDIA-Docker-Laufzeit beschrieben, sodass die Kurzanleitung mit pip ohne GPU läuft. Gut zu wissen: Der Befehl `libretranslate` lauscht nur auf 127.0.0.1, nutzt vier Threads und hat keine Zeichen- oder Anfragelimits, bis Sie sie setzen. In Docker ist das anders: Das Entrypoint-Skript des Images ersetzt den Standardwert 127.0.0.1 im Container durch 0.0.0.0 (alle Schnittstellen), und die `docker-compose.yml` des Projekts bildet Port 5000:5000 ab, ohne eine Host-Adresse zu nennen (beides im Repository gelesen am 23. Dezember 2026), sodass eine Docker-Installation aus Ihrem Netzwerk erreichbar sein kann, solange Sie das nicht einschränken. Für den Produktivbetrieb empfiehlt die [Installationsanleitung](https://docs.libretranslate.com/guides/installation/) Gunicorn oder Docker, um Speicherlecks zu vermeiden.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz, Lizenz und Kosten',
        content: [
          '**Laut README ist LibreTranslate vollständig selbst gehostet und übersetzt mit der Bibliothek Argos Translate, sodass ein Server, den Sie betreiben, Text auf Ihrem eigenen Rechner übersetzt.** Ein unabhängiger Eintrag bei Localhosted weist auf den Unterschied hin: Text, der auf der öffentlichen Website eingegeben wird, geht an den gehosteten Dienst, während eine selbst gehostete Installation ihn auf Ihrem Server verarbeitet. PromptQuorum hat weder den Netzwerkverkehr noch das geprüft, was die Abhängigkeiten abrufen; dies ist die Darstellung des Projekts.',
          'Zum gehosteten Dienst sagt die [Datenschutzerklärung](https://portal.libretranslate.com/privacy.html), zuletzt aktualisiert am 23. September 2025, dass Übersetzungstexte weder gespeichert noch protokolliert werden, IP-Adressen zusammen mit API-Schlüsseln zur Missbrauchsabwehr 2 Tage lang erfasst werden, Stripe für Zahlungen genutzt wird und keine Tracking-Technologien zum Einsatz kommen; Cookies können jedoch Authentifizierungs- oder Betrugserkennungsdaten enthalten. Sie nennt eine Postanschrift in St. Petersburg, Florida, USA. Das sind Aussagen des Projekts; PromptQuorum konnte sie nicht überprüfen.',
          'Die Software ist unter der AGPL-3.0 kostenlos; diese Lizenz verpflichtet, wenn Sie sie ändern und anderen über ein Netzwerk anbieten, lesen Sie daher zuerst den Lizenztext. Eine eigene [Markenrichtlinie](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md) regelt die Verwendung des Namens. Gehostete API-Schlüssel kosten Geld: Das Portal führt drei Tarife zu 14, 29 und 58 US-Dollar pro Monat auf, keine kostenlosen Schlüssel, eine 7-tägige Geld-zurück-Garantie und ein Limit von 2.000 Zeichen pro Aufruf. Die FAQ dort sagt, dass Sie nichts bezahlen müssen und einen eigenen Server betreiben können, auch wenn ein Server mit gleicher Leistung teurer sein kann als ein Schlüssel.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile und Einschränkungen',
        columns: ['Vorteil', 'Was das im Alltag bedeutet', 'Einschränkung / Vorbehalt'],
        rows: [
          {
            Vorteil: 'Sie hosten es selbst',
            'Was das im Alltag bedeutet': 'Text kann auf Ihrem eigenen Server bleiben.',
            'Einschränkung / Vorbehalt': 'Erfordert Terminal, Python oder Docker; die Datenschutzerklärung betrifft nur den gehosteten Dienst.',
          },
          {
            Vorteil: 'Kostenlos und quelloffen',
            'Was das im Alltag bedeutet': 'AGPL-3.0-Code und keine Gebühr pro Wort.',
            'Einschränkung / Vorbehalt': 'Geänderte, über ein Netzwerk angebotene Versionen unterliegen AGPL-Pflichten.',
          },
          {
            Vorteil: 'REST-API plus Weboberfläche',
            'Was das im Alltag bedeutet': 'Ein Server bedient Ihre Apps und eine Browserseite.',
            'Einschränkung / Vorbehalt': 'API-Schlüssel, Limits und Oberfläche richten Sie selbst ein.',
          },
          {
            Vorteil: 'Offene Engine',
            'Was das im Alltag bedeutet': 'Argos-Translate-Modelle statt Google oder Azure.',
            'Einschränkung / Vorbehalt': 'Die Übersetzungsqualität wurde nicht getestet.',
          },
          {
            Vorteil: 'Optionale GPU',
            'Was das im Alltag bedeutet': 'Eine CUDA-Compose-Datei ist vorhanden.',
            'Einschränkung / Vorbehalt': 'Hier sind keine Geschwindigkeitswerte veröffentlicht.',
          },
          {
            Vorteil: 'Aktives Repository',
            'Was das im Alltag bedeutet': 'Version 1.10.0 am 24. November und 1.11.0 am 14. Dezember 2026; Commits bis 22. Dezember.',
            'Einschränkung / Vorbehalt': 'Die Notizen zu 1.11.0 nennen eine Korrektur. Neuere Commits mischen Code-Korrekturen und Oberflächenübersetzungen.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate im Vergleich zu Alternativen',
        content: [
          'Die nächsten Übersetzungstools im Verzeichnis sind die Engine, auf der LibreTranslate aufbaut, eine Pipeline für Buchübersetzung und eine iPhone-App. LTEngine aus derselben GitHub-Organisation ist nicht im Verzeichnis und steht hier, weil das README eine zu LibreTranslate kompatible API beschreibt.',
        ],
        columns: ['App', 'Plattformen', 'Preis und Lizenz', 'Rolle', 'Wichtigster Unterschied'],
        rows: [
          {
            App: 'LibreTranslate',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            Rolle: 'Übersetzungsserver und API',
            'Wichtigster Unterschied': 'Weboberfläche und REST-API auf Ihrem Server',
          },
          {
            App: '[Argos Translate](/de/power-local-llm/argos-translate-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Rolle: 'Offline-Übersetzungsbibliothek',
            'Wichtigster Unterschied': 'Die Engine; nur Python und Kommandozeile',
          },
          {
            App: '[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            Rolle: 'Buch- und Dokumentübersetzung',
            'Wichtigster Unterschied': 'Lokales oder Cloud-Sprachmodell, keine Übersetzungs-Engine',
          },
          {
            App: '[On-Device AI Translator](/de/power-local-llm/on-device-ai-translator-review)',
            Plattformen: 'iPhone',
            'Preis und Lizenz': 'Freemium, Closed Source',
            Rolle: 'Übersetzungs-App fürs Telefon',
            'Wichtigster Unterschied': 'Führt Sprachmodelle auf dem Gerät aus; eine App, kein Server',
          },
          {
            'App': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            'Plattformen': 'Selbst gehostet (Rust)',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            'Rolle': 'LLM-Übersetzungsserver',
            'Wichtigster Unterschied': 'LibreTranslate-kompatible API; LLMs über llama.cpp',
          },
        ],
        note: 'Angaben zu Plattform, Preis und Funktionen von Drittanbieter-Apps ändern sich häufig. Prüfen Sie die aktuellen Einzelheiten vor einer Entscheidung auf der Seite des jeweiligen Projekts.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen LibreTranslate geeignet ist',
        items: [
          '**Entwickler.** Die REST-API eignet sich für Skripte, Apps und Pipelines, die Übersetzung unter Ihrer Kontrolle brauchen.',
          '**Teams, die Text im Haus behalten.** Ein selbst gehosteter Server verarbeitet Text laut README auf Ihrem eigenen Rechner.',
          '**Open-Source-Nutzer.** Der AGPL-3.0-Code ist öffentlich und die Software kostet nichts.',
          '**Homelab- und Docker-Nutzer.** Wege über Docker, Compose und Helm sind dokumentiert.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen LibreTranslate nicht geeignet ist',
        items: [
          '**Wer eine App zum Doppelklicken möchte.** Es gibt kein Installationsprogramm; die Einrichtung nutzt pip oder Docker.',
          '**Leser, die belegte Qualität brauchen.** PromptQuorum hat Genauigkeit und Geschwindigkeit nicht getestet.',
          '**Wer eine kostenlose gehostete API sucht.** Das Portal bietet kostenpflichtige Tarife und keine kostenlosen Schlüssel.',
          '**Smartphone-Nutzer.** Schauen Sie stattdessen auf den On-Device AI Translator für das iPhone.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert LibreTranslate offline?',
            a: 'Das README beschreibt es als vollständig selbst gehostet, und die Website nennt es offlinefähig, daher übersetzt ein von Ihnen betriebener Server mit installierten Modellen. Die Installation braucht das Netzwerk, und PromptQuorum hat es nicht ohne Verbindung getestet.',
          },
          {
            q: 'Ist LibreTranslate dasselbe wie Argos Translate?',
            a: 'Nein. Argos Translate ist die Open-Source-Übersetzungsbibliothek, die die Engine von LibreTranslate antreibt; LibreTranslate ergänzt Weboberfläche, REST-API und Limits. Jedes ist ein eigenes Projekt.',
          },
          {
            q: 'Brauche ich einen API-Schlüssel?',
            a: 'Nicht für einen Server, den Sie selbst betreiben: Die Schlüsselprüfung ist standardmäßig aus, und `--api-keys` schaltet sie ein. Um einen Schlüssel zur Pflicht zu machen, sollen laut Dokumentation `--req-limit 0` und `--api-keys` zusammen gesetzt werden. Die gehostete API im Portal des Projekts braucht einen kostenpflichtigen Schlüssel.',
          },
          {
            q: 'Kann es Dateien übersetzen und Sprachen erkennen?',
            a: 'Die API-Referenz listet `/translate_file` und `/detect`, und die Quellsprache `auto` erkennt die Sprache. Die Einstellungen der öffentlichen Instanz, gelesen am 23. Dezember 2026, nennen diese Dateiformate: .txt, .odt, .odp, .docx, .pptx, .epub, .html, .srt und .pdf. Ein selbst gehosteter Server kann die Dateiübersetzung mit `--disable-files-translation` abschalten. Die Liste eines selbst gehosteten Servers kann abweichen. PromptQuorum hat die Formate nicht getestet.',
          },
          {
            q: 'Braucht es eine GPU?',
            a: 'Eine Anforderung wird nicht genannt. GPU-Nutzung ist über eine eigene Docker-Compose-Datei für CUDA 12.4.1 dokumentiert; der pip-Schnellstart erwähnt keine GPU.',
          },
          {
            q: 'Nutzt LibreTranslate KI?',
            a: 'LibreTranslate übersetzt mit Argos Translate, das laut seinem [README](https://github.com/argosopentech/argos-translate) OpenNMT für Übersetzungen verwendet. Dieselbe GitHub-Organisation veröffentlicht [LTEngine](https://github.com/LibreTranslate/LTEngine), das ihr README als lokale KI-Übersetzungs-API auf Basis großer Sprachmodelle über llama.cpp beschreibt, kompatibel mit LibreTranslate. PromptQuorum hat beide am 23. Dezember 2026 gelesen und keines getestet.',
          },
          {
            q: 'Wie genau ist LibreTranslate?',
            a: 'PromptQuorum hat keinen Genauigkeits-Benchmark und die Übersetzungsqualität nicht getestet. Das Argos-Translate-README nennt für Übersetzungen über eine Zwischensprache einen gewissen Qualitätsverlust. [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate), ein konkurrierender kommerzieller Anbieter, schrieb am 19. März 2026, die Genauigkeit schwanke je Sprachpaar und sei bei technischen, juristischen und ressourcenarmen Paaren weniger konstant, und ein unabhängiger [Homelab-Bericht](https://mustafa.net/tools/ai/libretranslate/) fand bei komplexen Texten eine Qualität unter den großen Cloud-Diensten. Beides sind Meinungen ohne veröffentlichte Methode, gelesen am 23. Dezember 2026. Testen Sie Ihr eigenes Sprachpaar.',
          },
          {
            q: 'Ist LibreTranslate komplett kostenlos?',
            a: 'Die Software ist unter AGPL-3.0 kostenlos, und das Selbsthosten kostet nur Ihren eigenen Server. Die gehostete API auf libretranslate.com braucht einen kostenpflichtigen Schlüssel: Das [Portal](https://portal.libretranslate.com) nennt 14, 29 und 58 US-Dollar im Monat, je Aufruf höchstens 2.000 Zeichen, und keinen kostenlosen Schlüssel (gelesen am 23. Dezember 2026; der Anbieter rechnet in US-Dollar ab). Laut Portal-FAQ kann ein Server mit gleicher Leistung mehr kosten als ein Schlüssel. Lesen Sie zuerst die Lizenz, denn die AGPL knüpft Bedingungen an Netzwerkdienste; das ist keine Rechtsberatung.',
          },
          {
            q: 'Wie lade ich LibreTranslate herunter und aktualisiere es?',
            a: 'Es gibt kein Installationsprogramm und keine Download-Seite. Laut [Dokumentation](https://docs.libretranslate.com/guides/installation/) installieren Sie es mit `pip install libretranslate` oder starten das Docker-Image und aktualisieren mit `pip install -U libretranslate` oder `docker pull libretranslate/libretranslate`; die Sprachmodelle werden separat mit `--update-models` aktualisiert. Das neueste GitHub-Release, gelesen am 23. Dezember 2026, ist 1.11.0 und hat keine angehängten Dateien. PromptQuorum hat die Update-Befehle nicht ausgeführt.',
          },
          {
            q: 'Wie viel RAM und Speicherplatz braucht LibreTranslate?',
            a: 'Die Dokumentation nennt keine Anforderung. Ihre [Sprachseite](https://docs.libretranslate.com/guides/supported_languages/) listet Modellgrößen von 62 bis 272 MB je Paar (gelesen am 23. Dezember 2026). Der Hosting-Anbieter [Railway](https://railway.com/deploy/libretranslate-translation) nennt in seiner eigenen Vorlage 2 GB RAM für 3 Sprachen, 4 GB für 11 Sprachen und mindestens 8 GB für mehr als 30 Sprachen. PromptQuorum hat den Speicherbedarf nicht gemessen.',
          },
          {
            q: 'Kann ich LibreTranslate aus Python nutzen?',
            a: 'Das Paket wird von [PyPI](https://pypi.org/project/libretranslate/) installiert und verlangt laut Dokumentation Python 3.8 oder neuer. Die [API-Dokumentation](https://docs.libretranslate.com/guides/api_usage/) listet Sprachanbindungen auf, darunter eine für Python, und jeder HTTP-Client kann den Endpunkt `/translate` aufrufen. PromptQuorum hat die Anbindungen nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'LibreTranslate passt zu Lesern, die einen kostenlosen Open-Source-Übersetzungsserver selbst hosten wollen, mit Weboberfläche für Menschen und REST-API für Software. Es hat eine AGPL-3.0-Lizenz, ein PyPI-Paket (1.11.0, veröffentlicht am 14. Dezember 2026), Docker-, Compose- und Helm-Wege, und das Repository änderte sich am 22. Dezember 2026 weiter (gelesen am 23. Dezember 2026).',
          'Die Vorbehalte betreffen Umfang und Prüfung: Es gibt kein Installationsprogramm, die Dokumentation nennt keine Hardware-Anforderungen, und PromptQuorum hat die Aussagen zu Qualität und Datenschutz nicht getestet. Die Tarife der gehosteten API sind ein separater, kostenpflichtiger Dienst. Probieren Sie vor dem Einsatz ein Sprachpaar mit einem kleinen Text aus.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LibreTranslate-Website](https://libretranslate.com) — Produktüberblick, Sprachliste und Weboberfläche.',
          '[Dokumentation](https://docs.libretranslate.com) — Schnellstart, Installation, Argumente und API-Nutzung.',
          '[GitHub-Repository](https://github.com/LibreTranslate/LibreTranslate) — README, AGPL-3.0-Lizenz, Markenrichtlinie und Commit-Verlauf.',
          '[PyPI-Projektseite](https://pypi.org/project/libretranslate/) — Version 1.11.0 und Upload-Datum.',
          '[API-Portal](https://portal.libretranslate.com) — gehostete Tarife, Preise und FAQ.',
          '[Datenschutzerklärung des gehosteten Dienstes](https://portal.libretranslate.com/privacy.html) — Datenverarbeitung und Postanschrift, zuletzt aktualisiert am 23. September 2025.',
          '[Eintrag bei Localhosted](https://localhosted.com/libretranslate) — unabhängiger Eintrag, vom Projekt nicht betreut.',
          '[GitHub-Releases](https://github.com/LibreTranslate/LibreTranslate/releases) — Versionen 1.10.0 und 1.11.0 mit Release-Notizen und Daten.',
          '[Seite zu den Sprachmodellen](https://docs.libretranslate.com/guides/supported_languages/) — Sprachpaare und Modellgrößen.',
          '[Argos-Translate-Repository](https://github.com/argosopentech/argos-translate) — README zur OpenNMT-Engine und zur Übersetzung über Zwischensprachen.',
          '[LTEngine-Repository](https://github.com/LibreTranslate/LTEngine) — README des LLM-basierten, zu LibreTranslate kompatiblen Servers.',
          '[Railway-Vorlage](https://railway.com/deploy/libretranslate-translation) — Richtwerte eines Hosting-Anbieters.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — Sicht eines konkurrierenden Anbieters zur Genauigkeit, vom 19. März 2026.',
          '[Homelab-Bericht auf mustafa.net](https://mustafa.net/tools/ai/libretranslate/) — Eindrücke eines unabhängigen Nutzers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Argos Translate Rezension](/de/power-local-llm/argos-translate-review) — die quelloffene Offline-Übersetzungsbibliothek hinter der Engine von LibreTranslate.',
          '[TranslateBooksWithLLMs Rezension](/de/power-local-llm/translate-books-with-llms-review) — ganze Bücher mit einem lokalen oder Cloud-Modell übersetzen.',
          '[On-Device AI Translator Rezension](/de/power-local-llm/on-device-ai-translator-review) — Offline-Übersetzung mit Sprachmodellen für das iPhone.',
          '[Das vollständige Local LLM Software Directory](/de/directory) — ein breiteres Verzeichnis lokaler KI-Werkzeuge über Plattformen hinweg.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-fr.webp',
    title: 'Avis sur LibreTranslate : API de traduction gratuite à héberger soi-même, avec interface web',
    seoTitle: 'Avis sur LibreTranslate : traducteur gratuit auto-hébergé',
    intro: 'LibreTranslate est un serveur de traduction automatique gratuit et open source (AGPL-3.0) : vous l\'installez avec pip ou Docker, il fournit une interface web et une API REST sur votre propre machine, et son moteur de traduction est la bibliothèque Argos Translate. Le texte est donc traduit par des modèles que vous téléchargez, et non par Google ou Azure. Le projet exploite aussi une API hébergée payante sur [libretranslate.com](https://libretranslate.com). Cet avis résume ce que disent le site, la documentation, la page PyPI, le dépôt GitHub et la politique de confidentialité du service hébergé, ce que l\'installation implique et comment LibreTranslate se situe par rapport aux autres outils de traduction de l\'annuaire.',
    metaDescription: 'Avis sur LibreTranslate : API de traduction AGPL-3.0 gratuite avec interface web à héberger soi-même, basée sur Argos Translate. pip ou Docker. Non testé.',
    twitterDescription: 'Avis sur LibreTranslate : serveur de traduction open source gratuit avec interface web et API REST. Installation, confidentialité, offres hébergées, limites, alternatives.',
    audience: 'Développeurs et équipes qui veulent héberger eux-mêmes un serveur de traduction gratuit et open source plutôt qu\'utiliser un service de traduction cloud — couvre l\'installation, les langues, la confidentialité, les offres hébergées, la maintenance, les limites et les alternatives.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'avis libretranslate',
      'libretranslate auto-hébergé',
      'libretranslate docker',
      'api libretranslate',
      'api de traduction auto-hébergée',
      'serveur de traduction open source',
      'libretranslate vs argos translate',
      'libretranslate télécharger',
      'libretranslate utilise-t-il l\'ia',
      'libretranslate configuration matérielle requise',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate est un serveur de traduction gratuit et open source (AGPL-3.0), avec interface web et API REST ; selon son README, il s\'auto-héberge et utilise le moteur Argos Translate.** Version 1.11.0 du 14 décembre 2026. D\'après des sources lues le 23 décembre 2026, sans test.',
    quickAnswerTop: {
      fr: {
        question: 'LibreTranslate est-il un outil de traduction local ?',
        answer: 'Oui, si vous l\'hébergez vous-même : le README le décrit comme entièrement auto-hébergé, et la documentation le fait tourner sur votre propre machine avec des modèles Argos Translate, de sorte que le texte reste sur votre serveur. Le site public et l\'API payante constituent en revanche le service hébergé du projet, auquel le texte est envoyé. PromptQuorum n\'a pas inspecté le trafic réseau ni testé l\'un ou l\'autre ; il s\'agit de la description du projet.',
        bullets: [
          'C\'est un serveur, pas une application de bureau : installez-le avec `pip install libretranslate` ou Docker, lancez-le, puis ouvrez `http://localhost:5000`.',
          'D\'après sa documentation, l\'API REST couvre la traduction, la détection de langue, la traduction de fichiers et la liste des langues ; aucune clé d\'API n\'est nécessaire tant que la vérification des clés n\'est pas activée.',
          'Selon la documentation, les langues sont des modèles chargés au démarrage : par défaut tous ceux disponibles, moins avec `--load-only`.',
          'L\'API hébergée est un service payant distinct, sans clé gratuite, d\'après le portail du projet.',
          'La version 1.11.0 date du 14 décembre 2026, et la documentation n\'indique aucune exigence matérielle. PromptQuorum n\'a rien testé de tout cela.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Obtenir LibreTranslate', anchor: 'get-it' },
      { label: 'LibreTranslate en bref', anchor: 'at-a-glance' },
      { label: 'Ce qu\'est LibreTranslate', anchor: 'what-is-libretranslate' },
      { label: 'Pour commencer', anchor: 'how-to-get-started' },
      { label: 'Langues, modèles et matériel', anchor: 'models-hardware' },
      { label: 'Confidentialité, licence et coût', anchor: 'privacy' },
      { label: 'Compromis : avantages et limites', anchor: 'tradeoffs' },
      { label: 'LibreTranslate face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'Qui devrait utiliser LibreTranslate', anchor: 'who-should-use' },
      { label: 'Qui ne devrait pas utiliser LibreTranslate', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures associées', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate est un serveur de traduction gratuit et open source, avec interface web et API REST, que vous hébergez vous-même selon son README et qui traduit avec le moteur open source Argos Translate.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez que vous faites tourner votre propre petit site de traduction sur votre ordinateur ou votre serveur : vous l\'installez une fois, les modèles de langue sont chargés, et vos applications ou votre navigateur lui envoient le texte au lieu d\'un service en ligne.',
          },
        ],
        items: [
          'Affirmation locale : une installation auto-hébergée traduit avec des modèles Argos Translate sur votre propre serveur ; l\'installation utilise Internet, et la documentation ne précise pas quand les modèles sont téléchargés pour la première fois.',
          `Licence et projet : AGPL-3.0, code ouvert publié par LibreTranslate Contributors sur GitHub, avec ${ST.fr('libretranslate')} étoiles.`,
          'Installation : une commande pip ou un script Docker, puis un navigateur sur le port 5000 ; c\'est un outil de terminal, pas une application à double-cliquer.',
          'Maintenance : la version 1.11.0 date du 14 décembre 2026 ([versions GitHub](https://github.com/LibreTranslate/LibreTranslate/releases), lues le 23 décembre 2026) et le dépôt a été modifié pour la dernière fois le 22 décembre 2026. Les notes de version indiquent une seule correction, pour un blocage à l\'arrêt d\'un worker Gunicorn.',
          'Lacunes : la documentation n\'indique aucune exigence matérielle (le modèle d\'un hébergeur donne des ordres de grandeur, voir plus bas), il n\'y a pas d\'installeur et cet avis ne contient aucune mesure de la qualité de traduction.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'Obtenir LibreTranslate',
        content: [
          '**LibreTranslate n\'a pas d\'installeur : vous l\'exécutez comme paquet Python ou dans Docker, un terminal est donc nécessaire.** Le démarrage rapide consiste à exécuter `pip install libretranslate` puis `libretranslate`, ce qui sert l\'interface web à l\'adresse `http://localhost:5000`.',
        ],
        columns: ['Plateforme', 'Où le trouver'],
        rows: [
          {
            Plateforme: 'Paquet Python (pip)',
            'Où le trouver': '`pip install libretranslate`, puis `libretranslate` — voir la [page PyPI](https://pypi.org/project/libretranslate/)',
          },
          {
            Plateforme: 'Docker',
            'Où le trouver': 'Clonez le dépôt, puis exécutez `./run.sh` (Linux et macOS) ou `run.bat` (Windows)',
          },
          {
            Plateforme: 'Docker avec GPU NVIDIA',
            'Où le trouver': '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            Plateforme: 'Gunicorn et Kubernetes',
            'Où le trouver': 'Commande Gunicorn et chart Helm dans le [guide d\'installation](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            Plateforme: 'Documentation',
            'Où le trouver': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            Plateforme: 'Site web',
            'Où le trouver': '[libretranslate.com](https://libretranslate.com) — aussi l\'interface web hébergée (le texte va à ce service)',
          },
          {
            Plateforme: 'Clés d\'API hébergées',
            'Où le trouver': '[portal.libretranslate.com](https://portal.libretranslate.com) — offres payantes',
          },
          {
            Plateforme: 'Politique de confidentialité',
            'Où le trouver': '[Politique de confidentialité du service hébergé](https://portal.libretranslate.com/privacy.html)',
          },
          {
            Plateforme: 'Code source',
            'Où le trouver': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) — AGPL-3.0',
          },
        ],
        note: 'Version actuelle **1.11.0**, publiée le 14 décembre 2026 ([versions GitHub](https://github.com/LibreTranslate/LibreTranslate/releases), lues le 23 décembre 2026) ; le dépôt a été modifié pour la dernière fois le 22 décembre 2026. Il faut un terminal et Python ou Docker. PromptQuorum n\'a trouvé ni .dmg, ni .exe, ni fiche de boutique, ni fichier joint aux versions. La politique de confidentialité concerne le service hébergé, pas votre propre serveur.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate en bref',
        columns: ['Attribut', 'LibreTranslate'],
        rows: [
          {
            Attribut: 'Plateforme',
            LibreTranslate: 'Python ou Docker sous macOS, Windows et Linux ; chart Helm pour Kubernetes',
          },
          {
            Attribut: 'Prix',
            LibreTranslate: 'Logiciel gratuit ; l\'API hébergée est payante',
          },
          {
            Attribut: 'Licence',
            LibreTranslate: 'AGPL-3.0, open source',
          },
          {
            Attribut: 'Exécution',
            LibreTranslate: 'Sur votre propre serveur avec des modèles Argos Translate ; un service hébergé existe aussi',
          },
          {
            Attribut: 'Interfaces',
            LibreTranslate: 'Interface web, API REST, ligne de commande',
          },
          {
            Attribut: 'Langues',
            LibreTranslate: 'Les modèles que vous chargez ; le site public listait 51 codes de langue',
          },
          {
            Attribut: 'Dernière mise à jour',
            LibreTranslate: 'Version 1.11.0 le 14 décembre 2026 ; dépôt le 22 décembre',
          },
          {
            Attribut: 'Serveur d\'API local',
            LibreTranslate: 'Oui : l\'API REST est le produit',
          },
          {
            Attribut: 'GPU',
            LibreTranslate: 'Facultatif, via un fichier Docker Compose CUDA',
          },
        ],
        note: 'Le nombre de langues vient de la liste des langues du site public, lue le 23 décembre 2026 (51 codes de langue), et change à mesure que des modèles sont ajoutés. Un serveur auto-hébergé propose les langues qu\'il a chargées. « Non indiqué » signifie inconnu, pas non pris en charge.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'Ce qu\'est LibreTranslate',
        content: [
          '**LibreTranslate est un service de traduction que vous exploitez vous-même, et non un modèle de traduction à part entière.** Le README le décrit comme une API de traduction automatique gratuite et open source, entièrement auto-hébergée et qui, contrairement à d\'autres API, ne repose pas sur des logiciels propriétaires comme Google ou Azure ; le moteur est la bibliothèque open source [Argos Translate](https://github.com/argosopentech/argos-translate), traitée séparément dans le [avis sur Argos Translate](/fr/power-local-llm/argos-translate-review). LibreTranslate y ajoute une interface web, une API REST et des limites de requêtes.',
          'La documentation de l\'API répertorie des points d\'accès pour la traduction, la détection de langue, la traduction de fichiers, la liste des langues, les suggestions et un contrôle d\'état. Une langue source `auto` détecte la langue, `format` défini sur `html` conserve le balisage et `alternatives` renvoie des candidats supplémentaires. Les réglages facultatifs comprennent des limites de caractères, des limites de débit par client, des clés d\'API, un interrupteur pour désactiver l\'interface web et un cache de traduction.',
          'Le projet est porté par une communauté : le site cite LibreTranslate Contributors, et l\'interface est traduite via Weblate. Le nom désigne aussi une API hébergée payante exploitée depuis le site du projet. La fiche sur [Localhosted](https://localhosted.com/libretranslate), un annuaire indépendant, n\'est pas revendiquée par le projet. Cet avis s\'appuie uniquement sur des sources écrites et n\'a comporté aucun essai pratique ; la qualité de traduction et la vitesse ne sont donc pas évaluées.',
          'La version 1.10.0 (24 novembre 2026) a ajouté les glossaires selon ses [notes de version](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0), et la [documentation de l\'API](https://docs.libretranslate.com/guides/api_usage/) décrit un paramètre `glossary` allant jusqu\'à 200 entrées. La documentation décrit aussi un [serveur MCP](https://docs.libretranslate.com/guides/mcp_server/) (paquet npm `@libretranslate/mcp`) dont l\'adresse par défaut est le service hébergé [libretranslate.com](https://libretranslate.com), qui y exige une clé d\'API, et répertorie des [intégrations](https://docs.libretranslate.com/guides/integrations/) comme un plugin Discourse et des extensions Firefox. PromptQuorum a lu ces pages le 23 décembre 2026 et n\'a testé aucune de ces fonctions.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Pour commencer',
        content: [
          '**La mise en place se résume à une installation pip, une commande pour démarrer le serveur et un onglet de navigateur.** Les étapes suivent le démarrage rapide de la documentation.',
        ],
        numberedItems: [
          {
            title: 'Installer le paquet',
            whyItMatters: 'Exécutez `pip install libretranslate` dans un environnement avec Python 3.8 ou ultérieur.',
          },
          {
            title: 'Démarrer le serveur',
            whyItMatters: 'Exécutez `libretranslate` ; il écoute par défaut sur 127.0.0.1, port 5000. Ajoutez `--load-only en,es,fr` pour charger moins de langues et démarrer plus vite.',
          },
          {
            title: 'Ouvrir l\'interface web',
            whyItMatters: 'Rendez-vous sur `http://localhost:5000` pour traduire du texte ou des fichiers.',
          },
          {
            title: 'Appeler l\'API',
            whyItMatters: 'Envoyez `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es` ; le démarrage rapide montre la réponse `{"translatedText":"Hola"}`.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Langues, modèles et matériel',
        content: [
          '**Par défaut, un LibreTranslate auto-hébergé installe la prise en charge de toutes les langues disponibles, et `--load-only` limite celles qui sont chargées.** La [page des langues de la documentation](https://docs.libretranslate.com/guides/supported_languages/) liste 98 paires de langues avec des modèles de 62 à 272 Mo, dont 115 Mo chacun pour l\'anglais vers le japonais et l\'anglais vers le coréen (lue le 23 décembre 2026). La liste des langues du site public comptait ce jour-là 51 codes de langue. Quand il n\'existe pas de paire directe, la documentation indique que le programme passe en général par l\'anglais, et le [README d\'Argos Translate](https://github.com/argosopentech/argos-translate) signale une certaine perte de qualité. PromptQuorum n\'a mesuré ni la taille des modèles, ni le temps de démarrage, ni la qualité de traduction.',
          'La documentation n\'indique aucune exigence de RAM, de disque ou de processeur. [Railway](https://railway.com/deploy/libretranslate-translation), un hébergeur, donne dans son propre modèle des ordres de grandeur (lus le 23 décembre 2026) : 1 vCPU, 2 Go de RAM et 1 Go de stockage pour 3 langues ; 2 vCPU, 4 Go et 3 Go pour 11 langues ; au moins 8 Go de RAM et environ 10 Go de stockage pour plus de 30 langues. Ce sont des chiffres d\'un tiers, pas du projet, et PromptQuorum ne les a pas testés.',
          'L\'accélération GPU est décrite avec un fichier Docker Compose distinct pour CUDA 12.4.1 et l\'environnement d\'exécution Docker NVIDIA, si bien que le démarrage rapide avec pip fonctionne sans GPU. À savoir : la commande `libretranslate` n\'écoute que sur 127.0.0.1, utilise quatre threads et n\'a aucune limite de caractères ou de requêtes tant que vous n\'en définissez pas. Dans Docker, c\'est différent : le script d\'entrée de l\'image remplace la valeur par défaut 127.0.0.1 par 0.0.0.0 (toutes les interfaces) dans le conteneur, et le fichier `docker-compose.yml` du projet associe le port 5000:5000 sans indiquer d\'adresse d\'hôte (les deux lus dans le dépôt le 23 décembre 2026) ; une installation Docker peut donc être joignable depuis votre réseau tant que vous ne la restreignez pas. En production, le [guide d\'installation](https://docs.libretranslate.com/guides/installation/) recommande Gunicorn ou Docker pour éviter les fuites de mémoire.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité, licence et coût',
        content: [
          '**Selon le README, LibreTranslate est entièrement auto-hébergé et traduit avec la bibliothèque Argos Translate : un serveur que vous exploitez traduit donc le texte sur votre propre machine.** Une fiche indépendante sur Localhosted souligne la différence : le texte saisi sur le site public est envoyé au service hébergé, alors qu\'un déploiement auto-hébergé le traite sur votre serveur. PromptQuorum n\'a examiné ni le trafic réseau ni ce que récupèrent les dépendances ; il s\'agit de la description du projet.',
          'Pour le service hébergé, la [politique de confidentialité](https://portal.libretranslate.com/privacy.html), mise à jour le 23 septembre 2025, indique qu\'il ne stocke ni ne journalise les textes traduits, qu\'il enregistre les adresses IP avec les clés d\'API pendant 2 jours pour prévenir les abus, qu\'il utilise Stripe pour les paiements et aucune technologie de suivi, même si des cookies peuvent contenir des données d\'authentification ou de détection de fraude. Elle donne une adresse postale à Saint-Pétersbourg, en Floride, aux États-Unis. Ce sont des déclarations du projet ; PromptQuorum n\'a pas pu les vérifier.',
          'Le logiciel est gratuit sous AGPL-3.0, licence qui impose des obligations si vous le modifiez et le proposez à d\'autres via un réseau : lisez donc d\'abord le texte de la licence ; une [politique de marque](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md) distincte encadre l\'usage du nom. Les clés d\'API hébergées sont payantes : le portail affiche trois offres à 14, 29 et 58 dollars US par mois, aucune clé gratuite, une garantie de remboursement de 7 jours et une limite de 2 000 caractères par appel. Sa FAQ indique que vous n\'avez rien à payer et pouvez héberger votre propre serveur, même si en exploiter un de performance équivalente peut coûter plus cher qu\'une clé.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages et limites',
        columns: ['Avantage', 'Ce que cela donne en pratique', 'Limite / réserve'],
        rows: [
          {
            Avantage: 'Vous l\'hébergez',
            'Ce que cela donne en pratique': 'Le texte peut rester sur votre propre serveur.',
            'Limite / réserve': 'Exige un terminal, Python ou Docker ; la politique de confidentialité ne couvre que le service hébergé.',
          },
          {
            Avantage: 'Gratuit et open source',
            'Ce que cela donne en pratique': 'Code AGPL-3.0 et aucun tarif au mot.',
            'Limite / réserve': 'Les versions modifiées proposées via un réseau impliquent des obligations AGPL.',
          },
          {
            Avantage: 'API REST et interface web',
            'Ce que cela donne en pratique': 'Un serveur sert vos applications et une page de navigateur.',
            'Limite / réserve': 'Vous configurez vous-même les clés d\'API, les limites et l\'interface.',
          },
          {
            Avantage: 'Moteur ouvert',
            'Ce que cela donne en pratique': 'Modèles Argos Translate plutôt que Google ou Azure.',
            'Limite / réserve': 'La qualité de traduction n\'a pas été testée.',
          },
          {
            Avantage: 'GPU facultatif',
            'Ce que cela donne en pratique': 'Un fichier Compose CUDA est fourni.',
            'Limite / réserve': 'Aucune mesure de vitesse n\'est publiée ici.',
          },
          {
            Avantage: 'Dépôt actif',
            'Ce que cela donne en pratique': 'Version 1.10.0 le 24 novembre et 1.11.0 le 14 décembre 2026 ; commits jusqu\'au 22 décembre.',
            'Limite / réserve': 'Les notes de 1.11.0 indiquent une correction. Les commits récents mêlent corrections de code et traductions de l\'interface.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate face aux alternatives',
        content: [
          'Les outils de traduction les plus proches dans l\'annuaire sont le moteur sur lequel repose LibreTranslate, un pipeline de traduction de livres et une application iPhone. LTEngine, de la même organisation GitHub, n\'est pas dans l\'annuaire et figure ici parce que son README décrit une API compatible avec LibreTranslate.',
        ],
        columns: ['Application', 'Plateformes', 'Prix et licence', 'Rôle', 'Différence clé'],
        rows: [
          {
            Application: 'LibreTranslate',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Rôle': 'Serveur de traduction et API',
            'Différence clé': 'Interface web et API REST sur votre serveur',
          },
          {
            Application: '[Argos Translate](/fr/power-local-llm/argos-translate-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix et licence': 'Gratuit, MIT',
            'Rôle': 'Bibliothèque de traduction hors ligne',
            'Différence clé': 'Son moteur ; Python et ligne de commande seulement',
          },
          {
            Application: '[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Rôle': 'Traduction de livres et documents',
            'Différence clé': 'Modèle de langage local ou cloud, pas un moteur de traduction',
          },
          {
            Application: '[On-Device AI Translator](/fr/power-local-llm/on-device-ai-translator-review)',
            Plateformes: 'iPhone',
            'Prix et licence': 'Freemium, code fermé',
            'Rôle': 'Application de traduction mobile',
            'Différence clé': 'Exécute des modèles de langage sur l\'appareil ; une appli, pas un serveur',
          },
          {
            'Application': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            'Plateformes': 'Auto-hébergé (Rust)',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Rôle': 'Serveur de traduction LLM',
            'Différence clé': 'API compatible LibreTranslate ; LLM via llama.cpp',
          },
        ],
        note: 'Les détails de plateforme, de prix et de fonctionnalités des applications tierces changent fréquemment. Vérifiez les informations actuelles sur la page de chaque projet avant de décider.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser LibreTranslate',
        items: [
          '**Les développeurs.** L\'API REST convient aux scripts, applications et pipelines qui ont besoin d\'une traduction sous votre contrôle.',
          '**Les équipes qui gardent le texte en interne.** Un serveur auto-hébergé traite le texte sur votre propre machine, selon le README.',
          '**Les utilisateurs d\'open source.** Le code AGPL-3.0 est public et le logiciel ne coûte rien.',
          '**Les adeptes du homelab et de Docker.** Les voies Docker, Compose et Helm sont documentées.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui ne devrait pas utiliser LibreTranslate',
        items: [
          '**Ceux qui veulent une application à double-cliquer.** Il n\'y a pas d\'installeur ; la mise en place passe par pip ou Docker.',
          '**Les lecteurs qui ont besoin d\'une qualité démontrée.** PromptQuorum n\'a testé ni la précision ni la vitesse.',
          '**Ceux qui cherchent une API hébergée gratuite.** Le portail propose des offres payantes et aucune clé gratuite.',
          '**Les utilisateurs de téléphone.** Voyez plutôt On-Device AI Translator pour iPhone.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LibreTranslate fonctionne-t-il hors ligne ?',
            a: 'Le README le décrit comme entièrement auto-hébergé et le site le dit capable de fonctionner hors ligne ; un serveur que vous exploitez traduit donc avec les modèles installés. L\'installation nécessite le réseau, et PromptQuorum ne l\'a pas testé déconnecté.',
          },
          {
            q: 'LibreTranslate est-il identique à Argos Translate ?',
            a: 'Non. Argos Translate est la bibliothèque de traduction open source qui alimente le moteur de LibreTranslate ; LibreTranslate y ajoute l\'interface web, l\'API REST et les limites. Chacun est un projet distinct.',
          },
          {
            q: 'Ai-je besoin d\'une clé d\'API ?',
            a: 'Pas pour un serveur que vous exécutez vous-même : la vérification des clés est désactivée par défaut, et `--api-keys` l\'active. Pour rendre une clé obligatoire, la documentation indique de définir `--req-limit 0` avec `--api-keys`. L\'API hébergée du portail du projet exige une clé payante.',
          },
          {
            q: 'Peut-il traduire des fichiers et détecter les langues ?',
            a: 'La référence de l\'API liste `/translate_file` et `/detect`, et la source `auto` détecte la langue. Les paramètres de l\'instance publique, lus le 23 décembre 2026, indiquent ces formats de fichier : .txt, .odt, .odp, .docx, .pptx, .epub, .html, .srt et .pdf. Un serveur auto-hébergé peut désactiver la traduction de fichiers avec `--disable-files-translation`. La liste d\'un serveur auto-hébergé peut différer. PromptQuorum n\'a pas testé les formats.',
          },
          {
            q: 'A-t-il besoin d\'un GPU ?',
            a: 'Aucune exigence n\'est indiquée. L\'usage du GPU est documenté via un fichier Docker Compose distinct pour CUDA 12.4.1 ; le démarrage rapide avec pip ne mentionne aucun GPU.',
          },
          {
            q: 'LibreTranslate utilise-t-il l\'IA ?',
            a: 'LibreTranslate traduit avec Argos Translate, qui, d\'après son [README](https://github.com/argosopentech/argos-translate), utilise OpenNMT pour les traductions. La même organisation GitHub publie [LTEngine](https://github.com/LibreTranslate/LTEngine), que son README décrit comme une API de traduction par IA locale reposant sur de grands modèles de langage via llama.cpp et compatible avec LibreTranslate. PromptQuorum a lu les deux le 23 décembre 2026 et n\'en a testé aucun.',
          },
          {
            q: 'LibreTranslate est-il précis ?',
            a: 'PromptQuorum n\'a pas de mesure de précision et n\'a pas testé la qualité de traduction. Le README d\'Argos Translate indique qu\'une traduction par une langue intermédiaire fait perdre un peu de qualité. [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate), un éditeur commercial concurrent, a écrit le 19 mars 2026 que la précision varie selon la paire de langues et qu\'elle est moins régulière pour les paires techniques, juridiques et peu dotées, et un [compte rendu de homelab](https://mustafa.net/tools/ai/libretranslate/) indépendant juge la qualité inférieure à celle des grands services cloud pour les textes complexes. Ce sont deux opinions sans méthode publiée, lues le 23 décembre 2026. Testez votre propre paire de langues.',
          },
          {
            q: 'LibreTranslate est-il entièrement gratuit ?',
            a: 'Le logiciel est gratuit sous AGPL-3.0, et l\'auto-hébergement ne coûte que votre propre serveur. L\'API hébergée de libretranslate.com exige une clé payante : le [portail](https://portal.libretranslate.com) affiche 14, 29 et 58 dollars US par mois, avec 2 000 caractères maximum par appel et aucune clé gratuite (lu le 23 décembre 2026 ; facturé par l\'éditeur en dollars US). La FAQ du portail indique qu\'un serveur de même performance peut coûter plus cher qu\'une clé. Lisez d\'abord la licence, car l\'AGPL impose des conditions aux services réseau ; ceci n\'est pas un conseil juridique.',
          },
          {
            q: 'Comment télécharger et mettre à jour LibreTranslate ?',
            a: 'Il n\'y a ni installeur ni page de téléchargement. D\'après la [documentation](https://docs.libretranslate.com/guides/installation/), on l\'installe avec `pip install libretranslate` ou l\'image Docker, et on le met à jour avec `pip install -U libretranslate` ou `docker pull libretranslate/libretranslate` ; les modèles de langue se mettent à jour séparément avec `--update-models`. La dernière version GitHub lue le 23 décembre 2026 est la 1.11.0 et n\'a pas de fichiers joints. PromptQuorum n\'a pas exécuté les commandes de mise à jour.',
          },
          {
            q: 'De combien de RAM et d\'espace disque LibreTranslate a-t-il besoin ?',
            a: 'La documentation n\'indique aucune exigence. Sa [page des langues](https://docs.libretranslate.com/guides/supported_languages/) liste des modèles de 62 à 272 Mo par paire (lue le 23 décembre 2026). L\'hébergeur [Railway](https://railway.com/deploy/libretranslate-translation) indique dans son propre modèle 2 Go de RAM pour 3 langues, 4 Go pour 11 langues et au moins 8 Go pour plus de 30 langues. PromptQuorum n\'a pas mesuré la consommation de mémoire.',
          },
          {
            q: 'Puis-je utiliser LibreTranslate depuis Python ?',
            a: 'Le paquet s\'installe depuis [PyPI](https://pypi.org/project/libretranslate/) et demande Python 3.8 ou plus récent selon la documentation. La [documentation de l\'API](https://docs.libretranslate.com/guides/api_usage/) liste des liaisons de langage, dont une pour Python, et tout client HTTP peut appeler le point d\'accès `/translate`. PromptQuorum n\'a pas testé les liaisons.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'LibreTranslate convient à qui veut héberger soi-même un serveur de traduction gratuit et open source, avec une interface web pour les personnes et une API REST pour les logiciels. Il a une licence AGPL-3.0, un paquet PyPI (1.11.0, publié le 14 décembre 2026), des voies Docker, Compose et Helm, et le dépôt évoluait encore le 22 décembre 2026 (lu le 23 décembre 2026).',
          'Les réserves portent sur le périmètre et la vérification : il n\'y a pas d\'installeur, la documentation n\'indique aucune exigence matérielle, et PromptQuorum n\'a pas testé les affirmations sur la qualité et la confidentialité. Les offres de l\'API hébergée forment un service payant distinct. Avant de construire dessus, essayez une paire de langues avec un petit texte.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de LibreTranslate](https://libretranslate.com) — présentation du produit, liste des langues et interface web.',
          '[Documentation](https://docs.libretranslate.com) — démarrage rapide, installation, arguments et utilisation de l\'API.',
          '[Dépôt GitHub](https://github.com/LibreTranslate/LibreTranslate) — README, licence AGPL-3.0, politique de marque et historique des commits.',
          '[Page du projet sur PyPI](https://pypi.org/project/libretranslate/) — version 1.11.0 et date de mise en ligne.',
          '[Portail de l\'API](https://portal.libretranslate.com) — offres hébergées, prix et FAQ.',
          '[Politique de confidentialité du service hébergé](https://portal.libretranslate.com/privacy.html) — traitement des données et adresse postale, mise à jour le 23 septembre 2025.',
          '[Fiche Localhosted](https://localhosted.com/libretranslate) — fiche indépendante, non revendiquée par le projet.',
          '[Versions GitHub](https://github.com/LibreTranslate/LibreTranslate/releases) — versions 1.10.0 et 1.11.0 avec notes de version et dates.',
          '[Page des modèles de langue](https://docs.libretranslate.com/guides/supported_languages/) — paires de langues et tailles des modèles.',
          '[Dépôt d\'Argos Translate](https://github.com/argosopentech/argos-translate) — README sur le moteur OpenNMT et la traduction par langue intermédiaire.',
          '[Dépôt LTEngine](https://github.com/LibreTranslate/LTEngine) — README du serveur à base de LLM compatible avec LibreTranslate.',
          '[Modèle Railway](https://railway.com/deploy/libretranslate-translation) — ordres de grandeur d\'un hébergeur.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — point de vue d\'un éditeur concurrent sur la précision, daté du 19 mars 2026.',
          '[Compte rendu de homelab sur mustafa.net](https://mustafa.net/tools/ai/libretranslate/) — impressions d\'un utilisateur indépendant.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Argos Translate](/fr/power-local-llm/argos-translate-review) — la bibliothèque de traduction hors ligne open source derrière le moteur de LibreTranslate.',
          '[Avis sur TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review) — traduire des livres entiers avec un modèle local ou cloud.',
          '[Avis sur On-Device AI Translator](/fr/power-local-llm/on-device-ai-translator-review) — traduction hors ligne par modèle de langage pour iPhone.',
          '[L\'annuaire complet des logiciels de LLM locaux](/fr/directory) — un annuaire plus large d\'outils d\'IA locale, toutes plateformes confondues.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-ja.webp',
    title: 'LibreTranslateレビュー：自分でホストできる無料の翻訳APIとWebインターフェース',
    seoTitle: 'LibreTranslateレビュー：無料のセルフホスト翻訳',
    intro: 'LibreTranslateは、無料のオープンソース（AGPL-3.0）機械翻訳サーバーです。pipまたはDockerでインストールすると、自分のマシン上でWebインターフェースとREST APIが動き、翻訳エンジンにはArgos Translateライブラリが使われます。つまり、GoogleやAzureではなく、ダウンロードしたモデルがテキストを翻訳します。プロジェクトは[libretranslate.com](https://libretranslate.com)で有料のホスト型APIも運営しています。このレビューでは、公式サイト、ドキュメント、PyPIページ、GitHubリポジトリ、ホスト型サービスのプライバシーポリシーの記載、インストールの手間、ディレクトリ内の他の翻訳ツールとの比較をまとめます。',
    metaDescription: 'LibreTranslateのレビュー：Argos Translateを使う、自分でホストできる無料のAGPL-3.0翻訳APIとWeb UI。pipまたはDockerで導入、有料のホスト型プランあり。未テスト。',
    twitterDescription: 'LibreTranslateのレビュー：WebインターフェースとREST APIを備えた無料のオープンソース翻訳サーバー。導入、プライバシー、ホスト型プラン、制約、代替ツール。',
    audience: 'クラウド翻訳サービスの代わりに、無料のオープンソース翻訳サーバーを自分でホストしたい開発者やチーム向け。導入、言語、プライバシー、ホスト型プラン、メンテナンス、制約、代替ツールを扱います。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'libretranslate レビュー',
      'libretranslate セルフホスト',
      'libretranslate docker',
      'libretranslate api',
      'セルフホスト 翻訳api',
      'オープンソース 翻訳サーバー',
      'libretranslate argos translate 違い',
      'libretranslate ダウンロード',
      'libretranslate 精度',
      'libretranslate 必要スペック',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslateは、WebインターフェースとREST APIを備えた無料のオープンソース（AGPL-3.0）翻訳サーバーで、READMEによれば自分でホストし、Argos Translateエンジンで動きます。** バージョン1.11.0は2026年12月14日付です。2026年12月23日に読み取った文書に基づき、テストはしていません。',
    quickAnswerTop: {
      ja: {
        question: 'LibreTranslateはローカルで動く翻訳ツールですか？',
        answer: '自分でホストする場合はそうです。READMEは完全なセルフホスト型と説明し、ドキュメントでも自分のマシン上でArgos Translateのモデルを使って動かすため、テキストは自分のサーバーに留まります。一方、公開サイトと有料APIはプロジェクトのホスト型サービスで、テキストはそのサービスに送られます。PromptQuorumはネットワーク通信を調べておらず、どちらも試していないため、これはプロジェクト自身の説明です。',
        bullets: [
          'デスクトップアプリではなくサーバーです。`pip install libretranslate`またはDockerでインストールして起動し、`http://localhost:5000`を開きます。',
          'ドキュメントによれば、REST APIは翻訳、言語検出、ファイル翻訳、言語一覧を備え、キー確認を有効にしない限りAPIキーは不要です。',
          'ドキュメントによれば、言語は起動時に読み込まれるモデルで、既定では利用可能なものすべてを読み込み、`--load-only`で絞り込めます。',
          'プロジェクトのポータルによれば、ホスト型APIは別の有料サービスで、無料キーはありません。',
          'バージョン1.11.0は2026年12月14日付で、ドキュメントにハードウェア要件の記載はありません。PromptQuorumはこれらをテストしていません。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'LibreTranslateの入手方法', anchor: 'get-it' },
      { label: 'LibreTranslateの概要', anchor: 'at-a-glance' },
      { label: 'LibreTranslateとは', anchor: 'what-is-libretranslate' },
      { label: '使い始める', anchor: 'how-to-get-started' },
      { label: '言語、モデル、ハードウェア', anchor: 'models-hardware' },
      { label: 'プライバシー、ライセンス、費用', anchor: 'privacy' },
      { label: 'トレードオフ：利点と制約', anchor: 'tradeoffs' },
      { label: 'LibreTranslateと代替ツールの比較', anchor: 'vs-alternatives' },
      { label: 'LibreTranslateが向いている人', anchor: 'who-should-use' },
      { label: 'LibreTranslateが向かない人', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslateは、WebインターフェースとREST APIを備えた無料のオープンソース翻訳サーバーで、READMEによれば自分でホストし、オープンソースのArgos Translateエンジンで翻訳します。',
          },
          {
            type: 'plain-terms',
            text: '自分のパソコンやサーバーで小さな翻訳サイトを動かすイメージです。一度インストールして言語モデルを読み込めば、アプリやブラウザはオンラインサービスの代わりにそこへテキストを送ります。',
          },
        ],
        items: [
          'ローカルに関する記載：セルフホスト型の導入では、自分のサーバー上でArgos Translateのモデルを使って翻訳します。インストールにはインターネットが必要で、モデルを最初にダウンロードする時期はドキュメントに記載がありません。',
          `ライセンスとプロジェクト：AGPL-3.0。LibreTranslate ContributorsがGitHubでコードを公開しており、スターは${ST.ja('libretranslate')}件です。`,
          '導入：pipコマンド1つかDockerスクリプトで済み、その後ブラウザでポート5000を開きます。ダブルクリックで入れるアプリではなく、ターミナルで使うツールです。',
          'メンテナンス：バージョン1.11.0は2026年12月14日付（[GitHubのリリース](https://github.com/LibreTranslate/LibreTranslate/releases)、2026年12月23日に読み取り）で、リポジトリの最終更新は2026年12月22日です。リリースノートに載っている修正は、Gunicornワーカーの終了時にハングする問題への1件です。',
          '不明な点：ドキュメントにハードウェア要件の記載がなく（ホスティング事業者のテンプレートが目安を示しています。後述）、インストーラーもなく、このレビューでは翻訳品質のベンチマークもありません。',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'LibreTranslateの入手方法',
        content: [
          '**LibreTranslateにはインストーラーがなく、PythonパッケージまたはDockerで動かすため、ターミナルが必要です。** クイックスタートは`pip install libretranslate`を実行してから`libretranslate`を実行する方法で、Webインターフェースが`http://localhost:5000`で起動します。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'Pythonパッケージ（pip）',
            '入手先': '`pip install libretranslate`の後に`libretranslate`を実行。[PyPIページ](https://pypi.org/project/libretranslate/)を参照',
          },
          {
            'プラットフォーム': 'Docker',
            '入手先': 'リポジトリをクローンし、`./run.sh`（LinuxとmacOS）または`run.bat`（Windows）を実行',
          },
          {
            'プラットフォーム': 'NVIDIA GPU対応のDocker',
            '入手先': '`docker compose -f docker-compose.cuda.yml up -d --build`（CUDA 12.4.1）',
          },
          {
            'プラットフォーム': 'GunicornとKubernetes',
            '入手先': 'GunicornのコマンドとHelmチャートは[インストールガイド](https://docs.libretranslate.com/guides/installation/)に記載',
          },
          {
            'プラットフォーム': 'ドキュメント',
            '入手先': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[libretranslate.com](https://libretranslate.com)。ホスト型Webインターフェースも兼ねる（テキストは同サービスへ送信）',
          },
          {
            'プラットフォーム': 'ホスト型APIキー',
            '入手先': '[portal.libretranslate.com](https://portal.libretranslate.com)。有料プラン',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[ホスト型サービスのプライバシーポリシー](https://portal.libretranslate.com/privacy.html)',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate)。AGPL-3.0',
          },
        ],
        note: '現在のバージョンは**1.11.0**で、2026年12月14日にリリースされました（[GitHubのリリース](https://github.com/LibreTranslate/LibreTranslate/releases)、2026年12月23日に読み取り）。リポジトリの最終更新は2026年12月22日です。ターミナルとPythonまたはDockerが必要です。PromptQuorumは.dmg、.exe、ストアの掲載ページ、リリース添付ファイルを見つけられませんでした。プライバシーポリシーはホスト型サービスに関するもので、自分のサーバーには適用されません。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslateの概要',
        columns: ['項目', 'LibreTranslate'],
        rows: [
          {
            '項目': 'プラットフォーム',
            LibreTranslate: 'macOS、Windows、LinuxでPythonまたはDocker。KubernetesはHelmチャート',
          },
          {
            '項目': '価格',
            LibreTranslate: 'ソフトウェアは無料。ホスト型APIは有料',
          },
          {
            '項目': 'ライセンス',
            LibreTranslate: 'AGPL-3.0（オープンソース）',
          },
          {
            '項目': '動作場所',
            LibreTranslate: '自分のサーバー上でArgos Translateのモデルを使用。ホスト型サービスもあり',
          },
          {
            '項目': 'インターフェース',
            LibreTranslate: 'Webインターフェース、REST API、コマンドライン',
          },
          {
            '項目': '対応言語',
            LibreTranslate: '読み込んだモデル。公開サイトの言語コードは51件',
          },
          {
            '項目': '最終更新',
            LibreTranslate: '1.11.0は2026年12月14日、リポジトリは12月22日に更新',
          },
          {
            '項目': 'ローカルAPIサーバー',
            LibreTranslate: 'あり。REST APIが製品そのもの',
          },
          {
            '項目': 'GPU',
            LibreTranslate: '任意。CUDA用のDocker Composeファイルで利用',
          },
        ],
        note: '言語数は2026年12月23日に読み取った公開サイトの言語一覧（言語コード51個）に基づき、モデルが追加されると変わります。セルフホストのサーバーは読み込んだ言語を提供します。記載のない項目は未対応ではなく不明を意味します。',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'LibreTranslateとは',
        content: [
          '**LibreTranslateは自分で運用する翻訳サービスであり、独自の翻訳モデルではありません。** READMEは、完全にセルフホスト型の無料オープンソース機械翻訳APIであり、他のAPIと違ってGoogleやAzureのような独自ソフトウェアに依存しないと説明しています。エンジンはオープンソースの[Argos Translate](https://github.com/argosopentech/argos-translate)ライブラリで、[Argos Translateのレビュー](/ja/power-local-llm/argos-translate-review)で別途取り上げています。LibreTranslateはその上にWebインターフェース、REST API、リクエスト制限を加えています。',
          'APIドキュメントには、翻訳、言語検出、ファイル翻訳、言語一覧、提案、ヘルスチェックのエンドポイントが載っています。ソース言語に`auto`を指定すると言語を検出し、`format`を`html`にするとマークアップを保持し、`alternatives`で追加の候補を返します。任意の設定として、文字数制限、クライアントごとのレート制限、APIキー、Webインターフェースを無効にするスイッチ、翻訳キャッシュがあります。',
          'プロジェクトはコミュニティによって作られており、サイトにはLibreTranslate Contributorsと記載され、インターフェースはWeblateで翻訳されています。この名前は、プロジェクト自身のサイトから運営される有料のホスト型APIにも使われています。独立したディレクトリ[Localhosted](https://localhosted.com/libretranslate)の掲載は、プロジェクトが管理しているものではありません。このレビューは文書化された情報源のみに基づき、実機での検証は行っていないため、翻訳品質と速度は評価していません。',
          'バージョン1.10.0（2026年11月24日）では、[リリースノート](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0)によれば用語集が追加され、[APIドキュメント](https://docs.libretranslate.com/guides/api_usage/)には最大200件のエントリを指定できる`glossary`パラメーターが記載されています。ドキュメントにはさらに[MCPサーバー](https://docs.libretranslate.com/guides/mcp_server/)（npmパッケージ`@libretranslate/mcp`）の説明があり、その既定の接続先はホスト型の[libretranslate.com](https://libretranslate.com)でAPIキーが必要です。また[連携](https://docs.libretranslate.com/guides/integrations/)として、DiscourseプラグインやFirefox拡張機能などが挙げられています。PromptQuorumはこれらのページを2026年12月23日に読み取り、いずれの機能もテストしていません。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '使い始める',
        content: [
          '**セットアップは、pipでのインストール、サーバーを起動するコマンド1つ、ブラウザのタブ1つです。** 手順はドキュメントのクイックスタートに沿っています。',
        ],
        numberedItems: [
          {
            title: 'パッケージをインストールする',
            whyItMatters: 'Python 3.8以降の環境で`pip install libretranslate`を実行します。',
          },
          {
            title: 'サーバーを起動する',
            whyItMatters: '`libretranslate`を実行します。既定では127.0.0.1のポート5000で待ち受けます。`--load-only en,ja`を付けると読み込む言語が減り、起動が速くなります。ドキュメントの言語ページには、英語と日本語の相互のモデル（112〜115 MB）が載っています。',
          },
          {
            title: 'Webインターフェースを開く',
            whyItMatters: 'ブラウザで`http://localhost:5000`を開き、テキストやファイルを翻訳します。',
          },
          {
            title: 'APIを呼び出す',
            whyItMatters: '`curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`を送信します。クイックスタートには応答として`{"translatedText":"Hola"}`が示されています。',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: '言語、モデル、ハードウェア',
        content: [
          '**既定では、セルフホストのLibreTranslateは利用可能なすべての言語のサポートをインストールし、`--load-only`で読み込む言語を絞れます。** [ドキュメントの言語ページ](https://docs.libretranslate.com/guides/supported_languages/)には98の言語ペアとモデルサイズ（62〜272 MB）が載っており、英語から日本語、英語から韓国語はそれぞれ115 MBです（2026年12月23日に読み取り）。同日の公開サイトの言語一覧には言語コードが51個ありました。直接のペアがない場合、ドキュメントによればプログラムは通常は英語を経由し、[Argos TranslateのREADME](https://github.com/argosopentech/argos-translate)はその際に品質がいくらか下がると述べています。PromptQuorumはモデルサイズ、起動時間、翻訳品質を測定していません。',
          'ドキュメントにRAM、ディスク、CPUの要件の記載はありません。ホスティング事業者の[Railway](https://railway.com/deploy/libretranslate-translation)は、自社のテンプレートで次の目安を示しています（2026年12月23日に読み取り）：3言語で1 vCPU、RAM 2 GB、ストレージ1 GB、11言語で2 vCPU、4 GB、3 GB、30言語超でRAM 8 GB以上とストレージ約10 GB。これは第三者の数値でありプロジェクトのものではなく、PromptQuorumはテストしていません。',
          'GPUによる高速化は、CUDA 12.4.1とNVIDIA Dockerランタイム向けの別のDocker Composeファイルで説明されているため、pipのクイックスタートはGPUなしで動きます。知っておきたい既定値：`libretranslate`コマンドは127.0.0.1でのみ待ち受け、スレッドは4つで、設定するまで文字数やリクエスト数の制限はありません。Dockerでは異なります。イメージのエントリポイントスクリプトが、コンテナ内で既定の127.0.0.1を0.0.0.0（すべてのインターフェース）に置き換え、プロジェクトの`docker-compose.yml`はホストのアドレスを指定せずにポート5000:5000を割り当てています（どちらもリポジトリで2026年12月23日に読み取り）。そのため、制限しない限り、Dockerでの導入はネットワークから到達できる場合があります。本番運用については、[インストールガイド](https://docs.libretranslate.com/guides/installation/)がメモリリークを避けるためにGunicornまたはDockerでの実行を勧めています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー、ライセンス、費用',
        content: [
          '**READMEによれば、LibreTranslateは完全にセルフホスト型で、Argos Translateライブラリで翻訳するため、自分で運用するサーバーでは翻訳が自分のマシン上で行われます。** 独立した掲載であるLocalhostedは違いを指摘しています。公開サイトに入力したテキストはホスト型サービスに送られ、セルフホストの導入では自分のサーバーで処理されます。PromptQuorumはネットワーク通信や依存ライブラリが取得する内容を調べていないため、これはプロジェクト自身の説明です。',
          'ホスト型サービスについて、[プライバシーポリシー](https://portal.libretranslate.com/privacy.html)（2025年9月23日更新）は、翻訳テキストを保存もログ記録もしないこと、不正利用防止のためIPアドレスをAPIキーとともに2日間記録すること、決済にStripeを使うこと、トラッキング技術を使わないこと（ただしCookieに認証や不正検知のデータが含まれる場合があること）を述べています。住所として米国フロリダ州セントピーターズバーグの郵送先が記載されています。これらはプロジェクト自身の記載で、PromptQuorumは検証できていません。',
          'ソフトウェアはAGPL-3.0で無料です。このライセンスは、改変してネットワーク経由で他者に提供する場合に義務を伴うため、事前にライセンス本文を読んでください。名称の使用には別の[商標ポリシー](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md)があります。ホスト型APIキーは有料で、ポータルには月額14米ドル、29米ドル、58米ドルの3つのプラン、無料キーなし、7日間の返金保証、1回の呼び出しにつき2,000文字の上限が記載されています。ポータルのFAQは、料金を払う必要はなく自分のサーバーをホストできるとしつつ、同等の性能のサーバーを運用するほうがキーより高くつく場合があるとも述べています。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ：利点と制約',
        columns: ['利点', '実際の使用では', '制約・注意点'],
        rows: [
          {
            '利点': '自分でホストする',
            '実際の使用では': 'テキストを自分のサーバーに留められる。',
            '制約・注意点': 'ターミナルとPythonまたはDockerが必要。プライバシーポリシーはホスト型のみが対象。',
          },
          {
            '利点': '無料でオープンソース',
            '実際の使用では': 'AGPL-3.0のコードで、単語ごとの料金はない。',
            '制約・注意点': '改変版をネットワーク経由で提供するとAGPLの義務が生じる。',
          },
          {
            '利点': 'REST APIとWebインターフェース',
            '実際の使用では': '1台のサーバーでアプリとブラウザ画面の両方に対応。',
            '制約・注意点': 'APIキー、制限、インターフェースは自分で設定する。',
          },
          {
            '利点': 'オープンなエンジン',
            '実際の使用では': 'GoogleやAzureではなくArgos Translateのモデル。',
            '制約・注意点': '翻訳品質は未テスト。',
          },
          {
            '利点': '任意のGPU',
            '実際の使用では': 'CUDA用のComposeファイルが用意されている。',
            '制約・注意点': 'ここでは速度の数値を公表していない。',
          },
          {
            '利点': '活発なリポジトリ',
            '実際の使用では': '1.10.0は11月24日、1.11.0は2026年12月14日にリリース。コミットは12月22日まで。',
            '制約・注意点': '1.11.0のノートに載る修正は1件。最近のコミットにはコード修正とインターフェース翻訳が混在。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslateと代替ツールの比較',
        content: [
          'ディレクトリで最も近い翻訳ツールは、LibreTranslateの土台となるエンジン、書籍翻訳パイプライン、iPhoneアプリです。同じGitHub組織のLTEngineはディレクトリにはありませんが、READMEがLibreTranslate互換のAPIを説明しているため掲載しています。',
        ],
        columns: ['アプリ', '対応', '価格とライセンス', '役割', '主な違い'],
        rows: [
          {
            'アプリ': 'LibreTranslate',
            '対応': 'Mac、Windows、Linux、セルフホスト',
            '価格とライセンス': '無料、AGPL-3.0',
            '役割': '翻訳サーバーとAPI',
            '主な違い': '自分のサーバーでWeb UIとREST API',
          },
          {
            'アプリ': '[Argos Translate](/ja/power-local-llm/argos-translate-review)',
            '対応': 'Mac、Windows、Linux',
            '価格とライセンス': '無料、MIT',
            '役割': 'オフライン翻訳ライブラリ',
            '主な違い': 'エンジン本体。PythonとCLIのみ',
          },
          {
            'アプリ': '[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)',
            '対応': 'Mac、Windows、Linux',
            '価格とライセンス': '無料、AGPL-3.0',
            '役割': '書籍・文書の翻訳',
            '主な違い': '翻訳エンジンではなくローカル/クラウドLLM',
          },
          {
            'アプリ': '[On-Device AI Translator](/ja/power-local-llm/on-device-ai-translator-review)',
            '対応': 'iPhone',
            '価格とライセンス': 'フリーミアム、クローズドソース',
            '役割': 'スマホ向け翻訳アプリ',
            '主な違い': '端末上で言語モデルを実行。サーバーではなくアプリ',
          },
          {
            'アプリ': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            '対応': 'セルフホスト（Rust）',
            '価格とライセンス': '無料、AGPL-3.0',
            '役割': 'LLM翻訳サーバー',
            '主な違い': 'LibreTranslate互換API。llama.cppでLLM利用',
          },
        ],
        note: 'サードパーティ製アプリのプラットフォーム、価格、機能は頻繁に変わります。決める前に各プロジェクトのページで最新情報を確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'LibreTranslateが向いている人',
        items: [
          '**開発者。** REST APIは、自分で管理できる翻訳が必要なスクリプト、アプリ、パイプラインに向いています。',
          '**テキストを社内に留めたいチーム。** READMEによれば、セルフホストのサーバーは自分のマシン上でテキストを処理します。',
          '**オープンソース利用者。** AGPL-3.0のコードは公開されており、ソフトウェアは無料です。',
          '**ホームラボやDockerのユーザー。** Docker、Compose、Helmの手順が文書化されています。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'LibreTranslateが向かない人',
        items: [
          '**ダブルクリックで使えるアプリが欲しい人。** インストーラーはなく、セットアップはpipかDockerです。',
          '**実証された品質が必要な人。** PromptQuorumは精度と速度をテストしていません。',
          '**無料のホスト型APIが欲しい人。** ポータルは有料プランのみで、無料キーはありません。',
          '**スマホで使いたい人。** 代わりにiPhone向けのOn-Device AI Translatorを検討してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LibreTranslateはオフラインで動きますか？',
            a: 'READMEは完全なセルフホスト型と説明し、サイトもオフライン対応と述べているため、自分で運用するサーバーはインストール済みのモデルで翻訳します。インストールにはネットワークが必要で、PromptQuorumは切断状態では試していません。',
          },
          {
            q: 'LibreTranslateはArgos Translateと同じものですか？',
            a: 'いいえ。Argos TranslateはLibreTranslateのエンジンを支えるオープンソースの翻訳ライブラリで、LibreTranslateはWebインターフェース、REST API、制限機能を加えたものです。それぞれ別のプロジェクトです。',
          },
          {
            q: 'APIキーは必要ですか？',
            a: '自分で運用するサーバーでは不要です。キー確認は既定でオフで、`--api-keys`でオンにできます。キーを必須にするには、ドキュメントによれば`--req-limit 0`を`--api-keys`と併せて設定します。プロジェクトのポータルのホスト型APIには有料キーが必要です。',
          },
          {
            q: 'ファイル翻訳や言語検出はできますか？',
            a: 'APIリファレンスには`/translate_file`と`/detect`があり、ソースを`auto`にすると言語を検出します。2026年12月23日に読み取った公開インスタンスの設定には、.txt、.odt、.odp、.docx、.pptx、.epub、.html、.srt、.pdfのファイル形式が挙げられています。セルフホストのサーバーでは`--disable-files-translation`でファイル翻訳をオフにできます。セルフホストのサーバーでは一覧が異なる場合があります。PromptQuorumはこれらの形式をテストしていません。',
          },
          {
            q: 'GPUは必要ですか？',
            a: '要件は記載されていません。GPUの利用はCUDA 12.4.1向けの別のDocker Composeファイルで説明されており、pipのクイックスタートにGPUへの言及はありません。',
          },
          {
            q: 'LibreTranslateはAIを使っていますか？',
            a: 'LibreTranslateはArgos Translateで翻訳し、その[README](https://github.com/argosopentech/argos-translate)によればArgos Translateは翻訳にOpenNMTを使っています。同じGitHub組織は[LTEngine](https://github.com/LibreTranslate/LTEngine)も公開しており、そのREADMEはllama.cpp経由の大規模言語モデルを使うローカルAI翻訳APIで、LibreTranslateと互換だと説明しています。PromptQuorumは両方を2026年12月23日に読み取り、どちらもテストしていません。',
          },
          {
            q: 'LibreTranslateの精度はどのくらいですか？',
            a: 'PromptQuorumには精度のベンチマークがなく、翻訳品質もテストしていません。Argos TranslateのREADMEは、中間言語を経由する翻訳では品質がいくらか下がると述べています。競合の商用ベンダーである[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate)は2026年3月19日に、精度は言語ペアによって異なり、技術・法務・リソースの少ないペアでは安定しないと書いており、独立した[ホームラボの記事](https://mustafa.net/tools/ai/libretranslate/)は複雑な文章では大手クラウドサービスより品質が低いと述べています。どちらも公開された手法のない意見で、2026年12月23日に読み取りました。お使いの言語ペアで試してください。',
          },
          {
            q: 'LibreTranslateは完全に無料ですか？',
            a: 'ソフトウェアはAGPL-3.0で無料で、セルフホストにかかるのは自分のサーバー費用だけです。libretranslate.comのホスト型APIは有料キーが必要で、[ポータル](https://portal.libretranslate.com)には月額14米ドル、29米ドル、58米ドル、1回の呼び出しにつき2,000文字の上限、無料キーなしと記載されています（2026年12月23日に読み取り。ベンダーが米ドルで請求）。ポータルのFAQは、同じ性能のサーバーを運用する費用がキー1つより高くなることがあると述べています。AGPLはネットワークサービスに条件を課すため、先にライセンスを読んでください。これは法的助言ではありません。',
          },
          {
            q: 'LibreTranslateをダウンロードして更新するには？',
            a: 'インストーラーもダウンロードページもありません。[ドキュメント](https://docs.libretranslate.com/guides/installation/)によれば、`pip install libretranslate`で導入するかDockerイメージを実行し、`pip install -U libretranslate`または`docker pull libretranslate/libretranslate`で更新します。言語モデルは`--update-models`で別に更新します。2026年12月23日に読み取った最新のGitHubリリースは1.11.0で、添付ファイルはありません。PromptQuorumは更新コマンドを実行していません。',
          },
          {
            q: 'LibreTranslateに必要なRAMとディスク容量は？',
            a: 'ドキュメントに要件の記載はありません。[言語ページ](https://docs.libretranslate.com/guides/supported_languages/)にはペアごとに62〜272 MBのモデルサイズが載っています（2026年12月23日に読み取り）。ホスティング事業者の[Railway](https://railway.com/deploy/libretranslate-translation)は自社テンプレートで、3言語でRAM 2 GB、11言語で4 GB、30言語超で8 GB以上としています。PromptQuorumはメモリ使用量を測定していません。',
          },
          {
            q: 'LibreTranslateをPythonから使えますか？',
            a: 'パッケージは[PyPI](https://pypi.org/project/libretranslate/)から導入でき、ドキュメントによればPython 3.8以降が必要です。[APIドキュメント](https://docs.libretranslate.com/guides/api_usage/)には、Python用を含む言語バインディングが載っており、どのHTTPクライアントからでも`/translate`エンドポイントを呼び出せます。PromptQuorumはバインディングをテストしていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '無料のオープンソース翻訳サーバーを自分でホストし、人向けのWebインターフェースとソフトウェア向けのREST APIを使いたい人にLibreTranslateは向いています。AGPL-3.0ライセンス、PyPIパッケージ（2026年12月14日リリースの1.11.0）、Docker、Compose、Helmの導入手順があり、リポジトリは2026年12月22日にも更新されていました（2026年12月23日に読み取り）。',
          '注意点は範囲と検証です。インストーラーがなく、ドキュメントにハードウェア要件の記載がなく、品質とプライバシーに関する記述はPromptQuorumがテストしていません。ホスト型APIのプランは別の有料サービスです。使い始める前に、小さなテキストで言語ペアを1つ試してください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[LibreTranslate公式サイト](https://libretranslate.com)：製品概要、言語一覧、Webインターフェース。',
          '[ドキュメント](https://docs.libretranslate.com)：クイックスタート、インストール、引数、APIの使い方。',
          '[GitHubリポジトリ](https://github.com/LibreTranslate/LibreTranslate)：README、AGPL-3.0ライセンス、商標ポリシー、コミット履歴。',
          '[PyPIのプロジェクトページ](https://pypi.org/project/libretranslate/) — バージョン1.11.0とアップロード日。',
          '[APIポータル](https://portal.libretranslate.com)：ホスト型プラン、価格、FAQ。',
          '[ホスト型サービスのプライバシーポリシー](https://portal.libretranslate.com/privacy.html)：データの扱いと郵送先住所（2025年9月23日更新）。',
          '[Localhostedの掲載](https://localhosted.com/libretranslate)：プロジェクトが管理していない独立した掲載。',
          '[GitHubのリリース](https://github.com/LibreTranslate/LibreTranslate/releases) — バージョン1.10.0と1.11.0のリリースノートと日付。',
          '[言語モデルのページ](https://docs.libretranslate.com/guides/supported_languages/) — 言語ペアとモデルサイズ。',
          '[Argos Translateのリポジトリ](https://github.com/argosopentech/argos-translate) — OpenNMTエンジンと中間言語経由の翻訳に関するREADME。',
          '[LTEngineのリポジトリ](https://github.com/LibreTranslate/LTEngine) — LLMベースでLibreTranslate互換のサーバーのREADME。',
          '[Railwayのテンプレート](https://railway.com/deploy/libretranslate-translation) — ホスティング事業者の目安の数値。',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — 競合ベンダーの精度に関する見解、2026年3月19日付。',
          '[mustafa.netのホームラボの記事](https://mustafa.net/tools/ai/libretranslate/) — 独立したユーザーの印象。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review)：LibreTranslateのエンジンを支えるオープンソースのオフライン翻訳ライブラリ。',
          '[TranslateBooksWithLLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review)：ローカルまたはクラウドのモデルで書籍を丸ごと翻訳する。',
          '[On-Device AI Translatorレビュー](/ja/power-local-llm/on-device-ai-translator-review)：iPhone向けのオフライン言語モデル翻訳。',
          '[ローカルLLMソフトウェア総合ディレクトリ](/ja/directory)：プラットフォームをまたいだローカルAIツールの幅広いディレクトリ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-zh.webp',
    title: 'LibreTranslate点评：可自行托管的免费翻译API与网页界面',
    seoTitle: 'LibreTranslate点评：免费自托管的翻译服务器',
    intro: 'LibreTranslate 是一个免费、开源（AGPL-3.0）的机器翻译服务器：你可以用 pip 或 Docker 安装，它会在你自己的机器上提供网页界面和 REST API，翻译引擎是 Argos Translate 库，因此文本由你下载的模型翻译，而不是由 Google 或 Azure 翻译。该项目还在 [libretranslate.com](https://libretranslate.com) 运营一项付费托管 API。本点评汇总官网、文档、PyPI 页面、GitHub 仓库和托管服务隐私政策的说明，介绍安装需要做什么，并与目录中的其他翻译工具作比较。',
    metaDescription: 'LibreTranslate点评：基于 Argos Translate、可自行托管的免费 AGPL-3.0 翻译 API 与网页界面，pip 或 Docker 安装，另有付费托管方案。未做实测。',
    twitterDescription: 'LibreTranslate点评：带网页界面和 REST API 的免费开源翻译服务器。安装、隐私、托管方案、局限与替代品。',
    audience: '希望自行托管免费开源翻译服务器、而不是使用云翻译服务的开发者和团队——涵盖安装、语言、隐私、托管方案、维护、局限和替代品。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'libretranslate 点评',
      'libretranslate 自托管',
      'libretranslate docker',
      'libretranslate api',
      '自托管翻译 api',
      '开源翻译服务器',
      'libretranslate 对比 argos translate',
      'libretranslate 下载',
      'libretranslate 是否使用 AI',
      'libretranslate 硬件要求',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate 是带网页界面和 REST API 的免费开源（AGPL-3.0）翻译服务器；据其 README，它由你自行托管，使用 Argos Translate 引擎。** 1.11.0 版发布于 2026 年 12 月 14 日。内容基于 2026 年 12 月 23 日读取的书面资料，未做实测。',
    quickAnswerTop: {
      zh: {
        question: 'LibreTranslate 是本地翻译工具吗？',
        answer: '自行托管时是：README 称它完全自托管，文档也是在你自己的机器上用 Argos Translate 模型运行，因此文本留在你的服务器上。公开网站和付费 API 则是该项目的托管服务，文本会发送到该服务。PromptQuorum 没有检查网络流量，也没有测试其中任何一种，所以这是项目自己的说法。',
        bullets: [
          '它是服务器，不是桌面应用：用 `pip install libretranslate` 或 Docker 安装并启动，然后打开 `http://localhost:5000`。',
          '据其文档，REST API 涵盖翻译、语言检测、文件翻译和语言列表；除非开启密钥检查，否则不需要 API 密钥。',
          '据文档，语言是启动时加载的模型：默认加载全部可用语言，可用 `--load-only` 减少。',
          '据项目的门户页面，托管 API 是另一项付费服务，没有免费密钥。',
          '1.11.0 版发布于 2026 年 12 月 14 日，文档没有写明硬件要求。PromptQuorum 没有测试其中任何内容。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: '获取 LibreTranslate', anchor: 'get-it' },
      { label: 'LibreTranslate 概览', anchor: 'at-a-glance' },
      { label: 'LibreTranslate 是什么', anchor: 'what-is-libretranslate' },
      { label: '如何开始', anchor: 'how-to-get-started' },
      { label: '语言、模型与硬件', anchor: 'models-hardware' },
      { label: '隐私、许可与费用', anchor: 'privacy' },
      { label: '取舍：优点与局限', anchor: 'tradeoffs' },
      { label: 'LibreTranslate 与替代品对比', anchor: 'vs-alternatives' },
      { label: '适合使用 LibreTranslate 的人', anchor: 'who-should-use' },
      { label: '不适合使用 LibreTranslate 的人', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate 是带网页界面和 REST API 的免费开源翻译服务器，据 README 称由你自行托管，并用开源的 Argos Translate 引擎翻译。',
          },
          {
            type: 'plain-terms',
            text: '可以把它想成在你自己的电脑或服务器上运行一个小型翻译网站：安装一次，加载语言模型，之后你的应用或浏览器把文本发给它，而不是发给在线服务。',
          },
        ],
        items: [
          '本地说法：自托管安装会在你自己的服务器上用 Argos Translate 模型翻译；安装需要联网，文档没有说明模型何时首次下载。',
          `许可与项目：AGPL-3.0，代码由 LibreTranslate Contributors 在 GitHub 上公开，共有 ${ST.zh('libretranslate')} 个星标。`,
          '安装：一条 pip 命令或一个 Docker 脚本，然后在浏览器打开 5000 端口；它是终端工具，不是双击安装的应用。',
          '维护：1.11.0 版发布于 2026 年 12 月 14 日（[GitHub 发布页](https://github.com/LibreTranslate/LibreTranslate/releases)，2026 年 12 月 23 日读取），仓库最近一次变更在 2026 年 12 月 22 日。发布说明只列出一项修复，针对 Gunicorn 工作进程退出时卡住的问题。',
          '空白：文档没有写明硬件要求（托管服务商的模板给出了参考配置，见下文），没有安装程序，本点评也没有对翻译质量做基准测试。',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: '获取 LibreTranslate',
        content: [
          '**LibreTranslate 没有安装程序：你需要以 Python 包或 Docker 方式运行，因此必须使用终端。** 快速入门是先运行 `pip install libretranslate`，再运行 `libretranslate`，网页界面会在 `http://localhost:5000` 提供。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'Python 包（pip）',
            '获取方式': '`pip install libretranslate`，然后运行 `libretranslate`——见 [PyPI 页面](https://pypi.org/project/libretranslate/)',
          },
          {
            '平台': 'Docker',
            '获取方式': '克隆仓库，然后运行 `./run.sh`（Linux 和 macOS）或 `run.bat`（Windows）',
          },
          {
            '平台': '带 NVIDIA GPU 的 Docker',
            '获取方式': '`docker compose -f docker-compose.cuda.yml up -d --build`（CUDA 12.4.1）',
          },
          {
            '平台': 'Gunicorn 与 Kubernetes',
            '获取方式': 'Gunicorn 命令和 Helm chart 见[安装指南](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            '平台': '文档',
            '获取方式': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            '平台': '官网',
            '获取方式': '[libretranslate.com](https://libretranslate.com)——同时是托管网页界面（文本会发送到该服务）',
          },
          {
            '平台': '托管 API 密钥',
            '获取方式': '[portal.libretranslate.com](https://portal.libretranslate.com)——付费方案',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[托管服务的隐私政策](https://portal.libretranslate.com/privacy.html)',
          },
          {
            '平台': '源代码',
            '获取方式': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate)——AGPL-3.0',
          },
        ],
        note: '当前版本为 **1.11.0**，发布于 2026 年 12 月 14 日（[GitHub 发布页](https://github.com/LibreTranslate/LibreTranslate/releases)，2026 年 12 月 23 日读取）；仓库最近一次变更在 2026 年 12 月 22 日。需要终端以及 Python 或 Docker。PromptQuorum 没有找到 .dmg、.exe、应用商店页面或发布附件。隐私政策针对托管服务，不适用于你自己的服务器。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate 概览',
        columns: ['属性', 'LibreTranslate'],
        rows: [
          {
            '属性': '平台',
            LibreTranslate: 'macOS、Windows 和 Linux 上的 Python 或 Docker；Kubernetes 提供 Helm chart',
          },
          {
            '属性': '价格',
            LibreTranslate: '软件免费；托管 API 付费',
          },
          {
            '属性': '许可',
            LibreTranslate: 'AGPL-3.0，开源',
          },
          {
            '属性': '运行位置',
            LibreTranslate: '在你自己的服务器上使用 Argos Translate 模型；另有托管服务',
          },
          {
            '属性': '界面',
            LibreTranslate: '网页界面、REST API、命令行',
          },
          {
            '属性': '语言',
            LibreTranslate: '你加载的模型；公开网站列出 51 个语言代码',
          },
          {
            '属性': '最近更新',
            LibreTranslate: '1.11.0 于 2026 年 12 月 14 日发布；仓库 12 月 22 日有变更',
          },
          {
            '属性': '本地 API 服务器',
            LibreTranslate: '是：REST API 就是产品本身',
          },
          {
            '属性': 'GPU',
            LibreTranslate: '可选，通过 CUDA 版 Docker Compose 文件',
          },
        ],
        note: '语言数量来自 2026 年 12 月 23 日读取的公开网站语言列表（51 个语言代码），会随模型增加而变化。自托管服务器提供它已加载的语言。未提及的项目表示未知，而不是不支持。',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'LibreTranslate 是什么',
        content: [
          '**LibreTranslate 是你自己运行的翻译服务，本身不是一个翻译模型。** README 称它是免费开源的机器翻译 API，完全自托管，并且与其他 API 不同，不依赖 Google 或 Azure 之类的专有软件；引擎是开源的 [Argos Translate](https://github.com/argosopentech/argos-translate) 库，PromptQuorum 在 [Argos Translate 点评](/zh/power-local-llm/argos-translate-review)中单独介绍。LibreTranslate 在其上增加了网页界面、REST API 和请求限制。',
          'API 文档列出了翻译、语言检测、文件翻译、语言列表、建议和健康检查等接口。把源语言设为 `auto` 可自动检测语言，把 `format` 设为 `html` 可保留标记，`alternatives` 会返回更多候选译文。可选设置包括字符数限制、按客户端的速率限制、API 密钥、关闭网页界面的开关和翻译缓存。',
          '该项目由社区共建：网站署名为 LibreTranslate Contributors，界面通过 Weblate 翻译。这个名称也用于项目自己网站运营的付费托管 API。独立目录 [Localhosted](https://localhosted.com/libretranslate) 上的条目并非由项目方认领。本点评只依据书面资料，没有亲自实测，因此不评价翻译质量和速度。',
          '据[发布说明](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0)，1.10.0 版（2026 年 11 月 24 日）加入了术语表，[API 文档](https://docs.libretranslate.com/guides/api_usage/)描述了最多可含 200 个条目的 `glossary` 参数。文档还介绍了 [MCP 服务器](https://docs.libretranslate.com/guides/mcp_server/)（npm 包 `@libretranslate/mcp`），其默认地址是托管服务 [libretranslate.com](https://libretranslate.com)，在那里需要 API 密钥，并列出了 Discourse 插件和 Firefox 扩展等[集成](https://docs.libretranslate.com/guides/integrations/)。PromptQuorum 于 2026 年 12 月 23 日读取了这些页面，没有测试其中任何功能。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始',
        content: [
          '**设置过程就是一次 pip 安装、一条启动服务器的命令和一个浏览器标签页。** 步骤依据文档中的快速入门。',
        ],
        numberedItems: [
          {
            title: '安装软件包',
            whyItMatters: '在 Python 3.8 或更高版本的环境中运行 `pip install libretranslate`。',
          },
          {
            title: '启动服务器',
            whyItMatters: '运行 `libretranslate`；默认监听 127.0.0.1 的 5000 端口。加上 `--load-only en,es,fr` 可以少加载语言，启动更快。',
          },
          {
            title: '打开网页界面',
            whyItMatters: '在浏览器中访问 `http://localhost:5000`，翻译文本或文件。',
          },
          {
            title: '调用 API',
            whyItMatters: '发送 `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`；快速入门给出的返回结果是 `{"translatedText":"Hola"}`。',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: '语言、模型与硬件',
        content: [
          '**默认情况下，自托管的 LibreTranslate 会安装所有可用语言的支持，`--load-only` 可限制加载哪些语言。**文档的[语言页面](https://docs.libretranslate.com/guides/supported_languages/)列出 98 个语言对，模型大小为 62 至 272 MB，其中英语到日语、英语到韩语各为 115 MB（2026 年 12 月 23 日读取）。当天公开网站的语言列表有 51 个语言代码。没有直接语言对时，文档说程序通常会经由英语中转，[Argos Translate 的 README](https://github.com/argosopentech/argos-translate) 指出这会损失一些质量。PromptQuorum 没有测量模型大小、启动时间或翻译质量。',
          '文档没有写明内存、磁盘或 CPU 要求。托管服务商 [Railway](https://railway.com/deploy/libretranslate-translation) 在自己的模板中给出了参考配置（2026 年 12 月 23 日读取）：3 种语言需要 1 个 vCPU、2 GB 内存和 1 GB 存储；11 种语言需要 2 个 vCPU、4 GB 和 3 GB；30 多种语言需要至少 8 GB 内存和约 10 GB 存储。这些是第三方的数字，不是项目本身的，PromptQuorum 没有测试。',
          'GPU 加速通过面向 CUDA 12.4.1 和 NVIDIA Docker 运行时的单独 Docker Compose 文件说明，因此 pip 快速入门无需 GPU 即可运行。需要了解的默认值：`libretranslate` 命令只监听 127.0.0.1，使用四个线程，在你设置之前没有字符数或请求数限制。Docker 中则不同：镜像的入口脚本会在容器内把默认的 127.0.0.1 替换为 0.0.0.0（所有网络接口），项目的 `docker-compose.yml` 映射 5000:5000 端口且未指定主机地址（两者均于 2026 年 12 月 23 日在仓库中读取），因此除非你加以限制，Docker 安装可能可以从你的网络访问。生产环境中，[安装指南](https://docs.libretranslate.com/guides/installation/)建议使用 Gunicorn 或 Docker，以避免内存泄漏。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私、许可与费用',
        content: [
          '**据 README，LibreTranslate 完全自托管，并使用 Argos Translate 库翻译，因此你自己运行的服务器会在你自己的机器上翻译文本。** 独立目录 Localhosted 指出了区别：在公开网站输入的文本会发送到托管服务，而自托管部署在你的服务器上处理文本。PromptQuorum 没有检查网络流量，也没有检查依赖项会获取什么，所以这是项目自己的说法。',
          '关于托管服务，[隐私政策](https://portal.libretranslate.com/privacy.html)（2025 年 9 月 23 日更新）称其不存储也不记录翻译文本，会把 IP 地址与 API 密钥一起记录 2 天以防滥用，使用 Stripe 处理付款，不使用跟踪技术，但 Cookie 可能包含身份验证或欺诈检测数据。政策中给出了美国佛罗里达州圣彼得堡的邮寄地址。这些是项目自己的声明，PromptQuorum 无法验证。',
          '软件在 AGPL-3.0 下免费；如果你修改后通过网络提供给他人，该许可证会带来相应义务，请先阅读许可证文本；名称的使用另有[商标政策](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md)。托管 API 密钥需要付费：门户列出三个方案，每月 $14、$29 和 $58，没有免费密钥，提供 7 天退款保证，每次调用限 2,000 个字符。门户的 FAQ 称你无需付费，可以自己托管服务器，但要达到同等性能，自建服务器的成本可能高于购买一个密钥。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '取舍：优点与局限',
        columns: ['优点', '实际使用中意味着什么', '局限 / 注意事项'],
        rows: [
          {
            '优点': '自行托管',
            '实际使用中意味着什么': '文本可以留在你自己的服务器上。',
            '局限 / 注意事项': '需要终端、Python 或 Docker；隐私政策只涵盖托管服务。',
          },
          {
            '优点': '免费且开源',
            '实际使用中意味着什么': 'AGPL-3.0 代码，没有按字数收费。',
            '局限 / 注意事项': '通过网络提供修改版需承担 AGPL 义务。',
          },
          {
            '优点': 'REST API 加网页界面',
            '实际使用中意味着什么': '一台服务器同时服务你的应用和浏览器页面。',
            '局限 / 注意事项': 'API 密钥、限制和界面都要自己配置。',
          },
          {
            '优点': '开放引擎',
            '实际使用中意味着什么': '使用 Argos Translate 模型，而非 Google 或 Azure。',
            '局限 / 注意事项': '翻译质量未经测试。',
          },
          {
            '优点': '可选 GPU',
            '实际使用中意味着什么': '提供 CUDA 版 Compose 文件。',
            '局限 / 注意事项': '此处没有公布速度数据。',
          },
          {
            '优点': '仓库活跃',
            '实际使用中意味着什么': '1.10.0 于 11 月 24 日、1.11.0 于 12 月 14 日发布；提交持续到 12 月 22 日。',
            '局限 / 注意事项': '1.11.0 的说明只列一项修复。近期提交既有代码修复，也有界面翻译。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate 与替代品对比',
        content: [
          '目录中最接近的翻译工具是 LibreTranslate 所基于的引擎、一条书籍翻译流水线和一款 iPhone 应用。同一 GitHub 组织的 LTEngine 不在目录中，列在这里是因为其 README 描述了与 LibreTranslate 兼容的 API。',
        ],
        columns: ['应用', '平台', '价格与许可', '定位', '主要区别'],
        rows: [
          {
            '应用': 'LibreTranslate',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格与许可': '免费，AGPL-3.0',
            '定位': '翻译服务器与 API',
            '主要区别': '在自己服务器上提供网页界面和 REST API',
          },
          {
            '应用': '[Argos Translate](/zh/power-local-llm/argos-translate-review)',
            '平台': 'Mac、Windows、Linux',
            '价格与许可': '免费，MIT',
            '定位': '离线翻译库',
            '主要区别': '即其引擎；仅限 Python 和命令行',
          },
          {
            '应用': '[TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)',
            '平台': 'Mac、Windows、Linux',
            '价格与许可': '免费，AGPL-3.0',
            '定位': '图书与文档翻译',
            '主要区别': '本地或云端语言模型，不是翻译引擎',
          },
          {
            '应用': '[On-Device AI Translator](/zh/power-local-llm/on-device-ai-translator-review)',
            '平台': 'iPhone',
            '价格与许可': '免费增值，闭源',
            '定位': '手机翻译应用',
            '主要区别': '在设备上运行语言模型；是应用，不是服务器',
          },
          {
            '应用': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            '平台': '自托管（Rust）',
            '价格与许可': '免费，AGPL-3.0',
            '定位': 'LLM 翻译服务器',
            '主要区别': '兼容 LibreTranslate 的 API；经 llama.cpp 用 LLM',
          },
        ],
        note: '第三方应用的平台、价格和功能细节经常变化。决定之前，请到各项目自己的页面核实最新信息。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合使用 LibreTranslate 的人',
        items: [
          '**开发者。** REST API 适合需要自主掌控翻译的脚本、应用和流水线。',
          '**希望文本留在内部的团队。** 据 README，自托管服务器在你自己的机器上处理文本。',
          '**开源用户。** AGPL-3.0 代码公开，软件免费。',
          '**家庭实验室和 Docker 用户。** Docker、Compose 和 Helm 的部署方式均有文档。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '不适合使用 LibreTranslate 的人',
        items: [
          '**想要双击即用应用的人。** 没有安装程序，安装需要 pip 或 Docker。',
          '**需要经过验证的质量的读者。** PromptQuorum 没有测试准确度或速度。',
          '**想要免费托管 API 的人。** 门户只有付费方案，没有免费密钥。',
          '**手机用户。** 请改看适用于 iPhone 的 On-Device AI Translator。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LibreTranslate 可以离线使用吗？',
            a: 'README 称它完全自托管，网站也说可离线运行，因此你自己运行的服务器使用已安装的模型翻译。安装需要联网，PromptQuorum 没有在断网状态下测试。',
          },
          {
            q: 'LibreTranslate 和 Argos Translate 一样吗？',
            a: '不一样。Argos Translate 是为 LibreTranslate 引擎提供支持的开源翻译库；LibreTranslate 在其上增加了网页界面、REST API 和限制功能。两者是各自独立的项目。',
          },
          {
            q: '需要 API 密钥吗？',
            a: '自己运行的服务器不需要：密钥检查默认关闭，用 `--api-keys` 开启。要让密钥成为必需，文档说应同时设置 `--req-limit 0` 和 `--api-keys`。项目门户的托管 API 需要付费密钥。',
          },
          {
            q: '能翻译文件和检测语言吗？',
            a: 'API 参考列出了 `/translate_file` 和 `/detect`，源语言设为 `auto` 即可检测语言。2026 年 12 月 23 日读取的公开实例设置列出了这些文件格式：.txt、.odt、.odp、.docx、.pptx、.epub、.html、.srt 和 .pdf。自托管服务器可用 `--disable-files-translation` 关闭文件翻译。自托管服务器的列表可能不同。PromptQuorum 没有测试这些格式。',
          },
          {
            q: '需要 GPU 吗？',
            a: '没有写明要求。GPU 的使用通过面向 CUDA 12.4.1 的另一个 Docker Compose 文件说明；pip 快速入门没有提到 GPU。',
          },
          {
            q: 'LibreTranslate 使用 AI 吗？',
            a: 'LibreTranslate 通过 Argos Translate 翻译，据其 [README](https://github.com/argosopentech/argos-translate)，Argos Translate 使用 OpenNMT 进行翻译。同一 GitHub 组织还发布 [LTEngine](https://github.com/LibreTranslate/LTEngine)，其 README 称它是经 llama.cpp 使用大语言模型、与 LibreTranslate 兼容的本地 AI 翻译 API。PromptQuorum 于 2026 年 12 月 23 日读取了两者，均未测试。',
          },
          {
            q: 'LibreTranslate 的准确度如何？',
            a: 'PromptQuorum 没有准确度基准，也没有测试翻译质量。Argos Translate 的 README 指出，经由中间语言翻译会损失一些质量。竞争对手的商业厂商 [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) 在 2026 年 3 月 19 日写道，准确度因语言对而异，在技术、法律和低资源语言对上不够稳定；一篇独立的[家庭实验室文章](https://mustafa.net/tools/ai/libretranslate/)则认为复杂文本的质量低于大型云服务。两者都是没有公开方法的意见，读取于 2026 年 12 月 23 日。请用你自己的语言对试一试。',
          },
          {
            q: 'LibreTranslate 完全免费吗？',
            a: '软件按 AGPL-3.0 免费，自托管只需承担你自己的服务器成本。libretranslate.com 的托管 API 需要付费密钥：[门户](https://portal.libretranslate.com)列出每月 $14、$29 和 $58，每次调用限 2,000 个字符，没有免费密钥（2026 年 12 月 23 日读取；由厂商以美元计费）。门户的 FAQ 称，同等性能的服务器成本可能高于一个密钥。请先阅读许可证，因为 AGPL 对网络服务附有条件；这不构成法律意见。',
          },
          {
            q: '如何下载和更新 LibreTranslate？',
            a: '没有安装程序，也没有下载页面。据[文档](https://docs.libretranslate.com/guides/installation/)，用 `pip install libretranslate` 安装或运行 Docker 镜像，并用 `pip install -U libretranslate` 或 `docker pull libretranslate/libretranslate` 更新；语言模型用 `--update-models` 单独更新。2026 年 12 月 23 日读取的最新 GitHub 发布是 1.11.0，没有附件。PromptQuorum 没有运行这些更新命令。',
          },
          {
            q: 'LibreTranslate 需要多少内存和磁盘空间？',
            a: '文档没有写明要求。其[语言页面](https://docs.libretranslate.com/guides/supported_languages/)列出每个语言对 62 至 272 MB 的模型大小（2026 年 12 月 23 日读取）。托管服务商 [Railway](https://railway.com/deploy/libretranslate-translation) 在自己的模板中给出：3 种语言 2 GB 内存，11 种语言 4 GB，30 多种语言至少 8 GB。PromptQuorum 没有测量内存占用。',
          },
          {
            q: '可以在 Python 中使用 LibreTranslate 吗？',
            a: '该包可从 [PyPI](https://pypi.org/project/libretranslate/) 安装，据文档需要 Python 3.8 或更高版本。[API 文档](https://docs.libretranslate.com/guides/api_usage/)列出了多种语言绑定，其中包括 Python，任何 HTTP 客户端也都可以调用 `/translate` 端点。PromptQuorum 没有测试这些绑定。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你想自行托管一个免费的开源翻译服务器，既有面向人的网页界面，也有面向软件的 REST API，LibreTranslate 是合适的选择。它采用 AGPL-3.0 许可证，有 PyPI 包（2026 年 12 月 14 日发布的 1.11.0）以及 Docker、Compose 和 Helm 部署方式，仓库在 2026 年 12 月 22 日仍有变更（2026 年 12 月 23 日读取）。',
          '需要注意的是范围和核实：没有安装程序，文档没有写明硬件要求，关于质量和隐私的说法 PromptQuorum 没有测试。托管 API 方案是另一项付费服务。基于它构建之前，请先用一小段文字试一个语言对。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[LibreTranslate 官网](https://libretranslate.com)——产品概览、语言列表和网页界面。',
          '[文档](https://docs.libretranslate.com)——快速入门、安装、参数和 API 用法。',
          '[GitHub 仓库](https://github.com/LibreTranslate/LibreTranslate)——README、AGPL-3.0 许可证、商标政策和提交历史。',
          '[PyPI 项目页面](https://pypi.org/project/libretranslate/) — 1.11.0 版及上传日期。',
          '[API 门户](https://portal.libretranslate.com)——托管方案、价格和 FAQ。',
          '[托管服务隐私政策](https://portal.libretranslate.com/privacy.html)——数据处理方式和邮寄地址，2025 年 9 月 23 日更新。',
          '[Localhosted 条目](https://localhosted.com/libretranslate)——独立目录条目，并非由项目方认领。',
          '[GitHub 发布页](https://github.com/LibreTranslate/LibreTranslate/releases) — 1.10.0 和 1.11.0 版的发布说明与日期。',
          '[语言模型页面](https://docs.libretranslate.com/guides/supported_languages/) — 语言对与模型大小。',
          '[Argos Translate 仓库](https://github.com/argosopentech/argos-translate) — 关于 OpenNMT 引擎和经中间语言翻译的 README。',
          '[LTEngine 仓库](https://github.com/LibreTranslate/LTEngine) — 基于 LLM、与 LibreTranslate 兼容的服务器的 README。',
          '[Railway 模板](https://railway.com/deploy/libretranslate-translation) — 托管服务商给出的参考配置。',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — 竞争对手厂商对准确度的看法，日期为 2026 年 3 月 19 日。',
          '[mustafa.net 家庭实验室文章](https://mustafa.net/tools/ai/libretranslate/) — 一位独立用户的印象。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Argos Translate 点评](/zh/power-local-llm/argos-translate-review)——LibreTranslate 引擎背后的开源离线翻译库。',
          '[TranslateBooksWithLLMs 点评](/zh/power-local-llm/translate-books-with-llms-review)——用本地或云端模型翻译整本书。',
          '[On-Device AI Translator 点评](/zh/power-local-llm/on-device-ai-translator-review)——适用于 iPhone 的离线语言模型翻译。',
          '[本地 LLM 软件完整目录](/zh/directory)——涵盖各平台的更广泛的本地 AI 工具目录。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-es.webp',
    title: 'Reseña de LibreTranslate: API de traducción gratuita y autoalojada con interfaz web',
    seoTitle: 'Reseña de LibreTranslate: traductor gratis autoalojado',
    intro: 'LibreTranslate es un servidor de traducción automática gratuito y de código abierto (AGPL-3.0): lo instalas con pip o Docker, ofrece una interfaz web y una API REST en tu propia máquina, y su motor de traducción es la biblioteca Argos Translate. Es decir, el texto lo traducen modelos que descargas tú, no Google ni Azure. El proyecto también ofrece una API alojada de pago en [libretranslate.com](https://libretranslate.com). Esta reseña resume lo que dicen el sitio web, la documentación, la página de PyPI, el repositorio de GitHub y la política de privacidad del servicio alojado, qué implica la instalación y cómo se compara LibreTranslate con otras herramientas de traducción del directorio.',
    metaDescription: 'Reseña de LibreTranslate: API de traducción AGPL-3.0 gratuita con interfaz web que alojas tú, basada en Argos Translate. Con pip o Docker. Sin probar.',
    twitterDescription: 'Reseña de LibreTranslate: servidor de traducción gratuito y de código abierto con interfaz web y API REST. Instalación, privacidad, planes alojados, límites y alternativas.',
    audience: 'Desarrolladores y equipos que quieren alojar ellos mismos un servidor de traducción gratuito y de código abierto en lugar de usar un servicio de traducción en la nube: cubre instalación, idiomas, privacidad, planes alojados, mantenimiento, límites y alternativas.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'reseña libretranslate',
      'libretranslate autoalojado',
      'libretranslate docker',
      'api libretranslate',
      'api de traducción autoalojada',
      'servidor de traducción de código abierto',
      'libretranslate vs argos translate',
      'libretranslate descargar',
      'libretranslate usa ia',
      'libretranslate requisitos de hardware',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate es un servidor de traducción gratuito y de código abierto (AGPL-3.0) con interfaz web y API REST; según su README se autoaloja y usa Argos Translate.** Versión 1.11.0, del 14 de diciembre de 2026. Fuentes escritas leídas el 23 de diciembre de 2026, sin pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Es LibreTranslate una herramienta de traducción local?',
        answer: 'Sí, si lo alojas tú: el README lo describe como totalmente autoalojado, y la documentación lo ejecuta en tu propia máquina con modelos de Argos Translate, de modo que el texto se queda en tu servidor. El sitio público y la API de pago son, en cambio, el servicio alojado del proyecto, al que se envía el texto. PromptQuorum no inspeccionó el tráfico de red ni probó ninguno de los dos, así que esta es la descripción del propio proyecto.',
        bullets: [
          'Es un servidor, no una aplicación de escritorio: instálalo con `pip install libretranslate` o Docker, ponlo en marcha y abre `http://localhost:5000`.',
          'Según su documentación, la API REST cubre traducción, detección de idioma, traducción de archivos y listas de idiomas; no hace falta clave de API salvo que actives la comprobación de claves.',
          'Según la documentación, los idiomas son modelos que se cargan al arrancar: por defecto todos los disponibles, menos con `--load-only`.',
          'La API alojada es un servicio de pago aparte y sin clave gratuita, según el portal del proyecto.',
          'La versión 1.11.0 es del 14 de diciembre de 2026 y la documentación no indica requisitos de hardware. PromptQuorum no probó nada de esto.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Dónde conseguir LibreTranslate', anchor: 'get-it' },
      { label: 'LibreTranslate de un vistazo', anchor: 'at-a-glance' },
      { label: 'Qué es LibreTranslate', anchor: 'what-is-libretranslate' },
      { label: 'Primeros pasos', anchor: 'how-to-get-started' },
      { label: 'Idiomas, modelos y hardware', anchor: 'models-hardware' },
      { label: 'Privacidad, licencia y costes', anchor: 'privacy' },
      { label: 'Compromisos: ventajas y limitaciones', anchor: 'tradeoffs' },
      { label: 'LibreTranslate frente a las alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar LibreTranslate', anchor: 'who-should-use' },
      { label: 'Quién no debería usar LibreTranslate', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate es un servidor de traducción gratuito y de código abierto, con interfaz web y API REST, que según su README alojas tú mismo y que traduce con el motor de código abierto Argos Translate.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en tener tu propia pequeña web de traducción en tu ordenador o servidor: la instalas una vez, se cargan los modelos de idioma y tus aplicaciones o tu navegador le envían el texto en lugar de enviarlo a un servicio en línea.',
          },
        ],
        items: [
          'Afirmación local: una instalación autoalojada traduce con modelos de Argos Translate en tu propio servidor; la instalación usa internet y la documentación no dice cuándo se descargan por primera vez los modelos.',
          `Licencia y proyecto: AGPL-3.0, código abierto publicado por LibreTranslate Contributors en GitHub, con ${ST.es('libretranslate')} estrellas.`,
          'Instalación: un comando de pip o un script de Docker y luego un navegador en el puerto 5000; es una herramienta de terminal, no una aplicación de doble clic.',
          'Mantenimiento: la versión 1.11.0 es del 14 de diciembre de 2026 ([versiones de GitHub](https://github.com/LibreTranslate/LibreTranslate/releases), leídas el 23 de diciembre de 2026) y el repositorio se modificó por última vez el 22 de diciembre de 2026. Las notas de la versión indican una sola corrección, para un bloqueo al cerrar un worker de Gunicorn.',
          'Lagunas: la documentación no indica requisitos de hardware (la plantilla de un proveedor de alojamiento da cifras orientativas, ver más abajo), no hay instalador y esta reseña no incluye ninguna medición de la calidad de traducción.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'Dónde conseguir LibreTranslate',
        content: [
          '**LibreTranslate no tiene instalador: se ejecuta como paquete de Python o en Docker, así que hace falta una terminal.** El inicio rápido es `pip install libretranslate` seguido de `libretranslate`, que sirve la interfaz web en `http://localhost:5000`.',
        ],
        columns: ['Plataforma', 'Dónde conseguirlo'],
        rows: [
          {
            Plataforma: 'Paquete de Python (pip)',
            'Dónde conseguirlo': '`pip install libretranslate` y después `libretranslate`: consulta la [página de PyPI](https://pypi.org/project/libretranslate/)',
          },
          {
            Plataforma: 'Docker',
            'Dónde conseguirlo': 'Clona el repositorio y ejecuta `./run.sh` (Linux y macOS) o `run.bat` (Windows)',
          },
          {
            Plataforma: 'Docker con GPU NVIDIA',
            'Dónde conseguirlo': '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            Plataforma: 'Gunicorn y Kubernetes',
            'Dónde conseguirlo': 'Comando de Gunicorn y chart de Helm en la [guía de instalación](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            Plataforma: 'Documentación',
            'Dónde conseguirlo': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            Plataforma: 'Sitio web',
            'Dónde conseguirlo': '[libretranslate.com](https://libretranslate.com): también la interfaz web alojada (el texto va a ese servicio)',
          },
          {
            Plataforma: 'Claves de la API alojada',
            'Dónde conseguirlo': '[portal.libretranslate.com](https://portal.libretranslate.com): planes de pago',
          },
          {
            Plataforma: 'Política de privacidad',
            'Dónde conseguirlo': '[Política de privacidad del servicio alojado](https://portal.libretranslate.com/privacy.html)',
          },
          {
            Plataforma: 'Código fuente',
            'Dónde conseguirlo': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate): AGPL-3.0',
          },
        ],
        note: 'Versión actual **1.11.0**, publicada el 14 de diciembre de 2026 ([versiones de GitHub](https://github.com/LibreTranslate/LibreTranslate/releases), leídas el 23 de diciembre de 2026); el repositorio se modificó por última vez el 22 de diciembre de 2026. Necesitas una terminal y Python o Docker. PromptQuorum no encontró ningún .dmg, .exe, ficha de tienda ni archivo adjunto en las versiones. La política de privacidad se refiere al servicio alojado, no a tu propio servidor.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate de un vistazo',
        columns: ['Atributo', 'LibreTranslate'],
        rows: [
          {
            Atributo: 'Plataforma',
            LibreTranslate: 'Python o Docker en macOS, Windows y Linux; chart de Helm para Kubernetes',
          },
          {
            Atributo: 'Precio',
            LibreTranslate: 'Software gratuito; la API alojada es de pago',
          },
          {
            Atributo: 'Licencia',
            LibreTranslate: 'AGPL-3.0, código abierto',
          },
          {
            Atributo: 'Se ejecuta',
            LibreTranslate: 'En tu propio servidor con modelos de Argos Translate; también existe un servicio alojado',
          },
          {
            Atributo: 'Interfaces',
            LibreTranslate: 'Interfaz web, API REST, línea de comandos',
          },
          {
            Atributo: 'Idiomas',
            LibreTranslate: 'Los modelos que cargues; el sitio público listaba 51 códigos de idioma',
          },
          {
            Atributo: 'Última actualización',
            LibreTranslate: 'Versión 1.11.0 el 14 de diciembre de 2026; repositorio el 22 de diciembre',
          },
          {
            Atributo: 'Servidor de API local',
            LibreTranslate: 'Sí: la API REST es el producto',
          },
          {
            Atributo: 'GPU',
            LibreTranslate: 'Opcional, mediante un archivo de Docker Compose para CUDA',
          },
        ],
        note: 'El número de idiomas procede de la lista de idiomas del sitio público, leída el 23 de diciembre de 2026 (51 códigos de idioma), y cambia al añadirse modelos. Un servidor autoalojado ofrece los idiomas que ha cargado. «No indicado» significa desconocido, no incompatible.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'Qué es LibreTranslate',
        content: [
          '**LibreTranslate es un servicio de traducción que ejecutas tú mismo, no un modelo de traducción propio.** El README lo describe como una API de traducción automática gratuita y de código abierto, totalmente autoalojada y que, a diferencia de otras API, no depende de software propietario como Google o Azure; el motor es la biblioteca de código abierto [Argos Translate](https://github.com/argosopentech/argos-translate), que se analiza aparte en la [reseña de Argos Translate](/es/power-local-llm/argos-translate-review). LibreTranslate añade una interfaz web, una API REST y límites de solicitudes.',
          'La documentación de la API enumera endpoints para traducción, detección de idioma, traducción de archivos, la lista de idiomas, sugerencias y una comprobación de estado. Un idioma de origen `auto` detecta el idioma, `format` con valor `html` conserva el marcado y `alternatives` devuelve candidatos adicionales. Entre los ajustes opcionales figuran límites de caracteres, límites de solicitudes por cliente, claves de API, un interruptor para desactivar la interfaz web y una caché de traducciones.',
          'El proyecto lo hace la comunidad: el sitio web cita a LibreTranslate Contributors y la interfaz se traduce a través de Weblate. El nombre también se usa para una API alojada de pago que se ofrece desde el propio sitio del proyecto. La ficha en [Localhosted](https://localhosted.com/libretranslate), un directorio independiente, no está reclamada por el proyecto. Esta reseña se basa solo en fuentes escritas y no incluyó pruebas propias, por lo que no se valoran la calidad ni la velocidad de traducción.',
          'La versión 1.10.0 (24 de noviembre de 2026) añadió glosarios según sus [notas de la versión](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0), y la [documentación de la API](https://docs.libretranslate.com/guides/api_usage/) describe un parámetro `glossary` de hasta 200 entradas. La documentación también describe un [servidor MCP](https://docs.libretranslate.com/guides/mcp_server/) (paquete npm `@libretranslate/mcp`) cuya dirección por defecto es el servicio alojado [libretranslate.com](https://libretranslate.com), que allí exige una clave de API, y enumera [integraciones](https://docs.libretranslate.com/guides/integrations/) como un complemento de Discourse y extensiones de Firefox. PromptQuorum leyó estas páginas el 23 de diciembre de 2026 y no probó ninguna de estas funciones.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Primeros pasos',
        content: [
          '**La puesta en marcha es una instalación con pip, un comando para iniciar el servidor y una pestaña del navegador.** Los pasos siguen el inicio rápido de la documentación.',
        ],
        numberedItems: [
          {
            title: 'Instala el paquete',
            whyItMatters: 'Ejecuta `pip install libretranslate` en un entorno con Python 3.8 o posterior.',
          },
          {
            title: 'Inicia el servidor',
            whyItMatters: 'Ejecuta `libretranslate`; por defecto escucha en 127.0.0.1, puerto 5000. Añade `--load-only en,es,fr` para cargar menos idiomas y arrancar más rápido.',
          },
          {
            title: 'Abre la interfaz web',
            whyItMatters: 'Entra en `http://localhost:5000` para traducir texto o archivos.',
          },
          {
            title: 'Llama a la API',
            whyItMatters: 'Envía `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`; el inicio rápido muestra la respuesta `{"translatedText":"Hola"}`.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Idiomas, modelos y hardware',
        content: [
          '**Por defecto, un LibreTranslate autoalojado instala la compatibilidad con todos los idiomas disponibles, y `--load-only` limita cuáles se cargan.** La [página de idiomas de la documentación](https://docs.libretranslate.com/guides/supported_languages/) enumera 98 pares de idiomas con modelos de 62 a 272 MB, entre ellos 115 MB cada uno para inglés a japonés e inglés a coreano (leída el 23 de diciembre de 2026). La lista de idiomas del sitio público mostraba ese día 51 códigos de idioma. Cuando no existe un par directo, la documentación dice que el programa suele pasar por el inglés, y el [README de Argos Translate](https://github.com/argosopentech/argos-translate) señala cierta pérdida de calidad. PromptQuorum no midió el tamaño de los modelos, el tiempo de arranque ni la calidad de traducción.',
          'La documentación no indica requisitos de RAM, disco ni CPU. [Railway](https://railway.com/deploy/libretranslate-translation), un proveedor de alojamiento, da en su propia plantilla cifras orientativas (leídas el 23 de diciembre de 2026): 1 vCPU, 2 GB de RAM y 1 GB de almacenamiento para 3 idiomas; 2 vCPU, 4 GB y 3 GB para 11 idiomas; al menos 8 GB de RAM y unos 10 GB de almacenamiento para más de 30 idiomas. Son cifras de un tercero, no del proyecto, y PromptQuorum no las probó.',
          'La aceleración por GPU se describe con un archivo Docker Compose aparte para CUDA 12.4.1 y el entorno de ejecución de NVIDIA para Docker, así que el inicio rápido con pip funciona sin GPU. Conviene saber que el comando `libretranslate` solo escucha en 127.0.0.1, usa cuatro hilos y no tiene límites de caracteres ni de solicitudes hasta que los configures. En Docker es distinto: el script de entrada de la imagen sustituye el valor por defecto 127.0.0.1 por 0.0.0.0 (todas las interfaces) dentro del contenedor, y el `docker-compose.yml` del proyecto asigna el puerto 5000:5000 sin indicar una dirección del anfitrión (ambos leídos en el repositorio el 23 de diciembre de 2026), así que una instalación con Docker puede ser accesible desde tu red si no la restringes. Para producción, la [guía de instalación](https://docs.libretranslate.com/guides/installation/) recomienda Gunicorn o Docker para evitar fugas de memoria.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad, licencia y costes',
        content: [
          '**Según el README, LibreTranslate está totalmente autoalojado y traduce con la biblioteca Argos Translate, de modo que un servidor que ejecutas tú traduce el texto en tu propia máquina.** Una ficha independiente en Localhosted señala la diferencia: el texto escrito en el sitio público va al servicio alojado, mientras que una instalación autoalojada lo procesa en tu servidor. PromptQuorum no examinó el tráfico de red ni lo que obtienen las dependencias, así que esta es la descripción del propio proyecto.',
          'Sobre el servicio alojado, la [política de privacidad](https://portal.libretranslate.com/privacy.html), actualizada el 23 de septiembre de 2025, dice que no almacena ni registra los textos traducidos, que registra las direcciones IP junto con las claves de API durante 2 días para evitar abusos, que usa Stripe para los pagos y que no usa tecnologías de seguimiento, aunque las cookies pueden contener datos de autenticación o de detección de fraude. Indica una dirección postal en San Petersburgo, Florida, Estados Unidos. Son declaraciones del proyecto; PromptQuorum no pudo verificarlas.',
          'El software es gratuito bajo la AGPL-3.0, que impone obligaciones si lo modificas y lo ofreces a otros por red, así que lee primero el texto de la licencia; una [política de marcas](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md) aparte regula el uso del nombre. Las claves de la API alojada son de pago: el portal enumera tres planes a 14, 29 y 58 dólares estadounidenses al mes, sin claves gratuitas, con garantía de devolución de 7 días y un límite de 2.000 caracteres por llamada. Sus preguntas frecuentes dicen que no tienes que pagar y que puedes alojar tu propio servidor, aunque mantener uno con el mismo rendimiento puede costar más que una clave.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromisos: ventajas y limitaciones',
        columns: ['Ventaja', 'Qué significa en el uso real', 'Limitación / salvedad'],
        rows: [
          {
            Ventaja: 'Lo alojas tú',
            'Qué significa en el uso real': 'El texto puede quedarse en tu propio servidor.',
            'Limitación / salvedad': 'Requiere terminal, Python o Docker; la política de privacidad solo cubre el servicio alojado.',
          },
          {
            Ventaja: 'Gratis y de código abierto',
            'Qué significa en el uso real': 'Código AGPL-3.0 y sin tarifa por palabra.',
            'Limitación / salvedad': 'Las versiones modificadas ofrecidas por red conllevan obligaciones de la AGPL.',
          },
          {
            Ventaja: 'API REST más interfaz web',
            'Qué significa en el uso real': 'Un servidor atiende tus aplicaciones y una página del navegador.',
            'Limitación / salvedad': 'Tú configuras las claves de API, los límites y la interfaz.',
          },
          {
            Ventaja: 'Motor abierto',
            'Qué significa en el uso real': 'Modelos de Argos Translate en lugar de Google o Azure.',
            'Limitación / salvedad': 'No se probó la calidad de traducción.',
          },
          {
            Ventaja: 'GPU opcional',
            'Qué significa en el uso real': 'Se proporciona un archivo de Compose para CUDA.',
            'Limitación / salvedad': 'Aquí no se publican cifras de velocidad.',
          },
          {
            Ventaja: 'Repositorio activo',
            'Qué significa en el uso real': 'Versión 1.10.0 el 24 de noviembre y 1.11.0 el 14 de diciembre de 2026; commits hasta el 22 de diciembre.',
            'Limitación / salvedad': 'Las notas de 1.11.0 indican una corrección. Los commits recientes mezclan correcciones de código y traducciones de la interfaz.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate frente a las alternativas',
        content: [
          'Las herramientas de traducción más cercanas del directorio son el motor en el que se basa LibreTranslate, una canalización para traducir libros y una aplicación para iPhone. LTEngine, de la misma organización de GitHub, no está en el directorio y aparece aquí porque su README describe una API compatible con LibreTranslate.',
        ],
        columns: ['App', 'Plataformas', 'Precio y licencia', 'Papel', 'Diferencia clave'],
        rows: [
          {
            App: 'LibreTranslate',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            Papel: 'Servidor de traducción y API',
            'Diferencia clave': 'Interfaz web y API REST en tu servidor',
          },
          {
            App: '[Argos Translate](/es/power-local-llm/argos-translate-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio y licencia': 'Gratis, MIT',
            Papel: 'Biblioteca de traducción sin conexión',
            'Diferencia clave': 'Su motor; solo Python y línea de comandos',
          },
          {
            App: '[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            Papel: 'Traducción de libros y documentos',
            'Diferencia clave': 'Modelo de lenguaje local o en la nube, no un motor de traducción',
          },
          {
            App: '[On-Device AI Translator](/es/power-local-llm/on-device-ai-translator-review)',
            Plataformas: 'iPhone',
            'Precio y licencia': 'Freemium, código cerrado',
            Papel: 'App de traducción para el móvil',
            'Diferencia clave': 'Ejecuta modelos de lenguaje en el dispositivo; una app, no un servidor',
          },
          {
            'App': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            'Plataformas': 'Autoalojado (Rust)',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Papel': 'Servidor de traducción con LLM',
            'Diferencia clave': 'API compatible con LibreTranslate; LLM vía llama.cpp',
          },
        ],
        note: 'Los detalles de plataforma, precio y funciones de las apps de terceros cambian con frecuencia. Comprueba los datos actuales en la página de cada proyecto antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar LibreTranslate',
        items: [
          '**Desarrolladores.** La API REST encaja con scripts, aplicaciones y flujos que necesitan traducción bajo tu control.',
          '**Equipos que mantienen el texto en casa.** Un servidor autoalojado procesa el texto en tu propia máquina, según el README.',
          '**Usuarios de código abierto.** El código AGPL-3.0 es público y el software no cuesta nada.',
          '**Usuarios de homelab y Docker.** Están documentadas las vías con Docker, Compose y Helm.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar LibreTranslate',
        items: [
          '**Quien quiera una app de doble clic.** No hay instalador; la puesta en marcha usa pip o Docker.',
          '**Lectores que necesiten calidad demostrada.** PromptQuorum no probó la precisión ni la velocidad.',
          '**Quien busque una API alojada gratuita.** El portal ofrece planes de pago y ninguna clave gratuita.',
          '**Usuarios de móvil.** Mira mejor On-Device AI Translator para iPhone.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona LibreTranslate sin conexión?',
            a: 'El README lo describe como totalmente autoalojado y el sitio web dice que puede funcionar sin conexión, así que un servidor que ejecutas tú traduce con los modelos instalados. La instalación necesita red y PromptQuorum no lo probó desconectado.',
          },
          {
            q: '¿Es LibreTranslate lo mismo que Argos Translate?',
            a: 'No. Argos Translate es la biblioteca de traducción de código abierto que impulsa el motor de LibreTranslate; LibreTranslate añade la interfaz web, la API REST y los límites. Cada uno es un proyecto independiente.',
          },
          {
            q: '¿Necesito una clave de API?',
            a: 'No para un servidor que ejecutas tú: la comprobación de claves está desactivada por defecto y `--api-keys` la activa. Para hacer obligatoria una clave, la documentación indica fijar `--req-limit 0` junto con `--api-keys`. La API alojada del portal del proyecto exige una clave de pago.',
          },
          {
            q: '¿Puede traducir archivos y detectar idiomas?',
            a: 'La referencia de la API enumera `/translate_file` y `/detect`, y el origen `auto` detecta el idioma. Los ajustes de la instancia pública, leídos el 23 de diciembre de 2026, enumeran estos formatos de archivo: .txt, .odt, .odp, .docx, .pptx, .epub, .html, .srt y .pdf. Un servidor autoalojado puede desactivar la traducción de archivos con `--disable-files-translation`. La lista de un servidor autoalojado puede diferir. PromptQuorum no probó los formatos.',
          },
          {
            q: '¿Necesita una GPU?',
            a: 'No se indica ningún requisito. El uso de GPU se documenta mediante un archivo de Docker Compose aparte para CUDA 12.4.1; el inicio rápido con pip no menciona ninguna GPU.',
          },
          {
            q: '¿LibreTranslate usa IA?',
            a: 'LibreTranslate traduce con Argos Translate, que según su [README](https://github.com/argosopentech/argos-translate) usa OpenNMT para las traducciones. La misma organización de GitHub publica [LTEngine](https://github.com/LibreTranslate/LTEngine), que su README describe como una API de traducción con IA local basada en grandes modelos de lenguaje vía llama.cpp y compatible con LibreTranslate. PromptQuorum leyó ambos el 23 de diciembre de 2026 y no probó ninguno.',
          },
          {
            q: '¿Qué precisión tiene LibreTranslate?',
            a: 'PromptQuorum no tiene un benchmark de precisión y no probó la calidad de traducción. El README de Argos Translate señala que traducir a través de un idioma intermedio cuesta algo de calidad. [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate), un proveedor comercial competidor, escribió el 19 de marzo de 2026 que la precisión varía según el par de idiomas y es menos constante en pares técnicos, jurídicos y de pocos recursos, y un [artículo de homelab](https://mustafa.net/tools/ai/libretranslate/) independiente encontró una calidad inferior a la de los grandes servicios en la nube para textos complejos. Ambas son opiniones sin método publicado, leídas el 23 de diciembre de 2026. Prueba tu propio par de idiomas.',
          },
          {
            q: '¿LibreTranslate es totalmente gratis?',
            a: 'El software es gratuito bajo AGPL-3.0 y autoalojarlo solo cuesta tu propio servidor. La API alojada de libretranslate.com exige una clave de pago: el [portal](https://portal.libretranslate.com) enumera 14, 29 y 58 dólares estadounidenses al mes, con un límite de 2.000 caracteres por llamada y sin clave gratuita (leído el 23 de diciembre de 2026; el proveedor factura en dólares estadounidenses). Las preguntas frecuentes del portal dicen que un servidor con el mismo rendimiento puede costar más que una clave. Lee antes la licencia, porque la AGPL impone condiciones a los servicios de red; esto no es asesoramiento jurídico.',
          },
          {
            q: '¿Cómo descargo y actualizo LibreTranslate?',
            a: 'No hay instalador ni página de descarga. Según la [documentación](https://docs.libretranslate.com/guides/installation/), se instala con `pip install libretranslate` o ejecutando la imagen de Docker, y se actualiza con `pip install -U libretranslate` o `docker pull libretranslate/libretranslate`; los modelos de idioma se actualizan aparte con `--update-models`. La versión más reciente de GitHub leída el 23 de diciembre de 2026 es la 1.11.0 y no tiene archivos adjuntos. PromptQuorum no ejecutó los comandos de actualización.',
          },
          {
            q: '¿Cuánta RAM y espacio en disco necesita LibreTranslate?',
            a: 'La documentación no indica ningún requisito. Su [página de idiomas](https://docs.libretranslate.com/guides/supported_languages/) enumera modelos de 62 a 272 MB por par (leída el 23 de diciembre de 2026). El proveedor de alojamiento [Railway](https://railway.com/deploy/libretranslate-translation) indica en su propia plantilla 2 GB de RAM para 3 idiomas, 4 GB para 11 idiomas y al menos 8 GB para más de 30 idiomas. PromptQuorum no midió el uso de memoria.',
          },
          {
            q: '¿Puedo usar LibreTranslate desde Python?',
            a: 'El paquete se instala desde [PyPI](https://pypi.org/project/libretranslate/) y, según la documentación, requiere Python 3.8 o posterior. La [documentación de la API](https://docs.libretranslate.com/guides/api_usage/) enumera enlaces para varios lenguajes, entre ellos Python, y cualquier cliente HTTP puede llamar al endpoint `/translate`. PromptQuorum no probó los enlaces.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'LibreTranslate encaja con quien quiere autoalojar un servidor de traducción gratuito y de código abierto, con interfaz web para personas y API REST para software. Tiene licencia AGPL-3.0, un paquete en PyPI (1.11.0, publicado el 14 de diciembre de 2026), vías con Docker, Compose y Helm, y el repositorio seguía cambiando el 22 de diciembre de 2026 (leído el 23 de diciembre de 2026).',
          'Las salvedades son el alcance y la verificación: no hay instalador, la documentación no indica requisitos de hardware y PromptQuorum no probó las afirmaciones sobre calidad y privacidad. Los planes de la API alojada son un servicio de pago aparte. Antes de construir sobre él, prueba un par de idiomas con un texto pequeño.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de LibreTranslate](https://libretranslate.com): descripción del producto, lista de idiomas e interfaz web.',
          '[Documentación](https://docs.libretranslate.com): inicio rápido, instalación, argumentos y uso de la API.',
          '[Repositorio de GitHub](https://github.com/LibreTranslate/LibreTranslate): README, licencia AGPL-3.0, política de marcas e historial de commits.',
          '[Página del proyecto en PyPI](https://pypi.org/project/libretranslate/) — versión 1.11.0 y fecha de subida.',
          '[Portal de la API](https://portal.libretranslate.com): planes alojados, precios y preguntas frecuentes.',
          '[Política de privacidad del servicio alojado](https://portal.libretranslate.com/privacy.html): tratamiento de datos y dirección postal, actualizada el 23 de septiembre de 2025.',
          '[Ficha de Localhosted](https://localhosted.com/libretranslate): ficha independiente, no reclamada por el proyecto.',
          '[Versiones de GitHub](https://github.com/LibreTranslate/LibreTranslate/releases) — versiones 1.10.0 y 1.11.0 con notas y fechas.',
          '[Página de modelos de idioma](https://docs.libretranslate.com/guides/supported_languages/) — pares de idiomas y tamaños de modelo.',
          '[Repositorio de Argos Translate](https://github.com/argosopentech/argos-translate) — README sobre el motor OpenNMT y la traducción por idioma intermedio.',
          '[Repositorio de LTEngine](https://github.com/LibreTranslate/LTEngine) — README del servidor basado en LLM y compatible con LibreTranslate.',
          '[Plantilla de Railway](https://railway.com/deploy/libretranslate-translation) — cifras orientativas de un proveedor de alojamiento.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — opinión de un proveedor competidor sobre la precisión, del 19 de marzo de 2026.',
          '[Artículo de homelab en mustafa.net](https://mustafa.net/tools/ai/libretranslate/) — impresiones de un usuario independiente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Argos Translate](/es/power-local-llm/argos-translate-review): la biblioteca de traducción sin conexión de código abierto que hay detrás del motor de LibreTranslate.',
          '[Reseña de TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review): traducir libros enteros con un modelo local o en la nube.',
          '[Reseña de On-Device AI Translator](/es/power-local-llm/on-device-ai-translator-review): traducción sin conexión con modelos de lenguaje para iPhone.',
          '[El directorio completo de software de LLM locales](/es/directory): un directorio más amplio de herramientas de IA local para todas las plataformas.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-pt.webp',
    title: 'Análise do LibreTranslate: API de tradução gratuita e auto-hospedada com interface web',
    seoTitle: 'Análise do LibreTranslate: tradutor grátis auto-hospedado',
    intro: 'O LibreTranslate é um servidor de tradução automática gratuito e de código aberto (AGPL-3.0): você o instala com pip ou Docker, ele oferece uma interface web e uma API REST na sua própria máquina, e seu mecanismo de tradução é a biblioteca Argos Translate. Ou seja, o texto é traduzido por modelos que você baixa, não pelo Google nem pelo Azure. O projeto também mantém uma API hospedada paga em [libretranslate.com](https://libretranslate.com). Esta análise resume o que dizem o site, a documentação, a página do PyPI, o repositório do GitHub e a política de privacidade do serviço hospedado, o que a instalação envolve e como o LibreTranslate se compara a outras ferramentas de tradução do diretório.',
    metaDescription: 'Análise do LibreTranslate: API de tradução AGPL-3.0 gratuita com interface web que você hospeda, baseada no Argos Translate. Pip ou Docker. Não testado.',
    twitterDescription: 'Análise do LibreTranslate: servidor de tradução gratuito e de código aberto com interface web e API REST. Instalação, privacidade, planos hospedados, limites e alternativas.',
    audience: 'Desenvolvedores e equipes que querem hospedar por conta própria um servidor de tradução gratuito e de código aberto em vez de usar um serviço de tradução na nuvem — cobre instalação, idiomas, privacidade, planos hospedados, manutenção, limites e alternativas.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'análise libretranslate',
      'libretranslate auto-hospedado',
      'libretranslate docker',
      'api libretranslate',
      'api de tradução auto-hospedada',
      'servidor de tradução de código aberto',
      'libretranslate vs argos translate',
      'libretranslate download',
      'libretranslate usa ia',
      'libretranslate requisitos de hardware',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**O LibreTranslate é um servidor de tradução gratuito e de código aberto (AGPL-3.0) com interface web e API REST; segundo o README, é auto-hospedado e usa Argos Translate.** Versão 1.11.0, de 14 de dezembro de 2026. Fontes escritas lidas em 23 de dezembro de 2026, sem testes.',
    quickAnswerTop: {
      pt: {
        question: 'O LibreTranslate é uma ferramenta de tradução local?',
        answer: 'Sim, se você mesmo o hospedar: o README o descreve como totalmente auto-hospedado, e a documentação o executa na sua própria máquina com modelos do Argos Translate, então o texto fica no seu servidor. O site público e a API paga, por outro lado, são o serviço hospedado do projeto, para onde o texto é enviado. A PromptQuorum não inspecionou o tráfego de rede nem testou nenhum dos dois, então esta é a descrição do próprio projeto.',
        bullets: [
          'É um servidor, não um aplicativo de desktop: instale com `pip install libretranslate` ou Docker, inicie e abra `http://localhost:5000`.',
          'Segundo a documentação, a API REST cobre tradução, detecção de idioma, tradução de arquivos e listas de idiomas; não é preciso chave de API, a menos que você ative a verificação de chaves.',
          'Segundo a documentação, os idiomas são modelos carregados na inicialização: por padrão todos os disponíveis, menos com `--load-only`.',
          'A API hospedada é um serviço pago à parte e sem chave gratuita, segundo o portal do projeto.',
          'A versão 1.11.0 é de 14 de dezembro de 2026 e a documentação não informa requisitos de hardware. A PromptQuorum não testou nada disso.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'Onde obter o LibreTranslate', anchor: 'get-it' },
      { label: 'LibreTranslate em resumo', anchor: 'at-a-glance' },
      { label: 'O que é o LibreTranslate', anchor: 'what-is-libretranslate' },
      { label: 'Primeiros passos', anchor: 'how-to-get-started' },
      { label: 'Idiomas, modelos e hardware', anchor: 'models-hardware' },
      { label: 'Privacidade, licença e custos', anchor: 'privacy' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'LibreTranslate frente às alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem deve usar o LibreTranslate', anchor: 'who-should-use' },
      { label: 'Quem não deve usar o LibreTranslate', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leitura relacionada', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O LibreTranslate é um servidor de tradução gratuito e de código aberto, com interface web e API REST, que segundo o README você hospeda por conta própria e que traduz com o mecanismo de código aberto Argos Translate.',
          },
          {
            type: 'plain-terms',
            text: 'Pense em manter um pequeno site de tradução só seu no seu computador ou servidor: você instala uma vez, os modelos de idioma são carregados e seus aplicativos ou seu navegador enviam o texto para ele, em vez de enviar a um serviço online.',
          },
        ],
        items: [
          'Afirmação local: uma instalação auto-hospedada traduz com modelos do Argos Translate no seu próprio servidor; a instalação usa a internet, e a documentação não diz quando os modelos são baixados pela primeira vez.',
          `Licença e projeto: AGPL-3.0, código aberto publicado por LibreTranslate Contributors no GitHub, com ${ST.pt('libretranslate')} estrelas.`,
          'Instalação: um comando do pip ou um script do Docker e depois um navegador na porta 5000; é uma ferramenta de terminal, não um aplicativo de clique duplo.',
          'Manutenção: a versão 1.11.0 é de 14 de dezembro de 2026 ([versões do GitHub](https://github.com/LibreTranslate/LibreTranslate/releases), lidas em 23 de dezembro de 2026) e o repositório foi alterado pela última vez em 22 de dezembro de 2026. As notas da versão listam uma única correção, para um travamento ao encerrar um worker do Gunicorn.',
          'Lacunas: a documentação não informa requisitos de hardware (o modelo de um provedor de hospedagem dá valores de referência, veja abaixo), não há instalador e esta análise não traz nenhuma medição da qualidade de tradução.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'Onde obter o LibreTranslate',
        content: [
          '**O LibreTranslate não tem instalador: você o executa como pacote Python ou no Docker, então é preciso um terminal.** O início rápido é `pip install libretranslate` seguido de `libretranslate`, que serve a interface web em `http://localhost:5000`.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            Plataforma: 'Pacote Python (pip)',
            'Onde obter': '`pip install libretranslate` e depois `libretranslate` — veja a [página do PyPI](https://pypi.org/project/libretranslate/)',
          },
          {
            Plataforma: 'Docker',
            'Onde obter': 'Clone o repositório e execute `./run.sh` (Linux e macOS) ou `run.bat` (Windows)',
          },
          {
            Plataforma: 'Docker com GPU NVIDIA',
            'Onde obter': '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            Plataforma: 'Gunicorn e Kubernetes',
            'Onde obter': 'Comando do Gunicorn e chart do Helm no [guia de instalação](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            Plataforma: 'Documentação',
            'Onde obter': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            Plataforma: 'Site',
            'Onde obter': '[libretranslate.com](https://libretranslate.com) — também a interface web hospedada (o texto vai para esse serviço)',
          },
          {
            Plataforma: 'Chaves da API hospedada',
            'Onde obter': '[portal.libretranslate.com](https://portal.libretranslate.com) — planos pagos',
          },
          {
            Plataforma: 'Política de privacidade',
            'Onde obter': '[Política de privacidade do serviço hospedado](https://portal.libretranslate.com/privacy.html)',
          },
          {
            Plataforma: 'Código-fonte',
            'Onde obter': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) — AGPL-3.0',
          },
        ],
        note: 'Versão atual **1.11.0**, lançada em 14 de dezembro de 2026 ([versões do GitHub](https://github.com/LibreTranslate/LibreTranslate/releases), lidas em 23 de dezembro de 2026); o repositório foi alterado pela última vez em 22 de dezembro de 2026. Você precisa de um terminal e de Python ou Docker. A PromptQuorum não encontrou .dmg, .exe, página de loja nem arquivos anexados às versões. A política de privacidade trata do serviço hospedado, não do seu próprio servidor.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate em resumo',
        columns: ['Atributo', 'LibreTranslate'],
        rows: [
          {
            Atributo: 'Plataforma',
            LibreTranslate: 'Python ou Docker em macOS, Windows e Linux; chart do Helm para Kubernetes',
          },
          {
            Atributo: 'Preço',
            LibreTranslate: 'Software gratuito; a API hospedada é paga',
          },
          {
            Atributo: 'Licença',
            LibreTranslate: 'AGPL-3.0, código aberto',
          },
          {
            Atributo: 'Execução',
            LibreTranslate: 'No seu próprio servidor com modelos do Argos Translate; também existe um serviço hospedado',
          },
          {
            Atributo: 'Interfaces',
            LibreTranslate: 'Interface web, API REST, linha de comando',
          },
          {
            Atributo: 'Idiomas',
            LibreTranslate: 'Os modelos que você carregar; o site público listava 51 códigos de idioma',
          },
          {
            Atributo: 'Última atualização',
            LibreTranslate: 'Versão 1.11.0 em 14 de dezembro de 2026; repositório em 22 de dezembro',
          },
          {
            Atributo: 'Servidor de API local',
            LibreTranslate: 'Sim: a API REST é o produto',
          },
          {
            Atributo: 'GPU',
            LibreTranslate: 'Opcional, por meio de um arquivo do Docker Compose para CUDA',
          },
        ],
        note: 'O número de idiomas vem da lista de idiomas do site público, lida em 23 de dezembro de 2026 (51 códigos de idioma), e muda conforme modelos são adicionados. Um servidor auto-hospedado oferece os idiomas que carregou. "Não informado" significa desconhecido, não sem suporte.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'O que é o LibreTranslate',
        content: [
          '**O LibreTranslate é um serviço de tradução que você mesmo executa, não um modelo de tradução próprio.** O README o descreve como uma API de tradução automática gratuita e de código aberto, totalmente auto-hospedada e que, ao contrário de outras APIs, não depende de software proprietário como Google ou Azure; o mecanismo é a biblioteca de código aberto [Argos Translate](https://github.com/argosopentech/argos-translate), analisada à parte na [análise do Argos Translate](/pt/power-local-llm/argos-translate-review). O LibreTranslate acrescenta uma interface web, uma API REST e limites de requisições.',
          'A documentação da API lista endpoints para tradução, detecção de idioma, tradução de arquivos, a lista de idiomas, sugestões e uma verificação de saúde. Um idioma de origem `auto` detecta o idioma, `format` definido como `html` preserva a marcação e `alternatives` retorna candidatos adicionais. Entre as configurações opcionais estão limites de caracteres, limites de requisições por cliente, chaves de API, um interruptor para desativar a interface web e um cache de traduções.',
          'O projeto é feito pela comunidade: o site cita LibreTranslate Contributors e a interface é traduzida pelo Weblate. O nome também é usado para uma API hospedada paga operada a partir do site do próprio projeto. A página no [Localhosted](https://localhosted.com/libretranslate), um diretório independente, não foi reivindicada pelo projeto. Esta análise se baseia apenas em fontes escritas e não envolveu testes próprios, por isso a qualidade e a velocidade de tradução não são avaliadas.',
          'A versão 1.10.0 (24 de novembro de 2026) adicionou glossários segundo suas [notas da versão](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0), e a [documentação da API](https://docs.libretranslate.com/guides/api_usage/) descreve um parâmetro `glossary` com até 200 entradas. A documentação também descreve um [servidor MCP](https://docs.libretranslate.com/guides/mcp_server/) (pacote npm `@libretranslate/mcp`) cujo endereço padrão é o serviço hospedado [libretranslate.com](https://libretranslate.com), que exige ali uma chave de API, e lista [integrações](https://docs.libretranslate.com/guides/integrations/) como um plugin do Discourse e extensões do Firefox. A PromptQuorum leu essas páginas em 23 de dezembro de 2026 e não testou nenhum desses recursos.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Primeiros passos',
        content: [
          '**A configuração é uma instalação com pip, um comando para iniciar o servidor e uma aba do navegador.** Os passos seguem o início rápido da documentação.',
        ],
        numberedItems: [
          {
            title: 'Instale o pacote',
            whyItMatters: 'Execute `pip install libretranslate` em um ambiente com Python 3.8 ou posterior.',
          },
          {
            title: 'Inicie o servidor',
            whyItMatters: 'Execute `libretranslate`; por padrão ele escuta em 127.0.0.1, porta 5000. Adicione `--load-only en,es,fr` para carregar menos idiomas e iniciar mais rápido.',
          },
          {
            title: 'Abra a interface web',
            whyItMatters: 'Acesse `http://localhost:5000` para traduzir texto ou arquivos.',
          },
          {
            title: 'Chame a API',
            whyItMatters: 'Envie `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`; o início rápido mostra a resposta `{"translatedText":"Hola"}`.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'Idiomas, modelos e hardware',
        content: [
          '**Por padrão, um LibreTranslate auto-hospedado instala suporte a todos os idiomas disponíveis, e `--load-only` limita quais são carregados.** A [página de idiomas da documentação](https://docs.libretranslate.com/guides/supported_languages/) lista 98 pares de idiomas com modelos de 62 a 272 MB, incluindo 115 MB cada para inglês para japonês e inglês para coreano (lida em 23 de dezembro de 2026). A lista de idiomas do site público mostrava nesse dia 51 códigos de idioma. Quando não existe par direto, a documentação diz que o programa costuma passar pelo inglês, e o [README do Argos Translate](https://github.com/argosopentech/argos-translate) aponta alguma perda de qualidade. A PromptQuorum não mediu o tamanho dos modelos, o tempo de inicialização nem a qualidade da tradução.',
          'A documentação não informa requisitos de RAM, disco nem CPU. A [Railway](https://railway.com/deploy/libretranslate-translation), um provedor de hospedagem, dá em seu próprio modelo valores de referência (lidos em 23 de dezembro de 2026): 1 vCPU, 2 GB de RAM e 1 GB de armazenamento para 3 idiomas; 2 vCPU, 4 GB e 3 GB para 11 idiomas; pelo menos 8 GB de RAM e cerca de 10 GB de armazenamento para mais de 30 idiomas. São números de um terceiro, não do projeto, e a PromptQuorum não os testou.',
          'A aceleração por GPU é descrita com um arquivo Docker Compose separado para CUDA 12.4.1 e o runtime NVIDIA do Docker, então o início rápido com pip roda sem GPU. Vale saber: o comando `libretranslate` escuta apenas em 127.0.0.1, usa quatro threads e não tem limites de caracteres ou de requisições até você defini-los. No Docker é diferente: o script de entrada da imagem troca o valor padrão 127.0.0.1 por 0.0.0.0 (todas as interfaces) dentro do contêiner, e o `docker-compose.yml` do projeto mapeia a porta 5000:5000 sem indicar um endereço do host (ambos lidos no repositório em 23 de dezembro de 2026), então uma instalação com Docker pode ficar acessível pela sua rede se você não a restringir. Para produção, o [guia de instalação](https://docs.libretranslate.com/guides/installation/) recomenda Gunicorn ou Docker para evitar vazamentos de memória.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade, licença e custos',
        content: [
          '**Segundo o README, o LibreTranslate é totalmente auto-hospedado e traduz com a biblioteca Argos Translate, de modo que um servidor que você executa traduz o texto na sua própria máquina.** Uma página independente no Localhosted aponta a diferença: o texto digitado no site público vai para o serviço hospedado, enquanto uma instalação auto-hospedada o processa no seu servidor. A PromptQuorum não examinou o tráfego de rede nem o que as dependências buscam, então esta é a descrição do próprio projeto.',
          'Sobre o serviço hospedado, a [política de privacidade](https://portal.libretranslate.com/privacy.html), atualizada em 23 de setembro de 2025, diz que ele não armazena nem registra os textos traduzidos, registra endereços IP junto com chaves de API por 2 dias para evitar abusos, usa o Stripe para pagamentos e não usa tecnologias de rastreamento, embora cookies possam conter dados de autenticação ou de detecção de fraude. Ela informa um endereço postal em São Petersburgo, Flórida, Estados Unidos. São declarações do projeto; o PromptQuorum não pôde verificá-las.',
          'O software é gratuito sob a AGPL-3.0, que impõe obrigações se você o modificar e o oferecer a outras pessoas por rede, então leia primeiro o texto da licença; uma [política de marca](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md) à parte regula o uso do nome. As chaves da API hospedada são pagas: o portal lista três planos a 14, 29 e 58 dólares americanos por mês, sem chaves gratuitas, com garantia de reembolso de 7 dias e limite de 2.000 caracteres por chamada. O FAQ do portal diz que você não precisa pagar e pode hospedar seu próprio servidor, embora manter um com o mesmo desempenho possa custar mais do que uma chave.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras',
        columns: ['Vantagem', 'O que significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            Vantagem: 'Você hospeda',
            'O que significa no uso real': 'O texto pode ficar no seu próprio servidor.',
            'Limitação / ressalva': 'Exige terminal, Python ou Docker; a política de privacidade cobre só o serviço hospedado.',
          },
          {
            Vantagem: 'Gratuito e de código aberto',
            'O que significa no uso real': 'Código AGPL-3.0 e sem tarifa por palavra.',
            'Limitação / ressalva': 'Versões modificadas oferecidas por rede trazem obrigações da AGPL.',
          },
          {
            Vantagem: 'API REST e interface web',
            'O que significa no uso real': 'Um servidor atende seus aplicativos e uma página do navegador.',
            'Limitação / ressalva': 'Você configura chaves de API, limites e interface.',
          },
          {
            Vantagem: 'Mecanismo aberto',
            'O que significa no uso real': 'Modelos do Argos Translate em vez de Google ou Azure.',
            'Limitação / ressalva': 'A qualidade da tradução não foi testada.',
          },
          {
            Vantagem: 'GPU opcional',
            'O que significa no uso real': 'Há um arquivo do Compose para CUDA.',
            'Limitação / ressalva': 'Aqui não são publicados números de velocidade.',
          },
          {
            Vantagem: 'Repositório ativo',
            'O que significa no uso real': 'Versão 1.10.0 em 24 de novembro e 1.11.0 em 14 de dezembro de 2026; commits até 22 de dezembro.',
            'Limitação / ressalva': 'As notas da 1.11.0 listam uma correção. Os commits recentes misturam correções de código e traduções da interface.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate frente às alternativas',
        content: [
          'As ferramentas de tradução mais próximas no diretório são o mecanismo em que o LibreTranslate se baseia, um pipeline de tradução de livros e um aplicativo para iPhone. O LTEngine, da mesma organização do GitHub, não está no diretório e aparece aqui porque seu README descreve uma API compatível com o LibreTranslate.',
        ],
        columns: ['App', 'Plataformas', 'Preço e licença', 'Função', 'Diferença principal'],
        rows: [
          {
            App: 'LibreTranslate',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Função': 'Servidor de tradução e API',
            'Diferença principal': 'Interface web e API REST no seu servidor',
          },
          {
            App: '[Argos Translate](/pt/power-local-llm/argos-translate-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço e licença': 'Grátis, MIT',
            'Função': 'Biblioteca de tradução offline',
            'Diferença principal': 'Seu mecanismo; só Python e linha de comando',
          },
          {
            App: '[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Função': 'Tradução de livros e documentos',
            'Diferença principal': 'Modelo de linguagem local ou na nuvem, não um mecanismo de tradução',
          },
          {
            App: '[On-Device AI Translator](/pt/power-local-llm/on-device-ai-translator-review)',
            Plataformas: 'iPhone',
            'Preço e licença': 'Freemium, código fechado',
            'Função': 'App de tradução para celular',
            'Diferença principal': 'Roda modelos de linguagem no aparelho; um app, não um servidor',
          },
          {
            'App': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            'Plataformas': 'Auto-hospedado (Rust)',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Função': 'Servidor de tradução com LLM',
            'Diferença principal': 'API compatível com LibreTranslate; LLMs via llama.cpp',
          },
        ],
        note: 'Detalhes de plataforma, preço e recursos de apps de terceiros mudam com frequência. Confira as informações atuais na página de cada projeto antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deve usar o LibreTranslate',
        items: [
          '**Desenvolvedores.** A API REST serve para scripts, aplicativos e fluxos que precisam de tradução sob o seu controle.',
          '**Equipes que mantêm o texto em casa.** Um servidor auto-hospedado processa o texto na sua própria máquina, segundo o README.',
          '**Usuários de código aberto.** O código AGPL-3.0 é público e o software não custa nada.',
          '**Usuários de homelab e Docker.** Os caminhos com Docker, Compose e Helm estão documentados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem não deve usar o LibreTranslate',
        items: [
          '**Quem quer um app de clique duplo.** Não há instalador; a configuração usa pip ou Docker.',
          '**Leitores que precisam de qualidade comprovada.** A PromptQuorum não testou precisão nem velocidade.',
          '**Quem quer uma API hospedada gratuita.** O portal oferece planos pagos e nenhuma chave gratuita.',
          '**Usuários de celular.** Veja o On-Device AI Translator para iPhone.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LibreTranslate funciona offline?',
            a: 'O README o descreve como totalmente auto-hospedado e o site diz que ele pode funcionar offline, então um servidor que você executa traduz com os modelos instalados. A instalação precisa de rede, e o PromptQuorum não o testou desconectado.',
          },
          {
            q: 'O LibreTranslate é o mesmo que o Argos Translate?',
            a: 'Não. O Argos Translate é a biblioteca de tradução de código aberto que alimenta o mecanismo do LibreTranslate; o LibreTranslate acrescenta a interface web, a API REST e os limites. Cada um é um projeto próprio.',
          },
          {
            q: 'Preciso de uma chave de API?',
            a: 'Não para um servidor que você mesmo executa: a verificação de chaves vem desativada e `--api-keys` a ativa. Para tornar uma chave obrigatória, a documentação manda definir `--req-limit 0` junto com `--api-keys`. A API hospedada do portal do projeto exige uma chave paga.',
          },
          {
            q: 'Ele traduz arquivos e detecta idiomas?',
            a: 'A referência da API lista `/translate_file` e `/detect`, e a origem `auto` detecta o idioma. As configurações da instância pública, lidas em 23 de dezembro de 2026, listam estes formatos de arquivo: .txt, .odt, .odp, .docx, .pptx, .epub, .html, .srt e .pdf. Um servidor auto-hospedado pode desativar a tradução de arquivos com `--disable-files-translation`. A lista de um servidor auto-hospedado pode diferir. A PromptQuorum não testou os formatos.',
          },
          {
            q: 'Precisa de GPU?',
            a: 'Nenhum requisito é informado. O uso de GPU é documentado por meio de um arquivo do Docker Compose separado para CUDA 12.4.1; o início rápido com pip não menciona GPU.',
          },
          {
            q: 'O LibreTranslate usa IA?',
            a: 'O LibreTranslate traduz com o Argos Translate, que, segundo seu [README](https://github.com/argosopentech/argos-translate), usa o OpenNMT para as traduções. A mesma organização do GitHub publica o [LTEngine](https://github.com/LibreTranslate/LTEngine), que seu README descreve como uma API de tradução com IA local baseada em grandes modelos de linguagem via llama.cpp e compatível com o LibreTranslate. A PromptQuorum leu os dois em 23 de dezembro de 2026 e não testou nenhum.',
          },
          {
            q: 'Qual é a precisão do LibreTranslate?',
            a: 'A PromptQuorum não tem benchmark de precisão e não testou a qualidade da tradução. O README do Argos Translate observa que traduzir por um idioma intermediário custa alguma qualidade. A [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate), uma fornecedora comercial concorrente, escreveu em 19 de março de 2026 que a precisão varia conforme o par de idiomas e é menos constante em pares técnicos, jurídicos e de poucos recursos, e um [artigo de homelab](https://mustafa.net/tools/ai/libretranslate/) independente achou a qualidade inferior à dos grandes serviços de nuvem em textos complexos. Ambas são opiniões sem método publicado, lidas em 23 de dezembro de 2026. Teste o seu próprio par de idiomas.',
          },
          {
            q: 'O LibreTranslate é totalmente gratuito?',
            a: 'O software é gratuito sob a AGPL-3.0 e hospedá-lo por conta própria custa apenas o seu servidor. A API hospedada do libretranslate.com exige uma chave paga: o [portal](https://portal.libretranslate.com) lista 14, 29 e 58 dólares americanos por mês, com limite de 2.000 caracteres por chamada e sem chave gratuita (lido em 23 de dezembro de 2026; o fornecedor cobra em dólares americanos). O FAQ do portal diz que um servidor com o mesmo desempenho pode custar mais que uma chave. Leia antes a licença, pois a AGPL impõe condições a serviços de rede; isto não é aconselhamento jurídico.',
          },
          {
            q: 'Como baixo e atualizo o LibreTranslate?',
            a: 'Não há instalador nem página de download. Segundo a [documentação](https://docs.libretranslate.com/guides/installation/), instala-se com `pip install libretranslate` ou executando a imagem do Docker, e atualiza-se com `pip install -U libretranslate` ou `docker pull libretranslate/libretranslate`; os modelos de idioma são atualizados à parte com `--update-models`. A versão mais recente do GitHub lida em 23 de dezembro de 2026 é a 1.11.0 e não tem arquivos anexados. A PromptQuorum não executou os comandos de atualização.',
          },
          {
            q: 'De quanta RAM e espaço em disco o LibreTranslate precisa?',
            a: 'A documentação não informa nenhum requisito. Sua [página de idiomas](https://docs.libretranslate.com/guides/supported_languages/) lista modelos de 62 a 272 MB por par (lida em 23 de dezembro de 2026). O provedor de hospedagem [Railway](https://railway.com/deploy/libretranslate-translation) indica em seu próprio modelo 2 GB de RAM para 3 idiomas, 4 GB para 11 idiomas e pelo menos 8 GB para mais de 30 idiomas. A PromptQuorum não mediu o uso de memória.',
          },
          {
            q: 'Posso usar o LibreTranslate com Python?',
            a: 'O pacote é instalado pelo [PyPI](https://pypi.org/project/libretranslate/) e, segundo a documentação, exige Python 3.8 ou mais recente. A [documentação da API](https://docs.libretranslate.com/guides/api_usage/) lista bindings para várias linguagens, inclusive Python, e qualquer cliente HTTP pode chamar o endpoint `/translate`. A PromptQuorum não testou os bindings.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O LibreTranslate serve para quem quer hospedar por conta própria um servidor de tradução gratuito e de código aberto, com interface web para pessoas e API REST para software. Tem licença AGPL-3.0, um pacote no PyPI (1.11.0, lançado em 14 de dezembro de 2026), caminhos com Docker, Compose e Helm, e o repositório ainda mudava em 22 de dezembro de 2026 (lido em 23 de dezembro de 2026).',
          'As ressalvas são o escopo e a verificação: não há instalador, a documentação não informa requisitos de hardware e a PromptQuorum não testou as afirmações sobre qualidade e privacidade. Os planos da API hospedada são um serviço pago à parte. Antes de construir sobre ele, teste um par de idiomas com um texto pequeno.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do LibreTranslate](https://libretranslate.com) — visão geral do produto, lista de idiomas e interface web.',
          '[Documentação](https://docs.libretranslate.com) — início rápido, instalação, argumentos e uso da API.',
          '[Repositório do GitHub](https://github.com/LibreTranslate/LibreTranslate) — README, licença AGPL-3.0, política de marca e histórico de commits.',
          '[Página do projeto no PyPI](https://pypi.org/project/libretranslate/) — versão 1.11.0 e data de envio.',
          '[Portal da API](https://portal.libretranslate.com) — planos hospedados, preços e FAQ.',
          '[Política de privacidade do serviço hospedado](https://portal.libretranslate.com/privacy.html) — tratamento de dados e endereço postal, atualizada em 23 de setembro de 2025.',
          '[Página no Localhosted](https://localhosted.com/libretranslate) — página independente, não reivindicada pelo projeto.',
          '[Versões do GitHub](https://github.com/LibreTranslate/LibreTranslate/releases) — versões 1.10.0 e 1.11.0 com notas e datas.',
          '[Página de modelos de idioma](https://docs.libretranslate.com/guides/supported_languages/) — pares de idiomas e tamanhos dos modelos.',
          '[Repositório do Argos Translate](https://github.com/argosopentech/argos-translate) — README sobre o mecanismo OpenNMT e a tradução por idioma intermediário.',
          '[Repositório do LTEngine](https://github.com/LibreTranslate/LTEngine) — README do servidor baseado em LLM e compatível com o LibreTranslate.',
          '[Modelo da Railway](https://railway.com/deploy/libretranslate-translation) — valores de referência de um provedor de hospedagem.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — opinião de uma fornecedora concorrente sobre a precisão, de 19 de março de 2026.',
          '[Artigo de homelab no mustafa.net](https://mustafa.net/tools/ai/libretranslate/) — impressões de um usuário independente.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — a biblioteca de tradução offline de código aberto por trás do mecanismo do LibreTranslate.',
          '[Análise do TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review) — traduzir livros inteiros com um modelo local ou na nuvem.',
          '[Análise do On-Device AI Translator](/pt/power-local-llm/on-device-ai-translator-review) — tradução offline com modelos de linguagem para iPhone.',
          '[O diretório completo de software de LLM locais](/pt/directory) — um diretório mais amplo de ferramentas de IA local para várias plataformas.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-ar.webp',
    title: 'مراجعة LibreTranslate: واجهة ترجمة مجانية تستضيفها بنفسك مع واجهة ويب',
    seoTitle: 'مراجعة LibreTranslate: أداة ترجمة مجانية تستضيفها',
    intro: 'LibreTranslate خادم ترجمة آلية مجاني ومفتوح المصدر (AGPL-3.0): تثبّته عبر pip أو Docker، فيقدّم واجهة ويب وواجهة REST API على جهازك، ومحرك الترجمة فيه هو مكتبة Argos Translate، أي أن النص تترجمه نماذج تنزّلها أنت لا Google ولا Azure. ويشغّل المشروع أيضًا واجهة API مستضافة مدفوعة على [libretranslate.com](https://libretranslate.com). تلخّص هذه المراجعة ما يقوله الموقع والوثائق وصفحة PyPI ومستودع GitHub وسياسة خصوصية الخدمة المستضافة، وما يتطلبه التثبيت، وكيف يقارن LibreTranslate بأدوات الترجمة الأخرى في الدليل.',
    metaDescription: 'مراجعة LibreTranslate: واجهة ترجمة مجانية AGPL-3.0 مع واجهة ويب تستضيفها بنفسك، مبنية على Argos Translate. تثبيت بـ pip أو Docker. لم تُختبر.',
    twitterDescription: 'مراجعة LibreTranslate: خادم ترجمة مجاني ومفتوح المصدر بواجهة ويب وREST API. التثبيت والخصوصية والخطط المستضافة والحدود والبدائل.',
    audience: 'المطورون والفرق الذين يريدون استضافة خادم ترجمة مجاني ومفتوح المصدر بأنفسهم بدلًا من خدمة ترجمة سحابية — تغطي التثبيت واللغات والخصوصية والخطط المستضافة والصيانة والحدود والبدائل.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'مراجعة libretranslate',
      'libretranslate استضافة ذاتية',
      'libretranslate docker',
      'libretranslate api',
      'واجهة ترجمة ذاتية الاستضافة',
      'خادم ترجمة مفتوح المصدر',
      'libretranslate مقابل argos translate',
      'libretranslate تنزيل',
      'هل يستخدم libretranslate الذكاء الاصطناعي',
      'libretranslate متطلبات العتاد',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate خادم ترجمة مجاني ومفتوح المصدر (AGPL-3.0) بواجهة ويب وREST API؛ وبحسب ملف README هو مستضاف ذاتيًا ويعمل بمحرك Argos Translate.** الإصدار 1.11.0 بتاريخ 14 ديسمبر 2026. يستند إلى مصادر مكتوبة قُرئت في 23 ديسمبر 2026، دون اختبار.',
    quickAnswerTop: {
      ar: {
        question: 'هل LibreTranslate أداة ترجمة محلية؟',
        answer: 'نعم، عندما تستضيفه بنفسك: يصفه ملف README بأنه مستضاف ذاتيًا بالكامل، وتشغّله الوثائق على جهازك بنماذج Argos Translate، فيبقى النص على خادمك. أما الموقع العام وواجهة API المدفوعة فهما الخدمة المستضافة للمشروع، ويُرسل إليها النص. لم يفحص PromptQuorum حركة الشبكة ولم يختبر أيًّا منهما، لذلك هذا وصف المشروع نفسه.',
        bullets: [
          'هو خادم لا تطبيق سطح مكتب: ثبّته بـ `pip install libretranslate` أو Docker، وشغّله، ثم افتح `http://localhost:5000`.',
          'بحسب وثائقه، تغطي REST API الترجمة وكشف اللغة وترجمة الملفات وقوائم اللغات؛ ولا حاجة إلى مفتاح API ما لم تفعّل التحقق من المفاتيح.',
          'بحسب الوثائق، اللغات نماذج تُحمَّل عند البدء: كل المتاح افتراضيًا، وأقل منها عبر `--load-only`.',
          'بحسب بوابة المشروع، واجهة API المستضافة خدمة مدفوعة منفصلة بلا مفتاح مجاني.',
          'الإصدار 1.11.0 بتاريخ 14 ديسمبر 2026، ولا تذكر الوثائق متطلبات للعتاد. لم يختبر PromptQuorum أيًّا من هذا.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'الإجابة السريعة', anchor: 'quick-answer' },
      { label: 'الحصول على LibreTranslate', anchor: 'get-it' },
      { label: 'LibreTranslate في لمحة', anchor: 'at-a-glance' },
      { label: 'ما هو LibreTranslate', anchor: 'what-is-libretranslate' },
      { label: 'كيف تبدأ', anchor: 'how-to-get-started' },
      { label: 'اللغات والنماذج والعتاد', anchor: 'models-hardware' },
      { label: 'الخصوصية والترخيص والتكلفة', anchor: 'privacy' },
      { label: 'المفاضلات: المزايا والقيود', anchor: 'tradeoffs' },
      { label: 'LibreTranslate مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من ينبغي أن يستخدم LibreTranslate', anchor: 'who-should-use' },
      { label: 'من لا ينبغي أن يستخدم LibreTranslate', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate خادم ترجمة مجاني ومفتوح المصدر بواجهة ويب وREST API، تستضيفه بنفسك بحسب README، ويترجم بمحرك Argos Translate المفتوح المصدر.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل أنك تشغّل موقع ترجمة صغيرًا خاصًا بك على حاسوبك أو خادمك: تثبّته مرة واحدة، وتُحمَّل نماذج اللغات، ثم ترسل تطبيقاتك أو متصفحك النص إليه بدلًا من خدمة على الإنترنت.',
          },
        ],
        items: [
          'الادعاء المحلي: يترجم التثبيت الذاتي بنماذج Argos Translate على خادمك؛ ويحتاج التثبيت إلى الإنترنت، ولا تذكر الوثائق متى تُنزَّل النماذج أول مرة.',
          `الترخيص والمشروع: AGPL-3.0، وشيفرته مفتوحة ينشرها LibreTranslate Contributors على GitHub، وله ${ST.ar('libretranslate')} نجمة.`,
          'التثبيت: أمر pip واحد أو سكربت Docker، ثم متصفح على المنفذ 5000؛ وهو أداة طرفية لا تطبيق بنقرتين.',
          'الصيانة: الإصدار 1.11.0 بتاريخ 14 ديسمبر 2026 ([إصدارات GitHub](https://github.com/LibreTranslate/LibreTranslate/releases)، قُرئت في 23 ديسمبر 2026)، وآخر تعديل على المستودع في 22 ديسمبر 2026. وتذكر ملاحظات الإصدار إصلاحًا واحدًا، لتعليق عند إنهاء عامل Gunicorn.',
          'الثغرات: لا تذكر الوثائق متطلبات للعتاد (ويعطي قالب مزوّد استضافة أرقامًا استرشادية، انظر أدناه)، ولا يوجد مثبّت، ولا تتضمن هذه المراجعة قياسًا لجودة الترجمة.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'الحصول على LibreTranslate',
        content: [
          '**لا يملك LibreTranslate مثبّتًا: تشغّله كحزمة Python أو داخل Docker، لذا يلزم طرفية.** البدء السريع هو `pip install libretranslate` ثم `libretranslate`، فتُقدَّم واجهة الويب على `http://localhost:5000`.',
        ],
        columns: ['المنصة', 'مصدر الحصول'],
        rows: [
          {
            'المنصة': 'حزمة Python (pip)',
            'مصدر الحصول': '`pip install libretranslate` ثم `libretranslate` — راجع [صفحة PyPI](https://pypi.org/project/libretranslate/)',
          },
          {
            'المنصة': 'Docker',
            'مصدر الحصول': 'انسخ المستودع ثم شغّل `./run.sh` (Linux وmacOS) أو `run.bat` (Windows)',
          },
          {
            'المنصة': 'Docker مع معالج NVIDIA',
            'مصدر الحصول': '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            'المنصة': 'Gunicorn وKubernetes',
            'مصدر الحصول': 'أمر Gunicorn ومخطط Helm في [دليل التثبيت](https://docs.libretranslate.com/guides/installation/)',
          },
          {
            'المنصة': 'الوثائق',
            'مصدر الحصول': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            'المنصة': 'الموقع الإلكتروني',
            'مصدر الحصول': '[libretranslate.com](https://libretranslate.com) — وهو أيضًا واجهة الويب المستضافة (يُرسل النص إلى تلك الخدمة)',
          },
          {
            'المنصة': 'مفاتيح API المستضافة',
            'مصدر الحصول': '[portal.libretranslate.com](https://portal.libretranslate.com) — خطط مدفوعة',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مصدر الحصول': '[سياسة خصوصية الخدمة المستضافة](https://portal.libretranslate.com/privacy.html)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'مصدر الحصول': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) — AGPL-3.0',
          },
        ],
        note: 'الإصدار الحالي **1.11.0**، صدر في 14 ديسمبر 2026 ([إصدارات GitHub](https://github.com/LibreTranslate/LibreTranslate/releases)، قُرئت في 23 ديسمبر 2026)؛ وآخر تعديل على المستودع في 22 ديسمبر 2026. يلزم طرفية مع Python أو Docker؛ ولم يجد PromptQuorum ملف .dmg أو .exe أو صفحة متجر أو ملفات مرفقة بالإصدارات. تغطي سياسة الخصوصية الخدمة المستضافة لا خادمك الخاص.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate في لمحة',
        columns: ['الخاصية', 'LibreTranslate'],
        rows: [
          {
            'الخاصية': 'المنصة',
            LibreTranslate: 'Python أو Docker على macOS وWindows وLinux؛ مخطط Helm لـ Kubernetes',
          },
          {
            'الخاصية': 'السعر',
            LibreTranslate: 'البرنامج مجاني؛ واجهة API المستضافة مدفوعة',
          },
          {
            'الخاصية': 'الترخيص',
            LibreTranslate: 'AGPL-3.0، مفتوح المصدر',
          },
          {
            'الخاصية': 'مكان التشغيل',
            LibreTranslate: 'على خادمك بنماذج Argos Translate؛ وتوجد أيضًا خدمة مستضافة',
          },
          {
            'الخاصية': 'الواجهات',
            LibreTranslate: 'واجهة ويب، REST API، سطر أوامر',
          },
          {
            'الخاصية': 'اللغات',
            LibreTranslate: 'النماذج التي تحمّلها؛ وعرض الموقع العام 51 رمز لغة',
          },
          {
            'الخاصية': 'آخر تحديث',
            LibreTranslate: 'الإصدار 1.11.0 في 14 ديسمبر 2026؛ والمستودع في 22 ديسمبر',
          },
          {
            'الخاصية': 'خادم API محلي',
            LibreTranslate: 'نعم: REST API هي المنتج نفسه',
          },
          {
            'الخاصية': 'معالج الرسوميات',
            LibreTranslate: 'اختياري، عبر ملف Docker Compose خاص بـ CUDA',
          },
        ],
        note: 'عدد اللغات مأخوذ من قائمة اللغات في الموقع العام، قُرئت في 23 ديسمبر 2026 (51 رمز لغة)، ويتغير مع إضافة النماذج. ويقدّم الخادم المستضاف ذاتيًا اللغات التي حمّلها. وعبارة «غير مذكور» تعني غير معروف لا غير مدعوم.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'ما هو LibreTranslate',
        content: [
          '**LibreTranslate خدمة ترجمة تشغّلها بنفسك، وليس نموذج ترجمة خاصًا به.** يصفه README بأنه واجهة ترجمة آلية مجانية ومفتوحة المصدر ومستضافة ذاتيًا بالكامل، ولا تعتمد، خلافًا لواجهات أخرى، على برمجيات مملوكة مثل Google أو Azure؛ والمحرك هو مكتبة [Argos Translate](https://github.com/argosopentech/argos-translate) المفتوحة المصدر، التي يتناولها PromptQuorum منفصلة في [مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review). ويضيف LibreTranslate واجهة ويب وREST API وحدودًا للطلبات.',
          'تسرد وثائق API نقاط وصول للترجمة وكشف اللغة وترجمة الملفات وقائمة اللغات والاقتراحات وفحص الحالة. ضبط لغة المصدر على `auto` يكشف اللغة، وضبط `format` على `html` يحافظ على الوسوم، و`alternatives` يعيد مرشحات إضافية. ومن الإعدادات الاختيارية حدود عدد الأحرف، وحدود معدل الطلبات لكل عميل، ومفاتيح API، ومفتاح لإيقاف واجهة الويب، وذاكرة مؤقتة للترجمات.',
          'المشروع مجتمعي: يذكر الموقع LibreTranslate Contributors، وتُترجم الواجهة عبر Weblate. ويُستخدم الاسم أيضًا لواجهة API مستضافة مدفوعة تُشغَّل من موقع المشروع نفسه. أما إدراج المشروع في [Localhosted](https://localhosted.com/libretranslate)، وهو دليل مستقل، فلم يطالب به المشروع. تعتمد هذه المراجعة على مصادر مكتوبة فقط ولم تتضمن تجربة عملية، لذلك لا تُقيَّم جودة الترجمة ولا سرعتها.',
          'أضاف الإصدار 1.10.0 (24 نوفمبر 2026) القواميس المصطلحية بحسب [ملاحظات الإصدار](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0)، وتصف [وثائق API](https://docs.libretranslate.com/guides/api_usage/) معاملًا باسم `glossary` يصل إلى 200 مدخل. وتصف الوثائق أيضًا [خادم MCP](https://docs.libretranslate.com/guides/mcp_server/) (حزمة npm باسم `@libretranslate/mcp`) عنوانه الافتراضي الخدمة المستضافة [libretranslate.com](https://libretranslate.com) التي تتطلب هناك مفتاح API، وتسرد [تكاملات](https://docs.libretranslate.com/guides/integrations/) مثل إضافة Discourse وإضافات Firefox. قرأ PromptQuorum هذه الصفحات في 23 ديسمبر 2026 ولم يختبر أيًّا من هذه الميزات.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيف تبدأ',
        content: [
          '**الإعداد هو تثبيت بـ pip وأمر واحد لتشغيل الخادم وتبويب في المتصفح.** تتبع الخطوات البدء السريع في الوثائق.',
        ],
        numberedItems: [
          {
            title: 'ثبّت الحزمة',
            whyItMatters: 'شغّل `pip install libretranslate` في بيئة تحوي Python 3.8 أو أحدث.',
          },
          {
            title: 'شغّل الخادم',
            whyItMatters: 'شغّل `libretranslate`؛ يستمع افتراضيًا على 127.0.0.1 والمنفذ 5000. أضف `--load-only en,es,fr` لتحميل لغات أقل وبدء أسرع.',
          },
          {
            title: 'افتح واجهة الويب',
            whyItMatters: 'تصفّح `http://localhost:5000` لترجمة النصوص أو الملفات.',
          },
          {
            title: 'استدعِ API',
            whyItMatters: 'أرسل `curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`؛ ويعرض البدء السريع الرد `{"translatedText":"Hola"}`.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: 'اللغات والنماذج والعتاد',
        content: [
          '**افتراضيًا يثبّت LibreTranslate المستضاف ذاتيًا دعم كل اللغات المتاحة، ويحدّ `--load-only` اللغات التي تُحمَّل.** تسرد [صفحة اللغات في الوثائق](https://docs.libretranslate.com/guides/supported_languages/) 98 زوجًا من اللغات بأحجام نماذج من 62 إلى 272 MB، منها 115 MB لكل من الإنجليزية إلى اليابانية والإنجليزية إلى الكورية (قُرئت في 23 ديسمبر 2026). وأظهرت قائمة اللغات في الموقع العام في ذلك اليوم 51 رمز لغة. وحين لا يوجد زوج مباشر تقول الوثائق إن البرنامج يمر عادة عبر الإنجليزية، ويشير [README الخاص بـ Argos Translate](https://github.com/argosopentech/argos-translate) إلى فقدان بعض الجودة عندها. لم يقس PromptQuorum أحجام النماذج ولا زمن البدء ولا جودة الترجمة.',
          'لا تذكر الوثائق أي متطلب للذاكرة أو القرص أو المعالج. ويعطي مزوّد الاستضافة [Railway](https://railway.com/deploy/libretranslate-translation) في قالبه الخاص أرقامًا استرشادية (قُرئت في 23 ديسمبر 2026): معالج افتراضي واحد وذاكرة 2 GB وتخزين 1 GB لثلاث لغات؛ ومعالجان و4 GB و3 GB لإحدى عشرة لغة؛ وذاكرة لا تقل عن 8 GB وتخزين نحو 10 GB لأكثر من 30 لغة. هذه أرقام طرف ثالث لا أرقام المشروع، ولم يختبرها PromptQuorum.',
          'ويُوصف تسريع GPU عبر ملف Docker Compose منفصل لـ CUDA 12.4.1 وبيئة Docker من NVIDIA، لذا يعمل البدء السريع بـ pip دون GPU. قيم افتراضية تستحق المعرفة: يستمع الأمر `libretranslate` على 127.0.0.1 فقط، ويستخدم 4 خيوط، ولا يفرض حدًّا للأحرف أو الطلبات حتى تضبطه. أما في Docker فالأمر مختلف: يستبدل سكربت نقطة الدخول في الصورة القيمة الافتراضية 127.0.0.1 بالقيمة 0.0.0.0 (كل الواجهات) داخل الحاوية، ويربط ملف `docker-compose.yml` الخاص بالمشروع المنفذ 5000:5000 دون تحديد عنوان للمضيف (قُرئ الاثنان في المستودع في 23 ديسمبر 2026)، لذا قد يكون تثبيت Docker متاحًا من شبكتك ما لم تقيّده. وللإنتاج يوصي [دليل التثبيت](https://docs.libretranslate.com/guides/installation/) بتشغيله عبر Gunicorn أو Docker لتفادي تسرّب الذاكرة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والترخيص والتكلفة',
        content: [
          '**بحسب README، LibreTranslate مستضاف ذاتيًا بالكامل ويترجم بمكتبة Argos Translate، لذا يترجم الخادم الذي تشغّله النص على جهازك أنت.** ويشير إدراج مستقل في Localhosted إلى الفرق: النص المكتوب في الموقع العام يذهب إلى الخدمة المستضافة، بينما يعالجه النشر الذاتي على خادمك. لم يفحص PromptQuorum حركة الشبكة ولا ما تجلبه الاعتماديات، لذلك هذا وصف المشروع نفسه.',
          'وبالنسبة للخدمة المستضافة، تقول [سياسة الخصوصية](https://portal.libretranslate.com/privacy.html)، المحدّثة في 23 سبتمبر 2025، إنها لا تخزّن نصوص الترجمة ولا تسجّلها، وتسجّل عناوين IP مع مفاتيح API لمدة يومين لمنع إساءة الاستخدام، وتستخدم Stripe للمدفوعات، ولا تستخدم تقنيات تتبع، وإن كان يمكن أن تحمل ملفات تعريف الارتباط بيانات مصادقة أو كشف احتيال. وتذكر عنوانًا بريديًا في سانت بطرسبرغ بولاية فلوريدا في الولايات المتحدة. هذه تصريحات المشروع، ولم يستطع PromptQuorum التحقق منها.',
          'البرنامج مجاني بترخيص AGPL-3.0، وهو يفرض التزامات إذا عدّلته وقدّمته للآخرين عبر الشبكة، لذا اقرأ نص الترخيص أولًا؛ وتنظّم [سياسة علامة تجارية](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md) منفصلة استخدام الاسم. أما مفاتيح API المستضافة فمدفوعة: تعرض البوابة ثلاث خطط بسعر 14 و29 و58 دولارًا أمريكيًا شهريًا، بلا مفاتيح مجانية، مع ضمان استرداد خلال 7 أيام وحدّ 2,000 حرف لكل استدعاء. وتقول أسئلتها الشائعة إنك لست مضطرًا للدفع ويمكنك استضافة خادمك الخاص، وإن كان تشغيل خادم بالأداء نفسه قد يكلّف أكثر من مفتاح.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المفاضلات: المزايا والقيود',
        columns: ['الميزة', 'ما تعنيه في الاستخدام الفعلي', 'القيد / تنبيه'],
        rows: [
          {
            'الميزة': 'تستضيفه بنفسك',
            'ما تعنيه في الاستخدام الفعلي': 'يمكن أن يبقى النص على خادمك.',
            'القيد / تنبيه': 'يتطلب طرفية وPython أو Docker؛ وتغطي سياسة الخصوصية الخدمة المستضافة فقط.',
          },
          {
            'الميزة': 'مجاني ومفتوح المصدر',
            'ما تعنيه في الاستخدام الفعلي': 'شيفرة AGPL-3.0 ولا رسوم لكل كلمة.',
            'القيد / تنبيه': 'النسخ المعدّلة المقدَّمة عبر الشبكة تترتب عليها التزامات AGPL.',
          },
          {
            'الميزة': 'REST API مع واجهة ويب',
            'ما تعنيه في الاستخدام الفعلي': 'خادم واحد يخدم تطبيقاتك وصفحة متصفح.',
            'القيد / تنبيه': 'أنت من يضبط مفاتيح API والحدود والواجهة.',
          },
          {
            'الميزة': 'محرك مفتوح',
            'ما تعنيه في الاستخدام الفعلي': 'نماذج Argos Translate بدلًا من Google أو Azure.',
            'القيد / تنبيه': 'لم تُختبر جودة الترجمة.',
          },
          {
            'الميزة': 'GPU اختياري',
            'ما تعنيه في الاستخدام الفعلي': 'يتوفر ملف Compose خاص بـ CUDA.',
            'القيد / تنبيه': 'لا تُنشر هنا أرقام للسرعة.',
          },
          {
            'الميزة': 'مستودع نشط',
            'ما تعنيه في الاستخدام الفعلي': 'الإصدار 1.10.0 في 24 نوفمبر و1.11.0 في 14 ديسمبر 2026؛ والإيداعات حتى 22 ديسمبر.',
            'القيد / تنبيه': 'تذكر ملاحظات 1.11.0 إصلاحًا واحدًا. وتخلط الإيداعات الأخيرة بين إصلاحات الشيفرة وترجمات الواجهة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate مقابل البدائل',
        content: [
          'أقرب أدوات الترجمة في الدليل هي المحرك الذي يقوم عليه LibreTranslate، ومسار لترجمة الكتب، وتطبيق iPhone. أما LTEngine من مؤسسة GitHub نفسها فليس في الدليل، ويرد هنا لأن README الخاص به يصف واجهة API متوافقة مع LibreTranslate.',
        ],
        columns: ['التطبيق', 'المنصات', 'السعر والترخيص', 'الدور', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': 'LibreTranslate',
            'المنصات': 'Mac وWindows وLinux، ذاتي الاستضافة',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الدور': 'خادم ترجمة وAPI',
            'الفرق الرئيسي': 'واجهة ويب وREST API على خادمك',
          },
          {
            'التطبيق': '[Argos Translate](/ar/power-local-llm/argos-translate-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر والترخيص': 'مجاني، MIT',
            'الدور': 'مكتبة ترجمة دون اتصال',
            'الفرق الرئيسي': 'محركه؛ Python وسطر الأوامر فقط',
          },
          {
            'التطبيق': '[TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الدور': 'ترجمة الكتب والمستندات',
            'الفرق الرئيسي': 'نموذج لغوي محلي أو سحابي لا محرك ترجمة',
          },
          {
            'التطبيق': '[On-Device AI Translator](/ar/power-local-llm/on-device-ai-translator-review)',
            'المنصات': 'iPhone',
            'السعر والترخيص': 'مجاني جزئيًا، مغلق المصدر',
            'الدور': 'تطبيق ترجمة للهاتف',
            'الفرق الرئيسي': 'يشغّل نماذج لغوية على الجهاز؛ تطبيق لا خادم',
          },
          {
            'التطبيق': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            'المنصات': 'مستضاف ذاتيًا (Rust)',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الدور': 'خادم ترجمة بنماذج لغوية كبيرة',
            'الفرق الرئيسي': 'API متوافقة مع LibreTranslate؛ ونماذج عبر llama.cpp',
          },
        ],
        note: 'تتغير تفاصيل المنصات والأسعار والميزات في تطبيقات الجهات الأخرى كثيرًا. تحقق من التفاصيل الحالية في صفحة كل مشروع قبل أن تقرر.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من ينبغي أن يستخدم LibreTranslate',
        items: [
          '**المطورون.** تناسب REST API السكربتات والتطبيقات ومسارات العمل التي تحتاج ترجمة تحت سيطرتك.',
          '**الفرق التي تُبقي النص داخليًا.** يعالج الخادم الذاتي الاستضافة النص على جهازك، بحسب README.',
          '**مستخدمو المصادر المفتوحة.** شيفرة AGPL-3.0 علنية والبرنامج بلا تكلفة.',
          '**مستخدمو homelab وDocker.** مسارات Docker وCompose وHelm موثقة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا ينبغي أن يستخدم LibreTranslate',
        items: [
          '**من يريد تطبيقًا بنقرتين.** لا يوجد مثبّت؛ ويستخدم الإعداد pip أو Docker.',
          '**القراء الذين يحتاجون جودة مثبتة.** لم يختبر PromptQuorum الدقة ولا السرعة.',
          '**من يريد واجهة API مستضافة مجانية.** تقدّم البوابة خططًا مدفوعة ولا مفاتيح مجانية.',
          '**مستخدمو الهواتف.** انظر إلى On-Device AI Translator لـ iPhone بدلًا من ذلك.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل LibreTranslate دون اتصال؟',
            a: 'يصفه README بأنه مستضاف ذاتيًا بالكامل ويقول الموقع إنه قادر على العمل دون اتصال، لذا يترجم الخادم الذي تشغّله بالنماذج المثبتة. يحتاج التثبيت إلى الشبكة، ولم يختبره PromptQuorum وهو مقطوع الاتصال.',
          },
          {
            q: 'هل LibreTranslate هو نفسه Argos Translate؟',
            a: 'لا. Argos Translate هي مكتبة الترجمة المفتوحة المصدر التي تشغّل محرك LibreTranslate؛ ويضيف LibreTranslate واجهة الويب وREST API والحدود. وكلٌّ منهما مشروع مستقل.',
          },
          {
            q: 'هل أحتاج إلى مفتاح API؟',
            a: 'لا يلزم لخادم تشغّله بنفسك: التحقق من المفاتيح معطّل افتراضيًا ويفعّله `--api-keys`. ولجعل المفتاح إلزاميًا تقول الوثائق بضبط `--req-limit 0` مع `--api-keys`. أما واجهة API المستضافة في بوابة المشروع فتتطلب مفتاحًا مدفوعًا.',
          },
          {
            q: 'هل يترجم الملفات ويكشف اللغات؟',
            a: 'يسرد مرجع API المسارين `/translate_file` و`/detect`، ويكشف ضبط المصدر على `auto` اللغة. وتسرد إعدادات النسخة العامة، التي قُرئت في 23 ديسمبر 2026، هذه الصيغ: ‎.txt و.odt و.odp و.docx و.pptx و.epub و.html و.srt و.pdf. ويمكن للخادم المستضاف ذاتيًا تعطيل ترجمة الملفات بـ `--disable-files-translation`. قد تختلف قائمة الخادم المستضاف ذاتيًا. لم يختبر PromptQuorum هذه الصيغ.',
          },
          {
            q: 'هل يحتاج إلى GPU؟',
            a: 'لا يُذكر أي متطلب. ويُوثَّق استخدام GPU عبر ملف Docker Compose منفصل لـ CUDA 12.4.1؛ ولا يذكر البدء السريع بـ pip أي GPU.',
          },
          {
            q: 'هل يستخدم LibreTranslate الذكاء الاصطناعي؟',
            a: 'يترجم LibreTranslate عبر Argos Translate الذي يستخدم بحسب [README](https://github.com/argosopentech/argos-translate) الخاص به OpenNMT في الترجمة. وتنشر مؤسسة GitHub نفسها [LTEngine](https://github.com/LibreTranslate/LTEngine)، الذي يصفه README الخاص به بأنه واجهة API للترجمة بالذكاء الاصطناعي المحلي تعتمد على نماذج لغوية كبيرة عبر llama.cpp ومتوافقة مع LibreTranslate. قرأ PromptQuorum الاثنين في 23 ديسمبر 2026 ولم يختبر أيًّا منهما.',
          },
          {
            q: 'ما مدى دقة LibreTranslate؟',
            a: 'لا يملك PromptQuorum مقياسًا للدقة ولم يختبر جودة الترجمة. ويشير README الخاص بـ Argos Translate إلى أن الترجمة عبر لغة وسيطة تفقد بعض الجودة. وكتبت [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate)، وهي جهة تجارية منافسة، في 19 مارس 2026 أن الدقة تختلف باختلاف زوج اللغات وأنها أقل ثباتًا في الأزواج التقنية والقانونية وقليلة الموارد، ووجد [مقال homelab](https://mustafa.net/tools/ai/libretranslate/) مستقل أن الجودة أدنى من خدمات السحابة الكبرى في النصوص المعقدة. كلاهما رأي بلا منهج منشور، وقد قُرئا في 23 ديسمبر 2026. جرّب زوج اللغات الذي يهمك.',
          },
          {
            q: 'هل LibreTranslate مجاني تمامًا؟',
            a: 'البرنامج مجاني بترخيص AGPL-3.0، واستضافته بنفسك لا تكلف سوى خادمك. أما واجهة API المستضافة في libretranslate.com فتتطلب مفتاحًا مدفوعًا: تعرض [البوابة](https://portal.libretranslate.com) 14 و29 و58 دولارًا أمريكيًا شهريًا، وبحد 2,000 حرف لكل استدعاء، ولا مفتاح مجانيًا (قُرئت في 23 ديسمبر 2026؛ ويحاسب المزوّد بالدولار الأمريكي). وتقول أسئلة البوابة الشائعة إن خادمًا بالأداء نفسه قد يكلّف أكثر من مفتاح. اقرأ الترخيص أولًا لأن AGPL تضع شروطًا على خدمات الشبكة؛ وهذا ليس استشارة قانونية.',
          },
          {
            q: 'كيف أنزّل LibreTranslate وأحدّثه؟',
            a: 'لا يوجد مثبّت ولا صفحة تنزيل. بحسب [الوثائق](https://docs.libretranslate.com/guides/installation/) يُثبَّت بـ `pip install libretranslate` أو بتشغيل صورة Docker، ويُحدَّث بـ `pip install -U libretranslate` أو `docker pull libretranslate/libretranslate`؛ وتُحدَّث نماذج اللغات منفصلة بـ `--update-models`. وأحدث إصدار على GitHub قُرئ في 23 ديسمبر 2026 هو 1.11.0 ولا ملفات مرفقة به. لم ينفذ PromptQuorum أوامر التحديث.',
          },
          {
            q: 'كم تحتاج LibreTranslate من الذاكرة ومساحة القرص؟',
            a: 'لا تذكر الوثائق أي متطلب. وتسرد [صفحة اللغات](https://docs.libretranslate.com/guides/supported_languages/) فيها أحجام نماذج من 62 إلى 272 MB لكل زوج (قُرئت في 23 ديسمبر 2026). ويذكر مزوّد الاستضافة [Railway](https://railway.com/deploy/libretranslate-translation) في قالبه الخاص ذاكرة 2 GB لثلاث لغات و4 GB لإحدى عشرة لغة و8 GB فأكثر لأكثر من 30 لغة. لم يقس PromptQuorum استهلاك الذاكرة.',
          },
          {
            q: 'هل يمكنني استخدام LibreTranslate من Python؟',
            a: 'تُثبَّت الحزمة من [PyPI](https://pypi.org/project/libretranslate/) وتتطلب بحسب الوثائق Python 3.8 أو أحدث. وتسرد [وثائق API](https://docs.libretranslate.com/guides/api_usage/) ارتباطات للغات برمجة عدة، منها Python، ويمكن لأي عميل HTTP استدعاء المسار `/translate`. لم يختبر PromptQuorum هذه الارتباطات.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يناسب LibreTranslate من يريد استضافة خادم ترجمة مجاني ومفتوح المصدر بنفسه، بواجهة ويب للناس وREST API للبرمجيات. له ترخيص AGPL-3.0 وحزمة على PyPI (1.11.0 الصادرة في 14 ديسمبر 2026) ومسارات Docker وCompose وHelm، وكان المستودع لا يزال يتغير في 22 ديسمبر 2026 (قُرئ في 23 ديسمبر 2026).',
          'التحفظات هي النطاق والتحقق: لا يوجد مثبّت، ولا تذكر الوثائق متطلبات للعتاد، ولم يختبر PromptQuorum الادعاءات المتعلقة بالجودة والخصوصية. وخطط واجهة API المستضافة خدمة مدفوعة منفصلة. قبل أن تبني عليه، جرّب زوج لغات واحدًا بنص صغير.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع LibreTranslate](https://libretranslate.com) — نظرة عامة على المنتج وقائمة اللغات وواجهة الويب.',
          '[الوثائق](https://docs.libretranslate.com) — البدء السريع والتثبيت والمعاملات واستخدام API.',
          '[مستودع GitHub](https://github.com/LibreTranslate/LibreTranslate) — README وترخيص AGPL-3.0 وسياسة العلامة التجارية وسجل الإيداعات.',
          '[صفحة المشروع على PyPI](https://pypi.org/project/libretranslate/) — الإصدار 1.11.0 وتاريخ الرفع.',
          '[بوابة API](https://portal.libretranslate.com) — الخطط المستضافة والأسعار والأسئلة الشائعة.',
          '[سياسة خصوصية الخدمة المستضافة](https://portal.libretranslate.com/privacy.html) — التعامل مع البيانات والعنوان البريدي، محدّثة في 23 سبتمبر 2025.',
          '[إدراج Localhosted](https://localhosted.com/libretranslate) — إدراج مستقل لم يطالب به المشروع.',
          '[إصدارات GitHub](https://github.com/LibreTranslate/LibreTranslate/releases) — الإصداران 1.10.0 و1.11.0 مع ملاحظات الإصدار وتواريخه.',
          '[صفحة نماذج اللغات](https://docs.libretranslate.com/guides/supported_languages/) — أزواج اللغات وأحجام النماذج.',
          '[مستودع Argos Translate](https://github.com/argosopentech/argos-translate) — README عن محرك OpenNMT والترجمة عبر لغة وسيطة.',
          '[مستودع LTEngine](https://github.com/LibreTranslate/LTEngine) — README الخادم المعتمد على نماذج لغوية كبيرة والمتوافق مع LibreTranslate.',
          '[قالب Railway](https://railway.com/deploy/libretranslate-translation) — أرقام استرشادية من مزوّد استضافة.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — رأي جهة منافسة في الدقة، بتاريخ 19 مارس 2026.',
          '[مقال homelab على mustafa.net](https://mustafa.net/tools/ai/libretranslate/) — انطباعات مستخدم مستقل.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة الترجمة المفتوحة المصدر دون اتصال التي تقف وراء محرك LibreTranslate.',
          '[مراجعة TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review) — ترجمة كتب كاملة بنموذج محلي أو سحابي.',
          '[مراجعة On-Device AI Translator](/ar/power-local-llm/on-device-ai-translator-review) — ترجمة دون اتصال بنماذج لغوية على iPhone.',
          '[الدليل الكامل لبرمجيات النماذج اللغوية المحلية](/ar/directory) — دليل أوسع لأدوات الذكاء الاصطناعي المحلية عبر المنصات.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-19',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Productivity & Knowledge Tools',
    heroImage: '/images/libretranslate-review-hero-ko.webp',
    title: 'LibreTranslate 리뷰: 직접 호스팅하는 무료 번역 API와 웹 인터페이스',
    seoTitle: 'LibreTranslate 리뷰: 무료 셀프 호스팅 번역기',
    intro: 'LibreTranslate는 무료 오픈소스(AGPL-3.0) 기계 번역 서버입니다. pip나 Docker로 설치하면 내 컴퓨터에서 웹 인터페이스와 REST API를 제공하고, 번역 엔진은 Argos Translate 라이브러리입니다. 즉 Google이나 Azure가 아니라 직접 내려받은 모델이 텍스트를 번역합니다. 이 프로젝트는 [libretranslate.com](https://libretranslate.com)에서 유료 호스팅 API도 운영합니다. 이 리뷰는 공식 사이트, 문서, PyPI 페이지, GitHub 저장소, 호스팅 서비스의 개인정보처리방침이 말하는 내용과 설치 과정, 디렉터리의 다른 번역 도구와의 비교를 정리합니다.',
    metaDescription: 'LibreTranslate 리뷰: Argos Translate 기반, 직접 호스팅하는 무료 AGPL-3.0 번역 API와 웹 UI. 직접 테스트하지 않음.',
    twitterDescription: 'LibreTranslate 리뷰: 웹 인터페이스와 REST API를 갖춘 무료 오픈소스 번역 서버. 설치, 개인정보, 호스팅 요금제, 한계, 대안.',
    audience: '클라우드 번역 서비스 대신 무료 오픈소스 번역 서버를 직접 호스팅하려는 개발자와 팀을 위한 글입니다. 설치, 언어, 개인정보, 호스팅 요금제, 유지보수, 한계, 대안을 다룹니다.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LibreTranslate review',
    targetKeywords: [
      'libretranslate 리뷰',
      'libretranslate 셀프 호스팅',
      'libretranslate docker',
      'libretranslate api',
      '셀프 호스팅 번역 api',
      '오픈소스 번역 서버',
      'libretranslate argos translate 차이',
      'libretranslate 다운로드',
      'libretranslate ai 사용',
      'libretranslate 하드웨어 요구 사항',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux',
    ],
    leadAnswerBlock: '**LibreTranslate는 웹 인터페이스와 REST API를 갖춘 무료 오픈소스(AGPL-3.0) 번역 서버이며, README에 따르면 직접 호스팅하고 Argos Translate 엔진으로 동작합니다.** 1.11.0 버전은 2026년 12월 14일자입니다. 2026년 12월 23일에 읽은 문서에 근거하며 직접 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'LibreTranslate는 로컬 번역 도구입니까?',
        answer: '직접 호스팅하면 그렇습니다. README는 완전한 셀프 호스팅이라고 설명하고, 문서도 내 컴퓨터에서 Argos Translate 모델로 실행하므로 텍스트가 내 서버에 머뭅니다. 반면 공개 사이트와 유료 API는 프로젝트의 호스팅 서비스이며 텍스트가 해당 서비스로 전송됩니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았고 둘 중 어느 쪽도 테스트하지 않았으므로, 이는 프로젝트 자체의 설명입니다.',
        bullets: [
          '데스크톱 앱이 아니라 서버입니다. `pip install libretranslate` 또는 Docker로 설치해 실행한 뒤 `http://localhost:5000`을 엽니다.',
          '문서에 따르면 REST API는 번역, 언어 감지, 파일 번역, 언어 목록을 제공하며, 키 검사를 켜지 않으면 API 키가 필요 없습니다.',
          '문서에 따르면 언어는 시작할 때 불러오는 모델이며 기본값은 사용 가능한 전부이고, `--load-only`로 줄일 수 있습니다.',
          '프로젝트 포털에 따르면 호스팅 API는 별도의 유료 서비스이며 무료 키는 없습니다.',
          '1.11.0 버전은 2026년 12월 14일자이며 문서에는 하드웨어 요구 사항이 없습니다. PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'LibreTranslate 받기', anchor: 'get-it' },
      { label: 'LibreTranslate 한눈에 보기', anchor: 'at-a-glance' },
      { label: 'LibreTranslate란', anchor: 'what-is-libretranslate' },
      { label: '시작하기', anchor: 'how-to-get-started' },
      { label: '언어, 모델, 하드웨어', anchor: 'models-hardware' },
      { label: '개인정보, 라이선스, 비용', anchor: 'privacy' },
      { label: '장단점', anchor: 'tradeoffs' },
      { label: 'LibreTranslate와 대안 비교', anchor: 'vs-alternatives' },
      { label: 'LibreTranslate가 적합한 사람', anchor: 'who-should-use' },
      { label: 'LibreTranslate가 맞지 않는 사람', anchor: 'who-should-not-use' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LibreTranslate는 웹 인터페이스와 REST API를 갖춘 무료 오픈소스 번역 서버로, README에 따르면 직접 호스팅하며 오픈소스 Argos Translate 엔진으로 번역합니다.',
          },
          {
            type: 'plain-terms',
            text: '내 컴퓨터나 서버에서 작은 번역 웹사이트를 직접 운영한다고 생각하면 됩니다. 한 번 설치하고 언어 모델을 불러오면, 앱이나 브라우저가 온라인 서비스 대신 그곳으로 텍스트를 보냅니다.',
          },
        ],
        items: [
          '로컬 관련 설명: 셀프 호스팅 설치는 내 서버에서 Argos Translate 모델로 번역합니다. 설치에는 인터넷이 필요하고, 모델을 처음 내려받는 시점은 문서에 나와 있지 않습니다.',
          `라이선스와 프로젝트: AGPL-3.0이며 LibreTranslate Contributors가 GitHub에 코드를 공개했고 별은 ${ST.ko('libretranslate')}개입니다.`,
          '설치: pip 명령 하나 또는 Docker 스크립트 후 브라우저에서 5000번 포트를 엽니다. 더블클릭 앱이 아니라 터미널 도구입니다.',
          '유지보수: 1.11.0 버전은 2026년 12월 14일자이고([GitHub 릴리스](https://github.com/LibreTranslate/LibreTranslate/releases), 2026년 12월 23일에 읽음) 저장소는 2026년 12월 22일에 마지막으로 변경되었습니다. 릴리스 노트에는 Gunicorn 워커 종료 시 멈춤 문제에 대한 수정 한 건만 나와 있습니다.',
          '공백: 문서에 하드웨어 요구 사항이 없고(호스팅 업체의 템플릿이 참고 사양을 제시합니다, 아래 참조), 설치 프로그램이 없으며, 이 리뷰에는 번역 품질 벤치마크가 없습니다.',
        ],
      },
      getItLibreTranslate: {
        id: 'get-it',
        title: 'LibreTranslate 받기',
        content: [
          '**LibreTranslate에는 설치 프로그램이 없고 Python 패키지나 Docker로 실행하므로 터미널이 필요합니다.** 빠른 시작은 `pip install libretranslate`를 실행한 뒤 `libretranslate`를 실행하는 것이며, 웹 인터페이스가 `http://localhost:5000`에서 제공됩니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'Python 패키지(pip)',
            '받는 곳': '`pip install libretranslate` 후 `libretranslate` 실행 — [PyPI 페이지](https://pypi.org/project/libretranslate/) 참조',
          },
          {
            '플랫폼': 'Docker',
            '받는 곳': '저장소를 클론한 뒤 `./run.sh`(Linux, macOS) 또는 `run.bat`(Windows) 실행',
          },
          {
            '플랫폼': 'NVIDIA GPU용 Docker',
            '받는 곳': '`docker compose -f docker-compose.cuda.yml up -d --build` (CUDA 12.4.1)',
          },
          {
            '플랫폼': 'Gunicorn과 Kubernetes',
            '받는 곳': 'Gunicorn 명령과 Helm 차트는 [설치 가이드](https://docs.libretranslate.com/guides/installation/)에 있음',
          },
          {
            '플랫폼': '문서',
            '받는 곳': '[docs.libretranslate.com](https://docs.libretranslate.com)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[libretranslate.com](https://libretranslate.com) — 호스팅 웹 인터페이스이기도 함(텍스트는 해당 서비스로 전송)',
          },
          {
            '플랫폼': '호스팅 API 키',
            '받는 곳': '[portal.libretranslate.com](https://portal.libretranslate.com) — 유료 요금제',
          },
          {
            '플랫폼': '개인정보처리방침',
            '받는 곳': '[호스팅 서비스 개인정보처리방침](https://portal.libretranslate.com/privacy.html)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[github.com/LibreTranslate/LibreTranslate](https://github.com/LibreTranslate/LibreTranslate) — AGPL-3.0',
          },
        ],
        note: '현재 버전은 **1.11.0**이며 2026년 12월 14일에 릴리스되었습니다([GitHub 릴리스](https://github.com/LibreTranslate/LibreTranslate/releases), 2026년 12월 23일에 읽음). 저장소는 2026년 12월 22일에 마지막으로 변경되었습니다. 터미널과 Python 또는 Docker가 필요합니다. PromptQuorum은 .dmg, .exe, 스토어 등록 정보, 릴리스 첨부 파일을 찾지 못했습니다. 개인정보처리방침은 호스팅 서비스에 관한 것이며 내 서버에는 적용되지 않습니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'LibreTranslate 한눈에 보기',
        columns: ['항목', 'LibreTranslate'],
        rows: [
          {
            '항목': '플랫폼',
            LibreTranslate: 'macOS, Windows, Linux에서 Python 또는 Docker. Kubernetes용 Helm 차트',
          },
          {
            '항목': '가격',
            LibreTranslate: '소프트웨어는 무료, 호스팅 API는 유료',
          },
          {
            '항목': '라이선스',
            LibreTranslate: 'AGPL-3.0, 오픈소스',
          },
          {
            '항목': '실행 위치',
            LibreTranslate: '내 서버에서 Argos Translate 모델 사용. 호스팅 서비스도 별도로 존재',
          },
          {
            '항목': '인터페이스',
            LibreTranslate: '웹 인터페이스, REST API, 명령줄',
          },
          {
            '항목': '언어',
            LibreTranslate: '불러온 모델에 따름. 공개 사이트에는 언어 코드 51개가 표시됨',
          },
          {
            '항목': '최근 업데이트',
            LibreTranslate: '2026년 12월 14일 1.11.0 릴리스, 저장소는 12월 22일 변경',
          },
          {
            '항목': '로컬 API 서버',
            LibreTranslate: '예: REST API가 제품 자체',
          },
          {
            '항목': 'GPU',
            LibreTranslate: '선택 사항, CUDA용 Docker Compose 파일 사용',
          },
        ],
        note: '언어 수는 2026년 12월 23일에 읽은 공개 사이트의 언어 목록(언어 코드 51개) 기준이며 모델이 추가되면 달라집니다. 셀프 호스팅 서버는 불러온 언어를 제공합니다. 언급이 없는 항목은 지원 안 함이 아니라 알 수 없음을 뜻합니다.',
      },
      whatIsLibreTranslate: {
        id: 'what-is-libretranslate',
        title: 'LibreTranslate란',
        content: [
          '**LibreTranslate는 직접 운영하는 번역 서비스이며, 자체 번역 모델이 아닙니다.** README는 이를 완전히 셀프 호스팅하는 무료 오픈소스 기계 번역 API로 설명하며, 다른 API와 달리 Google이나 Azure 같은 독점 소프트웨어에 의존하지 않는다고 밝힙니다. 엔진은 오픈소스 [Argos Translate](https://github.com/argosopentech/argos-translate) 라이브러리이며, 이는 [Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review)에서 따로 다룹니다. LibreTranslate는 그 위에 웹 인터페이스, REST API, 요청 제한을 더합니다.',
          'API 문서에는 번역, 언어 감지, 파일 번역, 언어 목록, 제안, 상태 점검용 엔드포인트가 나와 있습니다. 원본 언어를 `auto`로 두면 언어를 감지하고, `format`을 `html`로 두면 마크업을 유지하며, `alternatives`는 추가 후보를 돌려줍니다. 선택 설정으로는 글자 수 제한, 클라이언트별 요청 제한, API 키, 웹 인터페이스를 끄는 스위치, 번역 캐시가 있습니다.',
          '이 프로젝트는 커뮤니티가 만듭니다. 웹사이트에는 LibreTranslate Contributors가 표기되어 있고 인터페이스는 Weblate로 번역됩니다. 같은 이름이 프로젝트 자체 사이트에서 운영하는 유료 호스팅 API에도 쓰입니다. 독립 디렉터리 [Localhosted](https://localhosted.com/libretranslate)의 등록 정보는 프로젝트 측에서 아직 소유권을 신청하지 않은 상태입니다. 이 리뷰는 문서화된 자료만 바탕으로 했고 직접 테스트하지 않았으므로 번역 품질과 속도는 평가하지 않습니다.',
          '1.10.0 버전(2026년 11월 24일)은 [릴리스 노트](https://github.com/LibreTranslate/LibreTranslate/releases/tag/v1.10.0)에 따르면 용어집을 추가했고, [API 문서](https://docs.libretranslate.com/guides/api_usage/)는 최대 200개 항목을 담는 `glossary` 매개변수를 설명합니다. 문서는 또한 [MCP 서버](https://docs.libretranslate.com/guides/mcp_server/)(npm 패키지 `@libretranslate/mcp`)를 설명하는데, 기본 주소는 호스팅 서비스인 [libretranslate.com](https://libretranslate.com)이며 그곳에서는 API 키가 필요합니다. 또 Discourse 플러그인과 Firefox 확장 같은 [연동](https://docs.libretranslate.com/guides/integrations/)을 나열합니다. PromptQuorum은 이 페이지들을 2026년 12월 23일에 읽었고 이 기능들은 테스트하지 않았습니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하기',
        content: [
          '**설정은 pip 설치, 서버를 시작하는 명령 하나, 브라우저 탭 하나로 이뤄집니다.** 단계는 문서의 빠른 시작을 따릅니다.',
        ],
        numberedItems: [
          {
            title: '패키지 설치',
            whyItMatters: 'Python 3.8 이상 환경에서 `pip install libretranslate`를 실행합니다.',
          },
          {
            title: '서버 시작',
            whyItMatters: '`libretranslate`를 실행합니다. 기본적으로 127.0.0.1의 5000번 포트에서 대기합니다. `--load-only en,ko`를 붙이면 불러오는 언어가 줄어 더 빨리 시작합니다. 문서의 언어 페이지에는 영어와 한국어 사이의 모델(113~115 MB)이 나와 있습니다.',
          },
          {
            title: '웹 인터페이스 열기',
            whyItMatters: '브라우저에서 `http://localhost:5000`에 접속해 텍스트나 파일을 번역합니다.',
          },
          {
            title: 'API 호출',
            whyItMatters: '`curl -X POST http://localhost:5000/translate -d q="Hello" -d source=en -d target=es`를 보냅니다. 빠른 시작에는 응답으로 `{"translatedText":"Hola"}`가 나와 있습니다.',
          },
        ],
      },
      modelsHardware: {
        id: 'models-hardware',
        title: '언어, 모델, 하드웨어',
        content: [
          '**기본적으로 셀프 호스팅 LibreTranslate는 사용 가능한 모든 언어의 지원을 설치하며, `--load-only`로 불러올 언어를 제한할 수 있습니다.** [문서의 언어 페이지](https://docs.libretranslate.com/guides/supported_languages/)에는 98개 언어 쌍과 62~272 MB의 모델 크기가 나와 있으며, 영어에서 일본어, 영어에서 한국어는 각각 115 MB입니다(2026년 12월 23일에 읽음). 같은 날 공개 사이트의 언어 목록에는 언어 코드가 51개 있었습니다. 직접 쌍이 없으면 문서에 따라 프로그램은 보통 영어를 거치며, [Argos Translate README](https://github.com/argosopentech/argos-translate)는 이때 품질이 어느 정도 떨어진다고 밝힙니다. PromptQuorum은 모델 크기, 시작 시간, 번역 품질을 측정하지 않았습니다.',
          '문서에는 RAM, 디스크, CPU 요구 사항이 없습니다. 호스팅 업체 [Railway](https://railway.com/deploy/libretranslate-translation)는 자체 템플릿에서 참고 사양을 제시합니다(2026년 12월 23일에 읽음). 3개 언어에 1 vCPU, RAM 2 GB, 저장소 1 GB, 11개 언어에 2 vCPU, 4 GB, 3 GB, 30개 이상의 언어에 RAM 8 GB 이상과 저장소 약 10 GB입니다. 이는 프로젝트가 아닌 제3자의 수치이며 PromptQuorum은 테스트하지 않았습니다.',
          'GPU 가속은 CUDA 12.4.1과 NVIDIA Docker 런타임용 별도 Docker Compose 파일로 설명되어 있어, pip 빠른 시작은 GPU 없이 실행됩니다. 알아 둘 기본값: `libretranslate` 명령은 127.0.0.1에서만 대기하고, 스레드 4개를 사용하며, 설정하기 전에는 글자 수나 요청 수 제한이 없습니다. Docker에서는 다릅니다. 이미지의 진입 스크립트가 컨테이너 안에서 기본값 127.0.0.1을 0.0.0.0(모든 인터페이스)으로 바꾸고, 프로젝트의 `docker-compose.yml`은 호스트 주소를 지정하지 않고 5000:5000 포트를 연결합니다(둘 다 2026년 12월 23일에 저장소에서 읽음). 따라서 제한하지 않으면 Docker 설치는 네트워크에서 접근될 수 있습니다. 프로덕션에서는 [설치 가이드](https://docs.libretranslate.com/guides/installation/)가 메모리 누수를 피하기 위해 Gunicorn 또는 Docker로 실행하라고 권합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보, 라이선스, 비용',
        content: [
          '**README에 따르면 LibreTranslate는 완전히 셀프 호스팅이며 Argos Translate 라이브러리로 번역하므로, 내가 운영하는 서버는 텍스트를 내 컴퓨터에서 번역합니다.** 독립 등록 정보인 Localhosted는 그 차이를 짚습니다. 공개 웹사이트에 입력한 텍스트는 호스팅 서비스로 가고, 셀프 호스팅 배포는 내 서버에서 처리합니다. PromptQuorum은 네트워크 트래픽이나 의존성이 가져오는 내용을 검사하지 않았으므로 이는 프로젝트 자체의 설명입니다.',
          '호스팅 서비스에 대해 [개인정보처리방침](https://portal.libretranslate.com/privacy.html)(2025년 9월 23일 갱신)은 번역 텍스트를 저장하거나 기록하지 않고, 악용을 막기 위해 IP 주소를 API 키와 함께 2일간 기록하며, 결제에 Stripe를 쓰고, 추적 기술을 쓰지 않는다고 밝힙니다. 다만 쿠키에 인증이나 사기 탐지 데이터가 담길 수 있습니다. 미국 플로리다주 세인트피터즈버그의 우편 주소도 제시합니다. 이는 프로젝트의 진술이며 PromptQuorum은 검증하지 못했습니다.',
          '소프트웨어는 AGPL-3.0에 따라 무료이며, 수정해서 네트워크로 다른 사람에게 제공하면 의무가 따르므로 먼저 라이선스 전문을 읽어야 합니다. 이름 사용은 별도의 [상표 정책](https://github.com/LibreTranslate/LibreTranslate/blob/main/TRADEMARK.md)이 규정합니다. 호스팅 API 키는 유료입니다. 포털에는 월 14미국 달러, 29미국 달러, 58미국 달러의 세 요금제, 무료 키 없음, 7일 환불 보장, 호출당 2,000자 제한이 나와 있습니다. 포털 FAQ는 돈을 낼 필요 없이 직접 서버를 호스팅할 수 있다고 하면서도, 같은 성능의 서버를 운영하는 비용이 키 하나보다 클 수 있다고 말합니다.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점',
        columns: ['장점', '실제 사용에서의 의미', '한계 / 주의'],
        rows: [
          {
            '장점': '직접 호스팅',
            '실제 사용에서의 의미': '텍스트가 내 서버에 머물 수 있음.',
            '한계 / 주의': '터미널과 Python 또는 Docker 필요. 개인정보처리방침은 호스팅 서비스만 다룸.',
          },
          {
            '장점': '무료 오픈소스',
            '실제 사용에서의 의미': 'AGPL-3.0 코드, 단어당 요금 없음.',
            '한계 / 주의': '수정본을 네트워크로 제공하면 AGPL 의무가 따름.',
          },
          {
            '장점': 'REST API와 웹 인터페이스',
            '실제 사용에서의 의미': '서버 한 대가 앱과 브라우저 페이지를 함께 처리.',
            '한계 / 주의': 'API 키, 제한, 인터페이스는 직접 설정.',
          },
          {
            '장점': '개방형 엔진',
            '실제 사용에서의 의미': 'Google이나 Azure 대신 Argos Translate 모델 사용.',
            '한계 / 주의': '번역 품질은 테스트하지 않음.',
          },
          {
            '장점': '선택적 GPU',
            '실제 사용에서의 의미': 'CUDA용 Compose 파일 제공.',
            '한계 / 주의': '여기서는 속도 수치를 게시하지 않음.',
          },
          {
            '장점': '활발한 저장소',
            '실제 사용에서의 의미': '1.10.0은 11월 24일, 1.11.0은 2026년 12월 14일 릴리스. 커밋은 12월 22일까지.',
            '한계 / 주의': '1.11.0 노트에는 수정 한 건. 최근 커밋은 코드 수정과 인터페이스 번역이 섞여 있음.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'LibreTranslate와 대안 비교',
        content: [
          '디렉터리에서 가장 가까운 번역 도구는 LibreTranslate가 기반으로 삼는 엔진, 책 번역 파이프라인, iPhone 앱입니다. 같은 GitHub 조직의 LTEngine은 디렉터리에는 없지만, README가 LibreTranslate와 호환되는 API를 설명하므로 함께 싣습니다.',
        ],
        columns: ['앱', '플랫폼', '가격과 라이선스', '역할', '주요 차이'],
        rows: [
          {
            '앱': 'LibreTranslate',
            '플랫폼': 'Mac, Windows, Linux, 셀프 호스팅',
            '가격과 라이선스': '무료, AGPL-3.0',
            '역할': '번역 서버와 API',
            '주요 차이': '내 서버에서 웹 UI와 REST API 제공',
          },
          {
            '앱': '[Argos Translate](/ko/power-local-llm/argos-translate-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격과 라이선스': '무료, MIT',
            '역할': '오프라인 번역 라이브러리',
            '주요 차이': '그 엔진. Python과 명령줄만 지원',
          },
          {
            '앱': '[TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격과 라이선스': '무료, AGPL-3.0',
            '역할': '책과 문서 번역',
            '주요 차이': '번역 엔진이 아닌 로컬/클라우드 언어 모델',
          },
          {
            '앱': '[On-Device AI Translator](/ko/power-local-llm/on-device-ai-translator-review)',
            '플랫폼': 'iPhone',
            '가격과 라이선스': '프리미엄, 비공개 소스',
            '역할': '휴대폰 번역 앱',
            '주요 차이': '기기에서 언어 모델 실행. 서버가 아닌 앱',
          },
          {
            '앱': '[LTEngine](https://github.com/LibreTranslate/LTEngine)',
            '플랫폼': '셀프 호스팅(Rust)',
            '가격과 라이선스': '무료, AGPL-3.0',
            '역할': 'LLM 번역 서버',
            '주요 차이': 'LibreTranslate 호환 API. llama.cpp로 LLM 사용',
          },
        ],
        note: '서드파티 앱의 플랫폼, 가격, 기능 세부 사항은 자주 바뀝니다. 결정하기 전에 각 프로젝트의 페이지에서 최신 정보를 확인하십시오.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'LibreTranslate가 적합한 사람',
        items: [
          '**개발자.** REST API는 직접 통제하는 번역이 필요한 스크립트, 앱, 파이프라인에 적합합니다.',
          '**텍스트를 사내에 두려는 팀.** README에 따르면 셀프 호스팅 서버는 내 컴퓨터에서 텍스트를 처리합니다.',
          '**오픈소스 사용자.** AGPL-3.0 코드는 공개되어 있고 소프트웨어는 무료입니다.',
          '**홈랩과 Docker 사용자.** Docker, Compose, Helm 경로가 문서화되어 있습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'LibreTranslate가 맞지 않는 사람',
        items: [
          '**더블클릭 앱을 원하는 사람.** 설치 프로그램이 없고, 설정에는 pip 또는 Docker를 씁니다.',
          '**검증된 품질이 필요한 독자.** PromptQuorum은 정확도와 속도를 테스트하지 않았습니다.',
          '**무료 호스팅 API를 원하는 사람.** 포털에는 유료 요금제만 있고 무료 키는 없습니다.',
          '**휴대폰 사용자.** 대신 iPhone용 On-Device AI Translator를 살펴보십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LibreTranslate는 오프라인에서 작동합니까?',
            a: 'README는 완전한 셀프 호스팅이라고 설명하고 웹사이트는 오프라인 사용이 가능하다고 하므로, 직접 운영하는 서버는 설치된 모델로 번역합니다. 설치에는 네트워크가 필요하며 PromptQuorum은 연결을 끊은 상태에서 테스트하지 않았습니다.',
          },
          {
            q: 'LibreTranslate는 Argos Translate와 같은 것입니까?',
            a: '아닙니다. Argos Translate는 LibreTranslate의 엔진을 구동하는 오픈소스 번역 라이브러리이고, LibreTranslate는 웹 인터페이스, REST API, 제한 기능을 더합니다. 각각 별도의 프로젝트입니다.',
          },
          {
            q: 'API 키가 필요합니까?',
            a: '직접 운영하는 서버에는 필요 없습니다. 키 검사는 기본적으로 꺼져 있으며 `--api-keys`로 켤 수 있습니다. 키를 필수로 만들려면 문서에 따라 `--req-limit 0`을 `--api-keys`와 함께 설정합니다. 프로젝트 포털의 호스팅 API에는 유료 키가 필요합니다.',
          },
          {
            q: '파일을 번역하고 언어를 감지할 수 있습니까?',
            a: 'API 레퍼런스에는 `/translate_file`과 `/detect`가 있고, 원본을 `auto`로 설정하면 언어를 감지합니다. 2026년 12월 23일에 읽은 공개 인스턴스 설정에는 .txt, .odt, .odp, .docx, .pptx, .epub, .html, .srt, .pdf 파일 형식이 나와 있습니다. 셀프 호스팅 서버는 `--disable-files-translation`으로 파일 번역을 끌 수 있습니다. 셀프 호스팅 서버의 목록은 다를 수 있습니다. PromptQuorum은 이 형식들을 테스트하지 않았습니다.',
          },
          {
            q: 'GPU가 필요합니까?',
            a: '요구 사항은 나와 있지 않습니다. GPU 사용은 CUDA 12.4.1용 별도 Docker Compose 파일로 설명되어 있으며, pip 빠른 시작에는 GPU 언급이 없습니다.',
          },
          {
            q: 'LibreTranslate는 AI를 사용합니까?',
            a: 'LibreTranslate는 Argos Translate로 번역하며, Argos Translate는 [README](https://github.com/argosopentech/argos-translate)에 따르면 번역에 OpenNMT를 사용합니다. 같은 GitHub 조직은 [LTEngine](https://github.com/LibreTranslate/LTEngine)도 공개하는데, 그 README는 llama.cpp를 통한 대규모 언어 모델 기반의 로컬 AI 번역 API이며 LibreTranslate와 호환된다고 설명합니다. PromptQuorum은 둘 다 2026년 12월 23일에 읽었고 어느 쪽도 테스트하지 않았습니다.',
          },
          {
            q: 'LibreTranslate는 얼마나 정확합니까?',
            a: 'PromptQuorum에는 정확도 벤치마크가 없고 번역 품질을 테스트하지 않았습니다. Argos Translate README는 중간 언어를 거치는 번역에서 품질이 어느 정도 떨어진다고 밝힙니다. 경쟁 상용 업체인 [MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate)은 2026년 3월 19일에 정확도가 언어 쌍에 따라 다르고 기술, 법률, 자료가 적은 언어 쌍에서 덜 일정하다고 썼으며, 독립적인 [홈랩 글](https://mustafa.net/tools/ai/libretranslate/)은 복잡한 텍스트에서 품질이 대형 클라우드 서비스보다 낮다고 봤습니다. 둘 다 공개된 방법이 없는 의견이며 2026년 12월 23일에 읽었습니다. 사용하는 언어 쌍으로 직접 시험해 보십시오.',
          },
          {
            q: 'LibreTranslate는 완전히 무료입니까?',
            a: '소프트웨어는 AGPL-3.0에 따라 무료이며, 직접 호스팅하면 자신의 서버 비용만 듭니다. libretranslate.com의 호스팅 API에는 유료 키가 필요합니다. [포털](https://portal.libretranslate.com)에는 월 14미국 달러, 29미국 달러, 58미국 달러, 호출당 2,000자 제한, 무료 키 없음이 나와 있습니다(2026년 12월 23일에 읽음. 업체가 미국 달러로 청구). 포털 FAQ는 같은 성능의 서버 비용이 키 하나보다 클 수 있다고 말합니다. AGPL은 네트워크 서비스에 조건을 붙이므로 먼저 라이선스를 읽으십시오. 이는 법률 자문이 아닙니다.',
          },
          {
            q: 'LibreTranslate를 어떻게 내려받고 업데이트합니까?',
            a: '설치 프로그램도 다운로드 페이지도 없습니다. [문서](https://docs.libretranslate.com/guides/installation/)에 따르면 `pip install libretranslate`로 설치하거나 Docker 이미지를 실행하고, `pip install -U libretranslate` 또는 `docker pull libretranslate/libretranslate`로 업데이트합니다. 언어 모델은 `--update-models`로 따로 업데이트합니다. 2026년 12월 23일에 읽은 GitHub 최신 릴리스는 1.11.0이며 첨부 파일이 없습니다. PromptQuorum은 업데이트 명령을 실행하지 않았습니다.',
          },
          {
            q: 'LibreTranslate에는 RAM과 디스크가 얼마나 필요합니까?',
            a: '문서에는 요구 사항이 나와 있지 않습니다. [언어 페이지](https://docs.libretranslate.com/guides/supported_languages/)에는 쌍마다 62~272 MB의 모델 크기가 나와 있습니다(2026년 12월 23일에 읽음). 호스팅 업체 [Railway](https://railway.com/deploy/libretranslate-translation)는 자체 템플릿에서 3개 언어에 RAM 2 GB, 11개 언어에 4 GB, 30개 이상의 언어에 8 GB 이상을 제시합니다. PromptQuorum은 메모리 사용량을 측정하지 않았습니다.',
          },
          {
            q: 'Python에서 LibreTranslate를 쓸 수 있습니까?',
            a: '패키지는 [PyPI](https://pypi.org/project/libretranslate/)에서 설치하며 문서에 따르면 Python 3.8 이상이 필요합니다. [API 문서](https://docs.libretranslate.com/guides/api_usage/)에는 Python을 포함한 여러 언어의 바인딩이 나와 있고, 어떤 HTTP 클라이언트로도 `/translate` 엔드포인트를 호출할 수 있습니다. PromptQuorum은 바인딩을 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '사람을 위한 웹 인터페이스와 소프트웨어를 위한 REST API를 갖춘 무료 오픈소스 번역 서버를 직접 호스팅하고 싶다면 LibreTranslate가 적합합니다. AGPL-3.0 라이선스, PyPI 패키지(2026년 12월 14일에 릴리스된 1.11.0), Docker, Compose, Helm 경로가 있고, 저장소는 2026년 12월 22일에도 변경이 이어지고 있었습니다(2026년 12월 23일에 읽음).',
          '주의할 점은 범위와 검증입니다. 설치 프로그램이 없고, 문서에 하드웨어 요구 사항이 없으며, 품질과 개인정보에 관한 주장은 PromptQuorum이 테스트하지 않았습니다. 호스팅 API 요금제는 별도의 유료입니다. 무언가를 구축하기 전에 작은 텍스트로 언어 쌍 하나를 먼저 시험해 보십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LibreTranslate 웹사이트](https://libretranslate.com) — 제품 개요, 언어 목록, 웹 인터페이스.',
          '[문서](https://docs.libretranslate.com) — 빠른 시작, 설치, 인수, API 사용법.',
          '[GitHub 저장소](https://github.com/LibreTranslate/LibreTranslate) — README, AGPL-3.0 라이선스, 상표 정책, 커밋 기록.',
          '[PyPI 프로젝트 페이지](https://pypi.org/project/libretranslate/) — 1.11.0 버전과 업로드 날짜.',
          '[API 포털](https://portal.libretranslate.com) — 호스팅 요금제, 가격, FAQ.',
          '[호스팅 서비스 개인정보처리방침](https://portal.libretranslate.com/privacy.html) — 데이터 처리와 우편 주소, 2025년 9월 23일 갱신.',
          '[Localhosted 등록 정보](https://localhosted.com/libretranslate) — 프로젝트가 인수하지 않은 독립 등록 정보.',
          '[GitHub 릴리스](https://github.com/LibreTranslate/LibreTranslate/releases) — 1.10.0과 1.11.0 버전의 릴리스 노트와 날짜.',
          '[언어 모델 페이지](https://docs.libretranslate.com/guides/supported_languages/) — 언어 쌍과 모델 크기.',
          '[Argos Translate 저장소](https://github.com/argosopentech/argos-translate) — OpenNMT 엔진과 중간 언어 경유 번역에 관한 README.',
          '[LTEngine 저장소](https://github.com/LibreTranslate/LTEngine) — LLM 기반이며 LibreTranslate와 호환되는 서버의 README.',
          '[Railway 템플릿](https://railway.com/deploy/libretranslate-translation) — 호스팅 업체의 참고 사양.',
          '[MachineTranslation.com](https://www.machinetranslation.com/blog/libretranslate-vs-google-translate) — 경쟁 업체의 정확도 관련 견해, 2026년 3월 19일자.',
          '[mustafa.net 홈랩 글](https://mustafa.net/tools/ai/libretranslate/) — 독립 사용자의 인상.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — LibreTranslate 엔진 뒤의 오픈소스 오프라인 번역 라이브러리.',
          '[TranslateBooksWithLLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review) — 로컬 또는 클라우드 모델로 책 전체를 번역.',
          '[On-Device AI Translator 리뷰](/ko/power-local-llm/on-device-ai-translator-review) — iPhone용 오프라인 언어 모델 번역.',
          '[로컬 LLM 소프트웨어 종합 디렉터리](/ko/directory) — 여러 플랫폼의 로컬 AI 도구를 아우르는 더 넓은 디렉터리.',
        ],
      },
    },
  },
}
