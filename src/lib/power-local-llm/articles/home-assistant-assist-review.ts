// Home Assistant Assist Review: Local Voice Control and LLM Agents
// Slug: home-assistant-assist-review
// Companion to: piper-tts-review, whisper-cpp-review, ollama-review, local-llm-voice-audio-compared
// Sources: home-assistant.io documentation (voice_control, local/cloud assistant guides, Ollama, OpenAI Conversation, Wyoming,
// Voice Preview Edition, installation, privacy policy), nabucasa.com/pricing and the GitHub releases of home-assistant/core,
// first checked 2026-10-24, re-checked 2026-12-18 (release 2026.12.2, 2026.12 release notes, Voice support, LLM integration,
// Nabu Casa pricing and privacy pages) — no hands-on testing. Prices are as listed on the vendor pages, never converted.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-en.webp',
    title: 'Home Assistant Assist Review: Local Voice Control and LLM Agents',
    seoTitle: 'Home Assistant Assist Review: Local Voice and LLMs',
    intro:
      'Assist is the voice assistant built into [Home Assistant](https://www.home-assistant.io/voice_control/), the open-source smart-home software. It can run entirely on your own hardware, with Whisper or Speech-to-Phrase for speech recognition and Piper for speech output connected through the Wyoming protocol, and it can hand requests to an LLM such as one served by Ollama. This review covers only that voice and LLM pipeline, not Home Assistant as a whole, and it is based on the project documentation rather than hands-on testing.',
    metaDescription:
      'Home Assistant Assist review: the built-in voice assistant runs locally with Whisper and Piper and can use Ollama LLM agents. Based on the docs, untested.',
    twitterDescription:
      'Home Assistant Assist review: local voice control with Whisper, Piper and Wyoming, plus Ollama LLM agents. What the docs confirm and what they leave open.',
    audience:
      'Home Assistant users and smart-home builders who want voice control that does not leave the home and need to know what the documentation confirms, what is experimental and what the cloud option costs.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Home Assistant Assist review',
    targetKeywords: [
      'home assistant assist review',
      'home assistant local voice assistant',
      'assist whisper piper wyoming',
      'home assistant ollama conversation agent',
      'offline voice control smart home',
      'home assistant voice preview edition',
      'home assistant llm voice assistant',
'home assistant cloud price',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Assist, the voice assistant built into Home Assistant (version 2026.12.2, released 10 December 2026), can run fully on your own hardware.** The full local pipeline needs Home Assistant OS, and an AI agent is optional. This review rests on documentation, not testing.',
    quickAnswerTop: {
      en: {
        question: 'Can Assist run completely offline?',
        answer:
          'According to the documentation, yes: speech recognition, speech output and wake word detection can all run on your own hardware, and the local guide says "Your spoken commands never leave your home." Home Assistant Link (formerly Home Assistant Cloud) and cloud LLMs are optional alternatives.',
        bullets: [
          'Built-in sentences control devices and areas without any LLM.',
          'Speech-to-Phrase is the fast, limited local recognizer; Whisper is the open-ended one.',
          'The Wyoming protocol connects recognizers, voices and wake word engines, including ones on another machine.',
          'Ollama and OpenAI can act as conversation agents on top of this.',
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
        label: 'What Is Assist?',
        anchor: 'what-is-assist',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'How to Get Started',
        anchor: 'getting-started',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link (Cloud)',
anchor: 'home-assistant-link',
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
            text:
              'Assist is the open-source voice assistant inside Home Assistant that turns spoken or typed commands into smart-home actions, locally or with cloud and LLM help.',
          },
          {
            type: 'plain-terms',
            text:
              'You speak to a microphone device, a speech engine turns your words into text, Home Assistant matches the text to a device action or asks an LLM, and a voice reads the answer back.',
          },
        ],
        items: [
          'Maintenance: version 2026.12.2 was released on 10 December 2026 and the repository was pushed to on 18 December 2026, so no stale-project warning applies.',
          'License: Apache-2.0 open source, free to run; only Home Assistant Link, paid cloud LLM APIs and some voice hardware cost money.',
          'History: Assist was introduced in Home Assistant 2023.2; the Ollama integration followed in 2024.4.',
          'Scope: a voice layer inside a larger platform, so you run (or already run) a Home Assistant server.',
          'LLM control of the home runs through the "Device control" tool set and works only with models that support tools.',
'Home Assistant Cloud is now called Home Assistant Link: same service, new name, per the 2026.12 release notes.',
'Security: update to 2026.12.2 or later, which fixes critical vulnerabilities the project announced on 11 December 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'This review is based on the Home Assistant documentation and release notes, the GitHub release page and the Nabu Casa pages as they stood on 18 December 2026. PromptQuorum has not installed or timed the pipeline, so recognition quality, latency and LLM reliability are not assessed.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'What Is Assist?',
        content: [
          '**Assist is the voice and text assistant built into Home Assistant that maps commands to smart-home actions.** The documentation says it was introduced in Home Assistant 2023.2 and works in the companion app, on the Home Assistant Voice Preview Edition and on devices built with ESPHome.',
          'This review covers the Assist pipeline only: wake word, speech-to-text, conversation agent and text-to-speech. Home Assistant itself, with its device integrations and automations, is out of scope. The Wyoming Protocol integration, introduced in 2023.5, lets Home Assistant use local speech and wake word services.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Assist is not a separate download: you get it by installing Home Assistant, then adding speech services as apps.**',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Home Assistant OS',
            'How to get it': '[Installation guide](https://www.home-assistant.io/installation/): Green, Raspberry Pi, Odroid, x86-64, VMs',
          },
          {
            Option: 'Container',
            'How to get it': 'Docker or similar on Linux; no access to apps, so no Whisper or Piper apps',
          },
          {
            Option: 'Companion app',
            'How to get it':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android), [F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal), [App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            Option: 'Voice hardware',
            'How to get it': '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/): $69 excl. tax or €59 incl. tax (MSRP)',
          },
          {
Option: 'Home Assistant Link',
'How to get it': '[Nabu Casa](https://www.nabucasa.com/pricing/): $6.50/month or $65/year excl. tax; 31-day trial',
},
          {
            Option: 'Website',
            'How to get it': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[home-assistant/core](https://github.com/home-assistant/core), Apache-2.0',
          },
        ],
        note:
          'Version reviewed: Home Assistant Core 2026.12.2, released on 10 December 2026 per GitHub; last upstream push 18 December 2026. It fixes [critical vulnerabilities](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/), so update. Prices are as listed on 18 December 2026; in euros the Nabu Casa page shows €7.50/month or €75/year with tax included.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The documentation gives timings for only a few reference devices, so sizing beyond them is guesswork.**',
        ],
        columns: ['Item', 'What the sources say'],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Home Assistant OS for the full pipeline; Container installs have no apps',
          },
          {
            Item: 'Speech-to-text',
            'What the sources say':
              'Speech-to-Phrase: under 1 second on a Green or Pi 4. Whisper: about 8 seconds on a Pi 4, under 1 second on an Intel NUC',
          },
          {
            Item: 'Text-to-speech',
            'What the sources say': 'Piper, optimized for the Pi 4: 1.6 seconds of speech per second with medium-quality models',
          },
          {
            Item: 'LLM agent',
            'What the sources say': 'An Ollama server on the network; only models that support tools can use "Device control"',
          },
          {
            Item: 'Exposed entities',
            'What the sources say': 'Expose only what you need; Ollama context window defaults to 8192 tokens, minimum 2048',
          },
          {
            Item: 'Wake word',
            'What the sources say':
              'Voice Preview Edition: on-device "Okay Nabu", "Hey Jarvis" or "Hey Mycroft"; openWakeWord runs over Wyoming',
          },
        ],
        note: 'Quality varies by language, so check the language table for each option before you buy hardware.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**These steps follow the documentation; PromptQuorum has not run them.**',
        ],
        numberedItems: [
          {
            title: 'Install Home Assistant OS',
            whyItMatters: 'Use Home Assistant OS on a Green, Raspberry Pi, x86-64 machine or VM if you want the apps for local speech.',
          },
          {
            title: 'Add the speech services',
            whyItMatters:
              'Start the Whisper, Piper or Speech-to-Phrase apps; the Wyoming integration discovers them and you add them from there.',
          },
          {
            title: 'Create a voice assistant',
            whyItMatters:
              'Under Settings, Voice assistants, choose the speech engines and the conversation agent: the built-in one or an LLM such as Ollama. With "Prefer handling commands locally" turned on, the built-in agent tries each command first.',
          },
          {
            title: 'Add a microphone',
            whyItMatters:
              'Use the companion app, a Voice Preview Edition or an ESPHome device, and expose only the entities you want controlled.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Everything below comes from the Home Assistant documentation; none of it has been independently tested.**',
        ],
        items: [
          '**Built-in and custom sentences.** Community-contributed sentences handle commands such as turning on a light; you can add your own under custom_sentences and handle them with intent_script, or start automations with sentence triggers.',
          '**Wyoming services.** The Wyoming Protocol integration connects Speech-to-Phrase, Whisper, Piper and openWakeWord, and can point to a service on another device on your network, which helps for heavy engines such as Whisper.',
          '**LLM conversation agents.** Ollama and OpenAI agents understand more freely worded requests; with the "Device control" tool set they can read and control the entities you expose.',
          '**Voice hardware.** Besides the Voice Preview Edition, the voice page lists ESPHome ESP32 satellites (a $13 build), an experimental Linux-Voice-Assistant for x64 or ARM64 systems, and an analog phone setup.',
          '**Tuning.** Fine-tuning options for Whisper and Piper are documented on each app\'s page.',
'**Local commands first.** "Prefer handling commands locally" sends only the commands the built-in agent does not understand to the AI agent.',
'**Next-generation voice (preview).** New in 2026.12 under Labs: a [Voice support](https://www.home-assistant.io/integrations/voice_support/) app on your own hardware double-checks the wake word, removes the wake sound and detects when you stop speaking. It verifies "Okay Nabu", "Hey Jarvis" and "Hey Mycroft"; the Voice Preview Edition needs beta firmware. Home Assistant talks to the app over unencrypted HTTP, including the audio from your satellite microphones, so the documentation says to keep it on a trusted network.',
'**Voice timers.** Since 2026.12, timers on ESPHome voice satellites appear in Home Assistant, where you can add time, pause or cancel them.',
        ],
        note: 'Per the voice page, scripts can be exposed to LLMs and AI personalities can be configured.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With Home Assistant Link, only the audio goes to the cloud, where it is turned into text and the spoken reply is generated, while the actions themselves still run on your own Home Assistant, per the documentation.** An Ollama agent talks to a server you host, and the Ollama page adds no privacy statement. The OpenAI integration is a cloud service that works only with the official OpenAI endpoint. With only "Device control", a model reaches just the exposed entities; the separate "Home Assistant" tool set, for administrators, reaches everything and [acts without asking](https://www.home-assistant.io/integrations/llm/).',
          '[Nabu Casa\'s privacy page](https://www.nabucasa.com/privacy/) says its speech services rely on Microsoft Azure, that Nabu Casa does not proxy the requests or have access to your audio and text, and that privacy for them ultimately depends on Azure\'s policies. Home Assistant\'s own privacy policy says nothing is sent to Analytics unless you opt in, and that commercial services such as Link fall under the provider\'s policy.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'These are the project\'s declarations, not audit results. PromptQuorum has not inspected network traffic or the source code of the voice pipeline.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Link, Formerly Cloud: Price and What It Adds',
content: [
'**Home Assistant Link is Nabu Casa\'s optional subscription: $6.50 billed monthly or $65 billed yearly, before tax (€7.50 / €75 with tax), starting with a 31-day trial.** Assist does not require it.',
],
items: [
'**Voice processing.** Link can transcribe what you say and speak the replies for Assist, so a low-powered machine does not have to.',
'**Other benefits.** Remote access, off-site backups, Alexa and Google Home voice control, and better camera and music streaming, per the [pricing page](https://www.nabucasa.com/pricing/).',
'**Security note.** Nabu Casa [disabled Link remote access](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) for versions 2026.12.1 and older; it works again on 2026.12.2.',
],
note: 'The name changed with [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/). Version 2026.11 and older may still show the Cloud name.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Existing Home Assistant users** who want voice control without sending audio to a cloud service.',
          '**Tinkerers with a spare server or Raspberry Pi** who accept choosing and tuning speech engines per language.',
          '**People already running Ollama** who want to try an LLM agent on their home entities and accept that smaller models make more mistakes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Recognition quality and speed.** The timings above are the documentation\'s; PromptQuorum measured nothing.',
          '**LLM reliability.** The documentation warns that smaller models make more mistakes with control enabled; how often is untested here.',
          '**Hardware sizing.** No minimum RAM or CPU is stated for Whisper or for Ollama models, and no model is recommended.',
          '**Privacy claims.** The Nabu Casa and Microsoft Azure statements about voice data were read, not audited.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Jarvis](/power-local-llm/jarvis-mac-review)',
            Platforms: 'macOS',
            'Price / license': 'Free / open source',
            'Key difference': 'Single-computer desktop assistant with bundled Llama, Whisper and Kokoro, per its listing',
          },
          {
            App: '[Voxa](/power-local-llm/voxa-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Local-first desktop voice assistant with optional cloud voice',
          },
          {
            App: '[Dograh](/power-local-llm/dograh-review)',
            Platforms: 'Web (self-hosted)',
            'Price / license': 'Free self-hosted / BSD-2-Clause',
            'Key difference': 'Voice-agent platform with telephony and bring-your-own model',
          },
        ],
        note:
          'Assist is a pipeline inside a home-automation server, so these are the nearest voice assistants in the directory rather than direct substitutes; confirm each app\'s current price, license and platforms on its own page.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an LLM to use Assist?',
            a:
              'No. The built-in sentence matching handles device commands without one; an LLM agent is optional and needs a model that supports tools before it can control devices.',
          },
          {
            q: 'What can Speech-to-Phrase not do?',
            a:
              'It is a close-ended model that understands only a subset of Assist commands, so shopping lists, timers and broadcasts are not usable out of the box; Whisper tries to transcribe everything but is slower.',
          },
          {
            q: 'Does Ollama work with sentence triggers?',
            a:
              'Yes. Home Assistant checks your sentence triggers first, and a matching trigger answers without involving the Ollama agent. For small models that chat poorly with tools selected, the Ollama page suggests a second agent on the same model without tools.',
          },
          {
            q: 'Will Assist work in my language?',
            a:
              'Language support is rated separately for local processing and for Home Assistant Link on a four-step scale from Not supported to Fully supported, so check the table for your language and engine first.',
          },
          {
            q: 'Can a phone listen for a wake word?',
            a:
              'Yes on Android, as an experimental feature: detection runs on the phone, with "Hey Jarvis" or "Hey Nabu" as examples, and costs battery. For iPhone, the documentation describes triggering an Assist shortcut with iOS Voice Control instead.',
          },
          {
            q: 'Is the OpenAI integration free?',
            a:
              'No. The documentation calls it a paid service that needs an API key and advises monitoring costs and setting usage limits.',
          },
{
q: 'How much does Home Assistant Cloud (Home Assistant Link) cost?',
a: 'Nabu Casa lists a monthly plan at $6.50 and a yearly plan at $65, both before tax (€7.50 and €75 with tax included), after a 31-day trial. Home Assistant itself and local Assist are free.',
},
{
q: 'Which speech-to-text option gives the best voice recognition?',
a: 'The documentation publishes no accuracy ranking. It offers Speech-to-Phrase for fast home control with a fixed set of commands, Whisper for open-ended speech on powerful hardware, and Link for processing without extra hardware. Quality depends on your language.',
},
{
q: 'What is next-generation voice?',
a: 'A preview in Home Assistant Labs since 2026.12 that double-checks the wake word with a larger model on your own hardware and lets you say the wake word and command in one go.',
},
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Assist is an actively developed way to add voice control to a Home Assistant system, with an offline route described in the documentation plus optional cloud and LLM routes. Against that, it needs a Home Assistant installation, the full local pipeline needs Home Assistant OS, Whisper is slower on small boards per the documentation, and LLM control depends on a model that handles tools well. It suits existing Home Assistant users who want voice that stays in the house and are willing to tune it; anyone who wants a standalone voice assistant should look at the alternatives above.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Assist voice control](https://www.home-assistant.io/voice_control/) — overview, supported devices and languages.',
          '[Local voice assistant guide](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase, Whisper, Piper and timings.',
          '[Home Assistant Link voice setup](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — what is sent to the cloud.',
          '[Ollama integration](https://www.home-assistant.io/integrations/ollama/) — requirements, tools support and caveats.',
          '[OpenAI Conversation integration](https://www.home-assistant.io/integrations/openai_conversation/) — cloud service and paid API.',
          '[Wyoming Protocol integration](https://www.home-assistant.io/integrations/wyoming/) — supported voice services and setup.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — price, wake words and local processing.',
          '[Installation](https://www.home-assistant.io/installation/) — Home Assistant OS and Container.',
          '[Nabu Casa pricing](https://www.nabucasa.com/pricing/) — Home Assistant Link price, benefits and trial.',
          '[Home Assistant privacy policy](https://www.home-assistant.io/privacy/) — analytics and cloud scope.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — release date and license.',
'[Home Assistant 2026.12 release notes](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — Link rename, next-generation voice, voice timers.',
'[Voice support integration](https://www.home-assistant.io/integrations/voice_support/) — next-generation voice preview.',
'[LLM integration](https://www.home-assistant.io/integrations/llm/) — tool sets for conversation agents.',
'[Critical security update 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — affected versions and remote access.',
'[Nabu Casa privacy](https://www.nabucasa.com/privacy/) — voice data handling.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Piper TTS Review](/power-local-llm/piper-tts-review) — the speech-output engine Assist offers for local voices.',
          '[Whisper.cpp Review](/power-local-llm/whisper-cpp-review) — another way to run Whisper speech recognition locally.',
          '[Ollama Review](/power-local-llm/ollama-review) — the local LLM server the Ollama integration connects to.',
          '[Voice and Audio Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — the category comparison this review belongs to.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
'[Home Generative Agent Review](/power-local-llm/home-generative-agent-review) — an AI agent add-on for Home Assistant.',
'[OpenVoiceOS Review](/power-local-llm/openvoiceos-review) — a standalone open-source voice platform.',
'[Home Assistant Green Successor 2027: Wait or Buy Now?](/smart-home/home-assistant-green-successor) — whether to wait for a Green successor before buying hub hardware.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-de.webp',
    title: 'Home-Assistant-Assist-Rezension: lokale Sprachsteuerung und LLM-Agenten',
    seoTitle: 'Home Assistant Assist: lokale Sprachsteuerung & LLMs',
    intro:
      'Assist ist der Sprachassistent in [Home Assistant](https://www.home-assistant.io/voice_control/), der Open-Source-Software für das Smart Home. Er kann vollständig auf Ihrer eigenen Hardware laufen: Whisper oder Speech-to-Phrase übernehmen die Spracherkennung, Piper die Sprachausgabe, verbunden über das Wyoming-Protokoll. Anfragen lassen sich zudem an ein LLM weitergeben, etwa an eines, das Ollama bereitstellt. Diese Rezension behandelt nur diese Sprach- und LLM-Pipeline, nicht Home Assistant insgesamt, und stützt sich auf die Projektdokumentation statt auf eigene Tests.',
    metaDescription:
      'Home-Assistant-Assist-Rezension: Der integrierte Sprachassistent läuft lokal mit Whisper und Piper, auf Wunsch mit Ollama-LLM-Agenten. Aus der Doku.',
    twitterDescription:
      'Home-Assistant-Assist-Rezension: lokale Sprachsteuerung mit Whisper, Piper und Wyoming sowie Ollama-LLM-Agenten. Was die Doku bestätigt und was offen bleibt.',
    audience:
      'Home-Assistant-Nutzer und Smart-Home-Bastler, die eine Sprachsteuerung wünschen, die im Haus bleibt, und wissen müssen, was die Dokumentation bestätigt, was experimentell ist und was die Cloud-Option kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Home Assistant Assist Rezension',
    targetKeywords: [
      'home assistant assist rezension',
      'home assistant lokaler sprachassistent',
      'assist whisper piper wyoming',
      'home assistant ollama konversationsagent',
      'offline sprachsteuerung smart home',
      'home assistant voice preview edition',
      'home assistant llm sprachassistent',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Assist, der in Home Assistant eingebaute Sprachassistent (Version 2026.12.2 vom 10. Dezember 2026), kann vollständig auf Ihrer eigenen Hardware laufen.** Die komplette lokale Pipeline setzt Home Assistant OS voraus, ein KI-Agent ist optional. Diese Rezension stützt sich auf die Dokumentation, nicht auf Tests.',
    quickAnswerTop: {
      de: {
        question: 'Kann Assist komplett offline laufen?',
        answer:
          'Laut Dokumentation ja: Spracherkennung, Sprachausgabe und Wake-Word-Erkennung können auf Ihrer eigenen Hardware laufen, und die Anleitung für lokale Nutzung schreibt: „Your spoken commands never leave your home.“ Home Assistant Link (früher Home Assistant Cloud) und Cloud-LLMs sind optionale Alternativen.',
        bullets: [
          'Eingebaute Sätze steuern Geräte und Bereiche ganz ohne LLM.',
          'Speech-to-Phrase ist die schnelle, begrenzte lokale Erkennung; Whisper ist die offene.',
          'Das Wyoming-Protokoll verbindet Erkennung, Stimmen und Wake-Word-Engines, auch auf einem anderen Rechner.',
          'Ollama und OpenAI können darauf aufbauend als Konversationsagenten dienen.',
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
        label: 'Was ist Assist?',
        anchor: 'what-is-assist',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Deutsch: Erkennung und Stimmen',
        anchor: 'language-support',
      },
      {
        label: 'So gelingt der Einstieg',
        anchor: 'getting-started',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link (Cloud)',
anchor: 'home-assistant-link',
},
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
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
              'Assist ist der Open-Source-Sprachassistent in Home Assistant, der gesprochene oder getippte Befehle in Smart-Home-Aktionen umsetzt, lokal oder mit Cloud- und LLM-Hilfe.',
          },
          {
            type: 'plain-terms',
            text:
              'Sie sprechen in ein Mikrofongerät, eine Sprach-Engine wandelt Ihre Worte in Text um, Home Assistant ordnet den Text einer Geräteaktion zu oder fragt ein LLM, und eine Stimme liest die Antwort vor.',
          },
        ],
        items: [
          'Pflege: Version 2026.12.2 erschien am 10. Dezember 2026, der letzte Push im Repository war am 18. Dezember 2026; ein Hinweis auf ein verwaistes Projekt entfällt.',
          'Lizenz: Open Source unter Apache-2.0, kostenlos nutzbar; Geld kosten nur Home Assistant Link, kostenpflichtige Cloud-LLM-APIs und manche Sprach-Hardware.',
          'Geschichte: Assist kam mit Home Assistant 2023.2, die Ollama-Integration folgte mit 2024.4.',
          'Umfang: eine Sprachschicht innerhalb einer größeren Plattform, Sie betreiben also einen Home-Assistant-Server (oder tun es bereits).',
          'Die LLM-Steuerung des Hauses läuft über das Werkzeugset „Device control“ und funktioniert nur mit Modellen, die Tools unterstützen.',
'Home Assistant Cloud heißt jetzt Home Assistant Link: derselbe Dienst unter neuem Namen, laut den Versionshinweisen zu 2026.12.',
'Sicherheit: Aktualisieren Sie auf 2026.12.2 oder neuer; die Version behebt kritische Schwachstellen, die das Projekt am 11. Dezember 2026 bekanntgab.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Diese Rezension stützt sich auf die Dokumentation und Versionshinweise von Home Assistant, die GitHub-Release-Seite und die Seiten von Nabu Casa. PromptQuorum hat die Pipeline weder installiert noch gemessen; Erkennungsqualität, Latenz und Zuverlässigkeit der LLMs werden daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'Was ist Assist?',
        content: [
          '**Assist ist der in Home Assistant integrierte Sprach- und Textassistent, der Befehle in Smart-Home-Aktionen übersetzt.** Laut Dokumentation kam er mit Home Assistant 2023.2 und läuft in der Companion-App, auf der Home Assistant Voice Preview Edition und auf Geräten, die mit ESPHome gebaut sind.',
          'Diese Rezension behandelt nur die Assist-Pipeline: Wake Word, Spracherkennung, Konversationsagent und Sprachausgabe. Home Assistant selbst mit seinen Geräteintegrationen und Automatisierungen bleibt außen vor. Die Wyoming-Protocol-Integration, eingeführt mit 2023.5, lässt Home Assistant lokale Sprach- und Wake-Word-Dienste nutzen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Assist ist kein separater Download: Sie erhalten es mit der Installation von Home Assistant und ergänzen Sprachdienste anschließend als Apps.**',
        ],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'Home Assistant OS',
            Bezug:
              '[Installationsanleitung](https://www.home-assistant.io/installation/): Green, Raspberry Pi, Odroid, x86-64, VMs',
          },
          {
            Option: 'Container',
            Bezug: 'Docker o. Ä. unter Linux; kein Zugriff auf Apps, also keine Whisper- oder Piper-Apps',
          },
          {
            Option: 'Companion-App',
            Bezug:
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android), [F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal), [App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            Option: 'Sprach-Hardware',
            Bezug: '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/): UVP 69 $ ohne Steuer oder 59 € inkl. Steuer',
          },
          {
Option: 'Home Assistant Link',
Bezug: '[Nabu Casa](https://www.nabucasa.com/pricing/): 7,50 €/Monat oder 75 €/Jahr inkl. Steuer; 31 Tage Test',
},
          {
            Option: 'Website',
            Bezug: '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[home-assistant/core](https://github.com/home-assistant/core), Apache-2.0',
          },
        ],
        note:
          'Geprüfte Version: Home Assistant Core 2026.12.2, laut GitHub am 10. Dezember 2026 veröffentlicht; letzter Push im Projekt am 18. Dezember 2026. Sie behebt [kritische Schwachstellen](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/), also aktualisieren Sie. Preise wie am 18. Dezember 2026 gelistet; die Nabu-Casa-Seite bietet weitere Währungen an.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Die Dokumentation nennt Zeiten nur für wenige Referenzgeräte; alles darüber hinaus ist Schätzarbeit.**',
        ],
        columns: ['Punkt', 'Angaben der Quellen'],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Angaben der Quellen': 'Home Assistant OS für die komplette Pipeline; Container-Installationen haben keine Apps',
          },
          {
            Punkt: 'Spracherkennung',
            'Angaben der Quellen':
              'Speech-to-Phrase: unter 1 Sekunde auf Green oder Pi 4. Whisper: etwa 8 Sekunden auf dem Pi 4, unter 1 Sekunde auf einem Intel NUC',
          },
          {
            Punkt: 'Sprachausgabe',
            'Angaben der Quellen': 'Piper, für den Pi 4 optimiert: 1,6 Sekunden Sprache pro Sekunde bei Modellen mittlerer Qualität',
          },
          {
            Punkt: 'LLM-Agent',
            'Angaben der Quellen': 'Ein Ollama-Server im Netzwerk; nur Modelle mit Tool-Unterstützung können „Device control“ nutzen',
          },
          {
            Punkt: 'Freigegebene Entitäten',
            'Angaben der Quellen': 'Nur Nötiges freigeben; Ollama-Kontextfenster standardmäßig 8192 Token, mindestens 2048',
          },
          {
            Punkt: 'Wake Word',
            'Angaben der Quellen':
              'Voice Preview Edition: „Okay Nabu“, „Hey Jarvis“ oder „Hey Mycroft“ auf dem Gerät; openWakeWord läuft über Wyoming',
          },
        ],
        note:
          'Die Qualität hängt von der Sprache ab; prüfen Sie daher vor dem Hardwarekauf die Sprachtabelle für jede Option.',
      },
      languageSupport: {
        id: 'language-support',
        title: 'Deutsch im Detail: Erkennungsmodell, eingebaute Befehle, Stimmen',
        content: [
          '**Für Deutsch gibt es zwei lokale Erkennungswege: die Whisper-App, die dafür inzwischen ein anderes Modell wählt, und Speech-to-Phrase.** Stand 18. Dezember 2026, aus Dokumentation und Changelogs, nicht selbst gemessen.',
        ],
        items: [
          '**Neues Erkennungsmodell.** Ab Version 3.8.0 wählt die [Whisper-App](https://github.com/home-assistant/apps/blob/master/whisper/CHANGELOG.md) für Deutsch bei den Voreinstellungen (model und stt_library auf auto) das Modell Fluid Speech Pro, eine Weiterentwicklung von Parakeet v3. Laut [Dokumentation](https://github.com/home-assistant/apps/blob/master/whisper/DOCS.md) braucht ein Befehl auf einem Raspberry Pi 5 etwa 0,35 Sekunden; der erste Start lädt rund 800 MB. Die oben genannten Whisper-Zeiten aus der Anleitung gelten für dieses Modell nicht.',
          '**Speech-to-Phrase.** Deutsch steht in der [Sprachliste der App](https://github.com/home-assistant/apps/blob/master/speech_to_phrase/DOCS.md). Die Erkennung bleibt auf bekannte Befehle beschränkt.',
          '**Eingebaute Befehle.** Das [Satzpaket 2026.12.1](https://pypi.org/project/home-assistant-intents/2026.12.1/), das Home Assistant 2026.12.2 nutzt, deckt für Deutsch 42 Arten von Aktionen ab, darunter Timer, Listen, Klima, Medien und Durchsagen.',
          '**Stimmen.** Für Piper gibt es mehrere deutsche Stimmen, zum Beispiel Thorsten in den Qualitätsstufen low, medium und high ([Stimmenverzeichnis](https://huggingface.co/rhasspy/piper-voices/tree/main)).',
          '**Schweiz.** Der Sprachprüfer auf der [Seite zur Voice Preview Edition](https://www.home-assistant.io/voice-pe/) zeigt für Deutsch (Deutschland) lokale Verarbeitung als unterstützt an, für Deutsch (Schweiz) dagegen als nicht unterstützt.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Schritte folgen der Dokumentation; PromptQuorum hat sie nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'Home Assistant OS installieren',
            whyItMatters:
              'Nutzen Sie Home Assistant OS auf einem Green, Raspberry Pi, x86-64-Rechner oder in einer VM, wenn Sie die Apps für lokale Sprache möchten.',
          },
          {
            title: 'Sprachdienste hinzufügen',
            whyItMatters:
              'Starten Sie die Apps Whisper, Piper oder Speech-to-Phrase; die Wyoming-Integration erkennt sie, und Sie fügen sie dort hinzu.',
          },
          {
            title: 'Sprachassistenten anlegen',
            whyItMatters:
              'Wählen Sie unter Einstellungen, Sprachassistenten die Sprach-Engines und den Konversationsagenten: den eingebauten oder ein LLM wie Ollama. Ist „Befehle bevorzugt lokal verarbeiten“ aktiv, versucht zuerst der eingebaute Agent jeden Befehl.',
          },
          {
            title: 'Mikrofon ergänzen',
            whyItMatters:
              'Nutzen Sie die Companion-App, eine Voice Preview Edition oder ein ESPHome-Gerät, und geben Sie nur die Entitäten frei, die gesteuert werden sollen.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus der Home-Assistant-Dokumentation; nichts davon wurde unabhängig getestet.**',
        ],
        items: [
          '**Eingebaute und eigene Sätze.** Von der Community beigetragene Sätze verarbeiten Befehle wie das Einschalten eines Lichts; eigene Sätze fügen Sie unter custom_sentences hinzu und verarbeiten sie mit intent_script, oder Sie starten Automatisierungen per Sentence-Trigger.',
          '**Wyoming-Dienste.** Die Wyoming-Protocol-Integration verbindet Speech-to-Phrase, Whisper, Piper und openWakeWord und kann auf einen Dienst auf einem anderen Gerät im Netzwerk verweisen, was bei aufwendigen Engines wie Whisper hilft.',
          '**LLM-Konversationsagenten.** Ollama- und OpenAI-Agenten verstehen freier formulierte Anfragen; mit dem Werkzeugset „Device control“ können sie die freigegebenen Entitäten abfragen und steuern.',
          '**Sprach-Hardware.** Neben der Voice Preview Edition nennt die Sprachseite ESPHome-ESP32-Satelliten (ein Eigenbau für 13 $), ein experimentelles Linux-Voice-Assistant für x64- oder ARM64-Systeme und einen analogen Telefonaufbau.',
          '**Feinabstimmung.** Optionen zur Feinabstimmung von Whisper und Piper sind auf der Seite der jeweiligen App dokumentiert.',
'**Lokale Befehle zuerst.** Mit der bevorzugt lokalen Verarbeitung gehen nur die Befehle an den KI-Agenten, die der eingebaute Agent nicht versteht.',
'**Sprachsteuerung der nächsten Generation (Vorschau).** Neu in 2026.12 unter Labs: Eine [Voice-Support](https://www.home-assistant.io/integrations/voice_support/)-App auf Ihrer Hardware prüft das Wake Word ein zweites Mal, der Signalton entfällt, und sie erkennt, wann Sie fertig gesprochen haben. Sie verifiziert „Okay Nabu“, „Hey Jarvis“ und „Hey Mycroft“; die Voice Preview Edition braucht Beta-Firmware. Home Assistant spricht unverschlüsselt per HTTP mit der App, auch der Ton der Satelliten-Mikrofone läuft darüber; daher gehört sie laut Dokumentation in ein vertrauenswürdiges Netz.',
'**Sprach-Timer.** Seit 2026.12 erscheinen Timer von ESPHome-Sprachsatelliten in Home Assistant und lassen sich dort verlängern, pausieren oder abbrechen.',
        ],
        note: 'Laut Sprachseite lassen sich Skripte für LLMs freigeben und KI-Persönlichkeiten konfigurieren.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Bei Home Assistant Link wird laut Dokumentation nur das Audio zur Spracherkennung und Sprachausgabe in die Cloud gesendet, während die Aktionen weiter auf Ihrem eigenen Home Assistant laufen.** Ein Ollama-Agent spricht mit einem Server, den Sie selbst betreiben, und die Ollama-Seite enthält keine Datenschutzaussage. Die OpenAI-Integration ist ein Cloud-Dienst, der nur mit dem offiziellen OpenAI-Endpunkt funktioniert. Mit „Device control“ allein erreicht ein Modell nur die freigegebenen Entitäten; das separate Werkzeugset „Home Assistant“ für Administratoren erreicht alles und [handelt ohne Rückfrage](https://www.home-assistant.io/integrations/llm/).',
          'Die [Datenschutzseite von Nabu Casa](https://www.nabucasa.com/privacy/) gibt an, dass die Sprachdienste auf Microsoft Azure beruhen, Nabu Casa die Anfragen nicht selbst weiterleitet und keinen Zugriff auf Audio und Text hat und der Datenschutz dafür letztlich von den Azure-Richtlinien abhängt. Laut der Datenschutzerklärung von Home Assistant wird nichts an Analytics gesendet, solange Sie nicht zustimmen; für kommerzielle Dienste wie Link gilt die Erklärung des Anbieters.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Dies sind Erklärungen des Projekts, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode der Sprach-Pipeline untersucht.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Link (früher Cloud): Preis und Zusatzfunktionen',
content: [
'**Home Assistant Link ist das optionale Abo von Nabu Casa für 7,50 € im Monat oder 75 € im Jahr inklusive Steuer, mit 31 Tagen Testzeit.** Assist setzt es nicht voraus.',
],
items: [
'**Sprachverarbeitung.** Spracherkennung und Sprachausgabe für Assist, damit ein schwacher Rechner sie nicht selbst leisten muss.',
'**Weitere Leistungen.** Fernzugriff, externe Backups, Sprachsteuerung per Alexa und Google Home sowie besseres Kamera- und Musik-Streaming, laut [Preisseite](https://www.nabucasa.com/pricing/).',
'**Sicherheitshinweis.** Nabu Casa hat den [Link-Fernzugriff abgeschaltet](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) für Versionen bis 2026.12.1; mit 2026.12.2 funktioniert er wieder.',
],
note: 'Der Name wechselte mit [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/). Version 2026.11 und älter zeigen unter Umständen noch den Namen Cloud.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Bestehende Home-Assistant-Nutzer**, die Sprachsteuerung ohne Audio-Upload in eine Cloud wünschen.',
          '**Bastler mit einem freien Server oder Raspberry Pi**, die Sprach-Engines je Sprache auswählen und abstimmen möchten.',
          '**Wer bereits Ollama betreibt**, einen LLM-Agenten an den eigenen Hausentitäten ausprobieren will und in Kauf nimmt, dass kleinere Modelle mehr Fehler machen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Erkennungsqualität und Tempo.** Die obigen Zeiten stammen aus der Dokumentation; PromptQuorum hat nichts gemessen.',
          '**Zuverlässigkeit der LLMs.** Die Dokumentation warnt, dass kleinere Modelle bei aktivierter Steuerung mehr Fehler machen; wie oft, wurde hier nicht getestet.',
          '**Hardware-Dimensionierung.** Für Whisper oder Ollama-Modelle ist weder ein Mindest-RAM noch eine Mindest-CPU genannt, und kein Modell wird empfohlen.',
          '**Datenschutzaussagen.** Die Angaben von Nabu Casa und Microsoft Azure zu Sprachdaten wurden gelesen, nicht geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Jarvis](/de/power-local-llm/jarvis-mac-review)',
            Plattformen: 'macOS',
            'Preis / Lizenz': 'Kostenlos / Open Source',
            'Wichtigster Unterschied': 'Desktop-Assistent für einen Rechner mit mitgeliefertem Llama, Whisper und Kokoro, laut Eintrag',
          },
          {
            App: '[Voxa](/de/power-local-llm/voxa-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Lokaler Desktop-Sprachassistent mit optionaler Cloud-Stimme',
          },
          {
            App: '[Dograh](/de/power-local-llm/dograh-review)',
            Plattformen: 'Web (selbst gehostet)',
            'Preis / Lizenz': 'Selbst gehostet kostenlos / BSD-2-Clause',
            'Wichtigster Unterschied': 'Plattform für Sprachagenten mit Telefonie und eigenem Modell',
          },
        ],
        note:
          'Assist ist eine Pipeline innerhalb eines Hausautomations-Servers; die Tabelle nennt daher die nächstliegenden Sprachassistenten im Verzeichnis, keine direkten Ersatzlösungen. Prüfen Sie Preis, Lizenz und Plattformen jeweils auf der Seite der App.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Brauche ich ein LLM, um Assist zu nutzen?',
            a:
              'Nein. Die eingebaute Satzerkennung verarbeitet Gerätebefehle auch ohne; ein LLM-Agent ist optional und braucht ein Modell mit Tool-Unterstützung, um Geräte zu steuern.',
          },
          {
            q: 'Was kann Speech-to-Phrase nicht?',
            a:
              'Es ist ein geschlossenes Modell, das nur einen Teil der Assist-Befehle versteht; Einkaufslisten, Timer und Durchsagen sind daher ab Werk nicht nutzbar. Whisper versucht alles zu transkribieren, ist aber langsamer.',
          },
          {
            q: 'Funktioniert Ollama mit Sentence-Triggern?',
            a:
              'Ja. Home Assistant prüft zuerst Ihre Sentence-Trigger; passt einer, antwortet er, ohne den Ollama-Agenten einzubeziehen. Für kleine Modelle, die mit Werkzeugen schlecht plaudern, empfiehlt die Ollama-Seite einen zweiten Agenten mit demselben Modell ohne Werkzeuge.',
          },
          {
            q: 'Funktioniert Assist in meiner Sprache?',
            a:
              'Die Sprachunterstützung wird für lokale Verarbeitung und für Home Assistant Link getrennt auf einer vierstufigen Skala von „Nicht unterstützt“ bis „Vollständig unterstützt“ bewertet; prüfen Sie zuerst die Tabelle für Ihre Sprache und Engine.',
          },
          {
            q: 'Kann ein Smartphone auf ein Wake Word hören?',
            a:
              'Unter Android ja, als experimentelle Funktion: Die Erkennung läuft auf dem Telefon, Beispiele sind „Hey Jarvis“ und „Hey Nabu“, und sie kostet Akku. Fürs iPhone beschreibt die Dokumentation stattdessen, per iOS-Sprachsteuerung einen Assist-Kurzbefehl auszulösen.',
          },
          {
            q: 'Ist die OpenAI-Integration kostenlos?',
            a:
              'Nein. Die Dokumentation nennt sie einen kostenpflichtigen Dienst, der einen API-Schlüssel braucht, und rät dazu, die Kosten zu beobachten und Nutzungslimits zu setzen.',
          },
{
q: 'Was kostet Home Assistant Cloud (Home Assistant Link)?',
a: 'Nabu Casa nennt 7,50 € im Monat oder 75 € im Jahr inklusive Steuer, nach 31 Tagen Testzeit. Home Assistant selbst und das lokale Assist sind kostenlos.',
},
{
q: 'Welche Spracherkennung liefert die besten Ergebnisse?',
a: 'Die Dokumentation veröffentlicht keine Genauigkeitsrangliste. Speech-to-Phrase eignet sich für schnelle Haussteuerung mit festem Befehlssatz, Whisper für freie Sprache auf starker Hardware, Link für Verarbeitung ohne zusätzliche Hardware. Die Qualität hängt von der Sprache ab.',
},
{
q: 'Was ist die Sprachsteuerung der nächsten Generation?',
a: 'Eine Vorschau in Home Assistant Labs seit 2026.12, die das Wake Word mit einem größeren Modell auf Ihrer Hardware gegenprüft und Wake Word und Befehl in einem Zug erlaubt.',
},
          {
            q: 'Funktioniert die lokale Sprachsteuerung auf Deutsch?',
            a: 'Laut Dokumentation ja: Speech-to-Phrase unterstützt Deutsch, die Whisper-App wählt ab Version 3.8.0 standardmäßig Fluid Speech Pro, und Piper bietet deutsche Stimmen. Für die Spracheinstellung Deutsch (Schweiz) weist der Sprachprüfer keine lokale Verarbeitung aus.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Assist ist ein aktiv weiterentwickelter Weg, ein Home-Assistant-System um Sprachsteuerung zu ergänzen, mit dokumentierter vollständig lokaler Route sowie optionalen Cloud- und LLM-Routen. Dem stehen gegenüber: Es braucht eine Home-Assistant-Installation, die komplette lokale Pipeline setzt Home Assistant OS voraus, Whisper ist laut Dokumentation auf kleinen Boards langsamer, und die LLM-Steuerung hängt von einem Modell ab, das gut mit Werkzeugen umgeht. Es eignet sich für bestehende Home-Assistant-Nutzer, die Sprache im Haus halten und bereit sind, sie abzustimmen; wer einen eigenständigen Sprachassistenten sucht, sollte sich die Alternativen oben ansehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Assist-Sprachsteuerung](https://www.home-assistant.io/voice_control/) — Überblick, unterstützte Geräte und Sprachen.',
          '[Anleitung für den lokalen Sprachassistenten](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase, Whisper, Piper und Zeitangaben.',
          '[Sprach-Einrichtung mit Home Assistant Link](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — was an die Cloud gesendet wird.',
          '[Ollama-Integration](https://www.home-assistant.io/integrations/ollama/) — Voraussetzungen, Tool-Unterstützung und Einschränkungen.',
          '[OpenAI-Conversation-Integration](https://www.home-assistant.io/integrations/openai_conversation/) — Cloud-Dienst und kostenpflichtige API.',
          '[Wyoming-Protocol-Integration](https://www.home-assistant.io/integrations/wyoming/) — unterstützte Sprachdienste und Einrichtung.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — Preis, Wake Words und lokale Verarbeitung.',
          '[Installation](https://www.home-assistant.io/installation/) — Home Assistant OS und Container.',
          '[Preise von Nabu Casa](https://www.nabucasa.com/pricing/) — Preis, Leistungen und Testzeitraum von Home Assistant Link.',
          '[Datenschutzerklärung von Home Assistant](https://www.home-assistant.io/privacy/) — Analytics und Geltungsbereich der Cloud.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — Veröffentlichungsdatum und Lizenz.',
'[Versionshinweise Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — Umbenennung in Link, neue Sprachsteuerung, Sprach-Timer.',
'[Voice-Support-Integration](https://www.home-assistant.io/integrations/voice_support/) — Vorschau der neuen Sprachsteuerung.',
'[LLM-Integration](https://www.home-assistant.io/integrations/llm/) — Werkzeugsets für Konversationsagenten.',
'[Kritisches Sicherheitsupdate 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — betroffene Versionen und Fernzugriff.',
'[Datenschutz bei Nabu Casa](https://www.nabucasa.com/privacy/) — Umgang mit Sprachdaten.',
          '[Whisper-App: Dokumentation](https://github.com/home-assistant/apps/blob/master/whisper/DOCS.md) — Modellwahl je Sprache.',
          '[Whisper-App: Changelog](https://github.com/home-assistant/apps/blob/master/whisper/CHANGELOG.md) — Modellwechsel in Version 3.8.0.',
          '[Speech-to-Phrase-App](https://github.com/home-assistant/apps/blob/master/speech_to_phrase/DOCS.md) — unterstützte Sprachen.',
          '[home-assistant-intents 2026.12.1](https://pypi.org/project/home-assistant-intents/2026.12.1/) — eingebaute Sätze je Sprache.',
          '[Piper-Stimmenverzeichnis](https://huggingface.co/rhasspy/piper-voices/tree/main) — deutsche Stimmen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Piper-TTS-Rezension](/de/power-local-llm/piper-tts-review) — die Sprachausgabe-Engine, die Assist für lokale Stimmen anbietet.',
          '[Whisper.cpp-Rezension](/de/power-local-llm/whisper-cpp-review) — eine weitere Möglichkeit, Whisper-Spracherkennung lokal zu betreiben.',
          '[Ollama-Rezension](/de/power-local-llm/ollama-review) — der lokale LLM-Server, mit dem sich die Ollama-Integration verbindet.',
          '[Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — der Kategorievergleich, zu dem diese Rezension gehört.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
'[Home Generative Agent im Test](/de/power-local-llm/home-generative-agent-review) — ein KI-Agent als Ergänzung für Home Assistant.',
'[OpenVoiceOS im Test](/de/power-local-llm/openvoiceos-review) — eine eigenständige Open-Source-Sprachplattform.',
'[Home Assistant Green Nachfolger 2027: Warten oder kaufen?](/de/smart-home/home-assistant-green-successor) — ob Sie vor dem Kauf von Hub-Hardware auf einen Nachfolger des Green warten sollten.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-es.webp',
    title: 'Reseña de Home Assistant Assist: control por voz local y agentes LLM',
    seoTitle: 'Reseña de Home Assistant Assist: voz local y agentes LLM',
    intro:
      'Assist es el asistente de voz integrado en [Home Assistant](https://www.home-assistant.io/voice_control/), el software de código abierto para el hogar inteligente. Puede funcionar por completo en tu propio hardware: Whisper o Speech-to-Phrase se encargan del reconocimiento de voz y Piper de la salida de voz, conectados mediante el protocolo Wyoming. También puede pasar las peticiones a un LLM, por ejemplo uno servido con Ollama. Esta reseña cubre solo esa canalización de voz y LLM, no Home Assistant en conjunto, y se basa en la documentación del proyecto y no en pruebas prácticas.',
    metaDescription:
      'Reseña de Home Assistant Assist: asistente de voz integrado que funciona en local con Whisper y Piper y admite agentes LLM de Ollama. Sin pruebas.',
    twitterDescription:
      'Reseña de Home Assistant Assist: control por voz local con Whisper, Piper y Wyoming, más agentes LLM de Ollama. Lo que confirma la documentación y lo que deja abierto.',
    audience:
      'Usuarios de Home Assistant y aficionados al hogar inteligente que quieren un control por voz que se quede en casa y necesitan saber qué confirma la documentación, qué es experimental y cuánto cuesta la opción en la nube.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Home Assistant Assist',
    targetKeywords: [
      'reseña home assistant assist',
      'asistente de voz local home assistant',
      'assist whisper piper wyoming',
      'agente de conversación ollama home assistant',
      'control por voz sin conexión hogar inteligente',
      'home assistant voice preview edition',
      'asistente de voz llm home assistant',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Assist, el asistente de voz integrado en Home Assistant (versión 2026.12.2, del 10 de diciembre de 2026), puede funcionar por completo en tu propio hardware.** La canalización local completa necesita Home Assistant OS y el agente de IA es opcional. Esta reseña se basa en la documentación, no en pruebas.',
    quickAnswerTop: {
      es: {
        question: '¿Puede Assist funcionar totalmente sin conexión?',
        answer:
          'Según la documentación, sí: el reconocimiento de voz, la voz de salida y la detección de la palabra de activación pueden ejecutarse en tu propio hardware, y la guía local dice: "Your spoken commands never leave your home." Home Assistant Link (antes Home Assistant Cloud) y los LLM en la nube son alternativas opcionales.',
        bullets: [
          'Las frases integradas controlan dispositivos y zonas sin ningún LLM.',
          'Speech-to-Phrase es el reconocimiento local rápido pero limitado; Whisper es el abierto.',
          'El protocolo Wyoming conecta reconocimiento, voces y motores de palabra de activación, también en otra máquina.',
          'Ollama y OpenAI pueden actuar como agentes de conversación encima de todo esto.',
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
        label: '¿Qué es Assist?',
        anchor: 'what-is-assist',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Cómo empezar',
        anchor: 'getting-started',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link (Cloud)',
anchor: 'home-assistant-link',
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
            text:
              'Assist es el asistente de voz de código abierto de Home Assistant que convierte órdenes habladas o escritas en acciones del hogar inteligente, en local o con ayuda de la nube y de un LLM.',
          },
          {
            type: 'plain-terms',
            text:
              'Hablas a un dispositivo con micrófono, un motor de voz convierte tus palabras en texto, Home Assistant lo asocia a una acción o consulta a un LLM, y una voz lee la respuesta.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2026.12.2 salió el 10 de diciembre de 2026 y el repositorio recibió cambios el 18 de diciembre de 2026, así que no procede ningún aviso de proyecto abandonado.',
          'Licencia: código abierto Apache-2.0, gratis de ejecutar; solo Home Assistant Link, las API de LLM de pago en la nube y algún hardware de voz cuestan dinero.',
          'Historia: Assist se introdujo en Home Assistant 2023.2; la integración con Ollama llegó con 2024.4.',
          'Alcance: una capa de voz dentro de una plataforma mayor, así que necesitas (o ya tienes) un servidor Home Assistant.',
          'El control del hogar con un LLM usa el conjunto de herramientas "Device control" y solo funciona con modelos que admiten herramientas.',
'Home Assistant Cloud ahora se llama Home Assistant Link: el mismo servicio con otro nombre, según las notas de la versión 2026.12.',
'Seguridad: actualiza a 2026.12.2 o posterior, que corrige vulnerabilidades críticas anunciadas por el proyecto el 11 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Esta reseña se basa en la documentación y las notas de versión de Home Assistant, la página de lanzamientos de GitHub y las páginas de Nabu Casa. PromptQuorum no ha instalado ni cronometrado la canalización, por lo que no se valoran la calidad del reconocimiento, la latencia ni la fiabilidad del LLM.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: '¿Qué es Assist?',
        content: [
          '**Assist es el asistente de voz y texto integrado en Home Assistant que asocia órdenes con acciones del hogar inteligente.** Según la documentación, se introdujo en Home Assistant 2023.2 y funciona en la app complementaria, en la Home Assistant Voice Preview Edition y en dispositivos creados con ESPHome.',
          'Esta reseña cubre solo la canalización de Assist: palabra de activación, voz a texto, agente de conversación y texto a voz. Home Assistant en sí, con sus integraciones de dispositivos y automatizaciones, queda fuera. La integración Wyoming Protocol, introducida en 2023.5, permite a Home Assistant usar servicios locales de voz y de palabra de activación.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Assist no es una descarga aparte: se obtiene instalando Home Assistant y añadiendo después los servicios de voz como apps.**',
        ],
        columns: ['Opción', 'Cómo conseguirlo'],
        rows: [
          {
            'Opción': 'Home Assistant OS',
            'Cómo conseguirlo':
              '[Guía de instalación](https://www.home-assistant.io/installation/): Green, Raspberry Pi, Odroid, x86-64, máquinas virtuales',
          },
          {
            'Opción': 'Contenedor',
            'Cómo conseguirlo': 'Docker o similar en Linux; sin acceso a apps, así que sin las apps de Whisper ni Piper',
          },
          {
            'Opción': 'App complementaria',
            'Cómo conseguirlo':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android), [F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal), [App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            'Opción': 'Hardware de voz',
            'Cómo conseguirlo':
              '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/): 69 $ sin impuestos o 59 € con impuestos (PVP recomendado)',
          },
          {
'Opción': 'Home Assistant Link',
'Cómo conseguirlo': '[Nabu Casa](https://www.nabucasa.com/pricing/): 7,50 €/mes o 75 €/año con impuestos; 31 días de prueba',
},
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[home-assistant/core](https://github.com/home-assistant/core), Apache-2.0',
          },
        ],
        note:
          'Versión analizada: Home Assistant Core 2026.12.2, publicada el 10 de diciembre de 2026 según GitHub; último envío de código el 18 de diciembre de 2026. Corrige [vulnerabilidades críticas](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/), así que actualiza. Precios publicados a 18 de diciembre de 2026; la página de Nabu Casa ofrece otras divisas.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La documentación solo da tiempos para unos pocos dispositivos de referencia; el dimensionamiento más allá es una estimación.**',
        ],
        columns: ['Elemento', 'Qué dicen las fuentes'],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Qué dicen las fuentes': 'Home Assistant OS para la canalización completa; las instalaciones en contenedor no tienen apps',
          },
          {
            Elemento: 'Voz a texto',
            'Qué dicen las fuentes':
              'Speech-to-Phrase: menos de 1 segundo en Green o Pi 4. Whisper: unos 8 segundos en Pi 4, menos de 1 segundo en un Intel NUC',
          },
          {
            Elemento: 'Texto a voz',
            'Qué dicen las fuentes': 'Piper, optimizado para la Pi 4: 1,6 segundos de voz por segundo con modelos de calidad media',
          },
          {
            Elemento: 'Agente LLM',
            'Qué dicen las fuentes': 'Un servidor Ollama en la red; solo los modelos que admiten herramientas usan "Device control"',
          },
          {
            Elemento: 'Entidades expuestas',
            'Qué dicen las fuentes': 'Expón solo lo necesario; la ventana de contexto de Ollama es de 8192 tokens por defecto, mínimo 2048',
          },
          {
            Elemento: 'Palabra de activación',
            'Qué dicen las fuentes':
              'Voice Preview Edition: "Okay Nabu", "Hey Jarvis" o "Hey Mycroft" en el dispositivo; openWakeWord funciona por Wyoming',
          },
        ],
        note:
          'La calidad varía según el idioma, así que consulta la tabla de idiomas de cada opción antes de comprar hardware.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**Estos pasos siguen la documentación; PromptQuorum no los ha ejecutado.**',
        ],
        numberedItems: [
          {
            title: 'Instala Home Assistant OS',
            whyItMatters:
              'Usa Home Assistant OS en un Green, una Raspberry Pi, un equipo x86-64 o una máquina virtual si quieres las apps para voz local.',
          },
          {
            title: 'Añade los servicios de voz',
            whyItMatters: 'Inicia las apps Whisper, Piper o Speech-to-Phrase; la integración Wyoming las descubre y las añades desde ahí.',
          },
          {
            title: 'Crea un asistente de voz',
            whyItMatters:
              'En Ajustes, Asistentes de voz, elige los motores de voz y el agente de conversación: el integrado o un LLM como Ollama. Con la preferencia por procesar las órdenes localmente activada, el agente integrado prueba primero cada orden.',
          },
          {
            title: 'Añade un micrófono',
            whyItMatters:
              'Usa la app complementaria, una Voice Preview Edition o un dispositivo ESPHome, y expón solo las entidades que quieras controlar.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la documentación de Home Assistant; nada se ha probado de forma independiente.**',
        ],
        items: [
          '**Frases integradas y personalizadas.** Frases aportadas por la comunidad gestionan órdenes como encender una luz; puedes añadir las tuyas en custom_sentences y tratarlas con intent_script, o iniciar automatizaciones con disparadores de frase (sentence triggers).',
          '**Servicios Wyoming.** La integración Wyoming Protocol conecta Speech-to-Phrase, Whisper, Piper y openWakeWord, y puede apuntar a un servicio en otro dispositivo de tu red, lo que ayuda con motores pesados como Whisper.',
          '**Agentes de conversación LLM.** Los agentes de Ollama y OpenAI entienden peticiones formuladas con más libertad; con el conjunto "Device control" pueden consultar y controlar las entidades que expongas.',
          '**Hardware de voz.** Además de la Voice Preview Edition, la página de voz menciona satélites ESPHome ESP32 (un montaje de 13 $), un Linux-Voice-Assistant experimental para sistemas x64 o ARM64 y un montaje con teléfono analógico.',
          '**Ajustes.** Las opciones de ajuste fino de Whisper y Piper están documentadas en la página de cada app.',
'**Primero las órdenes locales.** Con el procesamiento local preferente, solo llegan al agente de IA las órdenes que el agente integrado no entiende.',
'**Voz de nueva generación (vista previa).** Novedad de 2026.12 en Labs: una app [Voice support](https://www.home-assistant.io/integrations/voice_support/) en tu hardware vuelve a comprobar la palabra de activación, elimina el sonido de aviso y detecta cuándo terminas de hablar. Verifica "Okay Nabu", "Hey Jarvis" y "Hey Mycroft"; la Voice Preview Edition necesita firmware beta. Home Assistant se comunica con la app por HTTP sin cifrar, incluido el audio de los micrófonos de tus satélites, así que la documentación pide mantenerla en una red de confianza.',
'**Temporizadores por voz.** Desde 2026.12, los temporizadores de los satélites de voz ESPHome aparecen en Home Assistant, donde puedes ampliarlos, pausarlos o cancelarlos.',
        ],
        note: 'Según la página de voz, se pueden exponer scripts a los LLM y configurar personalidades de IA.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con Home Assistant Link solo se envía el audio a la nube para la transcripción y la síntesis de voz, mientras que las acciones siguen ejecutándose en tu propio Home Assistant, según la documentación.** Un agente de Ollama habla con un servidor que alojas tú, y la página de Ollama no añade ninguna declaración de privacidad. La integración de OpenAI es un servicio en la nube que solo funciona con el endpoint oficial de OpenAI. Solo con "Device control", el modelo llega únicamente a las entidades expuestas; el conjunto aparte "Home Assistant", para administradores, llega a todo y [actúa sin preguntar](https://www.home-assistant.io/integrations/llm/).',
          'La [página de privacidad de Nabu Casa](https://www.nabucasa.com/privacy/) indica que sus servicios de voz se apoyan en Microsoft Azure, que Nabu Casa no actúa de intermediario ni tiene acceso a tu audio y texto, y que la privacidad de esos servicios depende en último término de las políticas de Azure. La política de privacidad de Home Assistant señala que no se envía nada a Analytics si no lo autorizas, y que los servicios comerciales como Link se rigen por la política del proveedor.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Son declaraciones del proyecto, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente de la canalización de voz.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Link, antes Cloud: precio y qué añade',
content: [
'**Home Assistant Link es la suscripción opcional de Nabu Casa, a 7,50 € al mes o 75 € al año con impuestos, con 31 días de prueba.** Assist no la necesita.',
],
items: [
'**Procesamiento de voz.** Transcripción y síntesis para Assist, para que un equipo modesto no tenga que ejecutarlas.',
'**Otras ventajas.** Acceso remoto, copias de seguridad externas, control por voz con Alexa y Google Home y mejor transmisión de cámaras y música, según la [página de precios](https://www.nabucasa.com/pricing/).',
'**Nota de seguridad.** Nabu Casa [desactivó el acceso remoto de Link](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) en las versiones 2026.12.1 y anteriores; vuelve a funcionar con 2026.12.2.',
],
note: 'El nombre cambió con [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/). La versión 2026.11 y anteriores pueden seguir mostrando el nombre Cloud.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios actuales de Home Assistant** que quieren control por voz sin enviar audio a un servicio en la nube.',
          '**Aficionados con un servidor o una Raspberry Pi libres** que aceptan elegir y ajustar los motores de voz idioma por idioma.',
          '**Quienes ya usan Ollama** y quieren probar un agente LLM sobre las entidades de su casa, aceptando que los modelos pequeños se equivocan más.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad de reconocimiento.** Los tiempos anteriores son los de la documentación; PromptQuorum no midió nada.',
          '**Fiabilidad de los LLM.** La documentación advierte de que los modelos pequeños cometen más errores con el control activado; con qué frecuencia no se ha probado aquí.',
          '**Dimensionamiento del hardware.** No se indica RAM ni CPU mínimas para Whisper ni para los modelos de Ollama, y no se recomienda ningún modelo.',
          '**Declaraciones de privacidad.** Lo que dicen Nabu Casa y Microsoft Azure sobre los datos de voz se ha leído, no auditado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Jarvis](/es/power-local-llm/jarvis-mac-review)',
            Plataformas: 'macOS',
            'Precio / licencia': 'Gratis / código abierto',
            'Diferencia clave': 'Asistente de escritorio para un solo equipo con Llama, Whisper y Kokoro incluidos, según su ficha',
          },
          {
            App: '[Voxa](/es/power-local-llm/voxa-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Asistente de voz de escritorio local primero, con voz en la nube opcional',
          },
          {
            App: '[Dograh](/es/power-local-llm/dograh-review)',
            Plataformas: 'Web (autoalojado)',
            'Precio / licencia': 'Gratis autoalojado / BSD-2-Clause',
            'Diferencia clave': 'Plataforma de agentes de voz con telefonía y modelo propio',
          },
        ],
        note:
          'Assist es una canalización dentro de un servidor de domótica, así que estos son los asistentes de voz más cercanos del directorio y no sustitutos directos; confirma el precio, la licencia y las plataformas actuales en la página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito un LLM para usar Assist?',
            a:
              'No. El reconocimiento de frases integrado gestiona las órdenes de dispositivos sin él; el agente LLM es opcional y necesita un modelo que admita herramientas para controlar dispositivos.',
          },
          {
            q: '¿Qué no puede hacer Speech-to-Phrase?',
            a:
              'Es un modelo cerrado que solo entiende una parte de las órdenes de Assist, así que las listas de la compra, los temporizadores y los anuncios no se pueden usar de serie. Whisper intenta transcribirlo todo, pero es más lento.',
          },
          {
            q: '¿Funciona Ollama con los disparadores de frase?',
            a:
              'Sí. Home Assistant comprueba primero tus activadores por frase, y si uno coincide responde sin intervenir el agente de Ollama. Para modelos pequeños que conversan peor con herramientas, la página de Ollama sugiere un segundo agente con el mismo modelo y sin herramientas.',
          },
          {
            q: '¿Funcionará Assist en mi idioma?',
            a:
              'La compatibilidad de idiomas se califica por separado para el procesamiento local y para Home Assistant Link, en una escala de cuatro niveles desde «No compatible» hasta «Totalmente compatible»; consulta primero la tabla para tu idioma y motor.',
          },
          {
            q: '¿Puede un teléfono escuchar una palabra de activación?',
            a:
              'En Android sí, como función experimental: la detección se hace en el teléfono, con "Hey Jarvis" o "Hey Nabu" como ejemplos, y gasta batería. Para iPhone, la documentación describe lanzar un atajo de Assist con Control por voz de iOS.',
          },
          {
            q: '¿Es gratuita la integración de OpenAI?',
            a:
              'No. La documentación la describe como un servicio de pago que requiere una clave de API y aconseja vigilar los costes y fijar límites de uso.',
          },
{
q: '¿Cuánto cuesta Home Assistant Cloud (Home Assistant Link)?',
a: 'Nabu Casa indica 7,50 € al mes o 75 € al año con impuestos, tras 31 días de prueba. Home Assistant y Assist en local son gratuitos.',
},
{
q: '¿Qué opción de transcripción reconoce mejor la voz?',
a: 'La documentación no publica una clasificación de precisión. Ofrece Speech-to-Phrase para control rápido con un conjunto fijo de órdenes, Whisper para habla libre en hardware potente y Link para procesar sin hardware adicional. La calidad depende de tu idioma.',
},
{
q: '¿Qué es la voz de nueva generación?',
a: 'Una vista previa en Home Assistant Labs desde 2026.12 que verifica la palabra de activación con un modelo mayor en tu hardware y permite decir la palabra y la orden seguidas.',
},
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Assist es una vía en desarrollo activo para añadir control por voz a un sistema Home Assistant, con una ruta sin conexión descrita en la documentación más rutas opcionales en la nube y con LLM. En contra: exige una instalación de Home Assistant, la canalización local completa necesita Home Assistant OS, Whisper es más lento en placas pequeñas según la documentación y el control con LLM depende de un modelo que maneje bien las herramientas. Encaja con usuarios de Home Assistant que quieren que la voz se quede en casa y están dispuestos a ajustarla; quien busque un asistente de voz independiente debería mirar las alternativas anteriores.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Control por voz de Assist](https://www.home-assistant.io/voice_control/) — visión general, dispositivos e idiomas compatibles.',
          '[Guía del asistente de voz local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase, Whisper, Piper y tiempos.',
          '[Configuración de voz con Home Assistant Link](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — qué se envía a la nube.',
          '[Integración de Ollama](https://www.home-assistant.io/integrations/ollama/) — requisitos, compatibilidad con herramientas y limitaciones.',
          '[Integración OpenAI Conversation](https://www.home-assistant.io/integrations/openai_conversation/) — servicio en la nube y API de pago.',
          '[Integración Wyoming Protocol](https://www.home-assistant.io/integrations/wyoming/) — servicios de voz compatibles y configuración.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — precio, palabras de activación y procesamiento local.',
          '[Instalación](https://www.home-assistant.io/installation/) — Home Assistant OS y contenedor.',
          '[Precios de Nabu Casa](https://www.nabucasa.com/pricing/) — precio, ventajas y prueba de Home Assistant Link.',
          '[Política de privacidad de Home Assistant](https://www.home-assistant.io/privacy/) — analítica y alcance de la nube.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — fecha de lanzamiento y licencia.',
'[Notas de la versión Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — cambio a Link, nueva voz y temporizadores.',
'[Integración Voice support](https://www.home-assistant.io/integrations/voice_support/) — vista previa de la voz de nueva generación.',
'[Integración LLM](https://www.home-assistant.io/integrations/llm/) — conjuntos de herramientas para agentes.',
'[Actualización crítica de seguridad 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — versiones afectadas y acceso remoto.',
'[Privacidad de Nabu Casa](https://www.nabucasa.com/privacy/) — tratamiento de los datos de voz.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Piper TTS](/es/power-local-llm/piper-tts-review) — el motor de salida de voz que Assist ofrece para voces locales.',
          '[Reseña de Whisper.cpp](/es/power-local-llm/whisper-cpp-review) — otra forma de ejecutar el reconocimiento de voz Whisper en local.',
          '[Reseña de Ollama](/es/power-local-llm/ollama-review) — el servidor LLM local al que se conecta la integración de Ollama.',
          '[Herramientas de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — la comparativa de categoría a la que pertenece esta reseña.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
'[Reseña de Home Generative Agent](/es/power-local-llm/home-generative-agent-review) — un agente de IA que se añade a Home Assistant.',
'[Reseña de OpenVoiceOS](/es/power-local-llm/openvoiceos-review) — una plataforma de voz independiente y de código abierto.',
'[Sucesor de Home Assistant Green 2027: ¿esperar o comprar?](/es/smart-home/home-assistant-green-successor) — si conviene esperar a un sucesor de Green antes de comprar hardware para el hub.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-fr.webp',
    title: 'Avis Home Assistant Assist : commande vocale locale et agents LLM',
    seoTitle: 'Home Assistant Assist : voix locale et agents LLM',
    intro:
      'Assist est l’assistant vocal intégré à [Home Assistant](https://www.home-assistant.io/voice_control/), le logiciel domotique open source. Il peut fonctionner entièrement sur votre propre matériel : Whisper ou Speech-to-Phrase assurent la reconnaissance vocale et Piper la synthèse, reliés par le protocole Wyoming. Il peut aussi transmettre les demandes à un LLM, par exemple servi par Ollama. Cet avis ne couvre que ce pipeline vocal et LLM, pas Home Assistant dans son ensemble, et s’appuie sur la documentation du projet plutôt que sur des tests pratiques.',
    metaDescription:
      'Avis Home Assistant Assist : commande vocale locale avec Whisper et Piper, agents Ollama et prix de Home Assistant Cloud, devenu Link. Sans test.',
    twitterDescription:
      'Avis Home Assistant Assist : commande vocale locale avec Whisper, Piper et Wyoming, plus agents LLM Ollama. Ce que la documentation confirme et ce qu’elle laisse ouvert.',
    audience:
      'Utilisateurs de Home Assistant et bricoleurs domotiques qui veulent une commande vocale qui reste à la maison et doivent savoir ce que la documentation confirme, ce qui est expérimental et ce que coûte l’option cloud.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Home Assistant Assist',
    targetKeywords: [
      'avis home assistant assist',
      'assistant vocal local home assistant',
      'assist whisper piper wyoming',
      'agent conversationnel ollama home assistant',
      'commande vocale hors ligne maison connectée',
      'home assistant voice preview edition',
      'assistant vocal llm home assistant',
'home assistant cloud prix',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Assist, l’assistant vocal intégré à Home Assistant (version 2026.12.2 du 10 décembre 2026), peut fonctionner entièrement sur votre propre matériel.** Le pipeline local complet exige Home Assistant OS et l’agent d’IA est facultatif. Cet avis repose sur la documentation, pas sur des tests.',
    quickAnswerTop: {
      fr: {
        question: 'Assist peut-il fonctionner entièrement hors ligne ?',
        answer:
          'Selon la documentation, oui : la reconnaissance vocale, la synthèse vocale et la détection du mot d’activation peuvent s’exécuter sur votre matériel, et le guide local indique : « Your spoken commands never leave your home. » Home Assistant Link (ex-Home Assistant Cloud) et les LLM cloud sont des alternatives facultatives.',
        bullets: [
          'Les phrases intégrées commandent appareils et pièces sans aucun LLM.',
          'Speech-to-Phrase est la reconnaissance locale rapide mais limitée ; Whisper est l’option ouverte.',
          'Le protocole Wyoming relie reconnaissance, voix et moteurs de mot d’activation, y compris sur une autre machine.',
          'Ollama et OpenAI peuvent servir d’agents conversationnels par-dessus.',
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
        label: 'Qu’est-ce que Assist ?',
        anchor: 'what-is-assist',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
        anchor: 'requirements',
      },
      {
        label: 'Premiers pas',
        anchor: 'getting-started',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link (Cloud)',
anchor: 'home-assistant-link',
},
      {
        label: 'À qui elle s’adresse',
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
        label: 'Lectures associées',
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
              'Assist est l’assistant vocal open source de Home Assistant qui transforme des commandes dites ou saisies en actions domotiques, en local ou avec l’aide du cloud et d’un LLM.',
          },
          {
            type: 'plain-terms',
            text:
              'Vous parlez à un appareil doté d’un micro, un moteur vocal convertit vos mots en texte, Home Assistant associe le texte à une action ou interroge un LLM, et une voix lit la réponse.',
          },
        ],
        items: [
          'Maintenance : la version 2026.12.2 est sortie le 10 décembre 2026 et le dépôt a reçu des envois le 18 décembre 2026 ; aucun avertissement de projet abandonné ne s’impose.',
          'Licence : open source Apache-2.0, gratuit à exécuter ; seuls Home Assistant Link, les API LLM cloud payantes et certains appareils vocaux sont payants.',
          'Historique : Assist est apparu avec Home Assistant 2023.2 ; l’intégration Ollama a suivi avec 2024.4.',
          'Périmètre : une couche vocale dans une plateforme plus vaste, donc vous exploitez (ou exploitez déjà) un serveur Home Assistant.',
          'Le pilotage de la maison par un LLM passe par le jeu d’outils « Device control » et ne fonctionne qu’avec des modèles gérant les outils.',
'Home Assistant Cloud s’appelle désormais Home Assistant Link : même service, nouveau nom, selon les notes de la version 2026.12.',
'Sécurité : passez à la version 2026.12.2 ou ultérieure, qui corrige des vulnérabilités critiques annoncées par le projet le 11 décembre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Cet avis s’appuie sur la documentation et les notes de version de Home Assistant, la page des versions GitHub et les pages de Nabu Casa. PromptQuorum n’a ni installé ni chronométré le pipeline : la qualité de reconnaissance, la latence et la fiabilité du LLM ne sont donc pas évaluées.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'Qu’est-ce que Assist ?',
        content: [
          '**Assist est l’assistant vocal et textuel intégré à Home Assistant qui associe des commandes à des actions domotiques.** Selon la documentation, il est apparu avec Home Assistant 2023.2 et fonctionne dans l’application compagnon, sur la Home Assistant Voice Preview Edition et sur des appareils conçus avec ESPHome.',
          'Cet avis couvre uniquement le pipeline Assist : mot d’activation, reconnaissance vocale, agent conversationnel et synthèse vocale. Home Assistant lui-même, avec ses intégrations d’appareils et ses automatisations, est hors sujet. L’intégration Wyoming Protocol, introduite avec 2023.5, permet à Home Assistant d’utiliser des services vocaux et de mot d’activation locaux.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Assist n’est pas un téléchargement séparé : on l’obtient en installant Home Assistant, puis en ajoutant des services vocaux sous forme d’applications.**',
        ],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Home Assistant OS',
            'Comment l’obtenir': '[Guide d’installation](https://www.home-assistant.io/installation/) : Green, Raspberry Pi, Odroid, x86-64, VM',
          },
          {
            Option: 'Conteneur',
            'Comment l’obtenir': 'Docker ou équivalent sous Linux ; pas d’accès aux applications, donc ni Whisper ni Piper',
          },
          {
            Option: 'Application compagnon',
            'Comment l’obtenir':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android), [F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal), [App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            Option: 'Matériel vocal',
            'Comment l’obtenir':
              '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) : 69 $ hors taxes ou 59 € TTC (prix conseillé)',
          },
          {
Option: 'Home Assistant Link',
'Comment l’obtenir': '[Nabu Casa](https://www.nabucasa.com/pricing/) : 7,50 €/mois ou 75 €/an TTC ; essai de 31 jours',
},
          {
            Option: 'Site web',
            'Comment l’obtenir': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[home-assistant/core](https://github.com/home-assistant/core), Apache-2.0',
          },
        ],
        note:
          'Version examinée : Home Assistant Core 2026.12.2, publiée le 10 décembre 2026 selon GitHub ; dernier envoi de code le 18 décembre 2026. Elle corrige des [vulnérabilités critiques](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/), mettez donc à jour. Prix affichés au 18 décembre 2026 ; la page de Nabu Casa propose d’autres devises.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**La documentation ne donne des durées que pour quelques appareils de référence ; au-delà, le dimensionnement relève de l’estimation.**',
        ],
        columns: ['Élément', 'Ce que disent les sources'],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Home Assistant OS pour le pipeline complet ; les installations Container n’ont pas d’applications',
          },
          {
            'Élément': 'Reconnaissance vocale',
            'Ce que disent les sources':
              'Speech-to-Phrase : moins d’1 seconde sur Green ou Pi 4. Whisper : environ 8 secondes sur Pi 4, moins d’1 seconde sur un Intel NUC',
          },
          {
            'Élément': 'Synthèse vocale',
            'Ce que disent les sources': 'Piper, optimisé pour le Pi 4 : 1,6 seconde de parole par seconde avec des modèles de qualité moyenne',
          },
          {
            'Élément': 'Agent LLM',
            'Ce que disent les sources':
              'Un serveur Ollama sur le réseau ; seuls les modèles gérant les outils utilisent « Device control »',
          },
          {
            'Élément': 'Entités exposées',
            'Ce que disent les sources':
              'N’exposez que le nécessaire ; contexte Ollama de 8192 jetons par défaut, minimum 2048',
          },
          {
            'Élément': 'Mot d’activation',
            'Ce que disent les sources':
              'Voice Preview Edition : « Okay Nabu », « Hey Jarvis » ou « Hey Mycroft » sur l’appareil ; openWakeWord passe par Wyoming',
          },
        ],
        note:
          'La qualité varie selon la langue ; consultez donc le tableau des langues pour chaque option avant d’acheter du matériel.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Premiers pas',
        content: [
          '**Ces étapes suivent la documentation ; PromptQuorum ne les a pas exécutées.**',
        ],
        numberedItems: [
          {
            title: 'Installer Home Assistant OS',
            whyItMatters:
              'Utilisez Home Assistant OS sur un Green, un Raspberry Pi, une machine x86-64 ou une VM si vous voulez les applications pour la voix locale.',
          },
          {
            title: 'Ajouter les services vocaux',
            whyItMatters:
              'Démarrez les applications Whisper, Piper ou Speech-to-Phrase ; l’intégration Wyoming les découvre et vous les ajoutez à partir de là.',
          },
          {
            title: 'Créer un assistant vocal',
            whyItMatters:
              'Dans Paramètres, Assistants vocaux, choisissez les moteurs vocaux et l’agent de conversation : celui intégré ou un LLM comme Ollama. Avec la préférence pour le traitement local des commandes, l’agent intégré essaie d’abord chaque commande.',
          },
          {
            title: 'Ajouter un micro',
            whyItMatters:
              'Utilisez l’application compagnon, une Voice Preview Edition ou un appareil ESPHome, et n’exposez que les entités que vous voulez piloter.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient de la documentation de Home Assistant ; rien n’a été testé de façon indépendante.**',
        ],
        items: [
          '**Phrases intégrées et personnalisées.** Des phrases fournies par la communauté gèrent des commandes comme allumer une lumière ; vous pouvez ajouter les vôtres dans custom_sentences et les traiter avec intent_script, ou lancer des automatisations avec des déclencheurs de phrase (sentence triggers).',
          '**Services Wyoming.** L’intégration Wyoming Protocol relie Speech-to-Phrase, Whisper, Piper et openWakeWord, et peut pointer vers un service sur un autre appareil du réseau, ce qui aide pour les moteurs lourds comme Whisper.',
          '**Agents de conversation LLM.** Les agents Ollama et OpenAI comprennent des demandes formulées plus librement ; avec le jeu « Device control », ils peuvent lire et piloter les entités que vous exposez.',
          '**Matériel vocal.** Outre la Voice Preview Edition, la page vocale cite des satellites ESPHome ESP32 (un montage à 13 $), un Linux-Voice-Assistant expérimental pour systèmes x64 ou ARM64 et un montage téléphonique analogique.',
          '**Réglages.** Les options de réglage fin de Whisper et de Piper sont documentées sur la page de chaque application.',
'**Commandes locales d’abord.** Avec la préférence locale, seules les commandes que l’agent intégré ne comprend pas sont transmises à l’agent d’IA.',
'**Voix nouvelle génération (aperçu).** Nouveauté 2026.12 dans Labs : une application [Voice support](https://www.home-assistant.io/integrations/voice_support/) sur votre matériel revérifie le mot d’activation, supprime le signal sonore et détecte la fin de votre phrase. Elle vérifie « Okay Nabu », « Hey Jarvis » et « Hey Mycroft » ; la Voice Preview Edition exige un micrologiciel bêta. Home Assistant échange avec l’application en HTTP non chiffré, y compris le son des micros de vos satellites : la documentation demande de la garder sur un réseau de confiance.',
'**Minuteurs vocaux.** Depuis 2026.12, les minuteurs des satellites vocaux ESPHome apparaissent dans Home Assistant, où vous pouvez les prolonger, les suspendre ou les annuler.',
        ],
        note:
          'Selon la page vocale, des scripts peuvent être exposés aux LLM et des personnalités d’IA peuvent être configurées.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec Home Assistant Link, seul l’audio est envoyé au cloud pour la transcription et la synthèse vocale, tandis que les actions continuent de s’exécuter sur votre propre Home Assistant, selon la documentation.** Un agent Ollama dialogue avec un serveur que vous hébergez, et la page Ollama n’ajoute aucune déclaration de confidentialité. L’intégration OpenAI est un service cloud qui ne fonctionne qu’avec le point d’accès officiel d’OpenAI. Avec le seul jeu « Device control », un modèle n’atteint que les entités exposées ; le jeu distinct « Home Assistant », réservé aux administrateurs, atteint tout et [agit sans demander](https://www.home-assistant.io/integrations/llm/).',
          'La [page confidentialité de Nabu Casa](https://www.nabucasa.com/privacy/) indique que ses services vocaux reposent sur Microsoft Azure, que Nabu Casa ne relaie pas les requêtes et n’a pas accès à votre audio ni à vos textes, et que la confidentialité de ces services dépend en dernier ressort des règles d’Azure. La politique de confidentialité de Home Assistant précise que rien n’est envoyé à Analytics sans votre accord et que les services commerciaux comme Link relèvent de la politique de leur fournisseur.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Il s’agit de déclarations du projet, pas de résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code source du pipeline vocal.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Cloud, devenu Link : prix et contenu de l’abonnement',
content: [
'**Home Assistant Link est l’abonnement facultatif de Nabu Casa, à 7,50 € par mois ou 75 € par an TTC, avec un essai de 31 jours.** Assist n’en a pas besoin.',
],
items: [
'**Traitement vocal.** Transcription et synthèse pour Assist, afin qu’une machine modeste n’ait pas à les exécuter.',
'**Autres avantages.** Accès à distance, sauvegardes externes, commande vocale via Alexa et Google Home, meilleure diffusion des caméras et de la musique, selon la [page tarifaire](https://www.nabucasa.com/pricing/).',
'**Note de sécurité.** Nabu Casa a [désactivé l’accès à distance Link](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) pour les versions 2026.12.1 et antérieures ; il refonctionne avec la 2026.12.2.',
],
note: 'Le nom a changé avec [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/). Les versions 2026.11 et antérieures peuvent encore afficher le nom Cloud.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle s’adresse',
        items: [
          '**Les utilisateurs actuels de Home Assistant** qui veulent une commande vocale sans envoyer d’audio vers un service cloud.',
          '**Les bricoleurs disposant d’un serveur ou d’un Raspberry Pi libre** et prêts à choisir et régler les moteurs vocaux langue par langue.',
          '**Ceux qui font déjà tourner Ollama** et veulent essayer un agent LLM sur les entités de leur maison, en acceptant que les petits modèles se trompent davantage.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse de reconnaissance.** Les durées ci-dessus viennent de la documentation ; PromptQuorum n’a rien mesuré.',
          '**Fiabilité des LLM.** La documentation avertit que les petits modèles font davantage d’erreurs lorsque le contrôle est activé ; leur fréquence n’a pas été testée ici.',
          '**Dimensionnement du matériel.** Aucune RAM ni aucun processeur minimal n’est indiqué pour Whisper ou les modèles Ollama, et aucun modèle n’est recommandé.',
          '**Déclarations de confidentialité.** Les affirmations de Nabu Casa et de Microsoft Azure sur les données vocales ont été lues, pas auditées.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            Application: '[Jarvis](/fr/power-local-llm/jarvis-mac-review)',
            Plateformes: 'macOS',
            'Prix / licence': 'Gratuit / open source',
            'Différence clé': 'Assistant de bureau pour un seul ordinateur, avec Llama, Whisper et Kokoro intégrés, selon sa fiche',
          },
          {
            Application: '[Voxa](/fr/power-local-llm/voxa-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Assistant vocal de bureau local d’abord, avec voix cloud en option',
          },
          {
            Application: '[Dograh](/fr/power-local-llm/dograh-review)',
            Plateformes: 'Web (auto-hébergé)',
            'Prix / licence': 'Gratuit en auto-hébergement / BSD-2-Clause',
            'Différence clé': 'Plateforme d’agents vocaux avec téléphonie et modèle de votre choix',
          },
        ],
        note:
          'Assist est un pipeline au sein d’un serveur domotique ; ce sont donc les assistants vocaux les plus proches du répertoire, pas des substituts directs. Vérifiez le prix, la licence et les plateformes sur la page de chaque application.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un LLM pour utiliser Assist ?',
            a:
              'Non. La reconnaissance de phrases intégrée gère les commandes d’appareils sans LLM ; l’agent LLM est facultatif et a besoin d’un modèle gérant les outils pour piloter des appareils.',
          },
          {
            q: 'Que ne sait pas faire Speech-to-Phrase ?',
            a:
              'C’est un modèle fermé qui ne comprend qu’une partie des commandes Assist : listes de courses, minuteurs et diffusions ne sont donc pas utilisables d’emblée. Whisper tente de tout transcrire mais est plus lent.',
          },
          {
            q: 'Ollama fonctionne-t-il avec les déclencheurs de phrase ?',
            a:
              'Oui. Home Assistant vérifie d’abord vos déclencheurs de phrase ; si l’un correspond, il répond sans solliciter l’agent Ollama. Pour les petits modèles qui conversent mal avec des outils, la page Ollama suggère un second agent avec le même modèle, sans outils.',
          },
          {
            q: 'Assist fonctionnera-t-il dans ma langue ?',
            a:
              'La prise en charge des langues est évaluée séparément pour le traitement local et pour Home Assistant Link, sur une échelle à quatre niveaux allant de « Non pris en charge » à « Entièrement pris en charge » ; consultez d’abord le tableau pour votre langue et votre moteur.',
          },
          {
            q: 'Un téléphone peut-il écouter un mot d’activation ?',
            a:
              'Sur Android oui, en fonction expérimentale : la détection se fait sur le téléphone, avec « Hey Jarvis » ou « Hey Nabu » en exemples, et consomme de la batterie. Pour l’iPhone, la documentation décrit le déclenchement d’un raccourci Assist avec le Contrôle vocal d’iOS.',
          },
          {
            q: 'L’intégration OpenAI est-elle gratuite ?',
            a:
              'Non. La documentation la décrit comme un service payant qui exige une clé d’API et conseille de surveiller les coûts et de fixer des limites d’utilisation.',
          },
{
q: 'Quel est le prix de Home Assistant Cloud (Home Assistant Link) ?',
a: 'Nabu Casa affiche 7,50 € par mois ou 75 € par an TTC, après un essai de 31 jours. Home Assistant et Assist en local sont gratuits.',
},
{
q: 'Quelle option de transcription reconnaît le mieux la voix ?',
a: 'La documentation ne publie aucun classement de précision. Elle propose Speech-to-Phrase pour un pilotage rapide avec un jeu de commandes fixe, Whisper pour la parole libre sur du matériel puissant et Link pour un traitement sans matériel supplémentaire. La qualité dépend de votre langue.',
},
{
q: 'Qu’est-ce que la voix nouvelle génération ?',
a: 'Un aperçu dans Home Assistant Labs depuis 2026.12 qui revérifie le mot d’activation avec un modèle plus grand sur votre matériel et permet d’enchaîner mot d’activation et commande.',
},
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Assist est une voie activement développée pour ajouter la commande vocale à un système Home Assistant, avec un parcours hors ligne décrit dans la documentation et des parcours cloud et LLM facultatifs. En contrepartie, il faut une installation Home Assistant, le pipeline local complet exige Home Assistant OS, Whisper est plus lent sur les petites cartes selon la documentation et le pilotage par LLM dépend d’un modèle qui manie bien les outils. Il convient aux utilisateurs de Home Assistant qui veulent garder la voix à domicile et acceptent de la régler ; qui cherche un assistant vocal autonome regardera les alternatives ci-dessus.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Commande vocale Assist](https://www.home-assistant.io/voice_control/) — présentation, appareils et langues pris en charge.',
          '[Guide de l’assistant vocal local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase, Whisper, Piper et durées.',
          '[Configuration vocale avec Home Assistant Link](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — ce qui est envoyé au cloud.',
          '[Intégration Ollama](https://www.home-assistant.io/integrations/ollama/) — prérequis, prise en charge des outils et limites.',
          '[Intégration OpenAI Conversation](https://www.home-assistant.io/integrations/openai_conversation/) — service cloud et API payante.',
          '[Intégration Wyoming Protocol](https://www.home-assistant.io/integrations/wyoming/) — services vocaux pris en charge et configuration.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — prix, mots d’activation et traitement local.',
          '[Installation](https://www.home-assistant.io/installation/) — Home Assistant OS et Container.',
          '[Tarifs de Nabu Casa](https://www.nabucasa.com/pricing/) — prix, avantages et essai de Home Assistant Link.',
          '[Politique de confidentialité de Home Assistant](https://www.home-assistant.io/privacy/) — analytique et périmètre du cloud.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — date de sortie et licence.',
'[Notes de version Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — passage à Link, nouvelle voix, minuteurs.',
'[Intégration Voice support](https://www.home-assistant.io/integrations/voice_support/) — aperçu de la voix nouvelle génération.',
'[Intégration LLM](https://www.home-assistant.io/integrations/llm/) — jeux d’outils pour les agents.',
'[Mise à jour de sécurité critique 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — versions concernées et accès à distance.',
'[Confidentialité chez Nabu Casa](https://www.nabucasa.com/privacy/) — traitement des données vocales.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Piper TTS](/fr/power-local-llm/piper-tts-review) — le moteur de synthèse vocale qu’Assist propose pour les voix locales.',
          '[Avis Whisper.cpp](/fr/power-local-llm/whisper-cpp-review) — une autre façon d’exécuter la reconnaissance vocale Whisper en local.',
          '[Avis Ollama](/fr/power-local-llm/ollama-review) — le serveur LLM local auquel se connecte l’intégration Ollama.',
          '[Outils vocaux et audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — la comparaison de catégorie à laquelle appartient cet avis.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
'[Avis sur Home Generative Agent](/fr/power-local-llm/home-generative-agent-review) — un agent d’IA à ajouter à Home Assistant.',
'[Avis sur OpenVoiceOS](/fr/power-local-llm/openvoiceos-review) — une plateforme vocale open source autonome.',
'[Successeur du Home Assistant Green 2027 : attendre ou acheter ?](/fr/smart-home/home-assistant-green-successor) — faut-il attendre un successeur du Green avant d\'acheter le matériel du hub.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-ja.webp',
    title: 'Home Assistant Assist レビュー：ローカル音声操作とLLMエージェント',
    seoTitle: 'Home Assistant Assistレビュー：ローカル音声',
    intro:
      'Assistは、オープンソースのスマートホームソフト[Home Assistant](https://www.home-assistant.io/voice_control/)に組み込まれた音声アシスタントです。音声認識にWhisperまたはSpeech-to-Phrase、音声出力にPiperを使い、Wyomingプロトコルで接続して、すべて自分のハードウェア上で動かせます。Ollamaなどが提供するLLMへ依頼を渡すこともできます。本レビューが扱うのはこの音声・LLMパイプラインだけで、Home Assistant全体ではありません。実機での検証ではなく、プロジェクトのドキュメントに基づいています。',
    metaDescription: 'Home Assistant Assistをドキュメントから検証。WhisperとPiperによるローカル音声操作、Ollama連携、Home Assistant Cloud（現Link）の料金を整理します。',
    twitterDescription: 'Home Assistant Assistのレビュー。Whisper・Piper・Wyomingによるローカル音声操作とOllama LLMエージェント。ドキュメントで確認できたことと未確認の点。',
    audience: '家の中で完結する音声操作を求めるHome Assistantユーザーやスマートホーム自作派で、ドキュメントが確認していること、実験的な部分、クラウド版の費用を知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Home Assistant Assist レビュー',
    targetKeywords: [
      'home assistant assist レビュー',
      'home assistant ローカル音声アシスタント',
      'assist whisper piper wyoming',
      'home assistant ollama 会話エージェント',
      'オフライン音声操作 スマートホーム',
      'home assistant voice preview edition',
      'home assistant llm 音声アシスタント',
'home assistant cloud 料金',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Home Assistant内蔵の音声アシスタントAssist（バージョン2026.12.2、2026年12月10日公開）は、すべて自分のハードウェア上で動かせます。** ローカル構成を完全に組むにはHome Assistant OSが必要で、AIエージェントは任意です。本稿はテストではなくドキュメントに基づきます。',
    quickAnswerTop: {
      ja: {
        question: 'Assistは完全にオフラインで動きますか？',
        answer:
          'ドキュメントによれば可能です。音声認識、読み上げ、ウェイクワード検出はすべて自分のハードウェアで実行でき、ローカル構成のガイドには「Your spoken commands never leave your home.」とあります。Home Assistant Link（旧Home Assistant Cloud）やクラウドLLMは任意の選択肢です。',
        bullets: [
          '内蔵のフレーズだけで、LLMなしに機器やエリアを操作できます。',
          'Speech-to-Phraseは高速だが対応が限られるローカル認識、Whisperは自由に聞き取る方式です。',
          'Wyomingプロトコルが認識・音声・ウェイクワードの各エンジンを、別のマシン上のものも含めて接続します。',
          'その上でOllamaやOpenAIを会話エージェントとして使えます。',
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
        label: 'Assistとは',
        anchor: 'what-is-assist',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: '日本語対応の現状',
        anchor: 'language-support',
      },
      {
        label: '始め方',
        anchor: 'getting-started',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link（Cloud）',
anchor: 'home-assistant-link',
},
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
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
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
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
            text: 'Assistは、Home Assistantに組み込まれたオープンソースの音声アシスタントで、話した、または入力したコマンドを、ローカルまたはクラウドやLLMの助けを借りてスマートホーム操作に変えます。',
          },
          {
            type: 'plain-terms',
            text: 'マイク付きの機器に話しかけると、音声エンジンが言葉をテキストにし、Home Assistantがそれを機器の操作に当てはめるかLLMに尋ね、音声が答えを読み上げます。',
          },
        ],
        items: [
          '保守状況：2026.12.2は2026年12月10日に公開され、リポジトリは2026年12月18日にも更新されているため、放置プロジェクトの警告は該当しません。',
          'ライセンス：Apache-2.0のオープンソースで、利用は無料。有料なのはHome Assistant Link、有料のクラウドLLM API、一部の音声ハードウェアのみです。',
          '経緯：AssistはHome Assistant 2023.2で導入され、Ollama連携は2024.4で続きました。',
          '位置づけ：大きなプラットフォームの中の音声レイヤーであり、Home Assistantサーバーを運用している（またはこれから運用する）ことが前提です。',
          'LLMによる家の操作は「Device control」ツールセットを通じて行い、ツールに対応するモデルでのみ動作します。',
'Home Assistant Cloudは「Home Assistant Link」に改称されました。2026.12のリリースノートによれば、サービス内容は同じです。',
'セキュリティ：2026年12月11日に公表された重大な脆弱性を修正する2026.12.2以降へ更新してください。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '本稿はHome Assistantのドキュメントとリリースノート、GitHubのリリースページ、Nabu Casaのページに基づきます。PromptQuorumはパイプラインのインストールも計測もしていないため、認識品質、遅延、LLMの信頼性は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'Assistとは',
        content: [
          '**Assistは、Home Assistantに組み込まれた音声・テキストのアシスタントで、コマンドをスマートホームの操作に結び付けます。** ドキュメントによれば、Home Assistant 2023.2で導入され、コンパニオンアプリ、Home Assistant Voice Preview Edition、ESPHomeで作った機器で動作します。',
          '本レビューの対象はAssistのパイプライン、つまりウェイクワード、音声認識、会話エージェント、音声合成だけです。機器連携やオートメーションを含むHome Assistant本体は対象外です。2023.5で導入されたWyoming Protocol連携により、Home Assistantはローカルの音声サービスやウェイクワードサービスを利用できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Assistは単独のダウンロードではありません。Home Assistantをインストールし、そこに音声サービスをアプリとして追加して使います。**',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          {
            '項目': 'Home Assistant OS',
            '入手方法': '[インストールガイド](https://www.home-assistant.io/installation/)：Green、Raspberry Pi、Odroid、x86-64、仮想マシン',
          },
          {
            '項目': 'コンテナ',
            '入手方法': 'Linux上のDockerなど。アプリを使えないため、WhisperやPiperのアプリは不可',
          },
          {
            '項目': 'コンパニオンアプリ',
            '入手方法':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android)、[F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal)、[App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            '項目': '音声ハードウェア',
            '入手方法': '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)：希望小売価格 税別69ドル、または税込59ユーロ',
          },
          {
'項目': 'Home Assistant Link',
'入手方法': '[Nabu Casa](https://www.nabucasa.com/pricing/)：月$6.50または年$65（税別）、31日間の試用あり',
},
          {
            '項目': 'ウェブサイト',
            '入手方法': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[home-assistant/core](https://github.com/home-assistant/core)、Apache-2.0',
          },
        ],
        note:
          '確認バージョン：Home Assistant Core 2026.12.2（GitHubによると2026年12月10日公開）、最終プッシュは2026年12月18日。[重大な脆弱性](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)の修正を含むので更新してください。料金は2026年12月18日時点の掲載値で、Nabu Casaのページでは他の通貨も選べます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: ['**ドキュメントが所要時間を示すのは少数の基準機器だけで、それ以外の見積もりは推測になります。**'],
        columns: ['項目', '情報源の記載'],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': '完全なパイプラインにはHome Assistant OS。コンテナ版にはアプリがない',
          },
          {
            '項目': '音声認識',
            '情報源の記載': 'Speech-to-Phrase：GreenまたはPi 4で1秒未満。Whisper：Pi 4で約8秒、Intel NUCで1秒未満',
          },
          {
            '項目': '音声合成',
            '情報源の記載': 'Piper（Pi 4向けに最適化）：中品質モデルで1秒あたり1.6秒分の音声を生成',
          },
          {
            '項目': 'LLMエージェント',
            '情報源の記載': 'ネットワーク上のOllamaサーバー。「Device control」はツール対応モデルのみ利用可能',
          },
          {
            '項目': '公開するエンティティ',
            '情報源の記載': '公開は必要最小限に。Ollamaのコンテキスト長は既定8192トークン、最小2048',
          },
          {
            '項目': 'ウェイクワード',
            '情報源の記載': 'Voice Preview Edition：本体で「Okay Nabu」「Hey Jarvis」「Hey Mycroft」を検出。openWakeWordはWyoming経由',
          },
        ],
        note: '品質は言語によって異なるため、ハードウェアを買う前に各オプションの言語対応表を確認してください。',
      },
      languageSupport: {
        id: 'language-support',
        title: '日本語対応の現状：音声認識・内蔵コマンド・読み上げ',
        content: [
          '**日本語はローカルの音声認識と読み上げの手段がありますが、内蔵コマンドは少なく、Speech-to-Phraseには対応していません。** 以下は2026年12月18日に確認した内容で、実機テストではありません。',
        ],
        items: [
          '**音声認識。** [Whisperアプリのドキュメント](https://github.com/home-assistant/apps/blob/master/whisper/DOCS.md)によると、言語をja、モデルとライブラリをautoにすると、WhisperではなくSenseVoiceモデルが選ばれます。言語をautoにすると大幅に遅くなるため、jaの指定が推奨されています。',
          '**Speech-to-Phrase。** [アプリの対応言語一覧](https://github.com/home-assistant/apps/blob/master/speech_to_phrase/DOCS.md)に日本語はありません。日本語をローカルで認識するにはWhisperアプリを選びます。',
          '**内蔵コマンド。** Home Assistant 2026.12.2が使う[文章パッケージ2026.12.1](https://pypi.org/project/home-assistant-intents/2026.12.1/)では、日本語は4種類（オン、オフ、照明の設定、現在時刻）だけです。ドイツ語は42種類です。タイマーや天気などはこの内蔵コマンドに含まれないため、カスタム文章やLLMエージェントを検討してください。',
          '**読み上げ。** Piperで日本語の音声を使うには、[アプリの設定](https://github.com/home-assistant/apps/blob/master/piper/DOCS.md)でenable_japaneseを有効にします。初回起動時に約350 MBを追加でダウンロードします。',
          '**公式の言語チェッカー。** [Voice Preview Editionのページ](https://www.home-assistant.io/voice-pe/)の言語確認ツールには、確認した時点で日本語の項目がありません。購入前に、Assistのチャットと音声の両方で試してください。',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: ['**以下の手順はドキュメントに沿ったもので、PromptQuorumは実行していません。**'],
        numberedItems: [
          {
            title: 'Home Assistant OSを入れる',
            whyItMatters: 'ローカル音声用のアプリを使うなら、Green、Raspberry Pi、x86-64機、または仮想マシンにHome Assistant OSを導入します。',
          },
          {
            title: '音声サービスを追加する',
            whyItMatters: 'Whisper、Piper、Speech-to-Phraseのアプリを起動すると、Wyoming連携が検出するので、そこから追加します。',
          },
          {
            title: '音声アシスタントを作る',
            whyItMatters: '「設定」の「音声アシスタント」で、音声エンジンと会話エージェント（内蔵またはOllamaなどのLLM）を選びます。「コマンドをローカルで優先的に処理する」を有効にすると、内蔵エージェントが先に各コマンドを処理します。',
          },
          {
            title: 'マイクを用意する',
            whyItMatters: 'コンパニオンアプリ、Voice Preview Edition、ESPHome機器のいずれかを使い、操作させたいエンティティだけを公開します。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: ['**以下はすべてHome Assistantのドキュメントに基づいており、独自に検証したものはありません。**'],
        items: [
          '**内蔵・カスタムのフレーズ。** コミュニティ提供のフレーズが「照明をつける」などのコマンドを処理します。custom_sentencesに独自のフレーズを追加してintent_scriptで処理したり、文トリガー（sentence trigger）でオートメーションを起動したりできます。',
          '**Wyomingサービス。** Wyoming Protocol連携はSpeech-to-Phrase、Whisper、Piper、openWakeWordを接続し、ネットワーク上の別の機器にあるサービスも指定できるため、Whisperのような重いエンジンに役立ちます。',
          '**LLM会話エージェント。** OllamaとOpenAIのエージェントは、より自由な言い回しを理解します。「Device control」ツールセットを使うと、公開したエンティティの状態確認と操作ができます。',
          '**音声ハードウェア。** 音声ページには、Voice Preview Editionのほか、ESPHomeのESP32サテライト（13ドルで自作する構成）、x64またはARM64向けの実験的なLinux-Voice-Assistant、アナログ電話を使う構成が挙げられています。',
          '**チューニング。** WhisperとPiperの微調整オプションは、各アプリのドキュメントページに記載されています。',
'**ローカル処理を優先。** 優先設定を有効にすると、内蔵エージェントが理解できないコマンドだけがAIエージェントに渡ります。',
'**次世代音声（プレビュー）。** 2026.12でLabsに追加されました。自分のハードウェアで動く[Voice support](https://www.home-assistant.io/integrations/voice_support/)アプリがウェイクワードを再確認し、起動音をなくし、話し終わりを検出します。確認できるのは「Okay Nabu」「Hey Jarvis」「Hey Mycroft」で、Voice Preview Editionはベータ版ファームウェアが必要です。Home Assistantとアプリは暗号化なしのHTTPで通信し、サテライトのマイク音声もこの通信に含まれるため、信頼できるネットワークで使うようドキュメントは求めています。',
'**音声タイマー。** 2026.12から、ESPHome音声サテライトのタイマーがHome Assistantに表示され、延長、一時停止、取り消しができます。',
        ],
        note: '音声ページによれば、スクリプトをLLMに公開したり、AIの人格を設定したりできます。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ドキュメントによれば、Home Assistant Linkでは音声認識と読み上げのために音声だけがクラウドへ送られ、実際の操作は自分のHome Assistant上で実行されます。** Ollamaエージェントは自分で運用するサーバーと通信し、Ollamaのページに追加のプライバシー説明はありません。OpenAI統合は公式のOpenAIエンドポイントのみで動くクラウドサービスです。「Device control」だけならモデルが触れるのは公開したエンティティに限られますが、管理者向けの別のツールセット「Home Assistant」はすべてに届き、[確認なしで実行します](https://www.home-assistant.io/integrations/llm/)。',
          '[Nabu Casaのプライバシーページ](https://www.nabucasa.com/privacy/)によれば、音声サービスはMicrosoft Azureを利用し、Nabu Casaはリクエストを中継せず、音声やテキストにもアクセスできず、その扱いは最終的にAzureのポリシーに依存します。Home Assistantのプライバシーポリシーは、同意しない限りAnalyticsには何も送らず、Linkのような商用サービスは提供事業者のポリシーに従うとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト側の申告であり、監査結果ではありません。PromptQuorumは、ネットワーク通信も音声パイプラインのソースコードも検査していません。',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Cloud（現Link）の料金とできること',
content: [
'**Home Assistant LinkはNabu Casaの任意の定期購読で、料金は税別で月$6.50または年$65、31日間の試用があります。** Assistの利用に必須ではありません。',
],
items: [
'**音声処理。** Assist向けの音声認識と読み上げを担うので、非力なマシンで実行せずに済みます。',
'**その他の特典。** [料金ページ](https://www.nabucasa.com/pricing/)によれば、リモートアクセス、オフサイトバックアップ、AlexaとGoogle Homeでの音声操作、カメラと音楽配信の改善があります。',
'**セキュリティ上の注意。** Nabu Casaは2026.12.1以前の[Linkのリモートアクセスを停止しました](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)。2026.12.2では再び利用できます。',
'**円表示。** 2026年12月18日時点の[料金ページ](https://www.nabucasa.com/pricing/)で選べる通貨はUSD、CAD、EUR、GBPで、円建ての価格は掲載されていません。',
],
note: '名称は[Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/)で変わりました。2026.11以前ではCloudの名称が表示される場合があります。',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**既存のHome Assistantユーザー**で、音声をクラウドに送らずに音声操作したい方。',
          '**余ったサーバーやRaspberry Piを持つ自作派**で、言語ごとに音声エンジンを選んで調整することを厭わない方。',
          '**すでにOllamaを動かしている方**で、小さいモデルほど誤りが増えることを理解したうえで、自宅のエンティティにLLMエージェントを試したい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**認識の品質と速度。** 上記の所要時間はドキュメントの値で、PromptQuorumは何も計測していません。',
          '**LLMの信頼性。** 制御を有効にすると小さいモデルは誤りが増えるとドキュメントは警告していますが、その頻度はここでは検証していません。',
          '**ハードウェアの目安。** WhisperやOllamaのモデルに必要な最小RAMやCPUは示されておらず、推奨モデルもありません。',
          '**プライバシーの説明。** 音声データに関するNabu CasaとMicrosoft Azureの説明は読んだだけで、監査していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応プラットフォーム', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Jarvis](/ja/power-local-llm/jarvis-mac-review)',
            '対応プラットフォーム': 'macOS',
            '価格／ライセンス': '無料／オープンソース',
            '主な違い': '掲載情報によれば、Llama・Whisper・Kokoroを同梱した1台完結のデスクトップアシスタント',
          },
          {
            'アプリ': '[Voxa](/ja/power-local-llm/voxa-review)',
            '対応プラットフォーム': 'Windows、macOS、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'ローカル優先のデスクトップ音声アシスタント。クラウド音声は任意',
          },
          {
            'アプリ': '[Dograh](/ja/power-local-llm/dograh-review)',
            '対応プラットフォーム': 'Web（セルフホスト）',
            '価格／ライセンス': 'セルフホストは無料／BSD-2-Clause',
            '主な違い': '電話連携と独自モデルの持ち込みに対応した音声エージェント基盤',
          },
        ],
        note:
          'Assistはホームオートメーションサーバー内のパイプラインなので、これらはディレクトリ内で最も近い音声アシスタントであり、直接の代替品ではありません。最新の価格、ライセンス、対応プラットフォームは各アプリのページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Assistを使うのにLLMは必要ですか？',
            a: 'いいえ。内蔵の文章認識がLLMなしで機器のコマンドを処理します。LLMエージェントは任意で、機器を操作するにはツール対応モデルが必要です。',
          },
          {
            q: 'Speech-to-Phraseにできないことは？',
            a: '対応コマンドが限られたクローズド型のモデルで、Assistのコマンドの一部しか理解しません。そのため買い物リスト、タイマー、一斉放送は初期状態では使えません。Whisperは何でも書き起こそうとしますが、遅くなります。',
          },
          {
            q: 'Ollamaは文トリガーと併用できますか？',
            a: 'はい。Home Assistantは先に文章トリガーを確認し、一致すればOllamaエージェントを使わずに応答します。ツールを選ぶと会話が苦手になる小型モデルには、同じモデルでツールなしの2つ目のエージェントをOllamaのページは勧めています。',
          },
          {
            q: '自分の言語でAssistは動きますか？',
            a: '言語対応は、ローカル処理とHome Assistant Linkで別々に、「非対応」から「完全対応」までの4段階で評価されています。まず自分の言語とエンジンの表を確認してください。',
          },
          {
            q: 'スマートフォンでウェイクワードを待ち受けられますか？',
            a: 'Androidでは実験的機能として可能です。検出はスマートフォン上で行われ、例は「Hey Jarvis」と「Hey Nabu」で、電池を消費します。iPhoneについては、iOSの「音声コントロール」でAssistのショートカットを起動する方法が説明されています。',
          },
          {
            q: 'OpenAI連携は無料ですか？',
            a: 'いいえ。ドキュメントは有料サービスでAPIキーが必要だとし、コストの監視と利用上限の設定を勧めています。',
          },
{
q: 'Home Assistant Cloud（Home Assistant Link）の料金はいくらですか？',
a: 'Nabu Casaの掲載価格は税別で月$6.50または年$65で、31日間の試用後に課金されます。Home Assistant本体とローカルのAssistは無料です。',
},
{
q: '音声認識が最も正確な方式はどれですか？',
a: 'ドキュメントに精度の順位はありません。日本語の場合、Speech-to-Phraseは対応していないため、ローカルではWhisperアプリを使います（言語をja、設定をautoにするとSenseVoiceモデルが選ばれます）。追加ハードなしならLinkが選択肢です。品質は言語によって異なります。',
},
{
q: '次世代音声とは何ですか？',
a: '2026.12からHome Assistant Labsで試せるプレビュー機能です。自分のハードウェア上の大きなモデルでウェイクワードを再確認し、ウェイクワードと命令を続けて言えます。',
},
          {
            q: 'Home Assistantの音声アシスタントは日本語で使えますか？',
            a: 'Whisperアプリはjaに対してSenseVoiceモデルを選び、Piperはenable_japaneseを有効にすると日本語音声を使えます。ただし2026.12.2の内蔵コマンドはオン、オフ、照明の設定、現在時刻の4種類で、Speech-to-Phraseは日本語に対応していません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'Assistは、Home Assistant環境に音声操作を加える、開発が活発な手段です。ドキュメントにはオフラインの構成が示され、クラウドやLLMの経路は任意です。一方で、Home Assistantの導入が必要で、完全なローカル構成にはHome Assistant OSが要り、ドキュメントによれば小型ボードではWhisperが遅く、LLM操作はツールをうまく扱えるモデル次第です。音声を家の中にとどめたい既存のHome Assistantユーザーで、調整をいとわない人に向きます。単体の音声アシスタントを探す人は上の代替候補を見てください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Assist音声操作](https://www.home-assistant.io/voice_control/) — 概要、対応機器と言語.',
          '[ローカル音声アシスタントのガイド](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase、Whisper、Piperと所要時間.',
          '[Home Assistant Linkでの音声設定](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — クラウドに送られる内容。',
          '[Ollama連携](https://www.home-assistant.io/integrations/ollama/) — 要件、ツール対応、制約.',
          '[OpenAI Conversation連携](https://www.home-assistant.io/integrations/openai_conversation/) — クラウドサービスと有料API.',
          '[Wyoming Protocol連携](https://www.home-assistant.io/integrations/wyoming/) — 対応する音声サービスと設定.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — 価格、ウェイクワード、ローカル処理.',
          '[インストール](https://www.home-assistant.io/installation/) — Home Assistant OSとコンテナ.',
          '[Nabu Casaの料金](https://www.nabucasa.com/pricing/) — Home Assistant Linkの価格、特典、試用。',
          '[Home Assistantのプライバシーポリシー](https://www.home-assistant.io/privacy/) — アナリティクスとクラウドの適用範囲.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — 公開日とライセンス。',
'[Home Assistant 2026.12リリースノート](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — Linkへの改称、次世代音声、音声タイマー。',
'[Voice support統合](https://www.home-assistant.io/integrations/voice_support/) — 次世代音声のプレビュー。',
'[LLM統合](https://www.home-assistant.io/integrations/llm/) — 会話エージェントのツールセット。',
'[2026.12.2の重大なセキュリティ更新](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — 対象バージョンとリモートアクセス。',
'[Nabu Casaのプライバシー](https://www.nabucasa.com/privacy/) — 音声データの扱い。',
          '[Whisperアプリのドキュメント](https://github.com/home-assistant/apps/blob/master/whisper/DOCS.md) — 言語ごとの認識モデルと設定。',
          '[Speech-to-Phraseアプリのドキュメント](https://github.com/home-assistant/apps/blob/master/speech_to_phrase/DOCS.md) — 対応言語。',
          '[home-assistant-intents 2026.12.1](https://pypi.org/project/home-assistant-intents/2026.12.1/) — 言語ごとの内蔵文章。',
          '[Piperアプリのドキュメント](https://github.com/home-assistant/apps/blob/master/piper/DOCS.md) — 日本語音声のオプション。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Piper TTS レビュー](/ja/power-local-llm/piper-tts-review) — Assistがローカル音声用に提供する音声出力エンジン。',
          '[Whisper.cpp レビュー](/ja/power-local-llm/whisper-cpp-review) — Whisperの音声認識をローカルで動かすもう一つの方法。',
          '[Ollama レビュー](/ja/power-local-llm/ollama-review) — Ollama連携が接続するローカルLLMサーバー。',
          '[音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 本レビューが属するカテゴリ比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
'[Home Generative Agentレビュー](/ja/power-local-llm/home-generative-agent-review) — Home Assistantに追加するAIエージェント。',
'[OpenVoiceOSレビュー](/ja/power-local-llm/openvoiceos-review) — 単体で使えるオープンソースの音声基盤。',
'[Home Assistant Green後継機2027：待つべきか今買うべきか](/ja/smart-home/home-assistant-green-successor) — ハブ用ハードウェアを買う前に、Greenの後継機を待つべきかどうか',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-pt.webp',
    title: 'Análise do Home Assistant Assist: controle por voz local e agentes LLM',
    seoTitle: 'Análise do Home Assistant Assist: voz local e agentes LLM',
    intro:
      'O Assist é o assistente de voz integrado ao [Home Assistant](https://www.home-assistant.io/voice_control/), o software de código aberto para casa inteligente. Ele pode rodar inteiramente no seu próprio hardware: Whisper ou Speech-to-Phrase cuidam do reconhecimento de voz e o Piper da saída de voz, conectados pelo protocolo Wyoming. Também pode repassar pedidos a um LLM, por exemplo um servido pelo Ollama. Esta análise cobre apenas esse pipeline de voz e LLM, não o Home Assistant como um todo, e se baseia na documentação do projeto, não em testes práticos.',
    metaDescription:
      'Análise do Home Assistant Assist: assistente de voz integrado que roda local com Whisper e Piper e aceita agentes LLM do Ollama. Da documentação.',
    twitterDescription:
      'Análise do Home Assistant Assist: controle por voz local com Whisper, Piper e Wyoming, mais agentes LLM do Ollama. O que a documentação confirma e o que deixa em aberto.',
    audience:
      'Usuários do Home Assistant e entusiastas de casa inteligente que querem controle por voz que fique dentro de casa e precisam saber o que a documentação confirma, o que é experimental e quanto custa a opção em nuvem.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise Home Assistant Assist',
    targetKeywords: [
      'análise home assistant assist',
      'assistente de voz local home assistant',
      'assist whisper piper wyoming',
      'agente de conversa ollama home assistant',
      'controle por voz offline casa inteligente',
      'home assistant voice preview edition',
      'assistente de voz llm home assistant',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**O Assist, assistente de voz integrado ao Home Assistant (versão 2026.12.2, de 10 de dezembro de 2026), pode rodar totalmente no seu próprio hardware.** O pipeline local completo exige o Home Assistant OS, e o agente de IA é opcional. Esta análise se baseia na documentação, não em testes.',
    quickAnswerTop: {
      pt: {
        question: 'O Assist pode rodar totalmente offline?',
        answer:
          'Segundo a documentação, sim: o reconhecimento de fala, a voz de saída e a detecção da palavra de ativação podem rodar no seu hardware, e o guia local diz: "Your spoken commands never leave your home." O Home Assistant Link (antes Home Assistant Cloud) e os LLMs na nuvem são alternativas opcionais.',
        bullets: [
          'Frases integradas controlam dispositivos e ambientes sem nenhum LLM.',
          'O Speech-to-Phrase é o reconhecimento local rápido, porém limitado; o Whisper é o aberto.',
          'O protocolo Wyoming conecta reconhecimento, vozes e motores de palavra de ativação, inclusive em outra máquina.',
          'Ollama e OpenAI podem atuar como agentes de conversa por cima disso.',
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
        label: 'O que é o Assist?',
        anchor: 'what-is-assist',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Como começar',
        anchor: 'getting-started',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link (Cloud)',
anchor: 'home-assistant-link',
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
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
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
              'O Assist é o assistente de voz de código aberto do Home Assistant que transforma comandos falados ou digitados em ações de casa inteligente, localmente ou com ajuda da nuvem e de um LLM.',
          },
          {
            type: 'plain-terms',
            text:
              'Você fala com um dispositivo com microfone, um motor de voz converte suas palavras em texto, o Home Assistant associa o texto a uma ação ou consulta um LLM, e uma voz lê a resposta.',
          },
        ],
        items: [
          'Manutenção: a versão 2026.12.2 saiu em 10 de dezembro de 2026 e o repositório recebeu envios em 18 de dezembro de 2026, então não se aplica aviso de projeto parado.',
          'Licença: código aberto Apache-2.0, gratuito para executar; só o Home Assistant Link, APIs pagas de LLM na nuvem e alguns equipamentos de voz custam dinheiro.',
          'Histórico: o Assist foi lançado no Home Assistant 2023.2; a integração com o Ollama veio na 2024.4.',
          'Escopo: uma camada de voz dentro de uma plataforma maior, então você roda (ou já roda) um servidor Home Assistant.',
          'O controle da casa por LLM usa o conjunto de ferramentas "Device control" e só funciona com modelos que suportam ferramentas.',
'O Home Assistant Cloud agora se chama Home Assistant Link: o mesmo serviço com novo nome, segundo as notas da versão 2026.12.',
'Segurança: atualize para a 2026.12.2 ou posterior, que corrige vulnerabilidades críticas anunciadas pelo projeto em 11 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Esta análise se baseia na documentação e nas notas de versão do Home Assistant, na página de lançamentos do GitHub e nas páginas da Nabu Casa. A PromptQuorum não instalou nem cronometrou o pipeline, portanto a qualidade do reconhecimento, a latência e a confiabilidade do LLM não são avaliadas.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'O que é o Assist?',
        content: [
          '**O Assist é o assistente de voz e texto integrado ao Home Assistant que associa comandos a ações de casa inteligente.** Segundo a documentação, foi lançado no Home Assistant 2023.2 e funciona no app complementar, no Home Assistant Voice Preview Edition e em dispositivos criados com ESPHome.',
          'Esta análise cobre somente o pipeline do Assist: palavra de ativação, fala para texto, agente de conversa e texto para fala. O Home Assistant em si, com suas integrações de dispositivos e automações, fica de fora. A integração Wyoming Protocol, introduzida na 2023.5, permite que o Home Assistant use serviços locais de voz e de palavra de ativação.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Assist não é um download separado: você o obtém instalando o Home Assistant e depois adicionando serviços de voz como apps.**',
        ],
        columns: ['Opção', 'Onde obter'],
        rows: [
          {
            'Opção': 'Home Assistant OS',
            'Onde obter': '[Guia de instalação](https://www.home-assistant.io/installation/): Green, Raspberry Pi, Odroid, x86-64, VMs',
          },
          {
            'Opção': 'Contêiner',
            'Onde obter': 'Docker ou similar no Linux; sem acesso a apps, portanto sem os apps Whisper e Piper',
          },
          {
            'Opção': 'App complementar',
            'Onde obter':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android), [F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal), [App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            'Opção': 'Hardware de voz',
            'Onde obter':
              '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/): US$ 69 sem impostos ou € 59 com impostos (preço sugerido)',
          },
          {
'Opção': 'Home Assistant Link',
'Onde obter': '[Nabu Casa](https://www.nabucasa.com/pricing/): US$ 6,50/mês ou US$ 65/ano sem impostos; 31 dias de teste',
},
          {
            'Opção': 'Site',
            'Onde obter': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            'Opção': 'Política de privacidade',
            'Onde obter': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Onde obter': '[home-assistant/core](https://github.com/home-assistant/core), Apache-2.0',
          },
        ],
        note:
          'Versão analisada: Home Assistant Core 2026.12.2, lançada em 10 de dezembro de 2026 segundo o GitHub; último envio de código em 18 de dezembro de 2026. Ela corrige [vulnerabilidades críticas](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/), então atualize. Preços publicados em 18 de dezembro de 2026; a página da Nabu Casa oferece outras moedas.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A documentação informa tempos apenas para alguns dispositivos de referência; o dimensionamento além deles é estimativa.**',
        ],
        columns: ['Item', 'O que dizem as fontes'],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Home Assistant OS para o pipeline completo; instalações em contêiner não têm apps',
          },
          {
            Item: 'Fala para texto',
            'O que dizem as fontes':
              'Speech-to-Phrase: menos de 1 segundo no Green ou Pi 4. Whisper: cerca de 8 segundos no Pi 4, menos de 1 segundo em um Intel NUC',
          },
          {
            Item: 'Texto para fala',
            'O que dizem as fontes': 'Piper, otimizado para o Pi 4: 1,6 segundo de fala por segundo com modelos de qualidade média',
          },
          {
            Item: 'Agente LLM',
            'O que dizem as fontes': 'Um servidor Ollama na rede; só modelos com suporte a ferramentas usam "Device control"',
          },
          {
            Item: 'Entidades expostas',
            'O que dizem as fontes': 'Exponha só o necessário; contexto do Ollama padrão de 8192 tokens, mínimo 2048',
          },
          {
            Item: 'Palavra de ativação',
            'O que dizem as fontes':
              'Voice Preview Edition: "Okay Nabu", "Hey Jarvis" ou "Hey Mycroft" no aparelho; openWakeWord funciona via Wyoming',
          },
        ],
        note: 'A qualidade varia conforme o idioma; consulte a tabela de idiomas de cada opção antes de comprar hardware.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**Estes passos seguem a documentação; a PromptQuorum não os executou.**',
        ],
        numberedItems: [
          {
            title: 'Instale o Home Assistant OS',
            whyItMatters: 'Use o Home Assistant OS em um Green, Raspberry Pi, máquina x86-64 ou VM se quiser os apps para voz local.',
          },
          {
            title: 'Adicione os serviços de voz',
            whyItMatters:
              'Inicie os apps Whisper, Piper ou Speech-to-Phrase; a integração Wyoming os descobre e você os adiciona a partir dela.',
          },
          {
            title: 'Crie um assistente de voz',
            whyItMatters:
              'Em Configurações, Assistentes de voz, escolha os motores de fala e o agente de conversa: o integrado ou um LLM como o Ollama. Com a preferência por tratar comandos localmente ativada, o agente integrado tenta primeiro cada comando.',
          },
          {
            title: 'Adicione um microfone',
            whyItMatters:
              'Use o app complementar, uma Voice Preview Edition ou um dispositivo ESPHome, e exponha apenas as entidades que deseja controlar.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem da documentação do Home Assistant; nada foi testado de forma independente.**',
        ],
        items: [
          '**Frases integradas e personalizadas.** Frases contribuídas pela comunidade tratam comandos como acender uma luz; você pode adicionar as suas em custom_sentences e tratá-las com intent_script, ou iniciar automações com gatilhos de frase (sentence triggers).',
          '**Serviços Wyoming.** A integração Wyoming Protocol conecta Speech-to-Phrase, Whisper, Piper e openWakeWord e pode apontar para um serviço em outro dispositivo da sua rede, o que ajuda com motores pesados como o Whisper.',
          '**Agentes de conversa com LLM.** Os agentes do Ollama e da OpenAI entendem pedidos formulados com mais liberdade; com o conjunto "Device control", podem consultar e controlar as entidades que você expõe.',
          '**Hardware de voz.** Além da Voice Preview Edition, a página de voz cita satélites ESPHome ESP32 (uma montagem de US$ 13), um Linux-Voice-Assistant experimental para sistemas x64 ou ARM64 e uma montagem com telefone analógico.',
          '**Ajustes.** As opções de ajuste fino do Whisper e do Piper estão documentadas na página de cada app.',
'**Comandos locais primeiro.** Com o tratamento local preferencial, só vão para o agente de IA os comandos que o agente integrado não entende.',
'**Voz de nova geração (prévia).** Novidade da 2026.12 no Labs: um app [Voice support](https://www.home-assistant.io/integrations/voice_support/) no seu hardware confere de novo a palavra de ativação, elimina o som de aviso e percebe quando você terminou de falar. Ele verifica "Okay Nabu", "Hey Jarvis" e "Hey Mycroft"; a Voice Preview Edition exige firmware beta. O Home Assistant fala com o app por HTTP sem criptografia, inclusive o áudio dos microfones dos satélites, por isso a documentação pede uma rede confiável.',
'**Temporizadores por voz.** Desde a 2026.12, os temporizadores dos satélites de voz ESPHome aparecem no Home Assistant, onde dá para aumentar, pausar ou cancelar.',
        ],
        note: 'Segundo a página de voz, scripts podem ser expostos a LLMs e personalidades de IA podem ser configuradas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com o Home Assistant Link, só o áudio é enviado à nuvem para transcrição e síntese de voz, enquanto as ações continuam rodando no seu próprio Home Assistant, segundo a documentação.** Um agente do Ollama conversa com um servidor hospedado por você, e a página do Ollama não traz declaração de privacidade. A integração da OpenAI é um serviço na nuvem que funciona apenas com o endpoint oficial da OpenAI. Só com "Device control", o modelo alcança apenas as entidades expostas; o conjunto separado "Home Assistant", para administradores, alcança tudo e [age sem perguntar](https://www.home-assistant.io/integrations/llm/).',
          'A [página de privacidade da Nabu Casa](https://www.nabucasa.com/privacy/) informa que os serviços de voz usam o Microsoft Azure, que a Nabu Casa não intermedeia as solicitações nem tem acesso ao seu áudio e texto, e que a privacidade desses serviços depende, em última instância, das políticas do Azure. A política de privacidade do Home Assistant diz que nada vai para o Analytics sem o seu consentimento e que serviços comerciais como o Link seguem a política do fornecedor.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'São declarações do projeto, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte do pipeline de voz.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Link, antes Cloud: preço e o que acrescenta',
content: [
'**O Home Assistant Link é a assinatura opcional da Nabu Casa, por US$ 6,50 ao mês ou US$ 65 ao ano sem impostos, com 31 dias de teste.** O Assist não depende dele.',
],
items: [
'**Processamento de voz.** Transcrição e síntese para o Assist, para que uma máquina modesta não precise executá-las.',
'**Outros benefícios.** Acesso remoto, backups externos, controle por voz com Alexa e Google Home e melhor transmissão de câmeras e música, segundo a [página de preços](https://www.nabucasa.com/pricing/).',
'**Nota de segurança.** A Nabu Casa [desativou o acesso remoto do Link](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) nas versões 2026.12.1 e anteriores; ele volta a funcionar na 2026.12.2.',
],
note: 'O nome mudou com o [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/). A versão 2026.11 e anteriores ainda podem mostrar o nome Cloud.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários atuais do Home Assistant** que querem controle por voz sem enviar áudio para um serviço em nuvem.',
          '**Entusiastas com um servidor ou Raspberry Pi sobrando** que aceitam escolher e ajustar os motores de voz idioma por idioma.',
          '**Quem já roda o Ollama** e quer testar um agente LLM nas entidades da casa, aceitando que modelos menores erram mais.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade de reconhecimento.** Os tempos acima são os da documentação; a PromptQuorum não mediu nada.',
          '**Confiabilidade dos LLMs.** A documentação avisa que modelos menores cometem mais erros com o controle ativado; com que frequência não foi testado aqui.',
          '**Dimensionamento do hardware.** Não há RAM nem CPU mínimas indicadas para o Whisper ou para modelos do Ollama, e nenhum modelo é recomendado.',
          '**Declarações de privacidade.** O que a Nabu Casa e o Microsoft Azure afirmam sobre dados de voz foi lido, não auditado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            App: '[Jarvis](/pt/power-local-llm/jarvis-mac-review)',
            Plataformas: 'macOS',
            'Preço / licença': 'Grátis / código aberto',
            'Diferença principal': 'Assistente de desktop para um só computador com Llama, Whisper e Kokoro incluídos, segundo a ficha',
          },
          {
            App: '[Voxa](/pt/power-local-llm/voxa-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Assistente de voz de desktop com prioridade local e voz em nuvem opcional',
          },
          {
            App: '[Dograh](/pt/power-local-llm/dograh-review)',
            Plataformas: 'Web (auto-hospedado)',
            'Preço / licença': 'Grátis auto-hospedado / BSD-2-Clause',
            'Diferença principal': 'Plataforma de agentes de voz com telefonia e modelo próprio',
          },
        ],
        note:
          'O Assist é um pipeline dentro de um servidor de automação residencial, então estes são os assistentes de voz mais próximos do diretório, não substitutos diretos; confirme preço, licença e plataformas atuais na página de cada app.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de um LLM para usar o Assist?',
            a:
              'Não. O reconhecimento de frases integrado trata comandos de dispositivos sem ele; o agente LLM é opcional e precisa de um modelo com suporte a ferramentas para controlar dispositivos.',
          },
          {
            q: 'O que o Speech-to-Phrase não faz?',
            a:
              'É um modelo fechado que entende só parte dos comandos do Assist, então listas de compras, temporizadores e avisos gerais não funcionam de fábrica. O Whisper tenta transcrever tudo, mas é mais lento.',
          },
          {
            q: 'O Ollama funciona com gatilhos de frase?',
            a:
              'Sim. O Home Assistant confere primeiro os seus gatilhos de frase e, se um corresponder, ele responde sem acionar o agente do Ollama. Para modelos pequenos que conversam mal com ferramentas, a página do Ollama sugere um segundo agente com o mesmo modelo, sem ferramentas.',
          },
          {
            q: 'O Assist vai funcionar no meu idioma?',
            a:
              'O suporte a idiomas é avaliado separadamente para o processamento local e para o Home Assistant Link, em uma escala de quatro níveis de «Sem suporte» a «Totalmente suportado»; consulte primeiro a tabela do seu idioma e motor.',
          },
          {
            q: 'Um celular pode ouvir uma palavra de ativação?',
            a:
              'No Android sim, como recurso experimental: a detecção acontece no telefone, com "Hey Jarvis" ou "Hey Nabu" como exemplos, e consome bateria. No iPhone, a documentação descreve acionar um atalho do Assist com o Controle por Voz do iOS.',
          },
          {
            q: 'A integração com a OpenAI é gratuita?',
            a:
              'Não. A documentação a descreve como um serviço pago que exige uma chave de API e recomenda acompanhar os custos e definir limites de uso.',
          },
{
q: 'Quanto custa o Home Assistant Cloud (Home Assistant Link)?',
a: 'A Nabu Casa informa US$ 6,50 ao mês ou US$ 65 ao ano sem impostos, após 31 dias de teste. O Home Assistant e o Assist local são gratuitos.',
},
{
q: 'Qual opção de transcrição reconhece melhor a voz?',
a: 'A documentação não publica um ranking de precisão. Ela oferece o Speech-to-Phrase para controle rápido com um conjunto fixo de comandos, o Whisper para fala livre em hardware potente e o Link para processar sem hardware extra. A qualidade depende do idioma.',
},
{
q: 'O que é a voz de nova geração?',
a: 'Uma prévia no Home Assistant Labs desde a 2026.12 que confere a palavra de ativação com um modelo maior no seu hardware e permite dizer a palavra e o comando de uma vez.',
},
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'O Assist é um caminho em desenvolvimento ativo para adicionar controle por voz a um sistema Home Assistant, com uma rota offline descrita na documentação e rotas opcionais na nuvem e com LLM. Em contrapartida, exige uma instalação do Home Assistant, o pipeline local completo precisa do Home Assistant OS, o Whisper é mais lento em placas pequenas segundo a documentação e o controle por LLM depende de um modelo que lide bem com ferramentas. Serve a quem já usa o Home Assistant, quer que a voz fique em casa e aceita ajustá-la; quem busca um assistente de voz independente deve olhar as alternativas acima.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Controle por voz do Assist](https://www.home-assistant.io/voice_control/) — visão geral, dispositivos e idiomas suportados.',
          '[Guia do assistente de voz local](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase, Whisper, Piper e tempos.',
          '[Configuração de voz com o Home Assistant Link](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — o que é enviado à nuvem.',
          '[Integração com o Ollama](https://www.home-assistant.io/integrations/ollama/) — requisitos, suporte a ferramentas e limitações.',
          '[Integração OpenAI Conversation](https://www.home-assistant.io/integrations/openai_conversation/) — serviço em nuvem e API paga.',
          '[Integração Wyoming Protocol](https://www.home-assistant.io/integrations/wyoming/) — serviços de voz suportados e configuração.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — preço, palavras de ativação e processamento local.',
          '[Instalação](https://www.home-assistant.io/installation/) — Home Assistant OS e contêiner.',
          '[Preços da Nabu Casa](https://www.nabucasa.com/pricing/) — preço, benefícios e teste do Home Assistant Link.',
          '[Política de privacidade do Home Assistant](https://www.home-assistant.io/privacy/) — analytics e alcance da nuvem.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — data de lançamento e licença.',
