// LLM Farm Review: Open-Source iOS/macOS GGUF Runtime — Currently Off the App Store
// Slug: llm-farm-review
// Companion to: pocketpal-ai-review, private-llm-review, enclave-ai-review, locally-ai-review,
// loci-ai-review-offline-local-ai, best-local-llm-apps-iphone-2026

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-en.webp',
    title: 'LLM Farm Review: Open-Source GGUF App, Off the App Store',
    seoTitle: 'LLM Farm Review: Open-Source iOS GGUF Runtime',
    intro:
      'LLM Farm is a free, MIT-licensed, open-source app for iOS and macOS that runs GGUF language models directly on the device via a Swift wrapper around [ggml](https://github.com/ggerganov/ggml) and llama.cpp. It was created by developer Artem Savkin (GitHub handle [guinmoon](https://github.com/guinmoon)) and first launched on the App Store in December 2023. LLM Farm cannot currently be installed from the App Store or TestFlight, and the project has had no update since January 30, 2026. This review covers what the app does, why it left the store according to the developer, what the source code says about its LoRA tools, how to build it yourself, and why it is not a fit for anyone who does not want to compile an iOS app.',
    metaDescription:
      'LLM Farm review: the MIT-licensed GGUF app for iOS and macOS is off the App Store. What the developer said, how to build it, and what LoRA does today.',
    twitterDescription:
      'LLM Farm review 2026: the open-source iOS/macOS GGUF app is off the App Store and buildable from source only. Developer statement, build steps, LoRA status.',
    audience:
      'Technically comfortable iOS and macOS users who want an open-source, on-device GGUF runtime and are willing to build the app from source.',
    readTime: '11 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm review',
    targetKeywords: [
      'llm farm review',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'run gguf models on iphone',
      'open source ios llm app',
      'llm farm alternative',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm is a free, open-source (MIT license) iOS and macOS app that runs GGUF language models on the device, and it currently cannot be installed from the App Store or TestFlight.** Built by developer Artem Savkin ([guinmoon](https://github.com/guinmoon) on GitHub), it has ${starsFor('en')('llm-farm')} GitHub stars. The project has had no update since January 30, 2026, so it may be unmaintained; check that before you rely on it. The developer [wrote on GitHub on November 19, 2025](https://github.com/guinmoon/LLMFarm/issues/132) that there were problems with the developer account and that the app would be uploaded again once a new one was created. Until then, the route is building it from source in Xcode.`,
    quickAnswerTop: {
      en: {
        question: 'Can I still install LLM Farm, and is it worth it?',
        answer:
          'Not from the App Store or TestFlight. The developer [stated on November 19, 2025](https://github.com/guinmoon/LLMFarm/issues/132) that there were problems with the developer account; no new store release has followed, and the project has had no update since January 30, 2026. You can build the open-source app in Xcode if you have a Mac and an Apple account. If you want something that installs with a tap, PocketPal AI, Private LLM or Locally AI are on the App Store.',
        bullets: [
          'Free and open source under the MIT license, developed by Artem Savkin ([guinmoon](https://github.com/guinmoon/LLMFarm) on GitHub).',
          'Not installable from the App Store or TestFlight; the developer cited problems with the developer account.',
          'No project update since January 30, 2026; the latest tagged release is 1.4.3 from January 27, 2025.',
          'LoRA fine-tuning, merging and adapter loading are commented out in the public source code.',
          'Runs GGUF models across 16+ architectures (LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek and more) with a ggml/llama.cpp-based engine.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is LLM Farm?', anchor: 'what-is-llm-farm' },
      { label: 'Who Built LLM Farm?', anchor: 'history-and-developer' },
      { label: 'Is LLM Farm Still on the App Store?', anchor: 'app-store-status' },
      { label: 'How to Get LLM Farm Today', anchor: 'getting-started' },
      { label: 'Which Models Does LLM Farm Support?', anchor: 'models-supported' },
      { label: 'Is LLM Farm Available on iPhone, iPad, and Mac?', anchor: 'platform-availability' },
      { label: 'How Much Does LLM Farm Cost?', anchor: 'pricing' },
      { label: 'What Features Does LLM Farm Have?', anchor: 'key-features' },
      { label: 'Does LoRA Fine-Tuning Work in LLM Farm?', anchor: 'lora-finetuning' },
      { label: 'What Hardware Do You Need?', anchor: 'hardware-requirements' },
      { label: 'Who Should Use LLM Farm', anchor: 'who-should-use' },
      { label: 'Who Should Not Use LLM Farm', anchor: 'who-should-not-use' },
      { label: 'LLM Farm vs. Alternatives', anchor: 'vs-alternatives' },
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
            text: 'LLM Farm is a free, open-source (MIT license) iOS and macOS app for running GGUF language models on-device, built by developer Artem Savkin, and it is currently off the App Store and TestFlight — the only way to get it today is to build it from source.',
          },
          {
            type: 'plain-terms',
            text: 'It is an app that would let you chat with an AI model running entirely on your iPhone or Mac, with no cloud server involved and the source code public — but you cannot currently download it from the App Store the normal way; you would have to compile it yourself using Apple\'s Xcode developer tool.',
          },
        ],
        items: [
          'Free and open source (MIT license); source code and issue tracker are public on [GitHub](https://github.com/guinmoon/LLMFarm).',
          'Built by developer Artem Savkin, working under the GitHub handle [guinmoon](https://github.com/guinmoon), first launched on the App Store in December 2023.',
          'The App Store listing is gone; the developer [cited problems with the developer account](https://github.com/guinmoon/LLMFarm/issues/132) and the README still says the app is "temporarily unavailable."',
          'Runs GGUF models via its own ggml/llama.cpp-based engine across 16+ model architectures, including LLaMA, Gemma, Qwen, Phi, Mixtral, and DeepSeek.',
          'The wiki describes LoRA loading, fine-tuning and merging, but that code is commented out in the public source.',
          'iOS (16+) and macOS (13+) only — no Android, Windows, or Linux release.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No app update since January 30, 2026. LLM Farm may be unmaintained: the last code change was on December 9, 2025 and the latest tagged release is 1.4.3 from January 27, 2025. Check the repository before relying on it.',
          },
          {
            type: 'note',
            text: 'This review is based on the public [GitHub repository](https://github.com/guinmoon/LLMFarm) (README, wiki, license, source code, issues and release history) and Apple\'s App Store listing status. PromptQuorum has not built or tested LLM Farm for this review; performance figures below are general local-LLM sizing guidance, not measurements of this app.',
          },
          {
            type: 'warning',
            text: 'LLM Farm cannot currently be installed from the App Store or TestFlight. The former listing at `apps.apple.com/app/llm-farm/id6461209867` no longer resolves. To run the app, you have to build it from source with Xcode and sign it with your own Apple account.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'What Is LLM Farm?',
        content: [
          '**LLM Farm is a mobile and desktop app that downloads open-weight language models in the GGUF format and runs them locally on an iPhone, iPad, or Mac, using a Swift wrapper (the developer\'s own [llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift) library) around [ggml](https://github.com/ggerganov/ggml) and llama.cpp as the inference engine.** The app itself is [MIT-licensed](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE), meaning the full source code is public and free to inspect, fork, or modify.',
          'LLM Farm supports many model architectures beyond the LLaMA family, including GPT-2, Starcoder, Falcon, MPT, Bloom, StableLM and RWKV, alongside multimodal vision-language models such as LLaVA and Moondream. Its wiki also describes LoRA tools; see the LoRA section below for what the current source code contains.',
        ],
        note: 'GGUF is a file format for packaging quantized open-weight language models so they can run efficiently on consumer hardware via runtimes like llama.cpp and ggml, instead of calling a cloud API for every response.',
      },
      history: {
        id: 'history-and-developer',
        title: 'Who Built LLM Farm?',
        content: [
          '**LLM Farm was created by developer Artem Savkin, who publishes under the GitHub username [guinmoon](https://github.com/guinmoon), and first appeared on the App Store on December 13, 2023.** The [LICENSE file in the repository](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) names Artem Savkin as the copyright holder, dated 2023.',
          `The project is maintained independently rather than by a funded company. The [GitHub repository](https://github.com/guinmoon/LLMFarm) was created in June 2023 and has ${starsFor('en')('llm-farm')} stars. The developer [wrote in July 2025](https://github.com/guinmoon/LLMFarm/issues/129) that the project was alive but slow for lack of time. The last code change was a llama.cpp update on December 9, 2025, followed by a README change on January 30, 2026. The latest tagged release is 1.4.3 from January 27, 2025.`,
        ],
        items: [
          'Developer: Artem Savkin (GitHub: [guinmoon](https://github.com/guinmoon)), working independently rather than as a company.',
          'App Store launch: December 13, 2023. GitHub repository created: June 14, 2023.',
          'License: MIT — permissive open source, free to use, fork, and modify. Copyright holder per the LICENSE file: Artem Savkin, 2023.',
          `${starsFor('en')('llm-farm')} GitHub stars and an issue tracker where store and TestFlight requests remain open.`,
          'Development pace: no update since January 30, 2026; no tagged release since version 1.4.3 (January 27, 2025).',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'Is LLM Farm Still on the App Store?',
        content: [
          '**No. LLM Farm is not currently available from the Apple App Store, and its TestFlight beta does not accept new testers.** The app was first published on December 13, 2023. The former listing at `apps.apple.com/app/llm-farm/id6461209867` no longer resolves.',
          'On [November 19, 2025 the developer wrote](https://github.com/guinmoon/LLMFarm/issues/132): "I have problems with my developer account, I will upload the app again as soon as I create a new one." No new store release has appeared since. The [README](https://github.com/guinmoon/LLMFarm) describes both TestFlight and App Store access as temporarily unavailable. An older wiki FAQ offered a manual `.ipa` build by email; PromptQuorum could not confirm that this still applies.',
        ],
        items: [
          'App Store: no listing; Apple\'s lookup service returns no result for the app.',
          'TestFlight: the [public invite link](https://testflight.apple.com/join/6SpPLIVM) says the beta is not accepting new testers.',
          'Reason given: problems with the developer account, per the developer\'s GitHub comment. The date of removal is not published.',
          'The old project domain llmfarm.space now shows a domain-for-sale page, so do not rely on older links to it.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get LLM Farm Today',
        content: [
          '**LLM Farm is not on the App Store, so running it means building the project from source with Xcode, which is a much higher bar than downloading an app.** The steps follow the project\'s [GitHub repository](https://github.com/guinmoon/LLMFarm) and the build configuration of its core library.',
        ],
        numberedItems: [
          {
            title: 'Install Xcode and an Apple developer account',
            whyItMatters: 'You need a Mac with Xcode installed and a free or paid Apple developer account to compile and sign the app for your own device. This is the main barrier for non-developers.',
          },
          {
            title: 'Clone the repository recursively',
            whyItMatters: 'Run `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm` — the `--recurse-submodules` flag is required because the underlying `llmfarm_core` inference library has been moved to a separate repository and is pulled in as a submodule.',
          },
          {
            title: 'Build the llama.cpp XCFramework',
            whyItMatters: 'The core library expects `llama.cpp/build-apple/llama.xcframework`, which is not committed. Run `build-xcframework.sh` inside `llmfarm_core.swift/llama.cpp`; it needs Xcode and CMake.',
          },
          {
            title: 'Open the project in Xcode and build it for your device',
            whyItMatters: 'Open the Xcode project file, select your device or the Mac target, set your own developer signing team, and build. This produces an app you can run on your own hardware, but not one you can distribute to others through the App Store.',
          },
          {
            title: 'Download a GGUF model and load it',
            whyItMatters: 'Once the app is running, add a GGUF model file (from Hugging Face or another source) and load it from the app\'s model management screen, then start chatting entirely on-device.',
          },
        ],
        note: 'This assumes familiarity with Xcode and code signing. With a free Apple account, [provisioning profiles expire after 7 days](https://developer.apple.com/support/compare-memberships/) and you have to rebuild. If you do not want that, use a tap-to-install app such as PocketPal AI or Private LLM.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Which Models Does LLM Farm Support?',
        itemHeadings: true,
        columns: ['Model family', 'Category', 'Notes'],
        rows: [
          {
            'Model family': 'LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, Yi, StableLM',
            'Category': 'Text generation',
            'Notes': 'Loaded as GGUF files via the app\'s ggml/llama.cpp-based engine',
          },
          {
            'Model family': 'GPT-2, Starcoder, Falcon, MPT, Bloom, RWKV, Mamba, GPTNeoX, PLaMo',
            'Category': 'Text generation (legacy / niche architectures)',
            'Notes': 'Older and niche architectures listed in the README',
          },
          {
            'Model family': 'LLaVA (1.5/1.6), BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream',
            'Category': 'Multimodal (vision-language)',
            'Notes': 'Image-plus-text input support, per the project README',
          },
          {
            'Model family': 'Any other GGUF or GGJTv3 model',
            'Category': 'Custom import',
            'Notes': 'GGUF requires the `.gguf` extension; the older GGJTv3 format requires `.bin`, per the project wiki',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'Is LLM Farm Available on iPhone, iPad, and Mac?',
        itemHeadings: true,
        columns: ['Platform', 'Availability', 'Notes'],
        rows: [
          {
            'Platform': 'iPhone / iPad',
            'Availability': 'Requires building from source via Xcode — not installable from the App Store at review time',
            'Notes': 'Minimum iOS version 16, per the project README; Metal acceleration is used for on-device inference.',
          },
          {
            'Platform': 'Mac',
            'Availability': 'Requires building from source via Xcode',
            'Notes': 'Minimum macOS version 13, per the project README; native macOS support alongside iOS/iPadOS is listed in the same codebase. The README says Metal does not work on Intel Macs.',
          },
          {
            'Platform': 'Android / Windows / Linux',
            'Availability': 'Not supported',
            'Notes': 'LLM Farm has no Android, Windows, or Linux release. Android users should look at RikkaHub, ChatterUI, or Maid instead.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'How Much Does LLM Farm Cost?',
        content: [
          '**LLM Farm itself is free and open source under the MIT license — there is no purchase price and no subscription for the app\'s code or its chat functionality.** PromptQuorum could not find any evidence of an in-app purchase, premium tier, or paid marketplace inside LLM Farm in the repository, wiki, or historical App Store listing text reviewed for this article.',
          'The real cost of using LLM Farm today is indirect: you need a Mac to build the app (Xcode is macOS-only), and depending on your Apple developer account type, either nothing (free personal-team signing, limited to your own devices for a rolling seven-day certificate) or the [Apple Developer Program](https://developer.apple.com/programs/) fee if you want a longer-lived signing certificate. Beyond that, downloaded GGUF model files consume device storage, typically several gigabytes per model, the same as with any other local-LLM app.',
        ],
        items: [
          '**App itself:** Free, MIT-licensed open source — no purchase price found for the code or its functionality.',
          '**In-app purchases:** None found in the sources reviewed for this article.',
          '**Build tooling:** Xcode is free but needs a Mac. A free Apple account signs builds that [expire after 7 days](https://developer.apple.com/support/compare-memberships/) (up to 3 apps per device); the Apple Developer Program costs [US$99 per year](https://developer.apple.com/programs/whats-included/) or the local-currency equivalent.',
          '**Storage cost:** Not monetary, but real — each downloaded GGUF model file consumes device storage, typically several gigabytes per model.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'What Features Does LLM Farm Have?',
        content: [
          '**Beyond running GGUF models locally, LLM Farm\'s feature set leans toward a local ML experimentation toolkit rather than a simple chat client, per its GitHub README and wiki.** These include:',
        ],
        items: [
          '**Broad architecture support.** The README lists more than 16 model architectures, including Starcoder, Falcon, MPT, Bloom, RWKV and GPTNeoX.',
          '**Multimodal (vision-language) models.** Support for LLaVA, BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, and Moondream lets the app process image-plus-text prompts, per the README.',
          '**Multiple sampling methods.** Temperature, Tail-Free Sampling (TFS), Locally Typical Sampling, Mirostat, Greedy, and Grammar-constrained sampling are all listed as supported options.',
          '**Grammar-constrained output.** Grammar sampling lets a model\'s output be constrained to a defined structure (such as valid JSON), useful for structured-output use cases.',
          '**Model setting templates and context restoration.** Saved configurations per model, and the ability to restore a conversation\'s context state rather than reprocessing it from scratch. The core library README marks context-state restore as not done.',
          '**Apple Shortcuts integration.** The app can be triggered from Apple\'s Shortcuts automation app, per the README.',
          '**Basic retrieval-augmented generation (RAG).** The README lists RAG capability, though the project\'s documentation does not detail its exact retrieval method or supported document formats in the material reviewed for this article.',
        ],
        note: 'Feature availability can change between builds, and because the app cannot currently be installed from the App Store, the version you build from source may not match every feature described in older App Store listing text. Check the [GitHub repository](https://github.com/guinmoon/LLMFarm) and its commit history for what is present in the current source.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'Does LoRA Fine-Tuning Work in LLM Farm?',
        content: [
          '**The project wiki describes LoRA adapter loading, fine-tuning and merging, but the public source code does not run them.** In the [core library](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) the fine-tune and export functions are commented out, and in [the model loader](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift) so is the code that applies an adapter. This also applies to the version pinned by release 1.4.3.',
          'The [wiki page](https://github.com/guinmoon/LLMFarm/wiki/lora) is still online and describes a `lora_adapters` folder, FineTune and Merge Lora menus, and training limited to about 3B-parameter models on iOS. The app\'s chat settings still list adapter files, and the fine-tune screens exist in the code but no menu opens them.',
        ],
        items: [
          'Do not choose LLM Farm for on-device fine-tuning unless you are ready to restore that code yourself.',
          'Adapter files can still be selected in chat settings, but the code that applies them is commented out.',
          'Wiki statement for the earlier implementation: memory mapping cannot be used with an adapter, so RAM use is higher.',
          'For a current fine-tuning workflow, train on a computer and load a merged GGUF model on the phone.',
        ],
        note: 'This is a reading of the public source code. PromptQuorum has not built the app, so it has not observed the behaviour at runtime.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'What Hardware Do You Need to Run LLM Farm?',
        content: [
          '**The model you choose, not the app itself, sets your real hardware floor — as general local-LLM sizing guidance, a quantized 2–4B parameter model needs roughly 3–4 GB of free RAM, while a 7–8B parameter model needs 8 GB or more.** This is standard GGUF hardware guidance, not an LLM Farm-specific benchmark; PromptQuorum has not independently measured LLM Farm\'s exact memory usage per model.',
          'On iPhone, iPad and Apple Silicon Macs, LLM Farm uses Metal acceleration for inference, which generally improves speed over CPU-only execution on Apple Silicon hardware. The app requires iOS 16 or macOS 13 as a minimum, per the project README, so older devices that cannot run those OS versions cannot run the app regardless of RAM.',
        ],
        items: [
          'Small models (2–4B parameters, quantized): usable on most recent iPhones and Macs with 4 GB+ of free RAM.',
          'Mid-size models (7–8B parameters, quantized): 8 GB or more of device RAM recommended for acceptable responsiveness.',
          'Larger than 3B parameters: the wiki says the Extended Virtual Addressing and increased memory limit entitlements are needed, or the app may crash.',
          'Minimum OS: iOS 16 or macOS 13, per the GitHub README.',
          'Storage: budget several gigabytes of free device storage per downloaded GGUF model file.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use LLM Farm',
        items: [
          '**Developers comfortable building an app from source in Xcode.** Since the App Store and TestFlight routes are currently closed, this is a hard requirement, not a nice-to-have.',
          '**Developers who want to study or restore the LoRA code.** The fine-tune and export sources are still in the repository, although they are commented out.',
          '**Users who want a wide choice of model architectures on a mobile device.** The README lists more than 16, including niche ones (RWKV, Mamba, GPTNeoX).',
          '**Users who want to inspect or modify the code themselves.** The MIT license permits forking and modification, and the codebase is a useful reference for understanding a Swift-based llama.cpp/ggml wrapper.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use LLM Farm',
        items: [
          '**Anyone who does not want to build an iOS or macOS app from source.** This is the biggest reason to skip LLM Farm: there is no App Store install and TestFlight takes no new testers.',
          '**Users who need Android, Windows, or Linux support.** LLM Farm is Apple-only; Android users should look at RikkaHub, ChatterUI, or Maid, and desktop non-Mac users should look at Ollama, LM Studio, or Jan AI.',
          '**Users who want a guaranteed, currently-installable app today.** PocketPal AI and Private LLM are both installable from the App Store right now without building anything.',
          '**Users who need a maintained app.** There has been no update since January 30, 2026 and no tagged release since January 2025.',
          '**Users who need support or a defined roadmap.** LLM Farm is maintained by one developer, who has not given a date for a return to the App Store.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm vs. Alternatives',
        itemHeadings: true,
        columns: ['App', 'License / cost', 'Platforms', 'Current install path'],
        rows: [
          {
            'App': 'LLM Farm',
            'License / cost': 'Free, open source (MIT)',
            'Platforms': 'iPhone/iPad, Mac',
            'Current install path': 'Build from source via Xcode only — App Store and TestFlight are closed',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'License / cost': 'Free, open source (MIT)',
            'Platforms': 'iPhone/iPad, Android',
            'Current install path': 'App Store and Google Play, tap-to-install',
          },
          {
            'App': '[Private LLM](/power-local-llm/private-llm-review)',
            'License / cost': 'Paid, one-time (US $4.99); closed source',
            'Platforms': 'iPhone/iPad/Mac (Apple only)',
            'Current install path': 'App Store, tap-to-install',
          },
          {
            'App': '[Locally AI](/power-local-llm/locally-ai-review)',
            'License / cost': 'Free; closed source',
            'Platforms': 'iPhone/iPad/Mac (Apple only)',
            'Current install path': 'App Store, tap-to-install',
          },
          {
            'App': '[Enclave AI](/power-local-llm/enclave-ai-review)',
            'License / cost': 'Free with paid tier; closed source',
            'Platforms': 'iPhone/iPad/Mac (Apple only)',
            'Current install path': 'App Store, tap-to-install',
          },
          {
            'App': 'Layla',
            'License / cost': 'Paid store app / free limited APK',
            'Platforms': 'Android and iOS, per [layla-network.ai](https://www.layla-network.ai)',
            'Current install path': 'App Store (US $19.99), Google Play or the developer\'s APK',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'License / cost': 'Free, open source',
            'Platforms': 'Android',
            'Current install path': 'Google Play or build from source',
          },
          {
            'App': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'License / cost': 'Free, open source (AGPL-3.0)',
            'Platforms': 'Android',
            'Current install path': 'Build from source or sideload a release APK',
          },
          {
            'App': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'License / cost': 'Free, open source',
            'Platforms': 'Android',
            'Current install path': 'GitHub releases or build from source',
          },
          {
            'App': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'License / cost': 'Free, open source',
            'Platforms': 'Android; iOS not yet available at review time',
            'Current install path': 'Google Play or the AnythingLLM Mobile site',
          },
        ],
        note: 'Availability changes often in this category. Check each project\'s own page before assuming a link or price is still current.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is LLM Farm still available?',
            a: 'Not as an installable app. The source code is public on GitHub, but there is no App Store listing, TestFlight takes no new testers, and the project has had no update since January 30, 2026. The only route is building it from source in Xcode.',
          },
          {
            q: 'Why was LLM Farm removed from the App Store?',
            a: 'The developer [wrote on November 19, 2025](https://github.com/guinmoon/LLMFarm/issues/132) that there were problems with the developer account and that the app would be uploaded again after a new account was created. Apple has not published a statement, and the removal date is not documented.',
          },
          {
            q: 'Is LLM Farm free?',
            a: 'Yes. LLM Farm is free and open source under the MIT license, and PromptQuorum found no evidence of an in-app purchase or paid tier in the sources reviewed. The practical cost is a Mac and Xcode to build it, plus an Apple developer account.',
          },
          {
            q: 'Who developed LLM Farm?',
            a: 'LLM Farm was created by developer Artem Savkin, who publishes under the GitHub username [guinmoon](https://github.com/guinmoon). It is maintained independently rather than by a company.',
          },
          {
            q: 'Is LLM Farm open source?',
            a: 'Yes, the full source code is published on [GitHub](https://github.com/guinmoon/LLMFarm) under the MIT license, a permissive license that allows free use, modification, and redistribution.',
          },
          {
            q: 'Can LLM Farm fine-tune models with LoRA?',
            a: 'Not with the public source code as it stands. The wiki describes LoRA loading, fine-tuning and merging, but the functions that do this are commented out in the core library. PromptQuorum has not built the app to observe this at runtime.',
          },
          {
            q: 'Does LLM Farm work on Android?',
            a: 'No. LLM Farm supports only iOS (16+) and macOS (13+), per its GitHub README. Android users should look at RikkaHub, ChatterUI, or Maid instead.',
          },
          {
            q: 'How do I install LLM Farm without the App Store?',
            a: 'Clone the [repository](https://github.com/guinmoon/LLMFarm) with `git clone --recurse-submodules`, build the llama.cpp XCFramework with `build-xcframework.sh` (needs Xcode and CMake), open the project in Xcode, sign it with your own Apple account and build it for your device.',
          },
          {
            q: 'How does LLM Farm compare to PocketPal AI or Private LLM?',
            a: 'PocketPal AI and LLM Farm are both free and MIT-licensed, but PocketPal AI installs from the App Store and Google Play and is actively updated, while LLM Farm has to be built from source and has had no update since January 30, 2026. Private LLM is paid and closed source. See the comparison table above.',
          },
          {
            q: 'Does LLM Farm work on iPad?',
            a: 'Yes, the project targets iPhone, iPad and Mac, with iOS 16 or macOS 13 as the stated minimum. There is no App Store install, so on an iPad you also have to build it from source in Xcode on a Mac.',
          },
          {
            q: 'Can I download LLM Farm as a TestFlight build or IPA?',
            a: 'Not from an official source PromptQuorum could confirm. The TestFlight invite takes no new testers and GitHub releases from version 1.0 on contain no app files. Be careful with IPA files from third-party sites: you cannot check what they contain.',
          },
          {
            q: 'Why does a model fail to load or crash in LLM Farm?',
            a: 'The project wiki names three causes: the wrong inference type in chat settings or an old model format (load error), too small a context size (eval error), and too little memory (crash). Try a smaller quantized model first.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LLM Farm is an open-source GGUF client with support for many model architectures, but it is hard to recommend today. It is off the App Store and TestFlight, the project has had no update since January 30, 2026, and the LoRA tools its wiki describes are commented out in the public source. It still makes sense for developers who want to read or modify a Swift llama.cpp wrapper. If you just want to chat privately on your phone, use an app you can install and that is still updated, such as PocketPal AI or Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LLM Farm on GitHub](https://github.com/guinmoon/LLMFarm) — source code, license (MIT), README, commit history, and star/fork counts referenced in this review.',
          '[LLM Farm LICENSE file](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — MIT license text and copyright holder (Artem Savkin, 2023).',
          '[LLM Farm wiki: FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — installation notes and supported file format details.',
          '[LLM Farm wiki: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — LoRA loading, fine-tuning, and merging documentation.',
          '[llmfarm_core.swift on GitHub](https://github.com/guinmoon/llmfarm_core.swift) — the underlying inference library referenced in this review.',
          '[GitHub release history for guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm/releases) — last tagged release (1.4.3, January 2025) referenced in this review.',
          '[GitHub issue #132: "Where is the app"](https://github.com/guinmoon/LLMFarm/issues/132): the developer\'s statement of November 19, 2025 about the developer account.',
          '[LLM Farm TestFlight invite](https://testflight.apple.com/join/6SpPLIVM): the beta does not accept new testers.',
          '[llmfarm_core.swift: LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) and [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift): the commented-out LoRA code.',
          '[Apple: compare memberships](https://developer.apple.com/support/compare-memberships/) and [Developer Program](https://developer.apple.com/programs/whats-included/): signing limits and the yearly fee.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the iOS roundup, comparing installable alternatives to LLM Farm.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source, tap-to-install alternative for iPhone, iPad, and Android.',
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid, closed-source, Apple-only alternative with a large curated model catalog.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — an Apple-only alternative with Siri and Shortcuts automation.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/power-local-llm/loci-ai-review-offline-local-ai) — a paid, closed-source, five-platform alternative with a curated model library.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farm Review (2026): Open-Source GGUF App, Off the App Store',
      description:
        'LLM Farm review: the MIT-licensed GGUF app for iOS and macOS is off the App Store. What the developer said, how to build it, and what LoRA does today.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'en',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'Technically comfortable iOS and macOS users evaluating open-source local AI apps' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'LoRA fine-tuning' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farm Review (2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-de.webp',
    title: 'LLM-Farm-Rezension: Open-Source-GGUF-App, nicht mehr im App Store',
    seoTitle: 'LLM-Farm-Rezension: Open-Source iOS GGUF Runtime',
    intro:
      'LLM Farm ist eine kostenlose, quelloffene App unter MIT-Lizenz für iOS und macOS, die GGUF-Sprachmodelle über einen Swift-Wrapper um [ggml](https://github.com/ggerganov/ggml) und llama.cpp direkt auf dem Gerät ausführt. Entwickelt hat sie Artem Savkin (auf GitHub [guinmoon](https://github.com/guinmoon)), der sie im Dezember 2023 erstmals im App Store veröffentlichte. Derzeit lässt sich LLM Farm weder aus dem App Store noch über TestFlight installieren, und das Projekt hat seit dem 30. Januar 2026 kein Update mehr erhalten. Diese Rezension zeigt, was die App kann, warum sie laut Entwickler aus dem Store verschwand, was der Quellcode über die LoRA-Werkzeuge verrät, wie Sie die App selbst bauen und für wen sie ungeeignet ist.',
    metaDescription:
      'LLM-Farm-Test: Die MIT-lizenzierte GGUF-App für iOS und macOS fehlt im App Store. Was der Entwickler sagt, wie man sie baut und was LoRA heute kann.',
    twitterDescription:
      'LLM-Farm-Rezension 2026: Die quelloffene GGUF-App für iOS und macOS fehlt im App Store. Aussage des Entwicklers, Build-Schritte und LoRA-Stand.',
    audience:
      'Technisch versierte iOS- und macOS-Nutzer, die eine quelloffene GGUF-Runtime auf dem Gerät möchten und bereit sind, die App selbst zu bauen.',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm Rezension',
    targetKeywords: [
      'llm farm test',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'gguf modelle auf dem iphone ausführen',
      'open source ios ki app',
      'llm farm alternative',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm ist eine kostenlose, quelloffene (MIT-Lizenz) App für iOS und macOS, die GGUF-Sprachmodelle auf dem Gerät ausführt, und sie lässt sich derzeit weder über den App Store noch über TestFlight installieren.** Entwickelt von Artem Savkin ([guinmoon](https://github.com/guinmoon) auf GitHub), hat das Projekt ${starsFor('de')('llm-farm')} GitHub-Sterne. Seit dem 30. Januar 2026 gab es kein Update, das Projekt wird also möglicherweise nicht mehr gepflegt. Prüfen Sie das, bevor Sie sich darauf verlassen. Der Entwickler [schrieb am 19. November 2025 auf GitHub](https://github.com/guinmoon/LLMFarm/issues/132), es gebe Probleme mit dem Entwicklerkonto; die App werde erneut hochgeladen, sobald ein neues Konto angelegt sei. Bis dahin bleibt nur der Eigenbau mit Xcode.`,
    quickAnswerTop: {
      de: {
        question: 'Kann ich LLM Farm noch installieren, und lohnt sich das?',
        answer:
          'Nicht über den App Store oder TestFlight. Der Entwickler [erklärte am 19. November 2025](https://github.com/guinmoon/LLMFarm/issues/132), es gebe Probleme mit dem Entwicklerkonto; seitdem ist keine neue Store-Version erschienen, und seit dem 30. Januar 2026 gab es kein Update. Mit Mac und Apple-Account können Sie die quelloffene App in Xcode selbst bauen. Wenn Sie per Fingertipp installieren möchten, finden Sie PocketPal AI, Private LLM oder Locally AI im App Store.',
        bullets: [
          'Kostenlos und quelloffen unter der MIT-Lizenz, entwickelt von Artem Savkin ([guinmoon](https://github.com/guinmoon/LLMFarm) auf GitHub).',
          'Nicht über App Store oder TestFlight installierbar; der Entwickler nannte Probleme mit dem Entwicklerkonto.',
          'Seit dem 30. Januar 2026 kein Projekt-Update; die letzte getaggte Version ist 1.4.3 vom 27. Januar 2025.',
          'LoRA-Finetuning, Zusammenführen und Laden von Adaptern sind im öffentlichen Quellcode auskommentiert.',
          'Führt GGUF-Modelle aus mehr als 16 Architekturen aus (LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek und weitere), mit einer ggml/llama.cpp-basierten Engine.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist LLM Farm?', anchor: 'what-is-llm-farm' },
      { label: 'Wer hat LLM Farm entwickelt?', anchor: 'history-and-developer' },
      { label: 'Ist LLM Farm noch im App Store?', anchor: 'app-store-status' },
      { label: 'So bekommen Sie LLM Farm heute', anchor: 'getting-started' },
      { label: 'Welche Modelle unterstützt LLM Farm?', anchor: 'models-supported' },
      { label: 'Ist LLM Farm für iPhone, iPad und Mac verfügbar?', anchor: 'platform-availability' },
      { label: 'Was kostet LLM Farm?', anchor: 'pricing' },
      { label: 'Welche Funktionen bietet LLM Farm?', anchor: 'key-features' },
      { label: 'Funktioniert LoRA-Finetuning in LLM Farm?', anchor: 'lora-finetuning' },
      { label: 'Welche Hardware brauchen Sie?', anchor: 'hardware-requirements' },
      { label: 'Für wen sich LLM Farm eignet', anchor: 'who-should-use' },
      { label: 'Für wen sich LLM Farm nicht eignet', anchor: 'who-should-not-use' },
      { label: 'LLM Farm im Vergleich zu Alternativen', anchor: 'vs-alternatives' },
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
            text: 'LLM Farm ist eine kostenlose, quelloffene (MIT-Lizenz) iOS- und macOS-App zum lokalen Ausführen von GGUF-Sprachmodellen, entwickelt von Artem Savkin — sie ist aktuell weder im App Store noch bei TestFlight verfügbar; der einzige Weg ist der Eigenbau aus dem Quellcode.',
          },
          {
            type: 'plain-terms',
            text: 'Es handelt sich um eine App, mit der man mit einem KI-Modell chatten könnte, das vollständig auf dem eigenen iPhone oder Mac läuft, ohne Cloud-Server und mit offenem Quellcode — allerdings lässt sie sich derzeit nicht auf normalem Weg aus dem App Store laden; man müsste sie selbst mit Apples Entwicklertool Xcode kompilieren.',
          },
        ],
        items: [
          'Kostenlos und quelloffen (MIT-Lizenz); Quellcode und Issue-Tracker sind öffentlich auf [GitHub](https://github.com/guinmoon/LLMFarm).',
          'Entwickelt von Artem Savkin, der unter dem GitHub-Namen [guinmoon](https://github.com/guinmoon) veröffentlicht — erstmals im Dezember 2023 im App Store erschienen.',
          'Der App-Store-Eintrag ist weg; der Entwickler [nannte Probleme mit dem Entwicklerkonto](https://github.com/guinmoon/LLMFarm/issues/132), und das README bezeichnet die App weiterhin als „vorübergehend nicht verfügbar“.',
          'Führt GGUF-Modelle über eine eigene ggml/llama.cpp-basierte Engine auf mehr als 16 Modellarchitekturen aus, darunter LLaMA, Gemma, Qwen, Phi, Mixtral und DeepSeek.',
          'Das Wiki beschreibt das Laden, Finetuning und Zusammenführen von LoRA, doch dieser Code ist im öffentlichen Quelltext auskommentiert.',
          'Nur iOS (16+) und macOS (13+) — kein Android, Windows oder Linux.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Seit dem 30. Januar 2026 kein App-Update. LLM Farm wird möglicherweise nicht mehr gepflegt: Die letzte Codeänderung stammt vom 9. Dezember 2025, die letzte getaggte Version ist 1.4.3 vom 27. Januar 2025. Prüfen Sie das Repository, bevor Sie sich darauf verlassen.',
          },
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf das öffentliche [GitHub-Repository](https://github.com/guinmoon/LLMFarm) (README, Wiki, Lizenz, Quellcode, Issues und Versionsverlauf) und den Status im Apple App Store. PromptQuorum hat LLM Farm für diese Rezension weder gebaut noch getestet; die Leistungsangaben unten sind allgemeine Richtwerte für lokale LLMs, keine Messungen dieser App.',
          },
          {
            type: 'warning',
            text: 'LLM Farm lässt sich derzeit weder aus dem App Store noch über TestFlight installieren. Der frühere Eintrag unter `apps.apple.com/app/llm-farm/id6461209867` ist nicht mehr erreichbar. Sie müssen die App aus dem Quellcode mit Xcode bauen und mit Ihrem eigenen Apple-Account signieren.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'Was ist LLM Farm?',
        content: [
          '**LLM Farm ist eine Mobil- und Desktop-App, die offene Sprachmodelle im GGUF-Format herunterlädt und lokal auf iPhone, iPad oder Mac ausführt — über einen Swift-Wrapper (die eigene Bibliothek des Entwicklers, [llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift)) rund um [ggml](https://github.com/ggerganov/ggml) und llama.cpp als Inferenz-Engine.** Die App selbst ist [MIT-lizenziert](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE), der vollständige Quellcode ist also öffentlich einsehbar, forkbar und veränderbar.',
          'LLM Farm unterstützt viele Modellarchitekturen jenseits der LLaMA-Familie, darunter GPT-2, Starcoder, Falcon, MPT, Bloom, StableLM und RWKV, dazu multimodale Vision-Language-Modelle wie LLaVA und Moondream. Das Wiki beschreibt außerdem LoRA-Werkzeuge; was der aktuelle Quellcode davon enthält, steht im LoRA-Abschnitt unten.',
        ],
        note: 'GGUF ist ein Dateiformat zum Verpacken quantisierter, offener Sprachmodelle, damit sie über Runtimes wie llama.cpp und ggml effizient auf Endgeräten laufen — statt für jede Antwort eine Cloud-API aufzurufen.',
      },
      history: {
        id: 'history-and-developer',
        title: 'Wer hat LLM Farm entwickelt?',
        content: [
          '**LLM Farm wurde von Artem Savkin entwickelt, der unter dem GitHub-Namen [guinmoon](https://github.com/guinmoon) veröffentlicht, und erschien erstmals am 13. Dezember 2023 im App Store.** Die [Lizenzdatei im Repository](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) nennt Artem Savkin als Urheberrechtsinhaber, datiert auf 2023.',
          `Das Projekt wird unabhängig gepflegt, nicht von einem finanzierten Unternehmen. Das [GitHub-Repository](https://github.com/guinmoon/LLMFarm) wurde im Juni 2023 angelegt und hat ${starsFor('de')('llm-farm')} Sterne. Der Entwickler [schrieb im Juli 2025](https://github.com/guinmoon/LLMFarm/issues/129), das Projekt lebe, komme aber aus Zeitmangel nur langsam voran. Die letzte Codeänderung war ein llama.cpp-Update am 9. Dezember 2025, danach folgte am 30. Januar 2026 eine README-Änderung. Die letzte getaggte Version ist 1.4.3 vom 27. Januar 2025.`,
        ],
        items: [
          'Entwickler: Artem Savkin (GitHub: [guinmoon](https://github.com/guinmoon)), arbeitet unabhängig statt als Unternehmen.',
          'App-Store-Start: 13. Dezember 2023. GitHub-Repository angelegt: 14. Juni 2023.',
          'Lizenz: MIT — permissive Open-Source-Lizenz, frei nutzbar, forkbar und veränderbar. Urheberrechtsinhaber laut Lizenzdatei: Artem Savkin, 2023.',
          `${starsFor('de')('llm-farm')} GitHub-Sterne und ein Issue-Tracker, in dem Anfragen zu Store und TestFlight offen sind.`,
          'Entwicklungstempo: seit dem 30. Januar 2026 kein Update; keine getaggte Version seit 1.4.3 (27. Januar 2025).',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'Ist LLM Farm noch im App Store?',
        content: [
          '**Nein. LLM Farm ist derzeit nicht im Apple App Store erhältlich, und die TestFlight-Beta nimmt keine neuen Tester auf.** Die App erschien erstmals am 13. Dezember 2023. Der frühere Eintrag unter `apps.apple.com/app/llm-farm/id6461209867` ist nicht mehr erreichbar.',
          'Am [19. November 2025 schrieb der Entwickler](https://github.com/guinmoon/LLMFarm/issues/132): „I have problems with my developer account, I will upload the app again as soon as I create a new one.“ Sinngemäß: Es gibt Probleme mit dem Entwicklerkonto, die App wird nach Anlage eines neuen Kontos wieder hochgeladen. Seither erschien keine neue Store-Version. Laut [README](https://github.com/guinmoon/LLMFarm) ist die App in TestFlight und App Store vorübergehend nicht verfügbar. Eine ältere Wiki-FAQ bot an, per E-Mail eine `.ipa` zu bauen; ob das noch gilt, konnte PromptQuorum nicht bestätigen.',
        ],
        items: [
          'App Store: kein Eintrag; Apples Abfragedienst liefert für die App kein Ergebnis.',
          'TestFlight: Der [öffentliche Einladungslink](https://testflight.apple.com/join/6SpPLIVM) meldet, dass die Beta keine neuen Tester aufnimmt.',
          'Genannter Grund: Probleme mit dem Entwicklerkonto laut GitHub-Kommentar des Entwicklers. Das Entfernungsdatum ist nicht veröffentlicht.',
          'Die alte Projektdomain llmfarm.space zeigt jetzt eine Verkaufsseite; verlassen Sie sich nicht auf ältere Links dorthin.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So bekommen Sie LLM Farm heute',
        content: [
          '**LLM Farm ist nicht im App Store, Sie müssen das Projekt also mit Xcode aus dem Quellcode bauen, was deutlich aufwendiger ist als ein App-Download.** Die Schritte folgen dem [GitHub-Repository](https://github.com/guinmoon/LLMFarm) und der Build-Konfiguration der Kernbibliothek.',
        ],
        numberedItems: [
          {
            title: 'Xcode und einen Apple-Entwickler-Account installieren',
            whyItMatters: 'Sie brauchen einen Mac mit installiertem Xcode sowie einen kostenlosen oder kostenpflichtigen Apple-Entwickler-Account, um die App zu kompilieren und für Ihr eigenes Gerät zu signieren. Das ist die größte Hürde für Nicht-Entwickler.',
          },
          {
            title: 'Repository rekursiv klonen',
            whyItMatters: 'Führen Sie `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm` aus — die Option `--recurse-submodules` ist erforderlich, da die zugrunde liegende Inferenz-Bibliothek `llmfarm_core` in ein separates Repository ausgelagert wurde und als Submodul eingebunden wird.',
          },
          {
            title: 'Das llama.cpp-XCFramework bauen',
            whyItMatters: 'Die Kernbibliothek erwartet `llama.cpp/build-apple/llama.xcframework`, das nicht eingecheckt ist. Führen Sie `build-xcframework.sh` in `llmfarm_core.swift/llama.cpp` aus; dafür sind Xcode und CMake nötig.',
          },
          {
            title: 'Projekt in Xcode öffnen und für Ihr Gerät bauen',
            whyItMatters: 'Öffnen Sie die Xcode-Projektdatei, wählen Sie Ihr Gerät oder das Mac-Ziel aus, hinterlegen Sie Ihr eigenes Entwickler-Signierteam und bauen Sie das Projekt. So erhalten Sie eine App, die auf Ihrer eigenen Hardware läuft — jedoch keine, die Sie über den App Store an andere weitergeben können.',
          },
          {
            title: 'GGUF-Modell herunterladen und laden',
            whyItMatters: 'Sobald die App läuft, fügen Sie eine GGUF-Modelldatei (von Hugging Face oder einer anderen Quelle) hinzu und laden sie über die Modellverwaltung der App — danach läuft der Chat vollständig auf dem Gerät.',
          },
        ],
        note: 'Vorausgesetzt werden Kenntnisse in Xcode und Code-Signierung. Mit kostenlosem Apple-Account [laufen Provisioning-Profile nach 7 Tagen ab](https://developer.apple.com/support/compare-memberships/), dann müssen Sie neu bauen. Wenn Sie das nicht möchten, nehmen Sie eine direkt installierbare App wie PocketPal AI oder Private LLM.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Welche Modelle unterstützt LLM Farm?',
        itemHeadings: true,
        columns: ['Modellfamilie', 'Kategorie', 'Hinweise'],
        rows: [
          {
            'Modellfamilie': 'LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, Yi, StableLM',
            'Kategorie': 'Textgenerierung',
            'Hinweise': 'Wird als GGUF-Datei über die ggml/llama.cpp-basierte Engine der App geladen',
          },
          {
            'Modellfamilie': 'GPT-2, Starcoder, Falcon, MPT, Bloom, RWKV, Mamba, GPTNeoX, PLaMo',
            'Kategorie': 'Textgenerierung (ältere / Nischen-Architekturen)',
            'Hinweise': 'Ältere und Nischen-Architekturen laut README',
          },
          {
            'Modellfamilie': 'LLaVA (1.5/1.6), BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream',
            'Kategorie': 'Multimodal (Vision-Language)',
            'Hinweise': 'Unterstützung für Bild-plus-Text-Eingaben laut Projekt-README',
          },
          {
            'Modellfamilie': 'Jedes andere GGUF- oder GGJTv3-Modell',
            'Kategorie': 'Individueller Import',
            'Hinweise': 'GGUF erfordert die Endung `.gguf`, das ältere GGJTv3-Format die Endung `.bin`, laut Projekt-Wiki',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'Ist LLM Farm für iPhone, iPad und Mac verfügbar?',
        itemHeadings: true,
        columns: ['Plattform', 'Verfügbarkeit', 'Hinweise'],
        rows: [
          {
            'Plattform': 'iPhone / iPad',
            'Verfügbarkeit': 'Erfordert Eigenbau per Xcode — zum Zeitpunkt dieser Rezension nicht im App Store installierbar',
            'Hinweise': 'Mindestens iOS 16 laut Projekt-README; für die Inferenz auf dem Gerät wird Metal-Beschleunigung genutzt.',
          },
          {
            'Plattform': 'Mac',
            'Verfügbarkeit': 'Erfordert Eigenbau per Xcode',
            'Hinweise': 'Mindestens macOS 13 laut Projekt-README; native macOS-Unterstützung neben iOS/iPadOS ist in derselben Codebasis vorhanden. Laut README funktioniert Metal nicht auf Intel-Macs.',
          },
          {
            'Plattform': 'Android / Windows / Linux',
            'Verfügbarkeit': 'Nicht unterstützt',
            'Hinweise': 'LLM Farm gibt es nicht für Android, Windows oder Linux. Android-Nutzer sollten stattdessen RikkaHub, ChatterUI oder Maid in Betracht ziehen.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Was kostet LLM Farm?',
        content: [
          '**LLM Farm selbst ist kostenlos und quelloffen unter der MIT-Lizenz — es gibt keinen Kaufpreis und kein Abo für den Code oder die Chat-Funktion der App.** PromptQuorum konnte in Repository, Wiki oder dem archivierten App-Store-Text weder einen In-App-Kauf noch eine Premium-Stufe oder einen kostenpflichtigen Marktplatz innerhalb von LLM Farm finden.',
          'Die eigentlichen Kosten für die Nutzung von LLM Farm heute sind indirekt: Sie brauchen einen Mac, um die App zu bauen (Xcode gibt es nur für macOS), und je nach Art Ihres Apple-Entwickler-Accounts entweder gar keine Kosten (kostenloses Personal-Team-Signieren, beschränkt auf eigene Geräte mit einem alle sieben Tage ablaufenden Zertifikat) oder die Gebühr des [Apple Developer Program](https://developer.apple.com/programs/) für ein länger gültiges Signierzertifikat. Darüber hinaus belegen heruntergeladene GGUF-Modelldateien Speicherplatz — typischerweise mehrere Gigabyte pro Modell, wie bei jeder anderen lokalen LLM-App auch.',
        ],
        items: [
          '**Die App selbst:** Kostenlos, MIT-lizenzierte Open-Source-Software — kein Kaufpreis für Code oder Funktionen gefunden.',
          '**In-App-Käufe:** In den für diesen Artikel geprüften Quellen keine gefunden.',
          '**Build-Werkzeuge:** Xcode ist kostenlos, braucht aber einen Mac. Mit kostenlosem Apple-Account laufen Builds [nach 7 Tagen ab](https://developer.apple.com/support/compare-memberships/) (bis zu 3 Apps pro Gerät); das Apple Developer Program kostet [99 US-Dollar pro Jahr](https://developer.apple.com/programs/whats-included/) bzw. den Gegenwert in Landeswährung.',
          '**Speicherkosten:** Nicht monetär, aber real — jede heruntergeladene GGUF-Modelldatei belegt Speicherplatz, typischerweise mehrere Gigabyte pro Modell.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Welche Funktionen bietet LLM Farm?',
        content: [
          '**Über das lokale Ausführen von GGUF-Modellen hinaus ist der Funktionsumfang von LLM Farm laut GitHub-README und Wiki eher der eines lokalen ML-Experimentierwerkzeugs als der eines einfachen Chat-Clients.** Dazu zählen:',
        ],
        items: [
          '**Breite Architekturunterstützung.** Die README nennt mehr als 16 Modellarchitekturen, darunter Starcoder, Falcon, MPT, Bloom, RWKV und GPTNeoX.',
          '**Multimodale (Vision-Language-)Modelle.** Unterstützung für LLaVA, BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL und Moondream ermöglicht laut README die Verarbeitung von Bild-plus-Text-Prompts.',
          '**Mehrere Sampling-Methoden.** Temperature, Tail-Free Sampling (TFS), Locally Typical Sampling, Mirostat, Greedy und grammatikbeschränktes Sampling werden als unterstützte Optionen aufgeführt.',
          '**Grammatikbeschränkte Ausgabe.** Grammar-Sampling erlaubt es, die Ausgabe eines Modells auf eine definierte Struktur (z. B. gültiges JSON) zu beschränken — nützlich für strukturierte Ausgaben.',
          '**Modell-Einstellungsvorlagen und Kontext-Wiederherstellung.** Gespeicherte Konfigurationen pro Modell sowie die Möglichkeit, den Kontextzustand einer Unterhaltung wiederherzustellen, statt ihn neu zu verarbeiten. Die README der Kernbibliothek führt die Wiederherstellung des Kontextzustands als nicht umgesetzt.',
          '**Apple-Shortcuts-Integration.** Die App lässt sich laut README aus Apples Shortcuts-Automatisierungsapp heraus auslösen.',
          '**Einfaches Retrieval-Augmented Generation (RAG).** Das README listet RAG-Fähigkeiten, dokumentiert aber in den für diesen Artikel geprüften Materialien nicht im Detail die genaue Retrieval-Methode oder unterstützte Dokumentformate.',
        ],
        note: 'Der Funktionsumfang kann sich zwischen Builds ändern, und da die App aktuell nicht über den App Store installierbar ist, entspricht die selbst gebaute Version möglicherweise nicht jeder Funktion aus älteren App-Store-Texten. Prüfen Sie das [GitHub-Repository](https://github.com/guinmoon/LLMFarm) und dessen Commit-Historie für den aktuellen Stand.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'Funktioniert LoRA-Finetuning in LLM Farm?',
        content: [
          '**Das Projekt-Wiki beschreibt das Laden, Finetuning und Zusammenführen von LoRA-Adaptern, doch der öffentliche Quellcode führt diese Funktionen nicht aus.** In der [Kernbibliothek](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) sind Finetuning- und Exportfunktion auskommentiert, ebenso im [Modell-Loader](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift) der Code, der einen Adapter anwendet. Das gilt auch für den Stand, den Version 1.4.3 verwendet.',
          'Die [Wiki-Seite](https://github.com/guinmoon/LLMFarm/wiki/lora) ist weiterhin online und beschreibt einen Ordner `lora_adapters`, die Menüs FineTune und Merge Lora sowie ein Training, das auf iOS auf Modelle mit etwa 3B Parametern begrenzt ist. Die Chat-Einstellungen listen weiterhin Adapterdateien, und die Finetuning-Ansichten sind im Code vorhanden, aber kein Menü öffnet sie.',
        ],
        items: [
          'Wählen Sie LLM Farm nicht für Finetuning auf dem Gerät, sofern Sie den Code nicht selbst wiederherstellen wollen.',
          'Adapterdateien lassen sich in den Chat-Einstellungen wählen, der Code zu ihrer Anwendung ist jedoch auskommentiert.',
          'Angabe im Wiki zur früheren Umsetzung: Mit Adapter ist kein Memory Mapping möglich, der RAM-Bedarf steigt.',
          'Für aktuelles Finetuning: am Computer trainieren und ein zusammengeführtes GGUF-Modell auf dem Telefon laden.',
        ],
        note: 'Dies beruht auf dem Lesen des öffentlichen Quellcodes. PromptQuorum hat die App nicht gebaut und das Verhalten nicht zur Laufzeit beobachtet.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'Welche Hardware brauchen Sie für LLM Farm?',
        content: [
          '**Das gewählte Modell, nicht die App selbst, bestimmt den tatsächlichen Hardware-Mindestbedarf — als allgemeine Richtwerte für lokale LLMs benötigt ein quantisiertes Modell mit 2–4 Milliarden Parametern etwa 3–4 GB freien Arbeitsspeicher, ein Modell mit 7–8 Milliarden Parametern 8 GB oder mehr.** Das sind allgemeine GGUF-Richtwerte, kein LLM-Farm-spezifischer Benchmark; PromptQuorum hat den genauen Speicherbedarf von LLM Farm pro Modell nicht selbst gemessen.',
          'Auf iPhone, iPad und Macs mit Apple Silicon nutzt LLM Farm Metal-Beschleunigung für die Inferenz, was die Geschwindigkeit gegenüber reiner CPU-Ausführung auf Apple-Silicon-Hardware in der Regel verbessert. Die App benötigt laut Projekt-README mindestens iOS 16 oder macOS 13 — ältere Geräte, die diese Betriebssystemversionen nicht ausführen können, können die App unabhängig vom RAM nicht nutzen.',
        ],
        items: [
          'Kleine Modelle (2–4 Mrd. Parameter, quantisiert): auf den meisten aktuellen iPhones und Macs mit 4 GB+ freiem RAM nutzbar.',
          'Mittelgroße Modelle (7–8 Mrd. Parameter, quantisiert): 8 GB oder mehr Geräte-RAM empfohlen für akzeptable Reaktionsgeschwindigkeit.',
          'Größer als 3B Parameter: Laut Wiki sind die Entitlements Extended Virtual Addressing und Increased Memory Limit nötig, sonst kann die App abstürzen.',
          'Mindest-Betriebssystem: iOS 16 oder macOS 13, laut GitHub-README.',
          'Speicherplatz: mehrere Gigabyte freier Gerätespeicher pro heruntergeladener GGUF-Modelldatei einplanen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich LLM Farm eignet',
        items: [
          '**Entwickler, die eine App aus dem Quellcode in Xcode bauen können.** Da App Store und TestFlight derzeit geschlossen sind, ist das eine harte Voraussetzung, kein „nice-to-have".',
          '**Entwickler, die den LoRA-Code studieren oder wiederherstellen möchten.** Die Quellen für Finetuning und Export liegen im Repository, sind aber auskommentiert.',
          '**Nutzer, die auf einem Mobilgerät viele Modellarchitekturen wollen.** Die README nennt mehr als 16, auch Nischen-Architekturen (RWKV, Mamba, GPTNeoX).',
          '**Nutzer, die den Code selbst einsehen oder verändern möchten.** Die MIT-Lizenz erlaubt Forken und Verändern, und die Codebasis ist eine nützliche Referenz, um einen Swift-basierten llama.cpp/ggml-Wrapper zu verstehen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen sich LLM Farm nicht eignet',
        items: [
          '**Alle, die keine iOS- oder macOS-App aus dem Quellcode bauen möchten.** Das ist der wichtigste Grund gegen LLM Farm: keine App-Store-Installation, und TestFlight nimmt keine neuen Tester auf.',
          '**Nutzer, die Android-, Windows- oder Linux-Unterstützung brauchen.** LLM Farm ist reine Apple-Software; Android-Nutzer sollten RikkaHub, ChatterUI oder Maid in Betracht ziehen, Desktop-Nutzer ohne Mac Ollama, LM Studio oder Jan AI.',
          '**Nutzer, die heute eine garantiert installierbare App wollen.** PocketPal AI und Private LLM lassen sich beide sofort aus dem App Store installieren, ohne etwas selbst zu bauen.',
          '**Nutzer, die eine gepflegte App brauchen.** Seit dem 30. Januar 2026 gab es kein Update und seit Januar 2025 keine getaggte Version.',
          '**Nutzer, die Support oder eine Roadmap brauchen.** LLM Farm wird von einem Entwickler gepflegt, der keinen Termin für eine Rückkehr in den App Store genannt hat.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm im Vergleich zu Alternativen',
        itemHeadings: true,
        columns: ['App', 'Lizenz / Kosten', 'Plattformen', 'Aktueller Installationsweg'],
        rows: [
          {
            'App': 'LLM Farm',
            'Lizenz / Kosten': 'Kostenlos, quelloffen (MIT)',
            'Plattformen': 'iPhone/iPad, Mac',
            'Aktueller Installationsweg': 'Nur Eigenbau per Xcode — App Store und TestFlight sind geschlossen',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Lizenz / Kosten': 'Kostenlos, quelloffen (MIT)',
            'Plattformen': 'iPhone/iPad, Android',
            'Aktueller Installationsweg': 'App Store und Google Play, direkt installierbar',
          },
          {
            'App': '[Private LLM](/de/power-local-llm/private-llm-review)',
            'Lizenz / Kosten': 'Einmalkauf (USA: 4,99 $); Closed Source',
            'Plattformen': 'iPhone/iPad/Mac (nur Apple)',
            'Aktueller Installationsweg': 'App Store, direkt installierbar',
          },
          {
            'App': '[Locally AI](/de/power-local-llm/locally-ai-review)',
            'Lizenz / Kosten': 'Kostenlos; Closed Source',
            'Plattformen': 'iPhone/iPad/Mac (nur Apple)',
            'Aktueller Installationsweg': 'App Store, direkt installierbar',
          },
          {
            'App': '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            'Lizenz / Kosten': 'Kostenlos mit kostenpflichtiger Stufe; Closed Source',
            'Plattformen': 'iPhone/iPad/Mac (nur Apple)',
            'Aktueller Installationsweg': 'App Store, direkt installierbar',
          },
          {
            'App': 'Layla',
            'Lizenz / Kosten': 'Kaufversion / kostenlose APK mit Limits',
            'Plattformen': 'Android und iOS, laut [layla-network.ai](https://www.layla-network.ai)',
            'Aktueller Installationsweg': 'App Store (USA: 19,99 $), Google Play oder APK des Entwicklers',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Lizenz / Kosten': 'Kostenlos, quelloffen',
            'Plattformen': 'Android',
            'Aktueller Installationsweg': 'Google Play oder Eigenbau',
          },
          {
            'App': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'Lizenz / Kosten': 'Kostenlos, quelloffen (AGPL-3.0)',
            'Plattformen': 'Android',
            'Aktueller Installationsweg': 'Eigenbau oder Sideload einer Release-APK',
          },
          {
            'App': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'Lizenz / Kosten': 'Kostenlos, quelloffen',
            'Plattformen': 'Android',
            'Aktueller Installationsweg': 'GitHub Releases oder Eigenbau',
          },
          {
            'App': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'Lizenz / Kosten': 'Kostenlos, quelloffen',
            'Plattformen': 'Android; iOS zum Zeitpunkt dieser Rezension noch nicht verfügbar',
            'Aktueller Installationsweg': 'Google Play oder die AnythingLLM-Mobile-Seite',
          },
        ],
        note: 'Die Verfügbarkeit ändert sich in dieser Kategorie häufig. Prüfen Sie die Seite des jeweiligen Projekts, bevor Sie Link oder Preis als aktuell annehmen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es LLM Farm noch?',
            a: 'Nicht als installierbare App. Der Quellcode liegt öffentlich auf GitHub, aber es gibt keinen App-Store-Eintrag, TestFlight nimmt keine neuen Tester auf, und seit dem 30. Januar 2026 gab es kein Update. Es bleibt nur der Eigenbau in Xcode.',
          },
          {
            q: 'Warum wurde LLM Farm aus dem App Store entfernt?',
            a: 'Der Entwickler [schrieb am 19. November 2025](https://github.com/guinmoon/LLMFarm/issues/132), es gebe Probleme mit dem Entwicklerkonto und die App werde nach Anlage eines neuen Kontos wieder hochgeladen. Von Apple gibt es keine veröffentlichte Erklärung, und das Entfernungsdatum ist nicht dokumentiert.',
          },
          {
            q: 'Ist LLM Farm kostenlos?',
            a: 'Ja. LLM Farm ist kostenlos und quelloffen unter der MIT-Lizenz, und PromptQuorum fand in den geprüften Quellen keinen Hinweis auf In-App-Käufe oder eine kostenpflichtige Stufe. Die praktischen Kosten sind ein Mac samt Xcode zum Bauen der App sowie ein Apple-Entwickler-Account.',
          },
          {
            q: 'Wer hat LLM Farm entwickelt?',
            a: 'LLM Farm wurde von Artem Savkin entwickelt, der unter dem GitHub-Namen [guinmoon](https://github.com/guinmoon) veröffentlicht. Es wird unabhängig gepflegt, nicht von einem Unternehmen.',
          },
          {
            q: 'Ist LLM Farm quelloffen?',
            a: 'Ja, der vollständige Quellcode ist auf [GitHub](https://github.com/guinmoon/LLMFarm) unter der MIT-Lizenz veröffentlicht — einer permissiven Lizenz, die freie Nutzung, Veränderung und Weitergabe erlaubt.',
          },
          {
            q: 'Kann LLM Farm Modelle mit LoRA feintunen?',
            a: 'Nicht mit dem öffentlichen Quellcode in seinem jetzigen Stand. Das Wiki beschreibt LoRA-Laden, Finetuning und Zusammenführen, aber die zuständigen Funktionen der Kernbibliothek sind auskommentiert. PromptQuorum hat die App nicht gebaut und das nicht zur Laufzeit beobachtet.',
          },
          {
            q: 'Funktioniert LLM Farm auf Android?',
            a: 'Nein. LLM Farm unterstützt laut GitHub-README nur iOS (16+) und macOS (13+). Android-Nutzer sollten stattdessen RikkaHub, ChatterUI oder Maid in Betracht ziehen.',
          },
          {
            q: 'Wie installiere ich LLM Farm ohne den App Store?',
            a: 'Klonen Sie das [Repository](https://github.com/guinmoon/LLMFarm) mit `git clone --recurse-submodules`, bauen Sie das llama.cpp-XCFramework mit `build-xcframework.sh` (Xcode und CMake nötig), öffnen Sie das Projekt in Xcode, signieren Sie es mit Ihrem Apple-Account und bauen Sie es für Ihr Gerät.',
          },
          {
            q: 'Wie schneidet LLM Farm im Vergleich zu PocketPal AI oder Private LLM ab?',
            a: 'PocketPal AI und LLM Farm sind beide kostenlos und MIT-lizenziert. PocketPal AI lässt sich jedoch aus App Store und Google Play installieren und wird laufend aktualisiert, LLM Farm muss aus dem Quellcode gebaut werden und hat seit dem 30. Januar 2026 kein Update. Private LLM ist kostenpflichtig und Closed Source. Siehe die Vergleichstabelle oben.',
          },
          {
            q: 'Läuft LLM Farm auf dem iPad?',
            a: 'Ja, das Projekt zielt auf iPhone, iPad und Mac, als Mindestversion sind iOS 16 bzw. macOS 13 angegeben. Eine Installation aus dem App Store gibt es nicht, auch auf dem iPad müssen Sie die App auf einem Mac mit Xcode bauen.',
          },
          {
            q: 'Kann ich LLM Farm über TestFlight oder als IPA herunterladen?',
            a: 'Aus keiner offiziellen Quelle, die PromptQuorum bestätigen konnte. Die TestFlight-Einladung nimmt keine neuen Tester auf, und die GitHub-Releases ab Version 1.0 enthalten keine App-Dateien. Vorsicht bei IPA-Dateien von Drittseiten: Ihr Inhalt lässt sich nicht prüfen.',
          },
          {
            q: 'Warum lädt ein Modell nicht oder stürzt LLM Farm ab?',
            a: 'Das Projekt-Wiki nennt drei Ursachen: falscher Inferenztyp in den Chat-Einstellungen oder altes Modellformat (Ladefehler), zu kleine Kontextgröße (Eval-Fehler) und zu wenig Speicher (Absturz). Probieren Sie zuerst ein kleineres quantisiertes Modell.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'LLM Farm ist ein quelloffener GGUF-Client mit Unterstützung vieler Modellarchitekturen, derzeit aber schwer zu empfehlen. Die App fehlt in App Store und TestFlight, das Projekt hat seit dem 30. Januar 2026 kein Update, und die im Wiki beschriebenen LoRA-Werkzeuge sind im öffentlichen Quellcode auskommentiert. Sinnvoll bleibt sie für Entwickler, die einen Swift-Wrapper für llama.cpp lesen oder ändern möchten. Wer einfach privat auf dem Telefon chatten will, nimmt besser eine installierbare, weiterhin gepflegte App wie PocketPal AI oder Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LLM Farm auf GitHub](https://github.com/guinmoon/LLMFarm) — Quellcode, Lizenz (MIT), README, Commit-Historie sowie Sterne-/Fork-Zahlen aus dieser Rezension.',
          '[LLM Farm LICENSE-Datei](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — MIT-Lizenztext und Urheberrechtsinhaber (Artem Savkin, 2023).',
          '[LLM Farm Wiki: FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — Installationshinweise und unterstützte Dateiformate.',
          '[LLM Farm Wiki: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — Dokumentation zu LoRA-Laden, Finetuning und Merging.',
          '[llmfarm_core.swift auf GitHub](https://github.com/guinmoon/llmfarm_core.swift) — die in dieser Rezension referenzierte Inferenz-Bibliothek.',
          '[GitHub-Release-Historie für guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm/releases) — letzter getaggter Release (1.4.3, Januar 2025), referenziert in dieser Rezension.',
          '[GitHub-Issue #132: „Where is the app“](https://github.com/guinmoon/LLMFarm/issues/132): Aussage des Entwicklers vom 19. November 2025 zum Entwicklerkonto.',
          '[TestFlight-Einladung für LLM Farm](https://testflight.apple.com/join/6SpPLIVM): Die Beta nimmt keine neuen Tester auf.',
          '[llmfarm_core.swift: LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) und [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift): der auskommentierte LoRA-Code.',
          '[Apple: Mitgliedschaften im Vergleich](https://developer.apple.com/support/compare-memberships/) und [Developer Program](https://developer.apple.com/programs/whats-included/): Signierlimits und Jahresgebühr.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die iOS-Übersicht mit direkt installierbaren Alternativen zu LLM Farm.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine kostenlose, quelloffene, direkt installierbare Alternative für iPhone, iPad und Android.',
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige, Closed-Source-Alternative nur für Apple mit großem kuratiertem Modellkatalog.',
          '[Enclave-AI-Rezension](/de/power-local-llm/enclave-ai-review) — eine reine Apple-Alternative mit Siri- und Shortcuts-Automatisierung.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/de/power-local-llm/loci-ai-review-offline-local-ai) — eine kostenpflichtige, Closed-Source-Alternative für fünf Plattformen mit kuratierter Modellbibliothek.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM-Farm-Rezension (2026): Open-Source-GGUF-App, nicht mehr im App Store',
      description:
        'LLM-Farm-Test: Die MIT-lizenzierte GGUF-App für iOS und macOS fehlt im App Store. Was der Entwickler sagt, wie man sie baut und was LoRA heute kann.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'de',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'Technisch versierte iOS- und macOS-Nutzer, die quelloffene Local-AI-Apps prüfen' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'LoRA-Finetuning' },
        { '@type': 'Thing', name: 'Lokales LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM-Farm-Rezension (2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-fr.webp',
    title: 'LLM Farm, avis: app GGUF open source, retirée de l\'App Store',
    seoTitle: 'LLM Farm avis: runtime GGUF iOS open source',
    intro:
      'LLM Farm est une application gratuite et open source (licence MIT) pour iOS et macOS qui exécute des modèles de langage GGUF directement sur l\'appareil, via une surcouche Swift autour de [ggml](https://github.com/ggerganov/ggml) et llama.cpp. Créée par Artem Savkin ([guinmoon](https://github.com/guinmoon) sur GitHub), elle est arrivée sur l\'App Store en décembre 2023. Elle ne peut actuellement être installée ni depuis l\'App Store ni via TestFlight, et le projet n\'a reçu aucune mise à jour depuis le 30 janvier 2026. Cet avis explique ce que fait l\'application, pourquoi elle a quitté la boutique selon son développeur, ce que dit le code source sur ses outils LoRA et comment la compiler.',
    metaDescription:
      'Avis LLM Farm : l\'app GGUF sous licence MIT pour iOS et macOS n\'est plus sur l\'App Store. Explication du développeur, compilation et état de LoRA.',
    twitterDescription:
      'Avis LLM Farm 2026 : l\'app GGUF open source a quitté l\'App Store et se compile depuis les sources. Explication du développeur et état de LoRA.',
    audience:
      'Utilisateurs iOS et macOS à l\'aise techniquement qui veulent un moteur GGUF open source sur l\'appareil et acceptent de compiler l\'application.',
    readTime: '11 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm avis',
    targetKeywords: [
      'llm farm avis',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'exécuter des modèles gguf sur iphone',
      'app ia locale ios open source',
      'alternative à llm farm',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm est une application gratuite et open source (licence MIT) pour iOS et macOS qui exécute des modèles GGUF sur l'appareil, et elle ne peut actuellement être installée ni depuis l'App Store ni via TestFlight.** Développée par Artem Savkin ([guinmoon](https://github.com/guinmoon) sur GitHub), elle compte ${starsFor('fr')('llm-farm')} étoiles GitHub. Le projet n'a reçu aucune mise à jour depuis le 30 janvier 2026 : il n'est peut-être plus maintenu, vérifiez-le avant de vous y fier. Le développeur [a écrit sur GitHub le 19 novembre 2025](https://github.com/guinmoon/LLMFarm/issues/132) qu'il rencontrait des problèmes avec son compte développeur et qu'il republierait l'application après en avoir créé un nouveau. D'ici là, il faut la compiler avec Xcode.`,
    quickAnswerTop: {
      fr: {
        question: 'Peut-on encore installer LLM Farm, et est-ce que cela en vaut la peine ?',
        answer:
          'Pas depuis l\'App Store ni TestFlight. Le développeur [a indiqué le 19 novembre 2025](https://github.com/guinmoon/LLMFarm/issues/132) des problèmes avec son compte développeur ; aucune nouvelle version n\'a suivi et le projet n\'a plus été mis à jour depuis le 30 janvier 2026. Avec un Mac et un compte Apple, vous pouvez compiler l\'application dans Xcode. Pour une installation en un geste, PocketPal AI, Private LLM et Locally AI sont sur l\'App Store.',
        bullets: [
          'Gratuite et open source sous licence MIT, développée par Artem Savkin ([guinmoon](https://github.com/guinmoon/LLMFarm) sur GitHub).',
          'Impossible à installer via l\'App Store ou TestFlight ; le développeur a invoqué des problèmes de compte développeur.',
          'Aucune mise à jour du projet depuis le 30 janvier 2026 ; dernière version étiquetée : 1.4.3 du 27 janvier 2025.',
          'Le fine-tuning LoRA, la fusion et le chargement d\'adaptateurs sont mis en commentaire dans le code public.',
          'Exécute des modèles GGUF de plus de 16 architectures (LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, etc.) avec un moteur fondé sur ggml/llama.cpp.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que LLM Farm ?', anchor: 'what-is-llm-farm' },
      { label: 'Qui a créé LLM Farm ?', anchor: 'history-and-developer' },
      { label: 'LLM Farm est-elle encore sur l\'App Store ?', anchor: 'app-store-status' },
      { label: 'Comment obtenir LLM Farm aujourd\'hui', anchor: 'getting-started' },
      { label: 'Quels modèles LLM Farm prend-elle en charge ?', anchor: 'models-supported' },
      { label: 'LLM Farm est-elle disponible sur iPhone, iPad et Mac ?', anchor: 'platform-availability' },
      { label: 'Combien coûte LLM Farm ?', anchor: 'pricing' },
      { label: 'Quelles fonctionnalités propose LLM Farm ?', anchor: 'key-features' },
      { label: 'Le fine-tuning LoRA fonctionne-t-il dans LLM Farm ?', anchor: 'lora-finetuning' },
      { label: 'Quel matériel vous faut-il ?', anchor: 'hardware-requirements' },
      { label: 'À qui s\'adresse LLM Farm', anchor: 'who-should-use' },
      { label: 'À qui LLM Farm ne convient pas', anchor: 'who-should-not-use' },
      { label: 'LLM Farm face aux alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Farm est une application iOS et macOS gratuite et open source (licence MIT) pour exécuter des modèles de langage GGUF sur l\'appareil, créée par le développeur Artem Savkin — elle est actuellement absente de l\'App Store et de TestFlight ; la seule voie est de la compiler soi-même depuis le code source.',
          },
          {
            type: 'plain-terms',
            text: 'C\'est une application qui permettrait de discuter avec un modèle d\'IA fonctionnant entièrement sur votre iPhone ou votre Mac, sans serveur cloud et avec un code source public — mais on ne peut actuellement pas la télécharger normalement depuis l\'App Store ; il faudrait la compiler soi-même avec l\'outil de développement Xcode d\'Apple.',
          },
        ],
        items: [
          'Gratuite et open source (licence MIT) ; code source et suivi des tickets publics sur [GitHub](https://github.com/guinmoon/LLMFarm).',
          'Créée par le développeur Artem Savkin, sous le pseudonyme GitHub [guinmoon](https://github.com/guinmoon), publiée pour la première fois sur l\'App Store en décembre 2023.',
          'La fiche App Store a disparu ; le développeur [a invoqué des problèmes de compte développeur](https://github.com/guinmoon/LLMFarm/issues/132) et le README indique toujours que l\'app est « temporairement indisponible ».',
          'Exécute des modèles GGUF via son propre moteur basé sur ggml/llama.cpp sur plus de 16 architectures de modèles, dont LLaMA, Gemma, Qwen, Phi, Mixtral et DeepSeek.',
          'Le wiki décrit le chargement, le fine-tuning et la fusion LoRA, mais ce code est mis en commentaire dans les sources publiques.',
          'iOS (16+) et macOS (13+) uniquement — aucune version Android, Windows ou Linux.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Aucune mise à jour de l\'application depuis le 30 janvier 2026. LLM Farm n\'est peut-être plus maintenue : la dernière modification du code date du 9 décembre 2025 et la dernière version étiquetée est la 1.4.3 du 27 janvier 2025. Consultez le dépôt avant de vous y fier.',
          },
          {
            type: 'note',
            text: 'Cet avis s\'appuie sur le [dépôt GitHub](https://github.com/guinmoon/LLMFarm) public (README, wiki, licence, code source, tickets, versions) et sur l\'état de la fiche App Store. PromptQuorum n\'a ni compilé ni testé LLM Farm pour cet avis ; les chiffres de performance ci-dessous sont des repères généraux pour les LLM locaux, pas des mesures de cette application.',
          },
          {
            type: 'warning',
            text: 'LLM Farm ne peut actuellement être installée ni depuis l\'App Store ni via TestFlight. L\'ancienne fiche `apps.apple.com/app/llm-farm/id6461209867` ne répond plus. Il faut compiler l\'application avec Xcode et la signer avec votre propre compte Apple.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'Qu\'est-ce que LLM Farm ?',
        content: [
          '**LLM Farm est une application mobile et de bureau qui télécharge des modèles de langage ouverts au format GGUF et les exécute localement sur un iPhone, un iPad ou un Mac, via une surcouche Swift (la bibliothèque maison du développeur, [llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift)) autour de [ggml](https://github.com/ggerganov/ggml) et de llama.cpp comme moteur d\'inférence.** L\'application elle-même est [sous licence MIT](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE), ce qui signifie que le code source complet est public, librement consultable, modifiable et forkable.',
          'LLM Farm prend en charge de nombreuses architectures au-delà de la famille LLaMA, dont GPT-2, Starcoder, Falcon, MPT, Bloom, StableLM et RWKV, ainsi que des modèles multimodaux comme LLaVA et Moondream. Son wiki décrit aussi des outils LoRA ; la section LoRA ci-dessous indique ce que contient le code actuel.',
        ],
        note: 'GGUF est un format de fichier qui empaquette des modèles de langage ouverts quantifiés afin qu\'ils s\'exécutent efficacement sur du matériel grand public via des moteurs comme llama.cpp et ggml, au lieu d\'appeler une API cloud à chaque réponse.',
      },
      history: {
        id: 'history-and-developer',
        title: 'Qui a créé LLM Farm ?',
        content: [
          '**LLM Farm a été créée par le développeur Artem Savkin, qui publie sous le pseudonyme GitHub [guinmoon](https://github.com/guinmoon), et est apparue pour la première fois sur l\'App Store le 13 décembre 2023.** Le [fichier LICENSE du dépôt](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) désigne Artem Savkin comme titulaire des droits d\'auteur, daté de 2023.',
          `Le projet est maintenu de manière indépendante, sans entreprise financée derrière lui. Le [dépôt GitHub](https://github.com/guinmoon/LLMFarm), créé en juin 2023, compte ${starsFor('fr')('llm-farm')} étoiles. Le développeur [a écrit en juillet 2025](https://github.com/guinmoon/LLMFarm/issues/129) que le projet restait vivant mais avançait lentement faute de temps. La dernière modification du code est une mise à jour de llama.cpp le 9 décembre 2025, suivie d'un changement du README le 30 janvier 2026. La dernière version étiquetée est la 1.4.3 du 27 janvier 2025.`,
        ],
        items: [
          'Développeur : Artem Savkin (GitHub : [guinmoon](https://github.com/guinmoon)), travaillant de façon indépendante et non pour une société.',
          'Lancement sur l\'App Store : 13 décembre 2023. Dépôt GitHub créé : 14 juin 2023.',
          'Licence : MIT — licence open source permissive, libre d\'utilisation, de fork et de modification. Titulaire des droits selon le fichier LICENSE : Artem Savkin, 2023.',
          `${starsFor('fr')('llm-farm')} étoiles GitHub et un suivi des tickets où les demandes sur la boutique et TestFlight restent ouvertes.`,
          'Rythme de développement : aucune mise à jour depuis le 30 janvier 2026 ; aucune version étiquetée depuis la 1.4.3 (27 janvier 2025).',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'LLM Farm est-elle encore sur l\'App Store ?',
        content: [
          '**Non. LLM Farm n\'est actuellement pas disponible sur l\'App Store d\'Apple, et sa bêta TestFlight n\'accepte plus de nouveaux testeurs.** L\'application a été publiée pour la première fois le 13 décembre 2023. L\'ancienne fiche `apps.apple.com/app/llm-farm/id6461209867` ne répond plus.',
          'Le [19 novembre 2025, le développeur a écrit](https://github.com/guinmoon/LLMFarm/issues/132) : « I have problems with my developer account, I will upload the app again as soon as I create a new one. » Autrement dit, des problèmes de compte développeur et une nouvelle mise en ligne après création d\'un nouveau compte. Aucune nouvelle version n\'est parue depuis. Le [README](https://github.com/guinmoon/LLMFarm) indique que l\'app est temporairement indisponible dans TestFlight et l\'App Store. Une ancienne FAQ du wiki proposait une `.ipa` sur demande par e-mail ; PromptQuorum n\'a pas pu confirmer que cela reste valable.',
        ],
        items: [
          'App Store : aucune fiche ; le service de recherche d\'Apple ne renvoie aucun résultat pour l\'application.',
          'TestFlight : le [lien d\'invitation public](https://testflight.apple.com/join/6SpPLIVM) indique que la bêta n\'accepte pas de nouveaux testeurs.',
          'Motif donné : des problèmes de compte développeur, selon le commentaire GitHub du développeur. La date de retrait n\'est pas publiée.',
          'L\'ancien domaine llmfarm.space affiche désormais une page de vente de domaine : ne vous fiez pas aux anciens liens.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Comment obtenir LLM Farm aujourd\'hui',
        content: [
          '**LLM Farm n\'est pas sur l\'App Store : pour l\'utiliser, il faut compiler le projet avec Xcode, ce qui est bien plus exigeant que télécharger une application.** Les étapes suivent le [dépôt GitHub](https://github.com/guinmoon/LLMFarm) et la configuration de compilation de sa bibliothèque centrale.',
        ],
        numberedItems: [
          {
            title: 'Installer Xcode et un compte développeur Apple',
            whyItMatters: 'Il vous faut un Mac avec Xcode installé et un compte développeur Apple gratuit ou payant pour compiler et signer l\'application pour votre propre appareil. C\'est le principal obstacle pour les non-développeurs.',
          },
          {
            title: 'Cloner le dépôt de façon récursive',
            whyItMatters: 'Exécutez `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm` — l\'option `--recurse-submodules` est nécessaire car la bibliothèque d\'inférence sous-jacente `llmfarm_core` a été déplacée vers un dépôt séparé et est intégrée comme sous-module.',
          },
          {
            title: 'Compiler le XCFramework de llama.cpp',
            whyItMatters: 'La bibliothèque centrale attend `llama.cpp/build-apple/llama.xcframework`, qui n\'est pas versionné. Lancez `build-xcframework.sh` dans `llmfarm_core.swift/llama.cpp` ; Xcode et CMake sont requis.',
          },
          {
            title: 'Ouvrir le projet dans Xcode et le compiler pour votre appareil',
            whyItMatters: 'Ouvrez le fichier de projet Xcode, sélectionnez votre appareil ou la cible Mac, définissez votre propre équipe de signature développeur, puis compilez. Vous obtenez ainsi une app exécutable sur votre propre matériel, mais pas une app distribuable à d\'autres via l\'App Store.',
          },
          {
            title: 'Télécharger un modèle GGUF et le charger',
            whyItMatters: 'Une fois l\'app en fonctionnement, ajoutez un fichier de modèle GGUF (depuis Hugging Face ou une autre source) et chargez-le depuis l\'écran de gestion des modèles de l\'app, puis commencez à discuter entièrement sur l\'appareil.',
          },
        ],
        note: 'Cela suppose de connaître Xcode et la signature de code. Avec un compte Apple gratuit, les [profils de provisionnement expirent après 7 jours](https://developer.apple.com/support/compare-memberships/) et il faut recompiler. Sinon, préférez une application installable directement, comme PocketPal AI ou Private LLM.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Quels modèles LLM Farm prend-elle en charge ?',
        itemHeadings: true,
        columns: ['Famille de modèles', 'Catégorie', 'Remarques'],
        rows: [
          {
            'Famille de modèles': 'LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, Yi, StableLM',
            'Catégorie': 'Génération de texte',
            'Remarques': 'Chargés en tant que fichiers GGUF via le moteur basé sur ggml/llama.cpp de l\'app',
          },
          {
            'Famille de modèles': 'GPT-2, Starcoder, Falcon, MPT, Bloom, RWKV, Mamba, GPTNeoX, PLaMo',
            'Catégorie': 'Génération de texte (architectures anciennes / de niche)',
            'Remarques': 'Architectures anciennes et de niche citées dans le README',
          },
          {
            'Famille de modèles': 'LLaVA (1.5/1.6), BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream',
            'Catégorie': 'Multimodal (vision-langage)',
            'Remarques': 'Prise en charge des entrées image plus texte, selon le README du projet',
          },
          {
            'Famille de modèles': 'Tout autre modèle GGUF ou GGJTv3',
            'Catégorie': 'Import personnalisé',
            'Remarques': 'GGUF nécessite l\'extension `.gguf`, l\'ancien format GGJTv3 l\'extension `.bin`, selon le wiki du projet',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'LLM Farm est-elle disponible sur iPhone, iPad et Mac ?',
        itemHeadings: true,
        columns: ['Plateforme', 'Disponibilité', 'Remarques'],
        rows: [
          {
            'Plateforme': 'iPhone / iPad',
            'Disponibilité': 'Nécessite une compilation via Xcode — non installable depuis l\'App Store au moment de cet avis',
            'Remarques': 'iOS 16 minimum, selon le README du projet ; l\'accélération Metal est utilisée pour l\'inférence sur l\'appareil.',
          },
          {
            'Plateforme': 'Mac',
            'Disponibilité': 'Nécessite une compilation via Xcode',
            'Remarques': 'macOS 13 minimum, selon le README du projet ; une prise en charge native de macOS aux côtés d\'iOS/iPadOS figure dans la même base de code. Selon le README, Metal ne fonctionne pas sur les Mac Intel.',
          },
          {
            'Plateforme': 'Android / Windows / Linux',
            'Disponibilité': 'Non pris en charge',
            'Remarques': 'LLM Farm n\'a aucune version Android, Windows ou Linux. Les utilisateurs Android devraient plutôt se tourner vers RikkaHub, ChatterUI ou Maid.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Combien coûte LLM Farm ?',
        content: [
          '**LLM Farm est gratuite et open source sous licence MIT — il n\'y a ni prix d\'achat ni abonnement pour le code ou la fonction de chat de l\'app.** PromptQuorum n\'a trouvé aucune preuve d\'achat intégré, de palier premium ou de place de marché payante au sein de LLM Farm dans le dépôt, le wiki ou le texte historique de la fiche App Store consultés pour cet article.',
          'Le coût réel d\'utilisation de LLM Farm aujourd\'hui est indirect : il faut un Mac pour compiler l\'app (Xcode n\'existe que sur macOS), et selon le type de compte développeur Apple, soit aucun coût (signature en équipe personnelle gratuite, limitée à vos propres appareils avec un certificat renouvelable environ tous les sept jours), soit les frais du [programme développeur Apple](https://developer.apple.com/programs/) pour un certificat de signature plus durable. Au-delà, les fichiers de modèles GGUF téléchargés occupent de l\'espace de stockage, typiquement plusieurs gigaoctets par modèle, comme pour toute autre app de LLM local.',
        ],
        items: [
          '**L\'app elle-même :** Gratuite, open source sous licence MIT — aucun prix d\'achat trouvé pour le code ou ses fonctionnalités.',
          '**Achats intégrés :** Aucun trouvé dans les sources consultées pour cet article.',
          '**Outils de compilation :** Xcode est gratuit mais nécessite un Mac. Avec un compte gratuit, les builds [expirent après 7 jours](https://developer.apple.com/support/compare-memberships/) (jusqu\'à 3 apps par appareil) ; l\'Apple Developer Program coûte [99 $ US par an](https://developer.apple.com/programs/whats-included/) ou l\'équivalent en monnaie locale.',
          '**Coût de stockage :** Non monétaire, mais réel — chaque fichier de modèle GGUF téléchargé occupe de l\'espace de stockage, typiquement plusieurs gigaoctets par modèle.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Quelles fonctionnalités propose LLM Farm ?',
        content: [
          '**Au-delà de l\'exécution locale de modèles GGUF, l\'ensemble de fonctionnalités de LLM Farm penche, selon son README et son wiki GitHub, davantage vers un outil d\'expérimentation ML local que vers un simple client de chat.** Cela inclut :',
        ],
        items: [
          '**Large prise en charge d\'architectures.** Le README cite plus de 16 architectures, dont Starcoder, Falcon, MPT, Bloom, RWKV et GPTNeoX.',
          '**Modèles multimodaux (vision-langage).** La prise en charge de LLaVA, BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL et Moondream permet à l\'app de traiter des invites combinant image et texte, selon le README.',
          '**Plusieurs méthodes d\'échantillonnage.** Temperature, Tail-Free Sampling (TFS), Locally Typical Sampling, Mirostat, Greedy et l\'échantillonnage contraint par grammaire figurent parmi les options prises en charge.',
          '**Sortie contrainte par grammaire.** L\'échantillonnage par grammaire permet de contraindre la sortie d\'un modèle à une structure définie (comme du JSON valide), utile pour des cas d\'usage de sortie structurée.',
          '**Modèles de paramètres et restauration de contexte.** Configurations enregistrées par modèle, et possibilité de restaurer l\'état de contexte d\'une conversation plutôt que de le retraiter depuis le début. Le README de la bibliothèque centrale indique que la restauration de l\'état du contexte n\'est pas faite.',
          '**Intégration aux Raccourcis Apple.** L\'app peut être déclenchée depuis l\'app d\'automatisation Raccourcis d\'Apple, selon le README.',
          '**Génération augmentée par récupération (RAG) basique.** Le README mentionne une capacité RAG, sans détailler dans les documents consultés pour cet article sa méthode de récupération exacte ni les formats de documents pris en charge.',
        ],
        note: 'La disponibilité des fonctionnalités peut varier d\'une compilation à l\'autre, et comme l\'app n\'est actuellement pas installable depuis l\'App Store, la version que vous compilez vous-même peut ne pas correspondre à toutes les fonctionnalités décrites dans d\'anciens textes de fiche App Store. Consultez le [dépôt GitHub](https://github.com/guinmoon/LLMFarm) et son historique de commits pour connaître l\'état actuel.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'Le fine-tuning LoRA fonctionne-t-il dans LLM Farm ?',
        content: [
          '**Le wiki du projet décrit le chargement, le fine-tuning et la fusion d\'adaptateurs LoRA, mais le code source public ne les exécute pas.** Dans la [bibliothèque centrale](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift), les fonctions de fine-tuning et d\'export sont mises en commentaire, tout comme, dans le [chargeur de modèles](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift), le code qui applique un adaptateur. C\'est aussi le cas de la version utilisée par la 1.4.3.',
          'La [page du wiki](https://github.com/guinmoon/LLMFarm/wiki/lora) reste en ligne : elle décrit un dossier `lora_adapters`, des menus FineTune et Merge Lora, et un entraînement limité sur iOS à des modèles d\'environ 3B paramètres. Les réglages de chat listent toujours les fichiers d\'adaptateurs, et les écrans de fine-tuning existent dans le code sans qu\'aucun menu ne les ouvre.',
        ],
        items: [
          'Ne choisissez pas LLM Farm pour le fine-tuning sur l\'appareil, sauf si vous comptez rétablir ce code vous-même.',
          'Les fichiers d\'adaptateurs restent sélectionnables dans les réglages, mais le code qui les applique est en commentaire.',
          'Selon le wiki, pour l\'ancienne implémentation : pas de memory mapping avec un adaptateur, donc plus de RAM.',
          'Pour un fine-tuning actuel, entraînez sur ordinateur puis chargez un modèle GGUF fusionné sur le téléphone.',
        ],
        note: 'Ce constat vient de la lecture du code public. PromptQuorum n\'a pas compilé l\'application et n\'a pas observé son comportement à l\'exécution.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'Quel matériel vous faut-il pour LLM Farm ?',
        content: [
          '**Le modèle choisi, et non l\'app elle-même, détermine le seuil matériel réel — comme repère général pour les LLM locaux, un modèle quantifié de 2 à 4 milliards de paramètres nécessite environ 3 à 4 Go de RAM libre, tandis qu\'un modèle de 7 à 8 milliards de paramètres en nécessite 8 Go ou plus.** Ce sont des repères matériels GGUF standards, pas un benchmark spécifique à LLM Farm ; PromptQuorum n\'a pas mesuré indépendamment la consommation mémoire exacte de LLM Farm par modèle.',
          'Sur iPhone, iPad et Mac Apple Silicon, LLM Farm utilise l\'accélération Metal pour l\'inférence, ce qui améliore généralement la vitesse par rapport à une exécution CPU seule sur du matériel Apple Silicon. L\'app nécessite au minimum iOS 16 ou macOS 13, selon le README du projet ; les appareils plus anciens ne pouvant pas exécuter ces versions d\'OS ne peuvent donc pas faire tourner l\'app, quelle que soit leur RAM.',
        ],
        items: [
          'Petits modèles (2 à 4 Mrd de paramètres, quantifiés) : utilisables sur la plupart des iPhone et Mac récents avec 4 Go+ de RAM libre.',
          'Modèles de taille moyenne (7 à 8 Mrd de paramètres, quantifiés) : 8 Go ou plus de RAM recommandés pour une réactivité acceptable.',
          'Au-delà de 3B paramètres : selon le wiki, les entitlements Extended Virtual Addressing et mémoire étendue sont nécessaires, sinon risque de plantage.',
          'OS minimum : iOS 16 ou macOS 13, selon le README GitHub.',
          'Stockage : prévoir plusieurs gigaoctets d\'espace libre par fichier de modèle GGUF téléchargé.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse LLM Farm',
        items: [
          '**Aux développeurs à l\'aise pour compiler une app depuis le code source dans Xcode.** L\'App Store et TestFlight étant actuellement fermés, c\'est une exigence stricte, pas un simple plus.',
          '**Les développeurs qui veulent étudier ou rétablir le code LoRA.** Les sources du fine-tuning et de l\'export sont dans le dépôt, mais mises en commentaire.',
          '**Les utilisateurs qui veulent un large choix d\'architectures sur mobile.** Le README en cite plus de 16, dont des architectures de niche (RWKV, Mamba, GPTNeoX).',
          '**Aux utilisateurs qui veulent inspecter ou modifier le code eux-mêmes.** La licence MIT autorise le fork et la modification, et la base de code constitue une référence utile pour comprendre une surcouche llama.cpp/ggml en Swift.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'À qui LLM Farm ne convient pas',
        items: [
          '**Toute personne qui ne veut pas compiler une application iOS ou macOS.** C\'est la principale raison d\'écarter LLM Farm : pas d\'installation par l\'App Store et TestFlight fermé aux nouveaux testeurs.',
          '**Aux utilisateurs qui ont besoin d\'une prise en charge Android, Windows ou Linux.** LLM Farm est réservée à Apple ; les utilisateurs Android devraient se tourner vers RikkaHub, ChatterUI ou Maid, et les utilisateurs de bureau sans Mac vers Ollama, LM Studio ou Jan AI.',
          '**Aux utilisateurs qui veulent une app installable de façon garantie aujourd\'hui.** PocketPal AI et Private LLM sont toutes deux installables immédiatement depuis l\'App Store, sans rien compiler.',
          '**Les utilisateurs qui ont besoin d\'une application maintenue.** Aucune mise à jour depuis le 30 janvier 2026 et aucune version étiquetée depuis janvier 2025.',
          '**Les utilisateurs qui ont besoin d\'assistance ou d\'une feuille de route.** LLM Farm est maintenue par un seul développeur, qui n\'a pas donné de date de retour sur l\'App Store.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm face aux alternatives',
        itemHeadings: true,
        columns: ['App', 'Licence / coût', 'Plateformes', 'Voie d\'installation actuelle'],
        rows: [
          {
            'App': 'LLM Farm',
            'Licence / coût': 'Gratuite, open source (MIT)',
            'Plateformes': 'iPhone/iPad, Mac',
            'Voie d\'installation actuelle': 'Compilation via Xcode uniquement — App Store et TestFlight fermés',
          },
          {
            'App': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Licence / coût': 'Gratuite, open source (MIT)',
            'Plateformes': 'iPhone/iPad, Android',
            'Voie d\'installation actuelle': 'App Store et Google Play, installation directe',
          },
          {
            'App': '[Private LLM](/fr/power-local-llm/private-llm-review)',
            'Licence / coût': 'Achat unique (États-Unis : 4,99 $) ; closed source',
            'Plateformes': 'iPhone/iPad/Mac (Apple uniquement)',
            'Voie d\'installation actuelle': 'App Store, installation directe',
          },
          {
            'App': '[Locally AI](/fr/power-local-llm/locally-ai-review)',
            'Licence / coût': 'Gratuite ; closed source',
            'Plateformes': 'iPhone/iPad/Mac (Apple uniquement)',
            'Voie d\'installation actuelle': 'App Store, installation directe',
          },
          {
            'App': '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            'Licence / coût': 'Gratuite avec palier payant ; closed source',
            'Plateformes': 'iPhone/iPad/Mac (Apple uniquement)',
            'Voie d\'installation actuelle': 'App Store, installation directe',
          },
          {
            'App': 'Layla',
            'Licence / coût': 'App payante / APK gratuit limité',
            'Plateformes': 'Android et iOS, selon [layla-network.ai](https://www.layla-network.ai)',
            'Voie d\'installation actuelle': 'App Store (États-Unis : 19,99 $), Google Play ou APK de l\'éditeur',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Licence / coût': 'Gratuite, open source',
            'Plateformes': 'Android',
            'Voie d\'installation actuelle': 'Google Play ou compilation depuis le code source',
          },
          {
            'App': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'Licence / coût': 'Gratuite, open source (AGPL-3.0)',
            'Plateformes': 'Android',
            'Voie d\'installation actuelle': 'Compilation ou installation d\'un APK de version publiée',
          },
          {
            'App': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'Licence / coût': 'Gratuite, open source',
            'Plateformes': 'Android',
            'Voie d\'installation actuelle': 'Versions GitHub ou compilation depuis le code source',
          },
          {
            'App': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'Licence / coût': 'Gratuite, open source',
            'Plateformes': 'Android ; iOS pas encore disponible au moment de cet avis',
            'Voie d\'installation actuelle': 'Google Play ou le site AnythingLLM Mobile',
          },
        ],
        note: 'La disponibilité change souvent dans cette catégorie. Vérifiez la page de chaque projet avant de considérer un lien ou un prix comme actuel.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LLM Farm existe-t-elle encore ?',
            a: 'Pas sous forme d\'application installable. Le code est public sur GitHub, mais il n\'y a pas de fiche App Store, TestFlight n\'accepte plus de testeurs et le projet n\'a pas été mis à jour depuis le 30 janvier 2026. Il reste la compilation dans Xcode.',
          },
          {
            q: 'Pourquoi LLM Farm a-t-elle été retirée de l\'App Store ?',
            a: 'Le développeur [a écrit le 19 novembre 2025](https://github.com/guinmoon/LLMFarm/issues/132) qu\'il avait des problèmes avec son compte développeur et qu\'il republierait l\'application après en avoir créé un nouveau. Apple n\'a rien publié, et la date de retrait n\'est pas documentée.',
          },
          {
            q: 'LLM Farm est-elle gratuite ?',
            a: 'Oui. LLM Farm est gratuite et open source sous licence MIT, et PromptQuorum n\'a trouvé aucune preuve d\'achat intégré ou de palier payant dans les sources consultées. Le coût pratique est un Mac et Xcode pour la compiler, plus un compte développeur Apple.',
          },
          {
            q: 'Qui a développé LLM Farm ?',
            a: 'LLM Farm a été créée par le développeur Artem Savkin, qui publie sous le pseudonyme GitHub [guinmoon](https://github.com/guinmoon). Elle est maintenue de façon indépendante, et non par une société.',
          },
          {
            q: 'LLM Farm est-elle open source ?',
            a: 'Oui, le code source complet est publié sur [GitHub](https://github.com/guinmoon/LLMFarm) sous licence MIT, une licence permissive qui autorise l\'utilisation, la modification et la redistribution libres.',
          },
          {
            q: 'LLM Farm peut-elle faire du fine-tuning avec LoRA ?',
            a: 'Pas avec le code public en l\'état. Le wiki décrit le chargement, le fine-tuning et la fusion LoRA, mais les fonctions correspondantes sont mises en commentaire dans la bibliothèque centrale. PromptQuorum n\'a pas compilé l\'application pour l\'observer à l\'exécution.',
          },
          {
            q: 'LLM Farm fonctionne-t-elle sur Android ?',
            a: 'Non. LLM Farm ne prend en charge qu\'iOS (16+) et macOS (13+), selon son README GitHub. Les utilisateurs Android devraient plutôt se tourner vers RikkaHub, ChatterUI ou Maid.',
          },
          {
            q: 'Comment installer LLM Farm sans l\'App Store ?',
            a: 'Clonez le [dépôt](https://github.com/guinmoon/LLMFarm) avec `git clone --recurse-submodules`, compilez le XCFramework de llama.cpp avec `build-xcframework.sh` (Xcode et CMake requis), ouvrez le projet dans Xcode, signez-le avec votre compte Apple et compilez-le pour votre appareil.',
          },
          {
            q: 'Comment LLM Farm se compare-t-elle à PocketPal AI ou Private LLM ?',
            a: 'PocketPal AI et LLM Farm sont tous deux gratuits et sous licence MIT, mais PocketPal AI s\'installe depuis l\'App Store et Google Play et reste mis à jour, alors que LLM Farm doit être compilée et n\'a plus été mise à jour depuis le 30 janvier 2026. Private LLM est payante et closed source. Voir le tableau ci-dessus.',
          },
          {
            q: 'LLM Farm fonctionne-t-elle sur iPad ?',
            a: 'Oui, le projet vise iPhone, iPad et Mac, avec iOS 16 ou macOS 13 au minimum. Faute d\'installation par l\'App Store, il faut aussi, pour un iPad, compiler l\'application sur un Mac avec Xcode.',
          },
          {
            q: 'Peut-on télécharger LLM Farm via TestFlight ou en IPA ?',
            a: 'Pas depuis une source officielle que PromptQuorum ait pu confirmer. L\'invitation TestFlight n\'accepte plus de testeurs et les releases GitHub à partir de la version 1.0 ne contiennent pas de fichier d\'application. Méfiez-vous des IPA de sites tiers : leur contenu est invérifiable.',
          },
          {
            q: 'Pourquoi un modèle ne se charge-t-il pas ou l\'application plante-t-elle ?',
            a: 'Le wiki du projet cite trois causes : mauvais type d\'inférence dans les réglages ou ancien format de modèle (erreur de chargement), contexte trop petit (erreur d\'évaluation) et mémoire insuffisante (plantage). Essayez d\'abord un modèle quantifié plus petit.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'LLM Farm est un client GGUF open source qui prend en charge de nombreuses architectures, mais elle est aujourd\'hui difficile à recommander. Elle est absente de l\'App Store et de TestFlight, le projet n\'a pas été mis à jour depuis le 30 janvier 2026 et les outils LoRA décrits dans le wiki sont mis en commentaire dans le code public. Elle garde un intérêt pour les développeurs qui veulent lire ou modifier une surcouche Swift de llama.cpp. Pour simplement discuter en privé sur votre téléphone, choisissez une application installable et encore mise à jour, comme PocketPal AI ou Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LLM Farm sur GitHub](https://github.com/guinmoon/LLMFarm) — code source, licence (MIT), README, historique des commits et nombre d\'étoiles/forks cités dans cet avis.',
          '[Fichier LICENSE de LLM Farm](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — texte de la licence MIT et titulaire des droits d\'auteur (Artem Savkin, 2023).',
          '[Wiki LLM Farm : FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — notes d\'installation et détails des formats de fichiers pris en charge.',
          '[Wiki LLM Farm : LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — documentation sur le chargement, le fine-tuning et la fusion LoRA.',
          '[llmfarm_core.swift sur GitHub](https://github.com/guinmoon/llmfarm_core.swift) — la bibliothèque d\'inférence sous-jacente citée dans cet avis.',
          '[Historique des versions GitHub pour guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm/releases) — dernière version taguée (1.4.3, janvier 2025) citée dans cet avis.',
          '[Ticket GitHub #132 « Where is the app »](https://github.com/guinmoon/LLMFarm/issues/132) : déclaration du développeur du 19 novembre 2025 sur son compte.',
          '[Invitation TestFlight de LLM Farm](https://testflight.apple.com/join/6SpPLIVM) : la bêta n\'accepte pas de nouveaux testeurs.',
          '[llmfarm_core.swift : LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) et [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift) : le code LoRA mis en commentaire.',
          '[Apple : comparaison des adhésions](https://developer.apple.com/support/compare-memberships/) et [Developer Program](https://developer.apple.com/programs/whats-included/) : limites de signature et cotisation annuelle.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le comparatif iOS, avec des alternatives installables à LLM Farm.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une alternative gratuite, open source et installable directement pour iPhone, iPad et Android.',
          '[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une alternative payante, closed source, réservée à Apple, avec un large catalogue de modèles.',
          '[Avis Enclave AI](/fr/power-local-llm/enclave-ai-review) — une alternative réservée à Apple avec automatisation Siri et Raccourcis.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/fr/power-local-llm/loci-ai-review-offline-local-ai) — une alternative payante, closed source, sur cinq plateformes, avec une bibliothèque de modèles organisée.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farm, avis (2026) : app GGUF open source, retirée de l\'App Store',
      description:
        'Avis LLM Farm : l\'app GGUF sous licence MIT pour iOS et macOS n\'est plus sur l\'App Store. Explication du développeur, compilation et état de LoRA.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'fr',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'Utilisateurs iOS et macOS à l\'aise techniquement, évaluant des apps de local-AI open source' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'Fine-tuning LoRA' },
        { '@type': 'Thing', name: 'LLM local' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farm, avis (2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-es.webp',
    title: 'LLM Farm, análisis: app GGUF de código abierto, fuera de la App Store',
    seoTitle: 'LLM Farm análisis: runtime GGUF de código abierto para iOS',
    intro:
      'LLM Farm es una app gratuita y de código abierto (licencia MIT) para iOS y macOS que ejecuta modelos de lenguaje GGUF directamente en el dispositivo mediante una capa en Swift sobre [ggml](https://github.com/ggerganov/ggml) y llama.cpp. La creó Artem Savkin ([guinmoon](https://github.com/guinmoon) en GitHub) y llegó al App Store en diciembre de 2023. Ahora no se puede instalar desde el App Store ni desde TestFlight, y el proyecto no se actualiza desde el 30 de enero de 2026. Aquí verás qué hace la app, por qué salió de la tienda según su desarrollador, qué dice el código sobre sus herramientas LoRA y cómo compilarla.',
    metaDescription:
      'Análisis de LLM Farm: la app GGUF con licencia MIT para iOS y macOS ya no está en el App Store. Lo que dijo el autor, cómo compilarla y el estado de LoRA.',
    twitterDescription:
      'Análisis de LLM Farm 2026: la app GGUF de código abierto salió del App Store y solo se compila desde el código. Declaración del autor y estado de LoRA.',
    audience:
      'Usuarios de iOS y macOS con soltura técnica que quieren un motor GGUF de código abierto en el dispositivo y están dispuestos a compilar la app.',
    readTime: '11 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm análisis',
    targetKeywords: [
      'llm farm análisis',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'ejecutar modelos gguf en iphone',
      'app de ia local ios de código abierto',
      'alternativa a llm farm',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm es una app gratuita y de código abierto (licencia MIT) para iOS y macOS que ejecuta modelos GGUF en el dispositivo, y ahora no se puede instalar desde el App Store ni desde TestFlight.** Desarrollada por Artem Savkin ([guinmoon](https://github.com/guinmoon) en GitHub), tiene ${starsFor('es')('llm-farm')} estrellas en GitHub. El proyecto no se actualiza desde el 30 de enero de 2026, así que puede estar sin mantenimiento; compruébalo antes de depender de él. El desarrollador [escribió en GitHub el 19 de noviembre de 2025](https://github.com/guinmoon/LLMFarm/issues/132) que había problemas con la cuenta de desarrollador y que volvería a subir la app al crear una nueva. Hasta entonces, hay que compilarla con Xcode.`,
    quickAnswerTop: {
      es: {
        question: '¿Todavía se puede instalar LLM Farm, y vale la pena?',
        answer:
          'Ni desde el App Store ni desde TestFlight. El desarrollador [señaló el 19 de noviembre de 2025](https://github.com/guinmoon/LLMFarm/issues/132) problemas con su cuenta de desarrollador; no ha salido ninguna versión nueva en la tienda y el proyecto no se actualiza desde el 30 de enero de 2026. Con un Mac y una cuenta de Apple puedes compilarla en Xcode. Si quieres instalar con un toque, PocketPal AI, Private LLM y Locally AI están en el App Store.',
        bullets: [
          'Gratuita y de código abierto bajo licencia MIT, desarrollada por Artem Savkin ([guinmoon](https://github.com/guinmoon/LLMFarm) en GitHub).',
          'No se puede instalar desde el App Store ni TestFlight; el desarrollador citó problemas con su cuenta.',
          'Sin actualizaciones del proyecto desde el 30 de enero de 2026; la última versión etiquetada es la 1.4.3 del 27 de enero de 2025.',
          'El ajuste fino LoRA, la fusión y la carga de adaptadores están comentados en el código público.',
          'Ejecuta modelos GGUF de más de 16 arquitecturas (LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek y más) con un motor basado en ggml/llama.cpp.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es LLM Farm?', anchor: 'what-is-llm-farm' },
      { label: '¿Quién creó LLM Farm?', anchor: 'history-and-developer' },
      { label: '¿Sigue LLM Farm en la App Store?', anchor: 'app-store-status' },
      { label: 'Cómo conseguir LLM Farm hoy', anchor: 'getting-started' },
      { label: '¿Qué modelos admite LLM Farm?', anchor: 'models-supported' },
      { label: '¿Está LLM Farm disponible en iPhone, iPad y Mac?', anchor: 'platform-availability' },
      { label: '¿Cuánto cuesta LLM Farm?', anchor: 'pricing' },
      { label: '¿Qué funciones tiene LLM Farm?', anchor: 'key-features' },
      { label: '¿Funciona el ajuste fino LoRA en LLM Farm?', anchor: 'lora-finetuning' },
      { label: '¿Qué hardware necesitas?', anchor: 'hardware-requirements' },
      { label: 'A quién le sirve LLM Farm', anchor: 'who-should-use' },
      { label: 'A quién no le sirve LLM Farm', anchor: 'who-should-not-use' },
      { label: 'LLM Farm frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Farm es una app de iOS y macOS gratuita y de código abierto (licencia MIT) para ejecutar modelos de lenguaje GGUF en el dispositivo, creada por el desarrollador Artem Savkin; actualmente no está disponible ni en la App Store ni en TestFlight, y la única vía es compilarla uno mismo desde el código fuente.',
          },
          {
            type: 'plain-terms',
            text: 'Es una app que permitiría chatear con un modelo de IA que se ejecuta por completo en tu iPhone o Mac, sin ningún servidor en la nube y con el código fuente público, pero actualmente no se puede descargar de forma normal desde la App Store; habría que compilarla uno mismo con la herramienta de desarrollo Xcode de Apple.',
          },
        ],
        items: [
          'Gratuita y de código abierto (licencia MIT); el código fuente y el registro de incidencias son públicos en [GitHub](https://github.com/guinmoon/LLMFarm).',
          'Creada por el desarrollador Artem Savkin, bajo el nombre de usuario de GitHub [guinmoon](https://github.com/guinmoon), lanzada por primera vez en la App Store en diciembre de 2023.',
          'La ficha del App Store desapareció; el desarrollador [citó problemas con su cuenta](https://github.com/guinmoon/LLMFarm/issues/132) y el README aún dice que la app está «temporalmente no disponible».',
          'Ejecuta modelos GGUF mediante su propio motor basado en ggml/llama.cpp en más de 16 arquitecturas de modelos, incluidas LLaMA, Gemma, Qwen, Phi, Mixtral y DeepSeek.',
          'La wiki describe la carga, el ajuste fino y la fusión LoRA, pero ese código está comentado en las fuentes públicas.',
          'Solo iOS (16+) y macOS (13+); sin versión para Android, Windows o Linux.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sin actualizaciones de la app desde el 30 de enero de 2026. LLM Farm puede estar sin mantenimiento: el último cambio de código es del 9 de diciembre de 2025 y la última versión etiquetada es la 1.4.3 del 27 de enero de 2025. Revisa el repositorio antes de depender de ella.',
          },
          {
            type: 'note',
            text: 'Este análisis se basa en el [repositorio de GitHub](https://github.com/guinmoon/LLMFarm) (README, wiki, licencia, código, incidencias y versiones) y en el estado de la ficha del App Store. PromptQuorum no ha compilado ni probado LLM Farm para este análisis; las cifras de rendimiento de abajo son orientaciones generales para LLM locales, no mediciones de esta app.',
          },
          {
            type: 'warning',
            text: 'Ahora no se puede instalar LLM Farm desde el App Store ni desde TestFlight. La antigua ficha `apps.apple.com/app/llm-farm/id6461209867` ya no responde. Para usarla tienes que compilarla con Xcode y firmarla con tu propia cuenta de Apple.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: '¿Qué es LLM Farm?',
        content: [
          '**LLM Farm es una app móvil y de escritorio que descarga modelos de lenguaje abiertos en formato GGUF y los ejecuta localmente en un iPhone, iPad o Mac, usando una capa en Swift (la biblioteca propia del desarrollador, [llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift)) sobre [ggml](https://github.com/ggerganov/ggml) y llama.cpp como motor de inferencia.** La app en sí tiene [licencia MIT](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE), lo que significa que el código fuente completo es público y se puede inspeccionar, bifurcar (fork) o modificar libremente.',
          'LLM Farm admite muchas arquitecturas además de la familia LLaMA, como GPT-2, Starcoder, Falcon, MPT, Bloom, StableLM y RWKV, junto a modelos multimodales como LLaVA y Moondream. Su wiki también describe herramientas LoRA; en la sección LoRA de abajo ves qué contiene el código actual.',
        ],
        note: 'GGUF es un formato de archivo para empaquetar modelos de lenguaje abiertos cuantizados de forma que se ejecuten eficientemente en hardware de consumo mediante motores como llama.cpp y ggml, en lugar de llamar a una API en la nube en cada respuesta.',
      },
      history: {
        id: 'history-and-developer',
        title: '¿Quién creó LLM Farm?',
        content: [
          '**LLM Farm fue creada por el desarrollador Artem Savkin, que publica bajo el nombre de usuario de GitHub [guinmoon](https://github.com/guinmoon), y apareció por primera vez en la App Store el 13 de diciembre de 2023.** El [archivo LICENSE del repositorio](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) nombra a Artem Savkin como titular de los derechos de autor, con fecha de 2023.',
          `El proyecto se mantiene de forma independiente, sin una empresa financiada detrás. El [repositorio de GitHub](https://github.com/guinmoon/LLMFarm) se creó en junio de 2023 y tiene ${starsFor('es')('llm-farm')} estrellas. El desarrollador [escribió en julio de 2025](https://github.com/guinmoon/LLMFarm/issues/129) que el proyecto seguía vivo pero avanzaba despacio por falta de tiempo. El último cambio de código fue una actualización de llama.cpp el 9 de diciembre de 2025, seguida de un cambio en el README el 30 de enero de 2026. La última versión etiquetada es la 1.4.3 del 27 de enero de 2025.`,
        ],
        items: [
          'Desarrollador: Artem Savkin (GitHub: [guinmoon](https://github.com/guinmoon)), trabajando de forma independiente y no como empresa.',
          'Lanzamiento en la App Store: 13 de diciembre de 2023. Repositorio de GitHub creado: 14 de junio de 2023.',
          'Licencia: MIT, una licencia de código abierto permisiva, de uso, bifurcación y modificación libres. Titular de los derechos según el archivo LICENSE: Artem Savkin, 2023.',
          `${starsFor('es')('llm-farm')} estrellas en GitHub y un registro de incidencias con peticiones sobre la tienda y TestFlight abiertas.`,
          'Ritmo de desarrollo: sin actualizaciones desde el 30 de enero de 2026; sin versión etiquetada desde la 1.4.3 (27 de enero de 2025).',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: '¿Sigue LLM Farm en la App Store?',
        content: [
          '**No. LLM Farm no está disponible ahora en el App Store de Apple y su beta de TestFlight no admite nuevos probadores.** La app se publicó por primera vez el 13 de diciembre de 2023. La antigua ficha `apps.apple.com/app/llm-farm/id6461209867` ya no responde.',
          'El [19 de noviembre de 2025 el desarrollador escribió](https://github.com/guinmoon/LLMFarm/issues/132): «I have problems with my developer account, I will upload the app again as soon as I create a new one.» Es decir, problemas con su cuenta de desarrollador y una nueva subida cuando cree otra. Desde entonces no hay versión nueva en la tienda. El [README](https://github.com/guinmoon/LLMFarm) indica que la app está temporalmente no disponible en TestFlight y App Store. Una FAQ antigua de la wiki ofrecía una `.ipa` por correo; PromptQuorum no pudo confirmar que siga vigente.',
        ],
        items: [
          'App Store: sin ficha; el servicio de búsqueda de Apple no devuelve resultados para la app.',
          'TestFlight: el [enlace público de invitación](https://testflight.apple.com/join/6SpPLIVM) indica que la beta no admite nuevos probadores.',
          'Motivo indicado: problemas con la cuenta de desarrollador, según su comentario en GitHub. La fecha de retirada no se ha publicado.',
          'El antiguo dominio llmfarm.space muestra ahora una página de venta de dominios; no te fíes de enlaces antiguos.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo conseguir LLM Farm hoy',
        content: [
          '**LLM Farm no está en el App Store, así que para usarla hay que compilar el proyecto con Xcode, algo mucho más exigente que descargar una app.** Los pasos siguen el [repositorio de GitHub](https://github.com/guinmoon/LLMFarm) y la configuración de compilación de su biblioteca principal.',
        ],
        numberedItems: [
          {
            title: 'Instalar Xcode y una cuenta de desarrollador de Apple',
            whyItMatters: 'Necesitas un Mac con Xcode instalado y una cuenta de desarrollador de Apple gratuita o de pago para compilar y firmar la app para tu propio dispositivo. Este es el principal obstáculo para quienes no son desarrolladores.',
          },
          {
            title: 'Clonar el repositorio de forma recursiva',
            whyItMatters: 'Ejecuta `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm`; el indicador `--recurse-submodules` es necesario porque la biblioteca de inferencia subyacente `llmfarm_core` se trasladó a un repositorio separado y se incorpora como submódulo.',
          },
          {
            title: 'Compila el XCFramework de llama.cpp',
            whyItMatters: 'La biblioteca principal espera `llama.cpp/build-apple/llama.xcframework`, que no está en el repositorio. Ejecuta `build-xcframework.sh` dentro de `llmfarm_core.swift/llama.cpp`; necesita Xcode y CMake.',
          },
          {
            title: 'Abrir el proyecto en Xcode y compilarlo para tu dispositivo',
            whyItMatters: 'Abre el archivo de proyecto de Xcode, selecciona tu dispositivo o el destino Mac, configura tu propio equipo de firma de desarrollador y compila. Esto produce una app que puedes ejecutar en tu propio hardware, pero no una que puedas distribuir a otras personas a través de la App Store.',
          },
          {
            title: 'Descargar un modelo GGUF y cargarlo',
            whyItMatters: 'Una vez que la app esté en funcionamiento, añade un archivo de modelo GGUF (de Hugging Face u otra fuente) y cárgalo desde la pantalla de gestión de modelos de la app; luego empieza a chatear por completo en el dispositivo.',
          },
        ],
        note: 'Se da por hecho que conoces Xcode y la firma de código. Con una cuenta de Apple gratuita, los [perfiles de aprovisionamiento caducan a los 7 días](https://developer.apple.com/support/compare-memberships/) y hay que recompilar. Si no quieres eso, usa una app instalable como PocketPal AI o Private LLM.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: '¿Qué modelos admite LLM Farm?',
        itemHeadings: true,
        columns: ['Familia de modelos', 'Categoría', 'Notas'],
        rows: [
          {
            'Familia de modelos': 'LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, Yi, StableLM',
            'Categoría': 'Generación de texto',
            'Notas': 'Se cargan como archivos GGUF mediante el motor de la app basado en ggml/llama.cpp',
          },
          {
            'Familia de modelos': 'GPT-2, Starcoder, Falcon, MPT, Bloom, RWKV, Mamba, GPTNeoX, PLaMo',
            'Categoría': 'Generación de texto (arquitecturas antiguas o de nicho)',
            'Notas': 'Arquitecturas antiguas y de nicho que cita el README',
          },
          {
            'Familia de modelos': 'LLaVA (1.5/1.6), BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream',
            'Categoría': 'Multimodal (visión y lenguaje)',
            'Notas': 'Compatibilidad con entradas de imagen más texto, según el README del proyecto',
          },
          {
            'Familia de modelos': 'Cualquier otro modelo GGUF o GGJTv3',
            'Categoría': 'Importación personalizada',
            'Notas': 'GGUF requiere la extensión `.gguf`; el formato GGJTv3, más antiguo, requiere `.bin`, según el wiki del proyecto',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: '¿Está LLM Farm disponible en iPhone, iPad y Mac?',
        itemHeadings: true,
        columns: ['Plataforma', 'Disponibilidad', 'Notas'],
        rows: [
          {
            'Plataforma': 'iPhone / iPad',
            'Disponibilidad': 'Requiere compilarla mediante Xcode; no se puede instalar desde la App Store al momento de este análisis',
            'Notas': 'iOS 16 como mínimo, según el README del proyecto; se usa aceleración Metal para la inferencia en el dispositivo.',
          },
          {
            'Plataforma': 'Mac',
            'Disponibilidad': 'Requiere compilarla mediante Xcode',
            'Notas': 'macOS 13 como mínimo, según el README del proyecto; hay compatibilidad nativa con macOS junto a iOS/iPadOS en la misma base de código. Según el README, Metal no funciona en Mac con Intel.',
          },
          {
            'Plataforma': 'Android / Windows / Linux',
            'Disponibilidad': 'No compatible',
            'Notas': 'LLM Farm no tiene versión para Android, Windows ni Linux. Los usuarios de Android deberían considerar RikkaHub, ChatterUI o Maid.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: '¿Cuánto cuesta LLM Farm?',
        content: [
          '**LLM Farm en sí es gratuita y de código abierto bajo licencia MIT: no hay precio de compra ni suscripción por el código o la función de chat de la app.** PromptQuorum no encontró evidencia de compras dentro de la app, un nivel premium ni un mercado de pago dentro de LLM Farm en el repositorio, el wiki ni el texto histórico de la ficha de la App Store revisados para este artículo.',
          'El coste real de usar LLM Farm hoy es indirecto: se necesita un Mac para compilar la app (Xcode solo existe en macOS) y, según el tipo de cuenta de desarrollador de Apple, o bien no hay coste alguno (firma con equipo personal gratuito, limitada a los propios dispositivos con un certificado que se renueva aproximadamente cada siete días), o bien la cuota del [Apple Developer Program](https://developer.apple.com/programs/) para un certificado de firma de mayor duración. Más allá de eso, los archivos de modelos GGUF descargados ocupan espacio de almacenamiento, típicamente varios gigabytes por modelo, como con cualquier otra app de LLM local.',
        ],
        items: [
          '**La app en sí:** Gratuita, de código abierto con licencia MIT; no se encontró precio de compra por el código ni por sus funciones.',
          '**Compras dentro de la app:** No se encontró ninguna en las fuentes revisadas para este artículo.',
          '**Herramientas de compilación:** Xcode es gratis pero requiere un Mac. Con cuenta gratuita las compilaciones [caducan a los 7 días](https://developer.apple.com/support/compare-memberships/) (hasta 3 apps por dispositivo); el Apple Developer Program cuesta [99 USD al año](https://developer.apple.com/programs/whats-included/) o el equivalente en moneda local.',
          '**Coste de almacenamiento:** No monetario, pero real: cada archivo de modelo GGUF descargado ocupa espacio de almacenamiento, típicamente varios gigabytes por modelo.',
        ],
      },
      features: {
        id: 'key-features',
        title: '¿Qué funciones tiene LLM Farm?',
        content: [
          '**Más allá de ejecutar modelos GGUF localmente, el conjunto de funciones de LLM Farm se inclina, según su README y su wiki de GitHub, más hacia una herramienta de experimentación local de ML que hacia un simple cliente de chat.** Estas incluyen:',
        ],
        items: [
          '**Amplio soporte de arquitecturas.** El README cita más de 16 arquitecturas, entre ellas Starcoder, Falcon, MPT, Bloom, RWKV y GPTNeoX.',
          '**Modelos multimodales (visión y lenguaje).** La compatibilidad con LLaVA, BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL y Moondream permite a la app procesar indicaciones de imagen más texto, según el README.',
          '**Varios métodos de muestreo.** Temperature, Tail-Free Sampling (TFS), Locally Typical Sampling, Mirostat, Greedy y muestreo restringido por gramática figuran entre las opciones compatibles.',
          '**Salida restringida por gramática.** El muestreo por gramática permite restringir la salida de un modelo a una estructura definida (como JSON válido), útil para casos de uso de salida estructurada.',
          '**Plantillas de configuración de modelo y restauración de contexto.** Configuraciones guardadas por modelo, y la posibilidad de restaurar el estado de contexto de una conversación en lugar de reprocesarlo desde cero. El README de la biblioteca principal marca la restauración del contexto como no implementada.',
          '**Integración con Atajos de Apple.** La app se puede activar desde la app de automatización Atajos de Apple, según el README.',
          '**Generación aumentada por recuperación (RAG) básica.** El README menciona capacidad de RAG, aunque la documentación del proyecto no detalla, en el material revisado para este artículo, su método exacto de recuperación ni los formatos de documento compatibles.',
        ],
        note: 'La disponibilidad de funciones puede cambiar entre compilaciones, y como la app actualmente no se puede instalar desde la App Store, la versión que compiles por tu cuenta puede no coincidir con todas las funciones descritas en textos antiguos de la ficha de la App Store. Consulta el [repositorio de GitHub](https://github.com/guinmoon/LLMFarm) y su historial de commits para saber qué hay presente en el código fuente actual.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: '¿Funciona el ajuste fino LoRA en LLM Farm?',
        content: [
          '**La wiki del proyecto describe la carga, el ajuste fino y la fusión de adaptadores LoRA, pero el código público no los ejecuta.** En la [biblioteca principal](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) las funciones de ajuste fino y exportación están comentadas, igual que en el [cargador de modelos](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift) el código que aplica un adaptador. También ocurre en la versión que usa la 1.4.3.',
          'La [página de la wiki](https://github.com/guinmoon/LLMFarm/wiki/lora) sigue en línea y describe una carpeta `lora_adapters`, los menús FineTune y Merge Lora y un entrenamiento limitado en iOS a modelos de unos 3B parámetros. Los ajustes del chat aún muestran archivos de adaptadores, y las pantallas de ajuste fino existen en el código, pero ningún menú las abre.',
        ],
        items: [
          'No elijas LLM Farm para ajuste fino en el dispositivo salvo que quieras restaurar ese código tú mismo.',
          'Aún puedes elegir archivos de adaptador en los ajustes, pero el código que los aplica está comentado.',
          'Según la wiki, para la implementación anterior: con adaptador no hay memory mapping, así que se usa más RAM.',
          'Para ajustar modelos hoy, entrena en un ordenador y carga en el teléfono un GGUF ya fusionado.',
        ],
        note: 'Esto se basa en la lectura del código público. PromptQuorum no ha compilado la app ni ha observado su comportamiento en ejecución.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: '¿Qué hardware necesitas para LLM Farm?',
        content: [
          '**El modelo que elijas, no la app en sí, determina el umbral real de hardware: como orientación general para LLM locales, un modelo cuantizado de 2 a 4 mil millones de parámetros necesita aproximadamente 3-4 GB de RAM libre, mientras que un modelo de 7 a 8 mil millones de parámetros necesita 8 GB o más.** Esta es una orientación estándar de hardware para GGUF, no un benchmark específico de LLM Farm; PromptQuorum no ha medido de forma independiente el uso exacto de memoria de LLM Farm por modelo.',
          'En iPhone, iPad y Mac con Apple Silicon, LLM Farm usa aceleración Metal para la inferencia, lo que generalmente mejora la velocidad frente a la ejecución solo en CPU en hardware Apple Silicon. La app requiere como mínimo iOS 16 o macOS 13, según el README del proyecto, por lo que los dispositivos más antiguos que no puedan ejecutar esas versiones de sistema operativo no podrán usar la app, independientemente de la RAM.',
        ],
        items: [
          'Modelos pequeños (2-4 mil millones de parámetros, cuantizados): usables en la mayoría de los iPhone y Mac recientes con 4 GB+ de RAM libre.',
          'Modelos medianos (7-8 mil millones de parámetros, cuantizados): se recomiendan 8 GB o más de RAM del dispositivo para una respuesta aceptable.',
          'Más de 3B parámetros: según la wiki hacen falta los permisos Extended Virtual Addressing y límite de memoria ampliado; si no, puede cerrarse.',
          'Sistema operativo mínimo: iOS 16 o macOS 13, según el README de GitHub.',
          'Almacenamiento: reservar varios gigabytes de espacio libre por cada archivo de modelo GGUF descargado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le sirve LLM Farm',
        items: [
          '**Desarrolladores que se sientan cómodos compilando una app desde el código fuente en Xcode.** Como la App Store y TestFlight están actualmente cerrados, este es un requisito estricto, no un extra deseable.',
          '**Desarrolladores que quieran estudiar o restaurar el código LoRA.** Las fuentes de ajuste fino y exportación siguen en el repositorio, aunque comentadas.',
          '**Quien quiera muchas arquitecturas de modelos en un dispositivo móvil.** El README cita más de 16, incluidas las de nicho (RWKV, Mamba, GPTNeoX).',
          '**Usuarios que quieren inspeccionar o modificar el código ellos mismos.** La licencia MIT permite bifurcar y modificar, y la base de código es una referencia útil para entender una capa en Swift sobre llama.cpp/ggml.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'A quién no le sirve LLM Farm',
        items: [
          '**Quien no quiera compilar una app de iOS o macOS.** Es la principal razón para descartar LLM Farm: no hay instalación desde el App Store y TestFlight no admite nuevos probadores.',
          '**A usuarios que necesiten compatibilidad con Android, Windows o Linux.** LLM Farm es exclusiva de Apple; los usuarios de Android deberían considerar RikkaHub, ChatterUI o Maid, y los usuarios de escritorio sin Mac, Ollama, LM Studio o Jan AI.',
          '**A usuarios que quieran una app garantizadamente instalable hoy.** Tanto PocketPal AI como Private LLM se pueden instalar de inmediato desde la App Store sin compilar nada.',
          '**Quien necesite una app mantenida.** No hay actualizaciones desde el 30 de enero de 2026 ni versión etiquetada desde enero de 2025.',
          '**Quien necesite soporte o una hoja de ruta.** LLM Farm la mantiene un solo desarrollador, que no ha dado fecha de regreso al App Store.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm frente a alternativas',
        itemHeadings: true,
        columns: ['App', 'Licencia / coste', 'Plataformas', 'Vía de instalación actual'],
        rows: [
          {
            'App': 'LLM Farm',
            'Licencia / coste': 'Gratuita, código abierto (MIT)',
            'Plataformas': 'iPhone/iPad, Mac',
            'Vía de instalación actual': 'Solo compilación mediante Xcode; App Store y TestFlight cerrados',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Licencia / coste': 'Gratuita, código abierto (MIT)',
            'Plataformas': 'iPhone/iPad, Android',
            'Vía de instalación actual': 'App Store y Google Play, instalación directa',
          },
          {
            'App': '[Private LLM](/es/power-local-llm/private-llm-review)',
            'Licencia / coste': 'Pago único (EE. UU.: 4,99 $); código cerrado',
            'Plataformas': 'iPhone/iPad/Mac (solo Apple)',
            'Vía de instalación actual': 'App Store, instalación directa',
          },
          {
            'App': '[Locally AI](/es/power-local-llm/locally-ai-review)',
            'Licencia / coste': 'Gratis; código cerrado',
            'Plataformas': 'iPhone/iPad/Mac (solo Apple)',
            'Vía de instalación actual': 'App Store, instalación directa',
          },
          {
            'App': '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            'Licencia / coste': 'Gratuita con nivel de pago; código cerrado',
            'Plataformas': 'iPhone/iPad/Mac (solo Apple)',
            'Vía de instalación actual': 'App Store, instalación directa',
          },
          {
            'App': 'Layla',
            'Licencia / coste': 'App de pago / APK gratis limitada',
            'Plataformas': 'Android e iOS, según [layla-network.ai](https://www.layla-network.ai)',
            'Vía de instalación actual': 'App Store (EE. UU.: 19,99 $), Google Play o la APK del autor',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Licencia / coste': 'Gratuita, código abierto',
            'Plataformas': 'Android',
            'Vía de instalación actual': 'Google Play o compilación desde el código fuente',
          },
          {
            'App': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'Licencia / coste': 'Gratuita, código abierto (AGPL-3.0)',
            'Plataformas': 'Android',
            'Vía de instalación actual': 'Compilación o instalación de un APK de una versión publicada',
          },
          {
            'App': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'Licencia / coste': 'Gratuita, código abierto',
            'Plataformas': 'Android',
            'Vía de instalación actual': 'Versiones de GitHub o compilación desde el código fuente',
          },
          {
            'App': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'Licencia / coste': 'Gratuita, código abierto',
            'Plataformas': 'Android; iOS aún no disponible al momento de este análisis',
            'Vía de instalación actual': 'Google Play o el sitio de AnythingLLM Mobile',
          },
        ],
        note: 'La disponibilidad cambia a menudo en esta categoría. Revisa la página de cada proyecto antes de dar por actual un enlace o un precio.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Sigue existiendo LLM Farm?',
            a: 'No como app instalable. El código está en GitHub, pero no hay ficha en el App Store, TestFlight no admite nuevos probadores y el proyecto no se actualiza desde el 30 de enero de 2026. Solo queda compilarla en Xcode.',
          },
          {
            q: '¿Por qué se retiró LLM Farm de la App Store?',
            a: 'El desarrollador [escribió el 19 de noviembre de 2025](https://github.com/guinmoon/LLMFarm/issues/132) que tenía problemas con su cuenta de desarrollador y que volvería a subir la app al crear una nueva. Apple no ha publicado ninguna explicación y la fecha de retirada no está documentada.',
          },
          {
            q: '¿Es gratuita LLM Farm?',
            a: 'Sí. LLM Farm es gratuita y de código abierto bajo licencia MIT, y PromptQuorum no encontró evidencia de compras dentro de la app ni de un nivel de pago en las fuentes revisadas. El coste práctico es un Mac y Xcode para compilarla, además de una cuenta de desarrollador de Apple.',
          },
          {
            q: '¿Quién desarrolló LLM Farm?',
            a: 'LLM Farm fue creada por el desarrollador Artem Savkin, que publica bajo el nombre de usuario de GitHub [guinmoon](https://github.com/guinmoon). Se mantiene de forma independiente, no por una empresa.',
          },
          {
            q: '¿Es LLM Farm de código abierto?',
            a: 'Sí, el código fuente completo está publicado en [GitHub](https://github.com/guinmoon/LLMFarm) bajo licencia MIT, una licencia permisiva que permite el uso, la modificación y la redistribución libres.',
          },
          {
            q: '¿Puede LLM Farm hacer ajuste fino de modelos con LoRA?',
            a: 'No con el código público tal como está. La wiki describe la carga, el ajuste fino y la fusión LoRA, pero las funciones correspondientes están comentadas en la biblioteca principal. PromptQuorum no ha compilado la app para observarlo en ejecución.',
          },
          {
            q: '¿Funciona LLM Farm en Android?',
            a: 'No. LLM Farm solo admite iOS (16+) y macOS (13+), según su README de GitHub. Los usuarios de Android deberían considerar RikkaHub, ChatterUI o Maid.',
          },
          {
            q: '¿Cómo instalo LLM Farm sin la App Store?',
            a: 'Clona el [repositorio](https://github.com/guinmoon/LLMFarm) con `git clone --recurse-submodules`, compila el XCFramework de llama.cpp con `build-xcframework.sh` (necesita Xcode y CMake), abre el proyecto en Xcode, fírmalo con tu cuenta de Apple y compílalo para tu dispositivo.',
          },
          {
            q: '¿Cómo se compara LLM Farm con PocketPal AI o Private LLM?',
            a: 'PocketPal AI y LLM Farm son gratuitas y con licencia MIT, pero PocketPal AI se instala desde el App Store y Google Play y sigue actualizándose, mientras que LLM Farm hay que compilarla y no se actualiza desde el 30 de enero de 2026. Private LLM es de pago y de código cerrado. Mira la tabla de arriba.',
          },
          {
            q: '¿LLM Farm funciona en iPad?',
            a: 'Sí, el proyecto está pensado para iPhone, iPad y Mac, con iOS 16 o macOS 13 como mínimo. Como no hay instalación desde el App Store, en un iPad también tienes que compilarla en un Mac con Xcode.',
          },
          {
            q: '¿Puedo descargar LLM Farm por TestFlight o como IPA?',
            a: 'No desde una fuente oficial que PromptQuorum haya podido confirmar. La invitación de TestFlight no admite nuevos probadores y las releases de GitHub desde la versión 1.0 no incluyen archivos de la app. Cuidado con los IPA de terceros: no puedes comprobar qué contienen.',
          },
          {
            q: '¿Por qué un modelo no carga o LLM Farm se cierra?',
            a: 'La wiki del proyecto cita tres causas: tipo de inferencia incorrecto en los ajustes o formato de modelo antiguo (error de carga), contexto demasiado pequeño (error de evaluación) y falta de memoria (cierre). Prueba antes un modelo cuantizado más pequeño.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'LLM Farm es un cliente GGUF de código abierto compatible con muchas arquitecturas, pero hoy cuesta recomendarlo. No está en el App Store ni en TestFlight, el proyecto no se actualiza desde el 30 de enero de 2026 y las herramientas LoRA que describe la wiki están comentadas en el código público. Sigue teniendo sentido para desarrolladores que quieran leer o modificar un wrapper de llama.cpp en Swift. Si solo quieres chatear en privado en el teléfono, usa una app instalable y que se siga actualizando, como PocketPal AI o Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[LLM Farm en GitHub](https://github.com/guinmoon/LLMFarm) — código fuente, licencia (MIT), README, historial de commits y número de estrellas/forks citados en este análisis.',
          '[Archivo LICENSE de LLM Farm](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — texto de la licencia MIT y titular de los derechos de autor (Artem Savkin, 2023).',
          '[Wiki de LLM Farm: FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — notas de instalación y detalles de los formatos de archivo compatibles.',
          '[Wiki de LLM Farm: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — documentación sobre carga, ajuste fino y fusión de LoRA.',
          '[llmfarm_core.swift en GitHub](https://github.com/guinmoon/llmfarm_core.swift) — la biblioteca de inferencia subyacente citada en este análisis.',
          '[Historial de versiones de GitHub para guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm/releases) — última versión etiquetada (1.4.3, enero de 2025) citada en este análisis.',
          '[Incidencia #132 de GitHub: «Where is the app»](https://github.com/guinmoon/LLMFarm/issues/132): declaración del desarrollador del 19 de noviembre de 2025 sobre su cuenta.',
          '[Invitación de TestFlight de LLM Farm](https://testflight.apple.com/join/6SpPLIVM): la beta no admite nuevos probadores.',
          '[llmfarm_core.swift: LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) y [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift): el código LoRA comentado.',
          '[Apple: comparación de membresías](https://developer.apple.com/support/compare-memberships/) y [Developer Program](https://developer.apple.com/programs/whats-included/): límites de firma y cuota anual.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el comparativo de iOS, con alternativas instalables a LLM Farm.',
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una alternativa gratuita, de código abierto e instalable directamente para iPhone, iPad y Android.',
          '[Análisis de Private LLM](/es/power-local-llm/private-llm-review) — una alternativa de pago, de código cerrado, exclusiva de Apple, con un amplio catálogo de modelos.',
          '[Análisis de Enclave AI](/es/power-local-llm/enclave-ai-review) — una alternativa exclusiva de Apple con automatización de Siri y Atajos.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/es/power-local-llm/loci-ai-review-offline-local-ai) — una alternativa de pago, de código cerrado, en cinco plataformas, con una biblioteca de modelos seleccionada.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farm, análisis (2026): app GGUF de código abierto, fuera de la App Store',
      description:
        'Análisis de LLM Farm: la app GGUF con licencia MIT para iOS y macOS ya no está en el App Store. Lo que dijo el autor, cómo compilarla y el estado de LoRA.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'es',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'Usuarios de iOS y macOS con conocimientos técnicos que evalúan apps de IA local de código abierto' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'Ajuste fino LoRA' },
        { '@type': 'Thing', name: 'LLM local' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farm, análisis (2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-ja.webp',
    title: 'LLM Farmレビュー:オープンソースのGGUFアプリ、App Storeからは入手不可',
    seoTitle: 'LLM Farmレビュー:オープンソースのiOS向けGGUFランタイム',
    intro:
      'LLM Farmは、[ggml](https://github.com/ggerganov/ggml)とllama.cppをSwiftで包み、GGUF形式の言語モデルを端末上で直接動かすiOS・macOS向けの無料オープンソースアプリ（MITライセンス）です。開発者はArtem Savkin氏（GitHubでは[guinmoon](https://github.com/guinmoon)）で、2023年12月にApp Storeで公開されました。現在はApp StoreからもTestFlightからもインストールできず、2026年1月30日以降プロジェクトの更新がありません。このレビューでは、アプリの機能、開発者が説明したストアから消えた理由、LoRA機能についてソースコードから分かること、自分でビルドする方法を解説します。',
    metaDescription:
      'LLM Farmレビュー：MITライセンスのiOS・macOS向けGGUFアプリはApp Storeから消えています。開発者の説明、ビルド方法、LoRAの現状を解説します。',
    twitterDescription:
      'LLM Farmレビュー2026：オープンソースのGGUFアプリはApp Storeになく、ソースからのビルドが必要です。開発者の説明とLoRAの現状。',
    audience:
      '端末上で動くオープンソースのGGUFランタイムが欲しく、アプリをソースからビルドする意欲がある技術に慣れたiOS・macOSユーザー。',
    readTime: '読了時間: 11分',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm レビュー',
    targetKeywords: [
      'llm farm レビュー',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'iphoneでgguf モデルを実行',
      'オープンソース ios ローカルai アプリ',
      'llm farm 代替',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farmは、GGUF形式の言語モデルを端末上で動かすiOS・macOS向けの無料オープンソースアプリ（MITライセンス）ですが、現在はApp StoreからもTestFlightからもインストールできません。** 開発者はArtem Savkin氏（GitHubの[guinmoon](https://github.com/guinmoon)）で、GitHubスターは${starsFor('ja')('llm-farm')}です。2026年1月30日以降更新がないため、メンテナンスされていない可能性があります。利用する前に確認してください。開発者は[2025年11月19日にGitHubで](https://github.com/guinmoon/LLMFarm/issues/132)、開発者アカウントに問題があり、新しいアカウントを作り次第アプリを再アップロードすると書いています。それまではXcodeでソースからビルドする方法になります。`,
    quickAnswerTop: {
      ja: {
        question: 'LLM Farmはまだインストールできますか?価値はありますか?',
        answer:
          'App StoreとTestFlightからは入手できません。開発者は[2025年11月19日に](https://github.com/guinmoon/LLMFarm/issues/132)開発者アカウントの問題を挙げましたが、その後ストアの新版は出ておらず、2026年1月30日以降更新もありません。MacとAppleアカウントがあればXcodeで自分でビルドできます。タップするだけで入れたい場合は、PocketPal AI、Private LLM、Locally AIがApp Storeにあります。',
        bullets: [
          'MITライセンスの無料オープンソースで、開発者はArtem Savkin氏（GitHubの[guinmoon](https://github.com/guinmoon/LLMFarm)）です。',
          'App StoreとTestFlightからはインストールできません。開発者はアカウントの問題を理由に挙げています。',
          '2026年1月30日以降プロジェクトの更新はありません。最新のタグ付きリリースは2025年1月27日の1.4.3です。',
          'LoRAのファインチューニング、マージ、アダプター読み込みは、公開ソースコードではコメントアウトされています。',
          'ggml/llama.cppベースのエンジンで、16種類以上のアーキテクチャ（LLaMA、Gemma、Qwen、Phi、Mixtral、DeepSeekなど）のGGUFモデルを実行します。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'LLM Farmとは?', anchor: 'what-is-llm-farm' },
      { label: 'LLM Farmを開発したのは誰?', anchor: 'history-and-developer' },
      { label: 'LLM FarmはまだApp Storeにありますか?', anchor: 'app-store-status' },
      { label: '今LLM Farmを入手する方法', anchor: 'getting-started' },
      { label: 'LLM Farmが対応するモデルは?', anchor: 'models-supported' },
      { label: 'LLM FarmはiPhone、iPad、Macで使えますか?', anchor: 'platform-availability' },
      { label: 'LLM Farmの料金は?', anchor: 'pricing' },
      { label: 'LLM Farmの機能は?', anchor: 'key-features' },
      { label: 'LLM FarmでLoRAファインチューニングは使えますか？', anchor: 'lora-finetuning' },
      { label: '必要なハードウェアは?', anchor: 'hardware-requirements' },
      { label: 'LLM Farmが向いている人', anchor: 'who-should-use' },
      { label: 'LLM Farmが向いていない人', anchor: 'who-should-not-use' },
      { label: 'LLM Farmと代替アプリの比較', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要約',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Farmは、開発者Artem Savkin氏によるMITライセンスの無料オープンソースのiOS・macOSアプリで、GGUF言語モデルを端末上で実行しますが、現在はApp StoreにもTestFlightにもなく、唯一の入手方法は自分でソースコードからビルドすることです。',
          },
          {
            type: 'plain-terms',
            text: 'クラウドサーバーを使わず、自分のiPhoneやMac上で完全に動作するAIモデルとチャットできるアプリで、ソースコードも公開されていますが、現在はApp Storeから通常の方法でダウンロードすることができず、AppleのXcodeという開発ツールを使って自分でビルドする必要があります。',
          },
        ],
        items: [
          '無料でオープンソース(MITライセンス)。ソースコードと課題トラッカーは[GitHub](https://github.com/guinmoon/LLMFarm)で公開。',
          '開発者はArtem Savkin氏で、GitHubアカウント名は[guinmoon](https://github.com/guinmoon)。2023年12月にApp Storeで初公開。',
          'App Storeの掲載はなくなりました。開発者は[開発者アカウントの問題を挙げており](https://github.com/guinmoon/LLMFarm/issues/132)、READMEは今も「一時的に利用できない」と記しています。',
          '独自のggml/llama.cppベースのエンジンで、LLaMA、Gemma、Qwen、Phi、Mixtral、DeepSeekを含む16以上のモデルアーキテクチャのGGUFモデルを実行。',
          'WikiはLoRAの読み込み・ファインチューニング・マージを説明していますが、公開ソースではそのコードがコメントアウトされています。',
          'iOS(16以降)とmacOS(13以降)のみ。Android、Windows、Linux版はなし。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '2026年1月30日以降アプリの更新がありません。LLM Farmはメンテナンスされていない可能性があります。最後のコード変更は2025年12月9日、最新のタグ付きリリースは2025年1月27日の1.4.3です。利用する前にリポジトリを確認してください。',
          },
          {
            type: 'note',
            text: 'このレビューは、公開されている[GitHubリポジトリ](https://github.com/guinmoon/LLMFarm)（README、Wiki、ライセンス、ソースコード、Issue、リリース履歴）とApp Storeの掲載状況に基づきます。PromptQuorumは今回LLM Farmをビルドもテストもしていません。以下の性能の目安は一般的なローカルLLMの指針で、このアプリの実測値ではありません。',
          },
          {
            type: 'warning',
            text: 'LLM Farmは現在、App StoreとTestFlightのどちらからもインストールできません。以前の掲載ページ `apps.apple.com/app/llm-farm/id6461209867` は開けません。使うにはXcodeでソースからビルドし、自分のAppleアカウントで署名する必要があります。',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'LLM Farmとは?',
        content: [
          '**LLM Farmは、GGUF形式のオープンウェイト言語モデルをダウンロードし、iPhone、iPad、Mac上でローカルに実行するモバイル・デスクトップアプリで、開発者独自のSwiftラッパー([llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift)ライブラリ)を通じて[ggml](https://github.com/ggerganov/ggml)とllama.cppを推論エンジンとして使用します。** アプリ自体は[MITライセンス](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)であり、ソースコード全体が公開されていて、自由に閲覧・フォーク・改変できます。',
          'LLM FarmはLLaMA系以外にも、GPT-2、Starcoder、Falcon、MPT、Bloom、StableLM、RWKVなど多くのアーキテクチャと、LLaVAやMoondreamなどの視覚言語モデルに対応しています。WikiにはLoRA機能の説明もあります。現在のソースコードの内容は下のLoRAの項目をご覧ください。',
        ],
        note: 'GGUFは、量子化されたオープンウェイト言語モデルをパッケージ化するファイル形式で、応答のたびにクラウドAPIを呼び出す代わりに、llama.cppやggmlなどのランタイムを通じて一般的なハードウェア上で効率的に実行できるようにします。',
      },
      history: {
        id: 'history-and-developer',
        title: 'LLM Farmを開発したのは誰?',
        content: [
          '**LLM Farmは、GitHub上で[guinmoon](https://github.com/guinmoon)として公開している開発者Artem Savkin氏によって作られ、2023年12月13日に初めてApp Storeに登場しました。** [リポジトリのLICENSEファイル](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)には、著作権者としてArtem Savkin氏、2023年と記載されています。',
          `このプロジェクトは資金提供を受けた企業ではなく、個人が独立して運営しています。[GitHubリポジトリ](https://github.com/guinmoon/LLMFarm)は2023年6月に作成され、スターは${starsFor('ja')('llm-farm')}です。開発者は[2025年7月に](https://github.com/guinmoon/LLMFarm/issues/129)、プロジェクトは生きているが時間不足で進みが遅いと書いています。最後のコード変更は2025年12月9日のllama.cpp更新で、その後2026年1月30日にREADMEが変更されました。最新のタグ付きリリースは2025年1月27日の1.4.3です。`,
        ],
        items: [
          '開発者:Artem Savkin氏(GitHub:[guinmoon](https://github.com/guinmoon))。企業ではなく個人で開発。',
          'App Storeでの公開:2023年12月13日。GitHubリポジトリの作成:2023年6月14日。',
          'ライセンス:MIT — 自由な利用、フォーク、改変が可能な寛容型オープンソースライセンス。LICENSEファイルによる著作権者:Artem Savkin氏、2023年。',
          `GitHubスターは${starsFor('ja')('llm-farm')}。ストアやTestFlightに関するIssueが未解決のまま残っています。`,
          '開発状況：2026年1月30日以降更新なし。1.4.3（2025年1月27日）以降タグ付きリリースはありません。',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'LLM FarmはまだApp Storeにありますか?',
        content: [
          '**いいえ。LLM Farmは現在AppleのApp Storeで配信されておらず、TestFlightのベータ版も新規テスターを受け付けていません。** 初公開は2023年12月13日です。以前の掲載ページ `apps.apple.com/app/llm-farm/id6461209867` は開けません。',
          '開発者は[2025年11月19日に次のように書いています](https://github.com/guinmoon/LLMFarm/issues/132)。「I have problems with my developer account, I will upload the app again as soon as I create a new one.」つまり、開発者アカウントに問題があり、新しいアカウントを作り次第再アップロードするという内容です。以降、ストアの新版は出ていません。[README](https://github.com/guinmoon/LLMFarm)はTestFlightとApp Storeで一時的に利用できないと記しています。古いWikiのFAQにはメールで`.ipa`を作るという案内がありましたが、現在も有効かはPromptQuorumでは確認できませんでした。',
        ],
        items: [
          'App Store：掲載なし。Appleの検索サービスでもこのアプリは結果が返りません。',
          'TestFlight：[公開招待リンク](https://testflight.apple.com/join/6SpPLIVM)には、新規テスターを受け付けていないと表示されます。',
          '示された理由：開発者のGitHubコメントによれば開発者アカウントの問題です。削除日は公表されていません。',
          '旧プロジェクトドメインのllmfarm.spaceは現在ドメイン販売ページです。古いリンクを信用しないでください。',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: '今LLM Farmを入手する方法',
        content: [
          '**LLM FarmはApp Storeにないため、使うにはXcodeでソースからビルドする必要があり、アプリのダウンロードよりずっと手間がかかります。** 手順は[GitHubリポジトリ](https://github.com/guinmoon/LLMFarm)とコアライブラリのビルド設定に沿っています。',
        ],
        numberedItems: [
          {
            title: 'XcodeとApple Developerアカウントを用意する',
            whyItMatters: '自分の端末用にアプリをコンパイル・署名するには、Xcodeがインストールされたmacと、無料または有料のApple Developerアカウントが必要です。これが開発者以外にとって最大の障壁です。',
          },
          {
            title: 'リポジトリを再帰的にクローンする',
            whyItMatters: '`git clone --recurse-submodules https://github.com/guinmoon/LLMFarm`を実行します。`--recurse-submodules`オプションが必要なのは、基盤となる推論ライブラリ`llmfarm_core`が別リポジトリに移管され、サブモジュールとして取り込まれているためです。',
          },
          {
            title: 'llama.cppのXCFrameworkをビルドする',
            whyItMatters: 'コアライブラリは、リポジトリに含まれない `llama.cpp/build-apple/llama.xcframework` を参照します。`llmfarm_core.swift/llama.cpp` で `build-xcframework.sh` を実行してください。XcodeとCMakeが必要です。',
          },
          {
            title: 'Xcodeでプロジェクトを開き、端末向けにビルドする',
            whyItMatters: 'Xcodeのプロジェクトファイルを開き、自分の端末またはMacターゲットを選択し、自分の開発者署名チームを設定してビルドします。これで自分のハードウェア上で動くアプリが得られますが、App Store経由で他人に配布できるものではありません。',
          },
          {
            title: 'GGUFモデルをダウンロードして読み込む',
            whyItMatters: 'アプリが動作したら、Hugging Faceなどからダウンロードしたモデル(GGUF形式)を追加し、アプリのモデル管理画面から読み込みます。以降のチャットはすべて端末上で完結します。',
          },
        ],
        note: 'Xcodeとコード署名の知識が前提です。無料のAppleアカウントでは[プロビジョニングプロファイルが7日で失効し](https://developer.apple.com/support/compare-memberships/)、再ビルドが必要です。それを避けたい場合は、PocketPal AIやPrivate LLMなど直接インストールできるアプリを使ってください。',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'LLM Farmが対応するモデルは?',
        itemHeadings: true,
        columns: ['モデルファミリー', 'カテゴリー', '補足'],
        rows: [
          {
            'モデルファミリー': 'LLaMA、Gemma、Qwen、Phi、Mixtral、DeepSeek、Yi、StableLM',
            'カテゴリー': 'テキスト生成',
            '補足': 'アプリ独自のggml/llama.cppベースのエンジンでGGUFファイルとして読み込み',
          },
          {
            'モデルファミリー': 'GPT-2、Starcoder、Falcon、MPT、Bloom、RWKV、Mamba、GPTNeoX、PLaMo',
            'カテゴリー': 'テキスト生成(旧型・ニッチなアーキテクチャ)',
            '補足': 'READMEに記載の旧式・ニッチなアーキテクチャ',
          },
          {
            'モデルファミリー': 'LLaVA(1.5/1.6)、BakLLaVA、Obsidian、ShareGPT4V、MobileVLM、Yi-VL、Moondream',
            'カテゴリー': 'マルチモーダル(視覚言語)',
            '補足': 'READMEによれば画像とテキストを組み合わせた入力に対応',
          },
          {
            'モデルファミリー': 'その他のGGUFまたはGGJTv3モデル',
            'カテゴリー': 'カスタムインポート',
            '補足': 'プロジェクトWikiによると、GGUFは拡張子`.gguf`、旧形式のGGJTv3は`.bin`が必要',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'LLM FarmはiPhone、iPad、Macで使えますか?',
        itemHeadings: true,
        columns: ['プラットフォーム', '利用可否', '補足'],
        rows: [
          {
            'プラットフォーム': 'iPhone / iPad',
            '利用可否': 'Xcodeでのビルドが必要 — 本レビュー時点でApp Storeからインストール不可',
            '補足': 'プロジェクトREADMEによると最低iOS 16が必要。端末上の推論にはMetalアクセラレーションを使用。',
          },
          {
            'プラットフォーム': 'Mac',
            '利用可否': 'Xcodeでのビルドが必要',
            '補足': 'プロジェクトREADMEによると最低macOS 13が必要。同じコードベースにiOS/iPadOSと並んでネイティブのmacOSサポートが含まれる。READMEによると、MetalはIntel Macでは動作しません。',
          },
          {
            'プラットフォーム': 'Android / Windows / Linux',
            '利用可否': '非対応',
            '補足': 'LLM FarmにはAndroid、Windows、Linux版が存在しない。Androidユーザーは代わりにRikkaHub、ChatterUI、Maidを検討すべき。',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'LLM Farmの料金は?',
        content: [
          '**LLM Farm自体は無料でMITライセンスのオープンソースであり、アプリのコードやチャット機能に購入価格やサブスクリプションはありません。** 本記事のために調べたリポジトリ、Wiki、過去のApp Store掲載文のいずれにも、LLM Farm内でのアプリ内課金やプレミアムプラン、有料マーケットプレイスの証拠は見つかりませんでした。',
          '今LLM Farmを使う際の実質的なコストは間接的なものです。アプリをビルドするにはMacが必要(XcodeはmacOS専用)で、Apple Developerアカウントの種類によっては費用が一切かからない場合(無料のPersonal Teamでの署名で自分の端末に限定され、証明書は約7日ごとに更新が必要)か、より長期間有効な署名証明書を得るための[Apple Developer Program](https://developer.apple.com/programs/)の年会費が必要になります。それ以外に、ダウンロードしたGGUFモデルファイルは、他のローカルLLMアプリと同様、端末のストレージを消費します(通常モデルごとに数GB)。',
        ],
        items: [
          '**アプリ自体:** 無料、MITライセンスのオープンソース — コードや機能に対する購入価格は見つからなかった。',
          '**アプリ内課金:** 本記事で調べた情報源には見当たらなかった。',
          '**ビルド環境：** Xcodeは無料ですがMacが必要です。無料アカウントのビルドは[7日で失効します](https://developer.apple.com/support/compare-memberships/)（端末あたり3アプリまで）。Apple Developer Programは[年間99米ドル](https://developer.apple.com/programs/whats-included/)、または現地通貨の相当額です。',
          '**ストレージのコスト:** 金銭的ではないが実質的なコスト — ダウンロードしたGGUFモデルファイルごとに、通常数GBの端末ストレージを消費する。',
        ],
      },
      features: {
        id: 'key-features',
        title: 'LLM Farmの機能は?',
        content: [
          '**GGUFモデルをローカルで実行する以外にも、LLM FarmはそのGitHub READMEとWikiによれば、単純なチャットクライアントというよりローカルML実験ツールに近い機能を備えています。** 具体的には次のとおりです。',
        ],
        items: [
          '**幅広いアーキテクチャ対応。** READMEにはStarcoder、Falcon、MPT、Bloom、RWKV、GPTNeoXを含む16種類以上が記載されています。',
          '**マルチモーダル(視覚言語)モデル。** LLaVA、BakLLaVA、Obsidian、ShareGPT4V、MobileVLM、Yi-VL、Moondreamへの対応により、READMEによれば画像とテキストを組み合わせたプロンプトを処理できる。',
          '**複数のサンプリング方式。** Temperature、Tail-Free Sampling(TFS)、Locally Typical Sampling、Mirostat、Greedy、文法制約付きサンプリングが対応オプションとして記載されている。',
          '**文法制約付き出力。** Grammarサンプリングにより、モデルの出力を定義された構造(有効なJSONなど)に制約でき、構造化出力のユースケースに役立つ。',
          '**モデル設定テンプレートとコンテキスト復元。** モデルごとに設定を保存でき、会話のコンテキスト状態を最初から再処理せずに復元できる。コアライブラリのREADMEでは、コンテキスト状態の復元は未対応とされています。',
          '**Apple Shortcuts連携。** READMEによれば、AppleのShortcutsオートメーションアプリからアプリを起動できる。',
          '**基本的な検索拡張生成(RAG)。** READMEにはRAG機能の記載があるが、本記事で確認した資料には、正確な検索方式や対応するドキュメント形式についての詳細な記載はない。',
        ],
        note: '機能の有無はビルドごとに変わる可能性があり、アプリが現在App Storeからインストールできないため、自分でビルドしたバージョンが、過去のApp Store掲載文に記載されたすべての機能と一致するとは限りません。現在のソースコードで何が使えるかは、[GitHubリポジトリ](https://github.com/guinmoon/LLMFarm)とそのコミット履歴を確認してください。',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'LLM FarmでLoRAファインチューニングは使えますか？',
        content: [
          '**プロジェクトのWikiはLoRAアダプターの読み込み、ファインチューニング、マージを説明していますが、公開ソースコードではこれらは実行されません。** [コアライブラリ](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift)ではファインチューニングと書き出しの関数がコメントアウトされ、[モデルローダー](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift)でもアダプターを適用するコードがコメントアウトされています。1.4.3が参照する版でも同様です。',
          '[Wikiのページ](https://github.com/guinmoon/LLMFarm/wiki/lora)は今も公開されており、`lora_adapters`フォルダー、FineTuneとMerge Loraのメニュー、iOSでは約3Bパラメータのモデルまでという学習の制限を説明しています。チャット設定には今もアダプターファイルの一覧があり、ファインチューニング画面もコードに残っていますが、それを開くメニューはありません。',
        ],
        items: [
          'コードを自分で復元するつもりがなければ、端末上のファインチューニング目的でLLM Farmを選ばないでください。',
          'チャット設定でアダプターファイルは選べますが、適用するコードはコメントアウトされています。',
          'Wikiの旧実装の説明：アダプター使用時はmmapが使えないため、RAM使用量が増えます。',
          '現在ファインチューニングするなら、PCで学習し、マージ済みGGUFモデルをスマホに読み込みます。',
        ],
        note: 'これは公開ソースコードを読んだ結果です。PromptQuorumはアプリをビルドしておらず、実行時の挙動は確認していません。',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'LLM Farmに必要なハードウェアは?',
        content: [
          '**実際のハードウェアの目安を決めるのは選んだモデルであり、アプリ自体ではありません。一般的なローカルLLMの目安として、量子化された20〜40億パラメータのモデルにはおおよそ3〜4GBの空きRAMが、70〜80億パラメータのモデルには8GB以上が必要です。** これはGGUF全般に対する標準的なハードウェア目安であり、LLM Farm固有のベンチマークではありません。PromptQuorumはLLM Farmのモデルごとの正確なメモリ使用量を独自に測定していません。',
          'iPhone、iPad、Apple Silicon搭載MacではLLM FarmはMetalアクセラレーションを使って推論を行い、これはApple Silicon搭載機ではCPUのみでの実行より一般的に速度が向上します。プロジェクトREADMEによると、アプリには最低でもiOS 16またはmacOS 13が必要で、それらのOSバージョンを実行できない古い端末は、RAM容量にかかわらずアプリを使用できません。',
        ],
        items: [
          '小型モデル(20〜40億パラメータ、量子化):4GB以上の空きRAMがあれば、ほとんどの最近のiPhoneやMacで使用可能。',
          '中型モデル(70〜80億パラメータ、量子化):快適な応答性のためには8GB以上の端末RAMを推奨。',
          '3Bパラメータを超える場合：WikiによるとExtended Virtual Addressingとメモリ上限拡大のentitlementが必要で、ないと落ちることがあります。',
          '最低OS:プロジェクトREADMEによるとiOS 16またはmacOS 13。',
          'ストレージ:ダウンロードするGGUFモデルファイルごとに数GBの空き容量を見込んでおく。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'LLM Farmが向いている人',
        items: [
          '**Xcodeでソースコードからアプリをビルドすることに抵抗のない開発者。** App StoreとTestFlightが現在閉鎖されているため、これはあれば望ましい条件ではなく、必須の条件です。',
          '**LoRAのコードを調べたり復元したりしたい開発者。** ファインチューニングと書き出しのソースはリポジトリにありますが、コメントアウトされています。',
          '**モバイル端末で多くのアーキテクチャを使いたい人。** READMEには、RWKV、Mamba、GPTNeoXなどのニッチなものを含む16種類以上が記載されています。',
          '**コード自体を確認したり改変したりしたいユーザー。** MITライセンスによりフォークと改変が許可されており、コードベースはSwiftベースのllama.cpp/ggmlラッパーを理解するための有用な参考資料になる。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'LLM Farmが向いていない人',
        items: [
          '**iOSやmacOSアプリをソースからビルドしたくない人。** これがLLM Farmを避ける最大の理由です。App Storeからのインストールはできず、TestFlightは新規テスターを受け付けていません。',
          '**Android、Windows、Linuxのサポートが必要なユーザー。** LLM FarmはApple専用です。Androidユーザーは代わりにRikkaHub、ChatterUI、Maidを、Mac以外のデスクトップユーザーはOllama、LM Studio、Jan AIを検討すべきです。',
          '**今すぐ確実にインストールできるアプリを求めるユーザー。** PocketPal AIとPrivate LLMはいずれも、何もビルドせずにApp Storeから即座にインストールできます。',
          '**メンテナンスされているアプリが必要な人。** 2026年1月30日以降更新がなく、2025年1月以降タグ付きリリースもありません。',
          '**サポートや明確なロードマップが必要な人。** LLM Farmは開発者1人が運営しており、App Storeに戻る時期は示されていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farmと代替アプリの比較',
        itemHeadings: true,
        columns: ['アプリ', 'ライセンス / 料金', 'プラットフォーム', '現在のインストール方法'],
        rows: [
          {
            'アプリ': 'LLM Farm',
            'ライセンス / 料金': '無料、オープンソース(MIT)',
            'プラットフォーム': 'iPhone/iPad、Mac',
            '現在のインストール方法': 'Xcodeでのビルドのみ — App StoreとTestFlightは閉鎖中',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'ライセンス / 料金': '無料、オープンソース(MIT)',
            'プラットフォーム': 'iPhone/iPad、Android',
            '現在のインストール方法': 'App StoreとGoogle Playからワンタップでインストール',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            'ライセンス / 料金': '買い切り（米国4.99ドル）、クローズドソース',
            'プラットフォーム': 'iPhone/iPad/Mac(Apple専用)',
            '現在のインストール方法': 'App Storeからワンタップでインストール',
          },
          {
            'アプリ': '[Locally AI](/ja/power-local-llm/locally-ai-review)',
            'ライセンス / 料金': '無料、クローズドソース',
            'プラットフォーム': 'iPhone/iPad/Mac（Appleのみ）',
            '現在のインストール方法': 'App Storeからそのまま導入',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            'ライセンス / 料金': '無料+有料プラン;クローズドソース',
            'プラットフォーム': 'iPhone/iPad/Mac(Apple専用)',
            '現在のインストール方法': 'App Storeからワンタップでインストール',
          },
          {
            'アプリ': 'Layla',
            'ライセンス / 料金': '有料版／機能制限付き無料APK',
            'プラットフォーム': 'AndroidとiOS（[layla-network.ai](https://www.layla-network.ai)による）',
            '現在のインストール方法': 'App Store（米国19.99ドル）、Google Play、開発元のAPK',
          },
          {
            'アプリ': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'ライセンス / 料金': '無料、オープンソース',
            'プラットフォーム': 'Android',
            '現在のインストール方法': 'Google Playまたはソースコードからのビルド',
          },
          {
            'アプリ': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'ライセンス / 料金': '無料、オープンソース(AGPL-3.0)',
            'プラットフォーム': 'Android',
            '現在のインストール方法': 'ソースコードからのビルド、またはリリースAPKのサイドロード',
          },
          {
            'アプリ': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'ライセンス / 料金': '無料、オープンソース',
            'プラットフォーム': 'Android',
            '現在のインストール方法': 'GitHubのリリースまたはソースコードからのビルド',
          },
          {
            'アプリ': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'ライセンス / 料金': '無料、オープンソース',
            'プラットフォーム': 'Android;本レビュー時点でiOSは未提供',
            '現在のインストール方法': 'Google PlayまたはAnythingLLM Mobileサイト',
          },
        ],
        note: 'この分野では配信状況がよく変わります。リンクや価格が最新と判断する前に、各プロジェクトのページを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LLM Farmはまだ利用できますか?',
            a: 'インストールできるアプリとしては入手できません。ソースコードはGitHubで公開されていますが、App Storeの掲載はなく、TestFlightは新規テスターを受け付けず、2026年1月30日以降更新もありません。Xcodeでのビルドが唯一の方法です。',
          },
          {
            q: 'なぜLLM FarmはApp Storeから削除されたのですか?',
            a: '開発者は[2025年11月19日に](https://github.com/guinmoon/LLMFarm/issues/132)、開発者アカウントに問題があり、新しいアカウントを作り次第再アップロードすると書いています。Appleからの公式な説明はなく、削除日も記録されていません。',
          },
          {
            q: 'LLM Farmは無料ですか?',
            a: 'はい。LLM FarmはMITライセンスの無料オープンソースで、PromptQuorumが確認した情報源にはアプリ内課金や有料プランの証拠は見当たりませんでした。実際にかかるコストは、ビルド用のMacとXcode、そしてApple Developerアカウントです。',
          },
          {
            q: 'LLM Farmを開発したのは誰ですか?',
            a: 'LLM Farmは、GitHub上で[guinmoon](https://github.com/guinmoon)として公開している開発者Artem Savkin氏によって作られました。企業ではなく独立して維持されています。',
          },
          {
            q: 'LLM Farmはオープンソースですか?',
            a: 'はい、ソースコード全体が[GitHub](https://github.com/guinmoon/LLMFarm)上でMITライセンスの下に公開されています。MITライセンスは自由な利用、改変、再配布を認める寛容型ライセンスです。',
          },
          {
            q: 'LLM FarmはLoRAでモデルをファインチューニングできますか?',
            a: '現状の公開ソースコードでは使えません。WikiはLoRAの読み込み、ファインチューニング、マージを説明していますが、該当する関数はコアライブラリでコメントアウトされています。PromptQuorumはビルドして実行時の挙動を確認してはいません。',
          },
          {
            q: 'LLM FarmはAndroidで動きますか?',
            a: 'いいえ。LLM FarmはGitHub READMEによるとiOS(16以降)とmacOS(13以降)のみに対応しています。Androidユーザーは代わりにRikkaHub、ChatterUI、Maidを検討してください。',
          },
          {
            q: 'App StoreなしでLLM Farmをインストールするには?',
            a: '`git clone --recurse-submodules`で[リポジトリ](https://github.com/guinmoon/LLMFarm)を取得し、`build-xcframework.sh`でllama.cppのXCFrameworkをビルドします（XcodeとCMakeが必要）。次にXcodeでプロジェクトを開き、自分のAppleアカウントで署名して端末向けにビルドします。',
          },
          {
            q: 'LLM FarmはPocketPal AIやPrivate LLMと比べてどうですか?',
            a: 'PocketPal AIとLLM Farmはどちらも無料でMITライセンスですが、PocketPal AIはApp StoreとGoogle Playから導入でき、更新も続いています。LLM Farmはソースからのビルドが必要で、2026年1月30日以降更新がありません。Private LLMは有料のクローズドソースです。上の比較表もご覧ください。',
          },
          {
            q: 'LLM FarmはiPadで使えますか？',
            a: 'はい。プロジェクトはiPhone、iPad、Macを対象とし、最低要件はiOS 16またはmacOS 13です。App Storeから導入できないため、iPadの場合もMacのXcodeでビルドする必要があります。',
          },
          {
            q: 'LLM FarmをTestFlightやIPAでダウンロードできますか？',
            a: 'PromptQuorumが確認できた公式な入手元はありません。TestFlightの招待は新規テスターを受け付けず、GitHubのバージョン1.0以降のリリースにもアプリファイルはありません。第三者サイトのIPAは中身を確認できないため注意してください。',
          },
          {
            q: 'モデルが読み込めない、アプリが落ちるのはなぜですか？',
            a: 'プロジェクトのWikiは3つの原因を挙げています。チャット設定の推論タイプが違うかモデル形式が古い（読み込みエラー）、コンテキストサイズが小さすぎる（evalエラー）、メモリ不足（クラッシュ）です。まず小さい量子化モデルを試してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'LLM Farmは多くのモデルアーキテクチャに対応するオープンソースのGGUFクライアントですが、現時点ではおすすめしにくいアプリです。App StoreにもTestFlightにもなく、2026年1月30日以降更新がなく、Wikiが説明するLoRA機能は公開ソースでコメントアウトされています。SwiftのllamaCPPラッパーを読んだり改造したりしたい開発者には今も意味があります。スマホで手軽にプライベートなチャットをしたいだけなら、PocketPal AIやPrivate LLMのように導入でき、更新が続くアプリを選んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[LLM Farm on GitHub](https://github.com/guinmoon/LLMFarm) — 本レビューで参照したソースコード、ライセンス(MIT)、README、コミット履歴、スター・フォーク数。',
          '[LLM Farm LICENSEファイル](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — MITライセンスの本文と著作権者(Artem Savkin氏、2023年)。',
          '[LLM Farm Wiki: FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — インストールに関する注意点と対応ファイル形式の詳細。',
          '[LLM Farm Wiki: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — LoRAの読み込み、ファインチューニング、マージに関するドキュメント。',
          '[llmfarm_core.swift on GitHub](https://github.com/guinmoon/llmfarm_core.swift) — 本レビューで言及した基盤となる推論ライブラリ。',
          '[guinmoon/LLMFarmのGitHubリリース履歴](https://github.com/guinmoon/LLMFarm/releases) — 本レビューで言及した最後のタグ付きリリース(1.4.3、2025年1月)。',
          '[GitHub Issue #132「Where is the app」](https://github.com/guinmoon/LLMFarm/issues/132)：開発者アカウントに関する2025年11月19日の開発者の発言。',
          '[LLM FarmのTestFlight招待](https://testflight.apple.com/join/6SpPLIVM)：新規テスターを受け付けていません。',
          '[llmfarm_core.swift：LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift)と[LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift)：コメントアウトされたLoRAコード。',
          '[Apple：メンバーシップの比較](https://developer.apple.com/support/compare-memberships/)と[Developer Program](https://developer.apple.com/programs/whats-included/)：署名の制限と年会費。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — LLM Farmのインストール可能な代替アプリを比較したiOS向けまとめ記事。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iPhone、iPad、Android向けの無料でオープンソース、ワンタップインストール可能な代替アプリ。',
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — Apple専用の有料でクローズドソースの代替アプリで、大規模な厳選モデルカタログを持つ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — SiriとShortcutsのオートメーションを備えたApple専用の代替アプリ。',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/ja/power-local-llm/loci-ai-review-offline-local-ai) — 厳選モデルライブラリを持つ、5プラットフォーム対応の有料クローズドソース代替アプリ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farmレビュー(2026年):オープンソースのGGUFアプリ、App Storeからは入手不可',
      description:
        'LLM Farmレビュー：MITライセンスのiOS・macOS向けGGUFアプリはApp Storeから消えています。開発者の説明、ビルド方法、LoRAの現状を解説します。',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'ja',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'オープンソースのローカルAIアプリを検討している、技術に強いiOS・macOSユーザー' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'LoRAファインチューニング' },
        { '@type': 'Thing', name: 'ローカルLLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farmレビュー(2026年)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-pt.webp',
    title: 'LLM Farm, análise: app GGUF de código aberto, fora da App Store',
    seoTitle: 'LLM Farm análise: runtime GGUF de código aberto para iOS',
    intro:
      'O LLM Farm é um app gratuito e de código aberto (licença MIT) para iOS e macOS que executa modelos de linguagem GGUF direto no aparelho, por meio de uma camada em Swift sobre o [ggml](https://github.com/ggerganov/ggml) e o llama.cpp. Foi criado por Artem Savkin ([guinmoon](https://github.com/guinmoon) no GitHub) e chegou à App Store em dezembro de 2023. Hoje não dá para instalar pela App Store nem pelo TestFlight, e o projeto não é atualizado desde 30 de janeiro de 2026. Esta análise mostra o que o app faz, por que saiu da loja segundo o desenvolvedor, o que o código diz sobre as ferramentas LoRA e como compilá-lo.',
    metaDescription:
      'Análise do LLM Farm: o app GGUF com licença MIT para iOS e macOS saiu da App Store. O que o autor disse, como compilar e o estado do LoRA.',
    twitterDescription:
      'Análise do LLM Farm 2026: o app GGUF de código aberto saiu da App Store e só pode ser compilado do código. Declaração do autor e estado do LoRA.',
    audience:
      'Usuários de iOS e macOS com conforto técnico que querem um motor GGUF de código aberto no aparelho e aceitam compilar o app.',
    readTime: '11 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm análise',
    targetKeywords: [
      'llm farm análise',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'rodar modelos gguf no iphone',
      'app de ia local ios de código aberto',
      'alternativa ao llm farm',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**O LLM Farm é um app gratuito e de código aberto (licença MIT) para iOS e macOS que executa modelos GGUF no aparelho, e hoje não pode ser instalado pela App Store nem pelo TestFlight.** Desenvolvido por Artem Savkin ([guinmoon](https://github.com/guinmoon) no GitHub), tem ${starsFor('pt')('llm-farm')} estrelas no GitHub. O projeto não recebe atualizações desde 30 de janeiro de 2026, portanto pode estar sem manutenção; verifique isso antes de depender dele. O desenvolvedor [escreveu no GitHub em 19 de novembro de 2025](https://github.com/guinmoon/LLMFarm/issues/132) que havia problemas com a conta de desenvolvedor e que enviaria o app de novo depois de criar outra. Até lá, o caminho é compilar no Xcode.`,
    quickAnswerTop: {
      pt: {
        question: 'Ainda dá para instalar o LLM Farm, e vale a pena?',
        answer:
          'Não pela App Store nem pelo TestFlight. O desenvolvedor [informou em 19 de novembro de 2025](https://github.com/guinmoon/LLMFarm/issues/132) problemas com a conta de desenvolvedor; nenhuma versão nova saiu na loja e o projeto não é atualizado desde 30 de janeiro de 2026. Com um Mac e uma conta Apple você pode compilar o app no Xcode. Se quiser instalar com um toque, PocketPal AI, Private LLM e Locally AI estão na App Store.',
        bullets: [
          'Gratuito e de código aberto sob licença MIT, desenvolvido por Artem Savkin ([guinmoon](https://github.com/guinmoon/LLMFarm) no GitHub).',
          'Não instalável pela App Store nem pelo TestFlight; o desenvolvedor citou problemas com a conta.',
          'Sem atualização do projeto desde 30 de janeiro de 2026; a última versão marcada é a 1.4.3, de 27 de janeiro de 2025.',
          'Fine-tuning LoRA, mesclagem e carregamento de adaptadores estão comentados no código público.',
          'Executa modelos GGUF de mais de 16 arquiteturas (LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek e outras) com um motor baseado em ggml/llama.cpp.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o LLM Farm?', anchor: 'what-is-llm-farm' },
      { label: 'Quem criou o LLM Farm?', anchor: 'history-and-developer' },
      { label: 'O LLM Farm ainda está na App Store?', anchor: 'app-store-status' },
      { label: 'Como obter o LLM Farm hoje', anchor: 'getting-started' },
      { label: 'Quais modelos o LLM Farm suporta?', anchor: 'models-supported' },
      { label: 'O LLM Farm está disponível para iPhone, iPad e Mac?', anchor: 'platform-availability' },
      { label: 'Quanto custa o LLM Farm?', anchor: 'pricing' },
      { label: 'Quais recursos o LLM Farm tem?', anchor: 'key-features' },
      { label: 'O fine-tuning LoRA funciona no LLM Farm?', anchor: 'lora-finetuning' },
      { label: 'Que hardware você precisa?', anchor: 'hardware-requirements' },
      { label: 'Para quem o LLM Farm é indicado', anchor: 'who-should-use' },
      { label: 'Para quem o LLM Farm não é indicado', anchor: 'who-should-not-use' },
      { label: 'LLM Farm vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O LLM Farm é um app de iOS e macOS gratuito e de código aberto (licença MIT) para executar modelos de linguagem GGUF no dispositivo, criado pelo desenvolvedor Artem Savkin — atualmente não está disponível na App Store nem no TestFlight, e a única via é compilá-lo você mesmo a partir do código-fonte.',
          },
          {
            type: 'plain-terms',
            text: 'É um app que permitiria conversar com um modelo de IA rodando inteiramente no seu iPhone ou Mac, sem nenhum servidor na nuvem e com código-fonte público — mas atualmente não dá para baixá-lo da forma normal pela App Store; seria preciso compilá-lo você mesmo usando o Xcode, a ferramenta de desenvolvimento da Apple.',
          },
        ],
        items: [
          'Gratuito e de código aberto (licença MIT); código-fonte e rastreador de problemas são públicos no [GitHub](https://github.com/guinmoon/LLMFarm).',
          'Criado pelo desenvolvedor Artem Savkin, sob o nome de usuário do GitHub [guinmoon](https://github.com/guinmoon), lançado pela primeira vez na App Store em dezembro de 2023.',
          'A página na App Store sumiu; o desenvolvedor [citou problemas com a conta](https://github.com/guinmoon/LLMFarm/issues/132) e o README ainda diz que o app está “temporariamente indisponível”.',
          'Executa modelos GGUF usando seu próprio motor baseado em ggml/llama.cpp em mais de 16 arquiteturas de modelos, incluindo LLaMA, Gemma, Qwen, Phi, Mixtral e DeepSeek.',
          'A wiki descreve carregamento, fine-tuning e mesclagem LoRA, mas esse código está comentado nas fontes públicas.',
          'Somente iOS (16+) e macOS (13+) — sem versão para Android, Windows ou Linux.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sem atualização do app desde 30 de janeiro de 2026. O LLM Farm pode estar sem manutenção: a última mudança de código é de 9 de dezembro de 2025 e a última versão marcada é a 1.4.3, de 27 de janeiro de 2025. Confira o repositório antes de depender dele.',
          },
          {
            type: 'note',
            text: 'Esta análise se baseia no [repositório no GitHub](https://github.com/guinmoon/LLMFarm) (README, wiki, licença, código, issues e versões) e na situação da página na App Store. A PromptQuorum não compilou nem testou o LLM Farm para esta análise; os números de desempenho abaixo são referências gerais para LLMs locais, não medições deste app.',
          },
          {
            type: 'warning',
            text: 'Hoje não é possível instalar o LLM Farm pela App Store nem pelo TestFlight. A antiga página `apps.apple.com/app/llm-farm/id6461209867` não responde mais. Para usar o app, é preciso compilá-lo no Xcode e assiná-lo com sua própria conta Apple.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'O que é o LLM Farm?',
        content: [
          '**O LLM Farm é um app móvel e de desktop que baixa modelos de linguagem abertos no formato GGUF e os executa localmente em um iPhone, iPad ou Mac, usando uma camada em Swift (a biblioteca própria do desenvolvedor, [llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift)) sobre o [ggml](https://github.com/ggerganov/ggml) e o llama.cpp como motor de inferência.** O app em si é [licenciado sob MIT](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE), o que significa que o código-fonte completo é público e livre para inspecionar, bifurcar (fork) ou modificar.',
          'O LLM Farm oferece suporte a muitas arquiteturas além da família LLaMA, como GPT-2, Starcoder, Falcon, MPT, Bloom, StableLM e RWKV, além de modelos multimodais como LLaVA e Moondream. A wiki também descreve ferramentas LoRA; na seção LoRA abaixo está o que o código atual contém.',
        ],
        note: 'GGUF é um formato de arquivo para empacotar modelos de linguagem abertos quantizados de modo que rodem de forma eficiente em hardware de consumo por meio de runtimes como o llama.cpp e o ggml, em vez de chamar uma API na nuvem a cada resposta.',
      },
      history: {
        id: 'history-and-developer',
        title: 'Quem criou o LLM Farm?',
        content: [
          '**O LLM Farm foi criado pelo desenvolvedor Artem Savkin, que publica sob o nome de usuário do GitHub [guinmoon](https://github.com/guinmoon), e apareceu pela primeira vez na App Store em 13 de dezembro de 2023.** O [arquivo LICENSE no repositório](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) nomeia Artem Savkin como titular dos direitos autorais, datado de 2023.',
          `O projeto é mantido de forma independente, sem uma empresa financiada por trás. O [repositório no GitHub](https://github.com/guinmoon/LLMFarm) foi criado em junho de 2023 e tem ${starsFor('pt')('llm-farm')} estrelas. O desenvolvedor [escreveu em julho de 2025](https://github.com/guinmoon/LLMFarm/issues/129) que o projeto continuava vivo, mas andava devagar por falta de tempo. A última mudança de código foi uma atualização do llama.cpp em 9 de dezembro de 2025, seguida de uma alteração no README em 30 de janeiro de 2026. A última versão marcada é a 1.4.3, de 27 de janeiro de 2025.`,
        ],
        items: [
          'Desenvolvedor: Artem Savkin (GitHub: [guinmoon](https://github.com/guinmoon)), trabalhando de forma independente, não como empresa.',
          'Lançamento na App Store: 13 de dezembro de 2023. Repositório no GitHub criado: 14 de junho de 2023.',
          'Licença: MIT — licença de código aberto permissiva, livre para usar, bifurcar e modificar. Titular dos direitos segundo o arquivo LICENSE: Artem Savkin, 2023.',
          `${starsFor('pt')('llm-farm')} estrelas no GitHub e um rastreador de issues com pedidos sobre loja e TestFlight em aberto.`,
          'Ritmo de desenvolvimento: sem atualização desde 30 de janeiro de 2026; sem versão marcada desde a 1.4.3 (27 de janeiro de 2025).',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'O LLM Farm ainda está na App Store?',
        content: [
          '**Não. O LLM Farm não está disponível na App Store da Apple no momento, e a beta no TestFlight não aceita novos testadores.** O app foi publicado pela primeira vez em 13 de dezembro de 2023. A antiga página `apps.apple.com/app/llm-farm/id6461209867` não responde mais.',
          'Em [19 de novembro de 2025 o desenvolvedor escreveu](https://github.com/guinmoon/LLMFarm/issues/132): “I have problems with my developer account, I will upload the app again as soon as I create a new one.” Ou seja, problemas com a conta de desenvolvedor e novo envio depois de criar outra. Desde então não saiu versão nova na loja. O [README](https://github.com/guinmoon/LLMFarm) informa que o app está temporariamente indisponível no TestFlight e na App Store. Uma FAQ antiga da wiki oferecia uma `.ipa` por e-mail; a PromptQuorum não conseguiu confirmar se isso ainda vale.',
        ],
        items: [
          'App Store: sem página; o serviço de consulta da Apple não retorna resultado para o app.',
          'TestFlight: o [link público de convite](https://testflight.apple.com/join/6SpPLIVM) informa que a beta não aceita novos testadores.',
          'Motivo informado: problemas com a conta de desenvolvedor, segundo o comentário no GitHub. A data da remoção não foi publicada.',
          'O antigo domínio llmfarm.space agora exibe uma página de venda de domínio; não confie em links antigos para ele.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como obter o LLM Farm hoje',
        content: [
          '**O LLM Farm não está na App Store, então usá-lo exige compilar o projeto no Xcode, algo bem mais trabalhoso do que baixar um app.** Os passos seguem o [repositório no GitHub](https://github.com/guinmoon/LLMFarm) e a configuração de build da biblioteca principal.',
        ],
        numberedItems: [
          {
            title: 'Instale o Xcode e uma conta de desenvolvedor Apple',
            whyItMatters: 'Você precisa de um Mac com o Xcode instalado e de uma conta de desenvolvedor Apple gratuita ou paga para compilar e assinar o app para o seu próprio dispositivo. Essa é a principal barreira para quem não é desenvolvedor.',
          },
          {
            title: 'Clone o repositório de forma recursiva',
            whyItMatters: 'Execute `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm` — a opção `--recurse-submodules` é necessária porque a biblioteca de inferência subjacente `llmfarm_core` foi movida para um repositório separado e é incluída como submódulo.',
          },
          {
            title: 'Compile o XCFramework do llama.cpp',
            whyItMatters: 'A biblioteca principal espera `llama.cpp/build-apple/llama.xcframework`, que não está no repositório. Execute `build-xcframework.sh` em `llmfarm_core.swift/llama.cpp`; são necessários Xcode e CMake.',
          },
          {
            title: 'Abra o projeto no Xcode e compile para o seu dispositivo',
            whyItMatters: 'Abra o arquivo de projeto do Xcode, selecione seu dispositivo ou o destino Mac, defina sua própria equipe de assinatura de desenvolvedor e compile. Isso gera um app que roda no seu próprio hardware, mas não um que você possa distribuir a outras pessoas pela App Store.',
          },
          {
            title: 'Baixe um modelo GGUF e carregue-o',
            whyItMatters: 'Depois que o app estiver rodando, adicione um arquivo de modelo GGUF (do Hugging Face ou de outra fonte) e carregue-o pela tela de gerenciamento de modelos do app; em seguida, comece a conversar inteiramente no dispositivo.',
          },
        ],
        note: 'Isso pressupõe familiaridade com Xcode e assinatura de código. Com conta Apple gratuita, os [perfis de provisionamento expiram em 7 dias](https://developer.apple.com/support/compare-memberships/) e é preciso recompilar. Se não quiser isso, use um app instalável como PocketPal AI ou Private LLM.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Quais modelos o LLM Farm suporta?',
        itemHeadings: true,
        columns: ['Família de modelos', 'Categoria', 'Observações'],
        rows: [
          {
            'Família de modelos': 'LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, Yi, StableLM',
            'Categoria': 'Geração de texto',
            'Observações': 'Carregados como arquivos GGUF pelo motor da app baseado em ggml/llama.cpp',
          },
          {
            'Família de modelos': 'GPT-2, Starcoder, Falcon, MPT, Bloom, RWKV, Mamba, GPTNeoX, PLaMo',
            'Categoria': 'Geração de texto (arquiteturas antigas / de nicho)',
            'Observações': 'Arquiteturas antigas e de nicho citadas no README',
          },
          {
            'Família de modelos': 'LLaVA (1.5/1.6), BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream',
            'Categoria': 'Multimodal (visão e linguagem)',
            'Observações': 'Suporte a entradas de imagem mais texto, segundo o README do projeto',
          },
          {
            'Família de modelos': 'Qualquer outro modelo GGUF ou GGJTv3',
            'Categoria': 'Importação personalizada',
            'Observações': 'O GGUF exige a extensão `.gguf`; o formato mais antigo GGJTv3 exige `.bin`, segundo o wiki do projeto',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'O LLM Farm está disponível para iPhone, iPad e Mac?',
        itemHeadings: true,
        columns: ['Plataforma', 'Disponibilidade', 'Observações'],
        rows: [
          {
            'Plataforma': 'iPhone / iPad',
            'Disponibilidade': 'Exige compilação via Xcode — não instalável pela App Store no momento desta análise',
            'Observações': 'iOS 16 no mínimo, segundo o README do projeto; a aceleração Metal é usada para inferência no dispositivo.',
          },
          {
            'Plataforma': 'Mac',
            'Disponibilidade': 'Exige compilação via Xcode',
            'Observações': 'macOS 13 no mínimo, segundo o README do projeto; suporte nativo ao macOS junto com iOS/iPadOS está presente na mesma base de código. Segundo o README, o Metal não funciona em Macs com Intel.',
          },
          {
            'Plataforma': 'Android / Windows / Linux',
            'Disponibilidade': 'Não suportado',
            'Observações': 'O LLM Farm não tem versão para Android, Windows ou Linux. Usuários de Android devem considerar RikkaHub, ChatterUI ou Maid.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Quanto custa o LLM Farm?',
        content: [
          '**O LLM Farm em si é gratuito e de código aberto sob licença MIT — não há preço de compra nem assinatura pelo código ou pela função de chat do app.** A PromptQuorum não encontrou evidência de compras dentro do app, de um plano premium ou de um marketplace pago dentro do LLM Farm no repositório, no wiki ou no texto histórico da ficha da App Store revisados para este artigo.',
          'O custo real de usar o LLM Farm hoje é indireto: é preciso um Mac para compilar o app (o Xcode só existe no macOS) e, dependendo do tipo de conta de desenvolvedor Apple, ou nenhum custo (assinatura com equipe pessoal gratuita, limitada aos seus próprios dispositivos com um certificado que precisa ser renovado a cada sete dias, aproximadamente), ou a taxa do [Apple Developer Program](https://developer.apple.com/programs/) para um certificado de assinatura com validade mais longa. Além disso, os arquivos de modelos GGUF baixados ocupam espaço de armazenamento, tipicamente vários gigabytes por modelo, assim como em qualquer outro app de LLM local.',
        ],
        items: [
          '**O app em si:** Gratuito, código aberto sob licença MIT — nenhum preço de compra encontrado para o código ou suas funcionalidades.',
          '**Compras dentro do app:** Nenhuma encontrada nas fontes revisadas para este artigo.',
          '**Ferramentas de build:** o Xcode é gratuito, mas exige um Mac. Com conta gratuita os builds [expiram em 7 dias](https://developer.apple.com/support/compare-memberships/) (até 3 apps por aparelho); o Apple Developer Program custa [US$ 99 por ano](https://developer.apple.com/programs/whats-included/) ou o equivalente em moeda local.',
          '**Custo de armazenamento:** Não monetário, mas real — cada arquivo de modelo GGUF baixado ocupa espaço de armazenamento, tipicamente vários gigabytes por modelo.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Quais recursos o LLM Farm tem?',
        content: [
          '**Além de executar modelos GGUF localmente, o conjunto de recursos do LLM Farm se assemelha, segundo seu README e wiki no GitHub, mais a uma ferramenta local de experimentação em ML do que a um simples cliente de chat.** Incluem-se:',
        ],
        items: [
          '**Amplo suporte a arquiteturas.** O README cita mais de 16 arquiteturas, entre elas Starcoder, Falcon, MPT, Bloom, RWKV e GPTNeoX.',
          '**Modelos multimodais (visão e linguagem).** O suporte a LLaVA, BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL e Moondream permite ao app processar prompts de imagem mais texto, segundo o README.',
          '**Vários métodos de amostragem.** Temperature, Tail-Free Sampling (TFS), Locally Typical Sampling, Mirostat, Greedy e amostragem com restrição de gramática estão entre as opções suportadas.',
          '**Saída com restrição de gramática.** A amostragem por gramática permite restringir a saída de um modelo a uma estrutura definida (como JSON válido), útil para casos de uso de saída estruturada.',
          '**Modelos de configuração e restauração de contexto.** Configurações salvas por modelo, e a possibilidade de restaurar o estado de contexto de uma conversa em vez de reprocessá-lo do zero. O README da biblioteca principal marca a restauração do contexto como não implementada.',
          '**Integração com os Atalhos da Apple.** O app pode ser acionado a partir do app de automação Atalhos da Apple, segundo o README.',
          '**Geração aumentada por recuperação (RAG) básica.** O README lista capacidade de RAG, mas a documentação do projeto não detalha, no material revisado para este artigo, seu método exato de recuperação nem os formatos de documento suportados.',
        ],
        note: 'A disponibilidade de recursos pode variar entre compilações, e como o app atualmente não pode ser instalado pela App Store, a versão que você compilar pode não corresponder a todos os recursos descritos em textos antigos da ficha da App Store. Confira o [repositório no GitHub](https://github.com/guinmoon/LLMFarm) e seu histórico de commits para saber o que está presente no código-fonte atual.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'O fine-tuning LoRA funciona no LLM Farm?',
        content: [
          '**A wiki do projeto descreve carregamento, fine-tuning e mesclagem de adaptadores LoRA, mas o código público não os executa.** Na [biblioteca principal](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift), as funções de fine-tuning e exportação estão comentadas, assim como, no [carregador de modelos](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift), o código que aplica um adaptador. O mesmo vale para a versão usada pela 1.4.3.',
          'A [página da wiki](https://github.com/guinmoon/LLMFarm/wiki/lora) continua no ar e descreve uma pasta `lora_adapters`, os menus FineTune e Merge Lora e um treino limitado no iOS a modelos de cerca de 3B parâmetros. As configurações do chat ainda listam arquivos de adaptador, e as telas de fine-tuning existem no código, mas nenhum menu as abre.',
        ],
        items: [
          'Não escolha o LLM Farm para fine-tuning no aparelho, a menos que queira restaurar esse código você mesmo.',
          'Ainda dá para escolher arquivos de adaptador nas configurações, mas o código que os aplica está comentado.',
          'Segundo a wiki, na implementação anterior: com adaptador não há memory mapping, então o uso de RAM é maior.',
          'Para ajustar modelos hoje, treine em um computador e carregue no celular um GGUF já mesclado.',
        ],
        note: 'Isso vem da leitura do código público. A PromptQuorum não compilou o app nem observou o comportamento em execução.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'Que hardware você precisa para o LLM Farm?',
        content: [
          '**O modelo escolhido, não o app em si, define o piso real de hardware — como orientação geral para LLMs locais, um modelo quantizado de 2 a 4 bilhões de parâmetros precisa de cerca de 3 a 4 GB de RAM livre, enquanto um modelo de 7 a 8 bilhões de parâmetros precisa de 8 GB ou mais.** Essa é uma orientação padrão de hardware para GGUF, não um benchmark específico do LLM Farm; a PromptQuorum não mediu de forma independente o uso exato de memória do LLM Farm por modelo.',
          'No iPhone, iPad e Macs com Apple Silicon, o LLM Farm usa aceleração Metal para inferência, o que geralmente melhora a velocidade em relação à execução somente em CPU em hardware Apple Silicon. O app exige, no mínimo, iOS 16 ou macOS 13, segundo o README do projeto, então dispositivos mais antigos que não conseguem rodar essas versões de sistema operacional não conseguem rodar o app, independentemente da RAM.',
        ],
        items: [
          'Modelos pequenos (2 a 4 bilhões de parâmetros, quantizados): usáveis na maioria dos iPhones e Macs recentes com 4 GB+ de RAM livre.',
          'Modelos de porte médio (7 a 8 bilhões de parâmetros, quantizados): 8 GB ou mais de RAM do dispositivo recomendados para uma responsividade aceitável.',
          'Acima de 3B parâmetros: segundo a wiki, são necessários os entitlements Extended Virtual Addressing e limite de memória ampliado, senão pode travar.',
          'Sistema operacional mínimo: iOS 16 ou macOS 13, segundo o README do GitHub.',
          'Armazenamento: reserve vários gigabytes de espaço livre por arquivo de modelo GGUF baixado.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem o LLM Farm é indicado',
        items: [
          '**Desenvolvedores confortáveis em compilar um app a partir do código-fonte no Xcode.** Como a App Store e o TestFlight estão atualmente fechados, isso é um requisito rígido, não um diferencial opcional.',
          '**Desenvolvedores que queiram estudar ou restaurar o código LoRA.** As fontes de fine-tuning e exportação continuam no repositório, embora comentadas.',
          '**Quem quer muitas arquiteturas de modelos em um dispositivo móvel.** O README cita mais de 16, incluindo as de nicho (RWKV, Mamba, GPTNeoX).',
          '**Usuários que querem inspecionar ou modificar o código eles mesmos.** A licença MIT permite bifurcar e modificar, e a base de código é uma referência útil para entender uma camada em Swift sobre o llama.cpp/ggml.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem o LLM Farm não é indicado',
        items: [
          '**Quem não quer compilar um app de iOS ou macOS.** É o principal motivo para descartar o LLM Farm: não há instalação pela App Store e o TestFlight não aceita novos testadores.',
          '**Usuários que precisam de suporte a Android, Windows ou Linux.** O LLM Farm é exclusivo da Apple; usuários de Android devem considerar RikkaHub, ChatterUI ou Maid, e usuários de desktop sem Mac devem considerar Ollama, LM Studio ou Jan AI.',
          '**Usuários que querem um app garantidamente instalável hoje.** Tanto o PocketPal AI quanto o Private LLM são instaláveis imediatamente pela App Store, sem compilar nada.',
          '**Quem precisa de um app mantido.** Não há atualização desde 30 de janeiro de 2026 nem versão marcada desde janeiro de 2025.',
          '**Quem precisa de suporte ou de um roteiro definido.** O LLM Farm é mantido por um único desenvolvedor, que não deu data de retorno à App Store.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm vs. alternativas',
        itemHeadings: true,
        columns: ['App', 'Licença / custo', 'Plataformas', 'Via de instalação atual'],
        rows: [
          {
            'App': 'LLM Farm',
            'Licença / custo': 'Gratuito, código aberto (MIT)',
            'Plataformas': 'iPhone/iPad, Mac',
            'Via de instalação atual': 'Apenas compilação via Xcode — App Store e TestFlight fechados',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Licença / custo': 'Gratuito, código aberto (MIT)',
            'Plataformas': 'iPhone/iPad, Android',
            'Via de instalação atual': 'App Store e Google Play, instalação direta',
          },
          {
            'App': '[Private LLM](/pt/power-local-llm/private-llm-review)',
            'Licença / custo': 'Pagamento único (EUA: US$ 4,99); código fechado',
            'Plataformas': 'iPhone/iPad/Mac (somente Apple)',
            'Via de instalação atual': 'App Store, instalação direta',
          },
          {
            'App': '[Locally AI](/pt/power-local-llm/locally-ai-review)',
            'Licença / custo': 'Gratuito; código fechado',
            'Plataformas': 'iPhone/iPad/Mac (só Apple)',
            'Via de instalação atual': 'App Store, instalação direta',
          },
          {
            'App': '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            'Licença / custo': 'Gratuito com plano pago; código fechado',
            'Plataformas': 'iPhone/iPad/Mac (somente Apple)',
            'Via de instalação atual': 'App Store, instalação direta',
          },
          {
            'App': 'Layla',
            'Licença / custo': 'App pago / APK grátis limitado',
            'Plataformas': 'Android e iOS, segundo [layla-network.ai](https://www.layla-network.ai)',
            'Via de instalação atual': 'App Store (EUA: US$ 19,99), Google Play ou APK do autor',
          },
          {
            'App': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'Licença / custo': 'Gratuito, código aberto',
            'Plataformas': 'Android',
            'Via de instalação atual': 'Google Play ou compilação a partir do código-fonte',
          },
          {
            'App': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'Licença / custo': 'Gratuito, código aberto (AGPL-3.0)',
            'Plataformas': 'Android',
            'Via de instalação atual': 'Compilação ou instalação de um APK de versão publicada',
          },
          {
            'App': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'Licença / custo': 'Gratuito, código aberto',
            'Plataformas': 'Android',
            'Via de instalação atual': 'Versões no GitHub ou compilação a partir do código-fonte',
          },
          {
            'App': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'Licença / custo': 'Gratuito, código aberto',
            'Plataformas': 'Android; iOS ainda não disponível no momento desta análise',
            'Via de instalação atual': 'Google Play ou o site do AnythingLLM Mobile',
          },
        ],
        note: 'A disponibilidade muda com frequência nesta categoria. Confira a página de cada projeto antes de considerar um link ou preço atual.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LLM Farm ainda existe?',
            a: 'Não como app instalável. O código está no GitHub, mas não há página na App Store, o TestFlight não aceita novos testadores e o projeto não é atualizado desde 30 de janeiro de 2026. Resta compilar no Xcode.',
          },
          {
            q: 'Por que o LLM Farm foi removido da App Store?',
            a: 'O desenvolvedor [escreveu em 19 de novembro de 2025](https://github.com/guinmoon/LLMFarm/issues/132) que tinha problemas com a conta de desenvolvedor e que enviaria o app de novo após criar outra. A Apple não publicou explicação e a data da remoção não está documentada.',
          },
          {
            q: 'O LLM Farm é gratuito?',
            a: 'Sim. O LLM Farm é gratuito e de código aberto sob licença MIT, e a PromptQuorum não encontrou evidência de compras dentro do app nem de um plano pago nas fontes revisadas. O custo prático é um Mac e o Xcode para compilá-lo, mais uma conta de desenvolvedor Apple.',
          },
          {
            q: 'Quem desenvolveu o LLM Farm?',
            a: 'O LLM Farm foi criado pelo desenvolvedor Artem Savkin, que publica sob o nome de usuário do GitHub [guinmoon](https://github.com/guinmoon). Ele é mantido de forma independente, não por uma empresa.',
          },
          {
            q: 'O LLM Farm é de código aberto?',
            a: 'Sim, o código-fonte completo é publicado no [GitHub](https://github.com/guinmoon/LLMFarm) sob licença MIT, uma licença permissiva que permite uso, modificação e redistribuição livres.',
          },
          {
            q: 'O LLM Farm consegue ajustar (fine-tuning) modelos com LoRA?',
            a: 'Não com o código público como está. A wiki descreve carregamento, fine-tuning e mesclagem LoRA, mas as funções correspondentes estão comentadas na biblioteca principal. A PromptQuorum não compilou o app para observar isso em execução.',
          },
          {
            q: 'O LLM Farm funciona no Android?',
            a: 'Não. O LLM Farm suporta apenas iOS (16+) e macOS (13+), segundo seu README no GitHub. Usuários de Android devem considerar RikkaHub, ChatterUI ou Maid.',
          },
          {
            q: 'Como instalo o LLM Farm sem a App Store?',
            a: 'Clone o [repositório](https://github.com/guinmoon/LLMFarm) com `git clone --recurse-submodules`, compile o XCFramework do llama.cpp com `build-xcframework.sh` (precisa de Xcode e CMake), abra o projeto no Xcode, assine com sua conta Apple e compile para o seu aparelho.',
          },
          {
            q: 'Como o LLM Farm se compara ao PocketPal AI ou ao Private LLM?',
            a: 'PocketPal AI e LLM Farm são gratuitos e têm licença MIT, mas o PocketPal AI se instala pela App Store e Google Play e segue sendo atualizado, enquanto o LLM Farm precisa ser compilado e não é atualizado desde 30 de janeiro de 2026. O Private LLM é pago e de código fechado. Veja a tabela acima.',
          },
          {
            q: 'O LLM Farm funciona no iPad?',
            a: 'Sim, o projeto é voltado a iPhone, iPad e Mac, com iOS 16 ou macOS 13 como mínimo. Como não há instalação pela App Store, no iPad você também precisa compilar o app em um Mac com Xcode.',
          },
          {
            q: 'Posso baixar o LLM Farm pelo TestFlight ou como IPA?',
            a: 'Não de uma fonte oficial que a PromptQuorum tenha conseguido confirmar. O convite do TestFlight não aceita novos testadores e os releases no GitHub a partir da versão 1.0 não trazem arquivos do app. Cuidado com IPAs de sites de terceiros: não dá para conferir o conteúdo.',
          },
          {
            q: 'Por que um modelo não carrega ou o LLM Farm trava?',
            a: 'A wiki do projeto cita três causas: tipo de inferência errado nas configurações ou formato de modelo antigo (erro de carregamento), contexto pequeno demais (erro de avaliação) e pouca memória (travamento). Tente primeiro um modelo quantizado menor.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O LLM Farm é um cliente GGUF de código aberto com suporte a muitas arquiteturas, mas hoje é difícil recomendá-lo. Ele está fora da App Store e do TestFlight, o projeto não é atualizado desde 30 de janeiro de 2026 e as ferramentas LoRA descritas na wiki estão comentadas no código público. Ainda faz sentido para desenvolvedores que queiram ler ou modificar um wrapper do llama.cpp em Swift. Se você só quer conversar em privado no celular, use um app instalável e ainda atualizado, como PocketPal AI ou Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[LLM Farm no GitHub](https://github.com/guinmoon/LLMFarm) — código-fonte, licença (MIT), README, histórico de commits e números de estrelas/forks citados nesta análise.',
          '[Arquivo LICENSE do LLM Farm](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — texto da licença MIT e titular dos direitos autorais (Artem Savkin, 2023).',
          '[Wiki do LLM Farm: FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — notas de instalação e detalhes dos formatos de arquivo suportados.',
          '[Wiki do LLM Farm: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — documentação sobre carregamento, ajuste fino e fusão de LoRA.',
          '[llmfarm_core.swift no GitHub](https://github.com/guinmoon/llmfarm_core.swift) — a biblioteca de inferência subjacente citada nesta análise.',
          '[Histórico de versões no GitHub para guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm/releases) — última versão marcada (1.4.3, janeiro de 2025) citada nesta análise.',
          '[Issue #132 no GitHub: “Where is the app”](https://github.com/guinmoon/LLMFarm/issues/132): declaração do desenvolvedor de 19 de novembro de 2025 sobre a conta.',
          '[Convite do TestFlight do LLM Farm](https://testflight.apple.com/join/6SpPLIVM): a beta não aceita novos testadores.',
          '[llmfarm_core.swift: LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) e [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift): o código LoRA comentado.',
          '[Apple: comparação de adesões](https://developer.apple.com/support/compare-memberships/) e [Developer Program](https://developer.apple.com/programs/whats-included/): limites de assinatura e anuidade.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o comparativo de iOS, com alternativas instaláveis ao LLM Farm.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — uma alternativa gratuita, de código aberto e instalável diretamente para iPhone, iPad e Android.',
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — uma alternativa paga, de código fechado, exclusiva da Apple, com um amplo catálogo de modelos.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — uma alternativa exclusiva da Apple com automação via Siri e Atalhos.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/pt/power-local-llm/loci-ai-review-offline-local-ai) — uma alternativa paga, de código fechado, em cinco plataformas, com uma biblioteca de modelos selecionada.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farm, análise (2026): app GGUF de código aberto, fora da App Store',
      description:
        'Análise do LLM Farm: o app GGUF com licença MIT para iOS e macOS saiu da App Store. O que o autor disse, como compilar e o estado do LoRA.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'Usuários de iOS e macOS com conhecimento técnico avaliando apps de IA local de código aberto' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'Ajuste fino LoRA' },
        { '@type': 'Thing', name: 'LLM local' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farm, análise (2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-zh.webp',
    title: 'LLM Farm 评测:开源 GGUF 应用,已从 App Store 下架',
    seoTitle: 'LLM Farm 评测:开源 iOS GGUF 运行时',
    intro:
      'LLM Farm 是一款免费的开源应用（MIT 许可证），适用于 iOS 和 macOS，通过对 [ggml](https://github.com/ggerganov/ggml) 和 llama.cpp 的 Swift 封装在设备上直接运行 GGUF 语言模型。开发者是 Artem Savkin（GitHub 账号 [guinmoon](https://github.com/guinmoon)），该应用于 2023 年 12 月在 App Store 首次上架。目前无法通过 App Store 或 TestFlight 安装，且项目自 2026 年 1 月 30 日起没有任何更新。本评测介绍它的功能、开发者对下架原因的说明、源代码中 LoRA 工具的实际状态以及自行编译方法。',
    metaDescription:
      'LLM Farm 评测：这款 MIT 许可的 iOS/macOS GGUF 应用已从 App Store 消失。开发者的说明、如何编译，以及 LoRA 功能现状。',
    twitterDescription:
      'LLM Farm 评测 2026：开源 GGUF 应用已不在 App Store，只能从源码编译。开发者说明与 LoRA 现状。',
    audience:
      '熟悉技术、想要开源的设备端 GGUF 运行环境，并愿意从源码编译应用的 iOS 和 macOS 用户。',
    readTime: '阅读时间:11 分钟',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm 评测',
    targetKeywords: [
      'llm farm 评测',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      '在iphone上运行gguf模型',
      '开源ios本地ai应用',
      'llm farm 替代品',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm 是一款免费开源（MIT 许可证）的 iOS 和 macOS 应用，可在设备上运行 GGUF 语言模型，但目前无法通过 App Store 或 TestFlight 安装。** 开发者是 Artem Savkin（GitHub 的 [guinmoon](https://github.com/guinmoon)），项目获得 ${starsFor('zh')('llm-farm')} 个 GitHub star。自 2026 年 1 月 30 日起没有任何更新，项目可能已无人维护，使用前请先确认。开发者[于 2025 年 11 月 19 日在 GitHub 上写道](https://github.com/guinmoon/LLMFarm/issues/132)：开发者账号出了问题，创建新账号后会重新上传应用。在此之前，只能用 Xcode 从源码编译。`,
    quickAnswerTop: {
      zh: {
        question: '现在还能安装 LLM Farm 吗?值得吗?',
        answer:
          'App Store 和 TestFlight 都不行。开发者[在 2025 年 11 月 19 日](https://github.com/guinmoon/LLMFarm/issues/132)提到开发者账号问题，此后商店没有新版本，项目自 2026 年 1 月 30 日起未更新。如果你有 Mac 和 Apple 账号，可以在 Xcode 中自行编译。想一键安装的话，PocketPal AI、Private LLM 和 Locally AI 都在 App Store 上。',
        bullets: [
          'MIT 许可证的免费开源应用，开发者为 Artem Savkin（GitHub 的 [guinmoon](https://github.com/guinmoon/LLMFarm)）。',
          '无法通过 App Store 或 TestFlight 安装；开发者提到的原因是开发者账号问题。',
          '项目自 2026 年 1 月 30 日起未更新；最新的标记版本是 2025 年 1 月 27 日的 1.4.3。',
          '公开源代码中，LoRA 微调、合并和适配器加载的代码已被注释掉。',
          '基于 ggml/llama.cpp 引擎运行 16 种以上架构的 GGUF 模型（LLaMA、Gemma、Qwen、Phi、Mixtral、DeepSeek 等）。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: 'LLM Farm 是什么?', anchor: 'what-is-llm-farm' },
      { label: '谁开发了 LLM Farm?', anchor: 'history-and-developer' },
      { label: 'LLM Farm 还在 App Store 上吗?', anchor: 'app-store-status' },
      { label: '今天如何获取 LLM Farm', anchor: 'getting-started' },
      { label: 'LLM Farm 支持哪些模型?', anchor: 'models-supported' },
      { label: 'LLM Farm 支持 iPhone、iPad 和 Mac 吗?', anchor: 'platform-availability' },
      { label: 'LLM Farm 收费吗?', anchor: 'pricing' },
      { label: 'LLM Farm 有哪些功能?', anchor: 'key-features' },
      { label: 'LLM Farm 的 LoRA 微调能用吗？', anchor: 'lora-finetuning' },
      { label: '需要什么样的硬件?', anchor: 'hardware-requirements' },
      { label: '谁适合使用 LLM Farm', anchor: 'who-should-use' },
      { label: '谁不适合使用 LLM Farm', anchor: 'who-should-not-use' },
      { label: 'LLM Farm 与替代方案对比', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Farm 是由开发者 Artem Savkin 打造的免费开源(MIT 许可证)iOS 和 macOS 应用,用于在设备端运行 GGUF 语言模型,目前既不在 App Store 也不在 TestFlight 上架,唯一的获取方式是自行从源代码构建。',
          },
          {
            type: 'plain-terms',
            text: '这是一款本可以让你与完全运行在自己 iPhone 或 Mac 上的 AI 模型聊天的应用,不涉及任何云端服务器,源代码也是公开的——但目前无法通过 App Store 正常下载,需要使用苹果的开发工具 Xcode 自行编译。',
          },
        ],
        items: [
          '免费开源(MIT 许可证);源代码和问题追踪都公开在 [GitHub](https://github.com/guinmoon/LLMFarm) 上。',
          '由开发者 Artem Savkin 打造,GitHub 用户名为 [guinmoon](https://github.com/guinmoon),于 2023 年 12 月首次在 App Store 发布。',
          'App Store 页面已消失；开发者[提到开发者账号问题](https://github.com/guinmoon/LLMFarm/issues/132)，README 仍写着应用“暂时不可用”。',
          '通过自有的基于 ggml/llama.cpp 的引擎,运行涵盖 LLaMA、Gemma、Qwen、Phi、Mixtral、DeepSeek 在内的 16 种以上模型架构的 GGUF 模型。',
          'Wiki 介绍了 LoRA 加载、微调和合并，但公开源码中相关代码已被注释掉。',
          '仅支持 iOS(16 及以上)和 macOS(13 及以上)——没有 Android、Windows 或 Linux 版本。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '自 2026 年 1 月 30 日起应用没有更新。LLM Farm 可能已无人维护：最后一次代码修改是 2025 年 12 月 9 日，最新的标记版本是 2025 年 1 月 27 日的 1.4.3。使用前请查看代码仓库。',
          },
          {
            type: 'note',
            text: '本评测基于公开的 [GitHub 仓库](https://github.com/guinmoon/LLMFarm)（README、Wiki、许可证、源代码、Issue 和版本记录）以及 App Store 上架状态。PromptQuorum 未为本评测编译或测试 LLM Farm；下文性能数字是本地 LLM 的一般参考，并非本应用的实测结果。',
          },
          {
            type: 'warning',
            text: '目前无法通过 App Store 或 TestFlight 安装 LLM Farm。原上架页面 `apps.apple.com/app/llm-farm/id6461209867` 已无法打开。要使用该应用，需用 Xcode 从源码编译并用自己的 Apple 账号签名。',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'LLM Farm 是什么?',
        content: [
          '**LLM Farm 是一款移动端与桌面端应用,下载 GGUF 格式的开放权重语言模型,并在 iPhone、iPad 或 Mac 上本地运行,使用开发者自建的 Swift 封装库([llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift))包装 [ggml](https://github.com/ggerganov/ggml) 和 llama.cpp 作为推理引擎。** 该应用本身采用 [MIT 许可证](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE),意味着完整源代码是公开的,可以自由查看、复刻(fork)或修改。',
          '除 LLaMA 系列外，LLM Farm 还支持多种架构，包括 GPT-2、Starcoder、Falcon、MPT、Bloom、StableLM 和 RWKV，以及 LLaVA、Moondream 等视觉语言模型。其 Wiki 还介绍了 LoRA 工具；当前源码中的实际情况见下文 LoRA 部分。',
        ],
        note: 'GGUF 是一种文件格式,用于打包量化后的开放权重语言模型,使其能够通过 llama.cpp 和 ggml 等运行时在消费级硬件上高效运行,而不必为每次响应都调用云端 API。',
      },
      history: {
        id: 'history-and-developer',
        title: '谁开发了 LLM Farm?',
        content: [
          '**LLM Farm 由开发者 Artem Savkin 创建,他以 GitHub 用户名 [guinmoon](https://github.com/guinmoon) 发布内容,该应用于 2023 年 12 月 13 日首次登陆 App Store。** [仓库中的 LICENSE 文件](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)注明版权持有人为 Artem Savkin,时间为 2023 年。',
          `该项目由个人独立维护，背后没有获得融资的公司。[GitHub 仓库](https://github.com/guinmoon/LLMFarm)创建于 2023 年 6 月，现有 ${starsFor('zh')('llm-farm')} 个 star。开发者[在 2025 年 7 月写道](https://github.com/guinmoon/LLMFarm/issues/129)：项目还活着，只是因为时间不足进展缓慢。最后一次代码修改是 2025 年 12 月 9 日的 llama.cpp 更新，之后 2026 年 1 月 30 日修改了 README。最新的标记版本是 2025 年 1 月 27 日的 1.4.3。`,
        ],
        items: [
          '开发者:Artem Savkin(GitHub:[guinmoon](https://github.com/guinmoon)),独立开发,而非公司运营。',
          'App Store 上线时间:2023 年 12 月 13 日。GitHub 仓库创建时间:2023 年 6 月 14 日。',
          '许可证:MIT——宽松的开源许可证,可自由使用、复刻和修改。根据 LICENSE 文件,版权持有人为 Artem Savkin,2023 年。',
          `${starsFor('zh')('llm-farm')} 个 GitHub star，Issue 列表中关于商店和 TestFlight 的请求仍未关闭。`,
          '开发节奏：自 2026 年 1 月 30 日起无更新；1.4.3（2025 年 1 月 27 日）之后没有标记版本。',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'LLM Farm 还在 App Store 上吗?',
        content: [
          '**不在。LLM Farm 目前无法从 Apple App Store 下载，TestFlight 测试版也不再接受新测试者。** 应用首次上架时间为 2023 年 12 月 13 日。原页面 `apps.apple.com/app/llm-farm/id6461209867` 已无法打开。',
          '开发者[在 2025 年 11 月 19 日写道](https://github.com/guinmoon/LLMFarm/issues/132)：“I have problems with my developer account, I will upload the app again as soon as I create a new one.” 即开发者账号出了问题，创建新账号后会重新上传。此后商店没有出现新版本。[README](https://github.com/guinmoon/LLMFarm) 写明应用在 TestFlight 和 App Store 暂时不可用。旧版 Wiki FAQ 曾表示可发邮件索取 `.ipa`，PromptQuorum 无法确认是否仍然有效。',
        ],
        items: [
          'App Store：无上架页面；Apple 的查询接口对该应用没有返回结果。',
          'TestFlight：[公开邀请链接](https://testflight.apple.com/join/6SpPLIVM)显示测试版不接受新测试者。',
          '给出的原因：开发者在 GitHub 评论中称是开发者账号问题。下架日期未公布。',
          '旧项目域名 llmfarm.space 现在显示域名出售页面，请勿依赖指向它的旧链接。',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: '今天如何获取 LLM Farm',
        content: [
          '**LLM Farm 不在 App Store 上，使用它需要用 Xcode 从源码编译，门槛远高于下载应用。** 步骤依据 [GitHub 仓库](https://github.com/guinmoon/LLMFarm)及其核心库的编译配置。',
        ],
        numberedItems: [
          {
            title: '安装 Xcode 和苹果开发者账号',
            whyItMatters: '你需要一台安装了 Xcode 的 Mac,以及一个免费或付费的苹果开发者账号,才能为自己的设备编译并签名这款应用。这是非开发者面临的主要障碍。',
          },
          {
            title: '递归克隆仓库',
            whyItMatters: '运行 `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm`——需要加上 `--recurse-submodules` 参数,因为底层的推理库 `llmfarm_core` 已被移到一个单独的仓库,并作为子模块引入。',
          },
          {
            title: '编译 llama.cpp 的 XCFramework',
            whyItMatters: '核心库需要仓库中未提交的 `llama.cpp/build-apple/llama.xcframework`。请在 `llmfarm_core.swift/llama.cpp` 中运行 `build-xcframework.sh`，需要 Xcode 和 CMake。',
          },
          {
            title: '在 Xcode 中打开项目并为你的设备构建',
            whyItMatters: '打开 Xcode 项目文件,选择你的设备或 Mac 目标,设置你自己的开发者签名团队,然后进行构建。这样就能得到一个可以在你自己硬件上运行的应用,但不能通过 App Store 分发给其他人。',
          },
          {
            title: '下载 GGUF 模型并加载它',
            whyItMatters: '应用运行起来后,添加一个 GGUF 模型文件(来自 Hugging Face 或其他来源),并从应用的模型管理界面加载它,然后就可以开始完全在设备端进行的聊天。',
          },
        ],
        note: '这要求熟悉 Xcode 和代码签名。免费 Apple 账号的[描述文件 7 天后过期](https://developer.apple.com/support/compare-memberships/)，需要重新编译。如果不想这样，请选择 PocketPal AI 或 Private LLM 等可直接安装的应用。',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'LLM Farm 支持哪些模型?',
        itemHeadings: true,
        columns: ['模型系列', '类别', '备注'],
        rows: [
          {
            '模型系列': 'LLaMA、Gemma、Qwen、Phi、Mixtral、DeepSeek、Yi、StableLM',
            '类别': '文本生成',
            '备注': '通过应用基于 ggml/llama.cpp 的引擎以 GGUF 文件形式加载',
          },
          {
            '模型系列': 'GPT-2、Starcoder、Falcon、MPT、Bloom、RWKV、Mamba、GPTNeoX、PLaMo',
            '类别': '文本生成(旧式/小众架构)',
            '备注': 'README 列出的旧式和小众架构',
          },
          {
            '模型系列': 'LLaVA(1.5/1.6)、BakLLaVA、Obsidian、ShareGPT4V、MobileVLM、Yi-VL、Moondream',
            '类别': '多模态(视觉语言)',
            '备注': '根据项目 README,支持图片加文本的输入',
          },
          {
            '模型系列': '其他任何 GGUF 或 GGJTv3 模型',
            '类别': '自定义导入',
            '备注': '根据项目 Wiki,GGUF 需要 `.gguf` 扩展名,较旧的 GGJTv3 格式需要 `.bin` 扩展名',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'LLM Farm 支持 iPhone、iPad 和 Mac 吗?',
        itemHeadings: true,
        columns: ['平台', '可用性', '备注'],
        rows: [
          {
            '平台': 'iPhone / iPad',
            '可用性': '需要通过 Xcode 构建——截至本评测时无法从 App Store 安装',
            '备注': '根据项目 README,最低需要 iOS 16;设备端推理使用 Metal 加速。',
          },
          {
            '平台': 'Mac',
            '可用性': '需要通过 Xcode 构建',
            '备注': '根据项目 README,最低需要 macOS 13;同一代码库中包含与 iOS/iPadOS 并列的原生 macOS 支持。README 称 Metal 在 Intel Mac 上无法运行。',
          },
          {
            '平台': 'Android / Windows / Linux',
            '可用性': '不支持',
            '备注': 'LLM Farm 没有 Android、Windows 或 Linux 版本。Android 用户应改用 RikkaHub、ChatterUI 或 Maid。',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'LLM Farm 收费吗?',
        content: [
          '**LLM Farm 本身是基于 MIT 许可证的免费开源软件——其代码或聊天功能没有购买价格,也没有订阅费用。** 在本文查阅的仓库、Wiki 以及历史 App Store 页面文本中,PromptQuorum 没有发现任何应用内购买、高级套餐或付费市场的证据。',
          '如今使用 LLM Farm 的实际成本是间接的:你需要一台 Mac 来构建这款应用(Xcode 只在 macOS 上存在),而根据苹果开发者账号类型的不同,要么完全免费(使用免费的个人团队签名,仅限自己的设备,证书大约每七天需要续签一次),要么需要缴纳 [Apple Developer Program](https://developer.apple.com/programs/) 的费用以获得有效期更长的签名证书。除此之外,下载的 GGUF 模型文件会占用存储空间,通常每个模型需要几个 GB,这与其他任何本地 LLM 应用相同。',
        ],
        items: [
          '**应用本身:** 免费,基于 MIT 许可证的开源软件——未发现其代码或功能有购买价格。',
          '**应用内购买:** 在本文查阅的资料中未发现任何应用内购买项目。',
          '**编译工具：** Xcode 免费，但需要 Mac。免费账号编译的版本[7 天后过期](https://developer.apple.com/support/compare-memberships/)（每台设备最多 3 个应用）；Apple Developer Program 费用为[每年 99 美元](https://developer.apple.com/programs/whats-included/)或当地货币等值金额。',
          '**存储成本:** 非货币性,但确实存在——每个下载的 GGUF 模型文件都会占用存储空间,通常每个模型需要几个 GB。',
        ],
      },
      features: {
        id: 'key-features',
        title: 'LLM Farm 有哪些功能?',
        content: [
          '**除了在本地运行 GGUF 模型之外,根据其 GitHub README 和 Wiki,LLM Farm 的功能组合更偏向本地机器学习实验工具,而非简单的聊天客户端。** 具体包括:',
        ],
        items: [
          '**架构支持广泛。** README 列出 16 种以上架构，包括 Starcoder、Falcon、MPT、Bloom、RWKV 和 GPTNeoX。',
          '**多模态(视觉语言)模型。** 根据 README,对 LLaVA、BakLLaVA、Obsidian、ShareGPT4V、MobileVLM、Yi-VL 和 Moondream 的支持让应用能够处理图片加文本的提示。',
          '**多种采样方法。** Temperature、Tail-Free Sampling(TFS)、Locally Typical Sampling、Mirostat、Greedy 以及语法约束采样都在支持的选项之列。',
          '**语法约束输出。** 语法采样可以将模型的输出限制为定义好的结构(如有效的 JSON),对结构化输出的使用场景很有用。',
          '**模型设置模板与上下文恢复。** 可以为每个模型保存配置,并能够恢复对话的上下文状态,而不必从头重新处理。核心库的 README 将上下文状态恢复标记为尚未实现。',
          '**苹果快捷指令集成。** 根据 README,该应用可以从苹果的快捷指令自动化应用中触发。',
          '**基础的检索增强生成(RAG)。** README 中列出了 RAG 能力,但在本文查阅的资料中,项目文档并未详细说明其具体的检索方法或支持的文档格式。',
        ],
        note: '功能的可用性可能因构建版本而异,而且由于该应用目前无法从 App Store 安装,你自己构建的版本可能与旧版 App Store 页面文本中描述的所有功能并不完全一致。请查看 [GitHub 仓库](https://github.com/guinmoon/LLMFarm)及其提交历史,了解当前源代码中实际存在的内容。',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'LLM Farm 的 LoRA 微调能用吗？',
        content: [
          '**项目 Wiki 介绍了 LoRA 适配器的加载、微调和合并，但公开源代码并不会执行这些功能。** 在[核心库](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift)中，微调和导出函数已被注释掉；[模型加载器](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift)中应用适配器的代码也同样被注释掉。版本 1.4.3 所引用的核心库也是如此。',
          '[Wiki 页面](https://github.com/guinmoon/LLMFarm/wiki/lora)仍在线，介绍了 `lora_adapters` 文件夹、FineTune 和 Merge Lora 菜单，以及 iOS 上仅限约 3B 参数模型的训练限制。聊天设置中仍会列出适配器文件，代码里也保留了微调界面，但没有任何菜单能打开它们。',
        ],
        items: [
          '除非你打算自己恢复这些代码，否则不要为了设备端微调而选择 LLM Farm。',
          '聊天设置中仍可选择适配器文件，但应用适配器的代码已被注释掉。',
          'Wiki 对旧实现的说明：挂载适配器时无法使用 mmap，因此内存占用更高。',
          '当前若要微调，请在电脑上训练，再把合并后的 GGUF 模型载入手机。',
        ],
        note: '以上结论来自阅读公开源代码。PromptQuorum 未编译该应用，也未观察其运行行为。',
      },
      hardware: {
        id: 'hardware-requirements',
        title: '运行 LLM Farm 需要什么样的硬件?',
        content: [
          '**决定实际硬件门槛的是你选择的模型,而不是应用本身——作为本地 LLM 的通用参考,一个经过量化的 20 亿到 40 亿参数模型大约需要 3-4 GB 的空闲 RAM,而一个 70 亿到 80 亿参数的模型则需要 8 GB 或更多。** 这是 GGUF 的标准硬件参考,不是针对 LLM Farm 的具体基准测试;PromptQuorum 并未独立测量 LLM Farm 每个模型的确切内存占用。',
          '在 iPhone、iPad 和搭载 Apple Silicon 的 Mac 上,LLM Farm 使用 Metal 加速进行推理,这在 Apple Silicon 硬件上通常比纯 CPU 执行速度更快。根据项目 README,该应用最低需要 iOS 16 或 macOS 13,因此无法运行这些系统版本的旧设备,无论 RAM 多大都无法运行该应用。',
        ],
        items: [
          '小型模型(20 亿至 40 亿参数,量化):在大多数近年的 iPhone 和 Mac 上,只要有 4 GB 以上的空闲 RAM 即可使用。',
          '中型模型(70 亿至 80 亿参数,量化):建议设备 RAM 达到 8 GB 或更多,以获得可接受的响应速度。',
          '超过 3B 参数：Wiki 称需要 Extended Virtual Addressing 和提高内存上限的授权（entitlement），否则应用可能崩溃。',
          '最低系统版本:根据 GitHub README,为 iOS 16 或 macOS 13。',
          '存储空间:每个下载的 GGUF 模型文件应预留数 GB 的空闲空间。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用 LLM Farm',
        items: [
          '**愿意在 Xcode 中从源代码构建应用的开发者。** 由于 App Store 和 TestFlight 目前都已关闭,这是一项硬性要求,而不是可有可无的加分项。',
          '**想研究或恢复 LoRA 代码的开发者。** 微调和导出的源码仍在仓库中，但已被注释掉。',
          '**想在移动设备上使用多种模型架构的用户。** README 列出 16 种以上架构，包括 RWKV、Mamba、GPTNeoX 等小众架构。',
          '**希望自己检查或修改代码的用户。** MIT 许可证允许复刻和修改,这个代码库是理解基于 Swift 的 llama.cpp/ggml 封装层的有用参考。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不适合使用 LLM Farm',
        items: [
          '**不想从源码编译 iOS 或 macOS 应用的人。** 这是不选 LLM Farm 的最主要原因：无法从 App Store 安装，TestFlight 也不接受新测试者。',
          '**需要 Android、Windows 或 Linux 支持的用户。** LLM Farm 只支持苹果平台;Android 用户应考虑 RikkaHub、ChatterUI 或 Maid,没有 Mac 的桌面用户应考虑 Ollama、LM Studio 或 Jan AI。',
          '**希望今天就能确保可以安装应用的用户。** PocketPal AI 和 Private LLM 都可以立即从 App Store 安装,无需自行构建任何东西。',
          '**需要持续维护应用的用户。** 自 2026 年 1 月 30 日起没有更新，2025 年 1 月之后没有标记版本。',
          '**需要支持或明确路线图的用户。** LLM Farm 由一名开发者维护，尚未给出重返 App Store 的时间。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm 与替代方案对比',
        itemHeadings: true,
        columns: ['应用', '许可证/费用', '平台', '当前安装途径'],
        rows: [
          {
            '应用': 'LLM Farm',
            '许可证/费用': '免费,开源(MIT)',
            '平台': 'iPhone/iPad、Mac',
            '当前安装途径': '仅能通过 Xcode 构建——App Store 和 TestFlight 均已关闭',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '许可证/费用': '免费,开源(MIT)',
            '平台': 'iPhone/iPad、Android',
            '当前安装途径': 'App Store 和 Google Play,直接安装',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '许可证/费用': '一次性购买（美区 4.99 美元）；闭源',
            '平台': 'iPhone/iPad/Mac(仅苹果平台)',
            '当前安装途径': 'App Store,直接安装',
          },
          {
            '应用': '[Locally AI](/zh/power-local-llm/locally-ai-review)',
            '许可证/费用': '免费；闭源',
            '平台': 'iPhone/iPad/Mac（仅 Apple）',
            '当前安装途径': 'App Store 直接安装',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '许可证/费用': '免费带付费套餐;闭源',
            '平台': 'iPhone/iPad/Mac(仅苹果平台)',
            '当前安装途径': 'App Store,直接安装',
          },
          {
            '应用': 'Layla',
            '许可证/费用': '付费版 / 功能受限的免费 APK',
            '平台': 'Android 和 iOS（据 [layla-network.ai](https://www.layla-network.ai)）',
            '当前安装途径': 'App Store（美区 19.99 美元）、Google Play 或开发者 APK',
          },
          {
            '应用': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            '许可证/费用': '免费,开源',
            '平台': 'Android',
            '当前安装途径': 'Google Play 或从源代码构建',
          },
          {
            '应用': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            '许可证/费用': '免费,开源(AGPL-3.0)',
            '平台': 'Android',
            '当前安装途径': '自行构建或安装发布版 APK',
          },
          {
            '应用': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            '许可证/费用': '免费,开源',
            '平台': 'Android',
            '当前安装途径': 'GitHub 发布版本或从源代码构建',
          },
          {
            '应用': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            '许可证/费用': '免费,开源',
            '平台': 'Android;截至本评测时 iOS 版尚未推出',
            '当前安装途径': 'Google Play 或 AnythingLLM Mobile 官网',
          },
        ],
        note: '这一类别的可用性经常变化。在认定链接或价格仍然有效之前，请查看各项目官方页面。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LLM Farm 还存在吗?',
            a: '无法作为可安装应用使用。源代码在 GitHub 公开，但没有 App Store 页面，TestFlight 不接受新测试者，项目自 2026 年 1 月 30 日起未更新。只能用 Xcode 编译。',
          },
          {
            q: 'LLM Farm 为什么被 App Store 下架?',
            a: '开发者[在 2025 年 11 月 19 日写道](https://github.com/guinmoon/LLMFarm/issues/132)：开发者账号出了问题，创建新账号后会重新上传应用。Apple 没有发布说明，下架日期也没有记录。',
          },
          {
            q: 'LLM Farm 免费吗?',
            a: '是的。LLM Farm 基于 MIT 许可证免费开源,PromptQuorum 在查阅的资料中没有发现任何应用内购买或付费套餐的证据。实际成本是一台 Mac 和 Xcode 用于构建应用,再加上一个苹果开发者账号。',
          },
          {
            q: 'LLM Farm 是谁开发的?',
            a: 'LLM Farm 由开发者 Artem Savkin 创建,他以 GitHub 用户名 [guinmoon](https://github.com/guinmoon) 发布内容。该项目由个人独立维护,而非某家公司。',
          },
          {
            q: 'LLM Farm 是开源的吗?',
            a: '是的,完整源代码发布在 [GitHub](https://github.com/guinmoon/LLMFarm) 上,采用 MIT 许可证——一种允许自由使用、修改和再分发的宽松许可证。',
          },
          {
            q: 'LLM Farm 可以用 LoRA 对模型进行微调吗?',
            a: '按目前的公开源代码不能。Wiki 介绍了 LoRA 加载、微调和合并，但核心库中对应的函数已被注释掉。PromptQuorum 未编译应用来观察运行情况。',
          },
          {
            q: 'LLM Farm 支持 Android 吗?',
            a: '不支持。根据其 GitHub README,LLM Farm 仅支持 iOS(16 及以上)和 macOS(13 及以上)。Android 用户应考虑 RikkaHub、ChatterUI 或 Maid。',
          },
          {
            q: '不通过 App Store 如何安装 LLM Farm?',
            a: '用 `git clone --recurse-submodules` 克隆[仓库](https://github.com/guinmoon/LLMFarm)，运行 `build-xcframework.sh` 编译 llama.cpp 的 XCFramework（需要 Xcode 和 CMake），然后在 Xcode 中打开项目，用自己的 Apple 账号签名并为设备编译。',
          },
          {
            q: 'LLM Farm 与 PocketPal AI 或 Private LLM 相比如何?',
            a: 'PocketPal AI 和 LLM Farm 都是免费的 MIT 许可应用，但 PocketPal AI 可从 App Store 和 Google Play 安装且持续更新，而 LLM Farm 需要自行编译，并且自 2026 年 1 月 30 日起未更新。Private LLM 是付费闭源应用。详见上方对比表。',
          },
          {
            q: 'LLM Farm 能在 iPad 上使用吗？',
            a: '能。项目面向 iPhone、iPad 和 Mac，最低要求为 iOS 16 或 macOS 13。由于无法从 App Store 安装，iPad 用户同样需要在 Mac 上用 Xcode 编译。',
          },
          {
            q: '可以通过 TestFlight 或 IPA 下载 LLM Farm 吗？',
            a: 'PromptQuorum 未能确认任何官方渠道。TestFlight 邀请不接受新测试者，GitHub 上 1.0 及以后的版本也不提供应用文件。请谨慎对待第三方网站的 IPA 文件：你无法核实其内容。',
          },
          {
            q: '为什么模型加载失败或应用崩溃？',
            a: '项目 Wiki 列出三种原因：聊天设置中的推理类型错误或模型格式过旧（加载错误）、上下文大小过小（eval 错误）、内存不足（崩溃）。可先换用更小的量化模型。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'LLM Farm 是一款支持多种模型架构的开源 GGUF 客户端，但目前很难推荐。它不在 App Store 和 TestFlight 上，项目自 2026 年 1 月 30 日起未更新，Wiki 介绍的 LoRA 工具在公开源码中已被注释掉。对想阅读或修改 llama.cpp Swift 封装的开发者仍有价值。如果只是想在手机上私密聊天，请选择可直接安装且仍在更新的应用，如 PocketPal AI 或 Private LLM。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[LLM Farm 的 GitHub 页面](https://github.com/guinmoon/LLMFarm)——本评测中引用的源代码、许可证(MIT)、README、提交历史以及星标/复刻数量。',
          '[LLM Farm 的 LICENSE 文件](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)——MIT 许可证文本及版权持有人(Artem Savkin,2023 年)。',
          '[LLM Farm Wiki:FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ)——安装说明及支持的文件格式详情。',
          '[LLM Farm Wiki:LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora)——关于 LoRA 加载、微调和合并的文档。',
          '[llmfarm_core.swift 的 GitHub 页面](https://github.com/guinmoon/llmfarm_core.swift)——本评测中提到的底层推理库。',
          '[guinmoon/LLMFarm 的 GitHub 发布历史](https://github.com/guinmoon/LLMFarm/releases)——本评测中提到的最后一个打标签版本(1.4.3,2025 年 1 月)。',
          '[GitHub Issue #132 “Where is the app”](https://github.com/guinmoon/LLMFarm/issues/132)：开发者 2025 年 11 月 19 日关于开发者账号的说明。',
          '[LLM Farm 的 TestFlight 邀请](https://testflight.apple.com/join/6SpPLIVM)：测试版不接受新测试者。',
          '[llmfarm_core.swift：LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) 和 [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift)：被注释掉的 LoRA 代码。',
          '[Apple：会员类型比较](https://developer.apple.com/support/compare-memberships/)和 [Developer Program](https://developer.apple.com/programs/whats-included/)：签名限制与年费。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/zh/power-local-llm/best-local-llm-apps-iphone-2026)——iOS 应用汇总,比较了 LLM Farm 的可安装替代方案。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review)——一款面向 iPhone、iPad 和 Android 的免费、开源、可直接安装的替代方案。',
          '[Private LLM 评测](/zh/power-local-llm/private-llm-review)——一款仅限苹果平台的付费闭源替代方案,拥有庞大的精选模型目录。',
          '[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review)——一款仅限苹果平台的替代方案,具备 Siri 和快捷指令自动化功能。',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/zh/power-local-llm/loci-ai-review-offline-local-ai)——一款覆盖五个平台的付费闭源替代方案,拥有精选模型库。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farm 评测(2026):开源 GGUF 应用,已从 App Store 下架',
      description:
        'LLM Farm 评测：这款 MIT 许可的 iOS/macOS GGUF 应用已从 App Store 消失。开发者的说明、如何编译，以及 LoRA 功能现状。',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'zh',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: '正在评估开源本地 AI 应用的技术型 iOS 和 macOS 用户' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'LoRA 微调' },
        { '@type': 'Thing', name: '本地 LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farm 评测(2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-ko.webp',
    title: 'LLM Farm 리뷰: 오픈소스 GGUF 앱, 앱스토어에서는 내려감',
    seoTitle: 'LLM Farm 리뷰: 오픈소스 iOS GGUF 런타임',
    intro:
      'LLM Farm은 [ggml](https://github.com/ggerganov/ggml)과 llama.cpp를 Swift로 감싸 GGUF 언어 모델을 기기에서 직접 실행하는 iOS·macOS용 무료 오픈소스 앱(MIT 라이선스)입니다. 개발자 Artem Savkin(GitHub 계정 [guinmoon](https://github.com/guinmoon))이 만들었으며 2023년 12월 App Store에 처음 출시했습니다. 현재는 App Store와 TestFlight 어느 쪽으로도 설치할 수 없고, 2026년 1월 30일 이후 프로젝트 업데이트가 없습니다. 이 리뷰에서는 앱의 기능, 개발자가 설명한 스토어 삭제 사유, 소스 코드로 본 LoRA 도구의 상태, 직접 빌드하는 방법을 다룹니다.',
    metaDescription:
      'LLM Farm 리뷰: MIT 라이선스의 iOS·macOS GGUF 앱은 App Store에서 사라졌습니다. 개발자의 설명, 빌드 방법, LoRA 현황을 정리했습니다.',
    twitterDescription:
      'LLM Farm 리뷰 2026: 오픈소스 GGUF 앱은 App Store에 없으며 소스 빌드만 가능합니다. 개발자 설명과 LoRA 현황.',
    audience:
      '기기에서 동작하는 오픈소스 GGUF 런타임을 원하고 앱을 소스에서 빌드할 의향이 있는 기술에 익숙한 iOS·macOS 사용자.',
    readTime: '읽는 시간: 11분',
    educationalLevel: 'Advanced',
    primaryTerm: 'LLM Farm 리뷰',
    targetKeywords: [
      'llm farm 리뷰',
      'llmfarm ios',
      'llm farm 앱스토어',
      'llm farm guinmoon',
      'llm farm lora',
      '아이폰에서 gguf 모델 실행',
      '오픈소스 ios 로컬 ai 앱',
      'llm farm 대안',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm은 GGUF 언어 모델을 기기에서 실행하는 iOS·macOS용 무료 오픈소스(MIT 라이선스) 앱이지만, 현재 App Store와 TestFlight로는 설치할 수 없습니다.** 개발자는 Artem Savkin(GitHub의 [guinmoon](https://github.com/guinmoon))이며 GitHub 스타는 ${starsFor('ko')('llm-farm')}개입니다. 2026년 1월 30일 이후 업데이트가 없어 유지보수가 중단되었을 수 있으니, 사용하기 전에 확인하시기 바랍니다. 개발자는 [2025년 11월 19일 GitHub에](https://github.com/guinmoon/LLMFarm/issues/132) 개발자 계정에 문제가 있으며 새 계정을 만드는 대로 앱을 다시 올리겠다고 적었습니다. 그전까지는 Xcode로 소스를 빌드해야 합니다.`,
    quickAnswerTop: {
      ko: {
        question: 'LLM Farm을 지금도 설치할 수 있나요? 그럴 가치가 있나요?',
        answer:
          'App Store와 TestFlight로는 설치할 수 없습니다. 개발자는 [2025년 11월 19일](https://github.com/guinmoon/LLMFarm/issues/132) 개발자 계정 문제를 언급했지만 이후 스토어에 새 버전이 나오지 않았고, 2026년 1월 30일 이후 업데이트도 없습니다. Mac과 Apple 계정이 있다면 Xcode에서 직접 빌드할 수 있습니다. 탭 한 번으로 설치하려면 App Store의 PocketPal AI, Private LLM, Locally AI를 고려하십시오.',
        bullets: [
          'MIT 라이선스의 무료 오픈소스이며 개발자는 Artem Savkin(GitHub의 [guinmoon](https://github.com/guinmoon/LLMFarm))입니다.',
          'App Store와 TestFlight로 설치할 수 없습니다. 개발자는 개발자 계정 문제를 사유로 들었습니다.',
          '2026년 1월 30일 이후 프로젝트 업데이트가 없으며, 최신 태그 릴리스는 2025년 1월 27일의 1.4.3입니다.',
          '공개 소스 코드에서 LoRA 파인튜닝, 병합, 어댑터 로딩 코드는 주석 처리되어 있습니다.',
          'ggml/llama.cpp 기반 엔진으로 16개 이상의 아키텍처(LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek 등)의 GGUF 모델을 실행합니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'LLM Farm이란?', anchor: 'what-is-llm-farm' },
      { label: 'LLM Farm은 누가 만들었나?', anchor: 'history-and-developer' },
      { label: 'LLM Farm은 아직 앱스토어에 있나?', anchor: 'app-store-status' },
      { label: '오늘 LLM Farm을 구하는 방법', anchor: 'getting-started' },
      { label: 'LLM Farm은 어떤 모델을 지원하나?', anchor: 'models-supported' },
      { label: 'LLM Farm은 아이폰, 아이패드, 맥에서 사용 가능한가?', anchor: 'platform-availability' },
      { label: 'LLM Farm의 가격은?', anchor: 'pricing' },
      { label: 'LLM Farm의 기능은?', anchor: 'key-features' },
      { label: 'LLM Farm에서 LoRA 파인튜닝이 동작합니까?', anchor: 'lora-finetuning' },
      { label: '어떤 하드웨어가 필요한가?', anchor: 'hardware-requirements' },
      { label: 'LLM Farm이 적합한 사람', anchor: 'who-should-use' },
      { label: 'LLM Farm이 적합하지 않은 사람', anchor: 'who-should-not-use' },
      { label: 'LLM Farm 대 대안 앱', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Farm은 개발자 Artem Savkin이 만든, GGUF 언어 모델을 기기에서 실행하는 무료 오픈소스(MIT 라이선스) iOS 및 macOS 앱으로, 현재 앱스토어와 TestFlight 어디에도 없으며 유일한 입수 방법은 직접 소스 코드에서 빌드하는 것입니다.',
          },
          {
            type: 'plain-terms',
            text: '클라우드 서버 없이 자신의 아이폰이나 맥에서 완전히 실행되는 AI 모델과 대화할 수 있게 해주고 소스 코드도 공개된 앱이지만, 현재는 앱스토어에서 정상적인 방법으로 다운로드할 수 없고, 애플의 개발자 도구인 Xcode를 사용해 직접 빌드해야 합니다.',
          },
        ],
        items: [
          '무료이며 오픈소스(MIT 라이선스). 소스 코드와 이슈 트래커는 [GitHub](https://github.com/guinmoon/LLMFarm)에 공개되어 있음.',
          '개발자 Artem Savkin이 만들었으며, GitHub 아이디는 [guinmoon](https://github.com/guinmoon). 2023년 12월 앱스토어에 처음 출시.',
          'App Store 등록이 사라졌습니다. 개발자는 [개발자 계정 문제를 언급했고](https://github.com/guinmoon/LLMFarm/issues/132) README는 여전히 앱이 "일시적으로 이용 불가"라고 안내합니다.',
          '자체 ggml/llama.cpp 기반 엔진으로 LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek를 포함한 16개 이상의 모델 아키텍처의 GGUF 모델을 실행.',
          '위키는 LoRA 로딩·파인튜닝·병합을 설명하지만 공개 소스에서는 해당 코드가 주석 처리되어 있습니다.',
          'iOS(16 이상)와 macOS(13 이상)만 지원 — Android, Windows, Linux 버전 없음.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '2026년 1월 30일 이후 앱 업데이트가 없습니다. LLM Farm은 유지보수가 중단되었을 수 있습니다. 마지막 코드 변경은 2025년 12월 9일이고 최신 태그 릴리스는 2025년 1월 27일의 1.4.3입니다. 사용하기 전에 저장소를 확인하십시오.',
          },
          {
            type: 'note',
            text: '이 리뷰는 공개 [GitHub 저장소](https://github.com/guinmoon/LLMFarm)(README, 위키, 라이선스, 소스 코드, 이슈, 릴리스 기록)와 App Store 등록 상태를 바탕으로 합니다. PromptQuorum은 이 리뷰를 위해 LLM Farm을 빌드하거나 테스트하지 않았습니다. 아래 성능 수치는 로컬 LLM의 일반적인 기준이며 이 앱의 측정값이 아닙니다.',
          },
          {
            type: 'warning',
            text: '현재 LLM Farm은 App Store와 TestFlight로 설치할 수 없습니다. 이전 등록 페이지 `apps.apple.com/app/llm-farm/id6461209867`는 더 이상 열리지 않습니다. 앱을 쓰려면 Xcode로 소스를 빌드하고 본인의 Apple 계정으로 서명해야 합니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'LLM Farm이란?',
        content: [
          '**LLM Farm은 GGUF 형식의 오픈웨이트 언어 모델을 다운로드해 아이폰, 아이패드, 맥에서 로컬로 실행하는 모바일·데스크톱 앱으로, 개발자가 직접 만든 Swift 래퍼([llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift) 라이브러리)를 통해 [ggml](https://github.com/ggerganov/ggml)과 llama.cpp를 추론 엔진으로 사용합니다.** 이 앱 자체는 [MIT 라이선스](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)이며, 전체 소스 코드가 공개되어 있어 자유롭게 확인, 포크, 수정할 수 있습니다.',
          'LLM Farm은 LLaMA 계열 외에도 GPT-2, Starcoder, Falcon, MPT, Bloom, StableLM, RWKV 등 다양한 아키텍처와 LLaVA, Moondream 같은 비전 언어 모델을 지원합니다. 위키에는 LoRA 도구 설명도 있습니다. 현재 소스 코드의 실제 상태는 아래 LoRA 항목을 참고하십시오.',
        ],
        note: 'GGUF는 양자화된 오픈웨이트 언어 모델을 패키징하는 파일 형식으로, 매 응답마다 클라우드 API를 호출하는 대신 llama.cpp와 ggml 같은 런타임을 통해 일반 소비자용 하드웨어에서 효율적으로 실행할 수 있도록 해줍니다.',
      },
      history: {
        id: 'history-and-developer',
        title: 'LLM Farm은 누가 만들었나?',
        content: [
          '**LLM Farm은 GitHub에서 [guinmoon](https://github.com/guinmoon)이라는 이름으로 활동하는 개발자 Artem Savkin이 만들었으며, 2023년 12월 13일 앱스토어에 처음 등장했습니다.** [저장소의 LICENSE 파일](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)에는 저작권자로 Artem Savkin, 연도는 2023년으로 명시되어 있습니다.',
          `이 프로젝트는 투자받은 회사가 아니라 개인이 독립적으로 유지합니다. [GitHub 저장소](https://github.com/guinmoon/LLMFarm)는 2023년 6월에 만들어졌고 스타는 ${starsFor('ko')('llm-farm')}개입니다. 개발자는 [2025년 7월에](https://github.com/guinmoon/LLMFarm/issues/129) 프로젝트는 살아 있지만 시간이 부족해 진행이 느리다고 적었습니다. 마지막 코드 변경은 2025년 12월 9일의 llama.cpp 업데이트였고, 2026년 1월 30일에 README가 수정되었습니다. 최신 태그 릴리스는 2025년 1월 27일의 1.4.3입니다.`,
        ],
        items: [
          '개발자: Artem Savkin(GitHub: [guinmoon](https://github.com/guinmoon)). 회사가 아니라 개인이 독립적으로 개발.',
          '앱스토어 출시: 2023년 12월 13일. GitHub 저장소 생성: 2023년 6월 14일.',
          '라이선스: MIT — 자유로운 사용, 포크, 수정이 가능한 관용적인 오픈소스 라이선스. LICENSE 파일에 따른 저작권자: Artem Savkin, 2023년.',
          `GitHub 스타 ${starsFor('ko')('llm-farm')}개이며, 스토어와 TestFlight 관련 요청 이슈가 열려 있습니다.`,
          '개발 속도: 2026년 1월 30일 이후 업데이트 없음. 1.4.3(2025년 1월 27일) 이후 태그 릴리스 없음.',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'LLM Farm은 아직 앱스토어에 있나?',
        content: [
          '**아닙니다. LLM Farm은 현재 Apple App Store에서 받을 수 없으며, TestFlight 베타는 새 테스터를 받지 않습니다.** 첫 출시일은 2023년 12월 13일입니다. 이전 등록 페이지 `apps.apple.com/app/llm-farm/id6461209867`는 더 이상 열리지 않습니다.',
          '개발자는 [2025년 11월 19일에 다음과 같이 적었습니다](https://github.com/guinmoon/LLMFarm/issues/132): "I have problems with my developer account, I will upload the app again as soon as I create a new one." 개발자 계정에 문제가 있으며 새 계정을 만든 뒤 다시 올리겠다는 뜻입니다. 이후 스토어에 새 버전은 나오지 않았습니다. [README](https://github.com/guinmoon/LLMFarm)는 TestFlight와 App Store에서 일시적으로 이용할 수 없다고 안내합니다. 예전 위키 FAQ에는 이메일로 요청하면 `.ipa`를 만들어 준다는 안내가 있었지만, PromptQuorum은 지금도 유효한지 확인하지 못했습니다.',
        ],
        items: [
          'App Store: 등록 없음. Apple 조회 서비스에서 이 앱의 결과가 나오지 않습니다.',
          'TestFlight: [공개 초대 링크](https://testflight.apple.com/join/6SpPLIVM)는 베타가 새 테스터를 받지 않는다고 표시합니다.',
          '제시된 사유: 개발자의 GitHub 댓글에 따르면 개발자 계정 문제입니다. 삭제 날짜는 공개되지 않았습니다.',
          '이전 프로젝트 도메인 llmfarm.space는 현재 도메인 판매 페이지입니다. 오래된 링크를 믿지 마십시오.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: '오늘 LLM Farm을 구하는 방법',
        content: [
          '**LLM Farm은 App Store에 없으므로 Xcode로 소스를 빌드해야 하며, 앱을 내려받는 것보다 훨씬 어렵습니다.** 아래 단계는 [GitHub 저장소](https://github.com/guinmoon/LLMFarm)와 코어 라이브러리의 빌드 설정을 따릅니다.',
        ],
        numberedItems: [
          {
            title: 'Xcode와 Apple 개발자 계정 준비하기',
            whyItMatters: '자신의 기기용으로 앱을 컴파일하고 서명하려면 Xcode가 설치된 맥과 무료 또는 유료 Apple 개발자 계정이 필요합니다. 이는 개발자가 아닌 사람에게 가장 큰 장벽입니다.',
          },
          {
            title: '저장소를 재귀적으로 클론하기',
            whyItMatters: '`git clone --recurse-submodules https://github.com/guinmoon/LLMFarm`을 실행합니다. `--recurse-submodules` 옵션이 필요한 이유는 기반이 되는 추론 라이브러리 `llmfarm_core`가 별도 저장소로 옮겨져 서브모듈로 포함되기 때문입니다.',
          },
          {
            title: 'llama.cpp XCFramework 빌드',
            whyItMatters: '코어 라이브러리는 저장소에 포함되지 않은 `llama.cpp/build-apple/llama.xcframework`를 요구합니다. `llmfarm_core.swift/llama.cpp`에서 `build-xcframework.sh`를 실행하십시오. Xcode와 CMake가 필요합니다.',
          },
          {
            title: 'Xcode에서 프로젝트를 열고 기기용으로 빌드하기',
            whyItMatters: 'Xcode 프로젝트 파일을 열고, 자신의 기기 또는 맥 타깃을 선택하고, 자신의 개발자 서명 팀을 설정한 뒤 빌드합니다. 이렇게 하면 자신의 하드웨어에서 실행되는 앱을 얻을 수 있지만, 앱스토어를 통해 다른 사람에게 배포할 수 있는 앱은 아닙니다.',
          },
          {
            title: 'GGUF 모델을 다운로드해 불러오기',
            whyItMatters: '앱이 실행되면 Hugging Face 등에서 GGUF 모델 파일을 추가하고, 앱의 모델 관리 화면에서 불러온 뒤, 이후로는 완전히 기기 내에서 대화를 시작할 수 있습니다.',
          },
        ],
        note: 'Xcode와 코드 서명에 익숙해야 합니다. 무료 Apple 계정의 [프로비저닝 프로파일은 7일 후 만료](https://developer.apple.com/support/compare-memberships/)되어 다시 빌드해야 합니다. 원하지 않는다면 PocketPal AI나 Private LLM처럼 바로 설치할 수 있는 앱을 사용하십시오.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'LLM Farm은 어떤 모델을 지원하나?',
        itemHeadings: true,
        columns: ['모델 계열', '분류', '비고'],
        rows: [
          {
            '모델 계열': 'LLaMA, Gemma, Qwen, Phi, Mixtral, DeepSeek, Yi, StableLM',
            '분류': '텍스트 생성',
            '비고': '앱의 ggml/llama.cpp 기반 엔진을 통해 GGUF 파일로 불러옴',
          },
          {
            '모델 계열': 'GPT-2, Starcoder, Falcon, MPT, Bloom, RWKV, Mamba, GPTNeoX, PLaMo',
            '분류': '텍스트 생성(구형/틈새 아키텍처)',
            '비고': 'README에 명시된 구형·틈새 아키텍처',
          },
          {
            '모델 계열': 'LLaVA(1.5/1.6), BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream',
            '분류': '멀티모달(비전-언어)',
            '비고': 'README에 따르면 이미지와 텍스트를 함께 입력하는 방식 지원',
          },
          {
            '모델 계열': '그 외 모든 GGUF 또는 GGJTv3 모델',
            '분류': '사용자 지정 가져오기',
            '비고': '프로젝트 위키에 따르면 GGUF는 `.gguf` 확장자, 구형 GGJTv3 형식은 `.bin` 확장자가 필요',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'LLM Farm은 아이폰, 아이패드, 맥에서 사용 가능한가?',
        itemHeadings: true,
        columns: ['플랫폼', '이용 가능 여부', '비고'],
        rows: [
          {
            '플랫폼': '아이폰 / 아이패드',
            '이용 가능 여부': 'Xcode 빌드 필요 — 이 리뷰 시점 기준으로 앱스토어에서 설치 불가',
            '비고': '프로젝트 README에 따르면 최소 iOS 16 필요; 기기 내 추론에는 Metal 가속을 사용.',
          },
          {
            '플랫폼': '맥',
            '이용 가능 여부': 'Xcode 빌드 필요',
            '비고': '프로젝트 README에 따르면 최소 macOS 13 필요; 동일한 코드베이스에 iOS/iPadOS와 나란히 네이티브 macOS 지원이 포함됨. README에 따르면 Metal은 Intel Mac에서 동작하지 않습니다.',
          },
          {
            '플랫폼': '안드로이드 / 윈도우 / 리눅스',
            '이용 가능 여부': '지원하지 않음',
            '비고': 'LLM Farm은 안드로이드, 윈도우, 리눅스 버전이 없습니다. 안드로이드 사용자는 대신 RikkaHub, ChatterUI, Maid를 고려해야 합니다.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'LLM Farm의 가격은?',
        content: [
          '**LLM Farm 자체는 MIT 라이선스 아래 무료 오픈소스이며, 앱의 코드나 채팅 기능에 대한 구매 가격이나 구독료가 없습니다.** 이 글을 위해 검토한 저장소, 위키, 과거 앱스토어 등록 문구 어디에서도 LLM Farm 내부에 인앱 구매, 프리미엄 등급, 유료 마켓플레이스가 있다는 증거는 발견되지 않았습니다.',
          '오늘날 LLM Farm을 사용하는 실제 비용은 간접적입니다. 앱을 빌드하려면 맥이 필요하며(Xcode는 macOS 전용), Apple 개발자 계정 유형에 따라 비용이 전혀 들지 않거나(자신의 기기에 한정되고 인증서를 대략 7일마다 갱신해야 하는 무료 Personal Team 서명), 더 긴 유효기간의 서명 인증서를 원한다면 [Apple Developer Program](https://developer.apple.com/programs/) 비용이 필요합니다. 그 밖에 다운로드한 GGUF 모델 파일은 다른 로컬 LLM 앱과 마찬가지로 보통 모델당 수 기가바이트의 저장 공간을 차지합니다.',
        ],
        items: [
          '**앱 자체:** 무료, MIT 라이선스 오픈소스 — 코드나 기능에 대한 구매 가격은 발견되지 않음.',
          '**인앱 구매:** 이 글을 위해 검토한 자료에서는 발견되지 않음.',
          '**빌드 도구:** Xcode는 무료지만 Mac이 필요합니다. 무료 계정 빌드는 [7일 후 만료](https://developer.apple.com/support/compare-memberships/)되며 기기당 앱 3개까지입니다. Apple Developer Program은 [연 99달러(USD)](https://developer.apple.com/programs/whats-included/) 또는 현지 통화 상당액입니다.',
          '**저장 공간 비용:** 금전적이지는 않지만 실질적임 — 다운로드한 GGUF 모델 파일마다 보통 모델당 수 기가바이트의 저장 공간을 차지함.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'LLM Farm의 기능은?',
        content: [
          '**GGUF 모델을 로컬에서 실행하는 것 외에도, GitHub README와 위키에 따르면 LLM Farm의 기능 구성은 단순한 채팅 클라이언트보다는 로컬 ML 실험 도구에 더 가깝습니다.** 여기에는 다음이 포함됩니다.',
        ],
        items: [
          '**폭넓은 아키텍처 지원.** README는 Starcoder, Falcon, MPT, Bloom, RWKV, GPTNeoX를 포함해 16개 이상의 아키텍처를 명시합니다.',
          '**멀티모달(비전-언어) 모델.** README에 따르면 LLaVA, BakLLaVA, Obsidian, ShareGPT4V, MobileVLM, Yi-VL, Moondream 지원을 통해 이미지와 텍스트를 함께 사용하는 프롬프트를 처리할 수 있음.',
          '**여러 샘플링 방식.** Temperature, Tail-Free Sampling(TFS), Locally Typical Sampling, Mirostat, Greedy, 문법 제약 샘플링이 지원 옵션으로 나열되어 있음.',
          '**문법 제약 출력.** Grammar 샘플링을 사용하면 모델의 출력을 정의된 구조(예: 유효한 JSON)로 제한할 수 있어 구조화된 출력이 필요한 사례에 유용함.',
          '**모델 설정 템플릿과 컨텍스트 복원.** 모델별로 설정을 저장할 수 있고, 대화의 컨텍스트 상태를 처음부터 다시 처리하지 않고 복원할 수 있음. 코어 라이브러리 README는 컨텍스트 상태 복원을 미구현으로 표시합니다.',
          '**Apple 단축어 연동.** README에 따르면 애플의 단축어 자동화 앱에서 이 앱을 실행할 수 있음.',
          '**기본적인 검색 증강 생성(RAG).** README에 RAG 기능이 나열되어 있지만, 이 글을 위해 확인한 자료에서 프로젝트 문서가 정확한 검색 방식이나 지원되는 문서 형식을 자세히 설명하지는 않음.',
        ],
        note: '기능의 가용성은 빌드마다 달라질 수 있으며, 이 앱이 현재 앱스토어에서 설치할 수 없기 때문에 직접 빌드한 버전이 예전 앱스토어 등록 문구에 설명된 모든 기능과 일치하지 않을 수 있습니다. 현재 소스 코드에 무엇이 있는지는 [GitHub 저장소](https://github.com/guinmoon/LLMFarm)와 그 커밋 이력을 확인하세요.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'LLM Farm에서 LoRA 파인튜닝이 동작합니까?',
        content: [
          '**프로젝트 위키는 LoRA 어댑터 로딩, 파인튜닝, 병합을 설명하지만 공개 소스 코드는 이를 실행하지 않습니다.** [코어 라이브러리](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift)에서 파인튜닝과 내보내기 함수가 주석 처리되어 있고, [모델 로더](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift)의 어댑터 적용 코드도 마찬가지입니다. 1.4.3이 참조하는 버전에서도 같습니다.',
          '[위키 페이지](https://github.com/guinmoon/LLMFarm/wiki/lora)는 여전히 공개되어 있으며 `lora_adapters` 폴더, FineTune 및 Merge Lora 메뉴, iOS에서 약 3B 파라미터 모델로 제한되는 학습을 설명합니다. 채팅 설정에는 어댑터 파일 목록이 남아 있고 파인튜닝 화면 코드도 있지만, 이를 여는 메뉴는 없습니다.',
        ],
        items: [
          '코드를 직접 복원할 생각이 없다면 기기 내 파인튜닝 목적으로 LLM Farm을 고르지 마십시오.',
          '채팅 설정에서 어댑터 파일을 고를 수는 있지만 적용 코드는 주석 처리되어 있습니다.',
          '이전 구현에 대한 위키 설명: 어댑터를 쓰면 mmap을 사용할 수 없어 RAM 사용량이 늘어납니다.',
          '지금 파인튜닝하려면 컴퓨터에서 학습한 뒤 병합한 GGUF 모델을 휴대폰에 불러오십시오.',
        ],
        note: '이 내용은 공개 소스 코드를 읽은 결과입니다. PromptQuorum은 앱을 빌드하지 않았으며 실행 중 동작은 확인하지 않았습니다.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'LLM Farm에 필요한 하드웨어는?',
        content: [
          '**실제 하드웨어 최소 기준을 정하는 것은 앱 자체가 아니라 선택한 모델입니다 — 로컬 LLM 일반적인 가이드로, 양자화된 20억~40억 파라미터 모델은 약 3~4GB의 여유 RAM이 필요하고, 70억~80억 파라미터 모델은 8GB 이상이 필요합니다.** 이는 GGUF 전반에 대한 표준적인 하드웨어 가이드이며, LLM Farm에 특화된 벤치마크가 아닙니다. PromptQuorum은 LLM Farm의 모델별 정확한 메모리 사용량을 독자적으로 측정하지 않았습니다.',
          '아이폰, 아이패드, Apple Silicon 맥에서 LLM Farm은 추론에 Metal 가속을 사용하며, 이는 일반적으로 Apple Silicon 하드웨어에서 CPU만 사용하는 실행보다 속도를 향상시킵니다. 프로젝트 README에 따르면 이 앱은 최소 iOS 16 또는 macOS 13이 필요하므로, 이러한 OS 버전을 실행할 수 없는 구형 기기는 RAM과 관계없이 이 앱을 사용할 수 없습니다.',
        ],
        items: [
          '소형 모델(20억~40억 파라미터, 양자화): 4GB 이상의 여유 RAM이 있으면 대부분의 최근 아이폰과 맥에서 사용 가능.',
          '중형 모델(70억~80억 파라미터, 양자화): 적절한 반응성을 위해 8GB 이상의 기기 RAM 권장.',
          '3B 파라미터 초과: 위키에 따르면 Extended Virtual Addressing과 메모리 한도 확장 entitlement가 필요하며, 없으면 앱이 종료될 수 있습니다.',
          '최소 OS: GitHub README에 따르면 iOS 16 또는 macOS 13.',
          '저장 공간: 다운로드하는 GGUF 모델 파일마다 수 기가바이트의 여유 공간을 확보해 둘 것.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'LLM Farm이 적합한 사람',
        items: [
          '**Xcode에서 소스 코드로부터 앱을 빌드하는 데 익숙한 개발자.** 앱스토어와 TestFlight가 현재 닫혀 있으므로, 이는 있으면 좋은 조건이 아니라 필수 조건입니다.',
          '**LoRA 코드를 살펴보거나 복원하려는 개발자.** 파인튜닝과 내보내기 소스는 저장소에 있지만 주석 처리되어 있습니다.',
          '**모바일 기기에서 다양한 모델 아키텍처를 쓰려는 사용자.** README는 RWKV, Mamba, GPTNeoX 같은 틈새 아키텍처를 포함해 16개 이상을 명시합니다.',
          '**코드를 직접 확인하거나 수정하고 싶은 사용자.** MIT 라이선스는 포크와 수정을 허용하며, 이 코드베이스는 Swift 기반 llama.cpp/ggml 래퍼를 이해하는 데 유용한 참고 자료가 됩니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'LLM Farm이 적합하지 않은 사람',
        items: [
          '**iOS나 macOS 앱을 소스에서 빌드하고 싶지 않은 사용자.** LLM Farm을 피해야 할 가장 큰 이유입니다. App Store 설치가 불가능하고 TestFlight는 새 테스터를 받지 않습니다.',
          '**안드로이드, 윈도우, 리눅스 지원이 필요한 사용자.** LLM Farm은 애플 전용입니다. 안드로이드 사용자는 RikkaHub, ChatterUI, Maid를, 맥이 없는 데스크톱 사용자는 Ollama, LM Studio, Jan AI를 고려해야 합니다.',
          '**오늘 확실히 설치할 수 있는 앱을 원하는 사용자.** PocketPal AI와 Private LLM은 둘 다 아무것도 빌드할 필요 없이 지금 바로 앱스토어에서 설치할 수 있습니다.',
          '**유지보수되는 앱이 필요한 사용자.** 2026년 1월 30일 이후 업데이트가 없고 2025년 1월 이후 태그 릴리스도 없습니다.',
          '**지원이나 명확한 로드맵이 필요한 사용자.** LLM Farm은 개발자 한 명이 유지하며 App Store 복귀 일정은 제시되지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm 대 대안 앱',
        itemHeadings: true,
        columns: ['앱', '라이선스 / 비용', '플랫폼', '현재 설치 경로'],
        rows: [
          {
            '앱': 'LLM Farm',
            '라이선스 / 비용': '무료, 오픈소스(MIT)',
            '플랫폼': '아이폰/아이패드, 맥',
            '현재 설치 경로': 'Xcode 빌드만 가능 — 앱스토어와 TestFlight는 닫혀 있음',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '라이선스 / 비용': '무료, 오픈소스(MIT)',
            '플랫폼': '아이폰/아이패드, 안드로이드',
            '현재 설치 경로': '앱스토어와 구글 플레이, 탭 한 번으로 설치',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '라이선스 / 비용': '일회 결제(미국 4.99달러), 비공개 소스',
            '플랫폼': '아이폰/아이패드/맥(애플 전용)',
            '현재 설치 경로': '앱스토어, 탭 한 번으로 설치',
          },
          {
            '앱': '[Locally AI](/ko/power-local-llm/locally-ai-review)',
            '라이선스 / 비용': '무료, 비공개 소스',
            '플랫폼': 'iPhone/iPad/Mac(Apple 전용)',
            '현재 설치 경로': 'App Store에서 바로 설치',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '라이선스 / 비용': '무료 + 유료 등급; 폐쇄형 소스',
            '플랫폼': '아이폰/아이패드/맥(애플 전용)',
            '현재 설치 경로': '앱스토어, 탭 한 번으로 설치',
          },
          {
            '앱': 'Layla',
            '라이선스 / 비용': '유료 앱 / 기능 제한 무료 APK',
            '플랫폼': 'Android와 iOS([layla-network.ai](https://www.layla-network.ai) 기준)',
            '현재 설치 경로': 'App Store(미국 19.99달러), Google Play 또는 개발사 APK',
          },
          {
            '앱': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            '라이선스 / 비용': '무료, 오픈소스',
            '플랫폼': '안드로이드',
            '현재 설치 경로': '구글 플레이 또는 소스 코드에서 빌드',
          },
          {
            '앱': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            '라이선스 / 비용': '무료, 오픈소스(AGPL-3.0)',
            '플랫폼': '안드로이드',
            '현재 설치 경로': '소스 빌드 또는 릴리스 APK 사이드로드',
          },
          {
            '앱': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            '라이선스 / 비용': '무료, 오픈소스',
            '플랫폼': '안드로이드',
            '현재 설치 경로': 'GitHub 릴리스 또는 소스 코드에서 빌드',
          },
          {
            '앱': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            '라이선스 / 비용': '무료, 오픈소스',
            '플랫폼': '안드로이드; 이 리뷰 시점 기준으로 iOS는 아직 없음',
            '현재 설치 경로': '구글 플레이 또는 AnythingLLM Mobile 사이트',
          },
        ],
        note: '이 분야는 제공 상태가 자주 바뀝니다. 링크나 가격이 최신이라고 판단하기 전에 각 프로젝트 페이지를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LLM Farm은 아직 존재하나요?',
            a: '설치 가능한 앱으로는 이용할 수 없습니다. 소스 코드는 GitHub에 공개되어 있지만 App Store 등록이 없고, TestFlight는 새 테스터를 받지 않으며, 2026년 1월 30일 이후 업데이트가 없습니다. Xcode 빌드만 남습니다.',
          },
          {
            q: 'LLM Farm은 왜 앱스토어에서 삭제되었나요?',
            a: '개발자는 [2025년 11월 19일](https://github.com/guinmoon/LLMFarm/issues/132) 개발자 계정에 문제가 있으며 새 계정을 만든 뒤 앱을 다시 올리겠다고 적었습니다. Apple이 공개한 설명은 없고 삭제 날짜도 기록되어 있지 않습니다.',
          },
          {
            q: 'LLM Farm은 무료인가요?',
            a: '네. LLM Farm은 MIT 라이선스 아래 무료 오픈소스이며, PromptQuorum은 검토한 자료에서 인앱 구매나 유료 등급에 대한 증거를 찾지 못했습니다. 실질적인 비용은 앱을 빌드할 맥과 Xcode, 그리고 Apple 개발자 계정입니다.',
          },
          {
            q: 'LLM Farm은 누가 개발했나요?',
            a: 'LLM Farm은 GitHub에서 [guinmoon](https://github.com/guinmoon)이라는 이름으로 활동하는 개발자 Artem Savkin이 만들었습니다. 회사가 아니라 독립적으로 유지되고 있습니다.',
          },
          {
            q: 'LLM Farm은 오픈소스인가요?',
            a: '네, 전체 소스 코드가 [GitHub](https://github.com/guinmoon/LLMFarm)에 MIT 라이선스로 공개되어 있습니다. MIT 라이선스는 자유로운 사용, 수정, 재배포를 허용하는 관용적인 라이선스입니다.',
          },
          {
            q: 'LLM Farm으로 LoRA를 이용한 모델 파인튜닝이 가능한가요?',
            a: '현재 공개 소스 코드로는 동작하지 않습니다. 위키는 LoRA 로딩, 파인튜닝, 병합을 설명하지만 해당 함수는 코어 라이브러리에서 주석 처리되어 있습니다. PromptQuorum은 앱을 빌드해 실행 동작을 확인하지는 않았습니다.',
          },
          {
            q: 'LLM Farm은 안드로이드에서 작동하나요?',
            a: '아니요. GitHub README에 따르면 LLM Farm은 iOS(16 이상)와 macOS(13 이상)만 지원합니다. 안드로이드 사용자는 대신 RikkaHub, ChatterUI, Maid를 고려해야 합니다.',
          },
          {
            q: '앱스토어 없이 LLM Farm을 설치하려면?',
            a: '`git clone --recurse-submodules`로 [저장소](https://github.com/guinmoon/LLMFarm)를 받고, `build-xcframework.sh`로 llama.cpp XCFramework를 빌드한 뒤(Xcode와 CMake 필요) Xcode에서 프로젝트를 열어 본인의 Apple 계정으로 서명하고 기기용으로 빌드합니다.',
          },
          {
            q: 'LLM Farm은 PocketPal AI나 Private LLM과 비교하면 어떤가요?',
            a: 'PocketPal AI와 LLM Farm은 모두 무료이며 MIT 라이선스입니다. 다만 PocketPal AI는 App Store와 Google Play에서 설치할 수 있고 계속 업데이트되는 반면, LLM Farm은 직접 빌드해야 하며 2026년 1월 30일 이후 업데이트가 없습니다. Private LLM은 유료 비공개 소스입니다. 위의 비교표를 참고하십시오.',
          },
          {
            q: 'LLM Farm은 iPad에서 동작합니까?',
            a: '예. 프로젝트는 iPhone, iPad, Mac을 대상으로 하며 최소 요구 사항은 iOS 16 또는 macOS 13입니다. App Store 설치가 불가능하므로 iPad에서도 Mac의 Xcode로 빌드해야 합니다.',
          },
          {
            q: 'TestFlight나 IPA로 LLM Farm을 받을 수 있습니까?',
            a: 'PromptQuorum이 확인할 수 있는 공식 경로는 없습니다. TestFlight 초대는 새 테스터를 받지 않고 GitHub의 1.0 이후 릴리스에도 앱 파일이 없습니다. 제3자 사이트의 IPA는 내용을 확인할 수 없으니 주의하십시오.',
          },
          {
            q: '모델이 로드되지 않거나 앱이 종료되는 이유는 무엇입니까?',
            a: '프로젝트 위키는 세 가지 원인을 듭니다. 채팅 설정의 추론 유형이 틀리거나 모델 형식이 오래된 경우(로드 오류), 컨텍스트 크기가 너무 작은 경우(eval 오류), 메모리 부족(종료)입니다. 먼저 더 작은 양자화 모델을 시도하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'LLM Farm은 여러 모델 아키텍처를 지원하는 오픈소스 GGUF 클라이언트지만 현재는 추천하기 어렵습니다. App Store와 TestFlight에 없고, 2026년 1월 30일 이후 업데이트가 없으며, 위키가 설명하는 LoRA 도구는 공개 소스에서 주석 처리되어 있습니다. llama.cpp의 Swift 래퍼를 읽거나 수정하려는 개발자에게는 여전히 의미가 있습니다. 휴대폰에서 비공개로 대화만 하고 싶다면 PocketPal AI나 Private LLM처럼 설치할 수 있고 계속 업데이트되는 앱을 선택하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 LLM Farm](https://github.com/guinmoon/LLMFarm) — 이 리뷰에서 인용한 소스 코드, 라이선스(MIT), README, 커밋 이력, 스타/포크 수.',
          '[LLM Farm LICENSE 파일](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — MIT 라이선스 전문 및 저작권자(Artem Savkin, 2023년).',
          '[LLM Farm 위키: FAQ](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — 설치 안내와 지원되는 파일 형식 세부 정보.',
          '[LLM Farm 위키: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — LoRA 불러오기, 파인튜닝, 병합에 관한 문서.',
          '[GitHub의 llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift) — 이 리뷰에서 언급한 기반 추론 라이브러리.',
          '[guinmoon/LLMFarm의 GitHub 릴리스 이력](https://github.com/guinmoon/LLMFarm/releases) — 이 리뷰에서 언급한 마지막 태그 릴리스(1.4.3, 2025년 1월).',
          '[GitHub 이슈 #132 "Where is the app"](https://github.com/guinmoon/LLMFarm/issues/132): 개발자 계정에 관한 2025년 11월 19일 개발자의 설명.',
          '[LLM Farm TestFlight 초대](https://testflight.apple.com/join/6SpPLIVM): 베타가 새 테스터를 받지 않습니다.',
          '[llmfarm_core.swift: LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) 및 [LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift): 주석 처리된 LoRA 코드.',
          '[Apple: 멤버십 비교](https://developer.apple.com/support/compare-memberships/) 및 [Developer Program](https://developer.apple.com/programs/whats-included/): 서명 제한과 연회비.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — LLM Farm의 설치 가능한 대안들을 비교한 iOS 앱 모음.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 아이폰, 아이패드, 안드로이드용 무료, 오픈소스, 탭 한 번으로 설치 가능한 대안.',
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — 방대한 엄선된 모델 카탈로그를 갖춘, 애플 전용 유료 폐쇄형 소스 대안.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — Siri 및 단축어 자동화를 갖춘 애플 전용 대안.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/ko/power-local-llm/loci-ai-review-offline-local-ai) — 엄선된 모델 라이브러리를 갖춘, 다섯 개 플랫폼을 지원하는 유료 폐쇄형 소스 대안.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLM Farm 리뷰(2026): 오픈소스 GGUF 앱, 앱스토어에서는 내려감',
      description:
        'LLM Farm 리뷰: MIT 라이선스의 iOS·macOS GGUF 앱은 App Store에서 사라졌습니다. 개발자의 설명, 빌드 방법, LoRA 현황을 정리했습니다.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'ko',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: '오픈소스 로컬 AI 앱을 검토 중인, 기술에 능숙한 iOS 및 macOS 사용자' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'LoRA 파인튜닝' },
        { '@type': 'Thing', name: '로컬 LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'LLM Farm 리뷰(2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-06',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/llm-farm-review-hero-ar.webp',
    title: 'مراجعة LLM Farm: تطبيق GGUF مفتوح المصدر، غير متوفر حاليًا على App Store',
    seoTitle: 'مراجعة LLM Farm: بيئة تشغيل GGUF مفتوحة المصدر لنظام iOS',
    intro:
      'LLM Farm تطبيق مجاني مفتوح المصدر برخصة MIT لنظامَي iOS وmacOS، يشغّل نماذج GGUF اللغوية على الجهاز مباشرةً عبر غلاف Swift حول [ggml](https://github.com/ggerganov/ggml) وllama.cpp. طوّره Artem Savkin (اسمه على GitHub هو [guinmoon](https://github.com/guinmoon)) ونُشر أول مرة على App Store في ديسمبر 2023. لا يمكن حالياً تثبيته من App Store أو TestFlight، ولم يتلقَّ المشروع أي تحديث منذ 30 يناير 2026. تعرض هذه المراجعة وظائف التطبيق، وسبب اختفائه من المتجر كما ذكره المطوّر، وما تقوله الشيفرة المصدرية عن أدوات LoRA، وكيفية بنائه بنفسك.',
    metaDescription:
      'مراجعة LLM Farm: تطبيق GGUF برخصة MIT لنظامَي iOS وmacOS لم يعد على App Store. ما قاله المطوّر، وكيفية بنائه، ووضع LoRA.',
    twitterDescription:
      'مراجعة LLM Farm 2026: تطبيق GGUF مفتوح المصدر غاب عن App Store ولا يُبنى إلا من المصدر. تصريح المطوّر ووضع LoRA.',
    audience:
      'مستخدمو iOS وmacOS ذوو الخبرة التقنية الذين يريدون محرك GGUF مفتوح المصدر على الجهاز ومستعدون لبناء التطبيق بأنفسهم.',
    readTime: 'وقت القراءة: 11 دقيقة',
    educationalLevel: 'Advanced',
    primaryTerm: 'مراجعة LLM Farm',
    targetKeywords: [
      'مراجعة llm farm',
      'llmfarm ios',
      'llm farm app store',
      'llm farm guinmoon',
      'llm farm lora',
      'تشغيل نماذج gguf على الايفون',
      'تطبيق ذكاء اصطناعي محلي مفتوح المصدر ios',
      'بديل llm farm',
    ],
    current_models_mentioned: ['Gemma', 'Qwen', 'Phi', 'LLaMA', 'Mixtral', 'DeepSeek'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Mac'],
    leadAnswerBlock:
      `**LLM Farm تطبيق مجاني مفتوح المصدر (رخصة MIT) لنظامَي iOS وmacOS يشغّل نماذج GGUF على الجهاز، ولا يمكن حالياً تثبيته من App Store أو TestFlight.** طوّره Artem Savkin ([guinmoon](https://github.com/guinmoon) على GitHub)، ولديه ${starsFor('ar')('llm-farm')} نجمة على GitHub. لم يتلقَّ المشروع أي تحديث منذ 30 يناير 2026، لذا قد لا يكون مصاناً؛ تحقّق من ذلك قبل الاعتماد عليه. كتب المطوّر [على GitHub في 19 نوفمبر 2025](https://github.com/guinmoon/LLMFarm/issues/132) أن هناك مشكلات في حساب المطوّر وأنه سيعيد رفع التطبيق بعد إنشاء حساب جديد. إلى ذلك الحين، الطريقة هي بناؤه من المصدر باستخدام Xcode.`,
    quickAnswerTop: {
      ar: {
        question: 'هل ما زال بإمكاني تثبيت LLM Farm، وهل يستحق ذلك؟',
        answer:
          'لا عبر App Store ولا TestFlight. ذكر المطوّر [في 19 نوفمبر 2025](https://github.com/guinmoon/LLMFarm/issues/132) مشكلات في حساب المطوّر، ولم يظهر إصدار جديد في المتجر منذ ذلك الحين، ولا تحديث للمشروع منذ 30 يناير 2026. إن كان لديك Mac وحساب Apple يمكنك بناء التطبيق في Xcode. أما للتثبيت بلمسة واحدة فتطبيقات PocketPal AI وPrivate LLM وLocally AI موجودة على App Store.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة MIT، طوّره Artem Savkin ([guinmoon](https://github.com/guinmoon/LLMFarm) على GitHub).',
          'لا يمكن تثبيته من App Store أو TestFlight؛ وعزا المطوّر ذلك إلى مشكلات في حساب المطوّر.',
          'لا تحديث للمشروع منذ 30 يناير 2026؛ وآخر إصدار موسوم هو 1.4.3 بتاريخ 27 يناير 2025.',
          'شيفرة الضبط الدقيق ودمج المحولات وتحميلها بتقنية LoRA معلّقة (commented out) في المصدر العام.',
          'يشغّل نماذج GGUF من أكثر من 16 معمارية (LLaMA وGemma وQwen وPhi وMixtral وDeepSeek وغيرها) بمحرك قائم على ggml/llama.cpp.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو LLM Farm؟', anchor: 'what-is-llm-farm' },
      { label: 'من طوّر LLM Farm؟', anchor: 'history-and-developer' },
      { label: 'هل LLM Farm ما زال على App Store؟', anchor: 'app-store-status' },
      { label: 'كيفية الحصول على LLM Farm اليوم', anchor: 'getting-started' },
      { label: 'ما النماذج التي يدعمها LLM Farm؟', anchor: 'models-supported' },
      { label: 'هل LLM Farm متوفر على iPhone وiPad وMac؟', anchor: 'platform-availability' },
      { label: 'كم تكلفة LLM Farm؟', anchor: 'pricing' },
      { label: 'ما ميزات LLM Farm؟', anchor: 'key-features' },
      { label: 'هل يعمل الضبط الدقيق LoRA في LLM Farm؟', anchor: 'lora-finetuning' },
      { label: 'ما العتاد الذي تحتاجه؟', anchor: 'hardware-requirements' },
      { label: 'لمن يناسب LLM Farm', anchor: 'who-should-use' },
      { label: 'لمن لا يناسب LLM Farm', anchor: 'who-should-not-use' },
      { label: 'LLM Farm مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM Farm تطبيق مجاني ومفتوح المصدر (برخصة MIT) لنظامي iOS وmacOS من تطوير Artem Savkin، لتشغيل نماذج لغوية بصيغة GGUF على الجهاز، وهو غير متوفر حاليًا لا على App Store ولا على TestFlight، والطريقة الوحيدة للحصول عليه هي بناؤه بنفسك من الشيفرة المصدرية.',
          },
          {
            type: 'plain-terms',
            text: 'هو تطبيق كان يمكن أن يتيح لك الدردشة مع نموذج ذكاء اصطناعي يعمل بالكامل على هاتف iPhone أو جهاز Mac الخاص بك، دون أي خادم سحابي وبشيفرة مصدرية عامة — لكن لا يمكن حاليًا تنزيله بالطريقة المعتادة من App Store؛ إذ سيتعين عليك بناؤه بنفسك باستخدام أداة التطوير Xcode من Apple.',
          },
        ],
        items: [
          'مجاني ومفتوح المصدر (برخصة MIT)؛ الشيفرة المصدرية ومتتبع المشكلات متاحان علنًا على [GitHub](https://github.com/guinmoon/LLMFarm).',
          'طوّره المطور Artem Savkin، تحت اسم المستخدم [guinmoon](https://github.com/guinmoon) على GitHub، وصدر لأول مرة على App Store في ديسمبر 2023.',
          'اختفى الإدراج من App Store؛ وذكر المطوّر [مشكلات في حساب المطوّر](https://github.com/guinmoon/LLMFarm/issues/132)، ولا يزال ملف README يصف التطبيق بأنه «غير متاح مؤقتاً».',
          'يشغّل نماذج GGUF عبر محرّكه الخاص المبني على ggml/llama.cpp على أكثر من 16 معمارية نماذج، بما فيها LLaMA وGemma وQwen وPhi وMixtral وDeepSeek.',
          'يصف الويكي تحميل LoRA وضبطها الدقيق ودمجها، لكن تلك الشيفرة معلّقة في المصدر العام.',
          'مقتصر على iOS (16 فأعلى) وmacOS (13 فأعلى) — لا توجد نسخة لأندرويد أو ويندوز أو لينكس.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لا يوجد تحديث للتطبيق منذ 30 يناير 2026. قد لا يكون LLM Farm مصاناً: آخر تغيير في الشيفرة كان في 9 ديسمبر 2025، وآخر إصدار موسوم هو 1.4.3 بتاريخ 27 يناير 2025. راجع المستودع قبل الاعتماد عليه.',
          },
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى [مستودع GitHub](https://github.com/guinmoon/LLMFarm) العام (ملف README والويكي والرخصة والشيفرة والمشكلات وسجل الإصدارات) وإلى حالة الإدراج على App Store. لم يقم PromptQuorum ببناء LLM Farm أو اختباره لهذه المراجعة؛ وأرقام الأداء أدناه إرشادات عامة للنماذج المحلية وليست قياسات لهذا التطبيق.',
          },
          {
            type: 'warning',
            text: 'لا يمكن حالياً تثبيت LLM Farm من App Store أو TestFlight. صفحة الإدراج السابقة `apps.apple.com/app/llm-farm/id6461209867` لم تعد تعمل. لتشغيله يجب بناؤه من المصدر عبر Xcode وتوقيعه بحساب Apple الخاص بك.',
          },
        ],
      },
      overview: {
        id: 'what-is-llm-farm',
        title: 'ما هو LLM Farm؟',
        content: [
          '**LLM Farm تطبيق للجوال وسطح المكتب يقوم بتنزيل نماذج لغوية مفتوحة الأوزان بصيغة GGUF وتشغيلها محليًا على iPhone أو iPad أو Mac، عبر طبقة مكتوبة بلغة Swift (مكتبة المطوّر الخاصة، [llmfarm_core.swift](https://github.com/guinmoon/llmfarm_core.swift)) تلتف حول [ggml](https://github.com/ggerganov/ggml) وllama.cpp كمحرّك استدلال.** التطبيق نفسه [برخصة MIT](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE)، أي أن الشيفرة المصدرية الكاملة عامة وحرة للفحص والتفرّع (fork) والتعديل.',
          'يدعم LLM Farm معماريات كثيرة خارج عائلة LLaMA، منها GPT-2 وStarcoder وFalcon وMPT وBloom وStableLM وRWKV، إضافة إلى نماذج رؤية ولغة مثل LLaVA وMoondream. ويصف الويكي أيضاً أدوات LoRA؛ راجع قسم LoRA أدناه لمعرفة ما تحتويه الشيفرة الحالية.',
        ],
        note: 'GGUF صيغة ملفات لتغليف النماذج اللغوية المفتوحة الأوزان بعد ضغطها كميًا (quantization) بحيث تعمل بكفاءة على العتاد الاستهلاكي عبر بيئات تشغيل مثل llama.cpp وggml، بدلًا من استدعاء واجهة برمجة تطبيقات سحابية مع كل رد.',
      },
      history: {
        id: 'history-and-developer',
        title: 'من طوّر LLM Farm؟',
        content: [
          '**أنشأ LLM Farm المطور Artem Savkin، الذي ينشر تحت اسم المستخدم [guinmoon](https://github.com/guinmoon) على GitHub، وظهر التطبيق لأول مرة على App Store في 13 ديسمبر 2023.** يذكر [ملف LICENSE في المستودع](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) Artem Savkin بصفته صاحب حقوق النشر، بتاريخ 2023.',
          `يصون المشروع مطوّر مستقل لا شركة ممولة. أُنشئ [مستودع GitHub](https://github.com/guinmoon/LLMFarm) في يونيو 2023 ولديه ${starsFor('ar')('llm-farm')} نجمة. كتب المطوّر [في يوليو 2025](https://github.com/guinmoon/LLMFarm/issues/129) أن المشروع حيّ لكنه يتقدم ببطء لضيق الوقت. آخر تغيير في الشيفرة كان تحديث llama.cpp في 9 ديسمبر 2025، تلاه تعديل ملف README في 30 يناير 2026. وآخر إصدار موسوم هو 1.4.3 بتاريخ 27 يناير 2025.`,
        ],
        items: [
          'المطور: Artem Savkin (على GitHub: [guinmoon](https://github.com/guinmoon))، يعمل بشكل مستقل وليس كشركة.',
          'إطلاق التطبيق على App Store: 13 ديسمبر 2023. إنشاء مستودع GitHub: 14 يونيو 2023.',
          'الترخيص: MIT — رخصة مفتوحة المصدر متساهلة، حرة الاستخدام والتفرّع والتعديل. صاحب حقوق النشر بحسب ملف LICENSE: Artem Savkin، 2023.',
          `${starsFor('ar')('llm-farm')} نجمة على GitHub، ومتعقب مشكلات ما زالت فيه طلبات المتجر وTestFlight مفتوحة.`,
          'وتيرة التطوير: لا تحديث منذ 30 يناير 2026، ولا إصدار موسوم منذ 1.4.3 (27 يناير 2025).',
        ],
      },
      appStoreStatus: {
        id: 'app-store-status',
        title: 'هل LLM Farm ما زال على App Store؟',
        content: [
          '**لا. LLM Farm غير متاح حالياً على App Store، ونسخة TestFlight التجريبية لا تقبل مختبرين جدداً.** نُشر التطبيق لأول مرة في 13 ديسمبر 2023. وصفحة الإدراج السابقة `apps.apple.com/app/llm-farm/id6461209867` لم تعد تعمل.',
          'في [19 نوفمبر 2025 كتب المطوّر](https://github.com/guinmoon/LLMFarm/issues/132): "I have problems with my developer account, I will upload the app again as soon as I create a new one." أي أن هناك مشكلات في حساب المطوّر وأنه سيعيد رفع التطبيق بعد إنشاء حساب جديد. ولم يظهر إصدار جديد في المتجر منذ ذلك الحين. ويقول ملف [README](https://github.com/guinmoon/LLMFarm) إن التطبيق غير متاح مؤقتاً في TestFlight وApp Store. وكانت أسئلة شائعة قديمة في الويكي تعرض بناء ملف `.ipa` عبر البريد؛ ولم يتمكن PromptQuorum من تأكيد استمرار ذلك.',
        ],
        items: [
          'App Store: لا يوجد إدراج؛ وخدمة البحث لدى Apple لا تُرجع أي نتيجة للتطبيق.',
          'TestFlight: يفيد [رابط الدعوة العام](https://testflight.apple.com/join/6SpPLIVM) بأن النسخة التجريبية لا تقبل مختبرين جدداً.',
          'السبب المذكور: مشكلات في حساب المطوّر بحسب تعليقه على GitHub. ولم يُنشر تاريخ الإزالة.',
          'نطاق المشروع القديم llmfarm.space يعرض الآن صفحة بيع نطاق، فلا تعتمد على الروابط القديمة إليه.',
        ],
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيفية الحصول على LLM Farm اليوم',
        content: [
          '**LLM Farm غير موجود على App Store، لذا يتطلب تشغيله بناء المشروع من المصدر باستخدام Xcode، وهذا أصعب بكثير من تنزيل تطبيق.** تتبع الخطوات [مستودع GitHub](https://github.com/guinmoon/LLMFarm) وإعدادات البناء في مكتبته الأساسية.',
        ],
        numberedItems: [
          {
            title: 'تثبيت Xcode وحساب مطور من Apple',
            whyItMatters: 'تحتاج إلى جهاز Mac مثبَّت عليه Xcode وحساب مطور من Apple، مجاني أو مدفوع، لتجميع التطبيق وتوقيعه لجهازك الخاص. هذا هو العائق الرئيسي لغير المطورين.',
          },
          {
            title: 'استنساخ المستودع بشكل متكرر (recursive)',
            whyItMatters: 'نفّذ الأمر `git clone --recurse-submodules https://github.com/guinmoon/LLMFarm` — خيار `--recurse-submodules` ضروري لأن مكتبة الاستدلال الأساسية `llmfarm_core` نُقلت إلى مستودع منفصل وتُدرج كوحدة فرعية (submodule).',
          },
          {
            title: 'ابنِ XCFramework الخاص بـ llama.cpp',
            whyItMatters: 'تتوقع المكتبة الأساسية الملف `llama.cpp/build-apple/llama.xcframework` غير الموجود في المستودع. شغّل `build-xcframework.sh` داخل `llmfarm_core.swift/llama.cpp`؛ ويلزم Xcode وCMake.',
          },
          {
            title: 'فتح المشروع في Xcode وبناؤه لجهازك',
            whyItMatters: 'افتح ملف مشروع Xcode، واختر جهازك أو هدف Mac، وحدّد فريق التوقيع الخاص بك كمطور، ثم قم بالبناء. ينتج عن ذلك تطبيق يعمل على عتادك الخاص، لكنه ليس تطبيقًا يمكنك توزيعه على آخرين عبر App Store.',
          },
          {
            title: 'تنزيل نموذج GGUF وتحميله',
            whyItMatters: 'بمجرد تشغيل التطبيق، أضف ملف نموذج GGUF (من Hugging Face أو مصدر آخر) وحمّله من شاشة إدارة النماذج في التطبيق، ثم ابدأ الدردشة بالكامل على الجهاز.',
          },
        ],
        note: 'يفترض ذلك معرفة بـ Xcode وتوقيع الشيفرة. مع حساب Apple المجاني [تنتهي ملفات التزويد بعد 7 أيام](https://developer.apple.com/support/compare-memberships/) وعليك إعادة البناء. إن لم ترغب في ذلك فاستخدم تطبيقاً يُثبَّت مباشرة مثل PocketPal AI أو Private LLM.',
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'ما النماذج التي يدعمها LLM Farm؟',
        itemHeadings: true,
        columns: ['عائلة النماذج', 'الفئة', 'ملاحظات'],
        rows: [
          {
            'عائلة النماذج': 'LLaMA وGemma وQwen وPhi وMixtral وDeepSeek وYi وStableLM',
            'الفئة': 'توليد النصوص',
            'ملاحظات': 'تُحمَّل كملفات GGUF عبر محرّك التطبيق المبني على ggml/llama.cpp',
          },
          {
            'عائلة النماذج': 'GPT-2 وStarcoder وFalcon وMPT وBloom وRWKV وMamba وGPTNeoX وPLaMo',
            'الفئة': 'توليد النصوص (معماريات قديمة / متخصصة)',
            'ملاحظات': 'معماريات قديمة ومتخصصة مذكورة في README',
          },
          {
            'عائلة النماذج': 'LLaVA (1.5/1.6) وBakLLaVA وObsidian وShareGPT4V وMobileVLM وYi-VL وMoondream',
            'الفئة': 'متعدد الوسائط (رؤية-لغة)',
            'ملاحظات': 'دعم إدخال صورة مع نص، بحسب ملف README الخاص بالمشروع',
          },
          {
            'عائلة النماذج': 'أي نموذج آخر بصيغة GGUF أو GGJTv3',
            'الفئة': 'استيراد مخصص',
            'ملاحظات': 'يتطلب GGUF امتداد `.gguf`، بينما تتطلب الصيغة الأقدم GGJTv3 امتداد `.bin`، بحسب ويكي المشروع',
          },
        ],
      },
      platform: {
        id: 'platform-availability',
        title: 'هل LLM Farm متوفر على iPhone وiPad وMac؟',
        itemHeadings: true,
        columns: ['المنصة', 'التوفر', 'ملاحظات'],
        rows: [
          {
            'المنصة': 'iPhone / iPad',
            'التوفر': 'يتطلب البناء عبر Xcode — لا يمكن تثبيته من App Store في وقت كتابة هذه المراجعة',
            'ملاحظات': 'يتطلب iOS 16 كحد أدنى بحسب ملف README الخاص بالمشروع؛ يُستخدم تسريع Metal للاستدلال على الجهاز.',
          },
          {
            'المنصة': 'Mac',
            'التوفر': 'يتطلب البناء عبر Xcode',
            'ملاحظات': 'يتطلب macOS 13 كحد أدنى بحسب ملف README الخاص بالمشروع؛ يوجد دعم أصلي لـmacOS جنبًا إلى جنب مع iOS/iPadOS ضمن قاعدة الشيفرة نفسها. ويذكر ملف README أن Metal لا يعمل على أجهزة Mac بمعالجات Intel.',
          },
          {
            'المنصة': 'Android / Windows / Linux',
            'التوفر': 'غير مدعوم',
            'ملاحظات': 'لا يتوفر LLM Farm لأنظمة Android أو Windows أو Linux. ينبغي على مستخدمي Android البحث عن RikkaHub أو ChatterUI أو Maid بدلًا من ذلك.',
          },
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'كم تكلفة LLM Farm؟',
        content: [
          '**LLM Farm نفسه مجاني ومفتوح المصدر برخصة MIT — لا يوجد سعر شراء ولا اشتراك مقابل الشيفرة أو ميزة الدردشة في التطبيق.** لم تعثر PromptQuorum على أي دليل على وجود مشتريات داخل التطبيق أو خطة مميزة أو سوق مدفوع داخل LLM Farm، سواء في المستودع أو الويكي أو نص إدراج App Store التاريخي الذي جرى مراجعته لهذا المقال.',
          'التكلفة الفعلية لاستخدام LLM Farm اليوم غير مباشرة: تحتاج إلى جهاز Mac لبناء التطبيق (Xcode متاح فقط على macOS)، وحسب نوع حساب المطور من Apple، إما بلا تكلفة على الإطلاق (توقيع بفريق شخصي مجاني، يقتصر على أجهزتك الخاصة بشهادة تحتاج إلى تجديد كل نحو سبعة أيام)، أو رسوم [برنامج مطوري Apple](https://developer.apple.com/programs/) للحصول على شهادة توقيع أطول أمدًا. إلى جانب ذلك، تستهلك ملفات نماذج GGUF التي تُنزَّل مساحة تخزين على الجهاز، عادةً عدة غيغابايتات لكل نموذج، تمامًا مثل أي تطبيق آخر للنماذج اللغوية المحلية.',
        ],
        items: [
          '**التطبيق نفسه:** مجاني ومفتوح المصدر برخصة MIT — لم يُعثر على سعر شراء مقابل الشيفرة أو وظائفها.',
          '**المشتريات داخل التطبيق:** لم يُعثر على أي منها في المصادر التي جرت مراجعتها لهذا المقال.',
          '**أدوات البناء:** Xcode مجاني لكنه يتطلب Mac. مع الحساب المجاني [تنتهي النسخ المبنية بعد 7 أيام](https://developer.apple.com/support/compare-memberships/) (حتى 3 تطبيقات لكل جهاز)؛ ورسوم Apple Developer Program هي [99 دولاراً أمريكياً سنوياً](https://developer.apple.com/programs/whats-included/) أو ما يعادلها بالعملة المحلية.',
          '**تكلفة التخزين:** ليست مالية لكنها حقيقية — يستهلك كل ملف نموذج GGUF يُنزَّل مساحة تخزين على الجهاز، عادةً عدة غيغابايتات لكل نموذج.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'ما ميزات LLM Farm؟',
        content: [
          '**إلى جانب تشغيل نماذج GGUF محليًا، تميل مجموعة ميزات LLM Farm، بحسب ملف README والويكي الخاصين به على GitHub، إلى أن تكون أداة تجريب محلية للتعلم الآلي أكثر من كونها عميل دردشة بسيطًا.** وتشمل هذه الميزات:',
        ],
        items: [
          '**دعم واسع للمعماريات.** يذكر ملف README أكثر من 16 معمارية، منها Starcoder وFalcon وMPT وBloom وRWKV وGPTNeoX.',
          '**نماذج متعددة الوسائط (رؤية-لغة).** يتيح دعم LLaVA وBakLLaVA وObsidian وShareGPT4V وMobileVLM وYi-VL وMoondream للتطبيق معالجة مطالبات تجمع بين صورة ونص، بحسب ملف README.',
          '**طرق أخذ عينات متعددة.** تُدرَج Temperature وTail-Free Sampling (TFS) وLocally Typical Sampling وMirostat وGreedy وأخذ العينات المقيّد بقواعد نحوية ضمن الخيارات المدعومة.',
          '**مخرجات مقيّدة بقواعد نحوية.** يتيح أخذ العينات بالقواعد النحوية (Grammar) تقييد مخرجات نموذج ما ببنية محددة (مثل JSON صالح)، وهو مفيد لحالات استخدام المخرجات المهيكلة.',
          '**قوالب إعدادات النموذج واستعادة السياق.** إعدادات محفوظة لكل نموذج، وإمكانية استعادة حالة سياق محادثة بدلًا من إعادة معالجتها من الصفر. ويشير ملف README للمكتبة الأساسية إلى أن استعادة حالة السياق غير منجزة.',
          '**التكامل مع تطبيق الاختصارات من Apple.** يمكن تشغيل التطبيق من تطبيق أتمتة الاختصارات الخاص بـApple، بحسب ملف README.',
          '**توليد معزز بالاسترجاع (RAG) أساسي.** يذكر ملف README قدرة على RAG، لكن وثائق المشروع لا تُفصّل، في المادة التي جرت مراجعتها لهذا المقال، طريقة الاسترجاع الدقيقة أو صيغ المستندات المدعومة.',
        ],
        note: 'قد تتفاوت الميزات المتاحة بين البنيات المختلفة، ولأن التطبيق لا يمكن تثبيته حاليًا من App Store، فقد لا تطابق النسخة التي تبنيها بنفسك كل الميزات الموصوفة في نصوص إدراج App Store القديمة. راجع [مستودع GitHub](https://github.com/guinmoon/LLMFarm) وسجل التزاماته لمعرفة ما هو موجود فعليًا في الشيفرة المصدرية الحالية.',
      },
      loraFinetuning: {
        id: 'lora-finetuning',
        title: 'هل يعمل الضبط الدقيق LoRA في LLM Farm؟',
        content: [
          '**يصف ويكي المشروع تحميل محولات LoRA وضبطها الدقيق ودمجها، لكن الشيفرة العامة لا تنفّذ ذلك.** في [المكتبة الأساسية](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) دالّتا الضبط الدقيق والتصدير معلّقتان، وكذلك شيفرة تطبيق المحوّل في [محمّل النموذج](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift). وينطبق ذلك أيضاً على النسخة التي يستخدمها الإصدار 1.4.3.',
          'لا تزال [صفحة الويكي](https://github.com/guinmoon/LLMFarm/wiki/lora) منشورة وتصف مجلد `lora_adapters` وقائمتَي FineTune وMerge Lora وتدريباً محصوراً في iOS بنماذج تقارب 3B معامل. ولا تزال إعدادات المحادثة تعرض ملفات المحولات، وشاشات الضبط الدقيق موجودة في الشيفرة لكن لا قائمة تفتحها.',
        ],
        items: [
          'لا تختر LLM Farm للضبط الدقيق على الجهاز ما لم تكن تنوي استعادة هذه الشيفرة بنفسك.',
          'يمكن اختيار ملفات المحولات في الإعدادات، لكن الشيفرة التي تطبّقها معلّقة.',
          'بحسب الويكي للتنفيذ السابق: لا يمكن استخدام mmap مع محوّل، فيزيد استهلاك RAM.',
          'للضبط الدقيق حالياً، درّب على حاسوب ثم حمّل نموذج GGUF مدمجاً على الهاتف.',
        ],
        note: 'هذه قراءة للشيفرة العامة. لم يقم PromptQuorum ببناء التطبيق ولم يلاحظ سلوكه أثناء التشغيل.',
      },
      hardware: {
        id: 'hardware-requirements',
        title: 'ما العتاد الذي تحتاجه لتشغيل LLM Farm؟',
        content: [
          '**النموذج الذي تختاره، وليس التطبيق نفسه، هو ما يحدد الحد الأدنى الفعلي من العتاد — وكإرشاد عام للنماذج اللغوية المحلية، يحتاج نموذج مضغوط كميًا بحجم 2 إلى 4 مليارات معامل إلى نحو 3 إلى 4 غيغابايت من ذاكرة الوصول العشوائي المتاحة، بينما يحتاج نموذج بحجم 7 إلى 8 مليارات معامل إلى 8 غيغابايت أو أكثر.** هذا إرشاد عتاد قياسي لصيغة GGUF، وليس اختبار قياس أداء خاصًا بـLLM Farm؛ ولم تقِس PromptQuorum بشكل مستقل استهلاك الذاكرة الدقيق لكل نموذج في LLM Farm.',
          'على iPhone وiPad وأجهزة Mac بمعالجات Apple Silicon، يستخدم LLM Farm تسريع Metal للاستدلال، وهو ما يحسّن عمومًا السرعة مقارنة بالتنفيذ على المعالج المركزي وحده على عتاد Apple Silicon. يتطلب التطبيق حدًا أدنى من iOS 16 أو macOS 13، بحسب ملف README الخاص بالمشروع، لذا فإن الأجهزة الأقدم التي لا يمكنها تشغيل هذه الإصدارات من نظام التشغيل لا يمكنها تشغيل التطبيق بغض النظر عن سعة ذاكرة الوصول العشوائي.',
        ],
        items: [
          'النماذج الصغيرة (2 إلى 4 مليارات معامل، مضغوطة كميًا): قابلة للاستخدام على معظم أجهزة iPhone وMac الحديثة مع 4 غيغابايت أو أكثر من ذاكرة وصول عشوائي متاحة.',
          'النماذج متوسطة الحجم (7 إلى 8 مليارات معامل، مضغوطة كميًا): يُوصى بـ8 غيغابايت أو أكثر من ذاكرة الوصول العشوائي للجهاز لاستجابة مقبولة.',
          'أكثر من 3B معامل: يفيد الويكي بضرورة صلاحيتَي Extended Virtual Addressing وزيادة حد الذاكرة، وإلا قد يتعطل التطبيق.',
          'الحد الأدنى لنظام التشغيل: iOS 16 أو macOS 13، بحسب ملف README على GitHub.',
          'التخزين: خصّص عدة غيغابايتات من المساحة الحرة لكل ملف نموذج GGUF يُنزَّل.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب LLM Farm',
        items: [
          '**المطورون الذين يشعرون بالارتياح لبناء تطبيق من الشيفرة المصدرية في Xcode.** بما أن مساري App Store وTestFlight مغلقان حاليًا، فهذا شرط صارم وليس ميزة إضافية.',
          '**المطوّرون الراغبون في دراسة شيفرة LoRA أو استعادتها.** شيفرة الضبط الدقيق والتصدير ما زالت في المستودع لكنها معلّقة.',
          '**من يريد خيارات واسعة من معماريات النماذج على جهاز محمول.** يذكر ملف README أكثر من 16 منها، بما فيها المتخصصة (RWKV وMamba وGPTNeoX).',
          '**المستخدمون الذين يريدون فحص الشيفرة أو تعديلها بأنفسهم.** تسمح رخصة MIT بالتفرّع والتعديل، وقاعدة الشيفرة مرجع مفيد لفهم طبقة مبنية بلغة Swift تلتف حول llama.cpp/ggml.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب LLM Farm',
        items: [
          '**من لا يريد بناء تطبيق iOS أو macOS من المصدر.** هذا أهم سبب لتجنّب LLM Farm: لا تثبيت من App Store وTestFlight لا يقبل مختبرين جدداً.',
          '**المستخدمون الذين يحتاجون إلى دعم Android أو Windows أو Linux.** LLM Farm مقتصر على منتجات Apple؛ ينبغي على مستخدمي Android البحث عن RikkaHub أو ChatterUI أو Maid، وعلى مستخدمي سطح المكتب من غير Mac البحث عن Ollama أو LM Studio أو Jan AI.',
          '**المستخدمون الذين يريدون تطبيقًا مضمون التثبيت اليوم.** كل من PocketPal AI وPrivate LLM قابل للتثبيت فورًا من App Store دون بناء أي شيء.',
          '**من يحتاج إلى تطبيق مصان.** لا تحديث منذ 30 يناير 2026 ولا إصدار موسوم منذ يناير 2025.',
          '**من يحتاج إلى دعم أو خارطة طريق.** يصون LLM Farm مطوّر واحد لم يحدد موعداً للعودة إلى App Store.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'LLM Farm مقابل البدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'الترخيص / التكلفة', 'المنصات', 'طريقة التثبيت الحالية'],
        rows: [
          {
            'التطبيق': 'LLM Farm',
            'الترخيص / التكلفة': 'مجاني، مفتوح المصدر (MIT)',
            'المنصات': 'iPhone/iPad، Mac',
            'طريقة التثبيت الحالية': 'البناء عبر Xcode فقط — App Store وTestFlight مغلقان',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'الترخيص / التكلفة': 'مجاني، مفتوح المصدر (MIT)',
            'المنصات': 'iPhone/iPad، Android',
            'طريقة التثبيت الحالية': 'App Store وGoogle Play، تثبيت مباشر',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'الترخيص / التكلفة': 'شراء لمرة واحدة (أمريكا 4.99$)؛ مغلق المصدر',
            'المنصات': 'iPhone/iPad/Mac (منتجات Apple فقط)',
            'طريقة التثبيت الحالية': 'App Store، تثبيت مباشر',
          },
          {
            'التطبيق': '[Locally AI](/ar/power-local-llm/locally-ai-review)',
            'الترخيص / التكلفة': 'مجاني؛ مغلق المصدر',
            'المنصات': 'iPhone/iPad/Mac (Apple فقط)',
            'طريقة التثبيت الحالية': 'App Store بتثبيت مباشر',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'الترخيص / التكلفة': 'مجاني مع خطة مدفوعة؛ مصدر مغلق',
            'المنصات': 'iPhone/iPad/Mac (منتجات Apple فقط)',
            'طريقة التثبيت الحالية': 'App Store، تثبيت مباشر',
          },
          {
            'التطبيق': 'Layla',
            'الترخيص / التكلفة': 'تطبيق مدفوع / APK مجاني محدود',
            'المنصات': 'Android وiOS بحسب [layla-network.ai](https://www.layla-network.ai)',
            'طريقة التثبيت الحالية': 'App Store (أمريكا 19.99$) أو Google Play أو APK المطوّر',
          },
          {
            'التطبيق': '[Maid](https://github.com/Mobile-Artificial-Intelligence/maid)',
            'الترخيص / التكلفة': 'مجاني، مفتوح المصدر',
            'المنصات': 'Android',
            'طريقة التثبيت الحالية': 'Google Play أو البناء من الشيفرة المصدرية',
          },
          {
            'التطبيق': '[ChatterUI](https://github.com/Vali-98/ChatterUI)',
            'الترخيص / التكلفة': 'مجاني، مفتوح المصدر (AGPL-3.0)',
            'المنصات': 'Android',
            'طريقة التثبيت الحالية': 'البناء من الشيفرة المصدرية أو تثبيت ملف APK جانبيًا من إصدار منشور',
          },
          {
            'التطبيق': '[RikkaHub](https://github.com/rikkahub/rikkahub)',
            'الترخيص / التكلفة': 'مجاني، مفتوح المصدر',
            'المنصات': 'Android',
            'طريقة التثبيت الحالية': 'إصدارات GitHub أو البناء من الشيفرة المصدرية',
          },
          {
            'التطبيق': '[AnythingLLM Mobile](https://anythingllm.com/mobile)',
            'الترخيص / التكلفة': 'مجاني، مفتوح المصدر',
            'المنصات': 'Android؛ نسخة iOS غير متوفرة بعد حتى وقت كتابة هذه المراجعة',
            'طريقة التثبيت الحالية': 'Google Play أو موقع AnythingLLM Mobile',
          },
        ],
        note: 'يتغير التوافر كثيراً في هذه الفئة. راجع صفحة كل مشروع قبل اعتبار رابط أو سعر ما حالياً.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل ما زال LLM Farm متاحًا؟',
            a: 'ليس بصفته تطبيقاً قابلاً للتثبيت. الشيفرة منشورة على GitHub، لكن لا إدراج في App Store، وTestFlight لا يقبل مختبرين جدداً، ولا تحديث منذ 30 يناير 2026. يبقى البناء في Xcode.',
          },
          {
            q: 'لماذا أُزيل LLM Farm من App Store؟',
            a: 'كتب المطوّر [في 19 نوفمبر 2025](https://github.com/guinmoon/LLMFarm/issues/132) أن لديه مشكلات في حساب المطوّر وأنه سيعيد رفع التطبيق بعد إنشاء حساب جديد. لم تنشر Apple أي تفسير، وتاريخ الإزالة غير موثّق.',
          },
          {
            q: 'هل LLM Farm مجاني؟',
            a: 'نعم. LLM Farm مجاني ومفتوح المصدر برخصة MIT، ولم تجد PromptQuorum أي دليل على وجود مشتريات داخل التطبيق أو خطة مدفوعة في المصادر التي جرت مراجعتها. التكلفة العملية هي جهاز Mac وXcode لبنائه، إضافة إلى حساب مطور من Apple.',
          },
          {
            q: 'من طوّر LLM Farm؟',
            a: 'طوّر LLM Farm المطور Artem Savkin، الذي ينشر تحت اسم المستخدم [guinmoon](https://github.com/guinmoon) على GitHub. يُصان بشكل مستقل وليس من قِبل شركة.',
          },
          {
            q: 'هل LLM Farm مفتوح المصدر؟',
            a: 'نعم، الشيفرة المصدرية الكاملة منشورة على [GitHub](https://github.com/guinmoon/LLMFarm) برخصة MIT، وهي رخصة متساهلة تسمح بالاستخدام والتعديل وإعادة التوزيع بحرية.',
          },
          {
            q: 'هل يمكن لـLLM Farm ضبط النماذج دقيقًا باستخدام LoRA؟',
            a: 'ليس بالشيفرة العامة بحالتها الحالية. يصف الويكي تحميل LoRA والضبط الدقيق والدمج، لكن الدوال المعنية معلّقة في المكتبة الأساسية. ولم يقم PromptQuorum ببناء التطبيق لملاحظة ذلك أثناء التشغيل.',
          },
          {
            q: 'هل يعمل LLM Farm على Android؟',
            a: 'لا. يدعم LLM Farm فقط نظامي iOS (16 فأعلى) وmacOS (13 فأعلى)، بحسب ملف README على GitHub. ينبغي على مستخدمي Android البحث عن RikkaHub أو ChatterUI أو Maid بدلًا من ذلك.',
          },
          {
            q: 'كيف أثبّت LLM Farm دون App Store؟',
            a: 'انسخ [المستودع](https://github.com/guinmoon/LLMFarm) بالأمر `git clone --recurse-submodules`، وابنِ XCFramework الخاص بـ llama.cpp عبر `build-xcframework.sh` (يلزم Xcode وCMake)، ثم افتح المشروع في Xcode ووقّعه بحساب Apple الخاص بك وابنِه لجهازك.',
          },
          {
            q: 'كيف يقارَن LLM Farm بـPocketPal AI أو Private LLM؟',
            a: 'كلا التطبيقين PocketPal AI وLLM Farm مجاني وبرخصة MIT، لكن PocketPal AI يُثبَّت من App Store وGoogle Play وما زال يُحدَّث، بينما يجب بناء LLM Farm من المصدر ولم يُحدَّث منذ 30 يناير 2026. أما Private LLM فمدفوع ومغلق المصدر. راجع جدول المقارنة أعلاه.',
          },
          {
            q: 'هل يعمل LLM Farm على iPad؟',
            a: 'نعم، المشروع موجه لأجهزة iPhone وiPad وMac، والحد الأدنى المذكور iOS 16 أو macOS 13. ولأنه لا يُثبَّت من App Store فعليك بناؤه على Mac باستخدام Xcode حتى لجهاز iPad.',
          },
          {
            q: 'هل يمكنني تنزيل LLM Farm عبر TestFlight أو بصيغة IPA؟',
            a: 'لا من مصدر رسمي تمكّن PromptQuorum من تأكيده. دعوة TestFlight لا تقبل مختبرين جدداً، وإصدارات GitHub من النسخة 1.0 فصاعداً لا تتضمن ملفات للتطبيق. احذر ملفات IPA من مواقع خارجية: لا يمكنك التحقق من محتواها.',
          },
          {
            q: 'لماذا لا يُحمَّل النموذج أو يتعطل LLM Farm؟',
            a: 'يذكر ويكي المشروع ثلاثة أسباب: نوع استدلال خاطئ في إعدادات المحادثة أو صيغة نموذج قديمة (خطأ تحميل)، وحجم سياق صغير جداً (خطأ eval)، وذاكرة غير كافية (تعطل). جرّب أولاً نموذجاً مكمّماً أصغر.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'LLM Farm عميل GGUF مفتوح المصدر يدعم معماريات نماذج كثيرة، لكن يصعب التوصية به حالياً. فهو غائب عن App Store وTestFlight، ولم يُحدَّث المشروع منذ 30 يناير 2026، وأدوات LoRA التي يصفها الويكي معلّقة في الشيفرة العامة. يبقى مفيداً للمطوّرين الراغبين في قراءة أو تعديل غلاف Swift لمكتبة llama.cpp. أما إن أردت مجرد محادثة خاصة على هاتفك فاختر تطبيقاً قابلاً للتثبيت وما زال يُحدَّث مثل PocketPal AI أو Private LLM.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[LLM Farm على GitHub](https://github.com/guinmoon/LLMFarm) — الشيفرة المصدرية، والترخيص (MIT)، وملف README، وسجل الالتزامات، وأعداد النجوم/النسخ المتفرعة المذكورة في هذه المراجعة.',
          '[ملف LICENSE الخاص بـLLM Farm](https://github.com/guinmoon/LLMFarm/blob/main/LICENSE) — نص رخصة MIT وصاحب حقوق النشر (Artem Savkin، 2023).',
          '[ويكي LLM Farm: الأسئلة الشائعة](https://github.com/guinmoon/LLMFarm/wiki/FAQ) — ملاحظات التثبيت وتفاصيل صيغ الملفات المدعومة.',
          '[ويكي LLM Farm: LoRA](https://github.com/guinmoon/LLMFarm/wiki/lora) — وثائق تحميل LoRA وضبطه الدقيق ودمجه.',
          '[llmfarm_core.swift على GitHub](https://github.com/guinmoon/llmfarm_core.swift) — مكتبة الاستدلال الأساسية المذكورة في هذه المراجعة.',
          '[سجل إصدارات GitHub لمستودع guinmoon/LLMFarm](https://github.com/guinmoon/LLMFarm/releases) — آخر إصدار مُعلَّم (1.4.3، يناير 2025) مذكور في هذه المراجعة.',
          '[مشكلة GitHub رقم 132 بعنوان "Where is the app"](https://github.com/guinmoon/LLMFarm/issues/132): تصريح المطوّر في 19 نوفمبر 2025 بشأن حسابه.',
          '[دعوة TestFlight لتطبيق LLM Farm](https://testflight.apple.com/join/6SpPLIVM): النسخة التجريبية لا تقبل مختبرين جدداً.',
          '[llmfarm_core.swift: LLaMA_FineTune.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMA_FineTune.swift) و[LLaMa.swift](https://github.com/guinmoon/llmfarm_core.swift/blob/main/Sources/llmfarm_core/LLaMa.swift): شيفرة LoRA المعلّقة.',
          '[Apple: مقارنة العضويات](https://developer.apple.com/support/compare-memberships/) و[Developer Program](https://developer.apple.com/programs/whats-included/): حدود التوقيع والرسوم السنوية.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Best Local LLM Apps for iPhone in 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — مقارنة تطبيقات iOS، بما فيها بدائل قابلة للتثبيت لـLLM Farm.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — بديل مجاني ومفتوح المصدر وقابل للتثبيت مباشرة لأجهزة iPhone وiPad وAndroid.',
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — بديل مدفوع ومغلق المصدر مقتصر على منتجات Apple بكتالوج واسع من النماذج المُنتقاة.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — بديل مقتصر على منتجات Apple يتضمن أتمتة عبر Siri والاختصارات.',
          '[Loci AI Review: Offline AI for iPhone, Android, iPad, Mac and Windows](/ar/power-local-llm/loci-ai-review-offline-local-ai) — بديل مدفوع ومغلق المصدر يعمل على خمس منصات بمكتبة نماذج مُنتقاة.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مراجعة LLM Farm (2026): تطبيق GGUF مفتوح المصدر، غير متوفر حاليًا على App Store',
      description:
        'مراجعة LLM Farm: تطبيق GGUF برخصة MIT لنظامَي iOS وmacOS لم يعد على App Store. ما قاله المطوّر، وكيفية بنائه، ووضع LoRA.',
      url: 'https://www.promptquorum.com/power-local-llm/llm-farm-review',
      inLanguage: 'ar',
      datePublished: '2026-09-06',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: { '@type': 'Audience', audienceType: 'مستخدمو iOS وmacOS ذوو الخبرة التقنية الذين يقيّمون تطبيقات الذكاء الاصطناعي المحلية مفتوحة المصدر' },
      about: [
        { '@type': 'Thing', name: 'LLM Farm' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'llama.cpp' },
        { '@type': 'Thing', name: 'الضبط الدقيق LoRA' },
        { '@type': 'Thing', name: 'نموذج لغوي محلي' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'مراجعة LLM Farm (2026)', item: 'https://www.promptquorum.com/power-local-llm/llm-farm-review' },
      ],
    },
  },
}
