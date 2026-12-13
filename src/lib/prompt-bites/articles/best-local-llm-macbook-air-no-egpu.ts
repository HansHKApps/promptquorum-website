import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-en.webp',
    title: 'Best Local LLM for a MacBook Air Without an eGPU in 2026',
    seoTitle: 'Best Local LLM for MacBook Air (No eGPU) 2026',
    metaDescription: 'The M5 MacBook Air is a capable portable laptop for local LLMs without an eGPU. For local AI, choose 24GB or 32GB unified memory — not the 16GB base model.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'MacBook Air buyers deciding how much unified memory to configure for local LLMs, some of whom assume they need an eGPU to run them',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>The M5 MacBook Air is a capable portable laptop for local LLMs without an eGPU — configure 24GB or 32GB unified memory, not the 16GB base model.</strong> Ollama and MLX on Apple Silicon run on the GPU built into the chip, so unified memory, which cannot be added after purchase, decides which models fit.',
    toc: [
      { label: 'Best Configuration for Local LLMs', anchor: '#best-pick' },
      { label: 'Which LLMs Fit', anchor: '#models' },
      { label: '24 GB vs 32 GB MacBook Air', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'What is the best MacBook Air configuration for local LLMs?',
        answer: 'The M5 MacBook Air with 32 GB unified memory is the best configuration for local AI use; 24 GB is the best-value pick if budget matters more. Skip the 16 GB base model if local LLMs are a primary reason you\'re buying. An eGPU does not speed up Ollama on Apple Silicon, so buy on memory.',
        bullets: [
          'M5 MacBook Air ships with 16 GB unified memory standard, configurable to 24 GB or 32 GB',
          'M5 brings 153 GB/s of memory bandwidth (28% faster than M4) and dedicated Neural Accelerators Apple markets specifically for on-device LLMs',
          '24 GB is the best-value pick for 7B-14B class models; 32 GB is the best configuration if local AI is a primary use case',
          'Ollama has no eGPU path on Apple Silicon — the unified memory you choose at purchase is what counts',
          'MacBook Air pricing varies by configuration and retailer — check current price rather than trusting a fixed figure',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'M5 MacBook Air: 24 GB unified memory is the best-value configuration for local LLMs; 32 GB is the best configuration if local AI is a primary reason you\'re buying',
          'Skip the 16 GB base model if local AI matters to you — unified memory cannot be upgraded after purchase',
          'Ollama and MLX use the Mac\'s built-in GPU, not an eGPU — unified memory is the upgrade that counts',
          'Apple gives the M5 153 GB/s of memory bandwidth, about 28% more than M4, and a Neural Accelerator in each GPU core',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best MacBook Air Configuration for Local LLMs',
        content: [
          '<strong>If local AI is one of the main reasons you\'re buying an M5 MacBook Air, configure it with 32 GB of unified memory.</strong> Apple Silicon shares memory between CPU and GPU, so the unified-memory figure on the spec sheet — not a separate VRAM number — is what determines which models fit. 32 GB gives comfortable headroom for 14B-class models and room to experiment with larger quantized models.',
          'If budget matters more than maximum headroom, 24 GB is the practical middle ground: enough for 7B-14B class models and about 20B at Q4, at a lower price than 32 GB. macOS and your apps share that memory, so not all of it is free for the model. Skip the 16 GB base configuration if local LLMs are a real reason you\'re buying the Air — memory can\'t be added after purchase.',
          'M5 itself is a real upgrade for this, not just a name change: Apple\'s M5 GPU adds a Neural Accelerator to every core, and Apple markets the chip specifically around running large language models on-device, backed by 153 GB/s of memory bandwidth — about 28% faster than M4.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'Check MacBook Air M5 24GB current price',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Check MacBook Air M5 32GB current price',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Which LLMs Can You Run on a MacBook Air?',
        content: [
          '<strong>Match the model to your unified memory: about 4B models on 8 GB, 9B on 16 GB, 20B on 24 GB and 27B on 32 GB.</strong> The download size is only the starting point; the context window and your open apps add to it, so leave several gigabytes free.',
          'These picks follow the download sizes in the Ollama library. PromptQuorum has not tested them on a MacBook Air. The 8 GB row applies to older Airs only; the M5 model starts at 16 GB.',
        ],
        columns: ['Unified memory', 'Ollama model', 'Download size'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': 'about 3–4 GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': 'about 7–8 GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': 'about 14 GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': 'about 17–19 GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '24 GB vs 32 GB MacBook Air for Local LLMs',
        content: [
          'The 16 GB base configuration is enough only if local AI is a minor, occasional use — it runs 7B to 9B class models but leaves little room for anything else. Since unified memory can\'t be upgraded after purchase, match your configuration to your actual use now.',
          'An eGPU does not raise these limits for Ollama or MLX: they work from the Mac\'s unified memory, so leave a later eGPU purchase out of this decision.',
        ],
        columns: ['Model size', 'On 24GB', 'On 32GB'],
        rows: [
          { '0': '7B-8B', '1': '🟢 Excellent', '2': '🟢 Excellent' },
          { '0': '13B-14B', '1': '🟢 Comfortable', '2': '🟢 Plenty of room' },
          { '0': '20B-30B', '1': '🟡 About 20B at Q4; 30B does not fit', '2': '🟢 Fits at Q4, tight with long context' },
          { '0': '70B', '1': '🔴 Not realistic', '2': '🔴 Not what to buy this for' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I add an eGPU to a MacBook Air, MacBook Pro, or iMac for local LLMs?',
            a: 'Not for Ollama, LM Studio or MLX on Apple Silicon: they run on the GPU built into the chip. Apple approved Tiny Corp\'s [TinyGPU driver](https://docs.tinygrad.org/tinygpu/) in April 2026, which lets AMD (RDNA3 or newer) and NVIDIA (Ampere or newer) cards in a Thunderbolt or USB4 enclosure do AI compute, but through the tinygrad framework, not through Ollama. PromptQuorum has not tested it. If your work depends on NVIDIA CUDA and an upgradeable GPU, a Windows or Linux machine is the more practical choice.',
          },
          {
            q: 'Is the 16 GB base MacBook Air enough for local LLMs?',
            a: 'It can run 7B to 9B class models at Q4, so it isn\'t useless. But memory can\'t be added after purchase, so if running larger local models matters to you, configure at least 24 GB at checkout.',
          },
          {
            q: 'Does the MacBook Air throttle during long LLM inference?',
            a: 'It can. The MacBook Air has no fan, so long, continuous work such as batch jobs or agent runs can slow down as the chip heats up. Short chats are usually unaffected. PromptQuorum has not measured the slowdown.',
          },
          {
            q: 'Should I buy a MacBook Pro instead for local LLMs?',
            a: 'Only if you need active cooling for sustained workloads or want unified-memory configurations above 32 GB — the MacBook Pro lineup goes up to 64 GB with M5 Pro or 128 GB with M5 Max, ceilings the MacBook Air doesn\'t offer.',
          },
          {
            q: 'Does Ollama or MLX run better on a MacBook Air?',
            a: 'Both run on the Mac\'s GPU. MLX is Apple\'s own machine learning framework, and Ollama offers MLX builds of some models (tags ending in -mlx or -nvfp4), so you can use them without leaving Ollama. For a first setup, Ollama or LM Studio is a simple start.',
          },
          {
            q: 'Can a MacBook Air run local LLMs and AI agents?',
            a: 'Yes, for small and mid-size models. Install Ollama or LM Studio, pick a model that fits your memory, and it runs on your own machine. Chat, summaries and short coding tasks suit the Air; long agent runs keep it under load, where the missing fan matters.',
          },
          {
            q: 'Which local LLM should I run on an M1 to M4 MacBook Air?',
            a: 'Go by unified memory, not by chip year: about 4B models on 8 GB (qwen3.5:4b) and about 9B on 16 GB (qwen3.5:9b). Newer chips answer faster — the M4 MacBook Air has 120 GB/s of memory bandwidth, the M5 has 153 GB/s — but memory decides what fits.',
          },
          {
            q: 'Do screen size or GPU cores matter on the M5 MacBook Air?',
            a: 'Both sizes use the M5 with a 10-core CPU and 153 GB/s of memory bandwidth, so screen size does not change which models fit. Some 16 GB 13-inch configurations have an 8-core GPU instead of 10 cores, which can mean slower processing of long prompts.',
          },
          {
            q: 'Can AirLLM run a 70B model on a MacBook Air?',
            a: '[AirLLM](https://github.com/lyogavin/airllm) is an open-source library that keeps one model layer in memory at a time and reads the rest from disk. On Apple Silicon it uses MLX and supports Llama and Mistral architectures. Every new token streams all layers from disk, so replies take a long time: it is a way to try a large model, not to chat with it daily. PromptQuorum has not tested it on a MacBook Air.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Can You Run Local LLMs with an eGPU on a MacBook?](/prompt-bites/best-egpu-ollama-macbook) — why Ollama cannot use an eGPU on a Mac',
          '[Is the Mac Mini M4 Good for Local LLMs?](/prompt-bites/mac-mini-m4-local-llm) — a desktop alternative with more memory headroom',
          '[Best Local LLM for a 32 GB Unified Memory Mac](/prompt-bites/best-local-llm-32gb-unified-memory-mac) — the same memory tier, desktop form factor',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Apple MacBook Air technical specifications](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: MacBook Air with M5](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Ollama model library](https://ollama.com/library)',
          '[TinyGPU documentation (tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM on GitHub](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-ar.webp',
    title: 'أفضل LLM محلي لجهاز MacBook Air بدون eGPU في عام 2026',
    seoTitle: 'أفضل LLM محلي لـ MacBook Air (بدون eGPU) 2026',
    metaDescription: 'MacBook Air بمعالج M5 لابتوب قادر على تشغيل LLM محليًا دون eGPU. للذكاء الاصطناعي المحلي، اختر ذاكرة موحدة 24GB أو 32GB — وليس الطراز الأساسي بسعة 16GB.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'مشترو MacBook Air الذين يقررون سعة الذاكرة الموحدة المناسبة لتشغيل LLM محليًا، ويفترض بعضهم أنهم بحاجة إلى eGPU لتشغيلها',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>يُعد MacBook Air بمعالج M5 جهازًا محمولًا قادرًا على تشغيل LLM محليًا دون eGPU — اختر ذاكرة موحدة سعة 24GB أو 32GB، وليس الطراز الأساسي بسعة 16GB.</strong> يعمل Ollama وMLX على Apple Silicon على وحدة GPU المدمجة في الشريحة، لذا فإن الذاكرة الموحدة، التي لا يمكن إضافتها بعد الشراء، تحدد النماذج التي تتسع.',
    toc: [
      { label: 'أفضل تكوين لتشغيل LLM محليًا', anchor: '#best-pick' },
      { label: 'النماذج المناسبة', anchor: '#models' },
      { label: '24GB مقابل 32GB في MacBook Air', anchor: '#comparison' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل تكوين لجهاز MacBook Air لتشغيل LLM محليًا؟',
        answer: 'يُعد MacBook Air بمعالج M5 وذاكرة موحدة سعة 32GB أفضل تكوين لاستخدام الذكاء الاصطناعي محليًا؛ أما 24GB فهو الخيار الأفضل من حيث القيمة إذا كانت الميزانية أهم. تجنب الطراز الأساسي بسعة 16GB إذا كان تشغيل LLM محليًا سببًا رئيسيًا لشرائك. لا يسرّع eGPU عمل Ollama على Apple Silicon، لذا اختر بناءً على سعة الذاكرة.',
        bullets: [
          'يأتي MacBook Air بمعالج M5 بذاكرة موحدة قياسية سعة 16GB، قابلة للتكوين إلى 24GB أو 32GB',
          'يوفر M5 عرض نطاق ترددي للذاكرة يبلغ 153GB/s (أسرع بنسبة 28% من M4)، مع Neural Accelerators مخصصة تسوّق لها Apple تحديدًا لتشغيل LLM على الجهاز',
          '24GB هو الخيار الأفضل من حيث القيمة لنماذج فئة 7B-14B؛ و32GB هو أفضل تكوين إذا كان الذكاء الاصطناعي المحلي استخدامًا رئيسيًا',
          'لا يستطيع Ollama استخدام eGPU على Apple Silicon — المهم هو الذاكرة الموحدة التي تختارها عند الشراء',
          'يختلف سعر MacBook Air حسب التكوين والمتجر — تحقق من السعر الحالي بدلًا من الاعتماد على رقم ثابت',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'MacBook Air بمعالج M5: ذاكرة موحدة سعة 24GB هي التكوين الأفضل من حيث القيمة لتشغيل LLM محليًا؛ و32GB هو التكوين الأفضل إذا كان الذكاء الاصطناعي المحلي سببًا رئيسيًا لشرائك',
          'تجنب الطراز الأساسي بسعة 16GB إذا كان الذكاء الاصطناعي المحلي يهمك — لا يمكن ترقية الذاكرة الموحدة بعد الشراء',
          'يستخدم Ollama وMLX وحدة GPU المدمجة في Mac وليس eGPU — الترقية المؤثرة هي الذاكرة الموحدة',
          'تذكر Apple أن عرض نطاق الذاكرة في M5 يبلغ 153GB/s، أي أعلى من M4 بنحو 28%، مع Neural Accelerator في كل نواة GPU',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'أفضل تكوين لجهاز MacBook Air لتشغيل LLM محليًا',
        content: [
          '<strong>إذا كان الذكاء الاصطناعي المحلي أحد الأسباب الرئيسية لشرائك MacBook Air بمعالج M5، فاختر تكوينًا بذاكرة موحدة سعة 32GB.</strong> يشارك Apple Silicon الذاكرة بين CPU وGPU، لذا فإن رقم الذاكرة الموحدة في ورقة المواصفات — وليس رقم VRAM منفصلًا — هو ما يحدد النماذج التي تناسب الجهاز. توفر 32GB هامشًا مريحًا لنماذج فئة 14B ومساحة للتجربة مع نماذج مكممة أكبر.',
          'إذا كانت الميزانية أهم من أقصى هامش، فإن 24GB حل وسط عملي: يكفي لنماذج فئة 7B-14B ونحو 20B عند Q4، بسعر أقل من 32GB. يتشارك macOS وتطبيقاتك هذه الذاكرة، فلا تبقى كلها متاحة للنموذج. تجنب التكوين الأساسي بسعة 16GB إذا كان تشغيل LLM محليًا سببًا حقيقيًا للشراء، فالذاكرة لا يمكن إضافتها.',
          'يمثل M5 نفسه ترقية حقيقية في هذا الجانب، وليس مجرد تغيير في الاسم: تضيف وحدة معالجة الرسومات في M5 من Apple وحدة Neural Accelerator إلى كل نواة، وتسوّق Apple للشريحة تحديدًا حول تشغيل نماذج اللغة الكبيرة على الجهاز، مدعومة بعرض نطاق ترددي للذاكرة يبلغ 153GB/s — أسرع بنحو 28% من M4.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'تحقق من السعر الحالي لـ MacBook Air M5 24GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'تحقق من السعر الحالي لـ MacBook Air M5 32GB',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'ما نماذج LLM التي يمكن تشغيلها على MacBook Air؟',
        content: [
          '<strong>اختر النموذج حسب الذاكرة الموحدة: نحو 4B مع 8GB، و9B مع 16GB، و20B مع 24GB، و27B مع 32GB.</strong> حجم التنزيل نقطة بداية فقط؛ إذ تضاف إليه نافذة السياق والتطبيقات المفتوحة، فاترك بضعة جيجابايتات فارغة.',
          'يستند هذا الاختيار إلى أحجام التنزيل في مكتبة Ollama. لم يختبر PromptQuorum هذه النماذج على MacBook Air. صف 8GB يخص أجهزة Air الأقدم فقط؛ أما طراز M5 فيبدأ من 16GB.',
        ],
        columns: ['الذاكرة الموحدة', 'نموذج Ollama', 'حجم التنزيل'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': 'نحو 3–4GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': 'نحو 7–8GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': 'نحو 14GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': 'نحو 17–19GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '24GB مقابل 32GB في MacBook Air لتشغيل LLM محليًا',
        content: [
          'يكفي التكوين الأساسي بسعة 16GB فقط إذا كان الذكاء الاصطناعي المحلي استخدامًا ثانويًا وعرضيًا — فهو يشغّل نماذج فئة 7B إلى 9B لكنه يترك مساحة قليلة لغير ذلك. بما أن الذاكرة الموحدة لا تقبل الترقية، اختر الآن وفق استخدامك الفعلي.',
          'لا يرفع eGPU هذه الحدود بالنسبة إلى Ollama أو MLX: كلاهما يعمل بالذاكرة الموحدة في Mac، لذا لا تُدخل شراء eGPU لاحقًا في هذا القرار.',
        ],
        columns: ['حجم النموذج', 'على 24GB', 'على 32GB'],
        rows: [
          { '0': '7B-8B', '1': '🟢 ممتاز', '2': '🟢 ممتاز' },
          { '0': '13B-14B', '1': '🟢 مريح', '2': '🟢 مساحة وفيرة' },
          { '0': '20B-30B', '1': '🟡 نحو 20B عند Q4؛ 30B لا يتسع', '2': '🟢 يتسع عند Q4، ضيق مع السياق الطويل' },
          { '0': '70B', '1': '🔴 غير واقعي', '2': '🔴 ليس الغرض من الشراء' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني إضافة eGPU إلى MacBook Air أو MacBook Pro أو iMac لتشغيل LLM محليًا؟',
            a: 'ليس مع Ollama أو LM Studio أو MLX على Apple Silicon: فهي تعمل على وحدة GPU المدمجة في الشريحة. وافقت Apple في أبريل 2026 على [برنامج تشغيل TinyGPU](https://docs.tinygrad.org/tinygpu/) من Tiny Corp، الذي يتيح لبطاقات AMD (RDNA3 أو أحدث) وNVIDIA (Ampere أو أحدث) داخل صندوق Thunderbolt أو USB4 تنفيذ حسابات الذكاء الاصطناعي، لكن عبر إطار tinygrad وليس عبر Ollama. لم يختبره PromptQuorum. إذا كان عملك يعتمد على NVIDIA CUDA وبطاقة قابلة للترقية، فجهاز Windows أو Linux أكثر عملية.',
          },
          {
            q: 'هل يكفي MacBook Air الأساسي بذاكرة 16GB لتشغيل LLM محليًا؟',
            a: 'يمكنه تشغيل نماذج فئة 7B إلى 9B عند Q4، فهو ليس عديم الفائدة. لكن الذاكرة لا يمكن إضافتها بعد الشراء، فإذا كانت النماذج المحلية الأكبر تهمك فاختر 24GB على الأقل عند الشراء.',
          },
          {
            q: 'هل يخنق MacBook Air حراريًا أثناء استدلال LLM الطويل؟',
            a: 'قد يحدث ذلك. لا توجد مروحة في MacBook Air، لذا قد تتباطأ الأعمال الطويلة المستمرة، مثل المعالجة الدفعية أو تشغيل الوكلاء، مع ارتفاع حرارة الشريحة. لا تتأثر المحادثات القصيرة عادةً. لم يقِس PromptQuorum مقدار التباطؤ.',
          },
          {
            q: 'هل يجب أن أشتري MacBook Pro بدلًا من ذلك لتشغيل LLM محليًا؟',
            a: 'فقط إذا احتجت تبريدًا فعالًا لأحمال العمل المستمرة أو أردت تكوينات ذاكرة موحدة أعلى من 32GB — إذ تصل سلسلة MacBook Pro إلى 64GB مع M5 Pro أو 128GB مع M5 Max، وهي أسقف لا تقدمها سلسلة MacBook Air.',
          },
          {
            q: 'هل يعمل Ollama أو MLX بشكل أفضل على MacBook Air؟',
            a: 'كلاهما يعمل على GPU في Mac. MLX هو إطار التعلم الآلي من Apple، ويوفر Ollama إصدارات MLX لبعض النماذج (وسوم تنتهي بـ -mlx أو -nvfp4) يمكنك استخدامها دون مغادرة Ollama. للبداية، Ollama أو LM Studio سهلان.',
          },
          {
            q: 'هل يستطيع MacBook Air تشغيل LLM محليًا ووكلاء الذكاء الاصطناعي؟',
            a: 'نعم، للنماذج الصغيرة والمتوسطة. ثبّت Ollama أو LM Studio واختر نموذجًا يتسع في ذاكرتك، فيعمل على جهازك. تناسبه المحادثة والتلخيص ومهام البرمجة القصيرة؛ أما تشغيل الوكلاء لفترات طويلة فيُبقيه تحت الحمل، وهنا يظهر أثر غياب المروحة.',
          },
          {
            q: 'ما النموذج المحلي المناسب لجهاز MacBook Air من M1 إلى M4؟',
            a: 'اعتمد على الذاكرة الموحدة لا على سنة الشريحة: نحو 4B مع 8GB (qwen3.5:4b) ونحو 9B مع 16GB (qwen3.5:9b). الشرائح الأحدث أسرع في الرد (عرض النطاق في MacBook Air M4 هو 120GB/s وفي M5 هو 153GB/s)، لكن الذاكرة تحدد ما يتسع.',
          },
          {
            q: 'هل يؤثر حجم الشاشة أو عدد أنوية GPU في MacBook Air M5؟',
            a: 'يستخدم الحجمان شريحة M5 بمعالج من 10 أنوية وعرض نطاق 153GB/s، لذا لا يغيّر حجم الشاشة النماذج التي تتسع. بعض تكوينات 13 بوصة بسعة 16GB تحتوي على GPU من 8 أنوية بدل 10، ما قد يبطئ معالجة المطالبات الطويلة.',
          },
          {
            q: 'هل يستطيع AirLLM تشغيل نموذج 70B على MacBook Air؟',
            a: '[AirLLM](https://github.com/lyogavin/airllm) مكتبة مفتوحة المصدر تُبقي طبقة واحدة من النموذج في الذاكرة وتقرأ الباقي من القرص. على Apple Silicon تستخدم MLX وتدعم معماريتي Llama وMistral. يمر كل رمز جديد بجميع الطبقات من القرص، فتستغرق الردود وقتًا طويلًا: وسيلة لتجربة نموذج كبير لا للمحادثة اليومية. لم يختبرها PromptQuorum على MacBook Air.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[هل يمكن تشغيل LLM محليًا باستخدام eGPU على MacBook؟](/ar/prompt-bites/best-egpu-ollama-macbook) — لماذا لا يستطيع Ollama استخدام eGPU على Mac',
          '[هل يُعد Mac Mini M4 خيارًا جيدًا لتشغيل LLM محليًا؟](/ar/prompt-bites/mac-mini-m4-local-llm) — بديل سطح مكتب بهامش ذاكرة أكبر',
          '[أفضل LLM محلي لجهاز Mac بذاكرة موحدة 32GB](/ar/prompt-bites/best-local-llm-32gb-unified-memory-mac) — نفس فئة الذاكرة، بتصميم سطح مكتب',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المواصفات التقنية لجهاز MacBook Air (Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: MacBook Air بمعالج M5](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[مكتبة نماذج Ollama](https://ollama.com/library)',
          '[وثائق TinyGPU (tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM على GitHub](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-de.webp',
    title: 'Bestes lokales LLM für ein MacBook Air ohne eGPU im Jahr 2026',
    seoTitle: 'Bestes lokales LLM für MacBook Air (ohne eGPU) 2026',
    metaDescription: 'Das MacBook Air M5 ist ein fähiger tragbarer Laptop für lokale LLMs ohne eGPU. Wählen Sie 24 GB oder 32 GB Unified Memory, nicht die 16-GB-Basis.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'MacBook-Air-Käufer, die entscheiden müssen, wie viel Unified Memory sie für lokale LLMs konfigurieren sollen, von denen manche annehmen, sie bräuchten dafür eine eGPU',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Das MacBook Air M5 ist ein leistungsfähiger tragbarer Laptop für lokale LLMs ohne eGPU — konfigurieren Sie 24 GB oder 32 GB Unified Memory, nicht das 16-GB-Basismodell.</strong> Ollama und MLX nutzen auf Apple Silicon die im Chip integrierte GPU. Deshalb entscheidet das Unified Memory, das sich nach dem Kauf nicht nachrüsten lässt, welche Modelle passen.',
    toc: [
      { label: 'Beste Konfiguration für lokale LLMs', anchor: '#best-pick' },
      { label: 'Passende LLMs', anchor: '#models' },
      { label: '24 GB vs. 32 GB MacBook Air', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Was ist die beste MacBook-Air-Konfiguration für lokale LLMs?',
        answer: 'Das MacBook Air M5 mit 32 GB Unified Memory ist die beste Konfiguration für den lokalen KI-Einsatz; 24 GB ist die beste Preis-Leistungs-Wahl, wenn das Budget wichtiger ist. Überspringen Sie das 16-GB-Basismodell, wenn lokale LLMs ein Hauptgrund für Ihren Kauf sind. Eine eGPU beschleunigt Ollama auf Apple Silicon nicht — entscheiden Sie also nach dem Speicher.',
        bullets: [
          'Das MacBook Air M5 kommt standardmäßig mit 16 GB Unified Memory, konfigurierbar auf 24 GB oder 32 GB',
          'M5 bringt 153 GB/s Speicherbandbreite (28 % schneller als M4) und dedizierte Neural Accelerators, die Apple gezielt für On-Device-LLMs bewirbt',
          '24 GB ist die beste Preis-Leistungs-Wahl für Modelle der 7B-14B-Klasse; 32 GB ist die beste Konfiguration, wenn lokale KI ein Hauptanwendungsfall ist',
          'Ollama kann auf Apple Silicon keine eGPU nutzen — entscheidend ist das Unified Memory, das Sie beim Kauf wählen',
          'Die Preise für das MacBook Air variieren je nach Konfiguration und Händler — aktuellen Preis prüfen statt sich auf eine feste Zahl zu verlassen',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'MacBook Air M5: 24 GB Unified Memory ist die beste Preis-Leistungs-Konfiguration für lokale LLMs; 32 GB ist die beste Wahl, wenn lokale KI ein Hauptgrund für Ihren Kauf ist',
          'Überspringen Sie das 16-GB-Basismodell, wenn Ihnen lokale KI wichtig ist — Unified Memory lässt sich nach dem Kauf nicht mehr aufrüsten',
          'Ollama und MLX nutzen die integrierte GPU des Mac, keine eGPU — das Upgrade, das zählt, ist Unified Memory',
          'Apple gibt für den M5 153 GB/s Speicherbandbreite an, rund 28 % mehr als beim M4, dazu einen Neural Accelerator in jedem GPU-Kern',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste MacBook-Air-Konfiguration für lokale LLMs',
        content: [
          '<strong>Wenn lokale KI einer der Hauptgründe für den Kauf eines MacBook Air M5 ist, konfigurieren Sie es mit 32 GB Unified Memory.</strong> Apple Silicon teilt den Speicher zwischen CPU und GPU, daher entscheidet die Unified-Memory-Zahl auf dem Datenblatt — nicht eine separate VRAM-Angabe — darüber, welche Modelle passen. 32 GB bieten komfortablen Spielraum für Modelle der 14B-Klasse und Raum, um mit größeren quantisierten Modellen zu experimentieren.',
          'Wenn das Budget wichtiger ist als maximaler Spielraum, sind 24 GB der praktische Mittelweg: genug für Modelle der 7B-14B-Klasse und etwa 20B bei Q4, zu einem niedrigeren Preis als 32 GB. macOS und Ihre Programme teilen sich diesen Speicher, er steht also nicht vollständig für das Modell zur Verfügung. Überspringen Sie die 16-GB-Basiskonfiguration, wenn lokale LLMs ein echter Kaufgrund sind — Speicher lässt sich nicht nachrüsten.',
          'Der M5 selbst ist hierfür ein echtes Upgrade, nicht nur eine Namensänderung: Apples M5-GPU fügt jedem Kern einen Neural Accelerator hinzu, und Apple bewirbt den Chip gezielt für das Ausführen großer Sprachmodelle direkt auf dem Gerät, unterstützt von 153 GB/s Speicherbandbreite — rund 28 % schneller als M4.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'Aktuellen Preis für MacBook Air M5 24GB prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Aktuellen Preis für MacBook Air M5 32GB prüfen',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Welche LLMs kann ich mit einem MacBook Air verwenden?',
        content: [
          '<strong>Wählen Sie das Modell nach dem Unified Memory: etwa 4B bei 8 GB, 9B bei 16 GB, 20B bei 24 GB und 27B bei 32 GB.</strong> Die Downloadgröße ist nur der Ausgangswert; Kontextfenster und geöffnete Programme kommen hinzu, lassen Sie also einige Gigabyte frei.',
          'Die Auswahl richtet sich nach den Downloadgrößen in der Ollama-Bibliothek. PromptQuorum hat diese Modelle nicht auf einem MacBook Air getestet. Die 8-GB-Zeile gilt nur für ältere Air-Modelle; das M5-Modell beginnt bei 16 GB.',
        ],
        columns: ['Unified Memory', 'Ollama-Modell', 'Downloadgröße'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': 'ca. 3–4 GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': 'ca. 7–8 GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': 'ca. 14 GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': 'ca. 17–19 GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '24 GB vs. 32 GB MacBook Air für lokale LLMs',
        content: [
          'Die 16-GB-Basiskonfiguration reicht nur, wenn lokale KI ein gelegentlicher Nebenzweck ist — sie führt Modelle der 7B- bis 9B-Klasse aus, lässt aber wenig Raum für anderes. Da sich Unified Memory nicht aufrüsten lässt, wählen Sie die Konfiguration jetzt passend zu Ihrer tatsächlichen Nutzung.',
          'Eine eGPU erweitert diese Grenzen für Ollama oder MLX nicht: Beide arbeiten mit dem Unified Memory des Mac. Planen Sie einen späteren eGPU-Kauf also nicht in diese Entscheidung ein.',
        ],
        columns: ['Modellgröße', 'Bei 24GB', 'Bei 32GB'],
        rows: [
          { '0': '7B-8B', '1': '🟢 Hervorragend', '2': '🟢 Hervorragend' },
          { '0': '13B-14B', '1': '🟢 Komfortabel', '2': '🟢 Viel Spielraum' },
          { '0': '20B-30B', '1': '🟡 Nur ca. 20B bei Q4; 30B passt nicht', '2': '🟢 Passt bei Q4, knapp bei langem Kontext' },
          { '0': '70B', '1': '🔴 Unrealistisch', '2': '🔴 Dafür nicht geeignet' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich an ein MacBook Air, MacBook Pro oder einen iMac eine eGPU für lokale LLMs anschließen?',
            a: 'Nicht für Ollama, LM Studio oder MLX auf Apple Silicon: Sie laufen auf der im Chip integrierten GPU. Apple hat im April 2026 den [TinyGPU-Treiber](https://docs.tinygrad.org/tinygpu/) von Tiny Corp zugelassen. Damit können AMD-Karten (ab RDNA3) und NVIDIA-Karten (ab Ampere) in einem Thunderbolt- oder USB4-Gehäuse KI-Berechnungen ausführen, allerdings über das tinygrad-Framework, nicht über Ollama. PromptQuorum hat den Treiber nicht getestet. Wenn Sie auf NVIDIA CUDA und eine aufrüstbare GPU angewiesen sind, ist ein Windows- oder Linux-Rechner die praktikablere Wahl.',
          },
          {
            q: 'Reicht das 16-GB-Basismodell des MacBook Air für lokale LLMs?',
            a: 'Es kann Modelle der 7B- bis 9B-Klasse bei Q4 ausführen, ist also nicht nutzlos. Speicher lässt sich jedoch nicht nachrüsten. Wenn Ihnen größere lokale Modelle wichtig sind, konfigurieren Sie beim Kauf mindestens 24 GB.',
          },
          {
            q: 'Drosselt das MacBook Air bei langer LLM-Inferenz?',
            a: 'Das kann passieren. Das MacBook Air hat keinen Lüfter, daher kann es bei langer Dauerlast wie Batch-Aufgaben oder Agentenläufen durch die Erwärmung langsamer werden. Kurze Chats sind meist nicht betroffen. PromptQuorum hat die Verlangsamung nicht gemessen.',
          },
          {
            q: 'Sollte ich stattdessen ein MacBook Pro für lokale LLMs kaufen?',
            a: 'Nur wenn Sie aktive Kühlung für anhaltende Workloads brauchen oder Unified-Memory-Konfigurationen über 32 GB wollen — die MacBook-Pro-Reihe reicht bis 64 GB mit M5 Pro oder 128 GB mit M5 Max, Obergrenzen, die das MacBook Air nicht bietet.',
          },
          {
            q: 'Läuft Ollama oder MLX besser auf einem MacBook Air?',
            a: 'Beide laufen auf der GPU des Mac. MLX ist Apples eigenes Framework für maschinelles Lernen, und Ollama bietet für einige Modelle MLX-Varianten an (Tags mit der Endung -mlx oder -nvfp4), die Sie direkt in Ollama nutzen können. Für den Einstieg sind Ollama oder LM Studio einfach einzurichten.',
          },
          {
            q: 'Reicht der Arbeitsspeicher des MacBook Air für lokale KI-Modelle und Agenten?',
            a: 'Ja, für kleine und mittelgroße Modelle. Installieren Sie Ollama oder LM Studio und wählen Sie ein Modell, das in Ihren Speicher passt; es läuft dann auf Ihrem eigenen Gerät. Chat, Zusammenfassungen und kurze Programmieraufgaben passen gut; lange Agentenläufe belasten das lüfterlose Gerät dauerhaft.',
          },
          {
            q: 'Welches lokale LLM passt auf ein MacBook Air mit M1 bis M4?',
            a: 'Entscheidend ist das Unified Memory, nicht das Chipjahr: etwa 4B-Modelle bei 8 GB (qwen3.5:4b) und etwa 9B bei 16 GB (qwen3.5:9b). Neuere Chips antworten schneller — das MacBook Air M4 hat 120 GB/s Speicherbandbreite, der M5 153 GB/s —, aber der Speicher bestimmt, was passt.',
          },
          {
            q: 'Welches MacBook Air ist das beste für die LLM-Verarbeitung: 13 oder 15 Zoll?',
            a: 'Beide Größen nutzen den M5 mit 10-Kern-CPU und 153 GB/s Speicherbandbreite, die Bildschirmgröße ändert also nichts daran, welche Modelle passen. Wählen Sie vor allem 24 oder 32 GB. Manche 13-Zoll-Konfigurationen mit 16 GB haben eine 8-Kern- statt einer 10-Kern-GPU, was lange Prompts langsamer verarbeiten kann.',
          },
          {
            q: 'Kann AirLLM ein 70B-Modell auf einem MacBook Air ausführen?',
            a: '[AirLLM](https://github.com/lyogavin/airllm) ist eine Open-Source-Bibliothek, die immer nur eine Modellschicht im Speicher hält und den Rest von der SSD liest. Auf Apple Silicon nutzt sie MLX und unterstützt Llama- und Mistral-Architekturen. Jedes neue Token durchläuft alle Schichten von der SSD, Antworten dauern daher lange: zum Ausprobieren eines großen Modells geeignet, nicht für den täglichen Chat. PromptQuorum hat AirLLM nicht auf einem MacBook Air getestet.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Kann man lokale LLMs mit einer eGPU auf einem MacBook betreiben?](/de/prompt-bites/best-egpu-ollama-macbook) — warum Ollama am Mac keine eGPU nutzen kann',
          '[Ist das Mac Mini M4 gut für lokale LLMs?](/de/prompt-bites/mac-mini-m4-local-llm) — eine Desktop-Alternative mit mehr Speicherreserve',
          '[Bestes lokales LLM für einen Mac mit 32 GB Unified Memory](/de/prompt-bites/best-local-llm-32gb-unified-memory-mac) — dieselbe Speicherstufe, Desktop-Formfaktor',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Technische Daten des MacBook Air (Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: MacBook Air mit M5](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Ollama-Modellbibliothek](https://ollama.com/library)',
          '[TinyGPU-Dokumentation (tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM auf GitHub](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-es.webp',
    title: 'El Mejor LLM Local para un MacBook Air sin eGPU en 2026',
    seoTitle: 'Mejor LLM Local para MacBook Air (Sin eGPU) 2026',
    metaDescription: 'El MacBook Air M5 es un portátil capaz para LLM local sin eGPU. Para IA local, elige 24GB o 32GB de memoria unificada — no el modelo base de 16GB.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'Compradores de MacBook Air que deciden cuánta memoria unificada configurar para LLMs locales, algunos de los cuales asumen que necesitan una eGPU para ejecutarlos',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>El MacBook Air M5 es un portátil capaz para ejecutar LLM locales sin eGPU: configura 24 GB o 32 GB de memoria unificada, no el modelo base de 16 GB.</strong> En Apple Silicon, Ollama y MLX usan la GPU integrada en el chip, así que la memoria unificada, que no se puede ampliar después, decide qué modelos caben.',
    toc: [
      { label: 'Mejor Configuración para LLMs Locales', anchor: '#best-pick' },
      { label: 'LLM que caben', anchor: '#models' },
      { label: '24 GB vs 32 GB en un MacBook Air', anchor: '#comparison' },
      { label: 'Preguntas Frecuentes', anchor: '#faq' },
      { label: 'Lecturas Relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor configuración de MacBook Air para LLMs locales?',
        answer: 'El MacBook Air M5 con 32 GB de memoria unificada es la mejor configuración para uso de IA local; 24 GB es la mejor opción en relación calidad-precio si el presupuesto importa más. Evita el modelo base de 16 GB si los LLM locales son una razón principal de tu compra. Una eGPU no acelera Ollama en Apple Silicon, así que decide por la memoria.',
        bullets: [
          'El MacBook Air M5 viene con 16 GB de memoria unificada de serie, configurable a 24 GB o 32 GB',
          'El M5 aporta 153 GB/s de ancho de banda de memoria (28% más rápido que el M4) y Neural Accelerators dedicados que Apple comercializa específicamente para LLMs on-device',
          '24 GB es la mejor opción en relación calidad-precio para modelos de clase 7B-14B; 32 GB es la mejor configuración si la IA local es un caso de uso principal',
          'Ollama no puede usar una eGPU en Apple Silicon: lo que cuenta es la memoria unificada que elijas al comprar',
          'El precio del MacBook Air varía según la configuración y el vendedor — consulta el precio actual en vez de confiar en una cifra fija',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'MacBook Air M5: 24 GB de memoria unificada es la mejor configuración en relación calidad-precio para LLMs locales; 32 GB es la mejor configuración si la IA local es una razón principal de tu compra',
          'Evita el modelo base de 16 GB si la IA local te importa — la memoria unificada no se puede mejorar después de la compra',
          'Ollama y MLX usan la GPU integrada del Mac, no una eGPU: la mejora que cuenta es la memoria unificada',
          'Apple indica 153 GB/s de ancho de banda de memoria para el M5, cerca de un 28% más que el M4, y un Neural Accelerator en cada núcleo de GPU',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor Configuración de MacBook Air para LLMs Locales',
        content: [
          '<strong>Si la IA local es una de las razones principales por las que compras un MacBook Air M5, configúralo con 32 GB de memoria unificada.</strong> Apple Silicon comparte la memoria entre CPU y GPU, así que la cifra de memoria unificada en la ficha técnica — no un número de VRAM separado — es lo que determina qué modelos caben. 32 GB da margen cómodo para modelos de clase 14B y espacio para experimentar con modelos cuantizados más grandes.',
          'Si el presupuesto importa más que el margen máximo, 24 GB es el punto medio práctico: suficiente para modelos de clase 7B-14B y unos 20B en Q4, a un precio menor que 32 GB. macOS y tus aplicaciones comparten esa memoria, así que no queda toda libre para el modelo. Evita los 16 GB base si los LLM locales son una razón real de compra: la memoria no se puede ampliar.',
          'El M5 en sí es una mejora real para esto, no solo un cambio de nombre: la GPU M5 de Apple añade un Neural Accelerator a cada núcleo, y Apple comercializa el chip específicamente en torno a ejecutar modelos de lenguaje grandes on-device, respaldado por 153 GB/s de ancho de banda de memoria — alrededor de un 28% más rápido que el M4.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'Consulta el precio actual del MacBook Air M5 24GB',
          },
          {
            url: 'https://www.amazon.es/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Consulta el precio actual del MacBook Air M5 32GB',
          },
        ],
      },
      models: {
        id: 'models',
        title: '¿Qué LLM puedes ejecutar en un MacBook Air?',
        content: [
          '<strong>Elige el modelo según la memoria unificada: unos 4B con 8 GB, 9B con 16 GB, 20B con 24 GB y 27B con 32 GB.</strong> El tamaño de descarga es solo el punto de partida; la ventana de contexto y tus aplicaciones abiertas suman, así que deja varios gigabytes libres.',
          'La selección se basa en los tamaños de descarga de la biblioteca de Ollama. PromptQuorum no ha probado estos modelos en un MacBook Air. La fila de 8 GB es solo para modelos Air anteriores; el M5 empieza en 16 GB.',
        ],
        columns: ['Memoria unificada', 'Modelo en Ollama', 'Descarga'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': 'unos 3–4 GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': 'unos 7–8 GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': 'unos 14 GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': 'unos 17–19 GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '24 GB vs 32 GB en un MacBook Air para LLMs Locales',
        content: [
          'La configuración base de 16 GB basta solo si la IA local es un uso menor y ocasional: ejecuta modelos de clase 7B a 9B, pero deja poco margen para lo demás. Como la memoria unificada no se puede ampliar, elige ahora según tu uso real.',
          'Una eGPU no amplía estos límites para Ollama ni MLX: ambos trabajan con la memoria unificada del Mac, así que deja una futura eGPU fuera de esta decisión.',
        ],
        columns: ['Tamaño de modelo', 'Con 24GB', 'Con 32GB'],
        rows: [
          { '0': '7B-8B', '1': '🟢 Excelente', '2': '🟢 Excelente' },
          { '0': '13B-14B', '1': '🟢 Cómodo', '2': '🟢 Amplio margen' },
          { '0': '20B-30B', '1': '🟡 Unos 20B en Q4; 30B no cabe', '2': '🟢 Cabe en Q4, justo con contexto largo' },
          { '0': '70B', '1': '🔴 No es realista', '2': '🔴 No es para esto' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Puedo añadir una eGPU a un MacBook Air, MacBook Pro o iMac para LLMs locales?',
            a: 'No para Ollama, LM Studio ni MLX en Apple Silicon: se ejecutan en la GPU integrada en el chip. En abril de 2026 Apple aprobó el [controlador TinyGPU](https://docs.tinygrad.org/tinygpu/) de Tiny Corp, que permite que tarjetas AMD (RDNA3 o posteriores) y NVIDIA (Ampere o posteriores) en una caja Thunderbolt o USB4 hagan cómputo de IA, pero mediante el framework tinygrad, no mediante Ollama. PromptQuorum no lo ha probado. Si tu trabajo depende de NVIDIA CUDA y una GPU ampliable, un equipo con Windows o Linux es más práctico.',
          },
          {
            q: '¿Es suficiente el MacBook Air base de 16 GB para LLMs locales?',
            a: 'Puede ejecutar modelos de clase 7B a 9B en Q4, así que no es inútil. Pero la memoria no se puede ampliar después, así que si te importan los modelos locales más grandes, configura al menos 24 GB al comprar.',
          },
          {
            q: '¿El MacBook Air se limita térmicamente durante una inferencia de LLM larga?',
            a: 'Puede pasar. El MacBook Air no tiene ventilador, así que un trabajo largo y continuo, como procesos por lotes o agentes, puede ir más lento al calentarse el chip. Los chats cortos no suelen notarlo. PromptQuorum no ha medido esa bajada.',
          },
          {
            q: '¿Debería comprar un MacBook Pro en su lugar para LLMs locales?',
            a: 'Solo si necesitas refrigeración activa para cargas de trabajo sostenidas o quieres configuraciones de memoria unificada por encima de 32 GB — la línea MacBook Pro llega hasta 64 GB con el M5 Pro o 128 GB con el M5 Max, límites que el MacBook Air no ofrece.',
          },
          {
            q: '¿Rinde mejor Ollama o MLX en un MacBook Air?',
            a: 'Ambos usan la GPU del Mac. MLX es el framework de aprendizaje automático de Apple, y Ollama ofrece versiones MLX de algunos modelos (etiquetas terminadas en -mlx o -nvfp4), así que puedes usarlas sin salir de Ollama. Para empezar, Ollama o LM Studio son sencillos.',
          },
          {
            q: '¿Puede un MacBook Air ejecutar LLM locales y agentes de IA?',
            a: 'Sí, con modelos pequeños y medianos. Instala Ollama o LM Studio y elige un modelo que quepa en tu memoria; se ejecuta en tu propio equipo. El chat, los resúmenes y las tareas cortas de código le van bien; los agentes de larga duración lo mantienen bajo carga, donde pesa la falta de ventilador.',
          },
          {
            q: '¿Qué LLM local conviene en un MacBook Air con M1 a M4?',
            a: 'Guíate por la memoria unificada, no por el año del chip: unos 4B con 8 GB (qwen3.5:4b) y unos 9B con 16 GB (qwen3.5:9b). Los chips nuevos responden más rápido (el MacBook Air M4 tiene 120 GB/s de ancho de banda y el M5 153 GB/s), pero la memoria decide qué cabe.',
          },
          {
            q: '¿Importan el tamaño de pantalla o los núcleos de GPU en el MacBook Air M5?',
            a: 'Los dos tamaños usan el M5 con CPU de 10 núcleos y 153 GB/s de ancho de banda, así que la pantalla no cambia qué modelos caben. Algunas configuraciones de 13 pulgadas con 16 GB tienen GPU de 8 núcleos en lugar de 10, lo que puede ralentizar los prompts largos.',
          },
          {
            q: '¿Puede AirLLM ejecutar un modelo 70B en un MacBook Air?',
            a: '[AirLLM](https://github.com/lyogavin/airllm) es una biblioteca de código abierto que mantiene en memoria una capa del modelo cada vez y lee el resto del disco. En Apple Silicon usa MLX y admite arquitecturas Llama y Mistral. Cada token nuevo recorre todas las capas desde el disco, por lo que las respuestas tardan mucho: sirve para probar un modelo grande, no para chatear a diario. PromptQuorum no la ha probado en un MacBook Air.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas Relacionadas',
        items: [
          '[¿Puedes Ejecutar LLMs Locales con una eGPU en un MacBook?](/es/prompt-bites/best-egpu-ollama-macbook) — por qué Ollama no puede usar una eGPU en un Mac',
          '[¿Es Bueno el Mac Mini M4 para LLMs Locales?](/es/prompt-bites/mac-mini-m4-local-llm) — una alternativa de escritorio con más margen de memoria',
          '[Mejor LLM Local para un Mac con 32 GB de Memoria Unificada](/es/prompt-bites/best-local-llm-32gb-unified-memory-mac) — el mismo nivel de memoria, formato de escritorio',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Especificaciones técnicas del MacBook Air (Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: MacBook Air con M5](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library)',
          '[Documentación de TinyGPU (tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM en GitHub](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-fr.webp',
    title: 'Meilleur LLM local pour un MacBook Air sans eGPU en 2026',
    seoTitle: 'Meilleur LLM local pour MacBook Air (sans eGPU) 2026',
    metaDescription: 'Le MacBook Air M5 est un portable capable pour les LLM locaux sans eGPU. Pour l\'IA locale, choisissez 24 Go ou 32 Go de mémoire unifiée — pas le modèle 16 Go de base.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'Acheteurs de MacBook Air décidant de la quantité de mémoire unifiée à configurer pour des LLM locaux, dont certains pensent avoir besoin d\'un eGPU pour les exécuter',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Le MacBook Air M5 est un portable capable de faire tourner des LLM locaux sans eGPU — configurez 24 Go ou 32 Go de mémoire unifiée, pas le modèle 16 Go de base.</strong> Sur Apple Silicon, Ollama et MLX utilisent le GPU intégré à la puce : la mémoire unifiée, impossible à ajouter après l\'achat, décide donc quels modèles tiennent.',
    toc: [
      { label: 'Meilleure Configuration pour les LLM Locaux', anchor: '#best-pick' },
      { label: 'LLM compatibles', anchor: '#models' },
      { label: 'MacBook Air 24 Go vs 32 Go', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures connexes', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la meilleure configuration de MacBook Air pour les LLM locaux ?',
        answer: 'Le MacBook Air M5 avec 32 Go de mémoire unifiée est la meilleure configuration pour l\'IA locale ; 24 Go reste le meilleur rapport qualité-prix si le budget compte davantage. Évitez le modèle 16 Go de base si les LLM locaux sont l\'une des principales raisons de votre achat. Un eGPU n\'accélère pas Ollama sur Apple Silicon : choisissez en fonction de la mémoire.',
        bullets: [
          'Le MacBook Air M5 est livré avec 16 Go de mémoire unifiée en standard, configurable jusqu\'à 24 Go ou 32 Go',
          'Le M5 apporte 153 Go/s de bande passante mémoire (28 % plus rapide que le M4) et des Neural Accelerators dédiés qu\'Apple présente spécifiquement pour les LLM sur l\'appareil',
          '24 Go offre le meilleur rapport qualité-prix pour les modèles de classe 7B-14B ; 32 Go est la meilleure configuration si l\'IA locale est un usage principal',
          'Ollama ne peut pas utiliser d\'eGPU sur Apple Silicon — c\'est la mémoire unifiée choisie à l\'achat qui compte',
          'Le prix du MacBook Air varie selon la configuration et le revendeur — vérifiez le prix actuel plutôt que de vous fier à un chiffre fixe',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'MacBook Air M5 : 24 Go de mémoire unifiée est la configuration au meilleur rapport qualité-prix pour les LLM locaux ; 32 Go est la meilleure configuration si l\'IA locale est l\'une des principales raisons de votre achat',
          'Évitez le modèle 16 Go de base si l\'IA locale compte pour vous — la mémoire unifiée ne peut pas être mise à niveau après l\'achat',
          'Ollama et MLX utilisent le GPU intégré du Mac, pas un eGPU — la mise à niveau qui compte est la mémoire unifiée',
          'Apple annonce pour le M5 153 Go/s de bande passante mémoire, environ 28 % de plus que le M4, et un Neural Accelerator dans chaque cœur GPU',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleure Configuration de MacBook Air pour les LLM Locaux',
        content: [
          '<strong>Si l\'IA locale est l\'une des principales raisons pour lesquelles vous achetez un MacBook Air M5, configurez-le avec 32 Go de mémoire unifiée.</strong> Apple Silicon partage la mémoire entre le CPU et le GPU : c\'est donc le chiffre de mémoire unifiée sur la fiche technique — et non un chiffre de VRAM distinct — qui détermine les modèles qui tiennent en mémoire. 32 Go offre une marge confortable pour les modèles de classe 14B et de la place pour expérimenter avec des modèles quantifiés plus grands.',
          'Si le budget compte plus que la marge maximale, 24 Go est le juste milieu pratique : assez pour les modèles de classe 7B-14B et environ 20B en Q4, à un prix inférieur à celui du 32 Go. macOS et vos applications partagent cette mémoire, elle n\'est donc pas entièrement libre pour le modèle. Évitez les 16 Go de base si les LLM locaux motivent vraiment l\'achat : la mémoire ne s\'ajoute pas.',
          'Le M5 lui-même constitue une réelle amélioration sur ce plan, pas seulement un changement de nom : le GPU M5 d\'Apple ajoute un Neural Accelerator à chaque cœur, et Apple présente la puce spécifiquement pour l\'exécution de grands modèles de langage sur l\'appareil, avec 153 Go/s de bande passante mémoire à l\'appui — environ 28 % plus rapide que le M4.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'Vérifier le prix actuel du MacBook Air M5 24 Go',
          },
          {
            url: 'https://www.amazon.fr/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Vérifier le prix actuel du MacBook Air M5 32 Go',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Quels LLM peut-on faire tourner sur un MacBook Air ?',
        content: [
          '<strong>Choisissez le modèle selon la mémoire unifiée : environ 4B avec 8 Go, 9B avec 16 Go, 20B avec 24 Go et 27B avec 32 Go.</strong> La taille du téléchargement n\'est qu\'un point de départ ; la fenêtre de contexte et vos applications ouvertes s\'y ajoutent, gardez donc plusieurs gigaoctets libres.',
          'Cette sélection suit les tailles de téléchargement de la bibliothèque Ollama. PromptQuorum n\'a pas testé ces modèles sur un MacBook Air. La ligne 8 Go concerne uniquement les anciens Air ; le modèle M5 commence à 16 Go.',
        ],
        columns: ['Mémoire unifiée', 'Modèle Ollama', 'Téléchargement'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': 'environ 3–4 Go' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': 'environ 7–8 Go' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': 'environ 14 Go' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': 'environ 17–19 Go' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'MacBook Air 24 Go vs 32 Go pour les LLM Locaux',
        content: [
          'La configuration 16 Go de base ne suffit que si l\'IA locale reste un usage occasionnel — elle fait tourner des modèles de classe 7B à 9B, mais laisse peu de place au reste. La mémoire unifiée ne pouvant pas être augmentée, choisissez dès maintenant selon votre usage réel.',
          'Un eGPU ne repousse pas ces limites pour Ollama ou MLX : ils travaillent avec la mémoire unifiée du Mac. Ne comptez donc pas un futur eGPU dans cette décision.',
        ],
        columns: ['Taille du modèle', 'Sur 24 Go', 'Sur 32 Go'],
        rows: [
          { '0': '7B-8B', '1': '🟢 Excellent', '2': '🟢 Excellent' },
          { '0': '13B-14B', '1': '🟢 Confortable', '2': '🟢 Large marge' },
          { '0': '20B-30B', '1': '🟡 Environ 20B en Q4 ; 30B ne tient pas', '2': '🟢 Tient en Q4, juste avec un long contexte' },
          { '0': '70B', '1': '🔴 Pas réaliste', '2': '🔴 Pas fait pour ça' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions Fréquentes',
        faqs: [
          {
            q: 'Peut-on ajouter un eGPU à un MacBook Air, un MacBook Pro ou un iMac pour des LLM locaux ?',
            a: 'Pas pour Ollama, LM Studio ou MLX sur Apple Silicon : ils s\'exécutent sur le GPU intégré à la puce. En avril 2026, Apple a approuvé le [pilote TinyGPU](https://docs.tinygrad.org/tinygpu/) de Tiny Corp, qui permet à des cartes AMD (RDNA3 ou plus récentes) et NVIDIA (Ampere ou plus récentes) placées dans un boîtier Thunderbolt ou USB4 de faire du calcul IA, mais via le framework tinygrad, pas via Ollama. PromptQuorum ne l\'a pas testé. Si votre travail dépend de CUDA et d\'un GPU évolutif, une machine Windows ou Linux est plus pratique.',
          },
          {
            q: 'Le MacBook Air 16 Go de base suffit-il pour des LLM locaux ?',
            a: 'Il peut faire tourner des modèles de classe 7B à 9B en Q4, il n\'est donc pas inutile. Mais la mémoire ne peut pas être ajoutée après l\'achat : si des modèles locaux plus grands vous intéressent, configurez au moins 24 Go.',
          },
          {
            q: 'Le MacBook Air chauffe-t-il et ralentit-il lors d\'une inférence LLM prolongée ?',
            a: 'Oui, cela peut arriver. Le MacBook Air n\'a pas de ventilateur : un travail long et continu, comme des traitements par lots ou des agents, peut ralentir à mesure que la puce chauffe. Les échanges courts ne sont généralement pas touchés. PromptQuorum n\'a pas mesuré ce ralentissement.',
          },
          {
            q: 'Faut-il plutôt acheter un MacBook Pro pour les LLM locaux ?',
            a: 'Seulement si vous avez besoin d\'un refroidissement actif pour des charges soutenues, ou si vous souhaitez des configurations de mémoire unifiée supérieures à 32 Go — la gamme MacBook Pro monte jusqu\'à 64 Go avec le M5 Pro ou 128 Go avec le M5 Max, des plafonds que le MacBook Air n\'offre pas.',
          },
          {
            q: 'Ollama ou MLX fonctionne-t-il mieux sur un MacBook Air ?',
            a: 'Les deux utilisent le GPU du Mac. MLX est le framework d\'apprentissage automatique d\'Apple, et Ollama propose des versions MLX de certains modèles (tags terminant par -mlx ou -nvfp4), utilisables sans quitter Ollama. Pour débuter, Ollama ou LM Studio sont simples.',
          },
          {
            q: 'Peut-on faire tourner un petit modèle de langage sur un MacBook Air ?',
            a: 'Oui, avec des modèles petits et moyens. Installez Ollama ou LM Studio et choisissez un modèle qui tient dans votre mémoire ; il s\'exécute sur votre propre machine. Discussion, résumés et petites tâches de code conviennent ; les agents qui tournent longtemps sollicitent en continu un appareil sans ventilateur.',
          },
          {
            q: 'Quel LLM local choisir sur un MacBook Air M1 à M4 ?',
            a: 'Fiez-vous à la mémoire unifiée, pas à l\'année de la puce : environ 4B avec 8 Go (qwen3.5:4b) et environ 9B avec 16 Go (qwen3.5:9b). Les puces récentes répondent plus vite (le MacBook Air M4 offre 120 Go/s de bande passante, le M5 153 Go/s), mais c\'est la mémoire qui décide de ce qui tient.',
          },
          {
            q: 'La taille d\'écran ou le nombre de cœurs GPU comptent-ils sur le MacBook Air M5 ?',
            a: 'Les deux tailles utilisent le M5 avec CPU 10 cœurs et 153 Go/s de bande passante : l\'écran ne change pas les modèles qui tiennent. Certaines configurations 13 pouces à 16 Go ont un GPU 8 cœurs au lieu de 10, ce qui peut ralentir le traitement des longs prompts.',
          },
          {
            q: 'AirLLM peut-il faire tourner un modèle 70B sur un MacBook Air ?',
            a: '[AirLLM](https://github.com/lyogavin/airllm) est une bibliothèque open source qui garde en mémoire une seule couche du modèle à la fois et lit le reste sur le disque. Sur Apple Silicon, elle utilise MLX et prend en charge les architectures Llama et Mistral. Chaque nouveau token parcourt toutes les couches depuis le disque, les réponses prennent donc beaucoup de temps : utile pour essayer un grand modèle, pas pour discuter au quotidien. PromptQuorum ne l\'a pas testée sur un MacBook Air.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures connexes',
        items: [
          '[Peut-on exécuter des LLM locaux avec un eGPU sur un MacBook ?](/fr/prompt-bites/best-egpu-ollama-macbook) — pourquoi Ollama ne peut pas utiliser d\'eGPU sur Mac',
          '[Le Mac Mini M4 est-il adapté aux LLM locaux ?](/fr/prompt-bites/mac-mini-m4-local-llm) — une alternative de bureau avec plus de marge mémoire',
          '[Meilleur LLM local pour un Mac à 32 Go de mémoire unifiée](/fr/prompt-bites/best-local-llm-32gb-unified-memory-mac) — le même palier de mémoire, en format bureau',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Caractéristiques techniques du MacBook Air (Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom : MacBook Air avec M5](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Bibliothèque de modèles Ollama](https://ollama.com/library)',
          '[Documentation TinyGPU (tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM sur GitHub](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-ja.webp',
    title: '2026年版 eGPUなしのMacBook Airに最適なローカルLLM構成',
    seoTitle: '2026年版 MacBook Air(eGPUなし)に最適なローカルLLM',
    metaDescription: 'M5 MacBook Airは、eGPUなしでローカルLLMを動かせる実用的なノートPCです。ローカルAI用途では16GBベースモデルではなく、24GBか32GBの統合メモリを選んでください。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'ローカルAI用にどれだけ統合メモリを搭載すべきか検討しているMacBook Air購入者(eGPUが必要だと思い込んでいる人も含む)',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>M5 MacBook Airは、eGPUなしでローカルLLMを動かせる実用的なノートPCです。16GBのベースモデルではなく、24GBか32GBの統合メモリを選んでください。</strong>Apple SiliconのOllamaとMLXはチップ内蔵GPUで動くため、購入後に追加できない統合メモリの容量で、使えるモデルが決まります。',
    toc: [
      { label: 'ローカルLLMに最適な構成', anchor: '#best-pick' },
      { label: '動くLLM', anchor: '#models' },
      { label: '24GB vs 32GB MacBook Air', anchor: '#comparison' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'MacBook AirでローカルLLMに最適な構成は?',
        answer: '32GB統合メモリのM5 MacBook Airは、ローカルAI用途に最適な構成です。予算を優先するなら24GBがベストバリューです。ローカルLLMが購入の主な理由なら、16GBベースモデルは避けてください。Apple SiliconではeGPUを使ってもOllamaは速くならないため、メモリ容量で選んでください。',
        bullets: [
          'M5 MacBook Airは16GB統合メモリが標準構成で、24GBまたは32GBにカスタマイズ可能です',
          'M5は153GB/sのメモリ帯域幅(M4比28%高速)と、Appleがオンデバイスローカルモデル向けに訴求する専用Neural Acceleratorを搭載します',
          '24GBは7B-14Bクラスのモデルに最適なベストバリュー構成、32GBはローカルAIが主な用途なら最適な構成です',
          'Apple SiliconのOllamaはeGPUを使えません。重要なのは購入時に選ぶ統合メモリです',
          'MacBook Airの価格は構成と販売店によって異なります — 固定価格を鵜呑みにせず、現在の価格を確認してください',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'M5 MacBook Air: ローカルLLMには24GB統合メモリがベストバリュー構成。ローカルAIが購入の主な理由なら32GBが最適です',
          'ローカルAIが重要なら16GBベースモデルは避けてください — 統合メモリは購入後にアップグレードできません',
          'OllamaとMLXはeGPUではなくMacの内蔵GPUを使います。効くアップグレードは統合メモリです',
          'Appleの公表値では、M5のメモリ帯域幅は153GB/s(M4比約28%増)で、各GPUコアにNeural Acceleratorがあります',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'ローカルLLMに最適なMacBook Air構成',
        content: [
          '<strong>ローカルAIがM5 MacBook Air購入の主な理由の一つなら、32GBの統合メモリで構成してください。</strong>Apple SiliconはCPUとGPUでメモリを共有するため、別個のVRAM数値ではなく、スペックシート上の統合メモリの数値がどのモデルが動くかを左右します。32GBは14Bクラスのモデルに余裕を持たせ、より大きな量子化モデルを試す余地も残します。',
          '最大の余裕より予算を重視するなら、24GBが現実的な中間点です。7B-14BクラスとQ4の約20Bモデルに十分で、32GBより価格を抑えられます。メモリはmacOSやアプリと共有するため、すべてをモデルに使えるわけではありません。ローカルLLMが本当の購入理由なら16GBは避けてください。メモリは後から追加できません。',
          'M5自体も名称変更だけではない、実質的なアップグレードです。AppleのM5 GPUは各コアにNeural Acceleratorを追加し、Appleはこのチップを大規模言語モデルのオンデバイス実行向けに明確に訴求しています。153GB/sのメモリ帯域幅に支えられており、これはM4よりおよそ28%高速です。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'AmazonでMacBook Air M5 24GBの現在の価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'AmazonでMacBook Air M5 32GBの現在の価格を確認',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'MacBook Airで動くローカルLLMは?',
        content: [
          '<strong>モデルは統合メモリで選びます。目安は8GBで約4B、16GBで約9B、24GBで約20B、32GBで約27Bです。</strong>ダウンロードサイズは出発点にすぎません。コンテキスト長や起動中のアプリの分が加わるため、数GBの空きを残してください。',
          'この目安はOllamaライブラリのダウンロードサイズに基づきます。PromptQuorumはMacBook Airでこれらのモデルをテストしていません。8GBの行は旧型Airのみが対象で、M5モデルは16GBからです。',
        ],
        columns: ['統合メモリ', 'Ollamaのモデル', 'ダウンロードサイズ'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': '約3–4GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': '約7–8GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': '約14GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': '約17–19GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '24GB vs 32GB MacBook Air(ローカルLLM向け)',
        content: [
          '16GB構成で足りるのは、ローカルAIがたまに使う程度の場合だけです。7B〜9Bクラスのモデルは動きますが、ほかの作業の余裕はほとんどありません。統合メモリは後から増やせないため、実際の用途に合わせて今選んでください。',
          'eGPUを追加しても、OllamaやMLXではこの上限は広がりません。どちらもMacの統合メモリを使うため、将来のeGPU購入は判断材料から外してください。',
        ],
        columns: ['モデルサイズ', '24GBの場合', '32GBの場合'],
        rows: [
          { '0': '7B-8B', '1': '🟢 優秀', '2': '🟢 優秀' },
          { '0': '13B-14B', '1': '🟢 快適', '2': '🟢 余裕あり' },
          { '0': '20B-30B', '1': '🟡 Q4で約20Bまで(30Bは収まりません)', '2': '🟢 Q4で収まります(長いコンテキストでは厳しめ)' },
          { '0': '70B', '1': '🔴 現実的でない', '2': '🔴 用途外' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'MacBook Air、MacBook Pro、iMacにeGPUを追加してローカルLLMに使えますか?',
            a: 'Apple SiliconのOllama、LM Studio、MLXでは使えません。これらはチップ内蔵GPUで動作します。2026年4月にAppleはTiny Corpの[TinyGPUドライバー](https://docs.tinygrad.org/tinygpu/)を承認しました。ThunderboltまたはUSB4のケースに入れたAMD(RDNA3以降)やNVIDIA(Ampere以降)のカードでAI計算ができますが、使えるのはtinygradフレームワーク経由で、Ollamaではありません。PromptQuorumはこのドライバーをテストしていません。NVIDIA CUDAと交換可能なGPUが必要なら、WindowsかLinuxのマシンが現実的です。',
          },
          {
            q: '16GBベースのMacBook AirはローカルLLMに十分ですか?',
            a: 'Q4なら7B〜9Bクラスのモデルを動かせるので、使えないわけではありません。ただしメモリは後から追加できないため、より大きなローカルモデルを使いたいなら、購入時に24GB以上を選んでください。',
          },
          {
            q: 'MacBook Airは長時間のLLM推論中にスロットリングしますか?',
            a: 'する可能性があります。MacBook Airはファンがないため、バッチ処理やエージェント実行のような長時間の連続作業では、発熱で遅くなることがあります。短いチャットはほとんど影響を受けません。PromptQuorumは速度低下を測定していません。',
          },
          {
            q: 'ローカルLLM用にMacBook Proを代わりに買うべきですか?',
            a: '持続的なワークロード向けのアクティブ冷却が必要な場合、または32GBを超える統合メモリ構成が欲しい場合のみです。MacBook Proラインナップは、M5 Proで最大64GB、M5 Maxで最大128GBまで対応しており、これはMacBook Airにはない上限です。',
          },
          {
            q: 'MacBook AirではOllamaとMLXどちらが良く動きますか?',
            a: 'どちらもMacのGPUで動きます。MLXはAppleの機械学習フレームワークで、Ollamaは一部モデルのMLX版(タグが-mlxや-nvfp4で終わるもの)を提供しているため、Ollamaのまま使えます。最初はOllamaかLM Studioが簡単です。',
          },
          {
            q: 'MacBook Airは大規模言語モデルやAIエージェントを実行できますか?',
            a: '小型・中型モデルなら実行できます。OllamaかLM Studioを入れ、メモリに収まるモデルを選べば、自分のマシン上で動きます。チャット、要約、短いコーディング作業に向いています。長時間のエージェント実行は負荷が続くため、ファンがない点が影響します。',
          },
          {
            q: 'M1〜M4のMacBook AirではどのローカルLLMが合いますか?',
            a: 'チップの世代ではなく統合メモリで選びます。8GBなら約4B(qwen3.5:4b)、16GBなら約9B(qwen3.5:9b)が目安です。新しいチップほど応答は速く、M4 MacBook Airのメモリ帯域幅は120GB/s、M5は153GB/sですが、何が収まるかはメモリで決まります。',
          },
          {
            q: 'M5 MacBook Airの画面サイズやGPUコア数は影響しますか?',
            a: '13インチも15インチも10コアCPUのM5で帯域幅は153GB/sのため、画面サイズで動くモデルは変わりません。16GBの13インチ構成には10コアではなく8コアGPUのものがあり、長いプロンプトの処理が遅くなる場合があります。',
          },
          {
            q: 'AirLLMならMacBook Airで70Bモデルを動かせますか?',
            a: '[AirLLM](https://github.com/lyogavin/airllm)は、モデルを1層ずつメモリに載せ、残りはディスクから読むオープンソースライブラリです。Apple SiliconではMLXを使い、LlamaとMistralのアーキテクチャに対応します。トークンごとに全層をディスクから読むため応答に長い時間がかかります。大きなモデルを試す手段であり、日常のチャット向きではありません。PromptQuorumはMacBook Airでテストしていません。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[MacBookでeGPUを使ってローカルLLMを動かせますか?](/ja/prompt-bites/best-egpu-ollama-macbook) — MacのOllamaがeGPUを使えない理由',
          '[Mac Mini M4はローカルLLMに向いていますか?](/ja/prompt-bites/mac-mini-m4-local-llm) — メモリ余裕のあるデスクトップ代替案',
          '[32GB統合メモリMacに最適なローカルLLM](/ja/prompt-bites/best-local-llm-32gb-unified-memory-mac) — 同じメモリ層、デスクトップ形状',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[MacBook Airの技術仕様(Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: M5搭載MacBook Air](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Ollamaモデルライブラリ](https://ollama.com/library)',
          '[TinyGPUドキュメント(tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM(GitHub)](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-ko.webp',
    title: 'eGPU 없는 MacBook Air를 위한 최적의 로컬 LLM은? (2026년)',
    seoTitle: 'eGPU 없는 MacBook Air 최적 로컬 LLM (2026)',
    metaDescription: 'M5 MacBook Air는 eGPU 없이 로컬 LLM을 돌릴 수 있는 실용적인 휴대용 노트북입니다. 로컬 AI용으로는 16GB 기본 모델 대신 24GB 또는 32GB 통합 메모리를 선택하십시오.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: '로컬 LLM을 위해 얼마나 많은 통합 메모리를 구성해야 할지 결정하는 MacBook Air 구매자, 그중 일부는 eGPU가 필요하다고 생각함',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>M5 MacBook Air는 eGPU 없이 로컬 LLM을 돌릴 수 있는 실용적인 노트북입니다. 16GB 기본 모델이 아니라 24GB 또는 32GB 통합 메모리로 구성하십시오.</strong> Apple Silicon의 Ollama와 MLX는 칩 내장 GPU를 사용하므로, 구매 후 추가할 수 없는 통합 메모리가 실행 가능한 모델을 결정합니다.',
    toc: [
      { label: '로컬 LLM을 위한 최적의 구성', anchor: '#best-pick' },
      { label: '실행 가능한 LLM', anchor: '#models' },
      { label: 'MacBook Air 24GB 대 32GB', anchor: '#comparison' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM을 위한 최적의 MacBook Air 구성은 무엇입니까?',
        answer: '로컬 AI 용도로는 32GB 통합 메모리를 탑재한 M5 MacBook Air가 최적의 구성입니다. 예산이 더 중요하다면 24GB가 가성비 최고의 선택입니다. 로컬 LLM이 구매의 주된 이유 중 하나라면 16GB 기본 모델은 피하십시오. Apple Silicon에서 eGPU는 Ollama를 빠르게 해 주지 않으므로 메모리를 기준으로 선택하십시오.',
        bullets: [
          'M5 MacBook Air는 기본 16GB 통합 메모리로 출시되며, 24GB 또는 32GB로 구성 가능합니다',
          'M5는 153GB/s의 메모리 대역폭(M4보다 28% 향상)과 Apple이 온디바이스 LLM을 위해 특별히 마케팅하는 전용 Neural Accelerator를 제공합니다',
          '24GB는 7B-14B급 모델에 가성비가 가장 좋은 선택이며, 로컬 AI가 주요 사용 사례라면 32GB가 최적의 구성입니다',
          'Apple Silicon의 Ollama는 eGPU를 사용할 수 없습니다 — 중요한 것은 구매할 때 고르는 통합 메모리입니다',
          'MacBook Air 가격은 구성과 판매처에 따라 다릅니다 — 고정된 수치를 신뢰하지 말고 현재 가격을 확인하십시오',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'M5 MacBook Air: 24GB 통합 메모리가 로컬 LLM에 가성비가 가장 좋은 구성이며, 로컬 AI가 구매의 주된 이유라면 32GB가 최적의 구성입니다',
          '로컬 AI가 중요하다면 16GB 기본 모델은 피하십시오 — 통합 메모리는 구매 후 업그레이드할 수 없습니다',
          'Ollama와 MLX는 eGPU가 아니라 Mac 내장 GPU를 사용합니다 — 효과 있는 업그레이드는 통합 메모리입니다',
          'Apple이 밝힌 M5의 메모리 대역폭은 153GB/s로 M4보다 약 28% 높으며, GPU 코어마다 Neural Accelerator가 있습니다',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '로컬 LLM을 위한 최적의 MacBook Air 구성',
        content: [
          '<strong>로컬 AI가 M5 MacBook Air를 구매하는 주된 이유 중 하나라면 32GB 통합 메모리로 구성하십시오.</strong> Apple Silicon은 CPU와 GPU 간에 메모리를 공유하므로, 별도의 VRAM 수치가 아니라 사양표에 적힌 통합 메모리 수치가 어떤 모델이 들어맞는지를 결정합니다. 32GB는 14B급 모델에 여유로운 공간을 제공하며, 더 큰 양자화 모델을 실험할 여지도 있습니다.',
          '최대 여유보다 예산이 중요하다면 24GB가 실용적인 중간 지점입니다. 7B-14B급과 Q4의 약 20B 모델에 충분하고 32GB보다 저렴합니다. 메모리는 macOS와 앱이 함께 사용하므로 전부를 모델에 쓸 수는 없습니다. 로컬 LLM이 실제 구매 이유라면 16GB 기본 구성은 피하십시오. 메모리는 추가할 수 없습니다.',
          'M5 자체도 이름만 바뀐 것이 아니라 실질적인 업그레이드입니다. Apple의 M5 GPU는 모든 코어에 Neural Accelerator를 추가했고, Apple은 이 칩을 온디바이스 대규모 언어 모델 실행에 특화된 제품으로 마케팅하며, 153GB/s의 메모리 대역폭 — M4보다 약 28% 빠름 — 이 이를 뒷받침합니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'MacBook Air M5 24GB 현재 가격 확인하기',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'MacBook Air M5 32GB 현재 가격 확인하기',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'MacBook Air에서 어떤 LLM을 돌릴 수 있습니까?',
        content: [
          '<strong>통합 메모리에 맞춰 모델을 고르십시오. 8GB는 약 4B, 16GB는 약 9B, 24GB는 약 20B, 32GB는 약 27B입니다.</strong> 다운로드 크기는 출발점일 뿐이며, 컨텍스트 창과 열려 있는 앱이 더해지므로 몇 GB의 여유를 남기십시오.',
          '이 선택은 Ollama 라이브러리의 다운로드 크기를 따릅니다. PromptQuorum은 MacBook Air에서 이 모델들을 테스트하지 않았습니다. 8GB 행은 구형 Air에만 해당하며, M5 모델은 16GB부터입니다.',
        ],
        columns: ['통합 메모리', 'Ollama 모델', '다운로드 크기'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': '약 3–4GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': '약 7–8GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': '약 14GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': '약 17–19GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '로컬 LLM을 위한 MacBook Air 24GB 대 32GB',
        content: [
          '16GB 기본 구성은 로컬 AI를 가끔 쓰는 정도일 때만 충분합니다. 7B~9B급 모델은 돌아가지만 다른 작업 여유는 거의 없습니다. 통합 메모리는 업그레이드할 수 없으므로 실제 용도에 맞춰 지금 선택하십시오.',
          'eGPU를 추가해도 Ollama나 MLX의 이 한계는 늘어나지 않습니다. 둘 다 Mac의 통합 메모리를 사용하므로, 나중에 eGPU를 사는 것은 이번 결정에서 제외하십시오.',
        ],
        columns: ['모델 크기', '24GB에서', '32GB에서'],
        rows: [
          { '0': '7B-8B', '1': '🟢 우수', '2': '🟢 우수' },
          { '0': '13B-14B', '1': '🟢 여유로움', '2': '🟢 충분한 여유' },
          { '0': '20B-30B', '1': '🟡 Q4에서 약 20B까지, 30B는 들어가지 않음', '2': '🟢 Q4에서 들어맞으나 긴 컨텍스트에서는 빠듯함' },
          { '0': '70B', '1': '🔴 비현실적', '2': '🔴 이 용도로는 비추천' },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'MacBook Air, MacBook Pro, iMac에 로컬 LLM용 eGPU를 추가할 수 있습니까?',
            a: 'Apple Silicon의 Ollama, LM Studio, MLX에서는 사용할 수 없습니다. 모두 칩 내장 GPU에서 실행됩니다. Apple은 2026년 4월 Tiny Corp의 [TinyGPU 드라이버](https://docs.tinygrad.org/tinygpu/)를 승인했습니다. Thunderbolt 또는 USB4 인클로저에 장착한 AMD(RDNA3 이상)와 NVIDIA(Ampere 이상) 카드로 AI 연산을 할 수 있지만, Ollama가 아니라 tinygrad 프레임워크를 통해서입니다. PromptQuorum은 이 드라이버를 테스트하지 않았습니다. NVIDIA CUDA와 업그레이드 가능한 GPU가 필요하다면 Windows나 Linux 컴퓨터가 더 실용적입니다.',
          },
          {
            q: '16GB 기본 MacBook Air는 로컬 LLM에 충분합니까?',
            a: 'Q4에서 7B~9B급 모델을 구동할 수 있으므로 쓸모없지는 않습니다. 하지만 메모리는 구매 후 추가할 수 없으므로, 더 큰 로컬 모델이 중요하다면 결제 시 최소 24GB로 구성하십시오.',
          },
          {
            q: 'MacBook Air는 긴 LLM 추론 중에 스로틀링됩니까?',
            a: '그럴 수 있습니다. MacBook Air에는 팬이 없어 배치 작업이나 에이전트 실행처럼 길고 연속적인 작업에서는 발열로 느려질 수 있습니다. 짧은 대화는 대체로 영향이 없습니다. PromptQuorum은 속도 저하를 측정하지 않았습니다.',
          },
          {
            q: '로컬 LLM을 위해 대신 MacBook Pro를 구매해야 합니까?',
            a: '지속적인 워크로드를 위한 능동 냉각이 필요하거나 32GB를 넘는 통합 메모리 구성을 원하는 경우에만 그렇습니다 — MacBook Pro 라인업은 M5 Pro로 최대 64GB, M5 Max로 최대 128GB까지 제공하며, 이는 MacBook Air가 제공하지 않는 한계치입니다.',
          },
          {
            q: 'MacBook Air에서는 Ollama와 MLX 중 어느 것이 더 잘 작동합니까?',
            a: '둘 다 Mac의 GPU에서 실행됩니다. MLX는 Apple의 머신러닝 프레임워크이며, Ollama는 일부 모델의 MLX 버전(태그가 -mlx 또는 -nvfp4로 끝남)을 제공하므로 Ollama 안에서 그대로 쓸 수 있습니다. 처음에는 Ollama나 LM Studio가 간단합니다.',
          },
          {
            q: 'MacBook Air에서 로컬 LLM과 AI 에이전트를 실행할 수 있습니까?',
            a: '중소형 모델이라면 가능합니다. Ollama나 LM Studio를 설치하고 메모리에 들어가는 모델을 고르면 자신의 컴퓨터에서 실행됩니다. 대화, 요약, 짧은 코딩 작업에 적합합니다. 긴 에이전트 실행은 부하가 계속되므로 팬이 없는 점이 영향을 줍니다.',
          },
          {
            q: 'M1~M4 MacBook Air에는 어떤 로컬 LLM이 맞습니까?',
            a: '칩 연식이 아니라 통합 메모리를 기준으로 하십시오. 8GB는 약 4B(qwen3.5:4b), 16GB는 약 9B(qwen3.5:9b)입니다. 최신 칩일수록 응답이 빠르며 M4 MacBook Air의 대역폭은 120GB/s, M5는 153GB/s이지만, 무엇이 들어가는지는 메모리가 결정합니다.',
          },
          {
            q: 'M5 MacBook Air의 화면 크기나 GPU 코어 수가 중요합니까?',
            a: '두 크기 모두 10코어 CPU의 M5를 사용하고 대역폭은 153GB/s이므로 화면 크기에 따라 실행 가능한 모델이 달라지지 않습니다. 일부 16GB 13인치 구성은 10코어가 아닌 8코어 GPU여서 긴 프롬프트 처리가 느릴 수 있습니다.',
          },
          {
            q: 'AirLLM으로 MacBook Air에서 70B 모델을 실행할 수 있습니까?',
            a: '[AirLLM](https://github.com/lyogavin/airllm)은 모델의 한 레이어만 메모리에 올리고 나머지는 디스크에서 읽는 오픈 소스 라이브러리입니다. Apple Silicon에서는 MLX를 사용하며 Llama와 Mistral 아키텍처를 지원합니다. 새 토큰마다 모든 레이어를 디스크에서 읽어 응답에 오랜 시간이 걸립니다. 큰 모델을 시험해 보는 방법이지 일상 대화용은 아닙니다. PromptQuorum은 MacBook Air에서 테스트하지 않았습니다.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[MacBook에서 eGPU로 로컬 LLM을 구동할 수 있는가?](/ko/prompt-bites/best-egpu-ollama-macbook) — Mac의 Ollama가 eGPU를 사용할 수 없는 이유',
          '[Mac Mini M4는 로컬 LLM에 좋은가?](/ko/prompt-bites/mac-mini-m4-local-llm) — 더 많은 메모리 여유를 가진 데스크톱 대안',
          '[32GB 통합 메모리 Mac을 위한 최적의 로컬 LLM](/ko/prompt-bites/best-local-llm-32gb-unified-memory-mac) — 같은 메모리 등급의 데스크톱 폼팩터',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[MacBook Air 기술 사양(Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: M5 탑재 MacBook Air](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Ollama 모델 라이브러리](https://ollama.com/library)',
          '[TinyGPU 문서(tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[GitHub의 AirLLM](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-pt.webp',
    title: 'Qual o Melhor LLM Local para um MacBook Air Sem eGPU em 2026?',
    seoTitle: 'Melhor LLM Local para MacBook Air (Sem eGPU) 2026',
    metaDescription: 'O MacBook Air M5 é um notebook capaz para LLM local sem eGPU. Para IA local, escolha 24GB ou 32GB de memória unificada, não o 16GB básico.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: 'Compradores de MacBook Air decidindo quanta memória unificada configurar para LLMs locais, alguns dos quais presumem que precisam de uma eGPU para rodá-los',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>O MacBook Air M5 é um notebook capaz de rodar LLMs locais sem eGPU — configure 24GB ou 32GB de memória unificada, não o modelo básico de 16GB.</strong> No Apple Silicon, o Ollama e o MLX usam a GPU integrada ao chip, então a memória unificada, que não pode ser adicionada depois, decide quais modelos cabem.',
    toc: [
      { label: 'Melhor Configuração para LLMs Locais', anchor: '#best-pick' },
      { label: 'LLMs que cabem', anchor: '#models' },
      { label: '24 GB vs 32 GB MacBook Air', anchor: '#comparison' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'Leitura Relacionada', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor configuração de MacBook Air para LLMs locais?',
        answer: 'O MacBook Air M5 com 32 GB de memória unificada é a melhor configuração para uso de IA local; 24 GB é a melhor opção custo-benefício se o orçamento importar mais. Pule o modelo básico de 16 GB se LLMs locais forem um motivo principal da sua compra. Uma eGPU não acelera o Ollama no Apple Silicon, então decida pela memória.',
        bullets: [
          'O MacBook Air M5 vem com 16 GB de memória unificada padrão, configurável para 24 GB ou 32 GB',
          'O M5 traz 153 GB/s de largura de banda de memória (28% mais rápido que o M4) e Neural Accelerators dedicados que a Apple divulga especificamente para LLMs on-device',
          '24 GB é a melhor opção custo-benefício para modelos de classe 7B-14B; 32 GB é a melhor configuração se IA local for um caso de uso principal',
          'O Ollama não usa eGPU no Apple Silicon — o que conta é a memória unificada escolhida na compra',
          'O preço do MacBook Air varia por configuração e varejista — confira o preço atual em vez de confiar em um valor fixo',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'MacBook Air M5: 24 GB de memória unificada é a configuração com melhor custo-benefício para LLMs locais; 32 GB é a melhor configuração se IA local for um motivo principal da sua compra',
          'Pule o modelo básico de 16 GB se IA local importar para você — a memória unificada não pode ser atualizada depois da compra',
          'Ollama e MLX usam a GPU integrada do Mac, não uma eGPU — o upgrade que conta é a memória unificada',
          'A Apple informa 153 GB/s de largura de banda de memória no M5, cerca de 28% a mais que no M4, e um Neural Accelerator em cada núcleo da GPU',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor Configuração de MacBook Air para LLMs Locais',
        content: [
          '<strong>Se IA local for um dos principais motivos de você comprar um MacBook Air M5, configure-o com 32 GB de memória unificada.</strong> O Apple Silicon compartilha memória entre CPU e GPU, então o número de memória unificada na ficha técnica — não um número separado de VRAM — é o que determina quais modelos cabem. 32 GB dá folga confortável para modelos de classe 14B e espaço para experimentar com modelos quantizados maiores.',
          'Se o orçamento importar mais do que a folga máxima, 24 GB é o meio-termo prático: suficiente para modelos de classe 7B-14B e cerca de 20B em Q4, a um preço menor que o de 32 GB. O macOS e seus aplicativos compartilham essa memória, então ela não fica toda livre para o modelo. Pule os 16 GB básicos se LLMs locais forem um motivo real de compra: a memória não pode ser ampliada.',
          'O próprio M5 é um upgrade real para isso, não apenas uma mudança de nome: a GPU M5 da Apple adiciona um Neural Accelerator a cada núcleo, e a Apple divulga o chip especificamente em torno da execução de modelos de linguagem grandes on-device, apoiado por 153 GB/s de largura de banda de memória — cerca de 28% mais rápido que o M4.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5 (24GB unified memory)',
            productCategory: 'laptop',
            label: 'Confira o preço atual do MacBook Air M5 24GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5 (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Confira o preço atual do MacBook Air M5 32GB',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'Quais LLMs rodam em um MacBook Air?',
        content: [
          '<strong>Escolha o modelo pela memória unificada: cerca de 4B com 8 GB, 9B com 16 GB, 20B com 24 GB e 27B com 32 GB.</strong> O tamanho do download é só o ponto de partida; a janela de contexto e os aplicativos abertos somam, então deixe alguns gigabytes livres.',
          'A seleção segue os tamanhos de download da biblioteca do Ollama. O PromptQuorum não testou esses modelos em um MacBook Air. A linha de 8 GB vale apenas para modelos Air antigos; o M5 começa em 16 GB.',
        ],
        columns: ['Memória unificada', 'Modelo no Ollama', 'Download'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': 'cerca de 3–4 GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': 'cerca de 7–8 GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': 'cerca de 14 GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': 'cerca de 17–19 GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '24 GB vs 32 GB MacBook Air para LLMs Locais',
        content: [
          'A configuração básica de 16 GB só basta se a IA local for um uso secundário e ocasional — ela roda modelos de classe 7B a 9B, mas deixa pouco espaço para o resto. Como a memória unificada não pode ser ampliada, escolha agora de acordo com seu uso real.',
          'Uma eGPU não amplia esses limites para o Ollama ou o MLX: eles trabalham com a memória unificada do Mac, então deixe uma futura eGPU fora dessa decisão.',
        ],
        columns: ['Tamanho do modelo', 'Em 24GB', 'Em 32GB'],
        rows: [
          { '0': '7B-8B', '1': '🟢 Excelente', '2': '🟢 Excelente' },
          { '0': '13B-14B', '1': '🟢 Confortável', '2': '🟢 Bastante espaço' },
          { '0': '20B-30B', '1': '🟡 Cerca de 20B em Q4; 30B não cabe', '2': '🟢 Cabe em Q4, apertado com contexto longo' },
          { '0': '70B', '1': '🔴 Não é realista', '2': '🔴 Não é para isso' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'É possível adicionar uma eGPU a um MacBook Air, MacBook Pro ou iMac para LLMs locais?',
            a: 'Não para Ollama, LM Studio ou MLX no Apple Silicon: eles rodam na GPU integrada ao chip. Em abril de 2026, a Apple aprovou o [driver TinyGPU](https://docs.tinygrad.org/tinygpu/) da Tiny Corp, que permite que placas AMD (RDNA3 ou mais novas) e NVIDIA (Ampere ou mais novas) em um gabinete Thunderbolt ou USB4 façam computação de IA, mas pelo framework tinygrad, não pelo Ollama. O PromptQuorum não testou o driver. Se o seu trabalho depende de NVIDIA CUDA e de uma GPU atualizável, um computador com Windows ou Linux é mais prático.',
          },
          {
            q: 'O MacBook Air básico de 16 GB é suficiente para LLMs locais?',
            a: 'Ele roda modelos de classe 7B a 9B em Q4, então não é inútil. Mas a memória não pode ser adicionada depois da compra; se modelos locais maiores importam para você, configure pelo menos 24 GB.',
          },
          {
            q: 'O MacBook Air sofre throttling durante inferência longa de LLM?',
            a: 'Pode acontecer. O MacBook Air não tem ventoinha, então um trabalho longo e contínuo, como processamento em lote ou agentes, pode ficar mais lento conforme o chip aquece. Conversas curtas normalmente não são afetadas. O PromptQuorum não mediu essa queda.',
          },
          {
            q: 'Devo comprar um MacBook Pro em vez disso para LLMs locais?',
            a: 'Apenas se você precisar de resfriamento ativo para cargas de trabalho sustentadas ou quiser configurações de memória unificada acima de 32 GB — a linha MacBook Pro vai até 64 GB com M5 Pro ou 128 GB com M5 Max, limites que o MacBook Air não oferece.',
          },
          {
            q: 'O Ollama ou o MLX roda melhor em um MacBook Air?',
            a: 'Os dois usam a GPU do Mac. O MLX é o framework de aprendizado de máquina da Apple, e o Ollama oferece versões MLX de alguns modelos (tags terminadas em -mlx ou -nvfp4), que você usa sem sair do Ollama. Para começar, Ollama ou LM Studio são simples.',
          },
          {
            q: 'Um MacBook Air consegue rodar LLMs locais e agentes de IA?',
            a: 'Sim, com modelos pequenos e médios. Instale o Ollama ou o LM Studio e escolha um modelo que caiba na sua memória; ele roda no seu próprio computador. Chat, resumos e tarefas curtas de código funcionam bem; agentes de longa duração mantêm carga contínua em um aparelho sem ventoinha.',
          },
          {
            q: 'Qual LLM local usar em um MacBook Air com M1 a M4?',
            a: 'Siga a memória unificada, não o ano do chip: cerca de 4B com 8 GB (qwen3.5:4b) e cerca de 9B com 16 GB (qwen3.5:9b). Chips mais novos respondem mais rápido (o MacBook Air M4 tem 120 GB/s de largura de banda e o M5, 153 GB/s), mas é a memória que define o que cabe.',
          },
          {
            q: 'O tamanho da tela ou os núcleos da GPU fazem diferença no MacBook Air M5?',
            a: 'Os dois tamanhos usam o M5 com CPU de 10 núcleos e 153 GB/s de largura de banda, então a tela não muda quais modelos cabem. Algumas configurações de 13 polegadas com 16 GB têm GPU de 8 núcleos em vez de 10, o que pode deixar prompts longos mais lentos.',
          },
          {
            q: 'O AirLLM roda um modelo 70B em um MacBook Air?',
            a: 'O [AirLLM](https://github.com/lyogavin/airllm) é uma biblioteca de código aberto que mantém na memória uma camada do modelo por vez e lê o restante do disco. No Apple Silicon, usa MLX e suporta arquiteturas Llama e Mistral. Cada token novo percorre todas as camadas a partir do disco, então as respostas demoram muito: serve para experimentar um modelo grande, não para conversar no dia a dia. O PromptQuorum não o testou em um MacBook Air.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura Relacionada',
        items: [
          '[É Possível Rodar LLMs Locais com uma eGPU em um MacBook?](/pt/prompt-bites/best-egpu-ollama-macbook) — por que o Ollama não usa eGPU no Mac',
          '[O Mac Mini M4 É Bom para LLMs Locais?](/pt/prompt-bites/mac-mini-m4-local-llm) — uma alternativa desktop com mais espaço de memória',
          '[Melhor LLM Local para um Mac com 32 GB de Memória Unificada](/pt/prompt-bites/best-local-llm-32gb-unified-memory-mac) — a mesma faixa de memória, formato desktop',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Especificações técnicas do MacBook Air (Apple)](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom: MacBook Air com M5](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library)',
          '[Documentação do TinyGPU (tinygrad)](https://docs.tinygrad.org/tinygpu/)',
          '[AirLLM no GitHub](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-macbook-air-no-egpu-overview-hero-zh.webp',
    title: '2026 年无 eGPU MacBook Air 的最佳本地 LLM',
    seoTitle: '2026 年 MacBook Air（无 eGPU）最佳本地 LLM',
    metaDescription: 'M5 MacBook Air 是无需 eGPU 即可运行本地 LLM 的实用便携笔记本。本地 AI 场景请选择 24GB 或 32GB 统一内存，而非 16GB 基础版。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-13',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    last_full_refresh: '2026-12-13',
    next_seo_review_due: '2027-01-01',
    last_seo_review: '2026-12-13',
    current_models_mentioned: ['qwen3.5:4b', 'qwen3.5:9b', 'gpt-oss:20b', 'qwen3.6:27b'],
    current_hardware_mentioned: ['MacBook Air M5'],
    educationalLevel: 'Beginner',
    audience: '正在决定本地 LLM 所需统一内存容量的 MacBook Air 买家，其中一些人误以为需要 eGPU 才能运行',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-egpu-ollama-macbook', 'mac-mini-m4-local-llm'],
    is_living_page: false,
    leadAnswerBlock: '<strong>M5 MacBook Air 无需 eGPU 即可胜任本地 LLM——请选择 24GB 或 32GB 统一内存，而非 16GB 基础版。</strong>在 Apple Silicon 上，Ollama 和 MLX 使用芯片内置 GPU，因此购买后无法加装的统一内存决定了能运行哪些模型。',
    toc: [
      { label: '本地 LLM 的最佳配置', anchor: '#best-pick' },
      { label: '可运行的 LLM', anchor: '#models' },
      { label: '24GB 对比 32GB MacBook Air', anchor: '#comparison' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: 'MacBook Air 本地 LLM 的最佳配置是什么？',
        answer: '32GB 统一内存的 M5 MacBook Air 是本地 AI 使用的最佳配置；如果预算更重要，24GB 是性价比最高的选择。如果本地 LLM 是你购买的主要原因，请跳过 16GB 基础版。在 Apple Silicon 上，eGPU 不会让 Ollama 变快，所以请按内存容量选购。',
        bullets: [
          'M5 MacBook Air 标准配置为 16GB 统一内存，可选配 24GB 或 32GB',
          'M5 带来 153GB/s 的内存带宽（比 M4 快 28%），并配备苹果专门针对设备端 LLM 宣传的神经加速器（Neural Accelerators）',
          '24GB 是 7B-14B 级别模型的性价比之选；如果本地 AI 是主要用途，32GB 是最佳配置',
          'Ollama 在 Apple Silicon 上无法使用 eGPU——关键在于购买时选定的统一内存',
          'MacBook Air 的价格因配置和零售商而异——请查看当前价格，而不要依赖固定数字',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'M5 MacBook Air：24GB 统一内存是本地 LLM 性价比最高的配置；如果本地 AI 是你购买的主要原因，32GB 是最佳配置',
          '如果本地 AI 对你很重要，请跳过 16GB 基础版——统一内存购买后无法升级',
          'Ollama 和 MLX 使用 Mac 内置 GPU，而不是 eGPU——真正有用的升级是统一内存',
          '苹果公布 M5 内存带宽为 153GB/s，比 M4 高约 28%，每个 GPU 核心都带有 Neural Accelerator',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '本地 LLM 的最佳 MacBook Air 配置',
        content: [
          '<strong>如果本地 AI 是你购买 M5 MacBook Air 的主要原因之一，请选择 32GB 统一内存配置。</strong>Apple Silicon 在 CPU 和 GPU 之间共享内存，因此规格表上的统一内存数字——而非独立的显存数字——决定了哪些模型能够运行。32GB 为 14B 级别模型提供舒适的余量，也留有空间尝试更大的量化模型。',
          '如果预算比最大余量更重要，24GB 是实用的折中：足以运行 7B-14B 级别以及约 20B 的 Q4 模型，价格低于 32GB 版本。内存由 macOS 和应用共用，并非全部可供模型使用。如果本地 LLM 确实是购买理由，请跳过 16GB 基础版——内存无法加装。',
          'M5 本身是一次真正的升级，而不只是换了个名字：苹果的 M5 GPU 为每个核心都增加了神经加速器，苹果也专门围绕设备端运行大语言模型来宣传这颗芯片，背后是 153GB/s 的内存带宽——比 M4 快约 28%。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+24GB',
            productName: 'MacBook Air M5（24GB 统一内存）',
            productCategory: 'laptop',
            label: '查看 MacBook Air M5 24GB 当前价格',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Air+M5+32GB',
            productName: 'MacBook Air M5（32GB 统一内存）',
            productCategory: 'laptop',
            label: '查看 MacBook Air M5 32GB 当前价格',
          },
        ],
      },
      models: {
        id: 'models',
        title: 'MacBook Air 能运行哪些 LLM？',
        content: [
          '<strong>按统一内存选模型：8GB 约 4B，16GB 约 9B，24GB 约 20B，32GB 约 27B。</strong>下载大小只是起点，上下文窗口和已打开的应用还会占用内存，请留出几 GB 空间。',
          '以上建议依据 Ollama 模型库中的下载大小。PromptQuorum 未在 MacBook Air 上测试这些模型。8GB 一行仅适用于旧款 Air；M5 机型从 16GB 起。',
        ],
        columns: ['统一内存', 'Ollama 模型', '下载大小'],
        rows: [
          { '0': '8 GB', '1': '[qwen3.5:4b](https://ollama.com/library/qwen3.5/tags)', '2': '约 3–4GB' },
          { '0': '16 GB', '1': '[qwen3.5:9b](https://ollama.com/library/qwen3.5/tags)', '2': '约 7–8GB' },
          { '0': '24 GB', '1': '[gpt-oss:20b](https://ollama.com/library/gpt-oss/tags)', '2': '约 14GB' },
          { '0': '32 GB', '1': '[qwen3.6:27b](https://ollama.com/library/qwen3.6/tags)', '2': '约 17–19GB' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '本地 LLM：24GB 对比 32GB MacBook Air',
        content: [
          '只有当本地 AI 是偶尔使用的次要用途时，16GB 基础配置才够用——它能运行 7B 至 9B 级别模型，但几乎没有余地做别的事。统一内存无法升级，请现在就按实际用途选择。',
          'eGPU 不会为 Ollama 或 MLX 提高这些上限：它们使用 Mac 的统一内存，因此做决定时不必考虑以后购买 eGPU。',
        ],
        columns: ['模型规模', '24GB', '32GB'],
        rows: [
          { '0': '7B-8B', '1': '🟢 优秀', '2': '🟢 优秀' },
          { '0': '13B-14B', '1': '🟢 舒适', '2': '🟢 空间充裕' },
          { '0': '20B-30B', '1': '🟡 Q4 下约 20B；30B 放不下', '2': '🟢 Q4 下可运行，长上下文时偏紧' },
          { '0': '70B', '1': '🔴 不现实', '2': '🔴 非该配置的目标场景' },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能给 MacBook Air、MacBook Pro 或 iMac 加装 eGPU 来运行本地 LLM 吗？',
            a: '在 Apple Silicon 上，Ollama、LM Studio 和 MLX 都不能使用 eGPU：它们运行在芯片内置 GPU 上。苹果于 2026 年 4 月批准了 Tiny Corp 的 [TinyGPU 驱动](https://docs.tinygrad.org/tinygpu/)，让装在 Thunderbolt 或 USB4 扩展盒中的 AMD（RDNA3 及以上）和 NVIDIA（Ampere 及以上）显卡执行 AI 计算，但只能通过 tinygrad 框架，不能通过 Ollama。PromptQuorum 未测试该驱动。如果你的工作依赖 NVIDIA CUDA 和可升级的 GPU，Windows 或 Linux 电脑更实际。',
          },
          {
            q: '16GB 基础版 MacBook Air 够用于本地 LLM 吗？',
            a: '它能以 Q4 运行 7B 至 9B 级别模型，并非毫无用处。但内存购买后无法加装，如果你看重更大的本地模型，请在下单时至少选择 24GB。',
          },
          {
            q: 'MacBook Air 在长时间 LLM 推理时会降频吗？',
            a: '可能会。MacBook Air 没有风扇，批处理或智能体任务等长时间连续负载会随芯片发热而变慢。简短聊天通常不受影响。PromptQuorum 未测量降速幅度。',
          },
          {
            q: '我应该改买 MacBook Pro 用于本地 LLM 吗？',
            a: '只有在你需要主动散热来支持持续负载，或需要超过 32GB 的统一内存配置时才值得——MacBook Pro 系列最高可配备 M5 Pro 的 64GB 或 M5 Max 的 128GB，这是 MacBook Air 不提供的上限。',
          },
          {
            q: 'Ollama 还是 MLX 在 MacBook Air 上运行得更好？',
            a: '两者都运行在 Mac 的 GPU 上。MLX 是苹果自家的机器学习框架，Ollama 也为部分模型提供 MLX 版本（标签以 -mlx 或 -nvfp4 结尾），无需离开 Ollama 即可使用。入门时用 Ollama 或 LM Studio 都很简单。',
          },
          {
            q: 'MacBook Air 能运行本地 LLM 和 AI 智能体吗？',
            a: '能，适合中小型模型。安装 Ollama 或 LM Studio，选择内存装得下的模型，即可在自己的电脑上运行。聊天、摘要和简短编程任务很合适；长时间运行智能体会让无风扇机身持续受压。',
          },
          {
            q: 'M1 到 M4 的 MacBook Air 适合运行哪个本地 LLM？',
            a: '看统一内存，而不是芯片年份：8GB 约 4B（qwen3.5:4b），16GB 约 9B（qwen3.5:9b）。新芯片回答更快（M4 MacBook Air 内存带宽为 120GB/s，M5 为 153GB/s），但能装下什么取决于内存。',
          },
          {
            q: 'M5 MacBook Air 的屏幕尺寸或 GPU 核心数有影响吗？',
            a: '两种尺寸都采用 10 核 CPU 的 M5，带宽均为 153GB/s，因此屏幕大小不改变可运行的模型。部分 16GB 的 13 英寸配置是 8 核而非 10 核 GPU，处理长提示词可能更慢。',
          },
          {
            q: 'AirLLM 能让 MacBook Air 运行 70B 模型吗？',
            a: '[AirLLM](https://github.com/lyogavin/airllm) 是一个开源库，每次只把模型的一层放入内存，其余从磁盘读取。在 Apple Silicon 上它使用 MLX，支持 Llama 和 Mistral 架构。每生成一个新 token 都要从磁盘读取所有层，回复很慢：适合试一试大模型，不适合日常聊天。PromptQuorum 未在 MacBook Air 上测试。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[MacBook 能用 eGPU 运行本地 LLM 吗？](/zh/prompt-bites/best-egpu-ollama-macbook) — 为什么 Mac 上的 Ollama 无法使用 eGPU',
          '[Mac Mini M4 适合本地 LLM 吗？](/zh/prompt-bites/mac-mini-m4-local-llm) — 内存余量更大的桌面替代方案',
          '[32GB 统一内存 Mac 的最佳本地 LLM](/zh/prompt-bites/best-local-llm-32gb-unified-memory-mac) — 相同内存档位的桌面机型',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[MacBook Air 技术规格（苹果）](https://www.apple.com/macbook-air/specs/)',
          '[Apple Newsroom：搭载 M5 的 MacBook Air](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)',
          '[Ollama 模型库](https://ollama.com/library)',
          '[TinyGPU 文档（tinygrad）](https://docs.tinygrad.org/tinygpu/)',
          '[GitHub 上的 AirLLM](https://github.com/lyogavin/airllm)',
        ],
      },
    },
  },
}