'[Notas da versão Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — mudança para Link, nova voz e temporizadores.',
'[Integração Voice support](https://www.home-assistant.io/integrations/voice_support/) — prévia da voz de nova geração.',
'[Integração LLM](https://www.home-assistant.io/integrations/llm/) — conjuntos de ferramentas para agentes.',
'[Atualização crítica de segurança 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — versões afetadas e acesso remoto.',
'[Privacidade na Nabu Casa](https://www.nabucasa.com/privacy/) — tratamento dos dados de voz.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Piper TTS](/pt/power-local-llm/piper-tts-review) — o motor de saída de voz que o Assist oferece para vozes locais.',
          '[Análise do Whisper.cpp](/pt/power-local-llm/whisper-cpp-review) — outra forma de rodar o reconhecimento de voz Whisper localmente.',
          '[Análise do Ollama](/pt/power-local-llm/ollama-review) — o servidor LLM local ao qual a integração com o Ollama se conecta.',
          '[Ferramentas de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — a comparação de categoria à qual esta análise pertence.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
'[Análise do Home Generative Agent](/pt/power-local-llm/home-generative-agent-review) — um agente de IA para acrescentar ao Home Assistant.',
'[Análise do OpenVoiceOS](/pt/power-local-llm/openvoiceos-review) — uma plataforma de voz independente e de código aberto.',
'[Sucessor do Home Assistant Green 2027: esperar ou comprar?](/pt/smart-home/home-assistant-green-successor) — se vale esperar por um sucessor do Green antes de comprar hardware para o hub.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-ar.webp',
    title: 'مراجعة Home Assistant Assist: تحكم صوتي محلي ووكلاء LLM',
    seoTitle: 'مراجعة Home Assistant Assist: صوت محلي ووكلاء LLM',
    intro:
      'Assist هو المساعد الصوتي المدمج في [Home Assistant](https://www.home-assistant.io/voice_control/)، برنامج المنزل الذكي مفتوح المصدر. يمكنه العمل بالكامل على جهازك الخاص: يتولى Whisper أو Speech-to-Phrase التعرف على الكلام ويتولى Piper إخراج الصوت، ويتصلان عبر بروتوكول Wyoming، كما يمكنه تمرير الطلبات إلى نموذج LLM مثل نموذج تقدمه Ollama. تغطي هذه المراجعة خط المعالجة الصوتي وLLM هذا فقط، لا Home Assistant ككل، وتستند إلى وثائق المشروع لا إلى تجربة عملية.',
    metaDescription:
      'مراجعة Home Assistant Assist: مساعد صوتي مدمج يعمل محليًا مع Whisper وPiper ويمكنه استخدام وكلاء LLM من Ollama. تستند إلى الوثائق ولم تُختبر.',
    twitterDescription:
      'مراجعة Home Assistant Assist: تحكم صوتي محلي عبر Whisper وPiper وWyoming مع وكلاء LLM من Ollama. ما تؤكده الوثائق وما تتركه مفتوحًا.',
    audience:
      'مستخدمو Home Assistant وهواة المنزل الذكي الذين يريدون تحكمًا صوتيًا يبقى داخل المنزل ويحتاجون إلى معرفة ما تؤكده الوثائق وما هو تجريبي وكم تكلف خيار السحابة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Home Assistant Assist',
    targetKeywords: [
      'مراجعة home assistant assist',
      'مساعد صوتي محلي home assistant',
      'assist whisper piper wyoming',
      'وكيل محادثة ollama home assistant',
      'تحكم صوتي دون اتصال المنزل الذكي',
      'home assistant voice preview edition',
      'مساعد صوتي llm home assistant',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**يمكن لمساعد Assist الصوتي المدمج في Home Assistant (الإصدار 2026.12.2 الصادر في 10 ديسمبر 2026) العمل بالكامل على جهازك.** يتطلب المسار المحلي الكامل Home Assistant OS، ووكيل الذكاء الاصطناعي اختياري. تستند هذه المراجعة إلى الوثائق لا إلى الاختبار.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Assist دون اتصال بالإنترنت تمامًا؟',
        answer:
          'بحسب الوثائق، نعم: يمكن تشغيل التعرف على الكلام وإخراج الصوت واكتشاف كلمة التنبيه على جهازك، ويقول الدليل المحلي: "Your spoken commands never leave your home." أما Home Assistant Link (المعروف سابقًا باسم Home Assistant Cloud) ونماذج LLM السحابية فبدائل اختيارية.',
        bullets: [
          'تتحكم الجمل المدمجة في الأجهزة والمناطق دون أي LLM.',
          'Speech-to-Phrase تعرّف محلي سريع لكنه محدود، أما Whisper فمفتوح.',
          'يربط بروتوكول Wyoming محركات التعرف والأصوات وكلمة التنبيه، حتى على جهاز آخر.',
          'يمكن لـ Ollama وOpenAI العمل كوكلاء محادثة فوق ذلك.',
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
        label: 'ما هو Assist؟',
        anchor: 'what-is-assist',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'كيف تبدأ',
        anchor: 'getting-started',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link (Cloud)',
anchor: 'home-assistant-link',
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
              'Assist هو المساعد الصوتي مفتوح المصدر داخل Home Assistant، يحوّل الأوامر المنطوقة أو المكتوبة إلى إجراءات في المنزل الذكي، محليًا أو بمساعدة السحابة وLLM.',
          },
          {
            type: 'plain-terms',
            text:
              'تتحدث إلى جهاز مزود بميكروفون، فيحوّل محرك صوتي كلامك إلى نص، ويطابق Home Assistant النص مع إجراء على جهاز أو يسأل LLM، ثم يقرأ صوتٌ الإجابة.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 2026.12.2 في 10 ديسمبر 2026 وتلقى المستودع تحديثات في 18 ديسمبر 2026، لذلك لا ينطبق تحذير المشروع المهمل.',
          'الرخصة: مفتوح المصدر بترخيص Apache-2.0 ومجاني التشغيل؛ يكلّف فقط Home Assistant Link وواجهات LLM السحابية المدفوعة وبعض أجهزة الصوت.',
          'التاريخ: أُدخل Assist في Home Assistant 2023.2، وتبعه تكامل Ollama في 2024.4.',
          'النطاق: طبقة صوتية داخل منصة أكبر، فأنت تشغّل (أو تشغّل بالفعل) خادم Home Assistant.',
          'يجري التحكم في المنزل عبر LLM من خلال مجموعة الأدوات "Device control" ولا يعمل إلا مع النماذج التي تدعم الأدوات.',
'أصبح اسم Home Assistant Cloud الآن Home Assistant Link: الخدمة نفسها باسم جديد، وفق ملاحظات الإصدار 2026.12.',
'الأمان: حدّث إلى 2026.12.2 أو أحدث، إذ يعالج ثغرات حرجة أعلنها المشروع في 11 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'تستند هذه المراجعة إلى وثائق Home Assistant وملاحظات الإصدار وصفحة الإصدارات على GitHub وصفحات Nabu Casa، وقد اطُّلع عليها في 18 ديسمبر 2026. لم يثبّت PromptQuorum المسار ولم يقس زمنه، لذا لا تُقيَّم جودة التعرف ولا زمن الاستجابة ولا موثوقية LLM.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'ما هو Assist؟',
        content: [
          '**Assist هو المساعد الصوتي والنصي المدمج في Home Assistant الذي يربط الأوامر بإجراءات المنزل الذكي.** تقول الوثائق إنه أُدخل في Home Assistant 2023.2 ويعمل في التطبيق المرافق وعلى Home Assistant Voice Preview Edition وعلى أجهزة مبنية بـ ESPHome.',
          'تغطي هذه المراجعة خط معالجة Assist فقط: كلمة التنبيه وتحويل الكلام إلى نص ووكيل المحادثة وتحويل النص إلى كلام. أما Home Assistant نفسه بتكاملاته مع الأجهزة وأتمتته فخارج النطاق. ويتيح تكامل Wyoming Protocol، الذي أُدخل في 2023.5، لـ Home Assistant استخدام خدمات الصوت وكلمة التنبيه المحلية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**Assist ليس تنزيلًا منفصلًا: تحصل عليه بتثبيت Home Assistant ثم تضيف خدمات الصوت كتطبيقات.**',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          {
            'الخيار': 'Home Assistant OS',
            'مصدر الحصول عليه':
              '[دليل التثبيت](https://www.home-assistant.io/installation/): Green وRaspberry Pi وOdroid وx86-64 وآلات افتراضية',
          },
          {
            'الخيار': 'الحاوية',
            'مصدر الحصول عليه': 'Docker أو ما يشبهه على Linux؛ لا وصول إلى التطبيقات، فلا تطبيقا Whisper وPiper',
          },
          {
            'الخيار': 'التطبيق المرافق',
            'مصدر الحصول عليه':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android) و[F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal) و[App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            'الخيار': 'عتاد الصوت',
            'مصدر الحصول عليه':
              '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/): السعر الموصى به 69 دولارًا دون ضريبة أو 59 يورو شاملة الضريبة',
          },
          {
'الخيار': 'Home Assistant Link',
'مصدر الحصول عليه': '[Nabu Casa](https://www.nabucasa.com/pricing/): ‏$6.50 شهريًا أو $65 سنويًا دون ضريبة؛ تجربة 31 يومًا',
},
          {
            'الخيار': 'الموقع',
            'مصدر الحصول عليه': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'مصدر الحصول عليه': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'مصدر الحصول عليه': '[home-assistant/core](https://github.com/home-assistant/core)، Apache-2.0',
          },
        ],
        note:
          'الإصدار المُراجَع: Home Assistant Core 2026.12.2، صدر في 10 ديسمبر 2026 بحسب GitHub، وآخر دفعة للشيفرة في 18 ديسمبر 2026. وهو يعالج [ثغرات حرجة](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) فحدّث نظامك. الأسعار كما هي معروضة في 18 ديسمبر 2026، وتعرض صفحة Nabu Casa عملات أخرى.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**لا تذكر الوثائق أزمنة إلا لبضعة أجهزة مرجعية، وما عداها تقدير بالتخمين.**',
        ],
        columns: ['البند', 'ما تقوله المصادر'],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Home Assistant OS للخط الكامل؛ تثبيتات الحاويات بلا تطبيقات',
          },
          {
            'البند': 'الكلام إلى نص',
            'ما تقوله المصادر': 'Speech-to-Phrase: أقل من ثانية على Green أو Pi 4. Whisper: نحو 8 ثوانٍ على Pi 4 وأقل من ثانية على Intel NUC',
          },
          {
            'البند': 'النص إلى كلام',
            'ما تقوله المصادر': 'Piper المحسَّن لـ Pi 4: 1.6 ثانية من الكلام في كل ثانية مع نماذج متوسطة الجودة',
          },
          {
            'البند': 'وكيل LLM',
            'ما تقوله المصادر': 'خادم Ollama على الشبكة؛ النماذج الداعمة للأدوات فقط تستخدم "Device control"',
          },
          {
            'البند': 'الكيانات المكشوفة',
            'ما تقوله المصادر': 'اكشف الضروري فقط؛ نافذة سياق Ollama افتراضيًا 8192 رمزًا وأدناها 2048',
          },
          {
            'البند': 'كلمة التنبيه',
            'ما تقوله المصادر': 'Voice Preview Edition: ‏"Okay Nabu" و"Hey Jarvis" و"Hey Mycroft" على الجهاز؛ وopenWakeWord عبر Wyoming',
          },
        ],
        note: 'تختلف الجودة باختلاف اللغة، فراجع جدول اللغات لكل خيار قبل شراء العتاد.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: ['**تتبع هذه الخطوات الوثائق؛ ولم تنفذها PromptQuorum.**'],
        numberedItems: [
          {
            title: 'ثبّت Home Assistant OS',
            whyItMatters:
              'استخدم Home Assistant OS على Green أو Raspberry Pi أو جهاز x86-64 أو آلة افتراضية إن أردت تطبيقات الصوت المحلي.',
          },
          {
            title: 'أضف خدمات الصوت',
            whyItMatters: 'شغّل تطبيقات Whisper أو Piper أو Speech-to-Phrase؛ يكتشفها تكامل Wyoming وتضيفها من هناك.',
          },
          {
            title: 'أنشئ مساعدًا صوتيًا',
            whyItMatters: 'من الإعدادات ثم المساعدات الصوتية، اختر محركات الكلام ووكيل المحادثة: المدمج أو نموذج LLM مثل Ollama. وعند تفعيل تفضيل معالجة الأوامر محليًا يحاول الوكيل المدمج تنفيذ كل أمر أولًا.',
          },
          {
            title: 'أضف ميكروفونًا',
            whyItMatters: 'استخدم التطبيق المرافق أو Voice Preview Edition أو جهاز ESPHome، واكشف فقط الكيانات التي تريد التحكم فيها.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره وثائق Home Assistant؛ ولم يُختبر أي منه بشكل مستقل.**',
        ],
        items: [
          '**جمل مدمجة ومخصصة.** تعالج جمل أسهم بها المجتمع أوامر مثل تشغيل ضوء؛ ويمكنك إضافة جملك في custom_sentences ومعالجتها عبر intent_script، أو تشغيل الأتمتة بمحفزات الجمل (sentence triggers).',
          '**خدمات Wyoming.** يربط تكامل Wyoming Protocol بين Speech-to-Phrase وWhisper وPiper وopenWakeWord، ويمكنه الإشارة إلى خدمة على جهاز آخر في شبكتك، وهو ما يفيد مع المحركات الثقيلة مثل Whisper.',
          '**وكلاء المحادثة المعتمدون على LLM.** يفهم وكيلا Ollama وOpenAI طلبات بصياغة أكثر حرية، ومع مجموعة "Device control" يمكنهما قراءة الكيانات التي تكشفها والتحكم فيها.',
          '**عتاد الصوت.** إضافة إلى Voice Preview Edition، تذكر صفحة الصوت أقمار ESPHome ESP32 (تجميعة بـ 13 دولارًا) وLinux-Voice-Assistant التجريبي لأنظمة x64 أو ARM64 وإعدادًا بهاتف تناظري.',
          '**الضبط.** خيارات الضبط الدقيق لـ Whisper وPiper موثقة في صفحة كل تطبيق.',
'**الأوامر المحلية أولًا.** مع تفضيل المعالجة المحلية لا يصل إلى وكيل الذكاء الاصطناعي إلا ما لا يفهمه الوكيل المدمج.',
'**الجيل الجديد من الصوت (معاينة).** جديد في 2026.12 ضمن Labs: تطبيق [Voice support](https://www.home-assistant.io/integrations/voice_support/) على جهازك يتحقق من كلمة التنبيه مرة ثانية ويلغي نغمة التنبيه ويكتشف متى تنتهي من الكلام. يتحقق من "Okay Nabu" و"Hey Jarvis" و"Hey Mycroft"، ويحتاج Voice Preview Edition إلى برنامج ثابت تجريبي. يتواصل Home Assistant مع التطبيق عبر HTTP غير مشفر، ويشمل ذلك صوت ميكروفونات الأجهزة الصوتية، لذا تطلب الوثائق إبقاءه في شبكة موثوقة.',
'**مؤقتات صوتية.** منذ 2026.12 تظهر مؤقتات أجهزة ESPHome الصوتية في Home Assistant، حيث يمكنك تمديدها أو إيقافها مؤقتًا أو إلغاؤها.',
        ],
        note: 'بحسب صفحة الصوت، يمكن كشف النصوص البرمجية لنماذج LLM وإعداد شخصيات الذكاء الاصطناعي.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب الوثائق، لا يُرسَل مع Home Assistant Link إلى السحابة سوى الصوت لتحويله إلى نص وتوليد الكلام، بينما تظل الإجراءات منفَّذة على Home Assistant لديك.** يتصل وكيل Ollama بخادم تستضيفه أنت، ولا تضيف صفحة Ollama بيان خصوصية. أما تكامل OpenAI فخدمة سحابية لا تعمل إلا مع نقطة النهاية الرسمية. ومع "Device control" وحدها لا يصل النموذج إلا إلى الكيانات المكشوفة، أما مجموعة "Home Assistant" المنفصلة المخصصة للمسؤولين فتصل إلى كل شيء و[تتصرف دون استئذان](https://www.home-assistant.io/integrations/llm/).',
          'تذكر [صفحة الخصوصية لدى Nabu Casa](https://www.nabucasa.com/privacy/) أن خدمات الصوت تعتمد على Microsoft Azure، وأن Nabu Casa لا تمرّر الطلبات عبرها ولا تطّلع على صوتك أو نصك، وأن خصوصية هذه الخدمات مرهونة في النهاية بسياسات Azure. وتنص سياسة خصوصية Home Assistant على أنه لا يُرسَل شيء إلى Analytics دون موافقتك، وأن الخدمات التجارية مثل Link تخضع لسياسة مقدمها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه إقرارات المشروع لا نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية لخط المعالجة الصوتي.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'خدمة Home Assistant Link (سابقًا Cloud): السعر والمزايا',
content: [
'**Home Assistant Link اشتراك اختياري من Nabu Casa بسعر $6.50 شهريًا أو $65 سنويًا دون ضريبة، مع تجربة مدتها 31 يومًا.** ولا يشترط Assist وجوده.',
],
items: [
'**معالجة الصوت.** تحويل الكلام إلى نص وتوليد الكلام لمساعد Assist، فلا يضطر جهاز ضعيف إلى تشغيلهما.',
'**مزايا أخرى.** الوصول عن بُعد، ونسخ احتياطية خارج المنزل، والتحكم الصوتي عبر Alexa وGoogle Home، وبث أفضل للكاميرات والموسيقى، بحسب [صفحة الأسعار](https://www.nabucasa.com/pricing/).',
'**ملاحظة أمنية.** [عطّلت Nabu Casa الوصول عن بُعد عبر Link](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) للإصدارات 2026.12.1 وما قبلها، ويعود العمل مع 2026.12.2.',
],
note: 'تغيّر الاسم مع [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/). وقد يظهر اسم Cloud في الإصدار 2026.11 وما قبله.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Home Assistant الحاليون** الذين يريدون تحكمًا صوتيًا دون إرسال الصوت إلى خدمة سحابية.',
          '**الهواة الذين لديهم خادم أو Raspberry Pi فائض** ويقبلون اختيار محركات الصوت وضبطها لكل لغة.',
          '**من يشغّل Ollama بالفعل** ويريد تجربة وكيل LLM على كيانات منزله مع تقبّل أن النماذج الأصغر ترتكب أخطاء أكثر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة التعرف وسرعته.** الأزمنة أعلاه من الوثائق؛ ولم تقس PromptQuorum شيئًا.',
          '**موثوقية LLM.** تحذر الوثائق من أن النماذج الأصغر ترتكب أخطاء أكثر عند تفعيل التحكم؛ أما مدى تكرار ذلك فلم يُختبر هنا.',
          '**تحديد حجم العتاد.** لا يُذكر حد أدنى للذاكرة أو المعالج لـ Whisper أو لنماذج Ollama، ولا يُوصى بأي نموذج.',
          '**بيانات الخصوصية.** قُرئت تصريحات Nabu Casa وMicrosoft Azure عن بيانات الصوت ولم تُدقَّق.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الرخصة', 'الفرق الأبرز'],
        rows: [
          {
            'التطبيق': '[Jarvis](/ar/power-local-llm/jarvis-mac-review)',
            'المنصات': 'macOS',
            'السعر / الرخصة': 'مجاني / مفتوح المصدر',
            'الفرق الأبرز': 'مساعد سطح مكتب لجهاز واحد مع Llama وWhisper وKokoro المضمّنة، بحسب بطاقته',
          },
          {
            'التطبيق': '[Voxa](/ar/power-local-llm/voxa-review)',
            'المنصات': 'Windows وmacOS وLinux',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأبرز': 'مساعد صوتي لسطح المكتب يبدأ محليًا مع صوت سحابي اختياري',
          },
          {
            'التطبيق': '[Dograh](/ar/power-local-llm/dograh-review)',
            'المنصات': 'ويب (استضافة ذاتية)',
            'السعر / الرخصة': 'مجاني عند الاستضافة الذاتية / BSD-2-Clause',
            'الفرق الأبرز': 'منصة وكلاء صوتيين مع اتصال هاتفي ونموذج من اختيارك',
          },
        ],
        note:
          'Assist خط معالجة داخل خادم أتمتة منزلية، لذا فهذه أقرب المساعدات الصوتية في الدليل وليست بدائل مباشرة؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى LLM لاستخدام Assist؟',
            a:
              'لا. تعالج مطابقة الجمل المدمجة أوامر الأجهزة دونه، ووكيل LLM اختياري ويحتاج إلى نموذج يدعم الأدوات كي يتحكم في الأجهزة.',
          },
          {
            q: 'ما الذي لا يستطيع Speech-to-Phrase فعله؟',
            a:
              'إنه نموذج مغلق لا يفهم إلا جزءًا من أوامر Assist، لذا لا تعمل قوائم التسوق والمؤقتات والإذاعات الداخلية مباشرة بعد التثبيت. يحاول Whisper تفريغ كل شيء لكنه أبطأ.',
          },
          {
            q: 'هل يعمل Ollama مع محفزات الجمل؟',
            a:
              'نعم. يفحص Home Assistant محفزات الجمل أولًا، وإذا تطابق أحدها أجاب دون إشراك وكيل Ollama. وللنماذج الصغيرة التي تضعف محادثتها مع الأدوات تقترح صفحة Ollama وكيلًا ثانيًا بالنموذج نفسه دون أدوات.',
          },
          {
            q: 'هل سيعمل Assist بلغتي؟',
            a:
              'يُقيَّم دعم اللغات بشكل منفصل للمعالجة المحلية ولـ Home Assistant Link على مقياس من أربع درجات من "غير مدعومة" إلى "مدعومة بالكامل"؛ فراجع أولًا الجدول الخاص بلغتك ومحركك.',
          },
          {
            q: 'هل يستطيع الهاتف الاستماع إلى كلمة تنبيه؟',
            a:
              'على Android نعم، بوصفها ميزة تجريبية: يجري الاكتشاف على الهاتف، ومن الأمثلة "Hey Jarvis" و"Hey Nabu"، وتستهلك البطارية. أما على iPhone فتصف الوثائق تشغيل اختصار Assist عبر ميزة التحكم بالصوت في iOS.',
          },
          {
            q: 'هل تكامل OpenAI مجاني؟',
            a: 'لا. تصفه الوثائق بأنه خدمة مدفوعة تتطلب مفتاح API، وتنصح بمراقبة التكاليف وتحديد حدود للاستخدام.',
          },
{
q: 'كم سعر Home Assistant Cloud (أي Home Assistant Link)؟',
a: 'تعرض Nabu Casa سعر $6.50 شهريًا أو $65 سنويًا دون ضريبة بعد تجربة 31 يومًا. أما Home Assistant وAssist المحلي فمجانيان.',
},
{
q: 'أي خيار لتحويل الكلام إلى نص يتعرف على الصوت أفضل؟',
a: 'لا تنشر الوثائق ترتيبًا للدقة. فهي تقدم Speech-to-Phrase للتحكم السريع بمجموعة أوامر ثابتة، وWhisper للكلام الحر على عتاد قوي، وLink للمعالجة دون عتاد إضافي. وتتوقف الجودة على لغتك.',
},
{
q: 'ما الجيل الجديد من الصوت؟',
a: 'معاينة في Home Assistant Labs منذ 2026.12 تتحقق من كلمة التنبيه بنموذج أكبر على جهازك، وتتيح قول كلمة التنبيه والأمر دفعة واحدة.',
},
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'يمثل Assist طريقة يجري تطويرها بنشاط لإضافة التحكم الصوتي إلى نظام Home Assistant، مع مسار دون اتصال تصفه الوثائق ومسارات سحابية وLLM اختيارية. في المقابل يحتاج إلى تثبيت Home Assistant، ويتطلب المسار المحلي الكامل Home Assistant OS، وWhisper أبطأ على اللوحات الصغيرة بحسب الوثائق، ويتوقف التحكم عبر LLM على نموذج يحسن استخدام الأدوات. وهو يناسب مستخدمي Home Assistant الذين يريدون بقاء الصوت داخل المنزل ولا يمانعون ضبطه، أما من يريد مساعدًا صوتيًا مستقلًا فلينظر في البدائل أعلاه.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[التحكم الصوتي في Assist](https://www.home-assistant.io/voice_control/) — نظرة عامة والأجهزة واللغات المدعومة.',
          '[دليل المساعد الصوتي المحلي](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase وWhisper وPiper والأزمنة.',
          '[إعداد الصوت مع Home Assistant Link](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — ما الذي يُرسل إلى السحابة.',
          '[تكامل Ollama](https://www.home-assistant.io/integrations/ollama/) — المتطلبات ودعم الأدوات والقيود.',
          '[تكامل OpenAI Conversation](https://www.home-assistant.io/integrations/openai_conversation/) — خدمة سحابية وواجهة API مدفوعة.',
          '[تكامل Wyoming Protocol](https://www.home-assistant.io/integrations/wyoming/) — خدمات الصوت المدعومة والإعداد.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — السعر وكلمات التنبيه والمعالجة المحلية.',
          '[التثبيت](https://www.home-assistant.io/installation/) — Home Assistant OS والحاوية.',
          '[أسعار Nabu Casa](https://www.nabucasa.com/pricing/) — سعر Home Assistant Link ومزاياه وتجربته.',
          '[سياسة خصوصية Home Assistant](https://www.home-assistant.io/privacy/) — التحليلات ونطاق السحابة.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — تاريخ الإصدار والرخصة.',
