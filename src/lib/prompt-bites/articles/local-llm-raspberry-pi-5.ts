import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-en.webp',
    title: 'Can You Run a Local LLM on a Raspberry Pi 5?',
    seoTitle: 'Local LLM on Raspberry Pi 5: Ollama + AI HAT+ 2 (2026)',
    metaDescription: 'Yes, a Raspberry Pi 5 runs 1B-3B models with Ollama. Get the setup commands, tokens per second, and how the AI HAT+ 2 compared with the CPU in tests.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Hobbyists considering a Raspberry Pi 5 for a local LLM project',
    affiliateDisclosure: true,
    affiliatePage: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Yes — a Raspberry Pi 5 runs a local LLM, and Ollama is the easiest way to do it: the 8GB board handles 1B-3B models like Llama 3.2 1B, Llama 3.2 3B, or Qwen3 1.7B on its CPU alone.</strong> The official Raspberry Pi AI HAT+ 2 moves the model onto a Hailo-10H NPU with its own memory, but in independent tests it generated text more slowly than the Pi\'s CPU.',
    toc: [
      { label: 'Quick Answer', anchor: '#quick-answer' },
      { label: 'Budget Setup: Pi 5 Alone', anchor: '#best-pick' },
      { label: 'Install Ollama on the Pi 5', anchor: '#ollama-setup' },
      { label: 'Speed: Tokens per Second', anchor: '#speed' },
      { label: 'AI HAT+ 2: Offload, Not Speed', anchor: '#ai-hat' },
      { label: 'Pi 5 vs. Pi 5 + AI HAT+ 2 vs. GPU PC', anchor: '#comparison' },
      { label: 'Cooling for Sustained Inference', anchor: '#cooling' },
      { label: 'NVMe Storage for an Always-On Server', anchor: '#storage' },
      { label: 'What Can You Actually Build?', anchor: '#what-can-build' },
      { label: 'Bottom Line', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
      { label: 'Sources', anchor: '#sources' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Can you run a local LLM on a Raspberry Pi 5?',
        answer: 'Yes. The Pi 5 (8GB) runs 1B-3B models via Ollama or llama.cpp on its CPU alone, which is about the practical range. The official Raspberry Pi AI HAT+ 2 (Hailo-10H NPU) takes that work off the CPU through its own Hailo Ollama server, but independent tests found it slower than the CPU for LLM text generation.',
        bullets: [
          'Best budget setup: Pi 5 8GB + active cooling — the cheapest way to experiment with tiny models.',
          'AI HAT+ 2: runs the model on its own NPU and 8GB of RAM, freeing the Pi; in independent tests it was not faster for LLMs.',
          'Pi-alone model range: roughly 1B-3B parameters at Q4 — do not expect desktop-GPU speed.',
          'Best use: a private always-on assistant, home automation, or offline experimentation — not a fast daily chatbot.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: 'Check current price',
        label: 'Check Raspberry Pi 5 8GB price',
      },
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: 'Check current price',
        label: 'Check Raspberry Pi AI HAT+ 2 price',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Yes — the 8GB Raspberry Pi 5 runs 1B-3B models via Ollama or llama.cpp on its CPU alone',
          'The official Raspberry Pi AI HAT+ 2 adds a Hailo-10H NPU with its own Hailo Ollama server, but independent tests found it slower than the Pi 5 CPU for LLMs',
          'Buy the 8GB configuration — 4GB leaves too little headroom for a model plus the OS',
          'Active cooling is worth adding for any sustained inference workload, not just brief tests',
          'Best use: a private always-on assistant, home automation, or offline experimentation — not a fast daily chatbot',
          'For serious 7B+ local LLM work, a GPU PC or mini PC will outperform any Pi 5 configuration',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A Raspberry Pi 5 runs local LLMs in the 1B-3B parameter range via Ollama on its CPU; the Raspberry Pi AI HAT+ 2 can take over that work on a Hailo-10H NPU, although independent tests did not find it faster.',
          },
          {
            type: 'plain-terms',
            text: 'In plain terms: a Pi 5 can run small AI models at a modest pace. The AI HAT+ 2 add-on lets the rest of the Pi stay free while a model runs, but in the tests cited here it did not generate text any faster.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Budget Setup: Raspberry Pi 5 Alone',
        content: [
          '<strong>A bare Raspberry Pi 5 (8GB) runs 1B-3B parameter models at Q4 quantization through Ollama or llama.cpp — models like Llama 3.2 1B, Llama 3.2 3B, or Qwen3 1.7B.</strong> Everything runs on the quad-core CPU: the Pi 5\'s integrated VideoCore GPU is not a practical llama.cpp accelerator, so there is no meaningful GPU speedup on the bare board.',
          'In <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software\'s January 2026 test</a>, Ollama on the CPU of a Compute Module 5 produced about 9-12 tokens per second with 1.5B models and about 4.8 with Llama 3.2 3B — much slower than a desktop GPU, but usable for short queries and experiments.',
          'Best for: offline assistants for simple queries, Home Assistant experiments, automation scripts, and learning how local inference works. Buy the 8GB configuration — the 4GB model leaves too little headroom for a model plus Raspberry Pi OS.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: 'Check current price',
            label: 'Check Raspberry Pi 5 8GB price',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'How to Install Ollama on a Raspberry Pi 5',
        content: [
          '<strong>Install Ollama on 64-bit Raspberry Pi OS with the <a href="https://docs.ollama.com/linux">official Linux install script</a>, then start a small model with one command.</strong> The first run downloads the model: <a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b is about 1.3 GB and llama3.2:3b about 2.0 GB</a>, and <a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b about 1.4 GB</a>. The --verbose flag prints the eval rate, which is your tokens per second.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'How Many Tokens per Second Does a Pi 5 Reach?',
        content: [
          '<strong>Expect roughly 9-12 tokens per second with 1.5B models and under 5 with a 3B model on the CPU.</strong> These are third-party figures from <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>, not our measurements: the CPU runs used a Compute Module 5 (same processor as the Pi 5), the NPU runs a Pi 5 2GB with AI HAT+ 2. The reviewer notes the NPU figures may include prompt processing, so they could be slightly low. <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> also found the CPU of an 8GB Pi 5 faster in most of his tests.',
        ],
        columns: ['Model', 'Pi CPU (CM5)', 'AI HAT+ 2'],
        rows: [
          { 'Model': 'DeepSeek-R1 1.5B', 'Pi CPU (CM5)': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { 'Model': 'Qwen2 1.5B', 'Pi CPU (CM5)': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { 'Model': 'Qwen2.5 1.5B', 'Pi CPU (CM5)': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { 'Model': 'Qwen2.5-Coder 1.5B', 'Pi CPU (CM5)': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { 'Model': 'Llama 3.2 3B', 'Pi CPU (CM5)': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2: Frees the CPU, Not Faster in LLM Tests',
        content: [
          '<strong>The official Raspberry Pi AI HAT+ 2 adds a Hailo-10H NPU and 8GB of dedicated memory to a Pi 5, so a model can run without using the Pi\'s own CPU and RAM much.</strong> <a href="https://www.raspberrypi.com/documentation/computers/ai.html">Raspberry Pi\'s documentation</a> covers LLMs on it through a Hailo Ollama server that you can query over the network or from a browser-based chat UI.',
          'Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">rates it at 40 TOPS (INT4)</a> and listed five models of 1B-1.5B parameters at launch. <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">Hailo\'s model list</a> now also includes Qwen3 1.7B, Gemma 4 E2B and Qwen3 4B; Hailo reports about 2 tokens per second for the 4B model.',
          'Buy it if you want the CPU free for other jobs, such as camera and vision workloads, and are comfortable with a young software stack. Raspberry Pi launched it in January 2026. If you only want faster chat answers, skip it.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: 'Check current price',
            label: 'Check Raspberry Pi AI HAT+ 2 price',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 vs. Pi 5 + AI HAT+ 2 vs. a GPU PC',
        content: [
          '<strong>A GPU PC wins clearly on model size and speed; the AI HAT+ 2 mainly changes where a small model runs; in the cited tests it did not add speed.</strong>',
        ],
        columns: ['Setup', 'Local-AI capability', 'Best for'],
        rows: [
          { Setup: 'Pi 5 alone', 'Local-AI capability': '1B-3B models, CPU only', 'Best for': 'Cheapest experiment, learning' },
          { Setup: 'Pi 5 + AI HAT+ 2', 'Local-AI capability': 'Small models on a separate NPU', 'Best for': 'Keeping the CPU free, vision projects' },
          { Setup: 'GPU PC / mini PC', 'Local-AI capability': '7B+ models, much faster', 'Best for': 'Serious daily-driver local LLM use' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: 'Cooling for Sustained Inference',
        content: [
          'Sustained CPU- or NPU-heavy inference runs hotter than casual Pi use — the official Raspberry Pi Active Cooler (a clip-on heatsink with a temperature-controlled fan) is a cheap, well-documented addition if you plan to run inference for extended periods rather than brief tests.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: 'Check current price',
            label: 'Check Raspberry Pi 5 Active Cooler price',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: 'NVMe Storage for an Always-On Server',
        content: [
          'If the Pi becomes an always-on local-AI server, NVMe storage via the official Raspberry Pi M.2 HAT+ (which uses the Pi 5\'s PCIe interface) is more reliable under sustained read/write load than a microSD card — worth adding once you move past casual testing.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: 'Check current price',
            label: 'Check Raspberry Pi M.2 HAT+ price',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: 'What Can You Actually Build?',
        content: [
          'A Pi 5 local-LLM setup fits private home-assistant experiments, home-automation integrations (see our guide to <a href="/power-local-llm/build-local-voice-assistant">building a local voice assistant</a> for realistic latency expectations on Pi-class hardware), simple document classification, and always-on offline services that do not need fast responses.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Bottom Line',
        content: [
          '<strong>Simplest: a bare Pi 5 8GB for 1B-3B models and experimentation.</strong> Add the AI HAT+ 2 only if the CPU has to stay free for other work such as vision. Best performance overall: a GPU PC or a <a href="/local-llms/best-mini-pcs-local-llm">mini PC built for local LLMs</a> — for 7B+ models, no Pi configuration comes close.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does the Raspberry Pi 5 need active cooling for LLM inference?',
            a: 'Yes, for sustained workloads. Sustained CPU- or NPU-heavy inference runs the Pi 5 warmer than casual use, and the official Active Cooler is a cheap, worthwhile addition if you plan to run inference for extended periods rather than brief tests.',
          },
          {
            q: 'Does the Raspberry Pi AI HAT+ 2 actually support LLMs?',
            a: 'Yes, according to Raspberry Pi\'s own documentation. The Hailo-10H NPU runs a set of small models from the Hailo GenAI Model Zoo through a Hailo Ollama server, accessible via API calls or a browser-based chat UI.',
          },
          {
            q: 'Is Ollama the best way to run an LLM on a Raspberry Pi 5?',
            a: 'Ollama is the simplest option for CPU-only inference on the bare Pi 5. llama.cpp gives more manual control over quantization and build flags. The AI HAT+ 2 uses its own separate Hailo Ollama server rather than the standard Ollama CPU path.',
          },
          {
            q: 'Is a Raspberry Pi 5 good for a voice assistant with a local LLM?',
            a: 'Only with a very small model and realistic latency expectations — see our guide to <a href="/power-local-llm/build-local-voice-assistant">building a local voice assistant</a>, which covers the CPU-only Pi 5 as one of several hardware tiers alongside faster mini PC, GPU, and Mac options.',
          },
          {
            q: 'What is the minimum RAM for any local LLM on a Pi 5?',
            a: 'The 8GB configuration is the practical minimum for a comfortable experience. The 4GB configuration can technically load a 1B model but leaves very little headroom for anything else running on the device.',
          },
          {
            q: 'What is the best LLM for a Raspberry Pi 5?',
            a: 'Start with Llama 3.2 1B or Qwen3 1.7B if response speed matters, and try Llama 3.2 3B if you prefer a larger model and can wait: in CNX Software\'s CPU test on a Compute Module 5 it ran at about 4.8 tokens per second, against roughly 9-12 for 1.5B models.',
          },
          {
            q: 'Is the AI HAT+ 2 faster than the Raspberry Pi 5 CPU for LLMs?',
            a: 'Not in the independent tests cited here. CNX Software measured 6.7 tokens per second on the NPU against 9.0 on the CPU of a Compute Module 5 with DeepSeek-R1 1.5B, and Jeff Geerling reported the CPU ahead in most cases. Its benefit is offloading the CPU and RAM.',
          },
          {
            q: 'Is a 16GB Raspberry Pi 5 better for local LLMs?',
            a: 'It helps with model size, not speed: 16GB leaves room for larger quantized models, but the processor is the same, and larger models answer more slowly. For 1B-3B models, 8GB is enough.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Edge AI Silicon for Local LLMs 2026](/power-local-llm/edge-ai-hardware-for-local-llms) -- What actually fits in a shipping product: power budget, thermal design, joules per token, not desktop tokens/sec.',
          '[Best Local LLM for 6 GB VRAM](/prompt-bites/best-local-llm-6gb-vram) — a genuinely practical low-budget GPU alternative',
          '[How Much RAM Does a 7B Model Need?](/prompt-bites/how-much-ram-for-7b-model) — why 7B is a stretch for a Pi 5 CPU',
          '[Best Mini PC for an Always-On Ollama Server](/prompt-bites/best-mini-pc-for-ollama-server-always-on) — a more practical always-on alternative',
          '[Build a Local Voice Assistant](/power-local-llm/build-local-voice-assistant) — realistic latency across Pi, mini PC, and GPU hardware tiers',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Raspberry Pi documentation: AI](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi: Introducing the AI HAT+ 2](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software: AI HAT+ 2 review](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling: AI HAT+ 2](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo: model list](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Ollama documentation: Linux](https://docs.ollama.com/linux)',
          '[Ollama library: llama3.2 tags](https://ollama.com/library/llama3.2/tags)',
          '[Ollama library: qwen3 tags](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-ar.webp',
    title: 'هل يمكن تشغيل LLM محلي على جهاز Raspberry Pi 5؟',
    seoTitle: 'LLM محلي على Raspberry Pi 5: Ollama وAI HAT+ 2 (2026)',
    metaDescription: 'نعم، يشغّل Raspberry Pi 5 نماذج 1B-3B عبر Ollama. إليك أوامر التثبيت وعدد الرموز في الثانية ومقارنة AI HAT+ 2 بالمعالج في اختبارات مستقلة.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'الهواة الذين يفكرون في Raspberry Pi 5 لمشروع LLM محلي',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>نعم — يمكن لجهاز Raspberry Pi 5 تشغيل LLM محلي، وOllama هي أسهل طريقة لذلك: يتعامل اللوح بذاكرة 8GB مع نماذج 1B-3B مثل Llama 3.2 1B وLlama 3.2 3B وQwen3 1.7B باستخدام المعالج وحده.</strong> تنقل إضافة Raspberry Pi AI HAT+ 2 الرسمية النموذج إلى وحدة Hailo-10H ذات ذاكرة خاصة، لكنها كانت في اختبارات مستقلة أبطأ من معالج Pi في توليد النص.',
    toc: [
      { label: 'الإجابة السريعة', anchor: '#quick-answer' },
      { label: 'إعداد اقتصادي: Pi 5 وحده', anchor: '#best-pick' },
      { label: 'تثبيت Ollama على Pi 5', anchor: '#ollama-setup' },
      { label: 'السرعة: رموز في الثانية', anchor: '#speed' },
      { label: 'AI HAT+ 2: تخفيف الحمل لا السرعة', anchor: '#ai-hat' },
      { label: 'Pi 5 مقابل Pi 5+AI HAT+2 مقابل حاسوب بطاقة GPU', anchor: '#comparison' },
      { label: 'التبريد للاستدلال المستمر', anchor: '#cooling' },
      { label: 'تخزين NVMe لخادم دائم التشغيل', anchor: '#storage' },
      { label: 'ماذا يمكنك أن تبني فعليًا؟', anchor: '#what-can-build' },
      { label: 'الخلاصة', anchor: '#bottom-line' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
      { label: 'المصادر', anchor: '#sources' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن تشغيل LLM محلي على جهاز Raspberry Pi 5؟',
        answer: 'نعم. يشغّل Pi 5 (8GB) نماذج 1B-3B عبر Ollama أو llama.cpp على المعالج وحده، وهذا تقريبًا النطاق العملي. تتولى إضافة Raspberry Pi AI HAT+ 2 الرسمية (وحدة Hailo-10H) هذا العمل بدل المعالج عبر خادم Hailo Ollama الخاص بها، لكن اختبارات مستقلة وجدتها أبطأ من المعالج في توليد نصوص LLM.',
        bullets: [
          'أفضل إعداد اقتصادي: Pi 5 بذاكرة 8GB + تبريد نشط — أرخص طريقة لتجربة النماذج الصغيرة جدًا.',
          'AI HAT+ 2: تشغّل النموذج على وحدتها الخاصة بذاكرة 8GB وتريح الجهاز؛ لكنها لم تكن أسرع مع LLM في اختبارات مستقلة.',
          'نطاق النماذج مع Pi 5 وحده: حوالي 1B-3B معامل بدقة Q4 — لا تتوقع سرعة بطاقة GPU لسطح المكتب.',
          'أفضل استخدام: مساعد خاص دائم التشغيل، أتمتة منزلية، أو تجارب غير متصلة بالإنترنت — وليس روبوت دردشة سريع للاستخدام اليومي.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: 'تحقق من السعر الحالي',
        label: 'تحقق من سعر Raspberry Pi 5 8GB',
      },
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: 'تحقق من السعر الحالي',
        label: 'تحقق من سعر Raspberry Pi AI HAT+ 2',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'نعم — يشغّل Raspberry Pi 5 بذاكرة 8GB نماذج 1B-3B عبر Ollama أو llama.cpp باستخدام المعالج وحده',
          'تضيف Raspberry Pi AI HAT+ 2 الرسمية وحدة Hailo-10H مع خادم Hailo Ollama خاص بها، لكن اختبارات مستقلة وجدتها أبطأ من معالج Pi 5 مع LLM',
          'اشترِ التكوين بذاكرة 8GB — يترك طراز 4GB هامشًا ضئيلًا جدًا للنموذج بالإضافة إلى نظام التشغيل',
          'يستحق التبريد النشط الإضافة لأي حمل عمل استدلال مستمر، وليس فقط الاختبارات القصيرة',
          'أفضل استخدام: مساعد خاص دائم التشغيل، أتمتة منزلية، أو تجارب غير متصلة بالإنترنت — وليس روبوت دردشة سريع للاستخدام اليومي',
          'لعمل LLM محلي جاد بحجم 7B فأكثر، سيتفوق أي حاسوب بطاقة GPU أو mini PC على أي تكوين Pi 5',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يشغّل Raspberry Pi 5 نماذج LLM محلية بحجم 1B-3B معامل عبر Ollama على المعالج؛ ويمكن لإضافة Raspberry Pi AI HAT+ 2 تولي هذا العمل على وحدة Hailo-10H، وإن لم تجدها الاختبارات المستقلة أسرع.',
          },
          {
            type: 'plain-terms',
            text: 'بعبارة بسيطة: يستطيع Pi 5 تشغيل نماذج ذكاء اصطناعي صغيرة بسرعة متواضعة. تترك إضافة AI HAT+ 2 بقية الجهاز متفرغًا أثناء عمل النموذج، لكنها لم تولّد النص أسرع في الاختبارات المذكورة هنا.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'إعداد اقتصادي: Raspberry Pi 5 وحده',
        content: [
          '<strong>يشغّل جهاز Raspberry Pi 5 العاري (8GB) نماذج بمعاملات 1B-3B بتكميم Q4 عبر Ollama أو llama.cpp — نماذج مثل Llama 3.2 1B وLlama 3.2 3B وQwen3 1.7B.</strong> كل شيء يعمل على المعالج رباعي النوى: وحدة الرسومات VideoCore المدمجة في Pi 5 ليست مسرّعًا عمليًا لـ llama.cpp، لذا لا توجد زيادة سرعة تُذكر من GPU على اللوح العاري.',
          'في <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">اختبار CNX Software في يناير 2026</a> أنتج Ollama على معالج وحدة Compute Module 5 نحو 9-12 رمزًا في الثانية مع نماذج 1.5B ونحو 4.8 مع Llama 3.2 3B، وهذا أبطأ بكثير من بطاقة GPU مكتبية لكنه صالح للأسئلة القصيرة والتجارب.',
          'الأفضل لـ: مساعدين غير متصلين بالإنترنت للاستعلامات البسيطة، تجارب Home Assistant، سكربتات الأتمتة، وتعلّم كيفية عمل الاستدلال المحلي. اشترِ التكوين بذاكرة 8GB — يترك طراز 4GB هامشًا ضئيلًا جدًا للنموذج بالإضافة إلى Raspberry Pi OS.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: 'تحقق من السعر الحالي',
            label: 'تحقق من سعر Raspberry Pi 5 8GB',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'كيفية تثبيت Ollama على Raspberry Pi 5',
        content: [
          '<strong>ثبّت Ollama على نظام Raspberry Pi OS بإصدار 64 بت باستخدام <a href="https://docs.ollama.com/linux">سكربت التثبيت الرسمي لنظام Linux</a>، ثم شغّل نموذجًا صغيرًا بأمر واحد.</strong> يُنزَّل النموذج عند أول تشغيل: <a href="https://ollama.com/library/llama3.2/tags">حجم llama3.2:1b نحو 1.3 GB وحجم llama3.2:3b نحو 2.0 GB</a>، و<a href="https://ollama.com/library/qwen3/tags">حجم qwen3:1.7b نحو 1.4 GB</a>. يعرض الخيار --verbose قيمة eval rate، أي عدد الرموز في الثانية.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'ما سرعة LLM المحلي على Raspberry Pi 5؟',
        content: [
          '<strong>على المعالج، توقّع نحو 9-12 رمزًا في الثانية مع نماذج 1.5B وأقل من 5 مع نموذج 3B.</strong> هذه أرقام من <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a> وليست قياساتنا: استخدمت اختبارات المعالج وحدة Compute Module 5 (المعالج نفسه في Pi 5)، واختبارات NPU جهاز Pi 5 بذاكرة 2GB مع AI HAT+ 2. ويشير الكاتب إلى أن أرقام NPU قد تشمل معالجة الطلب فتكون أقل قليلًا من الواقع. كما وجد <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> أن معالج Pi 5 بذاكرة 8GB أسرع في معظم اختباراته.',
        ],
        columns: ['النموذج', 'معالج Pi (CM5)', 'AI HAT+ 2'],
        rows: [
          { 'النموذج': 'DeepSeek-R1 1.5B', 'معالج Pi (CM5)': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { 'النموذج': 'Qwen2 1.5B', 'معالج Pi (CM5)': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { 'النموذج': 'Qwen2.5 1.5B', 'معالج Pi (CM5)': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { 'النموذج': 'Qwen2.5-Coder 1.5B', 'معالج Pi (CM5)': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { 'النموذج': 'Llama 3.2 3B', 'معالج Pi (CM5)': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2: تريح المعالج لكنها لم تكن أسرع في الاختبارات',
        content: [
          '<strong>تضيف Raspberry Pi AI HAT+ 2 الرسمية إلى Pi 5 وحدة Hailo-10H وذاكرة مخصصة بسعة 8GB، فيعمل النموذج دون أن يشغل كثيرًا من معالج الجهاز وذاكرته.</strong> تشرح <a href="https://www.raspberrypi.com/documentation/computers/ai.html">وثائق Raspberry Pi</a> تشغيل LLM عليها عبر خادم Hailo Ollama يمكن الوصول إليه عبر الشبكة أو من واجهة دردشة في المتصفح.',
          'تذكر Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">أداءً قدره 40 TOPS (INT4)</a>، وأعلنت عند الإطلاق خمسة نماذج بحجم 1B-1.5B معامل. وتضم <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">قائمة نماذج Hailo</a> الآن أيضًا Qwen3 1.7B وGemma 4 E2B وQwen3 4B، وتذكر Hailo نحو رمزين في الثانية لنموذج 4B.',
          'اشترِها إذا أردت أن يبقى المعالج متفرغًا لمهام أخرى مثل الكاميرا والرؤية الحاسوبية، ولا يزعجك برنامج ما زال حديثًا. أطلقتها Raspberry Pi في يناير 2026. أما إذا أردت إجابات دردشة أسرع فقط فلا تحتاج إليها.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: 'تحقق من السعر الحالي',
            label: 'تحقق من سعر Raspberry Pi AI HAT+ 2',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 مقابل Pi 5 + AI HAT+ 2 مقابل حاسوب بطاقة GPU',
        content: [
          '<strong>يتفوق حاسوب بطاقة GPU بوضوح في حجم النماذج والسرعة؛ أما AI HAT+ 2 فتغيّر أساسًا مكان تشغيل النموذج الصغير، ولم تضف سرعة في الاختبارات المذكورة.</strong>',
        ],
        columns: ['الإعداد', 'قدرة الذكاء الاصطناعي المحلي', 'الأفضل لـ'],
        rows: [
          { 'الإعداد': 'Pi 5 وحده', 'قدرة الذكاء الاصطناعي المحلي': 'نماذج 1B-3B، معالج فقط', 'الأفضل لـ': 'أرخص تجربة، التعلّم' },
          { 'الإعداد': 'Pi 5 + AI HAT+ 2', 'قدرة الذكاء الاصطناعي المحلي': 'نماذج صغيرة على NPU منفصلة', 'الأفضل لـ': 'إبقاء المعالج متفرغًا ومشاريع الرؤية' },
          { 'الإعداد': 'حاسوب GPU / mini PC', 'قدرة الذكاء الاصطناعي المحلي': 'نماذج 7B فأكثر، أسرع بكثير', 'الأفضل لـ': 'استخدام LLM محلي جاد يوميًا' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: 'التبريد للاستدلال المستمر',
        content: [
          'الاستدلال المستمر المكثف على المعالج أو NPU يجعل الجهاز أدفأ من الاستخدام العادي — المبرّد النشط الرسمي من Raspberry Pi (مبدد حراري قابل للتركيب بمروحة تعمل بالتحكم الحراري) إضافة رخيصة وموثقة جيدًا إذا كنت تخطط لتشغيل الاستدلال لفترات ممتدة بدلًا من اختبارات قصيرة.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: 'تحقق من السعر الحالي',
            label: 'تحقق من سعر مبرّد Raspberry Pi 5 النشط',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: 'تخزين NVMe لخادم دائم التشغيل',
        content: [
          'إذا أصبح الجهاز خادم ذكاء اصطناعي محلي دائم التشغيل، فإن التخزين عبر NVMe باستخدام Raspberry Pi M.2 HAT+ الرسمي (الذي يستخدم واجهة PCIe في Pi 5) أكثر موثوقية تحت حمل قراءة/كتابة مستمر من بطاقة microSD — يستحق الإضافة بمجرد تجاوز الاختبار العرضي.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: 'تحقق من السعر الحالي',
            label: 'تحقق من سعر Raspberry Pi M.2 HAT+',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: 'ماذا يمكنك أن تبني فعليًا؟',
        content: [
          'يناسب إعداد LLM محلي على Pi 5 تجارب المساعد المنزلي الخاص، وتكاملات الأتمتة المنزلية (راجع دليلنا حول <a href="/power-local-llm/build-local-voice-assistant">بناء مساعد صوتي محلي</a> لمعرفة توقعات زمن استجابة واقعية على عتاد من فئة Pi)، وتصنيف المستندات البسيط، والخدمات غير المتصلة بالإنترنت الدائمة التي لا تحتاج استجابات سريعة.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'الخلاصة',
        content: [
          '<strong>الأبسط: جهاز Pi 5 بذاكرة 8GB دون إضافات لنماذج 1B-3B والتجارب.</strong> أضف AI HAT+ 2 فقط إذا وجب أن يبقى المعالج متفرغًا لمهام أخرى مثل الرؤية. أفضل أداء عمومًا: حاسوب ببطاقة GPU أو <a href="/ar/local-llms/best-mini-pcs-local-llm">mini PC مخصص لـ LLM المحلي</a> — فمع نماذج 7B فأكثر لا يقترب أي تكوين Pi.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج Raspberry Pi 5 إلى تبريد نشط لاستدلال LLM؟',
            a: 'نعم، لأحمال العمل المستمرة. الاستدلال المستمر المكثف على المعالج أو NPU يجعل Pi 5 أدفأ من الاستخدام العادي، والمبرّد النشط الرسمي إضافة رخيصة ومجدية إذا كنت تخطط لتشغيل الاستدلال لفترات ممتدة بدلًا من اختبارات قصيرة.',
          },
          {
            q: 'هل يدعم Raspberry Pi AI HAT+ 2 فعليًا نماذج LLM؟',
            a: 'نعم، وفق وثائق Raspberry Pi الرسمية. تشغّل وحدة Hailo-10H مجموعة من النماذج الصغيرة من Hailo GenAI Model Zoo عبر خادم Hailo Ollama، ويمكن استخدامه عبر API أو واجهة دردشة في المتصفح.',
          },
          {
            q: 'هل Ollama أفضل طريقة لتشغيل LLM على Raspberry Pi 5؟',
            a: 'Ollama هي الخيار الأبسط للاستدلال المعتمد على المعالج فقط على جهاز Pi 5 العاري. يمنحك llama.cpp تحكمًا يدويًا أكبر في التكميم وخيارات البناء. يستخدم AI HAT+ 2 خادم Hailo Ollama منفصلًا خاصًا به بدلًا من مسار Ollama القياسي على المعالج.',
          },
          {
            q: 'هل Raspberry Pi 5 جيد لتشغيل مساعد صوتي مع LLM محلي؟',
            a: 'فقط بنموذج صغير جدًا وتوقعات زمن استجابة واقعية — راجع دليلنا حول <a href="/power-local-llm/build-local-voice-assistant">بناء مساعد صوتي محلي</a>، الذي يغطي جهاز Pi 5 المعتمد على المعالج فقط كإحدى عدة فئات عتاد إلى جانب خيارات mini PC وGPU وMac الأسرع.',
          },
          {
            q: 'ما الحد الأدنى من RAM لأي LLM محلي على Pi 5؟',
            a: 'التكوين بذاكرة 8GB هو الحد الأدنى العملي لتجربة مريحة. يمكن لتكوين 4GB تحميل نموذج 1B تقنيًا لكنه يترك هامشًا ضئيلًا جدًا لأي شيء آخر يعمل على الجهاز.',
          },
          {
            q: 'ما أفضل LLM لجهاز Raspberry Pi 5؟',
            a: 'ابدأ بـ Llama 3.2 1B أو Qwen3 1.7B إذا كانت السرعة مهمة، وجرّب Llama 3.2 3B إذا فضّلت نموذجًا أكبر ويمكنك الانتظار: ففي اختبار المعالج لدى CNX Software على وحدة Compute Module 5 بلغ نحو 4.8 رموز في الثانية، مقابل 9-12 تقريبًا لنماذج 1.5B.',
          },
          {
            q: 'هل AI HAT+ 2 أسرع من معالج Raspberry Pi 5 مع LLM؟',
            a: 'ليس في الاختبارات المستقلة المذكورة هنا. قاست CNX Software مع DeepSeek-R1 1.5B ‏6.7 رموز في الثانية على NPU مقابل 9.0 على معالج وحدة Compute Module 5، وذكر Jeff Geerling أن المعالج تقدّم في معظم الحالات. فائدتها هي تخفيف الحمل عن المعالج والذاكرة.',
          },
          {
            q: 'هل Raspberry Pi 5 بذاكرة 16GB أفضل لنماذج LLM المحلية؟',
            a: 'يفيد في حجم النموذج لا في السرعة: تتسع 16GB لنماذج مكمَّمة أكبر، لكن المعالج نفسه، والنماذج الأكبر تجيب أبطأ. تكفي 8GB لنماذج 1B-3B.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[شرائح الذكاء الاصطناعي الطرفي للنماذج المحلية 2026](/ar/power-local-llm/edge-ai-hardware-for-local-llms) -- ما الذي يناسب فعليا منتجا يشحن بالجملة: ميزانية الطاقة والتصميم الحراري والجول لكل رمز.',
          '[أفضل LLM محلي لذاكرة VRAM سعة 6 GB](/prompt-bites/best-local-llm-6gb-vram) — بديل GPU بميزانية منخفضة عملي فعليًا',
          '[كم RAM يحتاجه نموذج 7B؟](/prompt-bites/how-much-ram-for-7b-model) — لماذا يُعد 7B ثقيلًا على معالج Pi 5',
          '[أفضل جهاز mini PC لخادم Ollama دائم التشغيل](/prompt-bites/best-mini-pc-for-ollama-server-always-on) — بديل دائم التشغيل أكثر عملية',
          '[بناء مساعد صوتي محلي](/power-local-llm/build-local-voice-assistant) — زمن استجابة واقعي عبر فئات عتاد Pi وmini PC وGPU',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[وثائق Raspberry Pi: الذكاء الاصطناعي (بالإنجليزية)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi: الإعلان عن AI HAT+ 2 (بالإنجليزية)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software: مراجعة AI HAT+ 2 (بالإنجليزية)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling: ‏AI HAT+ 2 (بالإنجليزية)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo: قائمة النماذج](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[وثائق Ollama: ‏Linux](https://docs.ollama.com/linux)',
          '[مكتبة Ollama: وسوم llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[مكتبة Ollama: وسوم qwen3](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-de.webp',
    title: 'Kann man ein lokales LLM auf einem Raspberry Pi 5 betreiben?',
    seoTitle: 'Lokales LLM auf Raspberry Pi 5: Ollama + AI HAT+ 2 (2026)',
    metaDescription: 'Ja, der Raspberry Pi 5 betreibt 1B-3B-Modelle mit Ollama. Mit Installationsbefehlen, Tokens pro Sekunde und dem AI HAT+ 2 im Vergleich zur CPU.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Hobbyisten, die einen Raspberry Pi 5 für ein lokales LLM-Projekt in Betracht ziehen',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Ja — ein Raspberry Pi 5 betreibt ein lokales LLM, und Ollama ist der einfachste Weg dahin: Das 8-GB-Board bewältigt 1B-3B-Modelle wie Llama 3.2 1B, Llama 3.2 3B oder Qwen3 1.7B allein auf der CPU.</strong> Der offizielle Raspberry Pi AI HAT+ 2 verlagert das Modell auf eine Hailo-10H-NPU mit eigenem Speicher, erzeugte in unabhängigen Tests aber langsamer Text als die CPU des Pi.',
    toc: [
      { label: 'Schnelle Antwort', anchor: '#quick-answer' },
      { label: 'Budget-Setup: Nur der Pi 5', anchor: '#best-pick' },
      { label: 'Ollama auf dem Pi 5 installieren', anchor: '#ollama-setup' },
      { label: 'Tempo: Tokens pro Sekunde', anchor: '#speed' },
      { label: 'AI HAT+ 2: Entlastung statt Tempo', anchor: '#ai-hat' },
      { label: 'Pi 5 vs. Pi 5 + AI HAT+ 2 vs. GPU-PC', anchor: '#comparison' },
      { label: 'Kühlung für Dauerbetrieb', anchor: '#cooling' },
      { label: 'NVMe-Speicher für den Dauerbetrieb', anchor: '#storage' },
      { label: 'Was kann man wirklich damit bauen?', anchor: '#what-can-build' },
      { label: 'Fazit', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
      { label: 'Quellen', anchor: '#sources' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Kann man ein lokales LLM auf einem Raspberry Pi 5 betreiben?',
        answer: 'Ja. Der Pi 5 (8 GB) betreibt 1B-3B-Modelle über Ollama oder llama.cpp allein auf der CPU — das ist etwa der praktische Bereich. Der offizielle Raspberry Pi AI HAT+ 2 (Hailo-10H-NPU) nimmt der CPU diese Arbeit über einen eigenen Hailo-Ollama-Server ab, war in unabhängigen Tests bei der LLM-Textausgabe aber langsamer als die CPU.',
        bullets: [
          'Bestes Budget-Setup: Pi 5 8 GB + aktive Kühlung — der günstigste Weg, mit winzigen Modellen zu experimentieren.',
          'AI HAT+ 2: führt das Modell auf eigener NPU mit 8 GB RAM aus und entlastet den Pi; in unabhängigen Tests war er bei LLMs nicht schneller.',
          'Modellbereich nur mit Pi 5: etwa 1B-3B Parameter bei Q4 — keine Desktop-GPU-Geschwindigkeit erwarten.',
          'Bester Einsatz: ein privater Dauer-Assistent, Hausautomation oder Offline-Experimente — kein schneller Alltags-Chatbot.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.de/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: 'Aktuellen Preis prüfen',
        label: 'Raspberry Pi 5 8GB Preis prüfen',
      },
      {
        url: 'https://www.amazon.de/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: 'Aktuellen Preis prüfen',
        label: 'Raspberry Pi AI HAT+ 2 Preis prüfen',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ja — der Raspberry Pi 5 mit 8 GB betreibt 1B-3B-Modelle über Ollama oder llama.cpp allein auf der CPU',
          'Der offizielle Raspberry Pi AI HAT+ 2 bringt eine Hailo-10H-NPU mit eigenem Hailo-Ollama-Server mit, war in unabhängigen Tests bei LLMs aber langsamer als die Pi-5-CPU',
          'Kaufen Sie die 8-GB-Konfiguration — 4 GB lässt zu wenig Reserve für Modell plus Betriebssystem',
          'Aktive Kühlung lohnt sich bei jeder dauerhaften Inferenz-Last, nicht nur bei kurzen Tests',
          'Bester Einsatz: ein privater Dauer-Assistent, Hausautomation oder Offline-Experimente — kein schneller Alltags-Chatbot',
          'Für ernsthafte 7B+-Arbeit mit lokalen LLMs schlägt jeder GPU-PC oder Mini-PC jede Pi-5-Konfiguration',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein Raspberry Pi 5 betreibt lokale LLMs mit 1B-3B Parametern über Ollama auf der CPU; der Raspberry Pi AI HAT+ 2 kann diese Arbeit auf eine Hailo-10H-NPU verlagern, war in unabhängigen Tests aber nicht schneller.',
          },
          {
            type: 'plain-terms',
            text: 'Einfach gesagt: Ein Pi 5 kann kleine KI-Modelle in gemächlichem Tempo ausführen. Mit dem AI HAT+ 2 bleibt der Rest des Pi frei, während ein Modell läuft, in den hier zitierten Tests erzeugte er den Text aber nicht schneller.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Budget-Setup: Nur der Raspberry Pi 5',
        content: [
          '<strong>Ein nackter Raspberry Pi 5 (8 GB) betreibt 1B-3B-Parameter-Modelle bei Q4-Quantisierung über Ollama oder llama.cpp — Modelle wie Llama 3.2 1B, Llama 3.2 3B oder Qwen3 1.7B.</strong> Alles läuft auf der Quad-Core-CPU: Die integrierte VideoCore-GPU des Pi 5 ist kein praxistauglicher llama.cpp-Beschleuniger, es gibt also keinen nennenswerten GPU-Vorteil auf dem nackten Board.',
          'Im <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">Test von CNX Software vom Januar 2026</a> lieferte Ollama auf der CPU eines Compute Module 5 etwa 9-12 Tokens pro Sekunde mit 1,5B-Modellen und etwa 4,8 mit Llama 3.2 3B — deutlich langsamer als eine Desktop-GPU, aber nutzbar für kurze Anfragen und Experimente.',
          'Am besten für: Offline-Assistenten für einfache Anfragen, Home-Assistant-Experimente, Automatisierungsskripte und zum Lernen, wie lokale Inferenz funktioniert. Kaufen Sie die 8-GB-Konfiguration — die 4-GB-Variante lässt zu wenig Reserve für Modell plus Raspberry Pi OS.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'Raspberry Pi 5 8GB Preis prüfen',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'Ollama auf dem Raspberry Pi 5 installieren',
        content: [
          '<strong>Installieren Sie Ollama unter dem 64-Bit-Raspberry-Pi-OS mit dem <a href="https://docs.ollama.com/linux">offiziellen Linux-Installationsskript</a> und starten Sie dann mit einem Befehl ein kleines Modell.</strong> Beim ersten Start wird das Modell geladen: <a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b umfasst etwa 1,3 GB, llama3.2:3b etwa 2,0 GB</a> und <a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b etwa 1,4 GB</a>. Die Option --verbose zeigt die „eval rate“, also Ihre Tokens pro Sekunde.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'Wie schnell ist ein lokales LLM auf dem Raspberry Pi 5?',
        content: [
          '<strong>Rechnen Sie auf der CPU mit etwa 9-12 Tokens pro Sekunde bei 1,5B-Modellen und unter 5 bei einem 3B-Modell.</strong> Die Werte stammen von <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>, nicht aus eigenen Messungen: Die CPU-Läufe nutzten ein Compute Module 5 (gleicher Prozessor wie der Pi 5), die NPU-Läufe einen Pi 5 mit 2 GB und AI HAT+ 2. Laut Tester enthalten die NPU-Werte möglicherweise die Prompt-Verarbeitung und könnten daher etwas zu niedrig sein. Auch bei <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> war die CPU eines 8-GB-Pi-5 in den meisten Tests schneller.',
        ],
        columns: ['Modell', 'Pi-CPU (CM5)', 'AI HAT+ 2'],
        rows: [
          { 'Modell': 'DeepSeek-R1 1.5B', 'Pi-CPU (CM5)': '9,04 tok/s', 'AI HAT+ 2': '6,72 tok/s' },
          { 'Modell': 'Qwen2 1.5B', 'Pi-CPU (CM5)': '11,29 tok/s', 'AI HAT+ 2': '5,89 tok/s' },
          { 'Modell': 'Qwen2.5 1.5B', 'Pi-CPU (CM5)': '11,73 tok/s', 'AI HAT+ 2': '6,74 tok/s' },
          { 'Modell': 'Qwen2.5-Coder 1.5B', 'Pi-CPU (CM5)': '10,26 tok/s', 'AI HAT+ 2': '8,06 tok/s' },
          { 'Modell': 'Llama 3.2 3B', 'Pi-CPU (CM5)': '4,78 tok/s', 'AI HAT+ 2': '2,60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2: entlastet die CPU, in LLM-Tests nicht schneller',
        content: [
          '<strong>Der offizielle Raspberry Pi AI HAT+ 2 ergänzt den Pi 5 um eine Hailo-10H-NPU und 8 GB eigenen Speicher, sodass ein Modell CPU und RAM des Pi kaum beansprucht.</strong> Die <a href="https://www.raspberrypi.com/documentation/computers/ai.html">Dokumentation von Raspberry Pi</a> beschreibt LLMs darauf über einen Hailo-Ollama-Server, den Sie über das Netzwerk oder eine Chat-Oberfläche im Browser ansprechen.',
          'Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">gibt 40 TOPS (INT4) an</a> und nannte zum Start fünf Modelle mit 1B-1,5B Parametern. Die <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">Modellliste von Hailo</a> enthält inzwischen auch Qwen3 1.7B, Gemma 4 E2B und Qwen3 4B; für das 4B-Modell nennt Hailo etwa 2 Tokens pro Sekunde.',
          'Kaufen Sie ihn, wenn die CPU für andere Aufgaben wie Kamera- und Bildverarbeitung frei bleiben soll und Sie mit einem jungen Software-Stack zurechtkommen. Raspberry Pi hat ihn im Januar 2026 vorgestellt. Wenn Sie nur schnellere Chat-Antworten wollen, können Sie ihn weglassen.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'Raspberry Pi AI HAT+ 2 Preis prüfen',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 vs. Pi 5 + AI HAT+ 2 vs. GPU-PC',
        content: [
          '<strong>Ein GPU-PC liegt bei Modellgröße und Tempo klar vorn; der AI HAT+ 2 ändert vor allem, wo ein kleines Modell läuft; mehr Tempo brachte er in den zitierten Tests nicht.</strong>',
        ],
        columns: ['Setup', 'Lokale-AI-Fähigkeit', 'Am besten für'],
        rows: [
          { Setup: 'Nur Pi 5', 'Lokale-AI-Fähigkeit': '1B-3B-Modelle, nur CPU', 'Am besten für': 'Günstigstes Experiment, Lernen' },
          { Setup: 'Pi 5 + AI HAT+ 2', 'Lokale-AI-Fähigkeit': 'Kleine Modelle auf separater NPU', 'Am besten für': 'CPU frei halten, Vision-Projekte' },
          { Setup: 'GPU-PC / Mini-PC', 'Lokale-AI-Fähigkeit': '7B+-Modelle, deutlich schneller', 'Am besten für': 'Ernsthafte tägliche Nutzung lokaler LLMs' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: 'Kühlung für Dauerbetrieb',
        content: [
          'Anhaltend CPU- oder NPU-lastige Inferenz erwärmt den Pi stärker als gelegentliche Nutzung — der offizielle Raspberry Pi Active Cooler (ein aufsteckbarer Kühlkörper mit temperaturgesteuertem Lüfter) ist eine günstige, gut dokumentierte Ergänzung, wenn Sie Inferenz über längere Zeiträume statt nur kurze Tests planen.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'Raspberry Pi 5 Active Cooler Preis prüfen',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: 'NVMe-Speicher für den Dauerbetrieb',
        content: [
          'Wird der Pi zu einem dauerhaft laufenden lokalen KI-Server, ist NVMe-Speicher über das offizielle Raspberry Pi M.2 HAT+ (das die PCIe-Schnittstelle des Pi 5 nutzt) unter anhaltender Lese-/Schreiblast zuverlässiger als eine microSD-Karte — lohnenswert, sobald Sie über gelegentliches Testen hinausgehen.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: 'Aktuellen Preis prüfen',
            label: 'Raspberry Pi M.2 HAT+ Preis prüfen',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: 'Was kann man wirklich damit bauen?',
        content: [
          'Ein lokales LLM-Setup auf dem Pi 5 eignet sich für private Assistenten-Experimente, Hausautomation-Integrationen (siehe unseren Leitfaden zum <a href="/de/power-local-llm/build-local-voice-assistant">Bau eines lokalen Sprachassistenten</a> für realistische Latenzerwartungen auf Pi-Klasse-Hardware), einfache Dokumentenklassifikation und dauerhaft laufende Offline-Dienste, die keine schnellen Antworten brauchen.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Fazit',
        content: [
          '<strong>Am einfachsten: ein Pi 5 mit 8 GB ohne Zusatz für 1B-3B-Modelle und Experimente.</strong> Den AI HAT+ 2 brauchen Sie nur, wenn die CPU für andere Aufgaben wie Bildverarbeitung frei bleiben muss. Beste Gesamtleistung: ein GPU-PC oder ein <a href="/de/local-llms/best-mini-pcs-local-llm">Mini-PC für lokale LLMs</a> — für 7B+-Modelle kommt keine Pi-Konfiguration auch nur annähernd mit.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Braucht der Raspberry Pi 5 aktive Kühlung für LLM-Inferenz?',
            a: 'Ja, bei anhaltender Last. Anhaltend CPU- oder NPU-lastige Workloads wie LLM-Inferenz erwärmen den Pi 5 stärker als gelegentliche Nutzung — der offizielle Active Cooler ist eine günstige, sinnvolle Ergänzung für längere Inferenz-Sitzungen.',
          },
          {
            q: 'Unterstützt der Raspberry Pi AI HAT+ 2 wirklich LLMs?',
            a: 'Ja, laut der Dokumentation von Raspberry Pi. Die Hailo-10H-NPU betreibt eine Auswahl kleiner Modelle aus dem Hailo-GenAI-Model-Zoo über einen Hailo-Ollama-Server, erreichbar per API oder Chat-Oberfläche im Browser.',
          },
          {
            q: 'Ist Ollama der beste Weg, ein LLM auf einem Raspberry Pi 5 zu betreiben?',
            a: 'Ollama ist die einfachste Option für reine CPU-Inferenz auf dem nackten Pi 5. llama.cpp gibt mehr manuelle Kontrolle über Quantisierung und Build-Flags. Der AI HAT+ 2 nutzt einen eigenen, separaten Hailo-Ollama-Server statt des Standard-Ollama-CPU-Pfads.',
          },
          {
            q: 'Ist ein Raspberry Pi 5 gut für einen Sprachassistenten mit lokalem LLM?',
            a: 'Nur mit einem sehr kleinen Modell und realistischen Latenzerwartungen — siehe unseren Leitfaden zum <a href="/de/power-local-llm/build-local-voice-assistant">Bau eines lokalen Sprachassistenten</a>, der den reinen CPU-Pi-5-Betrieb als eine von mehreren Hardware-Stufen neben schnelleren Mini-PC-, GPU- und Mac-Optionen behandelt.',
          },
          {
            q: 'Was ist das minimale RAM für ein lokales LLM auf einem Pi 5?',
            a: 'Die 8-GB-Konfiguration ist das praktische Minimum für ein komfortables Erlebnis. Die 4-GB-Konfiguration kann technisch ein 1B-Modell laden, lässt aber sehr wenig Reserve für alles andere, was auf dem Gerät läuft.',
          },
          {
            q: 'Welches LLM eignet sich am besten für den Raspberry Pi 5?',
            a: 'Beginnen Sie mit Llama 3.2 1B oder Qwen3 1.7B, wenn das Antworttempo zählt, und testen Sie Llama 3.2 3B, wenn Sie ein größeres Modell bevorzugen und warten können: Im CPU-Test von CNX Software auf einem Compute Module 5 lief es mit etwa 4,8 Tokens pro Sekunde, 1,5B-Modelle mit etwa 9-12.',
          },
          {
            q: 'Ist der AI HAT+ 2 bei LLMs schneller als die CPU des Raspberry Pi 5?',
            a: 'Nicht in den hier zitierten unabhängigen Tests. CNX Software maß mit DeepSeek-R1 1.5B 6,7 Tokens pro Sekunde auf der NPU gegenüber 9,0 auf der CPU eines Compute Module 5, und bei Jeff Geerling lag die CPU meist vorn. Sein Nutzen ist die Entlastung von CPU und RAM.',
          },
          {
            q: 'Ist ein Raspberry Pi 5 mit 16 GB besser für lokale LLMs?',
            a: 'Er hilft bei der Modellgröße, nicht beim Tempo: 16 GB bieten Platz für größere quantisierte Modelle, der Prozessor ist aber derselbe, und größere Modelle antworten langsamer. Für 1B-3B-Modelle reichen 8 GB.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Edge-AI-Hardware fuer lokale LLMs 2026](/de/power-local-llm/edge-ai-hardware-for-local-llms) -- Was wirklich in ein Serienprodukt passt: Leistungsbudget, thermisches Design, Joule pro Token statt Desktop-Tokens/Sek.',
          '[Bestes lokales LLM für 6 GB VRAM](/de/prompt-bites/best-local-llm-6gb-vram) — eine wirklich praktische Low-Budget-GPU-Alternative',
          '[Wie viel RAM braucht ein 7B-Modell?](/de/prompt-bites/how-much-ram-for-7b-model) — warum 7B für eine Pi-5-CPU grenzwertig ist',
          '[Bester Mini-PC für einen dauerhaft laufenden Ollama-Server](/de/prompt-bites/best-mini-pc-for-ollama-server-always-on) — eine praktischere, dauerhaft laufende Alternative',
          '[Einen lokalen Sprachassistenten bauen](/de/power-local-llm/build-local-voice-assistant) — realistische Latenz über Pi-, Mini-PC- und GPU-Hardwarestufen hinweg',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Raspberry-Pi-Dokumentation: AI (englisch)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi: Vorstellung des AI HAT+ 2 (englisch)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software: Test des AI HAT+ 2 (englisch)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling: AI HAT+ 2 (englisch)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo: Modellliste](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Ollama-Dokumentation: Linux](https://docs.ollama.com/linux)',
          '[Ollama-Bibliothek: llama3.2-Tags](https://ollama.com/library/llama3.2/tags)',
          '[Ollama-Bibliothek: qwen3-Tags](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-es.webp',
    title: '¿Puedes Ejecutar un LLM Local en una Raspberry Pi 5?',
    seoTitle: 'LLM Local en Raspberry Pi 5: Ollama + AI HAT+ 2 (2026)',
    metaDescription: 'Sí, una Raspberry Pi 5 ejecuta modelos de 1B-3B con Ollama. Comandos de instalación, tokens por segundo y la AI HAT+ 2 frente a la CPU en pruebas.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Aficionados que consideran una Raspberry Pi 5 para un proyecto de LLM local',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Sí — una Raspberry Pi 5 ejecuta un LLM local, y Ollama es la forma más fácil de hacerlo: la placa de 8GB maneja modelos de 1B-3B como Llama 3.2 1B, Llama 3.2 3B o Qwen3 1.7B usando solo la CPU.</strong> La Raspberry Pi AI HAT+ 2 oficial traslada el modelo a una NPU Hailo-10H con memoria propia, pero en pruebas independientes generó texto más despacio que la CPU de la Pi.',
    toc: [
      { label: 'Respuesta Rápida', anchor: '#quick-answer' },
      { label: 'Configuración Económica: Solo la Pi 5', anchor: '#best-pick' },
      { label: 'Instalar Ollama en la Pi 5', anchor: '#ollama-setup' },
      { label: 'Velocidad: tokens por segundo', anchor: '#speed' },
      { label: 'AI HAT+ 2: descarga, no velocidad', anchor: '#ai-hat' },
      { label: 'Pi 5 vs. Pi 5 + AI HAT+ 2 vs. PC con GPU', anchor: '#comparison' },
      { label: 'Refrigeración para Inferencia Sostenida', anchor: '#cooling' },
      { label: 'Almacenamiento NVMe para un Servidor Siempre Encendido', anchor: '#storage' },
      { label: '¿Qué Puedes Construir Realmente?', anchor: '#what-can-build' },
      { label: 'Conclusión', anchor: '#bottom-line' },
      { label: 'Preguntas Frecuentes', anchor: '#faq' },
      { label: 'Lecturas Relacionadas', anchor: '#related' },
      { label: 'Fuentes', anchor: '#sources' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Puedes ejecutar un LLM local en una Raspberry Pi 5?',
        answer: 'Sí. La Pi 5 (8GB) ejecuta modelos de 1B-3B con Ollama o llama.cpp usando solo la CPU, que es aproximadamente el rango práctico. La Raspberry Pi AI HAT+ 2 oficial (NPU Hailo-10H) quita ese trabajo a la CPU mediante su propio servidor Hailo Ollama, pero pruebas independientes la encontraron más lenta que la CPU al generar texto con un LLM.',
        bullets: [
          'Mejor configuración económica: Pi 5 8GB + refrigeración activa — la forma más barata de experimentar con modelos diminutos.',
          'AI HAT+ 2: ejecuta el modelo en su propia NPU con 8GB de RAM y libera la Pi; en pruebas independientes no fue más rápida con LLM.',
          'Rango de modelos solo con la Pi 5: aproximadamente 1B-3B parámetros en Q4 — no esperes velocidad de GPU de escritorio.',
          'Mejor uso: un asistente privado siempre encendido, automatización del hogar o experimentación sin conexión — no un chatbot rápido de uso diario.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.es/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: 'Consultar precio actual',
        label: 'Consulta el precio de la Raspberry Pi 5 8GB',
      },
      {
        url: 'https://www.amazon.es/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: 'Consultar precio actual',
        label: 'Consulta el precio de la Raspberry Pi AI HAT+ 2',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Sí — la Raspberry Pi 5 de 8GB ejecuta modelos de 1B-3B vía Ollama o llama.cpp usando solo la CPU',
          'La Raspberry Pi AI HAT+ 2 oficial añade una NPU Hailo-10H con su propio servidor Hailo Ollama, pero pruebas independientes la encontraron más lenta que la CPU de la Pi 5 con LLM',
          'Compra la configuración de 8GB — la de 4GB deja muy poco margen para el modelo más el sistema operativo',
          'La refrigeración activa vale la pena para cualquier carga de inferencia sostenida, no solo pruebas breves',
          'Mejor uso: un asistente privado siempre encendido, automatización del hogar o experimentación sin conexión — no un chatbot rápido de uso diario',
          'Para un uso serio de LLM local de 7B o más, un PC con GPU o una mini PC superarán a cualquier configuración de Pi 5',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Una Raspberry Pi 5 ejecuta LLM locales de 1B-3B parámetros con Ollama en su CPU; la Raspberry Pi AI HAT+ 2 puede asumir ese trabajo en una NPU Hailo-10H, aunque las pruebas independientes no la encontraron más rápida.',
          },
          {
            type: 'plain-terms',
            text: 'En términos simples: una Pi 5 puede ejecutar modelos de IA pequeños a un ritmo modesto. La placa AI HAT+ 2 deja libre el resto de la Pi mientras corre un modelo, pero en las pruebas citadas aquí no generó texto más rápido.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Configuración Económica: Solo la Raspberry Pi 5',
        content: [
          '<strong>Una Raspberry Pi 5 desnuda (8GB) ejecuta modelos de 1B-3B parámetros con cuantización Q4 a través de Ollama o llama.cpp — modelos como Llama 3.2 1B, Llama 3.2 3B o Qwen3 1.7B.</strong> Todo corre en la CPU de cuatro núcleos: la GPU VideoCore integrada de la Pi 5 no es un acelerador práctico para llama.cpp, así que no hay una aceleración de GPU significativa en la placa desnuda.',
          'En la <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">prueba de CNX Software de enero de 2026</a>, Ollama en la CPU de un Compute Module 5 produjo unos 9-12 tokens por segundo con modelos de 1.5B y unos 4.8 con Llama 3.2 3B: mucho más lento que una GPU de escritorio, pero usable para consultas cortas y experimentos.',
          'Ideal para: asistentes sin conexión para consultas simples, experimentos con Home Assistant, scripts de automatización y aprender cómo funciona la inferencia local. Compra la configuración de 8GB — el modelo de 4GB deja muy poco margen para un modelo más Raspberry Pi OS.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: 'Consultar precio actual',
            label: 'Consulta el precio de la Raspberry Pi 5 8GB',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'Cómo instalar Ollama en una Raspberry Pi 5',
        content: [
          '<strong>Instala Ollama en Raspberry Pi OS de 64 bits con el <a href="https://docs.ollama.com/linux">script oficial de instalación para Linux</a> y arranca un modelo pequeño con un solo comando.</strong> La primera ejecución descarga el modelo: <a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b ocupa unos 1.3 GB y llama3.2:3b unos 2.0 GB</a>, y <a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b unos 1.4 GB</a>. La opción --verbose muestra el «eval rate», es decir, tus tokens por segundo.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: '¿Qué tan rápido es un LLM local en una Raspberry Pi 5?',
        content: [
          '<strong>Con la CPU, cuenta con unos 9-12 tokens por segundo en modelos de 1.5B y menos de 5 con un modelo de 3B.</strong> Son cifras de terceros, de <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>, no mediciones nuestras: las pruebas de CPU usaron un Compute Module 5 (mismo procesador que la Pi 5) y las de NPU una Pi 5 de 2GB con AI HAT+ 2. El autor advierte que las cifras de la NPU pueden incluir el procesamiento del prompt y quedar algo bajas. <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> también vio más rápida la CPU de una Pi 5 de 8GB en la mayoría de sus pruebas.',
        ],
        columns: ['Modelo', 'CPU de la Pi (CM5)', 'AI HAT+ 2'],
        rows: [
          { 'Modelo': 'DeepSeek-R1 1.5B', 'CPU de la Pi (CM5)': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { 'Modelo': 'Qwen2 1.5B', 'CPU de la Pi (CM5)': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { 'Modelo': 'Qwen2.5 1.5B', 'CPU de la Pi (CM5)': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { 'Modelo': 'Qwen2.5-Coder 1.5B', 'CPU de la Pi (CM5)': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { 'Modelo': 'Llama 3.2 3B', 'CPU de la Pi (CM5)': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2: libera la CPU, no fue más rápida en pruebas',
        content: [
          '<strong>La Raspberry Pi AI HAT+ 2 oficial añade a la Pi 5 una NPU Hailo-10H y 8GB de memoria propia, así que un modelo puede correr sin ocupar apenas la CPU y la RAM de la Pi.</strong> La <a href="https://www.raspberrypi.com/documentation/computers/ai.html">documentación de Raspberry Pi</a> explica cómo usar LLM con un servidor Hailo Ollama que puedes consultar por red o desde una interfaz de chat en el navegador.',
          'Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">le atribuye 40 TOPS (INT4)</a> y anunció cinco modelos de 1B-1.5B parámetros en el lanzamiento. La <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">lista de modelos de Hailo</a> incluye ahora también Qwen3 1.7B, Gemma 4 E2B y Qwen3 4B; Hailo indica unos 2 tokens por segundo para el modelo de 4B.',
          'Cómprala si quieres la CPU libre para otras tareas, como cámara y visión artificial, y te manejas con un software todavía joven. Raspberry Pi la lanzó en enero de 2026. Si solo buscas respuestas de chat más rápidas, puedes prescindir de ella.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: 'Consultar precio actual',
            label: 'Consulta el precio de la Raspberry Pi AI HAT+ 2',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 vs. Pi 5 + AI HAT+ 2 vs. un PC con GPU',
        content: [
          '<strong>Un PC con GPU gana claramente en tamaño de modelo y velocidad; la AI HAT+ 2 cambia sobre todo dónde corre un modelo pequeño; en las pruebas citadas no aportó más velocidad.</strong>',
        ],
        columns: ['Configuración', 'Capacidad de IA local', 'Ideal para'],
        rows: [
          { 'Configuración': 'Solo Pi 5', 'Capacidad de IA local': 'Modelos 1B-3B, solo CPU', 'Ideal para': 'Experimento más barato, aprendizaje' },
          { 'Configuración': 'Pi 5 + AI HAT+ 2', 'Capacidad de IA local': 'Modelos pequeños en una NPU aparte', 'Ideal para': 'Mantener libre la CPU, proyectos de visión' },
          { 'Configuración': 'PC con GPU / mini PC', 'Capacidad de IA local': 'Modelos 7B+, mucho más rápido', 'Ideal para': 'Uso diario serio de LLM local' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: 'Refrigeración para Inferencia Sostenida',
        content: [
          'La inferencia sostenida e intensiva en CPU o NPU calienta más el dispositivo que el uso casual — el disipador activo oficial de Raspberry Pi (un disipador de calor a presión con ventilador controlado por temperatura) es una adición barata y bien documentada si planeas ejecutar inferencia durante períodos prolongados en lugar de pruebas breves.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: 'Consultar precio actual',
            label: 'Consulta el precio del disipador activo Raspberry Pi 5',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: 'Almacenamiento NVMe para un Servidor Siempre Encendido',
        content: [
          'Si la Pi se convierte en un servidor de IA local siempre encendido, el almacenamiento NVMe a través del Raspberry Pi M.2 HAT+ oficial (que usa la interfaz PCIe de la Pi 5) es más fiable bajo carga sostenida de lectura/escritura que una tarjeta microSD — vale la pena añadirlo una vez que superas las pruebas casuales.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: 'Consultar precio actual',
            label: 'Consulta el precio del Raspberry Pi M.2 HAT+',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: '¿Qué Puedes Construir Realmente?',
        content: [
          'Un montaje de LLM local en la Pi 5 encaja con experimentos de asistente doméstico privado, integraciones de automatización del hogar (consulta nuestra guía para <a href="/es/power-local-llm/build-local-voice-assistant">construir un asistente de voz local</a> para expectativas realistas de latencia en hardware de clase Pi), clasificación sencilla de documentos y servicios sin conexión siempre encendidos que no necesitan respuestas rápidas.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Conclusión',
        content: [
          '<strong>Lo más sencillo: una Pi 5 de 8GB sin accesorios para modelos de 1B-3B y experimentos.</strong> Añade la AI HAT+ 2 solo si la CPU debe quedar libre para otras tareas, como visión. Mejor rendimiento general: un PC con GPU o una <a href="/es/local-llms/best-mini-pcs-local-llm">mini PC diseñada para LLM local</a> — para modelos de 7B en adelante, ninguna configuración de Pi se acerca.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Necesita la Raspberry Pi 5 refrigeración activa para inferencia de LLM?',
            a: 'Sí, para cargas sostenidas. La inferencia sostenida e intensiva en CPU o NPU calienta la Pi 5 más que el uso casual, y el disipador activo oficial es una adición barata y que vale la pena para sesiones de inferencia más largas.',
          },
          {
            q: '¿La Raspberry Pi AI HAT+ 2 soporta realmente LLM?',
            a: 'Sí, según la documentación de Raspberry Pi. La NPU Hailo-10H ejecuta un conjunto de modelos pequeños del Hailo GenAI Model Zoo mediante un servidor Hailo Ollama, accesible por API o desde una interfaz de chat en el navegador.',
          },
          {
            q: '¿Es Ollama la mejor forma de ejecutar un LLM en una Raspberry Pi 5?',
            a: 'Ollama es la opción más sencilla para inferencia solo en CPU en la Pi 5 desnuda. llama.cpp da más control manual sobre la cuantización y las opciones de compilación. La AI HAT+ 2 usa su propio servidor Hailo Ollama separado en lugar de la ruta estándar de Ollama en CPU.',
          },
          {
            q: '¿Es buena una Raspberry Pi 5 para un asistente de voz con un LLM local?',
            a: 'Solo con un modelo muy pequeño y expectativas de latencia realistas — consulta nuestra guía para <a href="/es/power-local-llm/build-local-voice-assistant">construir un asistente de voz local</a>, que cubre la Pi 5 solo con CPU como uno de varios niveles de hardware junto a opciones más rápidas de mini PC, GPU y Mac.',
          },
          {
            q: '¿Cuál es la RAM mínima para cualquier LLM local en una Pi 5?',
            a: 'La configuración de 8GB es el mínimo práctico para una experiencia cómoda. La configuración de 4GB puede técnicamente cargar un modelo de 1B pero deja muy poco margen para cualquier otra cosa que corra en el dispositivo.',
          },
          {
            q: '¿Cuál es el mejor LLM para una Raspberry Pi 5?',
            a: 'Empieza con Llama 3.2 1B o Qwen3 1.7B si te importa la velocidad, y prueba Llama 3.2 3B si prefieres un modelo mayor y puedes esperar: en la prueba de CPU de CNX Software en un Compute Module 5 rindió unos 4.8 tokens por segundo, frente a unos 9-12 de los modelos de 1.5B.',
          },
          {
            q: '¿Es la AI HAT+ 2 más rápida que la CPU de la Raspberry Pi 5 con LLM?',
            a: 'No en las pruebas independientes citadas aquí. CNX Software midió 6.7 tokens por segundo en la NPU frente a 9.0 en la CPU de un Compute Module 5 con DeepSeek-R1 1.5B, y Jeff Geerling vio la CPU por delante en la mayoría de los casos. Su ventaja es liberar CPU y RAM.',
          },
          {
            q: '¿Es mejor una Raspberry Pi 5 de 16GB para LLM locales?',
            a: 'Ayuda con el tamaño del modelo, no con la velocidad: 16GB dejan sitio a modelos cuantizados más grandes, pero el procesador es el mismo y los modelos grandes responden más despacio. Para modelos de 1B-3B bastan 8GB.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas Relacionadas',
        items: [
          '[Silicio de IA de Borde para LLM Locales 2026](/es/power-local-llm/edge-ai-hardware-for-local-llms) -- Que encaja realmente en un producto de fabricacion en serie: presupuesto de potencia, diseno termico, julios por token.',
          '[Mejor LLM Local para 6 GB de VRAM](/es/prompt-bites/best-local-llm-6gb-vram) — una alternativa de GPU económica genuinamente práctica',
          '[¿Cuánta RAM Necesita un Modelo de 7B?](/es/prompt-bites/how-much-ram-for-7b-model) — por qué 7B le queda grande a la CPU de una Pi 5',
          '[Mejor Mini PC para un Servidor Ollama Siempre Encendido](/es/prompt-bites/best-mini-pc-for-ollama-server-always-on) — una alternativa siempre encendida más práctica',
          '[Construir un Asistente de Voz Local](/es/power-local-llm/build-local-voice-assistant) — latencia realista entre niveles de hardware Pi, mini PC y GPU',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación de Raspberry Pi: AI (en inglés)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi: presentación de la AI HAT+ 2 (en inglés)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software: análisis de la AI HAT+ 2 (en inglés)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling: AI HAT+ 2 (en inglés)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo: lista de modelos](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Documentación de Ollama: Linux](https://docs.ollama.com/linux)',
          '[Biblioteca de Ollama: etiquetas de llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Biblioteca de Ollama: etiquetas de qwen3](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-fr.webp',
    title: 'Peut-on exécuter un LLM local sur un Raspberry Pi 5 ?',
    seoTitle: 'LLM local sur Raspberry Pi 5 : Ollama + AI HAT+ 2 (2026)',
    metaDescription: 'Oui, un Raspberry Pi 5 exécute des modèles 1B-3B avec Ollama. Commandes d’installation, tokens par seconde et l’AI HAT+ 2 face au CPU en test.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Passionnés envisageant un Raspberry Pi 5 pour un projet de LLM local',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Oui — un Raspberry Pi 5 exécute un LLM local, et Ollama est le moyen le plus simple d’y parvenir : la carte 8 Go gère des modèles 1B-3B comme Llama 3.2 1B, Llama 3.2 3B ou Qwen3 1.7B avec le seul CPU.</strong> Le Raspberry Pi AI HAT+ 2 officiel déplace le modèle sur un NPU Hailo-10H doté de sa propre mémoire, mais des tests indépendants l’ont trouvé plus lent que le CPU du Pi pour générer du texte.',
    toc: [
      { label: 'Réponse rapide', anchor: '#quick-answer' },
      { label: 'Configuration économique : le Pi 5 seul', anchor: '#best-pick' },
      { label: 'Installer Ollama sur le Pi 5', anchor: '#ollama-setup' },
      { label: 'Vitesse : tokens par seconde', anchor: '#speed' },
      { label: 'AI HAT+ 2 : soulager, pas accélérer', anchor: '#ai-hat' },
      { label: 'Pi 5 vs Pi 5 + AI HAT+ 2 vs PC équipé d\'un GPU', anchor: '#comparison' },
      { label: 'Refroidissement pour une inférence soutenue', anchor: '#cooling' },
      { label: 'Stockage NVMe pour un serveur permanent', anchor: '#storage' },
      { label: 'Que peut-on vraiment construire ?', anchor: '#what-can-build' },
      { label: 'Conclusion', anchor: '#bottom-line' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
      { label: 'Sources', anchor: '#sources' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Peut-on exécuter un LLM local sur un Raspberry Pi 5 ?',
        answer: 'Oui. Le Pi 5 (8 Go) exécute des modèles 1B-3B via Ollama ou llama.cpp avec le seul CPU, ce qui correspond à peu près à la plage praticable. Le Raspberry Pi AI HAT+ 2 officiel (NPU Hailo-10H) décharge le CPU grâce à son propre serveur Hailo Ollama, mais des tests indépendants l’ont trouvé plus lent que le CPU pour la génération de texte.',
        bullets: [
          'Meilleure configuration économique : Pi 5 8 Go + refroidissement actif — le moyen le moins cher d\'expérimenter avec de petits modèles.',
          'AI HAT+ 2 : exécute le modèle sur son NPU avec 8 Go de RAM et libère le Pi ; dans des tests indépendants, il n’était pas plus rapide avec les LLM.',
          'Plage de modèles avec le Pi 5 seul : environ 1B-3B paramètres en Q4 — ne vous attendez pas à la vitesse d\'une GPU de bureau.',
          'Meilleur usage : un assistant privé toujours actif, de l\'automatisation domestique ou de l\'expérimentation hors ligne — pas un chatbot quotidien rapide.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.fr/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: 'Vérifier le prix actuel',
        label: 'Vérifier le prix du Raspberry Pi 5 8 Go',
      },
      {
        url: 'https://www.amazon.fr/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: 'Vérifier le prix actuel',
        label: 'Vérifier le prix du Raspberry Pi AI HAT+ 2',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Oui — le Raspberry Pi 5 en 8 Go exécute des modèles 1B-3B via Ollama ou llama.cpp en s\'appuyant uniquement sur le CPU',
          'Le Raspberry Pi AI HAT+ 2 officiel ajoute un NPU Hailo-10H avec son propre serveur Hailo Ollama, mais des tests indépendants l’ont trouvé plus lent que le CPU du Pi 5 avec les LLM',
          'Achetez la configuration 8 Go — le modèle 4 Go laisse trop peu de marge pour le modèle plus le système d\'exploitation',
          'Le refroidissement actif vaut le coup pour toute charge d\'inférence soutenue, pas seulement pour de brefs tests',
          'Meilleur usage : un assistant privé toujours actif, de l\'automatisation domestique ou de l\'expérimentation hors ligne — pas un chatbot quotidien rapide',
          'Pour un usage sérieux de LLM local en 7B ou plus, un PC équipé d\'un GPU ou un mini PC surpasseront toute configuration Pi 5',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un Raspberry Pi 5 exécute des LLM locaux de 1B-3B paramètres via Ollama sur son CPU ; le Raspberry Pi AI HAT+ 2 peut reprendre ce travail sur un NPU Hailo-10H, sans être plus rapide dans les tests indépendants.',
          },
          {
            type: 'plain-terms',
            text: 'En termes simples : un Pi 5 peut faire tourner de petits modèles d’IA à un rythme modeste. La carte AI HAT+ 2 laisse le reste du Pi disponible pendant qu’un modèle tourne, mais, dans les tests cités ici, elle n’a pas généré le texte plus vite.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Configuration économique : le Raspberry Pi 5 seul',
        content: [
          '<strong>Un Raspberry Pi 5 nu (8 Go) exécute des modèles de 1B-3B paramètres en quantification Q4 via Ollama ou llama.cpp — des modèles comme Llama 3.2 1B, Llama 3.2 3B ou Qwen3 1.7B.</strong> Tout tourne sur le CPU quadricœur : le GPU VideoCore intégré du Pi 5 n\'est pas un accélérateur llama.cpp utilisable en pratique, il n\'y a donc pas d\'accélération GPU notable sur la carte nue.',
          'Dans le <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">test de CNX Software de janvier 2026</a>, Ollama sur le CPU d’un Compute Module 5 a produit environ 9 à 12 tokens par seconde avec des modèles 1,5B et environ 4,8 avec Llama 3.2 3B : bien plus lent qu’un GPU de bureau, mais utilisable pour de courtes requêtes et des essais.',
          'Idéal pour : des assistants hors ligne pour des requêtes simples, des expériences Home Assistant, des scripts d\'automatisation, et apprendre le fonctionnement de l\'inférence locale. Achetez la configuration 8 Go — la version 4 Go laisse trop peu de marge pour un modèle plus Raspberry Pi OS.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du Raspberry Pi 5 8 Go',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'Comment installer Ollama sur un Raspberry Pi 5',
        content: [
          '<strong>Installez Ollama sur Raspberry Pi OS 64 bits avec le <a href="https://docs.ollama.com/linux">script d’installation Linux officiel</a>, puis lancez un petit modèle en une commande.</strong> Le premier lancement télécharge le modèle : <a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b pèse environ 1,3 Go et llama3.2:3b environ 2,0 Go</a>, <a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b environ 1,4 Go</a>. L’option --verbose affiche l’« eval rate », soit votre nombre de tokens par seconde.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'Quelle est la vitesse d’un LLM local sur un Raspberry Pi 5 ?',
        content: [
          '<strong>Comptez sur le CPU environ 9 à 12 tokens par seconde avec des modèles 1,5B et moins de 5 avec un modèle 3B.</strong> Ces chiffres viennent de <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>, pas de nos mesures : les essais CPU utilisaient un Compute Module 5 (même processeur que le Pi 5), les essais NPU un Pi 5 2 Go avec AI HAT+ 2. L’auteur précise que les chiffres du NPU incluent peut-être le traitement du prompt et sont donc un peu bas. <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> a lui aussi trouvé le CPU d’un Pi 5 8 Go plus rapide dans la plupart de ses tests.',
        ],
        columns: ['Modèle', 'CPU du Pi (CM5)', 'AI HAT+ 2'],
        rows: [
          { 'Modèle': 'DeepSeek-R1 1.5B', 'CPU du Pi (CM5)': '9,04 tok/s', 'AI HAT+ 2': '6,72 tok/s' },
          { 'Modèle': 'Qwen2 1.5B', 'CPU du Pi (CM5)': '11,29 tok/s', 'AI HAT+ 2': '5,89 tok/s' },
          { 'Modèle': 'Qwen2.5 1.5B', 'CPU du Pi (CM5)': '11,73 tok/s', 'AI HAT+ 2': '6,74 tok/s' },
          { 'Modèle': 'Qwen2.5-Coder 1.5B', 'CPU du Pi (CM5)': '10,26 tok/s', 'AI HAT+ 2': '8,06 tok/s' },
          { 'Modèle': 'Llama 3.2 3B', 'CPU du Pi (CM5)': '4,78 tok/s', 'AI HAT+ 2': '2,60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2 : il libère le CPU, sans gain de vitesse en test',
        content: [
          '<strong>Le Raspberry Pi AI HAT+ 2 officiel ajoute au Pi 5 un NPU Hailo-10H et 8 Go de mémoire dédiée : un modèle peut tourner sans beaucoup solliciter le CPU et la RAM du Pi.</strong> La <a href="https://www.raspberrypi.com/documentation/computers/ai.html">documentation de Raspberry Pi</a> décrit l’usage de LLM via un serveur Hailo Ollama interrogeable sur le réseau ou depuis une interface de chat dans le navigateur.',
          'Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">annonce 40 TOPS (INT4)</a> et citait cinq modèles de 1B-1,5B paramètres au lancement. La <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">liste de modèles de Hailo</a> inclut désormais aussi Qwen3 1.7B, Gemma 4 E2B et Qwen3 4B ; Hailo indique environ 2 tokens par seconde pour le modèle 4B.',
          'Achetez-le si le CPU doit rester libre pour d’autres tâches, comme la caméra et la vision, et si un logiciel encore jeune ne vous gêne pas. Raspberry Pi l’a lancé en janvier 2026. Si vous voulez seulement des réponses plus rapides, vous pouvez vous en passer.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du Raspberry Pi AI HAT+ 2',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 vs Pi 5 + AI HAT+ 2 vs un PC équipé d\'un GPU',
        content: [
          '<strong>Un PC avec GPU l’emporte nettement sur la taille des modèles et la vitesse ; l’AI HAT+ 2 change surtout l’endroit où tourne un petit modèle ; dans les tests cités, il n’a pas apporté de vitesse.</strong>',
        ],
        columns: ['Configuration', 'Capacité IA locale', 'Idéal pour'],
        rows: [
          { Configuration: 'Pi 5 seul', 'Capacité IA locale': 'Modèles 1B-3B, CPU seul', 'Idéal pour': 'Expérience la moins chère, apprentissage' },
          { Configuration: 'Pi 5 + AI HAT+ 2', 'Capacité IA locale': 'Petits modèles sur un NPU séparé', 'Idéal pour': 'Garder le CPU libre, projets de vision' },
          { Configuration: 'PC GPU / mini PC', 'Capacité IA locale': 'Modèles 7B+, bien plus rapide', 'Idéal pour': 'Usage quotidien sérieux de LLM local' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: 'Refroidissement pour une inférence soutenue',
        content: [
          'Une inférence soutenue, intensive en CPU ou en NPU, chauffe davantage l\'appareil qu\'un usage occasionnel — le ventilateur actif officiel de Raspberry Pi (un dissipateur à clipser avec ventilateur piloté par la température) est un ajout peu coûteux et bien documenté si vous prévoyez de faire tourner l\'inférence sur de longues périodes plutôt que de brefs tests.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du ventilateur actif Raspberry Pi 5',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: 'Stockage NVMe pour un serveur permanent',
        content: [
          'Si le Pi devient un serveur d\'IA locale fonctionnant en permanence, le stockage NVMe via le Raspberry Pi M.2 HAT+ officiel (qui utilise l\'interface PCIe du Pi 5) est plus fiable sous charge de lecture/écriture soutenue qu\'une carte microSD — un ajout pertinent une fois passé le stade des tests occasionnels.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: 'Vérifier le prix actuel',
            label: 'Vérifier le prix du Raspberry Pi M.2 HAT+',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: 'Que peut-on vraiment construire ?',
        content: [
          'Une installation de LLM local sur Pi 5 convient à des expériences d\'assistant domestique privé, des intégrations domotiques (voir notre guide pour <a href="/fr/power-local-llm/build-local-voice-assistant">construire un assistant vocal local</a> pour des attentes de latence réalistes sur du matériel de classe Pi), de la classification de documents simple, et des services hors ligne fonctionnant en permanence qui n\'ont pas besoin de réponses rapides.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Conclusion',
        content: [
          '<strong>Le plus simple : un Pi 5 8 Go sans extension pour des modèles 1B-3B et des essais.</strong> N’ajoutez l’AI HAT+ 2 que si le CPU doit rester libre pour d’autres tâches comme la vision. Meilleure performance globale : un PC équipé d’un GPU ou un <a href="/fr/local-llms/best-mini-pcs-local-llm">mini PC conçu pour les LLM locaux</a> — pour des modèles de 7B et plus, aucune configuration Pi ne s’en approche.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le Raspberry Pi 5 a-t-il besoin d\'un refroidissement actif pour l\'inférence LLM ?',
            a: 'Oui, pour les charges soutenues. Une inférence soutenue, intensive en CPU ou en NPU, chauffe davantage le Pi 5 qu\'un usage occasionnel, et le ventilateur actif officiel est un ajout peu coûteux et pertinent pour des sessions d\'inférence plus longues.',
          },
          {
            q: 'Le Raspberry Pi AI HAT+ 2 prend-il vraiment en charge les LLM ?',
            a: 'Oui, selon la documentation de Raspberry Pi. Le NPU Hailo-10H fait tourner un ensemble de petits modèles du Hailo GenAI Model Zoo via un serveur Hailo Ollama, accessible par API ou depuis une interface de chat dans le navigateur.',
          },
          {
            q: 'Ollama est-il le meilleur moyen d\'exécuter un LLM sur un Raspberry Pi 5 ?',
            a: 'Ollama est l\'option la plus simple pour l\'inférence CPU seule sur le Pi 5 nu. llama.cpp offre plus de contrôle manuel sur la quantification et les options de compilation. L\'AI HAT+ 2 utilise son propre serveur Hailo Ollama séparé plutôt que le chemin CPU standard d\'Ollama.',
          },
          {
            q: 'Un Raspberry Pi 5 convient-il pour un assistant vocal avec un LLM local ?',
            a: 'Seulement avec un très petit modèle et des attentes de latence réalistes — voir notre guide pour <a href="/fr/power-local-llm/build-local-voice-assistant">construire un assistant vocal local</a>, qui traite le Pi 5 CPU seul comme l\'un des plusieurs niveaux de matériel, aux côtés d\'options mini PC, GPU et Mac plus rapides.',
          },
          {
            q: 'Quelle est la RAM minimale pour un LLM local sur un Pi 5 ?',
            a: 'La configuration 8 Go est le minimum pratique pour une expérience confortable. La configuration 4 Go peut techniquement charger un modèle 1B mais laisse très peu de marge pour tout autre élément fonctionnant sur l\'appareil.',
          },
          {
            q: 'Quel est le meilleur LLM pour un Raspberry Pi 5 ?',
            a: 'Commencez par Llama 3.2 1B ou Qwen3 1.7B si la vitesse compte, et essayez Llama 3.2 3B si vous préférez un modèle plus grand et pouvez patienter : dans le test CPU de CNX Software sur un Compute Module 5, il tournait à environ 4,8 tokens par seconde, contre 9 à 12 pour les modèles 1,5B.',
          },
          {
            q: 'L’AI HAT+ 2 est-il plus rapide que le CPU du Raspberry Pi 5 pour les LLM ?',
            a: 'Pas dans les tests indépendants cités ici. CNX Software a mesuré 6,7 tokens par seconde sur le NPU contre 9,0 sur le CPU d’un Compute Module 5 avec DeepSeek-R1 1.5B, et Jeff Geerling a trouvé le CPU devant dans la plupart des cas. Son intérêt est de soulager le CPU et la RAM.',
          },
          {
            q: 'Un Raspberry Pi 5 16 Go est-il préférable pour les LLM locaux ?',
            a: 'Il aide pour la taille du modèle, pas pour la vitesse : 16 Go laissent de la place à des modèles quantifiés plus grands, mais le processeur est le même et les grands modèles répondent plus lentement. Pour des modèles 1B-3B, 8 Go suffisent.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Silicium IA embarquee pour LLM locaux 2026](/fr/power-local-llm/edge-ai-hardware-for-local-llms) -- Ce qui tient vraiment dans un produit industrialise : budget de puissance, conception thermique, joules par token.',
          '[Meilleur LLM local pour 6 Go de VRAM](/fr/prompt-bites/best-local-llm-6gb-vram) — une alternative GPU réellement pratique à petit budget',
          '[De combien de RAM un modèle 7B a-t-il besoin ?](/fr/prompt-bites/how-much-ram-for-7b-model) — pourquoi le 7B est limite pour le CPU d’un Pi 5',
          '[Meilleur mini PC pour un serveur Ollama permanent](/fr/prompt-bites/best-mini-pc-for-ollama-server-always-on) — une alternative permanente plus pratique',
          '[Construire un assistant vocal local](/fr/power-local-llm/build-local-voice-assistant) — latence réaliste selon les niveaux de matériel Pi, mini PC et GPU',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation Raspberry Pi : AI (en anglais)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi : présentation de l’AI HAT+ 2 (en anglais)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software : test de l’AI HAT+ 2 (en anglais)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling : AI HAT+ 2 (en anglais)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo : liste des modèles](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Documentation Ollama : Linux](https://docs.ollama.com/linux)',
          '[Bibliothèque Ollama : tags llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Bibliothèque Ollama : tags qwen3](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-ja.webp',
    title: 'Raspberry Pi 5でローカルLLMを動かせますか?',
    seoTitle: 'Raspberry Pi 5のLLM：Ollama (2026)',
    metaDescription: 'Raspberry Pi 5はOllamaで1B-3Bモデルを動かせます。インストール手順、毎秒トークン数、AI HAT+ 2とCPUを比べた第三者テストの結果をまとめました。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Raspberry Pi 5をローカルLLMプロジェクト用に検討しているホビイスト',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>はい — Raspberry Pi 5でローカルLLMは動きます。最も簡単な方法はOllamaです。8GBボードはLlama 3.2 1B、Llama 3.2 3B、Qwen3 1.7BのようなモデルをCPUだけで扱えます。</strong>公式のRaspberry Pi AI HAT+ 2は、専用メモリを持つHailo-10H NPUにモデルを移せますが、第三者テストではテキスト生成がPiのCPUより遅い結果でした。',
    toc: [
      { label: 'クイック回答', anchor: '#quick-answer' },
      { label: '予算重視の構成: Pi 5単体', anchor: '#best-pick' },
      { label: 'Pi 5にOllamaを入れる', anchor: '#ollama-setup' },
      { label: '速度：毎秒トークン数', anchor: '#speed' },
      { label: 'AI HAT+ 2：高速化ではなく負荷分散', anchor: '#ai-hat' },
      { label: 'Pi 5 vs Pi 5+AI HAT+2 vs GPU PC', anchor: '#comparison' },
      { label: '持続的な推論のための冷却', anchor: '#cooling' },
      { label: '常時稼働サーバー向けNVMeストレージ', anchor: '#storage' },
      { label: '実際に何が作れるか?', anchor: '#what-can-build' },
      { label: '結論', anchor: '#bottom-line' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
      { label: '出典', anchor: '#sources' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'Raspberry Pi 5でローカルLLMを動かせますか?',
        answer: 'はい。Pi 5(8GB)はOllamaかllama.cppを使い、CPUだけで1B-3Bモデルを動かせます。これがおおよその実用範囲です。公式のRaspberry Pi AI HAT+ 2(Hailo-10H NPU)は専用のHailo OllamaサーバーでこのCPU負荷を肩代わりしますが、第三者テストではLLMの生成速度がCPUより遅い結果でした。',
        bullets: [
          '最良の予算構成: Pi 5 8GB + アクティブ冷却 — 小さいモデルを試す最も安い方法。',
          'AI HAT+ 2: 専用NPUと8GBのRAMでモデルを実行しPiを解放。ただし第三者テストではLLMは速くなりませんでした。',
          'Pi単体でのモデル範囲: Q4でおよそ1B-3Bパラメータ — デスクトップGPUの速度は期待しないこと。',
          '最良の用途: プライベートな常時稼働アシスタント、家庭内自動化、オフライン実験 — 高速な日常用チャットボットではない。',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.co.jp/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: '現在の価格を確認',
        label: 'Raspberry Pi 5 8GBの価格を確認',
      },
      {
        url: 'https://www.amazon.co.jp/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: '現在の価格を確認',
        label: 'Raspberry Pi AI HAT+ 2の価格を確認',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'はい — 8GBのRaspberry Pi 5はOllamaかllama.cppでCPUだけで1B-3Bモデルを動かせます',
          '公式のRaspberry Pi AI HAT+ 2はHailo-10H NPUと専用のHailo Ollamaサーバーを追加しますが、第三者テストではLLMがPi 5のCPUより遅い結果でした',
          '8GB構成を購入すること — 4GBはモデル+OS用の余裕が不足します',
          '短時間のテストだけでなく、持続的な推論ワークロードにはアクティブ冷却を追加する価値があります',
          '最良の用途: プライベートな常時稼働アシスタント、家庭内自動化、オフライン実験 — 高速な日常用チャットボットではない',
          '本格的な7B以上のローカルLLM用途には、GPU PCやミニPCの方がどのPi 5構成よりも優れています',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Raspberry Pi 5はCPU上のOllamaで1B-3BパラメータのローカルLLMを動かせます。Raspberry Pi AI HAT+ 2はその処理をHailo-10H NPUに移せますが、第三者テストでは速くなりませんでした。',
          },
          {
            type: 'plain-terms',
            text: '簡単に言うと、Pi 5は小さなAIモデルを控えめな速度で動かせます。AI HAT+ 2を追加するとモデル実行中もPi本体に余裕が残りますが、ここで引用したテストでは生成は速くなりませんでした。',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '予算重視の構成: Raspberry Pi 5単体',
        content: [
          '<strong>素のRaspberry Pi 5(8GB)は、Ollamaやllama.cpp経由でQ4量子化の1B-3Bパラメータモデル — Llama 3.2 1B、Llama 3.2 3B、Qwen3 1.7Bなど — を動かせます。</strong>すべてクアッドコアCPUで実行されます。Pi 5の統合VideoCore GPUは実用的なllama.cppアクセラレータではないため、素のボードでは意味のあるGPU高速化はありません。',
          '<a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Softwareの2026年1月のテスト</a>では、Compute Module 5のCPU上のOllamaは1.5Bモデルで毎秒およそ9-12トークン、Llama 3.2 3Bで約4.8トークンでした。デスクトップGPUよりかなり遅いものの、短い質問や実験には使えます。',
          '最適な用途: 簡単なクエリ向けオフラインアシスタント、Home Assistant実験、自動化スクリプト、ローカル推論の仕組みを学ぶこと。8GB構成を購入してください — 4GBモデルはモデル+Raspberry Pi OS用の余裕が不足します。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: '現在の価格を確認',
            label: 'Raspberry Pi 5 8GBの価格を確認',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'Raspberry Pi 5にOllamaをインストールする方法',
        content: [
          '<strong>64ビット版Raspberry Pi OSに<a href="https://docs.ollama.com/linux">公式のLinux用インストールスクリプト</a>でOllamaを入れ、コマンド1つで小さなモデルを起動します。</strong>初回はモデルをダウンロードします。<a href="https://ollama.com/library/llama3.2/tags">llama3.2:1bは約1.3 GB、llama3.2:3bは約2.0 GB</a>、<a href="https://ollama.com/library/qwen3/tags">qwen3:1.7bは約1.4 GB</a>です。--verboseを付けると「eval rate」(毎秒トークン数)が表示されます。',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'Raspberry Pi 5のローカルLLMはどのくらい速い?',
        content: [
          '<strong>CPUでは1.5Bモデルで毎秒およそ9-12トークン、3Bモデルでは5トークン未満が目安です。</strong>これは当サイトの測定ではなく<a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>の数値です。CPUの測定はCompute Module 5(Pi 5と同じプロセッサ)、NPUの測定はAI HAT+ 2を載せたPi 5 2GBで行われました。NPUの数値はプロンプト処理を含み、やや低めの可能性があると筆者は述べています。<a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling氏</a>のテストでも、多くの場合8GBのPi 5のCPUが上回りました。',
        ],
        columns: ['モデル', 'PiのCPU（CM5）', 'AI HAT+ 2'],
        rows: [
          { 'モデル': 'DeepSeek-R1 1.5B', 'PiのCPU（CM5）': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { 'モデル': 'Qwen2 1.5B', 'PiのCPU（CM5）': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { 'モデル': 'Qwen2.5 1.5B', 'PiのCPU（CM5）': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { 'モデル': 'Qwen2.5-Coder 1.5B', 'PiのCPU（CM5）': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { 'モデル': 'Llama 3.2 3B', 'PiのCPU（CM5）': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2：CPUは空くが、テストでは速くならず',
        content: [
          '<strong>公式のRaspberry Pi AI HAT+ 2はPi 5にHailo-10H NPUと8GBの専用メモリを追加し、Pi本体のCPUとRAMをあまり使わずにモデルを動かせます。</strong><a href="https://www.raspberrypi.com/documentation/computers/ai.html">Raspberry Piのドキュメント</a>では、ネットワーク経由やブラウザのチャットUIから使えるHailo OllamaサーバーでLLMを動かす手順が説明されています。',
          'Raspberry Piの<a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">公称値は40 TOPS(INT4)</a>で、発売時には1B-1.5Bパラメータの5モデルが挙げられました。<a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">Hailoのモデル一覧</a>には現在Qwen3 1.7B、Gemma 4 E2B、Qwen3 4Bもあり、4Bモデルは毎秒約2トークンとHailoは示しています。',
          'カメラや画像認識など他の処理のためにCPUを空けたく、まだ新しいソフトウェアでも問題ない場合に向いています。発売は2026年1月です。チャットの回答を速くしたいだけなら不要です。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: '現在の価格を確認',
            label: 'Raspberry Pi AI HAT+ 2の価格を確認',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 vs Pi 5 + AI HAT+ 2 vs GPU PC',
        content: [
          '<strong>モデルサイズと速度ではGPU PCが明確に上です。AI HAT+ 2が主に変えるのは小型モデルを動かす場所で、引用したテストでは速度は向上しませんでした。</strong>',
        ],
        columns: ['構成', 'ローカルAI性能', '最適な用途'],
        rows: [
          { '構成': 'Pi 5単体', 'ローカルAI性能': '1B-3Bモデル、CPUのみ', '最適な用途': '最も安い実験、学習' },
          { '構成': 'Pi 5 + AI HAT+ 2', 'ローカルAI性能': '小型モデルを別のNPUで実行', '最適な用途': 'CPUを空けたい用途、画像認識' },
          { '構成': 'GPU PC / ミニPC', 'ローカルAI性能': '7B以上のモデル、はるかに高速', '最適な用途': '本格的な日常のローカルLLM利用' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: '持続的な推論のための冷却',
        content: [
          '持続的なCPUまたはNPU負荷の高い推論は、気軽な利用よりもデバイスを熱くします — 公式のRaspberry Piアクティブクーラー(温度制御ファン付きの取り付け式ヒートシンク)は、短時間のテストではなく長時間の推論を計画している場合に安価でよく文書化された追加投資です。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: '現在の価格を確認',
            label: 'Raspberry Pi 5アクティブクーラーの価格を確認',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: '常時稼働サーバー向けNVMeストレージ',
        content: [
          'Piが常時稼働のローカルAIサーバーになる場合、Pi 5のPCIeインターフェースを使う公式のRaspberry Pi M.2 HAT+によるNVMeストレージは、持続的な読み書き負荷の下ではmicroSDカードより信頼性が高くなります — 気軽なテストの段階を超えたら追加する価値があります。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: '現在の価格を確認',
            label: 'Raspberry Pi M.2 HAT+の価格を確認',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: '実際に何が作れるか?',
        content: [
          'Pi 5のローカルLLM構成は、プライベートなホームアシスタント実験、家庭内自動化との連携(Pi級ハードウェアでの現実的な遅延を知るには<a href="/ja/power-local-llm/build-local-voice-assistant">ローカル音声アシスタントの構築ガイド</a>を参照)、簡単な文書分類、高速な応答を必要としない常時稼働のオフラインサービスに適しています。',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: '結論',
        content: [
          '<strong>最も手軽: 1B-3Bモデルと実験には素のPi 5 8GB。</strong>AI HAT+ 2は、画像認識などのためにCPUを空けておく必要がある場合のみ追加してください。総合性能ならGPU PCか<a href="/ja/local-llms/best-mini-pcs-local-llm">ローカルLLM向けミニPC</a> — 7B以上のモデルでは、どのPi構成も及びません。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Raspberry Pi 5はLLM推論にアクティブ冷却が必要ですか?',
            a: '持続的な負荷では必要です。持続的なCPUまたはNPU負荷の高い推論は、気軽な利用よりPi 5を暖かくします。公式のアクティブクーラーは、長時間の推論セッションに対して安価で価値のある追加投資です。',
          },
          {
            q: 'Raspberry Pi AI HAT+ 2は本当にLLMをサポートしていますか?',
            a: 'はい、Raspberry Piのドキュメントによれば対応しています。Hailo-10H NPUは、Hailo GenAI Model Zooの小型モデル群をHailo Ollamaサーバー経由で実行し、APIやブラウザのチャットUIから利用できます。',
          },
          {
            q: 'Raspberry Pi 5でLLMを動かすにはOllamaが最良の方法ですか?',
            a: '素のPi 5でのCPUのみの推論には、Ollamaが最もシンプルな選択肢です。llama.cppは量子化やビルドフラグをより手動で制御できます。AI HAT+ 2は、標準のOllama CPU経路ではなく、独自の別のHailo Ollamaサーバーを使用します。',
          },
          {
            q: 'Raspberry Pi 5はローカルLLMを使った音声アシスタントに向いていますか?',
            a: '非常に小さいモデルと現実的な遅延の期待を持てば可能です — より高速なミニPC、GPU、Macの選択肢と並んでPi 5のCPUのみの運用を複数のハードウェア階層の1つとして扱う<a href="/ja/power-local-llm/build-local-voice-assistant">ローカル音声アシスタントの構築ガイド</a>をご覧ください。',
          },
          {
            q: 'Pi 5でどんなローカルLLMにも必要な最小RAMは?',
            a: '8GB構成が快適な体験のための実用上の最低ラインです。4GB構成は技術的には1Bモデルを読み込めますが、デバイス上で動く他のもののための余裕がほとんど残りません。',
          },
          {
            q: 'Raspberry Pi 5に最適なLLMは?',
            a: '速度重視ならLlama 3.2 1BかQwen3 1.7Bから始めてください。大きめのモデルを使いたく待てるならLlama 3.2 3Bです。CNX SoftwareがCompute Module 5で行ったCPUテストでは、1.5Bモデルが毎秒約9-12トークンなのに対し約4.8トークンでした。',
          },
          {
            q: 'LLMではAI HAT+ 2はRaspberry Pi 5のCPUより速いですか?',
            a: 'ここで引用した第三者テストでは速くありません。CNX Softwareの測定ではDeepSeek-R1 1.5BがNPUで毎秒6.7トークン、Compute Module 5のCPUで9.0トークンで、Jeff Geerling氏も多くの場合CPUが上と報告しています。利点はCPUとRAMの負荷を減らせることです。',
          },
          {
            q: 'ローカルLLMには16GBのRaspberry Pi 5のほうがよいですか?',
            a: '速度ではなく、扱えるモデルの大きさで有利です。16GBならより大きな量子化モデルが入りますが、プロセッサは同じで、大きいモデルほど応答は遅くなります。1B-3Bモデルなら8GBで足ります。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[エッジAIシリコン ローカルLLM向け 2026](/ja/power-local-llm/edge-ai-hardware-for-local-llms) -- 出荷製品に実際に収まる構成とは：電力予算、熱設計、トークンあたりのジュール。',
          '[6GB VRAMに最適なローカルLLM](/ja/prompt-bites/best-local-llm-6gb-vram) — 本当に実用的な低予算GPU代替案',
          '[7Bモデルにはどれだけのメモリが必要?](/ja/prompt-bites/how-much-ram-for-7b-model) — Pi 5のCPUで7Bが厳しい理由',
          '[常時稼働Ollamaサーバーに最適なミニPC](/ja/prompt-bites/best-mini-pc-for-ollama-server-always-on) — より実用的な常時稼働の代替案',
          '[ローカル音声アシスタントを構築する](/ja/power-local-llm/build-local-voice-assistant) — Pi・ミニPC・GPUの各ハードウェア階層での現実的な遅延',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Raspberry Pi公式ドキュメント：AI(英語)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi：AI HAT+ 2の発表(英語)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software：AI HAT+ 2レビュー(英語)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling：AI HAT+ 2(英語)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo：モデル一覧](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Ollamaドキュメント：Linux](https://docs.ollama.com/linux)',
          '[Ollamaライブラリ：llama3.2のタグ](https://ollama.com/library/llama3.2/tags)',
          '[Ollamaライブラリ：qwen3のタグ](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-ko.webp',
    title: 'Raspberry Pi 5에서 로컬 LLM을 구동할 수 있는가?',
    seoTitle: '라즈베리파이 5 로컬 LLM: Ollama 설치 (2026)',
    metaDescription: '라즈베리파이 5는 Ollama로 1B-3B LLM을 구동합니다. 설치 명령, 초당 토큰 수, AI HAT+ 2와 CPU를 비교한 외부 테스트 결과를 정리했습니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Raspberry Pi 5를 로컬 LLM 프로젝트에 고려하는 애호가',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>예 — 라즈베리파이 5(Raspberry Pi 5)에서 로컬 LLM을 구동할 수 있으며, Ollama가 가장 쉬운 방법입니다. 8GB 보드는 Llama 3.2 1B, Llama 3.2 3B, Qwen3 1.7B 같은 모델을 CPU만으로 처리합니다.</strong> 공식 Raspberry Pi AI HAT+ 2는 자체 메모리를 갖춘 Hailo-10H NPU로 모델을 옮기지만, 외부 테스트에서는 텍스트 생성이 CPU보다 느렸습니다.',
    toc: [
      { label: '빠른 답변', anchor: '#quick-answer' },
      { label: '예산형 구성: Pi 5 단독', anchor: '#best-pick' },
      { label: '라즈베리파이 5에 Ollama 설치', anchor: '#ollama-setup' },
      { label: '속도: 초당 토큰 수', anchor: '#speed' },
      { label: 'AI HAT+ 2: 속도보다 부하 분산', anchor: '#ai-hat' },
      { label: 'Pi 5 대 Pi 5+AI HAT+2 대 GPU PC', anchor: '#comparison' },
      { label: '지속적인 추론을 위한 냉각', anchor: '#cooling' },
      { label: '상시 가동 서버를 위한 NVMe 스토리지', anchor: '#storage' },
      { label: '실제로 무엇을 만들 수 있는가?', anchor: '#what-can-build' },
      { label: '결론', anchor: '#bottom-line' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
      { label: '출처', anchor: '#sources' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'Raspberry Pi 5에서 로컬 LLM을 구동할 수 있습니까?',
        answer: '예. Pi 5(8GB)는 Ollama나 llama.cpp로 CPU만으로 1B-3B 모델을 구동하며, 이것이 대략적인 실용 범위입니다. 공식 Raspberry Pi AI HAT+ 2(Hailo-10H NPU)는 자체 Hailo Ollama 서버로 CPU의 작업을 대신하지만, 외부 테스트에서는 LLM 텍스트 생성이 CPU보다 느렸습니다.',
        bullets: [
          '최적의 예산형 구성: Pi 5 8GB + 능동 냉각 — 아주 작은 모델을 실험하는 가장 저렴한 방법.',
          'AI HAT+ 2: 자체 NPU와 8GB RAM에서 모델을 실행해 Pi의 부담을 덜지만, 외부 테스트에서 LLM이 더 빨라지지는 않았습니다.',
          'Pi 단독 모델 범위: Q4 기준 약 1B-3B 파라미터 — 데스크톱 GPU 속도를 기대하지 마십시오.',
          '최적의 용도: 사적인 상시 가동 비서, 홈 오토메이션, 오프라인 실험 — 빠른 일상용 챗봇이 아닙니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: '현재 가격 확인',
        label: 'Raspberry Pi 5 8GB 가격 확인하기',
      },
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: '현재 가격 확인',
        label: 'Raspberry Pi AI HAT+ 2 가격 확인하기',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '예 — 8GB Raspberry Pi 5는 Ollama나 llama.cpp로 CPU만으로 1B-3B 모델을 구동합니다',
          '공식 Raspberry Pi AI HAT+ 2는 Hailo-10H NPU와 자체 Hailo Ollama 서버를 추가하지만, 외부 테스트에서는 LLM 속도가 Pi 5 CPU보다 느렸습니다',
          '8GB 구성을 구매하십시오 — 4GB는 모델과 OS를 위한 여유가 너무 부족합니다',
          '짧은 테스트뿐 아니라 지속적인 추론 워크로드에는 능동 냉각을 추가할 가치가 있습니다',
          '최적의 용도: 사적인 상시 가동 비서, 홈 오토메이션, 오프라인 실험 — 빠른 일상용 챗봇이 아닙니다',
          '진지한 7B 이상의 로컬 LLM 작업에는 GPU PC나 미니 PC가 어떤 Pi 5 구성보다도 뛰어납니다',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '라즈베리파이 5는 CPU에서 Ollama로 1B-3B 파라미터의 로컬 LLM을 구동합니다. Raspberry Pi AI HAT+ 2는 이 작업을 Hailo-10H NPU로 옮길 수 있지만, 외부 테스트에서 더 빠르지는 않았습니다.',
          },
          {
            type: 'plain-terms',
            text: '쉽게 말해, Pi 5는 작은 AI 모델을 크지 않은 속도로 돌릴 수 있습니다. AI HAT+ 2를 달면 모델이 도는 동안 Pi 본체에 여유가 생기지만, 여기에 인용한 테스트에서 생성 속도가 빨라지지는 않았습니다.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '예산형 구성: Raspberry Pi 5 단독',
        content: [
          '<strong>순정 Raspberry Pi 5(8GB)는 Ollama나 llama.cpp를 통해 Q4 양자화된 1B-3B 파라미터 모델 — Llama 3.2 1B, Llama 3.2 3B, Qwen3 1.7B 같은 모델 — 을 구동합니다.</strong> 모든 것이 쿼드코어 CPU에서 실행됩니다. Pi 5의 통합 VideoCore GPU는 실용적인 llama.cpp 가속기가 아니므로, 순정 보드에서는 의미 있는 GPU 속도 향상이 없습니다.',
          '<a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software의 2026년 1월 테스트</a>에서 Compute Module 5 CPU의 Ollama는 1.5B 모델로 초당 약 9-12 토큰, Llama 3.2 3B로 약 4.8 토큰을 냈습니다. 데스크톱 GPU보다 훨씬 느리지만 짧은 질문과 실험에는 쓸 만합니다.',
          '최적의 용도: 간단한 질의를 위한 오프라인 비서, Home Assistant 실험, 자동화 스크립트, 로컬 추론의 작동 방식을 배우는 것. 8GB 구성을 구매하십시오 — 4GB 모델은 모델과 Raspberry Pi OS를 위한 여유가 너무 부족합니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: '현재 가격 확인',
            label: 'Raspberry Pi 5 8GB 가격 확인하기',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: '라즈베리파이 5에 Ollama 설치하는 방법',
        content: [
          '<strong>64비트 Raspberry Pi OS에서 <a href="https://docs.ollama.com/linux">공식 Linux 설치 스크립트</a>로 Ollama를 설치한 다음, 명령 하나로 작은 모델을 실행합니다.</strong> 처음 실행하면 모델을 내려받습니다. <a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b는 약 1.3 GB, llama3.2:3b는 약 2.0 GB</a>, <a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b는 약 1.4 GB</a>입니다. --verbose 옵션을 붙이면 eval rate, 즉 초당 토큰 수가 표시됩니다.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: '라즈베리파이 5의 로컬 LLM은 얼마나 빠릅니까?',
        content: [
          '<strong>CPU 기준으로 1.5B 모델은 초당 약 9-12 토큰, 3B 모델은 5 토큰 미만입니다.</strong> 자체 측정이 아니라 <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>의 수치입니다. CPU 측정에는 Compute Module 5(Pi 5와 같은 프로세서), NPU 측정에는 AI HAT+ 2를 장착한 Pi 5 2GB가 쓰였습니다. 작성자는 NPU 수치에 프롬프트 처리 시간이 포함되어 다소 낮을 수 있다고 밝혔습니다. <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a>의 테스트에서도 대부분 8GB Pi 5의 CPU가 더 빨랐습니다.',
        ],
        columns: ['모델', 'Pi CPU (CM5)', 'AI HAT+ 2'],
        rows: [
          { '모델': 'DeepSeek-R1 1.5B', 'Pi CPU (CM5)': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { '모델': 'Qwen2 1.5B', 'Pi CPU (CM5)': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { '모델': 'Qwen2.5 1.5B', 'Pi CPU (CM5)': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { '모델': 'Qwen2.5-Coder 1.5B', 'Pi CPU (CM5)': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { '모델': 'Llama 3.2 3B', 'Pi CPU (CM5)': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2: CPU는 비워 주지만 테스트에서 더 빠르지 않았습니다',
        content: [
          '<strong>공식 Raspberry Pi AI HAT+ 2는 Pi 5에 Hailo-10H NPU와 8GB 전용 메모리를 더해, Pi의 CPU와 RAM을 거의 쓰지 않고 모델을 구동합니다.</strong> <a href="https://www.raspberrypi.com/documentation/computers/ai.html">Raspberry Pi 공식 문서</a>는 네트워크나 브라우저 채팅 UI로 접속하는 Hailo Ollama 서버를 통한 LLM 실행 방법을 설명합니다.',
          'Raspberry Pi가 <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">밝힌 성능은 40 TOPS(INT4)</a>이며, 출시 당시 1B-1.5B 파라미터 모델 5개가 제시되었습니다. <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">Hailo의 모델 목록</a>에는 현재 Qwen3 1.7B, Gemma 4 E2B, Qwen3 4B도 있으며, Hailo는 4B 모델의 속도를 초당 약 2 토큰으로 제시합니다.',
          '카메라나 비전 처리 같은 다른 작업을 위해 CPU를 비워 두고 싶고 아직 성숙 중인 소프트웨어도 괜찮다면 구매할 만합니다. 2026년 1월에 출시되었습니다. 채팅 답변만 빠르게 하고 싶다면 필요하지 않습니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: '현재 가격 확인',
            label: 'Raspberry Pi AI HAT+ 2 가격 확인하기',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 대 Pi 5 + AI HAT+ 2 대 GPU PC',
        content: [
          '<strong>모델 크기와 속도에서는 GPU PC가 확실히 앞섭니다. AI HAT+ 2가 주로 바꾸는 것은 작은 모델이 실행되는 위치이며, 인용한 테스트에서 속도는 늘지 않았습니다.</strong>',
        ],
        columns: ['구성', '로컬 AI 성능', '최적의 용도'],
        rows: [
          { '구성': 'Pi 5 단독', '로컬 AI 성능': '1B-3B 모델, CPU만', '최적의 용도': '가장 저렴한 실험, 학습' },
          { '구성': 'Pi 5 + AI HAT+ 2', '로컬 AI 성능': '별도 NPU에서 소형 모델 실행', '최적의 용도': 'CPU 여유 확보, 비전 프로젝트' },
          { '구성': 'GPU PC / 미니 PC', '로컬 AI 성능': '7B 이상 모델, 훨씬 빠름', '최적의 용도': '진지한 일상용 로컬 LLM 사용' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: '지속적인 추론을 위한 냉각',
        content: [
          '지속적인 CPU 또는 NPU 집약적 추론은 가벼운 사용보다 기기를 더 뜨겁게 만듭니다 — 공식 Raspberry Pi 액티브 쿨러(온도 제어 팬이 달린 클립형 히트싱크)는 짧은 테스트가 아닌 장시간 추론을 계획한다면 저렴하고 잘 문서화된 추가 요소입니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: '현재 가격 확인',
            label: 'Raspberry Pi 5 액티브 쿨러 가격 확인하기',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: '상시 가동 서버를 위한 NVMe 스토리지',
        content: [
          'Pi가 상시 가동 로컬 AI 서버가 된다면, Pi 5의 PCIe 인터페이스를 사용하는 공식 Raspberry Pi M.2 HAT+를 통한 NVMe 스토리지가 지속적인 읽기/쓰기 부하에서 microSD 카드보다 더 신뢰할 수 있습니다 — 가벼운 테스트 단계를 넘어서면 추가할 가치가 있습니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: '현재 가격 확인',
            label: 'Raspberry Pi M.2 HAT+ 가격 확인하기',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: '실제로 무엇을 만들 수 있는가?',
        content: [
          'Pi 5 로컬 LLM 구성은 사적인 홈 비서 실험, 홈 오토메이션 통합(Pi급 하드웨어에서의 현실적인 지연 시간 기대치를 알아보려면 <a href="/ko/power-local-llm/build-local-voice-assistant">로컬 음성 비서 구축 가이드</a> 참조), 간단한 문서 분류, 빠른 응답이 필요 없는 상시 가동 오프라인 서비스에 적합합니다.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: '결론',
        content: [
          '<strong>가장 간단한 선택: 1B-3B 모델과 실험에는 추가 보드 없는 Pi 5 8GB.</strong> AI HAT+ 2는 비전 처리 등 다른 작업을 위해 CPU를 비워야 할 때만 추가하십시오. 전반적인 성능은 GPU PC나 <a href="/ko/local-llms/best-mini-pcs-local-llm">로컬 LLM용 미니 PC</a>가 가장 좋습니다 — 7B 이상 모델에서는 어떤 Pi 구성도 따라가지 못합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Raspberry Pi 5는 LLM 추론에 능동 냉각이 필요합니까?',
            a: '지속적인 부하에서는 필요합니다. 지속적인 CPU 또는 NPU 집약적 추론은 가벼운 사용보다 Pi 5를 더 뜨겁게 만들며, 공식 액티브 쿨러는 긴 추론 세션에 저렴하고 가치 있는 추가 요소입니다.',
          },
          {
            q: 'Raspberry Pi AI HAT+ 2는 실제로 LLM을 지원합니까?',
            a: '예, Raspberry Pi 공식 문서에 따르면 지원합니다. Hailo-10H NPU는 Hailo Ollama 서버를 통해 Hailo GenAI Model Zoo의 소형 모델들을 실행하며, API나 브라우저 채팅 UI로 사용할 수 있습니다.',
          },
          {
            q: 'Raspberry Pi 5에서 LLM을 구동하는 가장 좋은 방법은 Ollama입니까?',
            a: 'Ollama는 순정 Pi 5에서 CPU 전용 추론을 위한 가장 간단한 옵션입니다. llama.cpp는 양자화와 빌드 플래그에 대해 더 수동적인 제어를 제공합니다. AI HAT+ 2는 표준 Ollama CPU 경로 대신 자체적인 별도 Hailo Ollama 서버를 사용합니다.',
          },
          {
            q: 'Raspberry Pi 5는 로컬 LLM을 갖춘 음성 비서에 좋습니까?',
            a: '매우 작은 모델과 현실적인 지연 시간 기대치가 있을 때만 가능합니다 — 더 빠른 미니 PC, GPU, Mac 옵션과 나란히 CPU 전용 Pi 5를 여러 하드웨어 등급 중 하나로 다루는 <a href="/ko/power-local-llm/build-local-voice-assistant">로컬 음성 비서 구축 가이드</a>를 참조하십시오.',
          },
          {
            q: 'Pi 5에서 어떤 로컬 LLM이든 실행하는 데 필요한 최소 RAM은 얼마입니까?',
            a: '8GB 구성이 편안한 경험을 위한 실질적인 최소치입니다. 4GB 구성은 기술적으로 1B 모델을 로드할 수 있지만 기기에서 실행되는 다른 것을 위한 여유가 거의 남지 않습니다.',
          },
          {
            q: '라즈베리파이 5에 가장 적합한 LLM은 무엇입니까?',
            a: '속도가 중요하면 Llama 3.2 1B나 Qwen3 1.7B로 시작하고, 더 큰 모델을 원하고 기다릴 수 있다면 Llama 3.2 3B를 써 보십시오. CNX Software가 Compute Module 5에서 한 CPU 테스트에서 1.5B 모델은 초당 약 9-12 토큰, 이 모델은 약 4.8 토큰이었습니다.',
          },
          {
            q: 'LLM에서 AI HAT+ 2가 라즈베리파이 5 CPU보다 빠릅니까?',
            a: '여기에 인용한 외부 테스트에서는 그렇지 않았습니다. CNX Software의 DeepSeek-R1 1.5B 측정에서 NPU는 초당 6.7 토큰, Compute Module 5의 CPU는 9.0 토큰이었고, Jeff Geerling도 대부분 CPU가 앞섰다고 보고했습니다. 장점은 CPU와 RAM의 부담을 덜어 주는 것입니다.',
          },
          {
            q: '로컬 LLM에는 16GB 라즈베리파이 5가 더 좋습니까?',
            a: '속도가 아니라 모델 크기 면에서 유리합니다. 16GB는 더 큰 양자화 모델을 담을 수 있지만 프로세서가 같고, 모델이 클수록 응답은 느려집니다. 1B-3B 모델이라면 8GB로 충분합니다.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[로컬 LLM용 엣지 AI 실리콘 2026](/ko/power-local-llm/edge-ai-hardware-for-local-llms) -- 실제 양산 제품에 들어가는 구성: 전력 예산, 열설계, 토큰당 줄(J).',
          '[6GB VRAM을 위한 최적의 로컬 LLM](/ko/prompt-bites/best-local-llm-6gb-vram) — 진정으로 실용적인 저예산 GPU 대안',
          '[7B 모델에는 얼마나 많은 RAM이 필요한가?](/ko/prompt-bites/how-much-ram-for-7b-model) — Pi 5 CPU에 7B가 버거운 이유',
          '[상시 가동 Ollama 서버를 위한 최적의 미니 PC](/ko/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 더 실용적인 상시 가동 대안',
          '[로컬 음성 비서 구축하기](/ko/power-local-llm/build-local-voice-assistant) — Pi, 미니 PC, GPU 하드웨어 등급 전반의 현실적인 지연 시간',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Raspberry Pi 공식 문서: AI(영문)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi: AI HAT+ 2 발표(영문)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software: AI HAT+ 2 리뷰(영문)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling: AI HAT+ 2(영문)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo: 모델 목록](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Ollama 문서: Linux](https://docs.ollama.com/linux)',
          '[Ollama 라이브러리: llama3.2 태그](https://ollama.com/library/llama3.2/tags)',
          '[Ollama 라이브러리: qwen3 태그](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-pt.webp',
    title: 'É Possível Rodar um LLM Local em um Raspberry Pi 5?',
    seoTitle: 'LLM Local no Raspberry Pi 5: Ollama + AI HAT+ 2 (2026)',
    metaDescription: 'Sim, o Raspberry Pi 5 roda modelos de 1B-3B com Ollama. Veja comandos de instalação, tokens por segundo e o AI HAT+ 2 comparado à CPU em testes.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: 'Entusiastas considerando um Raspberry Pi 5 para um projeto de LLM local',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Sim — um Raspberry Pi 5 roda um LLM local, e o Ollama é o jeito mais fácil: a placa de 8GB dá conta de modelos de 1B-3B como Llama 3.2 1B, Llama 3.2 3B ou Qwen3 1.7B só com a CPU.</strong> O Raspberry Pi AI HAT+ 2 oficial leva o modelo para uma NPU Hailo-10H com memória própria, mas em testes independentes ele gerou texto mais devagar que a CPU do Pi.',
    toc: [
      { label: 'Resposta Rápida', anchor: '#quick-answer' },
      { label: 'Configuração Econômica: Só o Pi 5', anchor: '#best-pick' },
      { label: 'Instalar o Ollama no Pi 5', anchor: '#ollama-setup' },
      { label: 'Velocidade: tokens por segundo', anchor: '#speed' },
      { label: 'AI HAT+ 2: alívio, não velocidade', anchor: '#ai-hat' },
      { label: 'Pi 5 vs Pi 5 + AI HAT+ 2 vs PC com GPU', anchor: '#comparison' },
      { label: 'Resfriamento para Inferência Sustentada', anchor: '#cooling' },
      { label: 'Armazenamento NVMe para um Servidor Sempre Ligado', anchor: '#storage' },
      { label: 'O Que Você Pode Realmente Construir?', anchor: '#what-can-build' },
      { label: 'Conclusão', anchor: '#bottom-line' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'Leitura Relacionada', anchor: '#related' },
      { label: 'Fontes', anchor: '#sources' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'É possível rodar um LLM local em um Raspberry Pi 5?',
        answer: 'Sim. O Pi 5 (8GB) roda modelos de 1B-3B com Ollama ou llama.cpp só na CPU, que é mais ou menos a faixa prática. O Raspberry Pi AI HAT+ 2 oficial (NPU Hailo-10H) tira esse trabalho da CPU por meio do próprio servidor Hailo Ollama, mas testes independentes o acharam mais lento que a CPU na geração de texto com LLM.',
        bullets: [
          'Melhor configuração econômica: Pi 5 8GB + resfriamento ativo — a forma mais barata de experimentar com modelos minúsculos.',
          'AI HAT+ 2: roda o modelo na própria NPU com 8GB de RAM e libera o Pi; em testes independentes não foi mais rápido com LLMs.',
          'Faixa de modelos só com o Pi 5: aproximadamente 1B-3B parâmetros em Q4 — não espere velocidade de GPU de desktop.',
          'Melhor uso: um assistente privado sempre ligado, automação residencial ou experimentação offline — não um chatbot rápido de uso diário.',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com.br/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5 (8GB)',
        productCategory: 'sbc',
        priceRange: 'Verificar preço atual',
        label: 'Confira o preço do Raspberry Pi 5 8GB',
      },
      {
        url: 'https://www.amazon.com.br/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: 'Verificar preço atual',
        label: 'Confira o preço do Raspberry Pi AI HAT+ 2',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Sim — o Raspberry Pi 5 de 8GB roda modelos de 1B-3B via Ollama ou llama.cpp usando apenas a CPU',
          'O Raspberry Pi AI HAT+ 2 oficial adiciona uma NPU Hailo-10H com servidor Hailo Ollama próprio, mas testes independentes o acharam mais lento que a CPU do Pi 5 com LLMs',
          'Compre a configuração de 8GB — a de 4GB deixa espaço demasiado pequeno para o modelo mais o sistema operacional',
          'O resfriamento ativo vale a pena para qualquer carga de inferência sustentada, não só testes breves',
          'Melhor uso: um assistente privado sempre ligado, automação residencial ou experimentação offline — não um chatbot rápido de uso diário',
          'Para uso sério de LLM local de 7B ou mais, um PC com GPU ou um mini PC vão superar qualquer configuração de Pi 5',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um Raspberry Pi 5 roda LLMs locais de 1B-3B parâmetros com Ollama na CPU; o Raspberry Pi AI HAT+ 2 pode assumir esse trabalho em uma NPU Hailo-10H, embora testes independentes não o tenham achado mais rápido.',
          },
          {
            type: 'plain-terms',
            text: 'Em termos simples: um Pi 5 consegue rodar modelos de IA pequenos em um ritmo modesto. A placa AI HAT+ 2 deixa o resto do Pi livre enquanto um modelo roda, mas nos testes citados aqui não gerou texto mais rápido.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Configuração Econômica: Raspberry Pi 5 Sozinho',
        content: [
          '<strong>Um Raspberry Pi 5 puro (8GB) roda modelos de 1B-3B parâmetros com quantização Q4 através do Ollama ou llama.cpp — modelos como Llama 3.2 1B, Llama 3.2 3B ou Qwen3 1.7B.</strong> Tudo roda na CPU quad-core: a GPU VideoCore integrada do Pi 5 não é um acelerador prático para o llama.cpp, então não há ganho relevante de GPU na placa pura.',
          'No <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">teste da CNX Software de janeiro de 2026</a>, o Ollama na CPU de um Compute Module 5 gerou cerca de 9-12 tokens por segundo com modelos de 1.5B e cerca de 4.8 com o Llama 3.2 3B: muito mais lento que uma GPU de desktop, mas utilizável para perguntas curtas e experimentos.',
          'Melhor para: assistentes offline para consultas simples, experimentos com Home Assistant, scripts de automação e aprender como funciona a inferência local. Compre a configuração de 8GB — o modelo de 4GB deixa espaço demasiado pequeno para um modelo mais o Raspberry Pi OS.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5 (8GB)',
            productCategory: 'sbc',
            priceRange: 'Verificar preço atual',
            label: 'Confira o preço do Raspberry Pi 5 8GB',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: 'Como instalar o Ollama no Raspberry Pi 5',
        content: [
          '<strong>Instale o Ollama no Raspberry Pi OS de 64 bits com o <a href="https://docs.ollama.com/linux">script oficial de instalação para Linux</a> e depois inicie um modelo pequeno com um comando.</strong> A primeira execução baixa o modelo: <a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b tem cerca de 1.3 GB e llama3.2:3b cerca de 2.0 GB</a>, e <a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b cerca de 1.4 GB</a>. A opção --verbose mostra o “eval rate”, ou seja, seus tokens por segundo.',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'Qual a velocidade de um LLM local no Raspberry Pi 5?',
        content: [
          '<strong>Na CPU, espere cerca de 9-12 tokens por segundo com modelos de 1.5B e menos de 5 com um modelo de 3B.</strong> São números de terceiros, da <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a>, não medições nossas: os testes de CPU usaram um Compute Module 5 (mesmo processador do Pi 5) e os de NPU um Pi 5 de 2GB com AI HAT+ 2. O autor avisa que os números da NPU podem incluir o processamento do prompt e estar um pouco baixos. <a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> também viu a CPU de um Pi 5 de 8GB mais rápida na maioria dos testes.',
        ],
        columns: ['Modelo', 'CPU do Pi (CM5)', 'AI HAT+ 2'],
        rows: [
          { 'Modelo': 'DeepSeek-R1 1.5B', 'CPU do Pi (CM5)': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { 'Modelo': 'Qwen2 1.5B', 'CPU do Pi (CM5)': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { 'Modelo': 'Qwen2.5 1.5B', 'CPU do Pi (CM5)': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { 'Modelo': 'Qwen2.5-Coder 1.5B', 'CPU do Pi (CM5)': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { 'Modelo': 'Llama 3.2 3B', 'CPU do Pi (CM5)': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2: libera a CPU, não foi mais rápido em testes',
        content: [
          '<strong>O Raspberry Pi AI HAT+ 2 oficial adiciona ao Pi 5 uma NPU Hailo-10H e 8GB de memória própria, então um modelo roda sem ocupar quase nada da CPU e da RAM do Pi.</strong> A <a href="https://www.raspberrypi.com/documentation/computers/ai.html">documentação da Raspberry Pi</a> explica o uso de LLMs com um servidor Hailo Ollama, que você acessa pela rede ou por uma interface de chat no navegador.',
          'A Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">informa 40 TOPS (INT4)</a> e listou cinco modelos de 1B-1.5B parâmetros no lançamento. A <a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">lista de modelos da Hailo</a> agora inclui também Qwen3 1.7B, Gemma 4 E2B e Qwen3 4B; a Hailo informa cerca de 2 tokens por segundo no modelo de 4B.',
          'Compre se quiser a CPU livre para outras tarefas, como câmera e visão computacional, e se não se incomodar com um software ainda novo. A Raspberry Pi lançou a placa em janeiro de 2026. Se você só quer respostas mais rápidas no chat, pode dispensar.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: 'Verificar preço atual',
            label: 'Confira o preço do Raspberry Pi AI HAT+ 2',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 vs Pi 5 + AI HAT+ 2 vs um PC com GPU',
        content: [
          '<strong>Um PC com GPU vence com folga em tamanho de modelo e velocidade; o AI HAT+ 2 muda principalmente onde um modelo pequeno roda; nos testes citados não trouxe mais velocidade.</strong>',
        ],
        columns: ['Configuração', 'Capacidade de IA local', 'Melhor para'],
        rows: [
          { 'Configuração': 'Só o Pi 5', 'Capacidade de IA local': 'Modelos 1B-3B, só CPU', 'Melhor para': 'Experimento mais barato, aprendizado' },
          { 'Configuração': 'Pi 5 + AI HAT+ 2', 'Capacidade de IA local': 'Modelos pequenos em uma NPU separada', 'Melhor para': 'Manter a CPU livre, projetos de visão' },
          { 'Configuração': 'PC com GPU / mini PC', 'Capacidade de IA local': 'Modelos 7B+, muito mais rápido', 'Melhor para': 'Uso diário sério de LLM local' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: 'Resfriamento para Inferência Sustentada',
        content: [
          'Inferência sustentada e pesada de CPU ou NPU deixa o dispositivo mais quente que o uso casual — o cooler ativo oficial da Raspberry Pi (um dissipador de encaixe com ventoinha controlada por temperatura) é uma adição barata e bem documentada se você planeja rodar inferência por períodos prolongados em vez de testes breves.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: 'Verificar preço atual',
            label: 'Confira o preço do cooler ativo do Raspberry Pi 5',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: 'Armazenamento NVMe para um Servidor Sempre Ligado',
        content: [
          'Se o Pi virar um servidor de IA local sempre ligado, o armazenamento NVMe via o Raspberry Pi M.2 HAT+ oficial (que usa a interface PCIe do Pi 5) é mais confiável sob carga sustentada de leitura/escrita do que um cartão microSD — vale a pena adicionar assim que você passar da fase de testes casuais.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com.br/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: 'Verificar preço atual',
            label: 'Confira o preço do Raspberry Pi M.2 HAT+',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: 'O Que Você Pode Realmente Construir?',
        content: [
          'Uma configuração de LLM local no Pi 5 serve para experimentos de assistente doméstico privado, integrações de automação residencial (veja nosso guia para <a href="/pt/power-local-llm/build-local-voice-assistant">construir um assistente de voz local</a> para expectativas realistas de latência em hardware classe Pi), classificação simples de documentos e serviços offline sempre ligados que não precisam de respostas rápidas.',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: 'Conclusão',
        content: [
          '<strong>O mais simples: um Pi 5 de 8GB sem acessórios para modelos de 1B-3B e experimentos.</strong> Adicione o AI HAT+ 2 apenas se a CPU precisar ficar livre para outras tarefas, como visão. Melhor desempenho geral: um PC com GPU ou um <a href="/pt/local-llms/best-mini-pcs-local-llm">mini PC feito para LLMs locais</a> — para modelos de 7B ou mais, nenhuma configuração de Pi chega perto.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O Raspberry Pi 5 precisa de resfriamento ativo para inferência de LLM?',
            a: 'Sim, para cargas sustentadas. Inferência sustentada e pesada de CPU ou NPU deixa o Pi 5 mais quente que o uso casual, e o cooler ativo oficial é uma adição barata e que vale a pena para sessões de inferência mais longas.',
          },
          {
            q: 'O Raspberry Pi AI HAT+ 2 realmente suporta LLMs?',
            a: 'Sim, segundo a documentação da Raspberry Pi. A NPU Hailo-10H roda um conjunto de modelos pequenos do Hailo GenAI Model Zoo por meio de um servidor Hailo Ollama, acessível por API ou por uma interface de chat no navegador.',
          },
          {
            q: 'O Ollama é a melhor forma de rodar um LLM em um Raspberry Pi 5?',
            a: 'O Ollama é a opção mais simples para inferência somente por CPU no Pi 5 puro. O llama.cpp dá mais controle manual sobre quantização e flags de build. O AI HAT+ 2 usa seu próprio servidor Hailo Ollama separado, em vez do caminho padrão de CPU do Ollama.',
          },
          {
            q: 'Um Raspberry Pi 5 é bom para rodar um assistente de voz com LLM local?',
            a: 'Apenas com um modelo muito pequeno e expectativas realistas de latência — veja nosso guia para <a href="/pt/power-local-llm/build-local-voice-assistant">construir um assistente de voz local</a>, que aborda o Pi 5 somente com CPU como um dos vários níveis de hardware ao lado de opções mais rápidas de mini PC, GPU e Mac.',
          },
          {
            q: 'Qual é a RAM mínima para qualquer LLM local em um Pi 5?',
            a: 'A configuração de 8GB é o mínimo prático para uma experiência confortável. A configuração de 4GB tecnicamente consegue carregar um modelo de 1B, mas deixa muito pouco espaço para qualquer outra coisa rodando no dispositivo.',
          },
          {
            q: 'Qual é o melhor LLM para o Raspberry Pi 5?',
            a: 'Comece com Llama 3.2 1B ou Qwen3 1.7B se a velocidade importa, e experimente o Llama 3.2 3B se preferir um modelo maior e puder esperar: no teste de CPU da CNX Software em um Compute Module 5 ele ficou em cerca de 4.8 tokens por segundo, contra 9-12 dos modelos de 1.5B.',
          },
          {
            q: 'O AI HAT+ 2 é mais rápido que a CPU do Raspberry Pi 5 com LLMs?',
            a: 'Não nos testes independentes citados aqui. A CNX Software mediu 6.7 tokens por segundo na NPU contra 9.0 na CPU de um Compute Module 5 com o DeepSeek-R1 1.5B, e Jeff Geerling viu a CPU na frente na maioria dos casos. A vantagem é aliviar a CPU e a RAM.',
          },
          {
            q: 'Um Raspberry Pi 5 de 16GB é melhor para LLMs locais?',
            a: 'Ele ajuda no tamanho do modelo, não na velocidade: 16GB comportam modelos quantizados maiores, mas o processador é o mesmo e modelos grandes respondem mais devagar. Para modelos de 1B-3B, 8GB bastam.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura Relacionada',
        items: [
          '[Silicio de IA de Borda para LLMs Locais 2026](/pt/power-local-llm/edge-ai-hardware-for-local-llms) -- O que realmente cabe em um produto de serie: orcamento de potencia, projeto termico, joules por token.',
          '[Melhor LLM Local para 6 GB de VRAM](/pt/prompt-bites/best-local-llm-6gb-vram) — uma alternativa de GPU de baixo orçamento genuinamente prática',
          '[Quanta RAM um Modelo de 7B Precisa?](/pt/prompt-bites/how-much-ram-for-7b-model) — por que 7B é pesado demais para a CPU de um Pi 5',
          '[Melhor Mini PC para um Servidor Ollama Sempre Ligado](/pt/prompt-bites/best-mini-pc-for-ollama-server-always-on) — uma alternativa mais prática sempre ligada',
          '[Construir um Assistente de Voz Local](/pt/power-local-llm/build-local-voice-assistant) — latência realista entre os níveis de hardware Pi, mini PC e GPU',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação da Raspberry Pi: AI (em inglês)](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi: apresentação do AI HAT+ 2 (em inglês)](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software: análise do AI HAT+ 2 (em inglês)](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling: AI HAT+ 2 (em inglês)](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo: lista de modelos](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Documentação do Ollama: Linux](https://docs.ollama.com/linux)',
          '[Biblioteca do Ollama: tags do llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Biblioteca do Ollama: tags do qwen3](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Quick Answers',
    heroImage: '/images/local-llm-raspberry-pi-5-overview-hero-zh.webp',
    title: 'Raspberry Pi 5 能运行本地 LLM 吗？',
    seoTitle: 'Raspberry Pi 5 本地LLM：Ollama 2026',
    metaDescription: '可以：Raspberry Pi 5 能用 Ollama 运行 1B-3B 模型。本文给出安装命令、每秒 token 数，以及 AI HAT+ 2 与 CPU 的第三方实测对比结果。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    current_models_mentioned: ['Llama 3.2 1B', 'Llama 3.2 3B', 'Qwen3 1.7B', 'Qwen3 4B', 'DeepSeek-R1 1.5B', 'Qwen2.5 1.5B', 'Gemma 4 E2B'],
    current_hardware_mentioned: ['Raspberry Pi 5 8GB', 'Raspberry Pi AI HAT+ 2', 'Hailo-10H'],
    educationalLevel: 'Intermediate',
    audience: '考虑将 Raspberry Pi 5 用于本地 LLM 项目的爱好者',
    affiliateDisclosure: true,
    siblingBites: ['best-local-llm-6gb-vram', 'how-much-ram-for-7b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>可以——Raspberry Pi 5 能运行本地 LLM，最简单的方式是 Ollama：8GB 版本仅靠 CPU 就能运行 Llama 3.2 1B、Llama 3.2 3B 或 Qwen3 1.7B 等 1B-3B 模型。</strong>官方 Raspberry Pi AI HAT+ 2 可把模型放到自带内存的 Hailo-10H NPU 上运行，但在第三方测试中，它生成文本比树莓派的 CPU 更慢。',
    toc: [
      { label: '快速答案', anchor: '#quick-answer' },
      { label: '经济型方案：仅 Pi 5', anchor: '#best-pick' },
      { label: '在 Pi 5 上安装 Ollama', anchor: '#ollama-setup' },
      { label: '速度：每秒 token 数', anchor: '#speed' },
      { label: 'AI HAT+ 2：减负而非提速', anchor: '#ai-hat' },
      { label: 'Pi 5 对比 Pi 5+AI HAT+2 对比 GPU PC', anchor: '#comparison' },
      { label: '持续推理的散热方案', anchor: '#cooling' },
      { label: '常开服务器的 NVMe 存储', anchor: '#storage' },
      { label: '实际能构建什么？', anchor: '#what-can-build' },
      { label: '结论', anchor: '#bottom-line' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
      { label: '参考来源', anchor: '#sources' },
    ],
    quickAnswerTop: {
      zh: {
        question: 'Raspberry Pi 5 能运行本地 LLM 吗？',
        answer: '可以。Pi 5（8GB）仅靠 CPU 就能通过 Ollama 或 llama.cpp 运行 1B-3B 模型，这大致是实用范围。官方 Raspberry Pi AI HAT+ 2（Hailo-10H NPU）通过自带的 Hailo Ollama 服务器分担 CPU 的工作，但第三方测试发现它生成 LLM 文本比 CPU 慢。',
        bullets: [
          '最佳经济型方案：Pi 5 8GB + 主动散热——尝试极小模型的最便宜方式。',
          'AI HAT+ 2：用自带 NPU 和 8GB 内存运行模型，让树莓派腾出资源；第三方测试中运行 LLM 并没有更快。',
          '仅用 Pi 5 时的模型范围：Q4 下约 1B-3B 参数——不要期待桌面级 GPU 的速度。',
          '最佳用途：私人常开助手、家庭自动化或离线实验——而非快速的日常聊天机器人。',
        ],
        updatedDate: '2026-12',
      },
    },
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
        productName: 'Raspberry Pi 5（8GB）',
        productCategory: 'sbc',
        priceRange: '查看当前价格',
        label: '查看 Raspberry Pi 5 8GB 价格',
      },
      {
        url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
        productName: 'Raspberry Pi AI HAT+ 2',
        productCategory: 'accessory',
        priceRange: '查看当前价格',
        label: '查看 Raspberry Pi AI HAT+ 2 价格',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '可以——8GB 版 Raspberry Pi 5 仅靠 CPU 通过 Ollama 或 llama.cpp 运行 1B-3B 模型',
          '官方 Raspberry Pi AI HAT+ 2 增加了 Hailo-10H NPU 和专用的 Hailo Ollama 服务器，但第三方测试发现它运行 LLM 比 Pi 5 的 CPU 慢',
          '请购买 8GB 配置——4GB 版本为模型加操作系统留出的余量太少',
          '对于任何持续的推理工作负载，而不仅是简短测试，主动散热都值得添加',
          '最佳用途：私人常开助手、家庭自动化或离线实验——而非快速的日常聊天机器人',
          '对于认真的 7B 及以上本地 LLM 使用，GPU PC 或迷你 PC 会胜过任何 Pi 5 配置',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Raspberry Pi 5 可通过 Ollama 在 CPU 上运行 1B-3B 参数的本地 LLM；Raspberry Pi AI HAT+ 2 可以把这项工作转到 Hailo-10H NPU 上，但第三方测试并未发现它更快。',
          },
          {
            type: 'plain-terms',
            text: '简单来说：Pi 5 能以不算快的速度运行小型 AI 模型。加装 AI HAT+ 2 后，模型运行时树莓派本身更空闲，但在本文引用的测试中，生成速度并没有更快。',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '经济型方案：仅使用 Raspberry Pi 5',
        content: [
          '<strong>裸机 Raspberry Pi 5（8GB）可通过 Ollama 或 llama.cpp 运行 Q4 量化的 1B-3B 参数模型——如 Llama 3.2 1B、Llama 3.2 3B 或 Qwen3 1.7B。</strong>一切都在四核 CPU 上运行：Pi 5 集成的 VideoCore GPU 并非实用的 llama.cpp 加速器，因此裸机主板上没有明显的 GPU 加速效果。',
          '在 <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software 2026 年 1 月的测试</a>中，Ollama 在 Compute Module 5 的 CPU 上运行 1.5B 模型约为每秒 9-12 个 token，Llama 3.2 3B 约为 4.8 个——远慢于台式机 GPU，但足以应付简短提问和实验。',
          '最适合：简单查询的离线助手、Home Assistant 实验、自动化脚本，以及学习本地推理的工作原理。请购买 8GB 配置——4GB 版本为模型加 Raspberry Pi OS 留出的余量太少。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%208GB',
            productName: 'Raspberry Pi 5（8GB）',
            productCategory: 'sbc',
            priceRange: '查看当前价格',
            label: '查看 Raspberry Pi 5 8GB 价格',
          },
        ],
      },
      ollamaSetup: {
        id: 'ollama-setup',
        title: '如何在 Raspberry Pi 5 上安装 Ollama',
        content: [
          '<strong>在 64 位 Raspberry Pi OS 上用<a href="https://docs.ollama.com/linux">官方 Linux 安装脚本</a>安装 Ollama，然后用一条命令启动小模型。</strong>首次运行会下载模型：<a href="https://ollama.com/library/llama3.2/tags">llama3.2:1b 约 1.3 GB，llama3.2:3b 约 2.0 GB</a>，<a href="https://ollama.com/library/qwen3/tags">qwen3:1.7b 约 1.4 GB</a>。加上 --verbose 会显示 eval rate，也就是每秒 token 数。',
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3.2:1b --verbose',
        codeLanguage: 'bash',
      },
      speed: {
        id: 'speed',
        title: 'Raspberry Pi 5 上的本地 LLM 有多快？',
        content: [
          '<strong>仅用 CPU 时，1.5B 模型大约每秒 9-12 个 token，3B 模型不到 5 个。</strong>这是 <a href="https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/">CNX Software</a> 的第三方数据，并非本站实测：CPU 测试使用 Compute Module 5（与 Pi 5 处理器相同），NPU 测试使用装有 AI HAT+ 2 的 2GB 版 Pi 5。作者指出 NPU 数据可能包含提示词处理时间，因此可能略偏低。<a href="https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/">Jeff Geerling</a> 的测试同样发现，多数情况下 8GB 版 Pi 5 的 CPU 更快。',
        ],
        columns: ['模型', '树莓派 CPU（CM5）', 'AI HAT+ 2'],
        rows: [
          { '模型': 'DeepSeek-R1 1.5B', '树莓派 CPU（CM5）': '9.04 tok/s', 'AI HAT+ 2': '6.72 tok/s' },
          { '模型': 'Qwen2 1.5B', '树莓派 CPU（CM5）': '11.29 tok/s', 'AI HAT+ 2': '5.89 tok/s' },
          { '模型': 'Qwen2.5 1.5B', '树莓派 CPU（CM5）': '11.73 tok/s', 'AI HAT+ 2': '6.74 tok/s' },
          { '模型': 'Qwen2.5-Coder 1.5B', '树莓派 CPU（CM5）': '10.26 tok/s', 'AI HAT+ 2': '8.06 tok/s' },
          { '模型': 'Llama 3.2 3B', '树莓派 CPU（CM5）': '4.78 tok/s', 'AI HAT+ 2': '2.60 tok/s' },
        ],
      },
      aiHat: {
        id: 'ai-hat',
        title: 'AI HAT+ 2：解放 CPU，但实测中 LLM 并未更快',
        content: [
          '<strong>官方 Raspberry Pi AI HAT+ 2 为 Pi 5 增加了 Hailo-10H NPU 和 8GB 专用内存，模型运行时几乎不占用树莓派自身的 CPU 和内存。</strong><a href="https://www.raspberrypi.com/documentation/computers/ai.html">Raspberry Pi 官方文档</a>介绍了如何通过 Hailo Ollama 服务器运行 LLM，可经网络或浏览器聊天界面访问。',
          'Raspberry Pi <a href="https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/">标称 40 TOPS（INT4）</a>，发布时列出了五个 1B-1.5B 参数的模型。<a href="https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst">Hailo 的模型列表</a>现在还包括 Qwen3 1.7B、Gemma 4 E2B 和 Qwen3 4B；Hailo 给出的 4B 模型速度约为每秒 2 个 token。',
          '如果需要让 CPU 空出来处理摄像头和视觉等任务，并能接受尚不成熟的软件，可以购买。它于 2026 年 1 月发布。如果只想让聊天回答更快，则不必购买。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20AI%20HAT%2B%202',
            productName: 'Raspberry Pi AI HAT+ 2',
            productCategory: 'accessory',
            priceRange: '查看当前价格',
            label: '查看 Raspberry Pi AI HAT+ 2 价格',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Pi 5 对比 Pi 5 + AI HAT+ 2 对比 GPU PC',
        content: [
          '<strong>在模型规模和速度上，GPU 电脑明显胜出；AI HAT+ 2 主要改变的是小模型在哪里运行；在引用的测试中并未提升速度。</strong>',
        ],
        columns: ['方案', '本地 AI 能力', '最适合'],
        rows: [
          { '方案': '仅 Pi 5', '本地 AI 能力': '1B-3B 模型，仅 CPU', '最适合': '最便宜的实验、学习' },
          { '方案': 'Pi 5 + AI HAT+ 2', '本地 AI 能力': '在独立 NPU 上运行小模型', '最适合': '让 CPU 空闲、视觉项目' },
          { '方案': 'GPU PC / 迷你 PC', '本地 AI 能力': '7B 及以上模型，速度快得多', '最适合': '认真的日常本地 LLM 使用' },
        ],
      },
      cooling: {
        id: 'cooling',
        title: '持续推理的散热方案',
        content: [
          '持续的 CPU 或 NPU 密集型推理会让设备比日常使用时更热——如果你计划长时间运行推理而不只是简单测试，官方 Raspberry Pi 主动散热器（一款带温控风扇的卡扣式散热片）是一项便宜且有良好文档支持的补充配件。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%205%20Active%20Cooler',
            productName: 'Raspberry Pi 5 Active Cooler',
            productCategory: 'cooling',
            priceRange: '查看当前价格',
            label: '查看 Raspberry Pi 5 主动散热器价格',
          },
        ],
      },
      storage: {
        id: 'storage',
        title: '常开服务器的 NVMe 存储',
        content: [
          '如果 Pi 成为一台常开的本地 AI 服务器，通过使用 Pi 5 PCIe 接口的官方 Raspberry Pi M.2 HAT+ 实现 NVMe 存储，在持续读写负载下比 microSD 卡更可靠——一旦你超越随意测试阶段，这项投入就值得。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Raspberry%20Pi%20M.2%20HAT%2B',
            productName: 'Raspberry Pi M.2 HAT+',
            productCategory: 'storage',
            priceRange: '查看当前价格',
            label: '查看 Raspberry Pi M.2 HAT+ 价格',
          },
        ],
      },
      whatCanBuild: {
        id: 'what-can-build',
        title: '实际能构建什么？',
        content: [
          'Pi 5 本地 LLM 方案适合私人家庭助手实验、家庭自动化集成（关于 Pi 级硬件上现实的延迟预期，参见我们的<a href="/zh/power-local-llm/build-local-voice-assistant">本地语音助手搭建指南</a>）、简单的文档分类，以及不需要快速响应的常开离线服务。',
        ],
      },
      bottomLine: {
        id: 'bottom-line',
        title: '结论',
        content: [
          '<strong>最简单：用不带扩展板的 8GB 版 Pi 5 运行 1B-3B 模型和做实验。</strong>只有当 CPU 需要留给视觉等其他任务时，才需要加装 AI HAT+ 2。综合性能最好的是 GPU 电脑或<a href="/zh/local-llms/best-mini-pcs-local-llm">适合本地 LLM 的迷你主机</a>——运行 7B 以上模型，任何树莓派配置都相差很远。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Raspberry Pi 5 做 LLM 推理需要主动散热吗？',
            a: '持续负载下需要。持续的 CPU 或 NPU 密集型推理会让 Pi 5 比日常使用时更热，官方主动散热器对于较长的推理会话来说是一项便宜且值得的补充配件。',
          },
          {
            q: 'Raspberry Pi AI HAT+ 2 真的支持 LLM 吗？',
            a: '支持，依据是 Raspberry Pi 的官方文档。Hailo-10H NPU 通过 Hailo Ollama 服务器运行 Hailo GenAI Model Zoo 中的一组小模型，可通过 API 或浏览器聊天界面访问。',
          },
          {
            q: 'Ollama 是在 Raspberry Pi 5 上运行 LLM 的最佳方式吗？',
            a: '对于裸机 Pi 5 上仅使用 CPU 的推理，Ollama 是最简单的选择。llama.cpp 在量化和编译选项上提供更多手动控制。AI HAT+ 2 使用自己独立的 Hailo Ollama 服务器，而非标准的 Ollama CPU 路径。',
          },
          {
            q: 'Raspberry Pi 5 适合搭配本地 LLM 运行语音助手吗？',
            a: '只有在使用非常小的模型和现实的延迟预期下才可行——参见我们的<a href="/zh/power-local-llm/build-local-voice-assistant">本地语音助手搭建指南</a>，其中将仅用 CPU 的 Pi 5 列为多个硬件等级之一，与更快的迷你 PC、GPU 和 Mac 选项并列。',
          },
          {
            q: 'Pi 5 上运行任何本地 LLM 的最低内存要求是多少？',
            a: '8GB 配置是获得舒适体验的实际最低要求。4GB 配置技术上可以加载一个 1B 模型，但为设备上运行的其他任何东西留出的余量非常少。',
          },
          {
            q: 'Raspberry Pi 5 上最适合运行哪个 LLM？',
            a: '看重速度就从 Llama 3.2 1B 或 Qwen3 1.7B 开始；想用更大的模型且愿意等待，可以试 Llama 3.2 3B：在 CNX Software 用 Compute Module 5 做的 CPU 测试中，它约为每秒 4.8 个 token，而 1.5B 模型约为 9-12 个。',
          },
          {
            q: '运行 LLM 时，AI HAT+ 2 比 Raspberry Pi 5 的 CPU 快吗？',
            a: '在本文引用的第三方测试中并不快。CNX Software 用 DeepSeek-R1 1.5B 测得 NPU 每秒 6.7 个 token，Compute Module 5 的 CPU 为 9.0 个；Jeff Geerling 也发现多数情况下 CPU 领先。它的价值在于减轻 CPU 和内存负担。',
          },
          {
            q: '16GB 版 Raspberry Pi 5 更适合本地 LLM 吗？',
            a: '它有利于装下更大的模型，而不是提速：16GB 能容纳更大的量化模型，但处理器相同，模型越大回答越慢。运行 1B-3B 模型，8GB 就够了。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[面向本地 LLM 的边缘 AI 芯片 2026](/zh/power-local-llm/edge-ai-hardware-for-local-llms) -- 真正适合量产产品的方案：功耗预算、热设计、每 token 焦耳数，而非桌面级 tokens/秒。',
          '[6 GB 显存的最佳本地 LLM](/zh/prompt-bites/best-local-llm-6gb-vram) — 真正实用的低预算 GPU 替代方案',
          '[7B 模型需要多少内存？](/zh/prompt-bites/how-much-ram-for-7b-model) — 为什么 7B 对 Pi 5 的 CPU 来说很吃力',
          '[常开 Ollama 服务器的最佳迷你 PC](/zh/prompt-bites/best-mini-pc-for-ollama-server-always-on) — 更实用的常开替代方案',
          '[搭建本地语音助手](/zh/power-local-llm/build-local-voice-assistant) — Pi、迷你 PC 和 GPU 各硬件等级的真实延迟表现',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Raspberry Pi 官方文档：AI（英文）](https://www.raspberrypi.com/documentation/computers/ai.html)',
          '[Raspberry Pi：AI HAT+ 2 发布公告（英文）](https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/)',
          '[CNX Software：AI HAT+ 2 评测（英文）](https://www.cnx-software.com/2026/01/20/raspberry-pi-ai-hat-2-review-a-40-tops-ai-accelerator-tested-with-computer-vision-llm-and-vlm-workloads/)',
          '[Jeff Geerling：AI HAT+ 2（英文）](https://www.jeffgeerling.com/blog/2026/raspberry-pi-ai-hat-2/)',
          '[Hailo GenAI Model Zoo：模型列表](https://github.com/hailo-ai/hailo_model_zoo_genai/blob/main/docs/MODELS.rst)',
          '[Ollama 文档：Linux](https://docs.ollama.com/linux)',
          '[Ollama 模型库：llama3.2 标签](https://ollama.com/library/llama3.2/tags)',
          '[Ollama 模型库：qwen3 标签](https://ollama.com/library/qwen3/tags)',
        ],
      },
    },
  },
}
