// LocalMind Review: Free Android and iPhone Chat App for On-Device and Self-Hosted Models
// Slug: localmind-review
// Companion to: enchanted-review, pocketpal-ai-review, lm-playground-review, private-mind-review,
// best-local-llm-apps-android-2026, best-local-llm-apps-iphone-2026
// Sources: Google Play listing, App Store listing, public GitHub repository (README, MIT license, releases),
// privacy policy and developer site, all re-checked 2026-12-18 — no hands-on testing.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const st = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'),
  es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-en.webp',
    title: 'LocalMind Review: Free Chat App for On-Device and Self-Hosted Models',
    seoTitle: 'LocalMind Review: Free Android and iPhone LLM Chat App',
    intro:
      'LocalMind is a free, MIT-licensed chat app for Android and iPhone by the independent developer [Abdul Momin Sakib](https://momin.pro). It sends prompts to a model on the phone or to a server or provider you choose: Ollama, LM Studio, OpenRouter, or any OpenAI-compatible endpoint. This review is based on the [Google Play listing](https://play.google.com/store/apps/details?id=pro.momin.localmind), the [App Store listing](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480), the [privacy policy](https://momin.pro/privacy-policy-localmind), and the public [GitHub repository](https://github.com/abdulmominsakib/localmind); PromptQuorum has not tested the app hands-on.',
    metaDescription:
      'LocalMind app review: free MIT-licensed Android and iPhone chat for on-device models, Ollama and LM Studio. Code on GitHub, privacy, limits.',
    twitterDescription:
      'LocalMind review: an open-source Android and iPhone chat app for on-device models and your own Ollama or LM Studio server, plus MCP tools and open questions.',
    audience:
      'Android and iPhone users who want a free, open-source chat app for local or self-hosted language models, and who need to know which backends it supports, what stays on the device, and what the sources do not confirm.',
    readTime: '10 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LocalMind review',
    targetKeywords: [
      'localmind app review',
      'localmind github',
      'localmind ollama android',
      'ollama client for iphone',
      'lm studio mobile app',
      'open source local llm app android ios',
      'run llm on phone offline',
      'mcp client android app',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind is a free, MIT-licensed chat app for Android and iPhone that runs small models on the phone or connects to Ollama, LM Studio, OpenRouter or any OpenAI-compatible server.** The iPhone build is version 1.13.1; the newest Android release on GitHub is 1.12.2.',
    quickAnswerTop: {
      en: {
        question: 'Is LocalMind free, open source, and private?',
        answer:
          'Per its listings and repository, yes: the app is free with no ads or purchases shown, the code is under the MIT license, and both stores declare that no data is collected. Chat requests go directly to the server or provider you configure; model downloads and optional features such as web search, MCP tools or sync also use the network.',
        bullets: [
          'Free on [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) and the [App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480); APK and source on [GitHub](https://github.com/abdulmominsakib/localmind).',
          'Backends: on-device GGUF and LiteRT models, Ollama, LM Studio, OpenRouter, Requesty, Standard Compute, and OpenAI-compatible servers.',
          'Chat extras: reasoning display, voice, file and photo attachments, a document library, memory, personas, optional web search, and MCP tools.',
          `Store signals as checked on 18 December 2026: 10K+ Google Play downloads at 4.6 stars from 506 reviews, 4.4 stars from 27 US App Store ratings, ${st.en('localmind')} GitHub stars.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is LocalMind?', anchor: 'what-is-localmind' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'How to Get Started', anchor: 'getting-started' },
      { label: 'Which Models and Servers Can It Use?', anchor: 'backends' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMind turns an Android phone or iPhone into one chat front end for small on-device models, your own Ollama or LM Studio server, and cloud models reached with your own key.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from a store, choose where the model runs, and chat without creating an account; your prompts go to the server or provider you pick, and optional web search or MCP tools pass parts of them on.',
          },
        ],
        items: [
          'Developer: Abdul Momin Sakib, an independent Flutter developer; the public repository dates from April 2026 and the README credits 13 contributors, so the project is young.',
          'Platforms: Android and iPhone, installed from Google Play or the App Store; an APK is also attached to each GitHub release.',
          'Recency: last source update on 15 December 2026. The App Store lists 1.13.1 (11 December 2026); the newest GitHub release is 1.12.2 (6 December 2026), and Google Play shows an update on the same day.',
          'Models: small GGUF and LiteRT models on the device, or any model your server or provider exposes.',
          'Open question: the privacy policy is dated April 2026 and does not cover the newer features; see the verification list below.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the Google Play and App Store listings, the privacy policy, the developer site, and the public GitHub repository (README, license, releases, and release notes). PromptQuorum has not tested or benchmarked the app.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'What Is LocalMind?',
        content: [
          '**LocalMind is a Flutter-built chat app that sends your prompts either to a model on the phone or to a server or provider you choose.** According to the [README](https://github.com/abdulmominsakib/localmind), on-device models are GGUF files run through llama.cpp and LiteRT models such as Gemma, while remote options include [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/), [OpenRouter](https://openrouter.ai/), and [Requesty](https://www.requesty.ai/).',
          'The developer, Abdul Momin Sakib, lists LocalMind on his [portfolio site](https://momin.pro) and publishes it on both stores as "LocalMind: Ollama & LM Studio". Google Play shows the publisher name uixxy, with momin.pro as the developer website and the same privacy policy. Other products may share the name LocalMind; this review covers only the app with the Android package name pro.momin.localmind.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**LocalMind is a store app: install it from Google Play or the App Store, or sideload the APK from GitHub.** The source code lives in the same repository as the releases.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'Android',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (free); Android 8.0 or later per the build file',
          },
          {
            'Platform': 'iPhone / iPad',
            'Where to get it': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (free; iOS or iPadOS 17.6 or later)',
          },
          {
            'Platform': 'Mac (Apple silicon)',
            'Where to get it': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (macOS 14.6 or later)',
          },
          {
            'Platform': 'Android APK',
            'Where to get it': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[momin.pro](https://momin.pro) (developer portfolio)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[Privacy Policy for LocalMind](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'Platform': 'Source code',
            'Where to get it': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'The App Store lists 1.13.1, updated on 11 December 2026, and also lists Apple Vision (visionOS 1.3 or later); the newest GitHub release is 1.12.2 (build 102), published on 6 December 2026; Google Play shows an update on 6 December 2026 without a version number. The Android minimum comes from the build file (minSdk 26). No dedicated product website was found: the developer link on Google Play leads to the portfolio above and the repository has no homepage field.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**Setup follows the order described in the README and store listings; PromptQuorum has not run these steps.**',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Install LocalMind from Google Play or the App Store; no account is mentioned in any of the sources.',
          },
          {
            title: 'Choose where the model runs',
            whyItMatters: 'Download a model to the phone for offline use, or add your server or API key. For a computer on your network, enter its LAN IP address, not localhost: for Ollama set OLLAMA_HOST=0.0.0.0, in LM Studio turn on "Serve on Local Network". Ollama\'s local API requires no authentication, so keep it on a trusted network; LM Studio recommends enabling authentication.',
          },
          {
            title: 'Chat, attach, or dictate',
            whyItMatters: 'Start a chat, attach photos or files for vision-capable models, or dictate a prompt; temporary chats run in memory and are not saved to history.',
          },
          {
            title: 'Optionally connect MCP tools',
            whyItMatters: 'MCP servers can be switched on globally or per chat; the README says to use a model that supports tool calls. Leave them off to keep the model to plain conversation.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: 'Which Models and Servers Can It Use?',
        itemHeadings: true,
        columns: ['Backend', 'Type', 'Notes'],
        rows: [
          {
            'Backend': 'On-device',
            'Type': 'Offline',
            'Notes': 'GGUF via llama.cpp, LiteRT models, Apple MLX on iPhone, and the built-in system model (Gemini Nano or Apple Foundation Models) on supported phones',
          },
          {
            'Backend': 'Ollama',
            'Type': 'Local or cloud',
            'Notes': 'Your own server; the README says Ollama Cloud is also supported',
          },
          {
            'Backend': 'LM Studio',
            'Type': 'Local',
            'Notes': 'Includes the LM Studio model catalog',
          },
          {
            'Backend': 'OpenRouter / Requesty / Standard Compute',
            'Type': 'Cloud',
            'Notes': 'Bring your own API key',
          },
          {
            'Backend': 'OpenAI-compatible',
            'Type': 'Local or cloud',
            'Notes': 'llama.cpp server, vLLM, LocalAI, Jan, and similar',
          },
        ],
        note: 'Source: the README "Supported Backends" table; MLX and built-in system model support come from the 1.8.2 release notes, and the two system model names from the app\'s source code. The README names Gemma, Qwen, and DeepSeek R1 as example on-device models; no complete model list was found.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the README, the store texts, or the GitHub and App Store release notes; none has been independently tested.**',
        ],
        items: [
          '**Chat basics.** Streaming replies, markdown with syntax-highlighted code, LaTeX math, collapsible reasoning logs for models such as DeepSeek R1, edit-and-regenerate, alternative replies, saved prompts, and suggested follow-ups.',
          '**Voice.** Speech-to-text dictation, voice conversations, and text-to-speech with adjustable speed and background play. The iPhone 1.13.1 notes add a Voice screen with on-device Kokoro voices.',
          '**Attachments and export.** Photos, documents, and other files; for on-device models that cannot see images, the app reads text and objects in a photo on the phone (ML Kit). Chats export to Markdown or PDF.',
          '**MCP tools.** Local or remote MCP servers with global and per-chat toggles; version 1.9.0 added parallel MCP tool calls in on-device Gemma sessions.',
          '**Personas and parameters.** Custom system prompts, adjustable temperature, top_p, token limit, and context size, and model swapping in the middle of a conversation.',
          '**Background generation.** Added in 1.9.0: replies keep streaming when you switch chats.',
          '**History, backup, and sync.** Searchable local history with folders, pinning, and tags, a backup archive, optional end-to-end encrypted sync to an S3 bucket you control, and an interface in at least 15 languages.',
          '**Web search.** Off by default; it uses SearXNG, Brave Search, or Tavily, reads the top pages, and gives the model cited results (added in version 1.11).',
          '**Library and memory.** Import text, Markdown, code, and PDF files that chats can search on the phone, and keep memories across chats (added in version 1.12.0).',
          '**Model manager.** Search Hugging Face, add a model from a URL, or import GGUF and LiteRT files, with background downloads you can pause (added in version 1.11).',
          '**Local API and images.** On Android the app can serve a loaded model to other apps through an OpenAI-compatible endpoint; replies can also include pictures drawn by your own Stable Diffusion server.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**The privacy claims agree across the sources: the policy says LocalMind uses no analytics or tracking tools and has no central server, Google Play\'s Data safety section declares "No data collected" and "No data shared with third parties," and the App Store privacy label reads "Data Not Collected."** The [privacy policy](https://momin.pro/privacy-policy-localmind) states that conversations, settings, and personas stay on the device.',
          'Requests go directly to the server or provider you configure: the policy says local-server traffic never leaves your network, while for cloud providers keys and requests go straight to the provider, which handles them under its own terms.',
          'Some optional features send data out. A web search goes to the search service you set up, and cloud providers receive your messages. The Local API guide for Android says HTTP traffic from other devices is not encrypted, so use it only on a trusted network and avoid port forwarding.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The source code is public, so these claims can be checked by anyone who builds the app, but PromptQuorum has not audited the code or the network traffic.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'Free and open source',
            'What it means in real use': 'No account or subscription, and the MIT-licensed code can be read and built.',
            'Limitation / caveat': 'One main developer and a repository from April 2026; the sources state no support commitment.',
          },
          {
            'Benefit': 'Three ways to run a model',
            'What it means in real use': 'Use the phone, a home server, or a cloud key from the same app and switch mid-chat.',
            'Limitation / caveat': 'On-device quality depends on the phone and model; remote modes need a reachable server or key.',
          },
          {
            'Benefit': 'Fast release pace',
            'What it means in real use': 'GitHub shows eight releases from 9 September to 6 December 2026.',
            'Limitation / caveat': 'iPhone and Android can be on different versions at the same time.',
          },
          {
            'Benefit': 'MCP tool support',
            'What it means in real use': 'Models can call tools exposed by MCP servers you connect.',
            'Limitation / caveat': 'The README mentions file access, web APIs, and shell actions as examples; enable only servers you trust.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Owners of an Ollama or LM Studio server** who want a phone front end for it.',
          '**People who want small-model chat on the phone** without creating an account.',
          '**Tinkerers who want MCP tools on a phone** and prefer an app whose source they can read.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on performance.** PromptQuorum did not run the app, so speed, battery use, and answer quality are not assessed.',
          '**Whether both platforms match.** The App Store is at 1.13.1, while the newest GitHub APK is 1.12.2; the sources do not say when Android gets the 1.13 Voice screen.',
          '**Which database stores chats.** The privacy policy names Hive CE, while the README and the app\'s dependency file name ObjectBox.',
          '**Whether the policy covers newer features.** It is dated 1 April 2026 and does not mention on-device models, MCP tools, web search, or S3 sync.',
          '**No Windows or Linux build.** The App Store lists Macs with Apple silicon, but no Windows or Linux download is offered.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[Enchanted](/power-local-llm/enchanted-review)',
            'Platforms': 'macOS, iOS',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Minimal Ollama client with no inference engine of its own',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'On-device chat client with its own model library',
          },
          {
            'App': '[LM Playground](/power-local-llm/lm-playground-review)',
            'Platforms': 'Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'llama.cpp app with document Q&A and dictation',
          },
          {
            'App': '[Private Mind](/power-local-llm/private-mind-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Offline chat on ExecuTorch with document Q&A',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license, and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is there a desktop version?',
            a: 'There is no Windows or Linux download. The App Store lists Macs with Apple silicon (macOS 14.6 or later), and the README lists a split-view layout for large screens. You can also reach Ollama or LM Studio on a desktop from the phone.',
          },
          {
            q: 'How do I reach my home server when I am away?',
            a: 'The sources describe no built-in remote access. You need your own secure network path, such as a VPN; do not expose an Ollama server without authentication to the internet.',
          },
          {
            q: 'Does it work with reasoning models?',
            a: 'The README describes collapsible reasoning logs for models such as DeepSeek R1, and the 1.9.0 notes add an option to omit temperature and top_p for reasoning models that reject them.',
          },
          {
            q: 'What happens to my chats if I delete the app?',
            a: 'The policy says there is no central server, so conversations are gone unless you backed them up or had enabled S3 sync; the README describes export and import of a backup archive.',
          },
          {
            q: 'Where is the LocalMind source code on GitHub?',
            a: 'The full code is in the [LocalMind repository](https://github.com/abdulmominsakib/localmind) on GitHub under the MIT license.',
          },
          {
            q: 'Does LocalMind work offline?',
            a: 'Yes, for on-device models: according to the App Store listing, they need no connection once a model has been downloaded. Server, cloud, and web search features need a network.',
          },
          {
            q: 'How do I connect LocalMind to Ollama?',
            a: 'On the computer, set OLLAMA_HOST=0.0.0.0. In LocalMind, enter the computer\'s LAN IP address with port 11434, not localhost. Keep the server on a trusted network.',
          },
          {
            q: 'Can LocalMind read my documents or search the web?',
            a: 'Yes, per the release notes: version 1.12.0 added a Library for text, Markdown, code, and PDF files, and version 1.11 added optional web search through SearXNG, Brave Search, or Tavily, which is off by default.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LocalMind is a free, MIT-licensed way to chat with small on-device models or with your own Ollama, LM Studio, or OpenRouter setup from Android or iPhone, with MCP tools, voice, documents, and optional web search on top, and its public repository means its privacy claims can in principle be checked. Against that, it is a young project with one main developer, iPhone and Android versions can differ, and its privacy policy does not mention the newer features. It suits people who already run a server or want one app for several backends; those who only want offline chat can compare [PocketPal AI](/power-local-llm/pocketpal-ai-review), and iPhone users who only need an Ollama front end can look at [Enchanted](/power-local-llm/enchanted-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LocalMind on Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) — description, developer link, download count, rating, Data safety section, and update date.',
          '[LocalMind on the App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — description, version, release notes, requirements, ratings, and privacy label.',
          '[LocalMind on GitHub](https://github.com/abdulmominsakib/localmind) — README, MIT license, releases, release notes, and build file.',
          '[Privacy Policy for LocalMind](https://momin.pro/privacy-policy-localmind) — data-handling and storage statements, effective 1 April 2026.',
          '[Abdul Momin Sakib](https://momin.pro) — developer portfolio that lists LocalMind.',
          '[LocalMind Local API guide](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — the Android local server and its network warning.',
          '[Ollama FAQ](https://docs.ollama.com/faq) — the OLLAMA_HOST setting.',
          '[Ollama authentication](https://docs.ollama.com/api/authentication) — Ollama\'s local API requires no authentication.',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — network access and authentication advice.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Enchanted Review](/power-local-llm/enchanted-review) — a minimal Ollama client for iPhone and Mac.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
          '[LM Playground Review](/power-local-llm/lm-playground-review) — a free llama.cpp chat app for Android.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app with document Q&A.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026) — the broader Android roundup.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
          '[Local AI on Android Guide](/power-local-llm/local-ai-on-android-guide) — how to run a local LLM on a phone or use it as a client.',
          '[Local AI on iPhone Guide](/power-local-llm/local-ai-on-iphone-guide) — the iPhone options, including apps that connect to Ollama.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LocalMind Review: Free Chat App for On-Device and Self-Hosted Models',
      description:
        'LocalMind app review: free MIT-licensed Android and iPhone chat for on-device models, Ollama and LM Studio. Code on GitHub, privacy, limits.',
      url: 'https://www.promptquorum.com/power-local-llm/localmind-review',
      inLanguage: 'en',
      datePublished: '2026-10-17',
      dateModified: '2026-12-18',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Android and iPhone users evaluating a free, open-source chat app for local and self-hosted LLMs' },
      about: [
        { '@type': 'Thing', name: 'LocalMind' },
        { '@type': 'Thing', name: 'Ollama' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Model Context Protocol' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/localmind-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LocalMind Review', item: 'https://www.promptquorum.com/power-local-llm/localmind-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-de.webp',
    title: 'LocalMind-Rezension: Kostenlose Chat-App für lokale und selbst gehostete Modelle',
    seoTitle: 'LocalMind-Rezension: Gratis-Chat-App für Android/iPhone',
    intro:
      'LocalMind ist eine kostenlose, MIT-lizenzierte Chat-App für Android und iPhone des unabhängigen Entwicklers [Abdul Momin Sakib](https://momin.pro). Sie schickt Eingaben an ein Modell auf dem Smartphone oder an einen Server bzw. Anbieter Ihrer Wahl: Ollama, LM Studio, OpenRouter oder jeden OpenAI-kompatiblen Endpunkt. Diese Rezension stützt sich auf den [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=pro.momin.localmind), den [App-Store-Eintrag](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480), die [Datenschutzerklärung](https://momin.pro/privacy-policy-localmind) und das öffentliche [GitHub-Repository](https://github.com/abdulmominsakib/localmind); PromptQuorum hat die App nicht selbst getestet.',
    metaDescription:
      'LocalMind-Rezension: kostenlose Chat-App (MIT) für Android und iPhone mit lokalen Modellen, Ollama, LM Studio und OpenRouter. Datenschutz, Grenzen.',
    twitterDescription:
      'LocalMind-Rezension: eine quelloffene Chat-App für Android und iPhone mit Modellen auf dem Gerät oder Ihrem Ollama-/LM-Studio-Server, dazu MCP-Tools und offene Fragen.',
    audience:
      'Android- und iPhone-Nutzer, die eine kostenlose, quelloffene Chat-App für lokale oder selbst gehostete Sprachmodelle suchen und wissen müssen, welche Backends sie unterstützt, was auf dem Gerät bleibt und was die Quellen nicht bestätigen.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LocalMind Rezension',
    targetKeywords: [
      'localmind app test',
      'localmind ollama android',
      'ollama client für iphone',
      'lm studio mobile app',
      'open source lokale llm app android ios',
      'llm auf dem handy offline ausführen',
      'mcp client android app',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind ist eine kostenlose, MIT-lizenzierte Chat-App für Android und iPhone, die kleine Modelle auf dem Smartphone ausführt oder sich mit Ollama, LM Studio, OpenRouter oder einem OpenAI-kompatiblen Server verbindet.** Die iPhone-Version ist 1.13.1; das neueste Android-Release auf GitHub ist 1.12.2.',
    quickAnswerTop: {
      de: {
        question: 'Ist LocalMind kostenlos, quelloffen und privat?',
        answer:
          'Laut Einträgen und Repository ja: Die App ist kostenlos, es werden keine Werbung und keine Käufe angezeigt, der Code steht unter der MIT-Lizenz, und beide Stores geben an, dass keine Daten erhoben werden. Chat-Anfragen gehen direkt an den eingerichteten Server oder Anbieter; auch Modell-Downloads und optionale Funktionen wie Websuche, MCP-Tools oder Sync nutzen das Netzwerk.',
        bullets: [
          'Kostenlos bei [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) und im [App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480); APK und Quellcode auf [GitHub](https://github.com/abdulmominsakib/localmind).',
          'Backends: GGUF- und LiteRT-Modelle auf dem Gerät, Ollama, LM Studio, OpenRouter, Requesty, Standard Compute und OpenAI-kompatible Server.',
          'Chat-Extras: Anzeige des Denkprozesses, Sprache, Datei- und Foto-Anhänge, Dokumentbibliothek, Erinnerungen, Personas, optionale Websuche und MCP-Tools.',
          `Store-Signale, geprüft am 18. Dezember 2026: über 10K Downloads bei Google Play mit 4,6 Sternen aus 506 Bewertungen, 4,4 Sterne aus 27 Bewertungen im US-App-Store, ${st.de('localmind')} GitHub-Sterne.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist LocalMind?', anchor: 'what-is-localmind' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'So gelingt der Einstieg', anchor: 'getting-started' },
      { label: 'Welche Modelle und Server lassen sich nutzen?', anchor: 'backends' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Abwägungen: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMind macht aus einem Android-Smartphone oder iPhone eine gemeinsame Chat-Oberfläche für kleine Modelle auf dem Gerät, Ihren eigenen Ollama- oder LM-Studio-Server und Cloud-Modelle mit eigenem Schlüssel.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App aus einem Store, legen fest, wo das Modell läuft, und chatten ohne Konto. Ihre Eingaben gehen an den gewählten Server oder Anbieter; optionale Websuche oder MCP-Tools geben Teile davon weiter.',
          },
        ],
        items: [
          'Entwickler: Abdul Momin Sakib, ein unabhängiger Flutter-Entwickler; das öffentliche Repository stammt vom April 2026 und das README nennt 13 Mitwirkende, das Projekt ist also jung.',
          'Plattformen: Android und iPhone, Installation über Google Play oder den App Store; an jedem GitHub-Release hängt außerdem eine APK.',
          'Aktualität: letzte Quellcode-Änderung am 15. Dezember 2026. Der App Store führt 1.13.1 (11. Dezember 2026); das neueste GitHub-Release ist 1.12.2 (6. Dezember 2026), und Google Play zeigt ein Update vom selben Tag.',
          'Modelle: kleine GGUF- und LiteRT-Modelle auf dem Gerät oder jedes Modell, das Ihr Server oder Anbieter bereitstellt.',
          'Offene Frage: Die Datenschutzerklärung stammt vom April 2026 und deckt die neueren Funktionen nicht ab; siehe die Liste der nicht überprüften Punkte weiter unten.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die Einträge bei Google Play und im App Store, die Datenschutzerklärung, die Entwickler-Website und das öffentliche GitHub-Repository (README, Lizenz, Releases und Release Notes). PromptQuorum hat die App weder getestet noch Benchmarks durchgeführt.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'Was ist LocalMind?',
        content: [
          '**LocalMind ist eine mit Flutter entwickelte Chat-App, die Ihre Eingaben entweder an ein Modell auf dem Smartphone oder an einen Server bzw. Anbieter Ihrer Wahl schickt.** Laut [README](https://github.com/abdulmominsakib/localmind) sind die Modelle auf dem Gerät GGUF-Dateien, die über llama.cpp laufen, sowie LiteRT-Modelle wie Gemma; als entfernte Optionen nennt es [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/), [OpenRouter](https://openrouter.ai/) und [Requesty](https://www.requesty.ai/).',
          'Der Entwickler Abdul Momin Sakib führt LocalMind auf seiner [Portfolio-Website](https://momin.pro) und veröffentlicht die App in beiden Stores als „LocalMind: Ollama & LM Studio“. Google Play zeigt den Anbieternamen uixxy, mit momin.pro als Entwickler-Website und derselben Datenschutzerklärung. Andere Produkte könnten ebenfalls den Namen LocalMind tragen; diese Rezension behandelt nur die App mit dem Android-Paketnamen pro.momin.localmind.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**LocalMind ist eine Store-App: Installieren Sie sie über Google Play oder den App Store oder laden Sie die APK von GitHub.** Der Quellcode liegt im selben Repository wie die Releases.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'Android',
            'Bezugsquelle': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (kostenlos); Android 8.0 oder neuer laut Build-Datei',
          },
          {
            'Plattform': 'iPhone / iPad',
            'Bezugsquelle': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (kostenlos; ab iOS bzw. iPadOS 17.6)',
          },
          {
            'Plattform': 'Mac (Apple Silicon)',
            'Bezugsquelle': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (ab macOS 14.6)',
          },
          {
            'Plattform': 'Android-APK',
            'Bezugsquelle': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[momin.pro](https://momin.pro) (Portfolio des Entwicklers)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[Datenschutzerklärung für LocalMind](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'Plattform': 'Quellcode',
            'Bezugsquelle': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'Der App Store führt 1.13.1 mit Update vom 11. Dezember 2026 und nennt außerdem Apple Vision (ab visionOS 1.3); das neueste GitHub-Release ist 1.12.2 (Build 102), veröffentlicht am 6. Dezember 2026; Google Play zeigt ein Update vom 6. Dezember 2026 ohne Versionsnummer. Die Android-Mindestversion stammt aus der Build-Datei (minSdk 26). Eine eigene Produkt-Website wurde nicht gefunden: Der Entwicklerlink bei Google Play führt zum oben genannten Portfolio, und das Repository hat kein Homepage-Feld.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Einrichtung folgt der Reihenfolge aus README und Store-Einträgen; PromptQuorum hat diese Schritte nicht selbst ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Installieren Sie LocalMind über Google Play oder den App Store; ein Konto wird in keiner der Quellen erwähnt.',
          },
          {
            title: 'Festlegen, wo das Modell läuft',
            whyItMatters: 'Laden Sie ein Modell für die Offline-Nutzung auf das Smartphone, oder tragen Sie Ihren Server bzw. API-Schlüssel ein. Für einen Rechner in Ihrem Netzwerk geben Sie dessen LAN-IP-Adresse ein, nicht localhost: Bei Ollama setzen Sie OLLAMA_HOST=0.0.0.0, in LM Studio aktivieren Sie „Serve on Local Network“. Die lokale API von Ollama verlangt keine Authentifizierung, halten Sie sie daher in einem vertrauenswürdigen Netzwerk; LM Studio empfiehlt, die Authentifizierung zu aktivieren.',
          },
          {
            title: 'Chatten, anhängen oder diktieren',
            whyItMatters: 'Starten Sie einen Chat, hängen Sie Fotos oder Dateien für Modelle mit Bildverständnis an oder diktieren Sie Ihre Eingabe; temporäre Chats laufen im Arbeitsspeicher und landen nicht im Verlauf.',
          },
          {
            title: 'Optional MCP-Tools verbinden',
            whyItMatters: 'MCP-Server lassen sich global oder pro Chat einschalten; laut README sollten Sie dafür ein Modell mit Tool-Aufrufen verwenden. Lassen Sie sie aus, damit das Modell bei reiner Konversation bleibt.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: 'Welche Modelle und Server lassen sich nutzen?',
        itemHeadings: true,
        columns: ['Backend', 'Art', 'Hinweise'],
        rows: [
          {
            'Backend': 'Auf dem Gerät',
            'Art': 'Offline',
            'Hinweise': 'GGUF über llama.cpp, LiteRT-Modelle, Apple MLX auf dem iPhone und auf unterstützten Smartphones das eingebaute Systemmodell (Gemini Nano oder Apple Foundation Models)',
          },
          {
            'Backend': 'Ollama',
            'Art': 'Lokal oder Cloud',
            'Hinweise': 'Ihr eigener Server; laut README wird auch Ollama Cloud unterstützt',
          },
          {
            'Backend': 'LM Studio',
            'Art': 'Lokal',
            'Hinweise': 'Enthält den Modellkatalog von LM Studio',
          },
          {
            'Backend': 'OpenRouter / Requesty / Standard Compute',
            'Art': 'Cloud',
            'Hinweise': 'Eigener API-Schlüssel erforderlich',
          },
          {
            'Backend': 'OpenAI-kompatibel',
            'Art': 'Lokal oder Cloud',
            'Hinweise': 'llama.cpp-Server, vLLM, LocalAI, Jan und ähnliche',
          },
        ],
        note: 'Quelle: die Tabelle „Supported Backends“ im README; MLX und die Unterstützung des eingebauten Systemmodells stammen aus den Release Notes zu 1.8.2, die Namen der beiden Systemmodelle aus dem Quellcode der App. Das README nennt Gemma, Qwen und DeepSeek R1 als Beispielmodelle auf dem Gerät; eine vollständige Modellliste wurde nicht gefunden.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt aus dem README, den Store-Texten oder den Release Notes auf GitHub und im App Store; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Chat-Grundlagen.** Streaming-Antworten, Markdown mit farbig hervorgehobenem Code, LaTeX-Formeln, einklappbare Denkprotokolle für Modelle wie DeepSeek R1, Bearbeiten und Neu generieren, alternative Antworten, gespeicherte Prompts und vorgeschlagene Folgefragen.',
          '**Sprache.** Diktat per Spracherkennung, Sprachgespräche und Vorlesen mit einstellbarer Geschwindigkeit und Wiedergabe im Hintergrund. Die Notes zu 1.13.1 für das iPhone ergänzen einen Sprachbildschirm mit Kokoro-Stimmen auf dem Gerät.',
          '**Anhänge und Export.** Fotos, Dokumente und andere Dateien; bei Modellen auf dem Gerät ohne Bildverständnis liest die App Text und Objekte eines Fotos auf dem Smartphone aus (ML Kit). Chats lassen sich als Markdown oder PDF exportieren.',
          '**MCP-Tools.** Lokale oder entfernte MCP-Server mit globalen und chatbezogenen Schaltern; Version 1.9.0 brachte parallele MCP-Tool-Aufrufe in Gemma-Sitzungen auf dem Gerät.',
          '**Personas und Parameter.** Eigene System-Prompts, einstellbare Werte für temperature, top_p, Token-Limit und Kontextgröße sowie Modellwechsel mitten im Gespräch.',
          '**Generierung im Hintergrund.** Neu in 1.9.0: Antworten laufen weiter, wenn Sie den Chat wechseln.',
          '**Verlauf, Backup und Sync.** Durchsuchbarer lokaler Verlauf mit Ordnern, Anheften und Tags, ein Backup-Archiv, optionale Ende-zu-Ende-verschlüsselte Synchronisation mit einem S3-Bucket unter Ihrer Kontrolle und eine Oberfläche in mindestens 15 Sprachen.',
          '**Websuche.** Standardmäßig aus; sie nutzt SearXNG, Brave Search oder Tavily, liest die obersten Seiten und gibt dem Modell Ergebnisse mit Quellenangaben (neu in Version 1.11).',
          '**Bibliothek und Erinnerungen.** Importieren Sie Text-, Markdown-, Code- und PDF-Dateien, die Chats auf dem Smartphone durchsuchen können, und behalten Sie Erinnerungen über Chats hinweg (neu in Version 1.12.0).',
          '**Modellverwaltung.** Hugging Face durchsuchen, ein Modell per URL hinzufügen oder GGUF- und LiteRT-Dateien importieren, mit pausierbaren Downloads im Hintergrund (neu in Version 1.11).',
          '**Lokale API und Bilder.** Unter Android kann die App ein geladenes Modell über einen OpenAI-kompatiblen Endpunkt für andere Apps bereitstellen; Antworten können außerdem Bilder enthalten, die Ihr eigener Stable-Diffusion-Server erzeugt.',
          '**Oberflächensprache und Vorlesestimmen.** Die [Übersetzungsdateien](https://github.com/abdulmominsakib/localmind/tree/main/lib/l10n) enthalten Deutsch, in den Einstellungen lässt sich die Sprache wählen oder vom Gerät übernehmen. Die Übersetzung ist aber lückenhaft: Am 18. Dezember 2026 war in Version 1.12.2 und im main-Zweig in der deutschen Datei mehr als die Hälfte der Texte ab drei Wörtern noch wortgleich mit dem Englischen. Die Stimmen zum Herunterladen (Kitten, Piper, Kokoro) sind laut Quellcode ausschließlich englisch; für deutsches Vorlesen wählen Sie die Sprachausgabe des Geräts (System TTS).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Die Datenschutzaussagen stimmen in den Quellen überein: Laut Erklärung nutzt LocalMind keine Analyse- oder Tracking-Tools und hat keinen zentralen Server, der Bereich „Datensicherheit“ bei Google Play gibt „Keine Daten erhoben“ und „Keine Daten an Dritte weitergegeben“ an, und das Datenschutzlabel im App Store lautet „Daten werden nicht erfasst“.** Die [Datenschutzerklärung](https://momin.pro/privacy-policy-localmind) hält fest, dass Unterhaltungen, Einstellungen und Personas auf dem Gerät bleiben.',
          'Anfragen gehen direkt an den Server oder Anbieter, den Sie einrichten: Laut Erklärung verlässt der Verkehr zu lokalen Servern Ihr Netzwerk nicht, bei Cloud-Anbietern gehen Schlüssel und Anfragen direkt an den Anbieter, der sie nach eigenen Bedingungen verarbeitet.',
          'Einige optionale Funktionen senden Daten nach außen. Eine Websuche geht an den eingerichteten Suchdienst, und Cloud-Anbieter erhalten Ihre Nachrichten. Laut der Anleitung zur lokalen API für Android ist der HTTP-Verkehr von anderen Geräten nicht verschlüsselt; nutzen Sie sie nur in einem vertrauenswürdigen Netzwerk und ohne Portweiterleitung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Quellcode ist öffentlich, die Aussagen lassen sich also von jedem prüfen, der die App selbst baut; PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Bedeutung in der Praxis', 'Einschränkung / Hinweis'],
        rows: [
          {
            'Vorteil': 'Kostenlos und quelloffen',
            'Bedeutung in der Praxis': 'Kein Konto, kein Abonnement, und der MIT-lizenzierte Code lässt sich lesen und selbst bauen.',
            'Einschränkung / Hinweis': 'Ein Hauptentwickler und ein Repository vom April 2026; die Quellen nennen keine Support-Zusage.',
          },
          {
            'Vorteil': 'Drei Wege, ein Modell auszuführen',
            'Bedeutung in der Praxis': 'Smartphone, Heimserver oder Cloud-Schlüssel in derselben App nutzen und mitten im Chat wechseln.',
            'Einschränkung / Hinweis': 'Die Qualität auf dem Gerät hängt von Smartphone und Modell ab; entfernte Modi brauchen einen erreichbaren Server oder Schlüssel.',
          },
          {
            'Vorteil': 'Schnelles Release-Tempo',
            'Bedeutung in der Praxis': 'GitHub zeigt acht Releases vom 9. September bis 6. Dezember 2026.',
            'Einschränkung / Hinweis': 'iPhone und Android können gleichzeitig auf unterschiedlichen Versionen sein.',
          },
          {
            'Vorteil': 'MCP-Tool-Unterstützung',
            'Bedeutung in der Praxis': 'Modelle können Tools aufrufen, die von verbundenen MCP-Servern bereitgestellt werden.',
            'Einschränkung / Hinweis': 'Das README nennt Dateizugriff, Web-APIs und Shell-Aktionen als Beispiele; aktivieren Sie nur vertrauenswürdige Server.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Betreiber eines Ollama- oder LM-Studio-Servers**, die eine Smartphone-Oberfläche dafür wünschen.',
          '**Menschen, die kleine Modelle auf dem Smartphone nutzen wollen**, ohne ein Konto anzulegen.',
          '**Tüftler, die MCP-Tools auf dem Smartphone wollen** und eine App bevorzugen, deren Quellcode sie lesen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Leistung in der Praxis.** PromptQuorum hat die App nicht ausgeführt; Geschwindigkeit, Akkuverbrauch und Antwortqualität sind nicht bewertet.',
          '**Ob beide Plattformen übereinstimmen.** Der App Store steht bei 1.13.1, die neueste GitHub-APK bei 1.12.2; die Quellen sagen nicht, wann Android den Sprachbildschirm aus 1.13 erhält.',
          '**Welche Datenbank die Chats speichert.** Die Datenschutzerklärung nennt Hive CE, das README und die Abhängigkeitsdatei der App nennen ObjectBox.',
          '**Ob die Erklärung neuere Funktionen abdeckt.** Sie ist auf den 1. April 2026 datiert und erwähnt weder Modelle auf dem Gerät noch MCP-Tools, Websuche oder S3-Sync.',
          '**Keine Version für Windows oder Linux.** Der App Store nennt Macs mit Apple Silicon, ein Download für Windows oder Linux wird aber nicht angeboten.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[Enchanted](/de/power-local-llm/enchanted-review)',
            'Plattformen': 'macOS, iOS',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Minimaler Ollama-Client ohne eigene Inferenz-Engine',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Chat-Client auf dem Gerät mit eigener Modellbibliothek',
          },
          {
            'App': '[LM Playground](/de/power-local-llm/lm-playground-review)',
            'Plattformen': 'Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'llama.cpp-App mit Dokumenten-Q&A und Diktat',
          },
          {
            'App': '[Private Mind](/de/power-local-llm/private-mind-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Offline-Chat auf ExecuTorch mit Dokumenten-Q&A',
          },
        ],
        note: 'Details zu Wettbewerbern ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es eine Desktop-Version?',
            a: 'Einen Download für Windows oder Linux gibt es nicht. Der App Store nennt Macs mit Apple Silicon (ab macOS 14.6), und das README führt eine geteilte Ansicht für große Bildschirme auf. Ein Ollama oder LM Studio auf dem Desktop erreichen Sie auch vom Smartphone aus.',
          },
          {
            q: 'Wie erreiche ich meinen Heimserver unterwegs?',
            a: 'Die Quellen beschreiben keinen eingebauten Fernzugriff. Sie brauchen einen eigenen sicheren Netzwerkweg, etwa ein VPN; stellen Sie keinen Ollama-Server ohne Authentifizierung ins Internet.',
          },
          {
            q: 'Funktioniert die App mit Reasoning-Modellen?',
            a: 'Das README beschreibt einklappbare Denkprotokolle für Modelle wie DeepSeek R1, und die Notes zu 1.9.0 ergänzen eine Option, temperature und top_p für Reasoning-Modelle wegzulassen, die sie ablehnen.',
          },
          {
            q: 'Was passiert mit meinen Chats, wenn ich die App lösche?',
            a: 'Laut Erklärung gibt es keinen zentralen Server; Unterhaltungen sind daher weg, sofern Sie sie nicht gesichert oder den S3-Sync aktiviert hatten. Das README beschreibt Export und Import eines Backup-Archivs.',
          },
          {
            q: 'Wo liegt der Quellcode von LocalMind auf GitHub?',
            a: 'Der vollständige Code liegt im [LocalMind-Repository](https://github.com/abdulmominsakib/localmind) auf GitHub unter der MIT-Lizenz.',
          },
          {
            q: 'Funktioniert LocalMind offline?',
            a: 'Ja, mit Modellen auf dem Gerät: Laut App-Store-Text funktioniert der Chat auf dem Gerät nach dem Herunterladen des Modells offline. Server-, Cloud- und Websuchfunktionen brauchen ein Netzwerk.',
          },
          {
            q: 'Wie verbinde ich LocalMind mit Ollama?',
            a: 'Setzen Sie auf dem Rechner OLLAMA_HOST=0.0.0.0. Tragen Sie in LocalMind die LAN-IP-Adresse des Rechners mit Port 11434 ein, nicht localhost. Halten Sie den Server in einem vertrauenswürdigen Netzwerk.',
          },
          {
            q: 'Kann LocalMind meine Dokumente lesen oder im Web suchen?',
            a: 'Ja, laut Release Notes: Version 1.12.0 brachte eine Bibliothek für Text-, Markdown-, Code- und PDF-Dateien, und Version 1.11 eine optionale Websuche über SearXNG, Brave Search oder Tavily, die standardmäßig aus ist.',
          },
          {
            q: 'Gibt es LocalMind auf Deutsch?',
            a: 'Teilweise. Die [Übersetzungsdateien](https://github.com/abdulmominsakib/localmind/tree/main/lib/l10n) auf GitHub enthalten Deutsch, doch beim Stand vom 18. Dezember 2026 waren viele Texte noch englisch, und der App Store nennt als Sprache nur Englisch. Die herunterladbaren Stimmen sind englisch; zum Vorlesen auf Deutsch dient die Sprachausgabe des Geräts. Wie gut die Antworten auf Deutsch ausfallen, hängt vom gewählten Modell ab; PromptQuorum hat das nicht geprüft.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'LocalMind ist ein kostenloser, MIT-lizenzierter Weg, von Android oder iPhone aus mit kleinen Modellen auf dem Gerät oder mit der eigenen Ollama-, LM-Studio- oder OpenRouter-Umgebung zu chatten, ergänzt um MCP-Tools, Sprache, Dokumente und optionale Websuche; das öffentliche Repository erlaubt es, die Datenschutzaussagen im Prinzip zu überprüfen. Dagegen steht, dass es ein junges Projekt mit einem Hauptentwickler ist, die Versionen für iPhone und Android abweichen können und die Datenschutzerklärung die neueren Funktionen nicht erwähnt. Geeignet ist es für Menschen, die bereits einen Server betreiben oder eine App für mehrere Backends wollen; wer nur Offline-Chat sucht, kann [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) vergleichen, und iPhone-Nutzer, die nur eine Oberfläche für Ollama brauchen, können sich [Enchanted](/de/power-local-llm/enchanted-review) ansehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LocalMind bei Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) — Beschreibung, Entwicklerlink, Download-Zahl, Bewertung, Bereich „Datensicherheit“ und Update-Datum.',
          '[LocalMind im App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — Beschreibung, Version, Release Notes, Voraussetzungen, Bewertungen und Datenschutzlabel.',
          '[LocalMind auf GitHub](https://github.com/abdulmominsakib/localmind) — README, MIT-Lizenz, Releases, Release Notes und Build-Datei.',
          '[Datenschutzerklärung für LocalMind](https://momin.pro/privacy-policy-localmind) — Aussagen zu Datenverarbeitung und Speicherung, gültig seit 1. April 2026.',
          '[Abdul Momin Sakib](https://momin.pro) — Portfolio des Entwicklers, das LocalMind aufführt.',
          '[Anleitung zur lokalen API von LocalMind](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — der lokale Server unter Android und sein Netzwerkhinweis.',
          '[Ollama-FAQ](https://docs.ollama.com/faq) — die Einstellung OLLAMA_HOST.',
          '[Ollama-Authentifizierung](https://docs.ollama.com/api/authentication) — die lokale API von Ollama verlangt keine Authentifizierung.',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — Netzwerkzugriff und Hinweis zur Authentifizierung.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Enchanted-Rezension](/de/power-local-llm/enchanted-review) — ein minimaler Ollama-Client für iPhone und Mac.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener Chat-Client auf dem Gerät für iOS und Android.',
          '[LM-Playground-Rezension](/de/power-local-llm/lm-playground-review) — eine kostenlose llama.cpp-Chat-App für Android.',
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine quelloffene Offline-Chat-App mit Dokumenten-Q&A.',
          '[Die besten lokalen LLM-Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026) — der breitere Android-Überblick.',
          '[Die besten lokalen LLM-Apps für das iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — der breitere iPhone-Überblick.',
          '[Leitfaden: Lokale KI auf Android](/de/power-local-llm/local-ai-on-android-guide) — ein lokales LLM auf dem Smartphone nutzen oder als Client verwenden.',
          '[Leitfaden: Lokale KI auf dem iPhone](/de/power-local-llm/local-ai-on-iphone-guide) — die iPhone-Optionen, auch Apps mit Ollama-Verbindung.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-es.webp',
    title: 'Análisis de LocalMind: app de chat gratuita para modelos locales y autoalojados',
    seoTitle: 'Análisis de LocalMind: chat con IA para Android e iPhone',
    intro:
      'LocalMind es una app de chat gratuita con licencia MIT para Android e iPhone, del desarrollador independiente [Abdul Momin Sakib](https://momin.pro). Envía tus mensajes a un modelo del teléfono o a un servidor o proveedor que elijas: Ollama, LM Studio, OpenRouter o cualquier endpoint compatible con OpenAI. Este análisis se basa en la [ficha de Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind), la [ficha de la App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480), la [política de privacidad](https://momin.pro/privacy-policy-localmind) y el [repositorio público de GitHub](https://github.com/abdulmominsakib/localmind); PromptQuorum no ha probado la app en la práctica.',
    metaDescription:
      'Análisis de LocalMind: app de chat gratuita (MIT) para Android e iPhone con modelos en el dispositivo, Ollama, LM Studio y OpenRouter. Privacidad.',
    twitterDescription:
      'Análisis de LocalMind: una app de chat de código abierto para Android e iPhone con modelos en el dispositivo o tu propio servidor Ollama o LM Studio, más herramientas MCP y dudas abiertas.',
    audience:
      'Usuarios de Android e iPhone que quieren una app de chat gratuita y de código abierto para modelos de lenguaje locales o autoalojados, y que necesitan saber qué backends admite, qué se queda en el dispositivo y qué no confirman las fuentes.',
    readTime: '10 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de LocalMind',
    targetKeywords: [
      'localmind app opiniones',
      'localmind ollama android',
      'cliente ollama para iphone',
      'app móvil lm studio',
      'app llm local código abierto android ios',
      'ejecutar llm en el móvil sin conexión',
      'cliente mcp app android',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind es una app de chat gratuita con licencia MIT para Android e iPhone que ejecuta modelos pequeños en el teléfono o se conecta a Ollama, LM Studio, OpenRouter o cualquier servidor compatible con OpenAI.** Versión para iPhone: 1.13.1; para Android en GitHub: 1.12.2.',
    quickAnswerTop: {
      es: {
        question: '¿LocalMind es gratuita, de código abierto y privada?',
        answer:
          'Según sus fichas y su repositorio, sí: la app es gratuita y no muestra anuncios ni compras, el código tiene licencia MIT y ambas tiendas declaran que no se recopilan datos. Las solicitudes del chat van directamente al servidor o proveedor que configures; las descargas de modelos y funciones opcionales como la búsqueda web, las herramientas MCP o la sincronización también usan la red.',
        bullets: [
          'Gratuita en [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) y en la [App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480); APK y código en [GitHub](https://github.com/abdulmominsakib/localmind).',
          'Backends: modelos GGUF y LiteRT en el dispositivo, Ollama, LM Studio, OpenRouter, Requesty, Standard Compute y servidores compatibles con OpenAI.',
          'Extras del chat: razonamiento visible, voz, archivos y fotos adjuntos, biblioteca de documentos, memoria, personas, búsqueda web opcional y herramientas MCP.',
          `Datos de las tiendas: más de 10K descargas en Google Play con 4,6 estrellas de 506 reseñas, 4,4 estrellas de 27 valoraciones en la App Store de EE. UU. y ${st.es('localmind')} estrellas en GitHub.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es LocalMind?', anchor: 'what-is-localmind' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      { label: 'Cómo empezar', anchor: 'getting-started' },
      { label: '¿Qué modelos y servidores admite?', anchor: 'backends' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Privacidad y uso de la red', anchor: 'privacy' },
      { label: 'Ventajas y limitaciones', anchor: 'tradeoffs' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMind convierte un teléfono Android o un iPhone en una interfaz de chat única para modelos pequeños en el dispositivo, tu propio servidor Ollama o LM Studio y modelos en la nube con tu propia clave.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde una tienda, eliges dónde se ejecuta el modelo y chateas sin crear una cuenta; tus mensajes van al servidor o proveedor que elijas, y la búsqueda web o las herramientas MCP opcionales transmiten partes de ellos.',
          },
        ],
        items: [
          'Desarrollador: Abdul Momin Sakib, desarrollador independiente de Flutter; el repositorio público data de abril de 2026 y el README reconoce a 13 colaboradores, así que el proyecto es joven.',
          'Plataformas: Android e iPhone, con instalación desde Google Play o la App Store; cada versión de GitHub incluye además un APK.',
          'Actualidad: última actualización del código el 15 de diciembre de 2026. La App Store muestra la 1.13.1 (11 de diciembre de 2026); la última publicación en GitHub es la 1.12.2 (6 de diciembre de 2026), y Google Play muestra una actualización ese mismo día.',
          'Modelos: modelos GGUF y LiteRT pequeños en el dispositivo, o cualquier modelo que ofrezca tu servidor o proveedor.',
          'Duda abierta: la política de privacidad es de abril de 2026 y no cubre las funciones más recientes; consulta la lista de puntos sin verificar más abajo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en las fichas de Google Play y de la App Store, la política de privacidad, el sitio del desarrollador y el repositorio público de GitHub (README, licencia, versiones y notas de versión). PromptQuorum no ha probado ni medido el rendimiento de la app.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: '¿Qué es LocalMind?',
        content: [
          '**LocalMind es una app de chat creada con Flutter que envía tus mensajes a un modelo del teléfono o a un servidor o proveedor que elijas.** Según el [README](https://github.com/abdulmominsakib/localmind), los modelos en el dispositivo son archivos GGUF que se ejecutan con llama.cpp y modelos LiteRT como Gemma, mientras que entre las opciones remotas figuran [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/), [OpenRouter](https://openrouter.ai/) y [Requesty](https://www.requesty.ai/).',
          'El desarrollador, Abdul Momin Sakib, incluye LocalMind en su [sitio de portafolio](https://momin.pro) y la publica en ambas tiendas como "LocalMind: Ollama & LM Studio". Google Play muestra como editor el nombre uixxy, con momin.pro como sitio del desarrollador y la misma política de privacidad. Otros productos pueden compartir el nombre LocalMind; este análisis solo trata la app con el nombre de paquete de Android pro.momin.localmind.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**LocalMind es una app de tienda: instálala desde Google Play o la App Store, o instala el APK desde GitHub.** El código fuente está en el mismo repositorio que las versiones.',
        ],
        columns: ['Plataforma', 'Dónde obtenerla'],
        rows: [
          {
            'Plataforma': 'Android',
            'Dónde obtenerla': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (gratis); Android 8.0 o posterior según el archivo de compilación',
          },
          {
            'Plataforma': 'iPhone / iPad',
            'Dónde obtenerla': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (gratis; iOS o iPadOS 17.6 o posterior)',
          },
          {
            'Plataforma': 'Mac (Apple Silicon)',
            'Dónde obtenerla': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (macOS 14.6 o posterior)',
          },
          {
            'Plataforma': 'APK de Android',
            'Dónde obtenerla': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerla': '[momin.pro](https://momin.pro) (portafolio del desarrollador)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerla': '[Política de privacidad de LocalMind](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'Plataforma': 'Código fuente',
            'Dónde obtenerla': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'La App Store muestra la 1.13.1, actualizada el 11 de diciembre de 2026, e incluye además Apple Vision (visionOS 1.3 o posterior); la última publicación en GitHub es la 1.12.2 (compilación 102), del 6 de diciembre de 2026; Google Play muestra una actualización del 6 de diciembre de 2026 sin número de versión. El mínimo de Android procede del archivo de compilación (minSdk 26). No se encontró un sitio web propio del producto: el enlace del desarrollador en Google Play lleva al portafolio citado y el repositorio no tiene página de inicio.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**La configuración sigue el orden descrito en el README y en las fichas de las tiendas; PromptQuorum no ha ejecutado estos pasos.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Instala LocalMind desde Google Play o la App Store; ninguna de las fuentes menciona una cuenta.',
          },
          {
            title: 'Elige dónde se ejecuta el modelo',
            whyItMatters: 'Descarga un modelo en el teléfono para usarlo sin conexión, o añade tu servidor o clave de API. Para un ordenador de tu red, introduce su dirección IP local, no localhost: en Ollama define OLLAMA_HOST=0.0.0.0 y en LM Studio activa "Serve on Local Network". La API local de Ollama no exige autenticación, así que mantenla en una red de confianza; LM Studio recomienda activar la autenticación.',
          },
          {
            title: 'Chatea, adjunta o dicta',
            whyItMatters: 'Inicia un chat, adjunta fotos o archivos para modelos con visión o dicta tu mensaje; los chats temporales se ejecutan en memoria y no se guardan en el historial.',
          },
          {
            title: 'Conecta herramientas MCP (opcional)',
            whyItMatters: 'Los servidores MCP se pueden activar de forma global o por chat; el README indica usar un modelo que admita llamadas a herramientas. Déjalos desactivados para que el modelo se limite a conversar.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: '¿Qué modelos y servidores admite?',
        itemHeadings: true,
        columns: ['Backend', 'Tipo', 'Notas'],
        rows: [
          {
            'Backend': 'En el dispositivo',
            'Tipo': 'Sin conexión',
            'Notas': 'GGUF con llama.cpp, modelos LiteRT, Apple MLX en iPhone y, en teléfonos compatibles, el modelo de sistema integrado (Gemini Nano o Apple Foundation Models)',
          },
          {
            'Backend': 'Ollama',
            'Tipo': 'Local o nube',
            'Notas': 'Tu propio servidor; el README indica que también admite Ollama Cloud',
          },
          {
            'Backend': 'LM Studio',
            'Tipo': 'Local',
            'Notas': 'Incluye el catálogo de modelos de LM Studio',
          },
          {
            'Backend': 'OpenRouter / Requesty / Standard Compute',
            'Tipo': 'Nube',
            'Notas': 'Requiere tu propia clave de API',
          },
          {
            'Backend': 'Compatible con OpenAI',
            'Tipo': 'Local o nube',
            'Notas': 'Servidor llama.cpp, vLLM, LocalAI, Jan y similares',
          },
        ],
        note: 'Fuente: la tabla "Supported Backends" del README; MLX y la compatibilidad con el modelo de sistema integrado proceden de las notas de la versión 1.8.2, y los nombres de los dos modelos de sistema, del código fuente de la app. El README cita Gemma, Qwen y DeepSeek R1 como ejemplos de modelos en el dispositivo; no se encontró una lista completa.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede del README, los textos de las tiendas o las notas de versión de GitHub y de la App Store; ninguno se ha probado de forma independiente.**',
        ],
        items: [
          '**Chat básico.** Respuestas en streaming, markdown con código resaltado, fórmulas LaTeX, registros de razonamiento plegables para modelos como DeepSeek R1, editar y regenerar, respuestas alternativas, prompts guardados y sugerencias de seguimiento.',
          '**Voz.** Dictado, conversaciones por voz y lectura en voz alta con velocidad ajustable y reproducción en segundo plano. Las notas de la 1.13.1 para iPhone añaden una pantalla de voz con voces Kokoro en el dispositivo.',
          '**Adjuntos y exportación.** Fotos, documentos y otros archivos; con modelos en el dispositivo que no ven imágenes, la app lee en el teléfono el texto y los objetos de la foto (ML Kit). Los chats se exportan a Markdown o PDF.',
          '**Herramientas MCP.** Servidores MCP locales o remotos con interruptores globales y por chat; la versión 1.9.0 añadió llamadas paralelas a herramientas MCP en sesiones de Gemma en el dispositivo.',
          '**Personas y parámetros.** Prompts de sistema personalizados, temperature, top_p, límite de tokens y tamaño de contexto ajustables, y cambio de modelo en mitad de una conversación.',
          '**Generación en segundo plano.** Novedad de la 1.9.0: las respuestas siguen llegando al cambiar de chat.',
          '**Historial, copias y sincronización.** Historial local con búsqueda, carpetas, chats fijados y etiquetas, archivo de copia de seguridad, sincronización opcional cifrada de extremo a extremo con un bucket S3 que tú controlas e interfaz en al menos 15 idiomas.',
          '**Búsqueda web.** Desactivada por defecto; usa SearXNG, Brave Search o Tavily, lee las primeras páginas y entrega al modelo resultados con citas (añadida en la versión 1.11).',
          '**Biblioteca y memoria.** Importa archivos de texto, Markdown, código y PDF que los chats pueden buscar en el teléfono, y conserva recuerdos entre chats (añadido en la versión 1.12.0).',
          '**Gestor de modelos.** Busca en Hugging Face, añade un modelo desde una URL o importa archivos GGUF y LiteRT, con descargas en segundo plano que puedes pausar (añadido en la versión 1.11).',
          '**API local e imágenes.** En Android la app puede servir un modelo cargado a otras apps mediante un endpoint compatible con OpenAI; las respuestas también pueden incluir imágenes generadas por tu propio servidor Stable Diffusion.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**Las afirmaciones de privacidad coinciden en todas las fuentes: la política dice que LocalMind no usa herramientas de analítica ni de seguimiento y no tiene servidor central, la sección «Seguridad de los datos» de Google Play declara «No se recopilan datos» y «No se comparten datos con terceros», y la etiqueta de privacidad de la App Store dice «Datos no recopilados».** La [política de privacidad](https://momin.pro/privacy-policy-localmind) afirma que las conversaciones, los ajustes y las personas permanecen en el dispositivo.',
          'Las solicitudes van directamente al servidor o proveedor que configures: según la política, el tráfico hacia servidores locales no sale de tu red, mientras que con proveedores en la nube las claves y las solicitudes van directamente al proveedor, que las trata según sus propias condiciones.',
          'Algunas funciones opcionales envían datos fuera. Una búsqueda web va al servicio de búsqueda que configures, y los proveedores en la nube reciben tus mensajes. La guía de la API local para Android indica que el tráfico HTTP desde otros dispositivos no va cifrado: úsala solo en una red de confianza y sin reenvío de puertos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El código fuente es público, así que cualquiera que compile la app puede comprobar estas afirmaciones, pero PromptQuorum no ha auditado el código ni el tráfico de red.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y limitaciones',
        columns: ['Ventaja', 'En el uso real', 'Limitación / salvedad'],
        rows: [
          {
            'Ventaja': 'Gratuita y de código abierto',
            'En el uso real': 'Sin cuenta ni suscripción, y el código con licencia MIT se puede leer y compilar.',
            'Limitación / salvedad': 'Un desarrollador principal y un repositorio de abril de 2026; las fuentes no indican ningún compromiso de soporte.',
          },
          {
            'Ventaja': 'Tres formas de ejecutar un modelo',
            'En el uso real': 'Usa el teléfono, un servidor doméstico o una clave en la nube desde la misma app y cambia en mitad del chat.',
            'Limitación / salvedad': 'La calidad en el dispositivo depende del teléfono y del modelo; los modos remotos necesitan un servidor o clave accesibles.',
          },
          {
            'Ventaja': 'Ritmo rápido de versiones',
            'En el uso real': 'GitHub muestra ocho publicaciones entre el 9 de septiembre y el 6 de diciembre de 2026.',
            'Limitación / salvedad': 'iPhone y Android pueden estar en versiones distintas al mismo tiempo.',
          },
          {
            'Ventaja': 'Compatibilidad con herramientas MCP',
            'En el uso real': 'Los modelos pueden llamar a herramientas expuestas por los servidores MCP que conectes.',
            'Limitación / salvedad': 'El README menciona acceso a archivos, API web y acciones de shell como ejemplos; activa solo servidores de confianza.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes tienen un servidor Ollama o LM Studio** y quieren una interfaz móvil para él.',
          '**Quienes quieren chatear con modelos pequeños en el teléfono** sin crear una cuenta.',
          '**Aficionados que quieren herramientas MCP en el móvil** y prefieren una app cuyo código puedan leer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Rendimiento en la práctica.** PromptQuorum no ejecutó la app, así que no se evalúan la velocidad, el consumo de batería ni la calidad de las respuestas.',
          '**Si ambas plataformas coinciden.** La App Store va por la 1.13.1, mientras que el último APK de GitHub es la 1.12.2; las fuentes no dicen cuándo recibirá Android la pantalla de voz de la 1.13.',
          '**Qué base de datos guarda los chats.** La política de privacidad menciona Hive CE, mientras que el README y el archivo de dependencias de la app mencionan ObjectBox.',
          '**Si la política cubre las funciones recientes.** Está fechada el 1 de abril de 2026 y no menciona modelos en el dispositivo, herramientas MCP, búsqueda web ni sincronización S3.',
          '**Sin versión para Windows o Linux.** La App Store incluye los Mac con Apple Silicon, pero no se ofrece descarga para Windows ni Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[Enchanted](/es/power-local-llm/enchanted-review)',
            'Plataformas': 'macOS, iOS',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Cliente mínimo de Ollama sin motor de inferencia propio',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat en el dispositivo con biblioteca de modelos propia',
          },
          {
            'App': '[LM Playground](/es/power-local-llm/lm-playground-review)',
            'Plataformas': 'Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App con llama.cpp, preguntas sobre documentos y dictado',
          },
          {
            'App': '[Private Mind](/es/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat sin conexión con ExecuTorch y preguntas sobre documentos',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales de cada app en su propia ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hay versión de escritorio?',
            a: 'No hay descarga para Windows ni Linux. La App Store incluye los Mac con Apple Silicon (macOS 14.6 o posterior) y el README cita una vista dividida para pantallas grandes. También puedes acceder desde el teléfono a Ollama o LM Studio en un ordenador.',
          },
          {
            q: '¿Cómo llego a mi servidor doméstico cuando estoy fuera?',
            a: 'Las fuentes no describen un acceso remoto integrado. Necesitas tu propia vía de red segura, como una VPN; no expongas a internet un servidor Ollama sin autenticación.',
          },
          {
            q: '¿Funciona con modelos de razonamiento?',
            a: 'El README describe registros de razonamiento plegables para modelos como DeepSeek R1, y las notas de la 1.9.0 añaden una opción para omitir temperature y top_p en los modelos de razonamiento que los rechazan.',
          },
          {
            q: '¿Qué pasa con mis chats si borro la app?',
            a: 'Según la política no hay servidor central, así que las conversaciones se pierden salvo que las hayas guardado o tuvieras activada la sincronización S3; el README describe la exportación e importación de un archivo de copia de seguridad.',
          },
          {
            q: '¿Dónde está el código fuente de LocalMind en GitHub?',
            a: 'El código completo está en el [repositorio de LocalMind](https://github.com/abdulmominsakib/localmind) en GitHub, con licencia MIT.',
          },
          {
            q: '¿Funciona LocalMind sin conexión?',
            a: 'Sí, con modelos en el dispositivo: el texto de la App Store dice que el chat en el dispositivo funciona sin conexión una vez descargado el modelo. Las funciones de servidor, nube y búsqueda web necesitan red.',
          },
          {
            q: '¿Cómo conecto LocalMind con Ollama?',
            a: 'En el ordenador, define OLLAMA_HOST=0.0.0.0. En LocalMind, introduce la dirección IP local del ordenador con el puerto 11434, no localhost. Mantén el servidor en una red de confianza.',
          },
          {
            q: '¿Puede LocalMind leer mis documentos o buscar en la web?',
            a: 'Sí, según las notas de versión: la 1.12.0 añadió una biblioteca para archivos de texto, Markdown, código y PDF, y la 1.11 una búsqueda web opcional con SearXNG, Brave Search o Tavily, desactivada por defecto.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'LocalMind es una forma gratuita y con licencia MIT de chatear desde Android o iPhone con modelos pequeños en el dispositivo o con tu propio entorno de Ollama, LM Studio u OpenRouter, con herramientas MCP, voz, documentos y búsqueda web opcional además, y su repositorio público permite comprobar en principio sus afirmaciones de privacidad. En contra, es un proyecto joven con un desarrollador principal, las versiones de iPhone y Android pueden diferir y su política de privacidad no menciona las funciones más recientes. Encaja con quienes ya tienen un servidor o quieren una sola app para varios backends; quien solo busque chat sin conexión puede comparar [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), y en iPhone, quien solo necesite una interfaz para Ollama puede mirar [Enchanted](/es/power-local-llm/enchanted-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[LocalMind en Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) — descripción, enlace del desarrollador, número de descargas, valoración, sección de seguridad de los datos y fecha de actualización.',
          '[LocalMind en la App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — descripción, versión, notas de versión, requisitos, valoraciones y etiqueta de privacidad.',
          '[LocalMind en GitHub](https://github.com/abdulmominsakib/localmind) — README, licencia MIT, publicaciones, notas de versión y archivo de compilación.',
          '[Política de privacidad de LocalMind](https://momin.pro/privacy-policy-localmind) — declaraciones sobre tratamiento y almacenamiento de datos, en vigor desde el 1 de abril de 2026.',
          '[Abdul Momin Sakib](https://momin.pro) — portafolio del desarrollador que incluye LocalMind.',
          '[Guía de la API local de LocalMind](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — el servidor local en Android y su advertencia de red.',
          '[Preguntas frecuentes de Ollama](https://docs.ollama.com/faq) — la variable OLLAMA_HOST.',
          '[Autenticación en Ollama](https://docs.ollama.com/api/authentication) — la API local de Ollama no exige autenticación.',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — acceso en red y recomendación de autenticación.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Enchanted](/es/power-local-llm/enchanted-review) — un cliente mínimo de Ollama para iPhone y Mac.',
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto en el dispositivo para iOS y Android.',
          '[Análisis de LM Playground](/es/power-local-llm/lm-playground-review) — una app de chat gratuita con llama.cpp para Android.',
          '[Análisis de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión de código abierto con preguntas sobre documentos.',
          '[Las mejores apps de LLM locales para Android en 2026](/es/power-local-llm/best-local-llm-apps-android-2026) — el resumen más amplio para Android.',
          '[Las mejores apps de LLM locales para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen más amplio para iPhone.',
          '[Guía de IA local en Android](/es/power-local-llm/local-ai-on-android-guide) — cómo ejecutar un LLM local en el teléfono o usarlo como cliente.',
          '[Guía de IA local en iPhone](/es/power-local-llm/local-ai-on-iphone-guide) — las opciones para iPhone, incluidas apps que se conectan a Ollama.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-fr.webp',
    title: 'Avis sur LocalMind : appli de chat gratuite pour modèles locaux et auto-hébergés',
    seoTitle: 'Avis LocalMind : appli de chat IA gratuite Android/iPhone',
    intro:
      'LocalMind est une application de chat gratuite sous licence MIT pour Android et iPhone, créée par le développeur indépendant [Abdul Momin Sakib](https://momin.pro). Elle envoie vos messages à un modèle présent sur le téléphone ou à un serveur ou fournisseur de votre choix : Ollama, LM Studio, OpenRouter ou tout point d\'accès compatible OpenAI. Cet avis s\'appuie sur la [fiche Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind), la [fiche App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480), la [politique de confidentialité](https://momin.pro/privacy-policy-localmind) et le [dépôt GitHub public](https://github.com/abdulmominsakib/localmind) ; PromptQuorum n\'a pas testé l\'application en conditions réelles.',
    metaDescription:
      'Avis LocalMind : appli de chat gratuite (MIT) pour Android et iPhone, avec modèles sur l\'appareil, Ollama, LM Studio, OpenRouter. Confidentialité.',
    twitterDescription:
      'Avis LocalMind : une appli de chat open source pour Android et iPhone, avec modèles sur l\'appareil ou votre serveur Ollama ou LM Studio, outils MCP et questions ouvertes.',
    audience:
      'Utilisateurs d\'Android et d\'iPhone qui cherchent une appli de chat gratuite et open source pour des modèles de langage locaux ou auto-hébergés, et qui veulent savoir quels backends elle gère, ce qui reste sur l\'appareil et ce que les sources ne confirment pas.',
    readTime: '10 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis LocalMind',
    targetKeywords: [
      'localmind appli avis',
      'localmind ollama android',
      'client ollama pour iphone',
      'appli mobile lm studio',
      'appli llm locale open source android ios',
      'exécuter un llm sur téléphone hors ligne',
      'client mcp appli android',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind est une application de chat gratuite sous licence MIT pour Android et iPhone qui exécute de petits modèles sur le téléphone ou se connecte à Ollama, LM Studio, OpenRouter ou à tout serveur compatible OpenAI.** Version iPhone 1.13.1, Android 1.12.2 sur GitHub.',
    quickAnswerTop: {
      fr: {
        question: 'LocalMind est-elle gratuite, open source et privée ?',
        answer:
          'D\'après ses fiches et son dépôt, oui : l\'appli est gratuite, sans publicité ni achat affichés, son code est sous licence MIT et les deux boutiques déclarent qu\'aucune donnée n\'est collectée. Les requêtes de chat vont directement au serveur ou au fournisseur que vous configurez ; le téléchargement de modèles et les fonctions facultatives (recherche web, outils MCP, synchronisation) utilisent aussi le réseau.',
        bullets: [
          'Gratuite sur [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) et l\'[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) ; APK et code source sur [GitHub](https://github.com/abdulmominsakib/localmind).',
          'Backends : modèles GGUF et LiteRT sur l\'appareil, Ollama, LM Studio, OpenRouter, Requesty, Standard Compute et serveurs compatibles OpenAI.',
          'Fonctions du chat : affichage du raisonnement, voix, fichiers et photos en pièces jointes, bibliothèque de documents, mémoire, personas, recherche web facultative et outils MCP.',
          `Indicateurs des boutiques : plus de 10K téléchargements sur Google Play avec 4,6 étoiles pour 506 avis, 4,4 étoiles pour 27 notes sur l'App Store américain, ${st.fr('localmind')} étoiles sur GitHub.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que LocalMind ?', anchor: 'what-is-localmind' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      { label: 'Pour bien démarrer', anchor: 'getting-started' },
      { label: 'Quels modèles et serveurs gère-t-elle ?', anchor: 'backends' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Confidentialité et usage du réseau', anchor: 'privacy' },
      { label: 'Compromis : avantages et limites', anchor: 'tradeoffs' },
      { label: 'À qui elle convient', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMind transforme un téléphone Android ou un iPhone en interface de chat unique pour de petits modèles sur l\'appareil, votre propre serveur Ollama ou LM Studio et des modèles cloud accessibles avec votre propre clé.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l\'installez depuis une boutique, vous choisissez où tourne le modèle et vous discutez sans créer de compte ; vos messages vont au serveur ou fournisseur choisi, et la recherche web ou les outils MCP facultatifs en transmettent des éléments.',
          },
        ],
        items: [
          'Développeur : Abdul Momin Sakib, développeur Flutter indépendant ; le dépôt public date d\'avril 2026 et le README crédite 13 contributeurs, le projet est donc jeune.',
          'Plateformes : Android et iPhone, installation via Google Play ou l\'App Store ; un APK est aussi joint à chaque version GitHub.',
          'Actualité : dernière mise à jour du code le 15 décembre 2026. L\'App Store affiche la 1.13.1 (11 décembre 2026) ; la dernière version sur GitHub est la 1.12.2 (6 décembre 2026), et Google Play affiche une mise à jour le même jour.',
          'Modèles : petits modèles GGUF et LiteRT sur l\'appareil, ou tout modèle exposé par votre serveur ou fournisseur.',
          'Question ouverte : la politique de confidentialité date d\'avril 2026 et ne couvre pas les fonctions récentes ; voir la liste des points non vérifiés plus bas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis se fonde sur les fiches Google Play et App Store, la politique de confidentialité, le site du développeur et le dépôt GitHub public (README, licence, versions et notes de version). PromptQuorum n\'a ni testé ni évalué l\'application.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'Qu\'est-ce que LocalMind ?',
        content: [
          '**LocalMind est une appli de chat développée avec Flutter qui envoie vos messages soit à un modèle présent sur le téléphone, soit à un serveur ou fournisseur de votre choix.** D\'après le [README](https://github.com/abdulmominsakib/localmind), les modèles sur l\'appareil sont des fichiers GGUF exécutés via llama.cpp et des modèles LiteRT comme Gemma, tandis que les options distantes comprennent [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/), [OpenRouter](https://openrouter.ai/) et [Requesty](https://www.requesty.ai/).',
          'Le développeur, Abdul Momin Sakib, présente LocalMind sur son [site portfolio](https://momin.pro) et la publie sur les deux boutiques sous le nom « LocalMind: Ollama & LM Studio ». Google Play affiche comme éditeur le nom uixxy, avec momin.pro comme site du développeur et la même politique de confidentialité. D\'autres produits peuvent porter le nom LocalMind ; cet avis ne concerne que l\'application dont le nom de package Android est pro.momin.localmind.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**LocalMind est une appli de boutique : installez-la depuis Google Play ou l\'App Store, ou installez l\'APK depuis GitHub.** Le code source se trouve dans le même dépôt que les versions.',
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            'Plateforme': 'Android',
            'Où la trouver': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (gratuit) ; Android 8.0 ou ultérieur selon le fichier de compilation',
          },
          {
            'Plateforme': 'iPhone / iPad',
            'Où la trouver': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (gratuit ; iOS ou iPadOS 17.6 ou ultérieur)',
          },
          {
            'Plateforme': 'Mac (Apple Silicon)',
            'Où la trouver': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (macOS 14.6 ou ultérieur)',
          },
          {
            'Plateforme': 'APK Android',
            'Où la trouver': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            'Plateforme': 'Site web',
            'Où la trouver': '[momin.pro](https://momin.pro) (portfolio du développeur)',
          },
          {
            'Plateforme': 'Politique de confidentialité',
            'Où la trouver': '[Politique de confidentialité de LocalMind](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'Plateforme': 'Code source',
            'Où la trouver': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'L\'App Store affiche la 1.13.1, mise à jour le 11 décembre 2026, et mentionne aussi Apple Vision (visionOS 1.3 ou ultérieur) ; la dernière version sur GitHub est la 1.12.2 (build 102), publiée le 6 décembre 2026 ; Google Play affiche une mise à jour du 6 décembre 2026 sans numéro de version. La version minimale d\'Android vient du fichier de compilation (minSdk 26). Aucun site dédié au produit n\'a été trouvé : le lien développeur de Google Play mène au portfolio ci-dessus et le dépôt n\'a pas de champ de page d\'accueil.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour bien démarrer',
        content: [
          '**La mise en route suit l\'ordre décrit dans le README et les fiches des boutiques ; PromptQuorum n\'a pas exécuté ces étapes.**',
        ],
        numberedItems: [
          {
            title: 'Installer l\'appli',
            whyItMatters: 'Installez LocalMind depuis Google Play ou l\'App Store ; aucune des sources ne mentionne de compte.',
          },
          {
            title: 'Choisir où tourne le modèle',
            whyItMatters: 'Téléchargez un modèle sur le téléphone pour un usage hors ligne, ou ajoutez votre serveur ou clé API. Pour un ordinateur de votre réseau, saisissez son adresse IP locale, pas localhost : pour Ollama, définissez OLLAMA_HOST=0.0.0.0 ; dans LM Studio, activez « Serve on Local Network ». L\'API locale d\'Ollama n\'exige aucune authentification : gardez-la sur un réseau de confiance ; LM Studio recommande d\'activer l\'authentification.',
          },
          {
            title: 'Discuter, joindre ou dicter',
            whyItMatters: 'Lancez une conversation, joignez des photos ou des fichiers pour les modèles avec vision, ou dictez votre message ; les conversations temporaires restent en mémoire et ne sont pas enregistrées dans l\'historique.',
          },
          {
            title: 'Connecter des outils MCP (facultatif)',
            whyItMatters: 'Les serveurs MCP s\'activent globalement ou chat par chat ; le README indique d\'utiliser un modèle qui gère les appels d\'outils. Laissez-les désactivés pour limiter le modèle à la conversation.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: 'Quels modèles et serveurs gère-t-elle ?',
        itemHeadings: true,
        columns: ['Backend', 'Type', 'Remarques'],
        rows: [
          {
            'Backend': 'Sur l\'appareil',
            'Type': 'Hors ligne',
            'Remarques': 'GGUF via llama.cpp, modèles LiteRT, Apple MLX sur iPhone et, sur les téléphones compatibles, le modèle système intégré (Gemini Nano ou Apple Foundation Models)',
          },
          {
            'Backend': 'Ollama',
            'Type': 'Local ou cloud',
            'Remarques': 'Votre propre serveur ; le README indique qu\'Ollama Cloud est aussi pris en charge',
          },
          {
            'Backend': 'LM Studio',
            'Type': 'Local',
            'Remarques': 'Inclut le catalogue de modèles de LM Studio',
          },
          {
            'Backend': 'OpenRouter / Requesty / Standard Compute',
            'Type': 'Cloud',
            'Remarques': 'Votre propre clé d\'API est requise',
          },
          {
            'Backend': 'Compatible OpenAI',
            'Type': 'Local ou cloud',
            'Remarques': 'Serveur llama.cpp, vLLM, LocalAI, Jan et similaires',
          },
        ],
        note: 'Source : le tableau « Supported Backends » du README ; MLX et la prise en charge du modèle système intégré viennent des notes de la version 1.8.2, et les noms des deux modèles système du code source de l\'application. Le README cite Gemma, Qwen et DeepSeek R1 comme exemples de modèles sur l\'appareil ; aucune liste complète n\'a été trouvée.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient du README, des textes des boutiques ou des notes de version de GitHub et de l\'App Store ; aucun n\'a été testé de manière indépendante.**',
        ],
        items: [
          '**Bases du chat.** Réponses en streaming, markdown avec code coloré, formules LaTeX, journaux de raisonnement repliables pour des modèles comme DeepSeek R1, modification et régénération, réponses alternatives, prompts enregistrés et suggestions de suite.',
          '**Voix.** Dictée, conversations vocales et lecture à voix haute avec vitesse réglable et lecture en arrière-plan. Les notes de la 1.13.1 pour iPhone ajoutent un écran vocal avec des voix Kokoro sur l\'appareil.',
          '**Pièces jointes et export.** Photos, documents et autres fichiers ; avec les modèles sur l\'appareil qui ne voient pas les images, l\'application lit sur le téléphone le texte et les objets de la photo (ML Kit). Les chats s\'exportent en Markdown ou PDF.',
          '**Outils MCP.** Serveurs MCP locaux ou distants avec interrupteurs globaux et par conversation ; la version 1.9.0 a ajouté des appels d\'outils MCP en parallèle dans les sessions Gemma sur l\'appareil.',
          '**Personas et paramètres.** Prompts système personnalisés, réglage de temperature, top_p, limite de tokens et taille de contexte, et changement de modèle en pleine conversation.',
          '**Génération en arrière-plan.** Nouveauté de la 1.9.0 : les réponses continuent d\'arriver quand vous changez de conversation.',
          '**Historique, sauvegarde et synchronisation.** Historique local avec recherche, dossiers, épinglage et tags, archive de sauvegarde, synchronisation facultative chiffrée de bout en bout vers un bucket S3 que vous contrôlez et interface en au moins 15 langues.',
          '**Recherche web.** Désactivée par défaut ; elle utilise SearXNG, Brave Search ou Tavily, lit les premières pages et fournit au modèle des résultats avec leurs sources (ajoutée dans la version 1.11).',
          '**Bibliothèque et mémoire.** Importez des fichiers texte, Markdown, code et PDF que les chats peuvent interroger sur le téléphone, et conservez des souvenirs d\'un chat à l\'autre (ajouté dans la version 1.12.0).',
          '**Gestionnaire de modèles.** Recherche sur Hugging Face, ajout d\'un modèle par URL ou import de fichiers GGUF et LiteRT, avec des téléchargements en arrière-plan que l\'on peut mettre en pause (ajouté dans la version 1.11).',
          '**API locale et images.** Sur Android, l\'application peut servir un modèle chargé à d\'autres applications via un point de terminaison compatible OpenAI ; les réponses peuvent aussi inclure des images produites par votre propre serveur Stable Diffusion.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Les déclarations de confidentialité concordent entre les sources : la politique indique que LocalMind n\'utilise ni outil d\'analyse ni outil de suivi et n\'a pas de serveur central, la section « Sécurité des données » de Google Play déclare « Aucune donnée collectée » et « Aucune donnée partagée avec des tiers », et l\'étiquette de confidentialité de l\'App Store indique « Données non collectées ».** La [politique de confidentialité](https://momin.pro/privacy-policy-localmind) précise que les conversations, les réglages et les personas restent sur l\'appareil.',
          'Les requêtes partent directement vers le serveur ou le fournisseur que vous configurez : selon la politique, le trafic vers les serveurs locaux ne quitte pas votre réseau, tandis qu\'avec les fournisseurs cloud, les clés et les requêtes vont directement au fournisseur, qui les traite selon ses propres conditions.',
          'Certaines fonctions facultatives envoient des données à l\'extérieur. Une recherche web part vers le service de recherche que vous configurez, et les fournisseurs cloud reçoivent vos messages. Le guide de l\'API locale pour Android indique que le trafic HTTP depuis d\'autres appareils n\'est pas chiffré : utilisez-la uniquement sur un réseau de confiance, sans redirection de port.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le code source est public, ces déclarations peuvent donc être vérifiées par quiconque compile l\'appli, mais PromptQuorum n\'a audité ni le code ni le trafic réseau.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages et limites',
        columns: ['Avantage', 'En pratique', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Gratuite et open source',
            'En pratique': 'Pas de compte ni d\'abonnement, et le code sous licence MIT peut être lu et compilé.',
            'Limite / réserve': 'Un développeur principal et un dépôt d\'avril 2026 ; les sources n\'indiquent aucun engagement de support.',
          },
          {
            'Avantage': 'Trois façons d\'exécuter un modèle',
            'En pratique': 'Utilisez le téléphone, un serveur domestique ou une clé cloud depuis la même appli et changez en cours de conversation.',
            'Limite / réserve': 'La qualité sur l\'appareil dépend du téléphone et du modèle ; les modes distants exigent un serveur ou une clé accessibles.',
          },
          {
            'Avantage': 'Rythme de versions soutenu',
            'En pratique': 'GitHub affiche huit versions entre le 9 septembre et le 6 décembre 2026.',
            'Limite / réserve': 'iPhone et Android peuvent être sur des versions différentes au même moment.',
          },
          {
            'Avantage': 'Prise en charge des outils MCP',
            'En pratique': 'Les modèles peuvent appeler les outils exposés par les serveurs MCP que vous connectez.',
            'Limite / réserve': 'Le README cite l\'accès aux fichiers, les API web et les actions shell en exemple ; n\'activez que des serveurs de confiance.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle convient',
        items: [
          '**Les propriétaires d\'un serveur Ollama ou LM Studio** qui veulent une interface mobile pour celui-ci.',
          '**Ceux qui veulent discuter avec de petits modèles sur le téléphone** sans créer de compte.',
          '**Les bidouilleurs qui veulent des outils MCP sur mobile** et préfèrent une appli dont ils peuvent lire le code.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Performances en pratique.** PromptQuorum n\'a pas exécuté l\'appli : vitesse, consommation de batterie et qualité des réponses ne sont pas évaluées.',
          '**Si les deux plateformes concordent.** L\'App Store en est à la 1.13.1, alors que le dernier APK sur GitHub est la 1.12.2 ; les sources ne disent pas quand Android recevra l\'écran vocal de la 1.13.',
          '**Quelle base de données stocke les chats.** La politique de confidentialité cite Hive CE, tandis que le README et le fichier de dépendances de l\'application citent ObjectBox.',
          '**Si la politique couvre les fonctions récentes.** Elle est datée du 1er avril 2026 et ne mentionne ni les modèles sur l\'appareil, ni les outils MCP, ni la recherche web, ni la synchronisation S3.',
          '**Pas de version Windows ou Linux.** L\'App Store mentionne les Mac avec Apple Silicon, mais aucun téléchargement Windows ou Linux n\'est proposé.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[Enchanted](/fr/power-local-llm/enchanted-review)',
            'Plateformes': 'macOS, iOS',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Client Ollama minimal sans moteur d\'inférence propre',
          },
          {
            'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Client de chat sur l\'appareil avec sa propre bibliothèque de modèles',
          },
          {
            'Application': '[LM Playground](/fr/power-local-llm/lm-playground-review)',
            'Plateformes': 'Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Appli llama.cpp avec questions sur documents et dictée',
          },
          {
            'Application': '[Private Mind](/fr/power-local-llm/private-mind-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat hors ligne sur ExecuTorch avec questions sur documents',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels de chaque appli sur sa propre fiche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Existe-t-il une version de bureau ?',
            a: 'Il n\'existe pas de téléchargement pour Windows ou Linux. L\'App Store mentionne les Mac avec Apple Silicon (macOS 14.6 ou ultérieur), et le README cite une vue partagée pour les grands écrans. Vous pouvez aussi atteindre depuis le téléphone Ollama ou LM Studio sur un ordinateur.',
          },
          {
            q: 'Comment joindre mon serveur domestique en déplacement ?',
            a: 'Les sources ne décrivent aucun accès à distance intégré. Il vous faut votre propre chemin réseau sécurisé, par exemple un VPN ; n\'exposez pas sur Internet un serveur Ollama sans authentification.',
          },
          {
            q: 'Fonctionne-t-elle avec les modèles de raisonnement ?',
            a: 'Le README décrit des journaux de raisonnement repliables pour des modèles comme DeepSeek R1, et les notes de la 1.9.0 ajoutent une option pour omettre temperature et top_p pour les modèles de raisonnement qui les refusent.',
          },
          {
            q: 'Que deviennent mes conversations si je supprime l\'appli ?',
            a: 'Selon la politique, il n\'y a pas de serveur central : les conversations sont perdues sauf si vous les aviez sauvegardées ou aviez activé la synchronisation S3 ; le README décrit l\'export et l\'import d\'une archive de sauvegarde.',
          },
          {
            q: 'Où se trouve le code source de LocalMind sur GitHub ?',
            a: 'Le code complet se trouve dans le [dépôt LocalMind](https://github.com/abdulmominsakib/localmind) sur GitHub, sous licence MIT.',
          },
          {
            q: 'LocalMind fonctionne-t-elle hors ligne ?',
            a: 'Oui, avec les modèles sur l\'appareil : selon le texte de l\'App Store, le chat sur l\'appareil fonctionne hors ligne une fois le modèle téléchargé. Les fonctions serveur, cloud et recherche web exigent un réseau.',
          },
          {
            q: 'Comment connecter LocalMind à Ollama ?',
            a: 'Sur l\'ordinateur, définissez OLLAMA_HOST=0.0.0.0. Dans LocalMind, saisissez l\'adresse IP locale de l\'ordinateur avec le port 11434, pas localhost. Gardez le serveur sur un réseau de confiance.',
          },
          {
            q: 'LocalMind peut-elle lire mes documents ou chercher sur le web ?',
            a: 'Oui, d\'après les notes de version : la 1.12.0 a ajouté une bibliothèque pour les fichiers texte, Markdown, code et PDF, et la 1.11 une recherche web facultative via SearXNG, Brave Search ou Tavily, désactivée par défaut.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LocalMind est un moyen gratuit et sous licence MIT de discuter depuis Android ou iPhone avec de petits modèles sur l\'appareil ou avec votre propre environnement Ollama, LM Studio ou OpenRouter, avec en plus des outils MCP, la voix, les documents et une recherche web facultative ; son dépôt public permet en principe de vérifier ses déclarations de confidentialité. En revanche, c\'est un projet jeune avec un développeur principal, les versions iPhone et Android peuvent différer et sa politique de confidentialité ne mentionne pas les fonctions récentes. Elle convient à ceux qui font déjà tourner un serveur ou veulent une seule appli pour plusieurs backends ; ceux qui ne veulent que du chat hors ligne peuvent comparer [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), et les utilisateurs d\'iPhone qui n\'ont besoin que d\'une interface pour Ollama peuvent regarder [Enchanted](/fr/power-local-llm/enchanted-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LocalMind sur Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) — description, lien développeur, nombre de téléchargements, note, section Sécurité des données et date de mise à jour.',
          '[LocalMind sur l\'App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — description, version, notes de version, configuration requise, notes des utilisateurs et étiquette de confidentialité.',
          '[LocalMind sur GitHub](https://github.com/abdulmominsakib/localmind) — README, licence MIT, versions, notes de version et fichier de compilation.',
          '[Politique de confidentialité de LocalMind](https://momin.pro/privacy-policy-localmind) — déclarations sur le traitement et le stockage des données, en vigueur depuis le 1er avril 2026.',
          '[Abdul Momin Sakib](https://momin.pro) — portfolio du développeur qui présente LocalMind.',
          '[Guide de l\'API locale de LocalMind](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — le serveur local sur Android et son avertissement réseau.',
          '[FAQ d\'Ollama](https://docs.ollama.com/faq) — le réglage OLLAMA_HOST.',
          '[Authentification Ollama](https://docs.ollama.com/api/authentication) — l\'API locale d\'Ollama n\'exige aucune authentification.',
          '[LM Studio : Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — accès réseau et conseil d\'authentification.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis sur Enchanted](/fr/power-local-llm/enchanted-review) — un client Ollama minimal pour iPhone et Mac.',
          '[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source sur l\'appareil pour iOS et Android.',
          '[Avis sur LM Playground](/fr/power-local-llm/lm-playground-review) — une appli de chat gratuite basée sur llama.cpp pour Android.',
          '[Avis sur Private Mind](/fr/power-local-llm/private-mind-review) — une appli de chat hors ligne open source avec questions sur documents.',
          '[Les meilleures applis de LLM locaux pour Android en 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) — le panorama plus large pour Android.',
          '[Les meilleures applis de LLM locaux pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama plus large pour iPhone.',
          '[Guide de l\'IA locale sur Android](/fr/power-local-llm/local-ai-on-android-guide) — exécuter un LLM local sur le téléphone ou s\'en servir comme client.',
          '[Guide de l\'IA locale sur iPhone](/fr/power-local-llm/local-ai-on-iphone-guide) — les options sur iPhone, dont les applications qui se connectent à Ollama.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-ja.webp',
    title: 'LocalMindレビュー:オンデバイスと自前サーバーのモデルに使える無料チャットアプリ',
    seoTitle: 'LocalMindレビュー:無料Android/iPhone版',
    intro:
      'LocalMindは、個人開発者の[Abdul Momin Sakib](https://momin.pro)氏が公開している、AndroidとiPhone向けの無料のMITライセンスのチャットアプリです。入力はスマートフォン上のモデル、またはOllama、LM Studio、OpenRouter、OpenAI互換エンドポイントなど、利用者が選んだサーバーやプロバイダーに送られます。本レビューは、確認した[Google Playの掲載情報](https://play.google.com/store/apps/details?id=pro.momin.localmind)、[App Storeの掲載情報](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)、[プライバシーポリシー](https://momin.pro/privacy-policy-localmind)、公開[GitHubリポジトリ](https://github.com/abdulmominsakib/localmind)に基づいており、PromptQuorumは実機での検証を行っていません。',
    metaDescription:
      'LocalMindレビュー:オンデバイスモデル、Ollama、LM Studio、OpenRouterに対応する無料のAndroid/iPhoneチャットアプリ(MIT)。バックエンド、プライバシー、制約。',
    twitterDescription:
      'LocalMindレビュー:端末内モデルや自前のOllama・LM Studioサーバーで使える、オープンソースのAndroid/iPhoneチャットアプリ。MCPツールと未確認点も紹介。',
    audience:
      'ローカルまたは自前ホストの言語モデル向けに、無料のオープンソースのチャットアプリを探しているAndroid・iPhoneユーザー。対応バックエンド、端末内に残るデータ、情報源で確認できなかった点を知りたい方向けです。',
    readTime: '10分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LocalMind レビュー',
    targetKeywords: [
      'localmind アプリ レビュー',
      'localmind ollama android',
      'iphone ollama クライアント',
      'lm studio モバイルアプリ',
      'オープンソース ローカルllm アプリ android ios',
      'スマホ llm オフライン 実行',
      'mcp クライアント android アプリ',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMindは、AndroidとiPhone向けの無料・MITライセンスのチャットアプリです。小型モデルをスマートフォン上で実行するか、Ollama、LM Studio、OpenRouter、OpenAI互換サーバーに接続できます。** iPhone版は1.13.1、GitHub上の最新のAndroidリリースは1.12.2です。',
    quickAnswerTop: {
      ja: {
        question: 'LocalMindは無料で、オープンソースで、プライバシーは守られますか?',
        answer:
          '掲載情報とリポジトリによれば、はい。アプリは無料で広告や課金の表示はなく、コードはMITライセンスで、両ストアともデータは収集されないと表示しています。チャットのリクエストは設定したサーバーまたはプロバイダーに直接送られます。モデルのダウンロードや、ウェブ検索・MCPツール・同期などの任意機能もネットワークを使います。',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind)と[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)で無料配布。APKとソースコードは[GitHub](https://github.com/abdulmominsakib/localmind)にあります。',
          'バックエンド：端末上のGGUF・LiteRTモデル、Ollama、LM Studio、OpenRouter、Requesty、Standard Compute、OpenAI互換サーバー。',
          'チャット機能：推論の表示、音声、ファイルと写真の添付、ドキュメントライブラリ、メモリ、ペルソナ、任意のウェブ検索、MCPツール。',
          `ストアの数値：Google Playは10K+ダウンロード、506件のレビューで星4.6、米国App Storeは27件の評価で星4.4、GitHubスターは${st.ja('localmind')}。`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'LocalMindとは?', anchor: 'what-is-localmind' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '始め方', anchor: 'getting-started' },
      { label: '使えるモデルとサーバー', anchor: 'backends' },
      { label: '情報源で確認できる機能', anchor: 'key-features' },
      { label: 'プライバシーとネットワークの利用', anchor: 'privacy' },
      { label: 'トレードオフ:利点と制約', anchor: 'tradeoffs' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMindは、AndroidスマートフォンやiPhoneを、端末内の小型モデル、自前のOllamaやLM Studioサーバー、自分のキーで使うクラウドモデルに共通のチャット画面へと変えるアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'ストアからインストールし、モデルを動かす場所を選べば、アカウントなしでチャットできます。入力は選んだサーバーまたはプロバイダーに送られ、任意のウェブ検索やMCPツールを使うとその一部が外部にも渡ります。',
          },
        ],
        items: [
          '開発者：個人のFlutter開発者Abdul Momin Sakib氏。公開リポジトリは2026年4月に作成され、READMEには13人の貢献者が掲載されています。若いプロジェクトです。',
          '対応プラットフォーム:AndroidとiPhone。Google PlayまたはApp Storeからインストールでき、GitHubの各リリースにもAPKが添付されています。',
          '更新状況：ソースの最終更新は2026年12月15日。App Storeは1.13.1（2026年12月11日）、GitHubの最新リリースは1.12.2（2026年12月6日）で、Google Playにも同日の更新が表示されています。',
          'モデル:端末内の小型GGUF/LiteRTモデル、またはサーバーやプロバイダーが提供する任意のモデル。',
          '未解決の点：プライバシーポリシーは2026年4月付けで、新しい機能を扱っていません。後述の未確認事項を参照してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、確認したGoogle PlayとApp Storeの掲載情報、プライバシーポリシー、開発者のサイト、公開GitHubリポジトリ(README、ライセンス、リリース、リリースノート)に基づいています。PromptQuorumはこのアプリのテストやベンチマークを行っていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'LocalMindとは?',
        content: [
          '**LocalMindは、Flutterで作られたチャットアプリで、入力をスマートフォン上のモデル、または利用者が選んだサーバーやプロバイダーに送ります。** [README](https://github.com/abdulmominsakib/localmind)によると、端末内モデルはllama.cppで動くGGUFファイルとGemmaなどのLiteRTモデルで、リモートの選択肢には[Ollama](https://ollama.com/)、[LM Studio](https://lmstudio.ai/)、[OpenRouter](https://openrouter.ai/)、[Requesty](https://www.requesty.ai/)が挙げられています。',
          '開発者のAbdul Momin Sakib氏は、自身の[ポートフォリオサイト](https://momin.pro)にLocalMindを掲載し、両ストアで「LocalMind: Ollama & LM Studio」として公開しています。Google Playの提供元名はuixxyと表示され、開発者サイトはmomin.pro、プライバシーポリシーも同じです。LocalMindという名前の製品はほかにもある可能性があります。このレビューはAndroidパッケージ名pro.momin.localmindのアプリのみを扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**LocalMindはストアアプリです。Google PlayまたはApp Storeからインストールするか、GitHubからAPKを入手できます。** ソースコードはリリースと同じリポジトリにあります。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind)（無料）。ビルドファイルではAndroid 8.0以降',
          },
          {
            'プラットフォーム': 'iPhone / iPad',
            '入手先': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)（無料。iOS／iPadOS 17.6以降）',
          },
          {
            'プラットフォーム': 'Mac（Appleシリコン）',
            '入手先': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)（macOS 14.6以降）',
          },
          {
            'プラットフォーム': 'Android APK',
            '入手先': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases)(app-release.apk)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[momin.pro](https://momin.pro)(開発者のポートフォリオ)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[LocalMindのプライバシーポリシー](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[GitHub](https://github.com/abdulmominsakib/localmind)(MIT)',
          },
        ],
        note: 'App Storeは1.13.1（2026年12月11日更新）で、Apple Vision（visionOS 1.3以降）も記載しています。GitHubの最新リリースは2026年12月6日公開の1.12.2（ビルド102）で、Google Playはバージョン番号なしで2026年12月6日の更新を表示しています。Androidの最低バージョンはビルドファイル（minSdk 26）に基づきます。製品専用のウェブサイトは見つかりませんでした。Google Playの開発者リンクは上記ポートフォリオに飛び、リポジトリにホームページ欄はありません。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: [
          '**セットアップはREADMEとストア掲載情報の記載順に沿っています。PromptQuorumはこれらの手順を実行していません。**',
        ],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'Google PlayまたはApp StoreからLocalMindをインストールします。いずれの情報源にもアカウントの記載はありません。',
          },
          {
            title: 'モデルを動かす場所を選ぶ',
            whyItMatters: 'オフライン利用ならモデルをスマートフォンにダウンロードし、そうでなければサーバーやAPIキーを登録します。同じネットワークのパソコンにはlocalhostではなくLAN内のIPアドレスを入力します。OllamaではOLLAMA_HOST=0.0.0.0を設定し、LM Studioでは「Serve on Local Network」をオンにします。OllamaのローカルAPIは認証が不要なので信頼できるネットワーク内に留めてください。LM Studioは認証の有効化を推奨しています。',
          },
          {
            title: 'チャット、添付、音声入力',
            whyItMatters: 'チャットを始め、画像対応モデル向けに写真やファイルを添付するか、音声で入力します。一時チャットはメモリ上でのみ動作し、履歴には保存されません。',
          },
          {
            title: '必要ならMCPツールを接続する',
            whyItMatters: 'MCPサーバーは全体またはチャットごとにオンにできます。READMEはツール呼び出し対応モデルの利用を案内しています。オフのままならモデルは通常の会話に限定されます。',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: '使えるモデルとサーバー',
        itemHeadings: true,
        columns: ['バックエンド', '種別', '備考'],
        rows: [
          {
            'バックエンド': '端末内',
            '種別': 'オフライン',
            '備考': 'llama.cppのGGUF、LiteRT、iPhoneではApple MLX、対応端末では内蔵システムモデル（Gemini NanoまたはApple Foundation Models）',
          },
          {
            'バックエンド': 'Ollama',
            '種別': 'ローカルまたはクラウド',
            '備考': '自前のサーバー。READMEではOllama Cloudにも対応と記載',
          },
          {
            'バックエンド': 'LM Studio',
            '種別': 'ローカル',
            '備考': 'LM Studioのモデルカタログを含む',
          },
          {
            'バックエンド': 'OpenRouter / Requesty / Standard Compute',
            '種別': 'クラウド',
            '備考': '自分のAPIキーが必要',
          },
          {
            'バックエンド': 'OpenAI互換',
            '種別': 'ローカルまたはクラウド',
            '備考': 'llama.cppサーバー、vLLM、LocalAI、Janなど',
          },
        ],
        note: '出典：READMEの「Supported Backends」表。MLXと内蔵システムモデルへの対応は1.8.2のリリースノートに、2つのシステムモデル名はアプリのソースコードに基づきます。READMEは端末上モデルの例としてGemma、Qwen、DeepSeek R1を挙げていますが、完全な一覧は見つかりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下の各項目は、README、ストアの説明文、GitHubとApp Storeのリリースノートに基づくもので、独自の検証はしていません。**',
        ],
        items: [
          '**チャットの基本機能。** ストリーミング表示、コードのシンタックスハイライト付きMarkdown、LaTeX数式、DeepSeek R1などの推論過程を折りたためるログ、編集と再生成、別の返答の切り替え、保存済みプロンプト、フォローアップの提案。',
          '**音声。** 音声入力、音声会話、速度調整とバックグラウンド再生に対応した読み上げ。iPhone版1.13.1のノートには、端末上のKokoro音声を使うVoice画面の追加が記載されています。',
          '**添付と書き出し。** 写真、ドキュメント、その他のファイル。画像を読めない端末上モデルでは、アプリがスマートフォン上で写真内の文字や物体を読み取ります（ML Kit）。チャットはMarkdownまたはPDFに書き出せます。',
          '**MCPツール。** ローカルまたはリモートのMCPサーバーを、グローバルとチャットごとのスイッチで管理。バージョン1.9.0で、端末内のGemmaセッションでMCPツールの並列呼び出しに対応。',
          '**ペルソナとパラメーター。** カスタムのシステムプロンプト、temperature、top_p、トークン上限、コンテキストサイズの調整、会話の途中でのモデル切り替え。',
          '**バックグラウンド生成。** 1.9.0で追加。チャットを切り替えても返答の生成が続きます。',
          '**履歴・バックアップ・同期。** フォルダ、ピン留め、タグ付きの検索可能なローカル履歴、バックアップアーカイブ、自分で管理するS3バケットへの任意のエンドツーエンド暗号化同期、15以上の言語のUI。',
          '**ウェブ検索。** 初期状態はオフ。SearXNG、Brave Search、Tavilyのいずれかを使い、上位ページを読んで出典付きの結果をモデルに渡します（バージョン1.11で追加）。',
          '**ライブラリとメモリ。** テキスト、Markdown、コード、PDFを取り込むとチャットがスマートフォン上で検索でき、チャットをまたぐ記憶も保持できます（1.12.0で追加）。',
          '**モデル管理。** Hugging Faceの検索、URLからの追加、GGUFやLiteRTファイルの取り込みに対応し、バックグラウンドのダウンロードは一時停止できます（1.11で追加）。',
          '**ローカルAPIと画像。** Androidでは、読み込んだモデルをOpenAI互換エンドポイント経由で他のアプリに提供できます。自分のStable Diffusionサーバーが描いた画像を返信に含めることもできます。',
          '**表示言語と読み上げ音声。** [翻訳ファイル](https://github.com/abdulmominsakib/localmind/tree/main/lib/l10n)には日本語があり、設定の言語項目は端末の言語に合わせる指定にもできます。一方、アプリがダウンロード用に用意するKitten、Piper、Kokoroの音声はソースコード上すべて英語です。日本語で読み上げる場合は端末標準の音声合成（System TTS）を使います（2026年12月18日確認）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワークの利用',
        content: [
          '**プライバシーに関する記載は情報源の間で一致しています。ポリシーは、LocalMindが分析・追跡ツールを使わず中央サーバーも持たないとしており、Google Playの「データセーフティ」は「収集されるデータなし」「第三者と共有されるデータなし」、App Storeのプライバシーラベルは「データ非収集」と表示しています。** [プライバシーポリシー](https://momin.pro/privacy-policy-localmind)は、会話、設定、ペルソナが端末内にのみ保存されると述べています。',
          'リクエストは、利用者が設定したサーバーまたはプロバイダーに直接送られます。ポリシーによれば、ローカルサーバーへの通信はネットワークの外に出ず、クラウドプロバイダーの場合はキーとリクエストがプロバイダーに直接送られ、プロバイダー側の規約に従って処理されます。',
          '任意機能の中にはデータを外部に送るものがあります。ウェブ検索は設定した検索サービスに、クラウド提供元にはメッセージが送られます。Android向けローカルAPIガイドによると、他の端末からのHTTP通信は暗号化されません。信頼できるネットワークでのみ使い、ポート転送は避けてください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'ソースコードは公開されているため、アプリをビルドすれば誰でもこれらの記載を検証できます。ただしPromptQuorumは、コードやネットワーク通信の監査を行っていません。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:利点と制約',
        columns: ['利点', '実際の使用での意味', '制約・注意点'],
        rows: [
          {
            '利点': '無料でオープンソース',
            '実際の使用での意味': 'アカウントも購読も不要で、MITライセンスのコードは誰でも読んでビルドできます。',
            '制約・注意点': '主な開発者は1人で、リポジトリは2026年4月の作成です。サポートの約束は情報源に記載がありません。',
          },
          {
            '利点': 'モデルの動かし方が3通り',
            '実際の使用での意味': 'スマートフォン、自宅サーバー、クラウドキーを同じアプリで使い、チャットの途中でも切り替えられます。',
            '制約・注意点': '端末内の品質は機種とモデル次第で、リモート利用には接続可能なサーバーまたはキーが必要です。',
          },
          {
            '利点': 'リリースの頻度が高い',
            '実際の使用での意味': 'GitHubには2026年9月9日から12月6日までに8件のリリースがあります。',
            '制約・注意点': 'iPhone版とAndroid版のバージョンが同時期に異なることがあります。',
          },
          {
            '利点': 'MCPツールに対応',
            '実際の使用での意味': '接続したMCPサーバーが提供するツールを、モデルが呼び出せます。',
            '制約・注意点': 'READMEは例としてファイルアクセス、ウェブAPI、シェル操作を挙げています。信頼できるサーバーだけを有効にしてください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**OllamaまたはLM Studioサーバーの所有者**で、スマートフォンから使う画面が欲しい人。',
          '**アカウントなしで、スマートフォン上の小型モデルとチャットしたい人。**',
          '**スマートフォンでMCPツールを試したい人**で、ソースが読めるアプリを好む人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実際の性能。** PromptQuorumはアプリを実行していないため、速度、バッテリー消費、回答品質は評価していません。',
          '**両プラットフォームが同じかどうか。** App Storeは1.13.1、GitHubの最新APKは1.12.2です。Androidに1.13のVoice画面がいつ届くかは情報源に記載がありません。',
          '**チャットを保存するデータベース。** プライバシーポリシーはHive CE、READMEとアプリの依存関係ファイルはObjectBoxを挙げています。',
          '**ポリシーが新機能を対象としているか。** 2026年4月1日付けで、端末上モデル、MCPツール、ウェブ検索、S3同期の記載はありません。',
          '**WindowsとLinux版はありません。** App StoreはAppleシリコン搭載Macを記載していますが、Windows・Linux向けのダウンロードは提供されていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '料金/ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Enchanted](/ja/power-local-llm/enchanted-review)',
            'プラットフォーム': 'macOS、iOS',
            '料金/ライセンス': '無料 / Apache 2.0',
            '主な違い': '独自の推論エンジンを持たない、最小限のOllamaクライアント',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iOS、Android',
            '料金/ライセンス': '無料 / MIT',
            '主な違い': '独自のモデルライブラリを持つ端末内チャットクライアント',
          },
          {
            'アプリ': '[LM Playground](/ja/power-local-llm/lm-playground-review)',
            'プラットフォーム': 'Android',
            '料金/ライセンス': '無料 / MIT',
            '主な違い': '文書Q&Aと音声入力を備えたllama.cppアプリ',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            'プラットフォーム': 'iOS、Android',
            '料金/ライセンス': '無料 / MIT',
            '主な違い': '文書Q&Aを備えた、ExecuTorchベースのオフラインチャット',
          },
        ],
        note: '競合の情報は変わりやすいため、各アプリの最新の料金、ライセンス、対応プラットフォームはそれぞれの掲載ページでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'デスクトップ版はありますか?',
            a: 'WindowsとLinux向けのダウンロードはありません。App StoreはAppleシリコン搭載Mac（macOS 14.6以降）を記載し、READMEは大画面向けの分割表示を挙げています。パソコン上のOllamaやLM Studioにはスマートフォンから接続することもできます。',
          },
          {
            q: '外出先から自宅のサーバーに接続するには?',
            a: '情報源には組み込みのリモートアクセス機能の説明はありません。VPNなど自前の安全な経路が必要です。認証のないOllamaサーバーをインターネットに公開しないでください。',
          },
          {
            q: '推論モデルでも使えますか?',
            a: 'READMEはDeepSeek R1などの推論過程を折りたためるログを挙げており、1.9.0のノートには、temperatureとtop_pを受け付けない推論モデル向けにそれらを省略するオプションの追加が記載されています。',
          },
          {
            q: 'アプリを削除するとチャットはどうなりますか?',
            a: 'ポリシーによれば中央サーバーはないため、バックアップしたかS3同期を有効にしていた場合を除き、会話は失われます。READMEには、バックアップアーカイブの書き出しと読み込みが記載されています。',
          },
          {
            q: 'LocalMindのソースコードはGitHubのどこにありますか？',
            a: '全コードはGitHubの[LocalMindリポジトリ](https://github.com/abdulmominsakib/localmind)にMITライセンスで公開されています。',
          },
          {
            q: 'LocalMindはオフラインで使えますか？',
            a: '端末上モデルなら可能です。App Storeの説明では、モデルをダウンロードした後は端末上チャットがオフラインで動作します。サーバー、クラウド、ウェブ検索の機能にはネットワークが必要です。',
          },
          {
            q: 'LocalMindをOllamaに接続するには？',
            a: 'パソコン側でOLLAMA_HOST=0.0.0.0を設定します。LocalMindにはlocalhostではなく、パソコンのLAN内IPアドレスとポート11434を入力します。サーバーは信頼できるネットワーク内に置いてください。',
          },
          {
            q: 'LocalMindはドキュメントの読み込みやウェブ検索ができますか？',
            a: 'リリースノートによると可能です。1.12.0でテキスト、Markdown、コード、PDF向けのライブラリが、1.11でSearXNG、Brave Search、Tavilyによる任意のウェブ検索が追加されました。検索は初期状態でオフです。',
          },
          {
            q: 'LocalMindは日本語で使えますか？',
            a: 'GitHubの[翻訳ファイル](https://github.com/abdulmominsakib/localmind/tree/main/lib/l10n)には日本語の表示があります。2026年12月18日に1.12.2とmainブランチを確認したところ、長めの文言の1割強は英語のままでした。App Storeの言語欄は英語のみです。内蔵のダウンロード音声は英語なので、日本語の読み上げには端末の音声合成を使います。日本語の回答品質は選ぶモデルによって異なり、PromptQuorumは検証していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'LocalMindは、AndroidやiPhoneから、端末内の小型モデルや自分のOllama、LM Studio、OpenRouter環境とチャットできる、無料のMITライセンスのアプリです。MCPツール、音声、ドキュメント、任意のウェブ検索にも対応し、公開リポジトリがあるため、プライバシーに関する記載は原理的に検証できます。一方で、中心となる開発者が1人の新しいプロジェクトであり、iPhone版とAndroid版のバージョンが異なることがあり、プライバシーポリシーは新しい機能に触れていません。すでにサーバーを運用している人や、複数のバックエンドを1つのアプリで使いたい人に向いています。オフラインのチャットだけが目的なら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、iPhoneでOllama用の画面だけが必要なら[Enchanted](/ja/power-local-llm/enchanted-review)も比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Google PlayのLocalMind](https://play.google.com/store/apps/details?id=pro.momin.localmind) — 説明文、開発者リンク、ダウンロード数、評価、データセーフティ、更新日。',
          '[App StoreのLocalMind](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — 説明、バージョン、リリースノート、動作要件、評価、プライバシーラベル。',
          '[GitHubのLocalMind](https://github.com/abdulmominsakib/localmind) — README、MITライセンス、リリース、リリースノート、ビルドファイル。',
          '[LocalMindのプライバシーポリシー](https://momin.pro/privacy-policy-localmind) — データの取り扱いと保存に関する記載。2026年4月1日施行。',
          '[Abdul Momin Sakib](https://momin.pro) — LocalMindを掲載している開発者のポートフォリオ。',
          '[LocalMindのローカルAPIガイド](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — Androidのローカルサーバーとネットワークの注意点。',
          '[Ollama FAQ](https://docs.ollama.com/faq) — OLLAMA_HOSTの設定。',
          '[Ollamaの認証](https://docs.ollama.com/api/authentication) — OllamaのローカルAPIは認証不要。',
          '[LM Studio：Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — ネットワークアクセスと認証の推奨。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Enchantedレビュー](/ja/power-local-llm/enchanted-review) — iPhoneとMac向けの最小限のOllamaクライアント。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの、無料でオープンソースの端末内チャットクライアント。',
          '[LM Playgroundレビュー](/ja/power-local-llm/lm-playground-review) — Android向けの無料のllama.cppチャットアプリ。',
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — 文書Q&Aを備えたオープンソースのオフラインチャットアプリ。',
          '[2026年版 Android向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-android-2026) — Android向けのより広い比較記事。',
          '[2026年版 iPhone向けローカルLLMアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較記事。',
          '[AndroidのローカルAIガイド](/ja/power-local-llm/local-ai-on-android-guide) — スマートフォンでローカルLLMを動かす方法と、クライアントとしての使い方。',
          '[iPhoneのローカルAIガイド](/ja/power-local-llm/local-ai-on-iphone-guide) — Ollamaに接続するアプリを含むiPhoneの選択肢。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-pt.webp',
    title: 'Análise do LocalMind: app de chat gratuito para modelos locais e auto-hospedados',
    seoTitle: 'Análise do LocalMind: chat com IA para Android e iPhone',
    intro:
      'O LocalMind é um app de chat gratuito, com licença MIT, para Android e iPhone, do desenvolvedor independente [Abdul Momin Sakib](https://momin.pro). Ele envia suas mensagens para um modelo no celular ou para um servidor ou provedor que você escolher: Ollama, LM Studio, OpenRouter ou qualquer endpoint compatível com OpenAI. Esta análise se baseia na [ficha do Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind), na [ficha da App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480), na [política de privacidade](https://momin.pro/privacy-policy-localmind) e no [repositório público do GitHub](https://github.com/abdulmominsakib/localmind); a PromptQuorum não testou o app na prática.',
    metaDescription:
      'Análise do LocalMind: app de chat gratuito (MIT) para Android e iPhone com modelos no dispositivo, Ollama, LM Studio e OpenRouter. Privacidade e limites.',
    twitterDescription:
      'Análise do LocalMind: um app de chat de código aberto para Android e iPhone com modelos no dispositivo ou seu próprio servidor Ollama ou LM Studio, mais ferramentas MCP e dúvidas em aberto.',
    audience:
      'Usuários de Android e iPhone que querem um app de chat gratuito e de código aberto para modelos de linguagem locais ou auto-hospedados, e que precisam saber quais backends ele aceita, o que fica no dispositivo e o que as fontes não confirmam.',
    readTime: '10 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do LocalMind',
    targetKeywords: [
      'localmind app avaliação',
      'localmind ollama android',
      'cliente ollama para iphone',
      'app mobile lm studio',
      'app llm local código aberto android ios',
      'executar llm no celular offline',
      'cliente mcp app android',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**O LocalMind é um app de chat gratuito, com licença MIT, para Android e iPhone que executa modelos pequenos no celular ou se conecta a Ollama, LM Studio, OpenRouter ou qualquer servidor compatível com OpenAI.** Versão para iPhone: 1.13.1; para Android no GitHub: 1.12.2.',
    quickAnswerTop: {
      pt: {
        question: 'O LocalMind é gratuito, de código aberto e privado?',
        answer:
          'Segundo as fichas e o repositório, sim: o app é gratuito, sem anúncios nem compras exibidos, o código tem licença MIT e as duas lojas declaram que nenhum dado é coletado. As solicitações do chat vão diretamente para o servidor ou provedor que você configurar; downloads de modelos e recursos opcionais, como busca na web, ferramentas MCP ou sincronização, também usam a rede.',
        bullets: [
          'Gratuito no [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) e na [App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480); APK e código-fonte no [GitHub](https://github.com/abdulmominsakib/localmind).',
          'Backends: modelos GGUF e LiteRT no dispositivo, Ollama, LM Studio, OpenRouter, Requesty, Standard Compute e servidores compatíveis com OpenAI.',
          'Extras do chat: exibição do raciocínio, voz, anexos de arquivos e fotos, biblioteca de documentos, memória, personas, busca na web opcional e ferramentas MCP.',
          `Sinais das lojas, consultados em 18 de dezembro de 2026: mais de 10K downloads no Google Play com 4,6 estrelas em 506 avaliações, 4,4 estrelas em 27 classificações na App Store dos EUA e ${st.pt('localmind')} estrelas no GitHub.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o LocalMind?', anchor: 'what-is-localmind' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Como começar', anchor: 'getting-started' },
      { label: 'Quais modelos e servidores ele aceita?', anchor: 'backends' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Privacidade e uso da rede', anchor: 'privacy' },
      { label: 'Prós e contras: benefícios vs. limitações', anchor: 'tradeoffs' },
      { label: 'Para quem é indicado', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O LocalMind transforma um celular Android ou um iPhone em uma interface de chat única para modelos pequenos no dispositivo, seu próprio servidor Ollama ou LM Studio e modelos na nuvem acessados com sua própria chave.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala pela loja, escolhe onde o modelo roda e conversa sem criar conta; suas mensagens vão para o servidor ou provedor escolhido, e a busca na web ou as ferramentas MCP opcionais repassam partes delas.',
          },
        ],
        items: [
          'Desenvolvedor: Abdul Momin Sakib, desenvolvedor independente de Flutter; o repositório público é de abril de 2026 e o README credita 13 colaboradores, ou seja, o projeto é jovem.',
          'Plataformas: Android e iPhone, com instalação pelo Google Play ou pela App Store; cada versão no GitHub também traz um APK anexado.',
          'Atualidade: última atualização do código em 15 de dezembro de 2026. A App Store mostra a 1.13.1 (11 de dezembro de 2026); o lançamento mais recente no GitHub é o 1.12.2 (6 de dezembro de 2026), e o Google Play mostra uma atualização no mesmo dia.',
          'Modelos: modelos GGUF e LiteRT pequenos no dispositivo, ou qualquer modelo que seu servidor ou provedor ofereça.',
          'Questão em aberto: a política de privacidade é de abril de 2026 e não cobre os recursos mais novos; veja a lista de pontos não verificados abaixo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas fichas do Google Play e da App Store, na política de privacidade, no site do desenvolvedor e no repositório público do GitHub (README, licença, versões e notas de versão). A PromptQuorum não testou nem mediu o desempenho do app.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'O que é o LocalMind?',
        content: [
          '**O LocalMind é um app de chat feito com Flutter que envia suas mensagens para um modelo no celular ou para um servidor ou provedor que você escolher.** Segundo o [README](https://github.com/abdulmominsakib/localmind), os modelos no dispositivo são arquivos GGUF executados via llama.cpp e modelos LiteRT como o Gemma, enquanto as opções remotas incluem [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/), [OpenRouter](https://openrouter.ai/) e [Requesty](https://www.requesty.ai/).',
          'O desenvolvedor, Abdul Momin Sakib, lista o LocalMind em seu [site de portfólio](https://momin.pro) e o publica nas duas lojas como "LocalMind: Ollama & LM Studio". O Google Play mostra o nome de editor uixxy, com momin.pro como site do desenvolvedor e a mesma política de privacidade. Outros produtos podem usar o nome LocalMind; esta análise trata apenas do app com o nome de pacote Android pro.momin.localmind.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O LocalMind é um app de loja: instale pelo Google Play ou pela App Store, ou instale o APK pelo GitHub.** O código-fonte fica no mesmo repositório das versões.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (grátis); Android 8.0 ou superior segundo o arquivo de build',
          },
          {
            'Plataforma': 'iPhone / iPad',
            'Onde obter': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (grátis; iOS ou iPadOS 17.6 ou superior)',
          },
          {
            'Plataforma': 'Mac (Apple Silicon)',
            'Onde obter': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (macOS 14.6 ou superior)',
          },
          {
            'Plataforma': 'APK para Android',
            'Onde obter': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[momin.pro](https://momin.pro) (portfólio do desenvolvedor)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[Política de privacidade do LocalMind](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'Plataforma': 'Código-fonte',
            'Onde obter': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'A App Store mostra a 1.13.1, atualizada em 11 de dezembro de 2026, e também lista o Apple Vision (visionOS 1.3 ou superior); o lançamento mais recente no GitHub é o 1.12.2 (build 102), publicado em 6 de dezembro de 2026; o Google Play mostra uma atualização em 6 de dezembro de 2026 sem número de versão. A versão mínima do Android vem do arquivo de build (minSdk 26). Não foi encontrado um site próprio do produto: o link do desenvolvedor no Google Play leva ao portfólio acima e o repositório não tem campo de página inicial.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**A configuração segue a ordem descrita no README e nas fichas das lojas; a PromptQuorum não executou estas etapas.**',
        ],
        numberedItems: [
          {
            title: 'Instale o app',
            whyItMatters: 'Instale o LocalMind pelo Google Play ou pela App Store; nenhuma das fontes menciona conta.',
          },
          {
            title: 'Escolha onde o modelo roda',
            whyItMatters: 'Baixe um modelo no celular para usar offline, ou adicione seu servidor ou chave de API. Para um computador na sua rede, informe o endereço IP local dele, não localhost: no Ollama, defina OLLAMA_HOST=0.0.0.0; no LM Studio, ative "Serve on Local Network". A API local do Ollama não exige autenticação, então mantenha-a em uma rede confiável; o LM Studio recomenda ativar a autenticação.',
          },
          {
            title: 'Converse, anexe ou dite',
            whyItMatters: 'Inicie uma conversa, anexe fotos ou arquivos para modelos com visão ou dite sua mensagem; os chats temporários rodam na memória e não vão para o histórico.',
          },
          {
            title: 'Conecte ferramentas MCP (opcional)',
            whyItMatters: 'Os servidores MCP podem ser ativados globalmente ou por chat; o README orienta usar um modelo com suporte a chamadas de ferramentas. Deixe-os desligados para o modelo ficar só na conversa.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: 'Quais modelos e servidores ele aceita?',
        itemHeadings: true,
        columns: ['Backend', 'Tipo', 'Observações'],
        rows: [
          {
            'Backend': 'No dispositivo',
            'Tipo': 'Offline',
            'Observações': 'GGUF via llama.cpp, modelos LiteRT, Apple MLX no iPhone e, em celulares compatíveis, o modelo de sistema integrado (Gemini Nano ou Apple Foundation Models)',
          },
          {
            'Backend': 'Ollama',
            'Tipo': 'Local ou nuvem',
            'Observações': 'Seu próprio servidor; o README diz que o Ollama Cloud também é aceito',
          },
          {
            'Backend': 'LM Studio',
            'Tipo': 'Local',
            'Observações': 'Inclui o catálogo de modelos do LM Studio',
          },
          {
            'Backend': 'OpenRouter / Requesty / Standard Compute',
            'Tipo': 'Nuvem',
            'Observações': 'Exige sua própria chave de API',
          },
          {
            'Backend': 'Compatível com OpenAI',
            'Tipo': 'Local ou nuvem',
            'Observações': 'Servidor llama.cpp, vLLM, LocalAI, Jan e similares',
          },
        ],
        note: 'Fonte: a tabela "Supported Backends" do README; o MLX e o suporte ao modelo de sistema integrado vêm das notas da versão 1.8.2, e os nomes dos dois modelos de sistema, do código-fonte do app. O README cita Gemma, Qwen e DeepSeek R1 como exemplos de modelos no dispositivo; não foi encontrada uma lista completa.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do README, dos textos das lojas ou das notas de versão do GitHub e da App Store; nenhum foi testado de forma independente.**',
        ],
        items: [
          '**Básico do chat.** Respostas em streaming, markdown com código realçado, fórmulas LaTeX, registros de raciocínio recolhíveis para modelos como o DeepSeek R1, editar e regenerar, respostas alternativas, prompts salvos e sugestões de continuação.',
          '**Voz.** Ditado, conversas por voz e leitura em voz alta com velocidade ajustável e reprodução em segundo plano. As notas da 1.13.1 para iPhone incluem uma tela de voz com vozes Kokoro no dispositivo.',
          '**Anexos e exportação.** Fotos, documentos e outros arquivos; com modelos no dispositivo que não enxergam imagens, o app lê no próprio celular o texto e os objetos da foto (ML Kit). Os chats podem ser exportados em Markdown ou PDF.',
          '**Ferramentas MCP.** Servidores MCP locais ou remotos com chaves globais e por chat; a versão 1.9.0 adicionou chamadas paralelas de ferramentas MCP em sessões do Gemma no dispositivo.',
          '**Personas e parâmetros.** Prompts de sistema personalizados, temperature, top_p, limite de tokens e tamanho de contexto ajustáveis, e troca de modelo no meio da conversa.',
          '**Geração em segundo plano.** Novidade da 1.9.0: as respostas continuam chegando quando você troca de chat.',
          '**Histórico, backup e sincronização.** Histórico local com busca, pastas, fixação e tags, um arquivo de backup, sincronização opcional com criptografia de ponta a ponta para um bucket S3 que você controla e interface em pelo menos 15 idiomas.',
          '**Busca na web.** Desativada por padrão; usa SearXNG, Brave Search ou Tavily, lê as primeiras páginas e entrega ao modelo resultados com citações (adicionada na versão 1.11).',
          '**Biblioteca e memória.** Importe arquivos de texto, Markdown, código e PDF que os chats podem pesquisar no celular e mantenha memórias entre os chats (adicionado na versão 1.12.0).',
          '**Gerenciador de modelos.** Pesquise no Hugging Face, adicione um modelo por URL ou importe arquivos GGUF e LiteRT, com downloads em segundo plano que podem ser pausados (adicionado na versão 1.11).',
          '**API local e imagens.** No Android, o app pode disponibilizar um modelo carregado a outros apps por um endpoint compatível com OpenAI; as respostas também podem incluir imagens geradas pelo seu próprio servidor Stable Diffusion.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**As declarações de privacidade coincidem entre as fontes: a política diz que o LocalMind não usa ferramentas de análise nem de rastreamento e não tem servidor central, a seção "Segurança dos dados" do Google Play declara "Nenhum dado coletado" e "Nenhum dado compartilhado com terceiros", e o rótulo de privacidade da App Store diz "Dados não coletados".** A [política de privacidade](https://momin.pro/privacy-policy-localmind) afirma que conversas, configurações e personas ficam no dispositivo.',
          'As solicitações vão diretamente para o servidor ou provedor que você configurar: segundo a política, o tráfego para servidores locais não sai da sua rede, enquanto, com provedores na nuvem, chaves e solicitações vão direto ao provedor, que as trata conforme os próprios termos.',
          'Alguns recursos opcionais enviam dados para fora. Uma busca na web vai para o serviço de busca que você configurar, e os provedores de nuvem recebem suas mensagens. O guia da API local para Android informa que o tráfego HTTP de outros dispositivos não é criptografado: use-a somente em uma rede confiável e sem redirecionamento de portas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O código-fonte é público, então quem compilar o app pode verificar essas declarações, mas a PromptQuorum não auditou o código nem o tráfego de rede.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras: benefícios vs. limitações',
        columns: ['Benefício', 'Na prática', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'Gratuito e de código aberto',
            'Na prática': 'Sem conta nem assinatura, e o código com licença MIT pode ser lido e compilado.',
            'Limitação / ressalva': 'Um desenvolvedor principal e um repositório de abril de 2026; as fontes não indicam compromisso de suporte.',
          },
          {
            'Benefício': 'Três formas de executar um modelo',
            'Na prática': 'Use o celular, um servidor doméstico ou uma chave na nuvem no mesmo app e troque no meio do chat.',
            'Limitação / ressalva': 'A qualidade no dispositivo depende do celular e do modelo; os modos remotos exigem um servidor ou chave acessíveis.',
          },
          {
            'Benefício': 'Ritmo rápido de versões',
            'Na prática': 'O GitHub mostra oito lançamentos entre 9 de setembro e 6 de dezembro de 2026.',
            'Limitação / ressalva': 'iPhone e Android podem estar em versões diferentes ao mesmo tempo.',
          },
          {
            'Benefício': 'Suporte a ferramentas MCP',
            'Na prática': 'Os modelos podem chamar ferramentas expostas pelos servidores MCP que você conectar.',
            'Limitação / ressalva': 'O README cita acesso a arquivos, APIs web e ações de shell como exemplos; ative apenas servidores de confiança.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Quem tem um servidor Ollama ou LM Studio** e quer uma interface de celular para ele.',
          '**Quem quer conversar com modelos pequenos no celular** sem criar conta.',
          '**Entusiastas que querem ferramentas MCP no celular** e preferem um app cujo código possam ler.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Desempenho na prática.** A PromptQuorum não executou o app, então velocidade, consumo de bateria e qualidade das respostas não foram avaliados.',
          '**Se as duas plataformas são iguais.** A App Store está na 1.13.1, enquanto o APK mais recente no GitHub é o 1.12.2; as fontes não dizem quando o Android receberá a tela de voz da 1.13.',
          '**Qual banco de dados guarda os chats.** A política de privacidade cita o Hive CE, enquanto o README e o arquivo de dependências do app citam o ObjectBox.',
          '**Se a política cobre os recursos novos.** Ela é datada de 1º de abril de 2026 e não menciona modelos no dispositivo, ferramentas MCP, busca na web nem sincronização S3.',
          '**Sem versão para Windows ou Linux.** A App Store lista Macs com Apple Silicon, mas não há download para Windows ou Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            'App': '[Enchanted](/pt/power-local-llm/enchanted-review)',
            'Plataformas': 'macOS, iOS',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Cliente Ollama mínimo, sem motor de inferência próprio',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Cliente de chat no dispositivo com biblioteca de modelos própria',
          },
          {
            'App': '[LM Playground](/pt/power-local-llm/lm-playground-review)',
            'Plataformas': 'Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App com llama.cpp, perguntas sobre documentos e ditado',
          },
          {
            'App': '[Private Mind](/pt/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Chat offline com ExecuTorch e perguntas sobre documentos',
          },
        ],
        note: 'Os dados da concorrência mudam com frequência; confirme preço, licença e plataformas atuais de cada app na própria ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Existe versão para desktop?',
            a: 'Não há download para Windows ou Linux. A App Store lista Macs com Apple Silicon (macOS 14.6 ou superior) e o README cita uma visualização dividida para telas grandes. Você também pode acessar pelo celular o Ollama ou o LM Studio em um computador.',
          },
          {
            q: 'Como acesso meu servidor doméstico quando estou fora?',
            a: 'As fontes não descrevem acesso remoto integrado. Você precisa de um caminho de rede seguro próprio, como uma VPN; não exponha na internet um servidor Ollama sem autenticação.',
          },
          {
            q: 'Funciona com modelos de raciocínio?',
            a: 'O README descreve registros de raciocínio recolhíveis para modelos como o DeepSeek R1, e as notas da 1.9.0 acrescentam uma opção para omitir temperature e top_p em modelos de raciocínio que os rejeitam.',
          },
          {
            q: 'O que acontece com meus chats se eu apagar o app?',
            a: 'Segundo a política não há servidor central, então as conversas se perdem a menos que você as tenha salvo ou tenha ativado a sincronização S3; o README descreve a exportação e a importação de um arquivo de backup.',
          },
          {
            q: 'Onde está o código-fonte do LocalMind no GitHub?',
            a: 'O código completo está no [repositório do LocalMind](https://github.com/abdulmominsakib/localmind) no GitHub, com licença MIT.',
          },
          {
            q: 'O LocalMind funciona offline?',
            a: 'Sim, com modelos no dispositivo: o texto da App Store diz que o chat no dispositivo funciona offline depois que o modelo é baixado. Os recursos de servidor, nuvem e busca na web precisam de rede.',
          },
          {
            q: 'Como conecto o LocalMind ao Ollama?',
            a: 'No computador, defina OLLAMA_HOST=0.0.0.0. No LocalMind, informe o endereço IP local do computador com a porta 11434, não localhost. Mantenha o servidor em uma rede confiável.',
          },
          {
            q: 'O LocalMind lê meus documentos ou pesquisa na web?',
            a: 'Sim, segundo as notas de versão: a 1.12.0 adicionou uma biblioteca para arquivos de texto, Markdown, código e PDF, e a 1.11 uma busca na web opcional com SearXNG, Brave Search ou Tavily, desativada por padrão.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O LocalMind é uma forma gratuita, com licença MIT, de conversar pelo Android ou iPhone com modelos pequenos no dispositivo ou com o seu próprio ambiente Ollama, LM Studio ou OpenRouter, com ferramentas MCP, voz, documentos e busca na web opcional além disso, e o repositório público permite, em princípio, verificar suas declarações de privacidade. Em contrapartida, é um projeto jovem com um desenvolvedor principal, as versões de iPhone e Android podem diferir e a política de privacidade não menciona os recursos mais novos. Serve para quem já tem um servidor ou quer um único app para vários backends; quem busca só chat offline pode comparar o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), e no iPhone, quem só precisa de uma interface para o Ollama pode olhar o [Enchanted](/pt/power-local-llm/enchanted-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[LocalMind no Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) — descrição, link do desenvolvedor, número de downloads, avaliação, seção de segurança dos dados e data de atualização.',
          '[LocalMind na App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — descrição, versão, notas de versão, requisitos, classificações e rótulo de privacidade.',
          '[LocalMind no GitHub](https://github.com/abdulmominsakib/localmind) — README, licença MIT, lançamentos, notas de versão e arquivo de build.',
          '[Política de privacidade do LocalMind](https://momin.pro/privacy-policy-localmind) — declarações sobre tratamento e armazenamento de dados, em vigor desde 1º de abril de 2026.',
          '[Abdul Momin Sakib](https://momin.pro) — portfólio do desenvolvedor que lista o LocalMind.',
          '[Guia da API local do LocalMind](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — o servidor local no Android e seu aviso de rede.',
          '[Perguntas frequentes do Ollama](https://docs.ollama.com/faq) — a configuração OLLAMA_HOST.',
          '[Autenticação no Ollama](https://docs.ollama.com/api/authentication) — a API local do Ollama não exige autenticação.',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — acesso pela rede e recomendação de autenticação.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Enchanted](/pt/power-local-llm/enchanted-review) — um cliente Ollama mínimo para iPhone e Mac.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto no dispositivo para iOS e Android.',
          '[Análise do LM Playground](/pt/power-local-llm/lm-playground-review) — um app de chat gratuito com llama.cpp para Android.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto com perguntas sobre documentos.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026) — o panorama mais amplo para Android.',
          '[Melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
          '[Guia de IA local no Android](/pt/power-local-llm/local-ai-on-android-guide) — como executar um LLM local no celular ou usá-lo como cliente.',
          '[Guia de IA local no iPhone](/pt/power-local-llm/local-ai-on-iphone-guide) — as opções para iPhone, incluindo apps que se conectam ao Ollama.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-ar.webp',
    title: 'مراجعة LocalMind: تطبيق دردشة مجاني للنماذج على الجهاز والخوادم الخاصة',
    seoTitle: 'مراجعة LocalMind: تطبيق دردشة مجاني لـ Android وiPhone',
    intro:
      'LocalMind تطبيق دردشة مجاني بترخيص MIT لأجهزة Android وiPhone من المطوّر المستقل [Abdul Momin Sakib](https://momin.pro). يرسل رسائلك إلى نموذج على الهاتف أو إلى خادم أو مزوّد تختاره: Ollama أو LM Studio أو OpenRouter أو أي نقطة اتصال متوافقة مع OpenAI. تستند هذه المراجعة إلى [صفحة Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) و[صفحة App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) و[سياسة الخصوصية](https://momin.pro/privacy-policy-localmind) و[مستودع GitHub العام](https://github.com/abdulmominsakib/localmind)، وقد جرى الاطلاع عليها في 18 ديسمبر 2026؛ ولم تجرّب PromptQuorum التطبيق عمليًا.',
    metaDescription:
      'مراجعة LocalMind: تطبيق دردشة مجاني (MIT) لـ Android وiPhone مع نماذج على الجهاز وOllama وLM Studio وOpenRouter. الخلفيات والخصوصية والقيود.',
    twitterDescription:
      'مراجعة LocalMind: تطبيق دردشة مفتوح المصدر لـ Android وiPhone مع نماذج على الجهاز أو على خادم Ollama أو LM Studio الخاص بك، مع أدوات MCP وأسئلة مفتوحة.',
    audience:
      'مستخدمو Android وiPhone الذين يريدون تطبيق دردشة مجانيًا ومفتوح المصدر لنماذج لغوية محلية أو مستضافة ذاتيًا، ويحتاجون إلى معرفة الخلفيات التي يدعمها، وما الذي يبقى على الجهاز، وما الذي لا تؤكده المصادر.',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LocalMind',
    targetKeywords: [
      'مراجعة تطبيق localmind',
      'localmind ollama android',
      'عميل ollama لـ iphone',
      'تطبيق lm studio للجوال',
      'تطبيق llm محلي مفتوح المصدر android ios',
      'تشغيل llm على الهاتف دون اتصال',
      'عميل mcp تطبيق android',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind تطبيق دردشة مجاني بترخيص MIT لأجهزة Android وiPhone، يشغّل نماذج صغيرة على الهاتف أو يتصل بـ Ollama أو LM Studio أو OpenRouter أو أي خادم متوافق مع OpenAI.** إصدار iPhone هو 1.13.1، وأحدث إصدار لنظام Android على GitHub هو 1.12.2.',
    quickAnswerTop: {
      ar: {
        question: 'هل LocalMind مجاني ومفتوح المصدر وخاص؟',
        answer:
          'وفق صفحاته ومستودعه، نعم: التطبيق مجاني دون إعلانات أو مشتريات معروضة، والشيفرة بترخيص MIT، ويعلن المتجران أنه لا تُجمع أي بيانات. وتذهب طلبات الدردشة مباشرةً إلى الخادم أو المزوّد الذي تضبطه؛ كما يستخدم تنزيلُ النماذج والمزايا الاختيارية مثل البحث في الويب وأدوات MCP والمزامنة الشبكةَ أيضًا.',
        bullets: [
          'مجاني على [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) و[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)؛ وملف APK والشيفرة المصدرية على [GitHub](https://github.com/abdulmominsakib/localmind).',
          'الواجهات الخلفية: نماذج GGUF وLiteRT على الجهاز، وOllama وLM Studio وOpenRouter وRequesty وStandard Compute والخوادم المتوافقة مع OpenAI.',
          'مزايا الدردشة: عرض التفكير، والصوت، وإرفاق الملفات والصور، ومكتبة مستندات، وذاكرة، وشخصيات، وبحث اختياري في الويب، وأدوات MCP.',
          `مؤشرات المتاجر كما فُحصت في 18 ديسمبر 2026: أكثر من 10K عملية تنزيل على Google Play بتقييم 4.6 نجوم من 506 مراجعات، و4.4 نجوم من 27 تقييمًا في App Store الأمريكي، و${st.ar('localmind')} نجمة على GitHub.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو LocalMind؟', anchor: 'what-is-localmind' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'كيف تبدأ', anchor: 'getting-started' },
      { label: 'ما النماذج والخوادم التي يدعمها؟', anchor: 'backends' },
      { label: 'الميزات التي تؤكدها المصادر', anchor: 'key-features' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
      { label: 'المقايضات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يحوّل LocalMind هاتف Android أو iPhone إلى واجهة دردشة واحدة للنماذج الصغيرة على الجهاز، وخادم Ollama أو LM Studio الخاص بك، والنماذج السحابية التي تصل إليها بمفتاحك الخاص.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من المتجر، وتختار أين يعمل النموذج، ثم تدردش دون إنشاء حساب؛ وتذهب رسائلك إلى الخادم أو المزوّد الذي تختاره، ويمرّر البحث في الويب أو أدوات MCP الاختيارية أجزاءً منها.',
          },
        ],
        items: [
          'المطوّر: Abdul Momin Sakib، مطوّر Flutter مستقل؛ يعود المستودع العام إلى أبريل 2026 ويذكر ملف README 13 مساهمًا، فالمشروع حديث.',
          'المنصات: Android وiPhone، ويُثبَّت من Google Play أو App Store؛ كما يُرفق ملف APK بكل إصدار على GitHub.',
          'الحداثة: آخر تحديث للشيفرة في 15 ديسمبر 2026. يعرض App Store الإصدار 1.13.1 (11 ديسمبر 2026)، وأحدث إصدار على GitHub هو 1.12.2 (6 ديسمبر 2026)، ويعرض Google Play تحديثًا في اليوم نفسه.',
          'النماذج: نماذج GGUF وLiteRT صغيرة على الجهاز، أو أي نموذج يتيحه خادمك أو مزوّدك.',
          'سؤال مفتوح: سياسة الخصوصية مؤرخة في أبريل 2026 ولا تغطي المزايا الأحدث؛ راجع قائمة ما لم نتحقق منه أدناه.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحتي Google Play وApp Store وسياسة الخصوصية وموقع المطوّر ومستودع GitHub العام (README والترخيص والإصدارات وملاحظات الإصدار)، وقد جرى الاطلاع عليها في 18 ديسمبر 2026. ولم تختبر PromptQuorum التطبيق ولم تقِس أداءه.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'ما هو LocalMind؟',
        content: [
          '**LocalMind تطبيق دردشة مبني بـ Flutter يرسل رسائلك إما إلى نموذج على الهاتف أو إلى خادم أو مزوّد تختاره.** وفق [README](https://github.com/abdulmominsakib/localmind)، فإن النماذج على الجهاز هي ملفات GGUF تعمل عبر llama.cpp ونماذج LiteRT مثل Gemma، بينما تشمل الخيارات البعيدة [Ollama](https://ollama.com/) و[LM Studio](https://lmstudio.ai/) و[OpenRouter](https://openrouter.ai/) و[Requesty](https://www.requesty.ai/).',
          'يدرج المطوّر Abdul Momin Sakib تطبيق LocalMind في [موقع أعماله](https://momin.pro) وينشره في المتجرين باسم "LocalMind: Ollama & LM Studio". ويعرض Google Play اسم الناشر uixxy، مع momin.pro موقعًا للمطوّر وسياسة الخصوصية نفسها. قد تحمل منتجات أخرى اسم LocalMind؛ وتتناول هذه المراجعة التطبيق صاحب اسم حزمة Android وهو pro.momin.localmind فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**LocalMind تطبيق متجر: ثبّته من Google Play أو App Store، أو نزّل ملف APK من GitHub.** وتوجد الشيفرة المصدرية في المستودع نفسه الذي توجد فيه الإصدارات.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'Android',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (مجاني)؛ Android 8.0 أو أحدث وفق ملف البناء',
          },
          {
            'المنصة': 'iPhone / iPad',
            'مكان الحصول عليه': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (مجاني؛ iOS أو iPadOS 17.6 أو أحدث)',
          },
          {
            'المنصة': 'Mac (Apple Silicon)',
            'مكان الحصول عليه': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (macOS 14.6 أو أحدث)',
          },
          {
            'المنصة': 'ملف APK لـ Android',
            'مكان الحصول عليه': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            'المنصة': 'الموقع الإلكتروني',
            'مكان الحصول عليه': '[momin.pro](https://momin.pro) (موقع أعمال المطوّر)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[سياسة الخصوصية لتطبيق LocalMind](https://momin.pro/privacy-policy-localmind)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'مكان الحصول عليه': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'فُحص في 18 ديسمبر 2026: يعرض App Store الإصدار 1.13.1 المحدَّث في 11 ديسمبر 2026 ويذكر أيضًا Apple Vision (visionOS 1.3 أو أحدث)؛ وأحدث إصدار على GitHub هو 1.12.2 (البناء 102) المنشور في 6 ديسمبر 2026؛ ويعرض Google Play تحديثًا في 6 ديسمبر 2026 دون رقم إصدار. ويأتي الحد الأدنى لإصدار Android من ملف البناء (minSdk 26). لم يُعثر على موقع مخصص للمنتج: رابط المطوّر في Google Play يقود إلى موقع الأعمال المذكور، ولا يتضمن المستودع حقل صفحة رئيسية.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**يتبع الإعداد الترتيب الوارد في README وصفحات المتجرين؛ ولم تنفّذ PromptQuorum هذه الخطوات.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'ثبّت LocalMind من Google Play أو App Store؛ ولا يذكر أي من المصادر حسابًا.',
          },
          {
            title: 'اختر أين يعمل النموذج',
            whyItMatters: 'نزّل نموذجًا على الهاتف للاستخدام دون اتصال، أو أضف خادمك أو مفتاح API. للاتصال بحاسوب في شبكتك أدخل عنوان IP المحلي لا localhost: في Ollama اضبط OLLAMA_HOST=0.0.0.0، وفي LM Studio فعّل "Serve on Local Network". لا تتطلب واجهة API المحلية في Ollama أي مصادقة، فأبقها في شبكة موثوقة؛ ويوصي LM Studio بتفعيل المصادقة.',
          },
          {
            title: 'دردش أو أرفق أو أملِ',
            whyItMatters: 'ابدأ محادثة، أو أرفق صورًا أو ملفات للنماذج التي تفهم الصور، أو أملِ رسالتك صوتيًا؛ وتعمل المحادثات المؤقتة في الذاكرة ولا تُحفظ في السجل.',
          },
          {
            title: 'اربط أدوات MCP عند الحاجة',
            whyItMatters: 'يمكن تشغيل خوادم MCP على مستوى التطبيق أو لكل محادثة؛ وينصح ملف README باستخدام نموذج يدعم استدعاء الأدوات. اتركها متوقفة ليبقى النموذج في حدود المحادثة العادية.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: 'ما النماذج والخوادم التي يدعمها؟',
        itemHeadings: true,
        columns: ['الخلفية', 'النوع', 'ملاحظات'],
        rows: [
          {
            'الخلفية': 'على الجهاز',
            'النوع': 'دون اتصال',
            'ملاحظات': 'GGUF عبر llama.cpp ونماذج LiteRT وApple MLX على iPhone، ونموذج النظام المدمج (Gemini Nano أو Apple Foundation Models) على الهواتف المدعومة',
          },
          {
            'الخلفية': 'Ollama',
            'النوع': 'محلي أو سحابي',
            'ملاحظات': 'خادمك الخاص؛ ويذكر README دعم Ollama Cloud أيضًا',
          },
          {
            'الخلفية': 'LM Studio',
            'النوع': 'محلي',
            'ملاحظات': 'يشمل كتالوج نماذج LM Studio',
          },
          {
            'الخلفية': 'OpenRouter / Requesty / Standard Compute',
            'النوع': 'سحابي',
            'ملاحظات': 'يتطلب مفتاح API خاصًا بك',
          },
          {
            'الخلفية': 'متوافق مع OpenAI',
            'النوع': 'محلي أو سحابي',
            'ملاحظات': 'خادم llama.cpp وvLLM وLocalAI وJan وما شابهها',
          },
        ],
        note: 'المصدر: جدول "Supported Backends" في ملف README كما فُحص في 18 ديسمبر 2026؛ أما MLX ودعم نموذج النظام المدمج فمن ملاحظات الإصدار 1.8.2، واسما نموذجي النظام من الشيفرة المصدرية للتطبيق. يذكر README نماذج Gemma وQwen وDeepSeek R1 أمثلةً على النماذج على الجهاز؛ ولم يُعثر على قائمة كاملة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي تؤكدها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من ملف README أو نصوص المتاجر أو ملاحظات الإصدارات على GitHub وApp Store؛ ولم يُختبر أي منها بشكل مستقل.**',
        ],
        items: [
          '**أساسيات الدردشة.** ردود متدفقة، وmarkdown مع تلوين الشيفرة، ومعادلات LaTeX، وسجلات تفكير قابلة للطي لنماذج مثل DeepSeek R1، وتعديل الرسالة وإعادة التوليد، وردود بديلة، ومطالبات محفوظة، واقتراحات متابعة.',
          '**الصوت.** إملاء صوتي، ومحادثات صوتية، وقراءة الردود بسرعة قابلة للضبط مع التشغيل في الخلفية. وتضيف ملاحظات الإصدار 1.13.1 على iPhone شاشة صوت بأصوات Kokoro تعمل على الجهاز.',
          '**المرفقات والتصدير.** صور ومستندات وملفات أخرى؛ ومع النماذج على الجهاز التي لا ترى الصور يقرأ التطبيق النص والأشياء في الصورة على الهاتف (ML Kit). ويمكن تصدير المحادثات بصيغة Markdown أو PDF.',
          '**أدوات MCP.** خوادم MCP محلية أو بعيدة مع مفاتيح تبديل عامة ولكل محادثة؛ وأضاف الإصدار 1.9.0 استدعاءات متوازية لأدوات MCP في جلسات Gemma على الجهاز.',
          '**الشخصيات والمعاملات.** مطالبات نظام مخصّصة، وضبط temperature وtop_p وحد الرموز وحجم السياق، وتبديل النموذج في منتصف المحادثة.',
          '**التوليد في الخلفية.** أُضيف في 1.9.0: تستمر الردود في الوصول عند التنقل بين المحادثات.',
          '**السجل والنسخ الاحتياطي والمزامنة.** سجل محلي قابل للبحث مع مجلدات وتثبيت ووسوم، وأرشيف نسخ احتياطي، ومزامنة اختيارية مشفّرة من طرف إلى طرف مع حاوية S3 تتحكم فيها، وواجهة بما لا يقل عن 15 لغة.',
          '**البحث في الويب.** متوقف افتراضيًا؛ يستخدم SearXNG أو Brave Search أو Tavily، ويقرأ الصفحات الأولى ويقدّم للنموذج نتائج مع مصادرها (أُضيف في الإصدار 1.11).',
          '**المكتبة والذاكرة.** استورد ملفات نصية وMarkdown وشيفرة وPDF يمكن للمحادثات البحث فيها على الهاتف، واحتفظ بذكريات عبر المحادثات (أُضيف في الإصدار 1.12.0).',
          '**إدارة النماذج.** ابحث في Hugging Face، أو أضف نموذجًا من رابط، أو استورد ملفات GGUF وLiteRT، مع تنزيلات في الخلفية يمكن إيقافها مؤقتًا (أُضيف في الإصدار 1.11).',
          '**API محلية وصور.** على Android يستطيع التطبيق تقديم نموذج محمّل لتطبيقات أخرى عبر نقطة اتصال متوافقة مع OpenAI؛ ويمكن أن تتضمن الردود صورًا يرسمها خادم Stable Diffusion الخاص بك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**تتفق إفادات الخصوصية عبر المصادر: تقول السياسة إن LocalMind لا يستخدم أدوات تحليل أو تتبّع وليس له خادم مركزي، ويعلن قسم "أمان البيانات" في Google Play "لا تُجمع أي بيانات" و"لا تُشارك أي بيانات مع جهات خارجية"، وتقرأ بطاقة الخصوصية في App Store "البيانات غير مجمَّعة".** وتنص [سياسة الخصوصية](https://momin.pro/privacy-policy-localmind) على أن المحادثات والإعدادات والشخصيات تبقى على الجهاز.',
          'تذهب الطلبات مباشرة إلى الخادم أو المزوّد الذي تضبطه: فحسب السياسة لا تغادر حركة الخوادم المحلية شبكتك، أما مع المزوّدين السحابيين فتذهب المفاتيح والطلبات مباشرة إلى المزوّد الذي يعالجها وفق شروطه الخاصة.',
          'ترسل بعض المزايا الاختيارية بيانات إلى الخارج. يذهب البحث في الويب إلى خدمة البحث التي تضبطها، ويتلقى مزوّدو السحابة رسائلك. ويذكر دليل API المحلية لنظام Android أن حركة HTTP من الأجهزة الأخرى غير مشفّرة، فاستخدمها في شبكة موثوقة فقط وتجنّب إعادة توجيه المنافذ.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الشيفرة المصدرية عامة، فيمكن لأي شخص يبني التطبيق التحقق من هذه الإفادات، لكن PromptQuorum لم تدقّق الشيفرة ولا حركة الشبكة.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المقايضات: المزايا مقابل القيود',
        columns: ['الميزة', 'المعنى في الاستخدام', 'القيد / التحفّظ'],
        rows: [
          {
            'الميزة': 'مجاني ومفتوح المصدر',
            'المعنى في الاستخدام': 'دون حساب أو اشتراك، ويمكن قراءة الشيفرة بترخيص MIT وبناؤها.',
            'القيد / التحفّظ': 'مطوّر رئيسي واحد ومستودع يعود إلى أبريل 2026؛ ولا تذكر المصادر أي التزام بالدعم.',
          },
          {
            'الميزة': 'ثلاث طرق لتشغيل النموذج',
            'المعنى في الاستخدام': 'استخدم الهاتف أو خادمًا منزليًا أو مفتاحًا سحابيًا من التطبيق نفسه، وبدّل بينها في منتصف الدردشة.',
            'القيد / التحفّظ': 'تعتمد الجودة على الجهاز على الهاتف والنموذج؛ وتحتاج الأوضاع البعيدة إلى خادم أو مفتاح يمكن الوصول إليه.',
          },
          {
            'الميزة': 'وتيرة إصدارات سريعة',
            'المعنى في الاستخدام': 'يعرض GitHub ثمانية إصدارات بين 9 سبتمبر و6 ديسمبر 2026.',
            'القيد / التحفّظ': 'قد يكون iPhone وAndroid على إصدارين مختلفين في الوقت نفسه.',
          },
          {
            'الميزة': 'دعم أدوات MCP',
            'المعنى في الاستخدام': 'يمكن للنماذج استدعاء أدوات تتيحها خوادم MCP التي تربطها.',
            'القيد / التحفّظ': 'يذكر README الوصول إلى الملفات وواجهات الويب وإجراءات الصدفة أمثلةً؛ فعّل الخوادم الموثوقة فقط.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب خادم Ollama أو LM Studio** الذين يريدون واجهة هاتف له.',
          '**من يريدون الدردشة مع نماذج صغيرة على الهاتف** دون إنشاء حساب.',
          '**الهواة الذين يريدون أدوات MCP على الهاتف** ويفضّلون تطبيقًا يمكنهم قراءة شيفرته.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأداء في الاستخدام الفعلي.** لم تشغّل PromptQuorum التطبيق، لذا لم تُقيَّم السرعة ولا استهلاك البطارية ولا جودة الإجابات.',
          '**هل تتطابق المنصتان.** وصل App Store إلى 1.13.1، بينما أحدث ملف APK على GitHub هو 1.12.2؛ ولا تذكر المصادر متى تصل شاشة الصوت من 1.13 إلى Android.',
          '**أي قاعدة بيانات تحفظ المحادثات.** تذكر سياسة الخصوصية Hive CE، بينما يذكر ملف README وملف تبعيات التطبيق ObjectBox.',
          '**هل تغطي السياسة المزايا الأحدث.** تاريخها 1 أبريل 2026 ولا تذكر النماذج على الجهاز أو أدوات MCP أو البحث في الويب أو مزامنة S3.',
          '**لا يوجد إصدار لنظامَي Windows أو Linux.** يذكر App Store أجهزة Mac بمعالجات Apple Silicon، لكن لا يتوفر تنزيل لنظامَي Windows أو Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Enchanted](/ar/power-local-llm/enchanted-review)',
            'المنصات': 'macOS وiOS',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'عميل Ollama بسيط دون محرك استدلال خاص به',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة على الجهاز مع مكتبة نماذج خاصة به',
          },
          {
            'التطبيق': '[LM Playground](/ar/power-local-llm/lm-playground-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق llama.cpp مع أسئلة عن المستندات وإملاء صوتي',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة دون اتصال على ExecuTorch مع أسئلة عن المستندات',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل توجد نسخة لسطح المكتب؟',
            a: 'لا يوجد تنزيل لنظامَي Windows أو Linux. يذكر App Store أجهزة Mac بمعالجات Apple Silicon (macOS 14.6 أو أحدث)، ويشير ملف README إلى عرض مقسّم للشاشات الكبيرة. ويمكنك أيضًا الوصول من الهاتف إلى Ollama أو LM Studio على حاسوب.',
          },
          {
            q: 'كيف أصل إلى خادمي المنزلي وأنا خارج المنزل؟',
            a: 'لا تصف المصادر وصولًا عن بُعد مدمجًا. تحتاج إلى مسار شبكة آمن خاص بك، مثل VPN؛ ولا تعرّض خادم Ollama دون مصادقة على الإنترنت.',
          },
          {
            q: 'هل يعمل مع نماذج الاستدلال؟',
            a: 'يصف README سجلات تفكير قابلة للطي لنماذج مثل DeepSeek R1، وتضيف ملاحظات 1.9.0 خيارًا لحذف temperature وtop_p مع نماذج الاستدلال التي ترفضهما.',
          },
          {
            q: 'ماذا يحدث لمحادثاتي إذا حذفت التطبيق؟',
            a: 'تقول السياسة إنه لا يوجد خادم مركزي، فتضيع المحادثات ما لم تكن قد نسختها احتياطيًا أو فعّلت مزامنة S3؛ ويصف README تصدير أرشيف النسخ الاحتياطي واستيراده.',
          },
          {
            q: 'أين توجد الشيفرة المصدرية لـ LocalMind على GitHub؟',
            a: 'الشيفرة الكاملة في [مستودع LocalMind](https://github.com/abdulmominsakib/localmind) على GitHub بترخيص MIT.',
          },
          {
            q: 'هل يعمل LocalMind دون اتصال؟',
            a: 'نعم مع النماذج على الجهاز: يذكر نص App Store أن الدردشة على الجهاز تعمل دون اتصال بعد تنزيل النموذج. أما مزايا الخادم والسحابة والبحث في الويب فتحتاج إلى شبكة.',
          },
          {
            q: 'كيف أربط LocalMind بـ Ollama؟',
            a: 'على الحاسوب اضبط OLLAMA_HOST=0.0.0.0. وفي LocalMind أدخل عنوان IP المحلي للحاسوب مع المنفذ 11434 لا localhost. وأبقِ الخادم في شبكة موثوقة.',
          },
          {
            q: 'هل يستطيع LocalMind قراءة مستنداتي أو البحث في الويب؟',
            a: 'نعم بحسب ملاحظات الإصدارات: أضاف الإصدار 1.12.0 مكتبة للملفات النصية وMarkdown والشيفرة وPDF، وأضاف الإصدار 1.11 بحثًا اختياريًا في الويب عبر SearXNG أو Brave Search أو Tavily، وهو متوقف افتراضيًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'LocalMind طريقة مجانية بترخيص MIT للدردشة من Android أو iPhone مع نماذج صغيرة على الجهاز أو مع بيئة Ollama أو LM Studio أو OpenRouter الخاصة بك، مع أدوات MCP والصوت والمستندات وبحث اختياري في الويب، ويتيح مستودعه العام التحقق من إفادات الخصوصية من حيث المبدأ. في المقابل هو مشروع حديث بمطوّر رئيسي واحد، وقد يختلف إصدارا iPhone وAndroid، وسياسة الخصوصية لا تذكر الميزات الأحدث. يناسب من يشغّلون خادمًا بالفعل أو يريدون تطبيقًا واحدًا لعدة خلفيات؛ ومن يريد دردشة دون اتصال فحسب يمكنه مقارنة [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)، وعلى iPhone يمكن لمن يحتاج واجهة لـ Ollama فقط أن ينظر في [Enchanted](/ar/power-local-llm/enchanted-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[LocalMind على Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) — الوصف ورابط المطوّر وعدد التنزيلات والتقييم وقسم أمان البيانات وتاريخ التحديث، بتاريخ الاطلاع 18 ديسمبر 2026.',
          '[LocalMind على App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — الوصف والإصدار وملاحظات الإصدار والمتطلبات والتقييمات وبطاقة الخصوصية.',
          '[LocalMind على GitHub](https://github.com/abdulmominsakib/localmind) — ملف README وترخيص MIT والإصدارات وملاحظاتها وملف البناء.',
          '[سياسة الخصوصية لتطبيق LocalMind](https://momin.pro/privacy-policy-localmind) — إفادات معالجة البيانات وتخزينها، سارية منذ 1 أبريل 2026.',
          '[Abdul Momin Sakib](https://momin.pro) — موقع أعمال المطوّر الذي يعرض LocalMind.',
          '[دليل API المحلية في LocalMind](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — الخادم المحلي على Android وتحذيره الشبكي.',
          '[الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq) — إعداد OLLAMA_HOST.',
          '[المصادقة في Ollama](https://docs.ollama.com/api/authentication) — لا تتطلب واجهة API المحلية في Ollama مصادقة.',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — الوصول عبر الشبكة والتوصية بالمصادقة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Enchanted](/ar/power-local-llm/enchanted-review) — عميل Ollama بسيط لـ iPhone وMac.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر على الجهاز لـ iOS وAndroid.',
          '[مراجعة LM Playground](/ar/power-local-llm/lm-playground-review) — تطبيق دردشة مجاني قائم على llama.cpp لـ Android.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مفتوح المصدر دون اتصال مع أسئلة عن المستندات.',
          '[أفضل تطبيقات LLM المحلية لـ Android في 2026](/ar/power-local-llm/best-local-llm-apps-android-2026) — الاستعراض الأوسع لـ Android.',
          '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — الاستعراض الأوسع لـ iPhone.',
          '[دليل الذكاء الاصطناعي المحلي على Android](/ar/power-local-llm/local-ai-on-android-guide) — تشغيل LLM محلي على الهاتف أو استخدامه عميلًا.',
          '[دليل الذكاء الاصطناعي المحلي على iPhone](/ar/power-local-llm/local-ai-on-iphone-guide) — خيارات iPhone، ومنها تطبيقات تتصل بـ Ollama.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-zh.webp',
    title: 'LocalMind 评测：支持设备端与自建服务器模型的免费聊天应用',
    seoTitle: 'LocalMind 评测：免费 Android/iPhone应用',
    intro:
      'LocalMind 是独立开发者 [Abdul Momin Sakib](https://momin.pro) 推出的免费聊天应用，采用 MIT 许可证，支持 Android 和 iPhone。它会把你的输入发送到手机上的模型，或发送到你自己选择的服务器或服务商：Ollama、LM Studio、OpenRouter，或任何兼容 OpenAI 的端点。本评测基于 [Google Play 页面](https://play.google.com/store/apps/details?id=pro.momin.localmind)、[App Store 页面](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)、[隐私政策](https://momin.pro/privacy-policy-localmind)以及公开的 [GitHub 代码仓库](https://github.com/abdulmominsakib/localmind)；PromptQuorum 未对该应用进行实际测试。',
    metaDescription:
      'LocalMind 评测：免费的 MIT 许可 Android/iPhone 聊天应用，支持设备端模型、Ollama、LM Studio 和 OpenRouter。后端、隐私、局限一览。',
    twitterDescription:
      'LocalMind 评测：开源的 Android/iPhone 聊天应用，支持设备端模型或你自己的 Ollama、LM Studio 服务器，另有 MCP 工具与待证实事项。',
    audience:
      '想为本地或自建语言模型寻找免费开源聊天应用的 Android 和 iPhone 用户，需要了解它支持哪些后端、哪些数据留在设备上，以及哪些内容来源并未证实。',
    readTime: '阅读约10分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LocalMind 评测',
    targetKeywords: [
      'localmind 应用评测',
      'localmind ollama android',
      'iphone ollama 客户端',
      'lm studio 手机应用',
      '开源 本地llm 应用 android ios',
      '手机 离线 运行 llm',
      'mcp 客户端 android 应用',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind 是一款免费、MIT 许可的 Android 和 iPhone 聊天应用，可在手机上运行小型模型，或连接 Ollama、LM Studio、OpenRouter 及任何兼容 OpenAI 的服务器。** iPhone 版本为 1.13.1；GitHub 上最新的 Android 版本是 1.12.2。',
    quickAnswerTop: {
      zh: {
        question: 'LocalMind 免费、开源且注重隐私吗？',
        answer:
          '根据其页面和代码仓库，是的：应用免费，未显示广告或内购，代码采用 MIT 许可证，两家应用商店都声明不收集数据。聊天请求会直接发往你配置的服务器或服务商；下载模型以及网络搜索、MCP 工具、同步等可选功能也会使用网络。',
        bullets: [
          '在 [Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) 和 [App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) 免费提供；APK 和源代码在 [GitHub](https://github.com/abdulmominsakib/localmind)。',
          '后端：设备端 GGUF 和 LiteRT 模型、Ollama、LM Studio、OpenRouter、Requesty、Standard Compute，以及兼容 OpenAI 的服务器。',
          '聊天功能：推理过程显示、语音、文件和照片附件、文档库、记忆、角色设定、可选的网络搜索和 MCP 工具。',
          `应用商店数据（2026 年 12 月 18 日查阅）：Google Play 下载量 10K+，506 条评价，4.6 星；美国区 App Store 27 条评分，4.4 星；GitHub 星标 ${st.zh('localmind')}。`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'LocalMind 是什么？', anchor: 'what-is-localmind' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '如何开始使用', anchor: 'getting-started' },
      { label: '支持哪些模型和服务器？', anchor: 'backends' },
      { label: '来源已确认的功能', anchor: 'key-features' },
      { label: '隐私与网络使用', anchor: 'privacy' },
      { label: '权衡：优点与局限', anchor: 'tradeoffs' },
      { label: '适合谁使用', anchor: 'who-should-use' },
      { label: '我们无法验证的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMind 把 Android 手机或 iPhone 变成统一的聊天入口，可对接设备端的小型模型、你自己的 Ollama 或 LM Studio 服务器，以及用你自己的密钥访问的云端模型。',
          },
          {
            type: 'plain-terms',
            text: '从应用商店安装，选择模型运行的位置，无需注册账号即可聊天；你的输入会发给所选的服务器或服务商；启用可选的网络搜索或 MCP 工具时，部分内容还会传给它们。',
          },
        ],
        items: [
          '开发者：独立 Flutter 开发者 Abdul Momin Sakib；公开仓库创建于 2026 年 4 月，README 列出 13 位贡献者，项目还很年轻。',
          '平台：Android 和 iPhone，可从 Google Play 或 App Store 安装；GitHub 的每个发布版本也附带 APK。',
          '更新情况：源码最后更新于 2026 年 12 月 15 日。App Store 显示 1.13.1（2026 年 12 月 11 日）；GitHub 最新版本是 1.12.2（2026 年 12 月 6 日），Google Play 显示同日更新。',
          '模型：设备端的小型 GGUF 与 LiteRT 模型，或你的服务器、服务商提供的任何模型。',
          '待解问题：隐私政策日期为 2026 年 4 月，未涵盖较新的功能；见下方未能核实的事项。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 Google Play 和 App Store 页面、隐私政策、开发者网站以及公开的 GitHub 仓库（README、许可证、版本发布和发布说明）。PromptQuorum 未对该应用进行测试或基准评测。',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'LocalMind 是什么？',
        content: [
          '**LocalMind 是一款用 Flutter 开发的聊天应用，会把你的输入发送到手机上的模型，或发送到你自己选择的服务器或服务商。** 据 [README](https://github.com/abdulmominsakib/localmind) 介绍，设备端模型是通过 llama.cpp 运行的 GGUF 文件，以及 Gemma 等 LiteRT 模型；远程选项包括 [Ollama](https://ollama.com/)、[LM Studio](https://lmstudio.ai/)、[OpenRouter](https://openrouter.ai/) 和 [Requesty](https://www.requesty.ai/)。',
          '开发者 Abdul Momin Sakib 在其[作品集网站](https://momin.pro)上列出了 LocalMind，并以“LocalMind: Ollama & LM Studio”的名称在两个商店发布。Google Play 显示的发行方名称为 uixxy，开发者网站为 momin.pro，隐私政策相同。其他产品也可能使用 LocalMind 这一名称；本评测只涉及 Android 包名为 pro.momin.localmind 的应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**LocalMind 是应用商店应用：可从 Google Play 或 App Store 安装，也可从 GitHub 下载 APK。** 源代码与发布版本位于同一个仓库。',
        ],
        columns: ['平台', '获取途径'],
        rows: [
          {
            '平台': 'Android',
            '获取途径': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind)（免费）；构建文件要求 Android 8.0 或更高',
          },
          {
            '平台': 'iPhone / iPad',
            '获取途径': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)（免费；iOS 或 iPadOS 17.6 或更高）',
          },
          {
            '平台': 'Mac（Apple 芯片）',
            '获取途径': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)（macOS 14.6 或更高）',
          },
          {
            '平台': 'Android APK',
            '获取途径': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases)（app-release.apk）',
          },
          {
            '平台': '网站',
            '获取途径': '[momin.pro](https://momin.pro)（开发者作品集）',
          },
          {
            '平台': '隐私政策',
            '获取途径': '[LocalMind 隐私政策](https://momin.pro/privacy-policy-localmind)',
          },
          {
            '平台': '源代码',
            '获取途径': '[GitHub](https://github.com/abdulmominsakib/localmind)（MIT）',
          },
        ],
        note: '2026 年 12 月 18 日查阅：App Store 显示 1.13.1（2026 年 12 月 11 日更新），并列出 Apple Vision（visionOS 1.3 或更高）；GitHub 最新版本是 2026 年 12 月 6 日发布的 1.12.2（构建号 102）；Google Play 显示 2026 年 12 月 6 日更新，但未标版本号。Android 最低版本取自构建文件（minSdk 26）。未找到专门的产品网站：Google Play 上的开发者链接指向上述作品集，仓库也未填写主页。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '如何开始使用',
        content: [
          '**设置顺序依据 README 和应用商店页面的描述；PromptQuorum 并未实际执行这些步骤。**',
        ],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '从 Google Play 或 App Store 安装 LocalMind；所有来源都没有提到需要账号。',
          },
          {
            title: '选择模型运行的位置',
            whyItMatters: '下载模型到手机以离线使用，或添加你的服务器或 API 密钥。连接同一网络中的电脑时，请输入其局域网 IP 地址，而不是 localhost：Ollama 需设置 OLLAMA_HOST=0.0.0.0，LM Studio 需开启“Serve on Local Network”。Ollama 的本地 API 无需身份验证，请仅在可信网络中使用；LM Studio 建议启用身份验证。',
          },
          {
            title: '聊天、添加附件或语音输入',
            whyItMatters: '开始聊天，为支持图像的模型添加照片或文件，或用语音输入；临时聊天只在内存中运行，不会保存到历史记录。',
          },
          {
            title: '按需连接 MCP 工具',
            whyItMatters: 'MCP 服务器可全局或按对话开启；README 建议使用支持工具调用的模型。保持关闭即可让模型只做普通对话。',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: '支持哪些模型和服务器？',
        itemHeadings: true,
        columns: ['后端', '类型', '说明'],
        rows: [
          {
            '后端': '设备端',
            '类型': '离线',
            '说明': 'llama.cpp 的 GGUF、LiteRT 模型；iPhone 支持 Apple MLX；支持的手机还可使用内置系统模型（Gemini Nano 或 Apple Foundation Models）',
          },
          {
            '后端': 'Ollama',
            '类型': '本地或云端',
            '说明': '你自己的服务器；README 称也支持 Ollama Cloud',
          },
          {
            '后端': 'LM Studio',
            '类型': '本地',
            '说明': '包含 LM Studio 模型目录',
          },
          {
            '后端': 'OpenRouter / Requesty / Standard Compute',
            '类型': '云端',
            '说明': '需自备 API 密钥',
          },
          {
            '后端': '兼容 OpenAI',
            '类型': '本地或云端',
            '说明': 'llama.cpp 服务器、vLLM、LocalAI、Jan 等',
          },
        ],
        note: '来源：README 的“Supported Backends”表格；MLX 和内置系统模型支持来自 1.8.2 版本说明，两个系统模型的名称来自应用源代码。README 以 Gemma、Qwen、DeepSeek R1 作为设备端模型示例；未找到完整的模型列表。',
      },
      features: {
        id: 'key-features',
        title: '来源已确认的功能',
        content: [
          '**以下各项均来自 README、应用商店文字或 GitHub 与 App Store 的版本说明；均未经独立测试。**',
        ],
        items: [
          '**聊天基础功能。** 流式回复、带语法高亮代码的 Markdown、LaTeX 公式、可折叠的推理日志（适用于 DeepSeek R1 等模型）、编辑并重新生成、备选回复、已保存的提示词，以及追问建议。',
          '**语音。** 语音输入、语音对话，以及可调语速、支持后台播放的朗读。iPhone 版 1.13.1 说明新增了使用设备端 Kokoro 语音的语音界面。',
          '**附件与导出。** 支持照片、文档及其他文件；对无法识图的设备端模型，应用会在手机上读取照片中的文字和物体（ML Kit）。对话可导出为 Markdown 或 PDF。',
          '**MCP 工具。** 本地或远程 MCP 服务器，带全局和按聊天的开关；1.9.0 版本为设备端 Gemma 会话新增了并行 MCP 工具调用。',
          '**角色设定与参数。** 自定义系统提示词，可调 temperature、top_p、token 上限和上下文大小，并可在对话中途切换模型。',
          '**后台生成。** 1.9.0 新增：切换聊天时回复仍会继续生成。',
          '**历史、备份与同步。** 可搜索的本地历史（支持文件夹、置顶和标签）、备份归档、可选的端到端加密同步到你自己控制的 S3 存储桶，界面语言至少 15 种。',
          '**网络搜索。** 默认关闭；使用 SearXNG、Brave Search 或 Tavily，读取排名靠前的页面，并向模型提供带引用的结果（1.11 版新增）。',
          '**文档库与记忆。** 导入文本、Markdown、代码和 PDF 文件，对话可在手机上检索它们，并能跨对话保留记忆（1.12.0 版新增）。',
          '**模型管理。** 可搜索 Hugging Face、通过网址添加模型或导入 GGUF 和 LiteRT 文件，后台下载可暂停（1.11 版新增）。',
          '**本地 API 与图片。** 在 Android 上，应用可通过兼容 OpenAI 的端点把已加载的模型提供给其他应用；回复中还可包含你自己的 Stable Diffusion 服务器生成的图片。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**各来源的隐私说法一致：政策称 LocalMind 不使用分析或跟踪工具，也没有中央服务器；Google Play 的“数据安全”栏声明“未收集任何数据”和“未与第三方共享数据”，App Store 的隐私标签显示“未收集数据”。** [隐私政策](https://momin.pro/privacy-policy-localmind)指出，对话、设置和角色设定都保存在设备上。',
          '请求会直接发往你所配置的服务器或服务商：按政策所述，发往本地服务器的流量不会离开你的网络；使用云服务商时，密钥和请求直接发给该服务商，由其按自身条款处理。',
          '部分可选功能会向外发送数据。网络搜索会发送到你配置的搜索服务，云端提供商会收到你的消息。Android 本地 API 指南指出，其他设备发来的 HTTP 流量未加密，请仅在可信网络中使用，避免端口转发。',
        ],
        callouts: [
          {
            type: 'note',
            text: '源代码是公开的，任何自行构建该应用的人都可以核实这些说法，但 PromptQuorum 并未审计代码或网络流量。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡：优点与局限',
        columns: ['优点', '实际使用中的含义', '局限 / 注意事项'],
        rows: [
          {
            '优点': '免费且开源',
            '实际使用中的含义': '无需账号或订阅，MIT 许可的代码可以阅读和自行构建。',
            '局限 / 注意事项': '主要开发者只有一位，仓库创建于 2026 年 4 月；来源未说明任何支持承诺。',
          },
          {
            '优点': '三种运行模型的方式',
            '实际使用中的含义': '在同一个应用里使用手机、家中服务器或云端密钥，并可在聊天中途切换。',
            '局限 / 注意事项': '设备端效果取决于手机和模型；远程模式需要可访问的服务器或密钥。',
          },
          {
            '优点': '发布节奏快',
            '实际使用中的含义': 'GitHub 显示 2026 年 9 月 9 日至 12 月 6 日期间共发布 8 个版本。',
            '局限 / 注意事项': 'iPhone 和 Android 在同一时间可能处于不同版本。',
          },
          {
            '优点': '支持 MCP 工具',
            '实际使用中的含义': '模型可以调用你所连接的 MCP 服务器提供的工具。',
            '局限 / 注意事项': 'README 以文件访问、网页 API 和 shell 操作为例；只启用你信任的服务器。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**已有 Ollama 或 LM Studio 服务器的用户**，想要一个手机端界面。',
          '**想在手机上用小型模型聊天的人**，不想注册账号。',
          '**想在手机上试用 MCP 工具的爱好者**，并且偏好可以阅读源代码的应用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法验证的内容',
        items: [
          '**实际表现。** PromptQuorum 没有运行该应用，因此未评估速度、耗电和回答质量。',
          '**两个平台是否一致。** App Store 已是 1.13.1，而 GitHub 最新 APK 是 1.12.2；现有来源未说明 Android 何时获得 1.13 的语音界面。',
          '**聊天记录存在哪种数据库。** 隐私政策写的是 Hive CE，而 README 和应用的依赖文件写的是 ObjectBox。',
          '**政策是否覆盖新功能。** 其日期为 2026 年 4 月 1 日，未提及设备端模型、MCP 工具、网络搜索或 S3 同步。',
          '**没有 Windows 或 Linux 版本。** App Store 列出了搭载 Apple 芯片的 Mac，但不提供 Windows 或 Linux 下载。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Enchanted](/zh/power-local-llm/enchanted-review)',
            '平台': 'macOS、iOS',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '极简 Ollama 客户端，自身不带推理引擎',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '设备端聊天客户端，自带模型库',
          },
          {
            '应用': '[LM Playground](/zh/power-local-llm/lm-playground-review)',
            '平台': 'Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于 llama.cpp，支持文档问答和语音输入',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '基于 ExecuTorch 的离线聊天，支持文档问答',
          },
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面上确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '有桌面版吗？',
            a: '没有 Windows 或 Linux 下载。App Store 列出了搭载 Apple 芯片的 Mac（macOS 14.6 或更高），README 提到面向大屏幕的分屏布局。你也可以从手机连接电脑上的 Ollama 或 LM Studio。',
          },
          {
            q: '外出时如何连接家里的服务器？',
            a: '现有来源未描述内置的远程访问功能。你需要自行搭建安全的网络通道，例如 VPN；不要把没有身份验证的 Ollama 服务器暴露到互联网上。',
          },
          {
            q: '支持推理模型吗？',
            a: 'README 介绍了适用于 DeepSeek R1 等模型的可折叠推理日志，1.9.0 的说明还新增了一个选项，可对拒绝 temperature 和 top_p 的推理模型省略这两个参数。',
          },
          {
            q: '删除应用后聊天记录会怎样？',
            a: '按政策所述没有中央服务器，因此除非你备份过或启用过 S3 同步，否则对话会丢失；README 介绍了备份归档的导出和导入。',
          },
          {
            q: 'LocalMind 在 GitHub 上的源代码在哪里？',
            a: '完整代码位于 GitHub 的 [LocalMind 仓库](https://github.com/abdulmominsakib/localmind)，采用 MIT 许可证。',
          },
          {
            q: 'LocalMind 能离线使用吗？',
            a: '设备端模型可以：App Store 文字称，模型下载后设备端对话可离线运行。服务器、云端和网络搜索功能需要联网。',
          },
          {
            q: '如何让 LocalMind 连接 Ollama？',
            a: '在电脑上设置 OLLAMA_HOST=0.0.0.0。在 LocalMind 中输入电脑的局域网 IP 地址和端口 11434，不要用 localhost。请把服务器放在可信网络中。',
          },
          {
            q: 'LocalMind 能读取我的文档或搜索网络吗？',
            a: '版本说明显示可以：1.12.0 新增了支持文本、Markdown、代码和 PDF 的文档库，1.11 新增了通过 SearXNG、Brave Search 或 Tavily 的可选网络搜索，默认关闭。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'LocalMind 是一个免费、MIT 许可的选择，可在 Android 或 iPhone 上与设备端小型模型聊天，或接入你自己的 Ollama、LM Studio 或 OpenRouter 环境，并附带 MCP 工具、语音、文档和可选的网络搜索功能；公开的代码仓库也使其隐私说法原则上可以核查。另一方面，它是一个只有一位主要开发者的新项目，iPhone 和 Android 版本可能不一致，隐私政策也没有提到较新的功能。它适合已经运行服务器、或想用一个应用对接多个后端的人；只想要离线聊天的人可以对比 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)，在 iPhone 上只需要 Ollama 界面的人可以看看 [Enchanted](/zh/power-local-llm/enchanted-review)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Google Play 上的 LocalMind](https://play.google.com/store/apps/details?id=pro.momin.localmind) — 描述、开发者链接、下载量、评分、数据安全栏目和更新日期。',
          '[App Store 上的 LocalMind](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — 简介、版本、版本说明、系统要求、评分和隐私标签。',
          '[GitHub 上的 LocalMind](https://github.com/abdulmominsakib/localmind) — README、MIT 许可证、版本发布、版本说明和构建文件。',
          '[LocalMind 隐私政策](https://momin.pro/privacy-policy-localmind) — 数据处理与存储说明，2026 年 4 月 1 日起生效。',
          '[Abdul Momin Sakib](https://momin.pro) — 介绍 LocalMind 的开发者作品集。',
          '[LocalMind 本地 API 指南](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — Android 本地服务器及其网络提示。',
          '[Ollama 常见问题](https://docs.ollama.com/faq) — OLLAMA_HOST 设置。',
          '[Ollama 身份验证](https://docs.ollama.com/api/authentication) — Ollama 的本地 API 无需身份验证。',
          '[LM Studio：Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — 网络访问与身份验证建议。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Enchanted 评测](/zh/power-local-llm/enchanted-review) — 适用于 iPhone 和 Mac 的极简 Ollama 客户端。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的免费开源设备端聊天客户端。',
          '[LM Playground 评测](/zh/power-local-llm/lm-playground-review) — 面向 Android 的免费 llama.cpp 聊天应用。',
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 支持文档问答的开源离线聊天应用。',
          '[2026 年 Android 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-android-2026) — 更全面的 Android 盘点。',
          '[2026 年 iPhone 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更全面的 iPhone 盘点。',
          '[Android 本地 AI 指南](/zh/power-local-llm/local-ai-on-android-guide) — 如何在手机上运行本地 LLM，或把手机当作客户端。',
          '[iPhone 本地 AI 指南](/zh/power-local-llm/local-ai-on-iphone-guide) — iPhone 上的选择，包括可连接 Ollama 的应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-17',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/localmind-review-hero-ko.webp',
    title: 'LocalMind 리뷰: 기기 내 모델과 자체 서버 모델용 무료 채팅 앱',
    seoTitle: 'LocalMind 리뷰: 무료 Android·iPhone LLM 채팅',
    intro:
      'LocalMind는 독립 개발자 [Abdul Momin Sakib](https://momin.pro)이 만든 Android·iPhone용 무료 MIT 라이선스 채팅 앱입니다. 입력한 내용을 휴대폰 안의 모델이나 사용자가 고른 서버 또는 제공업체(Ollama, LM Studio, OpenRouter, OpenAI 호환 엔드포인트)로 보냅니다. 이 리뷰는 확인한 [Google Play 정보](https://play.google.com/store/apps/details?id=pro.momin.localmind), [App Store 정보](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480), [개인정보 처리방침](https://momin.pro/privacy-policy-localmind), 공개 [GitHub 저장소](https://github.com/abdulmominsakib/localmind)를 바탕으로 하며, PromptQuorum은 앱을 직접 사용해 보지 않았습니다.',
    metaDescription:
      'LocalMind 리뷰: 기기 내 모델, Ollama, LM Studio, OpenRouter를 지원하는 무료 MIT 라이선스 Android·iPhone 채팅 앱. 백엔드, 개인정보, 한계.',
    twitterDescription:
      'LocalMind 리뷰: 기기 내 모델이나 직접 운영하는 Ollama·LM Studio 서버와 쓰는 오픈 소스 Android·iPhone 채팅 앱. MCP 도구와 미확인 사항도 다룹니다.',
    audience:
      '로컬 또는 자체 호스팅 언어 모델용 무료 오픈 소스 채팅 앱을 찾는 Android·iPhone 사용자로, 지원하는 백엔드, 기기에 남는 데이터, 출처로 확인되지 않는 내용을 알고 싶은 분.',
    readTime: '10분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'LocalMind 리뷰',
    targetKeywords: [
      'localmind 앱 리뷰',
      'localmind ollama android',
      'iphone ollama 클라이언트',
      'lm studio 모바일 앱',
      '오픈 소스 로컬 llm 앱 android ios',
      '휴대폰 오프라인 llm 실행',
      'mcp 클라이언트 android 앱',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'DeepSeek R1', 'Llama'],
    current_hardware_mentioned: ['Android', 'iPhone', 'iPad'],
    leadAnswerBlock:
      '**LocalMind는 Android와 iPhone용 무료 MIT 라이선스 채팅 앱입니다. 소형 모델을 휴대폰에서 실행하거나 Ollama, LM Studio, OpenRouter 또는 OpenAI 호환 서버에 연결합니다.** iPhone 버전은 1.13.1이며, GitHub의 최신 Android 릴리스는 1.12.2입니다.',
    quickAnswerTop: {
      ko: {
        question: 'LocalMind는 무료이고 오픈 소스이며 개인정보가 보호됩니까?',
        answer:
          '게시 정보와 저장소에 따르면 그렇습니다. 앱은 무료이고 광고나 구매 항목이 표시되지 않으며, 코드는 MIT 라이선스이고, 두 스토어 모두 데이터를 수집하지 않는다고 표시합니다. 채팅 요청은 설정한 서버나 제공업체로 직접 전송됩니다. 모델 다운로드와 웹 검색, MCP 도구, 동기화 같은 선택 기능도 네트워크를 사용합니다.',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind)와 [App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480)에서 무료. APK와 소스 코드는 [GitHub](https://github.com/abdulmominsakib/localmind)에 있습니다.',
          '백엔드: 기기 내 GGUF·LiteRT 모델, Ollama, LM Studio, OpenRouter, Requesty, Standard Compute, OpenAI 호환 서버를 지원합니다.',
          '채팅 기능: 추론 표시, 음성, 파일·사진 첨부, 문서 라이브러리, 메모리, 페르소나, 선택적 웹 검색, MCP 도구를 제공합니다.',
          `스토어 지표: Google Play 다운로드 10K+, 리뷰 506개에 별점 4.6, 미국 App Store 평가 27개에 별점 4.4, GitHub 스타 ${st.ko('localmind')}개입니다.`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'LocalMind란 무엇인가?', anchor: 'what-is-localmind' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      { label: '시작하는 방법', anchor: 'getting-started' },
      { label: '어떤 모델과 서버를 쓸 수 있나요?', anchor: 'backends' },
      { label: '출처로 확인되는 기능', anchor: 'key-features' },
      { label: '개인정보와 네트워크 사용', anchor: 'privacy' },
      { label: '장단점: 이점과 한계', anchor: 'tradeoffs' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LocalMind는 Android 휴대폰이나 iPhone을 기기 내 소형 모델, 직접 운영하는 Ollama·LM Studio 서버, 본인 키로 쓰는 클라우드 모델을 한 화면에서 쓰는 채팅 앱으로 바꿔 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '스토어에서 설치하고 모델을 실행할 위치를 고르면 계정 없이 채팅할 수 있습니다. 입력 내용은 선택한 서버나 제공업체로 전송되며, 선택 기능인 웹 검색이나 MCP 도구를 쓰면 일부가 그쪽에도 전달됩니다.',
          },
        ],
        items: [
          '개발자: 독립 Flutter 개발자 Abdul Momin Sakib입니다. 공개 저장소는 2026년 4월에 만들어졌고 README에 기여자 13명이 올라 있어 아직 초기 프로젝트입니다.',
          '플랫폼: Android와 iPhone. Google Play 또는 App Store에서 설치하며, GitHub의 각 릴리스에도 APK가 첨부됩니다.',
          '업데이트 현황: 소스의 마지막 업데이트는 2026년 12월 15일입니다. App Store에는 1.13.1(2026년 12월 11일), GitHub 최신 릴리스는 1.12.2(2026년 12월 6일)이며 Google Play에도 같은 날 업데이트가 표시됩니다.',
          '모델: 기기 내 소형 GGUF·LiteRT 모델, 또는 서버나 제공업체가 노출하는 모든 모델.',
          '남은 의문: 개인정보처리방침은 2026년 4월자이며 새 기능을 다루지 않습니다. 아래의 확인하지 못한 항목을 참고하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 확인한 Google Play·App Store 정보, 개인정보 처리방침, 개발자 사이트, 공개 GitHub 저장소(README, 라이선스, 릴리스, 릴리스 노트)를 바탕으로 합니다. PromptQuorum은 앱을 테스트하거나 벤치마크하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-localmind',
        title: 'LocalMind란 무엇인가?',
        content: [
          '**LocalMind는 Flutter로 만든 채팅 앱으로, 입력 내용을 휴대폰 안의 모델이나 사용자가 고른 서버 또는 제공업체로 보냅니다.** [README](https://github.com/abdulmominsakib/localmind)에 따르면 기기 내 모델은 llama.cpp로 실행하는 GGUF 파일과 Gemma 같은 LiteRT 모델이며, 원격 옵션으로는 [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/), [OpenRouter](https://openrouter.ai/), [Requesty](https://www.requesty.ai/)가 있습니다.',
          '개발자 Abdul Momin Sakib는 [포트폴리오 사이트](https://momin.pro)에 LocalMind를 소개하고 두 스토어에 "LocalMind: Ollama & LM Studio"라는 이름으로 게시합니다. Google Play의 게시자명은 uixxy로 표시되며, 개발자 웹사이트는 momin.pro이고 개인정보처리방침도 같습니다. LocalMind라는 이름의 다른 제품이 있을 수 있으며, 이 리뷰는 Android 패키지명이 pro.momin.localmind인 앱만 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**LocalMind는 스토어 앱입니다. Google Play나 App Store에서 설치하거나 GitHub에서 APK를 받을 수 있습니다.** 소스 코드는 릴리스와 같은 저장소에 있습니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'Android',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=pro.momin.localmind) (무료), 빌드 파일 기준 Android 8.0 이상',
          },
          {
            '플랫폼': 'iPhone / iPad',
            '받는 곳': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (무료, iOS 또는 iPadOS 17.6 이상)',
          },
          {
            '플랫폼': 'Mac(Apple Silicon)',
            '받는 곳': '[App Store](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) (macOS 14.6 이상)',
          },
          {
            '플랫폼': 'Android APK',
            '받는 곳': '[GitHub Releases](https://github.com/abdulmominsakib/localmind/releases) (app-release.apk)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[momin.pro](https://momin.pro) (개발자 포트폴리오)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[LocalMind 개인정보 처리방침](https://momin.pro/privacy-policy-localmind)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/abdulmominsakib/localmind) (MIT)',
          },
        ],
        note: 'App Store는 1.13.1(2026년 12월 11일 업데이트)이며 Apple Vision(visionOS 1.3 이상)도 표시합니다. GitHub 최신 릴리스는 2026년 12월 6일에 공개된 1.12.2(빌드 102)이고, Google Play는 버전 번호 없이 2026년 12월 6일 업데이트를 표시합니다. Android 최소 버전은 빌드 파일(minSdk 26)에서 확인했습니다. 별도의 제품 웹사이트는 찾지 못했습니다. Google Play의 개발자 링크는 위 포트폴리오로 연결되며 저장소에는 홈페이지 항목이 없습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: [
          '**설정은 README와 스토어 정보에 설명된 순서를 따릅니다. PromptQuorum은 이 단계를 직접 실행하지 않았습니다.**',
        ],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: 'Google Play 또는 App Store에서 LocalMind를 설치합니다. 어느 출처에도 계정 관련 언급은 없습니다.',
          },
          {
            title: '모델을 실행할 위치 선택',
            whyItMatters: '오프라인에서 쓰려면 모델을 휴대폰에 내려받고, 그렇지 않으면 서버나 API 키를 추가합니다. 같은 네트워크의 컴퓨터에는 localhost가 아닌 LAN IP 주소를 입력합니다. Ollama는 OLLAMA_HOST=0.0.0.0을 설정하고, LM Studio는 "Serve on Local Network"를 켭니다. Ollama의 로컬 API는 인증이 필요 없으므로 신뢰할 수 있는 네트워크에서만 사용하십시오. LM Studio는 인증 활성화를 권장합니다.',
          },
          {
            title: '채팅, 첨부, 음성 입력',
            whyItMatters: '채팅을 시작하고, 이미지를 이해하는 모델에는 사진이나 파일을 첨부하거나 음성으로 입력합니다. 임시 채팅은 메모리에서만 실행되며 기록에 저장되지 않습니다.',
          },
          {
            title: '필요하면 MCP 도구 연결',
            whyItMatters: 'MCP 서버는 전체 또는 채팅별로 켤 수 있으며, README는 도구 호출을 지원하는 모델을 사용하라고 안내합니다. 꺼 두면 모델은 일반 대화만 합니다.',
          },
        ],
      },
      modelsSupported: {
        id: 'backends',
        title: '어떤 모델과 서버를 쓸 수 있나요?',
        itemHeadings: true,
        columns: ['백엔드', '유형', '비고'],
        rows: [
          {
            '백엔드': '기기 내',
            '유형': '오프라인',
            '비고': 'llama.cpp GGUF, LiteRT 모델, iPhone의 Apple MLX, 지원 기기의 내장 시스템 모델(Gemini Nano 또는 Apple Foundation Models)',
          },
          {
            '백엔드': 'Ollama',
            '유형': '로컬 또는 클라우드',
            '비고': '직접 운영하는 서버. README는 Ollama Cloud도 지원한다고 명시',
          },
          {
            '백엔드': 'LM Studio',
            '유형': '로컬',
            '비고': 'LM Studio 모델 카탈로그 포함',
          },
          {
            '백엔드': 'OpenRouter / Requesty / Standard Compute',
            '유형': '클라우드',
            '비고': '본인 API 키 필요',
          },
          {
            '백엔드': 'OpenAI 호환',
            '유형': '로컬 또는 클라우드',
            '비고': 'llama.cpp 서버, vLLM, LocalAI, Jan 등',
          },
        ],
        note: '출처: README의 "Supported Backends" 표. MLX와 내장 시스템 모델 지원은 1.8.2 릴리스 노트에, 두 시스템 모델의 이름은 앱 소스 코드에 근거합니다. README는 기기 내 모델의 예로 Gemma, Qwen, DeepSeek R1을 들며, 전체 모델 목록은 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 모두 README, 스토어 설명, GitHub와 App Store의 릴리스 노트에서 가져왔으며 독립적으로 테스트하지 않았습니다.**',
        ],
        items: [
          '**채팅 기본 기능.** 스트리밍 응답, 구문 강조 코드가 있는 마크다운, LaTeX 수식, DeepSeek R1 같은 모델용 접이식 추론 로그, 수정 후 다시 생성, 대체 응답, 저장한 프롬프트, 후속 질문 제안.',
          '**음성.** 음성 입력, 음성 대화, 속도 조절과 백그라운드 재생을 지원하는 읽어 주기를 제공합니다. iPhone용 1.13.1 노트에는 기기 내 Kokoro 음성을 사용하는 음성 화면이 추가되었습니다.',
          '**첨부와 내보내기.** 사진, 문서, 기타 파일을 첨부할 수 있습니다. 이미지를 볼 수 없는 기기 내 모델의 경우 앱이 휴대폰에서 사진 속 글자와 사물을 읽어 냅니다(ML Kit). 채팅은 Markdown이나 PDF로 내보낼 수 있습니다.',
          '**MCP 도구.** 로컬 또는 원격 MCP 서버를 전체·채팅별 스위치로 관리. 1.9.0에서 기기 내 Gemma 세션의 병렬 MCP 도구 호출이 추가되었습니다.',
          '**페르소나와 파라미터.** 사용자 지정 시스템 프롬프트, temperature·top_p·토큰 한도·컨텍스트 크기 조절, 대화 도중 모델 교체.',
          '**백그라운드 생성.** 1.9.0에서 추가: 채팅을 전환해도 응답이 계속 생성됩니다.',
          '**기록, 백업, 동기화.** 폴더, 고정, 태그를 지원하는 검색 가능한 로컬 기록, 백업 아카이브, 직접 관리하는 S3 버킷과의 선택적 종단 간 암호화 동기화, 15개 이상 언어의 인터페이스를 제공합니다.',
          '**웹 검색.** 기본값은 꺼짐입니다. SearXNG, Brave Search 또는 Tavily를 사용해 상위 페이지를 읽고 출처가 표시된 결과를 모델에 전달합니다(1.11에서 추가).',
          '**라이브러리와 메모리.** 텍스트, Markdown, 코드, PDF 파일을 가져오면 채팅이 휴대폰에서 검색할 수 있고, 채팅 간 기억을 유지합니다(1.12.0에서 추가).',
          '**모델 관리자.** Hugging Face 검색, URL로 모델 추가, GGUF·LiteRT 파일 가져오기를 지원하며 백그라운드 다운로드는 일시 중지할 수 있습니다(1.11에서 추가).',
          '**로컬 API와 이미지.** Android에서는 불러온 모델을 OpenAI 호환 엔드포인트로 다른 앱에 제공할 수 있습니다. 직접 운영하는 Stable Diffusion 서버가 그린 이미지를 답변에 포함할 수도 있습니다.',
          '**표시 언어와 읽어 주기 음성.** [번역 파일](https://github.com/abdulmominsakib/localmind/tree/main/lib/l10n)에 한국어가 있으며, 설정의 언어 항목에서 기기 언어를 따르도록 둘 수 있습니다. 다만 소스 코드상 앱이 내려받기로 제공하는 Kitten, Piper, Kokoro 음성은 모두 영어입니다. 한국어로 읽어 주려면 기기 기본 음성 합성(System TTS)을 사용해야 합니다(2026년 12월 18일 확인).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 네트워크 사용',
        content: [
          '**개인정보 관련 표시는 출처 간에 일치합니다. 처리방침은 LocalMind가 분석·추적 도구를 쓰지 않고 중앙 서버도 없다고 밝히고, Google Play의 "데이터 보안" 항목은 "수집되는 데이터 없음"과 "제3자와 공유되는 데이터 없음"을, App Store 개인정보 라벨은 "데이터 수집 안 함"을 표시합니다.** [개인정보 처리방침](https://momin.pro/privacy-policy-localmind)은 대화, 설정, 페르소나가 기기에만 저장된다고 밝힙니다.',
          '요청은 사용자가 설정한 서버나 제공업체로 직접 갑니다. 처리방침에 따르면 로컬 서버로 가는 트래픽은 사용자의 네트워크를 벗어나지 않으며, 클라우드 제공업체의 경우 키와 요청이 제공업체로 바로 전달되어 해당 업체의 약관에 따라 처리됩니다.',
          '일부 선택 기능은 데이터를 외부로 보냅니다. 웹 검색은 설정한 검색 서비스로, 클라우드 제공업체에는 메시지가 전송됩니다. Android 로컬 API 안내에 따르면 다른 기기에서 오는 HTTP 트래픽은 암호화되지 않으므로 신뢰할 수 있는 네트워크에서만 사용하고 포트 포워딩은 피하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '소스 코드가 공개되어 있으므로 앱을 직접 빌드하면 누구나 이러한 표시를 확인할 수 있습니다. 다만 PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점과 한계',
        columns: ['이점', '실제 사용에서의 의미', '한계 / 유의사항'],
        rows: [
          {
            '이점': '무료 오픈 소스',
            '실제 사용에서의 의미': '계정이나 구독이 필요 없고, MIT 라이선스 코드를 읽고 직접 빌드할 수 있습니다.',
            '한계 / 유의사항': '주 개발자가 한 명이고 저장소는 2026년 4월에 만들어졌습니다. 출처에는 지원 약속이 명시되어 있지 않습니다.',
          },
          {
            '이점': '모델을 실행하는 세 가지 방법',
            '실제 사용에서의 의미': '같은 앱에서 휴대폰, 집 서버, 클라우드 키를 쓰고 채팅 도중에 바꿀 수 있습니다.',
            '한계 / 유의사항': '기기 내 품질은 휴대폰과 모델에 달려 있고, 원격 모드는 접속 가능한 서버나 키가 필요합니다.',
          },
          {
            '이점': '빠른 릴리스 주기',
            '실제 사용에서의 의미': 'GitHub에는 2026년 9월 9일부터 12월 6일까지 릴리스 8개가 있습니다.',
            '한계 / 유의사항': '같은 시점에 iPhone과 Android의 버전이 다를 수 있습니다.',
          },
          {
            '이점': 'MCP 도구 지원',
            '실제 사용에서의 의미': '모델이 연결한 MCP 서버가 제공하는 도구를 호출할 수 있습니다.',
            '한계 / 유의사항': 'README는 예로 파일 접근, 웹 API, 셸 작업을 듭니다. 신뢰하는 서버만 켜세요.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**Ollama나 LM Studio 서버를 운영하는 분**으로, 휴대폰용 화면이 필요한 경우.',
          '**계정 없이 휴대폰에서 소형 모델과 채팅하고 싶은 분.**',
          '**휴대폰에서 MCP 도구를 써 보고 싶은 분**으로, 소스를 읽을 수 있는 앱을 선호하는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 성능.** PromptQuorum이 앱을 실행하지 않았으므로 속도, 배터리 사용량, 답변 품질은 평가하지 않았습니다.',
          '**두 플랫폼이 같은지 여부.** App Store는 1.13.1이고 GitHub의 최신 APK는 1.12.2입니다. Android에 1.13의 음성 화면이 언제 제공되는지는 출처에 없습니다.',
          '**채팅을 저장하는 데이터베이스.** 개인정보처리방침은 Hive CE를, README와 앱의 의존성 파일은 ObjectBox를 명시합니다.',
          '**방침이 새 기능을 다루는지 여부.** 2026년 4월 1일자이며 기기 내 모델, MCP 도구, 웹 검색, S3 동기화를 언급하지 않습니다.',
          '**Windows·Linux 버전 없음.** App Store에는 Apple Silicon Mac이 표시되지만 Windows나 Linux용 다운로드는 제공되지 않습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[Enchanted](/ko/power-local-llm/enchanted-review)',
            '플랫폼': 'macOS, iOS',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': '자체 추론 엔진이 없는 최소한의 Ollama 클라이언트',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '자체 모델 라이브러리를 갖춘 기기 내 채팅 클라이언트',
          },
          {
            '앱': '[LM Playground](/ko/power-local-llm/lm-playground-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '문서 질의응답과 음성 입력을 갖춘 llama.cpp 앱',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '문서 질의응답을 갖춘 ExecuTorch 기반 오프라인 채팅',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱의 게시 페이지에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '데스크톱 버전이 있나요?',
            a: 'Windows나 Linux용 다운로드는 없습니다. App Store에는 Apple Silicon Mac(macOS 14.6 이상)이 표시되며, README는 큰 화면용 분할 보기를 언급합니다. 휴대폰에서 컴퓨터의 Ollama나 LM Studio에 접속할 수도 있습니다.',
          },
          {
            q: '밖에서 집 서버에 접속하려면 어떻게 하나요?',
            a: '출처에는 내장된 원격 접속 기능 설명이 없습니다. VPN처럼 직접 마련한 안전한 네트워크 경로가 필요하며, 인증 없는 Ollama 서버를 인터넷에 노출하지 마십시오.',
          },
          {
            q: '추론 모델에서도 동작하나요?',
            a: 'README는 DeepSeek R1 같은 모델용 접이식 추론 로그를 설명하며, 1.9.0 노트에는 temperature와 top_p를 거부하는 추론 모델에서 이를 생략하는 옵션이 추가되었다고 나와 있습니다.',
          },
          {
            q: '앱을 삭제하면 채팅은 어떻게 되나요?',
            a: '처리방침에 따르면 중앙 서버가 없으므로 백업했거나 S3 동기화를 켜 두지 않았다면 대화는 사라집니다. README는 백업 아카이브 내보내기와 가져오기를 설명합니다.',
          },
          {
            q: 'LocalMind의 GitHub 소스 코드는 어디에 있습니까?',
            a: '전체 코드는 GitHub의 [LocalMind 저장소](https://github.com/abdulmominsakib/localmind)에 MIT 라이선스로 공개되어 있습니다.',
          },
          {
            q: 'LocalMind는 오프라인에서 작동합니까?',
            a: '기기 내 모델은 가능합니다. App Store 설명에 따르면 모델을 내려받은 뒤에는 기기 내 채팅이 오프라인으로 작동합니다. 서버, 클라우드, 웹 검색 기능에는 네트워크가 필요합니다.',
          },
          {
            q: 'LocalMind를 Ollama에 어떻게 연결합니까?',
            a: '컴퓨터에서 OLLAMA_HOST=0.0.0.0을 설정합니다. LocalMind에는 localhost가 아니라 컴퓨터의 LAN IP 주소와 포트 11434를 입력합니다. 서버는 신뢰할 수 있는 네트워크에 두십시오.',
          },
          {
            q: 'LocalMind가 문서를 읽거나 웹을 검색할 수 있습니까?',
            a: '릴리스 노트에 따르면 가능합니다. 1.12.0에서 텍스트, Markdown, 코드, PDF용 라이브러리가, 1.11에서 SearXNG, Brave Search, Tavily를 통한 선택적 웹 검색이 추가되었으며 검색은 기본값이 꺼짐입니다.',
          },
          {
            q: 'LocalMind를 한국어로 쓸 수 있습니까?',
            a: 'GitHub의 [번역 파일](https://github.com/abdulmominsakib/localmind/tree/main/lib/l10n)에 한국어 인터페이스가 있습니다. 2026년 12월 18일에 1.12.2와 main 브랜치를 확인했을 때 긴 문구의 대부분이 번역되어 있었고 영어로 남은 것은 일부였습니다. App Store의 언어 항목에는 영어만 표시됩니다. 내려받는 음성은 영어이므로 한국어 읽어 주기에는 기기 음성 합성을 사용합니다. 한국어 답변 품질은 선택한 모델에 따라 다르며 PromptQuorum은 검증하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'LocalMind는 Android나 iPhone에서 기기 내 소형 모델 또는 본인의 Ollama, LM Studio, OpenRouter 환경과 채팅할 수 있는 무료 MIT 라이선스 앱이며, MCP 도구, 음성, 문서, 선택적 웹 검색 기능을 더했습니다. 공개 저장소가 있어 개인정보 관련 표시를 원칙적으로 확인할 수 있습니다. 반면 주 개발자가 한 명인 젊은 프로젝트이고, iPhone과 Android의 버전이 다를 수 있으며, 개인정보 처리방침은 최신 기능을 언급하지 않습니다. 이미 서버를 운영하거나 여러 백엔드를 한 앱에서 쓰고 싶은 분에게 맞으며, 오프라인 채팅만 원한다면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)를, iPhone에서 Ollama용 화면만 필요하다면 [Enchanted](/ko/power-local-llm/enchanted-review)를 비교해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 LocalMind](https://play.google.com/store/apps/details?id=pro.momin.localmind) — 설명, 개발자 링크, 다운로드 수, 평점, 데이터 보안 항목, 업데이트 날짜.',
          '[App Store의 LocalMind](https://apps.apple.com/us/app/localmind-ollama-lm-studio/id6777025480) — 설명, 버전, 릴리스 노트, 요구 사항, 평점, 개인정보 라벨.',
          '[GitHub의 LocalMind](https://github.com/abdulmominsakib/localmind) — README, MIT 라이선스, 릴리스, 릴리스 노트, 빌드 파일.',
          '[LocalMind 개인정보 처리방침](https://momin.pro/privacy-policy-localmind) — 데이터 처리와 저장에 관한 설명. 2026년 4월 1일부터 시행.',
          '[Abdul Momin Sakib](https://momin.pro) — LocalMind를 소개하는 개발자 포트폴리오.',
          '[LocalMind 로컬 API 안내](https://github.com/abdulmominsakib/localmind/blob/main/docs/local-api.md) — Android 로컬 서버와 네트워크 주의 사항.',
          '[Ollama FAQ](https://docs.ollama.com/faq) — OLLAMA_HOST 설정.',
          '[Ollama 인증](https://docs.ollama.com/api/authentication) — Ollama의 로컬 API는 인증이 필요 없음.',
          '[LM Studio: Serve on Local Network](https://lmstudio.ai/docs/developer/core/server/serve-on-network) — 네트워크 접속과 인증 권장.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Enchanted 리뷰](/ko/power-local-llm/enchanted-review) — iPhone과 Mac용 최소한의 Ollama 클라이언트.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈 소스 기기 내 채팅 클라이언트.',
          '[LM Playground 리뷰](/ko/power-local-llm/lm-playground-review) — Android용 무료 llama.cpp 채팅 앱.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — 문서 질의응답을 갖춘 오픈 소스 오프라인 채팅 앱.',
          '[2026년 Android용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-android-2026) — Android용 더 폭넓은 정리.',
          '[2026년 iPhone용 로컬 LLM 앱 추천](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone용 더 폭넓은 정리.',
          '[Android 로컬 AI 가이드](/ko/power-local-llm/local-ai-on-android-guide) — 휴대폰에서 로컬 LLM을 실행하거나 클라이언트로 쓰는 방법.',
          '[iPhone 로컬 AI 가이드](/ko/power-local-llm/local-ai-on-iphone-guide) — Ollama에 연결하는 앱을 포함한 iPhone 선택지.',
        ],
      },
    },
  },
}
