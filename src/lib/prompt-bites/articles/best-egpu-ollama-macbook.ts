import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-en.webp',
    title: 'Mac eGPU for Ollama: Apple Silicon vs Intel (2026)',
    seoTitle: 'Mac eGPU for Ollama: Apple Silicon vs Intel (2026)',
    metaDescription: 'Ollama cannot use an eGPU on a Mac: Apple Silicon runs on its built-in GPU, Intel Macs are CPU only. What TinyGPU changes and what to buy instead.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'MacBook owners considering an eGPU to accelerate Ollama',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/local-llms/apple-silicon-local-llm-guide-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    leadAnswerBlock:
      'Ollama cannot use an eGPU on a Mac. On Apple Silicon it runs on the Mac\'s built-in GPU via Metal, so more unified memory is the upgrade that lets you load larger models. On Intel Macs, macOS supports certain AMD eGPUs, but Ollama\'s documentation lists Intel Macs as CPU only. Tiny Corp\'s TinyGPU driver, approved by Apple in April 2026, lets NVIDIA and AMD eGPUs do AI compute on Apple Silicon through tinygrad, not through Ollama. If you need more local-AI performance than your Mac offers, a separate NVIDIA GPU system is the more direct route.',
    toc: [
      { label: 'Quick Answer', anchor: '#best-pick' },
      { label: 'Why an eGPU Is Not the Ollama Upgrade on Apple Silicon', anchor: '#comparison' },
      { label: 'Buy Memory Based on the Models You Want', anchor: '#memory-guide' },
      { label: 'Need Much More Performance? Buy NVIDIA', anchor: '#nvidia-path' },
      { label: 'eGPUs on Intel Macs', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    intro:
      'eGPU enclosures plug an external GPU into a laptop via Thunderbolt, USB4, or OCuLink. On Apple Silicon MacBooks, Ollama has no path to use one — Ollama only accelerates through Metal, the Mac\'s built-in GPU. That is an architecture and software question, not a price or availability one, so this page is a buying decision, not a shopping list.',
    quickAnswerTop: {
      en: {
        question: 'What is the best eGPU for Ollama on a MacBook?',
        answer: 'None. Ollama cannot use an eGPU on any Mac. On Apple Silicon, buy more unified memory instead. On an Intel Mac, macOS supports certain AMD eGPUs, but Ollama still runs on the CPU. If you need much more local-AI performance, buy a separate NVIDIA GPU system.',
        bullets: [
          'Ollama on Apple Silicon uses Metal on the GPU built into the chip. It has no eGPU path, with or without the TinyGPU driver.',
          'Apple approved TinyGPU in April 2026, letting NVIDIA/AMD eGPUs do AI compute on Apple Silicon — but only through the tinygrad framework, not through Ollama.',
          'On Intel Macs, Ollama is CPU only. llama.cpp built with Vulkan (MoltenVK) is a manual, community-tested way to use an AMD eGPU.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Apple Silicon + Ollama: use the built-in Metal GPU — an eGPU is usually not the upgrade to make",
          'More unified memory is the real upgrade path for larger local models on Apple Silicon',
          "Apple approved a third-party driver (TinyGPU) in April 2026 for AI-compute eGPUs on Apple Silicon, but it works through tinygrad, not Ollama",
          'Need much more local-AI performance than any Mac offers? A separate NVIDIA GPU system is the better investment',
          'Intel Mac owner? macOS supports certain AMD eGPUs, but Ollama runs on the CPU there; using the eGPU takes another tool such as llama.cpp',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Quick Answer',
        content: [
          '<strong>Don\'t buy an eGPU for Ollama on any Mac: on Apple Silicon, buy more unified memory, and on Intel Macs Ollama runs on the CPU only.</strong> If your priority shifts from "a MacBook that also runs local AI" to "maximum local-AI performance," a separate NVIDIA GPU system is the better buy. If you already own an Intel Mac with an AMD eGPU, you can try llama.cpp with Vulkan, which is a manual setup.',
        ],
        items: [
          '🍎 Best solution for Apple Silicon: buy more unified memory, not an eGPU',
          '💰 Best budget move: keep your MacBook and use its built-in Metal GPU as-is',
          '🚀 Need much more GPU power? Buy a separate NVIDIA GPU system',
          '⚠️ Have an Intel Mac? An eGPU works with macOS, but not with Ollama',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32GB+',
            productCategory: 'laptop',
            label: 'Check high-memory MacBook prices',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'Check Mac Studio prices',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Why an eGPU Is Not the Ollama Upgrade on Apple Silicon',
        content: [
          '<strong>On Apple Silicon, the GPU shares the same physical RAM as the CPU (unified memory), and Ollama only dispatches inference to that built-in GPU via Metal.</strong> There is no separate VRAM pool to expand with an external card, and Ollama has no NVIDIA/AMD acceleration path on macOS the way it does on Windows and Linux.',
          "This changed slightly in April 2026: Apple approved TinyGPU, a third-party DriverKit extension from Tiny Corp (the team behind tinygrad) that lets an NVIDIA (Ampere or newer) or AMD (RDNA3 or newer) eGPU do AI compute on Apple Silicon over Thunderbolt or USB4, without disabling System Integrity Protection. It's compute-only — no gaming acceleration, no display output, no Metal API support — and it only works through the tinygrad framework (`DEV=NV` or `DEV=AMD`). Ollama does not use tinygrad, so this does not give Ollama an eGPU path; it matters mainly for developers already building on tinygrad.",
          'For anyone running Ollama specifically, an eGPU enclosure, a GPU and a power supply are money and effort spent on hardware Ollama will not use on macOS. More unified memory is simpler and needs no extra configuration.',
        ],
        columns: ['Constraint', 'Apple Silicon MacBook', 'Linux laptop with TB4/OCuLink'],
        rows: [
          {
            'Constraint': 'Ollama eGPU acceleration',
            'Apple Silicon MacBook': 'No path — Metal only',
            'Linux laptop with TB4/OCuLink': 'Works with CUDA or ROCm',
          },
          {
            'Constraint': 'Any AI-compute eGPU path at all',
            'Apple Silicon MacBook': 'TinyGPU (tinygrad only, since Apr 2026)',
            'Linux laptop with TB4/OCuLink': 'Native NVIDIA/AMD drivers',
          },
          {
            'Constraint': 'Memory architecture',
            'Apple Silicon MacBook': 'Unified memory only',
            'Linux laptop with TB4/OCuLink': 'Discrete VRAM on eGPU',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: 'Buy Memory Based on the Models You Want to Run',
        content: [
          'For local LLMs on Apple Silicon, unified memory capacity determines which models you can load at all — GPU speed only determines how fast a loadable model runs.',
          'Apple\'s August 2026 desktop update set these US starting prices: Mac mini at $899 (M6, up to 32 GB) or $1,699 (M5 Pro, up to 64 GB), and Mac Studio at $2,499 (M5 Max, up to 128 GB) or $5,499 (M5 Ultra, up to 512 GB). Among laptops, Apple lists the MacBook Pro with M5 Max at up to 128 GB. Memory cannot be added after purchase.',
        ],
        columns: ['Unified memory', 'Verdict'],
        rows: [
          { 'Unified memory': '16 GB', 'Verdict': '🟡 Small models only' },
          { 'Unified memory': '24 GB', 'Verdict': '🟢 Meaningfully better headroom' },
          { 'Unified memory': '32 GB', 'Verdict': '🟢 Strong portable setup' },
          { 'Unified memory': '48 GB+', 'Verdict': '🚀 Substantially more model headroom' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: 'Need Much More Performance? Buy a Separate NVIDIA System',
        content: [
          'If your priority shifts from "a MacBook that also handles local AI" to "maximum local-AI performance," buy a separate NVIDIA machine rather than trying to bolt GPU power onto a Mac. Ollama supports NVIDIA GPUs across the RTX 30-, 40-, and 50-series (and newer) through CUDA, which gives you dedicated VRAM, a much wider hardware selection, and straightforward upgradeability that no Mac offers.',
          "This is a clean split, not a compromise: keep the MacBook for portability and everyday use, and use the NVIDIA system for the local-AI workloads that actually need the extra power.",
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX+4070+desktop+GPU',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'Check NVIDIA RTX GPU prices',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Intel Macs Support AMD eGPUs, but Ollama Does Not Use Them',
        content: [
          'Apple requires an Intel processor for an eGPU. Its support page lists Intel Macs with Thunderbolt 3, macOS High Sierra 10.13.4 or later, and specific AMD Radeon cards such as the RX 580, RX 5700 XT and RX 6800 XT. NVIDIA cards are not on that list. macOS Tahoe 26 is the last major macOS release for Intel Macs.',
          'Ollama\'s macOS documentation lists Intel (x86) Macs as CPU only, so an eGPU does not speed it up. llama.cpp documents a Vulkan build for macOS through MoltenVK, and community users report running models on AMD GPUs in Intel Macs this way, including over an eGPU. It requires compiling it yourself, and results vary by card and build settings.',
          "If you're buying a Mac today specifically for local AI, buy Apple Silicon and prioritize unified memory instead — don't buy an Intel Mac for this use case.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About eGPUs and MacBooks',
        faqs: [
          {
            q: 'Why does my Apple Silicon MacBook not support an eGPU for Ollama?',
            a: 'Ollama on Apple Silicon sends GPU work to the chip\'s built-in GPU through Metal, and Apple\'s eGPU support requires an Intel Mac. Tiny Corp\'s TinyGPU driver, approved by Apple in April 2026, lets eGPUs do AI compute on Apple Silicon, but its documentation describes use with tinygrad, not Ollama.',
          },
          {
            q: 'What is the best graphics card for a MacBook Pro?',
            a: 'For an Apple Silicon MacBook Pro, there is no upgradeable or external graphics card in the traditional sense — the GPU is built into the chip, and it is what Ollama, LM Studio, and llama.cpp already accelerate on via Metal. The effective "upgrade" is buying a MacBook Pro configuration with more unified memory, not a separate graphics card.',
          },
          {
            q: 'Can I add an external GPU to an iMac?',
            a: 'It depends on the iMac. Intel iMacs with Thunderbolt 3 support listed AMD eGPUs in macOS, but Ollama still runs on the CPU there. Apple Silicon iMacs do not support eGPUs in macOS for graphics; TinyGPU adds compute-only use through tinygrad, which Ollama does not use.',
          },
          {
            q: 'Can I use an eGPU with Ollama on an Intel MacBook?',
            a: 'The eGPU can work with macOS, but Ollama will not use it: Ollama\'s documentation lists Intel Macs as CPU only. The alternative is to compile llama.cpp with the Vulkan backend through MoltenVK and run models on a supported AMD card. This is a manual setup that community users report working, with results that vary by card.',
          },
          {
            q: 'What is the fastest way to speed up Ollama on a MacBook?',
            a: 'For speed, run a smaller model or a smaller quantization that fits comfortably in memory. To run larger models, you need a Mac with more unified memory, which you choose at purchase; Apple lists the MacBook Pro with M5 Max at up to 128 GB. There is no external accelerator option for Ollama on a Mac.',
          },
          {
            q: 'Do eGPUs work for Ollama on Linux laptops?',
            a: 'Yes. A Linux laptop with Thunderbolt 4 or OCuLink can attach a desktop NVIDIA or AMD GPU and run Ollama via CUDA or ROCm. Performance is limited by Thunderbolt 4 bandwidth (40 Gbps), but it works — this is the non-Apple equivalent of the eGPU setup people often ask about for Macs.',
          },
          {
            q: 'What is the best eGPU for a base model MacBook Pro 16?',
            a: 'Check the chip first under Apple menu > About This Mac. On an Apple Silicon 16-inch MacBook Pro, no eGPU works with Ollama. On the 2019 Intel 16-inch model, macOS supports AMD cards from Apple\'s list, such as the Radeon RX 6800 XT, but Ollama still runs on the CPU, so an eGPU is not worth buying for Ollama alone.',
          },
          {
            q: 'Can a Mac mini or Mac Studio use an eGPU for local LLMs?',
            a: 'Not with Ollama. Apple Silicon Mac mini and Mac Studio models run Ollama on their built-in GPU. TinyGPU can attach an eGPU for tinygrad compute only. For larger models, choose more memory at purchase: Apple lists up to 64 GB for the Mac mini with M5 Pro and up to 512 GB for the Mac Studio with M5 Ultra.',
          },
          {
            q: 'What is TinyGPU and what does it need?',
            a: 'TinyGPU is a driver app from Tiny Corp that lets tinygrad use an AMD (RDNA3 or newer) or NVIDIA (Ampere or newer) eGPU on macOS. Its documentation asks for macOS 13.0 or later and a USB4 or Thunderbolt port. You approve a driver extension in System Settings and install a compiler; the NVIDIA compiler setup needs Docker Desktop.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Apple Support: Use an external graphics processor with your Mac](https://support.apple.com/en-us/102363)',
          '[Ollama documentation: macOS requirements](https://docs.ollama.com/macos)',
          '[Ollama documentation: GPU support](https://docs.ollama.com/gpu)',
          '[tinygrad documentation: TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[llama.cpp build documentation (Vulkan on macOS)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[Community report: llama.cpp on an Intel MacBook Pro with an eGPU](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple: MacBook Pro technical specifications](https://www.apple.com/macbook-pro/specs/)',
          '[Apple: Mac mini technical specifications](https://www.apple.com/mac-mini/specs/)',
          '[Apple: Mac Studio technical specifications](https://www.apple.com/mac-studio/specs/)',
          '[heise: report on Tiny Corp announcing Apple approval of its eGPU driver](https://heise.de/-11246984)',
          '[MacRumors: macOS Tahoe is the last update for Intel Macs](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom: new Mac mini and Mac Studio](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Is the Mac Mini M4 Good for Local LLMs?](/prompt-bites/mac-mini-m4-local-llm) — the desktop counterpart with the same architecture',
          '[Best GPU Buying Guide for Local LLMs 2026](/power-local-llm/best-gpu-buying-guide-local-llm-2026) — for the separate-NVIDIA-system path',
          '[Best Budget AI Laptop Under $1,000](/prompt-bites/best-budget-ai-laptop-under-1000) — non-Apple alternatives at the entry tier',
          '[Best Mini PC for Local LLM](/prompt-bites/best-mini-pc-for-local-llm) — desktop mini PCs vs MacBook unified memory',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-de.webp',
    title: 'eGPU am Mac für Ollama: Apple Silicon vs. Intel (2026)',
    seoTitle: 'eGPU am Mac für Ollama: Apple Silicon vs. Intel (2026)',
    metaDescription: 'Ollama nutzt am Mac keine eGPU: Apple Silicon rechnet auf der eingebauten GPU, Intel-Macs nur auf der CPU. Was TinyGPU ändert und was Sie kaufen sollten.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'MacBook-Besitzer, die ein eGPU zur Beschleunigung von Ollama erwägen',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '3 Min. Lesezeit',
    leadAnswerBlock:
      'Ollama kann an einem Mac keine eGPU nutzen. Auf Apple Silicon läuft es über Metal auf der eingebauten GPU, daher ist mehr Unified Memory das Upgrade, mit dem Sie größere Modelle laden können. Auf Intel-Macs unterstützt macOS bestimmte AMD-eGPUs, die Ollama-Dokumentation führt Intel-Macs aber als reine CPU-Systeme. Der Treiber TinyGPU von Tiny Corp, im April 2026 von Apple zugelassen, lässt NVIDIA- und AMD-eGPUs auf Apple Silicon KI-Berechnungen über tinygrad ausführen, nicht über Ollama. Brauchen Sie mehr lokale KI-Leistung, als Ihr Mac bietet, ist ein separates NVIDIA-GPU-System der direktere Weg.',
    toc: [
      { label: 'Kurzantwort', anchor: '#best-pick' },
      { label: 'Warum eine eGPU nicht das Ollama-Upgrade auf Apple Silicon ist', anchor: '#comparison' },
      { label: 'Speicher nach den gewünschten Modellen kaufen', anchor: '#memory-guide' },
      { label: 'Brauchen Sie viel mehr Leistung? NVIDIA kaufen', anchor: '#nvidia-path' },
      { label: 'eGPUs an Intel-Macs', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    intro:
      'eGPU-Gehäuse verbinden eine externe GPU über Thunderbolt, USB4 oder OCuLink mit einem Laptop. Auf Apple-Silicon-MacBooks hat Ollama keinen Weg, eine solche zu nutzen — Ollama beschleunigt nur über Metal, die eingebaute GPU des Mac. Das ist eine Architektur- und Softwarefrage, keine Preis- oder Verfügbarkeitsfrage — diese Seite ist daher eine Kaufentscheidung, keine Einkaufsliste.',
    quickAnswerTop: {
      de: {
        question: 'Was ist die beste eGPU für Ollama auf einem MacBook?',
        answer: 'Keine. Ollama kann an keinem Mac eine eGPU nutzen. Kaufen Sie bei Apple Silicon stattdessen mehr Unified Memory. Auf einem Intel-Mac unterstützt macOS bestimmte AMD-eGPUs, Ollama rechnet aber weiterhin auf der CPU. Brauchen Sie deutlich mehr lokale KI-Leistung, kaufen Sie ein separates NVIDIA-GPU-System.',
        bullets: [
          'Ollama nutzt auf Apple Silicon Metal auf der im Chip eingebauten GPU. Einen eGPU-Weg gibt es nicht, weder mit noch ohne den TinyGPU-Treiber.',
          'Apple hat TinyGPU im April 2026 zugelassen, wodurch NVIDIA/AMD-eGPUs KI-Rechenlast auf Apple Silicon übernehmen können — aber nur über das tinygrad-Framework, nicht über Ollama.',
          'Auf Intel-Macs nutzt Ollama nur die CPU. llama.cpp mit Vulkan (MoltenVK) ist ein manueller, von der Community erprobter Weg, eine AMD-eGPU zu nutzen.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon + Ollama: die eingebaute Metal-GPU nutzen — eine eGPU ist meist nicht das richtige Upgrade',
          'Mehr Unified Memory ist der eigentliche Upgrade-Pfad für größere lokale Modelle auf Apple Silicon',
          'Apple hat im April 2026 einen Drittanbieter-Treiber (TinyGPU) für KI-Rechenlast-eGPUs auf Apple Silicon zugelassen, der aber über tinygrad läuft, nicht über Ollama',
          'Brauchen Sie deutlich mehr lokale KI-Leistung, als ein Mac bietet? Ein separates NVIDIA-GPU-System ist die bessere Investition',
          'Sie haben einen Intel-Mac? macOS unterstützt bestimmte AMD-eGPUs, Ollama rechnet dort aber auf der CPU; für die eGPU braucht es ein anderes Werkzeug wie llama.cpp',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Kurzantwort',
        content: [
          '<strong>Kaufen Sie für Ollama an keinem Mac eine eGPU: Bei Apple Silicon lohnt sich mehr Unified Memory, auf Intel-Macs nutzt Ollama nur die CPU.</strong> Verschiebt sich Ihre Priorität von „ein MacBook, das auch lokale KI ausführt“ zu „maximale lokale KI-Leistung“, ist ein separates NVIDIA-GPU-System der bessere Kauf. Besitzen Sie bereits einen Intel-Mac mit AMD-eGPU, können Sie llama.cpp mit Vulkan ausprobieren; die Einrichtung erfolgt manuell.',
        ],
        items: [
          '🍎 Beste Lösung für Apple Silicon: mehr Unified Memory kaufen, keine eGPU',
          '💰 Bester Budget-Schritt: MacBook behalten und die eingebaute Metal-GPU wie sie ist nutzen',
          '🚀 Brauchen Sie viel mehr GPU-Leistung? Ein separates NVIDIA-GPU-System kaufen',
          '⚠️ Sie haben einen Intel-Mac? Die eGPU funktioniert mit macOS, aber nicht mit Ollama',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-Serie 32GB+',
            productCategory: 'laptop',
            label: 'Preise für speicherstarke MacBooks prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-Serie',
            productCategory: 'desktop',
            label: 'Mac-Studio-Preise prüfen',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Warum eine eGPU nicht das Ollama-Upgrade auf Apple Silicon ist',
        content: [
          'Auf Apple Silicon teilt sich die GPU denselben physischen RAM mit der CPU (Unified Memory), und Ollama leitet Inferenz nur an diese eingebaute GPU via Metal weiter. Es gibt keinen separaten VRAM-Pool, der sich mit einer externen Karte erweitern ließe, und Ollama hat auf macOS keinen NVIDIA/AMD-Beschleunigungspfad wie unter Windows und Linux.',
          'Das hat sich im April 2026 leicht geändert: Apple hat TinyGPU zugelassen, eine Drittanbieter-DriverKit-Erweiterung von Tiny Corp (dem Team hinter tinygrad), die einer NVIDIA- (Ampere oder neuer) oder AMD-eGPU (RDNA3 oder neuer) erlaubt, KI-Rechenlast auf Apple Silicon über Thunderbolt oder USB4 auszuführen, ohne System Integrity Protection zu deaktivieren. Sie ist reine Rechenleistung — keine Spielebeschleunigung, keine Display-Ausgabe, keine Metal-API-Unterstützung — und funktioniert nur über das tinygrad-Framework (`DEV=NV` oder `DEV=AMD`). Ollama nutzt tinygrad nicht, daher gibt dies Ollama keinen eGPU-Weg; relevant ist es vor allem für Entwickler, die bereits auf tinygrad aufbauen.',
          'Wer gezielt Ollama nutzt, steckt bei eGPU-Gehäuse, GPU und Netzteil Geld und Aufwand in Hardware, die Ollama unter macOS nicht verwendet. Mehr Unified Memory ist einfacher und braucht keine zusätzliche Konfiguration.',
        ],
        columns: ['Einschränkung', 'Apple-Silicon-MacBook', 'Linux-Laptop mit TB4/OCuLink'],
        rows: [
          {
            'Einschränkung': 'Ollama-eGPU-Beschleunigung',
            'Apple-Silicon-MacBook': 'Kein Weg — nur Metal',
            'Linux-Laptop mit TB4/OCuLink': 'Funktioniert mit CUDA oder ROCm',
          },
          {
            'Einschränkung': 'Irgendein KI-Rechenlast-eGPU-Weg',
            'Apple-Silicon-MacBook': 'TinyGPU (nur tinygrad, seit Apr. 2026)',
            'Linux-Laptop mit TB4/OCuLink': 'Native NVIDIA/AMD-Treiber',
          },
          {
            'Einschränkung': 'Speicherarchitektur',
            'Apple-Silicon-MacBook': 'Nur Unified Memory',
            'Linux-Laptop mit TB4/OCuLink': 'Diskreter VRAM auf eGPU',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: 'Speicher nach den gewünschten Modellen kaufen',
        content: [
          'Für lokale LLMs auf Apple Silicon entscheidet die Unified-Memory-Kapazität, welche Modelle überhaupt laden — die GPU-Geschwindigkeit bestimmt nur, wie schnell ein ladbares Modell läuft.',
          'Mit Apples Desktop-Update vom August 2026 gelten diese US-Einstiegspreise: Mac mini für 899 $ (M6, bis 32 GB) oder 1.699 $ (M5 Pro, bis 64 GB), Mac Studio für 2.499 $ (M5 Max, bis 128 GB) oder 5.499 $ (M5 Ultra, bis 512 GB). Bei den Laptops nennt Apple für das MacBook Pro mit M5 Max bis zu 128 GB. Der Speicher lässt sich nach dem Kauf nicht erweitern.',
        ],
        columns: ['Unified Memory', 'Urteil'],
        rows: [
          { 'Unified Memory': '16 GB', 'Urteil': '🟡 Nur kleine Modelle' },
          { 'Unified Memory': '24 GB', 'Urteil': '🟢 Spürbar mehr Reserve' },
          { 'Unified Memory': '32 GB', 'Urteil': '🟢 Starkes portables Setup' },
          { 'Unified Memory': '48 GB+', 'Urteil': '🚀 Deutlich mehr Modell-Reserve' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: 'Brauchen Sie viel mehr Leistung? Ein separates NVIDIA-System kaufen',
        content: [
          'Verschiebt sich Ihre Priorität von „ein MacBook, das auch lokale KI ausführt" zu „maximale lokale KI-Leistung", kaufen Sie ein separates NVIDIA-System, statt zu versuchen, GPU-Leistung an einen Mac anzuflanschen. Ollama unterstützt NVIDIA-GPUs über die RTX-30-, 40- und 50-Serie (und neuer) via CUDA, was Ihnen dedizierten VRAM, eine deutlich größere Hardware-Auswahl und unkomplizierte Aufrüstbarkeit bietet, die kein Mac bietet.',
          'Das ist eine saubere Trennung, kein Kompromiss: Behalten Sie das MacBook für Mobilität und Alltag, und nutzen Sie das NVIDIA-System für die lokalen KI-Workloads, die tatsächlich die zusätzliche Leistung brauchen.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=RTX+4070+Desktop+GPU',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'NVIDIA-RTX-GPU-Preise prüfen',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Intel-Macs unterstützen AMD-eGPUs, Ollama nutzt sie aber nicht',
        content: [
          'Apple setzt für eine eGPU einen Intel-Prozessor voraus. Die Support-Seite nennt Intel-Macs mit Thunderbolt 3, macOS High Sierra 10.13.4 oder neuer und bestimmte AMD-Radeon-Karten wie RX 580, RX 5700 XT und RX 6800 XT. NVIDIA-Karten stehen nicht auf der Liste. macOS Tahoe 26 ist die letzte große macOS-Version für Intel-Macs.',
          'Die macOS-Dokumentation von Ollama führt Intel-Macs (x86) als reine CPU-Systeme, eine eGPU beschleunigt Ollama also nicht. llama.cpp dokumentiert einen Vulkan-Build für macOS über MoltenVK, und Nutzer aus der Community berichten, so Modelle auf AMD-GPUs in Intel-Macs auszuführen, auch über eine eGPU. Sie müssen das Programm selbst kompilieren, und die Ergebnisse hängen von Karte und Build-Einstellungen ab.',
          'Kaufen Sie heute gezielt einen Mac für lokale KI, kaufen Sie stattdessen Apple Silicon und priorisieren Sie Unified Memory — kaufen Sie für diesen Anwendungsfall keinen Intel-Mac.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu eGPUs und MacBooks',
        faqs: [
          {
            q: 'Warum unterstützt mein Apple-Silicon-MacBook keine eGPU für Ollama?',
            a: 'Ollama schickt GPU-Berechnungen auf Apple Silicon über Metal an die im Chip eingebaute GPU, und Apples eGPU-Unterstützung setzt einen Intel-Mac voraus. Der Treiber TinyGPU von Tiny Corp, im April 2026 von Apple zugelassen, ermöglicht KI-Berechnungen auf eGPUs an Apple Silicon, die Dokumentation beschreibt aber die Nutzung mit tinygrad, nicht mit Ollama.',
          },
          {
            q: 'Was ist die beste Grafikkarte für ein MacBook Pro?',
            a: 'Für ein Apple-Silicon-MacBook Pro gibt es im herkömmlichen Sinn keine aufrüstbare oder externe Grafikkarte — die GPU ist in den Chip eingebaut, und genau diese beschleunigen Ollama, LM Studio und llama.cpp bereits via Metal. Das eigentliche „Upgrade" ist eine MacBook-Pro-Konfiguration mit mehr Unified Memory zu kaufen, keine separate Grafikkarte.',
          },
          {
            q: 'Kann ich eine externe GPU an einen iMac anschließen?',
            a: 'Das hängt vom iMac ab. Intel-iMacs mit Thunderbolt 3 unterstützen unter macOS die gelisteten AMD-eGPUs, Ollama rechnet dort aber weiterhin auf der CPU. iMacs mit Apple Silicon unterstützen unter macOS keine eGPUs für die Grafik; TinyGPU ergänzt reine Rechennutzung über tinygrad, die Ollama nicht verwendet.',
          },
          {
            q: 'Kann ich eine eGPU mit Ollama auf einem Intel-MacBook nutzen?',
            a: 'Die eGPU kann mit macOS funktionieren, Ollama nutzt sie aber nicht: Die Ollama-Dokumentation führt Intel-Macs als reine CPU-Systeme. Die Alternative ist, llama.cpp mit dem Vulkan-Backend über MoltenVK zu kompilieren und Modelle auf einer unterstützten AMD-Karte auszuführen. Diese manuelle Einrichtung funktioniert laut Nutzern aus der Community, mit je nach Karte unterschiedlichen Ergebnissen.',
          },
          {
            q: 'Was beschleunigt Ollama auf einem MacBook am schnellsten?',
            a: 'Für mehr Tempo nehmen Sie ein kleineres Modell oder eine kleinere Quantisierung, die bequem in den Speicher passt. Für größere Modelle brauchen Sie einen Mac mit mehr Unified Memory, den Sie beim Kauf wählen; Apple nennt für das MacBook Pro mit M5 Max bis zu 128 GB. Einen externen Beschleuniger für Ollama am Mac gibt es nicht.',
          },
          {
            q: 'Funktionieren eGPUs für Ollama auf Linux-Laptops?',
            a: 'Ja. Ein Linux-Laptop mit Thunderbolt 4 oder OCuLink kann eine Desktop-NVIDIA- oder AMD-GPU anschließen und Ollama via CUDA oder ROCm ausführen. Die Leistung wird durch die Thunderbolt-4-Bandbreite (40 Gbit/s) begrenzt, aber es funktioniert — das ist das Nicht-Apple-Äquivalent des eGPU-Setups, nach dem oft für Macs gefragt wird.',
          },
          {
            q: 'Was ist die beste eGPU für ein Basismodell des MacBook Pro 16?',
            a: 'Prüfen Sie zuerst den Chip im Apple-Menü unter „Über diesen Mac“. An einem 16-Zoll-MacBook-Pro mit Apple Silicon funktioniert keine eGPU mit Ollama. Beim Intel-Modell von 2019 unterstützt macOS AMD-Karten aus Apples Liste, etwa die Radeon RX 6800 XT, Ollama rechnet aber weiterhin auf der CPU. Allein für Ollama lohnt sich der Kauf daher nicht.',
          },
          {
            q: 'Kann ein Mac mini oder Mac Studio eine eGPU für lokale LLMs nutzen?',
            a: 'Nicht mit Ollama. Mac mini und Mac Studio mit Apple Silicon führen Ollama auf der eingebauten GPU aus. TinyGPU kann eine eGPU nur für Berechnungen mit tinygrad einbinden. Für größere Modelle wählen Sie beim Kauf mehr Speicher: Apple nennt bis zu 64 GB für den Mac mini mit M5 Pro und bis zu 512 GB für den Mac Studio mit M5 Ultra.',
          },
          {
            q: 'Was ist TinyGPU und was braucht man dafür?',
            a: 'TinyGPU ist eine Treiber-App von Tiny Corp, mit der tinygrad unter macOS eine AMD-eGPU (RDNA3 oder neuer) oder NVIDIA-eGPU (Ampere oder neuer) nutzen kann. Die Dokumentation verlangt macOS 13.0 oder neuer und einen USB4- oder Thunderbolt-Anschluss. Sie bestätigen eine Treibererweiterung in den Systemeinstellungen und installieren einen Compiler; für den NVIDIA-Compiler ist Docker Desktop nötig.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Apple Support: Externen Grafikprozessor mit dem Mac verwenden (Englisch)](https://support.apple.com/en-us/102363)',
          '[Ollama-Dokumentation: macOS-Anforderungen](https://docs.ollama.com/macos)',
          '[Ollama-Dokumentation: GPU-Unterstützung](https://docs.ollama.com/gpu)',
          '[tinygrad-Dokumentation: TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[llama.cpp-Build-Dokumentation (Vulkan unter macOS)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[Community-Bericht: llama.cpp auf einem Intel-MacBook-Pro mit eGPU](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple: Technische Daten MacBook Pro](https://www.apple.com/macbook-pro/specs/)',
          '[Apple: Technische Daten Mac mini](https://www.apple.com/mac-mini/specs/)',
          '[Apple: Technische Daten Mac Studio](https://www.apple.com/mac-studio/specs/)',
          '[heise: Bericht zur von Tiny Corp gemeldeten Apple-Zulassung des eGPU-Treibers (Englisch)](https://heise.de/-11246984)',
          '[MacRumors: macOS Tahoe ist das letzte Update für Intel-Macs (Englisch)](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom: neuer Mac mini und Mac Studio (Englisch)](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Ist der Mac Mini M4 gut für lokale LLMs?](/de/prompt-bites/mac-mini-m4-local-llm) — das Desktop-Pendant mit derselben Architektur',
          '[GPU-Kaufberatung für lokale LLMs 2026](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) — für den Weg zum separaten NVIDIA-System',
          '[Bestes Budget-AI-Laptop unter 1.000 $](/de/prompt-bites/best-budget-ai-laptop-under-1000) — Nicht-Apple-Alternativen im Einstiegsbereich',
          '[Bester Mini-PC für lokales LLM](/de/prompt-bites/best-mini-pc-for-local-llm) — Desktop-Mini-PCs vs MacBook Unified Memory',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-fr.webp',
    title: 'eGPU Mac pour Ollama : Apple Silicon ou Intel (2026)',
    seoTitle: 'eGPU Mac pour Ollama : Apple Silicon ou Intel (2026)',
    metaDescription: 'Ollama n\'utilise aucune eGPU sur Mac : Apple Silicon calcule sur son GPU intégré, les Mac Intel sur le CPU. Ce que change TinyGPU et quoi acheter.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Propriétaires de MacBook envisageant un eGPU pour accélérer Ollama',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '3 min de lecture',
    leadAnswerBlock:
      'Ollama ne peut pas utiliser d\'eGPU sur un Mac. Sur Apple Silicon, il fonctionne sur le GPU intégré via Metal : c\'est donc davantage de mémoire unifiée qui permet de charger de plus grands modèles. Sur les Mac Intel, macOS prend en charge certaines eGPU AMD, mais la documentation d\'Ollama indique que les Mac Intel fonctionnent sur CPU uniquement. Le pilote TinyGPU de Tiny Corp, approuvé par Apple en avril 2026, permet à des eGPU NVIDIA et AMD de faire du calcul IA sur Apple Silicon via tinygrad, pas via Ollama. Si vous avez besoin de plus de performance IA locale que votre Mac, un système NVIDIA séparé est la voie la plus directe.',
    toc: [
      { label: 'Réponse rapide', anchor: '#best-pick' },
      { label: "Pourquoi une eGPU n'est pas la mise à niveau Ollama sur Apple Silicon", anchor: '#comparison' },
      { label: 'Achetez de la mémoire selon les modèles voulus', anchor: '#memory-guide' },
      { label: 'Besoin de bien plus de performance ? Achetez NVIDIA', anchor: '#nvidia-path' },
      { label: 'eGPU sur Mac Intel', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    intro:
      "Les boîtiers eGPU connectent un GPU externe à un ordinateur portable via Thunderbolt, USB4 ou OCuLink. Sur les MacBook Apple Silicon, Ollama n'a aucun moyen d'en utiliser un — Ollama n'accélère que via Metal, le GPU intégré du Mac. C'est une question d'architecture et de logiciel, pas de prix ou de disponibilité ; cette page est donc une décision d'achat, pas une liste de courses.",
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la meilleure eGPU pour Ollama sur un MacBook ?',
        answer: 'Aucune. Ollama ne peut utiliser d\'eGPU sur aucun Mac. Sur Apple Silicon, achetez plutôt plus de mémoire unifiée. Sur un Mac Intel, macOS prend en charge certaines eGPU AMD, mais Ollama reste sur le CPU. Pour beaucoup plus de performance IA locale, achetez un système NVIDIA séparé.',
        bullets: [
          'Sur Apple Silicon, Ollama utilise Metal sur le GPU intégré à la puce. Il n\'existe aucune voie eGPU, avec ou sans le pilote TinyGPU.',
          "Apple a approuvé TinyGPU en avril 2026, permettant à des eGPU NVIDIA/AMD de faire du calcul IA sur Apple Silicon — mais uniquement via le framework tinygrad, pas via Ollama.",
          'Sur les Mac Intel, Ollama n\'utilise que le CPU. llama.cpp compilé avec Vulkan (MoltenVK) est une méthode manuelle, testée par la communauté, pour exploiter une eGPU AMD.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          "Apple Silicon + Ollama : utilisez le GPU Metal intégré — une eGPU n'est généralement pas la mise à niveau à faire",
          'Plus de mémoire unifiée est la vraie voie de mise à niveau pour des modèles locaux plus grands sur Apple Silicon',
          "Apple a approuvé un pilote tiers (TinyGPU) en avril 2026 pour des eGPU de calcul IA sur Apple Silicon, mais il fonctionne via tinygrad, pas Ollama",
          "Besoin de bien plus de performance IA locale qu'un Mac n'en offre ? Un système NVIDIA séparé est le meilleur investissement",
          'Vous avez un Mac Intel ? macOS prend en charge certaines eGPU AMD, mais Ollama y calcule sur le CPU ; il faut un autre outil, comme llama.cpp, pour utiliser l\'eGPU',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Réponse rapide',
        content: [
          '<strong>N\'achetez d\'eGPU pour Ollama sur aucun Mac : sur Apple Silicon, prenez plus de mémoire unifiée ; sur Mac Intel, Ollama ne tourne que sur le CPU.</strong> Si votre priorité passe de « un MacBook qui fait aussi tourner de l\'IA locale » à « performance IA locale maximale », un système NVIDIA séparé est le meilleur achat. Si vous possédez déjà un Mac Intel avec une eGPU AMD, vous pouvez essayer llama.cpp avec Vulkan, une installation manuelle.',
        ],
        items: [
          '🍎 Meilleure solution pour Apple Silicon : achetez plus de mémoire unifiée, pas une eGPU',
          '💰 Meilleur choix économique : gardez votre MacBook et utilisez son GPU Metal intégré tel quel',
          '🚀 Besoin de bien plus de puissance GPU ? Achetez un système NVIDIA séparé',
          '⚠️ Vous avez un Mac Intel ? L’eGPU fonctionne avec macOS, mais pas avec Ollama',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32 Go+',
            productCategory: 'laptop',
            label: 'Voir les prix des MacBook à forte mémoire',
          },
          {
            url: 'https://www.amazon.fr/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'Voir les prix du Mac Studio',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: "Pourquoi une eGPU n'est pas la mise à niveau Ollama sur Apple Silicon",
        content: [
          "Sur Apple Silicon, le GPU partage la même RAM physique que le CPU (mémoire unifiée), et Ollama n'envoie l'inférence qu'à ce GPU intégré via Metal. Il n'y a pas de pool VRAM séparé à étendre avec une carte externe, et Ollama n'a aucune voie d'accélération NVIDIA/AMD sous macOS comme c'est le cas sous Windows et Linux.",
          "Cela a légèrement changé en avril 2026 : Apple a approuvé TinyGPU, une extension DriverKit tierce de Tiny Corp (l'équipe derrière tinygrad) qui permet à une eGPU NVIDIA (Ampere ou plus récent) ou AMD (RDNA3 ou plus récent) de faire du calcul IA sur Apple Silicon via Thunderbolt ou USB4, sans désactiver la System Integrity Protection. C'est du calcul pur — pas d'accélération jeu, pas de sortie vidéo, pas de support de l'API Metal — et cela ne fonctionne que via le framework tinygrad (`DEV=NV` ou `DEV=AMD`). Ollama n'utilise pas tinygrad, donc cela ne donne pas de voie eGPU à Ollama ; c'est surtout pertinent pour les développeurs déjà sur tinygrad.",
          'Pour qui utilise spécifiquement Ollama, un boîtier eGPU, un GPU et une alimentation représentent de l\'argent et des efforts pour du matériel qu\'Ollama n\'utilisera pas sous macOS. Plus de mémoire unifiée est plus simple et ne demande aucune configuration supplémentaire.',
        ],
        columns: ['Contrainte', 'MacBook Apple Silicon', 'Laptop Linux avec TB4/OCuLink'],
        rows: [
          {
            'Contrainte': 'Accélération eGPU pour Ollama',
            'MacBook Apple Silicon': 'Aucune voie — Metal uniquement',
            'Laptop Linux avec TB4/OCuLink': 'Fonctionne avec CUDA ou ROCm',
          },
          {
            'Contrainte': 'Toute voie eGPU de calcul IA',
            'MacBook Apple Silicon': 'TinyGPU (tinygrad uniquement, depuis avr. 2026)',
            'Laptop Linux avec TB4/OCuLink': 'Pilotes NVIDIA/AMD natifs',
          },
          {
            'Contrainte': 'Architecture mémoire',
            'MacBook Apple Silicon': 'Mémoire unifiée uniquement',
            'Laptop Linux avec TB4/OCuLink': 'VRAM discrète sur eGPU',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: 'Achetez de la mémoire selon les modèles voulus',
        content: [
          "Pour les LLM locaux sur Apple Silicon, la capacité de mémoire unifiée détermine quels modèles vous pouvez charger — la vitesse du GPU détermine seulement la rapidité d'un modèle chargeable.",
          'La mise à jour des Mac de bureau d\'août 2026 a fixé ces prix de départ aux États-Unis : Mac mini à 899 $ (M6, jusqu\'à 32 Go) ou 1 699 $ (M5 Pro, jusqu\'à 64 Go), et Mac Studio à 2 499 $ (M5 Max, jusqu\'à 128 Go) ou 5 499 $ (M5 Ultra, jusqu\'à 512 Go). Côté portables, Apple propose le MacBook Pro M5 Max avec jusqu\'à 128 Go. La mémoire ne peut pas être ajoutée après l\'achat.',
        ],
        columns: ['Mémoire unifiée', 'Verdict'],
        rows: [
          { 'Mémoire unifiée': '16 Go', 'Verdict': '🟡 Petits modèles seulement' },
          { 'Mémoire unifiée': '24 Go', 'Verdict': '🟢 Marge nettement meilleure' },
          { 'Mémoire unifiée': '32 Go', 'Verdict': '🟢 Configuration portable solide' },
          { 'Mémoire unifiée': '48 Go+', 'Verdict': '🚀 Marge de modèle bien plus grande' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: 'Besoin de bien plus de performance ? Achetez un système NVIDIA séparé',
        content: [
          "Si votre priorité passe de « un MacBook qui fait aussi tourner de l'IA locale » à « performance IA locale maximale », achetez une machine NVIDIA séparée plutôt que d'essayer de greffer de la puissance GPU sur un Mac. Ollama prend en charge les GPU NVIDIA des séries RTX 30, 40 et 50 (et plus récentes) via CUDA, ce qui vous donne de la VRAM dédiée, un choix de matériel bien plus large et une évolutivité simple qu'aucun Mac n'offre.",
          "C'est une séparation nette, pas un compromis : gardez le MacBook pour la mobilité et l'usage quotidien, et utilisez le système NVIDIA pour les charges d'IA locale qui ont réellement besoin de cette puissance supplémentaire.",
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=RTX+4070+GPU+bureau',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'Voir les prix des GPU NVIDIA RTX',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Les Mac Intel acceptent les eGPU AMD, mais Ollama ne les utilise pas',
        content: [
          'Apple exige un processeur Intel pour utiliser une eGPU. Sa page d\'assistance mentionne les Mac Intel avec Thunderbolt 3, macOS High Sierra 10.13.4 ou ultérieur et des cartes AMD Radeon précises, comme les RX 580, RX 5700 XT et RX 6800 XT. Les cartes NVIDIA ne figurent pas dans cette liste. macOS Tahoe 26 est la dernière version majeure de macOS pour les Mac Intel.',
          'La documentation macOS d\'Ollama indique que les Mac Intel (x86) fonctionnent sur CPU uniquement : une eGPU n\'accélère donc pas Ollama. llama.cpp documente une compilation Vulkan pour macOS via MoltenVK, et des utilisateurs de la communauté rapportent faire tourner ainsi des modèles sur des GPU AMD de Mac Intel, y compris en eGPU. Il faut compiler soi-même, et les résultats varient selon la carte et les réglages.',
          "Si vous achetez un Mac aujourd'hui spécifiquement pour l'IA locale, achetez de l'Apple Silicon et privilégiez la mémoire unifiée à la place — n'achetez pas un Mac Intel pour cet usage.",
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les eGPU et les MacBook',
        faqs: [
          {
            q: "Pourquoi mon MacBook Apple Silicon ne prend-il pas en charge une eGPU pour Ollama ?",
            a: 'Sur Apple Silicon, Ollama envoie les calculs GPU au GPU intégré à la puce via Metal, et la prise en charge des eGPU par Apple exige un Mac Intel. Le pilote TinyGPU de Tiny Corp, approuvé par Apple en avril 2026, permet à des eGPU de faire du calcul IA sur Apple Silicon, mais sa documentation décrit un usage avec tinygrad, pas avec Ollama.',
          },
          {
            q: 'Quelle est la meilleure carte graphique pour un MacBook Pro ?',
            a: "Pour un MacBook Pro Apple Silicon, il n'existe pas de carte graphique évolutive ou externe au sens traditionnel — le GPU est intégré à la puce, et c'est celui-là même qu'Ollama, LM Studio et llama.cpp accélèrent déjà via Metal. La véritable « mise à niveau » consiste à acheter une configuration de MacBook Pro avec plus de mémoire unifiée, pas une carte graphique séparée.",
          },
          {
            q: 'Puis-je ajouter un GPU externe à un iMac ?',
            a: 'Cela dépend de l\'iMac. Les iMac Intel avec Thunderbolt 3 acceptent sous macOS les eGPU AMD répertoriées, mais Ollama y reste sur le CPU. Les iMac Apple Silicon ne prennent pas en charge les eGPU sous macOS pour l\'affichage ; TinyGPU ajoute un usage limité au calcul via tinygrad, qu\'Ollama n\'utilise pas.',
          },
          {
            q: 'Puis-je utiliser une eGPU avec Ollama sur un MacBook Intel ?',
            a: 'L\'eGPU peut fonctionner avec macOS, mais Ollama ne l\'utilisera pas : sa documentation indique que les Mac Intel fonctionnent sur CPU uniquement. L\'alternative consiste à compiler llama.cpp avec le backend Vulkan via MoltenVK et à exécuter les modèles sur une carte AMD prise en charge. Cette installation manuelle fonctionne d\'après des utilisateurs de la communauté, avec des résultats variables selon la carte.',
          },
          {
            q: "Quel est le moyen le plus rapide d'accélérer Ollama sur un MacBook ?",
            a: 'Pour gagner en vitesse, utilisez un modèle plus petit ou une quantification plus légère qui tient largement en mémoire. Pour des modèles plus grands, il faut un Mac avec plus de mémoire unifiée, choisie à l\'achat ; Apple propose le MacBook Pro M5 Max avec jusqu\'à 128 Go. Il n\'existe pas d\'accélérateur externe pour Ollama sur Mac.',
          },
          {
            q: 'Les eGPU fonctionnent-ils pour Ollama sur des laptops Linux ?',
            a: "Oui. Un laptop Linux avec Thunderbolt 4 ou OCuLink peut connecter un GPU de bureau NVIDIA ou AMD et exécuter Ollama via CUDA ou ROCm. Les performances sont limitées par la bande passante Thunderbolt 4 (40 Gbit/s), mais cela fonctionne — c'est l'équivalent non-Apple de la configuration eGPU souvent demandée pour les Mac.",
          },
          {
            q: 'Quelle est la meilleure eGPU pour un MacBook Pro 16 pouces de base ?',
            a: 'Vérifiez d\'abord la puce dans le menu Apple > À propos de ce Mac. Sur un MacBook Pro 16 pouces Apple Silicon, aucune eGPU ne fonctionne avec Ollama. Sur le modèle Intel de 2019, macOS prend en charge les cartes AMD de la liste d\'Apple, comme la Radeon RX 6800 XT, mais Ollama reste sur le CPU : acheter une eGPU uniquement pour Ollama n\'a pas d\'intérêt.',
          },
          {
            q: 'Un Mac mini ou un Mac Studio peut-il utiliser une eGPU pour des LLM locaux ?',
            a: 'Pas avec Ollama. Les Mac mini et Mac Studio Apple Silicon exécutent Ollama sur leur GPU intégré. TinyGPU permet de brancher une eGPU pour le calcul avec tinygrad uniquement. Pour des modèles plus grands, prenez plus de mémoire à l\'achat : Apple propose jusqu\'à 64 Go sur le Mac mini M5 Pro et jusqu\'à 512 Go sur le Mac Studio M5 Ultra.',
          },
          {
            q: 'Qu\'est-ce que TinyGPU et que faut-il pour l\'utiliser ?',
            a: 'TinyGPU est une application pilote de Tiny Corp qui permet à tinygrad d\'utiliser sous macOS une eGPU AMD (RDNA3 ou plus récent) ou NVIDIA (Ampere ou plus récent). Sa documentation demande macOS 13.0 ou ultérieur et un port USB4 ou Thunderbolt. Vous autorisez une extension de pilote dans les Réglages Système et installez un compilateur ; celui de NVIDIA nécessite Docker Desktop.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Assistance Apple : utiliser un processeur graphique externe avec le Mac (en anglais)](https://support.apple.com/en-us/102363)',
          '[Documentation Ollama : configuration requise sur macOS](https://docs.ollama.com/macos)',
          '[Documentation Ollama : prise en charge des GPU](https://docs.ollama.com/gpu)',
          '[Documentation tinygrad : TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[Documentation de compilation llama.cpp (Vulkan sur macOS)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[Retour communautaire : llama.cpp sur un MacBook Pro Intel avec eGPU](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple : caractéristiques du MacBook Pro](https://www.apple.com/macbook-pro/specs/)',
          '[Apple : caractéristiques du Mac mini](https://www.apple.com/mac-mini/specs/)',
          '[Apple : caractéristiques du Mac Studio](https://www.apple.com/mac-studio/specs/)',
          '[heise : annonce par Tiny Corp de l\'approbation de son pilote eGPU par Apple (en anglais)](https://heise.de/-11246984)',
          '[MacRumors : macOS Tahoe, dernière mise à jour pour les Mac Intel (en anglais)](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom : nouveaux Mac mini et Mac Studio (en anglais)](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Le Mac Mini M4 est-il bon pour les LLM locaux ?](/fr/prompt-bites/mac-mini-m4-local-llm) — l\'équivalent desktop avec la même architecture',
          '[Guide d\'achat GPU pour LLM local 2026](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) — pour la voie du système NVIDIA séparé',
          '[Meilleur laptop AI budget sous 1 000 $](/fr/prompt-bites/best-budget-ai-laptop-under-1000) — alternatives non-Apple à l\'entrée de gamme',
          '[Meilleur mini-PC pour LLM local](/fr/prompt-bites/best-mini-pc-for-local-llm) — mini-PC desktop vs mémoire unifiée du MacBook',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-ja.webp',
    title: 'Mac eGPUとTinyGPU：Ollamaは？（2026年）',
    seoTitle: 'Mac eGPUとTinyGPU：Ollamaは？（2026年）',
    metaDescription: 'MacではOllamaがeGPUを使えません。Apple Siliconは内蔵GPU、Intel MacはCPUのみで動作します。TinyGPUで何が変わるのか、代わりに何を買うべきかを解説します。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Ollama高速化のためeGPU導入を検討するMacBookユーザー',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '3分で読める',
    leadAnswerBlock:
      'MacではOllamaはeGPUを使えません。Apple SiliconではMetal経由で内蔵GPU上で動くため、より大きなモデルを読み込むためのアップグレードはユニファイドメモリの増量です。Intel MacではmacOSが一部のAMD eGPUに対応していますが、Ollamaの公式ドキュメントではIntel MacはCPUのみとされています。2026年4月にAppleが承認したTiny CorpのTinyGPUドライバを使うと、NVIDIAやAMDのeGPUでApple Silicon上のAI計算ができますが、対象はtinygradであり、Ollamaではありません。お使いのMac以上のローカルAI性能が必要な場合は、別のNVIDIA GPUマシンを用意するのが近道です。',
    toc: [
      { label: 'クイックアンサー', anchor: '#best-pick' },
      { label: 'なぜeGPUがApple SiliconでOllamaのアップグレードにならないか', anchor: '#comparison' },
      { label: '欲しいモデルに応じてメモリを買う', anchor: '#memory-guide' },
      { label: 'もっと性能が必要？NVIDIAを買う', anchor: '#nvidia-path' },
      { label: 'Intel MacのeGPU', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    intro:
      'eGPUエンクロージャは外部GPUをThunderbolt、USB4、またはOCuLink経由でラップトップに接続します。Apple Silicon MacBookでは、Ollamaがそれを使う経路がありません — OllamaはMacの内蔵GPUであるMetalのみを高速化に使います。これは価格や供給の問題ではなくアーキテクチャとソフトウェアの問題であり、このページは買い物リストではなく購入判断のためのものです。',
    quickAnswerTop: {
      ja: {
        question: 'MacBookでOllamaに最適なeGPUはどれですか？',
        answer: 'ありません。どのMacでもOllamaはeGPUを使えません。Apple Siliconならユニファイドメモリを増やしてください。Intel MacはmacOSが一部のAMD eGPUに対応していますが、OllamaはCPUで動作します。大幅に高いローカルAI性能が必要なら、別のNVIDIA GPUマシンを購入してください。',
        bullets: [
          'Apple SiliconのOllamaは、チップ内蔵GPUをMetal経由で使います。TinyGPUドライバがあってもなくても、eGPUは使えません。',
          'Appleは2026年4月にTinyGPUを承認し、NVIDIA/AMD eGPUがApple SiliconでAI計算を行えるようになりましたが、tinygradフレームワーク経由のみで、Ollama経由ではありません。',
          'Intel MacではOllamaはCPUのみです。Vulkan（MoltenVK）でビルドしたllama.cppは、AMD eGPUを使うための手動の方法で、コミュニティで動作が報告されています。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon + Ollama：内蔵のMetal GPUを使う — eGPUは買うべきアップグレードでないことが多い',
          'Apple Siliconでより大きなローカルモデルを動かす本当のアップグレード経路はユニファイドメモリの増設',
          'Appleは2026年4月にAI計算用eGPU向けのサードパーティドライバ（TinyGPU）を承認したが、これはtinygrad経由でOllama経由ではない',
          'Macが提供する以上のローカルAI性能が必要？別のNVIDIA GPUシステムの方が良い投資',
          'Intel Macの場合は、macOSが一部のAMD eGPUに対応していますがOllamaはCPUで動きます。eGPUを使うにはllama.cppなど別のツールが必要です',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'クイックアンサー',
        content: [
          '<strong>どのMacでも、OllamaのためにeGPUを買う必要はありません。Apple Siliconならユニファイドメモリを増やしてください。Intel MacではOllamaはCPUのみで動作します。</strong>優先順位が「ローカルAIも動くMacBook」から「ローカルAI性能の最大化」に変わるなら、別のNVIDIA GPUマシンが適しています。すでにIntel MacとAMD eGPUをお持ちなら、手動設定が必要ですがVulkan版のllama.cppを試せます。',
        ],
        items: [
          '🍎 Apple Siliconに最適な解決策：eGPUではなくユニファイドメモリを増やす',
          '💰 最適な予算重視の一手：MacBookをそのまま使い、内蔵のMetal GPUをそのまま使う',
          '🚀 もっとGPU性能が必要？別のNVIDIA GPUシステムを買う',
          '⚠️ Intel Macの場合：eGPUはmacOSでは動きますが、Ollamaでは使えません',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32GB+',
            productCategory: 'laptop',
            label: '大容量メモリのMacBookの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'Mac Studioの価格を確認',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'なぜeGPUがApple SiliconでOllamaのアップグレードにならないか',
        content: [
          'Apple SiliconではGPUがCPUと同じ物理RAM（ユニファイドメモリ）を共有し、Ollamaはその内蔵GPUにのみMetal経由で推論を送ります。外部カードで拡張できる独立したVRAMプールはなく、OllamaはWindowsやLinuxのようなmacOS上のNVIDIA/AMDアクセラレーション経路を持ちません。',
          'これは2026年4月にわずかに変わりました。AppleはTinyGPUを承認しました。これはTiny Corp（tinygradの開発元）によるサードパーティ製DriverKit拡張で、NVIDIA（Ampereまたはそれ以降）またはAMD（RDNA3以降）のeGPUが、System Integrity Protectionを無効化することなくThunderboltまたはUSB4経由でApple SiliconでAI計算を行えるようにするものです。これは計算専用です — ゲームアクセラレーションもディスプレイ出力もMetal APIサポートもなく、tinygradフレームワーク（`DEV=NV`または`DEV=AMD`）経由でのみ動作します。Ollamaはtinygradを使わないため、これはOllamaにeGPU経路を与えるものではありません。主にすでにtinygradで開発している開発者にとって意味があります。',
          'Ollamaを使う目的でeGPUケース、GPU、電源を揃えても、macOSのOllamaはそのハードウェアを使いません。ユニファイドメモリを増やす方が簡単で、追加の設定も不要です。',
        ],
        columns: ['制約', 'Apple Silicon MacBook', 'TB4/OCuLink搭載Linuxラップトップ'],
        rows: [
          {
            '制約': 'Ollama eGPUアクセラレーション',
            'Apple Silicon MacBook': '経路なし — Metalのみ',
            'TB4/OCuLink搭載Linuxラップトップ': 'CUDAまたはROCmで動作',
          },
          {
            '制約': '何らかのAI計算eGPU経路',
            'Apple Silicon MacBook': 'TinyGPU（2026年4月以降、tinygradのみ）',
            'TB4/OCuLink搭載Linuxラップトップ': 'ネイティブNVIDIA/AMDドライバ',
          },
          {
            '制約': 'メモリアーキテクチャ',
            'Apple Silicon MacBook': 'ユニファイドメモリのみ',
            'TB4/OCuLink搭載Linuxラップトップ': 'eGPU上の独立VRAM',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: '欲しいモデルに応じてメモリを買う',
        content: [
          'Apple SiliconでのローカルLLMでは、ユニファイドメモリの容量がそもそもどのモデルを読み込めるかを決めます — GPUの速度は読み込めるモデルがどれだけ速く動くかだけを決めます。',
          '2026年8月のデスクトップMac刷新時の米国での開始価格は、Mac miniが$899（M6、最大32 GB）または$1,699（M5 Pro、最大64 GB）、Mac Studioが$2,499（M5 Max、最大128 GB）または$5,499（M5 Ultra、最大512 GB）です。ノートでは、M5 Max搭載のMacBook Proが最大128 GBです。メモリは購入後に増設できません。',
        ],
        columns: ['ユニファイドメモリ', '評価'],
        rows: [
          { 'ユニファイドメモリ': '16 GB', '評価': '🟡 小型モデルのみ' },
          { 'ユニファイドメモリ': '24 GB', '評価': '🟢 明らかに余裕が増える' },
          { 'ユニファイドメモリ': '32 GB', '評価': '🟢 強力なポータブル構成' },
          { 'ユニファイドメモリ': '48 GB以上', '評価': '🚀 モデルの余裕が大幅に増える' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: 'もっと性能が必要？別のNVIDIAシステムを買う',
        content: [
          '優先順位が「ローカルAIも動くMacBook」から「最大のローカルAI性能」に変わったら、MacにGPU性能を無理に付け足そうとするのではなく、別のNVIDIAマシンを買ってください。OllamaはRTX 30、40、50シリーズ（およびそれ以降）のNVIDIA GPUをCUDA経由でサポートしており、専用のVRAM、はるかに幅広いハードウェア選択肢、そしてどのMacも提供できない素直なアップグレード性が得られます。',
          'これは妥協ではなく、明確な役割分担です。携帯性と日常使いにはMacBookを維持し、実際に追加の性能を必要とするローカルAIワークロードにはNVIDIAシステムを使ってください。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4070+desktop+GPU',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'NVIDIA RTX GPUの価格を確認',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Intel MacはAMD eGPUに対応するが、Ollamaは使わない',
        content: [
          'Appleの条件では、eGPUを使うにはIntelプロセッサ搭載のMacが必要です。サポートページには、Thunderbolt 3搭載のIntel Mac、macOS High Sierra 10.13.4以降、そしてRX 580、RX 5700 XT、RX 6800 XTなどの特定のAMD Radeonカードが記載されています。NVIDIAカードは一覧にありません。macOS Tahoe 26は、Intel Mac向けの最後のメジャーリリースです。',
          'OllamaのmacOSドキュメントではIntel（x86）MacはCPUのみとされているため、eGPUを接続してもOllamaは速くなりません。llama.cppはMoltenVK経由のmacOS向けVulkanビルドを公式に案内しており、この方法でeGPUを含むIntel MacのAMD GPU上でモデルを動かしたというコミュニティの報告があります。自分でコンパイルする必要があり、結果はカードやビルド設定によって異なります。',
          '今日ローカルAIのために特にMacを買うなら、代わりにApple Siliconを買い、ユニファイドメモリを優先してください — この用途のためにIntel Macを買わないでください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'eGPUとMacBookに関する短い回答',
        faqs: [
          {
            q: 'なぜApple Silicon MacBookはOllama向けのeGPUに対応していませんか？',
            a: 'Apple SiliconのOllamaはMetal経由でチップ内蔵GPUに処理を送ります。また、AppleのeGPU対応にはIntel Macが必要です。2026年4月にAppleが承認したTiny CorpのTinyGPUドライバでは、Apple SiliconでeGPUをAI計算に使えますが、ドキュメントが説明しているのはtinygradでの利用であり、Ollamaではありません。',
          },
          {
            q: 'MacBook Proに最適なグラフィックカードは何ですか？',
            a: 'Apple Silicon MacBook Proには、従来の意味でアップグレード可能または外部のグラフィックカードは存在しません — GPUはチップに内蔵されており、それこそがOllama、LM Studio、llama.cppがすでにMetal経由で高速化に使っているものです。実質的な「アップグレード」は、別のグラフィックカードではなく、より多くのユニファイドメモリを搭載したMacBook Pro構成を買うことです。',
          },
          {
            q: 'iMacに外部GPUを追加できますか？',
            a: 'iMacの種類によります。Thunderbolt 3を備えたIntel iMacは、macOSで対応リストのAMD eGPUを使えますが、OllamaはCPUで動作します。Apple SiliconのiMacは、macOSのグラフィックス用途ではeGPUに対応していません。TinyGPUを使うとtinygradによる計算専用の利用ができますが、Ollamaはこれを使いません。',
          },
          {
            q: 'Intel MacBookでOllamaにeGPUを使えますか？',
            a: 'eGPUはmacOSで動作しますが、Ollamaは使いません。Ollamaのドキュメントでは、Intel MacはCPUのみとされています。代わりの方法は、MoltenVK経由のVulkanバックエンドでllama.cppをコンパイルし、対応するAMDカードでモデルを動かすことです。手動の設定が必要で、コミュニティでは動作が報告されていますが、結果はカードによって異なります。',
          },
          {
            q: 'MacBookでOllamaを最速で速くする方法は？',
            a: '速度を上げるには、メモリに余裕を持って収まる小さなモデルや、より小さい量子化を使ってください。大きなモデルを動かすには、ユニファイドメモリの多いMacが必要で、容量は購入時に選びます。M5 Max搭載のMacBook Proは最大128 GBです。MacのOllama向けの外付けアクセラレータはありません。',
          },
          {
            q: 'Linuxラップトップ上のOllamaでeGPUは動作しますか？',
            a: 'はい。Thunderbolt 4またはOCuLinkを備えたLinuxラップトップはデスクトップNVIDIA/AMD GPUを接続し、CUDAまたはROCm経由でOllamaを実行できます。Thunderbolt 4の帯域（40 Gbps）に制限されますが、動作します — これはMac向けによく聞かれるeGPU構成のApple以外での相当品です。',
          },
          {
            q: 'MacBook Pro 16の基本モデルに最適なeGPUは？',
            a: 'まずAppleメニューの「このMacについて」でチップを確認してください。Apple Siliconの16インチMacBook Proでは、どのeGPUもOllamaで使えません。2019年のIntelモデルでは、macOSがRadeon RX 6800 XTなどApple掲載のAMDカードに対応していますが、OllamaはCPUで動くため、Ollama目的だけでeGPUを買う意味はありません。',
          },
          {
            q: 'Mac miniやMac StudioでローカルLLM用にeGPUは使えますか？',
            a: 'Ollamaでは使えません。Apple SiliconのMac miniとMac Studioは、内蔵GPUでOllamaを実行します。TinyGPUで接続したeGPUは、tinygradの計算にのみ使えます。大きなモデルを動かすなら、購入時にメモリを増やしてください。Mac mini（M5 Pro）は最大64 GB、Mac Studio（M5 Ultra）は最大512 GBです。',
          },
          {
            q: 'TinyGPUとは何ですか？何が必要ですか？',
            a: 'TinyGPUはTiny Corpのドライバアプリで、macOS上のtinygradがAMD（RDNA3以降）またはNVIDIA（Ampere以降）のeGPUを使えるようにします。ドキュメント上の要件はmacOS 13.0以降と、USB4またはThunderboltポートです。システム設定でドライバ拡張を許可し、コンパイラをインストールします。NVIDIA用のコンパイラにはDocker Desktopが必要です。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Appleサポート：Macで外付けグラフィックプロセッサを使う（英語）](https://support.apple.com/en-us/102363)',
          '[Ollamaドキュメント：macOSの要件](https://docs.ollama.com/macos)',
          '[Ollamaドキュメント：GPU対応](https://docs.ollama.com/gpu)',
          '[tinygradドキュメント：TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[llama.cppビルドドキュメント（macOSのVulkan）](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[コミュニティ報告：eGPUを接続したIntel MacBook Proでのllama.cpp](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple：MacBook Proの仕様](https://www.apple.com/macbook-pro/specs/)',
          '[Apple：Mac miniの仕様](https://www.apple.com/mac-mini/specs/)',
          '[Apple：Mac Studioの仕様](https://www.apple.com/mac-studio/specs/)',
          '[heise：Tiny CorpによるeGPUドライバのApple承認発表の報道（英語）](https://heise.de/-11246984)',
          '[MacRumors：macOS TahoeはIntel Mac向け最後のアップデート（英語）](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom：新しいMac miniとMac Studio（英語）](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[Mac Mini M4はローカルLLMに向いている？](/ja/prompt-bites/mac-mini-m4-local-llm) — 同じアーキテクチャのデスクトップ版',
          '[2026年ローカルLLM向けGPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 別のNVIDIAシステムを選ぶ場合の経路',
          '[1,000ドル以下のベストAI予算ラップトップ](/ja/prompt-bites/best-budget-ai-laptop-under-1000) — Apple以外のエントリー層代替',
          '[ローカルLLM向けベストミニPC](/ja/prompt-bites/best-mini-pc-for-local-llm) — デスクトップミニPCとMacBookのユニファイドメモリ比較',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-zh.webp',
    title: 'Mac eGPU 跑 Ollama 可行吗？（2026）',
    seoTitle: 'Mac eGPU 跑 Ollama 可行吗？（2026）',
    metaDescription: 'Mac 上的 Ollama 无法使用 eGPU：Apple Silicon 使用内置 GPU，Intel Mac 只用 CPU。本文说明 TinyGPU 带来了什么变化，以及应该改买什么来运行更大的本地模型。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: '考虑使用eGPU加速Ollama的MacBook用户',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '阅读约3分钟',
    leadAnswerBlock:
      '在 Mac 上，Ollama 无法使用 eGPU。在 Apple Silicon 上，它通过 Metal 运行在内置 GPU 上，因此想加载更大的模型，应当升级的是统一内存。在 Intel Mac 上，macOS 支持部分 AMD eGPU，但 Ollama 官方文档写明 Intel Mac 仅使用 CPU。Tiny Corp 的 TinyGPU 驱动于 2026 年 4 月获得 Apple 批准，可让 NVIDIA 和 AMD eGPU 在 Apple Silicon 上通过 tinygrad 做 AI 计算，而不是通过 Ollama。如果你需要的本地 AI 性能超过现有 Mac，单独配一台 NVIDIA GPU 主机是更直接的办法。',
    toc: [
      { label: '快速答案', anchor: '#best-pick' },
      { label: '为什么eGPU不是Apple Silicon上Ollama的升级方案', anchor: '#comparison' },
      { label: '根据想运行的模型购买内存', anchor: '#memory-guide' },
      { label: '需要更强性能？购买NVIDIA', anchor: '#nvidia-path' },
      { label: 'Intel Mac 上的 eGPU', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '延伸阅读', anchor: '#related' },
    ],
    intro:
      'eGPU机箱通过Thunderbolt、USB4或OCuLink将外部GPU连接到笔记本电脑。在Apple Silicon MacBook上，Ollama没有使用它的途径——Ollama只通过Metal（Mac的内置GPU）进行加速。这是架构和软件问题，不是价格或供货问题，所以本页是一个购买决策，而不是购物清单。',
    quickAnswerTop: {
      zh: {
        question: 'MacBook 跑 Ollama 最适合哪款 eGPU？',
        answer: '没有。任何 Mac 上的 Ollama 都无法使用 eGPU。Apple Silicon 用户应当购买更多统一内存。Intel Mac 上 macOS 支持部分 AMD eGPU，但 Ollama 仍然用 CPU 运行。如果需要高得多的本地 AI 性能，请另外购买一台 NVIDIA GPU 主机。',
        bullets: [
          'Apple Silicon 上的 Ollama 通过 Metal 使用芯片内置 GPU。无论是否安装 TinyGPU 驱动，都无法使用 eGPU。',
          '苹果于2026年4月批准了TinyGPU，使NVIDIA/AMD eGPU可以在Apple Silicon上进行AI计算——但仅通过tinygrad框架，而非Ollama。',
          '在 Intel Mac 上，Ollama 只用 CPU。用 Vulkan（MoltenVK）编译的 llama.cpp 是一种手动方法，社区报告可以借此使用 AMD eGPU。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon + Ollama：使用内置的Metal GPU——eGPU通常不是应该购买的升级方案',
          '在Apple Silicon上运行更大本地模型的真正升级路径是增加统一内存',
          '苹果于2026年4月批准了用于AI计算的第三方eGPU驱动（TinyGPU），但它通过tinygrad运行，与Ollama无关',
          '需要的本地AI性能远超Mac所能提供？独立的NVIDIA GPU系统是更好的投资',
          '用的是 Intel Mac？macOS 支持部分 AMD eGPU，但 Ollama 在上面仍用 CPU；要用上 eGPU，需要 llama.cpp 等其他工具',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '快速答案',
        content: [
          '<strong>任何 Mac 都不必为 Ollama 购买 eGPU：Apple Silicon 应加大统一内存，Intel Mac 上的 Ollama 只用 CPU。</strong>如果你的目标从“顺便能跑本地 AI 的 MacBook”变成“本地 AI 性能最大化”，单独的 NVIDIA GPU 主机更值得买。如果你已经有 Intel Mac 和 AMD eGPU，可以尝试 Vulkan 版 llama.cpp，但需要手动配置。',
        ],
        items: [
          '🍎 Apple Silicon的最佳方案：购买更多统一内存，而非eGPU',
          '💰 最佳预算方案：保留你的MacBook，直接使用其内置Metal GPU',
          '🚀 需要更强GPU性能？购买独立的NVIDIA GPU系统',
          '⚠️ 用的是 Intel Mac？eGPU 能在 macOS 下工作，但 Ollama 用不上',
        ],
        affiliateLinks: [
          {
            url: 'https://search.jd.com/Search?keyword=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M系列 32GB+',
            productCategory: 'laptop',
            label: '查看大内存MacBook价格',
          },
          {
            url: 'https://search.jd.com/Search?keyword=Mac+Studio+M',
            productName: 'Mac Studio M系列',
            productCategory: 'desktop',
            label: '查看Mac Studio价格',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '为什么eGPU不是Apple Silicon上Ollama的升级方案',
        content: [
          '在Apple Silicon上，GPU与CPU共享同一物理内存（统一内存），Ollama只通过Metal把推理任务分发给这个内置GPU。没有可以用外接显卡扩展的独立显存池，Ollama在macOS上也没有像在Windows和Linux上那样的NVIDIA/AMD加速路径。',
          '这一点在2026年4月有所变化：苹果批准了TinyGPU，这是Tiny Corp（tinygrad背后的团队）开发的第三方DriverKit扩展，允许NVIDIA（Ampere或更新）或AMD（RDNA3或更新）eGPU通过Thunderbolt或USB4在Apple Silicon上进行AI计算，且无需关闭系统完整性保护（SIP）。它仅限于计算——没有游戏加速、没有显示输出、不支持Metal API——并且只能通过tinygrad框架（`DEV=NV`或`DEV=AMD`）运行。Ollama不使用tinygrad，因此这并不会给Ollama带来eGPU路径；它主要对已经在tinygrad上开发的开发者有意义。',
          '如果你主要用 Ollama，那么花钱花力气配 eGPU 扩展坞、显卡和电源，换来的是 macOS 上的 Ollama 不会使用的硬件。增加统一内存更简单，也无需额外配置。',
        ],
        columns: ['约束', 'Apple Silicon MacBook', 'TB4/OCuLink Linux笔记本'],
        rows: [
          {
            '约束': 'Ollama eGPU加速',
            'Apple Silicon MacBook': '无路径——仅限Metal',
            'TB4/OCuLink Linux笔记本': '可用CUDA或ROCm工作',
          },
          {
            '约束': '任何AI计算eGPU路径',
            'Apple Silicon MacBook': 'TinyGPU（仅tinygrad，2026年4月起）',
            'TB4/OCuLink Linux笔记本': '原生NVIDIA/AMD驱动',
          },
          {
            '约束': '内存架构',
            'Apple Silicon MacBook': '仅统一内存',
            'TB4/OCuLink Linux笔记本': 'eGPU上的独立VRAM',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: '根据想运行的模型购买内存',
        content: [
          '在Apple Silicon上运行本地LLM时，统一内存容量决定了你到底能加载哪些模型——GPU速度只决定能加载的模型运行有多快。',
          '2026 年 8 月桌面 Mac 更新后的美国起售价为：Mac mini $899（M6，最高 32 GB）或 $1,699（M5 Pro，最高 64 GB），Mac Studio $2,499（M5 Max，最高 128 GB）或 $5,499（M5 Ultra，最高 512 GB）。笔记本方面，Apple 列出的 M5 Max 版 MacBook Pro 最高可配 128 GB。内存购买后无法扩充。',
        ],
        columns: ['统一内存', '评价'],
        rows: [
          { '统一内存': '16 GB', '评价': '🟡 仅适合小模型' },
          { '统一内存': '24 GB', '评价': '🟢 余量明显更好' },
          { '统一内存': '32 GB', '评价': '🟢 强大的便携配置' },
          { '统一内存': '48 GB以上', '评价': '🚀 模型余量大幅提升' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: '需要更强性能？购买独立的NVIDIA系统',
        content: [
          '如果你的优先事项从"一台也能处理本地AI的MacBook"转变为"最大化的本地AI性能"，请购买一台独立的NVIDIA主机，而不是试图给Mac硬加GPU性能。Ollama通过CUDA支持RTX 30、40、50系列（及更新）的NVIDIA GPU，这能带来专用显存、更丰富的硬件选择，以及任何Mac都无法提供的直接可升级性。',
          '这是一种清晰的分工，而不是妥协：MacBook继续负责便携性与日常使用，NVIDIA系统则用于真正需要额外性能的本地AI工作负载。',
        ],
        affiliateLinks: [
          {
            url: 'https://search.jd.com/Search?keyword=RTX+4070+桌面显卡',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: '查看NVIDIA RTX显卡价格',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Intel Mac 支持 AMD eGPU，但 Ollama 不会使用',
        content: [
          'Apple 要求使用 eGPU 的 Mac 必须搭载 Intel 处理器。其支持页面列出的条件是：配备 Thunderbolt 3 的 Intel Mac、macOS High Sierra 10.13.4 或更高版本，以及指定的 AMD Radeon 显卡，如 RX 580、RX 5700 XT 和 RX 6800 XT。列表中没有 NVIDIA 显卡。macOS Tahoe 26 是支持 Intel Mac 的最后一个 macOS 大版本。',
          'Ollama 的 macOS 文档写明 Intel（x86）Mac 仅使用 CPU，因此 eGPU 不会让 Ollama 变快。llama.cpp 文档提供了通过 MoltenVK 在 macOS 上编译 Vulkan 版本的方法，社区用户报告以此在 Intel Mac 的 AMD GPU（包括 eGPU）上运行模型。你需要自行编译，效果因显卡和编译设置而异。',
          '如果你今天专门为本地AI购买Mac，请改为购买Apple Silicon机型并优先考虑统一内存——不要为这个用途购买Intel Mac。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于eGPU和MacBook的快速答案',
        faqs: [
          {
            q: '为什么我的Apple Silicon MacBook不支持用于Ollama的eGPU？',
            a: 'Apple Silicon 上的 Ollama 通过 Metal 把 GPU 计算交给芯片内置 GPU，而 Apple 的 eGPU 支持要求使用 Intel Mac。Tiny Corp 的 TinyGPU 驱动于 2026 年 4 月获得 Apple 批准，可让 eGPU 在 Apple Silicon 上做 AI 计算，但其文档描述的是配合 tinygrad 使用，而非 Ollama。',
          },
          {
            q: 'MacBook Pro最好的显卡是什么？',
            a: '对于Apple Silicon MacBook Pro，传统意义上并不存在可升级或外接的显卡——GPU内置在芯片中，而这正是Ollama、LM Studio和llama.cpp已经通过Metal加速使用的那颗GPU。真正的"升级"是购买统一内存更大的MacBook Pro配置，而不是单独的显卡。',
          },
          {
            q: '可以给iMac添加外接GPU吗？',
            a: '取决于 iMac 的型号。配备 Thunderbolt 3 的 Intel iMac 可在 macOS 中使用列表内的 AMD eGPU，但 Ollama 仍用 CPU 运行。Apple Silicon iMac 在 macOS 中不支持用 eGPU 处理图形；TinyGPU 增加的只是通过 tinygrad 做计算的用途，Ollama 不使用它。',
          },
          {
            q: 'Intel MacBook 上的 Ollama 能用 eGPU 吗？',
            a: 'eGPU 可以在 macOS 下工作，但 Ollama 不会使用它：Ollama 文档写明 Intel Mac 仅使用 CPU。替代方法是用 MoltenVK 的 Vulkan 后端编译 llama.cpp，在受支持的 AMD 显卡上运行模型。这需要手动配置，社区用户报告可行，但效果因显卡而异。',
          },
          {
            q: '在MacBook上加速Ollama最快的方法？',
            a: '想提速，可以换用更小的模型或更低位数的量化版本，让它宽裕地装进内存。想运行更大的模型，则需要统一内存更多的 Mac，容量在购买时选定；Apple 列出的 M5 Max 版 MacBook Pro 最高为 128 GB。Mac 上的 Ollama 没有外置加速方案。',
          },
          {
            q: 'eGPU在Linux笔记本上对Ollama有效吗？',
            a: '有效。配备Thunderbolt 4或OCuLink的Linux笔记本可连接桌面NVIDIA或AMD GPU，通过CUDA或ROCm运行Ollama。性能受Thunderbolt 4带宽（40 Gbps）限制，但可以工作——这是人们常问的Mac eGPU方案在非Apple平台上的对应方案。',
          },
          {
            q: '基础款 MacBook Pro 16 最适合哪款 eGPU？',
            a: '先在苹果菜单的“关于本机”中确认芯片。Apple Silicon 的 16 英寸 MacBook Pro 上，没有任何 eGPU 能配合 Ollama。2019 年的 Intel 款在 macOS 中支持 Apple 列表内的 AMD 显卡，例如 Radeon RX 6800 XT，但 Ollama 仍用 CPU，因此只为 Ollama 购买 eGPU 并不划算。',
          },
          {
            q: 'Mac mini 或 Mac Studio 能用 eGPU 跑本地 LLM 吗？',
            a: '配合 Ollama 不行。Apple Silicon 的 Mac mini 和 Mac Studio 用内置 GPU 运行 Ollama。TinyGPU 接入的 eGPU 只能用于 tinygrad 计算。要跑更大的模型，应在购买时加大内存：M5 Pro 版 Mac mini 最高 64 GB，M5 Ultra 版 Mac Studio 最高 512 GB。',
          },
          {
            q: 'TinyGPU 是什么？需要什么条件？',
            a: 'TinyGPU 是 Tiny Corp 的驱动应用，让 tinygrad 能在 macOS 上使用 AMD（RDNA3 或更新）或 NVIDIA（Ampere 或更新）的 eGPU。其文档要求 macOS 13.0 或更高版本，以及 USB4 或 Thunderbolt 接口。你需要在系统设置中允许驱动扩展并安装编译器；NVIDIA 编译器需要 Docker Desktop。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Apple 支持：在 Mac 上使用外置图形处理器（英文）](https://support.apple.com/en-us/102363)',
          '[Ollama 文档：macOS 系统要求](https://docs.ollama.com/macos)',
          '[Ollama 文档：GPU 支持](https://docs.ollama.com/gpu)',
          '[tinygrad 文档：TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[llama.cpp 编译文档（macOS 上的 Vulkan）](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[社区报告：在接 eGPU 的 Intel MacBook Pro 上运行 llama.cpp](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple：MacBook Pro 技术规格](https://www.apple.com/macbook-pro/specs/)',
          '[Apple：Mac mini 技术规格](https://www.apple.com/mac-mini/specs/)',
          '[Apple：Mac Studio 技术规格](https://www.apple.com/mac-studio/specs/)',
          '[heise：关于 Tiny Corp 宣布其 eGPU 驱动获 Apple 批准的报道（英文）](https://heise.de/-11246984)',
          '[MacRumors：macOS Tahoe 是 Intel Mac 的最后一次更新（英文）](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom：新款 Mac mini 与 Mac Studio（英文）](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: '延伸阅读',
        items: [
          '[Mac Mini M4适合本地LLM吗？](/zh/prompt-bites/mac-mini-m4-local-llm) — 同架构的桌面版',
          '[2026本地LLM GPU购买指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 独立NVIDIA系统路线',
          '[1,000美元以下最佳AI预算笔记本](/zh/prompt-bites/best-budget-ai-laptop-under-1000) — 入门层级的非Apple替代',
          '[本地LLM最佳迷你PC](/zh/prompt-bites/best-mini-pc-for-local-llm) — 桌面迷你PC与MacBook统一内存对比',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-ar.webp',
    title: 'eGPU على Mac مع Ollama: بين Apple Silicon وIntel (2026)',
    seoTitle: 'eGPU على Mac مع Ollama: ‏Apple Silicon وIntel (2026)',
    metaDescription: 'لا يستخدم Ollama أي eGPU على Mac: تعمل أجهزة Apple Silicon بوحدة الرسومات المدمجة، وأجهزة Intel بالمعالج فقط. تعرّف على ما يغيّره TinyGPU وما تشتريه.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'مالكو MacBook الذين يفكرون في eGPU لتسريع Ollama',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: 'قراءة 3 دقائق',
    leadAnswerBlock:
      'لا يستطيع Ollama استخدام eGPU على أجهزة Mac. على Apple Silicon يعمل عبر Metal على وحدة معالجة الرسومات المدمجة، لذا فإن زيادة الذاكرة الموحدة هي الترقية التي تتيح تحميل نماذج أكبر. وعلى أجهزة Mac بمعالج Intel يدعم macOS بعض وحدات eGPU من AMD، لكن وثائق Ollama تنص على أن هذه الأجهزة تعمل بالمعالج المركزي فقط. أما برنامج التشغيل TinyGPU من Tiny Corp، الذي وافقت عليه Apple في أبريل 2026، فيتيح لوحدات eGPU من NVIDIA وAMD إجراء حسابات الذكاء الاصطناعي على Apple Silicon عبر tinygrad، لا عبر Ollama. وإذا كنت تحتاج أداءً محلياً أعلى مما يقدمه جهازك، فإن نظام NVIDIA منفصلاً هو الطريق الأقصر.',
    toc: [
      { label: 'الإجابة السريعة', anchor: '#best-pick' },
      { label: 'لماذا لا تُعد eGPU ترقية Ollama على Apple Silicon', anchor: '#comparison' },
      { label: 'اشترِ الذاكرة بناءً على النماذج التي تريدها', anchor: '#memory-guide' },
      { label: 'تحتاج أداءً أكبر بكثير؟ اشترِ NVIDIA', anchor: '#nvidia-path' },
      { label: 'eGPU على أجهزة Intel Mac', anchor: '#intel-mac' },
      { label: 'أسئلة شائعة', anchor: '#faq' },
      { label: 'قراءة ذات صلة', anchor: '#related' },
    ],
    intro:
      'تصل حاويات eGPU معالجَ رسومات خارجياً بحاسب محمول عبر Thunderbolt أو USB4 أو OCuLink. على أجهزة MacBook من فئة Apple Silicon، لا يملك Ollama أي طريقة لاستخدام واحدة منها — يسرّع Ollama فقط عبر Metal، وحدة معالجة الرسومات المدمجة في الجهاز. هذه مسألة بنية معمارية وبرمجيات، لا مسألة سعر أو توفر، لذا فهذه الصفحة قرار شراء، وليست قائمة تسوق.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل eGPU لتشغيل Ollama على MacBook؟',
        answer: 'لا توجد. لا يستطيع Ollama استخدام eGPU على أي جهاز Mac. على Apple Silicon اشترِ ذاكرة موحدة أكبر. وعلى أجهزة Intel يدعم macOS بعض وحدات eGPU من AMD، لكن Ollama يظل يعمل على المعالج المركزي. وإذا كنت تحتاج أداءً أكبر بكثير، فاشترِ نظام NVIDIA منفصلاً.',
        bullets: [
          'يستخدم Ollama على Apple Silicon تقنية Metal على وحدة الرسومات المدمجة في الشريحة. لا يوجد مسار لاستخدام eGPU، مع برنامج TinyGPU أو بدونه.',
          'اعتمدت Apple TinyGPU في أبريل 2026، مما يتيح لوحدات eGPU من NVIDIA/AMD إجراء حسابات الذكاء الاصطناعي على Apple Silicon — لكن فقط عبر إطار عمل tinygrad، وليس عبر Ollama.',
          'على أجهزة Intel يستخدم Ollama المعالج المركزي فقط. وبناء llama.cpp مع Vulkan (MoltenVK) طريقة يدوية أبلغ مستخدمون عن نجاحها لتشغيل eGPU من AMD.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon و Ollama: استخدم وحدة معالجة الرسومات المدمجة Metal — عادةً ما لا تكون eGPU هي الترقية التي يجب شراؤها',
          'المزيد من الذاكرة الموحدة هو مسار الترقية الحقيقي لتشغيل نماذج محلية أكبر على Apple Silicon',
          'اعتمدت Apple برنامج تشغيل من جهة خارجية (TinyGPU) في أبريل 2026 لوحدات eGPU المخصصة لحسابات الذكاء الاصطناعي على Apple Silicon، لكنه يعمل عبر tinygrad، وليس Ollama',
          'تحتاج أداء ذكاء اصطناعي محلي أعلى بكثير مما يقدمه أي Mac؟ نظام NVIDIA منفصل هو الاستثمار الأفضل',
          'لديك Mac بمعالج Intel؟ يدعم macOS بعض وحدات eGPU من AMD، لكن Ollama يعمل هناك على المعالج المركزي، واستخدام eGPU يتطلب أداة أخرى مثل llama.cpp',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'الإجابة السريعة',
        content: [
          '<strong>لا تشترِ eGPU من أجل Ollama على أي جهاز Mac: على Apple Silicon اشترِ ذاكرة موحدة أكبر، وعلى أجهزة Intel يعمل Ollama على المعالج المركزي فقط.</strong> وإذا تحولت أولويتك من "MacBook يشغّل الذكاء الاصطناعي المحلي أيضاً" إلى "أقصى أداء محلي"، فنظام NVIDIA منفصل هو الشراء الأفضل. وإذا كنت تملك بالفعل Mac بمعالج Intel مع eGPU من AMD، فيمكنك تجربة llama.cpp مع Vulkan، وهو إعداد يدوي.',
        ],
        items: [
          '🍎 أفضل حل لأجهزة Apple Silicon: اشترِ ذاكرة موحدة أكبر، لا eGPU',
          '💰 أفضل خطوة اقتصادية: احتفظ بجهاز MacBook واستخدم وحدة معالجة الرسومات Metal المدمجة كما هي',
          '🚀 تحتاج قوة معالجة رسومات أكبر بكثير؟ اشترِ نظام NVIDIA منفصلاً',
          '⚠️ لديك Mac بمعالج Intel؟ تعمل eGPU مع macOS، لكن ليس مع Ollama',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32GB+',
            productCategory: 'laptop',
            label: 'تحقق من أسعار أجهزة MacBook ذات الذاكرة الكبيرة',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'تحقق من أسعار Mac Studio',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'لماذا لا تُعد eGPU ترقية Ollama على Apple Silicon',
        content: [
          'في Apple Silicon، تشترك وحدة معالجة الرسومات في نفس RAM الفيزيائية مع وحدة المعالجة المركزية (الذاكرة الموحدة)، ولا يوجّه Ollama الاستدلال إلا إلى وحدة معالجة الرسومات المدمجة هذه عبر Metal. لا يوجد مجموعة VRAM منفصلة يمكن توسيعها ببطاقة خارجية، ولا يملك Ollama مسار تسريع NVIDIA/AMD في macOS كما هو الحال في Windows وLinux.',
          'تغيّر هذا قليلاً في أبريل 2026: اعتمدت Apple TinyGPU، وهو امتداد DriverKit من جهة خارجية طورته Tiny Corp (الفريق وراء tinygrad) يتيح لوحدة eGPU من NVIDIA (Ampere أو أحدث) أو AMD (RDNA3 أو أحدث) إجراء حسابات الذكاء الاصطناعي على Apple Silicon عبر Thunderbolt أو USB4، دون تعطيل حماية سلامة النظام (SIP). إنه مخصص للحوسبة فقط — لا تسريع للألعاب، ولا إخراج شاشة، ولا دعم لواجهة Metal — ويعمل فقط عبر إطار عمل tinygrad (`DEV=NV` أو `DEV=AMD`). لا يستخدم Ollama إطار tinygrad، لذا فهذا لا يمنح Ollama مساراً لـ eGPU؛ إنه مهم بشكل أساسي للمطورين الذين يبنون بالفعل على tinygrad.',
          'لمن يستخدم Ollama تحديداً، فإن شراء حاوية eGPU ووحدة رسومات ومزوّد طاقة يعني إنفاق المال والجهد على عتاد لن يستخدمه Ollama على macOS. زيادة الذاكرة الموحدة أبسط ولا تحتاج إلى إعداد إضافي.',
        ],
        columns: ['القيد', 'MacBook Apple Silicon', 'حاسب Linux مع TB4/OCuLink'],
        rows: [
          {
            'القيد': 'تسريع eGPU لـ Ollama',
            'MacBook Apple Silicon': 'لا مسار — Metal فقط',
            'حاسب Linux مع TB4/OCuLink': 'تعمل مع CUDA أو ROCm',
          },
          {
            'القيد': 'أي مسار eGPU لحسابات الذكاء الاصطناعي',
            'MacBook Apple Silicon': 'TinyGPU (tinygrad فقط، منذ أبريل 2026)',
            'حاسب Linux مع TB4/OCuLink': 'تعريفات NVIDIA/AMD أصلية',
          },
          {
            'القيد': 'بنية الذاكرة',
            'MacBook Apple Silicon': 'ذاكرة موحدة فقط',
            'حاسب Linux مع TB4/OCuLink': 'VRAM مستقلة في eGPU',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: 'اشترِ الذاكرة بناءً على النماذج التي تريدها',
        content: [
          'بالنسبة للنماذج اللغوية الكبيرة المحلية على Apple Silicon، تحدد سعة الذاكرة الموحدة أي النماذج يمكنك تحميلها أصلاً — سرعة معالج الرسومات تحدد فقط مدى سرعة تشغيل نموذج قابل للتحميل.',
          'حدّد تحديث أجهزة Mac المكتبية في أغسطس 2026 أسعار البداية التالية في الولايات المتحدة: Mac mini بسعر $899 (شريحة M6 حتى 32 GB) أو $1,699 (شريحة M5 Pro حتى 64 GB)، وMac Studio بسعر $2,499 (شريحة M5 Max حتى 128 GB) أو $5,499 (شريحة M5 Ultra حتى 512 GB). وفي الأجهزة المحمولة تطرح Apple جهاز MacBook Pro بشريحة M5 Max بذاكرة تصل إلى 128 GB. ولا يمكن زيادة الذاكرة بعد الشراء.',
        ],
        columns: ['الذاكرة الموحدة', 'الحكم'],
        rows: [
          { 'الذاكرة الموحدة': '16 جيجابايت', 'الحكم': '🟡 نماذج صغيرة فقط' },
          { 'الذاكرة الموحدة': '24 جيجابايت', 'الحكم': '🟢 هامش أفضل بشكل ملموس' },
          { 'الذاكرة الموحدة': '32 جيجابايت', 'الحكم': '🟢 إعداد محمول قوي' },
          { 'الذاكرة الموحدة': '48 جيجابايت فأكثر', 'الحكم': '🚀 هامش نماذج أكبر بكثير' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: 'تحتاج أداءً أكبر بكثير؟ اشترِ نظام NVIDIA منفصلاً',
        content: [
          'إذا تحولت أولويتك من "MacBook يشغّل أيضاً الذكاء الاصطناعي المحلي" إلى "أقصى أداء للذكاء الاصطناعي المحلي"، اشترِ جهاز NVIDIA منفصلاً بدلاً من محاولة إضافة قوة معالجة رسومات إلى جهاز Mac. يدعم Ollama وحدات معالجة رسومات NVIDIA عبر سلاسل RTX 30 و40 و50 (وأحدث) من خلال CUDA، مما يمنحك VRAM مخصصة، ومجموعة أوسع بكثير من خيارات الأجهزة، وقابلية ترقية مباشرة لا يقدمها أي جهاز Mac.',
          'هذا فصل واضح، لا حل وسط: احتفظ بجهاز MacBook للتنقل والاستخدام اليومي، واستخدم نظام NVIDIA لأعباء الذكاء الاصطناعي المحلي التي تحتاج فعلياً إلى القوة الإضافية.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX+4070+desktop+GPU',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'تحقق من أسعار معالجات NVIDIA RTX',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'أجهزة Intel Mac تدعم eGPU من AMD لكن Ollama لا يستخدمها',
        content: [
          'تشترط Apple وجود معالج Intel لاستخدام eGPU. وتذكر صفحة الدعم أجهزة Intel Mac المزودة بمنفذ Thunderbolt 3 ونظام macOS High Sierra 10.13.4 أو أحدث، وبطاقات AMD Radeon محددة مثل RX 580 وRX 5700 XT وRX 6800 XT. ولا تتضمن القائمة بطاقات NVIDIA. ويُعد macOS Tahoe 26 آخر إصدار رئيسي من macOS لأجهزة Intel.',
          'تنص وثائق Ollama لنظام macOS على أن أجهزة Intel (x86) تعمل بالمعالج المركزي فقط، لذا لا تسرّع eGPU برنامج Ollama. وتوثّق llama.cpp طريقة بناء مع Vulkan على macOS عبر MoltenVK، ويفيد مستخدمون في المجتمع بأنهم يشغّلون النماذج بهذه الطريقة على وحدات AMD في أجهزة Intel Mac، بما فيها وحدات eGPU. عليك تجميع البرنامج بنفسك، وتختلف النتائج حسب البطاقة وإعدادات البناء.',
          'إذا كنت تشتري جهاز Mac اليوم خصيصاً للذكاء الاصطناعي المحلي، فاشترِ Apple Silicon وأعطِ الأولوية للذاكرة الموحدة بدلاً من ذلك — لا تشترِ جهاز Mac بمعالج Intel لهذا الاستخدام.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة حول eGPU وأجهزة MacBook',
        faqs: [
          {
            q: 'لماذا لا يدعم جهاز MacBook من فئة Apple Silicon الخاص بي eGPU لتشغيل Ollama؟',
            a: 'يرسل Ollama على Apple Silicon العمليات إلى وحدة الرسومات المدمجة في الشريحة عبر Metal، ودعم Apple لوحدات eGPU يتطلب جهازاً بمعالج Intel. ويتيح برنامج TinyGPU من Tiny Corp، الذي وافقت عليه Apple في أبريل 2026، إجراء حسابات الذكاء الاصطناعي على eGPU مع Apple Silicon، لكن وثائقه تصف استخدامه مع tinygrad لا مع Ollama.',
          },
          {
            q: 'ما أفضل بطاقة رسومات لجهاز MacBook Pro؟',
            a: 'بالنسبة لجهاز MacBook Pro من فئة Apple Silicon، لا توجد بطاقة رسومات قابلة للترقية أو خارجية بالمعنى التقليدي — فوحدة معالجة الرسومات مدمجة في الشريحة، وهي نفسها التي يسرّع Ollama وLM Studio وllama.cpp عبرها بالفعل باستخدام Metal. "الترقية" الفعلية هي شراء تكوين MacBook Pro بذاكرة موحدة أكبر، وليس بطاقة رسومات منفصلة.',
          },
          {
            q: 'هل يمكنني إضافة معالج رسومات خارجي إلى جهاز iMac؟',
            a: 'يعتمد ذلك على طراز iMac. تدعم أجهزة iMac بمعالج Intel ومنفذ Thunderbolt 3 وحدات eGPU من AMD المدرجة في macOS، لكن Ollama يظل يعمل على المعالج المركزي. أما أجهزة iMac بشرائح Apple Silicon فلا تدعم eGPU للرسومات في macOS؛ ويضيف TinyGPU استخداماً حسابياً فقط عبر tinygrad لا يستخدمه Ollama.',
          },
          {
            q: 'هل يمكنني استخدام eGPU مع Ollama على MacBook بمعالج Intel؟',
            a: 'يمكن أن تعمل eGPU مع macOS، لكن Ollama لن يستخدمها، إذ تنص وثائقه على أن أجهزة Intel Mac تعمل بالمعالج المركزي فقط. والبديل هو تجميع llama.cpp مع واجهة Vulkan عبر MoltenVK وتشغيل النماذج على بطاقة AMD مدعومة. وهو إعداد يدوي يفيد مستخدمون بأنه يعمل، مع نتائج تختلف حسب البطاقة.',
          },
          {
            q: 'ما أسرع طريقة لتسريع Ollama على MacBook؟',
            a: 'لزيادة السرعة، استخدم نموذجاً أصغر أو تكميماً أصغر يتسع في الذاكرة بأريحية. ولتشغيل نماذج أكبر تحتاج إلى Mac بذاكرة موحدة أكبر تختارها عند الشراء؛ وتطرح Apple جهاز MacBook Pro بشريحة M5 Max بذاكرة تصل إلى 128 GB. ولا يوجد مسرّع خارجي لـ Ollama على Mac.',
          },
          {
            q: 'هل تعمل eGPU مع Ollama على الحاسبات المحمولة التي تعمل بنظام Linux؟',
            a: 'نعم. يمكن لحاسب محمول يعمل بنظام Linux مع Thunderbolt 4 أو OCuLink توصيل معالج رسومات NVIDIA أو AMD مكتبي وتشغيل Ollama عبر CUDA أو ROCm. يُحدّ الأداء بنطاق ترددي Thunderbolt 4 (40 جيجابت/ثانية)، لكنه يعمل — وهذا هو النظير غير التابع لـ Apple لإعداد eGPU الذي يسأل عنه كثيرون بخصوص أجهزة Mac.',
          },
          {
            q: 'ما أفضل eGPU للطراز الأساسي من MacBook Pro 16؟',
            a: 'تحقق أولاً من الشريحة عبر قائمة Apple ثم "حول هذا الـ Mac". على MacBook Pro قياس 16 بوصة بشريحة Apple Silicon لا تعمل أي eGPU مع Ollama. أما طراز Intel لعام 2019 فيدعم فيه macOS بطاقات AMD المدرجة لدى Apple، مثل Radeon RX 6800 XT، لكن Ollama يظل على المعالج المركزي، لذا لا يستحق شراء eGPU من أجل Ollama وحده.',
          },
          {
            q: 'هل يمكن لجهاز Mac mini أو Mac Studio استخدام eGPU للنماذج المحلية؟',
            a: 'ليس مع Ollama. تشغّل أجهزة Mac mini وMac Studio بشرائح Apple Silicon برنامج Ollama على وحدة الرسومات المدمجة. ويتيح TinyGPU توصيل eGPU للحوسبة عبر tinygrad فقط. ولنماذج أكبر اختر ذاكرة أكبر عند الشراء: حتى 64 GB في Mac mini بشريحة M5 Pro، وحتى 512 GB في Mac Studio بشريحة M5 Ultra.',
          },
          {
            q: 'ما هو TinyGPU وماذا يتطلب؟',
            a: 'TinyGPU تطبيق تشغيل من Tiny Corp يتيح لإطار tinygrad استخدام eGPU من AMD (جيل RDNA3 أو أحدث) أو NVIDIA (جيل Ampere أو أحدث) على macOS. وتشترط وثائقه macOS 13.0 أو أحدث ومنفذ USB4 أو Thunderbolt. توافق على إضافة برنامج التشغيل من إعدادات النظام وتثبّت مترجماً، ويتطلب مترجم NVIDIA تطبيق Docker Desktop.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[دعم Apple: استخدام معالج رسومات خارجي مع Mac (بالإنجليزية)](https://support.apple.com/en-us/102363)',
          '[وثائق Ollama: متطلبات macOS](https://docs.ollama.com/macos)',
          '[وثائق Ollama: دعم وحدات معالجة الرسومات](https://docs.ollama.com/gpu)',
          '[وثائق tinygrad: ‏TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[وثائق بناء llama.cpp ‏(Vulkan على macOS)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[تقرير من المجتمع: llama.cpp على MacBook Pro بمعالج Intel مع eGPU](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple: مواصفات MacBook Pro](https://www.apple.com/macbook-pro/specs/)',
          '[Apple: مواصفات Mac mini](https://www.apple.com/mac-mini/specs/)',
          '[Apple: مواصفات Mac Studio](https://www.apple.com/mac-studio/specs/)',
          '[heise: تقرير عن إعلان Tiny Corp موافقة Apple على برنامج تشغيل eGPU (بالإنجليزية)](https://heise.de/-11246984)',
          '[MacRumors: ‏macOS Tahoe آخر تحديث لأجهزة Intel Mac (بالإنجليزية)](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom: ‏Mac mini وMac Studio الجديدان (بالإنجليزية)](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: 'قراءة ذات صلة',
        items: [
          '[هل Mac Mini M4 جيد للنماذج اللغوية الكبيرة المحلية؟](/ar/prompt-bites/mac-mini-m4-local-llm) — المكافئ المكتبي بنفس البنية المعمارية',
          '[دليل شراء GPU لنماذج اللغة المحلية 2026](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) — لمسار نظام NVIDIA المنفصل',
          '[أفضل حاسب محمول للذكاء الاصطناعي بأقل من 1,000 دولار](/ar/prompt-bites/best-budget-ai-laptop-under-1000) — البدائل غير التابعة لـ Apple في الفئة الدنيا',
          '[أفضل حاسب مصغر للنماذج اللغوية الكبيرة المحلية](/ar/prompt-bites/best-mini-pc-for-local-llm) — الحاسبات المصغرة المكتبية مقابل الذاكرة الموحدة لـ MacBook',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-es.webp',
    title: 'eGPU en Mac para Ollama: Apple Silicon o Intel (2026)',
    seoTitle: 'eGPU en Mac para Ollama: Apple Silicon o Intel (2026)',
    metaDescription: 'Ollama no usa ninguna eGPU en Mac: con Apple Silicon calcula en la GPU integrada y en Mac Intel solo en la CPU. Qué cambia TinyGPU y qué comprar.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Propietarios de MacBook que consideran un eGPU para acelerar Ollama',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '3 min de lectura',
    leadAnswerBlock:
      'Ollama no puede usar una eGPU en un Mac. En Apple Silicon funciona sobre la GPU integrada mediante Metal, así que la mejora que permite cargar modelos más grandes es tener más memoria unificada. En los Mac Intel, macOS admite ciertas eGPU AMD, pero la documentación de Ollama indica que los Mac Intel funcionan solo con CPU. El controlador TinyGPU de Tiny Corp, aprobado por Apple en abril de 2026, permite que eGPU de NVIDIA y AMD hagan cómputo de IA en Apple Silicon mediante tinygrad, no mediante Ollama. Si necesitas más rendimiento de IA local del que da tu Mac, un equipo aparte con GPU NVIDIA es el camino más directo.',
    toc: [
      { label: 'Respuesta rápida', anchor: '#best-pick' },
      { label: 'Por qué una eGPU no es la mejora de Ollama en Apple Silicon', anchor: '#comparison' },
      { label: 'Compra memoria según los modelos que quieras', anchor: '#memory-guide' },
      { label: '¿Necesitas mucho más rendimiento? Compra NVIDIA', anchor: '#nvidia-path' },
      { label: 'eGPU en Mac Intel', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    intro:
      'Los gabinetes eGPU conectan una GPU externa a un portátil vía Thunderbolt, USB4 u OCuLink. En los MacBook Apple Silicon, Ollama no tiene forma de usar una — Ollama solo acelera vía Metal, la GPU integrada del Mac. Es una cuestión de arquitectura y software, no de precio o disponibilidad, así que esta página es una decisión de compra, no una lista de la compra.',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor eGPU para Ollama en un MacBook?',
        answer: 'Ninguna. Ollama no puede usar una eGPU en ningún Mac. En Apple Silicon, compra más memoria unificada. En un Mac Intel, macOS admite ciertas eGPU AMD, pero Ollama sigue usando la CPU. Si necesitas mucho más rendimiento de IA local, compra un equipo aparte con GPU NVIDIA.',
        bullets: [
          'En Apple Silicon, Ollama usa Metal sobre la GPU integrada en el chip. No hay forma de usar una eGPU, con o sin el controlador TinyGPU.',
          'Apple aprobó TinyGPU en abril de 2026, permitiendo a las eGPU NVIDIA/AMD hacer cómputo de IA en Apple Silicon — pero solo a través del framework tinygrad, no de Ollama.',
          'En los Mac Intel, Ollama usa solo la CPU. llama.cpp compilado con Vulkan (MoltenVK) es una vía manual, probada por la comunidad, para usar una eGPU AMD.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon + Ollama: usa la GPU Metal integrada — una eGPU normalmente no es la mejora que hay que hacer',
          'Más memoria unificada es la verdadera vía de mejora para modelos locales más grandes en Apple Silicon',
          'Apple aprobó un driver de terceros (TinyGPU) en abril de 2026 para eGPU de cómputo de IA en Apple Silicon, pero funciona vía tinygrad, no Ollama',
          '¿Necesitas mucho más rendimiento de IA local del que ofrece un Mac? Un sistema NVIDIA aparte es la mejor inversión',
          '¿Tienes un Mac Intel? macOS admite ciertas eGPU AMD, pero Ollama usa allí la CPU; para aprovechar la eGPU necesitas otra herramienta, como llama.cpp',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Respuesta rápida',
        content: [
          '<strong>No compres una eGPU para Ollama en ningún Mac: en Apple Silicon compra más memoria unificada y en los Mac Intel Ollama funciona solo con la CPU.</strong> Si tu prioridad pasa de "un MacBook que además ejecuta IA local" a "el máximo rendimiento de IA local", es mejor comprar un equipo aparte con GPU NVIDIA. Si ya tienes un Mac Intel con una eGPU AMD, puedes probar llama.cpp con Vulkan, que requiere configuración manual.',
        ],
        items: [
          '🍎 Mejor solución para Apple Silicon: compra más memoria unificada, no una eGPU',
          '💰 Mejor jugada económica: quédate con tu MacBook y usa su GPU Metal integrada tal cual',
          '🚀 ¿Necesitas mucha más potencia de GPU? Compra un sistema NVIDIA aparte',
          '⚠️ ¿Tienes un Mac Intel? La eGPU funciona con macOS, pero no con Ollama',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32GB+',
            productCategory: 'laptop',
            label: 'Consultar precios de MacBook con mucha memoria',
          },
          {
            url: 'https://www.amazon.com/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'Consultar precios del Mac Studio',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Por qué una eGPU no es la mejora de Ollama en Apple Silicon',
        content: [
          'En Apple Silicon, la GPU comparte la misma RAM física que la CPU (memoria unificada), y Ollama solo envía la inferencia a esa GPU integrada vía Metal. No hay un pool de VRAM separado que ampliar con una tarjeta externa, y Ollama no tiene ninguna vía de aceleración NVIDIA/AMD en macOS como sí la tiene en Windows y Linux.',
          'Esto cambió ligeramente en abril de 2026: Apple aprobó TinyGPU, una extensión DriverKit de terceros de Tiny Corp (el equipo detrás de tinygrad) que permite a una eGPU NVIDIA (Ampere o más reciente) o AMD (RDNA3 o más reciente) hacer cómputo de IA en Apple Silicon vía Thunderbolt o USB4, sin desactivar la System Integrity Protection. Es solo cómputo — sin aceleración de juegos, sin salida de vídeo, sin soporte de la API Metal — y solo funciona a través del framework tinygrad (`DEV=NV` o `DEV=AMD`). Ollama no usa tinygrad, así que esto no le da a Ollama una vía eGPU; importa sobre todo a desarrolladores que ya trabajan sobre tinygrad.',
          'Si lo que usas es Ollama, una carcasa eGPU, una GPU y una fuente de alimentación son dinero y esfuerzo en un hardware que Ollama no utilizará en macOS. Más memoria unificada es más sencillo y no requiere configuración adicional.',
        ],
        columns: ['Restricción', 'MacBook Apple Silicon', 'Portátil Linux con TB4/OCuLink'],
        rows: [
          {
            'Restricción': 'Aceleración eGPU para Ollama',
            'MacBook Apple Silicon': 'Sin ruta — solo Metal',
            'Portátil Linux con TB4/OCuLink': 'Funciona con CUDA o ROCm',
          },
          {
            'Restricción': 'Cualquier vía eGPU de cómputo de IA',
            'MacBook Apple Silicon': 'TinyGPU (solo tinygrad, desde abr. 2026)',
            'Portátil Linux con TB4/OCuLink': 'Drivers NVIDIA/AMD nativos',
          },
          {
            'Restricción': 'Arquitectura de memoria',
            'MacBook Apple Silicon': 'Solo memoria unificada',
            'Portátil Linux con TB4/OCuLink': 'VRAM discreta en eGPU',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: 'Compra memoria según los modelos que quieras',
        content: [
          'Para LLMs locales en Apple Silicon, la capacidad de memoria unificada determina qué modelos puedes cargar; la velocidad de la GPU solo determina la rapidez de un modelo que ya cabe.',
          'La actualización de los Mac de escritorio de agosto de 2026 fijó estos precios iniciales en EE. UU.: Mac mini desde $899 (M6, hasta 32 GB) o $1,699 (M5 Pro, hasta 64 GB), y Mac Studio desde $2,499 (M5 Max, hasta 128 GB) o $5,499 (M5 Ultra, hasta 512 GB). En portátiles, Apple ofrece el MacBook Pro con M5 Max con hasta 128 GB. La memoria no se puede ampliar después de la compra.',
        ],
        columns: ['Memoria unificada', 'Veredicto'],
        rows: [
          { 'Memoria unificada': '16 GB', 'Veredicto': '🟡 Solo modelos pequeños' },
          { 'Memoria unificada': '24 GB', 'Veredicto': '🟢 Margen notablemente mejor' },
          { 'Memoria unificada': '32 GB', 'Veredicto': '🟢 Configuración portátil sólida' },
          { 'Memoria unificada': '48 GB+', 'Veredicto': '🚀 Margen de modelo mucho mayor' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: '¿Necesitas mucho más rendimiento? Compra un sistema NVIDIA aparte',
        content: [
          'Si tu prioridad cambia de "un MacBook que también hace IA local" a "máximo rendimiento de IA local", compra una máquina NVIDIA aparte en lugar de intentar añadirle potencia de GPU a un Mac. Ollama admite GPUs NVIDIA de las series RTX 30, 40 y 50 (y más recientes) vía CUDA, lo que te da VRAM dedicada, una selección de hardware mucho más amplia y una capacidad de actualización directa que ningún Mac ofrece.',
          'Es una separación limpia, no un compromiso: conserva el MacBook para portabilidad y uso diario, y usa el sistema NVIDIA para las cargas de IA local que realmente necesitan esa potencia adicional.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX+4070+desktop+GPU',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'Consultar precios de GPU NVIDIA RTX',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Los Mac Intel admiten eGPU AMD, pero Ollama no las usa',
        content: [
          'Apple exige un procesador Intel para usar una eGPU. Su página de soporte indica Mac Intel con Thunderbolt 3, macOS High Sierra 10.13.4 o posterior y tarjetas AMD Radeon concretas, como las RX 580, RX 5700 XT y RX 6800 XT. Las tarjetas NVIDIA no figuran en la lista. macOS Tahoe 26 es la última versión principal de macOS para los Mac Intel.',
          'La documentación de Ollama para macOS indica que los Mac Intel (x86) funcionan solo con CPU, así que una eGPU no acelera Ollama. llama.cpp documenta una compilación con Vulkan para macOS mediante MoltenVK, y usuarios de la comunidad cuentan que así ejecutan modelos en GPU AMD de Mac Intel, también con eGPU. Tienes que compilarlo tú, y los resultados varían según la tarjeta y los ajustes.',
          'Si compras un Mac hoy específicamente para IA local, compra Apple Silicon y prioriza la memoria unificada en su lugar — no compres un Mac Intel para este uso.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre eGPUs y MacBooks',
        faqs: [
          {
            q: '¿Por qué mi MacBook Apple Silicon no admite una eGPU para Ollama?',
            a: 'En Apple Silicon, Ollama envía el trabajo de GPU a la GPU integrada del chip mediante Metal, y la compatibilidad de Apple con eGPU exige un Mac Intel. El controlador TinyGPU de Tiny Corp, aprobado por Apple en abril de 2026, permite que las eGPU hagan cómputo de IA en Apple Silicon, pero su documentación describe el uso con tinygrad, no con Ollama.',
          },
          {
            q: '¿Cuál es la mejor tarjeta gráfica para un MacBook Pro?',
            a: 'Para un MacBook Pro Apple Silicon, no existe una tarjeta gráfica actualizable o externa en el sentido tradicional — la GPU está integrada en el chip, y es precisamente la que Ollama, LM Studio y llama.cpp ya aceleran vía Metal. La "mejora" real es comprar una configuración de MacBook Pro con más memoria unificada, no una tarjeta gráfica aparte.',
          },
          {
            q: '¿Puedo añadir una GPU externa a un iMac?',
            a: 'Depende del iMac. Los iMac Intel con Thunderbolt 3 admiten en macOS las eGPU AMD de la lista, pero Ollama sigue usando la CPU. Los iMac con Apple Silicon no admiten eGPU en macOS para gráficos; TinyGPU añade un uso solo de cómputo mediante tinygrad, que Ollama no utiliza.',
          },
          {
            q: '¿Puedo usar una eGPU con Ollama en un MacBook Intel?',
            a: 'La eGPU puede funcionar con macOS, pero Ollama no la usará: su documentación indica que los Mac Intel funcionan solo con CPU. La alternativa es compilar llama.cpp con el backend Vulkan mediante MoltenVK y ejecutar los modelos en una tarjeta AMD compatible. Es una configuración manual que usuarios de la comunidad dan por funcional, con resultados que varían según la tarjeta.',
          },
          {
            q: '¿Cuál es la forma más rápida de acelerar Ollama en un MacBook?',
            a: 'Para ganar velocidad, usa un modelo más pequeño o una cuantización menor que quepa holgadamente en memoria. Para ejecutar modelos más grandes necesitas un Mac con más memoria unificada, que se elige al comprarlo; Apple ofrece el MacBook Pro con M5 Max con hasta 128 GB. No existe un acelerador externo para Ollama en Mac.',
          },
          {
            q: '¿Funcionan los eGPUs para Ollama en portátiles Linux?',
            a: 'Sí. Un portátil Linux con Thunderbolt 4 o OCuLink puede conectar una GPU de escritorio NVIDIA o AMD y ejecutar Ollama vía CUDA o ROCm. El rendimiento está limitado por el ancho de banda de Thunderbolt 4 (40 Gbps), pero funciona — es el equivalente no Apple de la configuración eGPU por la que a menudo se pregunta para los Mac.',
          },
          {
            q: '¿Cuál es la mejor eGPU para un MacBook Pro 16 básico?',
            a: 'Primero comprueba el chip en el menú Apple > Acerca de este Mac. En un MacBook Pro de 16 pulgadas con Apple Silicon, ninguna eGPU funciona con Ollama. En el modelo Intel de 2019, macOS admite las tarjetas AMD de la lista de Apple, como la Radeon RX 6800 XT, pero Ollama sigue usando la CPU, así que no merece la pena comprar una eGPU solo para Ollama.',
          },
          {
            q: '¿Puede un Mac mini o un Mac Studio usar una eGPU para LLM locales?',
            a: 'Con Ollama, no. Los Mac mini y Mac Studio con Apple Silicon ejecutan Ollama en su GPU integrada. TinyGPU permite conectar una eGPU solo para cómputo con tinygrad. Para modelos más grandes, elige más memoria al comprar: Apple ofrece hasta 64 GB en el Mac mini con M5 Pro y hasta 512 GB en el Mac Studio con M5 Ultra.',
          },
          {
            q: '¿Qué es TinyGPU y qué requiere?',
            a: 'TinyGPU es una aplicación controladora de Tiny Corp que permite a tinygrad usar en macOS una eGPU AMD (RDNA3 o posterior) o NVIDIA (Ampere o posterior). Su documentación pide macOS 13.0 o posterior y un puerto USB4 o Thunderbolt. Debes aprobar una extensión de controlador en Ajustes del Sistema e instalar un compilador; el de NVIDIA necesita Docker Desktop.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Soporte de Apple: usar un procesador gráfico externo con el Mac (en inglés)](https://support.apple.com/en-us/102363)',
          '[Documentación de Ollama: requisitos en macOS](https://docs.ollama.com/macos)',
          '[Documentación de Ollama: compatibilidad con GPU](https://docs.ollama.com/gpu)',
          '[Documentación de tinygrad: TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[Documentación de compilación de llama.cpp (Vulkan en macOS)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[Informe de la comunidad: llama.cpp en un MacBook Pro Intel con eGPU](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple: especificaciones del MacBook Pro](https://www.apple.com/macbook-pro/specs/)',
          '[Apple: especificaciones del Mac mini](https://www.apple.com/mac-mini/specs/)',
          '[Apple: especificaciones del Mac Studio](https://www.apple.com/mac-studio/specs/)',
          '[heise: Tiny Corp anuncia que Apple aprobó su controlador eGPU (en inglés)](https://heise.de/-11246984)',
          '[MacRumors: macOS Tahoe es la última actualización para Mac Intel (en inglés)](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom: nuevos Mac mini y Mac Studio (en inglés)](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[¿Es el Mac Mini M4 bueno para LLMs locales?](/es/prompt-bites/mac-mini-m4-local-llm) — el equivalente de escritorio con la misma arquitectura',
          '[Guía de compra de GPU para LLMs locales 2026](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) — para la vía del sistema NVIDIA aparte',
          '[Mejor portátil AI económico por menos de $1,000](/es/prompt-bites/best-budget-ai-laptop-under-1000) — alternativas no Apple en el nivel de entrada',
          '[Mejor mini PC para LLM local](/es/prompt-bites/best-mini-pc-for-local-llm) — mini PCs de escritorio vs memoria unificada del MacBook',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-pt.webp',
    title: 'eGPU no Mac para Ollama: Apple Silicon ou Intel (2026)',
    seoTitle: 'eGPU no Mac para Ollama: Apple Silicon ou Intel (2026)',
    metaDescription: 'O Ollama não usa eGPU no Mac: no Apple Silicon ele roda na GPU integrada e nos Macs Intel só na CPU. O que o TinyGPU muda e o que comprar no lugar.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Proprietários de MacBook que consideram uma eGPU para acelerar o Ollama',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '3 min de leitura',
    leadAnswerBlock:
      'O Ollama não consegue usar uma eGPU em um Mac. No Apple Silicon, ele roda na GPU integrada via Metal, então o upgrade que permite carregar modelos maiores é ter mais memória unificada. Nos Macs Intel, o macOS aceita certas eGPUs AMD, mas a documentação do Ollama informa que Macs Intel rodam somente na CPU. O driver TinyGPU, da Tiny Corp, aprovado pela Apple em abril de 2026, permite que eGPUs NVIDIA e AMD façam computação de IA no Apple Silicon pelo tinygrad, não pelo Ollama. Se você precisa de mais desempenho de IA local do que o seu Mac oferece, um sistema NVIDIA separado é o caminho mais direto.',
    toc: [
      { label: 'Resposta rápida', anchor: '#best-pick' },
      { label: 'Por que uma eGPU não é o upgrade do Ollama no Apple Silicon', anchor: '#comparison' },
      { label: 'Compre memória com base nos modelos que você quer', anchor: '#memory-guide' },
      { label: 'Precisa de bem mais desempenho? Compre NVIDIA', anchor: '#nvidia-path' },
      { label: 'eGPU em Macs Intel', anchor: '#intel-mac' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    intro:
      'Gabinetes eGPU conectam uma GPU externa a um notebook via Thunderbolt, USB4 ou OCuLink. Nos MacBooks Apple Silicon, o Ollama não tem como usar uma — o Ollama só acelera via Metal, a GPU integrada do Mac. É uma questão de arquitetura e software, não de preço ou disponibilidade, então esta página é uma decisão de compra, não uma lista de compras.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor eGPU para o Ollama em um MacBook?',
        answer: 'Nenhuma. O Ollama não consegue usar eGPU em nenhum Mac. No Apple Silicon, compre mais memória unificada. Em um Mac Intel, o macOS aceita certas eGPUs AMD, mas o Ollama continua na CPU. Se você precisa de muito mais desempenho de IA local, compre um sistema NVIDIA separado.',
        bullets: [
          'No Apple Silicon, o Ollama usa Metal na GPU integrada ao chip. Não há caminho para eGPU, com ou sem o driver TinyGPU.',
          'A Apple aprovou o TinyGPU em abril de 2026, permitindo que eGPUs NVIDIA/AMD façam computação de IA no Apple Silicon — mas apenas através do framework tinygrad, não do Ollama.',
          'Nos Macs Intel, o Ollama usa só a CPU. O llama.cpp compilado com Vulkan (MoltenVK) é um caminho manual, testado pela comunidade, para usar uma eGPU AMD.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon + Ollama: use a GPU Metal integrada — uma eGPU geralmente não é o upgrade que vale a pena fazer',
          'Mais memória unificada é o verdadeiro caminho de upgrade para modelos locais maiores no Apple Silicon',
          'A Apple aprovou um driver de terceiros (TinyGPU) em abril de 2026 para eGPUs de computação de IA no Apple Silicon, mas ele funciona via tinygrad, não Ollama',
          'Precisa de bem mais desempenho de IA local do que um Mac oferece? Um sistema NVIDIA separado é o melhor investimento',
          'Tem um Mac Intel? O macOS aceita certas eGPUs AMD, mas o Ollama usa a CPU nele; para aproveitar a eGPU é preciso outra ferramenta, como o llama.cpp',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Resposta rápida',
        content: [
          '<strong>Não compre uma eGPU para o Ollama em nenhum Mac: no Apple Silicon, compre mais memória unificada; nos Macs Intel, o Ollama roda somente na CPU.</strong> Se a sua prioridade passar de "um MacBook que também roda IA local" para "desempenho máximo de IA local", um sistema NVIDIA separado é a melhor compra. Se você já tem um Mac Intel com eGPU AMD, pode testar o llama.cpp com Vulkan, uma configuração manual.',
        ],
        items: [
          '🍎 Melhor solução para Apple Silicon: compre mais memória unificada, não uma eGPU',
          '💰 Melhor jogada econômica: fique com seu MacBook e use sua GPU Metal integrada como está',
          '🚀 Precisa de muito mais poder de GPU? Compre um sistema NVIDIA separado',
          '⚠️ Tem um Mac Intel? A eGPU funciona com o macOS, mas não com o Ollama',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32GB+',
            productCategory: 'laptop',
            label: 'Ver preços de MacBooks com bastante memória',
          },
          {
            url: 'https://www.amazon.com.br/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'Ver preços do Mac Studio',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Por que uma eGPU não é o upgrade do Ollama no Apple Silicon',
        content: [
          'No Apple Silicon, a GPU compartilha a mesma RAM física que a CPU (memória unificada), e o Ollama só envia inferência para essa GPU integrada via Metal. Não há um pool de VRAM separado para expandir com uma placa externa, e o Ollama não tem nenhum caminho de aceleração NVIDIA/AMD no macOS como tem no Windows e no Linux.',
          'Isso mudou um pouco em abril de 2026: a Apple aprovou o TinyGPU, uma extensão DriverKit de terceiros da Tiny Corp (a equipe por trás do tinygrad) que permite que uma eGPU NVIDIA (Ampere ou mais recente) ou AMD (RDNA3 ou mais recente) faça computação de IA no Apple Silicon via Thunderbolt ou USB4, sem desativar a System Integrity Protection. É apenas computação — sem aceleração de jogos, sem saída de vídeo, sem suporte à API Metal — e só funciona através do framework tinygrad (`DEV=NV` ou `DEV=AMD`). O Ollama não usa tinygrad, então isso não dá ao Ollama um caminho de eGPU; importa principalmente para desenvolvedores que já trabalham com tinygrad.',
          'Para quem usa especificamente o Ollama, um gabinete eGPU, uma GPU e uma fonte são dinheiro e trabalho gastos em um hardware que o Ollama não vai usar no macOS. Mais memória unificada é mais simples e não exige configuração extra.',
        ],
        columns: ['Restrição', 'MacBook Apple Silicon', 'Notebook Linux com TB4/OCuLink'],
        rows: [
          {
            'Restrição': 'Aceleração eGPU para Ollama',
            'MacBook Apple Silicon': 'Sem caminho — só Metal',
            'Notebook Linux com TB4/OCuLink': 'Funciona com CUDA ou ROCm',
          },
          {
            'Restrição': 'Qualquer caminho de eGPU de computação de IA',
            'MacBook Apple Silicon': 'TinyGPU (só tinygrad, desde abr. 2026)',
            'Notebook Linux com TB4/OCuLink': 'Drivers NVIDIA/AMD nativos',
          },
          {
            'Restrição': 'Arquitetura de memória',
            'MacBook Apple Silicon': 'Somente Unified Memory',
            'Notebook Linux com TB4/OCuLink': 'VRAM discreta na eGPU',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: 'Compre memória com base nos modelos que você quer',
        content: [
          'Para LLMs locais no Apple Silicon, a capacidade de memória unificada determina quais modelos você consegue carregar — a velocidade da GPU só determina a rapidez de um modelo que já cabe.',
          'A atualização dos Macs de mesa em agosto de 2026 definiu estes preços iniciais nos EUA: Mac mini por $899 (M6, até 32 GB) ou $1,699 (M5 Pro, até 64 GB), e Mac Studio por $2,499 (M5 Max, até 128 GB) ou $5,499 (M5 Ultra, até 512 GB). Entre os notebooks, a Apple oferece o MacBook Pro com M5 Max com até 128 GB. A memória não pode ser ampliada depois da compra.',
        ],
        columns: ['Memória unificada', 'Veredito'],
        rows: [
          { 'Memória unificada': '16 GB', 'Veredito': '🟡 Só modelos pequenos' },
          { 'Memória unificada': '24 GB', 'Veredito': '🟢 Folga bem melhor' },
          { 'Memória unificada': '32 GB', 'Veredito': '🟢 Configuração portátil forte' },
          { 'Memória unificada': '48 GB+', 'Veredito': '🚀 Folga de modelo bem maior' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: 'Precisa de bem mais desempenho? Compre um sistema NVIDIA separado',
        content: [
          'Se sua prioridade mudar de "um MacBook que também cuida de IA local" para "desempenho máximo de IA local", compre uma máquina NVIDIA separada em vez de tentar acoplar poder de GPU a um Mac. O Ollama suporta GPUs NVIDIA das séries RTX 30, 40 e 50 (e mais recentes) via CUDA, o que te dá VRAM dedicada, uma seleção de hardware bem mais ampla e uma capacidade de upgrade direta que nenhum Mac oferece.',
          'É uma separação limpa, não um compromisso: mantenha o MacBook para portabilidade e uso do dia a dia, e use o sistema NVIDIA para as cargas de IA local que realmente precisam desse poder extra.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=RTX+4070+placa+de+video+desktop',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'Ver preços de GPUs NVIDIA RTX',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Macs Intel aceitam eGPUs AMD, mas o Ollama não as usa',
        content: [
          'A Apple exige um processador Intel para usar eGPU. A página de suporte cita Macs Intel com Thunderbolt 3, macOS High Sierra 10.13.4 ou posterior e placas AMD Radeon específicas, como RX 580, RX 5700 XT e RX 6800 XT. Placas NVIDIA não estão na lista. O macOS Tahoe 26 é a última versão principal do macOS para Macs Intel.',
          'A documentação do Ollama para macOS informa que Macs Intel (x86) rodam somente na CPU, portanto uma eGPU não acelera o Ollama. O llama.cpp documenta uma compilação com Vulkan para macOS via MoltenVK, e usuários da comunidade relatam rodar modelos assim em GPUs AMD de Macs Intel, inclusive via eGPU. Você precisa compilar por conta própria, e os resultados variam conforme a placa e as opções de compilação.',
          'Se você está comprando um Mac hoje especificamente para IA local, compre Apple Silicon e priorize memória unificada em vez disso — não compre um Mac Intel para esse uso.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre eGPUs e MacBooks',
        faqs: [
          {
            q: 'Por que meu MacBook Apple Silicon não suporta uma eGPU para o Ollama?',
            a: 'No Apple Silicon, o Ollama envia o trabalho de GPU para a GPU integrada do chip via Metal, e o suporte da Apple a eGPU exige um Mac Intel. O driver TinyGPU, da Tiny Corp, aprovado pela Apple em abril de 2026, permite que eGPUs façam computação de IA no Apple Silicon, mas a documentação descreve o uso com o tinygrad, não com o Ollama.',
          },
          {
            q: 'Qual é a melhor placa de vídeo para um MacBook Pro?',
            a: 'Para um MacBook Pro Apple Silicon, não existe uma placa de vídeo atualizável ou externa no sentido tradicional — a GPU está integrada ao chip, e é exatamente ela que o Ollama, o LM Studio e o llama.cpp já aceleram via Metal. O "upgrade" de verdade é comprar uma configuração de MacBook Pro com mais memória unificada, não uma placa de vídeo separada.',
          },
          {
            q: 'Posso adicionar uma GPU externa a um iMac?',
            a: 'Depende do iMac. iMacs Intel com Thunderbolt 3 aceitam no macOS as eGPUs AMD da lista, mas o Ollama continua na CPU. iMacs com Apple Silicon não aceitam eGPU no macOS para gráficos; o TinyGPU adiciona uso apenas de computação pelo tinygrad, que o Ollama não utiliza.',
          },
          {
            q: 'Posso usar uma eGPU com o Ollama em um MacBook Intel?',
            a: 'A eGPU pode funcionar com o macOS, mas o Ollama não vai usá-la: a documentação dele informa que Macs Intel rodam somente na CPU. A alternativa é compilar o llama.cpp com o backend Vulkan via MoltenVK e rodar os modelos em uma placa AMD compatível. É uma configuração manual que usuários da comunidade relatam funcionar, com resultados que variam conforme a placa.',
          },
          {
            q: 'Qual é a forma mais rápida de acelerar o Ollama em um MacBook?',
            a: 'Para ganhar velocidade, use um modelo menor ou uma quantização menor que caiba com folga na memória. Para rodar modelos maiores, você precisa de um Mac com mais memória unificada, escolhida na compra; a Apple oferece o MacBook Pro com M5 Max com até 128 GB. Não existe acelerador externo para o Ollama no Mac.',
          },
          {
            q: 'eGPUs funcionam para Ollama em notebooks Linux?',
            a: 'Sim. Um notebook Linux com Thunderbolt 4 ou OCuLink pode conectar uma GPU desktop NVIDIA ou AMD e executar o Ollama via CUDA ou ROCm. O desempenho é limitado pela largura de banda do Thunderbolt 4 (40 Gbps), mas funciona — esse é o equivalente não Apple da configuração de eGPU que muitas vezes é perguntada para Macs.',
          },
          {
            q: 'Qual é a melhor eGPU para um MacBook Pro 16 básico?',
            a: 'Primeiro confira o chip no menu Apple > Sobre Este Mac. Em um MacBook Pro de 16 polegadas com Apple Silicon, nenhuma eGPU funciona com o Ollama. No modelo Intel de 2019, o macOS aceita as placas AMD da lista da Apple, como a Radeon RX 6800 XT, mas o Ollama continua na CPU, então não compensa comprar uma eGPU só para o Ollama.',
          },
          {
            q: 'Um Mac mini ou Mac Studio pode usar eGPU para LLMs locais?',
            a: 'Com o Ollama, não. Mac mini e Mac Studio com Apple Silicon rodam o Ollama na GPU integrada. O TinyGPU permite conectar uma eGPU apenas para computação com o tinygrad. Para modelos maiores, escolha mais memória na compra: a Apple oferece até 64 GB no Mac mini com M5 Pro e até 512 GB no Mac Studio com M5 Ultra.',
          },
          {
            q: 'O que é o TinyGPU e o que ele exige?',
            a: 'O TinyGPU é um aplicativo de driver da Tiny Corp que permite ao tinygrad usar no macOS uma eGPU AMD (RDNA3 ou mais nova) ou NVIDIA (Ampere ou mais nova). A documentação pede macOS 13.0 ou posterior e uma porta USB4 ou Thunderbolt. Você aprova uma extensão de driver nos Ajustes do Sistema e instala um compilador; o da NVIDIA precisa do Docker Desktop.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Suporte da Apple: usar um processador gráfico externo com o Mac (em inglês)](https://support.apple.com/en-us/102363)',
          '[Documentação do Ollama: requisitos no macOS](https://docs.ollama.com/macos)',
          '[Documentação do Ollama: suporte a GPU](https://docs.ollama.com/gpu)',
          '[Documentação do tinygrad: TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[Documentação de compilação do llama.cpp (Vulkan no macOS)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[Relato da comunidade: llama.cpp em um MacBook Pro Intel com eGPU](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple: especificações do MacBook Pro](https://www.apple.com/macbook-pro/specs/)',
          '[Apple: especificações do Mac mini](https://www.apple.com/mac-mini/specs/)',
          '[Apple: especificações do Mac Studio](https://www.apple.com/mac-studio/specs/)',
          '[heise: Tiny Corp anuncia que a Apple aprovou seu driver de eGPU (em inglês)](https://heise.de/-11246984)',
          '[MacRumors: macOS Tahoe é a última atualização para Macs Intel (em inglês)](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom: novos Mac mini e Mac Studio (em inglês)](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[O Mac Mini M4 é bom para LLMs locais?](/pt/prompt-bites/mac-mini-m4-local-llm) — o equivalente desktop com a mesma arquitetura',
          '[Guia de compra de GPU para LLMs locais 2026](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) — para o caminho do sistema NVIDIA separado',
          '[Melhor notebook IA econômico por menos de $1.000](/pt/prompt-bites/best-budget-ai-laptop-under-1000) — alternativas não Apple na faixa de entrada',
          '[Melhor mini PC para LLM local](/pt/prompt-bites/best-mini-pc-for-local-llm) — mini PCs desktop vs Unified Memory do MacBook',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-egpu-ollama-macbook-overview-hero-ko.webp',
    title: 'Mac eGPU와 Ollama: 애플 실리콘·인텔 (2026)',
    seoTitle: 'Mac eGPU와 Ollama: 애플 실리콘·인텔 (2026)',
    metaDescription: 'Mac에서 Ollama는 eGPU를 사용하지 못합니다. Apple Silicon은 내장 GPU로, Intel Mac은 CPU로만 동작합니다. TinyGPU의 변화와 대안을 정리합니다.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-11',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon MacBook', 'TinyGPU driver', 'NVIDIA RTX GPU', 'Mac mini M6/M5 Pro', 'Mac Studio M5 Max/M5 Ultra'],
    educationalLevel: 'Intermediate',
    audience: 'Ollama 가속을 위해 eGPU를 고려하는 MacBook 사용자',
    affiliateDisclosure: true,
    siblingBites: ['mac-mini-m4-local-llm', 'best-budget-ai-laptop-under-1000'],
    is_living_page: false,
    readTime: '3분 분량',
    leadAnswerBlock:
      'Mac에서 Ollama는 eGPU를 사용할 수 없습니다. Apple Silicon에서는 Metal을 통해 내장 GPU에서 실행되므로, 더 큰 모델을 불러오려면 통합 메모리를 늘려야 합니다. Intel Mac에서는 macOS가 일부 AMD eGPU를 지원하지만, Ollama 공식 문서는 Intel Mac을 CPU 전용으로 안내합니다. 2026년 4월 Apple이 승인한 Tiny Corp의 TinyGPU 드라이버를 쓰면 NVIDIA와 AMD eGPU로 Apple Silicon에서 AI 연산을 할 수 있지만, 이는 tinygrad를 통한 것이며 Ollama는 해당되지 않습니다. 현재 Mac보다 높은 로컬 AI 성능이 필요하다면 별도의 NVIDIA GPU 시스템이 더 확실한 방법입니다.',
    toc: [
      { label: '빠른 답변', anchor: '#best-pick' },
      { label: '왜 eGPU가 Apple Silicon에서 Ollama의 업그레이드가 아닌가', anchor: '#comparison' },
      { label: '원하는 모델에 맞춰 메모리를 구입하세요', anchor: '#memory-guide' },
      { label: '훨씬 더 강력한 성능이 필요하다면? NVIDIA를 구입하세요', anchor: '#nvidia-path' },
      { label: 'Intel Mac의 eGPU', anchor: '#intel-mac' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    intro:
      'eGPU 인클로저는 Thunderbolt, USB4, 또는 OCuLink를 통해 외부 GPU를 노트북에 연결합니다. Apple Silicon MacBook에서는 Ollama가 이를 사용할 방법이 없습니다 — Ollama는 Mac에 내장된 GPU인 Metal을 통해서만 가속됩니다. 이는 가격이나 재고의 문제가 아니라 아키텍처와 소프트웨어의 문제이므로, 이 페이지는 쇼핑 목록이 아니라 구매 결정을 위한 것입니다.',
    quickAnswerTop: {
      ko: {
        question: 'MacBook에서 Ollama에 가장 좋은 eGPU는 무엇입니까?',
        answer: '없습니다. 어떤 Mac에서도 Ollama는 eGPU를 사용할 수 없습니다. Apple Silicon이라면 통합 메모리를 더 구매하십시오. Intel Mac은 macOS가 일부 AMD eGPU를 지원하지만 Ollama는 계속 CPU로 실행됩니다. 훨씬 높은 로컬 AI 성능이 필요하다면 별도의 NVIDIA GPU 시스템을 구매하십시오.',
        bullets: [
          'Apple Silicon의 Ollama는 칩에 내장된 GPU를 Metal로 사용합니다. TinyGPU 드라이버가 있어도 eGPU는 사용할 수 없습니다.',
          'Apple은 2026년 4월에 TinyGPU를 승인하여 NVIDIA/AMD eGPU가 Apple Silicon에서 AI 연산을 수행할 수 있게 했지만, 이는 tinygrad 프레임워크를 통해서만 가능하며 Ollama를 통해서는 불가능합니다.',
          'Intel Mac에서 Ollama는 CPU만 사용합니다. Vulkan(MoltenVK)으로 빌드한 llama.cpp는 AMD eGPU를 쓰는 수동 방법이며, 커뮤니티에서 동작이 보고되었습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Apple Silicon + Ollama: 내장된 Metal GPU를 사용하십시오 — eGPU는 보통 구입해야 할 업그레이드가 아닙니다',
          'Apple Silicon에서 더 큰 로컬 모델을 실행하기 위한 진짜 업그레이드 경로는 통합 메모리를 늘리는 것입니다',
          'Apple은 2026년 4월에 Apple Silicon용 AI 연산 eGPU를 위한 서드파티 드라이버(TinyGPU)를 승인했지만, 이는 Ollama가 아닌 tinygrad를 통해 작동합니다',
          'Mac이 제공하는 것보다 훨씬 더 많은 로컬 AI 성능이 필요합니까? 별도의 NVIDIA GPU 시스템이 더 나은 투자입니다',
          'Intel Mac이라면 macOS가 일부 AMD eGPU를 지원하지만 Ollama는 CPU로 실행됩니다. eGPU를 활용하려면 llama.cpp 같은 다른 도구가 필요합니다',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '빠른 답변',
        content: [
          '<strong>어떤 Mac에서도 Ollama용으로 eGPU를 구매하지 마십시오. Apple Silicon은 통합 메모리를 늘리고, Intel Mac에서는 Ollama가 CPU로만 실행됩니다.</strong> 우선순위가 "로컬 AI도 돌아가는 MacBook"에서 "로컬 AI 성능 극대화"로 바뀐다면 별도의 NVIDIA GPU 시스템이 더 나은 선택입니다. 이미 Intel Mac과 AMD eGPU가 있다면 수동 설정이 필요한 Vulkan 버전 llama.cpp를 시도할 수 있습니다.',
        ],
        items: [
          '🍎 Apple Silicon을 위한 최선의 해결책: eGPU가 아니라 더 많은 통합 메모리를 구입하십시오',
          '💰 최선의 예산 절약 방법: MacBook을 그대로 유지하고 내장된 Metal GPU를 그대로 사용하십시오',
          '🚀 훨씬 더 강력한 GPU 성능이 필요합니까? 별도의 NVIDIA GPU 시스템을 구입하십시오',
          '⚠️ Intel Mac을 사용하십니까? eGPU는 macOS에서는 동작하지만 Ollama에서는 쓸 수 없습니다',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.kr/s?k=MacBook+Pro+M4+32GB',
            productName: 'MacBook Pro M-series 32GB+',
            productCategory: 'laptop',
            label: '대용량 메모리 MacBook 가격 확인하기',
          },
          {
            url: 'https://www.amazon.co.kr/s?k=Mac+Studio+M+series',
            productName: 'Mac Studio M-series',
            productCategory: 'desktop',
            label: 'Mac Studio 가격 확인하기',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '왜 eGPU가 Apple Silicon에서 Ollama의 업그레이드가 아닌가',
        content: [
          'Apple Silicon에서는 GPU가 CPU와 동일한 물리적 RAM(통합 메모리)을 공유하며, Ollama는 Metal을 통해 이 내장 GPU에만 추론 작업을 전달합니다. 외장 카드로 확장할 수 있는 별도의 VRAM 풀이 없으며, Ollama는 Windows나 Linux에서와 달리 macOS에서 NVIDIA/AMD 가속 경로를 전혀 가지고 있지 않습니다.',
          '이는 2026년 4월에 약간 달라졌습니다. Apple은 TinyGPU를 승인했는데, 이는 tinygrad를 개발한 팀인 Tiny Corp가 만든 서드파티 DriverKit 확장 프로그램으로, System Integrity Protection을 비활성화하지 않고도 NVIDIA(Ampere 이상) 또는 AMD(RDNA3 이상) eGPU가 Thunderbolt나 USB4를 통해 Apple Silicon에서 AI 연산을 수행할 수 있게 해줍니다. 이는 순수하게 연산 전용입니다 — 게임 가속도, 디스플레이 출력도, Metal API 지원도 없으며, tinygrad 프레임워크(`DEV=NV` 또는 `DEV=AMD`)를 통해서만 작동합니다. Ollama는 tinygrad를 사용하지 않으므로, 이는 Ollama에 eGPU 경로를 제공하지 않습니다. 이는 주로 이미 tinygrad로 개발하고 있는 개발자들에게 의미가 있습니다.',
          'Ollama를 쓰려는 목적이라면 eGPU 인클로저, GPU, 전원 공급 장치는 macOS의 Ollama가 사용하지 않는 하드웨어에 돈과 노력을 들이는 셈입니다. 통합 메모리를 늘리는 편이 간단하고 추가 설정도 필요 없습니다.',
        ],
        columns: ['제한 사항', 'Apple Silicon MacBook', 'Thunderbolt 4/OCuLink Linux 노트북'],
        rows: [
          {
            '제한 사항': 'Ollama를 위한 eGPU 가속',
            'Apple Silicon MacBook': '경로 없음 — Metal만 가능',
            'Thunderbolt 4/OCuLink Linux 노트북': 'CUDA 또는 ROCm으로 작동',
          },
          {
            '제한 사항': '어떤 형태든 AI 연산 eGPU 경로',
            'Apple Silicon MacBook': 'TinyGPU (tinygrad 전용, 2026년 4월부터)',
            'Thunderbolt 4/OCuLink Linux 노트북': '네이티브 NVIDIA/AMD 드라이버',
          },
          {
            '제한 사항': '메모리 아키텍처',
            'Apple Silicon MacBook': '통합 메모리만 사용',
            'Thunderbolt 4/OCuLink Linux 노트북': 'eGPU의 별도 VRAM',
          },
        ],
      },
      memoryGuide: {
        id: 'memory-guide',
        title: '원하는 모델에 맞춰 메모리를 구입하세요',
        content: [
          'Apple Silicon에서 로컬 LLM을 실행할 때, 통합 메모리 용량이 애초에 어떤 모델을 불러올 수 있는지를 결정합니다 — GPU 속도는 불러올 수 있는 모델이 얼마나 빠르게 실행되는지만 결정합니다.',
          '2026년 8월 데스크톱 Mac 업데이트의 미국 시작 가격은 Mac mini $899(M6, 최대 32 GB) 또는 $1,699(M5 Pro, 최대 64 GB), Mac Studio $2,499(M5 Max, 최대 128 GB) 또는 $5,499(M5 Ultra, 최대 512 GB)입니다. 노트북 중에서는 M5 Max MacBook Pro가 최대 128 GB를 제공합니다. 메모리는 구매 후에 늘릴 수 없습니다.',
        ],
        columns: ['통합 메모리', '평가'],
        rows: [
          { '통합 메모리': '16 GB', '평가': '🟡 소형 모델만 가능' },
          { '통합 메모리': '24 GB', '평가': '🟢 눈에 띄게 나은 여유' },
          { '통합 메모리': '32 GB', '평가': '🟢 강력한 휴대용 구성' },
          { '통합 메모리': '48 GB 이상', '평가': '🚀 훨씬 더 많은 모델 여유' },
        ],
      },
      nvidiaPath: {
        id: 'nvidia-path',
        title: '훨씬 더 강력한 성능이 필요하다면? 별도의 NVIDIA 시스템을 구입하세요',
        content: [
          '우선순위가 "로컬 AI도 실행되는 MacBook"에서 "최대한의 로컬 AI 성능"으로 바뀐다면, Mac에 GPU 성능을 억지로 추가하려 하기보다 별도의 NVIDIA 머신을 구입하십시오. Ollama는 CUDA를 통해 RTX 30, 40, 50 시리즈(및 그 이후) NVIDIA GPU를 지원하며, 이는 전용 VRAM, 훨씬 더 넓은 하드웨어 선택지, 그리고 어떤 Mac도 제공하지 못하는 간단한 업그레이드 가능성을 제공합니다.',
          '이는 타협이 아니라 명확한 역할 분담입니다. 휴대성과 일상 사용을 위해 MacBook을 유지하고, 실제로 추가 성능이 필요한 로컬 AI 작업에는 NVIDIA 시스템을 사용하십시오.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.kr/s?k=RTX+4070+desktop+GPU',
            productName: 'NVIDIA RTX desktop GPU',
            productCategory: 'gpu',
            label: 'NVIDIA RTX GPU 가격 확인하기',
          },
        ],
      },
      intelMac: {
        id: 'intel-mac',
        title: 'Intel Mac은 AMD eGPU를 지원하지만 Ollama는 사용하지 않습니다',
        content: [
          'Apple은 eGPU 사용 조건으로 Intel 프로세서를 요구합니다. 지원 페이지에는 Thunderbolt 3를 갖춘 Intel Mac, macOS High Sierra 10.13.4 이상, 그리고 RX 580, RX 5700 XT, RX 6800 XT 같은 특정 AMD Radeon 카드가 안내되어 있습니다. NVIDIA 카드는 목록에 없습니다. macOS Tahoe 26은 Intel Mac을 지원하는 마지막 주요 macOS 버전입니다.',
          'Ollama의 macOS 문서는 Intel(x86) Mac을 CPU 전용으로 안내하므로 eGPU를 연결해도 Ollama는 빨라지지 않습니다. llama.cpp는 MoltenVK를 통한 macOS용 Vulkan 빌드를 문서화하고 있으며, 커뮤니티 사용자들은 이 방법으로 eGPU를 포함한 Intel Mac의 AMD GPU에서 모델을 실행했다고 보고합니다. 직접 컴파일해야 하며 결과는 카드와 빌드 설정에 따라 다릅니다.',
          '오늘 로컬 AI를 위해 특별히 Mac을 구입한다면, 대신 Apple Silicon을 구입하고 통합 메모리를 우선하십시오 — 이 용도를 위해 Intel Mac을 구입하지 마십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'eGPU와 MacBook에 대한 자주 묻는 질문',
        faqs: [
          {
            q: '왜 제 Apple Silicon MacBook은 Ollama를 위한 eGPU를 지원하지 않습니까?',
            a: 'Apple Silicon의 Ollama는 Metal을 통해 칩 내장 GPU로 연산을 보내며, Apple의 eGPU 지원은 Intel Mac을 요구합니다. 2026년 4월 Apple이 승인한 Tiny Corp의 TinyGPU 드라이버는 Apple Silicon에서 eGPU로 AI 연산을 할 수 있게 하지만, 문서에 설명된 용도는 tinygrad이며 Ollama가 아닙니다.',
          },
          {
            q: 'MacBook Pro에 가장 좋은 그래픽 카드는 무엇입니까?',
            a: 'Apple Silicon MacBook Pro에는 전통적인 의미의 업그레이드 가능하거나 외장형인 그래픽 카드가 존재하지 않습니다 — GPU는 칩에 내장되어 있으며, 바로 이 GPU를 Ollama, LM Studio, llama.cpp가 이미 Metal을 통해 가속에 사용하고 있습니다. 실질적인 "업그레이드"는 별도의 그래픽 카드가 아니라 더 많은 통합 메모리를 갖춘 MacBook Pro 구성을 구입하는 것입니다.',
          },
          {
            q: 'iMac에 외장 GPU를 추가할 수 있습니까?',
            a: 'iMac 종류에 따라 다릅니다. Thunderbolt 3를 갖춘 Intel iMac은 macOS에서 목록에 있는 AMD eGPU를 지원하지만 Ollama는 CPU로 실행됩니다. Apple Silicon iMac은 macOS에서 그래픽용 eGPU를 지원하지 않습니다. TinyGPU는 tinygrad를 통한 연산 전용 사용만 추가하며 Ollama는 이를 사용하지 않습니다.',
          },
          {
            q: 'Intel MacBook에서 Ollama에 eGPU를 사용할 수 있습니까?',
            a: 'eGPU는 macOS에서 동작할 수 있지만 Ollama는 사용하지 않습니다. Ollama 문서는 Intel Mac을 CPU 전용으로 안내합니다. 대안은 MoltenVK를 통한 Vulkan 백엔드로 llama.cpp를 컴파일해 지원되는 AMD 카드에서 모델을 실행하는 것입니다. 수동 설정이 필요하며, 커뮤니티에서 동작이 보고되었지만 결과는 카드마다 다릅니다.',
          },
          {
            q: 'MacBook에서 Ollama를 가장 빠르게 가속하는 방법은 무엇입니까?',
            a: '속도를 높이려면 메모리에 여유 있게 들어가는 더 작은 모델이나 더 작은 quantization을 사용하십시오. 더 큰 모델을 실행하려면 통합 메모리가 많은 Mac이 필요하며, 용량은 구매할 때 선택합니다. M5 Max MacBook Pro는 최대 128 GB입니다. Mac의 Ollama용 외장 가속기는 없습니다.',
          },
          {
            q: 'Linux 노트북에서 eGPU가 Ollama를 위해 작동합니까?',
            a: '네. Thunderbolt 4 또는 OCuLink를 갖춘 Linux 노트북은 NVIDIA 또는 AMD 데스크탑 GPU를 연결하고 CUDA 또는 ROCm을 통해 Ollama를 실행할 수 있습니다. 성능은 Thunderbolt 4 대역폭(40 Gbps)에 의해 제한되지만 작동합니다 — 이는 Mac에 대해 흔히 묻는 eGPU 구성의 비-Apple 버전이라 할 수 있습니다.',
          },
          {
            q: 'MacBook Pro 16 기본 모델에 가장 좋은 eGPU는 무엇입니까?',
            a: '먼저 Apple 메뉴의 "이 Mac에 관하여"에서 칩을 확인하십시오. Apple Silicon 16인치 MacBook Pro에서는 어떤 eGPU도 Ollama와 함께 동작하지 않습니다. 2019년 Intel 모델은 macOS가 Radeon RX 6800 XT 등 Apple 목록의 AMD 카드를 지원하지만 Ollama는 CPU로 실행되므로, Ollama만을 위해 eGPU를 살 이유는 없습니다.',
          },
          {
            q: 'Mac mini나 Mac Studio에서 로컬 LLM용으로 eGPU를 쓸 수 있습니까?',
            a: 'Ollama에서는 불가능합니다. Apple Silicon Mac mini와 Mac Studio는 내장 GPU로 Ollama를 실행합니다. TinyGPU로 연결한 eGPU는 tinygrad 연산에만 쓸 수 있습니다. 더 큰 모델을 원하면 구매 시 메모리를 늘리십시오. M5 Pro Mac mini는 최대 64 GB, M5 Ultra Mac Studio는 최대 512 GB입니다.',
          },
          {
            q: 'TinyGPU는 무엇이며 무엇이 필요합니까?',
            a: 'TinyGPU는 Tiny Corp의 드라이버 앱으로, macOS의 tinygrad가 AMD(RDNA3 이상) 또는 NVIDIA(Ampere 이상) eGPU를 사용할 수 있게 합니다. 문서상 요구 사항은 macOS 13.0 이상과 USB4 또는 Thunderbolt 포트입니다. 시스템 설정에서 드라이버 확장을 허용하고 컴파일러를 설치해야 하며, NVIDIA 컴파일러에는 Docker Desktop이 필요합니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Apple 지원: Mac에서 외장 그래픽 프로세서 사용하기(영문)](https://support.apple.com/en-us/102363)',
          '[Ollama 문서: macOS 요구 사항](https://docs.ollama.com/macos)',
          '[Ollama 문서: GPU 지원](https://docs.ollama.com/gpu)',
          '[tinygrad 문서: TinyGPU](https://docs.tinygrad.org/tinygpu/)',
          '[llama.cpp 빌드 문서(macOS Vulkan)](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)',
          '[커뮤니티 보고: eGPU를 연결한 Intel MacBook Pro의 llama.cpp](https://github.com/janosdios/llamacpp-blackmagic-egpu-vulkan)',
          '[Apple: MacBook Pro 사양](https://www.apple.com/macbook-pro/specs/)',
          '[Apple: Mac mini 사양](https://www.apple.com/mac-mini/specs/)',
          '[Apple: Mac Studio 사양](https://www.apple.com/mac-studio/specs/)',
          '[heise: Tiny Corp의 eGPU 드라이버 Apple 승인 발표 보도(영문)](https://heise.de/-11246984)',
          '[MacRumors: macOS Tahoe는 Intel Mac의 마지막 업데이트(영문)](https://www.macrumors.com/2025/06/09/intel-macs-no-more-updates/)',
          '[Apple Newsroom: 새로운 Mac mini와 Mac Studio(영문)](https://www.apple.com/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/)',
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[Mac Mini M4가 로컬 LLM에 적합합니까?](/ko/prompt-bites/mac-mini-m4-local-llm) — 동일한 아키텍처를 갖춘 데스크탑 동등 제품',
          '[2026 로컬 LLM용 GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 별도의 NVIDIA 시스템 경로를 위한 자료',
          '[1,000달러 미만의 최고의 저렴한 AI 노트북](/ko/prompt-bites/best-budget-ai-laptop-under-1000) — 엔트리 레벨의 Apple 이외 대안',
          '[로컬 LLM을 위한 최고의 미니 PC](/ko/prompt-bites/best-mini-pc-for-local-llm) — 데스크탑 미니 PC 대 MacBook 통합 메모리',
        ],
      },
    },
  },
}
