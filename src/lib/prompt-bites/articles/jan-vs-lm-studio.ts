import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-en.webp',
    title: 'Jan vs LM Studio: Which Is Better?',
    dateModified: '2026-12-18',
    seoTitle: 'Jan vs LM Studio 2026: Which Local AI App to Use?',
    metaDescription: 'Jan (Apache 2.0, MCP) vs LM Studio (polished UI, model store): both free, offline, on Mac, Windows and Linux. Pick Jan to customize, LM Studio for ease.',
    leadAnswerBlock: 'Pick Jan for open code, LM Studio for ease. Both are free, run local models offline after download, and support Apple Silicon Macs, Windows and Linux.',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing a local LLM desktop app',
    parentArticle: '/local-llms/lm-studio-vs-jan-ai',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Jan vs LM Studio: Which Is Better?',
        answer: 'Jan is open source (Apache 2.0) with MCP and extension support. LM Studio is closed-source freeware with a more polished UI and a built-in model store. Both run on Mac, Windows and Linux. For customization, choose Jan. For ease of use, choose LM Studio.',
        bullets: [
          'Jan: open source (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: polished UI, built-in model store, free for work use',
          'Both are free, work offline after model download and run on Mac, Windows and Linux (Macs need Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Jan vs LM Studio: Welches ist besser?',
        answer: 'Jan ist Open Source (Apache 2.0) mit MCP- und Erweiterungsunterstützung. LM Studio ist proprietäre Freeware mit ausgefeilterer Oberfläche und integriertem Modellshop. Beide laufen unter Mac, Windows und Linux. Für Anpassbarkeit empfiehlt sich Jan, für einfache Bedienung LM Studio.',
        bullets: [
          'Jan: Open Source (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: ausgefeilte Oberfläche, integrierter Modellshop, kostenlos auch beruflich nutzbar',
          'Beide sind kostenlos, arbeiten nach dem Modell-Download offline und laufen unter Mac, Windows und Linux (Macs benötigen Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Jan vs LM Studio : lequel est le meilleur ?',
        answer: 'Jan est open source (Apache 2.0) avec prise en charge de MCP et des extensions. LM Studio est un logiciel gratuit à code fermé, avec une interface plus soignée et une boutique de modèles intégrée. Les deux fonctionnent sous Mac, Windows et Linux. Pour la personnalisation, choisissez Jan ; pour la facilité d\'utilisation, LM Studio.',
        bullets: [
          'Jan : open source (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio : interface soignée, boutique de modèles intégrée, gratuit aussi au travail',
          'Les deux sont gratuits, fonctionnent hors ligne une fois le modèle téléchargé et tournent sous Mac, Windows et Linux (Mac Apple Silicon requis)',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: 'Jan vs LM Studio：どちらが優れていますか？',
        answer: 'JanはMCPと拡張機能に対応したオープンソース（Apache 2.0）です。LM Studioはクローズドソースの無料ソフトで、より洗練されたUIと組み込みモデルストアを備えます。どちらもMac・Windows・Linuxで動作します。カスタマイズ重視ならJan、使いやすさ重視ならLM Studioがお勧めです。',
        bullets: [
          'Jan：オープンソース（Apache 2.0）、MCP、NVIDIA/AMD/Vulkan/Metal',
          'LM Studio：洗練されたUI、組み込みモデルストア、業務利用も無料',
          '両方とも無料で、モデルのダウンロード後はオフライン動作し、Mac・Windows・Linuxに対応（MacはApple Siliconが必要）',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: 'Jan vs LM Studio：哪个更好？',
        answer: 'Jan 是开源软件（Apache 2.0），支持 MCP 和扩展。LM Studio 是闭源免费软件，拥有更精致的界面和内置模型商店。两者都支持 Mac、Windows 和 Linux。需要自定义选 Jan，追求易用性选 LM Studio。',
        bullets: [
          'Jan：开源（Apache 2.0）、MCP、NVIDIA/AMD/Vulkan/Metal',
          'LM Studio：精致界面、内置模型商店、工作场景也免费',
          '两者均免费，下载模型后可离线运行，支持 Mac、Windows 和 Linux（Mac 需要 Apple Silicon）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan is open source (Apache 2.0); LM Studio is closed-source, free at home and work',
          'Both run on Windows, macOS and Linux; on a Mac, local models need Apple Silicon in both apps (Jan stopped running local models on Intel Macs in version 0.8.5)',
          'Both accelerate on NVIDIA, AMD and Apple GPUs, include a local API server and run local models fully offline',
          'LM Studio has a built-in model store with one-click downloads; Jan downloads models from Hugging Face inside the app — the choice is customization vs. polish',
          'Latest releases: Jan 0.8.8 (28 October 2026) and LM Studio 0.4.31 (9 December 2026)',
          'Offline chat works in both after a model is downloaded; downloads and update checks still use the internet, and cloud models send your prompts to a provider',
        ],
      },
      body1: {
        title: 'The Open Source vs Polish Trade-off',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choose Jan if you want open-source code under Apache 2.0, and LM Studio if you want a polished closed-source app with built-in model search and downloads.',
          },
          {
            type: 'plain-terms',
            text: 'Both apps run an AI model on your own computer. Jan lets anyone read and change its code. LM Studio does not publish its app code, but finding and downloading models in it is very simple.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan)) is open source under the Apache 2.0 license — you can read, fork, and modify the code.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai)) is closed-source software that is free to use at home and at work under its terms of use.',
          'Jan supports MCP (Model Context Protocol) servers and bundled extensions, and connects to cloud model providers with your own API keys, so one app can switch between local and frontier models. Its Cowork feature, which works on tasks with files and commands, is a preview that ships only in Jan\'s nightly builds, not in stable releases. LM Studio has been an MCP host since version 0.3.17.',
          'LM Studio\'s main advantage is polish: model search, one-click downloads and chat in one interface. Jan also downloads models (Llama, Gemma, Qwen and others) from Hugging Face inside the app, so neither app requires manual file handling.',
          'For developers who want to build on top of the application, Jan\'s open-source codebase is a meaningful advantage. For everyone else, the choice comes down to which workflow matches your daily use.',
        ],
      },
      body2: {
        title: 'Which Fits Your Workflow',
        content: [
          '<strong>Use Jan if you want an open-source app you can modify, with MCP, extensions and Vulkan or AMD flexibility. Use LM Studio if you want a polished interface with a built-in model store and do not need customization.</strong> Latest releases: Jan 0.8.8 (28 October 2026) and LM Studio 0.4.31 (9 December 2026).',
          'For the full comparison with setup steps and API details, see the <a href="/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">Jan vs LM Studio in-depth guide</a>.',
        ],
        columns: ['Feature', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Feature': 'License', 'Jan': 'Apache 2.0 (open source)', 'LM Studio': 'Proprietary (free)' },
          { 'Feature': 'Maker', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { 'Feature': 'Latest release', 'Jan': '0.8.8 (28 October 2026)', 'LM Studio': '0.4.31 (9 December 2026)' },
          { 'Feature': 'OS support', 'Jan': 'Mac (Apple Silicon) / Windows / Linux (x64)', 'LM Studio': 'Mac (Apple Silicon) / Windows / Linux (x64, ARM64)' },
          { 'Feature': 'Minimum macOS', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { 'Feature': 'GPU backends', 'Jan': 'NVIDIA (CUDA), AMD and Intel (Vulkan), Metal', 'LM Studio': 'NVIDIA, AMD (Vulkan, ROCm), Apple Metal' },
          { 'Feature': 'MLX (Apple)', 'Jan': 'Experimental (macOS 14+)', 'LM Studio': 'Supported' },
          { 'Feature': 'Local API', 'Jan': 'OpenAI and Anthropic style, port 1337', 'LM Studio': 'OpenAI and Anthropic style, port 1234' },
          { 'Feature': 'Model source', 'Jan': 'Hugging Face, in-app', 'LM Studio': 'Built-in store' },
          { 'Feature': 'Extensibility', 'Jan': 'Open source / MCP / extensions', 'LM Studio': 'MCP host / closed source' },
          { 'Feature': 'Best for', 'Jan': 'Customization / open source', 'LM Studio': 'Ease of use / polish' },
        ],
      },
      requirements: {
        title: 'Hardware and Platform Requirements Differ',
        content: [
          '<strong>Both apps need an Apple Silicon Mac for local models, and both run on Windows on x64 and ARM64.</strong> The oldest supported macOS is 13.6 for Jan and 14 for LM Studio. On x64 Windows, both need a CPU with AVX2.',
          'Jan\'s documentation gives rough memory guidance for Macs: 8 GB for models of about 3 billion parameters, 16 GB for about 7B and 32 GB for about 13B. LM Studio recommends at least 16 GB of RAM and, on Windows, at least 4 GB of dedicated VRAM. For Windows and Linux, Jan\'s documentation lists at least 8 GB of RAM (16 GB recommended) and 6 GB of VRAM for GPU acceleration.',
          'For Linux, Jan offers Flathub, .deb and AppImage packages for x64. LM Studio offers an AppImage for x64 and ARM64 and requires Ubuntu 20.04 or newer. LM Studio also has llmster, a background service without a graphical interface, and the lms command-line tool.',
        ],
      },
      privacy: {
        title: 'Both Work Offline, With Different Network Calls',
        content: [
          '<strong>Chats with local models stay on your computer in both apps, but neither is free of network traffic.</strong> Model downloads and update checks use the internet.',
          'Jan sends usage analytics only if you allow it: the data is tied to a random ID and processed by PostHog in the EU, and Jan states that chats and prompts are not tracked. If you connect a cloud model provider, your messages go to that provider.',
          'According to the privacy policy for the LM Studio app, it includes no telemetry. When it checks for updates, it transmits your operating system, the app version and your IP address; model searches are collected in anonymized form. Optional cloud models and web search send your requests to cloud services.',
          'For work use, the licences differ: Apache 2.0 lets you modify and redistribute Jan under its conditions. LM Studio\'s app terms allow personal and internal business use, and do not allow modifying or reverse engineering the software or offering it to others as a service.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Jan releases](https://github.com/janhq/jan/releases)',
          '[Jan license (Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan on macOS requirements](https://docs.jan.ai/desktop/install/mac)',
          '[Jan on Windows requirements](https://docs.jan.ai/desktop/install/windows)',
          '[Jan privacy approach](https://docs.jan.ai/desktop/privacy)',
          '[Jan MLX engine](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Jan local API server](https://docs.jan.ai/desktop/api-server)',
          '[Jan Cowork preview](https://docs.jan.ai/desktop/cowork)',
          '[LM Studio 0.4.31 release notes](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[LM Studio app terms](https://lmstudio.ai/app-terms)',
          '[LM Studio app privacy policy](https://lmstudio.ai/app-privacy)',
          '[LM Studio system requirements](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio headless service](https://lmstudio.ai/docs/developer/core/headless)',
          '[LM Studio Bionic documentation](https://lmstudio.ai/docs/bionic)',
          '[LM Studio Bionic pricing](https://lmstudio.ai/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Jan vs LM Studio in-depth guide](/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio)',
          '[Best frontend for Ollama](/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Jan vs LM Studio',
        faqs: [
          {
            q: 'Is Jan really free?',
            a: 'Yes. Jan is open source under the Apache 2.0 license and free to download and use; the full source code is on GitHub at <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>. Local models run at no cost. Cloud model providers you connect to bill you themselves.',
          },
          {
            q: 'Is LM Studio free to use at work?',
            a: 'Yes. LM Studio is free for personal and work use, with no license form needed (see <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>). Paid plans such as Enterprise add SSO, model and MCP gating. The app terms cover personal and internal business use, not offering the software to third parties as a service.',
          },
          {
            q: 'Does LM Studio work on Linux?',
            a: 'Yes. LM Studio ships for Linux on x64 and ARM64 as an AppImage (Ubuntu 20.04 or newer). Jan also runs on Linux, with .deb, AppImage and Flathub packages.',
          },
          {
            q: 'Can both Jan and LM Studio use AMD GPUs?',
            a: 'Yes. On Windows and Linux, Jan uses Vulkan for AMD GPUs. LM Studio supports AMD GPUs through its llama.cpp Vulkan runtime and through ROCm on Linux. On macOS, Apple Metal handles GPU acceleration for both apps. For a terminal-based alternative on any OS, see <a href="/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>.',
          },
          {
            q: 'What is Jan.ai?',
            a: 'Jan (<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>) is an open-source desktop app from Menlo Research that runs LLMs locally and offline. It includes a local OpenAI-compatible API server, MCP support and optional connections to cloud models. "Jan AI" and "Jan.ai" refer to the same app.',
          },
          {
            q: 'What is LM Studio Bionic?',
            a: 'Bionic is a separate LM Studio agent app for Mac, Windows and Linux that uses open models for coding, research and file work. It runs local models through the LM Studio runtime and can use cloud models through an LM Studio account. It is not published as open source and does not replace the LM Studio chat app. LM Studio\'s pricing page on 18 December 2026 listed a Free plan, Bionic+ at $20 per month and Pro at $100 per month.',
          },
          {
            q: 'Which app has a larger model library?',
            a: 'Neither app locks you into one format or source. LM Studio has built-in model search with one-click downloads, and Jan downloads models from Hugging Face inside the app. Both run GGUF models, so the same GGUF files work in either app.',
          },
          {
            q: 'Do Jan and LM Studio work fully offline?',
            a: 'Yes, for chatting with local models once a model is downloaded. You need the internet to download models and check for updates, and cloud models or web search always send data to a service.',
          },
          {
            q: 'Which has the better local API?',
            a: 'Both accept requests in the OpenAI and the Anthropic format. Jan uses port 1337 by default and lets you set an API key. LM Studio uses port 1234 and does not require authentication unless you turn it on.',
          },
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-de.webp',
    title: 'Jan vs LM Studio: Welches ist besser?',
    seoTitle: 'Jan vs LM Studio 2026: Welche lokale KI-App passt?',
    metaDescription: 'Jan (Apache 2.0, MCP) oder LM Studio (ausgefeilte Oberfläche, Modellshop): beide kostenlos, offline, für Mac, Windows und Linux. Was passt zu Ihnen?',
    leadAnswerBlock: 'Jan für offenen Code, LM Studio für Komfort. Beide sind kostenlos, führen lokale Modelle nach dem Download offline aus und unterstützen Apple-Silicon-Macs, Windows und Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    quickAnswerTop: {
      de: {
        question: 'Jan vs LM Studio: Welches ist besser?',
        answer: 'Jan ist Open Source (Apache 2.0) mit MCP- und Erweiterungsunterstützung. LM Studio ist proprietäre Freeware mit ausgefeilterer Oberfläche und integriertem Modellshop. Beide laufen unter Mac, Windows und Linux. Für Anpassbarkeit empfiehlt sich Jan, für einfache Bedienung LM Studio.',
        bullets: [
          'Jan: Open Source (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: ausgefeilte Oberfläche, integrierter Modellshop, kostenlos auch beruflich nutzbar',
          'Beide sind kostenlos, arbeiten nach dem Modell-Download offline und laufen unter Mac, Windows und Linux (Macs benötigen Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan ist Open Source (Apache 2.0); LM Studio ist Closed Source, privat und beruflich gratis',
          'Beide laufen unter Windows, macOS und Linux; auf dem Mac benötigen lokale Modelle in beiden Apps Apple Silicon (Jan führt seit Version 0.8.5 keine lokalen Modelle mehr auf Intel-Macs aus)',
          'Beide beschleunigen auf NVIDIA-, AMD- und Apple-GPUs, enthalten einen lokalen API-Server und führen lokale Modelle vollständig offline aus',
          'LM Studio hat einen integrierten Modellshop mit Ein-Klick-Downloads; Jan lädt Modelle direkt in der App von Hugging Face — die Wahl liegt zwischen Anpassbarkeit und Komfort',
          'Aktuelle Versionen: Jan 0.8.8 (28. Oktober 2026) und LM Studio 0.4.31 (9. Dezember 2026)',
          'Offline-Chat funktioniert in beiden nach dem Modell-Download; Downloads und Update-Prüfungen nutzen weiterhin das Internet, und Cloud-Modelle senden Ihre Eingaben an einen Anbieter',
        ],
      },
      body1: {
        title: 'Open Source vs. Komfort: Der Kompromiss',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wählen Sie Jan, wenn Sie Open-Source-Code unter Apache 2.0 möchten, und LM Studio, wenn Sie eine ausgefeilte Closed-Source-App mit integrierter Modellsuche und Downloads bevorzugen.',
          },
          {
            type: 'plain-terms',
            text: 'Beide Apps führen ein KI-Modell auf Ihrem eigenen Rechner aus. Bei Jan kann jeder den Code lesen und ändern. LM Studio veröffentlicht den App-Code nicht, macht das Finden und Herunterladen von Modellen aber sehr einfach.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan)) ist Open Source unter der Apache-2.0-Lizenz — Sie können den Code lesen, forken und verändern.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai)) ist Closed-Source-Software, die gemäß ihren Nutzungsbedingungen privat und beruflich kostenlos genutzt werden darf.',
          'Jan unterstützt MCP-Server (Model Context Protocol) und mitgelieferte Erweiterungen und verbindet sich mit Ihren eigenen API-Schlüsseln mit Cloud-Modellanbietern, sodass eine App zwischen lokalen und Frontier-Modellen wechseln kann. Die Funktion Cowork, die Aufgaben mit Dateien und Befehlen bearbeitet, ist eine Vorschau, die nur in Jans Nightly-Builds enthalten ist, nicht in stabilen Versionen. LM Studio ist seit Version 0.3.17 ein MCP-Host.',
          'Der Hauptvorteil von LM Studio ist der Feinschliff: Modellsuche, Ein-Klick-Downloads und Chat in einer Oberfläche. Auch Jan lädt Modelle (Llama, Gemma, Qwen und weitere) in der App von Hugging Face, sodass bei keiner App Dateien manuell verwaltet werden müssen.',
          'Für Entwickler, die auf der Anwendung aufbauen möchten, ist Jans Open-Source-Codebasis ein bedeutender Vorteil. Für alle anderen hängt die Wahl davon ab, welcher Workflow zum täglichen Einsatz passt.',
        ],
      },
      body2: {
        title: 'Was zu Ihrem Workflow passt',
        content: [
          '<strong>Nutzen Sie Jan, wenn Sie eine Open-Source-App wünschen, die Sie anpassen können, mit MCP, Erweiterungen und Vulkan- bzw. AMD-Flexibilität. Nutzen Sie LM Studio, wenn Sie eine ausgefeilte Oberfläche mit integriertem Modellshop wünschen und keine Anpassungen benötigen.</strong> Aktuelle Versionen: Jan 0.8.8 (28. Oktober 2026) und LM Studio 0.4.31 (9. Dezember 2026).',
          'Den vollständigen Vergleich mit Einrichtungsschritten und API-Details finden Sie im <a href="/de/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">Jan vs LM Studio Vertiefungsvergleich</a>.',
        ],
        columns: ['Funktion', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Funktion': 'Lizenz', 'Jan': 'Apache 2.0 (Open Source)', 'LM Studio': 'Proprietär (kostenlos)' },
          { 'Funktion': 'Hersteller', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { 'Funktion': 'Neueste Version', 'Jan': '0.8.8 (28. Oktober 2026)', 'LM Studio': '0.4.31 (9. Dezember 2026)' },
          { 'Funktion': 'Betriebssystem', 'Jan': 'Mac (Apple Silicon) / Windows / Linux (x64)', 'LM Studio': 'Mac (Apple Silicon) / Windows / Linux (x64, ARM64)' },
          { 'Funktion': 'Mindestens macOS', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { 'Funktion': 'GPU-Backends', 'Jan': 'NVIDIA (CUDA), AMD und Intel (Vulkan), Metal', 'LM Studio': 'NVIDIA, AMD (Vulkan, ROCm), Apple Metal' },
          { 'Funktion': 'MLX (Apple)', 'Jan': 'Experimentell (macOS 14+)', 'LM Studio': 'Unterstützt' },
          { 'Funktion': 'Lokale API', 'Jan': 'OpenAI- und Anthropic-Stil, Port 1337', 'LM Studio': 'OpenAI- und Anthropic-Stil, Port 1234' },
          { 'Funktion': 'Modellquelle', 'Jan': 'Hugging Face, in der App', 'LM Studio': 'Integrierter Shop' },
          { 'Funktion': 'Erweiterbarkeit', 'Jan': 'Open Source / MCP / Erweiterungen', 'LM Studio': 'MCP-Host / Closed Source' },
          { 'Funktion': 'Am besten für', 'Jan': 'Anpassbarkeit / Open Source', 'LM Studio': 'Bedienkomfort / Feinschliff' },
        ],
      },
      requirements: {
        title: 'Hardware- und Plattformanforderungen unterscheiden sich',
        content: [
          '<strong>Beide Apps benötigen für lokale Modelle einen Mac mit Apple Silicon und laufen unter Windows auf x64 und ARM64.</strong> Jan benötigt macOS 13.6 oder neuer, LM Studio macOS 14 oder neuer. Unter Windows auf x64 benötigen beide eine CPU mit AVX2.',
          'Die Jan-Dokumentation nennt für Macs grobe Richtwerte zum Arbeitsspeicher: 8 GB für Modelle mit etwa 3 Milliarden Parametern, 16 GB für etwa 7B und 32 GB für etwa 13B. LM Studio empfiehlt mindestens 16 GB RAM und unter Windows mindestens 4 GB dedizierten VRAM. Für Windows und Linux nennt die Jan-Dokumentation mindestens 8 GB RAM (16 GB empfohlen) und 6 GB VRAM für die GPU-Beschleunigung.',
          'Für Linux bietet Jan Flathub-, .deb- und AppImage-Pakete für x64. LM Studio bietet ein AppImage für x64 und ARM64 und setzt Ubuntu 20.04 oder neuer voraus. LM Studio hat außerdem llmster, einen Hintergrunddienst ohne grafische Oberfläche, und das Kommandozeilenwerkzeug lms.',
        ],
      },
      privacy: {
        title: 'Beide arbeiten offline, mit unterschiedlichen Netzwerkzugriffen',
        content: [
          '<strong>Chats mit lokalen Modellen bleiben in beiden Apps auf Ihrem Rechner, aber keine der beiden kommt ganz ohne Netzwerkverkehr aus.</strong> Modell-Downloads und Update-Prüfungen nutzen das Internet.',
          'Jan sendet Nutzungsanalysen nur, wenn Sie das erlauben: Die Daten sind an eine zufällige ID gebunden und werden von PostHog in der EU verarbeitet, und laut Jan werden Chats und Eingaben nicht erfasst. Wenn Sie einen Cloud-Modellanbieter verbinden, gehen Ihre Nachrichten an diesen Anbieter.',
          'Laut Datenschutzerklärung von LM Studio enthält die App keine Telemetrie. Update-Prüfungen übermitteln App-Version, Betriebssystem und IP-Adresse, und Modellsuchen werden anonymisiert erfasst. Optionale Cloud-Modelle und die Websuche senden Ihre Anfragen an Cloud-Dienste.',
          'Für die berufliche Nutzung unterscheiden sich die Lizenzen: Apache 2.0 erlaubt Ihnen unter ihren Bedingungen, Jan zu verändern und weiterzugeben. Die App-Bedingungen von LM Studio erlauben die private und interne geschäftliche Nutzung, nicht aber das Verändern oder Reverse Engineering der Software oder ihr Angebot an Dritte als Dienst.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Jan-Versionen](https://github.com/janhq/jan/releases)',
          '[Jan-Lizenz (Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan: Anforderungen unter macOS](https://docs.jan.ai/desktop/install/mac)',
          '[Jan: Anforderungen unter Windows](https://docs.jan.ai/desktop/install/windows)',
          '[Jan-Datenschutzansatz](https://docs.jan.ai/desktop/privacy)',
          '[Jan: MLX-Engine](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Jan: lokaler API-Server](https://docs.jan.ai/desktop/api-server)',
          '[Jan: Cowork-Vorschau](https://docs.jan.ai/desktop/cowork)',
          '[LM Studio 0.4.31: Versionshinweise](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[LM Studio: App-Bedingungen](https://lmstudio.ai/app-terms)',
          '[LM Studio: Datenschutzerklärung der App](https://lmstudio.ai/app-privacy)',
          '[LM Studio: Systemanforderungen](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio: Dienst ohne Oberfläche](https://lmstudio.ai/docs/developer/core/headless)',
          '[LM Studio Bionic: Dokumentation](https://lmstudio.ai/docs/bionic)',
          '[LM Studio Bionic: Preise](https://lmstudio.ai/pricing)',
          '[Jan: Sprachauswahl in Version 0.8.8 (Quellcode)](https://github.com/janhq/jan/blob/v0.8.8/web-app/src/containers/LanguageSwitcher.tsx)',
          '[LM Studio: Oberflächensprachen](https://lmstudio.ai/docs/app/user-interface/languages)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Jan vs LM Studio: ausführlicher Vergleich](/de/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/de/prompt-bites/ollama-vs-lm-studio)',
          '[Das beste Frontend für Ollama](/de/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Jan vs LM Studio',
        faqs: [
          {
            q: 'Ist Jan wirklich kostenlos?',
            a: 'Ja. Jan ist Open Source unter der Apache-2.0-Lizenz und kostenlos herunterzuladen und zu nutzen; der vollständige Quellcode liegt auf GitHub unter <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>. Lokale Modelle laufen kostenlos. Verbundene Cloud-Modellanbieter berechnen ihre Kosten selbst.',
          },
          {
            q: 'Ist LM Studio auch beruflich kostenlos nutzbar?',
            a: 'Ja. LM Studio ist für private und berufliche Nutzung kostenlos, ein Lizenzformular ist nicht nötig (siehe <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>). Kostenpflichtige Pläne wie Enterprise ergänzen SSO sowie Modell- und MCP-Steuerung. Die App-Bedingungen decken private und interne geschäftliche Nutzung ab, nicht das Anbieten der Software an Dritte als Dienst.',
          },
          {
            q: 'Funktioniert LM Studio unter Linux?',
            a: 'Ja. LM Studio gibt es für Linux auf x64 und ARM64 als AppImage (Ubuntu 20.04 oder neuer). Auch Jan läuft unter Linux, mit .deb-, AppImage- und Flathub-Paketen.',
          },
          {
            q: 'Können sowohl Jan als auch LM Studio AMD-GPUs nutzen?',
            a: 'Ja. Unter Windows und Linux nutzt Jan für AMD-GPUs Vulkan. LM Studio unterstützt AMD-GPUs über seine llama.cpp-Vulkan-Runtime und unter Linux über ROCm. Auf macOS übernimmt Apple Metal die GPU-Beschleunigung beider Apps. Für eine terminalbasierte Alternative auf jedem Betriebssystem siehe <a href="/de/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>.',
          },
          {
            q: 'Was ist Jan.ai?',
            a: 'Jan (<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>) ist eine Open-Source-Desktop-App von Menlo Research, die LLMs lokal und offline ausführt. Sie bietet einen lokalen OpenAI-kompatiblen API-Server, MCP-Unterstützung und optionale Verbindungen zu Cloud-Modellen. „Jan AI“ und „Jan.ai“ bezeichnen dieselbe App.',
          },
          {
            q: 'Was ist LM Studio Bionic?',
            a: 'Bionic ist eine eigenständige Agent-App von LM Studio für Mac, Windows und Linux, die offene Modelle für Programmierung, Recherche und Dateiarbeit nutzt. Sie führt lokale Modelle über die LM-Studio-Runtime aus und kann über ein LM-Studio-Konto Cloud-Modelle verwenden. Sie ist nicht als Open Source veröffentlicht und ersetzt die LM-Studio-Chat-App nicht. Die Preisseite von LM Studio nannte am 19. Dezember 2026 einen Free-Plan, Bionic+ für 20 US-Dollar pro Monat und Pro für 100 US-Dollar pro Monat.',
          },
          {
            q: 'Welche App hat die größere Modellbibliothek?',
            a: 'Keine der beiden Apps bindet Sie an ein Format oder eine Quelle. LM Studio hat eine integrierte Modellsuche mit Ein-Klick-Downloads, und Jan lädt Modelle in der App von Hugging Face. Beide führen GGUF-Modelle aus, dieselben GGUF-Dateien funktionieren also in beiden Apps.',
          },
          {
            q: 'Arbeiten Jan und LM Studio vollständig offline?',
            a: 'Ja, beim Chatten mit lokalen Modellen, sobald ein Modell heruntergeladen ist. Für Modell-Downloads und Update-Prüfungen benötigen Sie das Internet, und Cloud-Modelle oder die Websuche senden immer Daten an einen Dienst.',
          },
          {
            q: 'Welche App hat die bessere lokale API?',
            a: 'Beide nehmen Anfragen im OpenAI- und im Anthropic-Format an. Jan nutzt standardmäßig Port 1337, ein API-Schlüssel ist optional. LM Studio nutzt Port 1234, die Authentifizierung ist standardmäßig deaktiviert.',
          },
          {
            q: 'Haben Jan und LM Studio eine deutsche Oberfläche?',
            a: 'Ja, beide lassen sich auf Deutsch umstellen. In Jan 0.8.8 wählen Sie die Sprache unter Einstellungen > Allgemein > Sprache. In LM Studio öffnen Sie die Einstellungen (Cmd + , unter macOS, Ctrl + , unter Windows und Linux) und nutzen das Menü Preferences > Language; die Übersetzungen dort stammen laut LM Studio von Freiwilligen aus der Community. Die Menüsprache legt nicht fest, wie gut ein Modell auf Deutsch antwortet – das hängt vom gewählten Modell ab. Stand: 19. Dezember 2026.',
          },
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-fr.webp',
    title: 'Jan vs LM Studio : lequel est le meilleur ?',
    seoTitle: 'Jan ou LM Studio 2026 : quelle app d’IA locale choisir ?',
    metaDescription: 'Jan (Apache 2.0, MCP) ou LM Studio (interface soignée, boutique de modèles) : gratuits, hors ligne, sur Mac, Windows et Linux. Lequel choisir ?',
    leadAnswerBlock: 'Jan pour un code ouvert, LM Studio pour la simplicité. Gratuits, ils exécutent des modèles locaux hors ligne après téléchargement, sur Mac Apple Silicon, Windows et Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    quickAnswerTop: {
      fr: {
        question: 'Jan vs LM Studio : lequel est le meilleur ?',
        answer: 'Jan est open source (Apache 2.0) avec prise en charge de MCP et des extensions. LM Studio est un logiciel gratuit à code fermé, avec une interface plus soignée et une boutique de modèles intégrée. Les deux fonctionnent sous Mac, Windows et Linux. Pour la personnalisation, choisissez Jan ; pour la facilité d\'utilisation, LM Studio.',
        bullets: [
          'Jan : open source (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio : interface soignée, boutique de modèles intégrée, gratuit aussi au travail',
          'Les deux sont gratuits, fonctionnent hors ligne une fois le modèle téléchargé et tournent sous Mac, Windows et Linux (Mac Apple Silicon requis)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan est open source (Apache 2.0) ; LM Studio est fermé, gratuit chez soi et au travail',
          'Les deux tournent sous Windows, macOS et Linux ; sur Mac, les modèles locaux exigent Apple Silicon dans les deux applications (Jan n\'exécute plus de modèles locaux sur les Mac Intel depuis la version 0.8.5)',
          'Les deux accélèrent sur les GPU NVIDIA, AMD et Apple, incluent un serveur d\'API local et exécutent les modèles locaux entièrement hors ligne',
          'LM Studio propose une boutique de modèles intégrée avec téléchargement en un clic ; Jan télécharge les modèles depuis Hugging Face dans l\'application — le choix oppose personnalisation et confort',
          'Dernières versions : Jan 0.8.8 (28 octobre 2026) et LM Studio 0.4.31 (9 décembre 2026)',
          'Le chat hors ligne fonctionne dans les deux après le téléchargement d\'un modèle ; les téléchargements et les vérifications de mise à jour utilisent toujours Internet, et les modèles cloud envoient vos requêtes à un fournisseur',
        ],
      },
      body1: {
        title: 'Open source vs ergonomie : le compromis',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choisissez Jan si vous voulez du code open source sous Apache 2.0, et LM Studio si vous voulez une application soignée à code fermé avec recherche et téléchargement de modèles intégrés.',
          },
          {
            type: 'plain-terms',
            text: 'Les deux applications font tourner un modèle d\'IA sur votre ordinateur. Avec Jan, chacun peut lire et modifier le code. LM Studio ne publie pas le code de son application, mais y trouver et télécharger des modèles est très simple.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan)) est open source sous licence Apache 2.0 — vous pouvez lire, forker et modifier le code.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai)) est un logiciel à code fermé, gratuit à la maison comme au travail selon ses conditions d\'utilisation.',
          'Jan prend en charge les serveurs MCP (Model Context Protocol) et des extensions intégrées, et se connecte aux fournisseurs de modèles cloud avec vos propres clés API : une seule application passe ainsi des modèles locaux aux modèles de pointe. Sa fonction Cowork, qui exécute des tâches avec des fichiers et des commandes, est une préversion livrée uniquement dans les builds nightly de Jan, pas dans les versions stables. LM Studio est un hôte MCP depuis la version 0.3.17.',
          'Le principal atout de LM Studio est son soin : recherche de modèles, téléchargement en un clic et chat dans une seule interface. Jan télécharge aussi les modèles (Llama, Gemma, Qwen et d\'autres) depuis Hugging Face dans l\'application, aucune des deux n\'exige donc de manipuler les fichiers à la main.',
          'Pour les développeurs qui veulent construire au-dessus de l\'application, le code open source de Jan est un avantage notable. Pour tous les autres, le choix dépend du flux de travail qui correspond à votre usage quotidien.',
        ],
      },
      body2: {
        title: 'Ce qui correspond à votre workflow',
        content: [
          '<strong>Utilisez Jan si vous voulez une application open source modifiable, avec MCP, extensions et souplesse Vulkan ou AMD. Utilisez LM Studio si vous voulez une interface soignée avec boutique de modèles intégrée sans besoin de personnalisation.</strong> Dernières versions : Jan 0.8.8 (28 octobre 2026) et LM Studio 0.4.31 (9 décembre 2026).',
          'Pour la comparaison complète avec les étapes de configuration et les détails de l\'API, consultez le <a href="/fr/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">guide approfondi Jan vs LM Studio</a>.',
        ],
        columns: ['Fonctionnalité', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Fonctionnalité': 'Licence', 'Jan': 'Apache 2.0 (open source)', 'LM Studio': 'Propriétaire (gratuit)' },
          { 'Fonctionnalité': 'Éditeur', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { 'Fonctionnalité': 'Dernière version', 'Jan': '0.8.8 (28 octobre 2026)', 'LM Studio': '0.4.31 (9 décembre 2026)' },
          { 'Fonctionnalité': 'Support OS', 'Jan': 'Mac (Apple Silicon) / Windows / Linux (x64)', 'LM Studio': 'Mac (Apple Silicon) / Windows / Linux (x64, ARM64)' },
          { 'Fonctionnalité': 'macOS minimum', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { 'Fonctionnalité': 'Backends GPU', 'Jan': 'NVIDIA (CUDA), AMD et Intel (Vulkan), Metal', 'LM Studio': 'NVIDIA, AMD (Vulkan, ROCm), Apple Metal' },
          { 'Fonctionnalité': 'MLX (Apple)', 'Jan': 'Expérimental (macOS 14+)', 'LM Studio': 'Pris en charge' },
          { 'Fonctionnalité': 'API locale', 'Jan': 'Style OpenAI et Anthropic, port 1337', 'LM Studio': 'Style OpenAI et Anthropic, port 1234' },
          { 'Fonctionnalité': 'Source des modèles', 'Jan': 'Hugging Face, dans l\'app', 'LM Studio': 'Boutique intégrée' },
          { 'Fonctionnalité': 'Extensibilité', 'Jan': 'Open source / MCP / extensions', 'LM Studio': 'Hôte MCP / code fermé' },
          { 'Fonctionnalité': 'Idéal pour', 'Jan': 'Personnalisation / open source', 'LM Studio': 'Facilité / confort d\'usage' },
        ],
      },
      requirements: {
        title: 'Les exigences matérielles et système diffèrent',
        content: [
          '<strong>Les deux applications exigent un Mac Apple Silicon pour les modèles locaux et tournent sous Windows en x64 et ARM64.</strong> Jan demande macOS 13.6 ou plus récent, LM Studio macOS 14 ou plus récent. Sous Windows x64, les deux requièrent un processeur avec AVX2.',
          'La documentation de Jan donne des repères de mémoire pour les Mac : 8 Go pour des modèles d\'environ 3 milliards de paramètres, 16 Go pour environ 7B et 32 Go pour environ 13B. LM Studio recommande au moins 16 Go de RAM et, sous Windows, au moins 4 Go de VRAM dédiée. Pour Windows et Linux, la documentation de Jan indique au moins 8 Go de RAM (16 Go recommandés) et 6 Go de VRAM pour l\'accélération GPU.',
          'Sous Linux, Jan propose des paquets Flathub, .deb et AppImage pour x64. LM Studio propose une AppImage pour x64 et ARM64 et exige Ubuntu 20.04 ou plus récent. LM Studio dispose aussi de llmster, un service en arrière-plan sans interface graphique, et de l\'outil en ligne de commande lms.',
        ],
      },
      privacy: {
        title: 'Les deux fonctionnent hors ligne, avec des appels réseau différents',
        content: [
          '<strong>Les conversations avec des modèles locaux restent sur votre ordinateur dans les deux applications, mais aucune n\'est exempte de trafic réseau.</strong> Le téléchargement de modèles et la vérification des mises à jour utilisent Internet.',
          'Jan n\'envoie des statistiques d\'usage que si vous l\'autorisez : les données sont liées à un identifiant aléatoire et traitées par PostHog dans l\'UE, et Jan indique ne pas suivre les conversations ni les requêtes. Si vous connectez un fournisseur de modèles cloud, vos messages lui sont transmis.',
          'La politique de confidentialité de LM Studio indique que l\'application ne contient pas de télémétrie. La vérification des mises à jour envoie la version de l\'application, le système d\'exploitation et l\'adresse IP, et les recherches de modèles sont collectées sous forme anonymisée. Les modèles cloud et la recherche web, en option, envoient vos requêtes à des services cloud.',
          'Pour un usage professionnel, les licences diffèrent : Apache 2.0 vous permet, sous ses conditions, de modifier et de redistribuer Jan. Les conditions de l\'application LM Studio autorisent l\'usage personnel et professionnel interne, mais pas la modification ni la rétro-ingénierie du logiciel, ni sa mise à disposition de tiers sous forme de service.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Versions de Jan](https://github.com/janhq/jan/releases)',
          '[Licence de Jan (Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan : configuration requise sous macOS](https://docs.jan.ai/desktop/install/mac)',
          '[Jan : configuration requise sous Windows](https://docs.jan.ai/desktop/install/windows)',
          '[Jan : approche de la confidentialité](https://docs.jan.ai/desktop/privacy)',
          '[Jan : moteur MLX](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Jan : serveur d\'API locale](https://docs.jan.ai/desktop/api-server)',
          '[Jan : préversion de Cowork](https://docs.jan.ai/desktop/cowork)',
          '[LM Studio 0.4.31 : notes de version](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[LM Studio : conditions de l\'application](https://lmstudio.ai/app-terms)',
          '[LM Studio : politique de confidentialité de l\'application](https://lmstudio.ai/app-privacy)',
          '[LM Studio : configuration requise](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio : service sans interface](https://lmstudio.ai/docs/developer/core/headless)',
          '[LM Studio Bionic : documentation](https://lmstudio.ai/docs/bionic)',
          '[LM Studio Bionic : tarifs](https://lmstudio.ai/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Jan vs LM Studio : le guide détaillé](/fr/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/fr/prompt-bites/ollama-vs-lm-studio)',
          '[La meilleure interface pour Ollama](/fr/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Jan vs LM Studio',
        faqs: [
          {
            q: 'Jan est-il vraiment gratuit ?',
            a: 'Oui. Jan est open source sous licence Apache 2.0 et gratuit à télécharger et à utiliser ; le code source complet est sur GitHub : <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>. Les modèles locaux tournent sans frais. Les fournisseurs de modèles cloud auxquels vous vous connectez facturent eux-mêmes.',
          },
          {
            q: 'LM Studio est-il gratuit pour un usage professionnel ?',
            a: 'Oui. LM Studio est gratuit pour un usage personnel et professionnel, sans formulaire de licence (voir <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>). Des offres payantes comme Enterprise ajoutent le SSO et le contrôle des modèles et de MCP. Les conditions de l\'application couvrent l\'usage personnel et professionnel interne, pas la mise à disposition du logiciel à des tiers sous forme de service.',
          },
          {
            q: 'LM Studio fonctionne-t-il sous Linux ?',
            a: 'Oui. LM Studio existe pour Linux en x64 et ARM64 sous forme d\'AppImage (Ubuntu 20.04 ou plus récent). Jan fonctionne aussi sous Linux, avec des paquets .deb, AppImage et Flathub.',
          },
          {
            q: 'Jan et LM Studio peuvent-ils tous deux utiliser des GPU AMD ?',
            a: 'Oui. Sous Windows et Linux, Jan utilise Vulkan pour les GPU AMD. LM Studio prend en charge les GPU AMD via son runtime llama.cpp Vulkan et, sous Linux, via ROCm. Sous macOS, Apple Metal assure l\'accélération GPU des deux applications. Pour une alternative en terminal sur tout système, voir <a href="/fr/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>.',
          },
          {
            q: 'Qu\'est-ce que Jan.ai ?',
            a: 'Jan (<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>) est une application de bureau open source de Menlo Research qui exécute des LLM en local et hors ligne. Elle inclut un serveur d\'API local compatible OpenAI, la prise en charge de MCP et des connexions facultatives à des modèles cloud. « Jan AI » et « Jan.ai » désignent la même application.',
          },
          {
            q: 'Qu\'est-ce que LM Studio Bionic ?',
            a: 'Bionic est une application d\'agent distincte de LM Studio, pour Mac, Windows et Linux, qui utilise des modèles ouverts pour le code, la recherche et le travail sur les fichiers. Elle exécute des modèles locaux avec le runtime de LM Studio et peut utiliser des modèles cloud via un compte LM Studio. Elle n\'est pas publiée en open source et ne remplace pas l\'application de chat LM Studio. La page tarifaire de LM Studio liste une offre Free, Bionic+ à 20 $ US par mois et Pro à 100 $ US par mois.',
          },
          {
            q: 'Quelle application propose la plus grande bibliothèque de modèles ?',
            a: 'Aucune des deux applications ne vous enferme dans un format ou une source. LM Studio propose une recherche de modèles intégrée avec téléchargement en un clic, et Jan télécharge des modèles depuis Hugging Face dans l\'application. Les deux exécutent des modèles GGUF : les mêmes fichiers GGUF fonctionnent dans l\'une comme dans l\'autre.',
          },
          {
            q: 'Jan et LM Studio fonctionnent-ils entièrement hors ligne ?',
            a: 'Oui, pour discuter avec des modèles locaux une fois le modèle téléchargé. Il faut Internet pour télécharger des modèles et vérifier les mises à jour, et les modèles cloud ou la recherche web envoient toujours des données à un service.',
          },
          {
            q: 'Quelle application a la meilleure API locale ?',
            a: 'Les deux acceptent les requêtes aux formats OpenAI et Anthropic. Jan utilise par défaut le port 1337, avec une clé API facultative. LM Studio utilise le port 1234, et l\'authentification est désactivée par défaut.',
          },
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-ja.webp',
    title: 'Jan vs LM Studio：どちらが優れていますか？',
    seoTitle: 'Jan vs LM Studio 2026：どちらを選ぶ？',
    metaDescription: 'Jan（Apache 2.0・MCP対応）とLM Studio（洗練UI・モデルストア）を比較。どちらも無料・オフライン対応でMac/Windows/Linux対応。カスタマイズならJan、手軽さならLM Studio。',
    leadAnswerBlock: 'コードを変えたいならJan、手軽さならLM Studio。どちらも無料で、Apple Silicon搭載Mac、Windows、Linuxで動き、モデルのダウンロード後はオフラインで使えます。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    quickAnswerTop: {
      ja: {
        question: 'Jan vs LM Studio：どちらが優れていますか？',
        answer: 'JanはMCPと拡張機能に対応したオープンソース（Apache 2.0）です。LM Studioはクローズドソースの無料ソフトで、より洗練されたUIと組み込みモデルストアを備えます。どちらもMac・Windows・Linuxで動作します。カスタマイズ重視ならJan、使いやすさ重視ならLM Studioがお勧めです。',
        bullets: [
          'Jan：オープンソース（Apache 2.0）、MCP、NVIDIA/AMD/Vulkan/Metal',
          'LM Studio：洗練されたUI、組み込みモデルストア、業務利用も無料',
          '両方とも無料で、モデルのダウンロード後はオフライン動作し、Mac・Windows・Linuxに対応（MacはApple Siliconが必要）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'JanはApache 2.0のオープンソース。LM Studioはクローズドで、個人・業務利用とも無料',
          'どちらもWindows、macOS、Linuxで動作します。Macでは両アプリともローカルモデルの実行にApple Siliconが必要です（Janはバージョン0.8.5以降、Intel Macでローカルモデルを実行しません）',
          'どちらもNVIDIA・AMD・Apple GPUで高速化でき、ローカルAPIサーバーを備え、ローカルモデルを完全オフラインで実行できます',
          'LM Studioはワンクリックでダウンロードできる組み込みモデルストアを備え、Janはアプリ内からHugging Faceのモデルをダウンロードします。選択基準はカスタマイズ性か洗練度かです',
          '最新版：Jan 0.8.8（2026年10月28日）、LM Studio 0.4.31（2026年12月9日）',
          'モデルをダウンロードすればどちらもオフラインでチャットできます。ダウンロードと更新確認にはインターネットを使い、クラウドモデルは入力内容を事業者に送ります',
        ],
      },
      body1: {
        title: 'オープンソース vs 使いやすさ：トレードオフ',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Apache 2.0のオープンソースコードがほしいならJan、モデル検索とダウンロードを内蔵した洗練されたクローズドソースアプリがほしいならLM Studioを選びます。',
          },
          {
            type: 'plain-terms',
            text: 'どちらのアプリも自分のコンピューター上でAIモデルを動かします。Janは誰でもコードを読み、変更できます。LM Studioはアプリのコードを公開していませんが、モデルを探してダウンロードするのはとても簡単です。',
          },
        ],
        content: [
          '<strong>Jan（[github.com/janhq/jan](https://github.com/janhq/jan)）はApache 2.0ライセンスのオープンソースで、コードの閲覧・フォーク・改変が可能です。</strong> LM Studio（[lmstudio.ai](https://lmstudio.ai)）はクローズドソースのソフトウェアで、利用規約の範囲で個人利用・業務利用ともに無料です。',
          'JanはMCP（Model Context Protocol）サーバーと同梱の拡張機能に対応し、自分のAPIキーでクラウドモデル事業者にも接続できるため、1つのアプリでローカルモデルと最先端モデルを切り替えられます。ファイルやコマンドを使ってタスクを処理するCowork機能はプレビューで、安定版ではなくJanのnightlyビルドにのみ含まれます。LM Studioはバージョン0.3.17からMCPホストです。',
          'LM Studioの主な強みは洗練度です。モデル検索、ワンクリックダウンロード、チャットを1つの画面で行えます。Janもアプリ内でHugging Faceからモデル（Llama、Gemma、Qwenなど）をダウンロードできるため、どちらも手動でのファイル管理は不要です。',
          'アプリの上に何かを構築したい開発者にとって、Janのオープンソースコードベースは大きな利点です。それ以外の方は、日常の使い方に合うワークフローで選ぶのが基本です。',
        ],
      },
      body2: {
        title: 'あなたのワークフローに合うのはどちら',
        content: [
          '<strong>改変できるオープンソースのアプリが欲しく、MCP・拡張機能・VulkanやAMDの柔軟性を求めるならJanを使用してください。洗練されたUIと組み込みモデルストアを求め、カスタマイズが不要ならLM Studioを使用してください。</strong> 最新版：Jan 0.8.8（2026年10月28日）、LM Studio 0.4.31（2026年12月9日）。',
          'セットアップ手順やAPIの詳細を含む完全な比較については、<a href="/ja/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">Jan vs LM Studio 詳細ガイド</a>をご覧ください。',
        ],
        columns: ['機能', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { '機能': 'ライセンス', 'Jan': 'Apache 2.0（オープンソース）', 'LM Studio': '独自（無料）' },
          { '機能': '開発元', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { '機能': '最新版', 'Jan': '0.8.8（2026年10月28日）', 'LM Studio': '0.4.31（2026年12月9日）' },
          { '機能': 'OS対応', 'Jan': 'Mac（Apple Silicon）/ Windows / Linux（x64）', 'LM Studio': 'Mac（Apple Silicon）/ Windows / Linux（x64、ARM64）' },
          { '機能': '必要なmacOS', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { '機能': 'GPUバックエンド', 'Jan': 'NVIDIA（CUDA）、AMDとIntel（Vulkan）、Metal', 'LM Studio': 'NVIDIA、AMD（Vulkan、ROCm）、Apple Metal' },
          { '機能': 'MLX (Apple)', 'Jan': '実験的（macOS 14以降）', 'LM Studio': '対応' },
          { '機能': 'ローカルAPI', 'Jan': 'OpenAI・Anthropic形式、ポート1337', 'LM Studio': 'OpenAI・Anthropic形式、ポート1234' },
          { '機能': 'モデルの入手先', 'Jan': 'Hugging Face（アプリ内）', 'LM Studio': '組み込みストア' },
          { '機能': '拡張性', 'Jan': 'オープンソース / MCP / 拡張機能', 'LM Studio': 'MCPホスト / クローズドソース' },
          { '機能': '推奨対象', 'Jan': 'カスタマイズ / オープンソース', 'LM Studio': '使いやすさ / 洗練度' },
        ],
      },
      requirements: {
        title: 'ハードウェアと対応環境の要件は異なります',
        content: [
          '<strong>どちらもローカルモデルの実行にはApple Silicon搭載Macが必要で、Windowsではx64とARM64に対応します。</strong>JanはmacOS 13.6以降、LM StudioはmacOS 14以降が必要です。x64版Windowsでは、どちらもAVX2対応CPUが必要です。',
          'JanのドキュメントはMac向けにおおよそのメモリの目安を示しています。約30億パラメータのモデルには8GB、約7Bには16GB、約13Bには32GBです。LM Studioは16GB以上のRAMと、Windowsでは4GB以上の専用VRAMを推奨しています。WindowsとLinuxについて、Janのドキュメントは8GB以上のRAM（推奨16GB）と、GPUアクセラレーションには6GBのVRAMを挙げています。',
          'LinuxではJanがx64向けにFlathub、.deb、AppImageを提供します。LM Studioはx64とARM64向けのAppImageを提供し、Ubuntu 20.04以降が必要です。LM Studioには、GUIなしで動くバックグラウンドサービスのllmsterと、コマンドラインツールのlmsもあります。',
        ],
      },
      privacy: {
        title: 'どちらもオフラインで使えますが、通信の内容は異なります',
        content: [
          '<strong>ローカルモデルとのチャットはどちらのアプリでもコンピューター内にとどまりますが、通信がまったく発生しないわけではありません。</strong>モデルのダウンロードと更新確認にはインターネットを使います。',
          'Janが利用統計を送るのは許可した場合だけです。データはランダムなIDに紐づけられ、EU内のPostHogで処理されます。Janはチャットや入力内容を追跡しないと説明しています。クラウドモデル事業者を接続すると、メッセージはその事業者に送られます。',
          'LM Studioのプライバシーポリシーによると、アプリにテレメトリはありません。更新確認ではアプリのバージョン、OS、IPアドレスが送られ、モデル検索は匿名化して収集されます。任意のクラウドモデルとウェブ検索を使うと、リクエストはクラウドサービスに送られます。',
          '業務利用ではライセンスが異なります。Apache 2.0なら条件に従ってJanを改変し、再配布できます。LM Studioのアプリ利用規約は個人利用と社内業務での利用を認めていますが、ソフトウェアの改変やリバースエンジニアリング、第三者へのサービスとしての提供は認めていません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Janのリリース](https://github.com/janhq/jan/releases)',
          '[Janのライセンス（Apache 2.0）](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[JanのmacOS要件](https://docs.jan.ai/desktop/install/mac)',
          '[JanのWindows要件](https://docs.jan.ai/desktop/install/windows)',
          '[Janのプライバシー方針](https://docs.jan.ai/desktop/privacy)',
          '[JanのMLXエンジン](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[JanのローカルAPIサーバー](https://docs.jan.ai/desktop/api-server)',
          '[JanのCoworkプレビュー](https://docs.jan.ai/desktop/cowork)',
          '[LM Studio 0.4.31リリースノート](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[LM Studioアプリ利用規約](https://lmstudio.ai/app-terms)',
          '[LM Studioアプリのプライバシーポリシー](https://lmstudio.ai/app-privacy)',
          '[LM Studioのシステム要件](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studioのヘッドレスサービス](https://lmstudio.ai/docs/developer/core/headless)',
          '[LM Studio Bionicのドキュメント](https://lmstudio.ai/docs/bionic)',
          '[LM Studio Bionicの料金](https://lmstudio.ai/pricing)',
          '[Janの言語選択（バージョン0.8.8のソースコード）](https://github.com/janhq/jan/blob/v0.8.8/web-app/src/containers/LanguageSwitcher.tsx)',
          '[LM Studioの表示言語](https://lmstudio.ai/docs/app/user-interface/languages)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Jan vs LM Studio 詳細ガイド](/ja/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/ja/prompt-bites/ollama-vs-lm-studio)',
          '[Ollamaに最適なフロントエンド](/ja/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Jan vs LM Studioに関するよくある質問',
        faqs: [
          {
            q: 'Janは本当に無料ですか？',
            a: 'はい。JanはApache 2.0ライセンスのオープンソースで、無料でダウンロード・使用できます。完全なソースコードは<a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>で公開されています。ローカルモデルは無料で動作します。接続するクラウドモデルプロバイダーの料金は各社から請求されます。',
          },
          {
            q: 'LM Studioは業務でも無料で使えますか？',
            a: 'はい。LM Studioは個人利用でも業務利用でも無料で、ライセンスフォームは不要です（<a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>を参照）。Enterpriseなどの有料プランでは、SSOやモデル・MCPの制御が追加されます。アプリ利用規約が認めるのは個人利用と社内業務での利用で、第三者にサービスとして提供することは含まれません。',
          },
          {
            q: 'LM StudioはLinuxで動作しますか？',
            a: 'はい。LM StudioはLinux向けにx64とARM64のAppImageを提供しています（Ubuntu 20.04以降）。JanもLinuxで動作し、.deb、AppImage、Flathubのパッケージがあります。',
          },
          {
            q: 'JanとLM StudioはどちらもAMD GPUを使えますか？',
            a: 'はい。WindowsとLinuxでは、JanはAMD GPUにVulkanを使います。LM Studioはllama.cppのVulkanランタイムと、LinuxではROCm経由でAMD GPUに対応します。macOSでは両アプリともApple MetalがGPUアクセラレーションを担います。OSを問わずターミナルベースの代替を探すなら、<a href="/ja/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>をご覧ください。',
          },
          {
            q: 'Jan.aiとは何ですか？',
            a: 'Jan（<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>）はMenlo Researchが開発するオープンソースのデスクトップアプリで、LLMをローカルかつオフラインで実行します。OpenAI互換のローカルAPIサーバー、MCP対応、クラウドモデルへの任意接続を備えます。「Jan AI」と「Jan.ai」は同じアプリを指します。',
          },
          {
            q: 'LM Studio Bionicとは何ですか？',
            a: 'BionicはLM Studioの独立したエージェントアプリ（Mac・Windows・Linux対応）で、オープンモデルをコーディング、リサーチ、ファイル作業に使います。ローカルモデルはLM Studioのランタイムで実行し、LM Studioアカウント経由でクラウドモデルも利用できます。オープンソースとしては公開されておらず、LM Studioのチャットアプリの代わりにもなりません。2026年12月19日時点で、LM Studioの料金ページにはFreeプラン、月額20米ドルのBionic+、月額100米ドルのProが掲載されています。',
          },
          {
            q: 'どちらのアプリがモデルライブラリが大きいですか？',
            a: 'どちらのアプリも特定の形式や入手元に縛られません。LM Studioはワンクリックでダウンロードできる組み込みのモデル検索を備え、Janはアプリ内でHugging Faceからモデルをダウンロードします。どちらもGGUFモデルを実行できるため、同じGGUFファイルが両方で使えます。',
          },
          {
            q: 'JanとLM Studioは完全にオフラインで使えますか？',
            a: 'はい、モデルをダウンロードした後のローカルモデルとのチャットはオフラインで使えます。モデルのダウンロードと更新確認にはインターネットが必要で、クラウドモデルやウェブ検索は常にサービスへデータを送ります。',
          },
          {
            q: 'ローカルAPIはどちらが優れていますか？',
            a: 'どちらもOpenAI形式とAnthropic形式のリクエストを受け付けます。Janの既定ポートは1337で、APIキーは任意です。LM Studioはポート1234を使い、認証は初期状態でオフです。',
          },
          {
            q: 'JanとLM Studioは日本語で使えますか？',
            a: 'はい、どちらも画面表示を日本語に切り替えられます。Jan 0.8.8では「設定」>「全般」>「言語」で日本語を選びます。LM Studioは設定（macOSはCmd + ,、WindowsとLinuxはCtrl + ,）を開き、Preferences > Languageで切り替えます。LM Studioの翻訳はコミュニティの有志によるものです。メニューが日本語でも、回答の日本語の質は選ぶモデルによって変わります（2026年12月19日確認）。',
          },
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-zh.webp',
    title: 'Jan vs LM Studio：哪个更好？',
    seoTitle: 'Jan vs LM Studio 2026：该选哪个？',
    metaDescription: 'Jan（Apache 2.0，支持 MCP）与 LM Studio（精致界面、模型商店）对比：均免费、可离线，支持 Mac、Windows 和 Linux。要自定义选 Jan，要易用选 LM Studio。',
    leadAnswerBlock: '想改代码选 Jan，图省事选 LM Studio。两者都免费，可在 Apple Silicon Mac、Windows 和 Linux 上运行本地模型，下载模型后可离线使用。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    quickAnswerTop: {
      zh: {
        question: 'Jan vs LM Studio：哪个更好？',
        answer: 'Jan 是开源软件（Apache 2.0），支持 MCP 和扩展。LM Studio 是闭源免费软件，拥有更精致的界面和内置模型商店。两者都支持 Mac、Windows 和 Linux。需要自定义选 Jan，追求易用性选 LM Studio。',
        bullets: [
          'Jan：开源（Apache 2.0）、MCP、NVIDIA/AMD/Vulkan/Metal',
          'LM Studio：精致界面、内置模型商店、工作场景也免费',
          '两者均免费，下载模型后可离线运行，支持 Mac、Windows 和 Linux（Mac 需要 Apple Silicon）',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan 采用 Apache 2.0 许可证开源；LM Studio 闭源，但个人和工作场景均可免费使用',
          '两者都支持 Windows、macOS 和 Linux；在 Mac 上，两款应用运行本地模型都需要 Apple Silicon（Jan 自 0.8.5 版起不再在 Intel Mac 上运行本地模型）',
          '两者都可在 NVIDIA、AMD 和 Apple GPU 上加速，内置本地 API 服务器，并可完全离线运行本地模型',
          'LM Studio 内置模型商店，支持一键下载；Jan 在应用内从 Hugging Face 下载模型——选择取决于自定义能力还是精致程度',
          '最新版本：Jan 0.8.8（2026 年 10 月 28 日）和 LM Studio 0.4.31（2026 年 12 月 9 日）',
          '下载模型后两者都可离线聊天；下载和检查更新仍需联网，使用云端模型时您的输入会发送给服务商',
        ],
      },
      body1: {
        title: '开源 vs 易用性：权衡取舍',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '想要 Apache 2.0 开源代码，选 Jan；想要内置模型搜索和下载的精致闭源应用，选 LM Studio。',
          },
          {
            type: 'plain-terms',
            text: '两款应用都在您自己的电脑上运行 AI 模型。Jan 的代码任何人都能阅读和修改。LM Studio 不公开应用代码，但在其中查找和下载模型非常简单。',
          },
        ],
        content: [
          '<strong>Jan（[github.com/janhq/jan](https://github.com/janhq/jan)）采用 Apache 2.0 许可证开源——您可以阅读、fork 并修改代码。</strong> LM Studio（[lmstudio.ai](https://lmstudio.ai)）是闭源软件，按其使用条款，个人和工作场景均可免费使用。',
          'Jan 支持 MCP（Model Context Protocol）服务器和随附的扩展，并可用您自己的 API 密钥连接云端模型服务商，一个应用即可在本地模型和前沿模型之间切换。其 Cowork 功能可借助文件和命令处理任务，目前是预览版，仅包含在 Jan 的 nightly 版本中，稳定版不提供。LM Studio 自 0.3.17 版起即为 MCP 宿主。',
          'LM Studio 的主要优势在于精致：模型搜索、一键下载和聊天集中在同一界面。Jan 同样可在应用内从 Hugging Face 下载模型（Llama、Gemma、Qwen 等），因此两者都无需手动管理文件。',
          '对于想在应用之上进行二次开发的开发者，Jan 的开源代码库是重要优势。对其他人来说，选择取决于哪种工作流更符合日常使用。',
        ],
      },
      body2: {
        title: '哪款应用适合您的工作流',
        content: [
          '<strong>如果您想要可修改的开源应用，并需要 MCP、扩展以及 Vulkan 或 AMD 的灵活性，请使用 Jan。如果您想要精致的界面和内置模型商店，且无需自定义，请使用 LM Studio。</strong> 最新版本：Jan 0.8.8（2026 年 10 月 28 日）和 LM Studio 0.4.31（2026 年 12 月 9 日）。',
          '有关包含安装步骤和 API 详情的完整对比，请参阅 <a href="/zh/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">Jan vs LM Studio 深度指南</a>。',
        ],
        columns: ['功能', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { '功能': '许可证', 'Jan': 'Apache 2.0（开源）', 'LM Studio': '专有（免费）' },
          { '功能': '开发方', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { '功能': '最新版本', 'Jan': '0.8.8（2026 年 10 月 28 日）', 'LM Studio': '0.4.31（2026 年 12 月 9 日）' },
          { '功能': '操作系统支持', 'Jan': 'Mac（Apple Silicon）/ Windows / Linux（x64）', 'LM Studio': 'Mac（Apple Silicon）/ Windows / Linux（x64、ARM64）' },
          { '功能': '最低 macOS 版本', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { '功能': 'GPU 后端', 'Jan': 'NVIDIA（CUDA）、AMD 和 Intel（Vulkan）、Metal', 'LM Studio': 'NVIDIA、AMD（Vulkan、ROCm）、Apple Metal' },
          { '功能': 'MLX (Apple)', 'Jan': '实验性（macOS 14+）', 'LM Studio': '支持' },
          { '功能': '本地 API', 'Jan': 'OpenAI 与 Anthropic 格式，端口 1337', 'LM Studio': 'OpenAI 与 Anthropic 格式，端口 1234' },
          { '功能': '模型来源', 'Jan': 'Hugging Face（应用内）', 'LM Studio': '内置商店' },
          { '功能': '可扩展性', 'Jan': '开源 / MCP / 扩展', 'LM Studio': 'MCP 宿主 / 闭源' },
          { '功能': '最适合', 'Jan': '自定义 / 开源', 'LM Studio': '易用性 / 精致程度' },
        ],
      },
      requirements: {
        title: '两者的硬件与平台要求不同',
        content: [
          '<strong>两款应用运行本地模型都需要 Apple Silicon Mac，在 Windows 上都支持 x64 和 ARM64。</strong>Jan 需要 macOS 13.6 或更高版本，LM Studio 需要 macOS 14 或更高版本。在 x64 版 Windows 上，两者都需要支持 AVX2 的 CPU。',
          'Jan 的文档给出了 Mac 的大致内存参考：约 30 亿参数的模型需要 8 GB，约 7B 需要 16 GB，约 13B 需要 32 GB。LM Studio 建议至少 16 GB 内存，在 Windows 上建议至少 4 GB 专用显存。对于 Windows 和 Linux，Jan 文档列出至少 8 GB 内存（建议 16 GB），GPU 加速需要 6 GB 显存。',
          '在 Linux 上，Jan 为 x64 提供 Flathub、.deb 和 AppImage 安装包。LM Studio 为 x64 和 ARM64 提供 AppImage，需要 Ubuntu 20.04 或更高版本。LM Studio 还提供 llmster（无图形界面的后台服务）和命令行工具 lms。',
        ],
      },
      privacy: {
        title: '两者都可离线使用，但联网行为不同',
        content: [
          '<strong>在两款应用中，与本地模型的对话都保存在您的电脑上，但二者并非完全没有网络流量。</strong>下载模型和检查更新需要联网。',
          'Jan 只有在您同意后才发送使用统计：数据关联到随机 ID，由位于欧盟的 PostHog 处理，Jan 称不会追踪聊天和输入内容。如果您连接了云端模型服务商，您的消息会发送给该服务商。',
          'LM Studio 的隐私政策称该应用没有遥测。检查更新时会发送应用版本、操作系统和 IP 地址，模型搜索以匿名形式收集。可选的云端模型和网页搜索会将您的请求发送到云服务。',
          '工作使用时两者许可不同：Apache 2.0 允许您在其条件下修改和再分发 Jan。LM Studio 的应用条款允许个人和企业内部使用，但不允许修改或逆向工程该软件，也不允许将其作为服务提供给他人。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Jan 版本发布](https://github.com/janhq/jan/releases)',
          '[Jan 许可证（Apache 2.0）](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan 的 macOS 要求](https://docs.jan.ai/desktop/install/mac)',
          '[Jan 的 Windows 要求](https://docs.jan.ai/desktop/install/windows)',
          '[Jan 的隐私做法](https://docs.jan.ai/desktop/privacy)',
          '[Jan 的 MLX 引擎](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Jan 本地 API 服务器](https://docs.jan.ai/desktop/api-server)',
          '[Jan Cowork 预览版](https://docs.jan.ai/desktop/cowork)',
          '[LM Studio 0.4.31 发布说明](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[LM Studio 应用条款](https://lmstudio.ai/app-terms)',
          '[LM Studio 应用隐私政策](https://lmstudio.ai/app-privacy)',
          '[LM Studio 系统要求](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio 无界面服务](https://lmstudio.ai/docs/developer/core/headless)',
          '[LM Studio Bionic 文档](https://lmstudio.ai/docs/bionic)',
          '[LM Studio Bionic 定价](https://lmstudio.ai/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Jan vs LM Studio 深度指南](/zh/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/zh/prompt-bites/ollama-vs-lm-studio)',
          '[Ollama 最佳前端](/zh/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于 Jan vs LM Studio 的快速解答',
        faqs: [
          {
            q: 'Jan 真的免费吗？',
            a: '是的。Jan 采用 Apache 2.0 许可证开源，可免费下载和使用；完整源代码在 GitHub 上：<a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>。本地模型运行无需付费。您连接的云端模型提供商会自行收费。',
          },
          {
            q: 'LM Studio 工作中也能免费使用吗？',
            a: '可以。LM Studio 个人和工作使用均免费，无需填写许可表单（见 <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>）。Enterprise 等付费方案增加 SSO 以及模型和 MCP 管控。应用条款涵盖个人和企业内部使用，不包括将软件作为服务提供给第三方。',
          },
          {
            q: 'LM Studio 能在 Linux 上运行吗？',
            a: '能。LM Studio 提供 Linux 版（x64 和 ARM64，AppImage 格式，需要 Ubuntu 20.04 或更新版本）。Jan 也可在 Linux 上运行，提供 .deb、AppImage 和 Flathub 安装包。',
          },
          {
            q: 'Jan 和 LM Studio 都能使用 AMD GPU 吗？',
            a: '能。在 Windows 和 Linux 上，Jan 使用 Vulkan 支持 AMD GPU。LM Studio 通过其 llama.cpp Vulkan 运行时支持 AMD GPU，在 Linux 上还可通过 ROCm。在 macOS 上，两款应用均由 Apple Metal 负责 GPU 加速。如需适用于任意操作系统的终端方案，请参阅<a href="/zh/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>。',
          },
          {
            q: 'Jan.ai 是什么？',
            a: 'Jan（<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>）是 Menlo Research 推出的开源桌面应用，可在本地离线运行 LLM。它内置兼容 OpenAI 的本地 API 服务器，支持 MCP，并可选择连接云端模型。“Jan AI”和“Jan.ai”指的是同一个应用。',
          },
          {
            q: 'LM Studio Bionic 是什么？',
            a: 'Bionic 是 LM Studio 推出的独立智能体应用（支持 Mac、Windows 和 Linux），用开源模型处理编程、研究和文件工作。它通过 LM Studio 运行时运行本地模型，也可通过 LM Studio 账户使用云端模型。它并未以开源形式发布，也不会取代 LM Studio 聊天应用。LM Studio 定价页面列出 Free 方案、每月 20 美元的 Bionic+ 和每月 100 美元的 Pro（2026 年 12 月 18 日核对）。',
          },
          {
            q: '哪个应用的模型库更大？',
            a: '两款应用都不会把您锁定在某种格式或来源上。LM Studio 内置模型搜索和一键下载，Jan 在应用内从 Hugging Face 下载模型。两者都能运行 GGUF 模型，因此同一 GGUF 文件在两个应用中都可使用。',
          },
          {
            q: 'Jan 和 LM Studio 能完全离线使用吗？',
            a: '能，下载模型后与本地模型聊天可以离线进行。下载模型和检查更新需要联网，云端模型或网页搜索则始终会向服务发送数据。',
          },
          {
            q: '哪个的本地 API 更好？',
            a: '两者都接受 OpenAI 和 Anthropic 格式的请求。Jan 默认使用 1337 端口，API 密钥可选。LM Studio 使用 1234 端口，默认不启用身份验证。',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-pt.webp',
    title: 'Jan vs LM Studio: Qual é melhor?',
    seoTitle: 'Jan vs LM Studio 2026: qual app de IA local usar?',
    metaDescription: 'Jan (Apache 2.0, MCP) ou LM Studio (interface refinada, loja de modelos): ambos gratuitos e offline em Mac, Windows e Linux. Veja qual escolher.',
    leadAnswerBlock: 'Escolha Jan pelo código aberto e LM Studio pela facilidade. Ambos são grátis, rodam modelos locais offline após o download em Macs Apple Silicon, Windows e Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores escolhendo um aplicativo desktop para LLMs locais',
    parentArticle: '/local-llms/lm-studio-vs-jan-ai',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      pt: {
        question: 'Jan vs LM Studio: Qual é melhor?',
        answer: 'Jan é código aberto (Apache 2.0) com suporte a MCP e extensões. LM Studio é freeware de código fechado, com interface mais refinada e loja de modelos integrada. Ambos rodam em Mac, Windows e Linux. Para personalização, escolha Jan; para facilidade de uso, LM Studio.',
        bullets: [
          'Jan: código aberto (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: interface refinada, loja de modelos integrada, gratuito também no trabalho',
          'Ambos são gratuitos, funcionam offline depois de baixar o modelo e rodam em Mac, Windows e Linux (Macs precisam de Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan é código aberto (Apache 2.0); LM Studio é fechado, grátis em casa e no trabalho',
          'Ambos rodam em Windows, macOS e Linux; no Mac, os modelos locais exigem Apple Silicon nos dois apps (o Jan deixou de executar modelos locais em Macs Intel na versão 0.8.5)',
          'Ambos aceleram em GPUs NVIDIA, AMD e Apple, incluem servidor de API local e executam modelos locais totalmente offline',
          'LM Studio tem uma loja de modelos integrada com download em um clique; Jan baixa modelos do Hugging Face dentro do app — a escolha é entre personalização e refinamento',
          'Últimas versões: Jan 0.8.8 (28 de outubro de 2026) e LM Studio 0.4.31 (9 de dezembro de 2026)',
          'O chat offline funciona nos dois depois de baixar um modelo; downloads e verificações de atualização ainda usam a internet, e modelos em nuvem enviam seus prompts a um provedor',
        ],
      },
      body1: {
        title: 'O dilema: código aberto vs. refinamento',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Escolha o Jan se quiser código aberto sob Apache 2.0, e o LM Studio se quiser um app de código fechado refinado, com busca e download de modelos integrados.',
          },
          {
            type: 'plain-terms',
            text: 'Os dois apps executam um modelo de IA no seu próprio computador. No Jan, qualquer pessoa pode ler e modificar o código. O LM Studio não publica o código do app, mas nele é muito simples encontrar e baixar modelos.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan)) é código aberto sob a licença Apache 2.0 — você pode ler, fazer fork e modificar o código.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai)) é software de código fechado, gratuito em casa e no trabalho conforme seus termos de uso.',
          'O Jan oferece suporte a servidores MCP (Model Context Protocol) e a extensões incluídas, e conecta-se a provedores de modelos em nuvem com suas próprias chaves de API, de modo que um único app alterna entre modelos locais e de ponta. O recurso Cowork, que executa tarefas com arquivos e comandos, é uma prévia distribuída apenas nas versões nightly do Jan, não nas versões estáveis. O LM Studio é um host MCP desde a versão 0.3.17.',
          'A principal vantagem do LM Studio é o refinamento: busca de modelos, download em um clique e chat em uma só interface. O Jan também baixa modelos (Llama, Gemma, Qwen e outros) do Hugging Face dentro do app, então nenhum dos dois exige manipular arquivos manualmente.',
          'Para desenvolvedores que querem construir sobre a aplicação, a base de código aberto do Jan é uma vantagem significativa. Para todos os outros, a escolha depende de qual fluxo de trabalho combina com seu uso diário.',
        ],
      },
      body2: {
        title: 'Qual se adapta ao seu fluxo de trabalho',
        content: [
          '<strong>Use Jan se quiser um app de código aberto que você possa modificar, com MCP, extensões e flexibilidade de Vulkan ou AMD. Use LM Studio se quiser uma interface refinada com loja de modelos integrada e não precisar de personalização.</strong> Últimas versões: Jan 0.8.8 (28 de outubro de 2026) e LM Studio 0.4.31 (9 de dezembro de 2026).',
          'Para a comparação completa com etapas de configuração e detalhes da API, consulte o <a href="/pt/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">guia aprofundado Jan vs LM Studio</a>.',
        ],
        columns: ['Característica', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Característica': 'Licença', 'Jan': 'Apache 2.0 (código aberto)', 'LM Studio': 'Proprietário (gratuito)' },
          { 'Característica': 'Desenvolvedor', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { 'Característica': 'Versão mais recente', 'Jan': '0.8.8 (28 de outubro de 2026)', 'LM Studio': '0.4.31 (9 de dezembro de 2026)' },
          { 'Característica': 'Sistemas operacionais', 'Jan': 'Mac (Apple Silicon) / Windows / Linux (x64)', 'LM Studio': 'Mac (Apple Silicon) / Windows / Linux (x64, ARM64)' },
          { 'Característica': 'macOS mínimo', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { 'Característica': 'Backend GPU', 'Jan': 'NVIDIA (CUDA), AMD e Intel (Vulkan), Metal', 'LM Studio': 'NVIDIA, AMD (Vulkan, ROCm), Apple Metal' },
          { 'Característica': 'MLX (Apple)', 'Jan': 'Experimental (macOS 14+)', 'LM Studio': 'Compatível' },
          { 'Característica': 'API local', 'Jan': 'Estilo OpenAI e Anthropic, porta 1337', 'LM Studio': 'Estilo OpenAI e Anthropic, porta 1234' },
          { 'Característica': 'Origem dos modelos', 'Jan': 'Hugging Face, no app', 'LM Studio': 'Loja integrada' },
          { 'Característica': 'Extensibilidade', 'Jan': 'Código aberto / MCP / extensões', 'LM Studio': 'Host MCP / código fechado' },
          { 'Característica': 'Melhor para', 'Jan': 'Personalização / código aberto', 'LM Studio': 'Facilidade / refinamento' },
        ],
      },
      requirements: {
        title: 'Os requisitos de hardware e plataforma diferem',
        content: [
          '<strong>Os dois apps exigem um Mac Apple Silicon para modelos locais e rodam no Windows em x64 e ARM64.</strong> O Jan precisa do macOS 13.6 ou mais recente, e o LM Studio, do macOS 14 ou mais recente. No Windows x64, ambos precisam de uma CPU com AVX2.',
          'A documentação do Jan dá uma orientação aproximada de memória para Macs: 8 GB para modelos de cerca de 3 bilhões de parâmetros, 16 GB para cerca de 7B e 32 GB para cerca de 13B. O LM Studio recomenda pelo menos 16 GB de RAM e, no Windows, pelo menos 4 GB de VRAM dedicada. Para Windows e Linux, a documentação do Jan indica pelo menos 8 GB de RAM (16 GB recomendados) e 6 GB de VRAM para aceleração por GPU.',
          'No Linux, o Jan oferece pacotes Flathub, .deb e AppImage para x64. O LM Studio oferece um AppImage para x64 e ARM64 e exige Ubuntu 20.04 ou mais recente. O LM Studio também tem o llmster, um serviço em segundo plano sem interface gráfica, e a ferramenta de linha de comando lms.',
        ],
      },
      privacy: {
        title: 'Os dois funcionam offline, com acessos de rede diferentes',
        content: [
          '<strong>As conversas com modelos locais ficam no seu computador nos dois apps, mas nenhum deles está livre de tráfego de rede.</strong> Downloads de modelos e verificações de atualização usam a internet.',
          'O Jan só envia estatísticas de uso se você permitir: os dados são ligados a um ID aleatório e processados pelo PostHog na UE, e o Jan informa que conversas e prompts não são rastreados. Se você conectar um provedor de modelos em nuvem, suas mensagens vão para ele.',
          'A política de privacidade do LM Studio diz que o app não tem telemetria. A verificação de atualizações envia a versão do app, o sistema operacional e o endereço IP, e as buscas de modelos são coletadas de forma anonimizada. Modelos em nuvem e busca na web, opcionais, enviam suas solicitações a serviços em nuvem.',
          'Para uso profissional, as licenças diferem: a Apache 2.0 permite, sob suas condições, modificar e redistribuir o Jan. Os termos do app do LM Studio permitem uso pessoal e empresarial interno, mas não permitem modificar nem fazer engenharia reversa do software, ou oferecê-lo a terceiros como serviço.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Versões do Jan](https://github.com/janhq/jan/releases)',
          '[Licença do Jan (Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Requisitos do Jan no macOS](https://docs.jan.ai/desktop/install/mac)',
          '[Requisitos do Jan no Windows](https://docs.jan.ai/desktop/install/windows)',
          '[Abordagem de privacidade do Jan](https://docs.jan.ai/desktop/privacy)',
          '[Motor MLX do Jan](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Servidor de API local do Jan](https://docs.jan.ai/desktop/api-server)',
          '[Prévia do Cowork do Jan](https://docs.jan.ai/desktop/cowork)',
          '[Notas da versão 0.4.31 do LM Studio](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[Termos do app LM Studio](https://lmstudio.ai/app-terms)',
          '[Política de privacidade do app LM Studio](https://lmstudio.ai/app-privacy)',
          '[Requisitos de sistema do LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[Serviço sem interface do LM Studio](https://lmstudio.ai/docs/developer/core/headless)',
          '[Documentação do LM Studio Bionic](https://lmstudio.ai/docs/bionic)',
          '[Preços do LM Studio Bionic](https://lmstudio.ai/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Guia aprofundado Jan vs LM Studio](/pt/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/pt/prompt-bites/ollama-vs-lm-studio)',
          '[O melhor frontend para Ollama](/pt/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Jan vs LM Studio',
        faqs: [
          {
            q: 'O Jan é realmente gratuito?',
            a: 'Sim. O Jan é código aberto sob a licença Apache 2.0 e gratuito para baixar e usar; o código-fonte completo está no GitHub em <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>. Modelos locais rodam sem custo. Os provedores de modelos em nuvem aos quais você se conecta cobram por conta própria.',
          },
          {
            q: 'O LM Studio é gratuito para uso profissional?',
            a: 'Sim. O LM Studio é gratuito para uso pessoal e profissional, sem formulário de licença (veja <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>). Planos pagos como o Enterprise adicionam SSO e controle de modelos e MCP. Os termos do app cobrem uso pessoal e empresarial interno, não a oferta do software a terceiros como serviço.',
          },
          {
            q: 'O LM Studio funciona no Linux?',
            a: 'Sim. O LM Studio tem versão para Linux em x64 e ARM64, como AppImage (Ubuntu 20.04 ou mais recente). O Jan também roda no Linux, com pacotes .deb, AppImage e Flathub.',
          },
          {
            q: 'Tanto o Jan quanto o LM Studio podem usar GPUs AMD?',
            a: 'Sim. No Windows e no Linux, o Jan usa Vulkan para GPUs AMD. O LM Studio oferece suporte a GPUs AMD pelo runtime llama.cpp Vulkan e, no Linux, via ROCm. No macOS, o Apple Metal cuida da aceleração de GPU nos dois apps. Para uma alternativa em terminal em qualquer sistema, veja <a href="/pt/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>.',
          },
          {
            q: 'O que é o Jan.ai?',
            a: 'O Jan (<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>) é um app desktop de código aberto da Menlo Research que executa LLMs localmente e offline. Inclui servidor de API local compatível com OpenAI, suporte a MCP e conexões opcionais com modelos em nuvem. “Jan AI” e “Jan.ai” referem-se ao mesmo app.',
          },
          {
            q: 'O que é o LM Studio Bionic?',
            a: 'O Bionic é um app de agente separado do LM Studio, para Mac, Windows e Linux, que usa modelos abertos para programação, pesquisa e trabalho com arquivos. Executa modelos locais pelo runtime do LM Studio e pode usar modelos na nuvem por meio de uma conta LM Studio. Não é publicado como código aberto e não substitui o app de chat do LM Studio. A página de preços do LM Studio lista um plano Free, o Bionic+ por US$ 20 por mês e o Pro por US$ 100 por mês.',
          },
          {
            q: 'Qual app tem a maior biblioteca de modelos?',
            a: 'Nenhum dos dois apps prende você a um formato ou fonte. O LM Studio tem busca de modelos integrada com download em um clique, e o Jan baixa modelos do Hugging Face dentro do app. Ambos executam modelos GGUF, então os mesmos arquivos GGUF funcionam nos dois.',
          },
          {
            q: 'O Jan e o LM Studio funcionam totalmente offline?',
            a: 'Sim, para conversar com modelos locais depois de baixar um modelo. É preciso internet para baixar modelos e verificar atualizações, e modelos em nuvem ou a busca na web sempre enviam dados a um serviço.',
          },
          {
            q: 'Qual tem a melhor API local?',
            a: 'Os dois aceitam solicitações nos formatos OpenAI e Anthropic. O Jan usa por padrão a porta 1337, com chave de API opcional. O LM Studio usa a porta 1234, com autenticação desativada por padrão.',
          },
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-es.webp',
    title: 'Jan vs LM Studio: ¿cuál es mejor?',
    seoTitle: 'Jan vs LM Studio 2026: ¿qué app de IA local usar?',
    metaDescription: 'Jan (Apache 2.0, MCP) o LM Studio (interfaz pulida, tienda de modelos): ambos gratis y sin conexión en Mac, Windows y Linux. Descubre cuál elegir.',
    leadAnswerBlock: 'Elige Jan por el código abierto y LM Studio por facilidad. Ambas son gratis y ejecutan modelos locales sin conexión tras la descarga en Macs con Apple Silicon, Windows y Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermedio',
    audience: 'Desarrolladores eligiendo una app de escritorio para LLMs locales',
    parentArticle: '/local-llms/lm-studio-vs-jan-ai',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      es: {
        question: 'Jan vs LM Studio: ¿cuál es mejor?',
        answer: 'Jan es de código abierto (Apache 2.0) con soporte para MCP y extensiones. LM Studio es freeware de código cerrado, con una interfaz más pulida y una tienda de modelos integrada. Ambos funcionan en Mac, Windows y Linux. Para personalizar, elige Jan; para facilidad de uso, LM Studio.',
        bullets: [
          'Jan: código abierto (Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: interfaz pulida, tienda de modelos integrada, gratis también en el trabajo',
          'Ambos son gratuitos, funcionan sin conexión tras descargar el modelo y corren en Mac, Windows y Linux (los Mac necesitan Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan es de código abierto (Apache 2.0); LM Studio es cerrado, gratis en casa y en el trabajo',
          'Ambos funcionan en Windows, macOS y Linux; en Mac, los modelos locales requieren Apple Silicon en las dos apps (Jan dejó de ejecutar modelos locales en Macs Intel en la versión 0.8.5)',
          'Ambos aceleran en GPU NVIDIA, AMD y Apple, incluyen un servidor de API local y ejecutan modelos locales totalmente sin conexión',
          'LM Studio tiene una tienda de modelos integrada con descarga en un clic; Jan descarga modelos de Hugging Face dentro de la app — la elección es entre personalización y pulido',
          'Últimas versiones: Jan 0.8.8 (28 de octubre de 2026) y LM Studio 0.4.31 (9 de diciembre de 2026)',
          'El chat sin conexión funciona en ambas tras descargar un modelo; las descargas y la comprobación de actualizaciones siguen usando internet, y los modelos en la nube envían tus prompts a un proveedor',
        ],
      },
      body1: {
        title: 'El dilema: código abierto vs. pulido',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Elige Jan si quieres código abierto bajo Apache 2.0, y LM Studio si quieres una app de código cerrado pulida, con búsqueda y descarga de modelos integradas.',
          },
          {
            type: 'plain-terms',
            text: 'Las dos apps ejecutan un modelo de IA en tu propio ordenador. En Jan, cualquiera puede leer y modificar el código. LM Studio no publica el código de la app, pero encontrar y descargar modelos en ella es muy sencillo.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan)) es de código abierto con licencia Apache 2.0: puedes leer, hacer fork y modificar el código.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai)) es software de código cerrado, gratuito en casa y en el trabajo según sus términos de uso.',
          'Jan admite servidores MCP (Model Context Protocol) y extensiones incluidas, y se conecta a proveedores de modelos en la nube con tus propias claves de API, de modo que una sola app alterna entre modelos locales y de frontera. Su función Cowork, que realiza tareas con archivos y comandos, es una vista previa que solo se incluye en las versiones nightly de Jan, no en las estables. LM Studio es host de MCP desde la versión 0.3.17.',
          'La principal ventaja de LM Studio es el pulido: búsqueda de modelos, descarga en un clic y chat en una sola interfaz. Jan también descarga modelos (Llama, Gemma, Qwen y otros) de Hugging Face dentro de la app, así que ninguna de las dos exige manejar archivos a mano.',
          'Para desarrolladores que quieren construir sobre la aplicación, el código abierto de Jan es una ventaja significativa. Para todos los demás, la elección depende de qué flujo de trabajo encaja con tu uso diario.',
        ],
      },
      body2: {
        title: 'Cuál se adapta a tu flujo de trabajo',
        content: [
          '<strong>Usa Jan si quieres una app de código abierto que puedas modificar, con MCP, extensiones y flexibilidad de Vulkan o AMD. Usa LM Studio si quieres una interfaz pulida con tienda de modelos integrada y no necesitas personalización.</strong> Últimas versiones: Jan 0.8.8 (28 de octubre de 2026) y LM Studio 0.4.31 (9 de diciembre de 2026).',
          'Para la comparación completa con pasos de instalación y detalles de API, consulta la <a href="/es/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">guía en profundidad de Jan vs LM Studio</a>.',
        ],
        columns: ['Característica', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'Característica': 'Licencia', 'Jan': 'Apache 2.0 (código abierto)', 'LM Studio': 'Propietario (gratis)' },
          { 'Característica': 'Desarrollador', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { 'Característica': 'Última versión', 'Jan': '0.8.8 (28 de octubre de 2026)', 'LM Studio': '0.4.31 (9 de diciembre de 2026)' },
          { 'Característica': 'Sistemas operativos', 'Jan': 'Mac (Apple Silicon) / Windows / Linux (x64)', 'LM Studio': 'Mac (Apple Silicon) / Windows / Linux (x64, ARM64)' },
          { 'Característica': 'macOS mínimo', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { 'Característica': 'Backend GPU', 'Jan': 'NVIDIA (CUDA), AMD e Intel (Vulkan), Metal', 'LM Studio': 'NVIDIA, AMD (Vulkan, ROCm), Apple Metal' },
          { 'Característica': 'MLX (Apple)', 'Jan': 'Experimental (macOS 14+)', 'LM Studio': 'Compatible' },
          { 'Característica': 'API local', 'Jan': 'Estilo OpenAI y Anthropic, puerto 1337', 'LM Studio': 'Estilo OpenAI y Anthropic, puerto 1234' },
          { 'Característica': 'Origen de modelos', 'Jan': 'Hugging Face, en la app', 'LM Studio': 'Tienda integrada' },
          { 'Característica': 'Extensibilidad', 'Jan': 'Código abierto / MCP / extensiones', 'LM Studio': 'Host MCP / código cerrado' },
          { 'Característica': 'Ideal para', 'Jan': 'Personalización / código abierto', 'LM Studio': 'Facilidad / pulido' },
        ],
      },
      requirements: {
        title: 'Los requisitos de hardware y plataforma son distintos',
        content: [
          '<strong>Las dos apps requieren un Mac con Apple Silicon para modelos locales y funcionan en Windows en x64 y ARM64.</strong> Jan necesita macOS 13.6 o posterior y LM Studio, macOS 14 o posterior. En Windows x64, ambas necesitan una CPU con AVX2.',
          'La documentación de Jan ofrece una guía aproximada de memoria para Mac: 8 GB para modelos de unos 3.000 millones de parámetros, 16 GB para unos 7B y 32 GB para unos 13B. LM Studio recomienda al menos 16 GB de RAM y, en Windows, al menos 4 GB de VRAM dedicada. Para Windows y Linux, la documentación de Jan indica al menos 8 GB de RAM (16 GB recomendados) y 6 GB de VRAM para la aceleración por GPU.',
          'En Linux, Jan ofrece paquetes Flathub, .deb y AppImage para x64. LM Studio ofrece un AppImage para x64 y ARM64 y requiere Ubuntu 20.04 o posterior. LM Studio tiene además llmster, un servicio en segundo plano sin interfaz gráfica, y la herramienta de línea de comandos lms.',
        ],
      },
      privacy: {
        title: 'Ambas funcionan sin conexión, con accesos de red distintos',
        content: [
          '<strong>Las conversaciones con modelos locales se quedan en tu ordenador en las dos apps, pero ninguna está libre de tráfico de red.</strong> Las descargas de modelos y la comprobación de actualizaciones usan internet.',
          'Jan solo envía estadísticas de uso si lo permites: los datos se vinculan a un ID aleatorio y los procesa PostHog en la UE, y Jan indica que no rastrea las conversaciones ni los prompts. Si conectas un proveedor de modelos en la nube, tus mensajes van a ese proveedor.',
          'La política de privacidad de LM Studio dice que la app no tiene telemetría. La comprobación de actualizaciones envía la versión de la app, el sistema operativo y la dirección IP, y las búsquedas de modelos se recogen de forma anonimizada. Los modelos en la nube y la búsqueda web, opcionales, envían tus solicitudes a servicios en la nube.',
          'Para uso profesional, las licencias difieren: Apache 2.0 permite, bajo sus condiciones, modificar y redistribuir Jan. Los términos de la app de LM Studio permiten el uso personal y empresarial interno, pero no permiten modificar ni aplicar ingeniería inversa al software, ni ofrecerlo a terceros como servicio.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Versiones de Jan](https://github.com/janhq/jan/releases)',
          '[Licencia de Jan (Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Requisitos de Jan en macOS](https://docs.jan.ai/desktop/install/mac)',
          '[Requisitos de Jan en Windows](https://docs.jan.ai/desktop/install/windows)',
          '[Enfoque de privacidad de Jan](https://docs.jan.ai/desktop/privacy)',
          '[Motor MLX de Jan](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Servidor de API local de Jan](https://docs.jan.ai/desktop/api-server)',
          '[Vista previa de Cowork de Jan](https://docs.jan.ai/desktop/cowork)',
          '[Notas de la versión 0.4.31 de LM Studio](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[Términos de la app LM Studio](https://lmstudio.ai/app-terms)',
          '[Política de privacidad de la app LM Studio](https://lmstudio.ai/app-privacy)',
          '[Requisitos del sistema de LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[Servicio sin interfaz de LM Studio](https://lmstudio.ai/docs/developer/core/headless)',
          '[Documentación de LM Studio Bionic](https://lmstudio.ai/docs/bionic)',
          '[Precios de LM Studio Bionic](https://lmstudio.ai/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Guía en profundidad de Jan vs LM Studio](/es/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio](/es/prompt-bites/ollama-vs-lm-studio)',
          '[El mejor frontend para Ollama](/es/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Jan vs LM Studio',
        faqs: [
          {
            q: '¿Es Jan realmente gratis?',
            a: 'Sí. Jan es de código abierto con licencia Apache 2.0 y gratis para descargar y usar; el código fuente completo está en GitHub: <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>. Los modelos locales funcionan sin costo. Los proveedores de modelos en la nube a los que te conectes cobran por su cuenta.',
          },
          {
            q: '¿LM Studio es gratis para uso profesional?',
            a: 'Sí. LM Studio es gratis para uso personal y profesional, sin formulario de licencia (ver <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>). Los planes de pago como Enterprise añaden SSO y control de modelos y MCP. Los términos de la app cubren el uso personal y empresarial interno, no ofrecer el software a terceros como servicio.',
          },
          {
            q: '¿LM Studio funciona en Linux?',
            a: 'Sí. LM Studio tiene versión para Linux en x64 y ARM64, como AppImage (Ubuntu 20.04 o posterior). Jan también funciona en Linux, con paquetes .deb, AppImage y Flathub.',
          },
          {
            q: '¿Pueden Jan y LM Studio usar GPU AMD?',
            a: 'Sí. En Windows y Linux, Jan usa Vulkan para las GPU AMD. LM Studio admite GPU AMD mediante su runtime llama.cpp Vulkan y, en Linux, mediante ROCm. En macOS, Apple Metal se encarga de la aceleración GPU en ambas apps. Para una alternativa de terminal en cualquier sistema, consulta <a href="/es/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>.',
          },
          {
            q: '¿Qué es Jan.ai?',
            a: 'Jan (<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>) es una app de escritorio de código abierto de Menlo Research que ejecuta LLM de forma local y sin conexión. Incluye un servidor de API local compatible con OpenAI, soporte para MCP y conexiones opcionales a modelos en la nube. «Jan AI» y «Jan.ai» se refieren a la misma app.',
          },
          {
            q: '¿Qué es LM Studio Bionic?',
            a: 'Bionic es una app de agente independiente de LM Studio, para Mac, Windows y Linux, que usa modelos abiertos para programación, investigación y trabajo con archivos. Ejecuta modelos locales con el runtime de LM Studio y puede usar modelos en la nube mediante una cuenta de LM Studio. No se publica como código abierto y no sustituye a la app de chat de LM Studio. La página de precios de LM Studio muestra un plan Free, Bionic+ a 20 US$ al mes y Pro a 100 US$ al mes.',
          },
          {
            q: '¿Qué app tiene la biblioteca de modelos más grande?',
            a: 'Ninguna de las dos apps te ata a un formato o a un origen. LM Studio tiene búsqueda de modelos integrada con descarga en un clic, y Jan descarga modelos de Hugging Face dentro de la app. Ambas ejecutan modelos GGUF, así que los mismos archivos GGUF funcionan en las dos.',
          },
          {
            q: '¿Jan y LM Studio funcionan totalmente sin conexión?',
            a: 'Sí, para chatear con modelos locales una vez descargado un modelo. Necesitas internet para descargar modelos y comprobar actualizaciones, y los modelos en la nube o la búsqueda web siempre envían datos a un servicio.',
          },
          {
            q: '¿Cuál tiene la mejor API local?',
            a: 'Ambas aceptan solicitudes en los formatos OpenAI y Anthropic. Jan usa por defecto el puerto 1337, con clave de API opcional. LM Studio usa el puerto 1234, con la autenticación desactivada por defecto.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-ar.webp',
    title: '⁨Jan⁩ مقابل ⁨LM Studio⁩: أيهما أفضل؟',
    seoTitle: 'Jan مقابل LM Studio 2026: أي تطبيق ذكاء اصطناعي محلي؟',
    metaDescription: 'مقارنة Jan (ترخيص Apache 2.0 مع MCP) وLM Studio (واجهة مصقولة ومتجر نماذج): كلاهما مجاني ويعمل دون إنترنت على Mac وWindows وLinux.',
    leadAnswerBlock: 'اختر Jan للكود المفتوح وLM Studio للسهولة. كلاهما مجاني، ويشغّل النماذج المحلية دون اتصال بعد التنزيل على أجهزة Mac بمعالج Apple Silicon وعلى Windows وLinux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يختارون تطبيق سطح مكتب لتشغيل النماذج اللغوية الكبيرة محلياً',
    parentArticle: '/local-llms/lm-studio-vs-jan-ai',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama'],
    is_living_page: false,
    quickAnswerTop: {
      ar: {
        question: '⁨Jan⁩ مقابل ⁨LM Studio⁩: أيهما أفضل؟',
        answer: 'Jan مفتوح المصدر (Apache 2.0) ويدعم MCP والإضافات. LM Studio برنامج مجاني مغلق المصدر بواجهة أكثر صقلاً ومتجر نماذج مدمج. كلاهما يعمل على Mac وWindows وLinux. للتخصيص اختر Jan، وللسهولة اختر LM Studio.',
        bullets: [
          'Jan: مفتوح المصدر (Apache 2.0)، MCP، دعم NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: واجهة مصقولة، متجر نماذج مدمج، مجاني للاستخدام المهني أيضاً',
          'كلاهما مجاني ويعمل دون اتصال بعد تنزيل النموذج على Mac وWindows وLinux (تحتاج أجهزة Mac إلى Apple Silicon)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan مفتوح المصدر بترخيص Apache 2.0؛ LM Studio مغلق المصدر لكنه مجاني للاستخدام الشخصي والمهني',
          'كلاهما يعمل على Windows وmacOS وLinux؛ وعلى Mac تحتاج النماذج المحلية إلى Apple Silicon في التطبيقين (توقف Jan عن تشغيل النماذج المحلية على أجهزة Intel منذ الإصدار 0.8.5)',
          'كلاهما يسرّع على وحدات NVIDIA وAMD وApple، ويتضمن خادم API محلياً، ويشغّل النماذج المحلية دون اتصال بالكامل',
          'LM Studio لديه متجر نماذج مدمج بتنزيل بنقرة واحدة؛ Jan ينزّل النماذج من Hugging Face داخل التطبيق — الاختيار بين التخصيص والصقل',
          'أحدث الإصدارات: Jan 0.8.8 (28 أكتوبر 2026) وLM Studio 0.4.31 (9 ديسمبر 2026)',
          'تعمل الدردشة دون اتصال في التطبيقين بعد تنزيل النموذج؛ أما التنزيلات وفحص التحديثات فتستخدم الإنترنت، والنماذج السحابية ترسل مدخلاتك إلى مزوّد',
        ],
      },
      body1: {
        title: 'المعضلة: مفتوح المصدر مقابل الصقل',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اختر Jan إذا أردت كوداً مفتوح المصدر بترخيص Apache 2.0، واختر LM Studio إذا أردت تطبيقاً مغلق المصدر مصقولاً مع بحث وتنزيل للنماذج مدمجين.',
          },
          {
            type: 'plain-terms',
            text: 'يشغّل التطبيقان نموذج ذكاء اصطناعي على حاسوبك. في Jan يستطيع أي شخص قراءة الكود وتعديله. ولا ينشر LM Studio كود التطبيق، لكن العثور على النماذج وتنزيلها فيه سهل جداً.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan)) مفتوح المصدر بترخيص Apache 2.0 — يمكنك قراءة الكود وعمل fork وتعديله.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai)) برنامج مغلق المصدر، مجاني للاستخدام الشخصي والمهني وفق شروط الاستخدام.',
          'يدعم Jan خوادم MCP (Model Context Protocol) وإضافات مضمّنة، ويتصل بمزوّدي النماذج السحابية بمفاتيح API الخاصة بك، فيتنقل تطبيق واحد بين النماذج المحلية والنماذج الرائدة. أما ميزة Cowork التي تنجز مهاماً باستخدام الملفات والأوامر فهي معاينة تتوفر فقط في إصدارات nightly من Jan وليست في الإصدارات المستقرة. ويعمل LM Studio مضيفاً لـ MCP منذ الإصدار 0.3.17.',
          'الميزة الرئيسية لـ LM Studio هي الصقل: البحث عن النماذج والتنزيل بنقرة واحدة والدردشة في واجهة واحدة. كما ينزّل Jan النماذج (Llama وGemma وQwen وغيرها) من Hugging Face داخل التطبيق، فلا يتطلب أي منهما التعامل اليدوي مع الملفات.',
          'للمطورين الراغبين في البناء فوق التطبيق، يمثل الكود المفتوح لـ Jan ميزة مهمة. أما لغيرهم، فيعتمد الاختيار على سير العمل الأنسب لاستخدامك اليومي.',
        ],
      },
      body2: {
        title: 'أيهما يناسب سير عملك',
        content: [
          '<strong>استخدم Jan إذا أردت تطبيقاً مفتوح المصدر يمكنك تعديله، مع MCP والإضافات ومرونة Vulkan وAMD. استخدم LM Studio إذا أردت واجهة مصقولة مع متجر نماذج مدمج ولا تحتاج إلى تخصيص.</strong> أحدث الإصدارات: Jan 0.8.8 (28 أكتوبر 2026) وLM Studio 0.4.31 (9 ديسمبر 2026).',
          'للمقارنة الكاملة مع خطوات التثبيت وتفاصيل API، راجع <a href="/ar/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">الدليل المعمّق لـ Jan مقابل LM Studio</a>.',
        ],
        columns: ['الميزة', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { 'الميزة': 'الترخيص', 'Jan': 'Apache 2.0 (مفتوح المصدر)', 'LM Studio': 'ملكية خاصة (مجاني)' },
          { 'الميزة': 'المطوّر', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { 'الميزة': 'أحدث إصدار', 'Jan': '0.8.8 (28 أكتوبر 2026)', 'LM Studio': '0.4.31 (9 ديسمبر 2026)' },
          { 'الميزة': 'أنظمة التشغيل', 'Jan': 'Mac (Apple Silicon)، Windows، Linux (x64)', 'LM Studio': 'Mac (Apple Silicon)، Windows، Linux (x64 وARM64)' },
          { 'الميزة': 'أدنى إصدار macOS', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { 'الميزة': 'خلفية GPU', 'Jan': 'NVIDIA (CUDA) وAMD وIntel (Vulkan) وMetal', 'LM Studio': 'NVIDIA وAMD (Vulkan وROCm) وApple Metal' },
          { 'الميزة': 'MLX (Apple)', 'Jan': 'تجريبي (macOS 14+)', 'LM Studio': 'مدعوم' },
          { 'الميزة': 'واجهة API المحلية', 'Jan': 'بصيغتي OpenAI وAnthropic، المنفذ 1337', 'LM Studio': 'بصيغتي OpenAI وAnthropic، المنفذ 1234' },
          { 'الميزة': 'مصدر النماذج', 'Jan': 'Hugging Face داخل التطبيق', 'LM Studio': 'متجر مدمج' },
          { 'الميزة': 'قابلية التوسع', 'Jan': 'مفتوح المصدر / MCP / إضافات', 'LM Studio': 'مضيف MCP / مغلق المصدر' },
          { 'الميزة': 'الأنسب لـ', 'Jan': 'التخصيص / المصدر المفتوح', 'LM Studio': 'السهولة / الصقل' },
        ],
      },
      requirements: {
        title: 'متطلبات العتاد والمنصات مختلفة',
        content: [
          '<strong>يحتاج التطبيقان إلى Mac بمعالج Apple Silicon لتشغيل النماذج المحلية، ويعملان على Windows بمعالجات x64 وARM64.</strong> يتطلب Jan نظام macOS 13.6 أو أحدث، ويتطلب LM Studio نظام macOS 14 أو أحدث. وعلى Windows x64 يحتاج كلاهما إلى معالج يدعم AVX2.',
          'تقدّم وثائق Jan إرشادات تقريبية للذاكرة على Mac: 8 جيجابايت لنماذج بنحو 3 مليارات معامل، و16 جيجابايت لنحو 7B، و32 جيجابايت لنحو 13B. ويوصي LM Studio بـ 16 جيجابايت من الذاكرة على الأقل، وبـ 4 جيجابايت من VRAM المخصصة على الأقل على Windows. بالنسبة إلى Windows وLinux تذكر وثائق Jan ذاكرة لا تقل عن 8 جيجابايت (ويُوصى بـ 16) و6 جيجابايت من VRAM لتسريع GPU.',
          'على Linux يوفر Jan حزم Flathub و‎.deb‎ وAppImage لمعالجات x64. ويوفر LM Studio حزمة AppImage لمعالجات x64 وARM64 ويتطلب Ubuntu 20.04 أو أحدث. ولدى LM Studio أيضاً llmster، وهي خدمة تعمل في الخلفية دون واجهة رسومية، وأداة سطر الأوامر lms.',
        ],
      },
      privacy: {
        title: 'كلاهما يعمل دون اتصال، مع اتصالات شبكة مختلفة',
        content: [
          '<strong>تبقى المحادثات مع النماذج المحلية على حاسوبك في التطبيقين، لكن أياً منهما لا يخلو من اتصالات الشبكة.</strong> يستخدم تنزيل النماذج وفحص التحديثات الإنترنت.',
          'لا يرسل Jan إحصاءات الاستخدام إلا إذا سمحت بذلك: ترتبط البيانات بمعرّف عشوائي وتعالجها PostHog داخل الاتحاد الأوروبي، ويذكر Jan أنه لا يتتبع المحادثات ولا المدخلات. وإذا ربطت مزوّد نماذج سحابية، تذهب رسائلك إليه.',
          'تذكر سياسة خصوصية LM Studio أن التطبيق لا يتضمن قياساً عن بُعد (telemetry). ويرسل فحص التحديثات إصدار التطبيق ونظام التشغيل وعنوان IP، وتُجمع عمليات البحث عن النماذج بصيغة مجهولة الهوية. أما النماذج السحابية والبحث على الويب، وهي اختيارية، فترسل طلباتك إلى خدمات سحابية.',
          'وتختلف التراخيص في الاستخدام المهني: يتيح لك Apache 2.0، وفق شروطه، تعديل Jan وإعادة توزيعه. أما شروط تطبيق LM Studio فتسمح بالاستخدام الشخصي والاستخدام الداخلي في العمل، ولا تسمح بتعديل البرنامج أو هندسته العكسية أو تقديمه للآخرين كخدمة.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[إصدارات Jan](https://github.com/janhq/jan/releases)',
          '[ترخيص Jan (Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[متطلبات Jan على macOS](https://docs.jan.ai/desktop/install/mac)',
          '[متطلبات Jan على Windows](https://docs.jan.ai/desktop/install/windows)',
          '[نهج الخصوصية في Jan](https://docs.jan.ai/desktop/privacy)',
          '[محرك MLX في Jan](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[خادم API المحلي في Jan](https://docs.jan.ai/desktop/api-server)',
          '[معاينة Cowork في Jan](https://docs.jan.ai/desktop/cowork)',
          '[ملاحظات إصدار LM Studio 0.4.31](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[شروط تطبيق LM Studio](https://lmstudio.ai/app-terms)',
          '[سياسة خصوصية تطبيق LM Studio](https://lmstudio.ai/app-privacy)',
          '[متطلبات نظام LM Studio](https://lmstudio.ai/docs/app/system-requirements)',
          '[خدمة LM Studio دون واجهة](https://lmstudio.ai/docs/developer/core/headless)',
          '[وثائق LM Studio Bionic](https://lmstudio.ai/docs/bionic)',
          '[أسعار LM Studio Bionic](https://lmstudio.ai/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[دليل معمّق لمقارنة Jan وLM Studio](/ar/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama مقابل LM Studio](/ar/prompt-bites/ollama-vs-lm-studio)',
          '[أفضل واجهة أمامية لـ Ollama](/ar/prompt-bites/best-frontend-for-ollama)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة حول Jan مقابل LM Studio',
        faqs: [
          {
            q: 'هل Jan مجاني فعلاً؟',
            a: 'نعم. Jan مفتوح المصدر بترخيص Apache 2.0 ومجاني للتنزيل والاستخدام؛ الكود المصدري الكامل على GitHub في <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>. تعمل النماذج المحلية دون أي تكلفة. أما مزوّدو النماذج السحابية الذين تتصل بهم فيحاسبونك بأنفسهم.',
          },
          {
            q: 'هل LM Studio مجاني للاستخدام في العمل؟',
            a: 'نعم. LM Studio مجاني للاستخدام الشخصي والمهني دون نموذج ترخيص (انظر <a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a>). تضيف الخطط المدفوعة مثل Enterprise تسجيل الدخول الموحد SSO والتحكم في النماذج وMCP. تشمل شروط التطبيق الاستخدام الشخصي والاستخدام الداخلي في العمل، لا تقديم البرنامج لأطراف ثالثة كخدمة.',
          },
          {
            q: 'هل يعمل LM Studio على Linux؟',
            a: 'نعم. يتوفر LM Studio لنظام Linux على x64 وARM64 بصيغة AppImage (Ubuntu 20.04 أو أحدث). كما يعمل Jan على Linux بحزم .deb وAppImage وFlathub.',
          },
          {
            q: 'هل يستطيع كل من Jan وLM Studio استخدام GPU من AMD؟',
            a: 'نعم. على Windows وLinux يستخدم Jan واجهة Vulkan لوحدات AMD. ويدعم LM Studio وحدات AMD عبر بيئة llama.cpp Vulkan، وعبر ROCm على Linux. على macOS يتولى Apple Metal تسريع GPU في التطبيقين. وللحصول على بديل يعمل من الطرفية على أي نظام، راجع <a href="/ar/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>.',
          },
          {
            q: 'ما هو Jan.ai؟',
            a: 'Jan (<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>) تطبيق سطح مكتب مفتوح المصدر من Menlo Research يشغّل نماذج LLM محلياً ودون اتصال. يتضمن خادم API محلياً متوافقاً مع OpenAI ودعماً لـ MCP واتصالاً اختيارياً بالنماذج السحابية. "Jan AI" و"Jan.ai" يشيران إلى التطبيق نفسه.',
          },
          {
            q: 'ما هو LM Studio Bionic؟',
            a: 'Bionic تطبيق وكيل مستقل من LM Studio لأنظمة Mac وWindows وLinux، يستخدم النماذج المفتوحة في البرمجة والبحث والعمل على الملفات. يشغّل النماذج المحلية عبر بيئة تشغيل LM Studio ويمكنه استخدام نماذج سحابية عبر حساب LM Studio. لم يُنشر كمصدر مفتوح، ولا يحل محل تطبيق الدردشة LM Studio. وتعرض صفحة أسعار LM Studio خطة Free، وBionic+ بسعر 20 دولاراً أمريكياً شهرياً، وPro بسعر 100 دولار أمريكي شهرياً.',
          },
          {
            q: 'أي تطبيق لديه مكتبة نماذج أكبر؟',
            a: 'لا يقيّدك أي من التطبيقين بصيغة أو مصدر واحد. يوفر LM Studio بحثاً مدمجاً عن النماذج مع تنزيل بنقرة واحدة، وينزّل Jan النماذج من Hugging Face داخل التطبيق. وكلاهما يشغّل نماذج GGUF، لذا تعمل ملفات GGUF نفسها في التطبيقين.',
          },
          {
            q: 'هل يعمل Jan وLM Studio دون اتصال بالكامل؟',
            a: 'نعم، في الدردشة مع النماذج المحلية بعد تنزيل النموذج. تحتاج إلى الإنترنت لتنزيل النماذج وفحص التحديثات، والنماذج السحابية أو البحث على الويب ترسل البيانات دائماً إلى خدمة.',
          },
          {
            q: 'أيهما يوفر واجهة API محلية أفضل؟',
            a: 'يقبل التطبيقان الطلبات بصيغتي OpenAI وAnthropic. يستخدم Jan المنفذ 1337 افتراضياً مع مفتاح API اختياري. ويستخدم LM Studio المنفذ 1234، والمصادقة معطّلة افتراضياً.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/jan-vs-lm-studio-overview-hero-ko.webp',
    title: 'Jan vs LM Studio: 어느 쪽이 더 낫습니까?',
    seoTitle: 'Jan vs LM Studio 2026: 무엇을 선택할까?',
    metaDescription: 'Jan(Apache 2.0, MCP)과 LM Studio(세련된 UI, 모델 스토어) 비교: 둘 다 무료·오프라인, Mac/Windows/Linux 지원. 무엇을 고를까요?',
    leadAnswerBlock: '코드를 바꾸려면 Jan, 편의성은 LM Studio를 선택하십시오. 둘 다 무료이고 Apple Silicon Mac, Windows, Linux에서 로컬 모델을 실행하며 다운로드 후에는 오프라인으로 작동합니다.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-19',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: '중급',
    audience: '로컬 LLM 데스크톱 앱을 선택하는 개발자',
    parentArticle: '/local-llms/lm-studio-vs-jan-ai',
    siblingBites: ['ollama-vs-lm-studio', 'best-frontend-for-ollama'],
    is_living_page: false,
    targetKeywords: [
      'Jan vs LM Studio 비교',
      'Jan LM Studio 차이점',
      '로컬 LLM 데스크톱 앱 추천',
      'Jan AI 사용법',
      'LM Studio 한국어',
    ],
    readTime: '3분 분량',
    quickAnswerTop: {
      ko: {
        question: 'Jan vs LM Studio: 어느 쪽이 더 낫습니까?',
        answer: 'Jan은 MCP와 확장 기능을 지원하는 오픈 소스(Apache 2.0)입니다. LM Studio는 더 세련된 UI와 내장 모델 스토어를 갖춘 비공개 소스 무료 소프트웨어입니다. 둘 다 Mac, Windows, Linux에서 실행됩니다. 커스터마이징에는 Jan, 사용 편의성에는 LM Studio를 선택하십시오.',
        bullets: [
          'Jan: 오픈 소스(Apache 2.0), MCP, NVIDIA/AMD/Vulkan/Metal',
          'LM Studio: 세련된 UI, 내장 모델 스토어, 업무용으로도 무료',
          '둘 다 무료이며 모델을 내려받은 뒤에는 오프라인으로 작동하고 Mac, Windows, Linux에서 실행됩니다(Mac은 Apple Silicon 필요)',
        ],
        updatedDate: '2026-12',
      },
    },
    schema: {
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/prompt-bites/jan-vs-lm-studio',
      'proficiencyLevel': '중급',
    },
    breadcrumbSchema: {
      items: [
        { position: 1, name: '홈', url: 'https://www.promptquorum.com/ko' },
        { position: 2, name: 'Prompt Bites', url: 'https://www.promptquorum.com/ko/prompt-bites' },
        { position: 3, name: 'Jan vs LM Studio 비교', url: 'https://www.promptquorum.com/ko/prompt-bites/jan-vs-lm-studio' },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Jan은 Apache 2.0 라이선스의 오픈 소스이며, LM Studio는 비공개 소스이지만 개인과 업무 모두 무료로 사용할 수 있습니다',
          '둘 다 Windows, macOS, Linux에서 실행됩니다. Mac에서는 두 앱 모두 로컬 모델에 Apple Silicon이 필요합니다(Jan은 0.8.5 버전부터 Intel Mac에서 로컬 모델을 실행하지 않습니다)',
          '둘 다 NVIDIA, AMD, Apple GPU에서 가속되고, 로컬 API 서버를 포함하며, 로컬 모델을 완전히 오프라인으로 실행할 수 있습니다',
          'LM Studio는 원클릭 다운로드가 가능한 내장 모델 스토어를 제공하고, Jan은 앱 안에서 Hugging Face의 모델을 내려받습니다. 선택 기준은 커스터마이징 대 세련미입니다',
          '최신 버전: Jan 0.8.8(2026년 10월 28일), LM Studio 0.4.31(2026년 12월 9일)',
          '모델을 내려받으면 두 앱 모두 오프라인으로 채팅할 수 있습니다. 다운로드와 업데이트 확인에는 인터넷을 사용하며, 클라우드 모델은 입력 내용을 제공업체로 보냅니다',
        ],
      },
      body1: {
        title: '오픈 소스 대 세련미: 핵심 트레이드오프',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Jan은 Apache 2.0 라이선스 오픈 소스 앱이며, LM Studio는 세련된 UI와 내장 모델 스토어를 제공하는 비공개 소스 소프트웨어입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Jan을 사용하면 소스 코드를 수정하고 MCP 서버로 도구를 추가할 수 있습니다. LM Studio는 앱 안에서 바로 GGUF 모델을 검색하고 다운로드할 수 있습니다.',
          },
        ],
        content: [
          '<strong>Jan ([github.com/janhq/jan](https://github.com/janhq/jan))은 Apache 2.0 라이선스의 오픈 소스입니다. 코드를 읽고, 포크하고, 수정할 수 있습니다.</strong> LM Studio ([lmstudio.ai](https://lmstudio.ai))는 비공개 소스 소프트웨어이며, 이용 약관에 따라 개인과 업무 모두 무료로 사용할 수 있습니다.',
          'Jan은 MCP(Model Context Protocol) 서버와 기본 포함 확장 기능을 지원하고, 사용자의 API 키로 클라우드 모델 제공업체에 연결되므로 하나의 앱에서 로컬 모델과 최신 모델을 오갈 수 있습니다. 파일과 명령을 사용해 작업을 처리하는 Cowork 기능은 미리 보기이며, 안정 버전이 아닌 Jan의 nightly 빌드에만 포함됩니다. LM Studio는 버전 0.3.17부터 MCP 호스트로 동작합니다.',
          'LM Studio의 주요 장점은 세련미입니다. 모델 검색, 원클릭 다운로드, 채팅을 하나의 화면에서 처리합니다. Jan도 앱 안에서 Hugging Face의 모델(Llama, Gemma, Qwen 등)을 내려받으므로, 어느 쪽도 파일을 수동으로 관리할 필요가 없습니다.',
          '앱 위에 무언가를 구축하려는 개발자에게 Jan의 오픈 소스 코드베이스는 중요한 이점입니다. 그 외의 사용자에게는 일상적인 사용 패턴에 맞는 워크플로우를 선택하는 것이 핵심입니다.',
        ],
      },
      body2: {
        title: '자신의 워크플로우에 맞는 선택',
        content: [
          '<strong>수정할 수 있는 오픈 소스 앱이 필요하고 MCP, 확장 기능, Vulkan 또는 AMD 유연성을 원한다면 Jan을 사용하십시오. 세련된 UI와 내장 모델 스토어를 원하고 커스터마이징이 필요 없다면 LM Studio를 사용하십시오.</strong> 최신 릴리스: Jan 0.8.8(2026년 10월 28일), LM Studio 0.4.31(2026년 12월 9일).',
          '설치 단계 및 API 세부 정보가 포함된 전체 비교는 <a href="/ko/local-llms/lm-studio-vs-jan-ai" class="text-primary hover:underline">Jan vs LM Studio 심층 가이드</a>를 참조하십시오.',
        ],
        columns: ['항목', '[Jan](https://jan.ai)', '[LM Studio](https://lmstudio.ai)'],
        rows: [
          { '항목': '라이선스', 'Jan': 'Apache 2.0 (오픈 소스)', 'LM Studio': '독점 (무료)' },
          { '항목': '개발사', 'Jan': 'Menlo Research', 'LM Studio': 'Element Labs, Inc.' },
          { '항목': '최신 릴리스', 'Jan': '0.8.8(2026년 10월 28일)', 'LM Studio': '0.4.31(2026년 12월 9일)' },
          { '항목': '운영 체제', 'Jan': 'Mac(Apple Silicon), Windows, Linux(x64)', 'LM Studio': 'Mac(Apple Silicon), Windows, Linux(x64, ARM64)' },
          { '항목': '최소 macOS', 'Jan': 'macOS 13.6+', 'LM Studio': 'macOS 14.0+' },
          { '항목': 'GPU 백엔드', 'Jan': 'NVIDIA(CUDA), AMD·Intel(Vulkan), Metal', 'LM Studio': 'NVIDIA, AMD(Vulkan, ROCm), Apple Metal' },
          { '항목': 'MLX (Apple)', 'Jan': '실험적(macOS 14 이상)', 'LM Studio': '지원' },
          { '항목': '로컬 API', 'Jan': 'OpenAI·Anthropic 형식, 포트 1337', 'LM Studio': 'OpenAI·Anthropic 형식, 포트 1234' },
          { '항목': '모델 출처', 'Jan': 'Hugging Face (앱 내)', 'LM Studio': '내장 스토어' },
          { '항목': '확장성', 'Jan': '오픈 소스 / MCP / 확장 기능', 'LM Studio': 'MCP 호스트 / 비공개 소스' },
          { '항목': '추천 대상', 'Jan': '커스터마이징 / 오픈 소스', 'LM Studio': '편의성 / 세련미' },
        ],
      },
      requirements: {
        title: '하드웨어와 플랫폼 요구 사항은 서로 다릅니다',
        content: [
          '<strong>두 앱 모두 로컬 모델에는 Apple Silicon Mac이 필요하며, Windows에서는 x64와 ARM64를 지원합니다.</strong> Jan은 macOS 13.6 이상, LM Studio는 macOS 14 이상이 필요합니다. x64 Windows에서는 두 앱 모두 AVX2를 지원하는 CPU가 필요합니다.',
          'Jan 문서는 Mac용 대략적인 메모리 기준을 안내합니다. 약 30억 매개변수 모델에는 8GB, 약 7B에는 16GB, 약 13B에는 32GB입니다. LM Studio는 최소 16GB RAM을, Windows에서는 최소 4GB 전용 VRAM을 권장합니다. Windows와 Linux의 경우 Jan 문서는 최소 8GB RAM(16GB 권장)과 GPU 가속용 6GB VRAM을 안내합니다.',
          'Linux에서 Jan은 x64용 Flathub, .deb, AppImage 패키지를 제공합니다. LM Studio는 x64와 ARM64용 AppImage를 제공하며 Ubuntu 20.04 이상이 필요합니다. LM Studio에는 그래픽 인터페이스 없이 동작하는 백그라운드 서비스 llmster와 명령줄 도구 lms도 있습니다.',
        ],
      },
      privacy: {
        title: '두 앱 모두 오프라인으로 작동하지만 네트워크 호출은 다릅니다',
        content: [
          '<strong>로컬 모델과의 대화는 두 앱 모두에서 사용자의 컴퓨터에 남지만, 어느 쪽도 네트워크 트래픽이 전혀 없는 것은 아닙니다.</strong> 모델 다운로드와 업데이트 확인에는 인터넷을 사용합니다.',
          'Jan은 사용자가 허용한 경우에만 사용 통계를 보냅니다. 데이터는 임의의 ID에 연결되어 EU의 PostHog에서 처리되며, Jan은 대화와 프롬프트를 추적하지 않는다고 밝힙니다. 클라우드 모델 제공업체를 연결하면 메시지는 해당 업체로 전송됩니다.',
          'LM Studio의 개인정보 처리방침에 따르면 앱에는 원격 측정(telemetry)이 없습니다. 업데이트 확인 시 앱 버전, 운영 체제, IP 주소가 전송되며, 모델 검색어는 익명화되어 수집됩니다. 선택 사항인 클라우드 모델과 웹 검색을 사용하면 요청이 클라우드 서비스로 전송됩니다.',
          '업무용으로 사용할 때는 라이선스가 다릅니다. Apache 2.0은 조건에 따라 Jan의 수정과 재배포를 허용합니다. LM Studio의 앱 약관은 개인 용도와 사내 업무 용도를 허용하지만, 소프트웨어의 수정이나 리버스 엔지니어링, 타인에게 서비스 형태로 제공하는 것은 허용하지 않습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Jan 릴리스](https://github.com/janhq/jan/releases)',
          '[Jan 라이선스(Apache 2.0)](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan의 macOS 요구 사항](https://docs.jan.ai/desktop/install/mac)',
          '[Jan의 Windows 요구 사항](https://docs.jan.ai/desktop/install/windows)',
          '[Jan의 개인정보 보호 방식](https://docs.jan.ai/desktop/privacy)',
          '[Jan의 MLX 엔진](https://docs.jan.ai/desktop/local-engine/mlx)',
          '[Jan 로컬 API 서버](https://docs.jan.ai/desktop/api-server)',
          '[Jan Cowork 미리 보기](https://docs.jan.ai/desktop/cowork)',
          '[LM Studio 0.4.31 릴리스 노트](https://lmstudio.ai/changelog/lmstudio/lmstudio-v0.4.31)',
          '[LM Studio 앱 약관](https://lmstudio.ai/app-terms)',
          '[LM Studio 앱 개인정보 처리방침](https://lmstudio.ai/app-privacy)',
          '[LM Studio 시스템 요구 사항](https://lmstudio.ai/docs/app/system-requirements)',
          '[LM Studio 헤드리스 서비스](https://lmstudio.ai/docs/developer/core/headless)',
          '[LM Studio Bionic 문서](https://lmstudio.ai/docs/bionic)',
          '[LM Studio Bionic 요금](https://lmstudio.ai/pricing)',
          '[Jan 언어 선택(0.8.8 버전 소스 코드)](https://github.com/janhq/jan/blob/v0.8.8/web-app/src/containers/LanguageSwitcher.tsx)',
          '[LM Studio 표시 언어](https://lmstudio.ai/docs/app/user-interface/languages)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Jan vs LM Studio 자주 묻는 질문',
        faqs: [
          {
            q: 'Jan은 정말 무료입니까?',
            a: '예. Jan은 Apache 2.0 라이선스 오픈 소스이며 무료로 내려받아 사용할 수 있습니다. 전체 소스 코드는 GitHub의 <a href="https://github.com/janhq/jan" class="text-primary hover:underline">github.com/janhq/jan</a>에서 확인할 수 있습니다. 로컬 모델은 무료로 실행됩니다. 연결하는 클라우드 모델 제공업체는 자체적으로 요금을 청구합니다.',
          },
          {
            q: 'LM Studio는 업무용으로도 무료입니까?',
            a: '예. LM Studio는 개인과 업무 모두 무료이며 라이선스 신청서도 필요하지 않습니다(<a href="https://lmstudio.ai/blog/free-for-work" class="text-primary hover:underline">lmstudio.ai/blog/free-for-work</a> 참조). Enterprise 같은 유료 플랜은 SSO와 모델·MCP 관리 기능을 추가합니다. 앱 약관은 개인 용도와 사내 업무 용도를 다루며, 소프트웨어를 제3자에게 서비스로 제공하는 것은 포함하지 않습니다.',
          },
          {
            q: 'LM Studio는 Linux에서 작동합니까?',
            a: '예. LM Studio는 Linux용 x64와 ARM64 AppImage를 제공합니다(Ubuntu 20.04 이상). Jan도 Linux에서 실행되며 .deb, AppImage, Flathub 패키지를 제공합니다.',
          },
          {
            q: 'Jan과 LM Studio 모두 AMD GPU를 사용할 수 있습니까?',
            a: '예. Windows와 Linux에서 Jan은 AMD GPU에 Vulkan을 사용합니다. LM Studio는 llama.cpp Vulkan 런타임을 통해, 그리고 Linux에서는 ROCm을 통해 AMD GPU를 지원합니다. macOS에서는 두 앱 모두 Apple Metal이 GPU 가속을 처리합니다. 운영 체제에 관계없이 터미널 기반 대안을 찾는다면 <a href="/ko/prompt-bites/ollama-vs-lm-studio" class="text-primary hover:underline">Ollama vs LM Studio</a>를 참조하십시오.',
          },
          {
            q: 'Jan.ai란 무엇입니까?',
            a: 'Jan(<a href="https://jan.ai" class="text-primary hover:underline">jan.ai</a>)은 Menlo Research가 만든 오픈 소스 데스크톱 앱으로, LLM을 로컬에서 오프라인으로 실행합니다. OpenAI 호환 로컬 API 서버, MCP 지원, 선택적 클라우드 모델 연결을 포함합니다. "Jan AI"와 "Jan.ai"는 같은 앱을 가리킵니다.',
          },
          {
            q: 'LM Studio Bionic이란 무엇입니까?',
            a: 'Bionic은 LM Studio의 별도 에이전트 앱(Mac, Windows, Linux)으로, 오픈 모델을 코딩, 리서치, 파일 작업에 활용합니다. 로컬 모델은 LM Studio 런타임으로 실행하고, LM Studio 계정을 통해 클라우드 모델도 사용할 수 있습니다. 오픈 소스로 공개되지 않았으며 LM Studio 채팅 앱을 대체하지 않습니다. 2026년 12월 19일 기준 LM Studio 요금 페이지에는 Free 플랜, 월 20달러(USD)의 Bionic+, 월 100달러(USD)의 Pro가 안내되어 있습니다.',
          },
          {
            q: '어느 앱이 더 큰 모델 라이브러리를 제공합니까?',
            a: '어느 앱도 특정 형식이나 출처에 묶어 두지 않습니다. LM Studio는 원클릭 다운로드가 가능한 내장 모델 검색을 제공하고, Jan은 앱 안에서 Hugging Face의 모델을 내려받습니다. 둘 다 GGUF 모델을 실행하므로 같은 GGUF 파일을 두 앱에서 모두 사용할 수 있습니다.',
          },
          {
            q: 'Jan과 LM Studio는 완전히 오프라인으로 작동합니까?',
            a: '예, 모델을 내려받은 뒤 로컬 모델과 채팅할 때는 그렇습니다. 모델 다운로드와 업데이트 확인에는 인터넷이 필요하며, 클라우드 모델이나 웹 검색은 항상 서비스로 데이터를 보냅니다.',
          },
          {
            q: '어느 쪽의 로컬 API가 더 낫습니까?',
            a: '두 앱 모두 OpenAI 형식과 Anthropic 형식의 요청을 받습니다. Jan은 기본 포트 1337을 사용하며 API 키는 선택 사항입니다. LM Studio는 포트 1234를 사용하며 인증은 기본적으로 꺼져 있습니다.',
          },
          {
            q: 'Jan과 LM Studio는 한국어로 사용할 수 있습니까?',
            a: '예, 두 앱 모두 화면 언어를 한국어로 바꿀 수 있습니다. Jan 0.8.8에서는 ‘설정’ > ‘일반’ > ‘언어’에서 한국어를 선택합니다. LM Studio에서는 설정(macOS는 Cmd + , / Windows와 Linux는 Ctrl + ,)을 연 뒤 Preferences > Language에서 변경합니다. LM Studio의 번역은 커뮤니티 자원봉사자들이 제공합니다. 메뉴가 한국어여도 한국어 답변의 품질은 선택한 모델에 따라 달라집니다(2026년 12월 19일 확인).',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[Jan vs LM Studio 심층 가이드](/ko/local-llms/lm-studio-vs-jan-ai)',
          '[Ollama vs LM Studio 비교](/ko/prompt-bites/ollama-vs-lm-studio)',
          '[Ollama 최고의 프론트엔드](/ko/prompt-bites/best-frontend-for-ollama)',
        ],
      },
    },
  },
}