'[ملاحظات إصدار Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — التسمية Link والصوت الجديد والمؤقتات.',
'[تكامل Voice support](https://www.home-assistant.io/integrations/voice_support/) — معاينة الجيل الجديد من الصوت.',
'[تكامل LLM](https://www.home-assistant.io/integrations/llm/) — مجموعات أدوات الوكلاء.',
'[تحديث أمني حرج 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — الإصدارات المتأثرة والوصول عن بُعد.',
'[خصوصية Nabu Casa](https://www.nabucasa.com/privacy/) — التعامل مع بيانات الصوت.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Piper TTS](/ar/power-local-llm/piper-tts-review) — محرك إخراج الصوت الذي يقدمه Assist للأصوات المحلية.',
          '[مراجعة Whisper.cpp](/ar/power-local-llm/whisper-cpp-review) — طريقة أخرى لتشغيل التعرف على الكلام Whisper محليًا.',
          '[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم LLM المحلي الذي يتصل به تكامل Ollama.',
          '[مقارنة أدوات الصوت والأوديو](/ar/power-local-llm/local-llm-voice-audio-compared) — المقارنة الفئوية التي تنتمي إليها هذه المراجعة.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
'[مراجعة Home Generative Agent](/ar/power-local-llm/home-generative-agent-review) — وكيل ذكاء اصطناعي يضاف إلى Home Assistant.',
'[مراجعة OpenVoiceOS](/ar/power-local-llm/openvoiceos-review) — منصة صوتية مستقلة مفتوحة المصدر.',
'[خليفة Home Assistant Green في 2027: هل تنتظر أم تشتري الآن؟](/ar/smart-home/home-assistant-green-successor) — هل تنتظر خليفة Green قبل شراء أجهزة المحور.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-zh.webp',
    title: 'Home Assistant Assist 评测：本地语音控制与 LLM 智能体',
    seoTitle: 'Home Assistant Assist 评测：本地语音',
    intro:
      'Assist 是开源智能家居软件 [Home Assistant](https://www.home-assistant.io/voice_control/) 内置的语音助手。它可以完全运行在你自己的硬件上：用 Whisper 或 Speech-to-Phrase 做语音识别，用 Piper 做语音输出，并通过 Wyoming 协议连接；它还能把请求交给 LLM，例如由 Ollama 提供的模型。本文只评测这条语音与 LLM 流水线，不涉及 Home Assistant 的其他部分，内容依据项目文档，而非亲自动手测试。',
    metaDescription: 'Home Assistant Assist 评测：内置语音助手可借助 Whisper 与 Piper 在本地运行，也能接入 Ollama LLM 智能体。内容基于官方文档，未经实测。',
    twitterDescription: 'Home Assistant Assist 评测：用 Whisper、Piper 和 Wyoming 实现本地语音控制，并可接入 Ollama LLM 智能体。文档已确认与未说明的内容。',
    audience: '希望语音控制数据留在家中的 Home Assistant 用户和智能家居玩家，他们需要知道文档确认了什么、哪些功能仍是实验性的，以及云端选项的费用。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Home Assistant Assist 评测',
    targetKeywords: [
      'home assistant assist 评测',
      'home assistant 本地语音助手',
      'assist whisper piper wyoming',
      'home assistant ollama 对话智能体',
      '智能家居离线语音控制',
      'home assistant voice preview edition',
      'home assistant llm 语音助手',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Assist 是 Home Assistant 内置的语音助手（2026.12.2 版，2026 年 12 月 10 日发布），可以完全运行在你自己的硬件上。** 完整的本地流水线需要 Home Assistant OS，AI 智能体是可选项。本评测基于文档，而非实测。',
    quickAnswerTop: {
      zh: {
        question: 'Assist 可以完全离线运行吗？',
        answer:
          '文档的说法是可以：语音识别、语音合成和唤醒词检测都能在你自己的硬件上运行，本地指南写道：“Your spoken commands never leave your home.”。Home Assistant Link（原 Home Assistant Cloud）和云端 LLM 是可选方案。',
        bullets: [
          '内置语句无需任何 LLM 即可控制设备和区域。',
          'Speech-to-Phrase 是速度快但范围有限的本地识别，Whisper 则是开放式识别。',
          'Wyoming 协议把识别、语音和唤醒词引擎连接起来，也包括位于另一台机器上的引擎。',
          'Ollama 和 OpenAI 可在此基础上充当对话智能体。',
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
        label: 'Assist 是什么？',
        anchor: 'what-is-assist',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '上手步骤',
        anchor: 'getting-started',
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link（Cloud）',
anchor: 'home-assistant-link',
},
      {
        label: '适合哪些人',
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
            text: 'Assist 是 Home Assistant 内置的开源语音助手，可把口述或键入的指令变成智能家居操作，既可本地运行，也可借助云端和 LLM。',
          },
          {
            type: 'plain-terms',
            text: '你对带麦克风的设备说话，语音引擎把话转成文字，Home Assistant 将文字匹配到设备操作或交给 LLM，再由语音把回答读出来。',
          },
        ],
        items: [
          '维护情况：2026.12.2 于 2026 年 12 月 10 日发布，代码仓库在 2026 年 12 月 18 日仍有推送，因此无需停更警告。',
          '许可证：Apache-2.0 开源，可免费运行；只有 Home Assistant Link、付费的云端 LLM API 和部分语音硬件需要付费。',
          '历史：Assist 随 Home Assistant 2023.2 推出，Ollama 集成在 2024.4 加入。',
          '范围：它是更大平台中的语音层，因此你需要运行（或已在运行）Home Assistant 服务器。',
          '用 LLM 控制家居要通过 “Device control” 工具集，且只支持具备工具调用能力的模型。',
'Home Assistant Cloud 现已更名为 Home Assistant Link：据 2026.12 版本说明，服务不变，只改名称。',
'安全：请升级到 2026.12.2 或更高版本，它修复了项目于 2026 年 12 月 11 日公告的严重漏洞。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '本评测依据 Home Assistant 文档和版本说明、GitHub 发布页以及 Nabu Casa 页面。PromptQuorum 未安装也未计时测试该流水线，因此不评价识别质量、延迟和 LLM 可靠性。',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'Assist 是什么？',
        content: [
          '**Assist 是 Home Assistant 内置的语音与文字助手，把指令对应到智能家居操作。** 文档称它随 Home Assistant 2023.2 推出，可在配套应用、Home Assistant Voice Preview Edition 以及用 ESPHome 制作的设备上使用。',
          '本文只涵盖 Assist 流水线：唤醒词、语音转文字、对话智能体和文字转语音。Home Assistant 本身及其设备集成与自动化不在范围内。2023.5 引入的 Wyoming Protocol 集成让 Home Assistant 能使用本地的语音和唤醒词服务。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Assist 不是单独下载的软件：先安装 Home Assistant，再以应用形式添加语音服务。**'],
        columns: ['选项', '获取方式'],
        rows: [
          {
            '选项': 'Home Assistant OS',
            '获取方式': '[安装指南](https://www.home-assistant.io/installation/)：Green、Raspberry Pi、Odroid、x86-64、虚拟机',
          },
          {
            '选项': '容器',
            '获取方式': 'Linux 上的 Docker 等；无法使用应用，因此没有 Whisper 和 Piper 应用',
          },
          {
            '选项': '配套应用',
            '获取方式':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android)、[F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal)、[App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            '选项': '语音硬件',
            '获取方式': '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/)：建议零售价 $69（不含税）或 €59（含税）',
          },
          {
'选项': 'Home Assistant Link',
'获取方式': '[Nabu Casa](https://www.nabucasa.com/pricing/)：每月 $6.50 或每年 $65（不含税）；试用 31 天',
},
          {
            '选项': '官方网站',
            '获取方式': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            '选项': '源代码',
            '获取方式': '[home-assistant/core](https://github.com/home-assistant/core)，Apache-2.0',
          },
        ],
        note:
          '评测版本：Home Assistant Core 2026.12.2，据 GitHub 于 2026 年 12 月 10 日发布；项目最近一次代码推送为 2026 年 12 月 18 日。该版本修复了[严重漏洞](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)，请升级。价格为 2026 年 12 月 18 日页面所列；Nabu Casa 页面还提供其他币种。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: ['**文档只给出了少数参考设备的耗时，超出这些设备的配置只能靠估计。**'],
        columns: ['项目', '来源说明'],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': '完整流水线需要 Home Assistant OS；容器安装没有应用',
          },
          {
            '项目': '语音转文字',
            '来源说明': 'Speech-to-Phrase：Green 或 Pi 4 上不到 1 秒。Whisper：Pi 4 上约 8 秒，Intel NUC 上不到 1 秒',
          },
          {
            '项目': '文字转语音',
            '来源说明': 'Piper，针对 Pi 4 优化：中等质量模型每秒生成 1.6 秒语音',
          },
          {
            '项目': 'LLM 智能体',
            '来源说明': '网络中的 Ollama 服务器；只有支持工具的模型能使用 “Device control”',
          },
          {
            '项目': '开放的实体',
            '来源说明': '只公开必要实体；Ollama 上下文窗口默认 8192 token，最小 2048',
          },
          {
            '项目': '唤醒词',
            '来源说明': 'Voice Preview Edition：设备端识别 “Okay Nabu”、“Hey Jarvis”、“Hey Mycroft”；openWakeWord 经 Wyoming 运行',
          },
        ],
        note: '质量因语言而异，购买硬件前请先查看各选项的语言支持表。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '上手步骤',
        content: ['**以下步骤依据文档整理，PromptQuorum 并未实际运行。**'],
        numberedItems: [
          {
            title: '安装 Home Assistant OS',
            whyItMatters: '若想使用本地语音所需的应用，请在 Green、Raspberry Pi、x86-64 机器或虚拟机上使用 Home Assistant OS。',
          },
          {
            title: '添加语音服务',
            whyItMatters: '启动 Whisper、Piper 或 Speech-to-Phrase 应用；Wyoming 集成会发现它们，再从那里添加。',
          },
          {
            title: '创建语音助手',
            whyItMatters: '在“设置”的“语音助手”中选择语音引擎和对话代理：内置代理或 Ollama 等 LLM。开启“优先在本地处理命令”后，内置代理会先尝试处理每条命令。',
          },
          {
            title: '准备麦克风',
            whyItMatters: '使用配套应用、Voice Preview Edition 或 ESPHome 设备，并只开放你希望被控制的实体。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: ['**以下内容均来自 Home Assistant 文档，没有一项经过独立测试。**'],
        items: [
          '**内置与自定义语句。** 社区贡献的语句可处理“开灯”之类的指令；你可以在 custom_sentences 下添加自己的语句并用 intent_script 处理，也可用语句触发器（sentence trigger）启动自动化。',
          '**Wyoming 服务。** Wyoming Protocol 集成连接 Speech-to-Phrase、Whisper、Piper 和 openWakeWord，还可指向网络中另一台设备上的服务，这对 Whisper 这类吃资源的引擎很有帮助。',
          '**LLM 对话代理。** Ollama 和 OpenAI 代理能理解表达更自由的请求；启用 “Device control” 工具集后，可查询和控制你公开的实体。',
          '**语音硬件。** 除 Voice Preview Edition 外，语音页面还列出 ESPHome ESP32 卫星设备（一种 13 美元的自制方案）、面向 x64 或 ARM64 系统的实验性 Linux-Voice-Assistant，以及模拟电话方案。',
          '**调优。** Whisper 和 Piper 的微调选项记录在各自应用的文档页面中。',
'**本地命令优先。** 开启本地优先后，只有内置代理听不懂的命令才交给 AI 代理。',
'**下一代语音（预览）。** 2026.12 在 Labs 中新增：运行在你硬件上的 [Voice support](https://www.home-assistant.io/integrations/voice_support/) 应用会二次核验唤醒词、取消提示音，并判断你何时说完。可核验 “Okay Nabu”、“Hey Jarvis” 和 “Hey Mycroft”；Voice Preview Edition 需要测试版固件。Home Assistant 与该应用之间是未加密的 HTTP 通信，其中包括语音终端麦克风采集的音频，文档要求放在可信网络中。',
'**语音定时器。** 自 2026.12 起，ESPHome 语音终端的定时器会显示在 Home Assistant 中，可加时、暂停或取消。',
        ],
        note: '据语音页面，脚本可以开放给 LLM，也可以配置 AI 个性。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据文档，使用 Home Assistant Link 时只有音频会发送到云端做语音识别和合成，实际操作仍在你自己的 Home Assistant 上执行。** Ollama 代理连接的是你自建的服务器，Ollama 页面没有另外的隐私声明。OpenAI 集成是云服务，只支持 OpenAI 官方接口。仅启用 “Device control” 时，模型只能触及公开的实体；面向管理员的另一个 “Home Assistant” 工具集可触及全部内容，并且[执行前不会询问](https://www.home-assistant.io/integrations/llm/)。',
          '[Nabu Casa 隐私页面](https://www.nabucasa.com/privacy/)称其语音服务依托 Microsoft Azure，Nabu Casa 不代理这些请求，也无法访问你的音频和文本，相关隐私最终取决于 Azure 的政策。Home Assistant 隐私政策称，未经你同意不会向 Analytics 发送任何数据，Link 这类商业服务适用提供方自己的政策。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目方的声明，而非审计结果。PromptQuorum 没有检查网络流量，也没有检查语音流水线的源代码。',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Link（原 Cloud）：价格与功能',
content: [
'**Home Assistant Link 是 Nabu Casa 的可选订阅，不含税每月 $6.50 或每年 $65，可试用 31 天。** 使用 Assist 并不需要它。',
],
items: [
'**语音处理。** 为 Assist 提供语音识别和合成，性能较弱的设备就不必自己运行。',
'**其他权益。** 据[价格页面](https://www.nabucasa.com/pricing/)，包括远程访问、异地备份、Alexa 与 Google Home 语音控制，以及更好的摄像头和音乐串流。',
'**安全提示。** Nabu Casa 对 2026.12.1 及更早版本[停用了 Link 远程访问](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)；升级到 2026.12.2 后恢复。',
],
note: '名称随 [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/) 变更。2026.11 及更早版本可能仍显示 Cloud 名称。',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**现有的 Home Assistant 用户**，希望语音控制而不把音频发送到云服务。',
          '**有闲置服务器或 Raspberry Pi 的折腾党**，愿意按语言挑选并调校语音引擎。',
          '**已经在运行 Ollama 的用户**，想在自家实体上试用 LLM 智能体，并接受小模型更容易出错。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**识别质量与速度。** 上文的耗时来自文档，PromptQuorum 没有测量任何数据。',
          '**LLM 的可靠性。** 文档警告启用控制后较小的模型更容易出错，但出错频率在此未经测试。',
          '**硬件规格。** 文档没有给出运行 Whisper 或 Ollama 模型所需的最低内存或 CPU，也没有推荐具体模型。',
          '**隐私声明。** Nabu Casa 与 Microsoft Azure 关于语音数据的说明只是查阅过，未经审计。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Jarvis](/zh/power-local-llm/jarvis-mac-review)',
            '平台': 'macOS',
            '价格 / 许可证': '免费 / 开源',
            '主要区别': '据其条目，单机桌面助手，内置 Llama、Whisper 和 Kokoro',
          },
          {
            '应用': '[Voxa](/zh/power-local-llm/voxa-review)',
            '平台': 'Windows、macOS、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '本地优先的桌面语音助手，云端语音为可选项',
          },
          {
            '应用': '[Dograh](/zh/power-local-llm/dograh-review)',
            '平台': 'Web（自托管）',
            '价格 / 许可证': '自托管免费 / BSD-2-Clause',
            '主要区别': '支持电话接入和自带模型的语音智能体平台',
          },
        ],
        note: 'Assist 是家庭自动化服务器内的一条流水线，所以上面列的是目录中最接近的语音助手，而非直接替代品；请在各应用页面确认当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '使用 Assist 需要 LLM 吗？',
            a: '不需要。内置的语句匹配无需 LLM 即可处理设备命令；LLM 代理是可选的，要控制设备还需支持工具调用的模型。',
          },
          {
            q: 'Speech-to-Phrase 有哪些做不到的事？',
            a: '它是封闭式模型，只能理解 Assist 指令的一部分，所以购物清单、定时器和广播开箱即用时都无法使用。Whisper 会尽量转写所有内容，但速度更慢。',
          },
          {
            q: 'Ollama 能和语句触发器一起用吗？',
            a: '能。Home Assistant 会先检查你的语句触发器，匹配时直接应答，不经过 Ollama 代理。对于启用工具后闲聊变差的小模型，Ollama 页面建议用同一模型另建一个不带工具的代理。',
          },
          {
            q: 'Assist 支持我的语言吗？',
            a: '语言支持分别针对本地处理和 Home Assistant Link 评级，分“不支持”到“完全支持”四档；请先查看你的语言与引擎对应的表格。',
          },
          {
            q: '手机能监听唤醒词吗？',
            a: 'Android 上可以，但属于实验功能：检测在手机上完成，例如 “Hey Jarvis” 和 “Hey Nabu”，会增加耗电。iPhone 方面，文档介绍的是用 iOS“语音控制”触发 Assist 快捷指令。',
          },
          {
            q: 'OpenAI 集成是免费的吗？',
            a: '不是。文档称它是需要 API 密钥的付费服务，并建议关注费用、设置用量上限。',
          },
{
q: 'Home Assistant Cloud（Home Assistant Link）多少钱？',
a: 'Nabu Casa 标价为不含税每月 $6.50 或每年 $65，先试用 31 天。Home Assistant 本身和本地 Assist 免费。',
},
{
q: '哪种语音识别方案识别效果最好？',
a: '文档没有公布准确率排名。固定命令、追求速度可用 Speech-to-Phrase；硬件强、需要自由表达用 Whisper；不想添硬件可用 Link。效果因语言而异。',
},
{
q: '什么是下一代语音？',
a: '自 2026.12 起在 Home Assistant Labs 提供的预览功能：用你硬件上的更大模型复核唤醒词，并支持把唤醒词和命令一口气说完。',
},
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Assist 是为 Home Assistant 系统增加语音控制的一条持续活跃开发的路径，文档给出了离线方案，云端和 LLM 路线为可选。代价是：需要先部署 Home Assistant，完整本地流水线要求 Home Assistant OS，据文档 Whisper 在小型开发板上较慢，LLM 控制效果取决于模型能否用好工具。适合希望语音数据留在家中、愿意动手调校的现有 Home Assistant 用户；想要独立语音助手的人应看看上面的替代品。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Assist 语音控制](https://www.home-assistant.io/voice_control/) — 概览、支持的设备和语言.',
          '[本地语音助手指南](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase、Whisper、Piper 与耗时.',
          '[使用 Home Assistant Link 设置语音](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — 哪些内容发送到云端。',
          '[Ollama 集成](https://www.home-assistant.io/integrations/ollama/) — 要求、工具支持与限制.',
          '[OpenAI Conversation 集成](https://www.home-assistant.io/integrations/openai_conversation/) — 云服务与付费 API.',
          '[Wyoming Protocol 集成](https://www.home-assistant.io/integrations/wyoming/) — 支持的语音服务与设置.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — 价格、唤醒词与本地处理.',
          '[安装](https://www.home-assistant.io/installation/) — Home Assistant OS 与容器.',
          '[Nabu Casa 价格](https://www.nabucasa.com/pricing/) — Home Assistant Link 的价格、权益与试用。',
          '[Home Assistant 隐私政策](https://www.home-assistant.io/privacy/) — 分析数据与云服务适用范围.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — 发布日期与许可证。',
'[Home Assistant 2026.12 版本说明](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — 更名为 Link、下一代语音、语音定时器。',
'[Voice support 集成](https://www.home-assistant.io/integrations/voice_support/) — 下一代语音预览。',
'[LLM 集成](https://www.home-assistant.io/integrations/llm/) — 对话代理的工具集。',
'[2026.12.2 重要安全更新](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — 受影响版本与远程访问。',
'[Nabu Casa 隐私说明](https://www.nabucasa.com/privacy/) — 语音数据处理。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Piper TTS 评测](/zh/power-local-llm/piper-tts-review) — Assist 为本地声音提供的语音输出引擎。',
          '[Whisper.cpp 评测](/zh/power-local-llm/whisper-cpp-review) — 在本地运行 Whisper 语音识别的另一种方式。',
          '[Ollama 评测](/zh/power-local-llm/ollama-review) — Ollama 集成所连接的本地 LLM 服务器。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 本文所属的类别对比。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
'[Home Generative Agent 评测](/zh/power-local-llm/home-generative-agent-review) — 可为 Home Assistant 添加的 AI 代理。',
'[OpenVoiceOS 评测](/zh/power-local-llm/openvoiceos-review) — 独立运行的开源语音平台。',
'[Home Assistant Green 新一代 2027：该等还是现在买？](/zh/smart-home/home-assistant-green-successor) — 购买中枢硬件前，是否应等待 Green 新一代',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-18',
    next_refresh_due: '2027-06-18',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/home-assistant-assist-review-hero-ko.webp',
    title: 'Home Assistant Assist 리뷰: 로컬 음성 제어와 LLM 에이전트',
    seoTitle: 'Home Assistant Assist 리뷰: 로컬 음성과 LLM',
    intro:
      'Assist는 오픈소스 스마트홈 소프트웨어 [Home Assistant](https://www.home-assistant.io/voice_control/)에 내장된 음성 비서입니다. 음성 인식에는 Whisper 또는 Speech-to-Phrase, 음성 출력에는 Piper를 쓰고 Wyoming 프로토콜로 연결하면 모든 것을 내 하드웨어에서 돌릴 수 있으며, 요청을 Ollama 등이 제공하는 LLM에 넘길 수도 있습니다. 이 리뷰는 Home Assistant 전체가 아니라 이 음성·LLM 파이프라인만 다루며, 직접 테스트가 아니라 프로젝트 문서를 근거로 합니다.',
    metaDescription: 'Home Assistant Assist 리뷰: Whisper와 Piper로 로컬에서 동작하고 Ollama LLM 에이전트도 쓸 수 있는 내장 음성 비서를 문서 기준으로 정리했습니다.',
    twitterDescription: 'Home Assistant Assist 리뷰: Whisper, Piper, Wyoming 기반 로컬 음성 제어와 Ollama LLM 에이전트. 문서가 확인한 내용과 남겨 둔 부분을 정리했습니다.',
    audience: '음성 제어를 집 안에서만 처리하고 싶은 Home Assistant 사용자와 스마트홈 제작자로, 문서가 확인한 내용과 실험적인 부분, 클라우드 옵션의 비용을 알아야 하는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Home Assistant Assist 리뷰',
    targetKeywords: [
      'home assistant assist 리뷰',
      'home assistant 로컬 음성 비서',
      'assist whisper piper wyoming',
      'home assistant ollama 대화 에이전트',
      '오프라인 음성 제어 스마트홈',
      'home assistant voice preview edition',
      'home assistant llm 음성 비서',
    ],
    current_models_mentioned: ['Whisper', 'Piper', 'Ollama'],
    current_hardware_mentioned: [
      'Raspberry Pi 4',
      'Intel NUC',
      'Home Assistant Green',
      'Voice Preview Edition',
    ],
    leadAnswerBlock:
      '**Home Assistant에 내장된 음성 비서 Assist(버전 2026.12.2, 2026년 12월 10일 출시)는 모든 것을 내 하드웨어에서 실행할 수 있습니다.** 완전한 로컬 파이프라인에는 Home Assistant OS가 필요하고 AI 에이전트는 선택 사항입니다. 이 리뷰는 테스트가 아닌 문서를 근거로 합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Assist는 완전히 오프라인으로 동작하나요?',
        answer:
          '문서에 따르면 가능합니다. 음성 인식, 음성 출력, 호출어 감지를 모두 내 하드웨어에서 실행할 수 있으며 로컬 가이드는 "Your spoken commands never leave your home."이라고 설명합니다. Home Assistant Link(이전 Home Assistant Cloud)와 클라우드 LLM은 선택 가능한 대안입니다.',
        bullets: [
          '내장 문장만으로 LLM 없이 기기와 구역을 제어합니다.',
          'Speech-to-Phrase는 빠르지만 범위가 제한된 로컬 인식이고, Whisper는 개방형 인식입니다.',
          'Wyoming 프로토콜이 인식·음성·웨이크 워드 엔진을 다른 컴퓨터에 있는 것까지 포함해 연결합니다.',
          '그 위에서 Ollama와 OpenAI를 대화 에이전트로 쓸 수 있습니다.',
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
        label: 'Assist란?',
        anchor: 'what-is-assist',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '한국어 지원 현황',
        anchor: 'language-support',
      },
      {
        label: '시작하는 방법',
        anchor: 'getting-started',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
{
label: 'Home Assistant Link(Cloud)',
anchor: 'home-assistant-link',
},
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 제품과 대안',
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
            text: 'Assist는 Home Assistant에 내장된 오픈소스 음성 비서로, 말하거나 입력한 명령을 로컬 또는 클라우드·LLM의 도움으로 스마트홈 동작으로 바꿉니다.',
          },
          {
            type: 'plain-terms',
            text: '마이크가 달린 기기에 말하면 음성 엔진이 말을 텍스트로 바꾸고, Home Assistant가 그것을 기기 동작에 연결하거나 LLM에 묻고, 음성이 답을 읽어 줍니다.',
          },
        ],
        items: [
          '유지 관리: 2026.12.2가 2026년 12월 10일에 출시되었고 저장소에는 2026년 12월 18일에도 푸시가 있었으므로 방치 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: Apache-2.0 오픈소스로 무료로 실행할 수 있으며, 비용이 드는 것은 Home Assistant Link, 유료 클라우드 LLM API, 일부 음성 하드웨어뿐입니다.',
          '이력: Assist는 Home Assistant 2023.2에서 도입되었고, Ollama 연동은 2024.4에서 이어졌습니다.',
          '범위: 더 큰 플랫폼 안의 음성 계층이므로 Home Assistant 서버를 운영하고 있거나 운영해야 합니다.',
          'LLM을 통한 가정 제어는 "Device control" 도구 세트를 사용하며 도구를 지원하는 모델에서만 작동합니다.',
'Home Assistant Cloud는 이제 Home Assistant Link입니다. 2026.12 릴리스 노트에 따르면 같은 서비스의 새 이름입니다.',
'보안: 2026년 12월 11일 공지된 치명적 취약점을 수정한 2026.12.2 이상으로 업데이트하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              '이 리뷰는 Home Assistant 문서와 릴리스 노트, GitHub 릴리스 페이지, Nabu Casa 페이지를 2026년 12월 18일에 확인하여 작성했습니다. PromptQuorum은 파이프라인을 설치하거나 시간을 측정하지 않았으므로 인식 품질, 지연 시간, LLM 신뢰성은 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-assist',
        title: 'Assist란?',
        content: [
          '**Assist는 Home Assistant에 내장된 음성·텍스트 비서로, 명령을 스마트홈 동작에 연결합니다.** 문서에 따르면 Home Assistant 2023.2에서 도입되었으며 컴패니언 앱, Home Assistant Voice Preview Edition, ESPHome으로 만든 기기에서 동작합니다.',
          '이 리뷰는 웨이크 워드, 음성 인식, 대화 에이전트, 음성 합성으로 이루어진 Assist 파이프라인만 다룹니다. 기기 연동과 자동화를 포함한 Home Assistant 자체는 범위 밖입니다. 2023.5에서 도입된 Wyoming Protocol 연동 덕분에 Home Assistant는 로컬 음성 및 웨이크 워드 서비스를 사용할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Assist는 별도로 내려받는 프로그램이 아닙니다. Home Assistant를 설치한 뒤 음성 서비스를 앱으로 추가해 사용합니다.**',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          {
            '옵션': 'Home Assistant OS',
            '입수 방법': '[설치 가이드](https://www.home-assistant.io/installation/): Green, Raspberry Pi, Odroid, x86-64, 가상 머신',
          },
          {
            '옵션': '컨테이너',
            '입수 방법': 'Linux의 Docker 등. 앱을 쓸 수 없어 Whisper·Piper 앱이 없음',
          },
          {
            '옵션': '컴패니언 앱',
            '입수 방법':
              '[Google Play](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android), [F-Droid](https://f-droid.org/packages/io.homeassistant.companion.android.minimal), [App Store](https://apps.apple.com/app/home-assistant/id1099568401)',
          },
          {
            '옵션': '음성 하드웨어',
            '입수 방법': '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/): 권장 소비자가 세금 별도 69달러 또는 세금 포함 59유로',
          },
          {
'옵션': 'Home Assistant Link',
'입수 방법': '[Nabu Casa](https://www.nabucasa.com/pricing/): 월 $6.50 또는 연 $65(세금 별도), 31일 체험',
},
          {
            '옵션': '웹사이트',
            '입수 방법': '[home-assistant.io/voice_control](https://www.home-assistant.io/voice_control/)',
          },
          {
            '옵션': '개인정보 처리방침',
            '입수 방법': '[home-assistant.io/privacy](https://www.home-assistant.io/privacy/)',
          },
          {
            '옵션': '소스 코드',
            '입수 방법': '[home-assistant/core](https://github.com/home-assistant/core), Apache-2.0',
          },
        ],
        note:
          '검토 버전: Home Assistant Core 2026.12.2, GitHub 기준 2026년 12월 10일 출시, 마지막 코드 푸시는 2026년 12월 18일입니다. [치명적 취약점](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)을 수정하므로 업데이트하십시오. 가격은 2026년 12월 18일 게시 기준이며 Nabu Casa 페이지에서는 다른 통화도 선택할 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: ['**문서가 소요 시간을 제시하는 것은 소수의 기준 기기뿐이므로 그 밖의 사양은 추정에 의존해야 합니다.**'],
        columns: ['항목', '출처의 설명'],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': '전체 파이프라인은 Home Assistant OS 필요, 컨테이너 설치에는 앱이 없음',
          },
          {
            '항목': '음성 인식',
            '출처의 설명': 'Speech-to-Phrase: Green 또는 Pi 4에서 1초 미만. Whisper: Pi 4에서 약 8초, Intel NUC에서 1초 미만',
          },
          {
            '항목': '음성 합성',
            '출처의 설명': 'Piper(Pi 4에 최적화): 중간 품질 모델로 초당 1.6초 분량의 음성 생성',
          },
          {
            '항목': 'LLM 에이전트',
            '출처의 설명': '네트워크의 Ollama 서버. 도구 지원 모델만 "Device control" 사용 가능',
          },
          {
            '항목': '노출 엔티티',
            '출처의 설명': '필요한 것만 노출. Ollama 컨텍스트 창 기본 8192토큰, 최소 2048',
          },
          {
            '항목': '웨이크 워드',
            '출처의 설명': 'Voice Preview Edition: 기기에서 "Okay Nabu", "Hey Jarvis", "Hey Mycroft" 감지. openWakeWord는 Wyoming으로 연동',
          },
        ],
        note: '품질은 언어마다 다르므로 하드웨어를 구입하기 전에 각 옵션의 언어 지원표를 확인하세요.',
      },
      languageSupport: {
        id: 'language-support',
        title: '한국어 지원 현황: 음성 인식, 내장 문장, 음성 출력',
        content: [
          '**한국어는 로컬 음성 인식과 음성 출력 모델이 있지만, Speech-to-Phrase는 지원하지 않고 내장 명령 범위도 독일어보다 좁습니다.** 아래는 2026년 12월 18일에 확인한 내용이며 직접 테스트한 것은 아닙니다.',
        ],
        items: [
          '**음성 인식.** [Whisper 앱 문서](https://github.com/home-assistant/apps/blob/master/whisper/DOCS.md)에 따르면 언어를 ko로 지정하고 모델과 라이브러리를 auto로 두면 Whisper 대신 SenseVoice 모델이 선택됩니다. 언어를 auto로 두면 훨씬 느려지므로 ko를 직접 지정하라고 안내합니다.',
          '**Speech-to-Phrase.** [앱 문서의 언어 목록](https://github.com/home-assistant/apps/blob/master/speech_to_phrase/DOCS.md)에 한국어가 없습니다. 한국어로 로컬 인식을 하려면 Whisper 앱을 선택해야 합니다.',
          '**내장 문장.** Home Assistant 2026.12.2가 사용하는 [문장 패키지 2026.12.1](https://pypi.org/project/home-assistant-intents/2026.12.1/)에서 한국어는 21종의 동작을 다룹니다(켜기·끄기, 조명, 온도, 날씨, 타이머, 장보기 목록 등). 독일어는 42종이며, 방송, 음량 조절, 타이머 시간 늘리기는 한국어 목록에 없습니다.',
          '**음성 출력.** Piper에는 한국어 음성 ko_KR-kss-medium이 있습니다. [모델 카드](https://huggingface.co/rhasspy/piper-voices/blob/main/ko/ko_KR/kss/medium/MODEL_CARD)에 적힌 학습 데이터셋 라이선스는 CC BY-NC-SA 4.0(비영리)이므로 상업적 용도라면 먼저 확인하십시오.',
          '**공식 평가.** [Voice Preview Edition 페이지](https://www.home-assistant.io/voice-pe/)의 언어 확인 도구는 한국어의 로컬 처리를 "지원하지 않음", Home Assistant Link 처리를 "지원"으로 표시합니다. 위의 SenseVoice 안내와 별개의 평가이므로 하드웨어를 사기 전에 채팅과 음성으로 직접 확인하십시오.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: ['**아래 단계는 문서를 따른 것이며, PromptQuorum이 직접 실행한 것은 아닙니다.**'],
        numberedItems: [
          {
            title: 'Home Assistant OS 설치',
            whyItMatters: '로컬 음성용 앱을 쓰려면 Green, Raspberry Pi, x86-64 PC 또는 가상 머신에 Home Assistant OS를 사용하세요.',
          },
          {
            title: '음성 서비스 추가',
            whyItMatters: 'Whisper, Piper 또는 Speech-to-Phrase 앱을 시작하면 Wyoming 연동이 이를 찾아내며, 거기서 추가합니다.',
          },
          {
            title: '음성 비서 만들기',
            whyItMatters: '설정의 음성 비서에서 음성 엔진과 대화 에이전트(내장 에이전트 또는 Ollama 같은 LLM)를 선택합니다. "명령을 로컬에서 우선 처리"를 켜면 내장 에이전트가 각 명령을 먼저 시도합니다.',
          },
          {
            title: '마이크 추가',
            whyItMatters: '컴패니언 앱, Voice Preview Edition 또는 ESPHome 기기를 쓰고, 제어하려는 엔티티만 노출하세요.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 Home Assistant 문서에서 나온 것이며, 독립적으로 테스트한 것은 없습니다.**',
        ],
        items: [
          '**내장 및 사용자 지정 문장.** 커뮤니티가 기여한 문장이 조명 켜기 같은 명령을 처리하며, custom_sentences에 직접 문장을 추가해 intent_script로 처리하거나 문장 트리거(sentence trigger)로 자동화를 시작할 수 있습니다.',
          '**Wyoming 서비스.** Wyoming Protocol 연동은 Speech-to-Phrase, Whisper, Piper, openWakeWord를 연결하고 네트워크의 다른 기기에 있는 서비스를 가리킬 수도 있어 Whisper처럼 무거운 엔진에 도움이 됩니다.',
          '**LLM 대화 에이전트.** Ollama와 OpenAI 에이전트는 더 자유로운 표현을 이해하며, "Device control" 도구 세트를 켜면 노출한 엔터티를 조회하고 제어할 수 있습니다.',
          '**음성 하드웨어.** 음성 페이지에는 Voice Preview Edition 외에 ESPHome ESP32 위성 기기(13달러짜리 자작 구성), x64 또는 ARM64 시스템용 실험적 Linux-Voice-Assistant, 아날로그 전화 구성이 소개되어 있습니다.',
          '**튜닝.** Whisper와 Piper의 미세 조정 옵션은 각 앱의 문서 페이지에 있습니다.',
'**로컬 명령 우선.** 로컬 우선 처리를 켜면 내장 에이전트가 이해하지 못하는 명령만 AI 에이전트로 전달됩니다.',
'**차세대 음성(미리보기).** 2026.12에 Labs에 추가되었습니다. 내 하드웨어의 [Voice support](https://www.home-assistant.io/integrations/voice_support/) 앱이 호출어를 다시 확인하고, 알림음을 없애며, 말이 끝난 시점을 감지합니다. "Okay Nabu", "Hey Jarvis", "Hey Mycroft"를 확인하며 Voice Preview Edition에는 베타 펌웨어가 필요합니다. Home Assistant와 앱은 위성 기기 마이크의 음성까지 암호화되지 않은 HTTP로 주고받으므로 문서는 신뢰할 수 있는 네트워크에 두라고 안내합니다.',
'**음성 타이머.** 2026.12부터 ESPHome 음성 위성의 타이머가 Home Assistant에 표시되어 시간 추가, 일시 정지, 취소가 가능합니다.',
        ],
        note: '음성 페이지에 따르면 스크립트를 LLM에 노출하고 AI 성격을 설정할 수 있습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**문서에 따르면 Home Assistant Link를 쓰면 음성 인식과 음성 합성을 위해 오디오만 클라우드로 전송되고 실제 동작은 내 Home Assistant에서 실행됩니다.** Ollama 에이전트는 직접 운영하는 서버와 통신하며 Ollama 페이지에는 별도의 개인정보 설명이 없습니다. OpenAI 통합은 공식 OpenAI 엔드포인트에서만 작동하는 클라우드 서비스입니다. "Device control"만 켜면 모델은 노출한 엔터티에만 접근하지만, 관리자용 별도 도구 세트 "Home Assistant"는 전체에 접근하며 [묻지 않고 실행합니다](https://www.home-assistant.io/integrations/llm/).',
          '[Nabu Casa 개인정보 페이지](https://www.nabucasa.com/privacy/)는 음성 서비스가 Microsoft Azure를 사용하고, Nabu Casa는 요청을 중계하지 않으며 오디오와 텍스트에 접근할 수 없고, 해당 서비스의 개인정보 보호는 결국 Azure 정책에 달려 있다고 설명합니다. Home Assistant 개인정보 처리방침은 동의하지 않으면 Analytics로 아무것도 보내지 않으며 Link 같은 상용 서비스는 제공자의 정책을 따른다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 측의 선언이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽도 음성 파이프라인의 소스 코드도 검사하지 않았습니다.',
          },
        ],
      },
