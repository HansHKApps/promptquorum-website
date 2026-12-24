// ChatWise Review: a desktop chat client (Mac and Windows) that connects to AI providers the user adds; the maker documents an Ollama provider and a custom OpenAI-compatible provider with an LM Studio preset (hybrid, bring your own model or key)
// Slug: chatwise-review
// Companion to: witsy-review, msty-review, jan-review, lm-studio-review, ollama-review
// Sources: the maker's own pages, all read 2026-12-24: chatwise.app (home), /privacy, /legal/dpa, docs.chatwise.app (Getting Started, Ollama, Custom Provider, Migrate to v26, Backup and Export, Proxy),
// GitHub API and README of egoist/chatwise-releases (releases and README only; v0.10.8 published 2026-03-19). NOT hands-on tested: PromptQuorum did not install or run the product.
// Official website: chatwise.app. Stale-project warning is ON (last dated release found: GitHub v0.10.8 of 2026-03-19; the home page offers download 26.4.0 without a date).
// Price: the maker's pricing page (chatwise.app/pricing) returned a server error on 2026-12-24, so NO price is stated in any locale; readers are sent to the page. No dollar amounts appear, so no local-currency allowlist entry is needed.
// Scope: the desktop app's chat features and which parts can use a model on the user's own machine; account, sync and licence features are outside the review.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-en.webp',
      title: 'ChatWise Review: Desktop Chat App for Your Own API Keys and an Ollama Provider',
      seoTitle: 'ChatWise Review: Ollama, Custom Providers, Local Data',
      intro: 'ChatWise is a desktop chat app for Mac and Windows. According to its maker, you bring your own API keys or existing subscriptions, and all your chat data is stored on your device apart from the requests sent to your model provider; its docs also describe an Ollama provider and a custom provider with an LM Studio preset. This review is based on the maker\'s own pages; PromptQuorum has not installed or tested the product.',
      metaDescription: 'ChatWise review: desktop chat app. Per the maker, data stays on your device except requests to your provider; Ollama and LM Studio are documented.',
      twitterDescription: 'ChatWise review: per its maker, chats are stored on your device and requests go to the provider you choose; docs describe Ollama and LM Studio. Open questions.',
      audience: 'People who want one desktop chat app for several AI providers and want to know before installing which parts of ChatWise, according to its maker, stay on the device, which send requests to a provider, and how a model on their own machine can be connected.',
      readTime: '9 min read',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'ChatWise review',
      targetKeywords: [
        'chatwise review',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise privacy',
        'chatwise local models',
        'chatwise custom provider',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise is a desktop chat app for Mac and Windows with no public source code that PromptQuorum could find; according to its maker, it stores your data on your device and sends only chat requests to the model provider you choose, and its docs describe an Ollama provider and a custom OpenAI-compatible provider with an LM Studio preset.** The latest dated release PromptQuorum found is GitHub version 0.10.8 of 19 March 2026, so the project may be unmaintained. PromptQuorum has not installed or tested it; every statement here comes from the maker\'s pages.',
      quickAnswerTop: {
        en: {
          question: 'Can ChatWise chat with a model that runs on my own computer?',
          answer: 'According to the maker\'s docs, yes: ChatWise has an Ollama provider page, and its Custom Provider page lists LM Studio among its presets for any OpenAI-compatible or Anthropic-compatible service. ChatWise itself does not run models; the model runs in the program you connect.',
          bullets: [
            'The maker\'s Ollama page says to install Ollama first and then pull a model, for example deepseek-r1; it gives no setup steps beyond that.',
            'The Custom Provider page says you enter an API key and an endpoint and can fetch the model list if the service offers a models endpoint.',
            'The maker says that, apart from chat requests to your provider, your data stays on your device; a cloud model you add still receives what you send it.',
            'What a provider does with your messages is for you to check; this is not legal advice.',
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
          label: 'Get ChatWise',
          anchor: 'get-it',
        },
        {
          label: 'At a Glance',
          anchor: 'at-a-glance',
        },
        {
          label: 'What ChatWise Does',
          anchor: 'what-is-chatwise',
        },
        {
          label: 'What You Need',
          anchor: 'requirements',
        },
        {
          label: 'What Can Use Your Own Device',
          anchor: 'local-options',
        },
        {
          label: 'Where Your Data Goes',
          anchor: 'privacy',
        },
        {
          label: 'Plans and Prices',
          anchor: 'pricing',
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
          label: 'Alternatives',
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
          id: 'key-takeaways',
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'ChatWise is a desktop chat app for Mac and Windows that, according to its maker, stores your data on your device and sends chat requests to the provider you choose, with documented Ollama and LM Studio connections.',
            },
            {
              type: 'plain-terms',
              text: 'ChatWise does not include a model. The maker says you add your own API keys or existing subscriptions, or point it at a local server such as Ollama or LM Studio, and that your chats stay in a database on your computer.',
            },
          ],
          items: [
            'Hybrid, per the maker: it is a client for models you connect; a local model works through the documented Ollama provider or a custom provider, a cloud model through your key. PromptQuorum tested none of it.',
            'Maintenance: the latest dated release PromptQuorum found is GitHub version 0.10.8 of 19 March 2026; the home page names download 26.4.0 without a date. See the warning above.',
            'Licence: no public source code found; the maker\'s GitHub repository, chatwise-releases, holds releases and a README, and PromptQuorum found no source code there.',
            'Cost: the maker has a pricing page, which returned a server error when PromptQuorum checked, so no price is stated here; check the page before buying.',
            'Data: the maker says chats are stored locally; its privacy policy says anonymous usage statistics are sent unless you opt out, and its DPA lists account, payment and licence data processed on its servers.',
            'Basis: the maker\'s own pages and docs, with no hands-on testing.',
          ],
          callouts: [
            {
              type: 'warning',
              text: 'Maintenance warning: the latest dated release PromptQuorum found is GitHub version 0.10.8 of 19 March 2026, more than 180 days ago, and the maker\'s GitHub repository shows no later release. The project may be unmaintained. Check the maker\'s site before relying on it.',
            },
            {
              type: 'note',
              text: 'PromptQuorum has not installed, tested or audited ChatWise. Statements about storage, privacy and what stays on your device are the maker\'s own. Chats can contain personal data of other people, and text sent to a cloud provider reaches that provider; what it does with it is yours to check (not legal advice).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Get ChatWise',
          content: [
            '**ChatWise is a desktop download for Mac and Windows; PromptQuorum found no public source code for it.** For the local options you also install Ollama or LM Studio, according to the maker\'s docs.',
          ],
          columns: [
            'Item',
            'Link',
          ],
          rows: [
            {
              Item: 'Website',
              Link: '[chatwise.app](https://chatwise.app)',
            },
            {
              Item: 'Docs',
              Link: '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              Item: 'Ollama provider page',
              Link: '[docs](https://docs.chatwise.app/ollama)',
            },
            {
              Item: 'Custom provider page',
              Link: '[docs](https://docs.chatwise.app/custom-provider)',
            },
            {
              Item: 'GitHub releases',
              Link: '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              Item: 'Privacy policy',
              Link: '[privacy policy](https://chatwise.app/privacy)',
            },
            {
              Item: 'Data processing agreement',
              Link: '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              Item: 'Pricing',
              Link: '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: 'Version reviewed: the home page offers download 26.4.0 without a date; the latest dated release PromptQuorum found is GitHub 0.10.8 of 19 March 2026. The maker\'s docs say releases from 26.3.0 use a year.month.build number. PromptQuorum did not download or run the product.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: 'At a Glance',
          columns: [
            'Attribute',
            'ChatWise',
          ],
          rows: [
            {
              Attribute: 'Version',
              ChatWise: '26.4.0 on the home page (undated); GitHub 0.10.8',
            },
            {
              Attribute: 'Last updated',
              ChatWise: 'GitHub release of 19 March 2026 (stale)',
            },
            {
              Attribute: 'Licence',
              ChatWise: 'No public source code found (maker\'s repository)',
            },
            {
              Attribute: 'Platforms',
              ChatWise: 'Mac and Windows (maker\'s README and docs)',
            },
            {
              Attribute: 'Processing',
              ChatWise: 'Hybrid, per the maker (see Where Your Data Goes)',
            },
            {
              Attribute: 'Local models',
              ChatWise: 'Ollama provider and LM Studio preset (docs)',
            },
            {
              Attribute: 'Price',
              ChatWise: 'Not stated here; pricing page did not load',
            },
            {
              Attribute: 'Maker',
              ChatWise: 'Umida Inc., Delaware (per the DPA)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'What ChatWise Does',
          content: [
            '**According to its maker, ChatWise is a desktop chat app that connects to any LLM, with chat over audio, PDF, images and text files, web search, artifacts and MCP tools.** Its home page names GPT-4, Claude and Gemini as examples and says you can use your own API keys or existing GitHub Copilot and Claude subscriptions.',
            'The maker\'s docs say the desktop app was rewritten in Electron from version 26.3.0 and add an agent mode, a web search and fetch tool, and backup and export. Sign-in is required after upgrading from the older v0 line, according to the migration page.',
            'This review covers the chat features and which parts can use a model on your own device. Account, sync and licence features are outside its scope.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: 'What You Need',
          content: [
            '**The local options need a separate program, Ollama or LM Studio, that you install and fill with models, according to the maker\'s docs.** The pages read name no hardware requirements for ChatWise itself.',
          ],
          columns: [
            'Item',
            'Per the maker',
          ],
          rows: [
            {
              Item: 'Mac',
              'Per the maker': 'macOS; data folder under Library/Application Support',
            },
            {
              Item: 'Windows',
              'Per the maker': 'Windows; data folder under %APPDATA%',
            },
            {
              Item: 'Ollama option',
              'Per the maker': 'Ollama installed, model pulled (docs page)',
            },
            {
              Item: 'LM Studio option',
              'Per the maker': 'Preset on the Custom Provider page',
            },
            {
              Item: 'Hardware for models',
              'Per the maker': 'Not stated on the pages read',
            },
          ],
          note: 'The Ollama page names the example model deepseek-r1 and no memory or processor requirement, so model size and your hardware decide what is practical; PromptQuorum tested none. The README names macOS and Windows; the pages read name no minimum versions.',
        },
        localOptions: {
          id: 'local-options',
          title: 'What Can Use Your Own Device',
          content: [
            '**According to the maker, two documented routes involve your own machine: the Ollama provider and the custom provider, which has a preset for LM Studio.** ChatWise does not run a model itself; the model runs in the program you connect.',
          ],
          columns: [
            'Option',
            'What the maker says',
          ],
          rows: [
            {
              Option: 'Ollama provider',
              'What the maker says': 'Docs: install Ollama, pull a model such as deepseek-r1',
            },
            {
              Option: 'LM Studio preset',
              'What the maker says': 'Custom Provider page lists LM Studio among presets',
            },
            {
              Option: 'Custom provider',
              'What the maker says': 'Any OpenAI- or Anthropic-compatible service, key and endpoint',
            },
            {
              Option: 'Local storage',
              'What the maker says': 'Home page: data stored locally, requests go to provider',
            },
          ],
          items: [
            '**Ollama.** The docs page says to install Ollama first and then install models; it does not describe how the connection is made, so PromptQuorum cannot say how setup works.',
            '**Custom provider.** The maker says you open Settings, then Providers, click the plus, choose a preset or a custom configuration, enter key and endpoint, and add models by hand or fetch them.',
            '**Without internet.** The maker\'s GitHub README says it works completely offline except for models that need an external API; that README is older than the current version line, and PromptQuorum did not test offline use.',
          ],
          note: 'The maker does not say which local models work well in ChatWise, and PromptQuorum has not tested any. Whether Ollama or LM Studio themselves count as local AI is covered in the [Ollama review](/power-local-llm/ollama-review) and the [LM Studio review](/power-local-llm/lm-studio-review).',
        },
        privacy: {
          id: 'privacy',
          title: 'Where Your Data Goes',
          content: [
            '**According to the maker\'s home page, all your data is stored locally and never leaves your device, except for sending chat requests to your LLM provider.** PromptQuorum did not inspect network traffic or the product.',
          ],
          items: [
            'The maker\'s privacy policy says provider API keys and credentials are kept in a local SQLite database and sent only to the AI provider when you use a model.',
            'The same policy says anonymous usage statistics, such as the model name, screen size, device language and some actions, are sent unless you opt out under App Settings, Advanced, Privacy.',
            'The maker\'s DPA says the desktop app stores and processes data on your device, while website services (account, payment and licence data) are processed on its servers, with hosting in the United States.',
            'The maker\'s DPA names Umida Inc., a Delaware corporation, as the operator of ChatWise.',
            'The maker\'s docs say an optional forwarding service at ai-proxy.chatwise.app passes requests to some providers, and that it does not collect data; PromptQuorum could not verify this.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Your responsibility: chats and uploaded files can contain personal data of other people, and any cloud provider you add processes what you send under its own terms. A local model you connect keeps requests on your machine only if that program does, which the maker does not document. Check each provider before sending confidential material. This is not legal advice.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Plans and Prices',
          content: [
            '**The maker has a pricing page, but it returned a server error when PromptQuorum checked on 24 December 2026, so this review states no price.** Check [chatwise.app/pricing](https://chatwise.app/pricing) for current plans before buying.',
          ],
          items: [
            'The maker\'s DPA mentions subscription status, licence keys and payment processing on its website, which suggests a paid product, but PromptQuorum could not read the plans.',
            'The maker says you use your own API keys, so model usage with a cloud provider is billed by that provider, not by ChatWise.',
            'Whether the Ollama and custom provider options need a paid plan is not stated on the docs pages read and is unconfirmed.',
          ],
          note: 'No price, trial or refund terms are quoted here because none could be read from the maker\'s own pages.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Who Should Use It',
          items: [
            '**People who use several AI providers** and want one desktop app for them, with their own API keys or existing subscriptions, according to the maker.',
            '**People who already run Ollama or LM Studio** and want to try a chat app on top of it through the documented providers.',
            '**People who care where chats are stored** and accept the maker\'s statement that chat data stays on the device, with the caveats above.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'What We Could Not Verify',
          items: [
            '**Real behaviour.** PromptQuorum did not install or run the product, so chat quality, speed and stability with cloud or local models are unconfirmed.',
            '**Maker claims.** Statements about local storage, what is sent and the forwarding service are the maker\'s own; none was tested or audited.',
            '**Maintenance.** The latest dated release found is 19 March 2026; whether newer releases exist beyond the undated 26.4.0 download is unconfirmed.',
            '**Price.** The pricing page could not be read, so plans, trial and refunds are unknown.',
            '**Ollama and LM Studio setup.** The docs pages read give no connection steps, so how it works in practice is unconfirmed.',
            '**Code.** PromptQuorum found no public source code, so the code cannot be inspected.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise vs. Alternatives',
          columns: [
            'App',
            'Platforms',
            'Price / license',
            'Key difference',
          ],
          rows: [
            {
              App: 'ChatWise',
              Platforms: 'Mac, Windows',
              'Price / license': 'Pricing page unread / no public code',
              'Key difference': 'Client for your keys, Ollama and custom providers',
            },
            {
              App: '[Witsy](/power-local-llm/witsy-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Listed as free / AGPL 3.0',
              'Key difference': 'Open-source client for Ollama, LM Studio and cloud providers',
            },
            {
              App: '[Msty](/power-local-llm/msty-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Listed as freemium / closed',
              'Key difference': 'Desktop chat with its own engine and external providers',
            },
            {
              App: '[Jan](/power-local-llm/jan-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Listed as free / Apache 2.0 (variant)',
              'Key difference': 'Open-source chat app with built-in engine',
            },
            {
              App: '[LM Studio](/power-local-llm/lm-studio-review)',
              Platforms: 'Mac, Windows, Linux',
              'Price / license': 'Listed as free / proprietary',
              'Key difference': 'Model browser, chat and local server in one app',
            },
          ],
          note: 'These apps overlap but differ in engine, licence and platforms, so they are neighbours rather than drop-in replacements. Confirm each one\'s current price, licence and platforms on its own page.',
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Does ChatWise run models on my computer?',
              a: 'According to the maker, no: ChatWise is a chat client. Its docs describe connecting an Ollama provider and a custom provider with an LM Studio preset, where the model runs in that other program. PromptQuorum has not tested either.',
            },
            {
              q: 'How do I use Ollama with ChatWise?',
              a: 'The maker\'s Ollama docs page says to install Ollama first and then pull the models you want, for example deepseek-r1. The page gives no further connection steps, so check the docs and the Custom Provider page.',
            },
            {
              q: 'Where is my chat history stored?',
              a: 'The maker\'s backup docs say data is stored locally: on a Mac under Library/Application Support/app.chatwise and on Windows under %APPDATA%\\app.chatwise, in a database file and a files folder. PromptQuorum did not verify this.',
            },
            {
              q: 'Does ChatWise send anything to its own servers?',
              a: 'The maker\'s privacy policy says anonymous usage statistics are sent unless you opt out in the app settings, and its DPA says account, payment and licence data are processed on its servers. Chat requests go to the provider you choose.',
            },
            {
              q: 'What does ChatWise cost?',
              a: 'PromptQuorum could not read the maker\'s pricing page on 24 December 2026 because it returned a server error, so no price is given here. Check chatwise.app/pricing.',
            },
            {
              q: 'Is ChatWise open source?',
              a: 'Not that PromptQuorum could find. The maker\'s GitHub repository, chatwise-releases, holds releases and a README; PromptQuorum found no source code there.',
            },
            {
              q: 'Is ChatWise still updated?',
              a: 'The latest dated release PromptQuorum found is GitHub version 0.10.8 of 19 March 2026. The home page offers download 26.4.0 without a date. The project may be unmaintained; check before relying on it.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            'ChatWise suits people who want one desktop chat app for several AI providers, with their own keys or subscriptions, and who may connect Ollama or LM Studio through the documented providers.',
            'The reservations: it includes no model, the pricing page could not be read, the connection steps for local models are thin in the docs, the latest dated release is from 19 March 2026, PromptQuorum found no public source code, and it did not test any of the maker\'s claims.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[ChatWise home page](https://chatwise.app) — features, storage statement, download 26.4.0.',
            '[Ollama docs page](https://docs.chatwise.app/ollama) — the Ollama provider.',
            '[Custom Provider docs page](https://docs.chatwise.app/custom-provider) — presets including LM Studio, endpoints and models.',
            '[Migrate to v26](https://docs.chatwise.app/migrate-to-v26) — version format and the Electron rewrite.',
            '[Backup and Export](https://docs.chatwise.app/backup-and-export) and [Proxy](https://docs.chatwise.app/proxy) — data folders and the forwarding service.',
            '[Privacy policy](https://chatwise.app/privacy) and [DPA](https://chatwise.app/legal/dpa) — stored data, usage statistics, operator.',
            '[GitHub releases](https://github.com/egoist/chatwise-releases/releases) — version 0.10.8 of 19 March 2026 and the README.',
            '[Pricing page](https://chatwise.app/pricing) — returned a server error when checked.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Ollama Review](/power-local-llm/ollama-review) — the runtime the maker\'s docs connect to.',
            '[Witsy Review](/power-local-llm/witsy-review) — an open-source desktop client for Ollama and cloud providers.',
            '[Msty Review](/power-local-llm/msty-review) — a desktop chat app with its own engine.',
            '[LM Studio Review](/power-local-llm/lm-studio-review) — the app behind the preset on the Custom Provider page.',
            '[Local AI App Directory](/power-local-llm/local-llm-software-directory) — more local AI tools.',
          ],
        },
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'ChatWise Review: Desktop Chat App for Your Own API Keys and an Ollama Provider',
        description: 'ChatWise review: a desktop chat app that, per its maker, stores data on your device and sends requests to the provider you choose, with documented Ollama and LM Studio connections. Data flow, open questions.',
        url: 'https://www.promptquorum.com/power-local-llm/chatwise-review',
        inLanguage: 'en',
        datePublished: '2026-12-24',
        dateModified: '2026-12-24',
        author: authorPerson(),
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        educationalLevel: 'Beginner',
        proficiencyLevel: 'Beginner',
        audience: {
          '@type': 'Audience',
          audienceType: 'People who use a desktop chat app with several AI providers and want to know what runs on their own device',
        },
        about: [
          {
            '@type': 'Thing',
            name: 'ChatWise',
          },
          {
            '@type': 'Thing',
            name: 'Ollama',
          },
          {
            '@type': 'Thing',
            name: 'Desktop chat client',
          },
          {
            '@type': 'Thing',
            name: 'Model Context Protocol',
          },
        ],
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.promptquorum.com/power-local-llm/chatwise-review',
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
            name: 'ChatWise Review',
            item: 'https://www.promptquorum.com/power-local-llm/chatwise-review',
          },
        ],
      },
    },
  de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-de.webp',
      title: 'ChatWise-Rezension: Desktop-Chat-App für eigene API-Schlüssel und einen Ollama-Anbieter',
      seoTitle: 'ChatWise Rezension: Ollama, eigene Anbieter, lokale Daten',
      intro: 'ChatWise ist eine Desktop-Chat-App für Mac und Windows. Laut Hersteller bringen Sie eigene API-Schlüssel oder bestehende Abonnements mit, und alle Chatdaten liegen auf Ihrem Gerät, abgesehen von den Anfragen an Ihren Modellanbieter; die Doku beschreibt zudem einen Ollama-Anbieter und einen benutzerdefinierten Anbieter mit LM-Studio-Voreinstellung. Diese Rezension stützt sich auf die eigenen Seiten des Herstellers; PromptQuorum hat das Produkt weder installiert noch getestet.',
      metaDescription: 'ChatWise-Rezension: Desktop-Chat-App. Laut Hersteller bleiben Daten auf dem Gerät, außer Anfragen an Ihren Anbieter; Ollama und LM Studio dokumentiert.',
      twitterDescription: 'ChatWise-Rezension: Laut Hersteller liegen Chats auf Ihrem Gerät, Anfragen gehen an den gewählten Anbieter; die Doku beschreibt Ollama und LM Studio. Offene Fragen.',
      audience: 'Menschen, die eine Desktop-Chat-App für mehrere KI-Anbieter suchen und vor der Installation wissen möchten, welche Teile von ChatWise laut Hersteller auf dem Gerät bleiben, welche Anfragen an einen Anbieter senden und wie sich ein Modell auf dem eigenen Rechner anbinden lässt.',
      readTime: '9 Min. Lesezeit',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'ChatWise Rezension',
      targetKeywords: [
        'chatwise rezension',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise datenschutz',
        'chatwise lokale modelle',
        'chatwise eigener anbieter',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise ist eine Desktop-Chat-App für Mac und Windows, für die PromptQuorum keinen öffentlichen Quellcode fand; laut Hersteller speichert sie Ihre Daten auf Ihrem Gerät und sendet nur Chat-Anfragen an den gewählten Modellanbieter, und die Doku beschreibt einen Ollama-Anbieter sowie einen benutzerdefinierten OpenAI-kompatiblen Anbieter mit LM-Studio-Voreinstellung.** Das jüngste datierte Release, das PromptQuorum fand, ist die GitHub-Version 0.10.8 vom 19. März 2026; das Projekt könnte daher nicht mehr gepflegt werden. PromptQuorum hat es weder installiert noch getestet; jede Aussage stammt von den Seiten des Herstellers.',
      quickAnswerTop: {
        de: {
          question: 'Kann ChatWise mit einem Modell chatten, das auf meinem eigenen Rechner läuft?',
          answer: 'Laut Doku des Herstellers ja: ChatWise hat eine Ollama-Anbieterseite, und die Seite „Custom Provider“ nennt LM Studio unter den Voreinstellungen für jeden OpenAI- oder Anthropic-kompatiblen Dienst. ChatWise selbst führt keine Modelle aus; das Modell läuft in dem Programm, das Sie anbinden.',
          bullets: [
            'Die Ollama-Seite des Herstellers sagt, man installiere zuerst Ollama und lade dann ein Modell, etwa deepseek-r1; weitere Einrichtungsschritte nennt sie nicht.',
            'Die Seite „Custom Provider“ sagt, Sie tragen API-Schlüssel und Endpunkt ein und können die Modellliste abrufen, wenn der Dienst einen Modell-Endpunkt bietet.',
            'Laut Hersteller bleiben Ihre Daten bis auf die Chat-Anfragen an Ihren Anbieter auf dem Gerät; ein Cloud-Modell, das Sie hinzufügen, erhält weiterhin, was Sie ihm senden.',
            'Was ein Anbieter mit Ihren Nachrichten macht, müssen Sie selbst prüfen; das ist keine Rechtsberatung.',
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
          label: 'ChatWise beziehen',
          anchor: 'get-it',
        },
        {
          label: 'Auf einen Blick',
          anchor: 'at-a-glance',
        },
        {
          label: 'Was ChatWise leistet',
          anchor: 'what-is-chatwise',
        },
        {
          label: 'Was Sie brauchen',
          anchor: 'requirements',
        },
        {
          label: 'Was das eigene Gerät nutzen kann',
          anchor: 'local-options',
        },
        {
          label: 'Wohin Ihre Daten gehen',
          anchor: 'privacy',
        },
        {
          label: 'Tarife und Preise',
          anchor: 'pricing',
        },
        {
          label: 'Für wen es sich eignet',
          anchor: 'who-should-use',
        },
        {
          label: 'Was wir nicht prüfen konnten',
          anchor: 'who-should-not-use',
        },
        {
          label: 'Alternativen',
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
          label: 'Weiterführende Artikel',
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
              text: 'ChatWise ist eine Desktop-Chat-App für Mac und Windows, die laut Hersteller Ihre Daten auf dem Gerät speichert und Chat-Anfragen an den gewählten Anbieter sendet, mit dokumentierten Ollama- und LM-Studio-Anbindungen.',
            },
            {
              type: 'plain-terms',
              text: 'ChatWise bringt kein Modell mit. Laut Hersteller tragen Sie eigene API-Schlüssel oder bestehende Abonnements ein oder richten die App auf einen lokalen Server wie Ollama oder LM Studio, und Ihre Chats bleiben in einer Datenbank auf Ihrem Computer.',
            },
          ],
          items: [
            'Hybrid laut Hersteller: ein Client für Modelle, die Sie anbinden; ein lokales Modell läuft über den dokumentierten Ollama-Anbieter oder einen eigenen Anbieter, ein Cloud-Modell über Ihren Schlüssel. PromptQuorum hat nichts davon getestet.',
            'Pflege: Das jüngste datierte Release, das PromptQuorum fand, ist die GitHub-Version 0.10.8 vom 19. März 2026; die Startseite nennt den Download 26.4.0 ohne Datum. Siehe die Warnung oben.',
            'Lizenz: kein öffentlicher Quellcode gefunden; das GitHub-Repository des Herstellers, chatwise-releases, enthält Releases und eine README, Quellcode fand PromptQuorum dort nicht.',
            'Kosten: Der Hersteller hat eine Preisseite, die bei der Prüfung durch PromptQuorum einen Serverfehler lieferte; daher steht hier kein Preis. Prüfen Sie die Seite vor dem Kauf.',
            'Daten: Laut Hersteller liegen Chats lokal; seine Datenschutzerklärung nennt anonyme Nutzungsstatistiken, die ohne Opt-out gesendet werden, und sein DPA führt Konto-, Zahlungs- und Lizenzdaten auf, die auf seinen Servern verarbeitet werden.',
            'Grundlage: die eigenen Seiten und die Doku des Herstellers, ohne praktischen Test.',
          ],
          callouts: [
            {
              type: 'warning',
              text: 'Wartungswarnung: Das jüngste datierte Release, das PromptQuorum fand, ist die GitHub-Version 0.10.8 vom 19. März 2026, also vor mehr als 180 Tagen, und das GitHub-Repository des Herstellers zeigt kein späteres Release. Das Projekt könnte nicht mehr gepflegt werden. Prüfen Sie die Seite des Herstellers, bevor Sie sich darauf verlassen.',
            },
            {
              type: 'note',
              text: 'PromptQuorum hat ChatWise weder installiert noch getestet oder geprüft. Aussagen zu Speicherung, Datenschutz und dazu, was auf Ihrem Gerät bleibt, stammen vom Hersteller. Chats können personenbezogene Daten anderer Personen enthalten, und Text, der an einen Cloud-Anbieter geht, erreicht diesen Anbieter; was er damit tut, müssen Sie selbst prüfen (keine Rechtsberatung).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'ChatWise beziehen',
          content: [
            '**ChatWise ist ein Desktop-Download für Mac und Windows; PromptQuorum fand dafür keinen öffentlichen Quellcode.** Für die lokalen Optionen installieren Sie laut Doku des Herstellers zusätzlich Ollama oder LM Studio.',
          ],
          columns: [
            'Eintrag',
            'Link',
          ],
          rows: [
            {
              Eintrag: 'Website',
              Link: '[chatwise.app](https://chatwise.app)',
            },
            {
              Eintrag: 'Doku',
              Link: '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              Eintrag: 'Seite zum Ollama-Anbieter',
              Link: '[Doku](https://docs.chatwise.app/ollama)',
            },
            {
              Eintrag: 'Seite „Custom Provider“',
              Link: '[Doku](https://docs.chatwise.app/custom-provider)',
            },
            {
              Eintrag: 'GitHub-Releases',
              Link: '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              Eintrag: 'Datenschutzerklärung',
              Link: '[Datenschutzerklärung](https://chatwise.app/privacy)',
            },
            {
              Eintrag: 'Auftragsverarbeitungsvertrag',
              Link: '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              Eintrag: 'Preise',
              Link: '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: 'Geprüfte Version: Die Startseite bietet den Download 26.4.0 ohne Datum an; das jüngste datierte Release, das PromptQuorum fand, ist GitHub 0.10.8 vom 19. März 2026. Laut Doku des Herstellers nutzen Releases ab 26.3.0 eine Nummer nach dem Muster Jahr.Monat.Build. PromptQuorum hat das Produkt weder heruntergeladen noch ausgeführt.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: 'Auf einen Blick',
          columns: [
            'Merkmal',
            'ChatWise',
          ],
          rows: [
            {
              Merkmal: 'Version',
              ChatWise: '26.4.0 auf der Startseite (ohne Datum); GitHub 0.10.8',
            },
            {
              Merkmal: 'Zuletzt aktualisiert',
              ChatWise: 'GitHub-Release vom 19. März 2026 (veraltet)',
            },
            {
              Merkmal: 'Lizenz',
              ChatWise: 'Kein öffentlicher Quellcode gefunden (Repository des Herstellers)',
            },
            {
              Merkmal: 'Plattformen',
              ChatWise: 'Mac und Windows (README und Doku des Herstellers)',
            },
            {
              Merkmal: 'Verarbeitung',
              ChatWise: 'Hybrid laut Hersteller (siehe Wohin Ihre Daten gehen)',
            },
            {
              Merkmal: 'Lokale Modelle',
              ChatWise: 'Ollama-Anbieter und LM-Studio-Preset (Doku)',
            },
            {
              Merkmal: 'Preis',
              ChatWise: 'Hier nicht genannt; Preisseite lud nicht',
            },
            {
              Merkmal: 'Hersteller',
              ChatWise: 'Umida Inc., Delaware (laut DPA)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'Was ChatWise leistet',
          content: [
            '**Laut Hersteller ist ChatWise eine Desktop-Chat-App, die sich mit jedem LLM verbindet, mit Chat über Audio, PDF, Bilder und Textdateien, Websuche, Artefakten und MCP-Werkzeugen.** Die Startseite nennt GPT-4, Claude und Gemini als Beispiele und sagt, Sie könnten eigene API-Schlüssel oder bestehende Abonnements von GitHub Copilot und Claude nutzen.',
            'Laut Doku des Herstellers wurde die Desktop-App ab Version 26.3.0 in Electron neu geschrieben; hinzu kommen ein Agentenmodus, ein Werkzeug für Websuche und Seitenabruf sowie Sicherung und Export. Nach dem Umstieg von der älteren v0-Linie ist laut Migrationsseite eine erneute Anmeldung nötig.',
            'Diese Rezension behandelt die Chat-Funktionen und welche Teile ein Modell auf Ihrem eigenen Gerät nutzen können. Konto-, Synchronisations- und Lizenzfunktionen liegen außerhalb des Umfangs.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: 'Was Sie brauchen',
          content: [
            '**Die lokalen Optionen brauchen ein eigenes Programm, Ollama oder LM Studio, das Sie installieren und mit Modellen füllen, laut Doku des Herstellers.** Die gelesenen Seiten nennen keine Hardware-Anforderungen für ChatWise selbst.',
          ],
          columns: [
            'Eintrag',
            'Laut Hersteller',
          ],
          rows: [
            {
              Eintrag: 'Mac',
              'Laut Hersteller': 'macOS; Datenordner unter Library/Application Support',
            },
            {
              Eintrag: 'Windows',
              'Laut Hersteller': 'Windows; Datenordner unter %APPDATA%',
            },
            {
              Eintrag: 'Ollama-Option',
              'Laut Hersteller': 'Ollama installiert, Modell geladen (Doku-Seite)',
            },
            {
              Eintrag: 'LM-Studio-Option',
              'Laut Hersteller': 'Preset auf der Seite „Custom Provider“',
            },
            {
              Eintrag: 'Hardware für Modelle',
              'Laut Hersteller': 'Auf den gelesenen Seiten nicht genannt',
            },
          ],
          note: 'Die Ollama-Seite nennt das Beispielmodell deepseek-r1 und keine Anforderung an Speicher oder Prozessor; Modellgröße und Ihre Hardware entscheiden also, was praktikabel ist. PromptQuorum hat nichts davon getestet. Die README nennt macOS und Windows; Mindestversionen nennen die gelesenen Seiten nicht.',
        },
        localOptions: {
          id: 'local-options',
          title: 'Was das eigene Gerät nutzen kann',
          content: [
            '**Laut Hersteller betreffen zwei dokumentierte Wege Ihren eigenen Rechner: der Ollama-Anbieter und der benutzerdefinierte Anbieter, der eine Voreinstellung für LM Studio hat.** ChatWise führt selbst kein Modell aus; das Modell läuft in dem Programm, das Sie anbinden.',
          ],
          columns: [
            'Option',
            'Was der Hersteller sagt',
          ],
          rows: [
            {
              Option: 'Ollama-Anbieter',
              'Was der Hersteller sagt': 'Doku: Ollama installieren, Modell wie deepseek-r1 laden',
            },
            {
              Option: 'LM-Studio-Preset',
              'Was der Hersteller sagt': '„Custom Provider“ nennt LM Studio unter den Presets',
            },
            {
              Option: 'Eigener Anbieter',
              'Was der Hersteller sagt': 'Jeder OpenAI-/Anthropic-kompatible Dienst, Schlüssel, Endpunkt',
            },
            {
              Option: 'Lokale Speicherung',
              'Was der Hersteller sagt': 'Startseite: Daten lokal, Anfragen gehen an den Anbieter',
            },
          ],
          items: [
            '**Ollama.** Die Doku-Seite sagt, man installiere zuerst Ollama und danach Modelle; wie die Verbindung hergestellt wird, beschreibt sie nicht, daher kann PromptQuorum den Ablauf der Einrichtung nicht nennen.',
            '**Eigener Anbieter.** Laut Hersteller öffnen Sie Einstellungen, dann Anbieter, klicken auf das Plus, wählen ein Preset oder eine eigene Konfiguration, tragen Schlüssel und Endpunkt ein und fügen Modelle von Hand hinzu oder rufen sie ab.',
            '**Ohne Internet.** Die README im GitHub-Repository des Herstellers sagt, es funktioniere vollständig offline, außer mit Modellen, die eine externe API brauchen; diese README ist älter als die aktuelle Versionslinie, und PromptQuorum hat die Offline-Nutzung nicht getestet.',
          ],
          note: 'Der Hersteller sagt nicht, welche lokalen Modelle in ChatWise gut funktionieren, und PromptQuorum hat keines getestet. Ob Ollama oder LM Studio selbst als lokale KI gelten, behandeln die [Ollama-Rezension](/de/power-local-llm/ollama-review) und die [LM-Studio-Rezension](/de/power-local-llm/lm-studio-review).',
        },
        privacy: {
          id: 'privacy',
          title: 'Wohin Ihre Daten gehen',
          content: [
            '**Laut Startseite des Herstellers werden alle Ihre Daten lokal gespeichert und verlassen Ihr Gerät nie, außer um Chat-Anfragen an Ihren LLM-Anbieter zu senden.** PromptQuorum hat weder den Netzwerkverkehr noch das Produkt untersucht.',
          ],
          items: [
            'Die Datenschutzerklärung des Herstellers sagt, API-Schlüssel und Zugangsdaten der Anbieter lägen in einer lokalen SQLite-Datenbank und gingen nur an den KI-Anbieter, wenn Sie ein Modell nutzen.',
            'Dieselbe Erklärung sagt, anonyme Nutzungsstatistiken, etwa Modellname, Bildschirmgröße, Gerätesprache und einzelne Aktionen, würden gesendet, sofern Sie unter Einstellungen, Erweitert, Datenschutz nicht widersprechen.',
            'Das DPA des Herstellers sagt, die Desktop-App speichere und verarbeite Daten auf Ihrem Gerät, während Website-Dienste (Konto-, Zahlungs- und Lizenzdaten) auf seinen Servern verarbeitet würden, mit Hosting in den Vereinigten Staaten.',
            'Das DPA des Herstellers nennt Umida Inc., eine Gesellschaft nach dem Recht von Delaware, als Betreiber von ChatWise.',
            'Die Doku des Herstellers sagt, ein optionaler Weiterleitungsdienst unter ai-proxy.chatwise.app leite Anfragen an einige Anbieter weiter und erhebe keine Daten; PromptQuorum konnte das nicht überprüfen.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Ihre Verantwortung: Chats und hochgeladene Dateien können personenbezogene Daten anderer Personen enthalten, und jeder Cloud-Anbieter, den Sie hinzufügen, verarbeitet Ihre Eingaben nach seinen eigenen Bedingungen. Ein lokales Modell, das Sie anbinden, hält Anfragen nur dann auf Ihrem Rechner, wenn das jeweilige Programm das tut, was der Hersteller nicht dokumentiert. Prüfen Sie jeden Anbieter, bevor Sie vertrauliches Material senden. Das ist keine Rechtsberatung.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Tarife und Preise',
          content: [
            '**Der Hersteller hat eine Preisseite, die bei der Prüfung durch PromptQuorum am 24. Dezember 2026 einen Serverfehler lieferte; diese Rezension nennt daher keinen Preis.** Prüfen Sie die aktuellen Tarife vor dem Kauf auf [chatwise.app/pricing](https://chatwise.app/pricing).',
          ],
          items: [
            'Das DPA des Herstellers erwähnt Abonnementstatus, Lizenzschlüssel und Zahlungsabwicklung auf seiner Website, was auf ein kostenpflichtiges Produkt hindeutet; PromptQuorum konnte die Tarife aber nicht lesen.',
            'Laut Hersteller nutzen Sie eigene API-Schlüssel; die Nutzung eines Cloud-Modells rechnet also der jeweilige Anbieter ab, nicht ChatWise.',
            'Ob die Optionen für Ollama und eigene Anbieter einen kostenpflichtigen Tarif brauchen, steht auf den gelesenen Doku-Seiten nicht und ist unbestätigt.',
          ],
          note: 'Preis, Testphase und Erstattungsbedingungen werden hier nicht genannt, weil sie auf den eigenen Seiten des Herstellers nicht lesbar waren.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Für wen es sich eignet',
          items: [
            '**Menschen, die mehrere KI-Anbieter nutzen** und eine Desktop-App dafür möchten, mit eigenen API-Schlüsseln oder bestehenden Abonnements, laut Hersteller.',
            '**Menschen, die bereits Ollama oder LM Studio betreiben** und über die dokumentierten Anbieter eine Chat-App darauf ausprobieren möchten.',
            '**Menschen, denen der Speicherort ihrer Chats wichtig ist** und die die Aussage des Herstellers akzeptieren, dass Chatdaten auf dem Gerät bleiben, mit den genannten Vorbehalten.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Was wir nicht prüfen konnten',
          items: [
            '**Tatsächliches Verhalten.** PromptQuorum hat das Produkt weder installiert noch ausgeführt; Chatqualität, Geschwindigkeit und Stabilität mit Cloud- oder lokalen Modellen sind unbestätigt.',
            '**Aussagen des Herstellers.** Angaben zu lokaler Speicherung, Datenübertragung und Weiterleitungsdienst stammen vom Hersteller; nichts davon wurde getestet oder geprüft.',
            '**Pflege.** Das jüngste datierte Release ist vom 19. März 2026; ob es über den undatierten Download 26.4.0 hinaus neuere Releases gibt, ist unbestätigt.',
            '**Preis.** Die Preisseite war nicht lesbar; Tarife, Testphase und Erstattung sind unbekannt.',
            '**Einrichtung von Ollama und LM Studio.** Die gelesenen Doku-Seiten nennen keine Verbindungsschritte; wie es in der Praxis funktioniert, ist unbestätigt.',
            '**Code.** PromptQuorum fand keinen öffentlichen Quellcode; der Code lässt sich daher nicht einsehen.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise im Vergleich zu Alternativen',
          columns: [
            'App',
            'Plattformen',
            'Preis / Lizenz',
            'Hauptunterschied',
          ],
          rows: [
            {
              App: 'ChatWise',
              Plattformen: 'Mac, Windows',
              'Preis / Lizenz': 'Preisseite ungelesen / kein öffentl. Code',
              Hauptunterschied: 'Client für eigene Schlüssel, Ollama, eigene Anbieter',
            },
            {
              App: '[Witsy](/de/power-local-llm/witsy-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Als kostenlos gelistet / AGPL 3.0',
              Hauptunterschied: 'Quelloffener Client für Ollama, LM Studio, Cloud-Anbieter',
            },
            {
              App: '[Msty](/de/power-local-llm/msty-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Als Freemium gelistet / geschlossen',
              Hauptunterschied: 'Desktop-Chat mit eigener Engine und externen Anbietern',
            },
            {
              App: '[Jan](/de/power-local-llm/jan-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Als kostenlos gelistet / Apache 2.0 (Variante)',
              Hauptunterschied: 'Quelloffene Chat-App mit eingebauter Engine',
            },
            {
              App: '[LM Studio](/de/power-local-llm/lm-studio-review)',
              Plattformen: 'Mac, Windows, Linux',
              'Preis / Lizenz': 'Als kostenlos gelistet / proprietär',
              Hauptunterschied: 'Modellsuche, Chat und lokaler Server in einer App',
            },
          ],
          note: 'Diese Apps überschneiden sich, unterscheiden sich aber in Engine, Lizenz und Plattformen; sie sind Nachbarn, keine Ersatzlösungen. Prüfen Sie Preis, Lizenz und Plattformen jeweils auf der eigenen Seite.',
        },
        faq: {
          id: 'faq',
          title: 'Häufige Fragen',
          faqs: [
            {
              q: 'Führt ChatWise Modelle auf meinem Computer aus?',
              a: 'Laut Hersteller nein: ChatWise ist ein Chat-Client. Die Doku beschreibt die Anbindung eines Ollama-Anbieters und eines eigenen Anbieters mit LM-Studio-Voreinstellung, wobei das Modell in jenem anderen Programm läuft. PromptQuorum hat beides nicht getestet.',
            },
            {
              q: 'Wie nutze ich Ollama mit ChatWise?',
              a: 'Die Ollama-Seite der Doku sagt, man installiere zuerst Ollama und lade dann die gewünschten Modelle, zum Beispiel deepseek-r1. Weitere Verbindungsschritte nennt die Seite nicht; schauen Sie in die Doku und auf die Seite „Custom Provider“.',
            },
            {
              q: 'Wo wird mein Chatverlauf gespeichert?',
              a: 'Laut Sicherungs-Doku des Herstellers liegen die Daten lokal: auf dem Mac unter Library/Application Support/app.chatwise, unter Windows unter %APPDATA%\\app.chatwise, in einer Datenbankdatei und einem Dateiordner. PromptQuorum hat das nicht überprüft.',
            },
            {
              q: 'Sendet ChatWise etwas an eigene Server?',
              a: 'Laut Datenschutzerklärung des Herstellers werden anonyme Nutzungsstatistiken gesendet, sofern Sie in den App-Einstellungen nicht widersprechen, und laut DPA werden Konto-, Zahlungs- und Lizenzdaten auf seinen Servern verarbeitet. Chat-Anfragen gehen an den gewählten Anbieter.',
            },
            {
              q: 'Was kostet ChatWise?',
              a: 'PromptQuorum konnte die Preisseite des Herstellers am 24. Dezember 2026 nicht lesen, weil sie einen Serverfehler lieferte; daher wird hier kein Preis genannt. Prüfen Sie chatwise.app/pricing.',
            },
            {
              q: 'Ist ChatWise quelloffen?',
              a: 'Nicht, soweit PromptQuorum feststellen konnte. Das GitHub-Repository des Herstellers, chatwise-releases, enthält Releases und eine README; Quellcode fand PromptQuorum dort nicht.',
            },
            {
              q: 'Wird ChatWise noch aktualisiert?',
              a: 'Das jüngste datierte Release, das PromptQuorum fand, ist die GitHub-Version 0.10.8 vom 19. März 2026. Die Startseite bietet den Download 26.4.0 ohne Datum an. Das Projekt könnte nicht mehr gepflegt werden; prüfen Sie das, bevor Sie sich darauf verlassen.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Fazit',
          content: [
            'ChatWise eignet sich für Menschen, die eine Desktop-Chat-App für mehrere KI-Anbieter mit eigenen Schlüsseln oder Abonnements suchen und eventuell Ollama oder LM Studio über die dokumentierten Anbieter anbinden.',
            'Die Vorbehalte: Die App enthält kein Modell, die Preisseite war nicht lesbar, die Verbindungsschritte für lokale Modelle sind in der Doku knapp, das jüngste datierte Release stammt vom 19. März 2026, PromptQuorum fand keinen öffentlichen Quellcode, und PromptQuorum hat keine Aussage des Herstellers getestet.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Startseite von ChatWise](https://chatwise.app) — Funktionen, Aussage zur Speicherung, Download 26.4.0.',
            '[Doku-Seite zu Ollama](https://docs.chatwise.app/ollama) — der Ollama-Anbieter.',
            '[Doku-Seite „Custom Provider“](https://docs.chatwise.app/custom-provider) — Presets inklusive LM Studio, Endpunkte und Modelle.',
            '[Migration zu v26](https://docs.chatwise.app/migrate-to-v26) — Versionsformat und Electron-Neuschreibung.',
            '[Sicherung und Export](https://docs.chatwise.app/backup-and-export) und [Proxy](https://docs.chatwise.app/proxy) — Datenordner und Weiterleitungsdienst.',
            '[Datenschutzerklärung](https://chatwise.app/privacy) und [DPA](https://chatwise.app/legal/dpa) — gespeicherte Daten, Nutzungsstatistiken, Betreiber.',
            '[GitHub-Releases](https://github.com/egoist/chatwise-releases/releases) — Version 0.10.8 vom 19. März 2026 und die README.',
            '[Preisseite](https://chatwise.app/pricing) — lieferte bei der Prüfung einen Serverfehler.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Artikel',
          items: [
            '[Ollama-Rezension](/de/power-local-llm/ollama-review) — die Laufzeitumgebung, mit der die Doku des Herstellers verbindet.',
            '[Witsy-Rezension](/de/power-local-llm/witsy-review) — ein quelloffener Desktop-Client für Ollama und Cloud-Anbieter.',
            '[Msty-Rezension](/de/power-local-llm/msty-review) — eine Desktop-Chat-App mit eigener Engine.',
            '[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — die App hinter dem Preset auf der Seite „Custom Provider“.',
            '[Verzeichnis lokaler KI-Apps](/de/power-local-llm/local-llm-software-directory) — weitere Werkzeuge für lokale KI.',
          ],
        },
      },
    },
  es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-es.webp',
      title: 'Reseña de ChatWise: app de chat de escritorio para tus claves API y un proveedor Ollama',
      seoTitle: 'Reseña de ChatWise: Ollama y proveedores propios',
      intro: 'ChatWise es una app de chat de escritorio para Mac y Windows. Según su fabricante, aportas tus propias claves API o suscripciones existentes y todos los datos de chat se guardan en tu dispositivo, salvo las solicitudes enviadas a tu proveedor de modelos; su documentación también describe un proveedor Ollama y un proveedor personalizado con un preajuste de LM Studio. Esta reseña se basa en las páginas del propio fabricante; PromptQuorum no ha instalado ni probado el producto.',
      metaDescription: 'Reseña de ChatWise: app de chat de escritorio. Según el fabricante, los datos quedan en tu dispositivo salvo solicitudes al proveedor; Ollama y LM Studio.',
      twitterDescription: 'Reseña de ChatWise: según su fabricante, los chats se guardan en tu dispositivo y las solicitudes van al proveedor elegido; la documentación describe Ollama y LM Studio. Dudas abiertas.',
      audience: 'Personas que quieren una app de chat de escritorio para varios proveedores de IA y desean saber antes de instalar qué partes de ChatWise, según su fabricante, se quedan en el dispositivo, cuáles envían solicitudes a un proveedor y cómo se conecta un modelo de su propio equipo.',
      readTime: '9 min de lectura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Reseña de ChatWise',
      targetKeywords: [
        'reseña chatwise',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise privacidad',
        'chatwise modelos locales',
        'chatwise proveedor personalizado',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise es una app de chat de escritorio para Mac y Windows de la que PromptQuorum no encontró código fuente público; según su fabricante, guarda tus datos en tu dispositivo y envía solo las solicitudes de chat al proveedor de modelos que elijas, y su documentación describe un proveedor Ollama y un proveedor personalizado compatible con OpenAI con un preajuste de LM Studio.** La última versión con fecha que PromptQuorum encontró es la 0.10.8 de GitHub, del 19 de marzo de 2026, por lo que el proyecto podría estar sin mantenimiento. PromptQuorum no lo ha instalado ni probado; todo lo que se dice aquí procede de las páginas del fabricante.',
      quickAnswerTop: {
        es: {
          question: '¿Puede ChatWise chatear con un modelo que se ejecuta en mi propio ordenador?',
          answer: 'Según la documentación del fabricante, sí: ChatWise tiene una página de proveedor Ollama, y su página Custom Provider cita LM Studio entre los preajustes para cualquier servicio compatible con OpenAI o Anthropic. ChatWise no ejecuta modelos por sí mismo; el modelo se ejecuta en el programa que conectes.',
          bullets: [
            'La página de Ollama del fabricante indica instalar primero Ollama y después descargar un modelo, por ejemplo deepseek-r1; no da más pasos de configuración.',
            'La página Custom Provider indica que introduces una clave API y un endpoint y puedes obtener la lista de modelos si el servicio ofrece un endpoint de modelos.',
            'El fabricante dice que, salvo las solicitudes de chat a tu proveedor, tus datos se quedan en tu dispositivo; un modelo en la nube que añadas sigue recibiendo lo que le envíes.',
            'Lo que haga un proveedor con tus mensajes lo debes comprobar tú; esto no es asesoramiento jurídico.',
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
          label: 'Conseguir ChatWise',
          anchor: 'get-it',
        },
        {
          label: 'De un vistazo',
          anchor: 'at-a-glance',
        },
        {
          label: 'Qué hace ChatWise',
          anchor: 'what-is-chatwise',
        },
        {
          label: 'Qué necesitas',
          anchor: 'requirements',
        },
        {
          label: 'Qué puede usar tu propio dispositivo',
          anchor: 'local-options',
        },
        {
          label: 'Adónde van tus datos',
          anchor: 'privacy',
        },
        {
          label: 'Planes y precios',
          anchor: 'pricing',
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
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'ChatWise es una app de chat de escritorio para Mac y Windows que, según su fabricante, guarda tus datos en el dispositivo y envía las solicitudes de chat al proveedor que elijas, con conexiones documentadas a Ollama y LM Studio.',
            },
            {
              type: 'plain-terms',
              text: 'ChatWise no incluye ningún modelo. Según el fabricante, añades tus propias claves API o suscripciones existentes, o la apuntas a un servidor local como Ollama o LM Studio, y tus chats quedan en una base de datos de tu ordenador.',
            },
          ],
          items: [
            'Híbrida, según el fabricante: es un cliente para los modelos que conectes; un modelo local funciona con el proveedor Ollama documentado o con un proveedor personalizado, y un modelo en la nube con tu clave. PromptQuorum no probó nada de esto.',
            'Mantenimiento: la última versión con fecha que PromptQuorum encontró es la 0.10.8 de GitHub, del 19 de marzo de 2026; la página de inicio ofrece la descarga 26.4.0 sin fecha. Consulta la advertencia de arriba.',
            'Licencia: no se encontró código fuente público; el repositorio de GitHub del fabricante, chatwise-releases, contiene versiones y un README, y PromptQuorum no encontró código fuente allí.',
            'Coste: el fabricante tiene una página de precios que devolvió un error de servidor cuando PromptQuorum la consultó, así que aquí no se indica ningún precio; comprueba la página antes de comprar.',
            'Datos: el fabricante dice que los chats se guardan en local; su política de privacidad indica que se envían estadísticas de uso anónimas salvo que las desactives, y su DPA enumera datos de cuenta, pago y licencia tratados en sus servidores.',
            'Base: las páginas y la documentación del propio fabricante, sin pruebas prácticas.',
          ],
          callouts: [
            {
              type: 'warning',
              text: 'Advertencia de mantenimiento: la última versión con fecha que PromptQuorum encontró es la 0.10.8 de GitHub, del 19 de marzo de 2026, hace más de 180 días, y el repositorio de GitHub del fabricante no muestra ninguna versión posterior. El proyecto podría estar sin mantenimiento. Consulta el sitio del fabricante antes de depender de él.',
            },
            {
              type: 'note',
              text: 'PromptQuorum no ha instalado, probado ni auditado ChatWise. Las afirmaciones sobre almacenamiento, privacidad y lo que se queda en tu dispositivo son del propio fabricante. Los chats pueden contener datos personales de otras personas, y el texto enviado a un proveedor en la nube llega a ese proveedor; lo que haga con él lo debes comprobar tú (no es asesoramiento jurídico).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Conseguir ChatWise',
          content: [
            '**ChatWise es una descarga de escritorio para Mac y Windows; PromptQuorum no encontró código fuente público.** Para las opciones locales también instalas Ollama o LM Studio, según la documentación del fabricante.',
          ],
          columns: [
            'Elemento',
            'Enlace',
          ],
          rows: [
            {
              Elemento: 'Sitio web',
              Enlace: '[chatwise.app](https://chatwise.app)',
            },
            {
              Elemento: 'Documentación',
              Enlace: '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              Elemento: 'Página del proveedor Ollama',
              Enlace: '[documentación](https://docs.chatwise.app/ollama)',
            },
            {
              Elemento: 'Página Custom Provider',
              Enlace: '[documentación](https://docs.chatwise.app/custom-provider)',
            },
            {
              Elemento: 'Versiones en GitHub',
              Enlace: '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              Elemento: 'Política de privacidad',
              Enlace: '[política de privacidad](https://chatwise.app/privacy)',
            },
            {
              Elemento: 'Acuerdo de tratamiento de datos',
              Enlace: '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              Elemento: 'Precios',
              Enlace: '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: 'Versión revisada: la página de inicio ofrece la descarga 26.4.0 sin fecha; la última versión con fecha que PromptQuorum encontró es la 0.10.8 de GitHub, del 19 de marzo de 2026. Según la documentación del fabricante, las versiones desde la 26.3.0 usan un número año.mes.compilación. PromptQuorum no descargó ni ejecutó el producto.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: 'De un vistazo',
          columns: [
            'Atributo',
            'ChatWise',
          ],
          rows: [
            {
              Atributo: 'Versión',
              ChatWise: '26.4.0 en la página de inicio (sin fecha); GitHub 0.10.8',
            },
            {
              Atributo: 'Última actualización',
              ChatWise: 'Versión de GitHub del 19 de marzo de 2026 (obsoleta)',
            },
            {
              Atributo: 'Licencia',
              ChatWise: 'Sin código público hallado (repositorio del fabricante)',
            },
            {
              Atributo: 'Plataformas',
              ChatWise: 'Mac y Windows (README y documentación del fabricante)',
            },
            {
              Atributo: 'Procesamiento',
              ChatWise: 'Híbrido, según el fabricante (ver Adónde van tus datos)',
            },
            {
              Atributo: 'Modelos locales',
              ChatWise: 'Proveedor Ollama y preajuste LM Studio (documentación)',
            },
            {
              Atributo: 'Precio',
              ChatWise: 'No indicado aquí; la página de precios no cargó',
            },
            {
              Atributo: 'Fabricante',
              ChatWise: 'Umida Inc., Delaware (según el DPA)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'Qué hace ChatWise',
          content: [
            '**Según su fabricante, ChatWise es una app de chat de escritorio que se conecta a cualquier LLM, con chat sobre audio, PDF, imágenes y archivos de texto, búsqueda web, artefactos y herramientas MCP.** Su página de inicio cita GPT-4, Claude y Gemini como ejemplos y dice que puedes usar tus propias claves API o tus suscripciones existentes de GitHub Copilot y Claude.',
            'La documentación del fabricante dice que la app de escritorio se reescribió en Electron desde la versión 26.3.0 y añade un modo agente, una herramienta de búsqueda y obtención web, y copia de seguridad y exportación. Según la página de migración, hace falta volver a iniciar sesión al actualizar desde la línea v0 anterior.',
            'Esta reseña cubre las funciones de chat y qué partes pueden usar un modelo de tu propio dispositivo. Las funciones de cuenta, sincronización y licencia quedan fuera de su alcance.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: 'Qué necesitas',
          content: [
            '**Las opciones locales necesitan un programa aparte, Ollama o LM Studio, que instalas y llenas de modelos, según la documentación del fabricante.** Las páginas leídas no indican requisitos de hardware para ChatWise en sí.',
          ],
          columns: [
            'Elemento',
            'Según el fabricante',
          ],
          rows: [
            {
              Elemento: 'Mac',
              'Según el fabricante': 'macOS; carpeta de datos en Library/Application Support',
            },
            {
              Elemento: 'Windows',
              'Según el fabricante': 'Windows; carpeta de datos en %APPDATA%',
            },
            {
              Elemento: 'Opción Ollama',
              'Según el fabricante': 'Ollama instalado, modelo descargado (documentación)',
            },
            {
              Elemento: 'Opción LM Studio',
              'Según el fabricante': 'Preajuste en la página Custom Provider',
            },
            {
              Elemento: 'Hardware para modelos',
              'Según el fabricante': 'No indicado en las páginas leídas',
            },
          ],
          note: 'La página de Ollama cita el modelo de ejemplo deepseek-r1 y ningún requisito de memoria o procesador, así que el tamaño del modelo y tu hardware deciden lo que es práctico; PromptQuorum no probó nada. El README cita macOS y Windows; las páginas leídas no indican versiones mínimas.',
        },
        localOptions: {
          id: 'local-options',
          title: 'Qué puede usar tu propio dispositivo',
          content: [
            '**Según el fabricante, dos vías documentadas implican tu propio equipo: el proveedor Ollama y el proveedor personalizado, que tiene un preajuste para LM Studio.** ChatWise no ejecuta ningún modelo por sí mismo; el modelo se ejecuta en el programa que conectes.',
          ],
          columns: [
            'Opción',
            'Qué dice el fabricante',
          ],
          rows: [
            {
              'Opción': 'Proveedor Ollama',
              'Qué dice el fabricante': 'Doc.: instalar Ollama, descargar un modelo como deepseek-r1',
            },
            {
              'Opción': 'Preajuste LM Studio',
              'Qué dice el fabricante': 'Custom Provider cita LM Studio entre los preajustes',
            },
            {
              'Opción': 'Proveedor personalizado',
              'Qué dice el fabricante': 'Cualquier servicio compatible con OpenAI/Anthropic, clave, endpoint',
            },
            {
              'Opción': 'Almacenamiento local',
              'Qué dice el fabricante': 'Inicio: datos en local, solicitudes al proveedor',
            },
          ],
          items: [
            '**Ollama.** La página de la documentación indica instalar primero Ollama y después los modelos; no describe cómo se hace la conexión, así que PromptQuorum no puede decir cómo funciona la configuración.',
            '**Proveedor personalizado.** Según el fabricante, abres Ajustes, luego Proveedores, pulsas el más, eliges un preajuste o una configuración propia, introduces clave y endpoint, y añades modelos a mano u obtienes la lista.',
            '**Sin internet.** El README del repositorio de GitHub del fabricante dice que funciona totalmente sin conexión salvo con los modelos que requieren una API externa; ese README es anterior a la línea de versiones actual y PromptQuorum no probó el uso sin conexión.',
          ],
          note: 'El fabricante no dice qué modelos locales funcionan bien en ChatWise, y PromptQuorum no ha probado ninguno. Si Ollama o LM Studio cuentan por sí mismos como IA local se trata en la [reseña de Ollama](/es/power-local-llm/ollama-review) y en la [reseña de LM Studio](/es/power-local-llm/lm-studio-review).',
        },
        privacy: {
          id: 'privacy',
          title: 'Adónde van tus datos',
          content: [
            '**Según la página de inicio del fabricante, todos tus datos se guardan en local y nunca salen de tu dispositivo, salvo para enviar solicitudes de chat a tu proveedor de LLM.** PromptQuorum no inspeccionó el tráfico de red ni el producto.',
          ],
          items: [
            'La política de privacidad del fabricante dice que las claves API y credenciales de los proveedores se guardan en una base de datos SQLite local y solo se envían al proveedor de IA cuando usas un modelo.',
            'La misma política dice que se envían estadísticas de uso anónimas, como el nombre del modelo, el tamaño de pantalla, el idioma del dispositivo y algunas acciones, salvo que las desactives en Ajustes, Avanzado, Privacidad.',
            'El DPA del fabricante dice que la app de escritorio guarda y trata los datos en tu dispositivo, mientras que los servicios del sitio web (datos de cuenta, pago y licencia) se tratan en sus servidores, con alojamiento en Estados Unidos.',
            'El DPA del fabricante nombra a Umida Inc., una sociedad de Delaware, como operadora de ChatWise.',
            'La documentación del fabricante dice que un servicio de reenvío opcional en ai-proxy.chatwise.app pasa solicitudes a algunos proveedores y que no recopila datos; PromptQuorum no pudo verificarlo.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Tu responsabilidad: los chats y los archivos subidos pueden contener datos personales de otras personas, y cualquier proveedor en la nube que añadas trata lo que le envías según sus propias condiciones. Un modelo local que conectes mantiene las solicitudes en tu equipo solo si ese programa lo hace, algo que el fabricante no documenta. Comprueba cada proveedor antes de enviar material confidencial. Esto no es asesoramiento jurídico.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Planes y precios',
          content: [
            '**El fabricante tiene una página de precios, pero devolvió un error de servidor cuando PromptQuorum la consultó el 24 de diciembre de 2026, por lo que esta reseña no indica ningún precio.** Consulta [chatwise.app/pricing](https://chatwise.app/pricing) para ver los planes actuales antes de comprar.',
          ],
          items: [
            'El DPA del fabricante menciona estado de suscripción, claves de licencia y procesamiento de pagos en su sitio web, lo que sugiere un producto de pago, pero PromptQuorum no pudo leer los planes.',
            'Según el fabricante, usas tus propias claves API, así que el uso de un modelo en la nube lo factura ese proveedor, no ChatWise.',
            'Si las opciones de Ollama y de proveedor personalizado exigen un plan de pago no consta en las páginas de documentación leídas y no está confirmado.',
          ],
          note: 'Aquí no se citan precio, prueba ni condiciones de reembolso porque no se pudieron leer en las páginas del propio fabricante.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quién es',
          items: [
            '**Personas que usan varios proveedores de IA** y quieren una sola app de escritorio para ellos, con sus propias claves API o suscripciones existentes, según el fabricante.',
            '**Personas que ya usan Ollama o LM Studio** y quieren probar una app de chat encima mediante los proveedores documentados.',
            '**Personas a las que les importa dónde se guardan los chats** y aceptan la afirmación del fabricante de que los datos de chat se quedan en el dispositivo, con las salvedades indicadas.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Lo que no pudimos verificar',
          items: [
            '**Comportamiento real.** PromptQuorum no instaló ni ejecutó el producto, así que la calidad del chat, la velocidad y la estabilidad con modelos en la nube o locales no están confirmadas.',
            '**Afirmaciones del fabricante.** Lo dicho sobre almacenamiento local, qué se envía y el servicio de reenvío es del propio fabricante; nada se probó ni se auditó.',
            '**Mantenimiento.** La última versión con fecha es del 19 de marzo de 2026; si existen versiones más nuevas aparte de la descarga 26.4.0 sin fecha no está confirmado.',
            '**Precio.** No se pudo leer la página de precios, así que se desconocen planes, prueba y reembolsos.',
            '**Configuración de Ollama y LM Studio.** Las páginas de documentación leídas no dan pasos de conexión, así que cómo funciona en la práctica no está confirmado.',
            '**Código.** PromptQuorum no encontró código fuente público, por lo que el código no se puede inspeccionar.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise frente a alternativas',
          columns: [
            'App',
            'Plataformas',
            'Precio / licencia',
            'Diferencia clave',
          ],
          rows: [
            {
              App: 'ChatWise',
              Plataformas: 'Mac, Windows',
              'Precio / licencia': 'Precios sin leer / sin código público',
              'Diferencia clave': 'Cliente para tus claves, Ollama y proveedores propios',
            },
            {
              App: '[Witsy](/es/power-local-llm/witsy-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Listado como gratis / AGPL 3.0',
              'Diferencia clave': 'Cliente de código abierto para Ollama, LM Studio y la nube',
            },
            {
              App: '[Msty](/es/power-local-llm/msty-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Listado como freemium / cerrado',
              'Diferencia clave': 'Chat de escritorio con motor propio y proveedores externos',
            },
            {
              App: '[Jan](/es/power-local-llm/jan-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Listado como gratis / Apache 2.0 (variante)',
              'Diferencia clave': 'App de chat de código abierto con motor integrado',
            },
            {
              App: '[LM Studio](/es/power-local-llm/lm-studio-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Precio / licencia': 'Listado como gratis / propietario',
              'Diferencia clave': 'Explorador de modelos, chat y servidor local en una app',
            },
          ],
          note: 'Estas apps se solapan, pero difieren en motor, licencia y plataformas, así que son vecinas y no sustitutas directas. Comprueba el precio, la licencia y las plataformas actuales de cada una en su propia página.',
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Ejecuta ChatWise modelos en mi ordenador?',
              a: 'Según el fabricante, no: ChatWise es un cliente de chat. Su documentación describe cómo conectar un proveedor Ollama y un proveedor personalizado con un preajuste de LM Studio, donde el modelo se ejecuta en ese otro programa. PromptQuorum no ha probado ninguno.',
            },
            {
              q: '¿Cómo uso Ollama con ChatWise?',
              a: 'La página de Ollama de la documentación indica instalar primero Ollama y descargar después los modelos que quieras, por ejemplo deepseek-r1. La página no da más pasos de conexión, así que consulta la documentación y la página Custom Provider.',
            },
            {
              q: '¿Dónde se guarda mi historial de chat?',
              a: 'Según la documentación de copia de seguridad del fabricante, los datos se guardan en local: en Mac en Library/Application Support/app.chatwise y en Windows en %APPDATA%\\app.chatwise, en un archivo de base de datos y una carpeta de archivos. PromptQuorum no lo verificó.',
            },
            {
              q: '¿Envía ChatWise algo a sus propios servidores?',
              a: 'Según la política de privacidad del fabricante, se envían estadísticas de uso anónimas salvo que las desactives en los ajustes de la app, y según su DPA los datos de cuenta, pago y licencia se tratan en sus servidores. Las solicitudes de chat van al proveedor que elijas.',
            },
            {
              q: '¿Cuánto cuesta ChatWise?',
              a: 'PromptQuorum no pudo leer la página de precios del fabricante el 24 de diciembre de 2026 porque devolvió un error de servidor, así que aquí no se da ningún precio. Consulta chatwise.app/pricing.',
            },
            {
              q: '¿Es ChatWise de código abierto?',
              a: 'No, hasta donde PromptQuorum pudo comprobar. El repositorio de GitHub del fabricante, chatwise-releases, contiene versiones y un README; PromptQuorum no encontró código fuente allí.',
            },
            {
              q: '¿Se sigue actualizando ChatWise?',
              a: 'La última versión con fecha que PromptQuorum encontró es la 0.10.8 de GitHub, del 19 de marzo de 2026. La página de inicio ofrece la descarga 26.4.0 sin fecha. El proyecto podría estar sin mantenimiento; compruébalo antes de depender de él.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredicto',
          content: [
            'ChatWise encaja con quienes quieren una app de chat de escritorio para varios proveedores de IA, con sus propias claves o suscripciones, y que quizá conecten Ollama o LM Studio mediante los proveedores documentados.',
            'Las reservas: no incluye ningún modelo, la página de precios no se pudo leer, los pasos para conectar modelos locales son escasos en la documentación, la última versión con fecha es del 19 de marzo de 2026, PromptQuorum no encontró código fuente público y no probó ninguna afirmación del fabricante.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Página de inicio de ChatWise](https://chatwise.app) — funciones, afirmación sobre almacenamiento, descarga 26.4.0.',
            '[Página de documentación de Ollama](https://docs.chatwise.app/ollama) — el proveedor Ollama.',
            '[Página de documentación Custom Provider](https://docs.chatwise.app/custom-provider) — preajustes con LM Studio, endpoints y modelos.',
            '[Migrar a v26](https://docs.chatwise.app/migrate-to-v26) — formato de versión y reescritura en Electron.',
            '[Copia de seguridad y exportación](https://docs.chatwise.app/backup-and-export) y [Proxy](https://docs.chatwise.app/proxy) — carpetas de datos y servicio de reenvío.',
            '[Política de privacidad](https://chatwise.app/privacy) y [DPA](https://chatwise.app/legal/dpa) — datos almacenados, estadísticas de uso, operador.',
            '[Versiones en GitHub](https://github.com/egoist/chatwise-releases/releases) — versión 0.10.8 del 19 de marzo de 2026 y el README.',
            '[Página de precios](https://chatwise.app/pricing) — devolvió un error de servidor al consultarla.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno al que se conecta la documentación del fabricante.',
            '[Reseña de Witsy](/es/power-local-llm/witsy-review) — un cliente de escritorio de código abierto para Ollama y proveedores en la nube.',
            '[Reseña de Msty](/es/power-local-llm/msty-review) — una app de chat de escritorio con motor propio.',
            '[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — la app detrás del preajuste de la página Custom Provider.',
            '[Directorio de apps de IA local](/es/power-local-llm/local-llm-software-directory) — más herramientas de IA local.',
          ],
        },
      },
    },
  fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-fr.webp',
      title: 'Test de ChatWise : application de chat de bureau pour vos clés API et un fournisseur Ollama',
      seoTitle: 'Test de ChatWise : Ollama et fournisseurs personnalisés',
      intro: 'ChatWise est une application de chat de bureau pour Mac et Windows. Selon son éditeur, vous apportez vos propres clés API ou abonnements existants, et toutes les données de chat sont stockées sur votre appareil, hors les requêtes envoyées à votre fournisseur de modèles ; sa documentation décrit aussi un fournisseur Ollama et un fournisseur personnalisé avec un préréglage LM Studio. Ce test s’appuie sur les pages de l’éditeur ; PromptQuorum n’a ni installé ni testé le produit.',
      metaDescription: 'Test de ChatWise : appli de chat de bureau. Selon l’éditeur, les données restent sur l’appareil, hors requêtes au fournisseur ; Ollama, LM Studio.',
      twitterDescription: 'Test de ChatWise : selon son éditeur, les chats sont stockés sur votre appareil et les requêtes vont au fournisseur choisi ; la doc décrit Ollama et LM Studio. Questions ouvertes.',
      audience: 'Personnes qui veulent une application de chat de bureau pour plusieurs fournisseurs d’IA et souhaitent savoir avant l’installation quelles parties de ChatWise, selon son éditeur, restent sur l’appareil, lesquelles envoient des requêtes à un fournisseur, et comment connecter un modèle de leur propre machine.',
      readTime: '9 min de lecture',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Test de ChatWise',
      targetKeywords: [
        'test chatwise',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise confidentialité',
        'chatwise modèles locaux',
        'chatwise fournisseur personnalisé',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise est une application de chat de bureau pour Mac et Windows dont PromptQuorum n’a pas trouvé de code source public ; selon son éditeur, elle stocke vos données sur votre appareil et n’envoie que les requêtes de chat au fournisseur de modèles que vous choisissez, et sa documentation décrit un fournisseur Ollama et un fournisseur personnalisé compatible OpenAI avec un préréglage LM Studio.** La dernière version datée trouvée par PromptQuorum est la 0.10.8 sur GitHub, du 19 mars 2026 ; le projet n’est donc peut-être plus maintenu. PromptQuorum ne l’a ni installée ni testée ; chaque affirmation provient des pages de l’éditeur.',
      quickAnswerTop: {
        fr: {
          question: 'ChatWise peut-il discuter avec un modèle qui tourne sur mon propre ordinateur ?',
          answer: 'Selon la documentation de l’éditeur, oui : ChatWise a une page de fournisseur Ollama, et sa page Custom Provider cite LM Studio parmi les préréglages pour tout service compatible OpenAI ou Anthropic. ChatWise n’exécute pas de modèle lui-même ; le modèle tourne dans le programme que vous connectez.',
          bullets: [
            'La page Ollama de l’éditeur indique d’installer d’abord Ollama puis de télécharger un modèle, par exemple deepseek-r1 ; elle ne donne pas d’autres étapes de configuration.',
            'La page Custom Provider indique que vous saisissez une clé API et un point d’accès, et que vous pouvez récupérer la liste des modèles si le service propose un point d’accès aux modèles.',
            'L’éditeur affirme que, hors requêtes de chat vers votre fournisseur, vos données restent sur votre appareil ; un modèle cloud que vous ajoutez reçoit toujours ce que vous lui envoyez.',
            'Ce qu’un fournisseur fait de vos messages, c’est à vous de le vérifier ; ce n’est pas un avis juridique.',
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
          label: 'Obtenir ChatWise',
          anchor: 'get-it',
        },
        {
          label: 'En un coup d’œil',
          anchor: 'at-a-glance',
        },
        {
          label: 'Ce que fait ChatWise',
          anchor: 'what-is-chatwise',
        },
        {
          label: 'Ce dont vous avez besoin',
          anchor: 'requirements',
        },
        {
          label: 'Ce qui peut utiliser votre appareil',
          anchor: 'local-options',
        },
        {
          label: 'Où vont vos données',
          anchor: 'privacy',
        },
        {
          label: 'Offres et prix',
          anchor: 'pricing',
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
          label: 'Alternatives',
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
          label: 'Lectures associées',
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
              text: 'ChatWise est une application de chat de bureau pour Mac et Windows qui, selon son éditeur, stocke vos données sur l’appareil et envoie les requêtes de chat au fournisseur choisi, avec des connexions documentées à Ollama et LM Studio.',
            },
            {
              type: 'plain-terms',
              text: 'ChatWise n’inclut aucun modèle. Selon l’éditeur, vous ajoutez vos propres clés API ou abonnements existants, ou vous la dirigez vers un serveur local comme Ollama ou LM Studio, et vos chats restent dans une base de données sur votre ordinateur.',
            },
          ],
          items: [
            'Hybride selon l’éditeur : un client pour les modèles que vous connectez ; un modèle local passe par le fournisseur Ollama documenté ou un fournisseur personnalisé, un modèle cloud par votre clé. PromptQuorum n’a rien testé de cela.',
            'Maintenance : la dernière version datée trouvée par PromptQuorum est la 0.10.8 sur GitHub, du 19 mars 2026 ; la page d’accueil propose le téléchargement 26.4.0 sans date. Voir l’avertissement ci-dessus.',
            'Licence : aucun code source public trouvé ; le dépôt GitHub de l’éditeur, chatwise-releases, contient des versions et un README, et PromptQuorum n’y a pas trouvé de code source.',
            'Coût : l’éditeur a une page de tarifs, qui a renvoyé une erreur serveur lors de la vérification par PromptQuorum ; aucun prix n’est donc indiqué ici. Consultez la page avant d’acheter.',
            'Données : selon l’éditeur, les chats sont stockés localement ; sa politique de confidentialité indique que des statistiques d’usage anonymes sont envoyées sauf opposition, et son DPA liste des données de compte, de paiement et de licence traitées sur ses serveurs.',
            'Base : les pages et la documentation de l’éditeur, sans test pratique.',
          ],
          callouts: [
            {
              type: 'warning',
              text: 'Avertissement de maintenance : la dernière version datée trouvée par PromptQuorum est la 0.10.8 sur GitHub, du 19 mars 2026, il y a plus de 180 jours, et le dépôt GitHub de l’éditeur n’affiche aucune version plus récente. Le projet n’est peut-être plus maintenu. Vérifiez le site de l’éditeur avant de vous y fier.',
            },
            {
              type: 'note',
              text: 'PromptQuorum n’a ni installé, ni testé, ni audité ChatWise. Les affirmations sur le stockage, la confidentialité et ce qui reste sur votre appareil sont celles de l’éditeur. Les chats peuvent contenir des données personnelles d’autres personnes, et le texte envoyé à un fournisseur cloud parvient à ce fournisseur ; ce qu’il en fait, c’est à vous de le vérifier (pas un avis juridique).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Obtenir ChatWise',
          content: [
            '**ChatWise est un téléchargement de bureau pour Mac et Windows ; PromptQuorum n’a pas trouvé de code source public.** Pour les options locales, vous installez aussi Ollama ou LM Studio, selon la documentation de l’éditeur.',
          ],
          columns: [
            'Élément',
            'Lien',
          ],
          rows: [
            {
              'Élément': 'Site web',
              Lien: '[chatwise.app](https://chatwise.app)',
            },
            {
              'Élément': 'Documentation',
              Lien: '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              'Élément': 'Page du fournisseur Ollama',
              Lien: '[documentation](https://docs.chatwise.app/ollama)',
            },
            {
              'Élément': 'Page Custom Provider',
              Lien: '[documentation](https://docs.chatwise.app/custom-provider)',
            },
            {
              'Élément': 'Versions GitHub',
              Lien: '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              'Élément': 'Politique de confidentialité',
              Lien: '[politique de confidentialité](https://chatwise.app/privacy)',
            },
            {
              'Élément': 'Accord de traitement des données',
              Lien: '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              'Élément': 'Tarifs',
              Lien: '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: 'Version examinée : la page d’accueil propose le téléchargement 26.4.0 sans date ; la dernière version datée trouvée par PromptQuorum est la 0.10.8 sur GitHub, du 19 mars 2026. Selon la documentation de l’éditeur, les versions à partir de la 26.3.0 utilisent un numéro année.mois.build. PromptQuorum n’a ni téléchargé ni exécuté le produit.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: 'En un coup d’œil',
          columns: [
            'Attribut',
            'ChatWise',
          ],
          rows: [
            {
              Attribut: 'Version',
              ChatWise: '26.4.0 sur l’accueil (sans date) ; GitHub 0.10.8',
            },
            {
              Attribut: 'Dernière mise à jour',
              ChatWise: 'Version GitHub du 19 mars 2026 (obsolète)',
            },
            {
              Attribut: 'Licence',
              ChatWise: 'Aucun code public trouvé (dépôt de l’éditeur)',
            },
            {
              Attribut: 'Plateformes',
              ChatWise: 'Mac et Windows (README et doc de l’éditeur)',
            },
            {
              Attribut: 'Traitement',
              ChatWise: 'Hybride selon l’éditeur (voir Où vont vos données)',
            },
            {
              Attribut: 'Modèles locaux',
              ChatWise: 'Fournisseur Ollama et préréglage LM Studio (doc)',
            },
            {
              Attribut: 'Prix',
              ChatWise: 'Non indiqué ici ; la page de tarifs ne s’est pas chargée',
            },
            {
              Attribut: 'Éditeur',
              ChatWise: 'Umida Inc., Delaware (selon le DPA)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'Ce que fait ChatWise',
          content: [
            '**Selon son éditeur, ChatWise est une application de chat de bureau qui se connecte à n’importe quel LLM, avec chat sur audio, PDF, images et fichiers texte, recherche web, artefacts et outils MCP.** Sa page d’accueil cite GPT-4, Claude et Gemini en exemples et dit que vous pouvez utiliser vos propres clés API ou vos abonnements GitHub Copilot et Claude existants.',
            'La documentation de l’éditeur indique que l’application de bureau a été réécrite en Electron à partir de la version 26.3.0 et ajoute un mode agent, un outil de recherche et de récupération web, ainsi que la sauvegarde et l’export. Selon la page de migration, une nouvelle connexion est nécessaire après la mise à niveau depuis l’ancienne ligne v0.',
            'Ce test couvre les fonctions de chat et les parties qui peuvent utiliser un modèle sur votre propre appareil. Les fonctions de compte, de synchronisation et de licence sortent de son périmètre.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: 'Ce dont vous avez besoin',
          content: [
            '**Les options locales nécessitent un programme distinct, Ollama ou LM Studio, que vous installez et remplissez de modèles, selon la documentation de l’éditeur.** Les pages lues ne donnent aucune exigence matérielle pour ChatWise lui-même.',
          ],
          columns: [
            'Élément',
            'Selon l’éditeur',
          ],
          rows: [
            {
              'Élément': 'Mac',
              'Selon l’éditeur': 'macOS ; dossier de données sous Library/Application Support',
            },
            {
              'Élément': 'Windows',
              'Selon l’éditeur': 'Windows ; dossier de données sous %APPDATA%',
            },
            {
              'Élément': 'Option Ollama',
              'Selon l’éditeur': 'Ollama installé, modèle téléchargé (page de doc)',
            },
            {
              'Élément': 'Option LM Studio',
              'Selon l’éditeur': 'Préréglage sur la page Custom Provider',
            },
            {
              'Élément': 'Matériel pour modèles',
              'Selon l’éditeur': 'Non indiqué dans les pages lues',
            },
          ],
          note: 'La page Ollama cite le modèle d’exemple deepseek-r1 et aucune exigence de mémoire ou de processeur ; la taille du modèle et votre matériel décident donc de ce qui est praticable. PromptQuorum n’a rien testé. Le README cite macOS et Windows ; les pages lues n’indiquent pas de versions minimales.',
        },
        localOptions: {
          id: 'local-options',
          title: 'Ce qui peut utiliser votre appareil',
          content: [
            '**Selon l’éditeur, deux voies documentées impliquent votre propre machine : le fournisseur Ollama et le fournisseur personnalisé, qui a un préréglage pour LM Studio.** ChatWise n’exécute pas de modèle lui-même ; le modèle tourne dans le programme que vous connectez.',
          ],
          columns: [
            'Option',
            'Ce que dit l’éditeur',
          ],
          rows: [
            {
              Option: 'Fournisseur Ollama',
              'Ce que dit l’éditeur': 'Doc : installer Ollama, télécharger un modèle comme deepseek-r1',
            },
            {
              Option: 'Préréglage LM Studio',
              'Ce que dit l’éditeur': 'Custom Provider cite LM Studio parmi les préréglages',
            },
            {
              Option: 'Fournisseur perso',
              'Ce que dit l’éditeur': 'Tout service compatible OpenAI/Anthropic, clé, point d’accès',
            },
            {
              Option: 'Stockage local',
              'Ce que dit l’éditeur': 'Accueil : données en local, requêtes vers le fournisseur',
            },
          ],
          items: [
            '**Ollama.** La page de documentation indique d’installer d’abord Ollama puis les modèles ; elle ne décrit pas comment la connexion se fait, PromptQuorum ne peut donc pas dire comment se déroule la configuration.',
            '**Fournisseur personnalisé.** Selon l’éditeur, vous ouvrez Réglages, puis Fournisseurs, cliquez sur le plus, choisissez un préréglage ou une configuration personnalisée, saisissez la clé et le point d’accès, puis ajoutez les modèles à la main ou les récupérez.',
            '**Sans internet.** Le README du dépôt GitHub de l’éditeur dit qu’il fonctionne entièrement hors ligne, sauf pour les modèles qui exigent une API externe ; ce README est plus ancien que la ligne de versions actuelle, et PromptQuorum n’a pas testé l’usage hors ligne.',
          ],
          note: 'L’éditeur ne dit pas quels modèles locaux fonctionnent bien dans ChatWise, et PromptQuorum n’en a testé aucun. La question de savoir si Ollama ou LM Studio sont eux-mêmes de l’IA locale est traitée dans le [test d’Ollama](/fr/power-local-llm/ollama-review) et le [test de LM Studio](/fr/power-local-llm/lm-studio-review).',
        },
        privacy: {
          id: 'privacy',
          title: 'Où vont vos données',
          content: [
            '**Selon la page d’accueil de l’éditeur, toutes vos données sont stockées localement et ne quittent jamais votre appareil, sauf pour envoyer des requêtes de chat à votre fournisseur de LLM.** PromptQuorum n’a inspecté ni le trafic réseau ni le produit.',
          ],
          items: [
            'La politique de confidentialité de l’éditeur dit que les clés API et identifiants des fournisseurs sont conservés dans une base SQLite locale et envoyés uniquement au fournisseur d’IA quand vous utilisez un modèle.',
            'La même politique dit que des statistiques d’usage anonymes, comme le nom du modèle, la taille d’écran, la langue de l’appareil et certaines actions, sont envoyées sauf si vous vous y opposez dans Réglages, Avancé, Confidentialité.',
            'Le DPA de l’éditeur dit que l’application de bureau stocke et traite les données sur votre appareil, tandis que les services du site web (données de compte, de paiement et de licence) sont traités sur ses serveurs, hébergés aux États-Unis.',
            'Le DPA de l’éditeur désigne Umida Inc., société du Delaware, comme exploitant de ChatWise.',
            'La documentation de l’éditeur dit qu’un service de relais optionnel sur ai-proxy.chatwise.app transmet les requêtes à certains fournisseurs et ne collecte aucune donnée ; PromptQuorum n’a pas pu le vérifier.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Votre responsabilité : les chats et les fichiers importés peuvent contenir des données personnelles d’autres personnes, et tout fournisseur cloud que vous ajoutez traite ce que vous lui envoyez selon ses propres conditions. Un modèle local que vous connectez ne garde les requêtes sur votre machine que si ce programme le fait, ce que l’éditeur ne documente pas. Vérifiez chaque fournisseur avant d’envoyer des documents confidentiels. Ce n’est pas un avis juridique.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Offres et prix',
          content: [
            '**L’éditeur a une page de tarifs, mais elle a renvoyé une erreur serveur lors de la vérification de PromptQuorum le 24 décembre 2026 ; ce test n’indique donc aucun prix.** Consultez [chatwise.app/pricing](https://chatwise.app/pricing) pour les offres actuelles avant d’acheter.',
          ],
          items: [
            'Le DPA de l’éditeur mentionne l’état d’abonnement, les clés de licence et le traitement des paiements sur son site, ce qui laisse penser à un produit payant, mais PromptQuorum n’a pas pu lire les offres.',
            'Selon l’éditeur, vous utilisez vos propres clés API ; l’usage d’un modèle cloud est donc facturé par ce fournisseur, pas par ChatWise.',
            'Savoir si les options Ollama et fournisseur personnalisé exigent une offre payante n’est pas précisé dans les pages de documentation lues et reste non confirmé.',
          ],
          note: 'Aucun prix, essai ni condition de remboursement n’est cité ici, faute de pouvoir les lire sur les pages de l’éditeur.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Pour qui',
          items: [
            '**Les personnes qui utilisent plusieurs fournisseurs d’IA** et veulent une seule application de bureau pour eux, avec leurs propres clés API ou abonnements existants, selon l’éditeur.',
            '**Les personnes qui font déjà tourner Ollama ou LM Studio** et veulent essayer une application de chat par-dessus via les fournisseurs documentés.',
            '**Les personnes soucieuses du lieu de stockage de leurs chats** et qui acceptent l’affirmation de l’éditeur selon laquelle les données de chat restent sur l’appareil, avec les réserves ci-dessus.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'Ce que nous n’avons pas pu vérifier',
          items: [
            '**Comportement réel.** PromptQuorum n’a ni installé ni exécuté le produit ; la qualité du chat, la vitesse et la stabilité avec des modèles cloud ou locaux ne sont donc pas confirmées.',
            '**Affirmations de l’éditeur.** Ce qui est dit sur le stockage local, ce qui est envoyé et le service de relais vient de l’éditeur ; rien n’a été testé ni audité.',
            '**Maintenance.** La dernière version datée remonte au 19 mars 2026 ; l’existence de versions plus récentes au-delà du téléchargement 26.4.0 sans date n’est pas confirmée.',
            '**Prix.** La page de tarifs n’a pas pu être lue ; offres, essai et remboursements sont inconnus.',
            '**Configuration d’Ollama et de LM Studio.** Les pages de documentation lues ne donnent pas d’étapes de connexion ; le fonctionnement réel n’est pas confirmé.',
            '**Code.** PromptQuorum n’a pas trouvé de code source public ; le code ne peut donc pas être inspecté.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise face aux alternatives',
          columns: [
            'App',
            'Plateformes',
            'Prix / licence',
            'Différence clé',
          ],
          rows: [
            {
              App: 'ChatWise',
              Plateformes: 'Mac, Windows',
              'Prix / licence': 'Tarifs non lus / pas de code public',
              'Différence clé': 'Client pour vos clés, Ollama et fournisseurs perso',
            },
            {
              App: '[Witsy](/fr/power-local-llm/witsy-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Listé gratuit / AGPL 3.0',
              'Différence clé': 'Client open source pour Ollama, LM Studio et le cloud',
            },
            {
              App: '[Msty](/fr/power-local-llm/msty-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Listé freemium / fermé',
              'Différence clé': 'Chat de bureau avec moteur propre et fournisseurs externes',
            },
            {
              App: '[Jan](/fr/power-local-llm/jan-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Listé gratuit / Apache 2.0 (variante)',
              'Différence clé': 'Appli de chat open source avec moteur intégré',
            },
            {
              App: '[LM Studio](/fr/power-local-llm/lm-studio-review)',
              Plateformes: 'Mac, Windows, Linux',
              'Prix / licence': 'Listé gratuit / propriétaire',
              'Différence clé': 'Navigateur de modèles, chat et serveur local en un',
            },
          ],
          note: 'Ces applications se recoupent mais diffèrent par le moteur, la licence et les plateformes ; ce sont des voisines plutôt que des remplaçantes directes. Vérifiez le prix, la licence et les plateformes actuels de chacune sur sa propre page.',
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            {
              q: 'ChatWise exécute-t-il des modèles sur mon ordinateur ?',
              a: 'Selon l’éditeur, non : ChatWise est un client de chat. Sa documentation décrit la connexion d’un fournisseur Ollama et d’un fournisseur personnalisé avec un préréglage LM Studio, où le modèle tourne dans cet autre programme. PromptQuorum n’a testé ni l’un ni l’autre.',
            },
            {
              q: 'Comment utiliser Ollama avec ChatWise ?',
              a: 'La page Ollama de la documentation indique d’installer d’abord Ollama puis de télécharger les modèles souhaités, par exemple deepseek-r1. La page ne donne pas d’autres étapes de connexion ; consultez la documentation et la page Custom Provider.',
            },
            {
              q: 'Où mon historique de chat est-il stocké ?',
              a: 'Selon la documentation de sauvegarde de l’éditeur, les données sont stockées localement : sur Mac sous Library/Application Support/app.chatwise, sous Windows dans %APPDATA%\\app.chatwise, dans un fichier de base de données et un dossier de fichiers. PromptQuorum ne l’a pas vérifié.',
            },
            {
              q: 'ChatWise envoie-t-il quelque chose à ses propres serveurs ?',
              a: 'Selon la politique de confidentialité de l’éditeur, des statistiques d’usage anonymes sont envoyées sauf opposition dans les réglages de l’application, et selon son DPA, les données de compte, de paiement et de licence sont traitées sur ses serveurs. Les requêtes de chat vont au fournisseur que vous choisissez.',
            },
            {
              q: 'Combien coûte ChatWise ?',
              a: 'PromptQuorum n’a pas pu lire la page de tarifs de l’éditeur le 24 décembre 2026, car elle a renvoyé une erreur serveur ; aucun prix n’est donné ici. Consultez chatwise.app/pricing.',
            },
            {
              q: 'ChatWise est-il open source ?',
              a: 'Pas à la connaissance de PromptQuorum. Le dépôt GitHub de l’éditeur, chatwise-releases, contient des versions et un README ; PromptQuorum n’y a pas trouvé de code source.',
            },
            {
              q: 'ChatWise est-il encore mis à jour ?',
              a: 'La dernière version datée trouvée par PromptQuorum est la 0.10.8 sur GitHub, du 19 mars 2026. La page d’accueil propose le téléchargement 26.4.0 sans date. Le projet n’est peut-être plus maintenu ; vérifiez avant de vous y fier.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Verdict',
          content: [
            'ChatWise convient à ceux qui veulent une application de chat de bureau pour plusieurs fournisseurs d’IA, avec leurs propres clés ou abonnements, et qui connecteront peut-être Ollama ou LM Studio via les fournisseurs documentés.',
            'Les réserves : elle n’inclut aucun modèle, la page de tarifs n’a pas pu être lue, les étapes de connexion des modèles locaux sont maigres dans la documentation, la dernière version datée remonte au 19 mars 2026, PromptQuorum n’a pas trouvé de code source public, et PromptQuorum n’a testé aucune affirmation de l’éditeur.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[Page d’accueil de ChatWise](https://chatwise.app) — fonctions, affirmation sur le stockage, téléchargement 26.4.0.',
            '[Page de documentation Ollama](https://docs.chatwise.app/ollama) — le fournisseur Ollama.',
            '[Page de documentation Custom Provider](https://docs.chatwise.app/custom-provider) — préréglages dont LM Studio, points d’accès et modèles.',
            '[Migrer vers v26](https://docs.chatwise.app/migrate-to-v26) — format de version et réécriture en Electron.',
            '[Sauvegarde et export](https://docs.chatwise.app/backup-and-export) et [Proxy](https://docs.chatwise.app/proxy) — dossiers de données et service de relais.',
            '[Politique de confidentialité](https://chatwise.app/privacy) et [DPA](https://chatwise.app/legal/dpa) — données stockées, statistiques d’usage, exploitant.',
            '[Versions GitHub](https://github.com/egoist/chatwise-releases/releases) — version 0.10.8 du 19 mars 2026 et le README.',
            '[Page de tarifs](https://chatwise.app/pricing) — a renvoyé une erreur serveur lors de la vérification.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures associées',
          items: [
            '[Test d’Ollama](/fr/power-local-llm/ollama-review) — l’environnement d’exécution auquel la documentation de l’éditeur se connecte.',
            '[Test de Witsy](/fr/power-local-llm/witsy-review) — un client de bureau open source pour Ollama et les fournisseurs cloud.',
            '[Test de Msty](/fr/power-local-llm/msty-review) — une application de chat de bureau avec son propre moteur.',
            '[Test de LM Studio](/fr/power-local-llm/lm-studio-review) — l’application derrière le préréglage de la page Custom Provider.',
            '[Répertoire d’applications d’IA locale](/fr/power-local-llm/local-llm-software-directory) — d’autres outils d’IA locale.',
          ],
        },
      },
    },
  ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-ja.webp',
      title: 'ChatWiseレビュー：自分のAPIキーとOllamaプロバイダーに対応するデスクトップチャットアプリ',
      seoTitle: 'ChatWiseレビュー：OllamaとカスタムAPI対応',
      intro: 'ChatWiseはMacとWindows向けのデスクトップチャットアプリです。提供元によると、自分のAPIキーや既存のサブスクリプションを使い、モデル提供元へのリクエストを除くチャットデータはすべて端末に保存されます。ドキュメントにはOllamaプロバイダーと、LM Studioのプリセットを備えたカスタムプロバイダーも記載されています。本レビューは提供元自身のページに基づいており、PromptQuorumは製品をインストールも検証もしていません。',
      metaDescription: 'ChatWiseレビュー：デスクトップチャットアプリ。提供元によるとデータは端末に保存され、送信はプロバイダーへのリクエストのみ。OllamaとLM Studioに対応。',
      twitterDescription: 'ChatWiseレビュー：提供元によるとチャットは端末に保存され、リクエストは選んだプロバイダーへ。ドキュメントにOllamaとLM Studioの記載あり。未確認事項も整理。',
      audience: '複数のAIプロバイダー向けにデスクトップチャットアプリを探していて、インストール前に、提供元の説明でChatWiseのどの部分が端末内にとどまり、どの部分がプロバイダーへリクエストを送り、自分のマシン上のモデルをどう接続できるのかを知りたい方。',
      readTime: '9分で読める',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'ChatWiseレビュー',
      targetKeywords: [
        'chatwise レビュー',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise プライバシー',
        'chatwise ローカルモデル',
        'chatwise カスタムプロバイダー',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWiseはMacとWindows向けのデスクトップチャットアプリで、PromptQuorumは公開ソースコードを見つけられておらず、提供元によるとデータは端末に保存され、選んだモデル提供元に送られるのはチャットのリクエストだけです。ドキュメントにはOllamaプロバイダーと、LM Studioのプリセットを備えたOpenAI互換のカスタムプロバイダーが記載されています。** PromptQuorumが確認できた日付付きの最新リリースは2026年3月19日のGitHubバージョン0.10.8で、プロジェクトは保守されていない可能性があります。PromptQuorumは試用も検証もしておらず、記述はすべて提供元のページに基づきます。',
      quickAnswerTop: {
        ja: {
          question: 'ChatWiseで自分のパソコン上で動くモデルとチャットできますか？',
          answer: '提供元のドキュメントによると、できます。ChatWiseにはOllamaプロバイダーのページがあり、Custom Providerのページには、OpenAI互換またはAnthropic互換の各種サービス向けプリセットとしてLM Studioが挙げられています。ChatWise自体はモデルを実行せず、モデルは接続した別のプログラムで動きます。',
          bullets: [
            '提供元のOllamaページには、まずOllamaをインストールし、deepseek-r1などのモデルを取得するよう書かれていますが、それ以上の設定手順はありません。',
            'Custom Providerのページには、APIキーとエンドポイントを入力し、サービスがモデル一覧のエンドポイントを備えていれば一覧を取得できると書かれています。',
            '提供元によると、プロバイダーへのチャットリクエストを除き、データは端末にとどまります。追加したクラウドモデルには、送った内容がそのまま届きます。',
            'プロバイダーがメッセージをどう扱うかはご自身で確認してください。これは法的助言ではありません。',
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
          label: 'ChatWiseの入手',
          anchor: 'get-it',
        },
        {
          label: '概要',
          anchor: 'at-a-glance',
        },
        {
          label: 'ChatWiseでできること',
          anchor: 'what-is-chatwise',
        },
        {
          label: '必要なもの',
          anchor: 'requirements',
        },
        {
          label: '自分のデバイスを使えるもの',
          anchor: 'local-options',
        },
        {
          label: 'データの行き先',
          anchor: 'privacy',
        },
        {
          label: 'プランと料金',
          anchor: 'pricing',
        },
        {
          label: 'こんな人に向いています',
          anchor: 'who-should-use',
        },
        {
          label: '確認できなかったこと',
          anchor: 'who-should-not-use',
        },
        {
          label: '他の選択肢',
          anchor: 'vs-alternatives',
        },
        {
          label: 'よくある質問',
          anchor: 'faq',
        },
        {
          label: '総評',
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
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'ChatWiseはMacとWindows向けのデスクトップチャットアプリで、提供元によるとデータを端末に保存し、チャットのリクエストを選んだプロバイダーへ送ります。OllamaとLM Studioとの接続がドキュメントに記載されています。',
            },
            {
              type: 'plain-terms',
              text: 'ChatWiseにモデルは含まれません。提供元によると、自分のAPIキーや既存のサブスクリプションを追加するか、OllamaやLM Studioなどのローカルサーバーを指定し、チャットはお使いのパソコン内のデータベースに残ります。',
            },
          ],
          items: [
            '提供元の説明ではハイブリッドです。接続したモデルを使うクライアントで、ローカルモデルはドキュメント記載のOllamaプロバイダーまたはカスタムプロバイダー経由、クラウドモデルは自分のキー経由で動きます。PromptQuorumはいずれも検証していません。',
            '保守状況：PromptQuorumが確認した日付付きの最新リリースは2026年3月19日のGitHubバージョン0.10.8で、トップページには日付のないダウンロード26.4.0が掲載されています。上の警告をご覧ください。',
            'ライセンス：公開ソースコードは見つかっていません。提供元のGitHubリポジトリchatwise-releasesにはリリースとREADMEがあり、PromptQuorumはソースコードを見つけられませんでした。',
            '費用：提供元には料金ページがありますが、PromptQuorumの確認時にサーバーエラーが返ったため、ここでは価格を記載しません。購入前にページをご確認ください。',
            'データ：提供元によるとチャットはローカルに保存されます。プライバシーポリシーでは、オプトアウトしない限り匿名の利用統計が送信され、DPAではアカウント・支払い・ライセンスのデータが同社サーバーで処理されるとされています。',
            '根拠：提供元自身のページとドキュメント。実機での検証はありません。',
          ],
          callouts: [
            {
              type: 'warning',
              text: '保守に関する警告：PromptQuorumが確認した日付付きの最新リリースは2026年3月19日のGitHubバージョン0.10.8で、180日以上前です。提供元のGitHubリポジトリにはそれより新しいリリースが見当たりません。プロジェクトは保守されていない可能性があります。利用前に提供元のサイトをご確認ください。',
            },
            {
              type: 'note',
              text: 'PromptQuorumはChatWiseをインストールも検証も監査もしていません。保存、プライバシー、端末内にとどまる内容に関する記述は提供元自身のものです。チャットには他人の個人データが含まれることがあり、クラウドのプロバイダーへ送ったテキストはそのプロバイダーに届きます。その扱いはご自身で確認してください（法的助言ではありません）。',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'ChatWiseの入手',
          content: [
            '**ChatWiseはMacとWindows向けのデスクトップ用ダウンロードで、PromptQuorumは公開ソースコードを見つけられませんでした。** ローカルの選択肢を使うには、提供元のドキュメントによるとOllamaまたはLM Studioも別途インストールします。',
          ],
          columns: [
            '項目',
            'リンク',
          ],
          rows: [
            {
              '項目': 'ウェブサイト',
              'リンク': '[chatwise.app](https://chatwise.app)',
            },
            {
              '項目': 'ドキュメント',
              'リンク': '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              '項目': 'Ollamaプロバイダーのページ',
              'リンク': '[ドキュメント](https://docs.chatwise.app/ollama)',
            },
            {
              '項目': 'Custom Providerのページ',
              'リンク': '[ドキュメント](https://docs.chatwise.app/custom-provider)',
            },
            {
              '項目': 'GitHubのリリース',
              'リンク': '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              '項目': 'プライバシーポリシー',
              'リンク': '[プライバシーポリシー](https://chatwise.app/privacy)',
            },
            {
              '項目': 'データ処理契約',
              'リンク': '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              '項目': '料金',
              'リンク': '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: '確認したバージョン：トップページには日付のないダウンロード26.4.0が掲載され、PromptQuorumが確認した日付付きの最新リリースは2026年3月19日のGitHub 0.10.8です。提供元のドキュメントによると、26.3.0以降のリリースは年.月.ビルドの番号形式です。PromptQuorumは製品をダウンロードも実行もしていません。',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: '概要',
          columns: [
            '項目',
            'ChatWise',
          ],
          rows: [
            {
              '項目': 'バージョン',
              ChatWise: 'トップページは26.4.0（日付なし）、GitHubは0.10.8',
            },
            {
              '項目': '最終更新',
              ChatWise: '2026年3月19日のGitHubリリース（古い）',
            },
            {
              '項目': 'ライセンス',
              ChatWise: '公開ソースコードは見つからず（提供元のリポジトリ）',
            },
            {
              '項目': 'プラットフォーム',
              ChatWise: 'MacとWindows（提供元のREADMEとドキュメント）',
            },
            {
              '項目': '処理',
              ChatWise: '提供元の説明ではハイブリッド（データの行き先を参照）',
            },
            {
              '項目': 'ローカルモデル',
              ChatWise: 'Ollamaプロバイダー、LM Studioプリセット（ドキュメント）',
            },
            {
              '項目': '価格',
              ChatWise: 'ここでは記載せず（料金ページが読み込めず）',
            },
            {
              '項目': '提供元',
              ChatWise: 'Umida Inc.（デラウェア州、DPAによる）',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'ChatWiseでできること',
          content: [
            '**提供元によると、ChatWiseはあらゆるLLMに接続できるデスクトップチャットアプリで、音声・PDF・画像・テキストファイルを使ったチャット、ウェブ検索、アーティファクト、MCPツールに対応します。** トップページはGPT-4、Claude、Geminiを例に挙げ、自分のAPIキーや既存のGitHub CopilotおよびClaudeのサブスクリプションも使えると説明しています。',
            '提供元のドキュメントによると、デスクトップアプリはバージョン26.3.0からElectronで書き直され、エージェントモード、ウェブ検索・取得ツール、バックアップとエクスポートが加わりました。移行ページによると、旧v0系からアップグレードした後は再サインインが必要です。',
            '本レビューはチャット機能と、どの部分が自分のデバイス上のモデルを使えるかを扱います。アカウント、同期、ライセンスの機能は対象外です。',
          ],
        },
        requirements: {
          id: 'requirements',
          title: '必要なもの',
          content: [
            '**ローカルの選択肢には、別のプログラムであるOllamaまたはLM Studioを自分でインストールし、モデルを入れておく必要があります（提供元のドキュメントによる）。** 読んだページには、ChatWise自体のハードウェア要件は記載されていません。',
          ],
          columns: [
            '項目',
            '提供元による記載',
          ],
          rows: [
            {
              '項目': 'Mac',
              '提供元による記載': 'macOS。データはLibrary/Application Support配下',
            },
            {
              '項目': 'Windows',
              '提供元による記載': 'Windows。データは%APPDATA%配下',
            },
            {
              '項目': 'Ollamaの選択肢',
              '提供元による記載': 'Ollama導入済み、モデル取得済み（ドキュメント）',
            },
            {
              '項目': 'LM Studioの選択肢',
              '提供元による記載': 'Custom Providerページのプリセット',
            },
            {
              '項目': 'モデル用ハードウェア',
              '提供元による記載': '読んだページには記載なし',
            },
          ],
          note: 'Ollamaのページは例としてdeepseek-r1を挙げるだけで、メモリやプロセッサの要件は記載していません。そのため実用性はモデルの大きさとお使いのハードウェア次第で、PromptQuorumはいずれも検証していません。READMEにはmacOSとWindowsとあり、読んだページに最低バージョンの記載はありません。',
        },
        localOptions: {
          id: 'local-options',
          title: '自分のデバイスを使えるもの',
          content: [
            '**提供元によると、自分のマシンが関わる文書化された経路は2つあります。Ollamaプロバイダーと、LM Studio用プリセットを持つカスタムプロバイダーです。** ChatWise自体はモデルを実行せず、モデルは接続した別のプログラムで動きます。',
          ],
          columns: [
            '選択肢',
            '提供元の説明',
          ],
          rows: [
            {
              '選択肢': 'Ollamaプロバイダー',
              '提供元の説明': '文書：Ollamaを導入しdeepseek-r1などを取得',
            },
            {
              '選択肢': 'LM Studioプリセット',
              '提供元の説明': 'Custom ProviderにLM Studioのプリセットあり',
            },
            {
              '選択肢': 'カスタムプロバイダー',
              '提供元の説明': 'OpenAI互換・Anthropic互換サービス、キーとエンドポイント',
            },
            {
              '選択肢': 'ローカル保存',
              '提供元の説明': 'トップページ：データはローカル、送信はプロバイダーへ',
            },
          ],
          items: [
            '**Ollama。** ドキュメントのページは、まずOllamaをインストールし、次にモデルを入れるよう述べるだけで、接続方法は説明していません。そのため設定の流れはPromptQuorumには説明できません。',
            '**カスタムプロバイダー。** 提供元によると、設定、プロバイダーの順に開き、プラスをクリックしてプリセットまたはカスタム設定を選び、キーとエンドポイントを入力し、モデルを手動で追加するか取得します。',
            '**インターネットなしで。** 提供元のGitHubリポジトリのREADMEには、外部APIが必要なモデルを除き完全にオフラインで動作すると書かれています。このREADMEは現在のバージョン系列より古く、PromptQuorumはオフライン利用を検証していません。',
          ],
          note: 'ChatWiseでどのローカルモデルがうまく動くかを提供元は述べておらず、PromptQuorumも検証していません。OllamaやLM Studio自体がローカルAIに当たるかどうかは、[Ollamaレビュー](/ja/power-local-llm/ollama-review)と[LM Studioレビュー](/ja/power-local-llm/lm-studio-review)で扱っています。',
        },
        privacy: {
          id: 'privacy',
          title: 'データの行き先',
          content: [
            '**提供元のトップページによると、データはすべてローカルに保存され、LLMプロバイダーへチャットのリクエストを送る場合を除き、端末の外へ出ることはありません。** PromptQuorumはネットワーク通信も製品も調べていません。',
          ],
          items: [
            '提供元のプライバシーポリシーによると、プロバイダーのAPIキーと認証情報はローカルのSQLiteデータベースに保存され、モデルを使うときにAIプロバイダーにだけ送られます。',
            '同ポリシーによると、モデル名、画面サイズ、端末の言語、一部の操作といった匿名の利用統計は、設定の詳細、プライバシーでオプトアウトしない限り送信されます。',
            '提供元のDPAによると、デスクトップアプリはデータを端末上で保存・処理し、ウェブサイトのサービス（アカウント、支払い、ライセンスのデータ）は同社サーバーで処理され、ホスティングは米国です。',
            '提供元のDPAは、ChatWiseの運営者としてデラウェア州法人のUmida Inc.を挙げています。',
            '提供元のドキュメントによると、ai-proxy.chatwise.appの任意の中継サービスが一部のプロバイダーへのリクエストを転送し、データは収集しないとのことです。PromptQuorumはこれを確認できませんでした。',
          ],
          callouts: [
            {
              type: 'note',
              text: 'ご自身の責任：チャットやアップロードしたファイルには他人の個人データが含まれることがあり、追加したクラウドのプロバイダーは送った内容を自社の規約に従って処理します。接続したローカルモデルがリクエストを自分のマシン内にとどめるのは、そのプログラムがそうする場合に限られ、提供元はこの点を文書化していません。機密性のある内容を送る前に、各プロバイダーをご確認ください。これは法的助言ではありません。',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'プランと料金',
          content: [
            '**提供元には料金ページがありますが、2026年12月24日のPromptQuorumの確認時にサーバーエラーが返ったため、本レビューでは価格を記載しません。** 購入前に[chatwise.app/pricing](https://chatwise.app/pricing)で最新のプランをご確認ください。',
          ],
          items: [
            '提供元のDPAはウェブサイト上のサブスクリプション状況、ライセンスキー、決済処理に触れており、有料製品であることがうかがえますが、PromptQuorumはプランを読めませんでした。',
            '提供元によると自分のAPIキーを使うため、クラウドモデルの利用料はChatWiseではなくそのプロバイダーから請求されます。',
            'Ollamaやカスタムプロバイダーの選択肢に有料プランが必要かどうかは、読んだドキュメントのページに記載がなく、未確認です。',
          ],
          note: '価格、試用、返金条件は、提供元自身のページから読み取れなかったため、ここでは引用していません。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'こんな人に向いています',
          items: [
            '**複数のAIプロバイダーを使う人。** 提供元によると、自分のAPIキーや既存のサブスクリプションで使えるデスクトップアプリを1つにまとめたい場合に向いています。',
            '**すでにOllamaやLM Studioを動かしている人。** 文書化されたプロバイダー経由で、その上にチャットアプリを試したい場合に向いています。',
            '**チャットの保存場所を重視する人。** チャットデータは端末にとどまるという提供元の説明を、上記の留保付きで受け入れられる場合に向いています。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '確認できなかったこと',
          items: [
            '**実際の動作。** PromptQuorumは製品をインストールも実行もしていないため、クラウドモデルやローカルモデルでのチャット品質、速度、安定性は未確認です。',
            '**提供元の主張。** ローカル保存、送信内容、中継サービスに関する記述は提供元自身のもので、いずれも検証・監査していません。',
            '**保守状況。** 日付付きの最新リリースは2026年3月19日です。日付のないダウンロード26.4.0以外に新しいリリースがあるかどうかは未確認です。',
            '**価格。** 料金ページを読めなかったため、プラン、試用、返金は不明です。',
            '**OllamaとLM Studioの設定。** 読んだドキュメントのページに接続手順がなく、実際にどう動くかは未確認です。',
            '**コード。** PromptQuorumは公開ソースコードを見つけられなかったため、コードを確認できません。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWiseと他の選択肢',
          columns: [
            'アプリ',
            'プラットフォーム',
            '価格／ライセンス',
            '主な違い',
          ],
          rows: [
            {
              'アプリ': 'ChatWise',
              'プラットフォーム': 'Mac、Windows',
              '価格／ライセンス': '料金ページ未読／公開コードなし',
              '主な違い': '自分のキー、Ollama、独自プロバイダー用クライアント',
            },
            {
              'アプリ': '[Witsy](/ja/power-local-llm/witsy-review)',
              'プラットフォーム': 'Mac、Windows、Linux',
              '価格／ライセンス': '無料と掲載／AGPL 3.0',
              '主な違い': 'Ollama、LM Studio、クラウド用のオープンソースクライアント',
            },
            {
              'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
              'プラットフォーム': 'Mac、Windows、Linux',
              '価格／ライセンス': 'フリーミアムと掲載／クローズド',
              '主な違い': '独自エンジンと外部プロバイダーを使うデスクトップチャット',
            },
            {
              'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
              'プラットフォーム': 'Mac、Windows、Linux',
              '価格／ライセンス': '無料と掲載／Apache 2.0（派生）',
              '主な違い': 'エンジン内蔵のオープンソースチャットアプリ',
            },
            {
              'アプリ': '[LM Studio](/ja/power-local-llm/lm-studio-review)',
              'プラットフォーム': 'Mac、Windows、Linux',
              '価格／ライセンス': '無料と掲載／独自',
              '主な違い': 'モデル検索、チャット、ローカルサーバーを1つに',
            },
          ],
          note: 'これらのアプリは重なる部分がありますが、エンジン、ライセンス、プラットフォームが異なるため、そのまま置き換えられるものではなく隣接する選択肢です。最新の価格、ライセンス、プラットフォームは各アプリの公式ページでご確認ください。',
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: 'ChatWiseは自分のパソコンでモデルを動かしますか？',
              a: '提供元によると、動かしません。ChatWiseはチャットクライアントです。ドキュメントには、OllamaプロバイダーとLM Studioプリセット付きのカスタムプロバイダーの接続が記載されており、モデルはその別のプログラムで動きます。PromptQuorumはどちらも検証していません。',
            },
            {
              q: 'ChatWiseでOllamaを使うには？',
              a: '提供元のドキュメントのOllamaページには、まずOllamaをインストールし、deepseek-r1など使いたいモデルを取得するよう書かれています。接続の手順はそれ以上記載されていないため、ドキュメントとCustom Providerのページをご確認ください。',
            },
            {
              q: 'チャット履歴はどこに保存されますか？',
              a: '提供元のバックアップのドキュメントによると、データはローカルに保存されます。Macでは Library/Application Support/app.chatwise、Windowsでは %APPDATA%\\app.chatwise に、データベースファイルとファイル用フォルダとして置かれます。PromptQuorumは確認していません。',
            },
            {
              q: 'ChatWiseは自社サーバーに何か送りますか？',
              a: '提供元のプライバシーポリシーによると、アプリ設定でオプトアウトしない限り匿名の利用統計が送信され、DPAによるとアカウント・支払い・ライセンスのデータは同社サーバーで処理されます。チャットのリクエストは選んだプロバイダーへ送られます。',
            },
            {
              q: 'ChatWiseの料金は？',
              a: '提供元の料金ページは2026年12月24日にサーバーエラーが返り、PromptQuorumは読めなかったため、ここでは価格を示しません。chatwise.app/pricingをご確認ください。',
            },
            {
              q: 'ChatWiseはオープンソースですか？',
              a: 'PromptQuorumが確認した範囲では公開されていません。提供元のGitHubリポジトリchatwise-releasesにはリリースとREADMEがあり、PromptQuorumはソースコードを見つけられませんでした。',
            },
            {
              q: 'ChatWiseは今も更新されていますか？',
              a: 'PromptQuorumが確認した日付付きの最新リリースは2026年3月19日のGitHubバージョン0.10.8です。トップページには日付のないダウンロード26.4.0があります。プロジェクトは保守されていない可能性があるため、利用前にご確認ください。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '総評',
          content: [
            'ChatWiseは、自分のキーやサブスクリプションで複数のAIプロバイダーを1つのデスクトップチャットアプリで使いたい人に向いています。文書化されたプロバイダー経由でOllamaやLM Studioを接続する使い方も考えられます。',
            '留保点：モデルが含まれないこと、料金ページを読めなかったこと、ローカルモデルの接続手順がドキュメントでは簡素なこと、日付付きの最新リリースが2026年3月19日であること、公開ソースコードが見つからなかったこと、提供元の主張をPromptQuorumが検証していないことです。',
          ],
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            '[ChatWiseのトップページ](https://chatwise.app) — 機能、保存に関する記述、ダウンロード26.4.0。',
            '[Ollamaのドキュメントページ](https://docs.chatwise.app/ollama) — Ollamaプロバイダー。',
            '[Custom Providerのドキュメントページ](https://docs.chatwise.app/custom-provider) — LM Studioを含むプリセット、エンドポイント、モデル。',
            '[v26への移行](https://docs.chatwise.app/migrate-to-v26) — バージョン形式とElectronでの書き直し。',
            '[バックアップとエクスポート](https://docs.chatwise.app/backup-and-export)と[プロキシ](https://docs.chatwise.app/proxy) — データフォルダと中継サービス。',
            '[プライバシーポリシー](https://chatwise.app/privacy)と[DPA](https://chatwise.app/legal/dpa) — 保存データ、利用統計、運営者。',
            '[GitHubのリリース](https://github.com/egoist/chatwise-releases/releases) — 2026年3月19日のバージョン0.10.8とREADME。',
            '[料金ページ](https://chatwise.app/pricing) — 確認時にサーバーエラーが返った。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 提供元のドキュメントが接続するランタイム。',
            '[Witsyレビュー](/ja/power-local-llm/witsy-review) — Ollamaとクラウドのプロバイダー向けオープンソースのデスクトップクライアント。',
            '[Mstyレビュー](/ja/power-local-llm/msty-review) — 独自エンジンを持つデスクトップチャットアプリ。',
            '[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — Custom Providerページのプリセットの元になるアプリ。',
            '[ローカルAIアプリディレクトリ](/ja/power-local-llm/local-llm-software-directory) — ほかのローカルAIツール。',
          ],
        },
      },
    },
  zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-zh.webp',
      title: 'ChatWise 评测：支持自带 API 密钥和 Ollama 提供商的桌面聊天应用',
      seoTitle: 'ChatWise 评测：Ollama 与自定义提供商',
      intro: 'ChatWise 是适用于 Mac 和 Windows 的桌面聊天应用。据开发者介绍，你自带 API 密钥或现有订阅，除发给模型提供商的请求外，所有聊天数据都保存在你的设备上；其文档还介绍了 Ollama 提供商，以及带 LM Studio 预设的自定义提供商。本评测基于开发者自己的页面；PromptQuorum 未安装也未测试该产品。',
      metaDescription: 'ChatWise 评测：桌面聊天应用。据开发者介绍，数据保存在设备上，仅向你选择的提供商发送请求；文档介绍了 Ollama 和 LM Studio。',
      twitterDescription: 'ChatWise 评测：据开发者介绍，聊天保存在你的设备上，请求发给所选提供商；文档介绍了 Ollama 和 LM Studio。附未决问题。',
      audience: '想用一个桌面聊天应用连接多个 AI 提供商，并希望在安装前了解以下问题的人：据开发者介绍，ChatWise 的哪些部分留在设备上，哪些会向提供商发送请求，以及如何接入自己电脑上的模型。',
      readTime: '阅读约9分钟',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'ChatWise 评测',
      targetKeywords: [
        'chatwise 评测',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise 隐私',
        'chatwise 本地模型',
        'chatwise 自定义提供商',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise 是适用于 Mac 和 Windows 的桌面聊天应用，PromptQuorum 未找到其公开源代码；据开发者介绍，它把数据保存在你的设备上，只把聊天请求发给你选择的模型提供商，其文档介绍了 Ollama 提供商，以及带 LM Studio 预设的 OpenAI 兼容自定义提供商。** PromptQuorum 找到的最新带日期版本是 2026 年 3 月 19 日的 GitHub 0.10.8 版，因此该项目可能已无人维护。PromptQuorum 未安装也未测试；所有说法均来自开发者的页面。',
      quickAnswerTop: {
        zh: {
          question: 'ChatWise 能与运行在我自己电脑上的模型聊天吗？',
          answer: '据开发者文档，可以：ChatWise 有 Ollama 提供商页面，其 Custom Provider 页面在适用于任何 OpenAI 兼容或 Anthropic 兼容服务的预设中列出了 LM Studio。ChatWise 本身不运行模型；模型运行在你所连接的程序中。',
          bullets: [
            '开发者的 Ollama 页面说明先安装 Ollama，再拉取模型，例如 deepseek-r1；除此之外没有给出设置步骤。',
            'Custom Provider 页面说明需要填写 API 密钥和端点，如果服务提供模型端点，可以获取模型列表。',
            '开发者称，除发给提供商的聊天请求外，数据都留在你的设备上；你添加的云端模型仍会收到你发送的内容。',
            '提供商如何处理你的消息，需要你自己核实；这不是法律意见。',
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
          label: '获取 ChatWise',
          anchor: 'get-it',
        },
        {
          label: '一览',
          anchor: 'at-a-glance',
        },
        {
          label: 'ChatWise 能做什么',
          anchor: 'what-is-chatwise',
        },
        {
          label: '你需要什么',
          anchor: 'requirements',
        },
        {
          label: '哪些可以用你自己的设备',
          anchor: 'local-options',
        },
        {
          label: '你的数据去向',
          anchor: 'privacy',
        },
        {
          label: '套餐与价格',
          anchor: 'pricing',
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
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'ChatWise 是适用于 Mac 和 Windows 的桌面聊天应用，据开发者介绍，它把数据保存在设备上，并把聊天请求发给你选择的提供商，文档介绍了与 Ollama 和 LM Studio 的连接。',
            },
            {
              type: 'plain-terms',
              text: 'ChatWise 不自带模型。据开发者介绍，你添加自己的 API 密钥或现有订阅，或让它指向 Ollama、LM Studio 等本地服务器，聊天记录保存在你电脑上的数据库中。',
            },
          ],
          items: [
            '据开发者介绍为混合模式：它是连接你所选模型的客户端；本地模型通过文档介绍的 Ollama 提供商或自定义提供商使用，云端模型通过你的密钥使用。PromptQuorum 未测试其中任何一项。',
            '维护情况：PromptQuorum 找到的最新带日期版本是 2026 年 3 月 19 日的 GitHub 0.10.8 版；首页提供无日期的 26.4.0 下载。见上方警告。',
            '许可证：未找到公开源代码；开发者的 GitHub 仓库 chatwise-releases 只有发布版本和 README，PromptQuorum 未在其中找到源代码。',
            '费用：开发者设有价格页面，但 PromptQuorum 检查时该页面返回服务器错误，因此此处不给出价格；购买前请查看该页面。',
            '数据：据开发者介绍，聊天保存在本地；其隐私政策称除非选择退出，否则会发送匿名使用统计，其 DPA 列出由其服务器处理的账户、支付和许可数据。',
            '依据：开发者自己的页面和文档，未经实际测试。',
          ],
          callouts: [
            {
              type: 'warning',
              text: '维护警告：PromptQuorum 找到的最新带日期版本是 2026 年 3 月 19 日的 GitHub 0.10.8 版，距今超过 180 天，开发者的 GitHub 仓库也没有更新的版本。该项目可能已无人维护。依赖它之前请先查看开发者网站。',
            },
            {
              type: 'note',
              text: 'PromptQuorum 未安装、测试或审计 ChatWise。有关存储、隐私以及哪些内容留在设备上的说法均出自开发者。聊天内容可能包含他人的个人数据，发送到云端提供商的文本会到达该提供商；它如何处理，需要你自己核实（不是法律意见）。',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: '获取 ChatWise',
          content: [
            '**ChatWise 是适用于 Mac 和 Windows 的桌面下载应用；PromptQuorum 未找到公开源代码。** 据开发者文档，使用本地选项还需要另外安装 Ollama 或 LM Studio。',
          ],
          columns: [
            '项目',
            '链接',
          ],
          rows: [
            {
              '项目': '网站',
              '链接': '[chatwise.app](https://chatwise.app)',
            },
            {
              '项目': '文档',
              '链接': '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              '项目': 'Ollama 提供商页面',
              '链接': '[文档](https://docs.chatwise.app/ollama)',
            },
            {
              '项目': 'Custom Provider 页面',
              '链接': '[文档](https://docs.chatwise.app/custom-provider)',
            },
            {
              '项目': 'GitHub 发布',
              '链接': '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              '项目': '隐私政策',
              '链接': '[隐私政策](https://chatwise.app/privacy)',
            },
            {
              '项目': '数据处理协议',
              '链接': '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              '项目': '价格',
              '链接': '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: '评测版本：首页提供无日期的 26.4.0 下载；PromptQuorum 找到的最新带日期版本是 2026 年 3 月 19 日的 GitHub 0.10.8 版。据开发者文档，26.3.0 起的版本使用“年.月.构建号”的编号。PromptQuorum 未下载或运行该产品。',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: '一览',
          columns: [
            '属性',
            'ChatWise',
          ],
          rows: [
            {
              '属性': '版本',
              ChatWise: '首页为 26.4.0（无日期）；GitHub 为 0.10.8',
            },
            {
              '属性': '最近更新',
              ChatWise: '2026 年 3 月 19 日的 GitHub 版本（已过时）',
            },
            {
              '属性': '许可证',
              ChatWise: '未找到公开源代码（开发者的仓库）',
            },
            {
              '属性': '平台',
              ChatWise: 'Mac 和 Windows（开发者的 README 与文档）',
            },
            {
              '属性': '处理方式',
              ChatWise: '据开发者介绍为混合（见“你的数据去向”）',
            },
            {
              '属性': '本地模型',
              ChatWise: 'Ollama 提供商和 LM Studio 预设（文档）',
            },
            {
              '属性': '价格',
              ChatWise: '此处未列出；价格页面无法加载',
            },
            {
              '属性': '开发者',
              ChatWise: 'Umida Inc.，特拉华州（据 DPA）',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'ChatWise 能做什么',
          content: [
            '**据开发者介绍，ChatWise 是可连接任何 LLM 的桌面聊天应用，支持基于音频、PDF、图片和文本文件的聊天、网页搜索、制品和 MCP 工具。** 其首页以 GPT-4、Claude 和 Gemini 为例，并称你可以使用自己的 API 密钥或现有的 GitHub Copilot 与 Claude 订阅。',
            '开发者文档称，桌面应用自 26.3.0 版起改用 Electron 重写，并新增了智能体模式、网页搜索与抓取工具以及备份和导出。据迁移页面，从旧的 v0 系列升级后需要重新登录。',
            '本评测涵盖聊天功能，以及哪些部分可以使用你自己设备上的模型。账户、同步和许可功能不在范围内。',
          ],
        },
        requirements: {
          id: 'requirements',
          title: '你需要什么',
          content: [
            '**据开发者文档，本地选项需要另外安装一个程序，Ollama 或 LM Studio，并自行装入模型。** 所读页面没有给出 ChatWise 自身的硬件要求。',
          ],
          columns: [
            '项目',
            '开发者说明',
          ],
          rows: [
            {
              '项目': 'Mac',
              '开发者说明': 'macOS；数据文件夹在 Library/Application Support 下',
            },
            {
              '项目': 'Windows',
              '开发者说明': 'Windows；数据文件夹在 %APPDATA% 下',
            },
            {
              '项目': 'Ollama 选项',
              '开发者说明': '已安装 Ollama 并拉取模型（文档页面）',
            },
            {
              '项目': 'LM Studio 选项',
              '开发者说明': 'Custom Provider 页面中的预设',
            },
            {
              '项目': '模型所需硬件',
              '开发者说明': '所读页面未说明',
            },
          ],
          note: 'Ollama 页面只给出示例模型 deepseek-r1，没有内存或处理器要求，因此实际可行与否取决于模型大小和你的硬件；PromptQuorum 均未测试。README 提到 macOS 和 Windows；所读页面未给出最低版本。',
        },
        localOptions: {
          id: 'local-options',
          title: '哪些可以用你自己的设备',
          content: [
            '**据开发者介绍，有两条文档化的途径涉及你自己的电脑：Ollama 提供商，以及带 LM Studio 预设的自定义提供商。** ChatWise 本身不运行模型；模型运行在你所连接的程序中。',
          ],
          columns: [
            '选项',
            '开发者的说法',
          ],
          rows: [
            {
              '选项': 'Ollama 提供商',
              '开发者的说法': '文档：安装 Ollama，拉取 deepseek-r1 等模型',
            },
            {
              '选项': 'LM Studio 预设',
              '开发者的说法': 'Custom Provider 页面在预设中列出 LM Studio',
            },
            {
              '选项': '自定义提供商',
              '开发者的说法': '任何 OpenAI/Anthropic 兼容服务，密钥与端点',
            },
            {
              '选项': '本地存储',
              '开发者的说法': '首页：数据存本地，请求发给提供商',
            },
          ],
          items: [
            '**Ollama。** 文档页面说明先安装 Ollama，再安装模型；没有描述如何建立连接，因此 PromptQuorum 无法说明设置过程。',
            '**自定义提供商。** 据开发者介绍，依次打开设置、提供商，点击加号，选择预设或自定义配置，填写密钥和端点，再手动添加模型或获取模型列表。',
            '**无网络时。** 开发者 GitHub 仓库的 README 称，除需要外部 API 的模型外，它可完全离线工作；该 README 早于当前版本系列，PromptQuorum 也未测试离线使用。',
          ],
          note: '开发者没有说明哪些本地模型在 ChatWise 中表现良好，PromptQuorum 也未测试任何一个。Ollama 或 LM Studio 本身是否算本地 AI，见 [Ollama 评测](/zh/power-local-llm/ollama-review)和 [LM Studio 评测](/zh/power-local-llm/lm-studio-review)。',
        },
        privacy: {
          id: 'privacy',
          title: '你的数据去向',
          content: [
            '**据开发者首页，你的所有数据都保存在本地，不会离开你的设备，只有向你的 LLM 提供商发送聊天请求时除外。** PromptQuorum 未检查网络流量，也未检查产品本身。',
          ],
          items: [
            '开发者的隐私政策称，提供商的 API 密钥和凭据保存在本地 SQLite 数据库中，仅在你使用模型时发送给 AI 提供商。',
            '同一政策称，匿名使用统计（如模型名称、屏幕尺寸、设备语言和部分操作）会被发送，除非你在设置、高级、隐私中选择退出。',
            '开发者的 DPA 称，桌面应用在你的设备上存储和处理数据，而网站服务（账户、支付和许可数据）在其服务器上处理，托管在美国。',
            '开发者的 DPA 指明 ChatWise 的运营方是特拉华州公司 Umida Inc.。',
            '开发者文档称，ai-proxy.chatwise.app 上有一项可选的转发服务，会把请求转发给部分提供商，并且不收集数据；PromptQuorum 无法核实这一点。',
          ],
          callouts: [
            {
              type: 'note',
              text: '你的责任：聊天和上传的文件可能包含他人的个人数据，你添加的任何云端提供商都会按其自身条款处理你发送的内容。你连接的本地模型只有在该程序本身这样做时，才会让请求留在你的电脑上，而开发者没有对此作出说明。发送机密内容前请逐一核实各提供商。这不是法律意见。',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '套餐与价格',
          content: [
            '**开发者设有价格页面，但 PromptQuorum 于 2026 年 12 月 24 日检查时该页面返回服务器错误，因此本评测不给出价格。** 购买前请到 [chatwise.app/pricing](https://chatwise.app/pricing) 查看当前套餐。',
          ],
          items: [
            '开发者的 DPA 提到其网站上的订阅状态、许可密钥和支付处理，这暗示它是付费产品，但 PromptQuorum 无法读取具体套餐。',
            '据开发者介绍，你使用自己的 API 密钥，因此云端模型的使用费由该提供商收取，而不是 ChatWise。',
            'Ollama 和自定义提供商选项是否需要付费套餐，所读文档页面未说明，尚未确认。',
          ],
          note: '价格、试用和退款条款均未能从开发者自己的页面读取，因此此处不作引用。',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '适合谁',
          items: [
            '**使用多个 AI 提供商的人。** 据开发者介绍，他们希望用一个桌面应用搭配自己的 API 密钥或现有订阅。',
            '**已在运行 Ollama 或 LM Studio 的人。** 他们想通过文档介绍的提供商，在其之上试用一款聊天应用。',
            '**在意聊天存储位置的人。** 他们接受开发者所称聊天数据留在设备上的说法，同时留意上述保留意见。',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '我们未能核实的内容',
          items: [
            '**实际表现。** PromptQuorum 未安装或运行该产品，因此在云端或本地模型下的聊天质量、速度和稳定性均未确认。',
            '**开发者的说法。** 有关本地存储、发送内容和转发服务的说法出自开发者；均未经测试或审计。',
            '**维护情况。** 最新带日期的版本是 2026 年 3 月 19 日；除无日期的 26.4.0 下载外是否还有更新版本，尚未确认。',
            '**价格。** 价格页面无法读取，因此套餐、试用和退款情况未知。',
            '**Ollama 和 LM Studio 的设置。** 所读文档页面没有给出连接步骤，实际如何运作尚未确认。',
            '**代码。** PromptQuorum 未找到公开源代码，因此无法检查其代码。',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise 与替代方案',
          columns: [
            '应用',
            '平台',
            '价格 / 许可证',
            '主要区别',
          ],
          rows: [
            {
              '应用': 'ChatWise',
              '平台': 'Mac、Windows',
              '价格 / 许可证': '价格页未读 / 无公开代码',
              '主要区别': '用于自带密钥、Ollama 和自定义提供商的客户端',
            },
            {
              '应用': '[Witsy](/zh/power-local-llm/witsy-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '标为免费 / AGPL 3.0',
              '主要区别': '面向 Ollama、LM Studio 和云端的开源客户端',
            },
            {
              '应用': '[Msty](/zh/power-local-llm/msty-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '标为免费增值 / 闭源',
              '主要区别': '自带引擎并可用外部提供商的桌面聊天',
            },
            {
              '应用': '[Jan](/zh/power-local-llm/jan-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '标为免费 / Apache 2.0（变体）',
              '主要区别': '内置引擎的开源聊天应用',
            },
            {
              '应用': '[LM Studio](/zh/power-local-llm/lm-studio-review)',
              '平台': 'Mac、Windows、Linux',
              '价格 / 许可证': '标为免费 / 专有',
              '主要区别': '模型浏览、聊天和本地服务器合一',
            },
          ],
          note: '这些应用有重叠，但在引擎、许可证和平台上各不相同，彼此是相邻选项，而非直接替代品。请在各自页面上核实当前价格、许可证和平台。',
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: 'ChatWise 会在我的电脑上运行模型吗？',
              a: '据开发者介绍，不会：ChatWise 是聊天客户端。其文档介绍了如何连接 Ollama 提供商和带 LM Studio 预设的自定义提供商，模型运行在那个另外的程序中。PromptQuorum 均未测试。',
            },
            {
              q: '如何在 ChatWise 中使用 Ollama？',
              a: '开发者文档的 Ollama 页面说明先安装 Ollama，再拉取你想要的模型，例如 deepseek-r1。该页面没有给出更多连接步骤，请查看文档和 Custom Provider 页面。',
            },
            {
              q: '我的聊天记录保存在哪里？',
              a: '据开发者的备份文档，数据保存在本地：Mac 上位于 Library/Application Support/app.chatwise，Windows 上位于 %APPDATA%\\app.chatwise，包括一个数据库文件和一个文件夹。PromptQuorum 未核实这一点。',
            },
            {
              q: 'ChatWise 会向它自己的服务器发送内容吗？',
              a: '据开发者的隐私政策，除非你在应用设置中选择退出，否则会发送匿名使用统计；据其 DPA，账户、支付和许可数据在其服务器上处理。聊天请求发往你选择的提供商。',
            },
            {
              q: 'ChatWise 要多少钱？',
              a: '开发者的价格页面在 2026 年 12 月 24 日返回服务器错误，PromptQuorum 无法读取，因此此处不给出价格。请查看 chatwise.app/pricing。',
            },
            {
              q: 'ChatWise 是开源的吗？',
              a: '据 PromptQuorum 所查，没有公开源代码。开发者的 GitHub 仓库 chatwise-releases 只有发布版本和 README；PromptQuorum 未在其中找到源代码。',
            },
            {
              q: 'ChatWise 还在更新吗？',
              a: 'PromptQuorum 找到的最新带日期版本是 2026 年 3 月 19 日的 GitHub 0.10.8 版。首页提供无日期的 26.4.0 下载。该项目可能已无人维护；依赖它之前请先核实。',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '结论',
          content: [
            'ChatWise 适合想用一个桌面聊天应用搭配自己的密钥或订阅连接多个 AI 提供商的人，也可能通过文档介绍的提供商接入 Ollama 或 LM Studio。',
            '保留意见：它不含模型，价格页面无法读取，文档中本地模型的连接步骤很少，最新带日期的版本是 2026 年 3 月 19 日，未找到公开源代码，且 PromptQuorum 未测试开发者的任何说法。',
          ],
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            '[ChatWise 首页](https://chatwise.app) — 功能、存储说法、26.4.0 下载。',
            '[Ollama 文档页面](https://docs.chatwise.app/ollama) — Ollama 提供商。',
            '[Custom Provider 文档页面](https://docs.chatwise.app/custom-provider) — 含 LM Studio 的预设、端点和模型。',
            '[迁移到 v26](https://docs.chatwise.app/migrate-to-v26) — 版本格式和 Electron 重写。',
            '[备份与导出](https://docs.chatwise.app/backup-and-export)和[代理](https://docs.chatwise.app/proxy) — 数据文件夹和转发服务。',
            '[隐私政策](https://chatwise.app/privacy)和 [DPA](https://chatwise.app/legal/dpa) — 存储的数据、使用统计、运营方。',
            '[GitHub 发布](https://github.com/egoist/chatwise-releases/releases) — 2026 年 3 月 19 日的 0.10.8 版和 README。',
            '[价格页面](https://chatwise.app/pricing) — 检查时返回服务器错误。',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[Ollama 评测](/zh/power-local-llm/ollama-review) — 开发者文档所连接的运行环境。',
            '[Witsy 评测](/zh/power-local-llm/witsy-review) — 面向 Ollama 和云端提供商的开源桌面客户端。',
            '[Msty 评测](/zh/power-local-llm/msty-review) — 自带引擎的桌面聊天应用。',
            '[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — Custom Provider 页面预设背后的应用。',
            '[本地 AI 应用目录](/zh/power-local-llm/local-llm-software-directory) — 更多本地 AI 工具。',
          ],
        },
      },
    },
  pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-pt.webp',
      title: 'Análise do ChatWise: app de chat para desktop com suas chaves de API e um provedor Ollama',
      seoTitle: 'Análise do ChatWise: Ollama e provedores próprios',
      intro: 'O ChatWise é um app de chat para desktop, para Mac e Windows. Segundo o fabricante, você traz suas próprias chaves de API ou assinaturas existentes e todos os dados de chat ficam no seu dispositivo, exceto as solicitações enviadas ao seu provedor de modelos; a documentação também descreve um provedor Ollama e um provedor personalizado com uma predefinição do LM Studio. Esta análise se baseia nas páginas do próprio fabricante; a PromptQuorum não instalou nem testou o produto.',
      metaDescription: 'Análise do ChatWise: app de chat para desktop. Segundo o fabricante, os dados ficam no dispositivo, exceto pedidos ao provedor; Ollama e LM Studio.',
      twitterDescription: 'Análise do ChatWise: segundo o fabricante, os chats ficam no seu dispositivo e as solicitações vão ao provedor escolhido; a documentação descreve Ollama e LM Studio. Dúvidas em aberto.',
      audience: 'Pessoas que querem um app de chat para desktop com vários provedores de IA e desejam saber, antes de instalar, quais partes do ChatWise, segundo o fabricante, ficam no dispositivo, quais enviam solicitações a um provedor e como conectar um modelo da própria máquina.',
      readTime: '9 min de leitura',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'Análise do ChatWise',
      targetKeywords: [
        'análise chatwise',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise privacidade',
        'chatwise modelos locais',
        'chatwise provedor personalizado',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**O ChatWise é um app de chat para desktop, para Mac e Windows, sem código-fonte público que a PromptQuorum tenha encontrado; segundo o fabricante, ele guarda seus dados no seu dispositivo e envia apenas as solicitações de chat ao provedor de modelos que você escolher, e a documentação descreve um provedor Ollama e um provedor personalizado compatível com OpenAI com uma predefinição do LM Studio.** A última versão com data que a PromptQuorum encontrou é a 0.10.8 do GitHub, de 19 de março de 2026, então o projeto pode estar sem manutenção. A PromptQuorum não o instalou nem o testou; tudo o que está aqui vem das páginas do fabricante.',
      quickAnswerTop: {
        pt: {
          question: 'O ChatWise consegue conversar com um modelo que roda no meu próprio computador?',
          answer: 'Segundo a documentação do fabricante, sim: o ChatWise tem uma página do provedor Ollama, e a página Custom Provider cita o LM Studio entre as predefinições para qualquer serviço compatível com OpenAI ou Anthropic. O ChatWise em si não executa modelos; o modelo roda no programa que você conecta.',
          bullets: [
            'A página do Ollama do fabricante diz para instalar primeiro o Ollama e depois baixar um modelo, por exemplo deepseek-r1; não dá outros passos de configuração.',
            'A página Custom Provider diz que você informa uma chave de API e um endpoint e pode buscar a lista de modelos se o serviço oferecer um endpoint de modelos.',
            'O fabricante diz que, além das solicitações de chat ao seu provedor, seus dados ficam no dispositivo; um modelo em nuvem que você adicionar continua recebendo o que você enviar.',
            'O que um provedor faz com suas mensagens é algo que você deve verificar; isto não é aconselhamento jurídico.',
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
          label: 'Obter o ChatWise',
          anchor: 'get-it',
        },
        {
          label: 'Resumo rápido',
          anchor: 'at-a-glance',
        },
        {
          label: 'O que o ChatWise faz',
          anchor: 'what-is-chatwise',
        },
        {
          label: 'O que você precisa',
          anchor: 'requirements',
        },
        {
          label: 'O que pode usar o seu dispositivo',
          anchor: 'local-options',
        },
        {
          label: 'Para onde vão os seus dados',
          anchor: 'privacy',
        },
        {
          label: 'Planos e preços',
          anchor: 'pricing',
        },
        {
          label: 'Para quem serve',
          anchor: 'who-should-use',
        },
        {
          label: 'O que não conseguimos verificar',
          anchor: 'who-should-not-use',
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
          label: 'Leituras relacionadas',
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
              text: 'O ChatWise é um app de chat para desktop, para Mac e Windows, que, segundo o fabricante, guarda seus dados no dispositivo e envia as solicitações de chat ao provedor escolhido, com conexões documentadas com Ollama e LM Studio.',
            },
            {
              type: 'plain-terms',
              text: 'O ChatWise não inclui modelo. Segundo o fabricante, você adiciona suas próprias chaves de API ou assinaturas existentes, ou o aponta para um servidor local como Ollama ou LM Studio, e seus chats ficam em um banco de dados no seu computador.',
            },
          ],
          items: [
            'Híbrido, segundo o fabricante: é um cliente para os modelos que você conecta; um modelo local funciona pelo provedor Ollama documentado ou por um provedor personalizado, e um modelo em nuvem pela sua chave. A PromptQuorum não testou nada disso.',
            'Manutenção: a última versão com data que a PromptQuorum encontrou é a 0.10.8 do GitHub, de 19 de março de 2026; a página inicial oferece o download 26.4.0 sem data. Veja o aviso acima.',
            'Licença: nenhum código-fonte público encontrado; o repositório do fabricante no GitHub, chatwise-releases, contém versões e um README, e a PromptQuorum não encontrou código-fonte ali.',
            'Custo: o fabricante tem uma página de preços, que retornou um erro de servidor quando a PromptQuorum a consultou; por isso nenhum preço é informado aqui. Confira a página antes de comprar.',
            'Dados: segundo o fabricante, os chats ficam armazenados localmente; a política de privacidade diz que estatísticas de uso anônimas são enviadas, a menos que você recuse, e o DPA lista dados de conta, pagamento e licença processados nos servidores dele.',
            'Base: as páginas e a documentação do próprio fabricante, sem teste prático.',
          ],
          callouts: [
            {
              type: 'warning',
              text: 'Aviso de manutenção: a última versão com data que a PromptQuorum encontrou é a 0.10.8 do GitHub, de 19 de março de 2026, há mais de 180 dias, e o repositório do fabricante no GitHub não mostra nenhuma versão posterior. O projeto pode estar sem manutenção. Confira o site do fabricante antes de depender dele.',
            },
            {
              type: 'note',
              text: 'A PromptQuorum não instalou, testou nem auditou o ChatWise. As afirmações sobre armazenamento, privacidade e o que fica no seu dispositivo são do próprio fabricante. Chats podem conter dados pessoais de outras pessoas, e o texto enviado a um provedor em nuvem chega a esse provedor; o que ele faz com isso é algo que você deve verificar (não é aconselhamento jurídico).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'Obter o ChatWise',
          content: [
            '**O ChatWise é um download para desktop, para Mac e Windows; a PromptQuorum não encontrou código-fonte público.** Para as opções locais, você também instala o Ollama ou o LM Studio, segundo a documentação do fabricante.',
          ],
          columns: [
            'Item',
            'Link',
          ],
          rows: [
            {
              Item: 'Site',
              Link: '[chatwise.app](https://chatwise.app)',
            },
            {
              Item: 'Documentação',
              Link: '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              Item: 'Página do provedor Ollama',
              Link: '[documentação](https://docs.chatwise.app/ollama)',
            },
            {
              Item: 'Página Custom Provider',
              Link: '[documentação](https://docs.chatwise.app/custom-provider)',
            },
            {
              Item: 'Versões no GitHub',
              Link: '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              Item: 'Política de privacidade',
              Link: '[política de privacidade](https://chatwise.app/privacy)',
            },
            {
              Item: 'Acordo de processamento de dados',
              Link: '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              Item: 'Preços',
              Link: '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: 'Versão analisada: a página inicial oferece o download 26.4.0 sem data; a última versão com data que a PromptQuorum encontrou é a 0.10.8 do GitHub, de 19 de março de 2026. Segundo a documentação do fabricante, as versões a partir da 26.3.0 usam um número ano.mês.build. A PromptQuorum não baixou nem executou o produto.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: 'Resumo rápido',
          columns: [
            'Atributo',
            'ChatWise',
          ],
          rows: [
            {
              Atributo: 'Versão',
              ChatWise: '26.4.0 na página inicial (sem data); GitHub 0.10.8',
            },
            {
              Atributo: 'Última atualização',
              ChatWise: 'Versão do GitHub de 19 de março de 2026 (defasada)',
            },
            {
              Atributo: 'Licença',
              ChatWise: 'Nenhum código-fonte público encontrado (repositório do fabricante)',
            },
            {
              Atributo: 'Plataformas',
              ChatWise: 'Mac e Windows (README e documentação do fabricante)',
            },
            {
              Atributo: 'Processamento',
              ChatWise: 'Híbrido, segundo o fabricante (veja Para onde vão os seus dados)',
            },
            {
              Atributo: 'Modelos locais',
              ChatWise: 'Provedor Ollama e predefinição LM Studio (documentação)',
            },
            {
              Atributo: 'Preço',
              ChatWise: 'Não informado aqui; a página de preços não carregou',
            },
            {
              Atributo: 'Fabricante',
              ChatWise: 'Umida Inc., Delaware (segundo o DPA)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'O que o ChatWise faz',
          content: [
            '**Segundo o fabricante, o ChatWise é um app de chat para desktop que se conecta a qualquer LLM, com chat sobre áudio, PDF, imagens e arquivos de texto, busca na web, artefatos e ferramentas MCP.** A página inicial cita GPT-4, Claude e Gemini como exemplos e diz que você pode usar suas próprias chaves de API ou suas assinaturas existentes do GitHub Copilot e do Claude.',
            'A documentação do fabricante diz que o app de desktop foi reescrito em Electron a partir da versão 26.3.0 e acrescenta um modo agente, uma ferramenta de busca e leitura na web, além de backup e exportação. Segundo a página de migração, é preciso entrar de novo na conta depois de atualizar da linha v0 anterior.',
            'Esta análise cobre as funções de chat e quais partes podem usar um modelo no seu próprio dispositivo. Funções de conta, sincronização e licença ficam fora do escopo.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: 'O que você precisa',
          content: [
            '**As opções locais precisam de um programa separado, o Ollama ou o LM Studio, que você instala e preenche com modelos, segundo a documentação do fabricante.** As páginas lidas não indicam requisitos de hardware para o próprio ChatWise.',
          ],
          columns: [
            'Item',
            'Segundo o fabricante',
          ],
          rows: [
            {
              Item: 'Mac',
              'Segundo o fabricante': 'macOS; pasta de dados em Library/Application Support',
            },
            {
              Item: 'Windows',
              'Segundo o fabricante': 'Windows; pasta de dados em %APPDATA%',
            },
            {
              Item: 'Opção Ollama',
              'Segundo o fabricante': 'Ollama instalado, modelo baixado (documentação)',
            },
            {
              Item: 'Opção LM Studio',
              'Segundo o fabricante': 'Predefinição na página Custom Provider',
            },
            {
              Item: 'Hardware para modelos',
              'Segundo o fabricante': 'Não indicado nas páginas lidas',
            },
          ],
          note: 'A página do Ollama cita o modelo de exemplo deepseek-r1 e nenhum requisito de memória ou processador, então o tamanho do modelo e o seu hardware decidem o que é prático; a PromptQuorum não testou nada. O README cita macOS e Windows; as páginas lidas não indicam versões mínimas.',
        },
        localOptions: {
          id: 'local-options',
          title: 'O que pode usar o seu dispositivo',
          content: [
            '**Segundo o fabricante, dois caminhos documentados envolvem a sua própria máquina: o provedor Ollama e o provedor personalizado, que tem uma predefinição para o LM Studio.** O ChatWise em si não executa modelo; o modelo roda no programa que você conecta.',
          ],
          columns: [
            'Opção',
            'O que o fabricante diz',
          ],
          rows: [
            {
              'Opção': 'Provedor Ollama',
              'O que o fabricante diz': 'Doc.: instalar o Ollama, baixar modelo como deepseek-r1',
            },
            {
              'Opção': 'Predefinição LM Studio',
              'O que o fabricante diz': 'Custom Provider cita o LM Studio entre as predefinições',
            },
            {
              'Opção': 'Provedor personalizado',
              'O que o fabricante diz': 'Qualquer serviço compatível OpenAI/Anthropic, chave, endpoint',
            },
            {
              'Opção': 'Armazenamento local',
              'O que o fabricante diz': 'Início: dados locais, solicitações ao provedor',
            },
          ],
          items: [
            '**Ollama.** A página da documentação diz para instalar primeiro o Ollama e depois os modelos; não descreve como a conexão é feita, então a PromptQuorum não consegue dizer como a configuração funciona.',
            '**Provedor personalizado.** Segundo o fabricante, você abre Configurações, depois Provedores, clica no mais, escolhe uma predefinição ou configuração própria, informa chave e endpoint e adiciona os modelos à mão ou os busca.',
            '**Sem internet.** O README do repositório do fabricante no GitHub diz que funciona totalmente offline, exceto com modelos que exigem uma API externa; esse README é anterior à linha de versões atual, e a PromptQuorum não testou o uso offline.',
          ],
          note: 'O fabricante não diz quais modelos locais funcionam bem no ChatWise, e a PromptQuorum não testou nenhum. Se o Ollama ou o LM Studio contam por si só como IA local é tratado na [análise do Ollama](/pt/power-local-llm/ollama-review) e na [análise do LM Studio](/pt/power-local-llm/lm-studio-review).',
        },
        privacy: {
          id: 'privacy',
          title: 'Para onde vão os seus dados',
          content: [
            '**Segundo a página inicial do fabricante, todos os seus dados são armazenados localmente e nunca saem do seu dispositivo, exceto para enviar solicitações de chat ao seu provedor de LLM.** A PromptQuorum não inspecionou o tráfego de rede nem o produto.',
          ],
          items: [
            'A política de privacidade do fabricante diz que as chaves de API e credenciais dos provedores ficam em um banco SQLite local e são enviadas apenas ao provedor de IA quando você usa um modelo.',
            'A mesma política diz que estatísticas de uso anônimas, como nome do modelo, tamanho da tela, idioma do dispositivo e algumas ações, são enviadas, a menos que você recuse em Configurações, Avançado, Privacidade.',
            'O DPA do fabricante diz que o app de desktop armazena e processa dados no seu dispositivo, enquanto os serviços do site (dados de conta, pagamento e licença) são processados nos servidores dele, com hospedagem nos Estados Unidos.',
            'O DPA do fabricante nomeia a Umida Inc., uma empresa de Delaware, como operadora do ChatWise.',
            'A documentação do fabricante diz que um serviço de encaminhamento opcional em ai-proxy.chatwise.app repassa solicitações a alguns provedores e não coleta dados; a PromptQuorum não conseguiu verificar isso.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'Sua responsabilidade: chats e arquivos enviados podem conter dados pessoais de outras pessoas, e qualquer provedor em nuvem que você adicionar processa o que você envia conforme os próprios termos. Um modelo local que você conecta só mantém as solicitações na sua máquina se esse programa o fizer, algo que o fabricante não documenta. Verifique cada provedor antes de enviar material confidencial. Isto não é aconselhamento jurídico.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'Planos e preços',
          content: [
            '**O fabricante tem uma página de preços, mas ela retornou um erro de servidor quando a PromptQuorum a consultou em 24 de dezembro de 2026, por isso esta análise não informa preço.** Confira os planos atuais em [chatwise.app/pricing](https://chatwise.app/pricing) antes de comprar.',
          ],
          items: [
            'O DPA do fabricante menciona status da assinatura, chaves de licença e processamento de pagamentos no site, o que sugere um produto pago, mas a PromptQuorum não conseguiu ler os planos.',
            'Segundo o fabricante, você usa suas próprias chaves de API, então o uso de um modelo em nuvem é cobrado por esse provedor, não pelo ChatWise.',
            'Se as opções de Ollama e de provedor personalizado exigem um plano pago não consta nas páginas de documentação lidas e não está confirmado.',
          ],
          note: 'Preço, teste e condições de reembolso não são citados aqui porque não puderam ser lidos nas páginas do próprio fabricante.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'Para quem serve',
          items: [
            '**Pessoas que usam vários provedores de IA** e querem um único app de desktop para eles, com suas próprias chaves de API ou assinaturas existentes, segundo o fabricante.',
            '**Pessoas que já usam Ollama ou LM Studio** e querem experimentar um app de chat por cima, pelos provedores documentados.',
            '**Pessoas que se importam com onde os chats ficam guardados** e aceitam a afirmação do fabricante de que os dados de chat ficam no dispositivo, com as ressalvas acima.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'O que não conseguimos verificar',
          items: [
            '**Comportamento real.** A PromptQuorum não instalou nem executou o produto, então a qualidade do chat, a velocidade e a estabilidade com modelos em nuvem ou locais não estão confirmadas.',
            '**Afirmações do fabricante.** O que se diz sobre armazenamento local, o que é enviado e o serviço de encaminhamento vem do próprio fabricante; nada foi testado nem auditado.',
            '**Manutenção.** A última versão com data é de 19 de março de 2026; se existem versões mais novas além do download 26.4.0 sem data não está confirmado.',
            '**Preço.** A página de preços não pôde ser lida, então planos, teste e reembolso são desconhecidos.',
            '**Configuração de Ollama e LM Studio.** As páginas de documentação lidas não dão passos de conexão, então como funciona na prática não está confirmado.',
            '**Código.** A PromptQuorum não encontrou código-fonte público, então o código não pode ser inspecionado.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise versus alternativas',
          columns: [
            'App',
            'Plataformas',
            'Preço / licença',
            'Diferença principal',
          ],
          rows: [
            {
              App: 'ChatWise',
              Plataformas: 'Mac, Windows',
              'Preço / licença': 'Preços não lidos / sem código público',
              'Diferença principal': 'Cliente para suas chaves, Ollama e provedores próprios',
            },
            {
              App: '[Witsy](/pt/power-local-llm/witsy-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Listado como grátis / AGPL 3.0',
              'Diferença principal': 'Cliente de código aberto para Ollama, LM Studio e nuvem',
            },
            {
              App: '[Msty](/pt/power-local-llm/msty-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Listado como freemium / fechado',
              'Diferença principal': 'Chat de desktop com motor próprio e provedores externos',
            },
            {
              App: '[Jan](/pt/power-local-llm/jan-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Listado como grátis / Apache 2.0 (variante)',
              'Diferença principal': 'App de chat de código aberto com motor integrado',
            },
            {
              App: '[LM Studio](/pt/power-local-llm/lm-studio-review)',
              Plataformas: 'Mac, Windows, Linux',
              'Preço / licença': 'Listado como grátis / proprietário',
              'Diferença principal': 'Navegador de modelos, chat e servidor local em um app',
            },
          ],
          note: 'Esses apps se sobrepõem, mas diferem em motor, licença e plataformas, então são vizinhos e não substitutos diretos. Confirme o preço, a licença e as plataformas atuais de cada um na página própria.',
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O ChatWise executa modelos no meu computador?',
              a: 'Segundo o fabricante, não: o ChatWise é um cliente de chat. A documentação descreve a conexão de um provedor Ollama e de um provedor personalizado com predefinição do LM Studio, em que o modelo roda nesse outro programa. A PromptQuorum não testou nenhum dos dois.',
            },
            {
              q: 'Como uso o Ollama com o ChatWise?',
              a: 'A página do Ollama na documentação do fabricante diz para instalar primeiro o Ollama e depois baixar os modelos desejados, por exemplo deepseek-r1. A página não dá outros passos de conexão; consulte a documentação e a página Custom Provider.',
            },
            {
              q: 'Onde fica guardado meu histórico de chat?',
              a: 'Segundo a documentação de backup do fabricante, os dados ficam armazenados localmente: no Mac em Library/Application Support/app.chatwise e no Windows em %APPDATA%\\app.chatwise, em um arquivo de banco de dados e uma pasta de arquivos. A PromptQuorum não verificou isso.',
            },
            {
              q: 'O ChatWise envia algo para os próprios servidores?',
              a: 'Segundo a política de privacidade do fabricante, estatísticas de uso anônimas são enviadas, a menos que você recuse nas configurações do app, e segundo o DPA, dados de conta, pagamento e licença são processados nos servidores dele. As solicitações de chat vão ao provedor que você escolher.',
            },
            {
              q: 'Quanto custa o ChatWise?',
              a: 'A PromptQuorum não conseguiu ler a página de preços do fabricante em 24 de dezembro de 2026 porque ela retornou um erro de servidor, então nenhum preço é informado aqui. Confira chatwise.app/pricing.',
            },
            {
              q: 'O ChatWise é de código aberto?',
              a: 'Não, até onde a PromptQuorum conseguiu verificar. O repositório do fabricante no GitHub, chatwise-releases, contém versões e um README; a PromptQuorum não encontrou código-fonte ali.',
            },
            {
              q: 'O ChatWise ainda é atualizado?',
              a: 'A última versão com data que a PromptQuorum encontrou é a 0.10.8 do GitHub, de 19 de março de 2026. A página inicial oferece o download 26.4.0 sem data. O projeto pode estar sem manutenção; verifique antes de depender dele.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'Veredito',
          content: [
            'O ChatWise serve a quem quer um app de chat para desktop com vários provedores de IA, com chaves ou assinaturas próprias, e que talvez conecte Ollama ou LM Studio pelos provedores documentados.',
            'As ressalvas: não inclui modelo, a página de preços não pôde ser lida, os passos para conectar modelos locais são escassos na documentação, a última versão com data é de 19 de março de 2026, a PromptQuorum não encontrou código-fonte público e não testou nenhuma afirmação do fabricante.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Página inicial do ChatWise](https://chatwise.app) — recursos, afirmação sobre armazenamento, download 26.4.0.',
            '[Página de documentação do Ollama](https://docs.chatwise.app/ollama) — o provedor Ollama.',
            '[Página de documentação Custom Provider](https://docs.chatwise.app/custom-provider) — predefinições incluindo LM Studio, endpoints e modelos.',
            '[Migrar para a v26](https://docs.chatwise.app/migrate-to-v26) — formato de versão e reescrita em Electron.',
            '[Backup e exportação](https://docs.chatwise.app/backup-and-export) e [Proxy](https://docs.chatwise.app/proxy) — pastas de dados e serviço de encaminhamento.',
            '[Política de privacidade](https://chatwise.app/privacy) e [DPA](https://chatwise.app/legal/dpa) — dados armazenados, estatísticas de uso, operadora.',
            '[Versões no GitHub](https://github.com/egoist/chatwise-releases/releases) — versão 0.10.8 de 19 de março de 2026 e o README.',
            '[Página de preços](https://chatwise.app/pricing) — retornou um erro de servidor na consulta.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ambiente de execução ao qual a documentação do fabricante se conecta.',
            '[Análise do Witsy](/pt/power-local-llm/witsy-review) — um cliente de desktop de código aberto para Ollama e provedores em nuvem.',
            '[Análise do Msty](/pt/power-local-llm/msty-review) — um app de chat de desktop com motor próprio.',
            '[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — o app por trás da predefinição da página Custom Provider.',
            '[Diretório de apps de IA local](/pt/power-local-llm/local-llm-software-directory) — mais ferramentas de IA local.',
          ],
        },
      },
    },
  ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-ar.webp',
      title: 'مراجعة ChatWise: تطبيق دردشة لسطح المكتب بمفاتيح API الخاصة بك ومزوّد Ollama',
      seoTitle: 'مراجعة ChatWise: Ollama ومزوّدون مخصّصون',
      intro: 'ChatWise تطبيق دردشة لسطح المكتب يعمل على Mac وWindows. بحسب الشركة المطوّرة، تستخدم مفاتيح API الخاصة بك أو اشتراكاتك الحالية، وتُخزَّن كل بيانات الدردشة على جهازك باستثناء الطلبات المرسلة إلى مزوّد النماذج؛ كما تصف وثائقه مزوّد Ollama ومزوّدًا مخصّصًا بإعداد جاهز لـ LM Studio. تستند هذه المراجعة إلى صفحات الشركة نفسها؛ ولم تثبّت PromptQuorum المنتج ولم تختبره.',
      metaDescription: 'مراجعة ChatWise: تطبيق دردشة لسطح المكتب. بحسب الشركة تبقى البيانات على جهازك عدا الطلبات إلى مزوّدك؛ Ollama وLM Studio موثّقان.',
      twitterDescription: 'مراجعة ChatWise: بحسب الشركة تُخزَّن الدردشات على جهازك وتذهب الطلبات إلى المزوّد الذي تختاره؛ الوثائق تصف Ollama وLM Studio. أسئلة مفتوحة.',
      audience: 'من يريد تطبيق دردشة لسطح المكتب لعدة مزوّدي ذكاء اصطناعي ويرغب قبل التثبيت في معرفة أي أجزاء من ChatWise تبقى على الجهاز بحسب الشركة، وأيها يرسل طلبات إلى مزوّد، وكيف يمكن ربط نموذج على جهازه الخاص.',
      readTime: '9 دقائق للقراءة',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'مراجعة ChatWise',
      targetKeywords: [
        'مراجعة chatwise',
        'chatwise ollama',
        'chatwise lm studio',
        'خصوصية chatwise',
        'نماذج chatwise المحلية',
        'مزوّد مخصّص chatwise',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise تطبيق دردشة لسطح المكتب يعمل على Mac وWindows ولم تجد PromptQuorum له شيفرة مصدرية عامة؛ وبحسب الشركة يخزّن بياناتك على جهازك ولا يرسل إلا طلبات الدردشة إلى مزوّد النماذج الذي تختاره، وتصف وثائقه مزوّد Ollama ومزوّدًا مخصّصًا متوافقًا مع OpenAI بإعداد جاهز لـ LM Studio.** أحدث إصدار مؤرَّخ وجدته PromptQuorum هو الإصدار 0.10.8 على GitHub بتاريخ 19 مارس 2026، لذا قد يكون المشروع بلا صيانة. لم تثبّته PromptQuorum ولم تختبره؛ وكل ما هنا مأخوذ من صفحات الشركة.',
      quickAnswerTop: {
        ar: {
          question: 'هل يستطيع ChatWise الدردشة مع نموذج يعمل على جهازي؟',
          answer: 'بحسب وثائق الشركة، نعم: لدى ChatWise صفحة لمزوّد Ollama، وتذكر صفحة Custom Provider أن LM Studio ضمن الإعدادات الجاهزة لأي خدمة متوافقة مع OpenAI أو Anthropic. ChatWise نفسه لا يشغّل النماذج؛ فالنموذج يعمل في البرنامج الذي تربطه به.',
          bullets: [
            'تقول صفحة Ollama لدى الشركة أن تثبّت Ollama أولًا ثم تنزّل نموذجًا، مثل deepseek-r1؛ ولا تذكر خطوات إعداد أخرى.',
            'تقول صفحة Custom Provider إنك تدخل مفتاح API ونقطة النهاية ويمكنك جلب قائمة النماذج إذا كانت الخدمة توفّر نقطة نهاية للنماذج.',
            'تقول الشركة إن بياناتك تبقى على جهازك باستثناء طلبات الدردشة إلى مزوّدك؛ أما النموذج السحابي الذي تضيفه فيتلقّى ما ترسله إليه.',
            'ما يفعله المزوّد برسائلك عليك أنت التحقق منه؛ وهذا ليس استشارة قانونية.',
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
          label: 'الحصول على ChatWise',
          anchor: 'get-it',
        },
        {
          label: 'نظرة سريعة',
          anchor: 'at-a-glance',
        },
        {
          label: 'ماذا يفعل ChatWise',
          anchor: 'what-is-chatwise',
        },
        {
          label: 'ما الذي تحتاجه',
          anchor: 'requirements',
        },
        {
          label: 'ما الذي يمكنه استخدام جهازك',
          anchor: 'local-options',
        },
        {
          label: 'أين تذهب بياناتك',
          anchor: 'privacy',
        },
        {
          label: 'الخطط والأسعار',
          anchor: 'pricing',
        },
        {
          label: 'لمن يناسب',
          anchor: 'who-should-use',
        },
        {
          label: 'ما لم نستطع التحقق منه',
          anchor: 'who-should-not-use',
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
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'ChatWise تطبيق دردشة لسطح المكتب على Mac وWindows يخزّن بياناتك على الجهاز بحسب الشركة ويرسل طلبات الدردشة إلى المزوّد الذي تختاره، مع اتصالات موثّقة بـ Ollama وLM Studio.',
            },
            {
              type: 'plain-terms',
              text: 'لا يتضمن ChatWise نموذجًا. بحسب الشركة، تضيف مفاتيح API الخاصة بك أو اشتراكاتك الحالية، أو توجّهه إلى خادم محلي مثل Ollama أو LM Studio، وتبقى دردشاتك في قاعدة بيانات على حاسوبك.',
            },
          ],
          items: [
            'هجين بحسب الشركة: هو عميل للنماذج التي تربطها به؛ يعمل النموذج المحلي عبر مزوّد Ollama الموثّق أو مزوّد مخصّص، ويعمل النموذج السحابي بمفتاحك. لم تختبر PromptQuorum أيًّا من ذلك.',
            'الصيانة: أحدث إصدار مؤرَّخ وجدته PromptQuorum هو الإصدار 0.10.8 على GitHub بتاريخ 19 مارس 2026؛ وتعرض الصفحة الرئيسية تنزيل 26.4.0 دون تاريخ. انظر التحذير أعلاه.',
            'الترخيص: لم يُعثر على شيفرة مصدرية عامة؛ يحتوي مستودع الشركة على GitHub، chatwise-releases، على إصدارات وملف README، ولم تجد PromptQuorum فيه شيفرة مصدرية.',
            'التكلفة: لدى الشركة صفحة أسعار أعادت خطأ في الخادم عندما فحصتها PromptQuorum، لذلك لا يُذكر سعر هنا؛ راجع الصفحة قبل الشراء.',
            'البيانات: تقول الشركة إن الدردشات تُخزَّن محليًا؛ وتقول سياسة الخصوصية إن إحصاءات استخدام مجهولة تُرسل ما لم تَرفض، ويذكر اتفاق معالجة البيانات لديها بيانات الحساب والدفع والترخيص التي تُعالج على خوادمها.',
            'الأساس: صفحات الشركة ووثائقها، دون اختبار عملي.',
          ],
          callouts: [
            {
              type: 'warning',
              text: 'تحذير صيانة: أحدث إصدار مؤرَّخ وجدته PromptQuorum هو الإصدار 0.10.8 على GitHub بتاريخ 19 مارس 2026، أي قبل أكثر من 180 يومًا، ولا يُظهر مستودع الشركة على GitHub إصدارًا أحدث. قد يكون المشروع بلا صيانة. راجع موقع الشركة قبل الاعتماد عليه.',
            },
            {
              type: 'note',
              text: 'لم تثبّت PromptQuorum تطبيق ChatWise ولم تختبره ولم تدقّقه. ما يُقال عن التخزين والخصوصية وما يبقى على جهازك هو من الشركة نفسها. قد تحتوي الدردشات على بيانات شخصية لأشخاص آخرين، والنص المرسل إلى مزوّد سحابي يصل إلى ذلك المزوّد؛ وما يفعله به عليك التحقق منه (ليست استشارة قانونية).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'الحصول على ChatWise',
          content: [
            '**ChatWise تنزيل لسطح المكتب يعمل على Mac وWindows؛ ولم تجد PromptQuorum شيفرة مصدرية عامة.** وللخيارات المحلية تثبّت أيضًا Ollama أو LM Studio بحسب وثائق الشركة.',
          ],
          columns: [
            'العنصر',
            'الرابط',
          ],
          rows: [
            {
              'العنصر': 'الموقع',
              'الرابط': '[chatwise.app](https://chatwise.app)',
            },
            {
              'العنصر': 'الوثائق',
              'الرابط': '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              'العنصر': 'صفحة مزوّد Ollama',
              'الرابط': '[الوثائق](https://docs.chatwise.app/ollama)',
            },
            {
              'العنصر': 'صفحة Custom Provider',
              'الرابط': '[الوثائق](https://docs.chatwise.app/custom-provider)',
            },
            {
              'العنصر': 'إصدارات GitHub',
              'الرابط': '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              'العنصر': 'سياسة الخصوصية',
              'الرابط': '[سياسة الخصوصية](https://chatwise.app/privacy)',
            },
            {
              'العنصر': 'اتفاق معالجة البيانات',
              'الرابط': '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              'العنصر': 'الأسعار',
              'الرابط': '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: 'الإصدار المراجَع: تعرض الصفحة الرئيسية تنزيل 26.4.0 دون تاريخ؛ وأحدث إصدار مؤرَّخ وجدته PromptQuorum هو 0.10.8 على GitHub بتاريخ 19 مارس 2026. بحسب وثائق الشركة، تستخدم الإصدارات من 26.3.0 رقمًا بصيغة سنة.شهر.بناء. لم تنزّل PromptQuorum المنتج ولم تشغّله.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: 'نظرة سريعة',
          columns: [
            'السمة',
            'ChatWise',
          ],
          rows: [
            {
              'السمة': 'الإصدار',
              ChatWise: '26.4.0 في الصفحة الرئيسية (دون تاريخ)؛ GitHub 0.10.8',
            },
            {
              'السمة': 'آخر تحديث',
              ChatWise: 'إصدار GitHub بتاريخ 19 مارس 2026 (قديم)',
            },
            {
              'السمة': 'الترخيص',
              ChatWise: 'لم يُعثر على شيفرة عامة (مستودع الشركة)',
            },
            {
              'السمة': 'المنصات',
              ChatWise: 'Mac وWindows (README ووثائق الشركة)',
            },
            {
              'السمة': 'المعالجة',
              ChatWise: 'هجين بحسب الشركة (انظر أين تذهب بياناتك)',
            },
            {
              'السمة': 'النماذج المحلية',
              ChatWise: 'مزوّد Ollama وإعداد LM Studio الجاهز (الوثائق)',
            },
            {
              'السمة': 'السعر',
              ChatWise: 'غير مذكور هنا؛ لم تُحمَّل صفحة الأسعار',
            },
            {
              'السمة': 'الشركة',
              ChatWise: 'Umida Inc.، ديلاوير (بحسب DPA)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'ماذا يفعل ChatWise',
          content: [
            '**بحسب الشركة، ChatWise تطبيق دردشة لسطح المكتب يتصل بأي LLM، مع دردشة حول الصوت وملفات PDF والصور والملفات النصية، وبحث على الويب، وعناصر Artifacts، وأدوات MCP.** تذكر صفحته الرئيسية GPT-4 وClaude وGemini أمثلةً، وتقول إنه يمكنك استخدام مفاتيح API الخاصة بك أو اشتراكات GitHub Copilot وClaude الحالية.',
            'تقول وثائق الشركة إن تطبيق سطح المكتب أُعيدت كتابته بـ Electron منذ الإصدار 26.3.0، وأضاف وضع الوكيل وأداة بحث وجلب من الويب والنسخ الاحتياطي والتصدير. وبحسب صفحة الترحيل، يلزم تسجيل الدخول مجددًا بعد الترقية من خط v0 القديم.',
            'تغطي هذه المراجعة ميزات الدردشة وأي الأجزاء يمكنها استخدام نموذج على جهازك. أما ميزات الحساب والمزامنة والترخيص فخارج نطاقها.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: 'ما الذي تحتاجه',
          content: [
            '**تحتاج الخيارات المحلية إلى برنامج منفصل، هو Ollama أو LM Studio، تثبّته وتملؤه بالنماذج، بحسب وثائق الشركة.** ولا تذكر الصفحات المقروءة متطلبات عتاد لـ ChatWise نفسه.',
          ],
          columns: [
            'العنصر',
            'بحسب الشركة',
          ],
          rows: [
            {
              'العنصر': 'Mac',
              'بحسب الشركة': 'macOS؛ مجلد البيانات تحت Library/Application Support',
            },
            {
              'العنصر': 'Windows',
              'بحسب الشركة': 'Windows؛ مجلد البيانات تحت %APPDATA%',
            },
            {
              'العنصر': 'خيار Ollama',
              'بحسب الشركة': 'تثبيت Ollama وتنزيل نموذج (صفحة الوثائق)',
            },
            {
              'العنصر': 'خيار LM Studio',
              'بحسب الشركة': 'إعداد جاهز في صفحة Custom Provider',
            },
            {
              'العنصر': 'عتاد النماذج',
              'بحسب الشركة': 'غير مذكور في الصفحات المقروءة',
            },
          ],
          note: 'تذكر صفحة Ollama النموذج المثال deepseek-r1 ولا تذكر متطلبات للذاكرة أو المعالج، لذا يحدد حجم النموذج وعتادك ما هو عملي؛ ولم تختبر PromptQuorum شيئًا من ذلك. يذكر README نظامي macOS وWindows؛ ولا تذكر الصفحات المقروءة حدًّا أدنى للإصدارات.',
        },
        localOptions: {
          id: 'local-options',
          title: 'ما الذي يمكنه استخدام جهازك',
          content: [
            '**بحسب الشركة، يشمل جهازك الخاص طريقان موثّقان: مزوّد Ollama والمزوّد المخصّص الذي له إعداد جاهز لـ LM Studio.** ChatWise نفسه لا يشغّل نموذجًا؛ فالنموذج يعمل في البرنامج الذي تربطه به.',
          ],
          columns: [
            'الخيار',
            'ما تقوله الشركة',
          ],
          rows: [
            {
              'الخيار': 'مزوّد Ollama',
              'ما تقوله الشركة': 'الوثائق: ثبّت Ollama ونزّل نموذجًا مثل deepseek-r1',
            },
            {
              'الخيار': 'إعداد LM Studio',
              'ما تقوله الشركة': 'Custom Provider يذكر LM Studio بين الإعدادات',
            },
            {
              'الخيار': 'مزوّد مخصّص',
              'ما تقوله الشركة': 'أي خدمة متوافقة مع OpenAI/Anthropic، مفتاح ونقطة نهاية',
            },
            {
              'الخيار': 'تخزين محلي',
              'ما تقوله الشركة': 'الرئيسية: البيانات محلية والطلبات إلى المزوّد',
            },
          ],
          items: [
            '**Ollama.** تقول صفحة الوثائق أن تثبّت Ollama أولًا ثم النماذج؛ ولا تصف كيف يُنشأ الاتصال، لذلك لا تستطيع PromptQuorum بيان كيف يجري الإعداد.',
            '**المزوّد المخصّص.** بحسب الشركة، تفتح الإعدادات ثم المزوّدين، وتنقر على علامة الجمع، وتختار إعدادًا جاهزًا أو مخصّصًا، وتدخل المفتاح ونقطة النهاية، ثم تضيف النماذج يدويًا أو تجلبها.',
            '**دون إنترنت.** يقول README في مستودع الشركة على GitHub إنه يعمل دون اتصال تمامًا باستثناء النماذج التي تحتاج واجهة API خارجية؛ وهذا README أقدم من خط الإصدارات الحالي، ولم تختبر PromptQuorum الاستخدام دون اتصال.',
          ],
          note: 'لا تذكر الشركة أي النماذج المحلية تعمل جيدًا في ChatWise، ولم تختبر PromptQuorum أيًّا منها. وهل يُعدّ Ollama أو LM Studio نفسهما ذكاءً اصطناعيًا محليًا تتناوله [مراجعة Ollama](/ar/power-local-llm/ollama-review) و[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review).',
        },
        privacy: {
          id: 'privacy',
          title: 'أين تذهب بياناتك',
          content: [
            '**بحسب الصفحة الرئيسية للشركة، تُخزَّن كل بياناتك محليًا ولا تغادر جهازك أبدًا، باستثناء إرسال طلبات الدردشة إلى مزوّد LLM الخاص بك.** لم تفحص PromptQuorum حركة الشبكة ولا المنتج.',
          ],
          items: [
            'تقول سياسة الخصوصية لدى الشركة إن مفاتيح API وبيانات اعتماد المزوّدين تُحفظ في قاعدة بيانات SQLite محلية ولا تُرسل إلا إلى مزوّد الذكاء الاصطناعي عند استخدامك نموذجًا.',
            'وتقول السياسة نفسها إن إحصاءات استخدام مجهولة، مثل اسم النموذج وحجم الشاشة ولغة الجهاز وبعض الإجراءات، تُرسل ما لم تَرفض ذلك من الإعدادات ثم متقدم ثم الخصوصية.',
            'يقول اتفاق معالجة البيانات لدى الشركة إن تطبيق سطح المكتب يخزّن البيانات ويعالجها على جهازك، بينما تُعالج خدمات الموقع (بيانات الحساب والدفع والترخيص) على خوادمها، مع استضافة في الولايات المتحدة.',
            'يسمّي اتفاق معالجة البيانات لدى الشركة Umida Inc.، وهي شركة مسجّلة في ديلاوير، مشغّلةً لـ ChatWise.',
            'تقول وثائق الشركة إن خدمة إعادة توجيه اختيارية على ai-proxy.chatwise.app تمرّر الطلبات إلى بعض المزوّدين ولا تجمع بيانات؛ ولم تستطع PromptQuorum التحقق من ذلك.',
          ],
          callouts: [
            {
              type: 'note',
              text: 'مسؤوليتك: قد تحتوي الدردشات والملفات المرفوعة على بيانات شخصية لأشخاص آخرين، ويعالج أي مزوّد سحابي تضيفه ما ترسله وفق شروطه الخاصة. والنموذج المحلي الذي تربطه يُبقي الطلبات على جهازك فقط إذا كان ذلك البرنامج يفعل ذلك، وهو ما لا توثّقه الشركة. تحقّق من كل مزوّد قبل إرسال مواد سرّية. وهذه ليست استشارة قانونية.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: 'الخطط والأسعار',
          content: [
            '**لدى الشركة صفحة أسعار، لكنها أعادت خطأ في الخادم عندما فحصتها PromptQuorum في 24 ديسمبر 2026، لذلك لا تذكر هذه المراجعة سعرًا.** راجع [chatwise.app/pricing](https://chatwise.app/pricing) لمعرفة الخطط الحالية قبل الشراء.',
          ],
          items: [
            'يذكر اتفاق معالجة البيانات لدى الشركة حالة الاشتراك ومفاتيح الترخيص ومعالجة الدفع على موقعها، مما يوحي بمنتج مدفوع، لكن PromptQuorum لم تستطع قراءة الخطط.',
            'بحسب الشركة، تستخدم مفاتيح API الخاصة بك، فيُحاسَب استخدام النموذج السحابي من ذلك المزوّد لا من ChatWise.',
            'هل تحتاج خيارات Ollama والمزوّد المخصّص إلى خطة مدفوعة لم يرد في صفحات الوثائق المقروءة، وهو غير مؤكد.',
          ],
          note: 'لا تُذكر هنا أسعار ولا فترة تجربة ولا شروط استرداد لأنه لم يمكن قراءتها من صفحات الشركة نفسها.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: 'لمن يناسب',
          items: [
            '**من يستخدمون عدة مزوّدين للذكاء الاصطناعي** ويريدون تطبيقًا واحدًا لسطح المكتب لهم، بمفاتيح API الخاصة بهم أو اشتراكاتهم الحالية، بحسب الشركة.',
            '**من يشغّلون Ollama أو LM Studio بالفعل** ويريدون تجربة تطبيق دردشة فوقهما عبر المزوّدين الموثّقين.',
            '**من يهتمون بمكان تخزين دردشاتهم** ويقبلون قول الشركة إن بيانات الدردشة تبقى على الجهاز، مع التحفظات المذكورة أعلاه.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: 'ما لم نستطع التحقق منه',
          items: [
            '**السلوك الفعلي.** لم تثبّت PromptQuorum المنتج ولم تشغّله، لذلك فإن جودة الدردشة وسرعتها واستقرارها مع النماذج السحابية أو المحلية غير مؤكدة.',
            '**ادعاءات الشركة.** ما يُقال عن التخزين المحلي وما يُرسل وخدمة إعادة التوجيه هو من الشركة نفسها؛ ولم يُختبر أو يُدقَّق أي منه.',
            '**الصيانة.** أحدث إصدار مؤرَّخ هو 19 مارس 2026؛ وهل توجد إصدارات أحدث غير تنزيل 26.4.0 دون تاريخ غير مؤكد.',
            '**السعر.** تعذّرت قراءة صفحة الأسعار، فالخطط والتجربة والاسترداد غير معروفة.',
            '**إعداد Ollama وLM Studio.** لا تذكر صفحات الوثائق المقروءة خطوات اتصال، لذلك فإن كيفية العمل عمليًا غير مؤكدة.',
            '**الشيفرة.** لم تجد PromptQuorum شيفرة مصدرية عامة، فلا يمكن فحص الشيفرة.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise مقابل البدائل',
          columns: [
            'التطبيق',
            'المنصات',
            'السعر / الترخيص',
            'الفرق الرئيسي',
          ],
          rows: [
            {
              'التطبيق': 'ChatWise',
              'المنصات': 'Mac، Windows',
              'السعر / الترخيص': 'الأسعار غير مقروءة / بلا شيفرة عامة',
              'الفرق الرئيسي': 'عميل لمفاتيحك وOllama ومزوّدين مخصّصين',
            },
            {
              'التطبيق': '[Witsy](/ar/power-local-llm/witsy-review)',
              'المنصات': 'Mac، Windows، Linux',
              'السعر / الترخيص': 'مدرج كمجاني / AGPL 3.0',
              'الفرق الرئيسي': 'عميل مفتوح المصدر لـ Ollama وLM Studio والسحابة',
            },
            {
              'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
              'المنصات': 'Mac، Windows، Linux',
              'السعر / الترخيص': 'مدرج كمجاني جزئيًا / مغلق',
              'الفرق الرئيسي': 'دردشة سطح مكتب بمحرك خاص ومزوّدين خارجيين',
            },
            {
              'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
              'المنصات': 'Mac، Windows، Linux',
              'السعر / الترخيص': 'مدرج كمجاني / Apache 2.0 (نسخة معدّلة)',
              'الفرق الرئيسي': 'تطبيق دردشة مفتوح المصدر بمحرك مدمج',
            },
            {
              'التطبيق': '[LM Studio](/ar/power-local-llm/lm-studio-review)',
              'المنصات': 'Mac، Windows، Linux',
              'السعر / الترخيص': 'مدرج كمجاني / ملكي',
              'الفرق الرئيسي': 'متصفح نماذج ودردشة وخادم محلي في تطبيق واحد',
            },
          ],
          note: 'تتداخل هذه التطبيقات لكنها تختلف في المحرك والترخيص والمنصات، فهي بدائل مجاورة لا بدائل مباشرة. تحقق من السعر والترخيص والمنصات الحالية لكل منها في صفحته.',
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'هل يشغّل ChatWise نماذج على حاسوبي؟',
              a: 'بحسب الشركة، لا: ChatWise عميل دردشة. تصف وثائقه ربط مزوّد Ollama ومزوّد مخصّص بإعداد جاهز لـ LM Studio، حيث يعمل النموذج في ذلك البرنامج الآخر. لم تختبر PromptQuorum أيًّا منهما.',
            },
            {
              q: 'كيف أستخدم Ollama مع ChatWise؟',
              a: 'تقول صفحة Ollama في وثائق الشركة أن تثبّت Ollama أولًا ثم تنزّل النماذج التي تريدها، مثل deepseek-r1. ولا تذكر الصفحة خطوات اتصال أخرى؛ راجع الوثائق وصفحة Custom Provider.',
            },
            {
              q: 'أين يُخزَّن سجل دردشاتي؟',
              a: 'بحسب وثائق النسخ الاحتياطي لدى الشركة، تُخزَّن البيانات محليًا: على Mac في Library/Application Support/app.chatwise وعلى Windows في %APPDATA%\\app.chatwise، في ملف قاعدة بيانات ومجلد ملفات. لم تتحقق PromptQuorum من ذلك.',
            },
            {
              q: 'هل يرسل ChatWise شيئًا إلى خوادمه؟',
              a: 'بحسب سياسة الخصوصية لدى الشركة، تُرسل إحصاءات استخدام مجهولة ما لم ترفض ذلك في إعدادات التطبيق، وبحسب اتفاق معالجة البيانات تُعالج بيانات الحساب والدفع والترخيص على خوادمها. وتذهب طلبات الدردشة إلى المزوّد الذي تختاره.',
            },
            {
              q: 'كم يكلّف ChatWise؟',
              a: 'لم تستطع PromptQuorum قراءة صفحة أسعار الشركة في 24 ديسمبر 2026 لأنها أعادت خطأ في الخادم، لذلك لا يُذكر سعر هنا. راجع chatwise.app/pricing.',
            },
            {
              q: 'هل ChatWise مفتوح المصدر؟',
              a: 'لا، بحسب ما وجدته PromptQuorum. يحتوي مستودع الشركة على GitHub، chatwise-releases، على إصدارات وملف README؛ ولم تجد PromptQuorum فيه شيفرة مصدرية.',
            },
            {
              q: 'هل لا يزال ChatWise يتلقى تحديثات؟',
              a: 'أحدث إصدار مؤرَّخ وجدته PromptQuorum هو الإصدار 0.10.8 على GitHub بتاريخ 19 مارس 2026. وتعرض الصفحة الرئيسية تنزيل 26.4.0 دون تاريخ. قد يكون المشروع بلا صيانة؛ تحقق قبل الاعتماد عليه.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: 'الخلاصة',
          content: [
            'يناسب ChatWise من يريدون تطبيق دردشة لسطح المكتب لعدة مزوّدي ذكاء اصطناعي بمفاتيحهم أو اشتراكاتهم، وربما يربطون Ollama أو LM Studio عبر المزوّدين الموثّقين.',
            'التحفظات: لا يتضمن نموذجًا، وتعذّرت قراءة صفحة الأسعار، وخطوات ربط النماذج المحلية موجزة في الوثائق، وأحدث إصدار مؤرَّخ يعود إلى 19 مارس 2026، ولم تجد PromptQuorum شيفرة مصدرية عامة، ولم تختبر PromptQuorum أيًّا من ادعاءات الشركة.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[الصفحة الرئيسية لـ ChatWise](https://chatwise.app) — الميزات وقول التخزين وتنزيل 26.4.0.',
            '[صفحة وثائق Ollama](https://docs.chatwise.app/ollama) — مزوّد Ollama.',
            '[صفحة وثائق Custom Provider](https://docs.chatwise.app/custom-provider) — الإعدادات الجاهزة بما فيها LM Studio ونقاط النهاية والنماذج.',
            '[الانتقال إلى v26](https://docs.chatwise.app/migrate-to-v26) — صيغة الإصدار وإعادة الكتابة بـ Electron.',
            '[النسخ الاحتياطي والتصدير](https://docs.chatwise.app/backup-and-export) و[الوكيل](https://docs.chatwise.app/proxy) — مجلدات البيانات وخدمة إعادة التوجيه.',
            '[سياسة الخصوصية](https://chatwise.app/privacy) و[DPA](https://chatwise.app/legal/dpa) — البيانات المخزّنة وإحصاءات الاستخدام والجهة المشغّلة.',
            '[إصدارات GitHub](https://github.com/egoist/chatwise-releases/releases) — الإصدار 0.10.8 بتاريخ 19 مارس 2026 وملف README.',
            '[صفحة الأسعار](https://chatwise.app/pricing) — أعادت خطأ في الخادم عند الفحص.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي تتصل بها وثائق الشركة.',
            '[مراجعة Witsy](/ar/power-local-llm/witsy-review) — عميل مفتوح المصدر لسطح المكتب لـ Ollama والمزوّدين السحابيين.',
            '[مراجعة Msty](/ar/power-local-llm/msty-review) — تطبيق دردشة لسطح المكتب بمحرك خاص.',
            '[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — التطبيق الذي يقف وراء الإعداد الجاهز في صفحة Custom Provider.',
            '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-software-directory) — المزيد من أدوات الذكاء الاصطناعي المحلي.',
          ],
        },
      },
    },
  ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      publishDate: '2026-12-24',
      dateModified: '2026-12-24',
      next_refresh_due: '2027-06-24',
      theme: 'Easiest Desktop Apps',
      heroImage: '/images/chatwise-review-hero-ko.webp',
      title: 'ChatWise 리뷰: 내 API 키와 Ollama 제공자를 쓰는 데스크톱 채팅 앱',
      seoTitle: 'ChatWise 리뷰: Ollama·맞춤 제공자 지원',
      intro: 'ChatWise는 Mac과 Windows용 데스크톱 채팅 앱입니다. 개발사에 따르면 자신의 API 키나 기존 구독을 사용하며, 모델 제공자로 보내는 요청을 제외한 모든 채팅 데이터는 기기에 저장됩니다. 문서에는 Ollama 제공자와 LM Studio 프리셋이 있는 맞춤 제공자도 소개되어 있습니다. 이 리뷰는 개발사 자체 페이지를 바탕으로 하며, PromptQuorum은 제품을 설치하거나 테스트하지 않았습니다.',
      metaDescription: 'ChatWise 리뷰: 데스크톱 채팅 앱. 개발사에 따르면 데이터는 제공자로 보내는 요청 외에는 기기에 저장되며 Ollama와 LM Studio가 문서화되어 있습니다.',
      twitterDescription: 'ChatWise 리뷰: 개발사에 따르면 채팅은 기기에 저장되고 요청은 선택한 제공자로 전송됩니다. 문서에 Ollama와 LM Studio 설명이 있습니다. 미확인 사항 정리.',
      audience: '여러 AI 제공자를 쓰는 데스크톱 채팅 앱을 찾으면서, 설치 전에 개발사 설명 기준으로 ChatWise의 어떤 부분이 기기에 남고 어떤 부분이 제공자로 요청을 보내는지, 내 컴퓨터의 모델을 어떻게 연결할 수 있는지 알고 싶은 분.',
      readTime: '9분 읽기',
      educationalLevel: 'Beginner',
      affiliateDisclosure: false,
      primaryTerm: 'ChatWise 리뷰',
      targetKeywords: [
        'chatwise 리뷰',
        'chatwise ollama',
        'chatwise lm studio',
        'chatwise 개인정보',
        'chatwise 로컬 모델',
        'chatwise 맞춤 제공자',
      ],
      current_models_mentioned: [],
      current_hardware_mentioned: [],
      leadAnswerBlock: '**ChatWise는 PromptQuorum이 공개 소스 코드를 찾지 못한 Mac과 Windows용 데스크톱 채팅 앱으로, 개발사에 따르면 데이터를 기기에 저장하고 선택한 모델 제공자에게는 채팅 요청만 보냅니다. 문서에는 Ollama 제공자와 LM Studio 프리셋이 있는 OpenAI 호환 맞춤 제공자가 소개되어 있습니다.** PromptQuorum이 확인한 날짜가 있는 최신 릴리스는 2026년 3월 19일의 GitHub 버전 0.10.8로, 프로젝트가 유지보수되지 않을 수 있습니다. PromptQuorum은 설치나 테스트를 하지 않았으며 모든 내용은 개발사 페이지에 근거합니다.',
      quickAnswerTop: {
        ko: {
          question: 'ChatWise로 내 컴퓨터에서 돌아가는 모델과 채팅할 수 있나요?',
          answer: '개발사 문서에 따르면 가능합니다. ChatWise에는 Ollama 제공자 페이지가 있고, Custom Provider 페이지는 OpenAI 호환 또는 Anthropic 호환 서비스용 프리셋 중 하나로 LM Studio를 꼽습니다. ChatWise 자체는 모델을 실행하지 않으며, 모델은 연결한 별도 프로그램에서 실행됩니다.',
          bullets: [
            '개발사의 Ollama 페이지는 먼저 Ollama를 설치한 뒤 deepseek-r1 같은 모델을 받으라고 안내할 뿐, 그 이상의 설정 단계는 제시하지 않습니다.',
            'Custom Provider 페이지는 API 키와 엔드포인트를 입력하고, 서비스가 모델 엔드포인트를 제공하면 모델 목록을 가져올 수 있다고 설명합니다.',
            '개발사에 따르면 제공자로 보내는 채팅 요청을 제외한 데이터는 기기에 남습니다. 추가한 클라우드 모델은 보낸 내용을 그대로 받습니다.',
            '제공자가 메시지를 어떻게 다루는지는 직접 확인하셔야 합니다. 이는 법률 자문이 아닙니다.',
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
          label: 'ChatWise 받기',
          anchor: 'get-it',
        },
        {
          label: '한눈에 보기',
          anchor: 'at-a-glance',
        },
        {
          label: 'ChatWise가 하는 일',
          anchor: 'what-is-chatwise',
        },
        {
          label: '필요한 것',
          anchor: 'requirements',
        },
        {
          label: '내 기기를 쓸 수 있는 부분',
          anchor: 'local-options',
        },
        {
          label: '데이터가 가는 곳',
          anchor: 'privacy',
        },
        {
          label: '요금제와 가격',
          anchor: 'pricing',
        },
        {
          label: '이런 분께 적합합니다',
          anchor: 'who-should-use',
        },
        {
          label: '확인하지 못한 것',
          anchor: 'who-should-not-use',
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
          label: '총평',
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
          title: 'TL;DR',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'ChatWise는 Mac과 Windows용 데스크톱 채팅 앱으로, 개발사에 따르면 데이터를 기기에 저장하고 채팅 요청을 선택한 제공자에게 보내며 Ollama 및 LM Studio 연결이 문서화되어 있습니다.',
            },
            {
              type: 'plain-terms',
              text: 'ChatWise에는 모델이 포함되어 있지 않습니다. 개발사에 따르면 자신의 API 키나 기존 구독을 추가하거나 Ollama·LM Studio 같은 로컬 서버를 지정해 사용하며, 채팅은 내 컴퓨터의 데이터베이스에 남습니다.',
            },
          ],
          items: [
            '개발사 설명 기준 하이브리드: 연결한 모델을 쓰는 클라이언트이며, 로컬 모델은 문서화된 Ollama 제공자나 맞춤 제공자로, 클라우드 모델은 내 키로 사용합니다. PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다.',
            '유지보수: PromptQuorum이 확인한 날짜가 있는 최신 릴리스는 2026년 3월 19일의 GitHub 버전 0.10.8이며, 홈페이지에는 날짜 없는 다운로드 26.4.0이 있습니다. 위의 경고를 참고하세요.',
            '라이선스: 공개 소스 코드를 찾지 못했습니다. 개발사의 GitHub 저장소 chatwise-releases에는 릴리스와 README가 있으며 PromptQuorum은 소스 코드를 찾지 못했습니다.',
            '비용: 개발사에 가격 페이지가 있으나 PromptQuorum이 확인했을 때 서버 오류가 나서 여기서는 가격을 적지 않습니다. 구매 전에 해당 페이지를 확인하세요.',
            '데이터: 개발사에 따르면 채팅은 로컬에 저장됩니다. 개인정보 처리방침은 거부하지 않으면 익명 사용 통계가 전송된다고 하며, DPA에는 계정·결제·라이선스 데이터가 개발사 서버에서 처리된다고 나옵니다.',
            '근거: 개발사 자체 페이지와 문서이며 직접 사용 테스트는 없습니다.',
          ],
          callouts: [
            {
              type: 'warning',
              text: '유지보수 경고: PromptQuorum이 확인한 날짜가 있는 최신 릴리스는 2026년 3월 19일의 GitHub 버전 0.10.8로 180일이 넘었고, 개발사의 GitHub 저장소에는 그 이후 릴리스가 보이지 않습니다. 프로젝트가 유지보수되지 않을 수 있습니다. 의존하기 전에 개발사 사이트를 확인하십시오.',
            },
            {
              type: 'note',
              text: 'PromptQuorum은 ChatWise를 설치하거나 테스트하거나 감사하지 않았습니다. 저장, 개인정보, 기기에 남는 내용에 관한 설명은 개발사의 주장입니다. 채팅에는 다른 사람의 개인 데이터가 포함될 수 있고, 클라우드 제공자에게 보낸 텍스트는 그 제공자에게 전달됩니다. 제공자가 이를 어떻게 처리하는지는 직접 확인하셔야 합니다(법률 자문이 아닙니다).',
            },
          ],
        },
        getIt: {
          id: 'get-it',
          title: 'ChatWise 받기',
          content: [
            '**ChatWise는 Mac과 Windows용 데스크톱 다운로드이며 PromptQuorum은 공개 소스 코드를 찾지 못했습니다.** 로컬 옵션을 쓰려면 개발사 문서에 따라 Ollama나 LM Studio도 별도로 설치합니다.',
          ],
          columns: [
            '항목',
            '링크',
          ],
          rows: [
            {
              '항목': '웹사이트',
              '링크': '[chatwise.app](https://chatwise.app)',
            },
            {
              '항목': '문서',
              '링크': '[docs.chatwise.app](https://docs.chatwise.app)',
            },
            {
              '항목': 'Ollama 제공자 페이지',
              '링크': '[문서](https://docs.chatwise.app/ollama)',
            },
            {
              '항목': 'Custom Provider 페이지',
              '링크': '[문서](https://docs.chatwise.app/custom-provider)',
            },
            {
              '항목': 'GitHub 릴리스',
              '링크': '[egoist/chatwise-releases](https://github.com/egoist/chatwise-releases/releases)',
            },
            {
              '항목': '개인정보 처리방침',
              '링크': '[개인정보 처리방침](https://chatwise.app/privacy)',
            },
            {
              '항목': '데이터 처리 계약',
              '링크': '[DPA](https://chatwise.app/legal/dpa)',
            },
            {
              '항목': '가격',
              '링크': '[chatwise.app/pricing](https://chatwise.app/pricing)',
            },
          ],
          note: '확인한 버전: 홈페이지는 날짜 없는 다운로드 26.4.0을 제공하며, PromptQuorum이 확인한 날짜가 있는 최신 릴리스는 2026년 3월 19일의 GitHub 0.10.8입니다. 개발사 문서에 따르면 26.3.0부터의 릴리스는 연.월.빌드 형식의 번호를 씁니다. PromptQuorum은 제품을 다운로드하거나 실행하지 않았습니다.',
        },
        atAGlance: {
          id: 'at-a-glance',
          title: '한눈에 보기',
          columns: [
            '속성',
            'ChatWise',
          ],
          rows: [
            {
              '속성': '버전',
              ChatWise: '홈페이지 26.4.0(날짜 없음), GitHub 0.10.8',
            },
            {
              '속성': '마지막 업데이트',
              ChatWise: '2026년 3월 19일 GitHub 릴리스(오래됨)',
            },
            {
              '속성': '라이선스',
              ChatWise: '공개 소스 코드 없음(개발사 저장소)',
            },
            {
              '속성': '플랫폼',
              ChatWise: 'Mac, Windows(개발사 README와 문서)',
            },
            {
              '속성': '처리 방식',
              ChatWise: '개발사 설명 기준 하이브리드(데이터가 가는 곳 참고)',
            },
            {
              '속성': '로컬 모델',
              ChatWise: 'Ollama 제공자, LM Studio 프리셋(문서)',
            },
            {
              '속성': '가격',
              ChatWise: '여기서는 미기재, 가격 페이지가 열리지 않음',
            },
            {
              '속성': '개발사',
              ChatWise: 'Umida Inc., 델라웨어(DPA 기준)',
            },
          ],
        },
        whatIs: {
          id: 'what-is-chatwise',
          title: 'ChatWise가 하는 일',
          content: [
            '**개발사에 따르면 ChatWise는 모든 LLM에 연결되는 데스크톱 채팅 앱으로, 오디오·PDF·이미지·텍스트 파일 기반 채팅, 웹 검색, 아티팩트, MCP 도구를 지원합니다.** 홈페이지는 GPT-4, Claude, Gemini를 예로 들며 자신의 API 키나 기존 GitHub Copilot, Claude 구독을 쓸 수 있다고 설명합니다.',
            '개발사 문서에 따르면 데스크톱 앱은 26.3.0부터 Electron으로 다시 작성되었고, 에이전트 모드, 웹 검색·가져오기 도구, 백업과 내보내기가 추가되었습니다. 마이그레이션 페이지에 따르면 기존 v0 계열에서 업그레이드하면 다시 로그인해야 합니다.',
            '이 리뷰는 채팅 기능과 내 기기의 모델을 쓸 수 있는 부분을 다룹니다. 계정, 동기화, 라이선스 기능은 범위 밖입니다.',
          ],
        },
        requirements: {
          id: 'requirements',
          title: '필요한 것',
          content: [
            '**개발사 문서에 따르면 로컬 옵션에는 별도 프로그램인 Ollama 또는 LM Studio를 직접 설치하고 모델을 채워 넣어야 합니다.** 읽은 페이지에는 ChatWise 자체의 하드웨어 요구 사항이 나와 있지 않습니다.',
          ],
          columns: [
            '항목',
            '개발사 설명',
          ],
          rows: [
            {
              '항목': 'Mac',
              '개발사 설명': 'macOS, 데이터 폴더는 Library/Application Support 아래',
            },
            {
              '항목': 'Windows',
              '개발사 설명': 'Windows, 데이터 폴더는 %APPDATA% 아래',
            },
            {
              '항목': 'Ollama 옵션',
              '개발사 설명': 'Ollama 설치 후 모델 받기(문서 페이지)',
            },
            {
              '항목': 'LM Studio 옵션',
              '개발사 설명': 'Custom Provider 페이지의 프리셋',
            },
            {
              '항목': '모델용 하드웨어',
              '개발사 설명': '읽은 페이지에 명시 없음',
            },
          ],
          note: 'Ollama 페이지는 예시 모델 deepseek-r1만 언급하고 메모리나 프로세서 요구 사항은 적지 않았으므로, 실용성은 모델 크기와 내 하드웨어에 달려 있습니다. PromptQuorum은 어느 것도 테스트하지 않았습니다. README는 macOS와 Windows를 언급하며, 읽은 페이지에 최소 버전은 없습니다.',
        },
        localOptions: {
          id: 'local-options',
          title: '내 기기를 쓸 수 있는 부분',
          content: [
            '**개발사에 따르면 내 컴퓨터가 관여하는 문서화된 경로는 두 가지입니다. Ollama 제공자와, LM Studio용 프리셋이 있는 맞춤 제공자입니다.** ChatWise 자체는 모델을 실행하지 않으며, 모델은 연결한 별도 프로그램에서 실행됩니다.',
          ],
          columns: [
            '옵션',
            '개발사 설명',
          ],
          rows: [
            {
              '옵션': 'Ollama 제공자',
              '개발사 설명': '문서: Ollama 설치 후 deepseek-r1 등 모델 받기',
            },
            {
              '옵션': 'LM Studio 프리셋',
              '개발사 설명': 'Custom Provider에 LM Studio 프리셋 언급',
            },
            {
              '옵션': '맞춤 제공자',
              '개발사 설명': 'OpenAI·Anthropic 호환 서비스, 키와 엔드포인트',
            },
            {
              '옵션': '로컬 저장',
              '개발사 설명': '홈페이지: 데이터는 로컬, 요청은 제공자로',
            },
          ],
          items: [
            '**Ollama.** 문서 페이지는 먼저 Ollama를 설치하고 그다음 모델을 설치하라고만 하며, 연결 방법은 설명하지 않습니다. 그래서 PromptQuorum은 설정 과정을 말할 수 없습니다.',
            '**맞춤 제공자.** 개발사에 따르면 설정, 제공자 순으로 열어 더하기를 누르고, 프리셋이나 맞춤 구성을 고른 뒤 키와 엔드포인트를 입력하고 모델을 직접 추가하거나 가져옵니다.',
            '**인터넷 없이.** 개발사 GitHub 저장소의 README는 외부 API가 필요한 모델을 제외하면 완전히 오프라인으로 작동한다고 합니다. 이 README는 현재 버전 계열보다 오래되었고, PromptQuorum은 오프라인 사용을 테스트하지 않았습니다.',
          ],
          note: '개발사는 ChatWise에서 어떤 로컬 모델이 잘 작동하는지 밝히지 않았고, PromptQuorum도 어떤 것도 테스트하지 않았습니다. Ollama나 LM Studio 자체가 로컬 AI인지는 [Ollama 리뷰](/ko/power-local-llm/ollama-review)와 [LM Studio 리뷰](/ko/power-local-llm/lm-studio-review)에서 다룹니다.',
        },
        privacy: {
          id: 'privacy',
          title: '데이터가 가는 곳',
          content: [
            '**개발사 홈페이지에 따르면 모든 데이터는 로컬에 저장되며, LLM 제공자에게 채팅 요청을 보내는 경우를 제외하고 기기를 떠나지 않습니다.** PromptQuorum은 네트워크 트래픽과 제품을 점검하지 않았습니다.',
          ],
          items: [
            '개발사의 개인정보 처리방침에 따르면 제공자 API 키와 자격 증명은 로컬 SQLite 데이터베이스에 보관되며, 모델을 사용할 때만 해당 AI 제공자에게 전송됩니다.',
            '같은 방침에 따르면 모델 이름, 화면 크기, 기기 언어, 일부 동작 같은 익명 사용 통계는 설정, 고급, 개인정보에서 거부하지 않는 한 전송됩니다.',
            '개발사의 DPA에 따르면 데스크톱 앱은 데이터를 기기에서 저장·처리하고, 웹사이트 서비스(계정, 결제, 라이선스 데이터)는 개발사 서버에서 처리되며 호스팅은 미국입니다.',
            '개발사의 DPA는 ChatWise 운영 주체로 델라웨어 법인 Umida Inc.를 명시합니다.',
            '개발사 문서에 따르면 ai-proxy.chatwise.app의 선택형 전달 서비스가 일부 제공자로 요청을 전달하며 데이터를 수집하지 않는다고 합니다. PromptQuorum은 이를 확인하지 못했습니다.',
          ],
          callouts: [
            {
              type: 'note',
              text: '이용자의 책임: 채팅과 업로드한 파일에는 다른 사람의 개인 데이터가 포함될 수 있고, 추가한 클라우드 제공자는 보낸 내용을 자체 약관에 따라 처리합니다. 연결한 로컬 모델이 요청을 내 컴퓨터 안에 머물게 하는지는 해당 프로그램이 그렇게 할 때만 해당하며, 개발사는 이 점을 문서화하지 않았습니다. 기밀 자료를 보내기 전에 각 제공자를 확인하십시오. 이는 법률 자문이 아닙니다.',
            },
          ],
        },
        pricing: {
          id: 'pricing',
          title: '요금제와 가격',
          content: [
            '**개발사에 가격 페이지가 있으나 PromptQuorum이 2026년 12월 24일에 확인했을 때 서버 오류가 반환되어, 이 리뷰는 가격을 적지 않습니다.** 구매 전에 [chatwise.app/pricing](https://chatwise.app/pricing)에서 현재 요금제를 확인하세요.',
          ],
          items: [
            '개발사의 DPA는 웹사이트의 구독 상태, 라이선스 키, 결제 처리를 언급해 유료 제품임을 시사하지만, PromptQuorum은 요금제를 읽을 수 없었습니다.',
            '개발사에 따르면 자신의 API 키를 쓰므로 클라우드 모델 사용료는 ChatWise가 아니라 해당 제공자가 청구합니다.',
            'Ollama와 맞춤 제공자 옵션에 유료 요금제가 필요한지는 읽은 문서 페이지에 없으며 확인되지 않았습니다.',
          ],
          note: '가격, 체험, 환불 조건은 개발사 자체 페이지에서 읽을 수 없어 여기에 싣지 않습니다.',
        },
        whoShouldUse: {
          id: 'who-should-use',
          title: '이런 분께 적합합니다',
          items: [
            '**여러 AI 제공자를 쓰는 분.** 개발사 설명 기준으로 자신의 API 키나 기존 구독과 함께 하나의 데스크톱 앱으로 쓰고 싶은 경우입니다.',
            '**이미 Ollama나 LM Studio를 쓰는 분.** 문서화된 제공자를 통해 그 위에 채팅 앱을 얹어 보고 싶은 경우입니다.',
            '**채팅 저장 위치를 중요하게 보는 분.** 채팅 데이터가 기기에 남는다는 개발사 설명을 위의 단서와 함께 받아들이는 경우입니다.',
          ],
        },
        whoShouldNotUse: {
          id: 'who-should-not-use',
          title: '확인하지 못한 것',
          items: [
            '**실제 동작.** PromptQuorum은 제품을 설치하거나 실행하지 않았으므로 클라우드·로컬 모델에서의 채팅 품질, 속도, 안정성은 확인되지 않았습니다.',
            '**개발사의 주장.** 로컬 저장, 전송되는 내용, 전달 서비스에 관한 설명은 개발사의 주장이며 테스트나 감사를 하지 않았습니다.',
            '**유지보수.** 날짜가 있는 최신 릴리스는 2026년 3월 19일이며, 날짜 없는 다운로드 26.4.0 외에 더 새로운 릴리스가 있는지는 확인되지 않았습니다.',
            '**가격.** 가격 페이지를 읽을 수 없어 요금제, 체험, 환불은 알 수 없습니다.',
            '**Ollama와 LM Studio 설정.** 읽은 문서 페이지에 연결 단계가 없어 실제로 어떻게 작동하는지는 확인되지 않았습니다.',
            '**코드.** PromptQuorum이 공개 소스 코드를 찾지 못했으므로 코드를 확인할 수 없습니다.',
          ],
        },
        vsAlternatives: {
          id: 'vs-alternatives',
          itemHeadings: true,
          title: 'ChatWise와 대안 비교',
          columns: [
            '앱',
            '플랫폼',
            '가격 / 라이선스',
            '핵심 차이',
          ],
          rows: [
            {
              '앱': 'ChatWise',
              '플랫폼': 'Mac, Windows',
              '가격 / 라이선스': '가격 페이지 미확인 / 공개 코드 없음',
              '핵심 차이': '내 키, Ollama, 맞춤 제공자용 클라이언트',
            },
            {
              '앱': '[Witsy](/ko/power-local-llm/witsy-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료로 표기 / AGPL 3.0',
              '핵심 차이': 'Ollama, LM Studio, 클라우드용 오픈소스 클라이언트',
            },
            {
              '앱': '[Msty](/ko/power-local-llm/msty-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '프리미엄으로 표기 / 비공개',
              '핵심 차이': '자체 엔진과 외부 제공자를 쓰는 데스크톱 채팅',
            },
            {
              '앱': '[Jan](/ko/power-local-llm/jan-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료로 표기 / Apache 2.0(변형)',
              '핵심 차이': '엔진 내장 오픈소스 채팅 앱',
            },
            {
              '앱': '[LM Studio](/ko/power-local-llm/lm-studio-review)',
              '플랫폼': 'Mac, Windows, Linux',
              '가격 / 라이선스': '무료로 표기 / 독점',
              '핵심 차이': '모델 탐색, 채팅, 로컬 서버를 한 앱에',
            },
          ],
          note: '이 앱들은 겹치는 부분이 있지만 엔진, 라이선스, 플랫폼이 달라 그대로 대체되는 관계가 아니라 이웃 선택지입니다. 최신 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요.',
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'ChatWise는 내 컴퓨터에서 모델을 실행하나요?',
              a: '개발사에 따르면 아닙니다. ChatWise는 채팅 클라이언트입니다. 문서에는 Ollama 제공자와 LM Studio 프리셋이 있는 맞춤 제공자의 연결이 소개되어 있으며, 모델은 그 다른 프로그램에서 실행됩니다. PromptQuorum은 둘 다 테스트하지 않았습니다.',
            },
            {
              q: 'ChatWise에서 Ollama를 어떻게 쓰나요?',
              a: '개발사 문서의 Ollama 페이지는 먼저 Ollama를 설치하고 deepseek-r1 같은 원하는 모델을 받으라고 안내합니다. 그 이상의 연결 단계는 없으므로 문서와 Custom Provider 페이지를 확인하세요.',
            },
            {
              q: '채팅 기록은 어디에 저장되나요?',
              a: '개발사의 백업 문서에 따르면 데이터는 로컬에 저장됩니다. Mac에서는 Library/Application Support/app.chatwise, Windows에서는 %APPDATA%\\app.chatwise 아래에 데이터베이스 파일과 파일 폴더로 있습니다. PromptQuorum은 이를 확인하지 않았습니다.',
            },
            {
              q: 'ChatWise는 자체 서버로 무언가를 보내나요?',
              a: '개발사의 개인정보 처리방침에 따르면 앱 설정에서 거부하지 않는 한 익명 사용 통계가 전송되며, DPA에 따르면 계정·결제·라이선스 데이터는 개발사 서버에서 처리됩니다. 채팅 요청은 선택한 제공자로 갑니다.',
            },
            {
              q: 'ChatWise는 얼마인가요?',
              a: 'PromptQuorum은 2026년 12월 24일에 개발사의 가격 페이지를 읽을 수 없었습니다(서버 오류). 그래서 가격을 적지 않습니다. chatwise.app/pricing을 확인하세요.',
            },
            {
              q: 'ChatWise는 오픈소스인가요?',
              a: 'PromptQuorum이 확인한 바로는 공개된 소스 코드가 없습니다. 개발사의 GitHub 저장소 chatwise-releases에는 릴리스와 README가 있으며, PromptQuorum은 소스 코드를 찾지 못했습니다.',
            },
            {
              q: 'ChatWise는 아직 업데이트되나요?',
              a: 'PromptQuorum이 확인한 날짜가 있는 최신 릴리스는 2026년 3월 19일의 GitHub 버전 0.10.8입니다. 홈페이지에는 날짜 없는 다운로드 26.4.0이 있습니다. 프로젝트가 유지보수되지 않을 수 있으니 의존하기 전에 확인하세요.',
            },
          ],
        },
        verdict: {
          id: 'verdict',
          title: '총평',
          content: [
            'ChatWise는 자신의 키나 구독으로 여러 AI 제공자를 하나의 데스크톱 채팅 앱에서 쓰고, 문서화된 제공자를 통해 Ollama나 LM Studio를 연결해 볼 만한 분에게 맞습니다.',
            '유보할 점: 모델이 포함되어 있지 않고, 가격 페이지를 읽을 수 없었으며, 로컬 모델 연결 단계가 문서에서 간략하고, 날짜가 있는 최신 릴리스가 2026년 3월 19일이며, 공개 소스 코드를 찾지 못했고, PromptQuorum이 개발사의 주장을 테스트하지 않았다는 점입니다.',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[ChatWise 홈페이지](https://chatwise.app) — 기능, 저장 관련 설명, 다운로드 26.4.0.',
            '[Ollama 문서 페이지](https://docs.chatwise.app/ollama) — Ollama 제공자.',
            '[Custom Provider 문서 페이지](https://docs.chatwise.app/custom-provider) — LM Studio를 포함한 프리셋, 엔드포인트, 모델.',
            '[v26으로 마이그레이션](https://docs.chatwise.app/migrate-to-v26) — 버전 형식과 Electron 재작성.',
            '[백업과 내보내기](https://docs.chatwise.app/backup-and-export) 및 [프록시](https://docs.chatwise.app/proxy) — 데이터 폴더와 전달 서비스.',
            '[개인정보 처리방침](https://chatwise.app/privacy)과 [DPA](https://chatwise.app/legal/dpa) — 저장 데이터, 사용 통계, 운영 주체.',
            '[GitHub 릴리스](https://github.com/egoist/chatwise-releases/releases) — 2026년 3월 19일 버전 0.10.8과 README.',
            '[가격 페이지](https://chatwise.app/pricing) — 확인 시 서버 오류가 반환됨.',
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 글',
          items: [
            '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 개발사 문서가 연결하는 실행 환경.',
            '[Witsy 리뷰](/ko/power-local-llm/witsy-review) — Ollama와 클라우드 제공자용 오픈소스 데스크톱 클라이언트.',
            '[Msty 리뷰](/ko/power-local-llm/msty-review) — 자체 엔진을 갖춘 데스크톱 채팅 앱.',
            '[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — Custom Provider 페이지 프리셋의 바탕이 되는 앱.',
            '[로컬 AI 앱 디렉터리](/ko/power-local-llm/local-llm-software-directory) — 더 많은 로컬 AI 도구.',
          ],
        },
      },
    },
}
