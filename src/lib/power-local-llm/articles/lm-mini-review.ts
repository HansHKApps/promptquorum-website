// LM Mini Review: Chat App for On-Device and Home-Server AI (iPhone, iPad, Android, Mac)
// Slug: lm-mini-review
// Companion to: locally-ai-review, chapper-review, enchanted-review, pocketpal-ai-review, private-mind-review,
// anythingllm-mobile-review, lm-studio-review, ollama-review, best-local-llm-apps-iphone-2026
// Sources (all read 2026-12-22): App Store listing id6751125309 (US storefront HTML, version history, reviews; DE/FR/ES/JP/BR/KR
// storefronts for in-app purchase prices and localized titles), Apple iTunes lookup API, Google Play listing net.neuro9.lmmini,
// lmmini.com (open-source, privacy, terms, download, docs), GitHub slim-elephant/lm-mini README, the neuro9.net privacy policy
// (dated 2025-08-16) and the LM Studio blog post on LM Link. No hands-on use. The request came from the site owner, not
// from the developer: no maker comment exists.
// Last upstream update 2026-12-20 (v1.11.1, App Store version history) => no stale warning. Open core: MIT core on GitHub, Pro and
// store builds closed. Locality is hybrid (on-device + own server + remote relay + optional cloud).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-en.webp',
      title: 'LM Mini Review: iPhone Chat App for On-Device and Home-Server AI',
      seoTitle: 'LM Mini Review: On-Device and Home-Server AI for iPhone',
      intro:
        'LM Mini is a free chat app for iPhone, iPad, Android and Mac from the developer Sultan Haider. According to its App Store listing it can run models on the device, connect to LM Studio, Ollama, Jan AI or oMLX on your own computer, or reach that computer remotely. Its maker publishes the core under the MIT licence and keeps the Pro features closed. Version 1.11.1 was released on 20 December 2026. This review reflects the store listings, the maker\'s website and GitHub repository and both privacy policies, read on 22 December 2026.',
      metaDescription:
        'LM Mini review: chat app for iPhone, iPad, Android and Mac with on-device models and LM Studio or Ollama links. MIT core, Pro tier, privacy.',
      twitterDescription:
        'LM Mini review: a chat app that mixes on-device models, your own LM Studio or Ollama server and optional cloud APIs. MIT-licensed core per its maker, Pro features closed. Where your chats run, and what is unverified.',
      audience:
        'iPhone, iPad and Android owners who want to know whether LM Mini is really local, which of its modes keep chats on their own hardware, what is open source and what needs Pro, and what the sources confirm and do not.',
      readTime: '8 min read',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'LM Mini review',
      targetKeywords: [
        'lm mini app review',
        'lm mini iphone',
        'lm mini android',
        'lm mini open source',
        'lm mini pro',
        'lm studio iphone app',
        'ollama client for iphone',
        'on-device ai chat ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini is a chat app for iPhone, iPad, Android and Mac that runs models on the device or connects to LM Studio, Ollama or Jan AI on your own computer.** **Its maker calls the core open source (MIT); Pro features stay closed.**',
      quickAnswerTop: {
        en: {
          question: 'Does LM Mini keep my chats on my own devices?',
          answer:
            'Per its listing and the maker\'s policy, ordinary chats stay on the device or go to the computer you set up. Cloud providers you add, the remote relay and Firebase analytics are exceptions, and PromptQuorum tested none of it.',
          bullets: [
            'Free on the [App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) and on [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini); a Pro tier is sold as in-app purchases.',
            'Latest version 1.11.1, released on 20 December 2026 (App Store version history, read on 22 December 2026).',
            'The core is on [GitHub](https://github.com/slim-elephant/lm-mini) under the MIT licence; Pro features and the official store builds contain closed components, per the maker.',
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
          label: 'What Is LM Mini?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'Where Your Chats Run',
          anchor: 'where-it-runs',
        },
        {
          label: 'Get It',
          anchor: 'get-it',
        },
        {
          label: 'Pricing',
          anchor: 'pricing',
        },
        {
          label: 'Free Core and Pro Features',
          anchor: 'open-core',
        },
        {
          label: 'Features Listed by the Developer',
          anchor: 'key-features',
        },
        {
          label: 'Privacy Policies and Data Flow',
          anchor: 'privacy',
        },
        {
          label: 'Who Should Use It',
          anchor: 'who-should-use',
        },
        {
          label: 'What PromptQuorum Could Not Verify',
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
              text:
                'LM Mini is a chat app for iPhone, iPad, Android and Mac that can run models on the device, connect to a model server on your own computer, or reach that computer remotely; its maker publishes the free core as open source under the MIT licence.',
            },
            {
              type: 'plain-terms',
              text:
                'You install it from the App Store or Google Play and pick a mode: download a model to the phone, point the app at LM Studio, Ollama, Jan AI or oMLX on your network, or use the maker\'s remote service (Pro). Cloud providers such as OpenRouter are optional extras with your own key.',
            },
          ],
          items: [
            'Developer: Sultan Haider; the App Store shows "© 2026 Neuro9". The first release was on 20 September 2025, and the last upstream update was version 1.11.1 on 20 December 2026, per the App Store version history read on 22 December 2026.',
            'Reach: on 22 December 2026 the US App Store showed 4.4 stars from 173 ratings and Google Play showed 3.7 from 50 reviews with "1K+" downloads.',
            'Platforms: iOS and iPadOS 16.0 or later, macOS 14.0 or later and watchOS 10.0 or later per the App Store, and Android 7.0 or later per lmmini.com; Windows and Linux only through a companion relay.',
            'Source: the core is on GitHub under the MIT licence; per the maker, Pro features and the official store builds contain closed components.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'This review is based on the App Store listings of seven storefronts, the Google Play listing, the maker\'s website lmmini.com (open-source page, privacy policy, terms, docs), the GitHub README and the older neuro9.net privacy policy, all read on 22 December 2026. It involved no hands-on use, network inspection or benchmarking, and the maker was not asked for comment.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'What Is LM Mini?',
          content: [
            '**LM Mini is a chat client for local and remote language models on Apple devices and Android.** The US App Store lists it as "LM Mini for Ollama & LM Studio" with the subtitle "Private Offline AI Chat", which is the developer\'s own wording, and the description covers "phone-side models and your desktop local setup".',
            'The developer is listed as Sultan Haider. The listing names no affiliation with LM Studio, Ollama, Jan AI or oMLX, and the lmmini.com terms and privacy policy name no company country.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Where Your Chats Run',
          content: [
            '**LM Mini is hybrid, not purely local: the listing describes three modes, and where a chat runs depends on the mode you pick.**',
          ],
          items: [
            '**On the phone.** You download a model and chat with no internet. The listing says phone models are smaller than hosted ones and that speed depends on the device. Apple Intelligence chat uses the model built into the device. Per lmmini.com, bigger models and MLX models need Pro.',
            '**On your own computer.** The app connects to LM Studio, Ollama, Jan AI or oMLX over Wi-Fi or USB, and lmmini.com adds Unsloth. The model then runs on that computer, not on the phone.',
            '**Remote, through LM Mini Connect or Home.** The listing says remote access is "encrypted with your key". The lmmini.com policy says the relay forwards encrypted packets and does not store chats; lmmini.com lists remote access as Pro.',
            '**In the cloud, if you add it.** Per lmmini.com, cloud providers such as OpenRouter, Mistral, DeepSeek and Gemini work with your own key (Pro). Web search through SearXNG sends queries to a search server, and iCloud sync and an encrypted backup are optional.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get It',
          columns: [
            'Platform',
            'Where to get it',
          ],
          rows: [
            {
              Platform: 'iPhone and iPad',
              'Where to get it':
                '[App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) (free download, iOS or iPadOS 16.0 or later)',
            },
            {
              Platform: 'Apple Watch',
              'Where to get it': 'Same App Store listing (watchOS 10.0 or later)',
            },
            {
              Platform: 'Android',
              'Where to get it':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini) (Android 7.0 or later, per lmmini.com)',
            },
            {
              Platform: 'Mac',
              'Where to get it':
                '[LM Mini Home](https://lmmini.com/download.html) or App Store (macOS 14.0+)',
            },
            {
              Platform: 'Windows and Linux',
              'Where to get it': 'Connect companion for remote access only, per lmmini.com',
            },
            {
              Platform: 'Source code',
              'Where to get it': '[GitHub](https://github.com/slim-elephant/lm-mini) (MIT licence, core only)',
            },
            {
              Platform: 'Website',
              'Where to get it': '[lmmini.com](https://lmmini.com/), not linked from the App Store listing',
            },
            {
              Platform: 'Privacy policy (site)',
              'Where to get it': '[lmmini.com policy](https://lmmini.com/privacy.html) (dated 6 October 2026)',
            },
            {
              Platform: 'Privacy policy (App Store)',
              'Where to get it':
                '[neuro9.net policy](https://neuro9.net/LMMini/privacy.html) (dated 16 August 2025)',
            },
          ],
          note:
            'Version covered: 1.11.1, released on 20 December 2026, which is the last upstream update found, so no stale warning applies. Connected mode needs LM Studio, Ollama, Jan AI or oMLX running on a computer. Per the release notes, 1.11.1 added Danish and Esperanto, plain IP addresses and runtime info for on-device models; 1.11.0 (13 December 2026) added Task mode, where the model browses the web in a floating window and hands back a spreadsheet or PDF, and photo input for on-device vision models. The Connect app for Mac is deprecated and works through 31 December 2026, per lmmini.com.',
        },
        pricing: {
          id: 'pricing',
          title: 'Pricing',
          content: [
            '**LM Mini is a free download with a Pro tier sold as in-app purchases: $4.99 per month, $29.99 per year or $119.99 once for lifetime access, as the [US App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) showed on 22 December 2026.**',
            'Prices differ by storefront and can change. The lmmini.com terms (6 October 2026) tie lifetime access to the period in which the app is "commercially" offered and maintained, and say hosted features may be modified or discontinued with reasonable notice. The next section lists what Pro covers.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: 'Free Core and Pro Features',
          content: [
            '**The maker publishes the free core under the MIT licence on [GitHub](https://github.com/slim-elephant/lm-mini); Pro features and the official store builds contain closed components, per the maker.** The README calls the repository "an exported snapshot" in which the Pro code is replaced by stubs, and the lmmini.com terms say the LM Mini name and logo are proprietary.',
          ],
          columns: [
            'Area',
            'Free (MIT core)',
            'Pro only',
          ],
          rows: [
            {
              Area: 'Servers',
              'Free (MIT core)': 'LM Studio, Ollama, oMLX, Jan, Unsloth',
              'Pro only': 'Remote access over the relay',
            },
            {
              Area: 'On-device models',
              'Free (MIT core)': 'Starter models, one imported GGUF',
              'Pro only': 'Full catalog, MLX, Hugging Face downloads',
            },
            {
              Area: 'Chat',
              'Free (MIT core)': 'Personas, folders, attachments, vision',
              'Pro only': 'Group chat, memory, branching',
            },
            {
              Area: 'Voice',
              'Free (MIT core)': 'Speech-to-text, system voices, Kokoro',
              'Pro only': 'ElevenLabs and Grok voices',
            },
            {
              Area: 'Search and tools',
              'Free (MIT core)': 'SearXNG, MCP',
              'Pro only': 'Pro Search, URL reader, Code Sandbox',
            },
            {
              Area: 'Cloud providers',
              'Free (MIT core)': 'Not in the free list',
              'Pro only': 'Your own key: OpenRouter, Mistral, Gemini',
            },
            {
              Area: 'Data',
              'Free (MIT core)': 'Chat export as PDF or TXT',
              'Pro only': 'App Lock, cloud backup, Markdown export',
            },
          ],
          note:
            'Abridged from the [lmmini.com open-source page](https://lmmini.com/open-source.html), read on 22 December 2026. The US App Store description still lists group chat, memory and background generation without marking them Pro, while the Japanese App Store and Google Play listings label remote access as Pro, so check the in-app paywall before buying.',
        },
        features: {
          id: 'key-features',
          title: 'Features Listed by the Developer',
          content: [
            '**Everything below comes from the App Store description, the lmmini.com pages and the release notes; none of it was tested.**',
          ],
          items: [
            '**Chat.** Conversation history with folders and context-usage tracking, personas, group chat with up to five models, memory, on-device semantic search across chats and background generation. Since version 1.10.14, characters react in chat and SillyTavern cards can be imported. Since 1.10.4, setup lists servers found on Wi-Fi and chat can use a bubble or full-width style.',
            '**Models and servers.** Download and run on-device models, connect to custom servers with custom headers, manage and download models on LM Studio from the phone, and import chats from LM Studio. Version 1.10.7 added a direct Wi-Fi connection to the Mac, and 1.10.10 added the import of one own GGUF or MLX model on any plan. Since 1.10.3, API keys, tokens and server headers are kept in the Keychain or Keystore.',
            '**Voice and images.** Voice chat with Kokoro, German and Russian Piper voices since 1.10.3, and image generation through ComfyUI and Automatic1111.',
            '**Tools and search.** Web search through SearXNG and MCP tool calling; since version 1.10.3, LM Studio MCP tools are also available from Siri and Shortcuts, and since 1.11.0 a Task mode browses the web for a job.',
            '**Devices.** An Apple Watch app since version 1.10.0, Apple Intelligence chat since version 1.10.4 on supported iOS 26 and macOS 26 devices, and an Android app.',
          ],
          note: 'The installed build is the final authority on what works.',
        },
        privacy: {
          id: 'privacy',
          title: 'Privacy Policies and Data Flow',
          content: [
            '**LM Mini has two privacy policies with different dates, and the App Store privacy label says "Data Not Collected", as declared by the developer.**',
            'The policy linked from the App Store (neuro9.net, dated 16 August 2025) says the app does not collect, store or transmit personal data to external servers or third parties, that all processing happens between your device and your local LM Studio server, and that there are no third-party analytics or advertising services. It predates on-device models, Ollama, remote access and cloud providers.',
            'The lmmini.com policy (dated 6 October 2026) says chats stay local by default and that ordinary chat goes to the backend you configure, not to an LM Mini server. It says the relay forwards encrypted packets and does not store chats, and that iCloud sync and an encrypted backup with your own passphrase are optional. It also says the store apps may connect to Google Firebase, with an account ID the policy calls anonymous and Firebase Analytics events such as app opens, platform, paywall views and first purchase, "not chat text or prompts", and that builds compiled from source ship without Firebase configuration.',
            'Google Play\'s Data safety section, as provided by the developer, says no data is collected or shared with third parties.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'The core source code is public, but, per the maker, the Pro features and the official store builds contain closed components, and PromptQuorum has not inspected network traffic. The lmmini.com policy lists Firebase Analytics while the App Store label says "Data Not Collected"; this review cannot say how the two fit together. Anyone using cloud providers, remote access or backups should confirm in the app which data leaves the device.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**iPhone, iPad and Android owners who already run LM Studio, Ollama, Jan AI or oMLX.** One app covers the home server and, when away from it, the phone-side models.',
            '**People who want to try on-device models without a server.** Download a starter model, or use Apple Intelligence on supported devices.',
            '**Users of ComfyUI, Automatic1111 or MCP tools** who want them inside a phone chat client.',
            '**Readers who want to read the code.** The free core is on GitHub under the MIT licence.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What PromptQuorum Could Not Verify',
          items: [
            '**Hands-on behavior.** This review did not time answers, test offline use or measure battery and storage.',
            '**Which build gates which feature.** PromptQuorum did not check which Pro features the store apps lock. The sources also give different counts of free starter models: the GitHub README says six, the lmmini.com docs, download and open-source pages say four, and its getting-started page says six.',
            '**Remote relay and analytics.** The lmmini.com policy describes an encrypted relay and Firebase Analytics without chat text. PromptQuorum did not test the routing or the encryption, and the App Store label says "Data Not Collected".',
            '**Setup friction and paywall complaints.** App Store reviews describe problems: iOS never asked for local network access (9 March 2026); a desktop companion app is required, which the developer calls not true (15 July 2026); the app is full of subscription prompts, to which the developer replies that LM Studio chat is free (10 August 2026). A Google Play review says local models are paywalled, which the developer disputes (6 October 2026); another review says Pro is overpriced (4 November 2026).',
            '**The Mac build.** The App Store listing covers iPhone, iPad and Mac, while lmmini.com names LM Mini Home as the main Mac download; PromptQuorum did not compare the two.',
            '**Languages.** The App Store lists English only, the README names English, German, Spanish, French, Russian and Chinese, and version 1.11.1 added Danish and Esperanto.',
            '**Lifetime access.** The terms tie it to the period the maker commercially offers and maintains the app.',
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
              App: '[Locally AI](/power-local-llm/locally-ai-review)',
              Platforms: 'iOS, macOS',
              'Price / license': 'Free / closed source',
              'Key difference': 'LM Studio\'s official mobile app, with LM Link (preview) to your Mac',
            },
            {
              App: '[Chapper](/power-local-llm/chapper-review)',
              Platforms: 'iOS',
              'Price / license': 'Freemium / closed source',
              'Key difference': 'Client for LM Studio, Ollama and OpenAI-compatible servers',
            },
            {
              App: '[Enchanted](/power-local-llm/enchanted-review)',
              Platforms: 'iOS, macOS',
              'Price / license': 'Free / Apache 2.0',
              'Key difference': 'Ollama-only client with no models of its own',
            },
            {
              App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
              Platforms: 'iOS, Android',
              'Price / license': 'Free / MIT',
              'Key difference': 'Open-source on-device chat with its own model library',
            },
            {
              App: '[Private Mind](/power-local-llm/private-mind-review)',
              Platforms: 'iOS, Android',
              'Price / license': 'Free / MIT',
              'Key difference': 'Open-source offline chat with on-device document Q&A',
            },
            {
              App: '[AnythingLLM Mobile](/power-local-llm/anythingllm-mobile-review)',
              Platforms: 'iOS, Android',
              'Price / license': 'Free / MIT',
              'Key difference': 'Remote access to your local AnythingLLM workspace',
            },
          ],
          note:
            'Rows summarise the linked PromptQuorum reviews, which read each app\'s own listing; competitor details change often, so confirm each app\'s current price, license and platforms on its own listing. LM Link is in preview and needs an LM Studio account, per the [LM Studio blog](https://lmstudio.ai/blog/locally-lm-link), read on 22 December 2026.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Does LM Mini run on Android?',
              a:
                'Yes. The maker lists an Android app on Google Play for Android 7.0 or later. On 22 December 2026 the listing showed 3.7 stars from 50 reviews, "1K+" downloads and an update dated 18 December 2026.',
            },
            {
              q: 'Is LM Mini open source?',
              a:
                'Partly, per the maker. The free core is on GitHub under the MIT licence. The lmmini.com pages say Pro features, the LM Mini name and logo, and hosted services in the official store builds are proprietary.',
            },
            {
              q: 'How do I connect LM Mini to LM Studio?',
              a:
                'Per the lmmini.com docs, open Developer in LM Studio, start the server, switch on "Serve on Local Network" and enter http://<your computer\'s IP address>:1234 in LM Mini. Phone and computer must share a Wi-Fi network; guest networks can block the connection, and "localhost" does not work on the phone. Ollama uses port 11434.',
            },
            {
              q: 'How does LM Mini compare with Locally AI and LM Link?',
              a:
                'Locally AI is LM Studio\'s own mobile app, and LM Link, announced on 4 June 2026, links it to your computer with end-to-end encryption; LM Studio calls it a preview that needs an LM Studio account. Per its listing, LM Mini also connects to Ollama, Jan AI and oMLX and sells a Pro tier. See the [Locally AI review](/power-local-llm/locally-ai-review).',
            },
            {
              q: 'What is Apple Intelligence chat in LM Mini?',
              a:
                'Added in version 1.10.4, it chats with the model built into the device, with no download, on supported iOS 26 and macOS 26 devices. It is separate from downloaded models and from your own server.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content:
            'LM Mini is a feature-rich chat client for iPhone, iPad, Android and Mac that treats "local" as a spectrum: models on the phone, models on your own computer, a remote route to it and optional cloud APIs. The App Store version history lists the latest 25 releases, 8 September to 20 December 2026. In its favour, per the sources, are a public MIT core and a documented Free and Pro split. Its limits are closed components in the Pro features and store builds, an App Store privacy policy that dates from August 2025, a Firebase Analytics statement next to a "Data Not Collected" label, and reviews that report setup and paywall friction. It suits readers who already run LM Studio, Ollama or Jan AI; anyone who wants a fully open-source on-device app should compare [Private Mind](/power-local-llm/private-mind-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review), and anyone who wants LM Studio\'s own mobile app should read the [Locally AI review](/power-local-llm/locally-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[LM Mini on the App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) — description, version history, in-app purchases, privacy label, ratings and reviews, read on 22 December 2026; the German, French, Spanish, Japanese, Korean and Brazilian storefronts were read for prices and listing text.',
            '[Apple lookup data for LM Mini](https://itunes.apple.com/lookup?id=6751125309&country=us) — version, release dates, supported devices and file size, read on 22 December 2026.',
            '[LM Mini on Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini) — listing, Data safety section and reviews, read on 22 December 2026.',
            '[lmmini.com open-source page](https://lmmini.com/open-source.html) — free core versus Pro features and licence scope, read on 22 December 2026.',
            '[lmmini.com privacy policy](https://lmmini.com/privacy.html) (dated 6 October 2026) and [terms](https://lmmini.com/terms.html) — data flow, Firebase, relay and lifetime-access wording, read on 22 December 2026.',
            '[lmmini.com download page](https://lmmini.com/download.html) and [getting-started docs](https://lmmini.com/docs/getting-started.html) — platforms, Mac and Windows downloads and the LM Studio connection steps, read on 22 December 2026.',
            '[LM Mini on GitHub](https://github.com/slim-elephant/lm-mini) — README, licence and releases, read on 22 December 2026.',
            '[LM Mini privacy policy at neuro9.net](https://neuro9.net/LMMini/privacy.html) — the policy linked from the App Store; dated 16 August 2025.',
            '[LM Link on iPhone and iPad (LM Studio blog)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI and LM Link, read on 22 December 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Locally AI Review](/power-local-llm/locally-ai-review) — LM Studio\'s official mobile app, with LM Link to your computer.',
            '[Chapper Review](/power-local-llm/chapper-review) — a freemium iPhone and iPad client for LM Studio and Ollama servers.',
            '[Enchanted Review](/power-local-llm/enchanted-review) — a free, Apache-2.0 Ollama client for iPhone and Mac.',
            '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
            '[Private Mind Review](/power-local-llm/private-mind-review) — a free, MIT-licensed offline chat app for iPhone and Android.',
            '[AnythingLLM Mobile Review](/power-local-llm/anythingllm-mobile-review) — a mobile client for a local AnythingLLM workspace.',
            '[LM Studio Review](/power-local-llm/lm-studio-review) — the desktop app LM Mini connects to.',
            '[Ollama Review](/power-local-llm/ollama-review) — the local model server LM Mini can use.',
            '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
            '[Phantasm Review](/power-local-llm/phantasm-review) — a free iPhone chat client for your own Ollama, vLLM or llama.cpp server, with no account per the developer.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'LM Mini Review: iPhone Chat App for On-Device and Home-Server AI',
        description:
          'LM Mini review: a chat app for iPhone, iPad, Android and Mac that mixes on-device models, your own LM Studio or Ollama server and optional cloud APIs. MIT-licensed core per its maker, Pro features closed.',
        url: 'https://www.promptquorum.com/power-local-llm/lm-mini-review',
        inLanguage: 'en',
        datePublished: '2026-10-24',
        dateModified: '2026-12-22',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        educationalLevel: 'Beginner',
        proficiencyLevel: 'Beginner',
        audience: {
          '@type': 'Audience',
          audienceType: 'iPhone, iPad and Android users evaluating a hybrid local AI chat app',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'LM Mini',
          },
          {
            '@type': 'Thing',
            name: 'On-device AI',
          },
          {
            '@type': 'Thing',
            name: 'iPhone',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/lm-mini-review',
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
            name: 'LM Mini Review',
            item: 'https://www.promptquorum.com/power-local-llm/lm-mini-review',
          },
        ],
      },
    },
  de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-de.webp',
      title:
        'LM-Mini-Rezension: iPhone-Chat-App für KI auf dem Gerät und am Heimserver',
      seoTitle: 'LM-Mini-Rezension: KI auf dem Gerät und am Heimserver',
      intro:
        'LM Mini ist eine kostenlose Chat-App für iPhone, iPad, Android und Mac des Entwicklers Sultan Haider. Laut App-Store-Eintrag kann sie Modelle auf dem Gerät ausführen, sich mit LM Studio, Ollama, Jan AI oder oMLX auf Ihrem eigenen Computer verbinden oder diesen Computer aus der Ferne erreichen. Der Entwickler veröffentlicht den Kern unter der MIT-Lizenz und hält die Pro-Funktionen geschlossen. Version 1.11.1 erschien am 20. Dezember 2026. Diese Rezension gibt die Store-Einträge, die Website und das GitHub-Repository des Entwicklers sowie beide Datenschutzerklärungen wieder, gelesen am 22. Dezember 2026.',
      metaDescription:
        'LM-Mini-Rezension: Chat-App für iPhone, iPad, Android, Mac mit Modellen auf dem Gerät und LM-Studio-/Ollama-Anbindung. MIT-Kern, Pro-Stufe, Datenschutz.',
      twitterDescription:
        'LM-Mini-Rezension: eine Chat-App, die Modelle auf dem Gerät, Ihren eigenen LM-Studio- oder Ollama-Server und optionale Cloud-APIs verbindet. Kern laut Entwickler unter MIT-Lizenz, Pro-Funktionen geschlossen. Wo Ihre Chats laufen und was ungeprüft ist.',
      audience:
        'iPhone-, iPad- und Android-Nutzer, die wissen möchten, ob LM Mini wirklich lokal arbeitet, welche Modi Chats auf der eigenen Hardware halten, was quelloffen ist und was Pro erfordert und was die Quellen bestätigen und was nicht.',
      readTime: '8 Min. Lesezeit',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'LM Mini Rezension',
      targetKeywords: [
        'lm mini app test',
        'lm mini iphone',
        'lm mini android',
        'lm mini open source',
        'lm mini pro',
        'lm studio app für iphone',
        'ollama client iphone',
        'ki chat auf dem gerät ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini ist eine Chat-App für iPhone, iPad, Android und Mac, die Modelle auf dem Gerät ausführt oder sich mit LM Studio, Ollama oder Jan AI auf Ihrem eigenen Computer verbindet.** **Den Kern nennt der Entwickler quelloffen (MIT); Pro-Funktionen bleiben geschlossen.**',
      quickAnswerTop: {
        de: {
          question: 'Bleiben meine Chats auf meinen eigenen Geräten?',
          answer:
            'Laut Eintrag und Richtlinie des Entwicklers bleiben normale Chats auf dem Gerät oder gehen an den Computer, den Sie einrichten. Ausnahmen sind Cloud-Anbieter, die Sie hinzufügen, das Fernzugriffs-Relay und Firebase-Analysen; PromptQuorum hat nichts davon getestet.',
          bullets: [
            'Kostenlos im [App Store](https://apps.apple.com/de/app/lm-mini/id6751125309) und bei [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=de); eine Pro-Stufe wird als In-App-Kauf angeboten.',
            'Neueste Version 1.11.1, veröffentlicht am 20. Dezember 2026 (Versionsverlauf im App Store, gelesen am 22. Dezember 2026).',
            'Der Kern liegt auf [GitHub](https://github.com/slim-elephant/lm-mini) unter der MIT-Lizenz; Pro-Funktionen und die offiziellen Store-Builds enthalten laut Entwickler geschlossene Komponenten.',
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
          label: 'Was ist LM Mini?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'Wo Ihre Chats laufen',
          anchor: 'where-it-runs',
        },
        {
          label: 'Bezugsquelle',
          anchor: 'get-it',
        },
        {
          label: 'Preise',
          anchor: 'pricing',
        },
        {
          label: 'Kostenloser Kern und Pro-Funktionen',
          anchor: 'open-core',
        },
        {
          label: 'Vom Entwickler genannte Funktionen',
          anchor: 'key-features',
        },
        {
          label: 'Datenschutzerklärungen und Datenfluss',
          anchor: 'privacy',
        },
        {
          label: 'Für wen sich die App eignet',
          anchor: 'who-should-use',
        },
        {
          label: 'Was PromptQuorum nicht überprüfen konnte',
          anchor: 'who-should-not-use',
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
              text:
                'LM Mini ist eine Chat-App für iPhone, iPad, Android und Mac, die Modelle auf dem Gerät ausführen, sich mit einem Modellserver auf Ihrem eigenen Computer verbinden oder diesen Computer aus der Ferne erreichen kann; den kostenlosen Kern veröffentlicht der Entwickler als Open Source unter der MIT-Lizenz.',
            },
            {
              type: 'plain-terms',
              text:
                'Sie installieren die App aus dem App Store oder von Google Play und wählen einen Modus: ein Modell auf das Telefon laden, die App auf LM Studio, Ollama, Jan AI oder oMLX in Ihrem Netzwerk richten oder den Fernzugriffsdienst des Entwicklers nutzen (Pro). Cloud-Anbieter wie OpenRouter sind optionale Extras mit Ihrem eigenen Schlüssel.',
            },
          ],
          items: [
            'Entwickler: Sultan Haider; der App Store zeigt „© 2026 Neuro9“. Die erste Version erschien am 20. September 2025, das letzte Update des Projekts war Version 1.11.1 am 20. Dezember 2026, laut Versionsverlauf im App Store, gelesen am 22. Dezember 2026.',
            'Verbreitung: Am 22. Dezember 2026 zeigte der US-App-Store 4,4 Sterne bei 173 Bewertungen und Google Play 3,7 bei 50 Rezensionen mit „1K+“ Downloads.',
            'Plattformen: iOS und iPadOS 16.0 und neuer, macOS 14.0 und neuer sowie watchOS 10.0 und neuer laut App Store, Android 7.0 und neuer laut lmmini.com; Windows und Linux nur über ein Begleit-Relay.',
            'Quellcode: Der Kern liegt auf GitHub unter der MIT-Lizenz; laut Entwickler enthalten Pro-Funktionen und die offiziellen Store-Builds geschlossene Komponenten.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'Diese Rezension beruht auf den App-Store-Einträgen von sieben Storefronts, dem Google-Play-Eintrag, der Website lmmini.com des Entwicklers (Open-Source-Seite, Datenschutzerklärung, Nutzungsbedingungen, Dokumentation), dem GitHub-README und der älteren Datenschutzerklärung auf neuro9.net, alle gelesen am 22. Dezember 2026. Praktische Tests, Netzwerkanalysen oder Benchmarks gab es nicht, und der Entwickler wurde nicht um eine Stellungnahme gebeten.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'Was ist LM Mini?',
          content: [
            '**LM Mini ist ein Chat-Client für lokale und entfernte Sprachmodelle auf Apple-Geräten und Android.** Im deutschen App Store heißt der Eintrag „LM Mini: Private Offline-KI“ mit dem Untertitel „Lokale und Remote-KI“, im US-App-Store „LM Mini for Ollama & LM Studio“ mit dem Untertitel „Private Offline AI Chat“; das ist jeweils die Wortwahl des Entwicklers. Die deutsche Beschreibung nennt eine App für „Modelle auf dem Handy und Ihr lokales Setup am Rechner“.',
            'Als Entwickler ist Sultan Haider angegeben. Der Eintrag nennt keine Verbindung zu LM Studio, Ollama, Jan AI oder oMLX, und die Nutzungsbedingungen und die Datenschutzerklärung auf lmmini.com nennen kein Sitzland des Unternehmens.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Wo Ihre Chats laufen',
          content: [
            '**LM Mini arbeitet hybrid und nicht rein lokal: Der Eintrag beschreibt drei Modi, und wo ein Chat läuft, hängt vom gewählten Modus ab.**',
          ],
          items: [
            '**Auf dem Telefon.** Sie laden ein Modell herunter und chatten ohne Internet. Laut Eintrag sind Modelle auf dem Telefon kleiner als gehostete, und die Geschwindigkeit hängt vom Gerät ab. Der Chat mit Apple Intelligence nutzt das im Gerät eingebaute Modell. Laut lmmini.com brauchen größere Modelle und MLX-Modelle Pro.',
            '**Auf Ihrem eigenen Computer.** Die App verbindet sich per WLAN oder USB mit LM Studio, Ollama, Jan AI oder oMLX, und lmmini.com nennt zusätzlich Unsloth. Das Modell läuft dann auf diesem Computer, nicht auf dem Telefon.',
            '**Aus der Ferne, über LM Mini Connect oder Home.** Laut Eintrag ist der Fernzugriff „mit Ihrem Schlüssel verschlüsselt“. Die Richtlinie auf lmmini.com sagt, das Relay leite verschlüsselte Pakete weiter und speichere keine Chats; lmmini.com führt den Fernzugriff als Pro.',
            '**In der Cloud, wenn Sie sie hinzufügen.** Laut lmmini.com funktionieren Cloud-Anbieter wie OpenRouter, Mistral, DeepSeek und Gemini mit Ihrem eigenen Schlüssel (Pro). Die Websuche über SearXNG sendet Suchanfragen an einen Suchserver, und iCloud-Sync sowie ein verschlüsseltes Backup sind optional.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Bezugsquelle',
          columns: [
            'Plattform',
            'Bezugsquelle',
          ],
          rows: [
            {
              Plattform: 'iPhone und iPad',
              Bezugsquelle:
                '[App Store](https://apps.apple.com/de/app/lm-mini/id6751125309) (kostenlos, iOS oder iPadOS 16.0 und neuer)',
            },
            {
              Plattform: 'Apple Watch',
              Bezugsquelle: 'Derselbe App-Store-Eintrag (watchOS 10.0 und neuer)',
            },
            {
              Plattform: 'Android',
              Bezugsquelle:
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=de) (Android 7.0 und neuer, laut lmmini.com)',
            },
            {
              Plattform: 'Mac',
              Bezugsquelle:
                '[LM Mini Home](https://lmmini.com/download.html) oder App Store (macOS 14.0 und neuer)',
            },
            {
              Plattform: 'Windows und Linux',
              Bezugsquelle: 'Connect nur für Fernzugriff, laut lmmini.com',
            },
            {
              Plattform: 'Quellcode',
              Bezugsquelle: '[GitHub](https://github.com/slim-elephant/lm-mini) (MIT-Lizenz, nur der Kern)',
            },
            {
              Plattform: 'Website',
              Bezugsquelle: '[lmmini.com](https://lmmini.com/), im App-Store-Eintrag nicht verlinkt',
            },
            {
              Plattform: 'Datenschutz (Website)',
              Bezugsquelle: '[Erklärung auf lmmini.com](https://lmmini.com/privacy.html) (datiert vom 6. Oktober 2026)',
            },
            {
              Plattform: 'Datenschutz (App Store)',
              Bezugsquelle:
                '[Erklärung auf neuro9.net](https://neuro9.net/LMMini/privacy.html) (datiert vom 16. August 2025)',
            },
          ],
          note:
            'Berücksichtigte Version: 1.11.1, veröffentlicht am 20. Dezember 2026; das ist das letzte gefundene Update des Projekts, daher gilt keine Warnung vor veralteter Pflege. Der verbundene Modus setzt voraus, dass LM Studio, Ollama, Jan AI oder oMLX auf einem Computer läuft. Laut Versionshinweisen ergänzte 1.11.1 Dänisch und Esperanto, reine IP-Adressen und Laufzeitinfos für Modelle auf dem Gerät; 1.11.0 (13. Dezember 2026) brachte den Task-Modus, in dem das Modell in einem schwebenden Fenster im Web surft und eine Tabelle oder ein PDF zurückgibt, sowie Fotoeingabe für Vision-Modelle auf dem Gerät. Die Connect-App für den Mac ist veraltet und läuft laut lmmini.com noch bis zum 31. Dezember 2026.',
        },
        pricing: {
          id: 'pricing',
          title: 'Preise',
          content: [
            '**Der Download ist kostenlos, eine Pro-Stufe wird als In-App-Kauf verkauft: 5,99 € pro Monat, 34,99 € pro Jahr oder 129,99 € einmalig für lebenslangen Zugriff, wie der [deutsche App Store](https://apps.apple.com/de/app/lm-mini/id6751125309) am 22. Dezember 2026 anzeigte.**',
            'Die Preise unterscheiden sich je nach Storefront und können sich ändern. Laut den Nutzungsbedingungen auf lmmini.com (6. Oktober 2026) gilt der lebenslange Zugriff, solange der Entwickler die App kommerziell anbietet und pflegt (sinngemäß), und gehostete Funktionen dürfen mit angemessener Frist geändert oder eingestellt werden. Welche Funktionen Pro abdeckt, steht im nächsten Abschnitt.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: 'Kostenloser Kern und Pro-Funktionen',
          content: [
            '**Der Entwickler veröffentlicht den kostenlosen Kern unter der MIT-Lizenz auf [GitHub](https://github.com/slim-elephant/lm-mini); Pro-Funktionen und die offiziellen Store-Builds enthalten geschlossene Komponenten.** Das README nennt das Repository einen „exported snapshot“, in dem der Pro-Code durch Platzhalter ersetzt ist, und laut den Nutzungsbedingungen auf lmmini.com sind Name und Logo von LM Mini proprietär.',
          ],
          columns: [
            'Bereich',
            'Kostenlos (MIT-Kern)',
            'Nur Pro',
          ],
          rows: [
            {
              Bereich: 'Server',
              'Kostenlos (MIT-Kern)': 'LM Studio, Ollama, oMLX, Jan, Unsloth',
              'Nur Pro': 'Fernzugriff über das Relay',
            },
            {
              Bereich: 'Modelle auf dem Gerät',
              'Kostenlos (MIT-Kern)': 'Startmodelle, ein importiertes GGUF',
              'Nur Pro': 'Voller Katalog, MLX, Hugging-Face-Downloads',
            },
            {
              Bereich: 'Chat',
              'Kostenlos (MIT-Kern)': 'Personas, Ordner, Anhänge, Bildverstehen',
              'Nur Pro': 'Gruppenchat, Gedächtnis, Verzweigungen',
            },
            {
              Bereich: 'Sprache',
              'Kostenlos (MIT-Kern)': 'Spracheingabe, Systemstimmen, Kokoro',
              'Nur Pro': 'Stimmen von ElevenLabs und Grok',
            },
            {
              Bereich: 'Suche und Werkzeuge',
              'Kostenlos (MIT-Kern)': 'SearXNG, MCP',
              'Nur Pro': 'Pro Search, URL-Leser, Code Sandbox',
            },
            {
              Bereich: 'Cloud-Anbieter',
              'Kostenlos (MIT-Kern)': 'Nicht in der Gratisliste',
              'Nur Pro': 'Eigener Schlüssel: OpenRouter, Mistral, Gemini',
            },
            {
              Bereich: 'Daten',
              'Kostenlos (MIT-Kern)': 'Chat-Export als PDF oder TXT',
              'Nur Pro': 'App-Sperre, Cloud-Backup, Markdown-Export',
            },
          ],
          note:
            'Gekürzt nach der [Open-Source-Seite auf lmmini.com](https://lmmini.com/open-source.html), gelesen am 22. Dezember 2026. Die Beschreibung im US-App-Store nennt Gruppenchat, Gedächtnis und Generierung im Hintergrund weiterhin, ohne sie als Pro zu kennzeichnen, während der japanische App Store und Google Play den Fernzugriff als Pro kennzeichnen; prüfen Sie daher die Bezahlschranke in der App, bevor Sie kaufen.',
        },
        features: {
          id: 'key-features',
          title: 'Vom Entwickler genannte Funktionen',
          content: [
            '**Alles Folgende stammt aus der App-Store-Beschreibung, den Seiten auf lmmini.com und den Versionshinweisen; nichts davon wurde getestet.**',
          ],
          items: [
            '**Chat.** Verlauf mit Ordnern und Anzeige der Kontextnutzung, Personas, Gruppenchat mit bis zu fünf Modellen, Gedächtnis, semantische Suche über Chats auf dem Gerät und Generierung im Hintergrund. Seit Version 1.10.14 reagieren Charaktere im Chat, und SillyTavern-Karten lassen sich importieren. Seit 1.10.4 zeigt die Einrichtung im WLAN gefundene Server an, und der Chat kann als Sprechblasen- oder Vollbreitenstil dargestellt werden.',
            '**Modelle und Server.** Modelle auf dem Gerät laden und ausführen, eigene Server mit benutzerdefinierten Headern anbinden, Modelle in LM Studio vom Telefon aus verwalten und herunterladen sowie Chats aus LM Studio importieren. Version 1.10.7 brachte eine direkte WLAN-Verbindung zum Mac, 1.10.10 den Import eines eigenen GGUF- oder MLX-Modells in jedem Tarif. Seit 1.10.3 liegen API-Schlüssel, Tokens und Server-Header im Keychain bzw. Keystore.',
            '**Sprache und Bilder.** Sprachchat mit Kokoro, seit 1.10.3 deutsche und russische Piper-Stimmen sowie Bildgenerierung über ComfyUI und Automatic1111.',
            '**Werkzeuge und Suche.** Websuche über SearXNG und MCP-Werkzeugaufrufe; seit Version 1.10.3 stehen die MCP-Werkzeuge von LM Studio auch in Siri und Kurzbefehlen zur Verfügung, und seit 1.11.0 durchsucht ein Task-Modus das Web für eine Aufgabe.',
            '**Geräte.** Eine Apple-Watch-App seit Version 1.10.0, Chat mit Apple Intelligence seit Version 1.10.4 auf unterstützten iOS-26- und macOS-26-Geräten und eine Android-App.',
          ],
          note: 'Maßgeblich dafür, was funktioniert, ist die installierte Version.',
        },
        privacy: {
          id: 'privacy',
          title: 'Datenschutzerklärungen und Datenfluss',
          content: [
            '**LM Mini hat zwei Datenschutzerklärungen mit unterschiedlichem Datum, und das Datenschutzlabel im App Store lautet „Daten werden nicht erfasst“, wie vom Entwickler angegeben.**',
            'Die vom App Store verlinkte Erklärung (neuro9.net, datiert vom 16. August 2025) sagt, die App erhebe, speichere oder übertrage keine personenbezogenen Daten an externe Server oder Dritte, die gesamte Verarbeitung finde zwischen Ihrem Gerät und Ihrem lokalen LM-Studio-Server statt, und es gebe keine Analyse- oder Werbedienste von Dritten. Sie stammt aus der Zeit vor Modellen auf dem Gerät, Ollama, Fernzugriff und Cloud-Anbietern.',
            'Die Erklärung auf lmmini.com (datiert vom 6. Oktober 2026) sagt, Chats blieben standardmäßig lokal, und normale Chats gingen an das von Ihnen eingerichtete Backend, nicht an einen LM-Mini-Server. Das Relay leite verschlüsselte Pakete weiter und speichere keine Chats, und iCloud-Sync sowie ein verschlüsseltes Backup mit eigener Passphrase seien optional. Außerdem könnten sich die Store-Apps mit Google Firebase verbinden, mit einer Konto-ID, die die Erklärung als anonym bezeichnet und Firebase-Analytics-Ereignissen wie App-Starts, Plattform, Paywall-Aufrufen und Erstkauf, „nicht Chattext oder Prompts“ (sinngemäß); aus dem Quelltext selbst gebaute Versionen enthielten keine Firebase-Konfiguration.',
            'Der Abschnitt „Datensicherheit“ bei Google Play sagt laut Entwicklerangabe, es würden keine Daten erhoben oder an Dritte weitergegeben.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'Der Kern-Quellcode ist öffentlich, die Pro-Funktionen und die offiziellen Store-Builds enthalten laut Entwickler aber geschlossene Komponenten, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Erklärung auf lmmini.com nennt Firebase Analytics, während das App-Store-Label „Daten werden nicht erfasst“ lautet; wie beides zusammenpasst, kann diese Rezension nicht sagen. Wer Cloud-Anbieter, Fernzugriff oder Backups nutzt, sollte in der App prüfen, welche Daten das Gerät verlassen.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen sich die App eignet',
          items: [
            '**iPhone-, iPad- und Android-Nutzer, die bereits LM Studio, Ollama, Jan AI oder oMLX betreiben.** Eine App deckt den Heimserver und, wenn Sie unterwegs sind, die Modelle auf dem Telefon ab.',
            '**Alle, die Modelle auf dem Gerät ohne Server ausprobieren möchten.** Laden Sie ein Startmodell herunter oder nutzen Sie Apple Intelligence auf unterstützten Geräten.',
            '**Nutzer von ComfyUI, Automatic1111 oder MCP-Werkzeugen,** die diese in einem Chat-Client auf dem Telefon einsetzen möchten.',
            '**Leser, die den Code einsehen möchten.** Der kostenlose Kern liegt auf GitHub unter der MIT-Lizenz.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was PromptQuorum nicht überprüfen konnte',
          items: [
            '**Praktisches Verhalten.** Diese Rezension hat weder Antwortzeiten gemessen noch die Offline-Nutzung getestet oder Akku- und Speicherverbrauch ermittelt.',
            '**Welche Version welche Funktion sperrt.** PromptQuorum hat nicht geprüft, welche Pro-Funktionen die Store-Apps sperren. Die Quellen nennen außerdem unterschiedlich viele kostenlose Startmodelle: Das GitHub-README sagt sechs, die Seiten Docs, Download und Open Source auf lmmini.com sagen vier, und die Seite „Getting started“ sagt sechs.',
            '**Fernzugriffs-Relay und Analysen.** Die Erklärung auf lmmini.com beschreibt ein verschlüsseltes Relay und Firebase Analytics ohne Chattext. PromptQuorum hat weder die Leitung noch die Verschlüsselung getestet, und das App-Store-Label lautet „Daten werden nicht erfasst“.',
            '**Einrichtungshürden und Kritik an der Bezahlschranke.** App-Store-Bewertungen schildern Probleme: iOS habe nie nach dem Zugriff auf das lokale Netzwerk gefragt (9. März 2026); eine Desktop-Begleit-App sei nötig, was der Entwickler als unwahr zurückweist (15. Juli 2026); die App sei voller Abo-Hinweise, worauf der Entwickler antwortet, der Chat mit LM Studio sei kostenlos (10. August 2026). Eine Rezension bei Google Play sagt, lokale Modelle stünden hinter einer Bezahlschranke, was der Entwickler bestreitet (6. Oktober 2026); eine andere sagt, Pro sei zu teuer (4. November 2026).',
            '**Der Mac-Build.** Der App-Store-Eintrag deckt iPhone, iPad und Mac ab, während lmmini.com LM Mini Home als Haupt-Download für den Mac nennt; PromptQuorum hat beide nicht verglichen.',
            '**Sprachen.** Der App Store nennt nur Englisch, das README nennt Englisch, Deutsch, Spanisch, Französisch, Russisch und Chinesisch, und Version 1.11.1 ergänzte Dänisch und Esperanto.',
            '**Lebenslanger Zugriff.** Die Nutzungsbedingungen knüpfen ihn an die Zeit, in der der Entwickler die App kommerziell anbietet und pflegt.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'Wettbewerber und Alternativen',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Wesentlicher Unterschied',
          ],
          rows: [
            {
              App: '[Locally AI](/de/power-local-llm/locally-ai-review)',
              Plattformen: 'iOS, macOS',
              'Preis / Lizenz': 'Kostenlos / nicht quelloffen',
              'Wesentlicher Unterschied': 'Offizielle mobile App von LM Studio, mit LM Link (Vorschau) zum Mac',
            },
            {
              App: '[Chapper](/de/power-local-llm/chapper-review)',
              Plattformen: 'iOS',
              'Preis / Lizenz': 'Freemium / nicht quelloffen',
              'Wesentlicher Unterschied': 'Client für LM Studio, Ollama und OpenAI-kompatible Server',
            },
            {
              App: '[Enchanted](/de/power-local-llm/enchanted-review)',
              Plattformen: 'iOS, macOS',
              'Preis / Lizenz': 'Kostenlos / Apache 2.0',
              'Wesentlicher Unterschied': 'Reiner Ollama-Client ohne eigene Modelle',
            },
            {
              App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
              Plattformen: 'iOS, Android',
              'Preis / Lizenz': 'Kostenlos / MIT',
              'Wesentlicher Unterschied': 'Quelloffener Chat auf dem Gerät mit eigener Modellbibliothek',
            },
            {
              App: '[Private Mind](/de/power-local-llm/private-mind-review)',
              Plattformen: 'iOS, Android',
              'Preis / Lizenz': 'Kostenlos / MIT',
              'Wesentlicher Unterschied': 'Quelloffener Offline-Chat mit Dokumentenfragen auf dem Gerät',
            },
            {
              App: '[AnythingLLM Mobile](/de/power-local-llm/anythingllm-mobile-review)',
              Plattformen: 'iOS, Android',
              'Preis / Lizenz': 'Kostenlos / MIT',
              'Wesentlicher Unterschied': 'Fernzugriff auf Ihren lokalen AnythingLLM-Workspace',
            },
          ],
          note:
            'Die Zeilen fassen die verlinkten PromptQuorum-Rezensionen zusammen, die den jeweiligen Eintrag der App ausgewertet haben; Angaben zu Wettbewerbern ändern sich oft, prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag. LM Link ist eine Vorschau und setzt ein LM-Studio-Konto voraus, laut [LM-Studio-Blog](https://lmstudio.ai/blog/locally-lm-link), gelesen am 22. Dezember 2026.',
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Läuft LM Mini auf Android?',
              a:
                'Ja. Der Entwickler nennt eine Android-App bei Google Play für Android 7.0 und neuer. Am 22. Dezember 2026 zeigte der Eintrag 3,7 Sterne bei 50 Rezensionen, „1K+“ Downloads und ein Update vom 18. Dezember 2026.',
            },
            {
              q: 'Ist LM Mini quelloffen?',
              a:
                'Teilweise, laut Entwickler. Der kostenlose Kern liegt auf GitHub unter der MIT-Lizenz. Die Seiten auf lmmini.com sagen, Pro-Funktionen, Name und Logo von LM Mini sowie gehostete Dienste in den offiziellen Store-Builds seien proprietär.',
            },
            {
              q: 'Wie verbinde ich LM Mini mit LM Studio?',
              a:
                'Laut Dokumentation auf lmmini.com öffnen Sie in LM Studio „Developer“, starten den Server, schalten „Serve on Local Network“ ein und tragen in LM Mini http://<IP-Adresse Ihres Computers>:1234 ein. Telefon und Computer müssen im selben WLAN sein; Gastnetze können die Verbindung blockieren, und „localhost“ funktioniert auf dem Telefon nicht. Ollama nutzt Port 11434.',
            },
            {
              q: 'Wie schneidet LM Mini gegenüber Locally AI und LM Link ab?',
              a:
                'Locally AI ist die eigene mobile App von LM Studio, und LM Link, angekündigt am 4. Juni 2026, verbindet sie Ende-zu-Ende-verschlüsselt mit Ihrem Computer; LM Studio nennt es eine Vorschau, die ein LM-Studio-Konto braucht. LM Mini verbindet sich laut Eintrag zusätzlich mit Ollama, Jan AI und oMLX und verkauft eine Pro-Stufe. Siehe die [Rezension zu Locally AI](/de/power-local-llm/locally-ai-review).',
            },
            {
              q: 'Was ist der Chat mit Apple Intelligence in LM Mini?',
              a:
                'Er wurde mit Version 1.10.4 ergänzt und chattet ohne Download mit dem im Gerät eingebauten Modell, auf unterstützten iOS-26- und macOS-26-Geräten. Er ist unabhängig von heruntergeladenen Modellen und von Ihrem eigenen Server.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content:
            'LM Mini ist ein funktionsreicher Chat-Client für iPhone, iPad, Android und Mac, der „lokal“ als Spektrum versteht: Modelle auf dem Telefon, Modelle auf dem eigenen Computer, ein Fernzugriff darauf und optionale Cloud-APIs. Der Versionsverlauf im App Store listet die letzten 25 Versionen, 8. September bis 20. Dezember 2026. Für die App sprechen laut den Quellen ein öffentlicher MIT-Kern und eine dokumentierte Trennung von Free und Pro. Grenzen sind geschlossene Komponenten in den Pro-Funktionen und Store-Builds, eine vom App Store verlinkte Datenschutzerklärung vom August 2025, eine Firebase-Analytics-Angabe neben dem Label „Daten werden nicht erfasst“ und Rezensionen, die Einrichtungs- und Bezahlschranken-Probleme melden. Sie eignet sich für Leser, die bereits LM Studio, Ollama oder Jan AI betreiben; wer eine vollständig quelloffene App auf dem Gerät sucht, sollte [Private Mind](/de/power-local-llm/private-mind-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) vergleichen, und wer die eigene mobile App von LM Studio möchte, liest die [Rezension zu Locally AI](/de/power-local-llm/locally-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[LM Mini im App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) — Beschreibung, Versionsverlauf, In-App-Käufe, Datenschutzlabel, Bewertungen und Rezensionen, gelesen am 22. Dezember 2026; für Preise und Eintragstexte wurden auch die Storefronts für Deutschland, Frankreich, Spanien, Japan, Korea und Brasilien gelesen.',
            '[Apple-Abfragedaten zu LM Mini](https://itunes.apple.com/lookup?id=6751125309&country=us) — Version, Veröffentlichungsdaten, unterstützte Geräte und Dateigröße, gelesen am 22. Dezember 2026.',
            '[LM Mini bei Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=de) — Eintrag, Abschnitt „Datensicherheit“ und Rezensionen, gelesen am 22. Dezember 2026.',
            '[Open-Source-Seite auf lmmini.com](https://lmmini.com/open-source.html) — kostenloser Kern gegenüber Pro-Funktionen und Umfang der Lizenz, gelesen am 22. Dezember 2026.',
            '[Datenschutzerklärung auf lmmini.com](https://lmmini.com/privacy.html) (datiert vom 6. Oktober 2026) und [Nutzungsbedingungen](https://lmmini.com/terms.html) — Datenfluss, Firebase, Relay und Formulierung zum lebenslangen Zugriff, gelesen am 22. Dezember 2026.',
            '[Download-Seite auf lmmini.com](https://lmmini.com/download.html) und [Einstiegsdokumentation](https://lmmini.com/docs/getting-started.html) — Plattformen, Downloads für Mac und Windows und die Schritte zur Verbindung mit LM Studio, gelesen am 22. Dezember 2026.',
            '[LM Mini auf GitHub](https://github.com/slim-elephant/lm-mini) — README, Lizenz und Releases, gelesen am 22. Dezember 2026.',
            '[Datenschutzerklärung von LM Mini auf neuro9.net](https://neuro9.net/LMMini/privacy.html) — die vom App Store verlinkte Erklärung; datiert vom 16. August 2025.',
            '[LM Link auf iPhone und iPad (LM-Studio-Blog)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI und LM Link, gelesen am 22. Dezember 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — die offizielle mobile App von LM Studio, mit LM Link zu Ihrem Computer.',
            '[Chapper-Rezension](/de/power-local-llm/chapper-review) — ein Freemium-Client für iPhone und iPad für LM-Studio- und Ollama-Server.',
            '[Enchanted-Rezension](/de/power-local-llm/enchanted-review) — ein kostenloser Ollama-Client unter Apache 2.0 für iPhone und Mac.',
            '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener Chat-Client auf dem Gerät für iOS und Android.',
            '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine kostenlose Offline-Chat-App unter MIT-Lizenz für iPhone und Android.',
            '[AnythingLLM-Mobile-Rezension](/de/power-local-llm/anythingllm-mobile-review) — ein mobiler Client für einen lokalen AnythingLLM-Workspace.',
            '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — die Desktop-App, mit der sich LM Mini verbindet.',
            '[Ollama-Rezension](/de/power-local-llm/ollama-review) — der lokale Modellserver, den LM Mini nutzen kann.',
            '[Die besten lokalen LLM-Apps für das iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die breitere Übersicht für das iPhone.',
            '[Phantasm-Rezension](/de/power-local-llm/phantasm-review) — ein kostenloser iPhone-Chat-Client für Ihren eigenen Ollama-, vLLM- oder llama.cpp-Server, laut Entwickler ohne Konto.',
          ],
        },
      },
    },
  es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-es.webp',
      title:
        'Reseña de LM Mini: app de chat para iPhone con IA en el dispositivo y en tu servidor',
      seoTitle: 'Reseña de LM Mini: IA en el dispositivo y servidor propio',
      intro:
        'LM Mini es una app de chat gratuita para iPhone, iPad, Android y Mac del desarrollador Sultan Haider. Según su ficha de la App Store, puede ejecutar modelos en el dispositivo, conectarse a LM Studio, Ollama, Jan AI u oMLX en tu propio ordenador o acceder a ese ordenador de forma remota. El desarrollador publica el núcleo con licencia MIT y mantiene cerradas las funciones Pro. La versión 1.11.1 salió el 20 de diciembre de 2026. Esta reseña recoge las fichas de las tiendas, el sitio web y el repositorio de GitHub del desarrollador y ambas políticas de privacidad, leídos el 22 de diciembre de 2026.',
      metaDescription:
        'Reseña de LM Mini: app de chat para iPhone, iPad, Android y Mac con modelos en el dispositivo y LM Studio u Ollama. Núcleo MIT, nivel Pro, privacidad.',
      twitterDescription:
        'Reseña de LM Mini: una app de chat que combina modelos en el dispositivo, tu propio servidor LM Studio u Ollama y APIs en la nube opcionales. Núcleo con licencia MIT según su desarrollador, funciones Pro cerradas. Dónde se ejecutan tus chats y qué no se verificó.',
      audience:
        'Usuarios de iPhone, iPad y Android que quieren saber si LM Mini es realmente local, qué modos mantienen los chats en su propio hardware, qué es de código abierto y qué requiere Pro, y qué confirman y qué no las fuentes.',
      readTime: '8 min de lectura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'reseña de LM Mini',
      targetKeywords: [
        'reseña lm mini',
        'lm mini iphone',
        'lm mini android',
        'lm mini código abierto',
        'lm mini pro',
        'app lm studio para iphone',
        'cliente ollama para iphone',
        'chat de ia en el dispositivo ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini es una app de chat para iPhone, iPad, Android y Mac que ejecuta modelos en el dispositivo o se conecta a LM Studio, Ollama o Jan AI en tu propio ordenador.** **Su desarrollador llama al núcleo de código abierto (MIT); las funciones Pro siguen cerradas.**',
      quickAnswerTop: {
        es: {
          question: '¿LM Mini mantiene mis chats en mis propios dispositivos?',
          answer:
            'Según su ficha y la política del desarrollador, los chats normales se quedan en el dispositivo o van al ordenador que configuras. Son excepciones los proveedores en la nube que añadas, el relé remoto y las analíticas de Firebase; PromptQuorum no probó nada de esto.',
          bullets: [
            'Gratis en la [App Store](https://apps.apple.com/es/app/lm-mini/id6751125309) y en [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=es); un nivel Pro se vende como compras dentro de la app.',
            'Última versión 1.11.1, publicada el 20 de diciembre de 2026 (historial de versiones de la App Store, leído el 22 de diciembre de 2026).',
            'El núcleo está en [GitHub](https://github.com/slim-elephant/lm-mini) con licencia MIT; las funciones Pro y las versiones oficiales de las tiendas contienen componentes cerrados, según el desarrollador.',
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
          label: '¿Qué es LM Mini?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'Dónde se ejecutan tus chats',
          anchor: 'where-it-runs',
        },
        {
          label: 'Cómo obtenerla',
          anchor: 'get-it',
        },
        {
          label: 'Precios',
          anchor: 'pricing',
        },
        {
          label: 'Núcleo gratuito y funciones Pro',
          anchor: 'open-core',
        },
        {
          label: 'Funciones indicadas por el desarrollador',
          anchor: 'key-features',
        },
        {
          label: 'Políticas de privacidad y flujo de datos',
          anchor: 'privacy',
        },
        {
          label: 'Para quién es',
          anchor: 'who-should-use',
        },
        {
          label: 'Lo que PromptQuorum no pudo verificar',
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
              text:
                'LM Mini es una app de chat para iPhone, iPad, Android y Mac que puede ejecutar modelos en el dispositivo, conectarse a un servidor de modelos en tu propio ordenador o acceder a ese ordenador de forma remota; su desarrollador publica el núcleo gratuito como código abierto con licencia MIT.',
            },
            {
              type: 'plain-terms',
              text:
                'La instalas desde la App Store o Google Play y eliges un modo: descargar un modelo al teléfono, apuntar la app a LM Studio, Ollama, Jan AI u oMLX en tu red o usar el servicio remoto del desarrollador (Pro). Los proveedores en la nube, como OpenRouter, son extras opcionales con tu propia clave.',
            },
          ],
          items: [
            'Desarrollador: Sultan Haider; la App Store muestra «© 2026 Neuro9». La primera versión salió el 20 de septiembre de 2025 y la última actualización del proyecto fue la versión 1.11.1 el 20 de diciembre de 2026, según el historial de versiones de la App Store leído el 22 de diciembre de 2026.',
            'Alcance: el 22 de diciembre de 2026 la App Store de EE. UU. mostraba 4,4 estrellas con 173 valoraciones y Google Play 3,7 con 50 reseñas y «1K+» descargas.',
            'Plataformas: iOS y iPadOS 16.0 o posterior, macOS 14.0 o posterior y watchOS 10.0 o posterior según la App Store, y Android 7.0 o posterior según lmmini.com; Windows y Linux solo mediante un relé complementario.',
            'Código: el núcleo está en GitHub con licencia MIT; según el desarrollador, las funciones Pro y las versiones oficiales de las tiendas contienen componentes cerrados.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'Esta reseña se basa en las fichas de la App Store de siete tiendas, la ficha de Google Play, el sitio web lmmini.com del desarrollador (página de código abierto, política de privacidad, condiciones, documentación), el README de GitHub y la política de privacidad anterior de neuro9.net, todo leído el 22 de diciembre de 2026. No incluyó uso práctico, inspección de red ni pruebas de rendimiento, y no se pidió comentario al desarrollador.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: '¿Qué es LM Mini?',
          content: [
            '**LM Mini es un cliente de chat para modelos de lenguaje locales y remotos en dispositivos Apple y Android.** En la App Store de España la ficha se titula «LM Mini» con el subtítulo «IA local y acceso remoto» y en la de EE. UU. «LM Mini for Ollama & LM Studio» con el subtítulo «Private Offline AI Chat»; son palabras del propio desarrollador. La descripción en español habla de una sola app para «modelos en el teléfono y tu setup local en el ordenador».',
            'Como desarrollador figura Sultan Haider. La ficha no indica ninguna relación con LM Studio, Ollama, Jan AI u oMLX, y las condiciones y la política de privacidad de lmmini.com no nombran ningún país de la empresa.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Dónde se ejecutan tus chats',
          content: [
            '**LM Mini es híbrida, no puramente local: la ficha describe tres modos, y dónde se ejecuta un chat depende del modo que elijas.**',
          ],
          items: [
            '**En el teléfono.** Descargas un modelo y chateas sin internet. La ficha dice que los modelos del teléfono son más pequeños que los alojados y que la velocidad depende del dispositivo. El chat con Apple Intelligence usa el modelo integrado en el dispositivo. Según lmmini.com, los modelos más grandes y los modelos MLX requieren Pro.',
            '**En tu propio ordenador.** La app se conecta por Wi-Fi o USB a LM Studio, Ollama, Jan AI u oMLX, y lmmini.com añade Unsloth. El modelo se ejecuta entonces en ese ordenador, no en el teléfono.',
            '**De forma remota, mediante LM Mini Connect o Home.** Según la ficha, el acceso remoto va «cifrado con tu clave». La política de lmmini.com dice que el relé reenvía paquetes cifrados y no guarda chats; lmmini.com presenta el acceso remoto como Pro.',
            '**En la nube, si la añades.** Según lmmini.com, proveedores en la nube como OpenRouter, Mistral, DeepSeek y Gemini funcionan con tu propia clave (Pro). La búsqueda web con SearXNG envía consultas a un servidor de búsqueda, y la sincronización con iCloud y una copia de seguridad cifrada son opcionales.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Cómo obtenerla',
          columns: [
            'Plataforma',
            'Dónde obtenerla',
          ],
          rows: [
            {
              Plataforma: 'iPhone y iPad',
              'Dónde obtenerla':
                '[App Store](https://apps.apple.com/es/app/lm-mini/id6751125309) (descarga gratuita, iOS o iPadOS 16.0 o posterior)',
            },
            {
              Plataforma: 'Apple Watch',
              'Dónde obtenerla': 'La misma ficha de la App Store (watchOS 10.0 o posterior)',
            },
            {
              Plataforma: 'Android',
              'Dónde obtenerla':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=es) (Android 7.0 o posterior, según lmmini.com)',
            },
            {
              Plataforma: 'Mac',
              'Dónde obtenerla':
                '[LM Mini Home](https://lmmini.com/download.html) o App Store (macOS 14.0 o posterior)',
            },
            {
              Plataforma: 'Windows y Linux',
              'Dónde obtenerla': 'Connect solo para acceso remoto, según lmmini.com',
            },
            {
              Plataforma: 'Código fuente',
              'Dónde obtenerla': '[GitHub](https://github.com/slim-elephant/lm-mini) (licencia MIT, solo el núcleo)',
            },
            {
              Plataforma: 'Sitio web',
              'Dónde obtenerla': '[lmmini.com](https://lmmini.com/), sin enlace en la ficha de la App Store',
            },
            {
              Plataforma: 'Privacidad (sitio web)',
              'Dónde obtenerla': '[Política de lmmini.com](https://lmmini.com/privacy.html) (con fecha del 6 de octubre de 2026)',
            },
            {
              Plataforma: 'Privacidad (App Store)',
              'Dónde obtenerla':
                '[Política de neuro9.net](https://neuro9.net/LMMini/privacy.html) (con fecha del 16 de agosto de 2025)',
            },
          ],
          note:
            'Versión considerada: 1.11.1, publicada el 20 de diciembre de 2026; es la última actualización del proyecto que se encontró, por lo que no se aplica ninguna advertencia de abandono. El modo conectado requiere LM Studio, Ollama, Jan AI u oMLX en un ordenador. Según las notas de versión, la 1.11.1 añadió danés y esperanto, direcciones IP simples e información de ejecución para los modelos en el dispositivo; la 1.11.0 (13 de diciembre de 2026) añadió el modo Task, en el que el modelo navega por la web en una ventana flotante y devuelve una hoja de cálculo o un PDF, y la entrada de fotos para modelos de visión en el dispositivo. La app Connect para Mac está obsoleta y funciona hasta el 31 de diciembre de 2026, según lmmini.com.',
        },
        pricing: {
          id: 'pricing',
          title: 'Precios',
          content: [
            '**La descarga es gratuita y el nivel Pro se vende como compras dentro de la app: 5,99 € al mes, 34,99 € al año o 129,99 € una sola vez para acceso de por vida, según mostraba la [App Store de España](https://apps.apple.com/es/app/lm-mini/id6751125309) el 22 de diciembre de 2026.**',
            'Los precios varían según la tienda y pueden cambiar. Según las condiciones de lmmini.com (6 de octubre de 2026), el acceso de por vida dura mientras el desarrollador ofrezca y mantenga la app comercialmente (en sentido aproximado), y las funciones alojadas pueden modificarse o interrumpirse con un preaviso razonable. La sección siguiente indica qué cubre Pro.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: 'Núcleo gratuito y funciones Pro',
          content: [
            '**El desarrollador publica el núcleo gratuito con licencia MIT en [GitHub](https://github.com/slim-elephant/lm-mini); las funciones Pro y las versiones oficiales de las tiendas contienen componentes cerrados.** El README llama al repositorio un «exported snapshot» en el que el código Pro se sustituye por marcadores, y según las condiciones de lmmini.com el nombre y el logotipo de LM Mini son propietarios.',
          ],
          columns: [
            'Área',
            'Gratis (núcleo MIT)',
            'Solo Pro',
          ],
          rows: [
            {
              Área: 'Servidores',
              'Gratis (núcleo MIT)': 'LM Studio, Ollama, oMLX, Jan, Unsloth',
              'Solo Pro': 'Acceso remoto mediante el relé',
            },
            {
              Área: 'Modelos en el dispositivo',
              'Gratis (núcleo MIT)': 'Modelos iniciales, un GGUF importado',
              'Solo Pro': 'Catálogo completo, MLX, descargas de Hugging Face',
            },
            {
              Área: 'Chat',
              'Gratis (núcleo MIT)': 'Personas, carpetas, adjuntos, visión',
              'Solo Pro': 'Chat grupal, memoria, ramificación',
            },
            {
              Área: 'Voz',
              'Gratis (núcleo MIT)': 'Voz a texto, voces del sistema, Kokoro',
              'Solo Pro': 'Voces de ElevenLabs y Grok',
            },
            {
              Área: 'Búsqueda y herramientas',
              'Gratis (núcleo MIT)': 'SearXNG, MCP',
              'Solo Pro': 'Pro Search, lector de URL, Code Sandbox',
            },
            {
              Área: 'Proveedores en la nube',
              'Gratis (núcleo MIT)': 'No figuran en la lista gratuita',
              'Solo Pro': 'Clave propia: OpenRouter, Mistral, Gemini',
            },
            {
              Área: 'Datos',
              'Gratis (núcleo MIT)': 'Exportar chats en PDF o TXT',
              'Solo Pro': 'Bloqueo, copia en la nube, exportar Markdown',
            },
          ],
          note:
            'Resumido de la [página de código abierto de lmmini.com](https://lmmini.com/open-source.html), leída el 22 de diciembre de 2026. La descripción de la App Store de EE. UU. sigue enumerando chat grupal, memoria y generación en segundo plano sin marcarlos como Pro, mientras que la App Store de Japón y Google Play marcan el acceso remoto como Pro; comprueba el muro de pago en la app antes de comprar.',
        },
        features: {
          id: 'key-features',
          title: 'Funciones indicadas por el desarrollador',
          content: [
            '**Todo lo siguiente procede de la descripción de la App Store, las páginas de lmmini.com y las notas de versión; nada de ello se probó.**',
          ],
          items: [
            '**Chat.** Historial de conversaciones con carpetas y seguimiento del uso de contexto, personas, chat grupal con hasta cinco modelos, memoria, búsqueda semántica en el dispositivo entre chats y generación en segundo plano. Desde la versión 1.10.14 los personajes reaccionan en el chat y se pueden importar tarjetas de SillyTavern. Desde la 1.10.4, la configuración muestra los servidores encontrados en el Wi-Fi y el chat puede usar estilo de burbujas o de ancho completo.',
            '**Modelos y servidores.** Descargar y ejecutar modelos en el dispositivo, conectar servidores propios con cabeceras personalizadas, gestionar y descargar modelos de LM Studio desde el teléfono e importar chats de LM Studio. La versión 1.10.7 añadió una conexión Wi-Fi directa con el Mac y la 1.10.10 la importación de un modelo GGUF o MLX propio en cualquier plan. Desde la 1.10.3, las claves de API, los tokens y las cabeceras de servidor se guardan en Keychain o Keystore.',
            '**Voz e imágenes.** Chat de voz con Kokoro, voces Piper en alemán y ruso desde la 1.10.3 y generación de imágenes con ComfyUI y Automatic1111.',
            '**Herramientas y búsqueda.** Búsqueda web con SearXNG y llamadas a herramientas MCP; desde la versión 1.10.3, las herramientas MCP de LM Studio también están disponibles desde Siri y Atajos, y desde la 1.11.0 un modo Task navega por la web para una tarea.',
            '**Dispositivos.** Una app para Apple Watch desde la versión 1.10.0, chat con Apple Intelligence desde la versión 1.10.4 en dispositivos compatibles con iOS 26 y macOS 26, y una app para Android.',
          ],
          note: 'La versión instalada es la que decide qué funciona.',
        },
        privacy: {
          id: 'privacy',
          title: 'Políticas de privacidad y flujo de datos',
          content: [
            '**LM Mini tiene dos políticas de privacidad con fechas distintas, y la etiqueta de privacidad de la App Store dice «Datos no recopilados», según declara el desarrollador.**',
            'La política enlazada desde la App Store (neuro9.net, con fecha del 16 de agosto de 2025) dice que la app no recopila, almacena ni transmite datos personales a servidores externos ni a terceros, que todo el procesamiento ocurre entre tu dispositivo y tu servidor local de LM Studio, y que no hay servicios de analítica ni de publicidad de terceros. Es anterior a los modelos en el dispositivo, Ollama, el acceso remoto y los proveedores en la nube.',
            'La política de lmmini.com (con fecha del 6 de octubre de 2026) dice que los chats se quedan en local por defecto y que el chat normal va al backend que configuras, no a un servidor de LM Mini. Dice que el relé reenvía paquetes cifrados y no guarda chats, y que la sincronización con iCloud y una copia cifrada con tu propia frase de contraseña son opcionales. También dice que las apps de las tiendas pueden conectarse a Google Firebase, con un ID de cuenta que la política califica de anónimo y eventos de Firebase Analytics como aperturas de la app, plataforma, vistas del muro de pago y primera compra, «no el texto de los chats ni los prompts» (en sentido aproximado), y que las versiones compiladas desde el código fuente se entregan sin configuración de Firebase.',
            'La sección «Seguridad de los datos» de Google Play dice, según declara el desarrollador, que no se recopilan datos ni se comparten con terceros.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'El código fuente del núcleo es público, pero, según el desarrollador, las funciones Pro y las versiones oficiales de las tiendas contienen componentes cerrados, y PromptQuorum no ha inspeccionado el tráfico de red. La política de lmmini.com cita Firebase Analytics mientras que la etiqueta de la App Store dice «Datos no recopilados»; esta reseña no puede decir cómo encajan ambas cosas. Quien use proveedores en la nube, acceso remoto o copias de seguridad debería comprobar en la app qué datos salen del dispositivo.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Usuarios de iPhone, iPad y Android que ya usan LM Studio, Ollama, Jan AI u oMLX.** Una sola app cubre el servidor doméstico y, cuando estás fuera, los modelos del teléfono.',
            '**Quienes quieren probar modelos en el dispositivo sin servidor.** Descarga un modelo inicial o usa Apple Intelligence en dispositivos compatibles.',
            '**Usuarios de ComfyUI, Automatic1111 o herramientas MCP** que quieren usarlas dentro de un cliente de chat del teléfono.',
            '**Lectores que quieren leer el código.** El núcleo gratuito está en GitHub con licencia MIT.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que PromptQuorum no pudo verificar',
          items: [
            '**Comportamiento en uso real.** Esta reseña no midió tiempos de respuesta, no probó el uso sin conexión ni midió batería y almacenamiento.',
            '**Qué versión bloquea qué función.** PromptQuorum no comprobó qué funciones Pro bloquean las apps de las tiendas. Además, las fuentes dan cifras distintas de modelos iniciales gratuitos: el README de GitHub dice seis, las páginas de documentación, descarga y código abierto de lmmini.com dicen cuatro, y su página «Getting started» dice seis.',
            '**Relé remoto y analítica.** La política de lmmini.com describe un relé cifrado y Firebase Analytics sin texto de chat. PromptQuorum no probó el enrutamiento ni el cifrado, y la etiqueta de la App Store dice «Datos no recopilados».',
            '**Problemas de configuración y quejas sobre el muro de pago.** Reseñas de la App Store describen problemas: iOS nunca pidió acceso a la red local (9 de marzo de 2026); hace falta una app de escritorio complementaria, lo que el desarrollador califica de falso (15 de julio de 2026); la app está llena de avisos de suscripción, a lo que el desarrollador responde que el chat con LM Studio es gratuito (10 de agosto de 2026). Una reseña de Google Play dice que los modelos locales están tras un muro de pago, algo que el desarrollador discute (6 de octubre de 2026); otra dice que Pro es caro (4 de noviembre de 2026).',
            '**La versión para Mac.** La ficha de la App Store cubre iPhone, iPad y Mac, mientras que lmmini.com señala LM Mini Home como la descarga principal para Mac; PromptQuorum no comparó ambas.',
            '**Idiomas.** La App Store indica solo inglés, el README nombra inglés, alemán, español, francés, ruso y chino, y la versión 1.11.1 añadió danés y esperanto.',
            '**Acceso de por vida.** Las condiciones lo vinculan al periodo en que el desarrollador ofrece y mantiene la app comercialmente.',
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
              App: '[Locally AI](/es/power-local-llm/locally-ai-review)',
              Plataformas: 'iOS, macOS',
              'Precio / licencia': 'Gratis / código cerrado',
              'Diferencia clave': 'App móvil oficial de LM Studio, con LM Link (vista previa) a tu Mac',
            },
            {
              App: '[Chapper](/es/power-local-llm/chapper-review)',
              Plataformas: 'iOS',
              'Precio / licencia': 'Freemium / código cerrado',
              'Diferencia clave': 'Cliente para LM Studio, Ollama y servidores compatibles con OpenAI',
            },
            {
              App: '[Enchanted](/es/power-local-llm/enchanted-review)',
              Plataformas: 'iOS, macOS',
              'Precio / licencia': 'Gratis / Apache 2.0',
              'Diferencia clave': 'Cliente solo de Ollama sin modelos propios',
            },
            {
              App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
              Plataformas: 'iOS, Android',
              'Precio / licencia': 'Gratis / MIT',
              'Diferencia clave': 'Chat de código abierto en el dispositivo con biblioteca de modelos propia',
            },
            {
              App: '[Private Mind](/es/power-local-llm/private-mind-review)',
              Plataformas: 'iOS, Android',
              'Precio / licencia': 'Gratis / MIT',
              'Diferencia clave': 'Chat sin conexión de código abierto con preguntas sobre documentos en el dispositivo',
            },
            {
              App: '[AnythingLLM Mobile](/es/power-local-llm/anythingllm-mobile-review)',
              Plataformas: 'iOS, Android',
              'Precio / licencia': 'Gratis / MIT',
              'Diferencia clave': 'Acceso remoto a tu espacio de trabajo local de AnythingLLM',
            },
          ],
          note:
            'Las filas resumen las reseñas de PromptQuorum enlazadas, que leyeron la ficha propia de cada app; los datos de los competidores cambian a menudo, así que confirma el precio, la licencia y las plataformas actuales en la ficha de cada app. LM Link está en vista previa y requiere una cuenta de LM Studio, según el [blog de LM Studio](https://lmstudio.ai/blog/locally-lm-link), leído el 22 de diciembre de 2026.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿LM Mini funciona en Android?',
              a:
                'Sí. El desarrollador ofrece una app para Android en Google Play para Android 7.0 o posterior. El 22 de diciembre de 2026 la ficha mostraba 3,7 estrellas con 50 reseñas, «1K+» descargas y una actualización del 18 de diciembre de 2026.',
            },
            {
              q: '¿LM Mini es de código abierto?',
              a:
                'En parte, según el desarrollador. El núcleo gratuito está en GitHub con licencia MIT. Las páginas de lmmini.com dicen que las funciones Pro, el nombre y el logotipo de LM Mini y los servicios alojados de las versiones oficiales de las tiendas son propietarios.',
            },
            {
              q: '¿Cómo conecto LM Mini con LM Studio?',
              a:
                'Según la documentación de lmmini.com, abre «Developer» en LM Studio, inicia el servidor, activa «Serve on Local Network» e introduce http://<dirección IP de tu ordenador>:1234 en LM Mini. El teléfono y el ordenador deben estar en la misma red Wi-Fi; las redes de invitados pueden bloquear la conexión y «localhost» no funciona en el teléfono. Ollama usa el puerto 11434.',
            },
            {
              q: '¿Cómo se compara LM Mini con Locally AI y LM Link?',
              a:
                'Locally AI es la app móvil propia de LM Studio, y LM Link, anunciado el 4 de junio de 2026, la conecta con tu ordenador con cifrado de extremo a extremo; LM Studio lo llama una vista previa que requiere una cuenta de LM Studio. Según su ficha, LM Mini también se conecta a Ollama, Jan AI y oMLX y vende un nivel Pro. Consulta la [reseña de Locally AI](/es/power-local-llm/locally-ai-review).',
            },
            {
              q: '¿Qué es el chat con Apple Intelligence en LM Mini?',
              a:
                'Se añadió en la versión 1.10.4 y chatea sin descarga con el modelo integrado en el dispositivo, en dispositivos compatibles con iOS 26 y macOS 26. Es independiente de los modelos descargados y de tu propio servidor.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content:
            'LM Mini es un cliente de chat con muchas funciones para iPhone, iPad, Android y Mac que trata lo «local» como un espectro: modelos en el teléfono, modelos en tu propio ordenador, una ruta remota hacia él y APIs en la nube opcionales. El historial de versiones de la App Store enumera las últimas 25 versiones, del 8 de septiembre al 20 de diciembre de 2026. A su favor, según las fuentes, hay un núcleo MIT público y una separación documentada entre Free y Pro. Sus límites son los componentes cerrados de las funciones Pro y de las versiones de las tiendas, una política de privacidad enlazada desde la App Store que data de agosto de 2025, una mención de Firebase Analytics junto a una etiqueta «Datos no recopilados» y reseñas que informan de problemas de configuración y del muro de pago. Encaja con quien ya usa LM Studio, Ollama o Jan AI; quien quiera una app totalmente de código abierto en el dispositivo debería comparar [Private Mind](/es/power-local-llm/private-mind-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), y quien quiera la app móvil propia de LM Studio puede leer la [reseña de Locally AI](/es/power-local-llm/locally-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[LM Mini en la App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) — descripción, historial de versiones, compras dentro de la app, etiqueta de privacidad, valoraciones y reseñas, leído el 22 de diciembre de 2026; para precios y textos de la ficha se leyeron también las tiendas de Alemania, Francia, España, Japón, Corea y Brasil.',
            '[Datos de consulta de Apple sobre LM Mini](https://itunes.apple.com/lookup?id=6751125309&country=us) — versión, fechas de publicación, dispositivos compatibles y tamaño del archivo, leído el 22 de diciembre de 2026.',
            '[LM Mini en Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=es) — ficha, sección «Seguridad de los datos» y reseñas, leído el 22 de diciembre de 2026.',
            '[Página de código abierto de lmmini.com](https://lmmini.com/open-source.html) — núcleo gratuito frente a funciones Pro y alcance de la licencia, leído el 22 de diciembre de 2026.',
            '[Política de privacidad de lmmini.com](https://lmmini.com/privacy.html) (con fecha del 6 de octubre de 2026) y [condiciones](https://lmmini.com/terms.html) — flujo de datos, Firebase, relé y redacción sobre el acceso de por vida, leído el 22 de diciembre de 2026.',
            '[Página de descarga de lmmini.com](https://lmmini.com/download.html) y [documentación de inicio](https://lmmini.com/docs/getting-started.html) — plataformas, descargas para Mac y Windows y los pasos de conexión con LM Studio, leído el 22 de diciembre de 2026.',
            '[LM Mini en GitHub](https://github.com/slim-elephant/lm-mini) — README, licencia y versiones, leído el 22 de diciembre de 2026.',
            '[Política de privacidad de LM Mini en neuro9.net](https://neuro9.net/LMMini/privacy.html) — la política enlazada desde la App Store; con fecha del 16 de agosto de 2025.',
            '[LM Link en iPhone y iPad (blog de LM Studio)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI y LM Link, leído el 22 de diciembre de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — la app móvil oficial de LM Studio, con LM Link a tu ordenador.',
            '[Reseña de Chapper](/es/power-local-llm/chapper-review) — un cliente freemium para iPhone y iPad para servidores LM Studio y Ollama.',
            '[Reseña de Enchanted](/es/power-local-llm/enchanted-review) — un cliente de Ollama gratuito con licencia Apache 2.0 para iPhone y Mac.',
            '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto en el dispositivo para iOS y Android.',
            '[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión gratuita con licencia MIT para iPhone y Android.',
            '[Reseña de AnythingLLM Mobile](/es/power-local-llm/anythingllm-mobile-review) — un cliente móvil para un espacio de trabajo local de AnythingLLM.',
            '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — la app de escritorio a la que se conecta LM Mini.',
            '[Reseña de Ollama](/es/power-local-llm/ollama-review) — el servidor de modelos local que puede usar LM Mini.',
            '[Las mejores apps de LLM locales para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — la guía más amplia para iPhone.',
            '[Reseña de Phantasm](/es/power-local-llm/phantasm-review) — un cliente de chat gratuito para iPhone para tu propio servidor Ollama, vLLM o llama.cpp, sin cuenta según el desarrollador.',
          ],
        },
      },
    },
  fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-fr.webp',
      title:
        'Avis sur LM Mini : appli de chat pour iPhone avec IA sur l’appareil et sur votre serveur',
      seoTitle: 'Avis sur LM Mini : IA sur l’appareil et serveur perso',
      intro:
        'LM Mini est une appli de chat gratuite pour iPhone, iPad, Android et Mac du développeur Sultan Haider. Selon sa fiche App Store, elle peut exécuter des modèles sur l’appareil, se connecter à LM Studio, Ollama, Jan AI ou oMLX sur votre propre ordinateur, ou atteindre cet ordinateur à distance. Son éditeur publie le noyau sous licence MIT et garde les fonctions Pro fermées. La version 1.11.1 est sortie le 20 décembre 2026. Cet avis reprend les fiches des boutiques, le site web et le dépôt GitHub du développeur ainsi que ses deux politiques de confidentialité, lus le 22 décembre 2026.',
      metaDescription:
        'Avis sur LM Mini : appli de chat pour iPhone, iPad, Android et Mac, modèles sur l’appareil et LM Studio ou Ollama. Noyau MIT, niveau Pro, confidentialité.',
      twitterDescription:
        'Avis sur LM Mini : une appli de chat qui associe modèles sur l’appareil, votre propre serveur LM Studio ou Ollama et API cloud facultatives. Noyau sous licence MIT selon son éditeur, fonctions Pro fermées. Où tournent vos chats, et ce qui n’est pas vérifié.',
      audience:
        'Utilisateurs d’iPhone, d’iPad et d’Android qui veulent savoir si LM Mini est vraiment locale, quels modes gardent les chats sur leur propre matériel, ce qui est open source et ce qui exige Pro, et ce que les sources confirment ou non.',
      readTime: '8 min de lecture',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'avis LM Mini',
      targetKeywords: [
        'avis lm mini',
        'lm mini iphone',
        'lm mini android',
        'lm mini open source',
        'lm mini pro',
        'appli lm studio iphone',
        'client ollama iphone',
        'chat ia sur l’appareil ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini est une appli de chat pour iPhone, iPad, Android et Mac qui exécute des modèles sur l’appareil ou se connecte à LM Studio, Ollama ou Jan AI sur votre propre ordinateur.** **Son éditeur qualifie le noyau d’open source (MIT) ; les fonctions Pro restent fermées.**',
      quickAnswerTop: {
        fr: {
          question: 'LM Mini garde-t-elle mes chats sur mes propres appareils ?',
          answer:
            'D’après sa fiche et la politique de l’éditeur, les chats ordinaires restent sur l’appareil ou vont vers l’ordinateur que vous configurez. Font exception les fournisseurs cloud que vous ajoutez, le relais distant et les analyses Firebase ; PromptQuorum n’a rien testé de tout cela.',
          bullets: [
            'Gratuite sur l’[App Store](https://apps.apple.com/fr/app/lm-mini/id6751125309) et sur [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=fr) ; un niveau Pro est vendu en achat intégré.',
            'Dernière version 1.11.1, publiée le 20 décembre 2026 (historique des versions de l’App Store, lu le 22 décembre 2026).',
            'Le noyau est sur [GitHub](https://github.com/slim-elephant/lm-mini) sous licence MIT ; les fonctions Pro et les versions officielles des boutiques contiennent des composants fermés, selon l’éditeur.',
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
          label: 'Qu’est-ce que LM Mini ?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'Où tournent vos chats',
          anchor: 'where-it-runs',
        },
        {
          label: 'Où la télécharger',
          anchor: 'get-it',
        },
        {
          label: 'Tarifs',
          anchor: 'pricing',
        },
        {
          label: 'Noyau gratuit et fonctions Pro',
          anchor: 'open-core',
        },
        {
          label: 'Fonctions indiquées par le développeur',
          anchor: 'key-features',
        },
        {
          label: 'Politiques de confidentialité et flux de données',
          anchor: 'privacy',
        },
        {
          label: 'À qui elle convient',
          anchor: 'who-should-use',
        },
        {
          label: 'Ce que PromptQuorum n’a pas pu vérifier',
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
          label: 'Lectures complémentaires',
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
              text:
                'LM Mini est une appli de chat pour iPhone, iPad, Android et Mac qui peut exécuter des modèles sur l’appareil, se connecter à un serveur de modèles sur votre propre ordinateur ou atteindre cet ordinateur à distance ; son éditeur publie le noyau gratuit en open source sous licence MIT.',
            },
            {
              type: 'plain-terms',
              text:
                'Vous l’installez depuis l’App Store ou Google Play et choisissez un mode : télécharger un modèle sur le téléphone, pointer l’appli vers LM Studio, Ollama, Jan AI ou oMLX sur votre réseau, ou utiliser le service distant de l’éditeur (Pro). Les fournisseurs cloud comme OpenRouter sont des extras facultatifs avec votre propre clé.',
            },
          ],
          items: [
            'Développeur : Sultan Haider ; l’App Store affiche « © 2026 Neuro9 ». La première version est sortie le 20 septembre 2025 et la dernière mise à jour du projet est la version 1.11.1 du 20 décembre 2026, d’après l’historique des versions de l’App Store lu le 22 décembre 2026.',
            'Audience : le 22 décembre 2026, l’App Store américain affichait 4,4 étoiles pour 173 notes et Google Play 3,7 pour 50 avis, avec « 1K+ » téléchargements.',
            'Plateformes : iOS et iPadOS 16.0 ou ultérieur, macOS 14.0 ou ultérieur et watchOS 10.0 ou ultérieur selon l’App Store, Android 7.0 ou ultérieur selon lmmini.com ; Windows et Linux uniquement via un relais complémentaire.',
            'Code source : le noyau est sur GitHub sous licence MIT ; selon l’éditeur, les fonctions Pro et les versions officielles des boutiques contiennent des composants fermés.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'Cet avis repose sur les fiches App Store de sept boutiques, la fiche Google Play, le site lmmini.com de l’éditeur (page open source, politique de confidentialité, conditions, documentation), le README GitHub et l’ancienne politique de confidentialité de neuro9.net, le tout lu le 22 décembre 2026. Il n’a comporté ni usage pratique, ni inspection du réseau, ni benchmark, et l’éditeur n’a pas été sollicité pour un commentaire.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'Qu’est-ce que LM Mini ?',
          content: [
            '**LM Mini est un client de chat pour modèles de langage locaux et distants sur appareils Apple et Android.** Sur l’App Store français, la fiche s’intitule « LM Mini » avec le sous-titre « IA locale et à distance » ; sur l’App Store américain, « LM Mini for Ollama & LM Studio » avec le sous-titre « Private Offline AI Chat ». Ce sont les mots du développeur. La description française parle d’une seule appli pour « les modèles sur le téléphone et votre configuration locale sur ordinateur ».',
            'Le développeur indiqué est Sultan Haider. La fiche ne mentionne aucun lien avec LM Studio, Ollama, Jan AI ou oMLX, et les conditions et la politique de confidentialité de lmmini.com ne nomment aucun pays pour la société.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Où tournent vos chats',
          content: [
            '**LM Mini est hybride, pas purement locale : la fiche décrit trois modes, et l’endroit où tourne un chat dépend du mode choisi.**',
          ],
          items: [
            '**Sur le téléphone.** Vous téléchargez un modèle et discutez sans internet. La fiche indique que les modèles du téléphone sont plus petits que les modèles hébergés et que la vitesse dépend de l’appareil. Le chat avec Apple Intelligence utilise le modèle intégré à l’appareil. Selon lmmini.com, les modèles plus grands et les modèles MLX exigent Pro.',
            '**Sur votre propre ordinateur.** L’appli se connecte en Wi-Fi ou USB à LM Studio, Ollama, Jan AI ou oMLX, et lmmini.com ajoute Unsloth. Le modèle tourne alors sur cet ordinateur, pas sur le téléphone.',
            '**À distance, via LM Mini Connect ou Home.** Selon la fiche, l’accès distant est « chiffré avec votre clé ». La politique de lmmini.com indique que le relais transmet des paquets chiffrés et ne stocke pas les chats ; lmmini.com présente l’accès distant comme Pro.',
            '**Dans le cloud, si vous l’ajoutez.** Selon lmmini.com, des fournisseurs cloud comme OpenRouter, Mistral, DeepSeek et Gemini fonctionnent avec votre propre clé (Pro). La recherche web via SearXNG envoie des requêtes à un serveur de recherche, et la synchronisation iCloud ainsi qu’une sauvegarde chiffrée sont facultatives.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Où la télécharger',
          columns: [
            'Plateforme',
            'Où la trouver',
          ],
          rows: [
            {
              Plateforme: 'iPhone et iPad',
              'Où la trouver':
                '[App Store](https://apps.apple.com/fr/app/lm-mini/id6751125309) (gratuit, iOS ou iPadOS 16.0 ou ultérieur)',
            },
            {
              Plateforme: 'Apple Watch',
              'Où la trouver': 'Même fiche App Store (watchOS 10.0 ou ultérieur)',
            },
            {
              Plateforme: 'Android',
              'Où la trouver':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=fr) (Android 7.0 ou ultérieur, selon lmmini.com)',
            },
            {
              Plateforme: 'Mac',
              'Où la trouver':
                '[LM Mini Home](https://lmmini.com/download.html) ou App Store (macOS 14.0 ou ultérieur)',
            },
            {
              Plateforme: 'Windows et Linux',
              'Où la trouver': 'Connect pour l’accès distant, selon lmmini.com',
            },
            {
              Plateforme: 'Code source',
              'Où la trouver': '[GitHub](https://github.com/slim-elephant/lm-mini) (licence MIT, noyau seulement)',
            },
            {
              Plateforme: 'Site web',
              'Où la trouver': '[lmmini.com](https://lmmini.com/), non lié depuis la fiche App Store',
            },
            {
              Plateforme: 'Confidentialité (site)',
              'Où la trouver': '[Politique de lmmini.com](https://lmmini.com/privacy.html) (datée du 6 octobre 2026)',
            },
            {
              Plateforme: 'Confidentialité (App Store)',
              'Où la trouver':
                '[Politique de neuro9.net](https://neuro9.net/LMMini/privacy.html) (datée du 16 août 2025)',
            },
          ],
          note:
            'Version prise en compte : 1.11.1, publiée le 20 décembre 2026 ; c’est la dernière mise à jour du projet trouvée, donc aucun avertissement d’abandon ne s’applique. Le mode connecté exige LM Studio, Ollama, Jan AI ou oMLX sur un ordinateur. Selon les notes de version, la 1.11.1 a ajouté le danois et l’espéranto, les adresses IP simples et des infos d’exécution pour les modèles sur l’appareil ; la 1.11.0 (13 décembre 2026) a ajouté le mode Task, où le modèle navigue sur le web dans une fenêtre flottante et rend un tableur ou un PDF, ainsi que la saisie de photos pour les modèles de vision sur l’appareil. L’appli Connect pour Mac est obsolète et fonctionne jusqu’au 31 décembre 2026, selon lmmini.com.',
        },
        pricing: {
          id: 'pricing',
          title: 'Tarifs',
          content: [
            '**Le téléchargement est gratuit et le niveau Pro est vendu en achats intégrés : 5,99 € par mois, 34,99 € par an ou 129,99 € une seule fois pour un accès à vie, comme l’affichait l’[App Store français](https://apps.apple.com/fr/app/lm-mini/id6751125309) le 22 décembre 2026.**',
            'Les prix varient selon la boutique et peuvent changer. D’après les conditions de lmmini.com (6 octobre 2026), l’accès à vie dure tant que l’éditeur propose et maintient l’appli commercialement (formulation approchante), et les fonctions hébergées peuvent être modifiées ou arrêtées avec un préavis raisonnable. La section suivante indique ce que couvre Pro.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: 'Noyau gratuit et fonctions Pro',
          content: [
            '**L’éditeur publie le noyau gratuit sous licence MIT sur [GitHub](https://github.com/slim-elephant/lm-mini) ; les fonctions Pro et les versions officielles des boutiques contiennent des composants fermés.** Le README qualifie le dépôt d’« exported snapshot » dans lequel le code Pro est remplacé par des substituts, et selon les conditions de lmmini.com le nom et le logo de LM Mini sont propriétaires.',
          ],
          columns: [
            'Domaine',
            'Gratuit (noyau MIT)',
            'Pro seulement',
          ],
          rows: [
            {
              Domaine: 'Serveurs',
              'Gratuit (noyau MIT)': 'LM Studio, Ollama, oMLX, Jan, Unsloth',
              'Pro seulement': 'Accès distant via le relais',
            },
            {
              Domaine: 'Modèles sur l’appareil',
              'Gratuit (noyau MIT)': 'Modèles de départ, un GGUF importé',
              'Pro seulement': 'Catalogue complet, MLX, Hugging Face',
            },
            {
              Domaine: 'Chat',
              'Gratuit (noyau MIT)': 'Personas, dossiers, pièces jointes, vision',
              'Pro seulement': 'Chat de groupe, mémoire, ramifications',
            },
            {
              Domaine: 'Voix',
              'Gratuit (noyau MIT)': 'Dictée, voix système, Kokoro',
              'Pro seulement': 'Voix ElevenLabs et Grok',
            },
            {
              Domaine: 'Recherche et outils',
              'Gratuit (noyau MIT)': 'SearXNG, MCP',
              'Pro seulement': 'Pro Search, lecteur d’URL, Code Sandbox',
            },
            {
              Domaine: 'Fournisseurs cloud',
              'Gratuit (noyau MIT)': 'Absents de la liste gratuite',
              'Pro seulement': 'Votre clé : OpenRouter, Mistral, Gemini',
            },
            {
              Domaine: 'Données',
              'Gratuit (noyau MIT)': 'Export des chats en PDF ou TXT',
              'Pro seulement': 'Verrou, sauvegarde cloud, export Markdown',
            },
          ],
          note:
            'Résumé d’après la [page open source de lmmini.com](https://lmmini.com/open-source.html), lue le 22 décembre 2026. La description de l’App Store américain énumère toujours chat de groupe, mémoire et génération en arrière-plan sans les marquer Pro, tandis que l’App Store japonais et Google Play marquent l’accès distant comme Pro ; vérifiez le paywall dans l’appli avant d’acheter.',
        },
        features: {
          id: 'key-features',
          title: 'Fonctions indiquées par le développeur',
          content: [
            '**Tout ce qui suit provient de la description de l’App Store, des pages de lmmini.com et des notes de version ; rien n’a été testé.**',
          ],
          items: [
            '**Chat.** Historique des conversations avec dossiers et suivi de l’utilisation du contexte, personas, chat de groupe jusqu’à cinq modèles, mémoire, recherche sémantique sur l’appareil dans les chats et génération en arrière-plan. Depuis la version 1.10.14, les personnages réagissent dans le chat et les cartes SillyTavern peuvent être importées. Depuis la 1.10.4, la configuration affiche les serveurs trouvés sur le Wi-Fi et le chat peut adopter un style en bulles ou pleine largeur.',
            '**Modèles et serveurs.** Télécharger et exécuter des modèles sur l’appareil, se connecter à des serveurs personnalisés avec des en-têtes personnalisés, gérer et télécharger des modèles sur LM Studio depuis le téléphone, et importer des chats de LM Studio. La version 1.10.7 a ajouté une connexion Wi-Fi directe au Mac et la 1.10.10 l’import d’un modèle GGUF ou MLX personnel sur toute formule. Depuis la 1.10.3, les clés d’API, jetons et en-têtes de serveur sont conservés dans le Keychain ou le Keystore.',
            '**Voix et images.** Chat vocal avec Kokoro, voix Piper allemande et russe depuis la 1.10.3, et génération d’images via ComfyUI et Automatic1111.',
            '**Outils et recherche.** Recherche web via SearXNG et appels d’outils MCP ; depuis la version 1.10.3, les outils MCP de LM Studio sont aussi disponibles depuis Siri et Raccourcis, et depuis la 1.11.0 un mode Task parcourt le web pour une tâche.',
            '**Appareils.** Une appli Apple Watch depuis la version 1.10.0, le chat avec Apple Intelligence depuis la version 1.10.4 sur les appareils compatibles avec iOS 26 et macOS 26, et une appli Android.',
          ],
          note: 'La version installée fait foi pour ce qui fonctionne.',
        },
        privacy: {
          id: 'privacy',
          title: 'Politiques de confidentialité et flux de données',
          content: [
            '**LM Mini a deux politiques de confidentialité de dates différentes, et l’étiquette de confidentialité de l’App Store indique « Données non collectées », telle que déclarée par le développeur.**',
            'La politique liée depuis l’App Store (neuro9.net, datée du 16 août 2025) indique que l’appli ne collecte, ne stocke ni ne transmet de données personnelles à des serveurs externes ou à des tiers, que tout le traitement se fait entre votre appareil et votre serveur LM Studio local, et qu’il n’y a ni analyse ni publicité de tiers. Elle date d’avant les modèles sur l’appareil, Ollama, l’accès distant et les fournisseurs cloud.',
            'La politique de lmmini.com (datée du 6 octobre 2026) indique que les chats restent locaux par défaut et que le chat ordinaire va vers le serveur que vous configurez, pas vers un serveur LM Mini. Elle dit que le relais transmet des paquets chiffrés et ne stocke pas les chats, et que la synchronisation iCloud et une sauvegarde chiffrée avec votre propre phrase secrète sont facultatives. Elle ajoute que les applis des boutiques peuvent se connecter à Google Firebase, avec un identifiant de compte que la politique qualifie d’anonyme et des événements Firebase Analytics comme les ouvertures de l’appli, la plateforme, les vues du paywall et le premier achat, « pas le texte des chats ni les prompts » (formulation approchante), et que les versions compilées depuis le code source sont livrées sans configuration Firebase.',
            'La section « Sécurité des données » de Google Play indique, selon le développeur, qu’aucune donnée n’est collectée ni partagée avec des tiers.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'Le code source du noyau est public, mais, selon l’éditeur, les fonctions Pro et les versions officielles des boutiques contiennent des composants fermés, et PromptQuorum n’a pas inspecté le trafic réseau. La politique de lmmini.com mentionne Firebase Analytics alors que l’étiquette de l’App Store indique « Données non collectées » ; cet avis ne peut pas dire comment les deux s’articulent. Quiconque utilise des fournisseurs cloud, l’accès distant ou les sauvegardes devrait vérifier dans l’appli quelles données quittent l’appareil.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'À qui elle convient',
          items: [
            '**Les utilisateurs d’iPhone, d’iPad et d’Android qui font déjà tourner LM Studio, Ollama, Jan AI ou oMLX.** Une seule appli couvre le serveur à la maison et, hors de chez soi, les modèles du téléphone.',
            '**Ceux qui veulent essayer des modèles sur l’appareil sans serveur.** Téléchargez un modèle de départ ou utilisez Apple Intelligence sur les appareils compatibles.',
            '**Les utilisateurs de ComfyUI, d’Automatic1111 ou d’outils MCP** qui veulent les retrouver dans un client de chat sur téléphone.',
            '**Les lecteurs qui veulent lire le code.** Le noyau gratuit est sur GitHub sous licence MIT.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que PromptQuorum n’a pas pu vérifier',
          items: [
            '**Le comportement à l’usage.** Cet avis n’a ni chronométré les réponses, ni testé l’usage hors ligne, ni mesuré la batterie et le stockage.',
            '**Quelle version verrouille quelle fonction.** PromptQuorum n’a pas vérifié quelles fonctions Pro les applis des boutiques verrouillent. Les sources donnent aussi des nombres différents de modèles de départ gratuits : le README GitHub en cite six, les pages docs, téléchargement et open source de lmmini.com en citent quatre, et sa page « Getting started » en cite six.',
            '**Relais distant et analyses.** La politique de lmmini.com décrit un relais chiffré et Firebase Analytics sans texte de chat. PromptQuorum n’a testé ni l’acheminement ni le chiffrement, et l’étiquette de l’App Store indique « Données non collectées ».',
            '**Difficultés de configuration et plaintes sur le paywall.** Des avis de l’App Store décrivent des problèmes : iOS n’a jamais demandé l’accès au réseau local (9 mars 2026) ; une appli de bureau complémentaire serait nécessaire, ce que le développeur dit faux (15 juillet 2026) ; l’appli est pleine d’invites d’abonnement, à quoi le développeur répond que le chat avec LM Studio est gratuit (10 août 2026). Un avis de Google Play dit que les modèles locaux sont derrière un paywall, ce que le développeur conteste (6 octobre 2026) ; un autre dit que Pro est trop cher (4 novembre 2026).',
            '**La version Mac.** La fiche de l’App Store couvre iPhone, iPad et Mac, alors que lmmini.com désigne LM Mini Home comme principal téléchargement Mac ; PromptQuorum n’a pas comparé les deux.',
            '**Langues.** L’App Store n’indique que l’anglais, le README cite l’anglais, l’allemand, l’espagnol, le français, le russe et le chinois, et la version 1.11.1 a ajouté le danois et l’espéranto.',
            '**Accès à vie.** Les conditions le lient à la période pendant laquelle l’éditeur propose et maintient l’appli commercialement.',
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
            'Différence clé',
          ],
          rows: [
            {
              Application: '[Locally AI](/fr/power-local-llm/locally-ai-review)',
              Plateformes: 'iOS, macOS',
              'Prix / licence': 'Gratuite / code fermé',
              'Différence clé': 'Appli mobile officielle de LM Studio, avec LM Link (préversion) vers votre Mac',
            },
            {
              Application: '[Chapper](/fr/power-local-llm/chapper-review)',
              Plateformes: 'iOS',
              'Prix / licence': 'Freemium / code fermé',
              'Différence clé': 'Client pour LM Studio, Ollama et serveurs compatibles OpenAI',
            },
            {
              Application: '[Enchanted](/fr/power-local-llm/enchanted-review)',
              Plateformes: 'iOS, macOS',
              'Prix / licence': 'Gratuite / Apache 2.0',
              'Différence clé': 'Client Ollama uniquement, sans modèles propres',
            },
            {
              Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
              Plateformes: 'iOS, Android',
              'Prix / licence': 'Gratuite / MIT',
              'Différence clé': 'Chat open source sur l’appareil avec sa propre bibliothèque de modèles',
            },
            {
              Application: '[Private Mind](/fr/power-local-llm/private-mind-review)',
              Plateformes: 'iOS, Android',
              'Prix / licence': 'Gratuite / MIT',
              'Différence clé': 'Chat hors ligne open source avec questions sur documents sur l’appareil',
            },
            {
              Application: '[AnythingLLM Mobile](/fr/power-local-llm/anythingllm-mobile-review)',
              Plateformes: 'iOS, Android',
              'Prix / licence': 'Gratuite / MIT',
              'Différence clé': 'Accès distant à votre espace de travail AnythingLLM local',
            },
          ],
          note:
            'Les lignes résument les avis PromptQuorum liés, qui ont lu la fiche propre à chaque appli ; les informations sur les concurrents changent souvent, vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli. LM Link est en préversion et exige un compte LM Studio, d’après le [blog de LM Studio](https://lmstudio.ai/blog/locally-lm-link), lu le 22 décembre 2026.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'LM Mini fonctionne-t-elle sur Android ?',
              a:
                'Oui. Le développeur propose une appli Android sur Google Play pour Android 7.0 ou ultérieur. Le 22 décembre 2026, la fiche affichait 3,7 étoiles pour 50 avis, « 1K+ » téléchargements et une mise à jour du 18 décembre 2026.',
            },
            {
              q: 'LM Mini est-elle open source ?',
              a:
                'En partie, selon l’éditeur. Le noyau gratuit est sur GitHub sous licence MIT. Les pages de lmmini.com disent que les fonctions Pro, le nom et le logo de LM Mini et les services hébergés des versions officielles des boutiques sont propriétaires.',
            },
            {
              q: 'Comment connecter LM Mini à LM Studio ?',
              a:
                'Selon la documentation de lmmini.com, ouvrez « Developer » dans LM Studio, démarrez le serveur, activez « Serve on Local Network » et saisissez http://<adresse IP de votre ordinateur>:1234 dans LM Mini. Le téléphone et l’ordinateur doivent être sur le même réseau Wi-Fi ; les réseaux invités peuvent bloquer la connexion et « localhost » ne fonctionne pas sur le téléphone. Ollama utilise le port 11434.',
            },
            {
              q: 'Comment LM Mini se situe-t-elle par rapport à Locally AI et LM Link ?',
              a:
                'Locally AI est l’appli mobile propre à LM Studio, et LM Link, annoncé le 4 juin 2026, la relie à votre ordinateur avec un chiffrement de bout en bout ; LM Studio parle d’une préversion qui exige un compte LM Studio. Selon sa fiche, LM Mini se connecte aussi à Ollama, Jan AI et oMLX et vend un niveau Pro. Voir l’[avis sur Locally AI](/fr/power-local-llm/locally-ai-review).',
            },
            {
              q: 'Qu’est-ce que le chat avec Apple Intelligence dans LM Mini ?',
              a:
                'Ajouté dans la version 1.10.4, il discute sans téléchargement avec le modèle intégré à l’appareil, sur les appareils compatibles avec iOS 26 et macOS 26. Il est distinct des modèles téléchargés et de votre propre serveur.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content:
            'LM Mini est un client de chat riche en fonctions pour iPhone, iPad, Android et Mac qui traite le « local » comme un spectre : modèles sur le téléphone, modèles sur votre propre ordinateur, une voie distante vers lui et des API cloud facultatives. L’historique des versions de l’App Store liste les 25 dernières versions, du 8 septembre au 20 décembre 2026. En sa faveur, selon les sources, un noyau MIT public et une séparation documentée entre Free et Pro. Ses limites : des composants fermés dans les fonctions Pro et les versions de boutique, une politique de confidentialité liée depuis l’App Store qui date d’août 2025, une mention de Firebase Analytics à côté d’une étiquette « Données non collectées », et des avis qui signalent des frictions de configuration et de paywall. Elle convient à ceux qui font déjà tourner LM Studio, Ollama ou Jan AI ; qui veut une appli entièrement open source sur l’appareil comparera [Private Mind](/fr/power-local-llm/private-mind-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), et qui veut l’appli mobile propre à LM Studio lira l’[avis sur Locally AI](/fr/power-local-llm/locally-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[LM Mini sur l’App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) — description, historique des versions, achats intégrés, étiquette de confidentialité, notes et avis, lus le 22 décembre 2026 ; les boutiques d’Allemagne, de France, d’Espagne, du Japon, de Corée et du Brésil ont aussi été lues pour les prix et les textes de fiche.',
            '[Données de recherche Apple sur LM Mini](https://itunes.apple.com/lookup?id=6751125309&country=us) — version, dates de publication, appareils compatibles et taille du fichier, lues le 22 décembre 2026.',
            '[LM Mini sur Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=fr) — fiche, section « Sécurité des données » et avis, lus le 22 décembre 2026.',
            '[Page open source de lmmini.com](https://lmmini.com/open-source.html) — noyau gratuit face aux fonctions Pro et portée de la licence, lue le 22 décembre 2026.',
            '[Politique de confidentialité de lmmini.com](https://lmmini.com/privacy.html) (datée du 6 octobre 2026) et [conditions](https://lmmini.com/terms.html) — flux de données, Firebase, relais et formulation sur l’accès à vie, lus le 22 décembre 2026.',
            '[Page de téléchargement de lmmini.com](https://lmmini.com/download.html) et [documentation de prise en main](https://lmmini.com/docs/getting-started.html) — plateformes, téléchargements Mac et Windows et étapes de connexion à LM Studio, lus le 22 décembre 2026.',
            '[LM Mini sur GitHub](https://github.com/slim-elephant/lm-mini) — README, licence et versions, lus le 22 décembre 2026.',
            '[Politique de confidentialité de LM Mini sur neuro9.net](https://neuro9.net/LMMini/privacy.html) — la politique liée depuis l’App Store ; datée du 16 août 2025.',
            '[LM Link sur iPhone et iPad (blog de LM Studio)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI et LM Link, lu le 22 décembre 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures complémentaires',
          items: [
            '[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — l’appli mobile officielle de LM Studio, avec LM Link vers votre ordinateur.',
            '[Avis sur Chapper](/fr/power-local-llm/chapper-review) — un client freemium pour iPhone et iPad pour serveurs LM Studio et Ollama.',
            '[Avis sur Enchanted](/fr/power-local-llm/enchanted-review) — un client Ollama gratuit sous licence Apache 2.0 pour iPhone et Mac.',
            '[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source sur l’appareil pour iOS et Android.',
            '[Avis sur Private Mind](/fr/power-local-llm/private-mind-review) — une appli de chat hors ligne gratuite sous licence MIT pour iPhone et Android.',
            '[Avis sur AnythingLLM Mobile](/fr/power-local-llm/anythingllm-mobile-review) — un client mobile pour un espace de travail AnythingLLM local.',
            '[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — l’appli de bureau à laquelle LM Mini se connecte.',
            '[Avis sur Ollama](/fr/power-local-llm/ollama-review) — le serveur de modèles local que LM Mini peut utiliser.',
            '[Les meilleures applis de LLM locaux pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama plus large pour iPhone.',
            '[Avis sur Phantasm](/fr/power-local-llm/phantasm-review) — un client de chat gratuit pour iPhone vers votre propre serveur Ollama, vLLM ou llama.cpp, sans compte selon le développeur.',
          ],
        },
      },
    },
  ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-ja.webp',
      title: 'LM Miniレビュー:端末内AIと自宅サーバーAIに対応するiPhoneチャットアプリ',
      seoTitle: 'LM Miniレビュー:端末内AIと自宅サーバーAI対応',
      intro:
        'LM Miniは、開発者Sultan Haiderによる、iPhone、iPad、Android、Mac向けの無料チャットアプリです。App Storeの掲載情報によれば、端末内でモデルを実行したり、自分のコンピューター上のLM Studio、Ollama、Jan AI、oMLXに接続したり、そのコンピューターにリモートでアクセスしたりできます。開発者はコア部分をMITライセンスで公開し、Pro機能は非公開としています。バージョン1.11.1は2026年12月20日に公開されました。本レビューは、各ストアの掲載情報、開発者のウェブサイトとGitHubリポジトリ、2つのプライバシーポリシーを2026年12月22日に読み取った内容に基づきます。',
      metaDescription:
        'LM Miniレビュー:端末内モデルとLM Studio・Ollama接続に対応するiPhone、iPad、Android、Mac向けチャットアプリ。MITコア、Proプラン、プライバシーポリシーを比較。',
      twitterDescription:
        'LM Miniレビュー:端末内モデル、自分のLM StudioやOllamaサーバー、任意のクラウドAPIを組み合わせるチャットアプリ。開発者によればコアはMITライセンス、Pro機能は非公開。チャットが動く場所と未検証の点。',
      audience:
        'LM Miniが本当にローカルなのか、どのモードでチャットが自分のハードウェア内にとどまるのか、何がオープンソースで何にProが必要か、情報源が何を裏付け何を裏付けないのかを知りたいiPhone、iPad、Androidユーザー。',
      readTime: '8分で読める',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'LM Miniレビュー',
      targetKeywords: [
        'lm mini レビュー',
        'lm mini iphone',
        'lm mini android',
        'lm mini オープンソース',
        'lm mini pro',
        'lm studio iphone アプリ',
        'ollama iphone クライアント',
        '端末内 ai チャット ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Miniは、端末内でモデルを実行するか、自分のコンピューター上のLM Studio、Ollama、Jan AIに接続できる、iPhone、iPad、Android、Mac向けのチャットアプリです。** **開発者はコアをオープンソース(MIT)としており、Pro機能は非公開です。**',
      quickAnswerTop: {
        ja: {
          question: 'LM Miniはチャットを自分のデバイスの中にとどめますか?',
          answer:
            '掲載情報と開発者のポリシーによれば、通常のチャットは端末内か、自分で設定したコンピューターにとどまります。例外は、追加したクラウド事業者、リモート用リレー、Firebaseの分析です。PromptQuorumはいずれも検証していません。',
          bullets: [
            '[App Store](https://apps.apple.com/jp/app/lm-mini/id6751125309)と[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ja)で無料。Proプランはアプリ内課金です。',
            '最新バージョンは1.11.1で、2026年12月20日に公開されました(App Storeのバージョン履歴、2026年12月22日に読み取り)。',
            '開発者によれば、コアは[GitHub](https://github.com/slim-elephant/lm-mini)でMITライセンス。Pro機能と公式ストア版には非公開のコンポーネントが含まれます。',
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
          label: 'LM Miniとは?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'チャットが動く場所',
          anchor: 'where-it-runs',
        },
        {
          label: '入手方法',
          anchor: 'get-it',
        },
        {
          label: '料金',
          anchor: 'pricing',
        },
        {
          label: '無料コアとPro機能',
          anchor: 'open-core',
        },
        {
          label: '開発者が挙げている機能',
          anchor: 'key-features',
        },
        {
          label: 'プライバシーポリシーとデータの流れ',
          anchor: 'privacy',
        },
        {
          label: '向いている人',
          anchor: 'who-should-use',
        },
        {
          label: 'PromptQuorumが確認できなかった点',
          anchor: 'who-should-not-use',
        },
        {
          label: '競合と代替アプリ',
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
              text:
                'LM Miniは、端末内でモデルを実行したり、自分のコンピューター上のモデルサーバーに接続したり、そのコンピューターにリモートでアクセスしたりできるiPhone、iPad、Android、Mac向けのチャットアプリで、開発者は無料のコアをMITライセンスのオープンソースとして公開しています。',
            },
            {
              type: 'plain-terms',
              text:
                'App StoreまたはGoogle Playからインストールし、モードを選びます。モデルをスマートフォンにダウンロードする、ネットワーク上のLM Studio、Ollama、Jan AI、oMLXにアプリを向ける、開発者のリモートサービス(Pro)を使う、のいずれかです。OpenRouterなどのクラウド事業者は、自分のキーを使う任意の追加機能です。',
            },
          ],
          items: [
            '開発者:Sultan Haider。App Storeには「© 2026 Neuro9」と表示されています。初回リリースは2025年9月20日で、プロジェクトの最新の更新はバージョン1.11.1(2026年12月20日)です。2026年12月22日に読み取ったApp Storeのバージョン履歴によります。',
            '実績:2026年12月22日時点で、米国App Storeは173件の評価で星4.4、Google Playは50件のレビューで3.7、ダウンロード数は「1K+」と表示されていました。',
            '対応プラットフォーム:App StoreによればiOS・iPadOS 16.0以降、macOS 14.0以降、watchOS 10.0以降、lmmini.comによればAndroid 7.0以降。WindowsとLinuxは補助リレー経由のみです。',
            'ソースコード:コアはGitHubでMITライセンス。開発者によれば、Pro機能と公式ストア版には非公開のコンポーネントが含まれます。',
          ],
          callouts: [
            {
              type: 'note',
              text:
                '本レビューは、7つのストアのApp Store掲載情報、Google Playの掲載情報、開発者のウェブサイトlmmini.com(オープンソースのページ、プライバシーポリシー、利用規約、ドキュメント)、GitHubのREADME、neuro9.netの古いプライバシーポリシーに基づきます。いずれも2026年12月22日に読み取りました。実機での利用、通信の検査、ベンチマークは行っておらず、開発者へのコメント依頼もしていません。',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'LM Miniとは?',
          content: [
            '**LM Miniは、AppleデバイスとAndroidでローカルおよびリモートの言語モデルを使うためのチャットクライアントです。** 日本のApp Storeでは「LM Mini: プライベートなオフラインAI」というタイトルで、サブタイトルは「OllamaとLM StudioでAIチャット」です。米国App Storeでは「LM Mini for Ollama & LM Studio」で、サブタイトルは「Private Offline AI Chat」です。いずれも開発者自身の表現です。',
            '開発者はSultan Haiderと表示されています。掲載情報にLM Studio、Ollama、Jan AI、oMLXとの提携関係の記載はなく、lmmini.comの利用規約とプライバシーポリシーにも会社の所在国は書かれていません。',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'チャットが動く場所',
          content: [
            '**LM Miniはハイブリッドで、純粋なローカルではありません。掲載情報は3つのモードを挙げており、チャットがどこで動くかは選んだモードで決まります。**',
          ],
          items: [
            '**スマートフォン上。** モデルをダウンロードして、インターネットなしでチャットします。掲載情報によれば、スマートフォンのモデルはホスト型より小さく、速度は端末次第です。Apple Intelligenceチャットは端末に内蔵されたモデルを使います。lmmini.comによれば、大きなモデルとMLXモデルにはProが必要です。',
            '**自分のコンピューター上。** アプリはWi-FiまたはUSBでLM Studio、Ollama、Jan AI、oMLXに接続し、lmmini.comはUnslothも挙げています。モデルはスマートフォンではなく、そのコンピューター上で動きます。',
            '**LM Mini ConnectまたはHome経由のリモート。** 掲載情報によれば、リモートアクセスは「ご自身で管理する鍵で暗号化」されます。lmmini.comのポリシーは、リレーが暗号化されたパケットを中継し、チャットを保存しないと述べています。lmmini.comはリモートアクセスをProとしています。',
            '**クラウド(追加した場合)。** lmmini.comによれば、OpenRouter、Mistral、DeepSeek、Geminiなどのクラウド事業者は、自分のキーで利用できます(Pro)。SearXNGによるウェブ検索は検索サーバーにクエリを送り、iCloud同期と暗号化バックアップは任意です。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '入手方法',
          columns: [
            'プラットフォーム',
            '入手先',
          ],
          rows: [
            {
              'プラットフォーム': 'iPhone・iPad',
              '入手先':
                '[App Store](https://apps.apple.com/jp/app/lm-mini/id6751125309)(無料ダウンロード、iOSまたはiPadOS 16.0以降)',
            },
            {
              'プラットフォーム': 'Apple Watch',
              '入手先': '同じApp Storeの掲載(watchOS 10.0以降)',
            },
            {
              'プラットフォーム': 'Android',
              '入手先':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ja)(lmmini.comによればAndroid 7.0以降)',
            },
            {
              'プラットフォーム': 'Mac',
              '入手先':
                '[LM Mini Home](https://lmmini.com/download.html)、または同じApp Storeの掲載(macOS 14.0以降)',
            },
            {
              'プラットフォーム': 'WindowsとLinux',
              '入手先': 'リモート接続専用のConnect補助アプリ(lmmini.comによる)',
            },
            {
              'プラットフォーム': 'ソースコード',
              '入手先': '[GitHub](https://github.com/slim-elephant/lm-mini)(MITライセンス、コアのみ)',
            },
            {
              'プラットフォーム': 'ウェブサイト',
              '入手先': '[lmmini.com](https://lmmini.com/)(App Storeの掲載からはリンクなし)',
            },
            {
              'プラットフォーム': 'プライバシー(サイト)',
              '入手先': '[lmmini.comのポリシー](https://lmmini.com/privacy.html)(2026年10月6日付)',
            },
            {
              'プラットフォーム': 'プライバシー(App Store)',
              '入手先':
                '[neuro9.netのポリシー](https://neuro9.net/LMMini/privacy.html)(2025年8月16日付)',
            },
          ],
          note:
            '対象バージョン:1.11.1(2026年12月20日公開)。これは見つかった最新のプロジェクト更新のため、メンテナンス停止の警告は表示していません。接続モードには、コンピューター上で動くLM Studio、Ollama、Jan AI、oMLXが必要です。リリースノートによれば、1.11.1ではデンマーク語とエスペラント語、IPアドレスの直接入力、端末内モデルの実行情報が追加されました。1.11.0(2026年12月13日)では、モデルが浮動ウィンドウでウェブを閲覧してスプレッドシートやPDFを返すTaskモードと、端末内の画像対応モデル向けの写真入力が追加されました。lmmini.comによれば、Mac用のConnectアプリは非推奨で、2026年12月31日まで動作します。',
        },
        pricing: {
          id: 'pricing',
          title: '料金',
          content: [
            '**ダウンロードは無料で、Proプランはアプリ内課金として提供されています。[日本のApp Store](https://apps.apple.com/jp/app/lm-mini/id6751125309)は2026年12月22日に、月額¥800、年額¥5,000、買い切り(永続利用)¥20,000と表示していました。**',
            '価格はストアごとに異なり、変更されることがあります。lmmini.comの利用規約(2026年10月6日)によれば、永続利用は開発者が商業的にアプリを提供し保守する期間にわたるもの(趣旨)で、ホスト型の機能は妥当な予告のうえで変更または終了されることがあります。Proの対象機能は次のセクションにまとめています。',
          ],
        },
        openCore: {
          id: 'open-core',
          title: '無料コアとPro機能',
          content: [
            '**開発者は無料のコアを[GitHub](https://github.com/slim-elephant/lm-mini)でMITライセンスの下に公開しており、Pro機能と公式ストア版には非公開のコンポーネントが含まれます。** READMEはこのリポジトリを「exported snapshot」と呼び、Pro部分はスタブに置き換えられていると説明しています。lmmini.comの利用規約によれば、LM Miniの名称とロゴは独自のものです。',
          ],
          columns: [
            '分野',
            '無料(MITコア)',
            'Proのみ',
          ],
          rows: [
            {
              '分野': 'サーバー',
              '無料(MITコア)': 'LM Studio、Ollama、oMLX、Jan、Unsloth',
              'Proのみ': 'リレー経由のリモートアクセス',
            },
            {
              '分野': '端末内モデル',
              '無料(MITコア)': 'スターターモデル、GGUF 1つの取り込み',
              'Proのみ': '全カタログ、MLX、Hugging Face',
            },
            {
              '分野': 'チャット',
              '無料(MITコア)': 'ペルソナ、フォルダ、添付、画像認識',
              'Proのみ': 'グループチャット、メモリ、分岐',
            },
            {
              '分野': '音声',
              '無料(MITコア)': '音声入力、システム音声、Kokoro',
              'Proのみ': 'ElevenLabsとGrokの音声',
            },
            {
              '分野': '検索とツール',
              '無料(MITコア)': 'SearXNG、MCP',
              'Proのみ': 'Pro Search、URL読み取り、Code Sandbox',
            },
            {
              '分野': 'クラウド事業者',
              '無料(MITコア)': '無料の一覧には含まれない',
              'Proのみ': '自分のキー:OpenRouter、Mistral、Gemini',
            },
            {
              '分野': 'データ',
              '無料(MITコア)': 'チャットのPDF・TXT書き出し',
              'Proのみ': 'アプリロック、クラウドバックアップ、Markdown書き出し',
            },
          ],
          note:
            '[lmmini.comのオープンソースのページ](https://lmmini.com/open-source.html)(2026年12月22日に読み取り)を要約しました。米国App Storeの説明文はグループチャット、メモリ、バックグラウンド生成をProと明記せずに挙げていますが、日本のApp StoreとGoogle Playはリモートアクセスを「リモート(Pro)」としています。購入前にアプリ内の課金画面で確認してください。',
        },
        features: {
          id: 'key-features',
          title: '開発者が挙げている機能',
          content: [
            '**以下はすべてApp Storeの説明文、lmmini.comのページ、リリースノートに基づくもので、検証はしていません。**',
          ],
          items: [
            '**チャット。** フォルダ付きの会話履歴とコンテキスト使用量の表示、ペルソナ、最大5つのモデルによるグループチャット、メモリ、端末内のチャット横断セマンティック検索、バックグラウンド生成。バージョン1.10.14からはキャラクターがチャット内で反応し、SillyTavernのカードを取り込めます。1.10.4以降、セットアップではWi-Fi上で見つかったサーバーが表示され、チャットは吹き出しまたは全幅のスタイルを選べます。',
            '**モデルとサーバー。** 端末内モデルのダウンロードと実行、カスタムヘッダー付きの独自サーバーへの接続、スマートフォンからのLM Studioのモデル管理とダウンロード、LM Studioからのチャット取り込み。バージョン1.10.7でMacへの直接Wi-Fi接続、1.10.10で自前のGGUFまたはMLXモデル1つの取り込み(どのプランでも)が加わりました。1.10.3以降、APIキー、トークン、サーバーヘッダーはKeychainまたはKeystoreに保存されます。',
            '**音声と画像。** Kokoroによる音声チャット、1.10.3以降のドイツ語とロシア語のPiper音声、ComfyUIおよびAutomatic1111による画像生成。',
            '**ツールと検索。** SearXNGによるウェブ検索とMCPのツール呼び出し。バージョン1.10.3以降はLM StudioのMCPツールをSiriとショートカットからも使え、1.11.0以降はTaskモードがタスクのためにウェブを閲覧します。',
            '**デバイス。** バージョン1.10.0からApple Watchアプリ、バージョン1.10.4から対応するiOS 26・macOS 26端末でApple Intelligenceチャット、そしてAndroidアプリ。',
          ],
          note: '何が動作するかの最終的な基準は、インストールしたバージョンです。',
        },
        privacy: {
          id: 'privacy',
          title: 'プライバシーポリシーとデータの流れ',
          content: [
            '**LM Miniには日付の異なる2つのプライバシーポリシーがあり、App Storeのプライバシーラベルは、開発者の申告として「データ収集なし」です。**',
            'App Storeからリンクされているポリシー(neuro9.net、2025年8月16日付)は、アプリが個人データを外部サーバーや第三者に収集・保存・送信せず、すべての処理は端末とローカルのLM Studioサーバーの間で行われ、第三者の分析や広告サービスはないと述べています。端末内モデル、Ollama、リモートアクセス、クラウド事業者が登場する前のものです。',
            'lmmini.comのポリシー(2026年10月6日付)は、チャットは既定でローカルにとどまり、通常のチャットは設定したバックエンドに送られてLM Miniのサーバーには送られないと述べています。リレーは暗号化されたパケットを中継してチャットを保存せず、iCloud同期と自分のパスフレーズによる暗号化バックアップは任意だとしています。さらに、ストア版のアプリはGoogle Firebaseに接続することがあり、ポリシーが匿名とするアカウントID、アプリの起動、プラットフォーム、課金画面の表示、初回購入などのFirebase Analyticsイベントを扱うが「チャットの本文やプロンプトは含まない」(趣旨)とし、ソースからビルドしたものにはFirebaseの設定が含まれないとしています。',
            'Google Playの「データ セーフティ」は、開発者の申告として、データの収集も第三者との共有もないとしています。',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'コアのソースコードは公開されていますが、開発者によれば、Pro機能と公式ストア版には非公開のコンポーネントが含まれ、PromptQuorumは通信を検査していません。lmmini.comのポリシーはFirebase Analyticsを挙げる一方、App Storeのラベルは「データ収集なし」としており、本レビューはその両立について判断できません。クラウド事業者、リモートアクセス、バックアップを使う場合は、どのデータが端末の外に出るかをアプリ内で確認してください。',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '向いている人',
          items: [
            '**すでにLM Studio、Ollama、Jan AI、oMLXを運用しているiPhone、iPad、Androidユーザー。** 一つのアプリで自宅のサーバーと、外出時のスマートフォン上のモデルをまとめて扱えます。',
            '**サーバーなしで端末内モデルを試したい人。** スターターモデルをダウンロードするか、対応端末でApple Intelligenceを使えます。',
            '**ComfyUI、Automatic1111、MCPツールを使っている人**で、スマートフォンのチャットクライアントから使いたい方。',
            '**コードを読みたい人。** 無料のコアはGitHubでMITライセンスです。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'PromptQuorumが確認できなかった点',
          items: [
            '**実際の動作。** 本レビューでは、応答時間の計測、オフライン利用のテスト、バッテリーやストレージの測定は行っていません。',
            '**どのビルドがどの機能を制限しているか。** ストア版のアプリがどのPro機能を制限しているかは確認していません。無料のスターターモデルの数も情報源で異なり、GitHubのREADMEは6つ、lmmini.comのドキュメント、ダウンロード、オープンソースの各ページは4つ、Getting startedのページは6つとしています。',
            '**リモート用リレーと分析。** lmmini.comのポリシーは、暗号化されたリレーと、チャット本文を含まないFirebase Analyticsを説明しています。PromptQuorumは経路も暗号化も検証しておらず、App Storeのラベルは「データ収集なし」です。',
            '**セットアップの手間と課金への不満。** App Storeのレビューには問題の報告があります。iOSがローカルネットワークへのアクセスを一度も求めなかった(2026年3月9日)、デスクトップの補助アプリが必要だとの指摘に開発者は事実ではないと回答(2026年7月15日)、購読の案内が多すぎるとの指摘に開発者はLM Studioとのチャットは無料だと回答(2026年8月10日)。Google Playのレビューには、ローカルモデルが有料の壁の向こうにあるという指摘(開発者は反論、2026年10月6日)と、Proが高すぎるという指摘(2026年11月4日)があります。',
            '**Mac版。** App Storeの掲載はiPhone、iPad、Macをまとめて対象とする一方、lmmini.comはLM Mini HomeをMacの主なダウンロードとしています。両者の比較はしていません。',
            '**対応言語。** App Storeでは英語のみ、READMEは英語、ドイツ語、スペイン語、フランス語、ロシア語、中国語を挙げ、バージョン1.11.1でデンマーク語とエスペラント語が加わりました。',
            '**永続利用。** 利用規約は、開発者が商業的にアプリを提供し保守する期間に結び付けています。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '競合と代替アプリ',
          columns: [
            'アプリ',
            'プラットフォーム',
            '価格 / ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
              'プラットフォーム': 'iOS、macOS',
              '価格 / ライセンス': '無料 / ソース非公開',
              '主な違い': 'LM Studio公式のモバイルアプリ。LM Link(プレビュー)でMacに接続',
            },
            {
              'アプリ': '[Chapper](/ja/power-local-llm/chapper-review)',
              'プラットフォーム': 'iOS',
              '価格 / ライセンス': 'フリーミアム / ソース非公開',
              '主な違い': 'LM Studio、Ollama、OpenAI互換サーバー向けクライアント',
            },
            {
              'アプリ': '[Enchanted](/ja/power-local-llm/enchanted-review)',
              'プラットフォーム': 'iOS、macOS',
              '価格 / ライセンス': '無料 / Apache 2.0',
              '主な違い': '独自モデルを持たないOllama専用クライアント',
            },
            {
              'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
              'プラットフォーム': 'iOS、Android',
              '価格 / ライセンス': '無料 / MIT',
              '主な違い': '独自のモデルライブラリを持つオープンソースの端末内チャット',
            },
            {
              'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
              'プラットフォーム': 'iOS、Android',
              '価格 / ライセンス': '無料 / MIT',
              '主な違い': '端末内の文書Q&Aを備えたオープンソースのオフラインチャット',
            },
            {
              'アプリ': '[AnythingLLM Mobile](/ja/power-local-llm/anythingllm-mobile-review)',
              'プラットフォーム': 'iOS、Android',
              '価格 / ライセンス': '無料 / MIT',
              '主な違い': 'ローカルのAnythingLLMワークスペースへのリモートアクセス',
            },
          ],
          note:
            '各行は、各アプリの掲載ページを読み取ったリンク先のPromptQuorumのレビューを要約したものです。競合アプリの情報は頻繁に変わるため、価格、ライセンス、対応プラットフォームは各アプリの掲載ページで確認してください。LM Linkはプレビューで、LM Studioアカウントが必要です([LM Studioのブログ](https://lmstudio.ai/blog/locally-lm-link)、2026年12月22日に読み取り)。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'LM MiniはAndroidで動きますか?',
              a:
                'はい。開発者はGoogle PlayでAndroid 7.0以降向けのAndroidアプリを提供しています。2026年12月22日時点で、掲載には50件のレビューで星3.7、ダウンロード「1K+」、2026年12月18日付の更新が表示されていました。',
            },
            {
              q: 'LM Miniはオープンソースですか?',
              a:
                '開発者によれば一部です。無料のコアはGitHubでMITライセンスです。lmmini.comのページは、Pro機能、LM Miniの名称とロゴ、公式ストア版のホスト型サービスは独自のものだと述べています。',
            },
            {
              q: 'LM MiniをLM Studioに接続するには?',
              a:
                'lmmini.comのドキュメントによれば、LM Studioで「Developer」を開いてサーバーを起動し、「Serve on Local Network」をオンにして、LM Miniにhttp://<コンピューターのIPアドレス>:1234を入力します。スマートフォンとコンピューターは同じWi-Fiに接続する必要があり、ゲストネットワークでは接続が遮断されることがあります。スマートフォンでは「localhost」は使えません。Ollamaのポートは11434です。',
            },
            {
              q: 'LM MiniはLocally AIやLM Linkとどう違いますか?',
              a:
                'Locally AIはLM Studio自身のモバイルアプリで、2026年6月4日に発表されたLM Linkは、エンドツーエンド暗号化でコンピューターと接続します。LM Studioはこれをプレビューとし、LM Studioアカウントが必要だとしています。掲載情報によれば、LM MiniはOllama、Jan AI、oMLXにも接続でき、Proプランを販売しています。[Locally AIのレビュー](/ja/power-local-llm/locally-ai-review)もご覧ください。',
            },
            {
              q: 'LM MiniのApple Intelligenceチャットとは何ですか?',
              a:
                'バージョン1.10.4で追加された機能で、対応するiOS 26・macOS 26端末で、ダウンロードなしに端末内蔵のモデルとチャットします。ダウンロードしたモデルや自分のサーバーとは別の機能です。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '結論',
          content:
            'LM Miniは、iPhone、iPad、Android、Mac向けの機能豊富なチャットクライアントで、「ローカル」を幅のあるものとして扱います。スマートフォン上のモデル、自分のコンピューター上のモデル、そこへのリモート経路、任意のクラウドAPIです。App Storeのバージョン履歴には、直近25回のリリース(2026年9月8日から12月20日)が載っています。情報源によれば、公開されたMITコアと、FreeとProの区分が文書化されている点は評価できます。限界は、Pro機能とストア版に含まれる非公開のコンポーネント、2025年8月付のApp Storeのプライバシーポリシー、「データ収集なし」のラベルと並ぶFirebase Analyticsの記載、そしてセットアップや課金に関する不満のレビューです。すでにLM Studio、Ollama、Jan AIを使っている方に向いています。完全なオープンソースの端末内アプリを求める方は[Private Mind](/ja/power-local-llm/private-mind-review)か[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)を、LM Studio公式のモバイルアプリを求める方は[Locally AIのレビュー](/ja/power-local-llm/locally-ai-review)をご覧ください。',
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[App StoreのLM Mini](https://apps.apple.com/us/app/lm-mini/id6751125309) — 説明文、バージョン履歴、アプリ内課金、プライバシーラベル、評価とレビュー(2026年12月22日に読み取り)。価格と掲載文のため、ドイツ、フランス、スペイン、日本、韓国、ブラジルのストアも読み取りました。',
            '[AppleのLM Miniのルックアップデータ](https://itunes.apple.com/lookup?id=6751125309&country=us) — バージョン、リリース日、対応デバイス、ファイルサイズ(2026年12月22日に読み取り)。',
            '[Google PlayのLM Mini](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ja) — 掲載情報、「データ セーフティ」、レビュー(2026年12月22日に読み取り)。',
            '[lmmini.comのオープンソースのページ](https://lmmini.com/open-source.html) — 無料コアとPro機能、ライセンスの範囲(2026年12月22日に読み取り)。',
            '[lmmini.comのプライバシーポリシー](https://lmmini.com/privacy.html)(2026年10月6日付)と[利用規約](https://lmmini.com/terms.html) — データの流れ、Firebase、リレー、永続利用の文言(2026年12月22日に読み取り)。',
            '[lmmini.comのダウンロードページ](https://lmmini.com/download.html)と[はじめにのドキュメント](https://lmmini.com/docs/getting-started.html) — 対応プラットフォーム、MacとWindowsのダウンロード、LM Studioへの接続手順(2026年12月22日に読み取り)。',
            '[GitHubのLM Mini](https://github.com/slim-elephant/lm-mini) — README、ライセンス、リリース(2026年12月22日に読み取り)。',
            '[neuro9.netのLM Miniプライバシーポリシー](https://neuro9.net/LMMini/privacy.html) — App Storeからリンクされているポリシー。2025年8月16日付。',
            '[iPhoneとiPadのLM Link(LM Studioブログ)](https://lmstudio.ai/blog/locally-lm-link) — Locally AIとLM Link(2026年12月22日に読み取り)。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — LM Studio公式のモバイルアプリ。LM Linkでコンピューターに接続。',
            '[Chapperレビュー](/ja/power-local-llm/chapper-review) — LM StudioとOllamaのサーバー向けのフリーミアムなiPhone・iPadクライアント。',
            '[Enchantedレビュー](/ja/power-local-llm/enchanted-review) — iPhoneとMac向けの無料のApache 2.0ライセンスのOllamaクライアント。',
            '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの無料のオープンソース端末内チャットクライアント。',
            '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けの無料のMITライセンスのオフラインチャットアプリ。',
            '[AnythingLLM Mobileレビュー](/ja/power-local-llm/anythingllm-mobile-review) — ローカルのAnythingLLMワークスペース用のモバイルクライアント。',
            '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — LM Miniが接続するデスクトップアプリ。',
            '[Ollamaレビュー](/ja/power-local-llm/ollama-review) — LM Miniが利用できるローカルモデルサーバー。',
            '[2026年版 iPhone向けローカルLLMアプリおすすめ](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い一覧。',
            '[Phantasmレビュー](/ja/power-local-llm/phantasm-review) — 自分のOllama、vLLM、llama.cppサーバー向けの無料のiPhoneチャットクライアント。開発者によればアカウント不要。',
          ],
        },
      },
    },
  pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-pt.webp',
      title:
        'Análise do LM Mini: app de chat para iPhone com IA no aparelho e no seu servidor',
      seoTitle: 'Análise do LM Mini: IA no aparelho e em servidor próprio',
      intro:
        'O LM Mini é um app de chat gratuito para iPhone, iPad, Android e Mac do desenvolvedor Sultan Haider. Segundo a página na App Store, ele pode executar modelos no aparelho, conectar-se ao LM Studio, Ollama, Jan AI ou oMLX no seu próprio computador ou acessar esse computador remotamente. O desenvolvedor publica o núcleo sob a licença MIT e mantém os recursos Pro fechados. A versão 1.11.1 foi lançada em 20 de dezembro de 2026. Esta análise reflete as páginas das lojas, o site e o repositório do GitHub do desenvolvedor e as duas políticas de privacidade, lidos em 22 de dezembro de 2026.',
      metaDescription:
        'Análise do LM Mini: app de chat para iPhone, iPad, Android e Mac com modelos no aparelho e LM Studio ou Ollama. Núcleo MIT, plano Pro e privacidade.',
      twitterDescription:
        'Análise do LM Mini: um app de chat que combina modelos no aparelho, seu próprio servidor LM Studio ou Ollama e APIs de nuvem opcionais. Núcleo sob licença MIT segundo o desenvolvedor, recursos Pro fechados. Onde seus chats rodam e o que não foi verificado.',
      audience:
        'Usuários de iPhone, iPad e Android que querem saber se o LM Mini é realmente local, quais modos mantêm os chats no próprio hardware, o que é código aberto e o que exige Pro, e o que as fontes confirmam ou não.',
      readTime: '8 min de leitura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'análise do LM Mini',
      targetKeywords: [
        'análise lm mini',
        'lm mini iphone',
        'lm mini android',
        'lm mini código aberto',
        'lm mini pro',
        'app lm studio para iphone',
        'cliente ollama para iphone',
        'chat de ia no aparelho ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**O LM Mini é um app de chat para iPhone, iPad, Android e Mac que executa modelos no aparelho ou se conecta ao LM Studio, Ollama ou Jan AI no seu próprio computador.** **O desenvolvedor chama o núcleo de código aberto (MIT); os recursos Pro continuam fechados.**',
      quickAnswerTop: {
        pt: {
          question: 'O LM Mini mantém meus chats nos meus próprios dispositivos?',
          answer:
            'Segundo a página e a política do desenvolvedor, os chats comuns ficam no aparelho ou vão para o computador que você configura. São exceções os provedores de nuvem que você adiciona, o relay remoto e a análise do Firebase; o PromptQuorum não testou nada disso.',
          bullets: [
            'Grátis na [App Store](https://apps.apple.com/br/app/lm-mini/id6751125309) e no [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=pt_BR); um plano Pro é vendido como compra dentro do app.',
            'Versão mais recente 1.11.1, lançada em 20 de dezembro de 2026 (histórico de versões da App Store, lido em 22 de dezembro de 2026).',
            'O núcleo está no [GitHub](https://github.com/slim-elephant/lm-mini) sob a licença MIT; os recursos Pro e as versões oficiais das lojas contêm componentes fechados, segundo o desenvolvedor.',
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
          label: 'O que é o LM Mini?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'Onde seus chats rodam',
          anchor: 'where-it-runs',
        },
        {
          label: 'Como obter',
          anchor: 'get-it',
        },
        {
          label: 'Preços',
          anchor: 'pricing',
        },
        {
          label: 'Núcleo gratuito e recursos Pro',
          anchor: 'open-core',
        },
        {
          label: 'Recursos indicados pelo desenvolvedor',
          anchor: 'key-features',
        },
        {
          label: 'Políticas de privacidade e fluxo de dados',
          anchor: 'privacy',
        },
        {
          label: 'Para quem é indicado',
          anchor: 'who-should-use',
        },
        {
          label: 'O que o PromptQuorum não conseguiu verificar',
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
              text:
                'O LM Mini é um app de chat para iPhone, iPad, Android e Mac que pode executar modelos no aparelho, conectar-se a um servidor de modelos no seu próprio computador ou acessar esse computador remotamente; o desenvolvedor publica o núcleo gratuito como código aberto sob a licença MIT.',
            },
            {
              type: 'plain-terms',
              text:
                'Você instala o app pela App Store ou pelo Google Play e escolhe um modo: baixar um modelo no celular, apontar o app para o LM Studio, Ollama, Jan AI ou oMLX na sua rede ou usar o serviço remoto do desenvolvedor (Pro). Provedores de nuvem como o OpenRouter são extras opcionais com a sua própria chave.',
            },
          ],
          items: [
            'Desenvolvedor: Sultan Haider; a App Store mostra “© 2026 Neuro9”. A primeira versão saiu em 20 de setembro de 2025 e a última atualização do projeto foi a versão 1.11.1, de 20 de dezembro de 2026, segundo o histórico de versões da App Store lido em 22 de dezembro de 2026.',
            'Alcance: em 22 de dezembro de 2026, a App Store dos EUA mostrava 4,4 estrelas em 173 avaliações e o Google Play, 3,7 em 50 avaliações, com “1K+” downloads.',
            'Plataformas: iOS e iPadOS 16.0 ou posterior, macOS 14.0 ou posterior e watchOS 10.0 ou posterior segundo a App Store, e Android 7.0 ou posterior segundo o lmmini.com; Windows e Linux apenas por um relay complementar.',
            'Código: o núcleo está no GitHub sob a licença MIT; segundo o desenvolvedor, os recursos Pro e as versões oficiais das lojas contêm componentes fechados.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'Esta análise se baseia nas páginas da App Store de sete lojas, na página do Google Play, no site lmmini.com do desenvolvedor (página de código aberto, política de privacidade, termos, documentação), no README do GitHub e na política de privacidade mais antiga do neuro9.net, tudo lido em 22 de dezembro de 2026. Não incluiu uso prático, inspeção de rede nem benchmarks, e o desenvolvedor não foi consultado para comentar.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'O que é o LM Mini?',
          content: [
            '**O LM Mini é um cliente de chat para modelos de linguagem locais e remotos em dispositivos Apple e Android.** Na App Store do Brasil, a página se chama “LM Mini: IA Privada Offline”, com o subtítulo “Chat com Ollama e LM Studio”; na App Store dos EUA, “LM Mini for Ollama & LM Studio”, com o subtítulo “Private Offline AI Chat”. Essas são as palavras do próprio desenvolvedor.',
            'O desenvolvedor indicado é Sultan Haider. A página não menciona vínculo com LM Studio, Ollama, Jan AI ou oMLX, e os termos e a política de privacidade do lmmini.com não citam nenhum país da empresa.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'Onde seus chats rodam',
          content: [
            '**O LM Mini é híbrido, não puramente local: a página descreve três modos, e o lugar onde um chat roda depende do modo escolhido.**',
          ],
          items: [
            '**No celular.** Você baixa um modelo e conversa sem internet. A página diz que os modelos do celular são menores que os hospedados e que a velocidade depende do aparelho. O chat com Apple Intelligence usa o modelo embutido no aparelho. Segundo o lmmini.com, modelos maiores e modelos MLX exigem Pro.',
            '**No seu próprio computador.** O app se conecta por Wi-Fi ou USB ao LM Studio, Ollama, Jan AI ou oMLX, e o lmmini.com acrescenta o Unsloth. O modelo roda então nesse computador, não no celular.',
            '**Remotamente, pelo LM Mini Connect ou pelo Home.** Segundo a página, o acesso remoto é “criptografado com a sua chave”. A política do lmmini.com diz que o relay encaminha pacotes criptografados e não armazena chats; o lmmini.com apresenta o acesso remoto como Pro.',
            '**Na nuvem, se você adicionar.** Segundo o lmmini.com, provedores de nuvem como OpenRouter, Mistral, DeepSeek e Gemini funcionam com a sua própria chave (Pro). A busca na web com o SearXNG envia consultas a um servidor de busca, e a sincronização com o iCloud e um backup criptografado são opcionais.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Como obter',
          columns: [
            'Plataforma',
            'Onde obter',
          ],
          rows: [
            {
              Plataforma: 'iPhone e iPad',
              'Onde obter':
                '[App Store](https://apps.apple.com/br/app/lm-mini/id6751125309) (gratuito, iOS ou iPadOS 16.0 ou posterior)',
            },
            {
              Plataforma: 'Apple Watch',
              'Onde obter': 'Mesma página da App Store (watchOS 10.0 ou posterior)',
            },
            {
              Plataforma: 'Android',
              'Onde obter':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=pt_BR) (Android 7.0 ou posterior, segundo o lmmini.com)',
            },
            {
              Plataforma: 'Mac',
              'Onde obter':
                '[LM Mini Home](https://lmmini.com/download.html) ou App Store (macOS 14.0 ou posterior)',
            },
            {
              Plataforma: 'Windows e Linux',
              'Onde obter': 'Connect só para acesso remoto, segundo o lmmini.com',
            },
            {
              Plataforma: 'Código-fonte',
              'Onde obter': '[GitHub](https://github.com/slim-elephant/lm-mini) (licença MIT, só o núcleo)',
            },
            {
              Plataforma: 'Site',
              'Onde obter': '[lmmini.com](https://lmmini.com/), sem link na página da App Store',
            },
            {
              Plataforma: 'Privacidade (site)',
              'Onde obter': '[Política do lmmini.com](https://lmmini.com/privacy.html) (datada de 6 de outubro de 2026)',
            },
            {
              Plataforma: 'Privacidade (App Store)',
              'Onde obter':
                '[Política do neuro9.net](https://neuro9.net/LMMini/privacy.html) (datada de 16 de agosto de 2025)',
            },
          ],
          note:
            'Versão considerada: 1.11.1, lançada em 20 de dezembro de 2026; é a última atualização do projeto encontrada, portanto não se aplica aviso de abandono. O modo conectado exige o LM Studio, Ollama, Jan AI ou oMLX rodando em um computador. Segundo as notas de versão, a 1.11.1 acrescentou dinamarquês e esperanto, endereços IP simples e informações de execução para modelos no aparelho; a 1.11.0 (13 de dezembro de 2026) acrescentou o modo Task, em que o modelo navega na web em uma janela flutuante e devolve uma planilha ou um PDF, e a entrada de fotos para modelos de visão no aparelho. O app Connect para Mac está obsoleto e funciona até 31 de dezembro de 2026, segundo o lmmini.com.',
        },
        pricing: {
          id: 'pricing',
          title: 'Preços',
          content: [
            '**O download é gratuito e o plano Pro é vendido como compras dentro do app: R$ 29,90 por mês, R$ 199,90 por ano ou R$ 799,90 uma única vez para acesso vitalício, como a [App Store do Brasil](https://apps.apple.com/br/app/lm-mini/id6751125309) mostrava em 22 de dezembro de 2026.**',
            'Os preços variam conforme a loja e podem mudar. Segundo os termos do lmmini.com (6 de outubro de 2026), o acesso vitalício vale enquanto o desenvolvedor oferecer e mantiver o app comercialmente (em sentido aproximado), e os recursos hospedados podem ser alterados ou descontinuados com aviso razoável. A próxima seção lista o que o Pro cobre.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: 'Núcleo gratuito e recursos Pro',
          content: [
            '**O desenvolvedor publica o núcleo gratuito sob a licença MIT no [GitHub](https://github.com/slim-elephant/lm-mini); os recursos Pro e as versões oficiais das lojas contêm componentes fechados.** O README chama o repositório de “exported snapshot”, no qual o código Pro é substituído por stubs, e segundo os termos do lmmini.com o nome e o logotipo do LM Mini são proprietários.',
          ],
          columns: [
            'Área',
            'Grátis (núcleo MIT)',
            'Só no Pro',
          ],
          rows: [
            {
              Área: 'Servidores',
              'Grátis (núcleo MIT)': 'LM Studio, Ollama, oMLX, Jan, Unsloth',
              'Só no Pro': 'Acesso remoto pelo relay',
            },
            {
              Área: 'Modelos no aparelho',
              'Grátis (núcleo MIT)': 'Modelos iniciais, um GGUF importado',
              'Só no Pro': 'Catálogo completo, MLX, Hugging Face',
            },
            {
              Área: 'Chat',
              'Grátis (núcleo MIT)': 'Personas, pastas, anexos, visão',
              'Só no Pro': 'Chat em grupo, memória, ramificações',
            },
            {
              Área: 'Voz',
              'Grátis (núcleo MIT)': 'Fala para texto, vozes do sistema, Kokoro',
              'Só no Pro': 'Vozes da ElevenLabs e do Grok',
            },
            {
              Área: 'Busca e ferramentas',
              'Grátis (núcleo MIT)': 'SearXNG, MCP',
              'Só no Pro': 'Pro Search, leitor de URL, Code Sandbox',
            },
            {
              Área: 'Provedores de nuvem',
              'Grátis (núcleo MIT)': 'Fora da lista gratuita',
              'Só no Pro': 'Chave própria: OpenRouter, Mistral, Gemini',
            },
            {
              Área: 'Dados',
              'Grátis (núcleo MIT)': 'Exportar chats em PDF ou TXT',
              'Só no Pro': 'Bloqueio, backup na nuvem, exportar Markdown',
            },
          ],
          note:
            'Resumido da [página de código aberto do lmmini.com](https://lmmini.com/open-source.html), lida em 22 de dezembro de 2026. A descrição da App Store dos EUA ainda lista chat em grupo, memória e geração em segundo plano sem marcá-los como Pro, enquanto a App Store do Brasil e o Google Play marcam o acesso remoto como Pro; confira a tela de assinatura no app antes de comprar.',
        },
        features: {
          id: 'key-features',
          title: 'Recursos indicados pelo desenvolvedor',
          content: [
            '**Tudo o que segue vem da descrição da App Store, das páginas do lmmini.com e das notas de versão; nada disso foi testado.**',
          ],
          items: [
            '**Chat.** Histórico de conversas com pastas e acompanhamento do uso de contexto, personas, chat em grupo com até cinco modelos, memória, busca semântica no aparelho entre os chats e geração em segundo plano. Desde a versão 1.10.14, os personagens reagem no chat e cartões do SillyTavern podem ser importados. Desde a 1.10.4, a configuração mostra os servidores encontrados no Wi-Fi e o chat pode usar o estilo de balões ou de largura total.',
            '**Modelos e servidores.** Baixar e executar modelos no aparelho, conectar servidores próprios com cabeçalhos personalizados, gerenciar e baixar modelos do LM Studio pelo celular e importar chats do LM Studio. A versão 1.10.7 acrescentou uma conexão Wi-Fi direta com o Mac e a 1.10.10, a importação de um modelo GGUF ou MLX próprio em qualquer plano. Desde a 1.10.3, chaves de API, tokens e cabeçalhos de servidor ficam no Keychain ou no Keystore.',
            '**Voz e imagens.** Chat de voz com Kokoro, vozes Piper em alemão e russo desde a 1.10.3 e geração de imagens com ComfyUI e Automatic1111.',
            '**Ferramentas e busca.** Busca na web com SearXNG e chamadas de ferramentas MCP; desde a versão 1.10.3, as ferramentas MCP do LM Studio também ficam disponíveis na Siri e nos Atalhos, e desde a 1.11.0 um modo Task navega na web para uma tarefa.',
            '**Dispositivos.** Um app para Apple Watch desde a versão 1.10.0, chat com Apple Intelligence desde a versão 1.10.4 em dispositivos compatíveis com iOS 26 e macOS 26, e um app para Android.',
          ],
          note: 'A versão instalada é a palavra final sobre o que funciona.',
        },
        privacy: {
          id: 'privacy',
          title: 'Políticas de privacidade e fluxo de dados',
          content: [
            '**O LM Mini tem duas políticas de privacidade com datas diferentes, e o rótulo de privacidade da App Store diz “Dados não coletados”, conforme declarado pelo desenvolvedor.**',
            'A política ligada pela App Store (neuro9.net, datada de 16 de agosto de 2025) diz que o app não coleta, armazena nem transmite dados pessoais a servidores externos ou terceiros, que todo o processamento ocorre entre o seu aparelho e o seu servidor local do LM Studio, e que não há serviços de análise ou publicidade de terceiros. Ela é anterior aos modelos no aparelho, ao Ollama, ao acesso remoto e aos provedores de nuvem.',
            'A política do lmmini.com (datada de 6 de outubro de 2026) diz que os chats ficam locais por padrão e que o chat comum vai para o backend que você configura, não para um servidor do LM Mini. Diz que o relay encaminha pacotes criptografados e não armazena chats, e que a sincronização com o iCloud e um backup criptografado com a sua própria senha são opcionais. Diz ainda que os apps das lojas podem se conectar ao Google Firebase, com um ID de conta que a política chama de anônimo e eventos do Firebase Analytics como aberturas do app, plataforma, visualizações da tela de assinatura e primeira compra, “não o texto dos chats nem os prompts” (em sentido aproximado), e que as versões compiladas a partir do código-fonte vêm sem configuração do Firebase.',
            'A seção “Segurança dos dados” do Google Play diz, conforme declarado pelo desenvolvedor, que nenhum dado é coletado nem compartilhado com terceiros.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'O código-fonte do núcleo é público, mas, segundo o desenvolvedor, os recursos Pro e as versões oficiais das lojas contêm componentes fechados, e o PromptQuorum não inspecionou o tráfego de rede. A política do lmmini.com cita o Firebase Analytics, enquanto o rótulo da App Store diz “Dados não coletados”; esta análise não sabe dizer como as duas coisas se conciliam. Quem usar provedores de nuvem, acesso remoto ou backups deve confirmar no app quais dados saem do aparelho.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem é indicado',
          items: [
            '**Usuários de iPhone, iPad e Android que já usam o LM Studio, Ollama, Jan AI ou oMLX.** Um único app cobre o servidor de casa e, quando você está fora, os modelos do celular.',
            '**Quem quer experimentar modelos no aparelho sem servidor.** Baixe um modelo inicial ou use o Apple Intelligence em dispositivos compatíveis.',
            '**Usuários de ComfyUI, Automatic1111 ou ferramentas MCP** que querem usá-los dentro de um cliente de chat no celular.',
            '**Leitores que querem ler o código.** O núcleo gratuito está no GitHub sob a licença MIT.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que o PromptQuorum não conseguiu verificar',
          items: [
            '**Comportamento no uso real.** Esta análise não mediu tempos de resposta, não testou o uso offline nem mediu bateria e armazenamento.',
            '**Qual versão bloqueia qual recurso.** O PromptQuorum não verificou quais recursos Pro os apps das lojas bloqueiam. As fontes também divergem no número de modelos iniciais gratuitos: o README do GitHub diz seis, as páginas de documentação, download e código aberto do lmmini.com dizem quatro, e a página “Getting started” diz seis.',
            '**Relay remoto e análise.** A política do lmmini.com descreve um relay criptografado e o Firebase Analytics sem texto de chat. O PromptQuorum não testou o roteamento nem a criptografia, e o rótulo da App Store diz “Dados não coletados”.',
            '**Atritos de configuração e queixas sobre a tela de assinatura.** Avaliações na App Store descrevem problemas: o iOS nunca pediu acesso à rede local (9 de março de 2026); é preciso um app de desktop complementar, o que o desenvolvedor chama de falso (15 de julho de 2026); o app está cheio de avisos de assinatura, ao que o desenvolvedor responde que o chat com o LM Studio é gratuito (10 de agosto de 2026). Uma avaliação no Google Play diz que os modelos locais estão atrás de um paywall, o que o desenvolvedor contesta (6 de outubro de 2026); outra diz que o Pro é caro demais (4 de novembro de 2026).',
            '**A versão para Mac.** A página da App Store cobre iPhone, iPad e Mac, enquanto o lmmini.com aponta o LM Mini Home como o principal download para Mac; o PromptQuorum não comparou os dois.',
            '**Idiomas.** A App Store lista só inglês, o README cita inglês, alemão, espanhol, francês, russo e chinês, e a versão 1.11.1 acrescentou dinamarquês e esperanto.',
            '**Acesso vitalício.** Os termos o vinculam ao período em que o desenvolvedor oferece e mantém o app comercialmente.',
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
            'Diferença principal',
          ],
          rows: [
            {
              App: '[Locally AI](/pt/power-local-llm/locally-ai-review)',
              Plataformas: 'iOS, macOS',
              'Preço / licença': 'Grátis / código fechado',
              'Diferença principal': 'App móvel oficial do LM Studio, com LM Link (prévia) até o Mac',
            },
            {
              App: '[Chapper](/pt/power-local-llm/chapper-review)',
              Plataformas: 'iOS',
              'Preço / licença': 'Freemium / código fechado',
              'Diferença principal': 'Cliente para LM Studio, Ollama e servidores compatíveis com OpenAI',
            },
            {
              App: '[Enchanted](/pt/power-local-llm/enchanted-review)',
              Plataformas: 'iOS, macOS',
              'Preço / licença': 'Grátis / Apache 2.0',
              'Diferença principal': 'Cliente só do Ollama, sem modelos próprios',
            },
            {
              App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
              Plataformas: 'iOS, Android',
              'Preço / licença': 'Grátis / MIT',
              'Diferença principal': 'Chat de código aberto no aparelho com biblioteca de modelos própria',
            },
            {
              App: '[Private Mind](/pt/power-local-llm/private-mind-review)',
              Plataformas: 'iOS, Android',
              'Preço / licença': 'Grátis / MIT',
              'Diferença principal': 'Chat offline de código aberto com perguntas sobre documentos no aparelho',
            },
            {
              App: '[AnythingLLM Mobile](/pt/power-local-llm/anythingllm-mobile-review)',
              Plataformas: 'iOS, Android',
              'Preço / licença': 'Grátis / MIT',
              'Diferença principal': 'Acesso remoto ao seu workspace local do AnythingLLM',
            },
          ],
          note:
            'As linhas resumem as análises do PromptQuorum ligadas, que leram a página própria de cada app; os dados dos concorrentes mudam com frequência, então confirme preço, licença e plataformas atuais na página de cada app. O LM Link está em prévia e exige uma conta do LM Studio, segundo o [blog do LM Studio](https://lmstudio.ai/blog/locally-lm-link), lido em 22 de dezembro de 2026.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O LM Mini roda no Android?',
              a:
                'Sim. O desenvolvedor oferece um app Android no Google Play para Android 7.0 ou posterior. Em 22 de dezembro de 2026, a página mostrava 3,7 estrelas em 50 avaliações, “1K+” downloads e uma atualização de 18 de dezembro de 2026.',
            },
            {
              q: 'O LM Mini é de código aberto?',
              a:
                'Em parte, segundo o desenvolvedor. O núcleo gratuito está no GitHub sob a licença MIT. As páginas do lmmini.com dizem que os recursos Pro, o nome e o logotipo do LM Mini e os serviços hospedados das versões oficiais das lojas são proprietários.',
            },
            {
              q: 'Como conecto o LM Mini ao LM Studio?',
              a:
                'Segundo a documentação do lmmini.com, abra “Developer” no LM Studio, inicie o servidor, ative “Serve on Local Network” e digite http://<endereço IP do seu computador>:1234 no LM Mini. Celular e computador precisam estar na mesma rede Wi-Fi; redes de convidados podem bloquear a conexão, e “localhost” não funciona no celular. O Ollama usa a porta 11434.',
            },
            {
              q: 'Como o LM Mini se compara ao Locally AI e ao LM Link?',
              a:
                'O Locally AI é o app móvel do próprio LM Studio, e o LM Link, anunciado em 4 de junho de 2026, o conecta ao seu computador com criptografia de ponta a ponta; o LM Studio o chama de prévia e exige uma conta do LM Studio. Segundo a página, o LM Mini também se conecta ao Ollama, Jan AI e oMLX e vende um plano Pro. Veja a [análise do Locally AI](/pt/power-local-llm/locally-ai-review).',
            },
            {
              q: 'O que é o chat com Apple Intelligence no LM Mini?',
              a:
                'Adicionado na versão 1.10.4, ele conversa sem download com o modelo embutido no aparelho, em dispositivos compatíveis com iOS 26 e macOS 26. É separado dos modelos baixados e do seu próprio servidor.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content:
            'O LM Mini é um cliente de chat rico em recursos para iPhone, iPad, Android e Mac que trata o “local” como um espectro: modelos no celular, modelos no seu próprio computador, um caminho remoto até ele e APIs de nuvem opcionais. O histórico de versões da App Store lista as 25 últimas versões, de 8 de setembro a 20 de dezembro de 2026. A favor dele, segundo as fontes, estão um núcleo MIT público e uma divisão documentada entre Free e Pro. Os limites são componentes fechados nos recursos Pro e nas versões de loja, uma política de privacidade ligada pela App Store que data de agosto de 2025, uma menção ao Firebase Analytics ao lado de um rótulo “Dados não coletados” e avaliações que relatam atritos de configuração e de paywall. Serve a quem já usa o LM Studio, Ollama ou Jan AI; quem quer um app totalmente de código aberto no aparelho deve comparar o [Private Mind](/pt/power-local-llm/private-mind-review) ou o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), e quem quer o app móvel do próprio LM Studio pode ler a [análise do Locally AI](/pt/power-local-llm/locally-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[LM Mini na App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) — descrição, histórico de versões, compras no app, rótulo de privacidade, avaliações e comentários, lidos em 22 de dezembro de 2026; as lojas da Alemanha, França, Espanha, Japão, Coreia e Brasil também foram lidas para preços e textos da página.',
            '[Dados de consulta da Apple sobre o LM Mini](https://itunes.apple.com/lookup?id=6751125309&country=us) — versão, datas de lançamento, dispositivos compatíveis e tamanho do arquivo, lidos em 22 de dezembro de 2026.',
            '[LM Mini no Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=pt_BR) — página, seção “Segurança dos dados” e avaliações, lidas em 22 de dezembro de 2026.',
            '[Página de código aberto do lmmini.com](https://lmmini.com/open-source.html) — núcleo gratuito versus recursos Pro e alcance da licença, lida em 22 de dezembro de 2026.',
            '[Política de privacidade do lmmini.com](https://lmmini.com/privacy.html) (datada de 6 de outubro de 2026) e [termos](https://lmmini.com/terms.html) — fluxo de dados, Firebase, relay e texto sobre o acesso vitalício, lidos em 22 de dezembro de 2026.',
            '[Página de download do lmmini.com](https://lmmini.com/download.html) e [documentação de primeiros passos](https://lmmini.com/docs/getting-started.html) — plataformas, downloads para Mac e Windows e os passos de conexão com o LM Studio, lidos em 22 de dezembro de 2026.',
            '[LM Mini no GitHub](https://github.com/slim-elephant/lm-mini) — README, licença e versões, lidos em 22 de dezembro de 2026.',
            '[Política de privacidade do LM Mini no neuro9.net](https://neuro9.net/LMMini/privacy.html) — a política ligada pela App Store; datada de 16 de agosto de 2025.',
            '[LM Link no iPhone e no iPad (blog do LM Studio)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI e LM Link, lido em 22 de dezembro de 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — o app móvel oficial do LM Studio, com LM Link até o seu computador.',
            '[Análise do Chapper](/pt/power-local-llm/chapper-review) — um cliente freemium para iPhone e iPad para servidores LM Studio e Ollama.',
            '[Análise do Enchanted](/pt/power-local-llm/enchanted-review) — um cliente Ollama gratuito sob a licença Apache 2.0 para iPhone e Mac.',
            '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto no aparelho para iOS e Android.',
            '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline gratuito sob a licença MIT para iPhone e Android.',
            '[Análise do AnythingLLM Mobile](/pt/power-local-llm/anythingllm-mobile-review) — um cliente móvel para um workspace local do AnythingLLM.',
            '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — o app de desktop ao qual o LM Mini se conecta.',
            '[Análise do Ollama](/pt/power-local-llm/ollama-review) — o servidor de modelos local que o LM Mini pode usar.',
            '[Os melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
            '[Análise do Phantasm](/pt/power-local-llm/phantasm-review) — um cliente de chat gratuito para iPhone para o seu próprio servidor Ollama, vLLM ou llama.cpp, sem conta segundo o desenvolvedor.',
          ],
        },
      },
    },
  ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-ar.webp',
      title:
        'مراجعة LM Mini: تطبيق دردشة لـ iPhone بذكاء اصطناعي على الجهاز وعلى خادمك المنزلي',
      seoTitle: 'مراجعة LM Mini: ذكاء اصطناعي على الجهاز وعلى خادمك',
      intro:
        'LM Mini تطبيق دردشة مجاني لأجهزة iPhone وiPad وAndroid وMac من المطوّر Sultan Haider. بحسب صفحته في App Store يمكنه تشغيل النماذج على الجهاز، أو الاتصال بـ LM Studio أو Ollama أو Jan AI أو oMLX على حاسوبك الخاص، أو الوصول إلى ذلك الحاسوب عن بُعد. ينشر المطوّر النواة بترخيص MIT ويُبقي ميزات Pro مغلقة. صدر الإصدار 1.11.1 في 20 ديسمبر 2026. تعكس هذه المراجعة صفحات المتجرين وموقع المطوّر ومستودع GitHub وسياستَي الخصوصية، وقد قُرئت في 22 ديسمبر 2026.',
      metaDescription:
        'مراجعة LM Mini: تطبيق دردشة لأجهزة iPhone وiPad وAndroid وMac بنماذج على الجهاز وربط مع LM Studio وOllama. نواة MIT وفئة Pro وسياسات الخصوصية.',
      twitterDescription:
        'مراجعة LM Mini: تطبيق دردشة يجمع نماذج على الجهاز وخادم LM Studio أو Ollama الخاص بك وواجهات سحابية اختيارية. النواة بترخيص MIT بحسب مطوّره وميزات Pro مغلقة. أين تعمل محادثاتك وما لم يُتحقق منه.',
      audience:
        'مستخدمو iPhone وiPad وAndroid الراغبون في معرفة ما إذا كان LM Mini محلياً فعلاً، وأي أوضاعه تُبقي المحادثات على أجهزتهم، وما المفتوح المصدر وما الذي يتطلب Pro، وما تؤكده المصادر وما لا تؤكده.',
      readTime: '8 دقائق للقراءة',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة LM Mini',
      targetKeywords: [
        'مراجعة lm mini',
        'lm mini iphone',
        'lm mini android',
        'lm mini مفتوح المصدر',
        'lm mini pro',
        'تطبيق lm studio لـ iphone',
        'عميل ollama لـ iphone',
        'دردشة ذكاء اصطناعي على الجهاز ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini تطبيق دردشة لأجهزة iPhone وiPad وAndroid وMac يشغّل النماذج على الجهاز أو يتصل بـ LM Studio أو Ollama أو Jan AI على حاسوبك الخاص.** **يصف مطوّره النواة بأنها مفتوحة المصدر (MIT)، وتبقى ميزات Pro مغلقة.**',
      quickAnswerTop: {
        ar: {
          question: 'هل يُبقي LM Mini محادثاتي على أجهزتي الخاصة؟',
          answer:
            'بحسب الصفحة وسياسة المطوّر، تبقى المحادثات العادية على الجهاز أو تذهب إلى الحاسوب الذي تُعدّه. الاستثناءات هي مزوّدو السحابة الذين تضيفهم والمرحّل البعيد وتحليلات Firebase، ولم تختبر PromptQuorum أياً من ذلك.',
          bullets: [
            'مجاني على [App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) وعلى [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ar)، وتُباع فئة Pro كمشتريات داخل التطبيق.',
            'أحدث إصدار 1.11.1 صدر في 20 ديسمبر 2026 (سجل إصدارات App Store، قُرئ في 22 ديسمبر 2026).',
            'النواة على [GitHub](https://github.com/slim-elephant/lm-mini) بترخيص MIT، أما ميزات Pro ونسخ المتاجر الرسمية فتحتوي بحسب المطوّر على مكوّنات مغلقة.',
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
          label: 'ما هو LM Mini؟',
          anchor: 'what-is-lm-mini',
        },
        {
          label: 'أين تعمل محادثاتك',
          anchor: 'where-it-runs',
        },
        {
          label: 'كيف تحصل عليه',
          anchor: 'get-it',
        },
        {
          label: 'الأسعار',
          anchor: 'pricing',
        },
        {
          label: 'النواة المجانية وميزات Pro',
          anchor: 'open-core',
        },
        {
          label: 'الميزات التي يذكرها المطوّر',
          anchor: 'key-features',
        },
        {
          label: 'سياسات الخصوصية وتدفق البيانات',
          anchor: 'privacy',
        },
        {
          label: 'لمن يناسب',
          anchor: 'who-should-use',
        },
        {
          label: 'ما لم تتمكن PromptQuorum من التحقق منه',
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
              text:
                'LM Mini تطبيق دردشة لأجهزة iPhone وiPad وAndroid وMac يمكنه تشغيل النماذج على الجهاز أو الاتصال بخادم نماذج على حاسوبك الخاص أو الوصول إلى ذلك الحاسوب عن بُعد، وينشر مطوّره النواة المجانية كمصدر مفتوح بترخيص MIT.',
            },
            {
              type: 'plain-terms',
              text:
                'تثبّته من App Store أو Google Play وتختار وضعاً: تنزيل نموذج إلى الهاتف، أو توجيه التطبيق إلى LM Studio أو Ollama أو Jan AI أو oMLX على شبكتك، أو استخدام خدمة الوصول البعيد من المطوّر (Pro). مزوّدو السحابة مثل OpenRouter إضافات اختيارية بمفتاحك الخاص.',
            },
          ],
          items: [
            'المطوّر: Sultan Haider، ويعرض App Store العبارة “© 2026 Neuro9”. صدر أول إصدار في 20 سبتمبر 2025، وكان آخر تحديث للمشروع هو الإصدار 1.11.1 في 20 ديسمبر 2026، بحسب سجل إصدارات App Store الذي قُرئ في 22 ديسمبر 2026.',
            'الانتشار: في 22 ديسمبر 2026 عرض App Store الأمريكي تقييم 4.4 نجمة من 173 تقييماً، وعرض Google Play تقييم 3.7 من 50 مراجعة مع تنزيلات “1K+”.',
            'المنصات: iOS وiPadOS 16.0 أو أحدث وmacOS 14.0 أو أحدث وwatchOS 10.0 أو أحدث بحسب App Store، وAndroid 7.0 أو أحدث بحسب lmmini.com؛ أما Windows وLinux فعبر مرحّل مساعد فقط.',
            'الشيفرة: النواة على GitHub بترخيص MIT؛ وبحسب المطوّر تحتوي ميزات Pro ونسخ المتاجر الرسمية على مكوّنات مغلقة.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'تستند هذه المراجعة إلى صفحات App Store في سبعة متاجر وصفحة Google Play وموقع المطوّر lmmini.com (صفحة المصدر المفتوح وسياسة الخصوصية والشروط والتوثيق) وملف README على GitHub وسياسة الخصوصية الأقدم على neuro9.net، وكلها قُرئت في 22 ديسمبر 2026. لم تشمل استخداماً عملياً أو فحصاً للشبكة أو اختبارات أداء، ولم يُطلب تعليق من المطوّر.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'ما هو LM Mini؟',
          content: [
            '**LM Mini عميل دردشة لنماذج اللغة المحلية والبعيدة على أجهزة Apple وAndroid.** يُدرج App Store الأمريكي التطبيق باسم “LM Mini for Ollama & LM Studio” مع العنوان الفرعي “Private Offline AI Chat”، وهذه صياغة المطوّر نفسه، وتصف الصفحة تطبيقاً واحداً لـ “phone-side models and your desktop local setup”.',
            'المطوّر المذكور هو Sultan Haider. لا تذكر الصفحة أي ارتباط بـ LM Studio أو Ollama أو Jan AI أو oMLX، ولا تذكر شروط lmmini.com وسياسة الخصوصية فيه بلداً للشركة.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: 'أين تعمل محادثاتك',
          content: [
            '**LM Mini هجين وليس محلياً بالكامل: تصف الصفحة ثلاثة أوضاع، ويعتمد مكان تشغيل المحادثة على الوضع الذي تختاره.**',
          ],
          items: [
            '**على الهاتف.** تنزّل نموذجاً وتدردش دون إنترنت. تقول الصفحة إن نماذج الهاتف أصغر من النماذج المستضافة وإن السرعة تعتمد على الجهاز. تستخدم دردشة Apple Intelligence النموذج المدمج في الجهاز. وبحسب lmmini.com تتطلب النماذج الأكبر ونماذج MLX الاشتراك في Pro.',
            '**على حاسوبك الخاص.** يتصل التطبيق عبر Wi-Fi أو USB بـ LM Studio أو Ollama أو Jan AI أو oMLX، ويضيف lmmini.com خادم Unsloth. ويعمل النموذج حينئذٍ على ذلك الحاسوب لا على الهاتف.',
            '**عن بُعد عبر LM Mini Connect أو Home.** تقول الصفحة إن الوصول البعيد “مشفّر بمفتاحك”. وتقول سياسة lmmini.com إن المرحّل يمرّر حزماً مشفّرة ولا يخزّن المحادثات، ويدرج lmmini.com الوصول البعيد ضمن Pro.',
            '**في السحابة، إذا أضفتها.** بحسب lmmini.com يعمل مزوّدو السحابة مثل OpenRouter وMistral وDeepSeek وGemini بمفتاحك الخاص (Pro). ويرسل البحث على الويب عبر SearXNG استعلامات إلى خادم بحث، والمزامنة عبر iCloud والنسخ الاحتياطي المشفّر اختياريان.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'كيف تحصل عليه',
          columns: [
            'المنصة',
            'مكان الحصول عليه',
          ],
          rows: [
            {
              'المنصة': 'iPhone وiPad',
              'مكان الحصول عليه':
                '[App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) (تنزيل مجاني، iOS أو iPadOS 16.0 أو أحدث)',
            },
            {
              'المنصة': 'Apple Watch',
              'مكان الحصول عليه': 'صفحة App Store نفسها (watchOS 10.0 أو أحدث)',
            },
            {
              'المنصة': 'Android',
              'مكان الحصول عليه':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ar) (Android 7.0 أو أحدث بحسب lmmini.com)',
            },
            {
              'المنصة': 'Mac',
              'مكان الحصول عليه':
                '[LM Mini Home](https://lmmini.com/download.html) أو صفحة App Store نفسها (macOS 14.0 أو أحدث)',
            },
            {
              'المنصة': 'Windows وLinux',
              'مكان الحصول عليه': 'برنامج Connect المساعد للوصول البعيد فقط بحسب lmmini.com',
            },
            {
              'المنصة': 'الشيفرة المصدرية',
              'مكان الحصول عليه': '[GitHub](https://github.com/slim-elephant/lm-mini) (ترخيص MIT، النواة فقط)',
            },
            {
              'المنصة': 'الموقع',
              'مكان الحصول عليه': '[lmmini.com](https://lmmini.com/)، ولا تربط به صفحة App Store',
            },
            {
              'المنصة': 'الخصوصية (الموقع)',
              'مكان الحصول عليه': '[سياسة lmmini.com](https://lmmini.com/privacy.html) (بتاريخ 6 أكتوبر 2026)',
            },
            {
              'المنصة': 'الخصوصية (App Store)',
              'مكان الحصول عليه':
                '[سياسة neuro9.net](https://neuro9.net/LMMini/privacy.html) (بتاريخ 16 أغسطس 2025)',
            },
          ],
          note:
            'الإصدار المعتمد: 1.11.1 الصادر في 20 ديسمبر 2026، وهو آخر تحديث للمشروع عُثر عليه، لذا لا ينطبق تحذير الإهمال. يتطلب الوضع المتصل تشغيل LM Studio أو Ollama أو Jan AI أو oMLX على حاسوب. بحسب ملاحظات الإصدار أضاف 1.11.1 اللغتين الدنماركية والإسبرانتو وعناوين IP المجرّدة ومعلومات التشغيل للنماذج على الجهاز؛ وأضاف 1.11.0 (13 ديسمبر 2026) وضع Task الذي يتصفح فيه النموذج الويب في نافذة عائمة ويعيد جدول بيانات أو ملف PDF، وإدخال الصور للنماذج المرئية على الجهاز. وتطبيق Connect لنظام Mac متوقف رسمياً ويعمل حتى 31 ديسمبر 2026 بحسب lmmini.com.',
        },
        pricing: {
          id: 'pricing',
          title: 'الأسعار',
          content: [
            '**التنزيل مجاني وتُباع فئة Pro كمشتريات داخل التطبيق: 4.99 دولاراً شهرياً أو 29.99 دولاراً سنوياً أو 119.99 دولاراً مرة واحدة للوصول مدى الحياة، كما عرضها [App Store الأمريكي](https://apps.apple.com/us/app/lm-mini/id6751125309) في 22 ديسمبر 2026.**',
            'تختلف الأسعار باختلاف المتجر وقد تتغير. وبحسب شروط lmmini.com (6 أكتوبر 2026) يستمر الوصول مدى الحياة ما دام المطوّر يعرض التطبيق ويصونه تجارياً (بمعنى تقريبي)، ويمكن تعديل الميزات المستضافة أو إيقافها بإشعار معقول. ويبيّن القسم التالي ما تشمله Pro.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: 'النواة المجانية وميزات Pro',
          content: [
            '**ينشر المطوّر النواة المجانية بترخيص MIT على [GitHub](https://github.com/slim-elephant/lm-mini)، أما ميزات Pro ونسخ المتاجر الرسمية فتحتوي على مكوّنات مغلقة.** يصف ملف README المستودع بأنه “exported snapshot” استُبدلت فيه شيفرة Pro بأجزاء بديلة، وبحسب شروط lmmini.com فإن اسم LM Mini وشعاره مملوكان ملكية خاصة.',
          ],
          columns: [
            'المجال',
            'مجاني (نواة MIT)',
            'Pro فقط',
          ],
          rows: [
            {
              'المجال': 'الخوادم',
              'مجاني (نواة MIT)': 'LM Studio وOllama وoMLX وJan وUnsloth',
              'Pro فقط': 'الوصول البعيد عبر المرحّل',
            },
            {
              'المجال': 'نماذج على الجهاز',
              'مجاني (نواة MIT)': 'نماذج أولية وملف GGUF واحد مستورد',
              'Pro فقط': 'الكتالوج الكامل وMLX وتنزيلات Hugging Face',
            },
            {
              'المجال': 'الدردشة',
              'مجاني (نواة MIT)': 'شخصيات ومجلدات ومرفقات ورؤية',
              'Pro فقط': 'دردشة جماعية وذاكرة وتفريع',
            },
            {
              'المجال': 'الصوت',
              'مجاني (نواة MIT)': 'تحويل الكلام لنص وأصوات النظام وKokoro',
              'Pro فقط': 'أصوات ElevenLabs وGrok',
            },
            {
              'المجال': 'البحث والأدوات',
              'مجاني (نواة MIT)': 'SearXNG وMCP',
              'Pro فقط': 'Pro Search وقارئ URL وCode Sandbox',
            },
            {
              'المجال': 'مزوّدو السحابة',
              'مجاني (نواة MIT)': 'غير مدرجين في القائمة المجانية',
              'Pro فقط': 'بمفتاحك: OpenRouter وMistral وGemini',
            },
            {
              'المجال': 'البيانات',
              'مجاني (نواة MIT)': 'تصدير المحادثات بصيغة PDF أو TXT',
              'Pro فقط': 'قفل التطبيق ونسخ سحابي وتصدير Markdown',
            },
          ],
          note:
            'ملخّص من [صفحة المصدر المفتوح في lmmini.com](https://lmmini.com/open-source.html) التي قُرئت في 22 ديسمبر 2026. ما زال وصف App Store الأمريكي يذكر الدردشة الجماعية والذاكرة والتوليد في الخلفية دون وسمها بـ Pro، بينما يصف App Store الياباني وGoogle Play الوصول البعيد بأنه Pro؛ فتحقق من شاشة الاشتراك في التطبيق قبل الشراء.',
        },
        features: {
          id: 'key-features',
          title: 'الميزات التي يذكرها المطوّر',
          content: [
            '**كل ما يلي مأخوذ من وصف App Store وصفحات lmmini.com وملاحظات الإصدار، ولم يُختبر منه شيء.**',
          ],
          items: [
            '**الدردشة.** سجل محادثات مع مجلدات وتتبّع لاستخدام السياق وشخصيات ودردشة جماعية مع ما يصل إلى خمسة نماذج وذاكرة وبحث دلالي على الجهاز عبر المحادثات وتوليد في الخلفية. ومنذ الإصدار 1.10.14 تتفاعل الشخصيات في الدردشة ويمكن استيراد بطاقات SillyTavern. ومنذ 1.10.4 يعرض الإعداد الخوادم التي يجدها على شبكة Wi-Fi ويمكن للدردشة استخدام نمط الفقاعات أو العرض الكامل.',
            '**النماذج والخوادم.** تنزيل النماذج وتشغيلها على الجهاز، والاتصال بخوادم مخصصة برؤوس مخصصة، وإدارة نماذج LM Studio وتنزيلها من الهاتف، واستيراد المحادثات من LM Studio. أضاف الإصدار 1.10.7 اتصال Wi-Fi مباشراً بجهاز Mac، وأضاف 1.10.10 استيراد نموذج GGUF أو MLX واحد خاص بك في أي خطة. ومنذ 1.10.3 تُحفظ مفاتيح API والرموز ورؤوس الخادم في Keychain أو Keystore.',
            '**الصوت والصور.** دردشة صوتية عبر Kokoro وأصوات Piper الألمانية والروسية منذ 1.10.3 وتوليد صور عبر ComfyUI وAutomatic1111.',
            '**الأدوات والبحث.** بحث على الويب عبر SearXNG واستدعاء أدوات MCP؛ ومنذ الإصدار 1.10.3 تتوفر أدوات MCP في LM Studio من Siri والاختصارات، ومنذ 1.11.0 يتصفح وضع Task الويب لإنجاز مهمة.',
            '**الأجهزة.** تطبيق Apple Watch منذ الإصدار 1.10.0، ودردشة Apple Intelligence منذ الإصدار 1.10.4 على أجهزة iOS 26 وmacOS 26 المدعومة، وتطبيق Android.',
          ],
          note: 'النسخة المثبّتة هي المرجع النهائي لما يعمل.',
        },
        privacy: {
          id: 'privacy',
          title: 'سياسات الخصوصية وتدفق البيانات',
          content: [
            '**لدى LM Mini سياستا خصوصية بتاريخين مختلفين، وتصف بطاقة الخصوصية في App Store التطبيق بأنه “Data Not Collected” بحسب إقرار المطوّر.**',
            'تقول السياسة المرتبطة من App Store (neuro9.net، بتاريخ 16 أغسطس 2025) إن التطبيق لا يجمع بيانات شخصية ولا يخزّنها ولا ينقلها إلى خوادم خارجية أو أطراف ثالثة، وإن كل المعالجة تجري بين جهازك وخادم LM Studio المحلي، وإنه لا توجد خدمات تحليلات أو إعلانات من أطراف ثالثة. وهي أسبق من النماذج على الجهاز وOllama والوصول البعيد ومزوّدي السحابة.',
            'تقول سياسة lmmini.com (بتاريخ 6 أكتوبر 2026) إن المحادثات تبقى محلية افتراضياً وإن الدردشة العادية تذهب إلى الخادم الذي تُعدّه لا إلى خادم تابع لـ LM Mini. وتقول إن المرحّل يمرّر حزماً مشفّرة ولا يخزّن المحادثات، وإن مزامنة iCloud والنسخة الاحتياطية المشفّرة بعبارة مرور خاصة بك اختياريتان. وتضيف أن تطبيقات المتاجر قد تتصل بـ Google Firebase بمعرّف حساب تصفه السياسة بأنه مجهول وأحداث Firebase Analytics مثل فتح التطبيق والمنصة ومشاهدات شاشة الاشتراك وأول عملية شراء، “وليس نص المحادثات أو الأوامر” (بمعنى تقريبي)، وإن النسخ المبنية من الشيفرة المصدرية تأتي دون إعداد Firebase.',
            'ويقول قسم “أمان البيانات” في Google Play، بحسب إقرار المطوّر، إنه لا تُجمع بيانات ولا تُشارك مع أطراف ثالثة.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                'شيفرة النواة علنية، لكن ميزات Pro ونسخ المتاجر الرسمية تحتوي بحسب المطوّر على مكوّنات مغلقة، ولم تفحص PromptQuorum حركة الشبكة. تذكر سياسة lmmini.com أداة Firebase Analytics بينما تقول بطاقة App Store “Data Not Collected”، ولا تستطيع هذه المراجعة تحديد كيف يجتمع الأمران. على من يستخدم مزوّدي السحابة أو الوصول البعيد أو النسخ الاحتياطية أن يتحقق داخل التطبيق من البيانات التي تغادر الجهاز.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**مستخدمو iPhone وiPad وAndroid الذين يشغّلون LM Studio أو Ollama أو Jan AI أو oMLX بالفعل.** يغطي تطبيق واحد الخادم المنزلي، وعند الابتعاد عنه نماذج الهاتف.',
            '**من يريد تجربة النماذج على الجهاز دون خادم.** نزّل نموذجاً أولياً أو استخدم Apple Intelligence على الأجهزة المدعومة.',
            '**مستخدمو ComfyUI أو Automatic1111 أو أدوات MCP** الذين يريدونها داخل عميل دردشة على الهاتف.',
            '**القرّاء الذين يريدون الاطلاع على الشيفرة.** النواة المجانية على GitHub بترخيص MIT.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم تتمكن PromptQuorum من التحقق منه',
          items: [
            '**السلوك العملي.** لم تقِس هذه المراجعة زمن الإجابة ولم تختبر الاستخدام دون اتصال ولم تقِس البطارية والتخزين.',
            '**أي نسخة تقفل أي ميزة.** لم تتحقق PromptQuorum من ميزات Pro التي تقفلها تطبيقات المتاجر. كما تعطي المصادر أعداداً مختلفة للنماذج الأولية المجانية: يقول README على GitHub ستة، وتقول صفحات التوثيق والتنزيل والمصدر المفتوح في lmmini.com أربعة، وتقول صفحة Getting started ستة.',
            '**المرحّل البعيد والتحليلات.** تصف سياسة lmmini.com مرحّلاً مشفّراً وأداة Firebase Analytics دون نص المحادثات. لم تختبر PromptQuorum المسار ولا التشفير، وتقول بطاقة App Store “Data Not Collected”.',
            '**صعوبات الإعداد وشكاوى جدار الدفع.** تصف مراجعات App Store مشكلات: لم يطلب iOS قط الوصول إلى الشبكة المحلية (9 مارس 2026)؛ وأن تطبيق سطح مكتب مساعداً مطلوب، وهو ما يصفه المطوّر بأنه غير صحيح (15 يوليو 2026)؛ وأن التطبيق مليء بتنبيهات الاشتراك، ويرد المطوّر بأن الدردشة مع LM Studio مجانية (10 أغسطس 2026). وتقول إحدى مراجعات Google Play إن النماذج المحلية خلف جدار دفع، وهو ما ينفيه المطوّر (6 أكتوبر 2026)، وتقول مراجعة أخرى إن Pro مرتفع السعر (4 نوفمبر 2026).',
            '**نسخة Mac.** تغطي صفحة App Store أجهزة iPhone وiPad وMac، بينما يذكر lmmini.com أن LM Mini Home هو التنزيل الرئيسي لـ Mac؛ ولم تقارن PromptQuorum بينهما.',
            '**اللغات.** يذكر App Store الإنجليزية فقط، ويذكر README الإنجليزية والألمانية والإسبانية والفرنسية والروسية والصينية، وأضاف الإصدار 1.11.1 الدنماركية والإسبرانتو.',
            '**الوصول مدى الحياة.** تربطه الشروط بالمدة التي يعرض فيها المطوّر التطبيق ويصونه تجارياً.',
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
              'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
              'المنصات': 'iOS وmacOS',
              'السعر / الترخيص': 'مجاني / مغلق المصدر',
              'الفرق الرئيسي': 'تطبيق LM Studio الرسمي للجوال، مع LM Link (معاينة) إلى Mac',
            },
            {
              'التطبيق': '[Chapper](/ar/power-local-llm/chapper-review)',
              'المنصات': 'iOS',
              'السعر / الترخيص': 'مجاني جزئياً / مغلق المصدر',
              'الفرق الرئيسي': 'عميل لخوادم LM Studio وOllama والخوادم المتوافقة مع OpenAI',
            },
            {
              'التطبيق': '[Enchanted](/ar/power-local-llm/enchanted-review)',
              'المنصات': 'iOS وmacOS',
              'السعر / الترخيص': 'مجاني / Apache 2.0',
              'الفرق الرئيسي': 'عميل Ollama فقط دون نماذج خاصة به',
            },
            {
              'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
              'المنصات': 'iOS وAndroid',
              'السعر / الترخيص': 'مجاني / MIT',
              'الفرق الرئيسي': 'دردشة مفتوحة المصدر على الجهاز بمكتبة نماذج خاصة',
            },
            {
              'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
              'المنصات': 'iOS وAndroid',
              'السعر / الترخيص': 'مجاني / MIT',
              'الفرق الرئيسي': 'دردشة دون اتصال مفتوحة المصدر مع أسئلة عن المستندات على الجهاز',
            },
            {
              'التطبيق': '[AnythingLLM Mobile](/ar/power-local-llm/anythingllm-mobile-review)',
              'المنصات': 'iOS وAndroid',
              'السعر / الترخيص': 'مجاني / MIT',
              'الفرق الرئيسي': 'وصول بعيد إلى مساحة AnythingLLM المحلية',
            },
          ],
          note:
            'تلخّص الصفوف مراجعات PromptQuorum المرتبطة، وقد قرأت كل منها صفحة التطبيق الخاصة به؛ وتتغير تفاصيل المنافسين كثيراً، فتحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. LM Link في مرحلة المعاينة ويتطلب حساب LM Studio بحسب [مدونة LM Studio](https://lmstudio.ai/blog/locally-lm-link) التي قُرئت في 22 ديسمبر 2026.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل يعمل LM Mini على Android؟',
              a:
                'نعم. يوفّر المطوّر تطبيق Android على Google Play لنظام Android 7.0 أو أحدث. وفي 22 ديسمبر 2026 عرضت الصفحة تقييم 3.7 من 50 مراجعة وتنزيلات “1K+” وتحديثاً بتاريخ 18 ديسمبر 2026.',
            },
            {
              q: 'هل LM Mini مفتوح المصدر؟',
              a:
                'جزئياً بحسب المطوّر. النواة المجانية على GitHub بترخيص MIT. وتقول صفحات lmmini.com إن ميزات Pro واسم LM Mini وشعاره والخدمات المستضافة في نسخ المتاجر الرسمية مملوكة ملكية خاصة.',
            },
            {
              q: 'كيف أربط LM Mini بـ LM Studio؟',
              a:
                'بحسب توثيق lmmini.com افتح Developer في LM Studio وشغّل الخادم وفعّل “Serve on Local Network” ثم أدخل http://<عنوان IP لحاسوبك>:1234 في LM Mini. يجب أن يكون الهاتف والحاسوب على شبكة Wi-Fi نفسها؛ وقد تحجب شبكات الضيوف الاتصال، ولا يعمل “localhost” على الهاتف. ويستخدم Ollama المنفذ 11434.',
            },
            {
              q: 'كيف يقارن LM Mini بـ Locally AI وLM Link؟',
              a:
                'Locally AI هو تطبيق LM Studio نفسه للجوال، ويربطه LM Link، الذي أُعلن في 4 يونيو 2026، بحاسوبك بتشفير من طرف إلى طرف؛ وتصفه LM Studio بأنه معاينة تتطلب حساب LM Studio. وبحسب صفحته يتصل LM Mini أيضاً بـ Ollama وJan AI وoMLX ويبيع فئة Pro. اطّلع على [مراجعة Locally AI](/ar/power-local-llm/locally-ai-review).',
            },
            {
              q: 'ما هي دردشة Apple Intelligence في LM Mini؟',
              a:
                'أُضيفت في الإصدار 1.10.4، وتدردش دون تنزيل مع النموذج المدمج في الجهاز على أجهزة iOS 26 وmacOS 26 المدعومة. وهي منفصلة عن النماذج المنزّلة وعن خادمك الخاص.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الخلاصة',
          content:
            'LM Mini عميل دردشة غني بالميزات لأجهزة iPhone وiPad وAndroid وMac، ويتعامل مع “المحلي” بوصفه طيفاً: نماذج على الهاتف ونماذج على حاسوبك الخاص ومسار بعيد إليه وواجهات سحابية اختيارية. ويسرد سجل إصدارات App Store آخر 25 إصداراً، من 8 سبتمبر إلى 20 ديسمبر 2026. ومما يحسب له بحسب المصادر نواة MIT علنية وفصل موثّق بين Free وPro. أما حدوده فالمكوّنات المغلقة في ميزات Pro ونسخ المتاجر، وسياسة خصوصية مرتبطة من App Store يعود تاريخها إلى أغسطس 2025، وذكر Firebase Analytics بجانب بطاقة “Data Not Collected”، ومراجعات تذكر صعوبات الإعداد وجدار الدفع. يناسب من يشغّل LM Studio أو Ollama أو Jan AI بالفعل؛ ومن يريد تطبيقاً مفتوح المصدر بالكامل على الجهاز فليقارن [Private Mind](/ar/power-local-llm/private-mind-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)، ومن يريد تطبيق LM Studio نفسه للجوال فليقرأ [مراجعة Locally AI](/ar/power-local-llm/locally-ai-review).',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[LM Mini على App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) — الوصف وسجل الإصدارات والمشتريات داخل التطبيق وبطاقة الخصوصية والتقييمات والمراجعات، قُرئت في 22 ديسمبر 2026؛ وقُرئت أيضاً متاجر ألمانيا وفرنسا وإسبانيا واليابان وكوريا والبرازيل للأسعار ونصوص الصفحات.',
            '[بيانات البحث من Apple عن LM Mini](https://itunes.apple.com/lookup?id=6751125309&country=us) — الإصدار وتواريخ الصدور والأجهزة المدعومة وحجم الملف، قُرئت في 22 ديسمبر 2026.',
            '[LM Mini على Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ar) — الصفحة وقسم “أمان البيانات” والمراجعات، قُرئت في 22 ديسمبر 2026.',
            '[صفحة المصدر المفتوح في lmmini.com](https://lmmini.com/open-source.html) — النواة المجانية مقابل ميزات Pro ونطاق الترخيص، قُرئت في 22 ديسمبر 2026.',
            '[سياسة الخصوصية في lmmini.com](https://lmmini.com/privacy.html) (بتاريخ 6 أكتوبر 2026) و[الشروط](https://lmmini.com/terms.html) — تدفق البيانات وFirebase والمرحّل وصياغة الوصول مدى الحياة، قُرئت في 22 ديسمبر 2026.',
            '[صفحة التنزيل في lmmini.com](https://lmmini.com/download.html) و[توثيق البدء](https://lmmini.com/docs/getting-started.html) — المنصات وتنزيلات Mac وWindows وخطوات الاتصال بـ LM Studio، قُرئت في 22 ديسمبر 2026.',
            '[LM Mini على GitHub](https://github.com/slim-elephant/lm-mini) — README والترخيص والإصدارات، قُرئت في 22 ديسمبر 2026.',
            '[سياسة خصوصية LM Mini على neuro9.net](https://neuro9.net/LMMini/privacy.html) — السياسة المرتبطة من App Store؛ بتاريخ 16 أغسطس 2025.',
            '[LM Link على iPhone وiPad (مدونة LM Studio)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI وLM Link، قُرئت في 22 ديسمبر 2026.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق LM Studio الرسمي للجوال، مع LM Link إلى حاسوبك.',
            '[مراجعة Chapper](/ar/power-local-llm/chapper-review) — عميل مجاني جزئياً لأجهزة iPhone وiPad لخوادم LM Studio وOllama.',
            '[مراجعة Enchanted](/ar/power-local-llm/enchanted-review) — عميل Ollama مجاني بترخيص Apache 2.0 لأجهزة iPhone وMac.',
            '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر على الجهاز لأنظمة iOS وAndroid.',
            '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة دون اتصال مجاني بترخيص MIT لأجهزة iPhone وAndroid.',
            '[مراجعة AnythingLLM Mobile](/ar/power-local-llm/anythingllm-mobile-review) — عميل للجوال لمساحة AnythingLLM المحلية.',
            '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح المكتب الذي يتصل به LM Mini.',
            '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم النماذج المحلي الذي يمكن لـ LM Mini استخدامه.',
            '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — الدليل الأوسع لأجهزة iPhone.',
            '[مراجعة Phantasm](/ar/power-local-llm/phantasm-review) — عميل دردشة مجاني لـ iPhone لخادم Ollama أو vLLM أو llama.cpp الخاص بك، دون حساب بحسب المطوّر.',
          ],
        },
      },
    },
  zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-zh.webp',
      title: 'LM Mini 评测：支持设备端与家用服务器 AI 的 iPhone 聊天应用',
      seoTitle: 'LM Mini 评测：设备端与家用服务器 AI 应用',
      intro:
        'LM Mini 是开发者 Sultan Haider 推出的免费聊天应用，适用于 iPhone、iPad、Android 和 Mac。根据其 App Store 页面，它可以在设备上运行模型，可以连接你自己电脑上的 LM Studio、Ollama、Jan AI 或 oMLX，也可以远程访问那台电脑。开发者以 MIT 许可证发布核心部分，Pro 功能不公开。1.11.1 版于 2026 年 12 月 20 日发布。本评测基于各应用商店页面、开发者的网站和 GitHub 仓库以及两份隐私政策，均于 2026 年 12 月 22 日读取。',
      metaDescription:
        'LM Mini 评测：适用于 iPhone、iPad、Android 和 Mac 的聊天应用，支持设备端模型以及与 LM Studio、Ollama 的连接。MIT 核心、Pro 档位与隐私政策对比。',
      twitterDescription:
        'LM Mini 评测：一款把设备端模型、你自己的 LM Studio 或 Ollama 服务器和可选云端 API 结合起来的聊天应用。据开发者称核心采用 MIT 许可证，Pro 功能不公开。你的聊天在哪里运行，哪些内容未核实。',
      audience:
        '想知道 LM Mini 是否真的在本地运行、哪些模式会把聊天留在自己硬件上、哪些部分开源、哪些需要 Pro，以及资料能证实和不能证实什么的 iPhone、iPad 和 Android 用户。',
      readTime: '阅读约8分钟',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'LM Mini 评测',
      targetKeywords: [
        'lm mini 评测',
        'lm mini iphone',
        'lm mini android',
        'lm mini 开源',
        'lm mini pro',
        'lm studio iphone 应用',
        'iphone ollama 客户端',
        '设备端 ai 聊天 ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini 是适用于 iPhone、iPad、Android 和 Mac 的聊天应用，可在设备上运行模型，或连接你自己电脑上的 LM Studio、Ollama 或 Jan AI。** **开发者称其核心为开源（MIT），Pro 功能不公开。**',
      quickAnswerTop: {
        zh: {
          question: 'LM Mini 会把我的聊天留在自己的设备上吗？',
          answer:
            '根据页面说明和开发者的政策，普通聊天留在设备上，或发送到你自己设置的电脑。例外包括你添加的云端服务商、远程中继和 Firebase 分析；PromptQuorum 没有测试其中任何一项。',
          bullets: [
            '在 [App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) 和 [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=zh_CN) 免费下载，Pro 档位以应用内购买出售。',
            '最新版本为 1.11.1，发布于 2026 年 12 月 20 日（App Store 版本记录，2026 年 12 月 22 日读取）。',
            '据开发者称，核心在 [GitHub](https://github.com/slim-elephant/lm-mini) 上采用 MIT 许可证；Pro 功能和官方商店版本包含不公开的组件。',
          ],
          updatedDate: '2026-12',
        },
      },
      toc: [
        {
          label: '快速解答',
          anchor: 'quick-answer',
        },
        {
          label: 'LM Mini 是什么？',
          anchor: 'what-is-lm-mini',
        },
        {
          label: '你的聊天在哪里运行',
          anchor: 'where-it-runs',
        },
        {
          label: '获取方式',
          anchor: 'get-it',
        },
        {
          label: '价格',
          anchor: 'pricing',
        },
        {
          label: '免费核心与 Pro 功能',
          anchor: 'open-core',
        },
        {
          label: '开发者列出的功能',
          anchor: 'key-features',
        },
        {
          label: '隐私政策与数据流向',
          anchor: 'privacy',
        },
        {
          label: '适合哪些人使用',
          anchor: 'who-should-use',
        },
        {
          label: 'PromptQuorum 无法核实的内容',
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
              text:
                'LM Mini 是适用于 iPhone、iPad、Android 和 Mac 的聊天应用，可以在设备上运行模型、连接你自己电脑上的模型服务器，或远程访问那台电脑；开发者以 MIT 许可证将免费核心作为开源发布。',
            },
            {
              type: 'plain-terms',
              text:
                '你从 App Store 或 Google Play 安装后选择一种模式：把模型下载到手机、让应用指向你网络中的 LM Studio、Ollama、Jan AI 或 oMLX，或使用开发者的远程服务（Pro）。OpenRouter 等云端服务商是需要自己密钥的可选附加项。',
            },
          ],
          items: [
            '开发者：Sultan Haider；App Store 显示“© 2026 Neuro9”。首个版本发布于 2025 年 9 月 20 日，项目最近一次更新是 2026 年 12 月 20 日的 1.11.1 版，依据是 2026 年 12 月 22 日读取的 App Store 版本记录。',
            '影响范围：2026 年 12 月 22 日，美国 App Store 显示 173 个评分、4.4 星，Google Play 显示 50 条评价、3.7 分，下载量“1K+”。',
            '平台：据 App Store，支持 iOS 和 iPadOS 16.0 及以上、macOS 14.0 及以上、watchOS 10.0 及以上；据 lmmini.com，支持 Android 7.0 及以上；Windows 和 Linux 仅通过配套中继使用。',
            '源代码：核心在 GitHub 上采用 MIT 许可证；据开发者称，Pro 功能和官方商店版本包含不公开的组件。',
          ],
          callouts: [
            {
              type: 'note',
              text:
                '本评测基于七个商店的 App Store 页面、Google Play 页面、开发者网站 lmmini.com（开源页面、隐私政策、条款、文档）、GitHub README 以及 neuro9.net 上较早的隐私政策，均于 2026 年 12 月 22 日读取。评测没有实际使用、网络抓包或基准测试，也没有征求开发者的意见。',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'LM Mini 是什么？',
          content: [
            '**LM Mini 是适用于 Apple 设备和 Android 的聊天客户端，可连接本地和远程语言模型。** 美国 App Store 将其列为“LM Mini for Ollama & LM Studio”，副标题是“Private Offline AI Chat”，这是开发者自己的措辞；说明文字称这是一款同时覆盖“phone-side models and your desktop local setup”的应用。',
            '开发者标注为 Sultan Haider。页面没有提到与 LM Studio、Ollama、Jan AI 或 oMLX 的任何关联，lmmini.com 的条款和隐私政策也没有写明公司所在国家。',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: '你的聊天在哪里运行',
          content: [
            '**LM Mini 是混合式的，而不是纯本地：页面描述了三种模式，聊天在哪里运行取决于你选择的模式。**',
          ],
          items: [
            '**在手机上。** 你下载模型后无需联网即可聊天。页面称手机上的模型比托管模型小，速度取决于设备。Apple Intelligence 聊天使用设备内置的模型。据 lmmini.com，更大的模型和 MLX 模型需要 Pro。',
            '**在你自己的电脑上。** 应用通过 Wi-Fi 或 USB 连接 LM Studio、Ollama、Jan AI 或 oMLX，lmmini.com 还提到 Unsloth。此时模型运行在那台电脑上，而不是手机上。',
            '**通过 LM Mini Connect 或 Home 远程访问。** 页面称远程访问“用你的密钥加密”。lmmini.com 的政策称中继转发加密数据包且不存储聊天；lmmini.com 将远程访问列为 Pro。',
            '**在云端（如果你添加）。** 据 lmmini.com，OpenRouter、Mistral、DeepSeek 和 Gemini 等云端服务商可使用你自己的密钥（Pro）。通过 SearXNG 的网页搜索会把查询发送到搜索服务器，iCloud 同步和加密备份是可选的。',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取方式',
          columns: [
            '平台',
            '获取方式',
          ],
          rows: [
            {
              '平台': 'iPhone 和 iPad',
              '获取方式':
                '[App Store](https://apps.apple.com/us/app/lm-mini/id6751125309)（免费下载，iOS 或 iPadOS 16.0 及以上）',
            },
            {
              '平台': 'Apple Watch',
              '获取方式': '同一 App Store 页面（watchOS 10.0 及以上）',
            },
            {
              '平台': 'Android',
              '获取方式':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=zh_CN)（据 lmmini.com，Android 7.0 及以上）',
            },
            {
              '平台': 'Mac',
              '获取方式':
                '[LM Mini Home](https://lmmini.com/download.html) 或同一 App Store 页面（macOS 14.0 及以上）',
            },
            {
              '平台': 'Windows 和 Linux',
              '获取方式': '仅用于远程访问的 Connect 配套程序，据 lmmini.com',
            },
            {
              '平台': '源代码',
              '获取方式': '[GitHub](https://github.com/slim-elephant/lm-mini)（MIT 许可证，仅核心）',
            },
            {
              '平台': '网站',
              '获取方式': '[lmmini.com](https://lmmini.com/)，App Store 页面未链接',
            },
            {
              '平台': '隐私政策（网站）',
              '获取方式': '[lmmini.com 政策](https://lmmini.com/privacy.html)（日期为 2026 年 10 月 6 日）',
            },
            {
              '平台': '隐私政策（App Store）',
              '获取方式':
                '[neuro9.net 政策](https://neuro9.net/LMMini/privacy.html)（日期为 2025 年 8 月 16 日）',
            },
          ],
          note:
            '所依据的版本：1.11.1，发布于 2026 年 12 月 20 日；这是找到的项目最近一次更新，因此不适用停止维护警告。连接模式需要在某台电脑上运行 LM Studio、Ollama、Jan AI 或 oMLX。据更新说明，1.11.1 增加了丹麦语和世界语、直接输入 IP 地址以及设备端模型的运行信息；1.11.0（2026 年 12 月 13 日）增加了 Task 模式，模型会在浮动窗口中浏览网页并返回电子表格或 PDF，还增加了面向设备端视觉模型的照片输入。据 lmmini.com，Mac 版 Connect 已被弃用，可使用到 2026 年 12 月 31 日。',
        },
        pricing: {
          id: 'pricing',
          title: '价格',
          content: [
            '**下载免费，Pro 档位以应用内购买出售：按月 $4.99、按年 $29.99，或一次性 $119.99 买断，以[美国 App Store](https://apps.apple.com/us/app/lm-mini/id6751125309) 在 2026 年 12 月 22 日的显示为准。**',
            '不同商店的价格不同，也可能变动。据 lmmini.com 的条款（2026 年 10 月 6 日），买断的使用权在开发者商业性地提供并维护该应用期间有效（大意），托管功能可在合理通知后修改或停止。下一节列出 Pro 涵盖的功能。',
          ],
        },
        openCore: {
          id: 'open-core',
          title: '免费核心与 Pro 功能',
          content: [
            '**开发者在 [GitHub](https://github.com/slim-elephant/lm-mini) 上以 MIT 许可证发布免费核心，Pro 功能和官方商店版本包含不公开的组件。** README 称该仓库是“exported snapshot”，其中的 Pro 代码已替换为占位实现；据 lmmini.com 的条款，LM Mini 的名称和标志为专有。',
          ],
          columns: [
            '领域',
            '免费（MIT 核心）',
            '仅 Pro',
          ],
          rows: [
            {
              '领域': '服务器',
              '免费（MIT 核心）': 'LM Studio、Ollama、oMLX、Jan、Unsloth',
              '仅 Pro': '通过中继的远程访问',
            },
            {
              '领域': '设备端模型',
              '免费（MIT 核心）': '入门模型、可导入一个 GGUF',
              '仅 Pro': '完整目录、MLX、Hugging Face 下载',
            },
            {
              '领域': '聊天',
              '免费（MIT 核心）': '角色、文件夹、附件、视觉',
              '仅 Pro': '群聊、记忆、分支',
            },
            {
              '领域': '语音',
              '免费（MIT 核心）': '语音转文字、系统语音、Kokoro',
              '仅 Pro': 'ElevenLabs 和 Grok 语音',
            },
            {
              '领域': '搜索与工具',
              '免费（MIT 核心）': 'SearXNG、MCP',
              '仅 Pro': 'Pro Search、URL 阅读器、Code Sandbox',
            },
            {
              '领域': '云端服务商',
              '免费（MIT 核心）': '不在免费列表中',
              '仅 Pro': '自己的密钥：OpenRouter、Mistral、Gemini',
            },
            {
              '领域': '数据',
              '免费（MIT 核心）': '聊天导出为 PDF 或 TXT',
              '仅 Pro': '应用锁、云备份、Markdown 导出',
            },
          ],
          note:
            '摘自 [lmmini.com 的开源页面](https://lmmini.com/open-source.html)，2026 年 12 月 22 日读取。美国 App Store 的说明仍列出群聊、记忆和后台生成，却没有标注 Pro，而日本 App Store 和 Google Play 将远程访问标为 Pro；购买前请在应用内的付费页面确认。',
        },
        features: {
          id: 'key-features',
          title: '开发者列出的功能',
          content: [
            '**以下内容全部来自 App Store 说明、lmmini.com 的页面和更新说明，均未经测试。**',
          ],
          items: [
            '**聊天。** 带文件夹和上下文用量跟踪的对话历史、角色、最多五个模型的群聊、记忆、设备端的跨聊天语义搜索以及后台生成。自 1.10.14 版起，角色会在聊天中做出反应，并可导入 SillyTavern 卡片。自 1.10.4 起，设置界面会列出在 Wi-Fi 上发现的服务器，聊天可选择气泡或全宽样式。',
            '**模型与服务器。** 下载并运行设备端模型，连接带自定义请求头的自定义服务器，在手机上管理和下载 LM Studio 的模型，以及导入 LM Studio 的聊天。1.10.7 版增加了与 Mac 的 Wi-Fi 直连，1.10.10 版增加了在任何方案下导入一个自有 GGUF 或 MLX 模型。自 1.10.3 起，API 密钥、令牌和服务器请求头保存在 Keychain 或 Keystore 中。',
            '**语音与图像。** 使用 Kokoro 的语音聊天、自 1.10.3 起的德语和俄语 Piper 语音，以及通过 ComfyUI 和 Automatic1111 生成图像。',
            '**工具与搜索。** 通过 SearXNG 的网页搜索和 MCP 工具调用；自 1.10.3 版起，LM Studio 的 MCP 工具也可从 Siri 和快捷指令使用，自 1.11.0 起 Task 模式可为任务浏览网页。',
            '**设备。** 自 1.10.0 版起有 Apple Watch 应用，自 1.10.4 版起在支持的 iOS 26 和 macOS 26 设备上提供 Apple Intelligence 聊天，另有 Android 应用。',
          ],
          note: '实际能用什么，以安装的版本为准。',
        },
        privacy: {
          id: 'privacy',
          title: '隐私政策与数据流向',
          content: [
            '**LM Mini 有两份日期不同的隐私政策，App Store 的隐私标签按开发者申报显示“未收集数据”。**',
            'App Store 链接的政策（neuro9.net，日期为 2025 年 8 月 16 日）称，应用不会收集、存储或向外部服务器或第三方传输个人数据，所有处理都在你的设备与本地 LM Studio 服务器之间进行，也没有第三方分析或广告服务。它早于设备端模型、Ollama、远程访问和云端服务商。',
            'lmmini.com 的政策（日期为 2026 年 10 月 6 日）称，聊天默认保留在本地，普通聊天发送到你配置的后端，而不是 LM Mini 的服务器；中继转发加密数据包且不存储聊天；iCloud 同步和用你自己的口令加密的备份是可选的。政策还称，商店版应用可能连接 Google Firebase，使用政策称为匿名的账户 ID 和 Firebase Analytics 事件，如应用打开、平台、付费页面浏览和首次购买，“不包含聊天文本或提示词”（大意）；从源代码自行构建的版本不带 Firebase 配置。',
            'Google Play 的“数据安全”部分按开发者申报称，没有收集数据，也没有与第三方共享数据。',
          ],
          callouts: [
            {
              type: 'note',
              text:
                '核心源代码是公开的，但据开发者称，Pro 功能和官方商店版本包含不公开的组件，PromptQuorum 也没有检查网络流量。lmmini.com 的政策列出了 Firebase Analytics，而 App Store 标签显示“未收集数据”；本评测无法说明二者如何并存。使用云端服务商、远程访问或备份的用户，应在应用内确认哪些数据会离开设备。',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合哪些人使用',
          items: [
            '**已经在运行 LM Studio、Ollama、Jan AI 或 oMLX 的 iPhone、iPad 和 Android 用户。** 一个应用同时覆盖家里的服务器，以及离开时手机上的模型。',
            '**想在没有服务器的情况下尝试设备端模型的人。** 下载一个入门模型，或在支持的设备上使用 Apple Intelligence。',
            '**使用 ComfyUI、Automatic1111 或 MCP 工具的用户**，希望在手机聊天客户端中使用它们。',
            '**想阅读代码的读者。** 免费核心在 GitHub 上采用 MIT 许可证。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'PromptQuorum 无法核实的内容',
          items: [
            '**实际使用表现。** 本评测没有计时响应、测试离线使用，也没有测量电量和存储占用。',
            '**哪个版本锁定哪些功能。** PromptQuorum 没有核实商店版应用锁定了哪些 Pro 功能。各来源给出的免费入门模型数量也不一致：GitHub README 称六个，lmmini.com 的文档、下载和开源页面称四个，其 Getting started 页面称六个。',
            '**远程中继与分析。** lmmini.com 的政策描述了加密中继和不含聊天文本的 Firebase Analytics。PromptQuorum 没有测试路由或加密，App Store 标签显示“未收集数据”。',
            '**设置障碍与付费墙投诉。** App Store 评价描述了一些问题：iOS 从未请求本地网络访问（2026 年 3 月 9 日）；需要桌面配套应用，开发者称这不属实（2026 年 7 月 15 日）；应用充满订阅提示，开发者回复称与 LM Studio 聊天是免费的（2026 年 8 月 10 日）。一条 Google Play 评价称本地模型被付费墙挡住，开发者对此表示异议（2026 年 10 月 6 日）；另一条评价称 Pro 价格过高（2026 年 11 月 4 日）。',
            '**Mac 版本。** App Store 页面涵盖 iPhone、iPad 和 Mac，而 lmmini.com 将 LM Mini Home 列为 Mac 的主要下载；PromptQuorum 没有对比两者。',
            '**语言。** App Store 只列出英语，README 列出英语、德语、西班牙语、法语、俄语和中文，1.11.1 版增加了丹麦语和世界语。',
            '**买断使用权。** 条款将其与开发者商业性地提供并维护该应用的期间挂钩。',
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
              '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
              '平台': 'iOS、macOS',
              '价格 / 许可证': '免费 / 闭源',
              '主要区别': 'LM Studio 官方移动应用，通过 LM Link（预览版）连接 Mac',
            },
            {
              '应用': '[Chapper](/zh/power-local-llm/chapper-review)',
              '平台': 'iOS',
              '价格 / 许可证': '免费增值 / 闭源',
              '主要区别': '面向 LM Studio、Ollama 和 OpenAI 兼容服务器的客户端',
            },
            {
              '应用': '[Enchanted](/zh/power-local-llm/enchanted-review)',
              '平台': 'iOS、macOS',
              '价格 / 许可证': '免费 / Apache 2.0',
              '主要区别': '仅限 Ollama 的客户端，不带自有模型',
            },
            {
              '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
              '平台': 'iOS、Android',
              '价格 / 许可证': '免费 / MIT',
              '主要区别': '带自有模型库的开源设备端聊天',
            },
            {
              '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
              '平台': 'iOS、Android',
              '价格 / 许可证': '免费 / MIT',
              '主要区别': '带设备端文档问答的开源离线聊天',
            },
            {
              '应用': '[AnythingLLM Mobile](/zh/power-local-llm/anythingllm-mobile-review)',
              '平台': 'iOS、Android',
              '价格 / 许可证': '免费 / MIT',
              '主要区别': '远程访问你本地的 AnythingLLM 工作区',
            },
          ],
          note:
            '各行概括了所链接的 PromptQuorum 评测，这些评测读取了各应用自己的页面；竞品信息经常变化，请在各应用的页面上确认当前价格、许可证和平台。据 [LM Studio 博客](https://lmstudio.ai/blog/locally-lm-link)（2026 年 12 月 22 日读取），LM Link 处于预览阶段，需要 LM Studio 账户。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'LM Mini 能在 Android 上运行吗？',
              a:
                '可以。开发者在 Google Play 上提供适用于 Android 7.0 及以上的 Android 应用。2026 年 12 月 22 日，该页面显示 50 条评价、3.7 分，下载量“1K+”，更新日期为 2026 年 12 月 18 日。',
            },
            {
              q: 'LM Mini 是开源的吗？',
              a:
                '据开发者称，部分开源。免费核心在 GitHub 上采用 MIT 许可证。lmmini.com 的页面称，Pro 功能、LM Mini 的名称和标志，以及官方商店版本中的托管服务属于专有。',
            },
            {
              q: '如何把 LM Mini 连接到 LM Studio？',
              a:
                '据 lmmini.com 的文档，在 LM Studio 中打开 Developer，启动服务器，打开“Serve on Local Network”，然后在 LM Mini 中输入 http://<你电脑的 IP 地址>:1234。手机和电脑必须在同一 Wi-Fi 网络上；访客网络可能会阻止连接，手机上也不能使用“localhost”。Ollama 使用端口 11434。',
            },
            {
              q: 'LM Mini 与 Locally AI 和 LM Link 相比如何？',
              a:
                'Locally AI 是 LM Studio 自己的移动应用，2026 年 6 月 4 日宣布的 LM Link 以端到端加密把它与你的电脑连接起来；LM Studio 称其为预览版，需要 LM Studio 账户。据页面，LM Mini 还能连接 Ollama、Jan AI 和 oMLX，并出售 Pro 档位。参见 [Locally AI 评测](/zh/power-local-llm/locally-ai-review)。',
            },
            {
              q: 'LM Mini 中的 Apple Intelligence 聊天是什么？',
              a:
                '它在 1.10.4 版中加入，在支持的 iOS 26 和 macOS 26 设备上，无需下载即可与设备内置的模型聊天。它独立于已下载的模型和你自己的服务器。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content:
            'LM Mini 是适用于 iPhone、iPad、Android 和 Mac、功能丰富的聊天客户端，它把“本地”看作一个连续范围：手机上的模型、你自己电脑上的模型、通往它的远程路径以及可选的云端 API。App Store 的版本记录列出最近 25 个版本，时间为 2026 年 9 月 8 日至 12 月 20 日。据各来源，值得肯定的是公开的 MIT 核心和有文档说明的 Free 与 Pro 划分。局限在于 Pro 功能和商店版本中不公开的组件、App Store 链接的隐私政策日期为 2025 年 8 月、Firebase Analytics 的说明与“未收集数据”标签并存，以及反映设置和付费墙障碍的评价。它适合已经在运行 LM Studio、Ollama 或 Jan AI 的读者；想要完全开源的设备端应用，请对比 [Private Mind](/zh/power-local-llm/private-mind-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)；想要 LM Studio 自己的移动应用，请阅读 [Locally AI 评测](/zh/power-local-llm/locally-ai-review)。',
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[App Store 上的 LM Mini](https://apps.apple.com/us/app/lm-mini/id6751125309) — 说明、版本记录、应用内购买、隐私标签、评分和评价，2026 年 12 月 22 日读取；价格和页面文字还读取了德国、法国、西班牙、日本、韩国和巴西的商店。',
            '[Apple 提供的 LM Mini 查询数据](https://itunes.apple.com/lookup?id=6751125309&country=us) — 版本、发布日期、支持的设备和文件大小，2026 年 12 月 22 日读取。',
            '[Google Play 上的 LM Mini](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=zh_CN) — 页面、“数据安全”部分和评价，2026 年 12 月 22 日读取。',
            '[lmmini.com 的开源页面](https://lmmini.com/open-source.html) — 免费核心与 Pro 功能以及许可证范围，2026 年 12 月 22 日读取。',
            '[lmmini.com 的隐私政策](https://lmmini.com/privacy.html)（日期为 2026 年 10 月 6 日）和[条款](https://lmmini.com/terms.html) — 数据流向、Firebase、中继以及买断使用权的措辞，2026 年 12 月 22 日读取。',
            '[lmmini.com 的下载页面](https://lmmini.com/download.html)和[入门文档](https://lmmini.com/docs/getting-started.html) — 平台、Mac 和 Windows 下载以及连接 LM Studio 的步骤，2026 年 12 月 22 日读取。',
            '[GitHub 上的 LM Mini](https://github.com/slim-elephant/lm-mini) — README、许可证和发行版本，2026 年 12 月 22 日读取。',
            '[neuro9.net 上的 LM Mini 隐私政策](https://neuro9.net/LMMini/privacy.html) — App Store 链接的政策；日期为 2025 年 8 月 16 日。',
            '[iPhone 和 iPad 上的 LM Link（LM Studio 博客）](https://lmstudio.ai/blog/locally-lm-link) — Locally AI 和 LM Link，2026 年 12 月 22 日读取。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '延伸阅读',
          items: [
            '[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — LM Studio 官方移动应用，通过 LM Link 连接你的电脑。',
            '[Chapper 评测](/zh/power-local-llm/chapper-review) — 面向 LM Studio 和 Ollama 服务器的免费增值 iPhone 和 iPad 客户端。',
            '[Enchanted 评测](/zh/power-local-llm/enchanted-review) — 面向 iPhone 和 Mac 的免费 Apache 2.0 许可证 Ollama 客户端。',
            '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的免费开源设备端聊天客户端。',
            '[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 面向 iPhone 和 Android 的免费 MIT 许可证离线聊天应用。',
            '[AnythingLLM Mobile 评测](/zh/power-local-llm/anythingllm-mobile-review) — 本地 AnythingLLM 工作区的移动客户端。',
            '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — LM Mini 所连接的桌面应用。',
            '[Ollama 评测](/zh/power-local-llm/ollama-review) — LM Mini 可使用的本地模型服务器。',
            '[2026 年 iPhone 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 范围更广的 iPhone 汇总。',
            '[Phantasm 评测](/zh/power-local-llm/phantasm-review) — 面向你自己的 Ollama、vLLM 或 llama.cpp 服务器的免费 iPhone 聊天客户端，据开发者称无需账户。',
          ],
        },
      },
    },
  ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-10-24',
      dateModified: '2026-12-22',
      next_refresh_due: '2027-06-22',
      theme: 'Mobile & Edge LLMs',
      heroImage: '/images/lm-mini-review-hero-ko.webp',
      title: 'LM Mini 리뷰: 기기 내 AI와 홈 서버 AI를 지원하는 iPhone 채팅 앱',
      seoTitle: 'LM Mini 리뷰: 기기 내·홈 서버 AI iPhone 앱',
      intro:
        'LM Mini는 개발자 Sultan Haider가 만든 iPhone, iPad, Android, Mac용 무료 채팅 앱입니다. App Store 소개 페이지에 따르면 기기에서 모델을 직접 실행하거나, 내 컴퓨터의 LM Studio, Ollama, Jan AI, oMLX에 연결하거나, 그 컴퓨터에 원격으로 접속할 수 있습니다. 개발자는 핵심 부분을 MIT 라이선스로 공개하고 Pro 기능은 비공개로 유지합니다. 버전 1.11.1은 2026년 12월 20일에 나왔습니다. 이 리뷰는 각 스토어 소개 페이지, 개발자 웹사이트와 GitHub 저장소, 두 개의 개인정보 처리방침을 2026년 12월 22일에 읽은 내용을 바탕으로 합니다.',
      metaDescription:
        'LM Mini 리뷰: 기기 내 모델과 LM Studio·Ollama 연결을 지원하는 채팅 앱. MIT 코어, Pro 등급, 개인정보 방침.',
      twitterDescription:
        'LM Mini 리뷰: 기기 내 모델, 직접 운영하는 LM Studio·Ollama 서버, 선택형 클라우드 API를 결합한 채팅 앱. 개발자에 따르면 코어는 MIT 라이선스이고 Pro 기능은 비공개입니다. 채팅이 실행되는 위치와 확인하지 못한 점.',
      audience:
        'LM Mini가 정말 로컬인지, 어떤 모드가 채팅을 내 하드웨어에 두는지, 무엇이 오픈소스이고 무엇에 Pro가 필요한지, 출처가 무엇을 확인해 주고 무엇은 확인해 주지 않는지 알고 싶은 iPhone, iPad, Android 사용자.',
      readTime: '8분 읽기',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'LM Mini 리뷰',
      targetKeywords: [
        'lm mini 리뷰',
        'lm mini iphone',
        'lm mini android',
        'lm mini 오픈소스',
        'lm mini pro',
        'lm studio 아이폰 앱',
        'ollama 아이폰 클라이언트',
        '기기 내 ai 채팅 ios',
        'lm mini connect',
        'lm mini vs enchanted',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [
        'iPhone',
        'iPad',
        'Android',
        'Mac',
      ],
      leadAnswerBlock:
        '**LM Mini는 기기에서 모델을 실행하거나 내 컴퓨터의 LM Studio, Ollama, Jan AI에 연결할 수 있는 iPhone, iPad, Android, Mac용 채팅 앱입니다.** **개발자는 핵심을 오픈소스(MIT)라고 밝히며, Pro 기능은 비공개입니다.**',
      quickAnswerTop: {
        ko: {
          question: 'LM Mini는 내 채팅을 내 기기에만 두나요?',
          answer:
            '소개 페이지와 개발자의 정책에 따르면 일반 채팅은 기기에 남거나 직접 설정한 컴퓨터로 갑니다. 추가한 클라우드 제공업체, 원격 릴레이, Firebase 분석은 예외이며, PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다.',
          bullets: [
            '[App Store](https://apps.apple.com/kr/app/lm-mini/id6751125309)와 [Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ko)에서 무료이며, Pro 등급은 앱 내 구입으로 판매됩니다.',
            '최신 버전은 1.11.1로 2026년 12월 20일에 나왔습니다(App Store 버전 기록, 2026년 12월 22일에 읽음).',
            '개발자에 따르면 코어는 [GitHub](https://github.com/slim-elephant/lm-mini)에서 MIT 라이선스입니다. Pro 기능과 공식 스토어 빌드에는 비공개 구성요소가 들어 있습니다.',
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
          label: 'LM Mini란 무엇인가?',
          anchor: 'what-is-lm-mini',
        },
        {
          label: '채팅이 실행되는 위치',
          anchor: 'where-it-runs',
        },
        {
          label: '어디서 받나요?',
          anchor: 'get-it',
        },
        {
          label: '가격',
          anchor: 'pricing',
        },
        {
          label: '무료 코어와 Pro 기능',
          anchor: 'open-core',
        },
        {
          label: '개발자가 밝힌 기능',
          anchor: 'key-features',
        },
        {
          label: '개인정보 처리방침과 데이터 흐름',
          anchor: 'privacy',
        },
        {
          label: '이런 분께 적합합니다',
          anchor: 'who-should-use',
        },
        {
          label: 'PromptQuorum이 확인하지 못한 사항',
          anchor: 'who-should-not-use',
        },
        {
          label: '경쟁 앱과 대안',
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
          label: '관련 읽을거리',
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
              text:
                'LM Mini는 기기에서 모델을 실행하거나, 내 컴퓨터의 모델 서버에 연결하거나, 그 컴퓨터에 원격으로 접속할 수 있는 iPhone, iPad, Android, Mac용 채팅 앱이며, 개발자는 무료 코어를 MIT 라이선스의 오픈소스로 공개합니다.',
            },
            {
              type: 'plain-terms',
              text:
                'App Store나 Google Play에서 설치한 뒤 모드를 고릅니다. 모델을 휴대폰에 내려받거나, 네트워크의 LM Studio, Ollama, Jan AI, oMLX에 앱을 연결하거나, 개발자의 원격 서비스(Pro)를 쓰는 방식입니다. OpenRouter 같은 클라우드 제공업체는 직접 발급한 키를 쓰는 선택 기능입니다.',
            },
          ],
          items: [
            '개발자: Sultan Haider이며 App Store에는 “© 2026 Neuro9”가 표시됩니다. 첫 버전은 2025년 9월 20일에 나왔고, 프로젝트의 마지막 업데이트는 2026년 12월 20일의 버전 1.11.1입니다. 2026년 12월 22일에 읽은 App Store 버전 기록에 따릅니다.',
            '이용 규모: 2026년 12월 22일 기준으로 미국 App Store는 평점 173개에 별 4.4개, Google Play는 리뷰 50개에 3.7점, 다운로드 “1K+”로 표시했습니다.',
            '플랫폼: App Store에 따르면 iOS·iPadOS 16.0 이상, macOS 14.0 이상, watchOS 10.0 이상이고, lmmini.com에 따르면 Android 7.0 이상입니다. Windows와 Linux는 보조 릴레이를 통해서만 쓸 수 있습니다.',
            '소스 코드: 코어는 GitHub에서 MIT 라이선스입니다. 개발자에 따르면 Pro 기능과 공식 스토어 빌드에는 비공개 구성요소가 들어 있습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                '이 리뷰는 7개 스토어의 App Store 소개 페이지, Google Play 소개 페이지, 개발자 웹사이트 lmmini.com(오픈소스 페이지, 개인정보 처리방침, 약관, 문서), GitHub README, neuro9.net의 이전 개인정보 처리방침을 바탕으로 하며 모두 2026년 12월 22일에 읽었습니다. 직접 사용, 네트워크 검사, 벤치마크는 하지 않았고 개발자에게 의견을 요청하지도 않았습니다.',
            },
          ],
        },
        overview: {
          id: 'what-is-lm-mini',
          title: 'LM Mini란 무엇인가?',
          content: [
            '**LM Mini는 Apple 기기와 Android에서 로컬 및 원격 언어 모델을 쓰는 채팅 클라이언트입니다.** 미국 App Store에는 “LM Mini for Ollama & LM Studio”라는 이름에 “Private Offline AI Chat”이라는 부제로 올라와 있으며, 개발자 본인의 표현입니다. 한국 App Store의 소개 문구는 영어로 제공됩니다.',
            '개발자는 Sultan Haider로 표시됩니다. 소개 페이지에는 LM Studio, Ollama, Jan AI, oMLX와의 관계가 나와 있지 않고, lmmini.com의 약관과 개인정보 처리방침에도 회사 소재 국가가 적혀 있지 않습니다.',
          ],
        },
        whereItRuns: {
          id: 'where-it-runs',
          title: '채팅이 실행되는 위치',
          content: [
            '**LM Mini는 순수한 로컬이 아니라 하이브리드입니다. 소개 페이지에는 세 가지 모드가 있으며, 채팅이 어디서 실행되는지는 고른 모드에 달려 있습니다.**',
          ],
          items: [
            '**휴대폰에서.** 모델을 내려받아 인터넷 없이 채팅합니다. 소개 페이지에 따르면 휴대폰 모델은 호스팅 모델보다 작고 속도는 기기에 따라 달라집니다. Apple Intelligence 채팅은 기기에 내장된 모델을 씁니다. lmmini.com에 따르면 더 큰 모델과 MLX 모델에는 Pro가 필요합니다.',
            '**내 컴퓨터에서.** 앱이 Wi-Fi나 USB로 LM Studio, Ollama, Jan AI, oMLX에 연결하며, lmmini.com은 Unsloth도 언급합니다. 이때 모델은 휴대폰이 아니라 그 컴퓨터에서 실행됩니다.',
            '**LM Mini Connect 또는 Home을 통한 원격.** 소개 페이지에 따르면 원격 접속은 “내 키로 암호화”됩니다. lmmini.com의 정책은 릴레이가 암호화된 패킷을 전달할 뿐 채팅을 저장하지 않는다고 설명하며, lmmini.com은 원격 접속을 Pro로 분류합니다.',
            '**클라우드(추가하는 경우).** lmmini.com에 따르면 OpenRouter, Mistral, DeepSeek, Gemini 같은 클라우드 제공업체는 직접 발급한 키로 쓸 수 있습니다(Pro). SearXNG 웹 검색은 검색 서버에 쿼리를 보내며, iCloud 동기화와 암호화 백업은 선택 사항입니다.',
          ],
        },
        getIt: {
          id: 'get-it',
          title: '어디서 받나요?',
          columns: [
            '플랫폼',
            '받는 곳',
          ],
          rows: [
            {
              '플랫폼': 'iPhone·iPad',
              '받는 곳':
                '[App Store](https://apps.apple.com/kr/app/lm-mini/id6751125309) (무료 다운로드, iOS·iPadOS 16.0 이상)',
            },
            {
              '플랫폼': 'Apple Watch',
              '받는 곳': '같은 App Store 소개 페이지 (watchOS 10.0 이상)',
            },
            {
              '플랫폼': 'Android',
              '받는 곳':
                '[Google Play](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ko) (lmmini.com에 따르면 Android 7.0 이상)',
            },
            {
              '플랫폼': 'Mac',
              '받는 곳':
                '[LM Mini Home](https://lmmini.com/download.html) 또는 같은 App Store 소개 페이지 (macOS 14.0 이상)',
            },
            {
              '플랫폼': 'Windows·Linux',
              '받는 곳': '원격 접속 전용 Connect 보조 프로그램 (lmmini.com에 따름)',
            },
            {
              '플랫폼': '소스 코드',
              '받는 곳': '[GitHub](https://github.com/slim-elephant/lm-mini) (MIT 라이선스, 코어만)',
            },
            {
              '플랫폼': '웹사이트',
              '받는 곳': '[lmmini.com](https://lmmini.com/) (App Store 소개 페이지에는 링크 없음)',
            },
            {
              '플랫폼': '개인정보(웹사이트)',
              '받는 곳': '[lmmini.com 정책](https://lmmini.com/privacy.html) (2026년 10월 6일자)',
            },
            {
              '플랫폼': '개인정보(App Store)',
              '받는 곳':
                '[neuro9.net 정책](https://neuro9.net/LMMini/privacy.html) (2025년 8월 16일자)',
            },
          ],
          note:
            '기준 버전: 1.11.1(2026년 12월 20일 출시). 확인된 프로젝트의 마지막 업데이트이므로 유지보수 중단 경고는 적용되지 않습니다. 연결 모드에는 컴퓨터에서 실행 중인 LM Studio, Ollama, Jan AI, oMLX가 필요합니다. 릴리스 노트에 따르면 1.11.1에서 덴마크어와 에스페란토, IP 주소 직접 입력, 기기 내 모델 실행 정보가 추가되었고, 1.11.0(2026년 12월 13일)에서는 모델이 떠 있는 창에서 웹을 탐색해 스프레드시트나 PDF를 돌려주는 Task 모드와 기기 내 비전 모델용 사진 입력이 추가되었습니다. lmmini.com에 따르면 Mac용 Connect 앱은 지원 중단 예정이며 2026년 12월 31일까지 동작합니다.',
        },
        pricing: {
          id: 'pricing',
          title: '가격',
          content: [
            '**다운로드는 무료이며 Pro 등급은 앱 내 구입으로 판매됩니다. [한국 App Store](https://apps.apple.com/kr/app/lm-mini/id6751125309)는 2026년 12월 22일에 월간 ₩7,700, 연간 ₩49,000, 평생 이용권 ₩199,000으로 표시했습니다.**',
            '가격은 스토어마다 다르며 바뀔 수 있습니다. lmmini.com 약관(2026년 10월 6일)에 따르면 평생 이용권은 개발자가 앱을 상업적으로 제공하고 유지하는 동안 유효하며(취지), 호스팅 기능은 합리적인 사전 고지 후 변경되거나 중단될 수 있습니다. Pro가 포함하는 기능은 다음 섹션에 정리했습니다.',
          ],
        },
        openCore: {
          id: 'open-core',
          title: '무료 코어와 Pro 기능',
          content: [
            '**개발자는 무료 코어를 [GitHub](https://github.com/slim-elephant/lm-mini)에서 MIT 라이선스로 공개하며, Pro 기능과 공식 스토어 빌드에는 비공개 구성요소가 들어 있습니다.** README는 이 저장소를 Pro 코드가 스텁으로 대체된 “exported snapshot”이라고 설명하고, lmmini.com 약관에 따르면 LM Mini 이름과 로고는 독점 자산입니다.',
          ],
          columns: [
            '영역',
            '무료(MIT 코어)',
            'Pro 전용',
          ],
          rows: [
            {
              '영역': '서버',
              '무료(MIT 코어)': 'LM Studio, Ollama, oMLX, Jan, Unsloth',
              'Pro 전용': '릴레이를 통한 원격 접속',
            },
            {
              '영역': '기기 내 모델',
              '무료(MIT 코어)': '스타터 모델, GGUF 1개 가져오기',
              'Pro 전용': '전체 카탈로그, MLX, Hugging Face',
            },
            {
              '영역': '채팅',
              '무료(MIT 코어)': '페르소나, 폴더, 첨부, 비전',
              'Pro 전용': '그룹 채팅, 메모리, 분기',
            },
            {
              '영역': '음성',
              '무료(MIT 코어)': '음성 입력, 시스템 음성, Kokoro',
              'Pro 전용': 'ElevenLabs·Grok 음성',
            },
            {
              '영역': '검색과 도구',
              '무료(MIT 코어)': 'SearXNG, MCP',
              'Pro 전용': 'Pro Search, URL 리더, Code Sandbox',
            },
            {
              '영역': '클라우드 제공업체',
              '무료(MIT 코어)': '무료 목록에 없음',
              'Pro 전용': '내 키: OpenRouter, Mistral, Gemini',
            },
            {
              '영역': '데이터',
              '무료(MIT 코어)': '채팅 PDF·TXT 내보내기',
              'Pro 전용': '앱 잠금, 클라우드 백업, Markdown 내보내기',
            },
          ],
          note:
            '[lmmini.com 오픈소스 페이지](https://lmmini.com/open-source.html)(2026년 12월 22일에 읽음)를 요약했습니다. 미국 App Store 설명은 그룹 채팅, 메모리, 백그라운드 생성을 Pro로 표시하지 않은 채 나열하고 있고, 일본 App Store와 Google Play는 원격 접속을 Pro로 표시합니다. 구입 전에 앱 안의 결제 화면에서 확인하세요.',
        },
        features: {
          id: 'key-features',
          title: '개발자가 밝힌 기능',
          content: [
            '**아래 내용은 모두 App Store 설명, lmmini.com 페이지, 릴리스 노트에서 가져온 것이며 직접 테스트하지 않았습니다.**',
          ],
          items: [
            '**채팅.** 폴더가 있는 대화 기록과 컨텍스트 사용량 표시, 페르소나, 최대 5개 모델의 그룹 채팅, 메모리, 기기 내 채팅 간 의미 검색, 백그라운드 생성. 버전 1.10.14부터 캐릭터가 채팅에서 반응하고 SillyTavern 카드를 가져올 수 있습니다. 1.10.4부터 설정 화면에 Wi-Fi에서 찾은 서버가 표시되고, 채팅은 말풍선 또는 전체 너비 스타일을 고를 수 있습니다.',
            '**모델과 서버.** 기기 내 모델 다운로드와 실행, 사용자 지정 헤더가 있는 맞춤 서버 연결, 휴대폰에서 LM Studio의 모델 관리와 다운로드, LM Studio 채팅 가져오기. 버전 1.10.7에서 Mac과의 직접 Wi-Fi 연결이, 1.10.10에서 어떤 요금제에서든 자체 GGUF 또는 MLX 모델 1개를 가져오는 기능이 추가되었습니다. 1.10.3부터 API 키, 토큰, 서버 헤더는 Keychain 또는 Keystore에 저장됩니다.',
            '**음성과 이미지.** Kokoro 음성 채팅, 1.10.3부터 독일어·러시아어 Piper 음성, ComfyUI와 Automatic1111을 통한 이미지 생성.',
            '**도구와 검색.** SearXNG 웹 검색과 MCP 도구 호출. 버전 1.10.3부터 LM Studio MCP 도구를 Siri와 단축어에서도 쓸 수 있고, 1.11.0부터는 Task 모드가 작업을 위해 웹을 탐색합니다.',
            '**기기.** 버전 1.10.0부터 Apple Watch 앱, 버전 1.10.4부터 지원되는 iOS 26·macOS 26 기기의 Apple Intelligence 채팅, 그리고 Android 앱.',
          ],
          note: '실제로 무엇이 동작하는지는 설치한 빌드가 최종 기준입니다.',
        },
        privacy: {
          id: 'privacy',
          title: '개인정보 처리방침과 데이터 흐름',
          content: [
            '**LM Mini에는 날짜가 다른 두 개의 개인정보 처리방침이 있으며, App Store 개인정보 라벨은 개발자의 신고에 따라 “데이터 수집 없음”입니다.**',
            'App Store에 연결된 방침(neuro9.net, 2025년 8월 16일자)은 앱이 개인 데이터를 외부 서버나 제3자에게 수집·저장·전송하지 않고, 모든 처리가 기기와 로컬 LM Studio 서버 사이에서 이뤄지며, 제3자 분석이나 광고 서비스가 없다고 밝힙니다. 이 방침은 기기 내 모델, Ollama, 원격 접속, 클라우드 제공업체가 등장하기 전의 것입니다.',
            'lmmini.com 방침(2026년 10월 6일자)은 채팅이 기본적으로 로컬에 남고, 일반 채팅은 LM Mini 서버가 아니라 직접 설정한 백엔드로 간다고 밝힙니다. 릴레이는 암호화된 패킷을 전달할 뿐 채팅을 저장하지 않으며, iCloud 동기화와 직접 정한 암호문구로 암호화한 백업은 선택 사항이라고 합니다. 또한 스토어 앱은 Google Firebase에 연결할 수 있고, 정책이 익명이라고 하는 계정 ID와 앱 실행, 플랫폼, 결제 화면 조회, 첫 구매 같은 Firebase Analytics 이벤트를 쓰지만 “채팅 텍스트나 프롬프트는 아님”(취지)이라고 하며, 소스에서 직접 빌드한 버전에는 Firebase 설정이 없다고 합니다.',
            'Google Play의 “데이터 보안” 섹션은 개발자의 신고에 따라 수집되는 데이터도, 제3자와 공유되는 데이터도 없다고 밝힙니다.',
          ],
          callouts: [
            {
              type: 'note',
              text:
                '코어 소스 코드는 공개되어 있지만 개발자에 따르면 Pro 기능과 공식 스토어 빌드에는 비공개 구성요소가 들어 있으며, PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. lmmini.com 방침은 Firebase Analytics를 언급하는데 App Store 라벨은 “데이터 수집 없음”이라고 하므로, 이 리뷰는 두 내용이 어떻게 양립하는지 판단할 수 없습니다. 클라우드 제공업체, 원격 접속, 백업을 쓰는 분은 어떤 데이터가 기기 밖으로 나가는지 앱 안에서 확인하세요.',
            },
          ],
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '이런 분께 적합합니다',
          items: [
            '**이미 LM Studio, Ollama, Jan AI, oMLX를 운영하는 iPhone, iPad, Android 사용자.** 앱 하나로 집의 서버와, 밖에 있을 때의 휴대폰 모델을 함께 다룰 수 있습니다.',
            '**서버 없이 기기 내 모델을 써 보고 싶은 분.** 스타터 모델을 내려받거나 지원되는 기기에서 Apple Intelligence를 쓸 수 있습니다.',
            '**ComfyUI, Automatic1111, MCP 도구를 쓰는 분**으로, 휴대폰 채팅 클라이언트에서 쓰고 싶은 분.',
            '**코드를 직접 읽어 보고 싶은 분.** 무료 코어는 GitHub에서 MIT 라이선스입니다.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'PromptQuorum이 확인하지 못한 사항',
          items: [
            '**실제 사용 동작.** 이 리뷰는 응답 시간을 재거나 오프라인 사용을 테스트하거나 배터리와 저장 공간을 측정하지 않았습니다.',
            '**어떤 빌드가 어떤 기능을 잠그는지.** 스토어 앱이 어떤 Pro 기능을 잠그는지는 확인하지 않았습니다. 무료 스타터 모델 수도 출처마다 다릅니다. GitHub README는 6개, lmmini.com의 문서·다운로드·오픈소스 페이지는 4개, Getting started 페이지는 6개라고 합니다.',
            '**원격 릴레이와 분석.** lmmini.com 방침은 암호화된 릴레이와 채팅 텍스트를 제외한 Firebase Analytics를 설명합니다. PromptQuorum은 경로도 암호화도 테스트하지 않았으며, App Store 라벨은 “데이터 수집 없음”입니다.',
            '**설정의 어려움과 결제 화면 불만.** App Store 리뷰에는 문제가 적혀 있습니다. iOS가 로컬 네트워크 접근을 한 번도 요청하지 않았다(2026년 3월 9일), 데스크톱 보조 앱이 필요하다는 주장에 개발자는 사실이 아니라고 답함(2026년 7월 15일), 구독 안내가 너무 많다는 지적에 개발자는 LM Studio와의 채팅은 무료라고 답함(2026년 8월 10일). Google Play 리뷰에는 로컬 모델이 유료 벽 뒤에 있다는 지적(개발자는 반박, 2026년 10월 6일)과 Pro가 비싸다는 지적(2026년 11월 4일)이 있습니다.',
            '**Mac 빌드.** App Store 소개 페이지는 iPhone, iPad, Mac을 함께 다루지만 lmmini.com은 LM Mini Home을 Mac의 주된 다운로드로 안내합니다. 둘을 비교해 보지는 않았습니다.',
            '**언어.** App Store는 영어만 표시하고, README는 영어, 독일어, 스페인어, 프랑스어, 러시아어, 중국어를 언급하며, 버전 1.11.1에서 덴마크어와 에스페란토가 추가되었습니다.',
            '**평생 이용권.** 약관은 이를 개발자가 앱을 상업적으로 제공하고 유지하는 기간에 연결합니다.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: '경쟁 앱과 대안',
          columns: [
            '앱',
            '플랫폼',
            '가격 / 라이선스',
            '핵심 차이',
          ],
          rows: [
            {
              '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
              '플랫폼': 'iOS, macOS',
              '가격 / 라이선스': '무료 / 비공개 소스',
              '핵심 차이': 'LM Studio 공식 모바일 앱, LM Link(프리뷰)로 Mac에 연결',
            },
            {
              '앱': '[Chapper](/ko/power-local-llm/chapper-review)',
              '플랫폼': 'iOS',
              '가격 / 라이선스': '부분 무료 / 비공개 소스',
              '핵심 차이': 'LM Studio, Ollama, OpenAI 호환 서버용 클라이언트',
            },
            {
              '앱': '[Enchanted](/ko/power-local-llm/enchanted-review)',
              '플랫폼': 'iOS, macOS',
              '가격 / 라이선스': '무료 / Apache 2.0',
              '핵심 차이': '자체 모델이 없는 Ollama 전용 클라이언트',
            },
            {
              '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
              '플랫폼': 'iOS, Android',
              '가격 / 라이선스': '무료 / MIT',
              '핵심 차이': '자체 모델 라이브러리를 갖춘 오픈소스 기기 내 채팅',
            },
            {
              '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
              '플랫폼': 'iOS, Android',
              '가격 / 라이선스': '무료 / MIT',
              '핵심 차이': '기기 내 문서 Q&A를 갖춘 오픈소스 오프라인 채팅',
            },
            {
              '앱': '[AnythingLLM Mobile](/ko/power-local-llm/anythingllm-mobile-review)',
              '플랫폼': 'iOS, Android',
              '가격 / 라이선스': '무료 / MIT',
              '핵심 차이': '로컬 AnythingLLM 워크스페이스에 원격 접속',
            },
          ],
          note:
            '각 행은 각 앱의 소개 페이지를 읽은 PromptQuorum 리뷰를 요약한 것입니다. 경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 지원 플랫폼은 각 앱의 소개 페이지에서 확인하세요. LM Studio 블로그([링크](https://lmstudio.ai/blog/locally-lm-link), 2026년 12월 22일에 읽음)에 따르면 LM Link는 프리뷰 단계이며 LM Studio 계정이 필요합니다.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'LM Mini는 Android에서 작동하나요?',
              a:
                '네. 개발자는 Android 7.0 이상용 Android 앱을 Google Play에서 제공합니다. 2026년 12월 22일 기준 소개 페이지에는 리뷰 50개에 3.7점, 다운로드 “1K+”, 2026년 12월 18일자 업데이트가 표시되어 있었습니다.',
            },
            {
              q: 'LM Mini는 오픈소스인가요?',
              a:
                '개발자에 따르면 일부만 그렇습니다. 무료 코어는 GitHub에서 MIT 라이선스입니다. lmmini.com 페이지는 Pro 기능, LM Mini 이름과 로고, 공식 스토어 빌드의 호스팅 서비스가 독점이라고 밝힙니다.',
            },
            {
              q: 'LM Mini를 LM Studio에 연결하려면 어떻게 하나요?',
              a:
                'lmmini.com 문서에 따르면 LM Studio에서 Developer를 열어 서버를 시작하고 “Serve on Local Network”를 켠 뒤, LM Mini에 http://<컴퓨터의 IP 주소>:1234를 입력합니다. 휴대폰과 컴퓨터가 같은 Wi-Fi에 있어야 하며, 게스트 네트워크는 연결을 막을 수 있고 휴대폰에서는 “localhost”가 작동하지 않습니다. Ollama는 포트 11434를 씁니다.',
            },
            {
              q: 'LM Mini는 Locally AI, LM Link와 어떻게 다른가요?',
              a:
                'Locally AI는 LM Studio가 직접 내놓은 모바일 앱이고, 2026년 6월 4일에 발표된 LM Link는 종단 간 암호화로 이를 컴퓨터와 연결합니다. LM Studio는 이를 프리뷰라고 부르며 LM Studio 계정이 필요합니다. 소개 페이지에 따르면 LM Mini는 Ollama, Jan AI, oMLX에도 연결되며 Pro 등급을 판매합니다. [Locally AI 리뷰](/ko/power-local-llm/locally-ai-review)를 참고하세요.',
            },
            {
              q: 'LM Mini의 Apple Intelligence 채팅은 무엇인가요?',
              a:
                '버전 1.10.4에서 추가된 기능으로, 지원되는 iOS 26·macOS 26 기기에서 다운로드 없이 기기에 내장된 모델과 채팅합니다. 내려받은 모델이나 직접 운영하는 서버와는 별개입니다.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '결론',
          content:
            'LM Mini는 iPhone, iPad, Android, Mac용의 기능이 풍부한 채팅 클라이언트로, “로컬”을 하나의 스펙트럼으로 다룹니다. 휴대폰의 모델, 내 컴퓨터의 모델, 그곳으로 가는 원격 경로, 선택형 클라우드 API입니다. App Store 버전 기록에는 최근 25개 릴리스가 2026년 9월 8일부터 12월 20일까지 나열되어 있습니다. 출처에 따르면 공개된 MIT 코어와 문서화된 Free와 Pro 구분은 강점입니다. 한계는 Pro 기능과 스토어 빌드에 들어 있는 비공개 구성요소, 2025년 8월자 App Store 연결 개인정보 방침, “데이터 수집 없음” 라벨과 나란히 있는 Firebase Analytics 언급, 설정과 결제 화면 불만을 전하는 리뷰입니다. 이미 LM Studio, Ollama, Jan AI를 운영하는 독자에게 맞습니다. 완전한 오픈소스 기기 내 앱을 찾는다면 [Private Mind](/ko/power-local-llm/private-mind-review)나 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)를, LM Studio의 공식 모바일 앱을 원한다면 [Locally AI 리뷰](/ko/power-local-llm/locally-ai-review)를 보세요.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[App Store의 LM Mini](https://apps.apple.com/us/app/lm-mini/id6751125309) — 설명, 버전 기록, 앱 내 구입, 개인정보 라벨, 평점과 리뷰(2026년 12월 22일에 읽음). 가격과 소개 문구를 위해 독일, 프랑스, 스페인, 일본, 한국, 브라질 스토어도 읽었습니다.',
            '[Apple의 LM Mini 조회 데이터](https://itunes.apple.com/lookup?id=6751125309&country=us) — 버전, 출시일, 지원 기기, 파일 크기(2026년 12월 22일에 읽음).',
            '[Google Play의 LM Mini](https://play.google.com/store/apps/details?id=net.neuro9.lmmini&hl=ko) — 소개 페이지, “데이터 보안” 섹션, 리뷰(2026년 12월 22일에 읽음).',
            '[lmmini.com 오픈소스 페이지](https://lmmini.com/open-source.html) — 무료 코어와 Pro 기능, 라이선스 범위(2026년 12월 22일에 읽음).',
            '[lmmini.com 개인정보 처리방침](https://lmmini.com/privacy.html)(2026년 10월 6일자)과 [약관](https://lmmini.com/terms.html) — 데이터 흐름, Firebase, 릴레이, 평생 이용권 문구(2026년 12월 22일에 읽음).',
            '[lmmini.com 다운로드 페이지](https://lmmini.com/download.html)와 [시작하기 문서](https://lmmini.com/docs/getting-started.html) — 플랫폼, Mac·Windows 다운로드, LM Studio 연결 단계(2026년 12월 22일에 읽음).',
            '[GitHub의 LM Mini](https://github.com/slim-elephant/lm-mini) — README, 라이선스, 릴리스(2026년 12월 22일에 읽음).',
            '[neuro9.net의 LM Mini 개인정보 처리방침](https://neuro9.net/LMMini/privacy.html) — App Store에 연결된 방침, 2025년 8월 16일자.',
            '[iPhone과 iPad의 LM Link(LM Studio 블로그)](https://lmstudio.ai/blog/locally-lm-link) — Locally AI와 LM Link(2026년 12월 22일에 읽음).',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 읽을거리',
          items: [
            '[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — LM Studio 공식 모바일 앱, LM Link로 컴퓨터에 연결.',
            '[Chapper 리뷰](/ko/power-local-llm/chapper-review) — LM Studio와 Ollama 서버용 부분 무료 iPhone·iPad 클라이언트.',
            '[Enchanted 리뷰](/ko/power-local-llm/enchanted-review) — iPhone과 Mac용 무료 Apache 2.0 라이선스 Ollama 클라이언트.',
            '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈소스 기기 내 채팅 클라이언트.',
            '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone과 Android용 무료 MIT 라이선스 오프라인 채팅 앱.',
            '[AnythingLLM Mobile 리뷰](/ko/power-local-llm/anythingllm-mobile-review) — 로컬 AnythingLLM 워크스페이스용 모바일 클라이언트.',
            '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — LM Mini가 연결하는 데스크톱 앱.',
            '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — LM Mini가 쓸 수 있는 로컬 모델 서버.',
            '[2026년 iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — 더 넓은 iPhone 모음.',
            '[Phantasm 리뷰](/ko/power-local-llm/phantasm-review) — 직접 운영하는 Ollama, vLLM, llama.cpp 서버용 무료 iPhone 채팅 클라이언트로, 개발자에 따르면 계정이 필요 없습니다.',
          ],
        },
      },
    },
}