homeAssistantLink: {
id: 'home-assistant-link',
title: 'Home Assistant Link(구 Cloud): 가격과 추가 기능',
content: [
'**Home Assistant Link는 Nabu Casa의 선택형 구독으로, 세금 별도 월 $6.50 또는 연 $65이며 31일 체험이 있습니다.** Assist에 필수는 아닙니다.',
],
items: [
'**음성 처리.** Assist의 음성 인식과 합성을 맡아 성능이 낮은 기기에서 실행하지 않아도 됩니다.',
'**기타 혜택.** [가격 페이지](https://www.nabucasa.com/pricing/)에 따르면 원격 접속, 외부 백업, Alexa와 Google Home 음성 제어, 향상된 카메라 및 음악 스트리밍이 포함됩니다.',
'**보안 참고.** Nabu Casa는 2026.12.1 이하 버전의 [Link 원격 접속을 차단했습니다](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/). 2026.12.2에서는 다시 작동합니다.',
],
note: '이름은 [Home Assistant 2026.12](https://www.home-assistant.io/blog/2026/12/02/release-202612/)에서 바뀌었습니다. 2026.11 이하 버전에는 Cloud 이름이 표시될 수 있습니다.',
},
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**기존 Home Assistant 사용자**로, 오디오를 클라우드 서비스로 보내지 않고 음성으로 제어하고 싶은 분.',
          '**남는 서버나 Raspberry Pi가 있는 제작자**로, 언어별로 음성 엔진을 고르고 조정할 의향이 있는 분.',
          '**이미 Ollama를 운영 중인 분**으로, 작은 모델일수록 실수가 많다는 점을 감수하고 집 안 엔티티에 LLM 에이전트를 시험해 보려는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**인식 품질과 속도.** 위의 소요 시간은 문서의 수치이며 PromptQuorum은 아무것도 측정하지 않았습니다.',
          '**LLM 신뢰도.** 제어를 켜면 작은 모델이 더 많이 실수한다고 문서가 경고하지만, 그 빈도는 여기서 테스트하지 않았습니다.',
          '**하드웨어 사양.** Whisper나 Ollama 모델에 필요한 최소 RAM이나 CPU가 제시되지 않았고 권장 모델도 없습니다.',
          '**개인정보 관련 설명.** 음성 데이터에 관한 Nabu Casa와 Microsoft Azure의 설명은 읽었을 뿐 감사하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이점'],
        rows: [
          {
            '앱': '[Jarvis](/ko/power-local-llm/jarvis-mac-review)',
            '플랫폼': 'macOS',
            '가격 / 라이선스': '무료 / 오픈소스',
            '핵심 차이점': '항목 정보에 따르면 Llama, Whisper, Kokoro를 포함한 단일 컴퓨터용 데스크톱 비서',
          },
          {
            '앱': '[Voxa](/ko/power-local-llm/voxa-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이점': '로컬 우선 데스크톱 음성 비서이며 클라우드 음성은 선택 사항',
          },
          {
            '앱': '[Dograh](/ko/power-local-llm/dograh-review)',
            '플랫폼': '웹(자체 호스팅)',
            '가격 / 라이선스': '자체 호스팅 무료 / BSD-2-Clause',
            '핵심 차이점': '전화 연동과 자체 모델 사용을 지원하는 음성 에이전트 플랫폼',
          },
        ],
        note: 'Assist는 홈 오토메이션 서버 안의 파이프라인이므로, 이들은 디렉터리에서 가장 가까운 음성 비서일 뿐 직접적인 대체품이 아닙니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Assist를 쓰려면 LLM이 필요한가요?',
            a: '아닙니다. 내장 문장 인식이 LLM 없이 기기 명령을 처리합니다. LLM 에이전트는 선택 사항이며 기기를 제어하려면 도구를 지원하는 모델이 필요합니다.',
          },
          {
            q: 'Speech-to-Phrase가 못 하는 것은 무엇인가요?',
            a: '폐쇄형 모델이라 Assist 명령의 일부만 이해하므로, 쇼핑 목록, 타이머, 방송은 기본 상태에서 쓸 수 없습니다. Whisper는 무엇이든 받아쓰려고 하지만 더 느립니다.',
          },
          {
            q: 'Ollama는 문장 트리거와 함께 쓸 수 있나요?',
            a:
              '네. Home Assistant는 문장 트리거를 먼저 확인하며, 일치하면 Ollama 에이전트를 거치지 않고 응답합니다. 도구를 켜면 대화가 서툰 소형 모델에는 같은 모델로 도구 없는 두 번째 에이전트를 만들 것을 Ollama 페이지가 권합니다.',
          },
          {
            q: 'Assist가 내 언어에서 동작하나요?',
            a: '언어 지원은 로컬 처리와 Home Assistant Link를 각각 따로 "지원 안 함"부터 "완전 지원"까지 4단계로 평가합니다. 먼저 내 언어와 엔진에 해당하는 표를 확인하세요.',
          },
          {
            q: '스마트폰이 웨이크 워드를 들을 수 있나요?',
            a: 'Android에서는 실험 기능으로 가능합니다. 감지는 휴대전화에서 이루어지며 "Hey Jarvis", "Hey Nabu"가 예시이고 배터리를 소모합니다. iPhone은 문서에서 iOS 음성 명령(Voice Control)으로 Assist 단축어를 실행하는 방법을 설명합니다.',
          },
          {
            q: 'OpenAI 연동은 무료인가요?',
            a: '아니요. 문서는 API 키가 필요한 유료 서비스라고 설명하며 비용을 모니터링하고 사용량 한도를 설정하라고 권합니다.',
          },
{
q: 'Home Assistant Cloud(Home Assistant Link) 가격은 얼마입니까?',
a: 'Nabu Casa는 31일 체험 후 세금 별도 월 $6.50 또는 연 $65로 안내합니다. Home Assistant와 로컬 Assist는 무료입니다.',
},
{
q: '어떤 음성 인식 방식이 가장 잘 알아듣습니까?',
a: '문서는 정확도 순위를 공개하지 않습니다. 한국어는 Speech-to-Phrase가 지원하지 않으므로 로컬에서는 Whisper 앱을 사용합니다(언어를 ko, 설정을 auto로 두면 SenseVoice 모델이 선택됩니다). 추가 하드웨어 없이는 Link를 선택할 수 있습니다. 품질은 언어에 따라 다릅니다.',
},
{
q: '차세대 음성이란 무엇입니까?',
a: '2026.12부터 Home Assistant Labs에서 제공하는 미리보기로, 내 하드웨어의 더 큰 모델로 호출어를 다시 확인하며 호출어와 명령을 한 번에 말할 수 있습니다.',
},
          {
            q: '한국어 음성 명령을 로컬에서 쓸 수 있습니까?',
            a: 'Whisper 앱은 ko에 SenseVoice 모델을 선택하고 Piper에는 한국어 음성이 있습니다. 다만 Speech-to-Phrase는 한국어를 지원하지 않으며, Voice Preview Edition 페이지는 한국어 로컬 처리를 지원하지 않음으로 평가합니다(2026년 12월 18일 확인).',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Assist는 Home Assistant 시스템에 음성 제어를 더하는, 활발히 개발 중인 방법입니다. 문서에는 오프라인 구성이 설명되어 있고 클라우드와 LLM 경로는 선택 사항입니다. 반면 Home Assistant 설치가 필요하고 완전한 로컬 파이프라인에는 Home Assistant OS가 있어야 하며, 문서에 따르면 소형 보드에서는 Whisper가 느리고 LLM 제어는 도구를 잘 다루는 모델에 달려 있습니다. 음성을 집 안에 두고 싶고 조정을 감수할 기존 Home Assistant 사용자에게 적합합니다. 독립형 음성 비서를 원한다면 위의 대안을 살펴보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Assist 음성 제어](https://www.home-assistant.io/voice_control/) — 개요, 지원 기기 및 언어.',
          '[로컬 음성 비서 가이드](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) — Speech-to-Phrase, Whisper, Piper 및 소요 시간.',
          '[Home Assistant Link 음성 설정](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/) — 클라우드로 전송되는 내용.',
          '[Ollama 연동](https://www.home-assistant.io/integrations/ollama/) — 요구 사항, 도구 지원, 제약.',
          '[OpenAI Conversation 연동](https://www.home-assistant.io/integrations/openai_conversation/) — 클라우드 서비스와 유료 API.',
          '[Wyoming Protocol 연동](https://www.home-assistant.io/integrations/wyoming/) — 지원 음성 서비스와 설정.',
          '[Voice Preview Edition](https://www.home-assistant.io/voice-pe/) — 가격, 웨이크 워드, 로컬 처리.',
          '[설치](https://www.home-assistant.io/installation/) — Home Assistant OS와 컨테이너.',
          '[Nabu Casa 가격](https://www.nabucasa.com/pricing/) — Home Assistant Link 가격, 혜택, 체험.',
          '[Home Assistant 개인정보 처리방침](https://www.home-assistant.io/privacy/) — 분석 데이터와 클라우드 적용 범위.',
          '[Home Assistant Core 2026.12.2](https://github.com/home-assistant/core/releases/tag/2026.12.2) — 출시일과 라이선스.',
'[Home Assistant 2026.12 릴리스 노트](https://www.home-assistant.io/blog/2026/12/02/release-202612/) — Link 개명, 차세대 음성, 음성 타이머.',
'[Voice support 통합](https://www.home-assistant.io/integrations/voice_support/) — 차세대 음성 미리보기.',
'[LLM 통합](https://www.home-assistant.io/integrations/llm/) — 대화 에이전트 도구 세트.',
'[2026.12.2 긴급 보안 업데이트](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) — 영향 버전과 원격 접속.',
'[Nabu Casa 개인정보](https://www.nabucasa.com/privacy/) — 음성 데이터 처리.',
          '[Whisper 앱 문서](https://github.com/home-assistant/apps/blob/master/whisper/DOCS.md) — 언어별 인식 모델과 설정.',
          '[Speech-to-Phrase 앱 문서](https://github.com/home-assistant/apps/blob/master/speech_to_phrase/DOCS.md) — 지원 언어 목록.',
          '[home-assistant-intents 2026.12.1](https://pypi.org/project/home-assistant-intents/2026.12.1/) — 언어별 내장 문장.',
          '[Piper 앱 문서](https://github.com/home-assistant/apps/blob/master/piper/DOCS.md) — 음성 옵션.',
          '[kss 모델 카드](https://huggingface.co/rhasspy/piper-voices/blob/main/ko/ko_KR/kss/medium/MODEL_CARD) — 한국어 음성의 데이터셋 라이선스.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Piper TTS 리뷰](/ko/power-local-llm/piper-tts-review) — Assist가 로컬 음성용으로 제공하는 음성 출력 엔진.',
          '[Whisper.cpp 리뷰](/ko/power-local-llm/whisper-cpp-review) — Whisper 음성 인식을 로컬에서 실행하는 또 다른 방법.',
          '[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Ollama 연동이 접속하는 로컬 LLM 서버.',
          '[음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 이 리뷰가 속한 카테고리 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 목록.',
'[Home Generative Agent 리뷰](/ko/power-local-llm/home-generative-agent-review) — Home Assistant에 추가하는 AI 에이전트.',
'[OpenVoiceOS 리뷰](/ko/power-local-llm/openvoiceos-review) — 독립형 오픈소스 음성 플랫폼.',
'[Home Assistant Green 후속 모델 2027: 기다릴까, 지금 살까?](/ko/smart-home/home-assistant-green-successor) — 허브 하드웨어를 사기 전에 Green 후속 모델을 기다릴지 여부.',
        ],
      },
    },
  },
}
