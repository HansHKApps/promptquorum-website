// Auto-generated from src/lib/local-llms/content.ts
// Slug: vram-calculator-local-llm
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Hardware & Performance',
      title: 'VRAM Calculator 2026: 7B/13B/70B LLM GPU Requirements (Q4, Q5, Q8)',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-en.webp',
      seoTitle: 'VRAM Calculator 2026: 7B/13B/70B LLM GPU Requirements (Q4, Q5, Q8)',
      intro: 'Interactive VRAM calculator for local LLMs. Enter model size, quantization, context length, and batch size to calculate exact GPU VRAM needs. Works for 1B–405B models at FP16, Q8, Q5, Q4 quantization. Updated August 2026 with RTX 5090, 5080, 4090 fit analysis and overhead calculations.',
      metaDescription: 'Interactive VRAM calculator: Calculate exact GPU requirements for 7B (4.3 GB Q4), 13B (8 GB Q4), 70B (43 GB Q4) LLM models. Check RTX 4090, 4080, 4070 Ti fit. Q4/Q5/Q8 quantization. Context, batch, and system overhead included.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      leadAnswerBlock: '**This guide explains how to calculate exact VRAM requirements for any model and hardware combination. The formula is simple: (Parameters in billions × Effective bits per weight) ÷ 8 = VRAM Needed.**',
      audience: 'Beginners running their first local LLM on consumer hardware',
      readTime: '10 min read',
      educationalLevel: 'Beginner to Intermediate',
      primaryTerm: 'VRAM calculator',
schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'VRAM Calculator for Local LLMs: Calculate Exact GPU Requirements',
        description: 'VRAM calculator for local LLMs 2026: use formula VRAM = (Model Billions × Effective bits) ÷ 8. RTX 4090, 4080, M5 Max examples with overhead, batching, and accuracy data.',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        datePublished: '2026-04-04',
        dateModified: '2026-12-13',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com'
        },
        proficiencyLevel: 'Beginner',
        audience: {
          '@type': 'Audience',
          audienceType: 'Developers, beginners running local LLMs'
        },
        about: [
          { '@type': 'Thing', name: 'VRAM' },
          { '@type': 'Thing', name: 'GPU memory' },
          { '@type': 'Thing', name: 'Llama models' },
          { '@type': 'Thing', name: 'Quantization' }
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'Does the formula work for all model types?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. The formula (Model Billions × Effective bits) ÷ 8 applies to all Transformer-based models (Llama, Qwen, Mistral, etc.). Non-Transformer architectures (RNNs, etc.) are rare and may require adjustment.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What quantization should I use?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'For most use cases: Q5 offers the best balance (95% quality, 64% size reduction). For consumer GPUs: Q4 is standard (90-95% quality, 69% reduction). For production: Q8 if VRAM allows (99% quality). Avoid Q3 and below unless you have no choice. The quality percentages are rough rules of thumb, not measurements.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How much system RAM do I need?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Minimum 16 GB for offloading. If using VRAM offloading (CPU spillover), system RAM becomes the fallback. For batch processing, add 8–16 GB system RAM beyond model offload requirements. For single-user chat, 16 GB is sufficient.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Does batch size affect VRAM calculation?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. The formula calculates single-request VRAM. Batch size adds additional VRAM linearly: each concurrent request adds ~500 MB–2 GB depending on context length. If running batch=4, add 2–8 GB to the calculated amount.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can I run a 70B model on a 12 GB GPU?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Only with extreme quantization (Q2, visible quality loss) and CPU offloading (very slow, 1–3 tokens/sec). Not practical. Better option: use a 13B model at Q4 (same VRAM, much faster and better quality).',
            },
          },
          {
            '@type': 'Question',
            'name': 'What if my actual VRAM usage is lower than calculated?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'The formula covers model weights only, so real usage is usually higher. Lower actual usage means more headroom for batch processing, longer contexts, or safety margin. Use nvidia-smi to measure real usage, then benchmark your model to confirm performance.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Should I buy a GPU exactly at the calculated VRAM size?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. Always buy 25% more VRAM than calculated. If you calculate 18 GB need, buy a 24 GB GPU. This safety margin accounts for context growth, batching, and system processes. Exact-fit purchases leave no headroom and cause out-of-memory errors.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What is the best GPU for 13B models in 2026?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'RTX 5070 Ti (16 GB) for single-user chat at Q4-Q5. RTX 4080 (16 GB, previous gen) if you want Q8 quality or batch processing and don\'t need the newest card. M5 Max (36 GB) if using Mac. All three comfortably run 13B-class models from the Qwen3 and Mistral families.',
            },
          },
        ]
      },
      softwareApplicationSchema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'VRAM Calculator for Local LLMs',
        description: 'Interactive VRAM calculator for local LLMs. Calculate exact GPU VRAM requirements for any combination of model size (1B–405B), quantization (FP16, Q8, Q5, Q4, Q3, Q2), context length (2K–128K tokens), and batch size (1–8). Includes real-time GPU compatibility checking for RTX 5070/5080/5090 and M5 Max.',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Web',
        url: 'https://www.promptquorum.com/local-llms/vram-calculator-local-llm',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        creator: {
          '@type': 'Person',
          name: 'Hans Kuepper'
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Calculate VRAM Requirements for Local LLMs',
        description: 'Calculate exact VRAM needed for any local LLM model using the formula: (Model Billions × Effective bits) ÷ 8. Includes context, batch, and system overhead.',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Identify your model size',
            text: 'Determine the parameter count in billions (e.g., 7B = 7 billion parameters, 13B = 13 billion). Common models: Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Choose quantization level',
            text: 'Select quantization bits: FP16 (100% quality, largest), Q8 (99%), Q5 (95%, recommended balance), Q4 (90-95%, consumer default), Q3 (80-85%, extreme compression), Q2 (70%, edge devices). The quality percentages are rough rules of thumb, not measurements.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Apply the formula',
            text: 'Calculate: VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8. Example: 13B model at Q4 = (13 × 4.9) ÷ 8 = 8 GB base model weight.'
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Account for overhead',
            text: 'Add overhead for context (1-3 GB for 4k tokens), batch processing (×batch size), and system (1-2 GB). Total = base + overhead.'
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Apply 25% safety margin',
            text: 'Multiply total by 1.25 to get recommended VRAM. Example: 10 GB calculated = buy 12-16 GB GPU. This accounts for runtime variation and headroom.'
          },
          {
            '@type': 'HowToStep',
            position: 6,
            name: 'Check GPU compatibility',
            text: 'Compare your recommended VRAM against available GPUs. RTX 5090 (32 GB), RTX 5080 (16 GB), RTX 5070 Ti (16 GB), RTX 5070 (12 GB), M5 Max (48 GB). Use the interactive calculator for real-time matching.'
          }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'VRAM Calculator for Local LLMs',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Calculate base VRAM', 'description': 'Use formula: (Parameters Billions × Effective bits) ÷ 8. Q4 ≈ 4.9 bits, Q8 ≈ 8.5 bits.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Add context and batch overhead', 'description': 'Context (4K tokens): +2-3 GB. Batch: +(batch-1) × 1-2 GB per request.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Apply 25% safety margin', 'description': 'Multiply total by 1.25. Example: 10 GB calculated → buy 12-16 GB GPU.' },
        ]
      },
      toc: [
        { label: 'Key Takeaways', anchor: '#key-takeaways' },
        { label: 'Quick Facts', anchor: '#quick-facts' },
        { label: 'In One Sentence', anchor: '#in-one-sentence' },
        { label: 'In Plain Terms', anchor: '#in-plain-terms' },
        { label: 'VRAM Formula', anchor: '#vram-formula' },
        { label: 'Interactive Calculator', anchor: '#interactive-calculator' },
        { label: 'Quantization Levels Explained', anchor: '#quantization-levels' },
        { label: 'Quick Reference Table', anchor: '#quick-reference' },
        { label: 'Real-World Examples', anchor: '#real-world-examples' },
        { label: 'Which GPU Fits Your Model?', anchor: '#hardware-fit' },
        { label: 'Hidden VRAM Overhead', anchor: '#hidden-overhead' },
        { label: 'Accuracy and Margins', anchor: '#accuracy' },
        { label: 'Common Mistakes', anchor: '#common-mistakes' },
        { label: 'Regional Deployment', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Related Reading', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: 'The slide deck below covers: VRAM formula (Model Billions × Effective bits) ÷ 8, quantization levels Q2–FP16 with quality trade-offs, quick reference table (3B–70B models), real-world GPU scenarios (RTX 5090, 4090, M5 Max), and regional compliance (EU GDPR, Japan APPI, China Data Security Law). Download the PDF as a VRAM calculator reference card.',
      sections: {
        tldr: {
          id: 'key-takeaways',

          isTldr: true,
          items: [
            'VRAM = (Model Size × Effective bits) ÷ 8',
            'FP16 = 16 bits, Q8 ≈ 8.5, Q5 ≈ 5.7, Q4 ≈ 4.9 bits',
            'Example: 13B model at Q4 = (13 × 4.9) ÷ 8 = 8 GB',
            'Always add 25% buffer for context, system overhead, and safe margin',
            'With the exact parameter count, the formula lands within about ±5% of the listed GGUF file sizes we compared it with (bartowski releases, 3B to 70B).',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'Quick Facts: VRAM Requirements by GPU',
          items: [
            '**RTX 5090 (32 GB):** a 7B model at Q4 (4.3 GB), a 13B model at Q5 (9.3 GB), a 70B model at Q4 (43 GB) only with offloading',
            '**RTX 4090 (24 GB):** a 7B model at Q4 (4.3 GB), a 13B model at Q5 (9.3 GB), a 70B model at Q4 with offloading',
            '**RTX 5070 Ti (16 GB):** a 7B model at Q4 (4.3 GB), a 13B model at Q5 (9.3 GB); a 32B model at Q4 (19.6 GB) needs offloading',
            '**M5 Max Mac (36 GB unified):** a 13B model at FP16 (26 GB), 70B not possible without extreme quantization',
            '**Rule of thumb:** Always budget 25–40% extra VRAM for context, batching, and system overhead beyond the formula result',
          ],
        },
        inOneSentence: {
          id: 'in-one-sentence',
          title: 'In One Sentence',
          content: 'VRAM required (GB) equals model parameters in billions multiplied by quantization bits (16 for FP16, 8.5 for Q8, 4.9 for Q4, etc.), divided by 8.',
        },
        inPlainTerms: {
          id: 'in-plain-terms',
          title: 'In Plain Terms',
          content: 'Think of VRAM like bookshelf space. Bigger books (models with more parameters like 70B) take more shelf space. Smaller books (Q4 quantization) take less space than larger ones (FP16). The formula tells you exactly how many "shelves" (GB) you need. Always leave extra empty shelves for conversations, multiple requests at once, and system software.',
        },
        formula: {
          id: 'vram-formula',
          title: 'What Is the VRAM Formula?',
          image: '/images/vram-calculator-local-llm-formula-en.svg',
          imageCaption: 'VRAM formula with 3 calculation examples: 7B model at Q4 = 4.3 GB, 13B at Q5 = 9.3 GB, 70B at Q8 = 74.4 GB. Always add 25–40% buffer for context, batching, and system overhead.',
          content: [
            'The formula for VRAM requirement is deceptively simple:',
            '💡 **Pro Tip:** This formula calculates model weights only. Real VRAM usage is 25–40% higher due to context, batching, and system overhead. Always add a safety margin.', 'The bits are effective bits per weight in GGUF files, not the number in the name: Q8 ≈ 8.5, Q6 ≈ 6.6, Q5 ≈ 5.7, Q4 ≈ 4.9, Q3 ≈ 3.9, Q2 ≈ 3.1, FP16 = 16.',
          ],
          codeBlock: 'VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8\n\nExample:\n- 7B model at Q4 quantization\n- (7 × 4.9) ÷ 8 = 4.3 GB\n\n- 13B model at Q5 quantization\n- (13 × 5.7) ÷ 8 = 9.26 GB\n\n- 70B model at Q8 quantization\n- (70 × 8.5) ÷ 8 = 74.4 GB',
          codeLanguage: 'bash',
        },
        calculator: {
          id: 'interactive-calculator',
          title: 'Interactive VRAM Calculator',
          content: 'Use this calculator to compute exact VRAM requirements for any combination of model, quantization, context, and batch size. Select your configuration and see which GPUs fit.',
          component: 'VramCalculator',
        },
        quantization: {
          id: 'quantization-levels',
          title: 'What Do Quantization Levels Mean?',
          image: '/images/vram-calculator-local-llm-quant-levels-en.svg',
          imageCaption: 'Quantization levels comparison: FP16 (100% quality), Q8 (99%), Q5 (95%, recommended), Q4 (90–95%), Q3 (80–85%), Q2 (70%). Q5 reduces a 7B model from 14 GB to 5 GB with only 5% quality loss. The quality percentages are rough rules of thumb, not measurements.',
          content: '🔍 **Key Insight:** Quantization trades file size for quality. Q5 is the sweet spot (95% quality, 64% smaller). Q4 is acceptable for most users. Q3 and below are only for edge devices or when VRAM is critically constrained. The quality percentages are rough rules of thumb, not measurements.',
          rows: [
            { 'Quantization': 'FP16 (16-bit)', 'Size Reduction': 'None (baseline)', 'Quality': '100% (perfect)', 'Speed': 'Baseline', 'Use Case': 'Research, fine-tuning' },
            { 'Quantization': 'Q8 (8-bit)', 'Size Reduction': '47%', 'Quality': '99% (imperceptible)', 'Speed': 'Baseline', 'Use Case': 'Production, local servers' },
            { 'Quantization': 'Q6 (6-bit)', 'Size Reduction': '59%', 'Quality': '99% (negligible)', 'Speed': 'Baseline', 'Use Case': 'Balanced use' },
            { 'Quantization': 'Q5 (5-bit)', 'Size Reduction': '64%', 'Quality': '95% (minor loss)', 'Speed': 'Baseline', 'Use Case': 'Good compression, consumer' },
            { 'Quantization': 'Q4 (4-bit)', 'Size Reduction': '69%', 'Quality': '90-95% (acceptable)', 'Speed': 'Baseline', 'Use Case': 'Maximum compression' },
            { 'Quantization': 'Q3 (3-bit)', 'Size Reduction': '76%', 'Quality': '80-85% (noticeable loss)', 'Speed': 'Faster', 'Use Case': 'Extreme compression, CPU' },
            { 'Quantization': 'Q2 (2-bit)', 'Size Reduction': '76%', 'Quality': '70% (visible loss)', 'Speed': 'Fastest', 'Use Case': 'Tiny models, edge devices' },
          ],
          columns: ['Quantization', 'Size Reduction', 'Quality', 'Speed', 'Use Case'],
        },
        quickRef: {
          id: 'quick-reference',
          title: 'Quick Reference Table: VRAM by Model and Quantization',
          image: '/images/vram-calculator-local-llm-quick-ref-en.svg',
          imageCaption: 'VRAM quick reference matrix: 3B to 70B models at FP16, Q8, Q5, and Q4 quantization. Green = fits in 12 GB GPU. Amber = needs 16–24 GB. Red = requires 40+ GB or multi-GPU.',
          rows: [
            { 'Model': '3B', 'FP16': '6 GB', 'Q8': '3.2 GB', 'Q5': '2.1 GB', 'Q4': '1.8 GB' },
            { 'Model': '7B', 'FP16': '14 GB', 'Q8': '7.4 GB', 'Q5': '5 GB', 'Q4': '4.3 GB' },
            { 'Model': '13B', 'FP16': '26 GB', 'Q8': '13.8 GB', 'Q5': '9.3 GB', 'Q4': '8 GB' },
            { 'Model': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22.8 GB', 'Q4': '19.6 GB' },
            { 'Model': '70B', 'FP16': '140 GB', 'Q8': '74.4 GB', 'Q5': '49.9 GB', 'Q4': '43 GB' },
          ],
          columns: ['Model', 'FP16', 'Q8', 'Q5', 'Q4'],
        },
        realWorld: {
          id: 'real-world-examples',
          title: 'Real-World Examples',
          image: '/images/vram-calculator-local-llm-gpu-scenarios-en.svg',
          imageCaption: 'Real-world GPU scenarios: RTX 5090 (32 GB), RTX 4090 (24 GB), RTX 5070 Ti (16 GB), M5 Max Mac (36 GB), and RTX 5070 (12 GB) — what different model sizes each can run at various quantization levels.',
          content: [
            'Practical VRAM calculations for common scenarios:',
            '⚠️ **Warning:** These calculations are for model weights only. Add 25–40% for context, batch processing, and system overhead. Example: 13B Q5 = 9.3 GB model + 2–3 GB overhead = 11–12 GB actual.',
          ],
          items: [
            '**RTX 5070 Ti (16 GB)**: a 7B model at Q4 = 4.3 GB ✓ (plenty of room). A 13B model at Q5 = 9.3 GB ✓ (comfortable, room for context/batching).',
            '**RTX 5090 (32 GB)**: a 70B model at Q4 = 43 GB ✗ (needs offloading; even Q3 at about 34 GB does not fit). A 32B model at Q5 = 22.8 GB ✓ (comfortable). RTX 4090 (24 GB, previous gen) needs offloading for 70B at Q4 (slow, 3-5 tok/sec).',
            '**M5 Max Mac (36 GB)**: a 13B model at FP16 = 26 GB ✓ (works). A 70B model is not practical: even the Q2_K GGUF file is about 26.4 GB before context, with visible quality loss.',
          ],
        },
        overhead: {
          id: 'hidden-overhead',
          title: 'What Hidden VRAM Overhead Should You Account For?',
          image: '/images/vram-calculator-local-llm-overhead-en.svg',
          imageCaption: 'Hidden VRAM overhead breakdown: context window (2–3 GB for 4k tokens), batch processing (×4 for batch=4), system overhead (500 MB–1 GB), and 25–40% safety margin total.',
          content: [
            '**The formula calculates model weights only.** Your actual VRAM usage will be higher due to several factors. Budget an additional 25–40% beyond the calculated amount.',
            'Context window (key-value cache) stores conversation history during inference. A 4k-token context uses approximately 2–3 GB for a 7B model.',
            '📌 **Key Point:** Batch processing increases VRAM usage linearly. Each additional concurrent prompt (when processing multiple requests simultaneously) uses 500 MB–2 GB of extra memory. If you run batch=4, multiply the single-request VRAM by 4 and add overhead.',
            'System overhead from the operating system and inference engine framework (Ollama, vLLM, llama.cpp) reserves 500 MB–1 GB. Always maintain a safety margin when choosing a GPU.',
          ],
        },
        hardwareGuide: {
          id: 'hardware-fit',
          title: 'Which Local LLM Fits Your GPU? 2026 Guide',
          content: [
            'Use the interactive calculator above to find your exact fit. Below are common GPU scenarios and recommended models.',
          ],
          items: [
            '**RTX 5070 (12 GB):** Best model: Qwen3 8B Q5 (5.7 GB) ✓. Alternative: a 7B model Q4 (4.3 GB) ✓. Not possible: 32B+ models.',
            '**RTX 4070 (12 GB, previous gen):** Best model: Qwen3 14B Q4 (8.6 GB) ✓. With headroom: a 8B model Q5 (5.7 GB) ✓. Not possible: 32B models.',
            '**RTX 5070 Ti (16 GB):** Best model: Qwen3 14B Q5 (10 GB) ✓ comfortable. Tight fit: a 13B model Q4 (8 GB) ✓. Good for: light batch processing.',
            '**RTX 4080 (16 GB, previous gen):** Best model: Qwen3 14B Q5 (10 GB) ✓ comfortable. Tight: Qwen3 14B Q8 (14.9 GB). 32B models at Q4 (19.6 GB) need offloading.',
            '**RTX 4090 (24 GB):** Best model: Qwen3 32B Q4 (19.6 GB) ✓. Tight: 32B at Q5 (22.8 GB). With offload: a 70B model Q4 (43 GB).',
            '**RTX 5090 (32 GB):** Best model: a 32B model at Q6 (26.4 GB) ✓. A 70B model at Q4 (43 GB) or Q3 (34 GB) needs offloading.',
            '**Calculator result above your card?** You can [rent a GPU when your VRAM falls short](/power-local-llm/best-cloud-gpu-providers) instead of buying a larger card right away.',
          ],
        },
        accuracy: {
          id: 'accuracy',
          title: 'How Accurate Is the Formula?',
          image: '/images/vram-calculator-local-llm-accuracy-en.svg',
          imageCaption: 'VRAM formula accuracy ±5%: variation caused by quantization format (GGUF vs GPTQ vs AWQ), model architecture (Transformer vs MoE), and inference engine (vLLM vs llama.cpp vs Ollama).',
          content: [
            'With the exact parameter count, the formula lands within about ±5% of the listed GGUF file sizes we compared it with (bartowski releases, 3B to 70B).',
            'Sources of variation include: different quantization formats (GGUF vs. safetensors vs. AWQ), model architecture (Transformer vs. non-Transformer), and inference engine-specific optimizations (vLLM, llama.cpp, Ollama).',
            'Treat the formula as an estimate. Always add a 25% safety margin when purchasing GPUs to account for context overhead, batching, and system processes.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Common Mistakes in VRAM Calculation',
          image: '/images/vram-calculator-local-llm-mistakes-en.svg',
          imageCaption: '4 common VRAM mistakes: forgetting context overhead (adds 1.5–3 GB), confusing 70B parameters with 70 GB VRAM, ignoring 1–2 GB system overhead, and buying a GPU exactly at the calculated size without 25% margin.',
          items: [
            '**Forgetting the context overhead.** A 7B model at Q4 is 4.3 GB, but with 4k context, it needs 6–7 GB total.',
            '**Using model size from HuggingFace without considering quantization.** 70B means 70 billion parameters, not 70 GB VRAM.',
            '**Not accounting for system overhead.** Models never get the full GPU VRAM. Reserve 1-2 GB for the OS and inference engine.',
            '**Buying GPU exactly at calculated size.** Always buy 25% more. A calculated 18 GB need means get a 24 GB GPU.',
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Regional Deployment Considerations',
          content: [
            '**European Union (GDPR):** Local inference on your own hardware keeps prompts and outputs on your systems, which avoids a third-country transfer for that step. It does not by itself make your processing GDPR compliant.',
            '**Japan (APPI):** The Act on Protection of Personal Information (APPI) requires careful data handling. On-device LLM inference reduces data transfer and processing outside Japan. Use this calculator to size systems for Japanese enterprise deployments.',
            '**China (Data Security Law):** China regulates data security and cross-border data transfers, including through the 2021 Data Security Law. Local inference on domestic servers avoids sending data abroad for that step, but other obligations still apply. This formula also applies to sizing deployments with models like Qwen3.',
            'In all regions, local inference reduces how much data you send to third parties compared with cloud APIs. It does not replace a compliance assessment, and this is not legal advice.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'FAQ: VRAM and GPU Requirements',
          faqs: [
            { q: 'Does the formula work for all model types?', a: 'Yes. The formula (Model Billions × Effective bits) ÷ 8 applies to all Transformer-based models (Llama, Qwen, Mistral, etc.). Non-Transformer architectures (RNNs, etc.) are rare and may require adjustment.' },
            { q: 'What quantization should I use?', a: 'For most use cases: Q5 offers the best balance (95% quality, 64% size reduction). For consumer GPUs: Q4 is standard (90-95% quality, 69% reduction). For production: Q8 if VRAM allows (99% quality). Avoid Q3 and below unless you have no choice. The quality percentages are rough rules of thumb, not measurements.' },
            { q: 'How much system RAM do I need?', a: 'Minimum 16 GB for offloading. If using VRAM offloading (CPU spillover), system RAM becomes the fallback. For batch processing, add 8–16 GB system RAM beyond model offload requirements. For single-user chat, 16 GB is sufficient.' },
            { q: 'Does batch size affect VRAM calculation?', a: 'Yes. The formula calculates single-request VRAM. Batch size adds additional VRAM linearly: each concurrent request adds ~500 MB–2 GB depending on context length. If running batch=4, add 2–8 GB to the calculated amount.' },
            { q: 'Can I run a 70B model on a 12 GB GPU?', a: 'Only with extreme quantization (Q2, visible quality loss) and CPU offloading (very slow, 1–3 tokens/sec). Not practical. Better option: use a 13B model at Q4 (same VRAM, much faster and better quality).' },
            { q: 'What if my actual VRAM usage is lower than calculated?', a: 'The formula covers model weights only, so real usage is usually higher. Lower actual usage means more headroom for batch processing, longer contexts, or safety margin. Use nvidia-smi to measure real usage, then benchmark your model to confirm performance.' },
            { q: 'Should I buy a GPU exactly at the calculated VRAM size?', a: 'No. Always buy 25% more VRAM than calculated. If you calculate 18 GB need, buy a 24 GB GPU. This safety margin accounts for context growth, batching, and system processes. Exact-fit purchases leave no headroom and cause out-of-memory errors.' },
            { q: 'What is the best GPU for 13B models in 2026?', a: 'RTX 5070 Ti (16 GB) for single-user chat at Q4-Q5. RTX 4080 (16 GB, previous gen) if you want Q8 quality or batch processing and don\'t need the newest card. M5 Max (36 GB) if using Mac. All three comfortably run 13B-class models from the Qwen3 and Mistral families.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) -- Complete GPU and CPU recommendations for your budget.',
            '[Best GPUs for Local LLMs](/local-llms/best-gpus-for-local-llms) -- RTX 4090, 4080, 4070 Ti benchmarks and cost analysis.',
            '[Run 70B Models on 24GB VRAM](/local-llms/run-70b-models-24gb-vram) -- Quantization and offloading techniques for large models.',
            '[LLM Quantization Explained](/local-llms/llm-quantization-explained) -- Deep dive into Q4, Q5, Q8 formats and quality trade-offs.',
            '[Local LLM Power Consumption](/local-llms/local-llm-power-consumption) -- PSU, cooling, and electricity cost analysis.',
            '[Multi-GPU Local LLMs](/local-llms/multi-gpu-local-llms) -- Layer splitting and distributed inference for 70B+ models.',
            '[Rent a GPU when your VRAM falls short](/power-local-llm/best-cloud-gpu-providers) -- Rental options when your card does not have enough VRAM.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[GGUF Specification](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- ggerganov/ggml documentation on quantized file format.',
            '[Transformers Quantization Docs](https://huggingface.co/docs/transformers/quantization) -- Hugging Face official guide to quantization methods.',
            '[Ollama Documentation](https://ollama.ai) -- Official Ollama guides for model management.',
            '[vLLM Performance Guide](https://docs.vllm.ai) -- vLLM framework optimization documentation.',
            'Your VRAM limits model size, but model size isn\'t the only limit on output quality. Larger context windows enable better responses: [context windows explained](https://www.promptquorum.com/prompt-engineering/context-windows-explained-why-ai-forgets) covers how to work within constraints.',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Hardware & Performance',
      title: 'Calculadora de VRAM 2026: Requisitos de GPU para LLMs 7B/13B/70B (Q4, Q5, Q8)',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-es.webp',
      seoTitle: 'Calculadora de VRAM 2026: GPU para LLMs 7B, 13B y 70B',
      intro: 'Calculadora interactiva de VRAM para LLMs locales. Introduce el tamaño del modelo, la cuantización, la longitud del contexto y el tamaño del lote para calcular exactamente cuánta VRAM GPU necesitas. Compatible con modelos de 1B a 405B en FP16, Q8, Q5 y Q4. Actualizado en abril de 2026 con análisis de compatibilidad para RTX 4090, 4080, 3060 y cálculos de sobrecarga.',
      metaDescription: 'Calcula los requisitos exactos de GPU para LLMs de 7B (4,3 GB en Q4), 13B (8 GB en Q4) y 70B (43 GB en Q4). Compatibilidad con RTX 4090, 4080 y 4070 Ti.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      next_refresh_due: '2026-10-04',
      leadAnswerBlock: '**Esta guía explica cómo calcular los requisitos exactos de VRAM para cualquier combinación de modelo y hardware. La fórmula es sencilla: (Parámetros en miles de millones × Bits efectivos por peso) ÷ 8 = VRAM necesaria.**',
      audience: 'Principiantes que ejecutan su primer LLM local en hardware de consumo',
      readTime: '10 min de lectura',
      educationalLevel: 'Beginner to Intermediate',
      primaryTerm: 'calculadora de VRAM',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Calculadora de VRAM para LLMs locales: Calcula los requisitos exactos de GPU',
        description: 'Calculadora de VRAM para LLMs locales 2026: usa la fórmula VRAM = (Miles de millones del modelo × Bits efectivos) ÷ 8. Ejemplos con RTX 4090, 4080, M5 Max con datos de sobrecarga, procesamiento por lotes y precisión.',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        datePublished: '2026-04-04',
        dateModified: '2026-12-13',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com'
        },
        proficiencyLevel: 'Principiante',
        audience: {
          '@type': 'Audience',
          audienceType: 'Desarrolladores y principiantes que ejecutan LLMs locales'
        },
        about: [
          { '@type': 'Thing', name: 'VRAM' },
          { '@type': 'Thing', name: 'Memoria GPU' },
          { '@type': 'Thing', name: 'Modelos Llama' },
          { '@type': 'Thing', name: 'Cuantización' }
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        },
        url: 'https://www.promptquorum.com/es/local-llms/vram-calculator-local-llm',
        inLanguage: 'es'
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'es',
        mainEntity: [
          {
            '@type': 'Question',
            'name': '¿La fórmula funciona para todos los tipos de modelos?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. La fórmula (Miles de millones del modelo × Bits efectivos) ÷ 8 se aplica a todos los modelos basados en Transformer (Llama, Qwen, Mistral, etc.). Las arquitecturas no Transformer (RNN, etc.) son poco frecuentes y pueden requerir ajustes.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Qué cuantización debo usar?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para la mayoría de los casos: Q5 ofrece el mejor equilibrio (95 % de calidad, 64 % de reducción de tamaño). Para GPU de consumo: Q4 es el estándar (90–95 % de calidad, 69 % de reducción). Para producción: Q8 si la VRAM lo permite (99 % de calidad). Evita Q3 y niveles inferiores salvo que no tengas otra opción. Los porcentajes de calidad son reglas orientativas aproximadas, no mediciones.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuánta RAM del sistema necesito?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Mínimo 16 GB para la descarga (offloading). Si usas descarga de VRAM (desbordamiento a CPU), la RAM del sistema actúa como respaldo. Para procesamiento por lotes, añade 8–16 GB de RAM del sistema más allá de los requisitos de descarga del modelo. Para chat de un solo usuario, 16 GB son suficientes.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿El tamaño del lote afecta al cálculo de VRAM?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. La fórmula calcula la VRAM para una sola solicitud. El tamaño del lote añade VRAM de forma lineal: cada solicitud simultánea agrega entre 500 MB y 2 GB según la longitud del contexto. Con batch=4, añade entre 2 y 8 GB a la cantidad calculada.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo ejecutar un modelo de 70B en una GPU de 12 GB?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Solo con cuantización extrema (Q2, pérdida de calidad visible) y descarga a CPU (muy lento, 1–3 tokens/s). No es práctico. Mejor opción: usa un modelo de 13B en Q4 (misma VRAM, mucho más rápido y mejor calidad).',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Qué pasa si el uso real de VRAM es menor que el calculado?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'La fórmula solo cubre los pesos del modelo, así que el uso real suele ser mayor. Un uso real menor significa más margen para procesamiento por lotes, contextos más largos o margen de seguridad. Usa nvidia-smi para medir el uso real y luego benchmarkea tu modelo para confirmar el rendimiento.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Debo comprar una GPU exactamente al tamaño de VRAM calculado?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. Compra siempre un 25 % más de VRAM del calculado. Si calculas 18 GB, compra una GPU de 24 GB. Este margen de seguridad contempla el crecimiento del contexto, el procesamiento por lotes y los procesos del sistema. Las compras ajustadas al límite no dejan margen y causan errores de memoria insuficiente.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuál es la mejor GPU para modelos de 13B en 2026?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'RTX 4070 Ti (12 GB) para chat de un solo usuario en Q4–Q5. RTX 4080 (16 GB) si quieres calidad Q8 o procesamiento por lotes. M5 Max (36 GB) si usas Mac. Las tres ejecutan cómodamente modelos Qwen3 14B.',
            },
          },
        ]
      },
      softwareApplicationSchema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Calculadora de VRAM para LLMs locales',
        description: 'Calculadora interactiva de VRAM para LLMs locales. Calcula los requisitos exactos de GPU para cualquier combinación de tamaño de modelo (1B–405B), cuantización (FP16, Q8, Q5, Q4, Q3, Q2), longitud de contexto (2K–128K tokens) y tamaño de lote (1–8). Incluye verificación de compatibilidad GPU en tiempo real para RTX 5070/5080/5090 y M5 Max.',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Web',
        url: 'https://www.promptquorum.com/es/local-llms/vram-calculator-local-llm',
        inLanguage: 'es',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        creator: {
          '@type': 'Person',
          name: 'Hans Kuepper'
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Cómo calcular los requisitos de VRAM para LLMs locales',
        description: 'Calcula exactamente la VRAM necesaria para cualquier modelo LLM local usando la fórmula: (Miles de millones del modelo × Bits efectivos) ÷ 8. Incluye contexto, lote y sobrecarga del sistema.',
        inLanguage: 'es',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Identifica el tamaño de tu modelo',
            text: 'Determina el número de parámetros en miles de millones (p. ej., 7B = 7000 millones de parámetros, 13B = 13 000 millones). Modelos comunes: Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Elige el nivel de cuantización',
            text: 'Selecciona los bits de cuantización: FP16 (100 % de calidad, más grande), Q8 (99 %), Q5 (95 %, equilibrio recomendado), Q4 (90–95 %, predeterminado para consumo), Q3 (80–85 %, compresión extrema), Q2 (70 %, dispositivos edge). Los porcentajes de calidad son reglas orientativas aproximadas, no mediciones.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Aplica la fórmula',
            text: 'Calcula: VRAM (GB) = (Tamaño del modelo en miles de millones × Bits efectivos) ÷ 8. Ejemplo: modelo de 13B en Q4 = (13 × 4,9) ÷ 8 = 8 GB de peso base del modelo.'
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Cuenta la sobrecarga',
            text: 'Añade sobrecarga por contexto (1–3 GB para 4k tokens), procesamiento por lotes (×tamaño del lote) y sistema (1–2 GB). Total = base + sobrecarga.'
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'Aplica un margen de seguridad del 25 %',
            text: 'Multiplica el total por 1,25 para obtener la VRAM recomendada. Ejemplo: 10 GB calculados = compra una GPU de 12–16 GB. Esto contempla la variación en tiempo de ejecución y el margen de seguridad.'
          },
          {
            '@type': 'HowToStep',
            position: 6,
            name: 'Verifica la compatibilidad con GPU',
            text: 'Compara tu VRAM recomendada con las GPU disponibles. RTX 5090 (32 GB), RTX 5080 (16 GB), RTX 5070 Ti (16 GB), RTX 5070 (12 GB), M5 Max (48 GB). Usa la calculadora interactiva para obtener coincidencias en tiempo real.'
          }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Calculadora de VRAM para LLMs locales',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Calcula la VRAM base', 'description': 'Usa la fórmula: (Miles de millones de parámetros × Bits efectivos) ÷ 8. Q4 ≈ 4,9 bits, Q8 ≈ 8,5 bits.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Añade sobrecarga de contexto y lote', 'description': 'Contexto (4K tokens): +2–3 GB. Lote: +(lote-1) × 1–2 GB por solicitud.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Aplica un margen de seguridad del 25 %', 'description': 'Multiplica el total por 1,25. Ejemplo: 10 GB calculados → compra GPU de 12–16 GB.' },
        ]
      },
      toc: [
        { label: 'Puntos clave', anchor: '#key-takeaways' },
        { label: 'Datos rápidos', anchor: '#quick-facts' },
        { label: 'En una frase', anchor: '#in-one-sentence' },
        { label: 'En términos simples', anchor: '#in-plain-terms' },
        { label: 'Fórmula VRAM', anchor: '#vram-formula' },
        { label: 'Calculadora interactiva', anchor: '#interactive-calculator' },
        { label: 'Niveles de cuantización', anchor: '#quantization-levels' },
        { label: 'Tabla de referencia rápida', anchor: '#quick-reference' },
        { label: 'Ejemplos del mundo real', anchor: '#real-world-examples' },
        { label: '¿Qué GPU encaja con tu modelo?', anchor: '#hardware-fit' },
        { label: 'Sobrecarga oculta de VRAM', anchor: '#hidden-overhead' },
        { label: 'Precisión y márgenes', anchor: '#accuracy' },
        { label: 'Errores comunes', anchor: '#common-mistakes' },
        { label: 'Implementación regional', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Lecturas relacionadas', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: 'La presentación a continuación cubre: fórmula VRAM (Miles de millones del modelo × Bits efectivos) ÷ 8, niveles de cuantización Q2–FP16 con compromisos de calidad, tabla de referencia rápida (modelos 3B–70B), escenarios GPU del mundo real (RTX 4090, 4080, M5 Max) y cumplimiento regional (GDPR de la UE, APPI de Japón, Ley de Seguridad de Datos de China). Descarga el PDF como tarjeta de referencia de la calculadora de VRAM.',
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          items: [
            'VRAM = (Tamaño del modelo × Bits efectivos) ÷ 8',
            'FP16 = 16 bits, Q8 ≈ 8,5, Q5 ≈ 5,7, Q4 ≈ 4,9 bits',
            'Ejemplo: modelo de 13B en Q4 = (13 × 4,9) ÷ 8 = 8 GB',
            'Añade siempre un 25 % de margen para contexto, sobrecarga del sistema y seguridad',
            'Con el número exacto de parámetros, la fórmula queda a un ±5 % aproximado de los tamaños de archivo GGUF comparados (versiones de bartowski, de 3B a 70B).',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'Datos rápidos: requisitos de VRAM por GPU',
          items: [
            '**RTX 4090 (24 GB):** un modelo de 7B en Q4 (4,3 GB), 13B en Q5 (9,3 GB), 70B en Q4 con descarga',
            '**RTX 4080 (16 GB):** un modelo de 7B en Q4 (4,3 GB), 13B en Q5 (9,3 GB); 32B en Q4 (19,6 GB) necesita descarga',
            '**RTX 4070 Ti (12 GB):** un modelo de 7B en Q4 (4,3 GB), 13B en Q5 (9,3 GB con margen ajustado)',
            '**M5 Max Mac (36 GB unificados):** un modelo de 13B en FP16 (26 GB), 70B no es posible sin cuantización extrema',
            '**Regla general:** Siempre presupuesta un 25–40 % adicional de VRAM para contexto, procesamiento por lotes y sobrecarga del sistema más allá del resultado de la fórmula',
          ],
        },
        inOneSentence: {
          id: 'in-one-sentence',
          title: 'En una frase',
          content: 'La VRAM necesaria (GB) es igual a los parámetros del modelo en miles de millones multiplicados por los bits de cuantización (16 para FP16, 8,5 para Q8, 4,9 para Q4, etc.), divididos entre 8.',
        },
        inPlainTerms: {
          id: 'in-plain-terms',
          title: 'En términos simples',
          content: 'Imagina la VRAM como el espacio de una estantería. Los libros más grandes (modelos con más parámetros como 70B) necesitan más espacio. Los libros más pequeños (cuantización Q4) ocupan menos espacio que los grandes (FP16). La fórmula te indica exactamente cuántas "estanterías" (GB) necesitas. Deja siempre espacio extra vacío para conversaciones, múltiples solicitudes simultáneas y el software del sistema.',
        },
        formula: {
          id: 'vram-formula',
          title: '¿Cuál es la fórmula de VRAM?',
          image: '/images/vram-calculator-local-llm-formula-es.svg',
          imageCaption: 'Fórmula VRAM con 3 ejemplos de cálculo: modelo de 7B en Q4 = 4,3 GB, 13B en Q5 = 9,3 GB, 70B en Q8 = 74,4 GB. Añade siempre un 25–40 % de margen para contexto, procesamiento por lotes y sobrecarga del sistema.',
          content: [
            'La fórmula para el requisito de VRAM es engañosamente sencilla:',
            '💡 **Consejo profesional:** Esta fórmula calcula solo los pesos del modelo. El uso real de VRAM es entre un 25 y un 40 % mayor debido al contexto, el procesamiento por lotes y la sobrecarga del sistema. Añade siempre un margen de seguridad.', 'Son los bits efectivos por peso en los archivos GGUF, no la cifra del nombre: Q8 ≈ 8,5, Q6 ≈ 6,6, Q5 ≈ 5,7, Q4 ≈ 4,9, Q3 ≈ 3,9, Q2 ≈ 3,1, FP16 = 16.',
          ],
          codeBlock: 'VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8\n\nExample:\n- 7B model at Q4 quantization\n- (7 × 4,9) ÷ 8 = 4,3 GB\n\n- 13B model at Q5 quantization\n- (13 × 5,7) ÷ 8 = 9,26 GB\n\n- 70B model at Q8 quantization\n- (70 × 8,5) ÷ 8 = 74,4 GB',
          codeLanguage: 'bash',
        },
        calculator: {
          id: 'interactive-calculator',
          title: 'Calculadora interactiva de VRAM',
          content: 'Usa esta calculadora para calcular los requisitos exactos de VRAM para cualquier combinación de modelo, cuantización, contexto y tamaño de lote. Selecciona tu configuración y comprueba qué GPU son compatibles.',
          component: 'VramCalculator',
        },
        quantization: {
          id: 'quantization-levels',
          title: '¿Qué significan los niveles de cuantización?',
          image: '/images/vram-calculator-local-llm-quant-levels-es.svg',
          imageCaption: 'Comparación de niveles de cuantización: FP16 (100 % de calidad), Q8 (99 %), Q5 (95 %, recomendado), Q4 (90–95 %), Q3 (80–85 %), Q2 (70 %). Q5 reduce un modelo de 7B de 14 GB a 5 GB con solo un 5 % de pérdida de calidad. Los porcentajes de calidad son reglas orientativas aproximadas, no mediciones.',
          content: '🔍 **Idea clave:** La cuantización intercambia tamaño de archivo por calidad. Q5 es el punto óptimo (95 % de calidad, 64 % más pequeño). Q4 es aceptable para la mayoría de los usuarios. Q3 y niveles inferiores son solo para dispositivos edge o cuando la VRAM es críticamente limitada. Los porcentajes de calidad son reglas orientativas aproximadas, no mediciones.',
          rows: [
            { 'Cuantización': 'FP16 (16 bits)', 'Reducción de tamaño': 'Ninguna (base)', 'Calidad': '100 % (perfecta)', 'Velocidad': 'Base', 'Caso de uso': 'Investigación, fine-tuning' },
            { 'Cuantización': 'Q8 (8 bits)', 'Reducción de tamaño': '47 %', 'Calidad': '99 % (imperceptible)', 'Velocidad': 'Base', 'Caso de uso': 'Producción, servidores locales' },
            { 'Cuantización': 'Q6 (6 bits)', 'Reducción de tamaño': '59 %', 'Calidad': '99 % (negligible)', 'Velocidad': 'Base', 'Caso de uso': 'Uso equilibrado' },
            { 'Cuantización': 'Q5 (5 bits)', 'Reducción de tamaño': '64 %', 'Calidad': '95 % (pérdida menor)', 'Velocidad': 'Base', 'Caso de uso': 'Buena compresión, consumo' },
            { 'Cuantización': 'Q4 (4 bits)', 'Reducción de tamaño': '69 %', 'Calidad': '90–95 % (aceptable)', 'Velocidad': 'Base', 'Caso de uso': 'Compresión máxima' },
            { 'Cuantización': 'Q3 (3 bits)', 'Reducción de tamaño': '76 %', 'Calidad': '80–85 % (pérdida notable)', 'Velocidad': 'Más rápido', 'Caso de uso': 'Compresión extrema, CPU' },
            { 'Cuantización': 'Q2 (2 bits)', 'Reducción de tamaño': '76 %', 'Calidad': '70 % (pérdida visible)', 'Velocidad': 'El más rápido', 'Caso de uso': 'Modelos pequeños, dispositivos edge' },
          ],
          columns: ['Cuantización', 'Reducción de tamaño', 'Calidad', 'Velocidad', 'Caso de uso'],
        },
        quickRef: {
          id: 'quick-reference',
          title: 'Tabla de referencia rápida: VRAM por modelo y cuantización',
          image: '/images/vram-calculator-local-llm-quick-ref-es.svg',
          imageCaption: 'Matriz de referencia rápida de VRAM: modelos de 3B a 70B en FP16, Q8, Q5 y Q4. Verde = cabe en GPU de 12 GB. Ámbar = requiere 16–24 GB. Rojo = requiere 40+ GB o múltiples GPU.',
          rows: [
            { 'Modelo': '3B', 'FP16': '6 GB', 'Q8': '3,2 GB', 'Q5': '2,1 GB', 'Q4': '1,8 GB' },
            { 'Modelo': '7B', 'FP16': '14 GB', 'Q8': '7,4 GB', 'Q5': '5 GB', 'Q4': '4,3 GB' },
            { 'Modelo': '13B', 'FP16': '26 GB', 'Q8': '13,8 GB', 'Q5': '9,3 GB', 'Q4': '8 GB' },
            { 'Modelo': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22,8 GB', 'Q4': '19,6 GB' },
            { 'Modelo': '70B', 'FP16': '140 GB', 'Q8': '74,4 GB', 'Q5': '49,9 GB', 'Q4': '43 GB' },
          ],
          columns: ['Modelo', 'FP16', 'Q8', 'Q5', 'Q4'],
        },
        realWorld: {
          id: 'real-world-examples',
          title: 'Ejemplos del mundo real',
          image: '/images/vram-calculator-local-llm-gpu-scenarios-es.svg',
          imageCaption: 'Escenarios GPU del mundo real: RTX 4090 (24 GB), RTX 4080 (16 GB), RTX 4070 Ti (12 GB), M5 Max Mac (36 GB) y RTX 3060 (12 GB): qué modelos Llama 3.3 puede ejecutar cada uno a varios niveles de cuantización.',
          content: [
            'Cálculos prácticos de VRAM para escenarios habituales:',
            '⚠️ **Advertencia:** Estos cálculos son solo para los pesos del modelo. Añade un 25–40 % para contexto, procesamiento por lotes y sobrecarga del sistema. Ejemplo: 13B Q5 = 9,3 GB de modelo + 2–3 GB de sobrecarga = 11–12 GB reales.',
          ],
          items: [
            '**RTX 4070 Ti (12 GB)**: un modelo de 7B en Q4 = 4,3 GB ✓ (mucho margen). un modelo de 13B en Q5 = 9,3 GB ✓ (ajustado, pero funciona sin contexto ni procesamiento por lotes).',
            '**RTX 4090 (24 GB)**: Llama 3.3 70B en Q5 = 49,9 GB ✗ (demasiado grande). Llama 3.3 70B en Q4 = 43 GB ✗ (aún demasiado grande). Llama 3.3 70B en Q4 con descarga = funciona (lento, 3–5 tok/s).',
            '**M5 Max Mac (36 GB)**: un modelo de 13B en FP16 = 26 GB ✓ (funciona). Un modelo 70B no es práctico: solo el archivo GGUF Q2_K ocupa unos 26,4 GB sin contar el contexto, con una pérdida de calidad visible.',
          ],
        },
        overhead: {
          id: 'hidden-overhead',
          title: '¿Qué sobrecarga oculta de VRAM debes contemplar?',
          image: '/images/vram-calculator-local-llm-overhead-es.svg',
          imageCaption: 'Desglose de la sobrecarga oculta de VRAM: ventana de contexto (2–3 GB para 4k tokens), procesamiento por lotes (×4 para batch=4), sobrecarga del sistema (500 MB–1 GB) y margen de seguridad total del 25–40 %.',
          content: [
            '**La fórmula calcula solo los pesos del modelo.** El uso real de VRAM será mayor por varios factores. Presupuesta un 25–40 % adicional sobre la cantidad calculada.',
            'La ventana de contexto (caché clave-valor) almacena el historial de conversación durante la inferencia. Un contexto de 4k tokens usa aproximadamente 2–3 GB para un modelo de 7B.',
            '📌 **Punto clave:** El procesamiento por lotes aumenta el uso de VRAM de forma lineal. Cada solicitud simultánea adicional (al procesar varias solicitudes a la vez) consume entre 500 MB y 2 GB de memoria extra. Con batch=4, multiplica la VRAM de solicitud única por 4 y añade la sobrecarga.',
            'La sobrecarga del sistema operativo y del framework de inferencia (Ollama, vLLM, llama.cpp) reserva entre 500 MB y 1 GB. Mantén siempre un margen de seguridad al elegir una GPU.',
          ],
        },
        hardwareGuide: {
          id: 'hardware-fit',
          title: '¿Qué LLM local encaja con tu GPU? Guía 2026',
          content: [
            'Usa la calculadora interactiva de arriba para encontrar tu ajuste exacto. A continuación se muestran escenarios habituales de GPU y modelos recomendados.',
          ],
          items: [
            '**RTX 3060 (12 GB):** Mejor modelo: Qwen3 8B Q5 (5,7 GB) ✓. Alternativa: un modelo de 8B Q4 (4,9 GB) ✓. No posible: modelos de 32B+.',
            '**RTX 4070 (12 GB):** Mejor modelo: Qwen3 14B Q4 (8,6 GB) ✓. Con margen: un modelo de 8B Q5 (5,7 GB) ✓. No posible: modelos de 32B.',
            '**RTX 4070 Ti (12 GB):** Mejor modelo: Qwen3 14B Q5 (10 GB) ✓. Ajustado: un modelo de 13B Q4 (8 GB) ✓. No ideal: procesamiento por lotes.',
            '**RTX 4080 (16 GB):** Mejor modelo: Qwen3 14B Q5 (10 GB) ✓ cómodo. Ajustado: Qwen3 14B Q8 (14,9 GB). Los modelos 32B en Q4 (19,6 GB) necesitan descarga.',
            '**RTX 4090 (24 GB):** Mejor modelo: Qwen3 32B Q4 (19,6 GB) ✓. Ajustado: 32B en Q5 (22,8 GB). Con descarga: Llama 3.3 70B Q4 (43 GB).',
            '**RTX 5090 (32 GB):** Mejor modelo: un 32B en Q6 (26,4 GB) ✓. Llama 3.3 70B en Q4 (43 GB) o Q3 (34 GB) necesita descarga.',
            '**¿El resultado supera tu tarjeta?** Puedes [alquilar una GPU cuando tu VRAM se queda corta](/es/power-local-llm/best-cloud-gpu-providers) en lugar de comprar de inmediato una tarjeta más grande.',
          ],
        },
        accuracy: {
          id: 'accuracy',
          title: '¿Qué tan precisa es la fórmula?',
          image: '/images/vram-calculator-local-llm-accuracy-es.svg',
          imageCaption: 'Precisión de la fórmula VRAM ±5 %: variación causada por el formato de cuantización (GGUF vs GPTQ vs AWQ), arquitectura del modelo (Transformer vs MoE) y motor de inferencia (vLLM vs llama.cpp vs Ollama).',
          content: [
            'Con el número exacto de parámetros, la fórmula queda a un ±5 % aproximado de los tamaños de archivo GGUF comparados (versiones de bartowski, de 3B a 70B).',
            'Las fuentes de variación incluyen: distintos formatos de cuantización (GGUF vs safetensors vs AWQ), arquitectura del modelo (Transformer vs no-Transformer) y optimizaciones específicas del motor de inferencia (vLLM, llama.cpp, Ollama).',
            'A partir de abril de 2026, trata la fórmula como una estimación. Añade siempre un margen del 25 % al comprar GPU para contemplar la sobrecarga de contexto, el procesamiento por lotes y los procesos del sistema.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Errores comunes en el cálculo de VRAM',
          image: '/images/vram-calculator-local-llm-mistakes-es.svg',
          imageCaption: '4 errores comunes de VRAM: olvidar la sobrecarga de contexto (añade 1,5–3 GB), confundir 70B parámetros con 70 GB de VRAM, ignorar 1–2 GB de sobrecarga del sistema y comprar una GPU exactamente al tamaño calculado sin margen del 25 %.',
          items: [
            '**Olvidar la sobrecarga de contexto.** Un modelo de 7B en Q4 ocupa 4,3 GB, pero con contexto de 4k necesita 6–7 GB en total.',
            '**Usar el tamaño del modelo de HuggingFace sin considerar la cuantización.** 70B significa 70 000 millones de parámetros, no 70 GB de VRAM.',
            '**No contemplar la sobrecarga del sistema.** Los modelos nunca obtienen toda la VRAM de la GPU. Reserva 1–2 GB para el sistema operativo y el motor de inferencia.',
            '**Comprar GPU exactamente al tamaño calculado.** Compra siempre un 25 % más. Si calculas 18 GB, adquiere una GPU de 24 GB.',
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Consideraciones de implementación regional',
          content: [
            '**Unión Europea (RGPD):** con la inferencia local en tu hardware, los prompts y las respuestas se quedan en tus sistemas, sin transferencia a terceros países en ese paso. Eso no basta para que tu tratamiento cumpla el RGPD.',
            '**España y América Latina (regulaciones locales de datos):** Las regulaciones de protección de datos en España y Latinoamérica exigen un tratamiento cuidadoso de los datos personales. La inferencia local de LLMs reduce la transferencia de datos a servidores externos. Usa esta calculadora para dimensionar sistemas para implementaciones empresariales en entornos hispanohablantes.',
            '**Japón (APPI):** La Ley de Protección de Información Personal (APPI) requiere un manejo cuidadoso de los datos. La inferencia de LLM en dispositivo reduce la transferencia y el procesamiento de datos fuera de Japón. Usa esta calculadora para dimensionar sistemas para implementaciones empresariales japonesas.',
            '**China (Ley de Seguridad de Datos):** China regula la seguridad de los datos y su transferencia transfronteriza, entre otras con la ley de 2021. La inferencia local en servidores nacionales evita enviar datos al extranjero en ese paso, pero siguen otras obligaciones. La fórmula también sirve para modelos como Qwen3.',
            'En todas las regiones, la inferencia local reduce los datos que envías a terceros frente a las API en la nube. No sustituye una evaluación de cumplimiento, y esto no es asesoramiento legal.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'FAQ: VRAM y requisitos de GPU',
          faqs: [
            { q: '¿La fórmula funciona para todos los tipos de modelos?', a: 'Sí. La fórmula (Miles de millones del modelo × Bits efectivos) ÷ 8 se aplica a todos los modelos basados en Transformer (Llama, Qwen, Mistral, etc.). Las arquitecturas no Transformer (RNN, etc.) son poco frecuentes y pueden requerir ajustes.' },
            { q: '¿Qué cuantización debo usar?', a: 'Para la mayoría de los casos: Q5 ofrece el mejor equilibrio (95 % de calidad, 64 % de reducción de tamaño). Para GPU de consumo: Q4 es el estándar (90–95 % de calidad, 69 % de reducción). Para producción: Q8 si la VRAM lo permite (99 % de calidad). Evita Q3 y niveles inferiores salvo que no tengas otra opción. Los porcentajes de calidad son reglas orientativas aproximadas, no mediciones.' },
            { q: '¿Cuánta RAM del sistema necesito?', a: 'Mínimo 16 GB para la descarga (offloading). Si usas descarga de VRAM (desbordamiento a CPU), la RAM del sistema actúa como respaldo. Para procesamiento por lotes, añade 8–16 GB de RAM del sistema más allá de los requisitos de descarga del modelo. Para chat de un solo usuario, 16 GB son suficientes.' },
            { q: '¿El tamaño del lote afecta al cálculo de VRAM?', a: 'Sí. La fórmula calcula la VRAM para una sola solicitud. El tamaño del lote añade VRAM de forma lineal: cada solicitud simultánea agrega entre 500 MB y 2 GB según la longitud del contexto. Con batch=4, añade entre 2 y 8 GB a la cantidad calculada.' },
            { q: '¿Puedo ejecutar un modelo de 70B en una GPU de 12 GB?', a: 'Solo con cuantización extrema (Q2, pérdida de calidad visible) y descarga a CPU (muy lento, 1–3 tokens/s). No es práctico. Mejor opción: usa un modelo de 13B en Q4 (misma VRAM, mucho más rápido y mejor calidad).' },
            { q: '¿Qué pasa si el uso real de VRAM es menor que el calculado?', a: 'La fórmula solo cubre los pesos del modelo, así que el uso real suele ser mayor. Un uso real menor significa más margen para procesamiento por lotes, contextos más largos o margen de seguridad. Usa nvidia-smi para medir el uso real y luego benchmarkea tu modelo para confirmar el rendimiento.' },
            { q: '¿Debo comprar una GPU exactamente al tamaño de VRAM calculado?', a: 'No. Compra siempre un 25 % más de VRAM del calculado. Si calculas 18 GB, compra una GPU de 24 GB. Este margen de seguridad contempla el crecimiento del contexto, el procesamiento por lotes y los procesos del sistema. Las compras ajustadas al límite no dejan margen y causan errores de memoria insuficiente.' },
            { q: '¿Cuál es la mejor GPU para modelos de 13B en 2026?', a: 'RTX 4070 Ti (12 GB) para chat de un solo usuario en Q4–Q5. RTX 4080 (16 GB) si quieres calidad Q8 o procesamiento por lotes. M5 Max (36 GB) si usas Mac. Las tres ejecutan cómodamente modelos Qwen3 14B.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Guía de hardware para LLMs locales](/es/local-llms/local-llm-hardware-guide) -- Recomendaciones completas de GPU y CPU según tu presupuesto.',
            '[Mejores GPU para LLMs locales](/es/local-llms/best-gpus-for-local-llms) -- Benchmarks y análisis de costes de RTX 4090, 4080, 4070 Ti.',
            '[Ejecutar modelos de 70B con 24 GB de VRAM](/es/local-llms/run-70b-models-24gb-vram) -- Técnicas de cuantización y descarga para modelos grandes.',
            '[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) -- Análisis en profundidad de los formatos Q4, Q5, Q8 y sus compromisos de calidad.',
            '[Consumo eléctrico de LLMs locales](/es/local-llms/local-llm-power-consumption) -- Análisis de fuente de alimentación, refrigeración y coste eléctrico.',
            '[LLMs locales con múltiples GPU](/es/local-llms/multi-gpu-local-llms) -- División de capas e inferencia distribuida para modelos de 70B+.',
            '[Alquilar una GPU cuando tu VRAM se queda corta](/es/power-local-llm/best-cloud-gpu-providers) -- Opciones de alquiler cuando tu tarjeta no tiene suficiente VRAM.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Especificación GGUF](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- Documentación de ggerganov/ggml sobre el formato de archivo cuantizado.',
            '[Documentación de cuantización de Transformers](https://huggingface.co/docs/transformers/quantization) -- Guía oficial de Hugging Face sobre métodos de cuantización.',
            '[Documentación de Ollama](https://ollama.ai) -- Guías oficiales de Ollama para la gestión de modelos.',
            '[Guía de rendimiento de vLLM](https://docs.vllm.ai) -- Documentación de optimización del framework vLLM.',
            'Tu VRAM limita el tamaño del modelo, pero el tamaño del modelo no es el único límite para la calidad de salida. Las ventanas de contexto más grandes permiten mejores respuestas: [ventanas de contexto explicadas](https://www.promptquorum.com/prompt-engineering/context-windows-explained-why-ai-forgets) cubre cómo trabajar dentro de las restricciones.',
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Hardware & Performance',
      title: 'حاسبة ⁨VRAM 2026⁩: متطلبات ⁨GPU⁩ لنماذج ⁨LLM 7B/13B/70B⁩ (⁨Q4⁩، ⁨Q5⁩، ⁨Q8⁩)',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-ar.webp',
      seoTitle: 'حاسبة ⁨VRAM 2026⁩: ⁨GPU⁩ لنماذج ⁨LLM 7B⁩ و⁨13B⁩ و⁨70B⁩',
      intro: 'حاسبة VRAM تفاعلية لنماذج LLM المحلية. أدخل حجم النموذج، والتكميم، وطول السياق، وحجم الدفعة لحساب مقدار VRAM GPU الذي تحتاجه بالضبط. تدعم النماذج من 1B إلى 405B بـ FP16 وQ8 وQ5 وQ4. مُحدّثة في أبريل 2026 بتحليل توافق لـ RTX 4090 و4080 و3060 وحسابات الحمل الإضافي.',
      metaDescription: 'احسب متطلبات ⁨GPU⁩ الدقيقة لنماذج ⁨7B⁩ (⁨4.3 GB⁩ بـ ⁨Q4⁩) و⁨13B⁩ (⁨8 GB⁩ بـ ⁨Q4⁩) و⁨70B⁩ (⁨43 GB⁩ بـ ⁨Q4⁩). توافق مع ⁨RTX 4090⁩ و⁨4080⁩ و⁨4070 Ti⁩.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      next_refresh_due: '2026-10-04',
      leadAnswerBlock: '**يشرح هذا الدليل كيفية حساب متطلبات VRAM الدقيقة لأي مجموعة نموذج وعتاد. الصيغة بسيطة: (المعاملات بالمليارات × البتات الفعلية لكل وزن) ÷ 8 = VRAM المطلوبة.**',
      audience: 'المبتدئون الذين يشغّلون أول نموذج LLM محلي على عتاد استهلاكي',
      readTime: '10 دقائق قراءة',
      educationalLevel: 'Beginner to Intermediate',
      primaryTerm: 'حاسبة VRAM',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'حاسبة VRAM لنماذج LLM المحلية: احسب متطلبات GPU الدقيقة',
        description: 'حاسبة VRAM لنماذج LLM المحلية 2026: استخدم الصيغة VRAM = (مليارات النموذج × البتات الفعلية) ÷ 8. أمثلة بـ RTX 4090 و4080 وM5 Max ببيانات الحمل الإضافي والمعالجة بالدُفعات والدقة.',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        datePublished: '2026-04-04',
        dateModified: '2026-12-13',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com'
        },
        proficiencyLevel: 'مبتدئ',
        audience: {
          '@type': 'Audience',
          audienceType: 'المطورون والمبتدئون الذين يشغّلون نماذج LLM المحلية'
        },
        about: [
          { '@type': 'Thing', name: 'VRAM' },
          { '@type': 'Thing', name: 'ذاكرة GPU' },
          { '@type': 'Thing', name: 'نماذج Llama' },
          { '@type': 'Thing', name: 'التكميم' }
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        },
        url: 'https://www.promptquorum.com/ar/local-llms/vram-calculator-local-llm',
        inLanguage: 'ar'
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'ar',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'هل تعمل الصيغة لجميع أنواع النماذج؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. تنطبق الصيغة (مليارات النموذج × البتات الفعلية) ÷ 8 على جميع النماذج القائمة على Transformer (Llama، Qwen، Mistral، إلخ). البنى غير القائمة على Transformer (RNN، إلخ) نادرة وقد تتطلب تعديلات.',
            },
          },
          {
            '@type': 'Question',
            'name': 'أي تكميم يجب أن أستخدم؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لمعظم الحالات: يقدّم Q5 أفضل توازن (95% جودة، 64% تقليل حجم). لوحدات GPU الاستهلاكية: Q4 هو المعيار (90–95% جودة، 69% تقليل). للإنتاج: Q8 إذا سمح VRAM (99% جودة). تجنّب Q3 وما دونه إلا إذا لم يكن لديك خيار آخر. نسب الجودة تقديرات تقريبية عامة وليست قياسات.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كم RAM النظام التي أحتاجها؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'الحد الأدنى 16 GB للتفريغ (offloading). إذا استخدمت تفريغ VRAM (الفائض إلى CPU)، تعمل RAM النظام كاحتياطي. للمعالجة بالدُفعات، أضف 8–16 GB من RAM النظام بما يتجاوز متطلبات تفريغ النموذج. لدردشة مستخدم واحد، 16 GB كافية.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يؤثر حجم الدفعة في حساب VRAM؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. تحسب الصيغة VRAM لطلب واحد. يضيف حجم الدفعة VRAM خطيًا: كل طلب متزامن يضيف بين 500 MB و2 GB حسب طول السياق. مع batch=4، أضف بين 2 و8 GB إلى المقدار المحسوب.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني تشغيل نموذج 70B على GPU بسعة 12 GB؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'فقط بتكميم متطرف (Q2، فقدان جودة ملحوظ) وتفريغ إلى CPU (بطيء جدًا، 1–3 token/ثانية). غير عملي. خيار أفضل: استخدم نموذج 13B بـ Q4 (نفس VRAM، أسرع بكثير وجودة أفضل).',
            },
          },
          {
            '@type': 'Question',
            'name': 'ماذا لو كان استخدام VRAM الفعلي أقل من المحسوب؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'الصيغة تشمل أوزان النموذج فقط، لذا يكون الاستخدام الفعلي أعلى عادةً. الاستخدام الفعلي الأقل يعني هامشًا أكبر للمعالجة بالدُفعات، أو سياقات أطول، أو هامش أمان. استخدم nvidia-smi لقياس الاستخدام الفعلي ثم قِس أداء نموذجك للتأكيد.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل أشتري GPU بحجم VRAM المحسوب بالضبط؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا. اشترِ دائمًا VRAM أكثر بنسبة 25% من المحسوب. إذا حسبت 18 GB، فاشترِ GPU بسعة 24 GB. هذا هامش الأمان يراعي نمو السياق، والمعالجة بالدُفعات، وعمليات النظام. المشتريات المحدودة تمامًا لا تترك هامشًا وتسبب أخطاء نفاد الذاكرة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما أفضل GPU لنماذج 13B في 2026؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'RTX 4070 Ti (12 GB) لدردشة مستخدم واحد بـ Q4–Q5. RTX 4080 (16 GB) إذا أردت جودة Q8 أو المعالجة بالدُفعات. M5 Max (36 GB) إذا كنت تستخدم Mac. الثلاثة تشغّل بسهولة نماذج Qwen3 14B.',
            },
          },
        ]
      },
      softwareApplicationSchema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'حاسبة VRAM لنماذج LLM المحلية',
        description: 'حاسبة VRAM تفاعلية لنماذج LLM المحلية. تحسب متطلبات GPU الدقيقة لأي مجموعة من حجم النموذج (1B–405B)، والتكميم (FP16، Q8، Q5، Q4، Q3، Q2)، وطول السياق (2K–128K token)، وحجم الدفعة (1–8). تتضمن تحقق توافق GPU في الوقت الفعلي لـ RTX 5070/5080/5090 وM5 Max.',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Web',
        url: 'https://www.promptquorum.com/ar/local-llms/vram-calculator-local-llm',
        inLanguage: 'ar',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        creator: {
          '@type': 'Person',
          name: 'Hans Kuepper'
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'كيفية حساب متطلبات VRAM لنماذج LLM المحلية',
        description: 'احسب VRAM المطلوبة بالضبط لأي نموذج LLM محلي باستخدام الصيغة: (مليارات النموذج × البتات الفعلية) ÷ 8. تتضمن السياق، والدفعة، وحمل النظام الإضافي.',
        inLanguage: 'ar',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'حدّد حجم نموذجك',
            text: 'حدّد عدد المعاملات بالمليارات (مثلًا، 7B = 7 مليارات معامل، 13B = 13 مليار). نماذج شائعة: Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'اختر مستوى التكميم',
            text: 'اختر بتات التكميم: FP16 (100% جودة، الأكبر)، Q8 (99%)، Q5 (95%، التوازن الموصى به)، Q4 (90–95%، الافتراضي للاستهلاكي)، Q3 (80–85%، ضغط متطرف)، Q2 (70%، أجهزة الحافة). نسب الجودة تقديرات تقريبية عامة وليست قياسات.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'طبّق الصيغة',
            text: 'احسب: VRAM (GB) = (حجم النموذج بالمليارات × البتات الفعلية) ÷ 8. مثال: نموذج 13B بـ Q4 = (13 × 4.9) ÷ 8 = 8 GB وزن النموذج الأساسي.'
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'احتسب الحمل الإضافي',
            text: 'أضف حمل السياق (1–3 GB لـ 4k token)، والمعالجة بالدُفعات (×حجم الدفعة)، والنظام (1–2 GB). الإجمالي = الأساس + الحمل الإضافي.'
          },
          {
            '@type': 'HowToStep',
            position: 5,
            name: 'طبّق هامش أمان 25%',
            text: 'اضرب الإجمالي في 1.25 للحصول على VRAM الموصى بها. مثال: 10 GB محسوبة = اشترِ GPU بسعة 12–16 GB. هذا يراعي تباين وقت التشغيل وهامش الأمان.'
          },
          {
            '@type': 'HowToStep',
            position: 6,
            name: 'تحقق من توافق GPU',
            text: 'قارن VRAM الموصى بها لديك بوحدات GPU المتاحة. RTX 5090 (32 GB)، RTX 5080 (16 GB)، RTX 5070 Ti (16 GB)، RTX 5070 (12 GB)، M5 Max (48 GB). استخدم الحاسبة التفاعلية للحصول على مطابقات في الوقت الفعلي.'
          }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'حاسبة VRAM لنماذج LLM المحلية',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'احسب VRAM الأساسية', 'description': 'استخدم الصيغة: (مليارات المعاملات × البتات الفعلية) ÷ 8. Q4 ≈ 4.9 بت، Q8 ≈ 8.5 بت.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'أضف حمل السياق والدفعة', 'description': 'السياق (4K token): +2–3 GB. الدفعة: +(الدفعة-1) × 1–2 GB لكل طلب.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'طبّق هامش أمان 25%', 'description': 'اضرب الإجمالي في 1.25. مثال: 10 GB محسوبة ← اشترِ GPU بسعة 12–16 GB.' },
        ]
      },
      toc: [
        { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
        { label: 'حقائق سريعة', anchor: '#quick-facts' },
        { label: 'في جملة واحدة', anchor: '#in-one-sentence' },
        { label: 'بعبارات بسيطة', anchor: '#in-plain-terms' },
        { label: 'صيغة VRAM', anchor: '#vram-formula' },
        { label: 'حاسبة تفاعلية', anchor: '#interactive-calculator' },
        { label: 'مستويات التكميم', anchor: '#quantization-levels' },
        { label: 'جدول مرجعي سريع', anchor: '#quick-reference' },
        { label: 'أمثلة من العالم الحقيقي', anchor: '#real-world-examples' },
        { label: 'أي GPU تناسب نموذجك؟', anchor: '#hardware-fit' },
        { label: 'حمل VRAM المخفي', anchor: '#hidden-overhead' },
        { label: 'الدقة والهوامش', anchor: '#accuracy' },
        { label: 'أخطاء شائعة', anchor: '#common-mistakes' },
        { label: 'النشر الإقليمي', anchor: '#regional-context' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
        { label: 'قراءات ذات صلة', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: 'يغطي العرض التقديمي أدناه: صيغة VRAM (مليارات النموذج × البتات الفعلية) ÷ 8، ومستويات التكميم Q2–FP16 بمقايضات الجودة، وجدول مرجعي سريع (نماذج 3B–70B)، وسيناريوهات GPU من العالم الحقيقي (RTX 4090، 4080، M5 Max)، والامتثال الإقليمي (GDPR للاتحاد الأوروبي، وAPPI لليابان، وقانون أمن البيانات الصيني). نزّل ملف PDF كبطاقة مرجعية لحاسبة VRAM.',
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          items: [
            'VRAM = (حجم النموذج × البتات الفعلية) ÷ 8',
            'FP16 = 16 بت، Q8 ≈ 8.5، Q5 ≈ 5.7، Q4 ≈ 4.9 بتات',
            'مثال: نموذج 13B بـ Q4 = (13 × 4.9) ÷ 8 = 8 GB',
            'أضف دائمًا هامش 25% للسياق، وحمل النظام، والأمان',
            'عند استخدام العدد الدقيق للمعاملات تأتي الصيغة ضمن نحو ±5% من أحجام ملفات GGUF التي قارنّاها بها (إصدارات bartowski من 3B إلى 70B).',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'حقائق سريعة: متطلبات VRAM لكل GPU',
          items: [
            '**RTX 4090 (24 GB):** نموذج 7B بـ Q4 (4.3 GB)، 13B بـ Q5 (9.3 GB)، 70B بـ Q4 مع تفريغ',
            '**RTX 4080 (16 GB):** نموذج 7B بـ Q4 (4.3 GB)، 13B بـ Q5 (9.3 GB)؛ أما 32B بـ Q4 (19.6 GB) فيحتاج تفريغًا',
            '**RTX 4070 Ti (12 GB):** نموذج 7B بـ Q4 (4.3 GB)، 13B بـ Q5 (9.3 GB بهامش ضيق)',
            '**M5 Max Mac (36 GB موحّدة):** نموذج 13B بـ FP16 (26 GB)، 70B غير ممكن دون تكميم متطرف',
            '**قاعدة عامة:** خصّص دائمًا 25–40% إضافية من VRAM للسياق، والمعالجة بالدُفعات، وحمل النظام بما يتجاوز نتيجة الصيغة',
          ],
        },
        inOneSentence: {
          id: 'in-one-sentence',
          title: 'في جملة واحدة',
          content: 'تساوي VRAM المطلوبة (GB) معاملات النموذج بالمليارات مضروبة في بتات التكميم (16 لـ FP16، و8.5 لـ Q8، و4.9 لـ Q4، إلخ)، مقسومة على 8.',
        },
        inPlainTerms: {
          id: 'in-plain-terms',
          title: 'بعبارات بسيطة',
          content: 'تخيّل VRAM كمساحة على رف. الكتب الأكبر (النماذج بمعاملات أكثر مثل 70B) تحتاج مساحة أكبر. الكتب الأصغر (تكميم Q4) تشغل مساحة أقل من الكبيرة (FP16). تخبرك الصيغة بعدد "الأرفف" (GB) التي تحتاجها بالضبط. اترك دائمًا مساحة فارغة إضافية للمحادثات، وعدة طلبات متزامنة، وبرمجيات النظام.',
        },
        formula: {
          id: 'vram-formula',
          title: 'ما هي صيغة VRAM؟',
          image: '/images/vram-calculator-local-llm-formula-es.svg',
          imageCaption: 'صيغة VRAM مع 3 أمثلة حساب: نموذج 7B بـ Q4 = 4.3 GB، 13B بـ Q5 = 9.3 GB، 70B بـ Q8 = 74.4 GB. أضف دائمًا هامش 25–40% للسياق، والمعالجة بالدُفعات، وحمل النظام.',
          content: [
            'صيغة متطلب VRAM بسيطة بشكل خادع:',
            '💡 **نصيحة احترافية:** تحسب هذه الصيغة أوزان النموذج فقط. الاستخدام الفعلي لـ VRAM أعلى بنسبة 25–40% بسبب السياق، والمعالجة بالدُفعات، وحمل النظام. أضف دائمًا هامش أمان.', 'المقصود هو البتات الفعلية لكل وزن في ملفات GGUF لا الرقم الوارد في الاسم: Q8 ≈ 8.5 وQ6 ≈ 6.6 وQ5 ≈ 5.7 وQ4 ≈ 4.9 وQ3 ≈ 3.9 وQ2 ≈ 3.1 وFP16 = 16.',
          ],
          codeBlock: 'VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8\n\nExample:\n- 7B model at Q4 quantization\n- (7 × 4.9) ÷ 8 = 4.3 GB\n\n- 13B model at Q5 quantization\n- (13 × 5.7) ÷ 8 = 9.26 GB\n\n- 70B model at Q8 quantization\n- (70 × 8.5) ÷ 8 = 74.4 GB',
          codeLanguage: 'bash',
        },
        calculator: {
          id: 'interactive-calculator',
          title: 'حاسبة VRAM التفاعلية',
          content: 'استخدم هذه الحاسبة لحساب متطلبات VRAM الدقيقة لأي مجموعة نموذج، وتكميم، وسياق، وحجم دفعة. اختر تكوينك وتحقق من وحدات GPU المتوافقة.',
          component: 'VramCalculator',
        },
        quantization: {
          id: 'quantization-levels',
          title: 'ماذا تعني مستويات التكميم؟',
          image: '/images/vram-calculator-local-llm-quant-levels-es.svg',
          imageCaption: 'مقارنة مستويات التكميم: FP16 (100% جودة)، Q8 (99%)، Q5 (95%، موصى به)، Q4 (90–95%)، Q3 (80–85%)، Q2 (70%). يقلّص Q5 نموذج 7B من 14 GB إلى 5 GB بفقدان جودة 5% فقط. نسب الجودة تقديرات تقريبية عامة وليست قياسات.',
          content: '🔍 **فكرة رئيسية:** يقايض التكميم حجم الملف بالجودة. Q5 هو النقطة المثلى (95% جودة، أصغر بـ 64%). Q4 مقبول لمعظم المستخدمين. Q3 وما دونه فقط لأجهزة الحافة أو عندما يكون VRAM محدودًا بشدة. نسب الجودة تقديرات تقريبية عامة وليست قياسات.',
          rows: [
            { 'التكميم': 'FP16 (16 بت)', 'تقليل الحجم': 'لا شيء (أساس)', 'الجودة': '100% (مثالية)', 'السرعة': 'أساس', 'حالة الاستخدام': 'بحث، ضبط دقيق' },
            { 'التكميم': 'Q8 (8 بت)', 'تقليل الحجم': '47%', 'الجودة': '99% (غير محسوس)', 'السرعة': 'أساس', 'حالة الاستخدام': 'إنتاج، خوادم محلية' },
            { 'التكميم': 'Q6 (6 بت)', 'تقليل الحجم': '59%', 'الجودة': '99% (طفيف)', 'السرعة': 'أساس', 'حالة الاستخدام': 'استخدام متوازن' },
            { 'التكميم': 'Q5 (5 بت)', 'تقليل الحجم': '64%', 'الجودة': '95% (فقدان طفيف)', 'السرعة': 'أساس', 'حالة الاستخدام': 'ضغط جيد، استهلاكي' },
            { 'التكميم': 'Q4 (4 بت)', 'تقليل الحجم': '69%', 'الجودة': '90–95% (مقبول)', 'السرعة': 'أساس', 'حالة الاستخدام': 'أقصى ضغط' },
            { 'التكميم': 'Q3 (3 بت)', 'تقليل الحجم': '76%', 'الجودة': '80–85% (فقدان ملحوظ)', 'السرعة': 'أسرع', 'حالة الاستخدام': 'ضغط متطرف، CPU' },
            { 'التكميم': 'Q2 (2 بت)', 'تقليل الحجم': '76%', 'الجودة': '70% (فقدان مرئي)', 'السرعة': 'الأسرع', 'حالة الاستخدام': 'نماذج صغيرة، أجهزة الحافة' },
          ],
          columns: ['التكميم', 'تقليل الحجم', 'الجودة', 'السرعة', 'حالة الاستخدام'],
        },
        quickRef: {
          id: 'quick-reference',
          title: 'جدول مرجعي سريع: VRAM حسب النموذج والتكميم',
          image: '/images/vram-calculator-local-llm-quick-ref-es.svg',
          imageCaption: 'مصفوفة مرجعية سريعة لـ VRAM: نماذج من 3B إلى 70B بـ FP16 وQ8 وQ5 وQ4. أخضر = يتسع في GPU بسعة 12 GB. كهرماني = يتطلب 16–24 GB. أحمر = يتطلب 40+ GB أو عدة وحدات GPU.',
          rows: [
            { 'النموذج': '3B', 'FP16': '6 GB', 'Q8': '3.2 GB', 'Q5': '2.1 GB', 'Q4': '1.8 GB' },
            { 'النموذج': '7B', 'FP16': '14 GB', 'Q8': '7.4 GB', 'Q5': '5 GB', 'Q4': '4.3 GB' },
            { 'النموذج': '13B', 'FP16': '26 GB', 'Q8': '13.8 GB', 'Q5': '9.3 GB', 'Q4': '8 GB' },
            { 'النموذج': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22.8 GB', 'Q4': '19.6 GB' },
            { 'النموذج': '70B', 'FP16': '140 GB', 'Q8': '74.4 GB', 'Q5': '49.9 GB', 'Q4': '43 GB' },
          ],
          columns: ['النموذج', 'FP16', 'Q8', 'Q5', 'Q4'],
        },
        realWorld: {
          id: 'real-world-examples',
          title: 'أمثلة من العالم الحقيقي',
          image: '/images/vram-calculator-local-llm-gpu-scenarios-es.svg',
          imageCaption: 'سيناريوهات GPU من العالم الحقيقي: RTX 4090 (24 GB)، RTX 4080 (16 GB)، RTX 4070 Ti (12 GB)، M5 Max Mac (36 GB)، RTX 3060 (12 GB): أي نماذج Llama 3.3 يمكن لكلٍّ تشغيلها على مستويات تكميم مختلفة.',
          content: [
            'حسابات VRAM عملية لسيناريوهات شائعة:',
            '⚠️ **تحذير:** هذه الحسابات لأوزان النموذج فقط. أضف 25–40% للسياق، والمعالجة بالدُفعات، وحمل النظام. مثال: 13B Q5 = 9.3 GB نموذج + 2–3 GB حمل إضافي = 11–12 GB فعلية.',
          ],
          items: [
            '**RTX 4070 Ti (12 GB)**: نموذج 7B بـ Q4 = 4.3 GB ✓ (هامش كبير). نموذج 13B بـ Q5 = 9.3 GB ✓ (ضيق، لكنه يعمل دون سياق أو معالجة بالدُفعات).',
            '**RTX 4090 (24 GB)**: Llama 3.3 70B بـ Q5 = 49.9 GB ✗ (كبير جدًا). Llama 3.3 70B بـ Q4 = 43 GB ✗ (لا يزال كبيرًا جدًا). Llama 3.3 70B بـ Q4 مع تفريغ = يعمل (بطيء، 3–5 tok/ثانية).',
            '**M5 Max Mac (36 GB)**: نموذج 13B بـ FP16 = 26 GB ✓ (يعمل). نموذج 70B غير عملي: ملف GGUF بصيغة Q2_K وحده يبلغ نحو 26.4 GB قبل السياق، مع فقدان واضح في الجودة.',
          ],
        },
        overhead: {
          id: 'hidden-overhead',
          title: 'ما حمل VRAM المخفي الذي يجب أن تحتسبه؟',
          image: '/images/vram-calculator-local-llm-overhead-es.svg',
          imageCaption: 'تفصيل حمل VRAM المخفي: نافذة السياق (2–3 GB لـ 4k token)، والمعالجة بالدُفعات (×4 لـ batch=4)، وحمل النظام (500 MB–1 GB)، وهامش أمان إجمالي 25–40%.',
          content: [
            '**تحسب الصيغة أوزان النموذج فقط.** سيكون الاستخدام الفعلي لـ VRAM أعلى بسبب عدة عوامل. خصّص 25–40% إضافية فوق المقدار المحسوب.',
            'تخزّن نافذة السياق (ذاكرة المفتاح-القيمة) سجل المحادثة أثناء الاستدلال. سياق 4k token يستخدم نحو 2–3 GB لنموذج 7B.',
            '📌 **نقطة رئيسية:** تزيد المعالجة بالدُفعات استخدام VRAM خطيًا. كل طلب متزامن إضافي (عند معالجة عدة طلبات معًا) يستهلك بين 500 MB و2 GB ذاكرة إضافية. مع batch=4، اضرب VRAM الطلب الواحد في 4 وأضف الحمل الإضافي.',
            'يحجز حمل نظام التشغيل وإطار الاستدلال (Ollama، vLLM، llama.cpp) بين 500 MB و1 GB. حافظ دائمًا على هامش أمان عند اختيار GPU.',
          ],
        },
        hardwareGuide: {
          id: 'hardware-fit',
          title: 'أي نموذج LLM محلي يناسب وحدة GPU لديك؟ دليل 2026',
          content: [
            'استخدم الحاسبة التفاعلية أعلاه لإيجاد ملاءمتك الدقيقة. فيما يلي سيناريوهات GPU شائعة ونماذج موصى بها.',
          ],
          items: [
            '**RTX 3060 (12 GB):** أفضل نموذج: Qwen3 8B Q5 (5.7 GB) ✓. بديل: نموذج 8B Q4 (4.9 GB) ✓. غير ممكن: نماذج 32B+.',
            '**RTX 4070 (12 GB):** أفضل نموذج: Qwen3 14B Q4 (8.6 GB) ✓. بهامش: نموذج 8B Q5 (5.7 GB) ✓. غير ممكن: نماذج 32B.',
            '**RTX 4070 Ti (12 GB):** أفضل نموذج: Qwen3 14B Q5 (10 GB) ✓. ضيق: نموذج 13B Q4 (8 GB) ✓. غير مثالي: المعالجة بالدُفعات.',
            '**RTX 4080 (16 GB):** أفضل نموذج: Qwen3 14B Q5 (10 GB) ✓ مريح. ضيق: Qwen3 14B Q8 (14.9 GB). نماذج 32B بـ Q4 (19.6 GB) تحتاج تفريغًا.',
            '**RTX 4090 (24 GB):** أفضل نموذج: Qwen3 32B Q4 (19.6 GB) ✓. ضيق: 32B بـ Q5 (22.8 GB). مع تفريغ: Llama 3.3 70B Q4 (43 GB).',
            '**RTX 5090 (32 GB):** أفضل نموذج: نموذج 32B بـ Q6 (26.4 GB) ✓. أما Llama 3.3 70B بـ Q4 (43 GB) أو Q3 (34 GB) فيحتاج تفريغًا.',
            '**هل تتجاوز نتيجة الحاسبة قدرة بطاقتك؟** يمكنك [استئجار GPU عندما لا تكفي ذاكرة VRAM](/ar/power-local-llm/best-cloud-gpu-providers) بدلًا من شراء بطاقة أكبر فورًا.',
          ],
        },
        accuracy: {
          id: 'accuracy',
          title: 'ما مدى دقة الصيغة؟',
          image: '/images/vram-calculator-local-llm-accuracy-es.svg',
          imageCaption: 'دقة صيغة VRAM ±5%: التباين ناتج عن صيغة التكميم (GGUF مقابل GPTQ مقابل AWQ)، وبنية النموذج (Transformer مقابل MoE)، ومحرك الاستدلال (vLLM مقابل llama.cpp مقابل Ollama).',
          content: [
            'عند استخدام العدد الدقيق للمعاملات تأتي الصيغة ضمن نحو ±5% من أحجام ملفات GGUF التي قارنّاها بها (إصدارات bartowski من 3B إلى 70B).',
            'تشمل مصادر التباين: صيغ تكميم مختلفة (GGUF مقابل safetensors مقابل AWQ)، وبنية النموذج (Transformer مقابل غير Transformer)، وتحسينات خاصة بمحرك الاستدلال (vLLM، llama.cpp، Ollama).',
            'اعتبارًا من أبريل 2026، عامِل الصيغة كتقدير. أضف دائمًا هامش 25% عند شراء GPU لمراعاة حمل السياق، والمعالجة بالدُفعات، وعمليات النظام.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'أخطاء شائعة في حساب VRAM',
          image: '/images/vram-calculator-local-llm-mistakes-es.svg',
          imageCaption: '4 أخطاء VRAM شائعة: نسيان حمل السياق (يضيف 1.5–3 GB)، والخلط بين 70B معاملًا و70 GB من VRAM، وتجاهل 1–2 GB حمل نظام، وشراء GPU بحجم محسوب بالضبط دون هامش 25%.',
          items: [
            '**نسيان حمل السياق.** نموذج 7B بـ Q4 يشغل 4.3 GB، لكن مع سياق 4k يحتاج 6–7 GB إجمالًا.',
            '**استخدام حجم نموذج HuggingFace دون مراعاة التكميم.** 70B تعني 70 مليار معامل، وليس 70 GB من VRAM.',
            '**عدم احتساب حمل النظام.** لا تحصل النماذج أبدًا على كل VRAM في GPU. احجز 1–2 GB لنظام التشغيل ومحرك الاستدلال.',
            '**شراء GPU بحجم محسوب بالضبط.** اشترِ دائمًا 25% أكثر. إذا حسبت 18 GB، فاقتنِ GPU بسعة 24 GB.',
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'اعتبارات النشر الإقليمي',
          content: [
            '**الاتحاد الأوروبي (GDPR):** مع الاستدلال المحلي على عتادك تبقى المطالبات والمخرجات على أنظمتك، فلا نقل إلى دولة ثالثة في هذه الخطوة. لكن ذلك وحده لا يجعل معالجتك متوافقة مع GDPR.',
            '**منطقة الخليج / السعودية (PDPL):** يتطلب نظام حماية البيانات الشخصية (PDPL) في السعودية وأطر السيادة على الذكاء الاصطناعي في الإمارات معالجة دقيقة للبيانات الشخصية. يقلّل الاستدلال المحلي لنماذج LLM نقل البيانات إلى خوادم خارجية. استخدم هذه الحاسبة لتحديد حجم الأنظمة لعمليات النشر المؤسسية على عتاد سيادي مع نماذج عربية المنشأ مثل Jais وALLaM وFalcon.',
            '**اليابان (APPI):** يتطلب قانون حماية المعلومات الشخصية (APPI) معالجة دقيقة للبيانات. يقلّل استدلال LLM على الجهاز نقل ومعالجة البيانات خارج اليابان. استخدم هذه الحاسبة لتحديد حجم الأنظمة لعمليات النشر المؤسسية اليابانية.',
            '**الصين (قانون أمن البيانات):** تنظّم الصين أمن البيانات ونقلها عبر الحدود، ومن ذلك قانون عام 2021. الاستدلال المحلي على خوادم داخل البلاد يتجنب إرسال البيانات إلى الخارج في هذه الخطوة، وتظل الالتزامات الأخرى قائمة.',
            'في جميع المناطق يقلّل الاستدلال المحلي ما ترسله من بيانات إلى أطراف ثالثة مقارنة بواجهات API السحابية. ولا يغني ذلك عن تقييم الامتثال، وهذا ليس استشارة قانونية.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'الأسئلة الشائعة: VRAM ومتطلبات GPU',
          faqs: [
            { q: 'هل تعمل الصيغة لجميع أنواع النماذج؟', a: 'نعم. تنطبق الصيغة (مليارات النموذج × البتات الفعلية) ÷ 8 على جميع النماذج القائمة على Transformer (Llama، Qwen، Mistral، إلخ). البنى غير القائمة على Transformer (RNN، إلخ) نادرة وقد تتطلب تعديلات.' },
            { q: 'أي تكميم يجب أن أستخدم؟', a: 'لمعظم الحالات: يقدّم Q5 أفضل توازن (95% جودة، 64% تقليل حجم). لوحدات GPU الاستهلاكية: Q4 هو المعيار (90–95% جودة، 69% تقليل). للإنتاج: Q8 إذا سمح VRAM (99% جودة). تجنّب Q3 وما دونه إلا إذا لم يكن لديك خيار آخر. نسب الجودة تقديرات تقريبية عامة وليست قياسات.' },
            { q: 'كم RAM النظام التي أحتاجها؟', a: 'الحد الأدنى 16 GB للتفريغ (offloading). إذا استخدمت تفريغ VRAM (الفائض إلى CPU)، تعمل RAM النظام كاحتياطي. للمعالجة بالدُفعات، أضف 8–16 GB من RAM النظام بما يتجاوز متطلبات تفريغ النموذج. لدردشة مستخدم واحد، 16 GB كافية.' },
            { q: 'هل يؤثر حجم الدفعة في حساب VRAM؟', a: 'نعم. تحسب الصيغة VRAM لطلب واحد. يضيف حجم الدفعة VRAM خطيًا: كل طلب متزامن يضيف بين 500 MB و2 GB حسب طول السياق. مع batch=4، أضف بين 2 و8 GB إلى المقدار المحسوب.' },
            { q: 'هل يمكنني تشغيل نموذج 70B على GPU بسعة 12 GB؟', a: 'فقط بتكميم متطرف (Q2، فقدان جودة ملحوظ) وتفريغ إلى CPU (بطيء جدًا، 1–3 token/ثانية). غير عملي. خيار أفضل: استخدم نموذج 13B بـ Q4 (نفس VRAM، أسرع بكثير وجودة أفضل).' },
            { q: 'ماذا لو كان استخدام VRAM الفعلي أقل من المحسوب؟', a: 'الصيغة تشمل أوزان النموذج فقط، لذا يكون الاستخدام الفعلي أعلى عادةً. الاستخدام الفعلي الأقل يعني هامشًا أكبر للمعالجة بالدُفعات، أو سياقات أطول، أو هامش أمان. استخدم nvidia-smi لقياس الاستخدام الفعلي ثم قِس أداء نموذجك للتأكيد.' },
            { q: 'هل أشتري GPU بحجم VRAM المحسوب بالضبط؟', a: 'لا. اشترِ دائمًا VRAM أكثر بنسبة 25% من المحسوب. إذا حسبت 18 GB، فاشترِ GPU بسعة 24 GB. هذا هامش الأمان يراعي نمو السياق، والمعالجة بالدُفعات، وعمليات النظام. المشتريات المحدودة تمامًا لا تترك هامشًا وتسبب أخطاء نفاد الذاكرة.' },
            { q: 'ما أفضل GPU لنماذج 13B في 2026؟', a: 'RTX 4070 Ti (12 GB) لدردشة مستخدم واحد بـ Q4–Q5. RTX 4080 (16 GB) إذا أردت جودة Q8 أو المعالجة بالدُفعات. M5 Max (36 GB) إذا كنت تستخدم Mac. الثلاثة تشغّل بسهولة نماذج Qwen3 14B.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[دليل عتاد LLM المحلي](/ar/local-llms/local-llm-hardware-guide) -- توصيات كاملة لـ GPU وCPU حسب ميزانيتك.',
            '[أفضل وحدات GPU لنماذج LLM المحلية](/ar/local-llms/best-gpus-for-local-llms) -- معايير وتحليلات تكلفة لـ RTX 4090 و4080 و4070 Ti.',
            '[تشغيل نماذج 70B بذاكرة VRAM سعة 24 GB](/ar/local-llms/run-70b-models-24gb-vram) -- تقنيات التكميم والتفريغ للنماذج الكبيرة.',
            '[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) -- تحليل معمّق لصيغ Q4 وQ5 وQ8 ومقايضات جودتها.',
            '[استهلاك الطاقة لنماذج LLM المحلية](/ar/local-llms/local-llm-power-consumption) -- تحليل مزوّد الطاقة، والتبريد، والتكلفة الكهربائية.',
            '[نماذج LLM المحلية متعددة GPU](/ar/local-llms/multi-gpu-local-llms) -- تقسيم الطبقات والاستدلال الموزّع لنماذج 70B+.',
            '[استئجار GPU عندما لا تكفي ذاكرة VRAM](/ar/power-local-llm/best-cloud-gpu-providers) -- خيارات الاستئجار عندما لا تكفي ذاكرة VRAM في بطاقتك.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[مواصفة GGUF](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- وثائق ggerganov/ggml حول صيغة الملف المكمَّم.',
            '[وثائق تكميم Transformers](https://huggingface.co/docs/transformers/quantization) -- الدليل الرسمي لـ Hugging Face حول طرق التكميم.',
            '[وثائق Ollama](https://ollama.ai) -- الأدلة الرسمية لـ Ollama لإدارة النماذج.',
            '[دليل أداء vLLM](https://docs.vllm.ai) -- وثائق تحسين إطار vLLM.',
            'تحدّ VRAM لديك حجم النموذج، لكن حجم النموذج ليس الحد الوحيد لجودة المخرجات. نوافذ السياق الأكبر تتيح استجابات أفضل: [شرح نوافذ السياق](https://www.promptquorum.com/prompt-engineering/context-windows-explained-why-ai-forgets) يغطي كيفية العمل ضمن القيود.',
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Hardware & Performance',
      title: 'Calculadora de VRAM 2026: Requisitos de GPU para LLMs 7B/13B/70B (Q4, Q5, Q8)',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-pt.webp',
      seoTitle: 'Calculadora de VRAM 2026: GPU para LLMs 7B, 13B e 70B',
      intro: 'Calculadora interativa de VRAM para LLMs locais. Insira o tamanho do modelo, a quantização, o comprimento do contexto e o tamanho do lote para calcular exatamente quanta VRAM de GPU você precisa. Compatível com modelos de 1B a 405B em FP16, Q8, Q5 e Q4. Atualizado em abril de 2026 com análise de compatibilidade para RTX 4090, 4080, 3060 e cálculos de sobrecarga.',
      metaDescription: 'Calcule os requisitos exatos de GPU para LLMs de 7B (4,3 GB em Q4), 13B (8 GB em Q4) e 70B (43 GB em Q4). Compatibilidade com RTX 4090, 4080 e 4070 Ti.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      next_refresh_due: '2026-10-04',
      leadAnswerBlock: '**Este guia explica como calcular os requisitos exatos de VRAM para qualquer combinação de modelo e hardware. A fórmula é simples: (Parâmetros em bilhões × Bits efetivos por peso) ÷ 8 = VRAM necessária.**',
      audience: 'Iniciantes executando seu primeiro LLM local em hardware de consumo',
      readTime: '10 min de leitura',
      educationalLevel: 'Beginner to Intermediate',
      primaryTerm: 'calculadora de VRAM',
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Como calcular os requisitos de VRAM para LLMs locais',
        description: 'Calcule a VRAM exata necessária para qualquer modelo LLM local usando a fórmula: (Parâmetros do modelo em bilhões × Bits efetivos) ÷ 8. Inclui overhead de contexto, lote e sistema.',
        inLanguage: 'pt-BR',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Identifique o tamanho do seu modelo', text: 'Determine a contagem de parâmetros em bilhões (ex.: 7B = 7 bilhões de parâmetros, 13B = 13 bilhões). Modelos comuns: Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.' },
          { '@type': 'HowToStep', position: 2, name: 'Escolha o nível de quantização', text: 'Selecione os bits de quantização: FP16 (100% de qualidade, maior tamanho), Q8 (99%), Q5 (95%, equilíbrio recomendado), Q4 (90-95%, padrão para consumidores), Q3 (80-85%, compressão extrema), Q2 (70%, dispositivos edge). Os percentuais de qualidade são regras práticas aproximadas, não medições.' },
          { '@type': 'HowToStep', position: 3, name: 'Aplique a fórmula', text: 'Calcule: VRAM (GB) = (Tamanho do modelo em bilhões × Bits efetivos) ÷ 8. Exemplo: modelo 13B em Q4 = (13 × 4,9) ÷ 8 = 8 GB de peso base do modelo.' },
          { '@type': 'HowToStep', position: 4, name: 'Considere o overhead', text: 'Adicione overhead para contexto (1-3 GB para 4k tokens), processamento em lote (×tamanho do lote) e sistema (1-2 GB). Total = base + overhead.' },
          { '@type': 'HowToStep', position: 5, name: 'Aplique uma margem de segurança de 25%', text: 'Multiplique o total por 1,25 para obter a VRAM recomendada. Exemplo: 10 GB calculados = compre uma GPU de 12-16 GB. Isso considera variações de execução e margem de segurança.' },
          { '@type': 'HowToStep', position: 6, name: 'Verifique a compatibilidade da GPU', text: 'Compare a VRAM recomendada com as GPUs disponíveis. RTX 4090 (24 GB), RTX 4080 (16 GB), RTX 4070 Ti (12 GB), RTX 3060 (12 GB), M5 Max (36 GB). Use a calculadora interativa para compatibilidade em tempo real.' }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Calculadora de VRAM para LLMs locais',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Calcule a VRAM base', 'description': 'Use a fórmula: (Parâmetros em bilhões × Bits efetivos) ÷ 8. Q4 ≈ 4,9 bits, Q8 ≈ 8,5 bits.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Adicione overhead de contexto e lote', 'description': 'Contexto (4K tokens): +2-3 GB. Lote: +(tamanho do lote−1) × 1-2 GB por requisição.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Aplique uma margem de segurança de 25%', 'description': 'Multiplique o total por 1,25. Exemplo: 10 GB calculados → compre uma GPU de 12-16 GB.' },
        ]
      },
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Calculadora de VRAM para LLMs locais: Calcule os requisitos exatos de GPU',
        description: 'Calculadora de VRAM para LLMs locais 2026: use a fórmula VRAM = (Bilhões do modelo × Bits efetivos) ÷ 8. Exemplos com RTX 4090, 4080, M5 Max com dados de sobrecarga.',
        url: 'https://www.promptquorum.com/pt/local-llms/vram-calculator-local-llm',
        inLanguage: 'pt-BR',
        datePublished: '2026-04-04',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          items: [
            '**Fórmula base de VRAM**: parâmetros em bilhões × bytes efetivos por parâmetro = VRAM dos pesos. Em Q4_K_M (cerca de 4,9 bits ≈ 0,61 byte): modelo 7B × 0,61 ≈ 4,3 GB.',
            '**Modelos e VRAM mínima (Q4_K_M, só pesos)**: 7B ≈ 4,3 GB; 13B ≈ 8 GB; 34B ≈ 21 GB; 70B ≈ 43 GB.',
            '**Escolha de GPU por tamanho de modelo**: RTX 3060 12GB (modelos 7B); RTX 4070 12GB (modelos 13B); RTX 3090/4090 24GB (modelos 32-34B); 2× RTX 3090 48GB (modelos 70B).',
            '**Overhead de VRAM**: adicione 15-20% além do tamanho do modelo para a janela de contexto e buffers do sistema.',
            '**Apple Silicon**: use memória unificada — um M3 Max 48GB executa modelos até 32B confortavelmente.',
          ],
          snippetBlocks: [
            { type: 'one-sentence', text: 'Para estimar a VRAM: multiplique os bilhões de parâmetros pelo fator de quantização (Q4 ≈ 0,61, Q5 ≈ 0,71, Q8 ≈ 1,06, FP16 = 2) e adicione 15-20% de overhead.' },
            { type: 'plain-terms', text: 'Quantização é como compactar um arquivo. Em Q4_K_M cada peso ocupa em média cerca de 4,9 bits em vez de 16 (FP16), reduzindo o tamanho para menos de um terço, com alguma perda de qualidade.' },
          ],
        },
        vramTable: {
          id: 'vram-table',
          title: 'Tabela de VRAM por tamanho de modelo e quantização',
          rows: [
            { 'Tamanho do modelo': '7B', 'Q4_K_M': '≈ 4,3 GB', 'Q5_K_M': '≈ 5 GB', 'Q8_0': '≈ 7,4 GB', 'FP16': '14 GB' },
            { 'Tamanho do modelo': '13B', 'Q4_K_M': '≈ 8 GB', 'Q5_K_M': '≈ 9,3 GB', 'Q8_0': '≈ 13,8 GB', 'FP16': '26 GB' },
            { 'Tamanho do modelo': '34B', 'Q4_K_M': '≈ 21 GB', 'Q5_K_M': '≈ 24 GB', 'Q8_0': '≈ 36 GB', 'FP16': '68 GB' },
            { 'Tamanho do modelo': '70B', 'Q4_K_M': '≈ 43 GB', 'Q5_K_M': '≈ 50 GB', 'Q8_0': '≈ 74 GB', 'FP16': '140 GB' },
          ],
          columns: ['Tamanho do modelo', 'Q4_K_M', 'Q5_K_M', 'Q8_0', 'FP16'],
          tableFormat: true,
        },
        gpuCompatibility: {
          id: 'gpu-compatibility',
          title: 'Compatibilidade de GPU por tamanho de modelo',
          rows: [
            { 'GPU': 'RTX 3060 12GB', 'VRAM': '12 GB', 'Modelo recomendado': '7B em Q4_K_M', 'Velocidade típica': '50-60 tok/s' },
            { 'GPU': 'RTX 4070 12GB', 'VRAM': '12 GB', 'Modelo recomendado': '7B-13B em Q4_K_M', 'Velocidade típica': '60-80 tok/s' },
            { 'GPU': 'RTX 4080 16GB', 'VRAM': '16 GB', 'Modelo recomendado': '13B em Q8, 14B em Q5', 'Velocidade típica': '50-70 tok/s' },
            { 'GPU': 'RTX 3090 24GB', 'VRAM': '24 GB', 'Modelo recomendado': '32B em Q4_K_M', 'Velocidade típica': '25-35 tok/s' },
            { 'GPU': 'RTX 4090 24GB', 'VRAM': '24 GB', 'Modelo recomendado': '32B em Q4_K_M', 'Velocidade típica': '30-45 tok/s' },
            { 'GPU': 'M3 Max 48GB', 'VRAM': '48 GB (unificada)', 'Modelo recomendado': '70B em Q4 com offload parcial', 'Velocidade típica': '15-25 tok/s' },
          ],
          columns: ['GPU', 'VRAM', 'Modelo recomendado', 'Velocidade típica'],
          tableFormat: true,
        },
        faqSection: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'Como calculo a VRAM necessária para um modelo local?', a: 'Fórmula: bilhões de parâmetros × bytes efetivos por parâmetro = VRAM dos pesos. Q4 ≈ 0,61, Q5 ≈ 0,71, Q8 ≈ 1,06, FP16 = 2. Adicione 15-20% de overhead para contexto e buffers. Exemplo: modelo 7B em Q4_K_M = 7 × 0,61 × 1,2 ≈ 5,1 GB de VRAM.' },
            { q: 'Quanto VRAM o Llama 3.3 70B precisa?', a: 'Em Q4_K_M: cerca de 43 GB só para os pesos. Em Q2_K: cerca de 26,4 GB só para o arquivo GGUF da versão da bartowski no Hugging Face (com perda de qualidade significativa). Para rodar completamente em VRAM em Q4, você precisa de mais de 43 GB, por exemplo 2× RTX 3090 (48 GB, com pouca margem).' },
            { q: 'Posso executar modelos 7B em uma GPU de 6 GB?', a: 'Sim, em Q4_K_M. Um modelo 7B em Q4_K_M usa cerca de 4,3 GB só para os pesos. Uma GPU de 6 GB consegue carregá-lo, mas sem margem para janelas de contexto grandes. Para 8K tokens de contexto, planeje 8 GB.' },
            { q: 'O que acontece se meu modelo for maior que minha VRAM?', a: 'O Ollama e llama.cpp automaticamente descarregam camadas para a RAM do sistema. O modelo funciona, mas a velocidade de inferência cai drasticamente (tipicamente 10-20× mais lento). Para uso interativo, use um modelo que caiba completamente na VRAM. Se o resultado ultrapassa a sua placa, você também pode [alugar uma GPU quando a sua VRAM não basta](/pt/power-local-llm/best-cloud-gpu-providers) em vez de comprar imediatamente uma placa maior.' },
            { q: 'Apple Silicon conta como VRAM?', a: 'Sim. O Apple Silicon usa memória unificada que serve tanto para CPU quanto para GPU. Um M3 Max com 48 GB de memória unificada pode ser tratado como 48 GB de VRAM para fins de cálculo de LLM. O desempenho é excelente — sem offloading para RAM separada.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leitura relacionada',
          items: [
            '[Executar modelos de 70B com 24 GB de VRAM](/pt/local-llms/run-70b-models-24gb-vram) -- Técnicas de quantização e offloading para modelos grandes.',
            '[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) -- Análise aprofundada dos formatos Q4, Q5, Q8 e suas compensações de qualidade.',
            '[LLMs locais com múltiplas GPUs](/pt/local-llms/multi-gpu-local-llms) -- Divisão de camadas e inferência distribuída para modelos de 70B+.',
            '[Alugar uma GPU quando a sua VRAM não basta](/pt/power-local-llm/best-cloud-gpu-providers) -- Opções de aluguel quando a sua placa não tem VRAM suficiente.',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Especificação GGUF](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- Documentação de ggerganov/ggml sobre o formato de arquivo quantizado.',
            '[Documentação de quantização do Transformers](https://huggingface.co/docs/transformers/quantization) -- Guia oficial do Hugging Face sobre métodos de quantização.',
            '[Documentação do Ollama](https://ollama.ai) -- Guias oficiais do Ollama para gerenciamento de modelos.',
          ],
        },
      },
    },
    de: {
      designSkin: 'hub',
      theme: 'Hardware & Leistung',
      title: 'VRAM-Rechner 2026: GPU-Anforderungen für 7B/13B/70B LLMs (Q4, Q5, Q8)',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-de.webp',
      seoTitle: 'VRAM-Rechner 2026: GPU-Anforderungen für 7B/13B/70B LLMs',
      intro: 'Interaktiver VRAM-Rechner für lokale LLMs. Geben Sie Modellgröße, Quantisierung, Kontextlänge und Batch-Größe ein, um den exakten GPU-VRAM-Bedarf zu berechnen. Funktioniert für 1B–405B-Modelle bei FP16, Q8, Q5, Q4-Quantisierung. Aktualisiert August 2026 mit RTX 4090, 4080, 3060-Kompatibilität und Overhead-Berechnungen.',
      metaDescription: 'Interaktiver VRAM-Rechner 2026: GPU-Bedarf für 7B (4,3 GB Q4), 13B (8 GB), 70B (43 GB) berechnen. RTX 4090/4080/4070 Ti, Q4/Q5/Q8-Quantisierung.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      leadAnswerBlock: '**Diese Anleitung erklärt, wie Sie exakte VRAM-Anforderungen für jede Modell- und Hardware-Kombination berechnen. Die Formel ist einfach: (Parameter in Milliarden × effektive Bits pro Gewicht) ÷ 8 = VRAM erforderlich.**',
      audience: 'Anfänger, die ihr erstes lokales LLM auf Consumer-Hardware ausführen',
      readTime: '10 Min. Lesezeit',
      educationalLevel: 'Anfänger bis Mittelstufe',
      primaryTerm: 'VRAM-Rechner',
schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'VRAM-Rechner für lokale LLMs: Berechnen Sie exakte GPU-Anforderungen',
        description: 'VRAM-Rechner für lokale LLMs 2026: Verwenden Sie die Formel VRAM = (Modell-Milliarden × effektive Bits) ÷ 8. RTX 4090, 4080, M5 Max Beispiele mit Overhead, Batching und Accuracy-Daten.',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        datePublished: '2026-04-04',
        dateModified: '2026-12-13',
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        proficiencyLevel: 'Anfänger',
        audience: { '@type': 'Audience', audienceType: 'Entwickler, Anfänger, die lokale LLMs ausführen' },
        about: [
          { '@type': 'Thing', name: 'VRAM' },
          { '@type': 'Thing', name: 'GPU-Speicher' },
          { '@type': 'Thing', name: 'Llama-Modelle' },
          { '@type': 'Thing', name: 'Quantisierung' }
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        url: 'https://www.promptquorum.com/de/local-llms/vram-calculator-local-llm',
        inLanguage: 'de'
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'de',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'Funktioniert die Formel für alle Modelltypen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. Die Formel (Modell-Milliarden × effektive Bits) ÷ 8 gilt für alle Transformer-basierten Modelle (Llama, Qwen, Mistral usw.). Nicht-Transformer-Architekturen (RNNs usw.) sind selten und können Anpassungen erfordern.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Welche Quantisierung sollte ich verwenden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für die meisten Anwendungsfälle: Q5 bietet die beste Balance (95 % Qualität, 64 % Größenreduktion). Für Consumer-GPUs: Q4 ist Standard (90–95 % Qualität, 69 % Reduktion). Für Produktion: Q8, wenn VRAM verfügbar (99 % Qualität). Vermeiden Sie Q3 und darunter, es sei denn, Sie haben keine andere Wahl. Die Qualitätsprozente sind grobe Faustwerte, keine Messungen.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wie viel System-RAM benötige ich?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Minimum 16 GB für Offloading. Wenn Sie VRAM-Offloading verwenden (CPU-Spillover), wird System-RAM zum Fallback. Für Batch-Verarbeitung addieren Sie 8–16 GB System-RAM zu den Modell-Offload-Anforderungen. Für Single-User-Chat genügen 16 GB.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Beeinflußt die Batch-Größe die VRAM-Berechnung?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. Die Formel berechnet Single-Request-VRAM. Batch-Größe addiert zusätzliches VRAM linear: jede gleichzeitige Anfrage addiert ~500 MB–2 GB je nach Kontextlänge. Wenn Sie Batch=4 ausführen, addieren Sie 2–8 GB zur berechneten Menge.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann ich ein 70B-Modell auf einer 12 GB GPU ausführen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nur mit extremer Quantisierung (Q2, sichtbarer Qualitätsverlust) und CPU-Offloading (sehr langsam, 1–3 Tokens/s). Nicht praktisch. Bessere Option: Verwenden Sie ein 13B-Modell bei Q4 (gleiches VRAM, viel schneller und bessere Qualität).',
            },
          },
          {
            '@type': 'Question',
            'name': 'Was ist, wenn meine tatsächliche VRAM-Nutzung niedriger als berechnet ist?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die Formel erfasst nur die Modellgewichte, der reale Bedarf liegt daher meist höher. Niedrigere Nutzung bedeutet mehr Spielraum für Batch-Verarbeitung, längere Kontexte oder Sicherheitsmarge. Verwenden Sie nvidia-smi zur Messung echter Nutzung, dann benchen Sie Ihr Modell zur Leistungsbestätigung.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Muss ich bei der Verwendung lokaler LLMs die DSGVO beachten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, sobald personenbezogene Daten verarbeitet werden. Bei lokaler Inferenz auf eigener Hardware bleiben die Daten auf Ihren Systemen, ohne Übertragung an Cloud-APIs. Die übrigen Pflichten wie Rechtsgrundlage, Sicherheitsmaßnahmen und Dokumentation bleiben bestehen; ein Auftragsverarbeitungsvertrag nach Artikel 28 ist nötig, wenn ein Dienstleister in Ihrem Auftrag verarbeitet. Dies ist keine Rechtsberatung.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ist der Einsatz lokaler LLMs für den deutschen Mittelstand geeignet?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oft ja. Kleine und mittlere Unternehmen vermeiden wiederkehrende API-Kosten und behalten die Inferenzdaten im Haus. Compliance entsteht dadurch nicht automatisch. Mit diesem VRAM-Rechner lässt sich abschätzen, welche GPU zu den Anforderungen passt; oft genügt eine RTX 4070 Ti (€600–800) für 13B-Modelle. Ob das günstiger ist als ein Cloud-Abo, hängt von der Nutzung ab.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Sollte ich eine GPU genau in der berechneten VRAM-Größe kaufen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein. Kaufen Sie immer 25 % mehr VRAM als berechnet. Wenn Sie 18 GB benötigen, kaufen Sie eine 24 GB GPU. Diese Sicherheitsmarge berücksichtigt Kontextwachstum, Batching und Systemprozesse. Exakte Passungen hinterlassen keinen Spielraum und verursachen Out-of-Memory-Fehler.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Was ist die beste GPU für 13B-Modelle im Jahr 2026?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'RTX 4070 Ti (12 GB) für Single-User-Chat bei Q4–Q5. RTX 4080 (16 GB) wenn Sie Q8-Qualität oder Batch-Verarbeitung möchten. M5 Max (36 GB) auf Mac. Alle drei führen Qwen3 14B-Modelle problemlos aus.',
            },
          },
        ]
      },
      softwareApplicationSchema: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'VRAM-Rechner für lokale LLMs', description: 'Interaktiver VRAM-Rechner für lokale LLMs. Berechnen Sie exakte GPU-VRAM-Anforderungen für jede Kombination von Modellgröße (1B–405B), Quantisierung (FP16, Q8, Q5, Q4, Q3, Q2), Kontextlänge (2K–128K Tokens) und Batch-Größe (1–8). Enthält Echtzeit-GPU-Kompatibilitätsprüfung für RTX 3060/4070/4080/4090 und M5 Max.', applicationCategory: 'UtilityApplication', operatingSystem: 'Web', url: 'https://www.promptquorum.com/de/local-llms/vram-calculator-local-llm', inLanguage: 'de', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, creator: { '@type': 'Person', name: 'Hans Kuepper' } },
      howToSchema: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'So berechnen Sie VRAM-Anforderungen für lokale LLMs', description: 'Berechnen Sie exakten VRAM-Bedarf für lokale LLM-Modelle mit der Formel: (Modell-Milliarden × effektive Bits) ÷ 8. Enthält Kontext-, Batch- und Systemoverhead.', inLanguage: 'de', step: [{ '@type': 'HowToStep', position: 1, name: 'Bestimmen Sie Ihre Modellgröße', text: 'Bestimmen Sie die Parameterzahl in Milliarden (z. B. 7B = 7 Milliarden Parameter, 13B = 13 Milliarden). Häufige Modelle: Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.' }, { '@type': 'HowToStep', position: 2, name: 'Wählen Sie Quantisierungsstufe', text: 'Wählen Sie Quantisierungs-Bits: FP16 (100 % Qualität, größtes), Q8 (99 %), Q5 (95 %, empfohlene Balance), Q4 (90–95 %, Consumer-Standard), Q3 (80–85 %, extreme Kompression), Q2 (70 %, Edge-Geräte). Die Qualitätsprozente sind grobe Faustwerte, keine Messungen.' }, { '@type': 'HowToStep', position: 3, name: 'Wenden Sie die Formel an', text: 'Berechnen Sie: VRAM (GB) = (Modellgröße in Milliarden × effektive Bits) ÷ 8. Beispiel: 13B-Modell bei Q4 = (13 × 4,9) ÷ 8 = 8 GB Basis-Modellgewicht.' }, { '@type': 'HowToStep', position: 4, name: 'Berücksichtigen Sie Overhead', text: 'Addieren Sie Overhead für Kontext (1–3 GB für 4K Tokens), Batch-Verarbeitung (×Batch-Größe) und System (1–2 GB). Gesamt = Basis + Overhead.' }, { '@type': 'HowToStep', position: 5, name: 'Wenden Sie 25 % Sicherheitsmarge an', text: 'Multiplizieren Sie Gesamt mit 1,25 um empfohlenes VRAM zu erhalten. Beispiel: 10 GB berechnet = kaufen Sie 12–16 GB GPU. Dies berücksichtigt Laufzeitvariationen und Spielraum.' }, { '@type': 'HowToStep', position: 6, name: 'Prüfen Sie GPU-Kompatibilität', text: 'Vergleichen Sie Ihr empfohlenes VRAM mit verfügbaren GPUs. RTX 4090 (24 GB), RTX 4080 (16 GB), RTX 4070 Ti (12 GB), RTX 3060 (12 GB), M5 Max (36 GB). Verwenden Sie den interaktiven Rechner für Echtzeit-Matching.' }] },
      itemListSchema: { '@context': 'https://schema.org', '@type': 'ItemList', 'name': 'VRAM-Rechner für lokale LLMs', 'itemListElement': [{ '@type': 'ListItem', 'position': 1, 'name': 'Basis-VRAM berechnen', 'description': 'Verwenden Sie die Formel: (Parameter in Milliarden × effektive Bits) ÷ 8. Q4 ≈ 4,9 Bits, Q8 ≈ 8,5 Bits.' }, { '@type': 'ListItem', 'position': 2, 'name': 'Kontext- und Batch-Overhead addieren', 'description': 'Kontext (4K Tokens): +2–3 GB. Batch: +(Batch-Größe−1) × 1–2 GB pro Anfrage.' }, { '@type': 'ListItem', 'position': 3, 'name': '25 % Sicherheitsmarge anwenden', 'description': 'Multiplizieren Sie das Gesamtergebnis mit 1,25. Beispiel: 10 GB berechnet → kaufen Sie eine 12–16 GB GPU.' }] },
      toc: [
        { label: 'Zusammenfassung', anchor: '#key-takeaways' },
        { label: 'Quick Facts', anchor: '#quick-facts' },
        { label: 'In einem Satz', anchor: '#in-one-sentence' },
        { label: 'In einfachen Worten', anchor: '#in-plain-terms' },
        { label: 'VRAM-Formel', anchor: '#vram-formula' },
        { label: 'Interaktiver Rechner', anchor: '#interactive-calculator' },
        { label: 'Quantisierungsstufen erklärt', anchor: '#quantization-levels' },
        { label: 'Quick-Reference-Tabelle', anchor: '#quick-reference' },
        { label: 'Praxisbeispiele', anchor: '#real-world-examples' },
        { label: 'Welche GPU passt zu Ihrem Modell?', anchor: '#hardware-fit' },
        { label: 'Versteckter VRAM-Overhead', anchor: '#hidden-overhead' },
        { label: 'Genauigkeit und Margen', anchor: '#accuracy' },
        { label: 'Häufige Fehler', anchor: '#common-mistakes' },
        { label: 'Regionale Bereitstellung', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Weiterführende Ressourcen', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: 'Das Foliendeck unten behandelt: VRAM-Formel (Modell-Milliarden × effektive Bits) ÷ 8, Quantisierungsstufen Q2–FP16 mit Qualitäts-Trade-offs, Quick-Reference-Tabelle (3B–70B-Modelle), reale GPU-Szenarien (RTX 4090, 4080, M5 Max) und regionale Compliance (EU GDPR, Japan APPI, China Data Security Law). Laden Sie die PDF als VRAM-Rechner-Referenzkarte herunter.',
      sections: { tldr: { id: 'key-takeaways', isTldr: true, items: ['VRAM = (Modellgröße × effektive Bits) ÷ 8', 'FP16 = 16 Bits, Q8 ≈ 8,5, Q5 ≈ 5,7, Q4 ≈ 4,9 Bits', 'Beispiel: 13B-Modell bei Q4 = (13 × 4,9) ÷ 8 = 8 GB', 'Addieren Sie immer 25 % Puffer für Kontext, Systemoverhead und Sicherheitsmarge', 'Mit der exakten Parameterzahl liegt die Formel etwa ±5 % an den verglichenen GGUF-Dateigrößen (bartowski-Versionen, 3B bis 70B).'] }, quickFacts: { id: 'quick-facts', title: 'Quick Facts: VRAM-Anforderungen nach GPU', items: ['**RTX 4090 (24 GB):** ein 7B-Modell bei Q4 (4,3 GB), 13B bei Q5 (9,3 GB), 70B bei Q4 mit Offloading', '**RTX 4080 (16 GB):** ein 7B-Modell bei Q4 (4,3 GB), 13B bei Q5 (9,3 GB); 32B bei Q4 (19,6 GB) braucht Offloading', '**RTX 4070 Ti (12 GB):** ein 7B-Modell bei Q4 (4,3 GB), 13B bei Q5 (9,3 GB mit knappem Spielraum)', '**M5 Max Mac (36 GB unified):** ein 13B-Modell bei FP16 (26 GB), 70B nicht möglich ohne extreme Quantisierung', '**Faustregel:** Budget immer 25–40 % zusätzliches VRAM für Kontext, Batching und Systemoverhead über dem Formelergebnis'] }, inOneSentence: { id: 'in-one-sentence', title: 'In einem Satz', content: 'Der erforderliche VRAM (GB) entspricht Modellparametern in Milliarden multipliziert mit Quantisierungs-Bits (16 für FP16, 8,5 für Q8, 4,9 für Q4 usw.) geteilt durch 8.' }, inPlainTerms: { id: 'in-plain-terms', title: 'In einfachen Worten', content: 'Stellen Sie sich VRAM wie Regalplatz vor. Größere Bücher (Modelle mit mehr Parametern wie 70B) benötigen mehr Regalplatz. Kleinere Bücher (Q4-Quantisierung) benötigen weniger Platz als größere (FP16). Die Formel sagt Ihnen exakt, wie viele „Regale" (GB) Sie benötigen. Lassen Sie immer extra leere Regale für Gespräche, mehrere gleichzeitige Anfragen und Systemsoftware.' }, formula: { id: 'vram-formula', title: 'Was ist die VRAM-Formel?', image: '/images/vram-calculator-local-llm-formula-de.svg', imageCaption: 'VRAM-Formel mit 3 Berechnungsbeispielen: 7B-Modell bei Q4 = 4,3 GB, 13B bei Q5 = 9,3 GB, 70B bei Q8 = 74,4 GB. Addieren Sie immer 25–40 % Puffer für Kontext, Batching und Systemoverhead.', content: ['Die Formel für VRAM-Anforderung ist betrügerisch einfach:', '💡 **Pro-Tipp:** Diese Formel berechnet nur Modellgewichte. Echte VRAM-Nutzung ist 25–40 % höher aufgrund von Kontext, Batching und Systemoverhead. Addieren Sie immer eine Sicherheitsmarge.', 'Gemeint sind die effektiven Bits pro Gewicht in GGUF-Dateien, nicht die Zahl im Namen: Q8 ≈ 8,5, Q6 ≈ 6,6, Q5 ≈ 5,7, Q4 ≈ 4,9, Q3 ≈ 3,9, Q2 ≈ 3,1, FP16 = 16.'], codeBlock: 'VRAM (GB) = (Modellgröße in Milliarden × effektive Bits) ÷ 8\n\nBeispiel:\n- 7B-Modell bei Q4-Quantisierung\n- (7 × 4,9) ÷ 8 = 4,3 GB\n\n- 13B-Modell bei Q5-Quantisierung\n- (13 × 5,7) ÷ 8 = 9,26 GB\n\n- 70B-Modell bei Q8-Quantisierung\n- (70 × 8,5) ÷ 8 = 74,4 GB', codeLanguage: 'bash' }, calculator: { id: 'interactive-calculator', title: 'Interaktiver VRAM-Rechner', content: 'Verwenden Sie diesen Rechner, um exakte VRAM-Anforderungen für jede Kombination von Modell, Quantisierung, Kontext und Batch-Größe zu berechnen. Wählen Sie Ihre Konfiguration und sehen Sie, welche GPUs passen.', component: 'VramCalculator' }, quantization: { id: 'quantization-levels', title: 'Was bedeuten Quantisierungsstufen?', image: '/images/vram-calculator-local-llm-quant-levels-de.svg', imageCaption: 'Quantisierungsstufen-Vergleich: FP16 (100 % Qualität), Q8 (99 %), Q5 (95 %, empfohlen), Q4 (90–95 %), Q3 (80–85 %), Q2 (70 %). Q5 reduziert ein 7B-Modell von 14 GB auf 5 GB mit nur 5 % Qualitätsverlust. Die Qualitätsprozente sind grobe Faustwerte, keine Messungen.', content: '🔍 **Schlüsselinsight:** Quantisierung handelt Dateigröße gegen Qualität. Q5 ist der Sweet Spot (95 % Qualität, 64 % kleiner). Q4 ist für die meisten Benutzer akzeptabel. Q3 und darunter sind nur für Edge-Geräte oder wenn VRAM kritisch begrenzt ist. Die Qualitätsprozente sind grobe Faustwerte, keine Messungen.', rows: [{ 'Quantisierung': 'FP16 (16-Bit)', 'Größenreduktion': 'Keine (Basis)', 'Qualität': '100 % (perfekt)', 'Geschwindigkeit': 'Basis', 'Anwendungsfall': 'Forschung, Fine-Tuning' }, { 'Quantisierung': 'Q8 (8-Bit)', 'Größenreduktion': '47 %', 'Qualität': '99 % (unmerklich)', 'Geschwindigkeit': 'Basis', 'Anwendungsfall': 'Produktion, lokale Server' }, { 'Quantisierung': 'Q6 (6-Bit)', 'Größenreduktion': '59 %', 'Qualität': '99 % (vernachlässigbar)', 'Geschwindigkeit': 'Basis', 'Anwendungsfall': 'Ausgewogene Nutzung' }, { 'Quantisierung': 'Q5 (5-Bit)', 'Größenreduktion': '64 %', 'Qualität': '95 % (geringer Verlust)', 'Geschwindigkeit': 'Basis', 'Anwendungsfall': 'Gute Kompression, Consumer' }, { 'Quantisierung': 'Q4 (4-Bit)', 'Größenreduktion': '69 %', 'Qualität': '90–95 % (akzeptabel)', 'Geschwindigkeit': 'Basis', 'Anwendungsfall': 'Maximale Kompression' }, { 'Quantisierung': 'Q3 (3-Bit)', 'Größenreduktion': '76 %', 'Qualität': '80–85 % (merklicher Verlust)', 'Geschwindigkeit': 'Schneller', 'Anwendungsfall': 'Extreme Kompression, CPU' }, { 'Quantisierung': 'Q2 (2-Bit)', 'Größenreduktion': '76 %', 'Qualität': '70 % (sichtbarer Verlust)', 'Geschwindigkeit': 'Am schnellsten', 'Anwendungsfall': 'Kleine Modelle, Edge-Geräte' }], columns: ['Quantisierung', 'Größenreduktion', 'Qualität', 'Geschwindigkeit', 'Anwendungsfall'] }, quickRef: { id: 'quick-reference', title: 'Quick-Reference-Tabelle: VRAM nach Modell und Quantisierung', image: '/images/vram-calculator-local-llm-quick-ref-de.svg', imageCaption: 'VRAM-Quick-Reference-Matrix: 3B bis 70B-Modelle bei FP16, Q8, Q5 und Q4-Quantisierung. Grün = passt in 12 GB GPU. Orange = benötigt 16–24 GB. Rot = benötigt 40+ GB oder Multi-GPU.', rows: [{ 'Modell': '3B', 'FP16': '6 GB', 'Q8': '3,2 GB', 'Q5': '2,1 GB', 'Q4': '1,8 GB' }, { 'Modell': '7B', 'FP16': '14 GB', 'Q8': '7,4 GB', 'Q5': '5 GB', 'Q4': '4,3 GB' }, { 'Modell': '13B', 'FP16': '26 GB', 'Q8': '13,8 GB', 'Q5': '9,3 GB', 'Q4': '8 GB' }, { 'Modell': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22,8 GB', 'Q4': '19,6 GB' }, { 'Modell': '70B', 'FP16': '140 GB', 'Q8': '74,4 GB', 'Q5': '49,9 GB', 'Q4': '43 GB' }], columns: ['Modell', 'FP16', 'Q8', 'Q5', 'Q4'] }, realWorld: { id: 'real-world-examples', title: 'Praxisbeispiele', image: '/images/vram-calculator-local-llm-gpu-scenarios-de.svg', imageCaption: 'Praxis-GPU-Szenarien: RTX 4090 (24 GB), RTX 4080 (16 GB), RTX 4070 Ti (12 GB), M5 Max Mac (36 GB) und RTX 3060 (12 GB) — welche Llama 3.3 Modelle jede bei verschiedenen Quantisierungsstufen ausführen kann.', content: ['Praktische VRAM-Berechnungen für häufige Szenarien:', '⚠️ **Warnung:** Diese Berechnungen sind nur für Modellgewichte. Addieren Sie 25–40 % für Kontext, Batch-Verarbeitung und Systemoverhead. Beispiel: 13B Q5 = 9,3 GB Modell + 2–3 GB Overhead = 11–12 GB tatsächlich.'], items: ['**RTX 4070 Ti (12 GB)**: ein 7B-Modell bei Q4 = 4,3 GB ✓ (viel Platz). ein 13B-Modell bei Q5 = 9,3 GB ✓ (knapp, aber funktioniert ohne Kontext/Batching).', '**RTX 4090 (24 GB)**: Llama 3.3 70B bei Q5 = 49,9 GB ✗ (zu groß). Llama 3.3 70B bei Q4 = 43 GB ✗ (immer noch zu groß). Llama 3.3 70B bei Q4 mit Offloading = funktioniert (langsam, 3–5 Tokens/s).', '**M5 Max Mac (36 GB)**: ein 13B-Modell bei FP16 = 26 GB ✓ (funktioniert). Ein 70B-Modell ist nicht praktikabel: Schon die Q2_K-GGUF-Datei ist ohne Kontext etwa 26,4 GB groß, bei sichtbarem Qualitätsverlust.'] }, overhead: { id: 'hidden-overhead', title: 'Welcher versteckter VRAM-Overhead sollte man berücksichtigen?', image: '/images/vram-calculator-local-llm-overhead-de.svg', imageCaption: 'Versteckter VRAM-Overhead-Aufschlüsselung: Kontextfenster (2–3 GB für 4K Tokens), Batch-Verarbeitung (×4 für Batch=4), Systemoverhead (500 MB–1 GB) und 25–40 % Sicherheitsmarge gesamt.', content: ['**Die Formel berechnet nur Modellgewichte.** Ihre echte VRAM-Nutzung wird höher sein aufgrund mehrerer Faktoren. Budget zusätzlich 25–40 % über dem berechneten Betrag.', 'Kontextfenster (Key-Value-Cache) speichert Gesprächsverlauf während Inferenz. Ein 4K-Token-Kontext verwendet ca. 2–3 GB für ein 7B-Modell.', '📌 **Schlüsselpunkt:** Batch-Verarbeitung erhöht VRAM-Nutzung linear. Jede zusätzliche gleichzeitige Anfrage (bei simultaner Verarbeitung mehrerer Anfragen) nutzt 500 MB–2 GB zusätzlich. Wenn Sie Batch=4 ausführen, multiplizieren Sie Single-Request-VRAM mit 4 und addieren Overhead.', 'Systemoverhead vom Betriebssystem und Inferenz-Engine-Framework (Ollama, vLLM, llama.cpp) reserviert 500 MB–1 GB. Halten Sie immer Sicherheitsmarge bei GPU-Auswahl.'] }, hardwareGuide: { id: 'hardware-fit', title: 'Welches lokale LLM passt zu Ihrer GPU? 2026-Anleitung', content: ['Verwenden Sie den interaktiven Rechner oben zur exakten Passform. Unten sind häufige GPU-Szenarien und empfohlene Modelle.'], items: ['**RTX 3060 (12 GB):** Bestes Modell: Qwen3 8B Q5 (5,7 GB) ✓. Alternative: ein 8B-Modell Q4 (4,9 GB) ✓. Nicht möglich: 32B+ Modelle.', '**RTX 4070 (12 GB):** Bestes Modell: Qwen3 14B Q4 (8,6 GB) ✓. Mit Spielraum: ein 8B-Modell Q5 (5,7 GB) ✓. Nicht möglich: 32B-Modelle.', '**RTX 4070 Ti (12 GB):** Bestes Modell: Qwen3 14B Q5 (10 GB) ✓. Enge Passform: ein 13B-Modell Q4 (8 GB) ✓. Nicht ideal: Batch-Verarbeitung.', '**RTX 4080 (16 GB):** Bestes Modell: Qwen3 14B Q5 (10 GB) ✓ komfortabel. Knapp: Qwen3 14B Q8 (14,9 GB). 32B-Modelle bei Q4 (19,6 GB) brauchen Offloading.', '**RTX 4090 (24 GB):** Bestes Modell: Qwen3 32B Q4 (19,6 GB) ✓. Knapp: 32B bei Q5 (22,8 GB). Mit Offload: Llama 3.3 70B Q4 (43 GB).', '**RTX 5090 (32 GB):** Bestes Modell: ein 32B-Modell bei Q6 (26,4 GB) ✓. Llama 3.3 70B Q4 (43 GB) oder Q3 (34 GB) braucht Offloading.', '**Das Ergebnis liegt über Ihrer Karte?** Sie können [eine GPU mieten, wenn Ihr VRAM nicht reicht](/de/power-local-llm/best-cloud-gpu-providers), statt sofort eine größere Karte zu kaufen.'] }, accuracy: { id: 'accuracy', title: 'Wie genau ist die Formel?', image: '/images/vram-calculator-local-llm-accuracy-de.svg', imageCaption: 'VRAM-Formel-Genauigkeit ±5 %: Abweichung verursacht durch Quantisierungsformat (GGUF vs. GPTQ vs. AWQ), Modellarchitektur (Transformer vs. MoE) und Inferenz-Engine (vLLM vs. llama.cpp vs. Ollama).', content: ['Mit der exakten Parameterzahl liegt die Formel etwa ±5 % an den verglichenen GGUF-Dateigrößen (bartowski-Versionen, 3B bis 70B).', 'Variationsquellen umfassen: verschiedene Quantisierungsformate (GGUF vs. Safetensors vs. AWQ), Modellarchitektur (Transformer vs. Nicht-Transformer) und Inferenz-Engine-spezifische Optimierungen (vLLM, llama.cpp, Ollama).', 'Ab August 2026 behandeln Sie die Formel als Schätzung. Addieren Sie immer 25 % Sicherheitsmarge beim GPU-Kauf, um Kontext-Overhead, Batching und Systemprozesse zu berücksichtigen.'] }, commonMistakes: { id: 'common-mistakes', title: 'Häufige Fehler bei VRAM-Berechnung', image: '/images/vram-calculator-local-llm-mistakes-de.svg', imageCaption: '4 häufige VRAM-Fehler: Kontext-Overhead vergessen (addiert 1,5–3 GB), 70B-Parameter mit 70 GB VRAM verwechseln, Systemoverhead von 1–2 GB ignorieren, GPU exakt bei berechneter Größe kaufen ohne 25 % Marge.', items: ['**Kontext-Overhead vergessen.** Ein 7B-Modell bei Q4 ist 4,3 GB, aber mit 4K-Kontext benötigt es 6–7 GB gesamt.', '**Modellgröße von HuggingFace ohne Quantisierung verwenden.** 70B bedeutet 70 Milliarden Parameter, nicht 70 GB VRAM.', '**Systemoverhead nicht berücksichtigen.** Modelle erhalten nie vollständiges GPU-VRAM. 1–2 GB für OS und Inferenz-Engine reservieren.', '**GPU exakt bei berechneter Größe kaufen.** Kaufen Sie immer 25 % mehr. Berechneter 18 GB-Bedarf = kaufen Sie 24 GB GPU.'] }, regionalContext: { id: 'regional-context', title: 'Überlegungen zur regionalen Bereitstellung', content: ['**Europäische Union (DSGVO):** Bei lokaler Inferenz auf eigener Hardware bleiben Prompts und Ausgaben auf Ihren Systemen; für diesen Schritt entfällt ein Drittlandtransfer. Allein dadurch ist Ihre Verarbeitung aber nicht DSGVO-konform.', '**Deutschland & DACH-Region (BSI-Grundschutz):** Behörden und viele Unternehmen orientieren sich am BSI-Grundschutz. Lokale LLM-Inferenz kann Cloud-Abhängigkeiten verringern; ob die Anforderungen erfüllt sind, muss eine eigene Prüfung des gesamten Informationsverbunds zeigen.', '**Japan (APPI):** Das Gesetz zum Schutz personenbezogener Daten (APPI) erfordert sorgfältige Datenbehandlung. On-Device-LLM-Inferenz reduziert Datentransfer und externe Verarbeitung von Japan. Verwenden Sie diesen Rechner zur Dimensionierung für japanische Unternehmensbereitstellungen.', '**China (Datensicherheitsgesetz):** China regelt Datensicherheit und grenzüberschreitende Datenübermittlungen, unter anderem im Datensicherheitsgesetz von 2021. Lokale Inferenz auf inländischen Servern vermeidet für diesen Schritt die Übermittlung ins Ausland, andere Pflichten bleiben bestehen. Die Formel gilt auch für Deployments mit Modellen wie Qwen3.', 'In allen Regionen geben Sie bei lokaler Inferenz weniger Daten an Dritte weiter als bei Cloud-APIs. Das ersetzt keine Compliance-Prüfung und ist keine Rechtsberatung.'] }, faqSection: { id: 'faq', title: 'FAQ: VRAM und GPU-Anforderungen', faqs: [
            { q: 'Funktioniert die Formel für alle Modelltypen?', a: 'Ja. Die Formel (Modell-Milliarden × effektive Bits) ÷ 8 gilt für alle Transformer-basierten Modelle (Llama, Qwen, Mistral usw.). Nicht-Transformer-Architekturen (RNNs usw.) sind selten und können Anpassungen erfordern.' },
            { q: 'Welche Quantisierung sollte ich verwenden?', a: 'Für die meisten Anwendungsfälle: Q5 bietet die beste Balance (95 % Qualität, 64 % Größenreduktion). Für Consumer-GPUs: Q4 ist Standard (90–95 % Qualität, 69 % Reduktion). Für Produktion: Q8, wenn VRAM verfügbar (99 % Qualität). Vermeiden Sie Q3 und darunter, es sei denn, Sie haben keine andere Wahl. Die Qualitätsprozente sind grobe Faustwerte, keine Messungen.' },
            { q: 'Wie viel System-RAM benötige ich?', a: 'Minimum 16 GB für Offloading. Wenn Sie VRAM-Offloading verwenden (CPU-Spillover), wird System-RAM zum Fallback. Für Batch-Verarbeitung addieren Sie 8–16 GB System-RAM zu den Modell-Offload-Anforderungen. Für Single-User-Chat genügen 16 GB.' },
            { q: 'Beeinflußt die Batch-Größe die VRAM-Berechnung?', a: 'Ja. Die Formel berechnet Single-Request-VRAM. Batch-Größe addiert zusätzliches VRAM linear: jede gleichzeitige Anfrage addiert ~500 MB–2 GB je nach Kontextlänge. Wenn Sie Batch=4 ausführen, addieren Sie 2–8 GB zur berechneten Menge.' },
            { q: 'Kann ich ein 70B-Modell auf einer 12 GB GPU ausführen?', a: 'Nur mit extremer Quantisierung (Q2, sichtbarer Qualitätsverlust) und CPU-Offloading (sehr langsam, 1–3 Tokens/s). Nicht praktisch. Bessere Option: Verwenden Sie ein 13B-Modell bei Q4 (gleiches VRAM, viel schneller und bessere Qualität).' },
            { q: 'Was ist, wenn meine tatsächliche VRAM-Nutzung niedriger als berechnet ist?', a: 'Die Formel erfasst nur die Modellgewichte, der reale Bedarf liegt daher meist höher. Niedrigere Nutzung bedeutet mehr Spielraum für Batch-Verarbeitung, längere Kontexte oder Sicherheitsmarge. Verwenden Sie nvidia-smi zur Messung echter Nutzung, dann benchen Sie Ihr Modell zur Leistungsbestätigung.' },
            { q: 'Muss ich bei der Verwendung lokaler LLMs die DSGVO beachten?', a: 'Ja, sobald personenbezogene Daten verarbeitet werden. Bei lokaler Inferenz auf eigener Hardware bleiben die Daten auf Ihren Systemen, ohne Übertragung an Cloud-APIs. Die übrigen Pflichten wie Rechtsgrundlage, Sicherheitsmaßnahmen und Dokumentation bleiben bestehen; ein Auftragsverarbeitungsvertrag nach Artikel 28 ist nötig, wenn ein Dienstleister in Ihrem Auftrag verarbeitet. Dies ist keine Rechtsberatung.' },
            { q: 'Ist der Einsatz lokaler LLMs für den deutschen Mittelstand geeignet?', a: 'Oft ja. Kleine und mittlere Unternehmen vermeiden wiederkehrende API-Kosten und behalten die Inferenzdaten im Haus. Compliance entsteht dadurch nicht automatisch. Mit diesem VRAM-Rechner lässt sich abschätzen, welche GPU zu den Anforderungen passt; oft genügt eine RTX 4070 Ti (€600–800) für 13B-Modelle. Ob das günstiger ist als ein Cloud-Abo, hängt von der Nutzung ab.' },
            { q: 'Sollte ich eine GPU genau in der berechneten VRAM-Größe kaufen?', a: 'Nein. Kaufen Sie immer 25 % mehr VRAM als berechnet. Wenn Sie 18 GB benötigen, kaufen Sie eine 24 GB GPU. Diese Sicherheitsmarge berücksichtigt Kontextwachstum, Batching und Systemprozesse. Exakte Passungen hinterlassen keinen Spielraum und verursachen Out-of-Memory-Fehler.' },
            { q: 'Was ist die beste GPU für 13B-Modelle im Jahr 2026?', a: 'RTX 4070 Ti (12 GB) für Single-User-Chat bei Q4–Q5. RTX 4080 (16 GB) wenn Sie Q8-Qualität oder Batch-Verarbeitung möchten. M5 Max (36 GB) auf Mac. Alle drei führen Qwen3 14B-Modelle problemlos aus.' },
          ] }, relatedReading: { id: 'related-reading', title: 'Weiterführende Ressourcen', items: ['[Hardware-Anleitung für lokale LLMs](/de/local-llms/local-llm-hardware-guide) -- Vollständige GPU- und CPU-Empfehlungen für Ihr Budget.', '[Beste GPUs für lokale LLMs](/de/local-llms/best-gpus-for-local-llms) -- RTX 4090, 4080, 4070 Ti Benchmarks und Kostenanalyse.', '[70B-Modelle auf 24GB VRAM ausführen](/de/local-llms/run-70b-models-24gb-vram) -- Quantisierungs- und Offloading-Techniken für große Modelle.', '[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) -- Tiefgang in Q4, Q5, Q8-Formate und Qualitäts-Trade-offs.', '[Stromverbrauch lokaler LLMs](/de/local-llms/local-llm-power-consumption) -- Netzteil-, Kühl- und Stromkostenanalyse.', '[Multi-GPU lokale LLMs](/de/local-llms/multi-gpu-local-llms) -- Layer-Splitting und verteilte Inferenz für 70B+ Modelle.', '[Eine GPU mieten, wenn Ihr VRAM nicht reicht](/de/power-local-llm/best-cloud-gpu-providers) -- Mietoptionen, wenn Ihre Karte nicht genug VRAM hat.'] }, sources: { id: 'sources', title: 'Quellen', items: ['[GGUF-Spezifikation](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- ggerganov/ggml-Dokumentation zum quantisierten Dateiformat.', '[Transformers Quantisierungs-Dokumentation](https://huggingface.co/docs/transformers/quantization) -- Hugging Face offizieller Leitfaden zu Quantisierungsmethoden.', '[Ollama-Dokumentation](https://ollama.ai) -- Offizielle Ollama-Anleitungen zur Modellverwaltung.', '[vLLM Performance-Anleitung](https://docs.vllm.ai) -- vLLM Framework Optimierungs-Dokumentation.'] } },
    },
    fr: {
      designSkin: 'hub',
      theme: 'Matériel & Performance',
      title: 'Calculateur VRAM 2026 : Exigences GPU pour LLMs 7B/13B/70B (Q4, Q5, Q8)',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-fr.webp',
      seoTitle: 'Calculateur VRAM 2026 : GPU requis pour LLMs 7B/13B/70B (Q4, Q5, Q8)',
      intro: 'Calculateur VRAM interactif pour LLMs locaux. Entrez la taille du modèle, la quantification, la longueur du contexte et la taille du lot pour calculer les besoins exacts en VRAM GPU. Compatible avec les modèles 1B–405B en FP16, Q8, Q5, Q4. Mis à jour avril 2026 avec analyse RTX 4090, 4080, 3060 et calculs de surcharge.',
      metaDescription: 'Calculateur VRAM interactif : calculez les exigences GPU exactes pour LLMs 7B (4,3 Go Q4), 13B (8 Go Q4), 70B (43 Go Q4). Vérifiez la compatibilité RTX 4090, 4080, 4070 Ti. Quantification Q4/Q5/Q8. Contexte, lot et surcharge système inclus.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      leadAnswerBlock: '**Ce guide explique comment calculer les exigences VRAM exactes pour toute combinaison modèle/matériel. La formule est simple : (Paramètres en milliards × Bits effectifs par poids) ÷ 8 = VRAM requise.**',
      audience: 'Débutants exécutant leur premier LLM local sur matériel grand public',
      readTime: '10 min de lecture',
      educationalLevel: 'Débutant à intermédiaire',
      primaryTerm: 'calculateur VRAM',
schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'Calculateur VRAM pour LLMs locaux : calculez les exigences GPU exactes', description: 'Calculateur VRAM pour LLMs locaux 2026 : utilisez la formule VRAM = (Milliards modèle × Bits quantification) ÷ 8. Exemples RTX 4090, 4080, M5 Max avec surcharge, traitement par lots et données de précision.', author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' }, datePublished: '2026-04-04', dateModified: '2026-12-13', publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' }, proficiencyLevel: 'Débutant', audience: { '@type': 'Audience', audienceType: 'Développeurs, débutants exécutant des LLMs locaux' }, about: [{ '@type': 'Thing', name: 'VRAM' }, { '@type': 'Thing', name: 'Mémoire GPU' }, { '@type': 'Thing', name: 'Modèles Llama' }, { '@type': 'Thing', name: 'Quantification' }], speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] }, url: 'https://www.promptquorum.com/fr/local-llms/vram-calculator-local-llm', inLanguage: 'fr' },
      faqSchema: { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'fr', mainEntity: [{ '@type': 'Question', name: 'La formule fonctionne-t-elle pour tous les types de modèles ?', acceptedAnswer: { '@type': 'Answer', text: "Oui. La formule (Milliards modèle × Bits quantification) ÷ 8 s'applique à tous les modèles basés sur Transformer (Llama, Qwen, Mistral, etc.). Les architectures non-Transformer (RNN, etc.) sont rares et peuvent nécessiter des ajustements." } }, { '@type': 'Question', name: 'Quelle quantification utiliser ?', acceptedAnswer: { '@type': 'Answer', text: 'Pour la plupart des usages : Q5 offre le meilleur équilibre (95 % qualité, 64 % réduction). Pour les GPU grand public : Q4 est standard (90–95 % qualité, 69 % réduction). En production : Q8 si la VRAM le permet (99 % qualité). Évitez Q3 et en dessous sauf nécessité absolue. Les pourcentages de qualité sont des repères approximatifs, pas des mesures.' } }, { '@type': 'Question', name: 'Quelle quantité de RAM système faut-il ?', acceptedAnswer: { '@type': 'Answer', text: '16 Go minimum pour le déchargement. En cas de déchargement VRAM (débordement CPU), la RAM système devient le recours. Pour le traitement par lots, ajoutez 8–16 Go. Pour le chat mono-utilisateur, 16 Go suffisent.' } }, { '@type': 'Question', name: 'La taille du lot affecte-t-elle le calcul VRAM ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui. La formule calcule la VRAM pour une requête unique. La taille du lot ajoute de la VRAM linéairement : chaque requête simultanée ajoute ~500 Mo–2 Go selon le contexte. Avec batch=4, ajoutez 2–8 Go au montant calculé.' } }, { '@type': 'Question', name: 'Puis-je exécuter un modèle 70B sur un GPU 12 Go ?', acceptedAnswer: { '@type': 'Answer', text: "Uniquement avec une quantification extrême (Q2, perte de qualité visible) et déchargement CPU (très lent, 1–3 tokens/s). Peu pratique. Meilleure option : un modèle 13B en Q4 (même VRAM, bien plus rapide et de meilleure qualité)." } }, { '@type': 'Question', name: "Que faire si l'utilisation VRAM réelle est inférieure au calcul ?", acceptedAnswer: { '@type': 'Answer', text: "La formule ne couvre que les poids du modèle : l\'utilisation réelle est donc généralement plus élevée. Une utilisation inférieure signifie plus de marge pour le traitement par lots, des contextes plus longs ou une sécurité accrue. Utilisez nvidia-smi pour mesurer l'utilisation réelle, puis benchmarkez votre modèle." } }] },
      softwareApplicationSchema: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Calculateur VRAM pour LLMs locaux', description: 'Calculateur VRAM interactif pour LLMs locaux. Calculez les exigences GPU exactes pour toute combinaison taille modèle (1B–405B), quantification (FP16, Q8, Q5, Q4, Q3, Q2), longueur contexte (2K–128K tokens) et taille lot (1–8). Inclut vérification compatibilité GPU en temps réel pour RTX 3060/4070/4080/4090 et M5 Max.', applicationCategory: 'UtilityApplication', operatingSystem: 'Web', url: 'https://www.promptquorum.com/fr/local-llms/vram-calculator-local-llm', inLanguage: 'fr', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, creator: { '@type': 'Person', name: 'Hans Kuepper' } },
      howToSchema: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'Comment calculer les exigences VRAM pour les LLMs locaux', description: 'Calculez la VRAM exacte pour tout modèle LLM local avec la formule : (Milliards modèle × Bits quantification) ÷ 8. Inclut contexte, lot et surcharge système.', inLanguage: 'fr', step: [{ '@type': 'HowToStep', position: 1, name: 'Identifiez la taille de votre modèle', text: 'Déterminez le nombre de paramètres en milliards (ex. 7B = 7 milliards, 13B = 13 milliards). Modèles courants : Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.' }, { '@type': 'HowToStep', position: 2, name: 'Choisissez le niveau de quantification', text: 'Sélectionnez les bits : FP16 (100 % qualité, plus grand), Q8 (99 %), Q5 (95 %, équilibre recommandé), Q4 (90–95 %, défaut grand public), Q3 (80–85 %, compression extrême), Q2 (70 %, appareils Edge). Les pourcentages de qualité sont des repères approximatifs, pas des mesures.' }, { '@type': 'HowToStep', position: 3, name: 'Appliquez la formule', text: 'Calculez : VRAM (Go) = (Taille modèle en milliards × Bits quantification) ÷ 8. Exemple : modèle 13B en Q4 = (13 × 4,9) ÷ 8 = 8 Go de poids de modèle de base.' }, { '@type': 'HowToStep', position: 4, name: 'Comptabilisez la surcharge', text: 'Ajoutez la surcharge pour le contexte (1–3 Go pour 4k tokens), le traitement par lots (×taille lot) et le système (1–2 Go). Total = base + surcharge.' }, { '@type': 'HowToStep', position: 5, name: 'Appliquez une marge de sécurité de 25 %', text: 'Multipliez le total par 1.25 pour obtenir la VRAM recommandée. Exemple : 10 Go calculés = achetez un GPU 12–16 Go.' }, { '@type': 'HowToStep', position: 6, name: 'Vérifiez la compatibilité GPU', text: 'Comparez votre VRAM recommandée aux GPU disponibles. RTX 4090 (24 Go), RTX 4080 (16 Go), RTX 4070 Ti (12 Go), RTX 3060 (12 Go), M5 Max (36 Go). Utilisez le calculateur interactif.' }] },
      itemListSchema: { '@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Calculateur VRAM pour LLMs locaux', 'itemListElement': [{ '@type': 'ListItem', 'position': 1, 'name': 'Calculer la VRAM de base', 'description': 'Utilisez la formule : (Paramètres en milliards × Bits effectifs) ÷ 8. Q4 ≈ 4,9 bits, Q8 ≈ 8,5 bits.' }, { '@type': 'ListItem', 'position': 2, 'name': 'Ajouter la surcharge de contexte et de lot', 'description': 'Contexte (4K tokens) : +2–3 Go. Lot : +(taille du lot−1) × 1–2 Go par requête.' }, { '@type': 'ListItem', 'position': 3, 'name': 'Appliquer une marge de sécurité de 25 %', 'description': 'Multipliez le total par 1,25. Exemple : 10 Go calculés → achetez un GPU de 12–16 Go.' }] },
      toc: [
        { label: 'Points clés', anchor: '#key-takeaways' },
        { label: 'Faits rapides', anchor: '#quick-facts' },
        { label: 'En une phrase', anchor: '#in-one-sentence' },
        { label: 'En termes simples', anchor: '#in-plain-terms' },
        { label: 'Formule VRAM', anchor: '#vram-formula' },
        { label: 'Calculateur interactif', anchor: '#interactive-calculator' },
        { label: 'Niveaux de quantification', anchor: '#quantization-levels' },
        { label: 'Tableau de référence rapide', anchor: '#quick-reference' },
        { label: 'Exemples concrets', anchor: '#real-world-examples' },
        { label: 'Quel GPU pour votre modèle ?', anchor: '#hardware-fit' },
        { label: 'Surcharge VRAM cachée', anchor: '#hidden-overhead' },
        { label: 'Précision et marges', anchor: '#accuracy' },
        { label: 'Erreurs courantes', anchor: '#common-mistakes' },
        { label: 'Déploiement régional', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Lectures complémentaires', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: "Le diaporama ci-dessous couvre : formule VRAM (Milliards modèle × Bits quantification) ÷ 8, niveaux de quantification Q2–FP16 avec compromis qualité, tableau de référence rapide (modèles 3B–70B), scénarios GPU réels (RTX 4090, 4080, M5 Max) et conformité régionale (RGPD UE, APPI Japon, loi chinoise sur la sécurité des données). Téléchargez le PDF comme fiche de référence calculateur VRAM.",
      sections: { tldr: { id: 'key-takeaways', isTldr: true, items: ['VRAM = (Taille modèle × Bits quantification) ÷ 8', 'FP16 = 16 bits, Q8 ≈ 8,5, Q5 ≈ 5,7, Q4 ≈ 4,9 bits', 'Exemple : modèle 13B en Q4 = (13 × 4,9) ÷ 8 = 8 Go', 'Ajoutez toujours 25 % de marge pour le contexte, la surcharge système et la sécurité', 'Avec le nombre exact de paramètres, la formule tombe à environ ±5 % des tailles de fichiers GGUF comparées (versions bartowski, de 3B à 70B).'] }, quickFacts: { id: 'quick-facts', title: 'Faits rapides : exigences VRAM par GPU', items: ['**RTX 4090 (24 Go) :** un modèle de 7B en Q4 (4,3 Go), 13B en Q5 (9,3 Go), 70B en Q4 avec déchargement', '**RTX 4080 (16 Go) :** un modèle de 7B en Q4 (4,3 Go), 13B en Q5 (9,3 Go) ; 32B en Q4 (19,6 Go) exige un déchargement', '**RTX 4070 Ti (12 Go) :** un modèle de 7B en Q4 (4,3 Go), 13B en Q5 (9,3 Go avec marge limitée)', '**M5 Max Mac (36 Go unifié) :** un modèle de 13B en FP16 (26 Go), 70B impossible sans quantification extrême', '**Règle empirique :** Prévoyez toujours 25–40 % de VRAM supplémentaire pour le contexte, le traitement par lots et la surcharge système'] }, inOneSentence: { id: 'in-one-sentence', title: 'En une phrase', content: 'La VRAM requise (Go) équivaut aux paramètres du modèle en milliards multipliés par les bits de quantification (16 pour FP16, 8,5 pour Q8, 4,9 pour Q4, etc.), divisés par 8.' }, inPlainTerms: { id: 'in-plain-terms', title: 'En termes simples', content: "Imaginez la VRAM comme un espace de bibliothèque. Les gros livres (modèles avec plus de paramètres comme 70B) occupent plus de place. Les petits livres (quantification Q4) prennent moins de place que les grands (FP16). La formule vous indique exactement combien d'étagères (Go) vous avez besoin. Laissez toujours des étagères libres pour les conversations, les requêtes simultanées et les logiciels système." }, formula: { id: 'vram-formula', title: 'Quelle est la formule VRAM ?', image: '/images/vram-calculator-local-llm-formula-fr.svg', imageCaption: 'Formule VRAM avec 3 exemples de calcul : modèle 7B en Q4 = 4,3 Go, 13B en Q5 = 9,3 Go, 70B en Q8 = 74,4 Go. Ajoutez toujours 25–40 % de marge pour le contexte, le traitement par lots et la surcharge système.', content: ['La formule pour les exigences VRAM est trompeusement simple :', "💡 **Conseil Pro :** Cette formule calcule uniquement les poids du modèle. L'utilisation réelle de VRAM est 25–40 % plus élevée en raison du contexte, du traitement par lots et de la surcharge système. Ajoutez toujours une marge de sécurité.", 'Il s\'agit des bits effectifs par poids dans les fichiers GGUF, pas du chiffre du nom : Q8 ≈ 8,5, Q6 ≈ 6,6, Q5 ≈ 5,7, Q4 ≈ 4,9, Q3 ≈ 3,9, Q2 ≈ 3,1, FP16 = 16.'], codeBlock: 'VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8\n\nExample:\n- 7B model at Q4 quantization\n- (7 × 4,9) ÷ 8 = 4,3 GB\n\n- 13B model at Q5 quantization\n- (13 × 5,7) ÷ 8 = 9,26 GB\n\n- 70B model at Q8 quantization\n- (70 × 8,5) ÷ 8 = 74,4 GB', codeLanguage: 'bash' }, calculator: { id: 'interactive-calculator', title: 'Calculateur VRAM interactif', content: 'Utilisez ce calculateur pour calculer les exigences VRAM exactes pour toute combinaison de modèle, quantification, contexte et taille de lot. Sélectionnez votre configuration et voyez quels GPU sont compatibles.', component: 'VramCalculator' }, quantization: { id: 'quantization-levels', title: 'Que signifient les niveaux de quantification ?', image: '/images/vram-calculator-local-llm-quant-levels-fr.svg', imageCaption: 'Comparaison des niveaux de quantification : FP16 (100 % qualité), Q8 (99 %), Q5 (95 %, recommandé), Q4 (90–95 %), Q3 (80–85 %), Q2 (70 %). Q5 réduit un modèle 7B de 14 Go à 5 Go avec seulement 5 % de perte qualité. Les pourcentages de qualité sont des repères approximatifs, pas des mesures.', content: "🔍 **Insight clé :** La quantification échange la taille de fichier contre la qualité. Q5 est le meilleur compromis (95 % qualité, 64 % plus petit). Q4 est acceptable pour la plupart. Q3 et en dessous uniquement pour les appareils Edge ou quand la VRAM est critiquement limitée. Les pourcentages de qualité sont des repères approximatifs, pas des mesures.", rows: [{ 'Quantification': 'FP16 (16-bit)', 'Réduction taille': 'Aucune (base)', 'Qualité': '100 % (parfaite)', 'Vitesse': 'Base', "Cas d'usage": 'Recherche, fine-tuning' }, { 'Quantification': 'Q8 (8-bit)', 'Réduction taille': '47 %', 'Qualité': '99 % (imperceptible)', 'Vitesse': 'Base', "Cas d'usage": 'Production, serveurs locaux' }, { 'Quantification': 'Q6 (6-bit)', 'Réduction taille': '59 %', 'Qualité': '99 % (négligeable)', 'Vitesse': 'Base', "Cas d'usage": 'Usage équilibré' }, { 'Quantification': 'Q5 (5-bit)', 'Réduction taille': '64 %', 'Qualité': '95 % (perte mineure)', 'Vitesse': 'Base', "Cas d'usage": 'Bonne compression, grand public' }, { 'Quantification': 'Q4 (4-bit)', 'Réduction taille': '69 %', 'Qualité': '90–95 % (acceptable)', 'Vitesse': 'Base', "Cas d'usage": 'Compression maximale' }, { 'Quantification': 'Q3 (3-bit)', 'Réduction taille': '76 %', 'Qualité': '80–85 % (perte notable)', 'Vitesse': 'Plus rapide', "Cas d'usage": 'Compression extrême, CPU' }, { 'Quantification': 'Q2 (2-bit)', 'Réduction taille': '76 %', 'Qualité': '70 % (perte visible)', 'Vitesse': 'Le plus rapide', "Cas d'usage": 'Petits modèles, appareils Edge' }], columns: ['Quantification', 'Réduction taille', 'Qualité', 'Vitesse', "Cas d'usage"] }, quickRef: { id: 'quick-reference', title: 'Tableau de référence rapide : VRAM par modèle et quantification', image: '/images/vram-calculator-local-llm-quick-ref-fr.svg', imageCaption: 'Matrice de référence VRAM rapide : modèles 3B à 70B en FP16, Q8, Q5 et Q4. Vert = compatible GPU 12 Go. Orange = nécessite 16–24 Go. Rouge = nécessite 40+ Go ou multi-GPU.', rows: [{ 'Modèle': '3B', 'FP16': '6 Go', 'Q8': '3,2 Go', 'Q5': '2,1 Go', 'Q4': '1,8 Go' }, { 'Modèle': '7B', 'FP16': '14 Go', 'Q8': '7,4 Go', 'Q5': '5 Go', 'Q4': '4,3 Go' }, { 'Modèle': '13B', 'FP16': '26 Go', 'Q8': '13,8 Go', 'Q5': '9,3 Go', 'Q4': '8 Go' }, { 'Modèle': '32B', 'FP16': '64 Go', 'Q8': '34 Go', 'Q5': '22,8 Go', 'Q4': '19,6 Go' }, { 'Modèle': '70B', 'FP16': '140 Go', 'Q8': '74,4 Go', 'Q5': '49,9 Go', 'Q4': '43 Go' }], columns: ['Modèle', 'FP16', 'Q8', 'Q5', 'Q4'] }, realWorld: { id: 'real-world-examples', title: 'Exemples concrets', image: '/images/vram-calculator-local-llm-gpu-scenarios-fr.svg', imageCaption: 'Scénarios GPU réels : RTX 4090 (24 Go), RTX 4080 (16 Go), RTX 4070 Ti (12 Go), M5 Max Mac (36 Go) et RTX 3060 (12 Go) — quels modèles Llama 3.3 chacun peut exécuter à différents niveaux de quantification.', content: ['Calculs VRAM pratiques pour les scénarios courants :', '⚠️ **Avertissement :** Ces calculs concernent uniquement les poids du modèle. Ajoutez 25–40 % pour le contexte, le traitement par lots et la surcharge système. Exemple : 13B Q5 = 9,3 Go modèle + 2–3 Go surcharge = 11–12 Go réels.'], items: ['**RTX 4070 Ti (12 Go)** : un modèle de 7B en Q4 = 4,3 Go ✓ (large marge). un modèle de 13B en Q5 = 9,3 Go ✓ (serré, mais fonctionne sans contexte/lots).', '**RTX 4090 (24 Go)** : Llama 3.3 70B en Q5 = 49,9 Go ✗ (trop grand). Llama 3.3 70B en Q4 = 43 Go ✗ (toujours trop grand). Llama 3.3 70B en Q4 avec déchargement = fonctionne (lent, 3–5 tok/s).', '**M5 Max Mac (36 Go)** : un modèle de 13B en FP16 = 26 Go ✓ (fonctionne). Un modèle 70B n\'est pas praticable : le fichier GGUF Q2_K pèse déjà environ 26,4 Go sans le contexte, avec une perte de qualité visible.'] }, overhead: { id: 'hidden-overhead', title: 'Quelle surcharge VRAM cachée prendre en compte ?', image: '/images/vram-calculator-local-llm-overhead-fr.svg', imageCaption: 'Décomposition de la surcharge VRAM cachée : fenêtre de contexte (2–3 Go pour 4k tokens), traitement par lots (×4 pour batch=4), surcharge système (500 Mo–1 Go) et marge totale 25–40 %.', content: ['**La formule calcule uniquement les poids du modèle.** Votre utilisation VRAM réelle sera plus élevée en raison de plusieurs facteurs. Prévoyez 25–40 % supplémentaires.', "La fenêtre de contexte (cache clé-valeur) stocke l'historique de conversation pendant l'inférence. Un contexte de 4k tokens utilise environ 2–3 Go pour un modèle 7B.", '📌 **Point clé :** Le traitement par lots augmente la VRAM linéairement. Chaque requête simultanée supplémentaire utilise 500 Mo–2 Go. Avec batch=4, multipliez la VRAM par requête unique par 4 et ajoutez la surcharge.', "La surcharge système du système d'exploitation et du framework d'inférence (Ollama, vLLM, llama.cpp) réserve 500 Mo–1 Go. Maintenez toujours une marge de sécurité."] }, hardwareGuide: { id: 'hardware-fit', title: 'Quel LLM local pour votre GPU ? Guide 2026', content: ['Utilisez le calculateur interactif ci-dessus pour une compatibilité exacte. Voici les scénarios GPU courants et les modèles recommandés.'], items: ['**RTX 3060 (12 Go) :** Meilleur modèle : Qwen3 8B Q5 (5,7 Go) ✓. Alternative : un modèle de 8B Q4 (4,9 Go) ✓. Impossible : modèles 32B+.', '**RTX 4070 (12 Go) :** Meilleur modèle : Qwen3 14B Q4 (8,6 Go) ✓. Avec marge : un modèle de 8B Q5 (5,7 Go) ✓. Impossible : modèles 32B.', '**RTX 4070 Ti (12 Go) :** Meilleur modèle : Qwen3 14B Q5 (10 Go) ✓. Serré : un modèle de 13B Q4 (8 Go) ✓. Non idéal : traitement par lots.', '**RTX 4080 (16 Go) :** Meilleur modèle : Qwen3 14B Q5 (10 Go) ✓ confortable. Serré : Qwen3 14B Q8 (14,9 Go). Les modèles 32B en Q4 (19,6 Go) exigent un déchargement.', '**RTX 4090 (24 Go) :** Meilleur modèle : Qwen3 32B Q4 (19,6 Go) ✓. Serré : 32B en Q5 (22,8 Go). Avec déchargement : Llama 3.3 70B Q4 (43 Go).', '**RTX 5090 (32 Go) :** Meilleur modèle : un 32B en Q6 (26,4 Go) ✓. Llama 3.3 70B en Q4 (43 Go) ou Q3 (34 Go) exige un déchargement.', '**Le résultat dépasse votre carte ?** Vous pouvez [louer un GPU quand votre VRAM ne suffit pas](/fr/power-local-llm/best-cloud-gpu-providers) plutôt que d\'acheter tout de suite une carte plus grande.'] }, accuracy: { id: 'accuracy', title: 'Quelle est la précision de la formule ?', image: '/images/vram-calculator-local-llm-accuracy-fr.svg', imageCaption: 'Précision formule VRAM ±5 % : variation causée par le format de quantification (GGUF vs GPTQ vs AWQ), architecture du modèle (Transformer vs MoE) et moteur d\'inférence (vLLM vs llama.cpp vs Ollama).', content: ['Avec le nombre exact de paramètres, la formule tombe à environ ±5 % des tailles de fichiers GGUF comparées (versions bartowski, de 3B à 70B).', 'Les sources de variation comprennent : différents formats de quantification (GGUF vs safetensors vs AWQ), architecture du modèle (Transformer vs non-Transformer) et optimisations spécifiques au moteur d\'inférence (vLLM, llama.cpp, Ollama).', 'En avril 2026, traitez la formule comme une estimation. Ajoutez toujours 25 % de marge lors de l\'achat de GPU pour tenir compte de la surcharge de contexte, du traitement par lots et des processus système.'] }, commonMistakes: { id: 'common-mistakes', title: 'Erreurs courantes dans le calcul VRAM', image: '/images/vram-calculator-local-llm-mistakes-fr.svg', imageCaption: '4 erreurs VRAM courantes : oublier la surcharge de contexte (ajoute 1.5–3 Go), confondre 70B paramètres avec 70 Go VRAM, ignorer 1–2 Go de surcharge système, acheter un GPU exactement à la taille calculée sans marge de 25 %.', items: ['**Oublier la surcharge de contexte.** Un modèle 7B en Q4 fait 4,3 Go, mais avec 4k contexte, il nécessite 5–6 Go au total.', '**Utiliser la taille du modèle HuggingFace sans considérer la quantification.** 70B signifie 70 milliards de paramètres, pas 70 Go VRAM.', "**Ne pas tenir compte de la surcharge système.** Les modèles n'obtiennent jamais toute la VRAM GPU. Réservez 1–2 Go pour l'OS et le moteur d'inférence.", '**Acheter un GPU exactement à la taille calculée.** Achetez toujours 25 % de plus. Un besoin calculé de 18 Go = prenez un GPU 24 Go.'] }, regionalContext: { id: 'regional-context', title: 'Considérations de déploiement régional', content: ['**Union européenne (RGPD) :** avec l\'inférence locale sur votre matériel, les prompts et les réponses restent sur vos systèmes, sans transfert hors UE pour cette étape. Cela ne rend pas à lui seul votre traitement conforme au RGPD.', "**Japon (APPI) :** La loi sur la protection des informations personnelles (APPI) exige un traitement rigoureux des données. L'inférence LLM sur appareil réduit les transferts et traitements de données en dehors du Japon. Utilisez ce calculateur pour dimensionner les systèmes pour les déploiements d'entreprise japonais.", '**Chine (Loi sur la sécurité des données) :** la Chine encadre la sécurité des données et les transferts transfrontaliers, notamment par la loi de 2021. L\'inférence locale sur des serveurs nationaux évite l\'envoi à l\'étranger pour cette étape, mais d\'autres obligations demeurent.', 'Dans toutes les régions, l\'inférence locale réduit les données transmises à des tiers par rapport aux API cloud. Elle ne remplace pas une analyse de conformité, et ceci n\'est pas un conseil juridique.'] }, faqSection: { id: 'faq', title: 'FAQ : VRAM et exigences GPU', faqs: [{ q: 'La formule fonctionne-t-elle pour tous les types de modèles ?', a: "Oui. La formule (Milliards modèle × Bits quantification) ÷ 8 s'applique à tous les modèles basés sur Transformer (Llama, Qwen, Mistral, etc.). Les architectures non-Transformer (RNN, etc.) sont rares et peuvent nécessiter des ajustements." }, { q: 'Quelle quantification utiliser ?', a: "Pour la plupart des usages : Q5 offre le meilleur équilibre (95 % qualité, 64 % réduction). Pour les GPU grand public : Q4 est standard (90–95 % qualité, 69 % réduction). En production : Q8 si la VRAM le permet (99 % qualité). Évitez Q3 et en dessous sauf nécessité absolue. Les pourcentages de qualité sont des repères approximatifs, pas des mesures." }, { q: 'Quelle quantité de RAM système faut-il ?', a: "16 Go minimum pour le déchargement. En cas de déchargement VRAM (débordement CPU), la RAM système devient le recours. Pour le traitement par lots, ajoutez 8–16 Go. Pour le chat mono-utilisateur, 16 Go suffisent." }, { q: 'La taille du lot affecte-t-elle le calcul VRAM ?', a: "Oui. La formule calcule la VRAM pour une requête unique. La taille du lot ajoute de la VRAM linéairement : chaque requête simultanée ajoute ~500 Mo–2 Go selon le contexte. Avec batch=4, ajoutez 2–8 Go." }, { q: 'Puis-je exécuter un modèle 70B sur un GPU 12 Go ?', a: "Uniquement avec une quantification extrême (Q2, perte de qualité visible) et déchargement CPU (très lent, 1–3 tokens/s). Peu pratique. Meilleure option : un modèle 13B en Q4 (même VRAM, bien plus rapide et de meilleure qualité)." }, { q: "Que faire si l'utilisation VRAM réelle est inférieure au calcul ?", a: "La formule ne couvre que les poids du modèle : l\'utilisation réelle est donc généralement plus élevée. Une utilisation inférieure signifie plus de marge pour le traitement par lots, des contextes plus longs ou une sécurité accrue. Utilisez nvidia-smi pour mesurer l'utilisation réelle, puis benchmarkez." }] }, relatedReading: { id: 'related-reading', title: 'Lectures complémentaires', items: ['[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) -- Recommandations GPU et CPU complètes selon votre budget.', '[Meilleurs GPU pour LLMs locaux](/fr/local-llms/best-gpus-for-local-llms) -- Benchmarks et analyse coût RTX 4090, 4080, 4070 Ti.', '[Exécuter modèles 70B sur 24 Go VRAM](/fr/local-llms/run-70b-models-24gb-vram) -- Techniques de quantification et déchargement pour grands modèles.', '[Quantification LLM expliquée](/fr/local-llms/llm-quantization-explained) -- Approfondissement des formats Q4, Q5, Q8 et compromis qualité.', '[Consommation énergie LLMs locaux](/fr/local-llms/local-llm-power-consumption) -- Analyse alimentation, refroidissement et coût électricité.', '[LLMs locaux multi-GPU](/fr/local-llms/multi-gpu-local-llms) -- Découpage de couches et inférence distribuée pour modèles 70B+.', '[Louer un GPU quand votre VRAM ne suffit pas](/fr/power-local-llm/best-cloud-gpu-providers) -- Options de location quand votre carte manque de VRAM.'] }, sources: { id: 'sources', title: 'Sources', items: ['[Spécification GGUF](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- Documentation ggerganov/ggml sur le format de fichier quantifié.', '[Documentation Quantification Transformers](https://huggingface.co/docs/transformers/quantization) -- Guide officiel Hugging Face sur les méthodes de quantification.', '[Documentation Ollama](https://ollama.ai) -- Guides officiels Ollama pour la gestion des modèles.', "[Guide Performance vLLM](https://docs.vllm.ai) -- Documentation d'optimisation du framework vLLM."] } },
    },
    ja: {
      designSkin: 'hub',
      theme: 'ハードウェアとパフォーマンス',
      title: 'VRAMカリキュレーター2026：7B/13B/70B LLMのGPU要件（Q4、Q5、Q8）',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-ja.webp',
      seoTitle: 'VRAMカリキュレーター2026：7B/13B/70B LLMのGPU要件（Q4、Q5、Q8）',
      intro: 'ローカルLLM向けインタラクティブVRAMカリキュレーター。モデルサイズ、量子化、コンテキスト長、バッチサイズを入力して、GPU VRAMの正確な必要量を計算します。1B〜405BモデルのFP16、Q8、Q5、Q4量子化に対応。2026年4月更新：RTX 4090、4080、3060の適合分析とオーバーヘッド計算を含む。',
      metaDescription: 'インタラクティブVRAMカリキュレーター：7B（Q4で4.3 GB）、13B（Q4で8 GB）、70B（Q4で43 GB）LLMの正確なGPU要件を計算。RTX 4090、4080、4070 Tiの適合確認。Q4/Q5/Q8量子化。コンテキスト、バッチ、システムオーバーヘッドを含む。',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      leadAnswerBlock: '**このガイドでは、任意のモデルとハードウェアの組み合わせに対して正確なVRAM要件を計算する方法を説明します。計算式はシンプルです：（パラメータ数（十億）× 重みあたりの実効ビット数）÷ 8 = 必要VRAM。**',
      audience: 'コンシューマーハードウェアで初めてローカルLLMを実行する初心者',
      readTime: '10分で読める',
      educationalLevel: 'Beginner to Intermediate',
      primaryTerm: 'VRAMカリキュレーター',
schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'ローカルLLM向けVRAMカリキュレーター：正確なGPU要件の計算',
        description: 'ローカルLLM向けVRAMカリキュレーター2026：VRAM = （モデルの十億パラメータ × 実効ビット数）÷ 8の計算式を使用。RTX 4090、4080、M5 Maxの例と、オーバーヘッド、バッチ処理、精度データを含む。',
        author: {
          '@type': 'Organization',
          name: 'PromptQuorum'
        },
        datePublished: '2026-04-04',
        dateModified: '2026-12-13',
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com'
        },
        proficiencyLevel: '初心者',
        audience: {
          '@type': 'Audience',
          audienceType: 'ローカルLLMを実行する開発者・初心者'
        },
        about: [
          { '@type': 'Thing', name: 'VRAM' },
          { '@type': 'Thing', name: 'GPUメモリ' },
          { '@type': 'Thing', name: 'Llamaモデル' },
          { '@type': 'Thing', name: '量子化' }
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        },
        url: 'https://www.promptquorum.com/ja/local-llms/vram-calculator-local-llm',
        inLanguage: 'ja'
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'ja',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'この計算式はすべてのモデルタイプに対応していますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。計算式（モデルの十億パラメータ × 実効ビット数）÷ 8は、すべてのTransformerベースのモデル（Llama、Qwen、Mistralなど）に適用されます。非Transformerアーキテクチャ（RNNなど）はまれで、調整が必要な場合があります。',
            },
          },
          {
            '@type': 'Question',
            'name': 'どの量子化レベルを使用すべきですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'ほとんどの用途：Q5が最適なバランスを提供します（品質95%、サイズ64%削減）。コンシューマーGPU：Q4が標準です（品質90〜95%、75%削減）。本番環境：VRAMが許せばQ8（品質99%）。選択肢がない限り、Q3以下は避けてください。品質の％は大まかな目安であり、測定値ではありません。',
            },
          },
          {
            '@type': 'Question',
            'name': 'システムRAMはどのくらい必要ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'オフロードには最低16 GB。VRAMオフロード（CPUスピルオーバー）を使用する場合、システムRAMがフォールバックになります。バッチ処理には、モデルオフロード要件を超えて8〜16 GBのシステムRAMを追加してください。単一ユーザーチャットには16 GBで十分です。',
            },
          },
          {
            '@type': 'Question',
            'name': 'バッチサイズはVRAM計算に影響しますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。計算式は単一リクエストのVRAMを計算します。バッチサイズはVRAMを線形的に追加します：各同時リクエストがコンテキスト長に応じて約500 MB〜2 GBを追加します。batch=4を実行する場合、計算量に2〜8 GBを追加してください。',
            },
          },
          {
            '@type': 'Question',
            'name': '12 GB GPUで70Bモデルを実行できますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '極端な量子化（Q2、目に見える品質低下）とCPUオフロード（非常に遅い、毎秒1〜3トークン）を使用した場合のみ可能です。実用的ではありません。より良い選択肢：Q4の13Bモデルを使用してください（同じVRAM、はるかに高速で品質も優れています）。',
            },
          },
          {
            '@type': 'Question',
            'name': '実際のVRAM使用量が計算値より低い場合はどうなりますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '計算式はモデルウェイトのみを対象とするため、実際の使用量は通常それより多くなります。実際の使用量が低い場合は、バッチ処理、より長いコンテキスト、またはセーフティマージンのためのヘッドルームが増えます。nvidia-smiを使用して実際の使用量を測定し、モデルをベンチマークしてパフォーマンスを確認してください。',
            },
          },
          {
            '@type': 'Question',
            'name': '計算されたVRAMサイズぴったりのGPUを購入すべきですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ。常に計算値より25%多いVRAMを購入してください。18 GBが必要な場合は、24 GB GPUを購入してください。このセーフティマージンは、コンテキストの増加、バッチ処理、システムプロセスを考慮します。ぴったりサイズの購入はヘッドルームがなく、メモリ不足エラーを引き起こします。',
            },
          },
          {
            '@type': 'Question',
            'name': '2026年に13Bモデルに最適なGPUはどれですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Q4〜Q5での単一ユーザーチャットにはRTX 4070 Ti（12 GB）。Q8品質またはバッチ処理が必要な場合はRTX 4080（16 GB）。Macを使用している場合はM5 Max（36 GB）。3つともQwen3 14Bモデルを快適に実行できます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'RTX 4090で70Bモデルを実行できますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Q4量子化（43 GB）＋CPUオフロード（遅い、毎秒3〜5トークン）でのみ可能で、実用的ではありません。より良いアプローチ：RTX 4090でQ5の32Bモデル（22.8 GB）を使用して高速・高品質な応答を得る。または、オフロードなしでQ4の70Bを実行するためにRTX 5090（32 GB）にアップグレードする。',
            },
          },
        ]
      },
      softwareApplicationSchema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'ローカルLLM向けVRAMカリキュレーター',
        description: 'ローカルLLM向けインタラクティブVRAMカリキュレーター。モデルサイズ（1B〜405B）、量子化（FP16、Q8、Q5、Q4、Q3、Q2）、コンテキスト長（2K〜128Kトークン）、バッチサイズ（1〜8）の任意の組み合わせに対して正確なGPU VRAM要件を計算。RTX 3060/4070/4080/4090およびM5 Maxのリアルタイムな互換性チェックを含む。',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Web',
        url: 'https://www.promptquorum.com/ja/local-llms/vram-calculator-local-llm',
        inLanguage: 'ja',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        creator: {
          '@type': 'Organization',
          name: 'PromptQuorum'
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'ローカルLLMのVRAM要件を計算する方法',
        description: '計算式（モデルの十億パラメータ × 実効ビット数）÷ 8を使用して、任意のローカルLLMモデルに必要な正確なVRAMを計算します。コンテキスト、バッチ、システムオーバーヘッドを含む。',
        inLanguage: 'ja',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'モデルサイズを特定する', text: 'パラメータ数を十億単位で確認します（例：7B = 70億パラメータ、13B = 130億）。一般的なモデル：Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B。' },
          { '@type': 'HowToStep', position: 2, name: '量子化レベルを選択する', text: '量子化ビット数を選択します：FP16（品質100%、最大）、Q8（99%）、Q5（95%、推奨バランス）、Q4（90〜95%、コンシューマー標準）、Q3（80〜85%、極端な圧縮）、Q2（70%、エッジデバイス）。品質の％は大まかな目安であり、測定値ではありません。' },
          { '@type': 'HowToStep', position: 3, name: '計算式を適用する', text: '計算：VRAM（GB）=（十億単位のモデルサイズ × 実効ビット数）÷ 8。例：Q4での13Bモデル = （13 × 4）÷ 8 = 8 GBの基本モデルウェイト。' },
          { '@type': 'HowToStep', position: 4, name: 'オーバーヘッドを考慮する', text: 'コンテキスト（4kトークンで1〜3 GB）、バッチ処理（×バッチサイズ）、システム（1〜2 GB）のオーバーヘッドを追加します。合計 = 基本 + オーバーヘッド。' },
          { '@type': 'HowToStep', position: 5, name: '25%のセーフティマージンを適用する', text: '合計を1.25倍して推奨VRAMを取得します。例：10 GBの計算 = 12〜16 GB GPUを購入。これにより実行時の変動とヘッドルームが考慮されます。' },
          { '@type': 'HowToStep', position: 6, name: 'GPU互換性を確認する', text: '推奨VRAMと利用可能なGPUを比較します。RTX 4090（24 GB）、RTX 4080（16 GB）、RTX 4070 Ti（12 GB）、RTX 3060（12 GB）、M5 Max（36 GB）。インタラクティブカリキュレーターをリアルタイムマッチングに使用してください。' }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'ローカルLLM向けVRAM計算機',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': '基本VRAMを計算する', 'description': '計算式を使用：（パラメータ数（十億単位）× 実効ビット数）÷ 8。Q4 ≈ 4.9ビット、Q8 ≈ 8.5ビット。' },
          { '@type': 'ListItem', 'position': 2, 'name': 'コンテキストとバッチのオーバーヘッドを加算する', 'description': 'コンテキスト（4kトークン）：+2〜3 GB。バッチ：リクエストごとに+（バッチサイズ−1）× 1〜2 GB。' },
          { '@type': 'ListItem', 'position': 3, 'name': '25%のセーフティマージンを適用する', 'description': '合計を1.25倍します。例：10 GBの計算結果 → 12〜16 GBのGPUを購入してください。' },
        ]
      },
      toc: [
        { label: '重要ポイント', anchor: '#key-takeaways' },
        { label: 'クイックファクト', anchor: '#quick-facts' },
        { label: '一文で', anchor: '#in-one-sentence' },
        { label: 'わかりやすく言うと', anchor: '#in-plain-terms' },
        { label: 'VRAM計算式', anchor: '#vram-formula' },
        { label: 'インタラクティブカリキュレーター', anchor: '#interactive-calculator' },
        { label: '量子化レベルの解説', anchor: '#quantization-levels' },
        { label: 'クイックリファレンステーブル', anchor: '#quick-reference' },
        { label: '実際の使用例', anchor: '#real-world-examples' },
        { label: 'お使いのGPUに合うモデルは？', anchor: '#hardware-fit' },
        { label: '隠れたVRAMオーバーヘッド', anchor: '#hidden-overhead' },
        { label: '精度とマージン', anchor: '#accuracy' },
        { label: 'よくある間違い', anchor: '#common-mistakes' },
        { label: '地域別デプロイ', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: '関連読み物', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: '下のスライドデッキでは以下を解説します：VRAM計算式（モデルの十億パラメータ × 実効ビット数）÷ 8、Q2〜FP16の量子化レベルと品質トレードオフ、クイックリファレンステーブル（3B〜70Bモデル）、実際のGPUシナリオ（RTX 4090、4080、M5 Max）、地域別コンプライアンス（EU GDPR、日本APPI、中国データセキュリティ法）。VRAMカリキュレーターリファレンスカードとしてPDFをダウンロードしてください。',
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          items: [
            'VRAM = （モデルサイズ × 実効ビット数）÷ 8',
            'FP16 = 16ビット、Q8 ≈ 8.5、Q5 ≈ 5.7、Q4 ≈ 4.9ビット',
            '例：Q4の13Bモデル = （13 × 4）÷ 8 = 8 GB',
            'コンテキスト、システムオーバーヘッド、セーフティマージンのために常に25%のバッファーを追加する',
            '正確なパラメータ数を使うと、比較したGGUFファイルサイズ（bartowski版、3B〜70B）に対して約±5%以内に収まります。',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: 'クイックファクト：GPUごとのVRAM要件',
          items: [
            '**RTX 4090（24 GB）：** 7Bモデル（Q4で4.3 GB）、13B（Q5で9.3 GB）、70B（Q4でオフロードあり）',
            '**RTX 4080（16 GB）：** 7Bモデル（Q4で4.3 GB）、13B（Q5で9.3 GB）。32B（Q4で19.6 GB）はオフロードが必要',
            '**RTX 4070 Ti（12 GB）：** 7Bモデル（Q4で4.3 GB）、13B（Q5で9.3 GB、ギリギリ）',
            '**M5 Max Mac（36 GB統合）：** 13Bモデル（FP16で26 GB）、70Bは極端な量子化なしでは不可能',
            '**経験則：** コンテキスト、バッチ処理、システムオーバーヘッドのために計算結果より常に25〜40%多くVRAMを確保する',
          ],
        },
        inOneSentence: {
          id: 'in-one-sentence',
          title: '一文で',
          content: '必要なVRAM（GB）は、モデルパラメータ（十億単位）に量子化ビット数（FP16は16、Q8は8.5、Q4は4.9など）を掛けて8で割った値です。',
        },
        inPlainTerms: {
          id: 'in-plain-terms',
          title: 'わかりやすく言うと',
          content: 'VRAMを本棚のスペースと考えてください。大きな本（70Bなど多くのパラメータを持つモデル）はより多くのスペースを必要とします。小さな本（Q4量子化）は大きな本（FP16）よりも少ないスペースで済みます。計算式は必要な「棚の数」（GB）を正確に教えてくれます。会話、複数の同時リクエスト、システムソフトウェアのために、常に余裕の棚を確保しておいてください。',
        },
        formula: {
          id: 'vram-formula',
          title: 'VRAM計算式とは？',
          image: '/images/vram-calculator-local-llm-formula-en.svg',
          imageCaption: 'VRAM計算式と3つの計算例：7BモデルのQ4 = 4.3 GB、13BのQ5 = 9.3 GB、70BのQ8 = 74.4 GB。コンテキスト、バッチ処理、システムオーバーヘッドのために常に25〜40%のバッファーを追加してください。',
          content: [
            'VRAM要件の計算式は驚くほどシンプルです：',
            '💡 **プロのヒント：** この計算式はモデルウェイトのみを計算します。コンテキスト、バッチ処理、システムオーバーヘッドにより、実際のVRAM使用量は25〜40%多くなります。常にセーフティマージンを追加してください。', 'ここでのビット数は名前の数字ではなく、GGUFファイルの重み1個あたりの実効ビット数です：Q8 ≈ 8.5、Q6 ≈ 6.6、Q5 ≈ 5.7、Q4 ≈ 4.9、Q3 ≈ 3.9、Q2 ≈ 3.1、FP16 = 16。',
          ],
          codeBlock: 'VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8\n\nExample:\n- 7B model at Q4 quantization\n- (7 × 4.9) ÷ 8 = 4.3 GB\n\n- 13B model at Q5 quantization\n- (13 × 5.7) ÷ 8 = 9.26 GB\n\n- 70B model at Q8 quantization\n- (70 × 8.5) ÷ 8 = 74.4 GB',
          codeLanguage: 'bash',
        },
        calculator: {
          id: 'interactive-calculator',
          title: 'インタラクティブVRAMカリキュレーター',
          content: 'このカリキュレーターを使用して、モデル、量子化、コンテキスト、バッチサイズの任意の組み合わせに対する正確なVRAM要件を計算してください。設定を選択して、どのGPUが適合するかを確認します。',
          component: 'VramCalculator',
        },
        quantization: {
          id: 'quantization-levels',
          title: '量子化レベルの意味は？',
          image: '/images/vram-calculator-local-llm-quant-levels-en.svg',
          imageCaption: '量子化レベルの比較：FP16（品質100%）、Q8（99%）、Q5（95%、推奨）、Q4（90〜95%）、Q3（80〜85%）、Q2（70%）。Q5は7Bモデルを14 GBから5 GBに削減し、品質損失はわずか5%です。品質の％は大まかな目安であり、測定値ではありません。',
          content: '🔍 **重要なインサイト：** 量子化はファイルサイズと品質をトレードオフします。Q5がスイートスポットです（品質95%、64%小さい）。Q4はほとんどのユーザーに許容範囲内です。Q3以下はエッジデバイスまたはVRAMが著しく制限されている場合のみ。品質の％は大まかな目安であり、測定値ではありません。',
          rows: [
            { '量子化': 'FP16（16ビット）', 'サイズ削減': 'なし（ベースライン）', '品質': '100%（完璧）', '速度': 'ベースライン', '用途': '研究、ファインチューニング' },
            { '量子化': 'Q8（8ビット）', 'サイズ削減': '50%', '品質': '99%（識別不可能）', '速度': 'ベースライン', '用途': '本番環境、ローカルサーバー' },
            { '量子化': 'Q6（6ビット）', 'サイズ削減': '59%', '品質': '99%（無視できる）', '速度': 'ベースライン', '用途': 'バランスの取れた使用' },
            { '量子化': 'Q5（5ビット）', 'サイズ削減': '64%', '品質': '95%（わずかな損失）', '速度': 'ベースライン', '用途': '良好な圧縮、コンシューマー' },
            { '量子化': 'Q4（4ビット）', 'サイズ削減': '75%', '品質': '90〜95%（許容範囲）', '速度': 'ベースライン', '用途': '最大圧縮' },
            { '量子化': 'Q3（3ビット）', 'サイズ削減': '76%', '品質': '80〜85%（顕著な損失）', '速度': '高速', '用途': '極端な圧縮、CPU' },
            { '量子化': 'Q2（2ビット）', 'サイズ削減': '76%', '品質': '70%（目に見える損失）', '速度': '最速', '用途': '小型モデル、エッジデバイス' },
          ],
          columns: ['量子化', 'サイズ削減', '品質', '速度', '用途'],
        },
        quickRef: {
          id: 'quick-reference',
          title: 'クイックリファレンステーブル：モデルと量子化別のVRAM',
          image: '/images/vram-calculator-local-llm-quick-ref-en.svg',
          imageCaption: 'VRAMクイックリファレンスマトリックス：FP16、Q8、Q5、Q4量子化での3B〜70Bモデル。緑 = 12 GB GPUに収まる。黄 = 16〜24 GBが必要。赤 = 40 GB以上またはマルチGPUが必要。',
          rows: [
            { 'モデル': '3B', 'FP16': '6 GB', 'Q8': '3.2 GB', 'Q5': '2.1 GB', 'Q4': '1.8 GB' },
            { 'モデル': '7B', 'FP16': '14 GB', 'Q8': '7.4 GB', 'Q5': '5 GB', 'Q4': '4.3 GB' },
            { 'モデル': '13B', 'FP16': '26 GB', 'Q8': '13.8 GB', 'Q5': '9.3 GB', 'Q4': '8 GB' },
            { 'モデル': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22.8 GB', 'Q4': '19.6 GB' },
            { 'モデル': '70B', 'FP16': '140 GB', 'Q8': '74.4 GB', 'Q5': '49.9 GB', 'Q4': '43 GB' },
          ],
          columns: ['モデル', 'FP16', 'Q8', 'Q5', 'Q4'],
        },
        realWorld: {
          id: 'real-world-examples',
          title: '実際の使用例',
          image: '/images/vram-calculator-local-llm-gpu-scenarios-en.svg',
          imageCaption: '実際のGPUシナリオ：RTX 4090（24 GB）、RTX 4080（16 GB）、RTX 4070 Ti（12 GB）、M5 Max Mac（36 GB）、RTX 3060（12 GB）——各GPUがさまざまな量子化レベルで実行できるLlama 3.3モデル。',
          content: [
            '一般的なシナリオの実際のVRAM計算：',
            '⚠️ **警告：** これらの計算はモデルウェイトのみです。コンテキスト、バッチ処理、システムオーバーヘッドのために25〜40%を追加してください。例：13B Q5 = 9.3 GBモデル + 2〜3 GBオーバーヘッド = 実際には10〜11 GB。',
          ],
          items: [
            '**RTX 4070 Ti（12 GB）**：7Bモデル（Q4で4.3 GB）✓（余裕あり）。13Bモデル（Q5で9.3 GB）✓（コンテキスト/バッチなしでギリギリ動作）。',
            '**RTX 4090（24 GB）**：Llama 3.3 70B（Q5で49.9 GB）✗（大きすぎ）。Llama 3.3 70B（Q4で43 GB）✗（まだ大きすぎ）。Llama 3.3 70B（Q4でオフロードあり）= 動作可（遅い、毎秒3〜5トークン）。',
            '**M5 Max Mac（36 GB）**：13Bモデル（FP16で26 GB）✓（動作可）。70Bモデルは実用的ではありません。Q2_KのGGUFファイルだけでコンテキストを除き約26.4 GBあり、品質低下も目立ちます。',
          ],
        },
        overhead: {
          id: 'hidden-overhead',
          title: '考慮すべき隠れたVRAMオーバーヘッドは？',
          image: '/images/vram-calculator-local-llm-overhead-en.svg',
          imageCaption: '隠れたVRAMオーバーヘッドの内訳：コンテキストウィンドウ（4kトークンで2〜3 GB）、バッチ処理（batch=4の場合×4）、システムオーバーヘッド（500 MB〜1 GB）、合計25〜40%のセーフティマージン。',
          content: [
            '**計算式はモデルウェイトのみを計算します。** 実際のVRAM使用量はいくつかの要因により高くなります。計算量を超えて25〜40%の追加予算を確保してください。',
            'コンテキストウィンドウ（キーバリューキャッシュ）は推論中に会話履歴を保存します。4kトークンのコンテキストは7Bモデルで約2〜3 GBを使用します。',
            '📌 **重要ポイント：** バッチ処理はVRAM使用量を線形的に増加させます。各追加の同時プロンプト（複数のリクエストを同時処理する場合）は500 MB〜2 GBの追加メモリを使用します。batch=4を実行する場合、単一リクエストのVRAMを4倍にしてオーバーヘッドを追加してください。',
            'オペレーティングシステムと推論エンジンフレームワーク（Ollama、vLLM、llama.cpp）からのシステムオーバーヘッドは500 MB〜1 GBを予約します。GPU選択時に常にセーフティマージンを維持してください。',
          ],
        },
        hardwareGuide: {
          id: 'hardware-fit',
          title: 'お使いのGPUに適合するローカルLLMは？2026ガイド',
          content: [
            '正確な適合を確認するには上のインタラクティブカリキュレーターを使用してください。以下は一般的なGPUシナリオと推奨モデルです。',
          ],
          items: [
            '**RTX 3060（12 GB）：** 最適モデル：Qwen3 8B Q5（5.7 GB）✓。代替：8Bモデル Q4（4.9 GB）✓。不可能：32B以上のモデル。',
            '**RTX 4070（12 GB）：** 最適モデル：Qwen3 14B Q4（8.6 GB）✓。余裕あり：8Bモデル Q5（5.7 GB）✓。不可能：32Bモデル。',
            '**RTX 4070 Ti（12 GB）：** 最適モデル：Qwen3 14B Q5 （10 GB）✓。ギリギリ：13Bモデル Q4（8 GB）✓。非推奨：バッチ処理。',
            '**RTX 4080（16 GB）：** 最適モデル：Qwen3 14B Q5（10 GB）✓余裕あり。ギリギリ：Qwen3 14B Q8（14.9 GB）。32BのQ4（19.6 GB）はオフロードが必要。',
            '**RTX 4090（24 GB）：** 最適モデル：Qwen3 32B Q4（19.6 GB）✓。ギリギリ：32BのQ5（22.8 GB）。オフロードあり：Llama 3.3 70B Q4（43 GB）。',
            '**RTX 5090（32 GB）：** 最適モデル：32BのQ6（26.4 GB）✓。Llama 3.3 70BのQ4（43 GB）やQ3（34 GB）はオフロードが必要。',
            '**計算結果がお使いのカードを上回っていますか？** すぐに大きなカードを買う代わりに、[VRAMが足りないときにGPUをレンタル](/ja/power-local-llm/best-cloud-gpu-providers)できます。',
          ],
        },
        accuracy: {
          id: 'accuracy',
          title: '計算式の精度は？',
          image: '/images/vram-calculator-local-llm-accuracy-en.svg',
          imageCaption: 'VRAM計算式の精度±5%：量子化形式（GGUF対GPTQ対AWQ）、モデルアーキテクチャ（Transformer対MoE）、推論エンジン（vLLM対llama.cpp対Ollama）による変動。',
          content: [
            '正確なパラメータ数を使うと、比較したGGUFファイルサイズ（bartowski版、3B〜70B）に対して約±5%以内に収まります。',
            '変動の原因には、異なる量子化形式（GGUF対safetensors対AWQ）、モデルアーキテクチャ（Transformer対非Transformer）、推論エンジン固有の最適化（vLLM、llama.cpp、Ollama）が含まれます。',
            '2026年4月現在、計算式を推定値として扱ってください。コンテキストオーバーヘッド、バッチ処理、システムプロセスを考慮するために、GPUを購入する際は常に25%のセーフティマージンを追加してください。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'VRAM計算でよくある間違い',
          image: '/images/vram-calculator-local-llm-mistakes-en.svg',
          imageCaption: 'VRAMでよくある4つの間違い：コンテキストオーバーヘッドを忘れる（1.5〜3 GBが追加される）、70Bパラメータと70 GB VRAMを混同する、1〜2 GBのシステムオーバーヘッドを無視する、25%マージンなしで計算サイズぴったりのGPUを購入する。',
          items: [
            '**コンテキストオーバーヘッドを忘れること。** Q4の7Bモデルは4.3 GBですが、4kコンテキストでは合計5〜6 GBが必要です。',
            '**量子化を考慮せずにHuggingFaceのモデルサイズを使用すること。** 70Bは700億パラメータを意味し、70 GB VRAMではありません。',
            '**システムオーバーヘッドを考慮しないこと。** モデルはGPU VRAMの全容量を使用できません。OSと推論エンジンのために1〜2 GBを予約してください。',
            '**計算サイズぴったりのGPUを購入すること。** 常に25%多く購入してください。18 GBが必要な計算結果 = 24 GB GPUを購入してください。',
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: '地域別デプロイの考慮事項',
          content: [
            '**日本（METI・APPI）：** 経済産業省などのAIガバナンス指針は、データ管理の透明性と説明責任を重視しています。ローカルLLM推論ではプロンプトと出力を自社システム内にとどめられますが、それだけで個人情報保護法（APPI）への準拠が保証されるわけではありません。',
            '**アジア太平洋地域（データ越境移転）：** シンガポール（PDPA）、韓国（PIPA）、オーストラリア（Privacy Act）などにはデータの取り扱いに関する要件があります。ローカル推論はその工程での越境移転を避けられますが、他の義務は残ります。',
            '**グローバル展開：** どの地域でも、ローカル推論はクラウドAPIに比べて第三者に送るデータを減らせます。コンプライアンス評価の代わりにはならず、本記事は法的助言ではありません。',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'FAQ：VRAMとGPU要件',
          faqs: [
            { q: 'この計算式はすべてのモデルタイプに対応していますか？', a: 'はい。計算式（モデルの十億パラメータ × 実効ビット数）÷ 8は、すべてのTransformerベースのモデル（Llama、Qwen、Mistralなど）に適用されます。非Transformerアーキテクチャ（RNNなど）はまれで、調整が必要な場合があります。' },
            { q: 'どの量子化レベルを使用すべきですか？', a: 'ほとんどの用途：Q5が最適なバランスを提供します（品質95%、サイズ64%削減）。コンシューマーGPU：Q4が標準です（品質90〜95%、75%削減）。本番環境：VRAMが許せばQ8（品質99%）。選択肢がない限り、Q3以下は避けてください。品質の％は大まかな目安であり、測定値ではありません。' },
            { q: 'システムRAMはどのくらい必要ですか？', a: 'オフロードには最低16 GB。VRAMオフロード（CPUスピルオーバー）を使用する場合、システムRAMがフォールバックになります。バッチ処理には、モデルオフロード要件を超えて8〜16 GBのシステムRAMを追加してください。単一ユーザーチャットには16 GBで十分です。' },
            { q: 'バッチサイズはVRAM計算に影響しますか？', a: 'はい。計算式は単一リクエストのVRAMを計算します。バッチサイズはVRAMを線形的に追加します：各同時リクエストがコンテキスト長に応じて約500 MB〜2 GBを追加します。batch=4を実行する場合、計算量に2〜8 GBを追加してください。' },
            { q: '12 GB GPUで70Bモデルを実行できますか？', a: '極端な量子化（Q2、目に見える品質低下）とCPUオフロード（非常に遅い、毎秒1〜3トークン）を使用した場合のみ可能です。実用的ではありません。より良い選択肢：Q4の13Bモデルを使用してください（同じVRAM、はるかに高速で品質も優れています）。' },
            { q: '実際のVRAM使用量が計算値より低い場合はどうなりますか？', a: '計算式はモデルウェイトのみを対象とするため、実際の使用量は通常それより多くなります。実際の使用量が低い場合は、バッチ処理、より長いコンテキスト、またはセーフティマージンのためのヘッドルームが増えます。nvidia-smiを使用して実際の使用量を測定し、モデルをベンチマークしてパフォーマンスを確認してください。' },
            { q: '計算されたVRAMサイズぴったりのGPUを購入すべきですか？', a: 'いいえ。常に計算値より25%多いVRAMを購入してください。18 GBが必要な場合は、24 GB GPUを購入してください。このセーフティマージンは、コンテキストの増加、バッチ処理、システムプロセスを考慮します。ぴったりサイズの購入はヘッドルームがなく、メモリ不足エラーを引き起こします。' },
            { q: '2026年に13Bモデルに最適なGPUはどれですか？', a: 'Q4〜Q5での単一ユーザーチャットにはRTX 4070 Ti（12 GB）。Q8品質またはバッチ処理が必要な場合はRTX 4080（16 GB）。Macを使用している場合はM5 Max（36 GB）。3つともQwen3 14Bモデルを快適に実行できます。' },
            { q: 'RTX 4090で70Bモデルを実行できますか？', a: 'Q4量子化（43 GB）＋CPUオフロード（遅い、毎秒3〜5トークン）でのみ可能で、実用的ではありません。より良いアプローチ：RTX 4090でQ5の32Bモデル（22.8 GB）を使用して高速・高品質な応答を得る。または、オフロードなしでQ4の70Bを実行するためにRTX 5090（32 GB）にアップグレードする。' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連読み物',
          items: [
            '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) -- 予算に合わせた完全なGPUとCPUの推奨事項。',
            '[ローカルLLMに最適なGPU](/ja/local-llms/best-gpus-for-local-llms) -- RTX 4090、4080、4070 Tiのベンチマークとコスト分析。',
            '[24GB VRAMで70Bモデルを実行](/ja/local-llms/run-70b-models-24gb-vram) -- 大型モデルの量子化とオフロードテクニック。',
            '[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) -- Q4、Q5、Q8形式と品質トレードオフの詳細。',
            '[ローカルLLMの消費電力](/ja/local-llms/local-llm-power-consumption) -- 電源、冷却、電気代の分析。',
            '[マルチGPUローカルLLM](/ja/local-llms/multi-gpu-local-llms) -- 70B以上のモデルのレイヤー分割と分散推論。',
            '[VRAMが足りないときにGPUをレンタル](/ja/power-local-llm/best-cloud-gpu-providers) -- カードのVRAMが足りないときのレンタル選択肢。',
          ],
        },
        sources: {
          id: 'sources',
          title: 'ソース',
          items: [
            '[GGUF仕様](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- 量子化ファイル形式に関するggerganov/ggmlドキュメント。',
            '[Transformers量子化ドキュメント](https://huggingface.co/docs/transformers/quantization) -- 量子化メソッドに関するHugging Face公式ガイド。',
            '[Ollamaドキュメント](https://ollama.ai) -- モデル管理に関する公式Ollamaガイド。',
            '[vLLMパフォーマンスガイド](https://docs.vllm.ai) -- vLLMフレームワーク最適化ドキュメント。',
          ],
        },
      },
    },
    zh: {
      designSkin: 'hub',
      theme: '硬件与性能',
      title: 'VRAM计算器2026：7B/13B/70B LLM的GPU显存需求（Q4、Q5、Q8）',
      heroImage: '/images/vram-calculator-local-llm-overview-hero-zh.webp',
      seoTitle: 'VRAM计算器2026：7B/13B/70B LLM的GPU显存需求（Q4、Q5、Q8）',
      intro: '本地LLM专用交互式VRAM计算器。输入模型大小、量化级别、上下文长度和批次大小，精确计算GPU显存需求。支持1B至405B模型的FP16、Q8、Q5、Q4量化。2026年4月更新：含RTX 4090、4080、3060适配分析和开销计算。',
      metaDescription: '交互式VRAM计算器：精确计算7B（Q4需4.3 GB）、13B（Q4需8 GB）、70B（Q4需43 GB）LLM的GPU需求。验证RTX 4090、4080、4070 Ti适配性。支持Q4/Q5/Q8量化，包含上下文、批次和系统开销。',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      leadAnswerBlock: '**本指南介绍如何为任意模型和硬件组合计算精确的VRAM需求。公式简单：（参数量（十亿）× 每个权重的有效位数）÷ 8 = 所需VRAM。**',
      audience: '在消费级硬件上首次运行本地LLM的初学者',
      readTime: '阅读约10分钟',
      educationalLevel: 'Beginner to Intermediate',
      primaryTerm: 'VRAM计算器',
schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '本地LLM VRAM计算器：精确计算GPU显存需求',
        description: '本地LLM VRAM计算器2026：使用公式VRAM =（模型十亿参数 × 有效位数）÷ 8。含RTX 4090、4080、M5 Max示例，以及开销、批处理和精度数据。',
        author: { '@type': 'Organization', name: 'PromptQuorum' },
        datePublished: '2026-04-04',
        dateModified: '2026-12-13',
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        proficiencyLevel: '初学者',
        audience: { '@type': 'Audience', audienceType: '运行本地LLM的开发者和初学者' },
        about: [
          { '@type': 'Thing', name: 'VRAM' },
          { '@type': 'Thing', name: 'GPU显存' },
          { '@type': 'Thing', name: 'Llama模型' },
          { '@type': 'Thing', name: '量化' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        url: 'https://www.promptquorum.com/zh/local-llms/vram-calculator-local-llm',
        inLanguage: 'zh',
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'zh',
        mainEntity: [
          {
            '@type': 'Question',
            'name': '该公式适用于所有模型类型吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '适用。公式（模型十亿参数 × 有效位数）÷ 8适用于所有基于Transformer的模型（Llama、Qwen、Mistral等）。非Transformer架构（如RNN）较为罕见，可能需要调整。',
            },
          },
          {
            '@type': 'Question',
            'name': '应该使用哪种量化级别？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '大多数场景：Q5提供最佳平衡（95%质量，64%体积缩减）。消费级GPU：Q4是标准选择（90-95%质量，69%缩减）。生产环境：VRAM允许时使用Q8（99%质量）。除非别无选择，否则避免Q3及以下。质量百分比只是粗略的经验值，并非实测结果。',
            },
          },
          {
            '@type': 'Question',
            'name': '需要多少系统内存？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '卸载至少需要16 GB。使用VRAM卸载（CPU溢出）时，系统内存作为后备。批处理需在模型卸载基础上额外增加8-16 GB系统内存。单用户聊天16 GB已足够。',
            },
          },
          {
            '@type': 'Question',
            'name': '批次大小影响VRAM计算吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '影响。该公式计算单请求VRAM。批次大小线性增加VRAM：每个并发请求根据上下文长度增加约500 MB至2 GB。运行batch=4时，在计算量基础上再加2-8 GB。',
            },
          },
          {
            '@type': 'Question',
            'name': '12 GB GPU能运行70B模型吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '仅在极端量化（Q2，质量损失明显）和CPU卸载（非常慢，每秒1-3个token）的条件下可行，实用性差。更好的选择：使用Q4的13B模型（相同VRAM，速度更快，质量更好）。',
            },
          },
          {
            '@type': 'Question',
            'name': '实际VRAM用量低于计算值怎么办？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '该公式只计算模型权重，因此实际用量通常更高。实际用量低意味着批处理、更长上下文或安全余量有更多空间。使用nvidia-smi测量实际用量，然后对模型进行基准测试以确认性能。',
            },
          },
          {
            '@type': 'Question',
            'name': '应该购买刚好达到计算VRAM大小的GPU吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '不应该。始终购买比计算值多25%的VRAM。如果需要18 GB，购买24 GB GPU。此安全余量考虑到上下文增长、批处理和系统进程。刚好匹配的购买没有余量，会导致内存不足错误。',
            },
          },
          {
            '@type': 'Question',
            'name': '2026年13B模型的最佳GPU是什么？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Q4-Q5单用户聊天推荐RTX 4070 Ti（12 GB）。需要Q8质量或批处理时选RTX 4080（16 GB）。使用Mac时选M5 Max（36 GB）。三者均可轻松运行Qwen3 14B模型。',
            },
          },
          {
            '@type': 'Question',
            'name': 'RTX 4090能运行70B模型吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '仅能以Q4量化（43 GB）+CPU卸载（慢，每秒3-5个token）运行，实用性差。更好方案：在RTX 4090上使用Q5的32B模型（22.8 GB）获得快速高质量响应；或升级到RTX 5090（32 GB）无需卸载运行Q4的70B。',
            },
          },
        ],
      },
      softwareApplicationSchema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: '本地LLM VRAM计算器',
        description: '本地LLM专用交互式VRAM计算器。精确计算任意模型大小（1B至405B）、量化级别（FP16、Q8、Q5、Q4、Q3、Q2）、上下文长度（2K至128K token）和批次大小（1至8）组合的GPU VRAM需求。含RTX 3060/4070/4080/4090和M5 Max实时兼容性检查。',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Web',
        url: 'https://www.promptquorum.com/zh/local-llms/vram-calculator-local-llm',
        inLanguage: 'zh',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        creator: { '@type': 'Organization', name: 'PromptQuorum' },
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: '如何计算本地LLM的VRAM需求',
        description: '使用公式（模型十亿参数 × 有效位数）÷ 8计算任意本地LLM模型所需的精确VRAM。包含上下文、批次和系统开销。',
        inLanguage: 'zh',
        step: [
          { '@type': 'HowToStep', position: 1, name: '确定模型大小', text: '确定参数数量（以十亿为单位，例如7B = 70亿参数，13B = 130亿）。常见模型：Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B。' },
          { '@type': 'HowToStep', position: 2, name: '选择量化级别', text: '选择量化位数：FP16（100%质量，最大）、Q8（99%）、Q5（95%，推荐平衡）、Q4（90-95%，消费级默认）、Q3（80-85%，极端压缩）、Q2（70%，边缘设备）。质量百分比只是粗略的经验值，并非实测结果。' },
          { '@type': 'HowToStep', position: 3, name: '应用公式', text: '计算：VRAM（GB）=（十亿单位模型大小 × 有效位数）÷ 8。示例：Q4的13B模型 =（13 × 4）÷ 8 = 8 GB基础模型权重。' },
          { '@type': 'HowToStep', position: 4, name: '计入开销', text: '添加上下文（4k token约1-3 GB）、批处理（×批次大小）和系统（1-2 GB）开销。总计 = 基础 + 开销。' },
          { '@type': 'HowToStep', position: 5, name: '应用25%安全余量', text: '将总计乘以1.25得到推荐VRAM。示例：计算10 GB = 购买12-16 GB GPU。这考虑了运行时变化和余量空间。' },
          { '@type': 'HowToStep', position: 6, name: '检查GPU兼容性', text: '将推荐VRAM与可用GPU对比。RTX 4090（24 GB）、RTX 4080（16 GB）、RTX 4070 Ti（12 GB）、RTX 3060（12 GB）、M5 Max（36 GB）。使用交互式计算器进行实时匹配。' },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': '本地LLM VRAM计算器',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': '计算基础VRAM', 'description': '使用公式：（参数量十亿单位 × 有效位数）÷ 8。Q4 ≈ 4.9位，Q8 ≈ 8.5位。' },
          { '@type': 'ListItem', 'position': 2, 'name': '加上上下文和批处理开销', 'description': '上下文（4K token）：+2-3 GB。批处理：每个请求+（批次大小-1）× 1-2 GB。' },
          { '@type': 'ListItem', 'position': 3, 'name': '应用25%安全余量', 'description': '将总计乘以1.25。示例：计算结果为10 GB → 购买12-16 GB的GPU。' },
        ],
      },
      toc: [
        { label: '核心要点', anchor: '#key-takeaways' },
        { label: '快速概览', anchor: '#quick-facts' },
        { label: '一句话总结', anchor: '#in-one-sentence' },
        { label: '通俗解释', anchor: '#in-plain-terms' },
        { label: 'VRAM计算公式', anchor: '#vram-formula' },
        { label: '交互式计算器', anchor: '#interactive-calculator' },
        { label: '量化级别详解', anchor: '#quantization-levels' },
        { label: '快速参考表', anchor: '#quick-reference' },
        { label: '实际使用案例', anchor: '#real-world-examples' },
        { label: '哪款GPU适合您的模型？', anchor: '#hardware-fit' },
        { label: '隐藏的VRAM开销', anchor: '#hidden-overhead' },
        { label: '精度与余量', anchor: '#accuracy' },
        { label: '常见错误', anchor: '#common-mistakes' },
        { label: '区域合规部署', anchor: '#regional-context' },
        { label: '常见问题', anchor: '#faq' },
        { label: '相关阅读', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: '下方幻灯片涵盖：VRAM计算公式（模型十亿参数 × 有效位数）÷ 8、Q2至FP16量化级别与质量权衡、快速参考表（3B至70B模型）、实际GPU场景（RTX 4090、4080、M5 Max），以及区域合规（欧盟GDPR、日本APPI、中国数据安全法）。下载PDF作为VRAM计算器参考卡片。',
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          items: [
            'VRAM =（模型大小 × 有效位数）÷ 8',
            'FP16 = 16位，Q8 ≈ 8.5，Q5 ≈ 5.7，Q4 ≈ 4.9位',
            '示例：Q4的13B模型 =（13 × 4）÷ 8 = 8 GB',
            '始终为上下文、系统开销和安全余量额外预留25%',
            '使用精确参数量时，该公式与我们比对的GGUF文件大小（bartowski版本，3B至70B）相差约±5%以内。',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: '快速概览：各GPU的VRAM需求',
          items: [
            '**RTX 4090（24 GB）：** 7B模型（Q4需4.3 GB）、13B（Q5需9.3 GB）、70B（Q4需卸载）',
            '**RTX 4080（16 GB）：** 7B模型（Q4需4.3 GB）、13B（Q5需9.3 GB）；32B（Q4需19.6 GB）需要卸载',
            '**RTX 4070 Ti（12 GB）：** 7B模型（Q4需4.3 GB）、13B（Q5需9.3 GB，较紧张）',
            '**M5 Max Mac（36 GB统一内存）：** 13B模型（FP16需26 GB）、70B无极端量化则不可用',
            '**经验法则：** 在公式计算结果之上，始终为上下文、批处理和系统开销额外预留25-40% VRAM',
          ],
        },
        inOneSentence: {
          id: 'in-one-sentence',
          title: '一句话总结',
          content: '所需VRAM（GB）= 模型参数（十亿为单位）× 量化位数（FP16为16、Q8为8.5、Q4为4.9等）÷ 8。',
        },
        inPlainTerms: {
          id: 'in-plain-terms',
          title: '通俗解释',
          content: '把VRAM想象成书架空间。大部头书（参数更多的模型，如70B）占用更多空间。小书（Q4量化）比大书（FP16）占用更少空间。公式告诉你确切需要多少"书架"（GB）。始终留出额外空间，用于对话、同时处理多个请求和系统软件。',
        },
        formula: {
          id: 'vram-formula',
          title: 'VRAM计算公式是什么？',
          image: '/images/vram-calculator-local-llm-formula-en.svg',
          imageCaption: 'VRAM公式含3个计算示例：7B模型Q4 = 4.3 GB，13B Q5 = 9.3 GB，70B Q8 = 74.4 GB。始终为上下文、批处理和系统开销额外预留25-40%。',
          content: [
            'VRAM需求公式出奇地简单：',
            '💡 **专业提示：** 该公式仅计算模型权重。由于上下文、批处理和系统开销，实际VRAM使用量高出25-40%。始终添加安全余量。', '这里的位数是GGUF文件中每个权重的实际位数，而非名称中的数字：Q8 ≈ 8.5、Q6 ≈ 6.6、Q5 ≈ 5.7、Q4 ≈ 4.9、Q3 ≈ 3.9、Q2 ≈ 3.1、FP16 = 16。',
          ],
          codeBlock:
            'VRAM (GB) = (Model Size in Billions × Effective bits) ÷ 8\n\nExample:\n- 7B model at Q4 quantization\n- (7 × 4.9) ÷ 8 = 4.3 GB\n\n- 13B model at Q5 quantization\n- (13 × 5.7) ÷ 8 = 9.26 GB\n\n- 70B model at Q8 quantization\n- (70 × 8.5) ÷ 8 = 74.4 GB',
          codeLanguage: 'bash',
        },
        calculator: {
          id: 'interactive-calculator',
          title: '交互式VRAM计算器',
          content: '使用此计算器为任意模型、量化、上下文和批次大小组合计算精确的VRAM需求。选择您的配置，查看哪些GPU适配。',
          component: 'VramCalculator',
        },
        quantization: {
          id: 'quantization-levels',
          title: '量化级别意味着什么？',
          image: '/images/vram-calculator-local-llm-quant-levels-en.svg',
          imageCaption: '量化级别对比：FP16（100%质量）、Q8（99%）、Q5（95%，推荐）、Q4（90-95%）、Q3（80-85%）、Q2（70%）。Q5将7B模型从14 GB缩减至5 GB，质量仅损失5%。质量百分比只是粗略的经验值，并非实测结果。',
          content: '🔍 **关键洞察：** 量化以文件大小换质量。Q5是最优折中点（95%质量，缩小64%）。Q4对大多数用户可接受。Q3及以下仅适用于边缘设备或VRAM极度受限的情况。质量百分比只是粗略的经验值，并非实测结果。',
          rows: [
            { '量化': 'FP16（16位）', '体积缩减': '无（基准）', '质量': '100%（完美）', '速度': '基准', '适用场景': '研究、微调' },
            { '量化': 'Q8（8位）', '体积缩减': '50%', '质量': '99%（无感知差异）', '速度': '基准', '适用场景': '生产环境、本地服务器' },
            { '量化': 'Q6（6位）', '体积缩减': '59%', '质量': '99%（可忽略）', '速度': '基准', '适用场景': '均衡使用' },
            { '量化': 'Q5（5位）', '体积缩减': '64%', '质量': '95%（轻微损失）', '速度': '基准', '适用场景': '良好压缩，消费级' },
            { '量化': 'Q4（4位）', '体积缩减': '75%', '质量': '90-95%（可接受）', '速度': '基准', '适用场景': '最大压缩' },
            { '量化': 'Q3（3位）', '体积缩减': '76%', '质量': '80-85%（明显损失）', '速度': '较快', '适用场景': '极端压缩、CPU' },
            { '量化': 'Q2（2位）', '体积缩减': '76%', '质量': '70%（明显损失）', '速度': '最快', '适用场景': '微型模型、边缘设备' },
          ],
          columns: ['量化', '体积缩减', '质量', '速度', '适用场景'],
        },
        quickRef: {
          id: 'quick-reference',
          title: '快速参考表：各模型和量化级别的VRAM',
          image: '/images/vram-calculator-local-llm-quick-ref-en.svg',
          imageCaption: 'VRAM快速参考矩阵：3B至70B模型在FP16、Q8、Q5和Q4量化下的需求。绿色 = 可放入12 GB GPU。黄色 = 需要16-24 GB。红色 = 需要40 GB以上或多GPU。',
          rows: [
            { '模型': '3B', 'FP16': '6 GB', 'Q8': '3.2 GB', 'Q5': '2.1 GB', 'Q4': '1.8 GB' },
            { '模型': '7B', 'FP16': '14 GB', 'Q8': '7.4 GB', 'Q5': '5 GB', 'Q4': '4.3 GB' },
            { '模型': '13B', 'FP16': '26 GB', 'Q8': '13.8 GB', 'Q5': '9.3 GB', 'Q4': '8 GB' },
            { '模型': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22.8 GB', 'Q4': '19.6 GB' },
            { '模型': '70B', 'FP16': '140 GB', 'Q8': '74.4 GB', 'Q5': '49.9 GB', 'Q4': '43 GB' },
          ],
          columns: ['模型', 'FP16', 'Q8', 'Q5', 'Q4'],
        },
        realWorld: {
          id: 'real-world-examples',
          title: '实际使用案例',
          image: '/images/vram-calculator-local-llm-gpu-scenarios-en.svg',
          imageCaption: '实际GPU场景：RTX 4090（24 GB）、RTX 4080（16 GB）、RTX 4070 Ti（12 GB）、M5 Max Mac（36 GB）和RTX 3060（12 GB）——各GPU在不同量化级别下能运行的Llama 3.3模型。',
          content: [
            '常见场景的实际VRAM计算：',
            '⚠️ **警告：** 以下计算仅针对模型权重。请为上下文、批处理和系统开销额外预留25-40%。示例：13B Q5 = 9.3 GB模型 + 2-3 GB开销 = 实际需要11–12 GB。',
          ],
          items: [
            '**RTX 4070 Ti（12 GB）**：7B模型（Q4需4.3 GB）✓（空间充裕）。13B模型（Q5需9.3 GB）✓（不含上下文/批处理时勉强可用）。',
            '**RTX 4090（24 GB）**：Llama 3.3 70B（Q5需49.9 GB）✗（太大）。Llama 3.3 70B（Q4需43 GB）✗（仍太大）。Llama 3.3 70B（Q4含卸载）= 可用（较慢，每秒3-5个token）。',
            '**M5 Max Mac（36 GB）**：13B模型（FP16需26 GB）✓（可用）。70B模型并不实用：仅Q2_K的GGUF文件在不含上下文时就约26.4 GB，且质量损失明显。',
          ],
        },
        overhead: {
          id: 'hidden-overhead',
          title: '需要考虑哪些隐藏的VRAM开销？',
          image: '/images/vram-calculator-local-llm-overhead-en.svg',
          imageCaption: '隐藏VRAM开销分解：上下文窗口（4k token约2-3 GB）、批处理（batch=4时×4）、系统开销（500 MB至1 GB），总安全余量25-40%。',
          content: [
            '**该公式仅计算模型权重。** 实际VRAM使用量因多种因素而更高。请在计算量基础上额外预留25-40%。',
            '上下文窗口（键值缓存）在推理过程中存储对话历史。4k token的上下文对于7B模型约占用2-3 GB。',
            '📌 **关键点：** 批处理线性增加VRAM使用量。每个额外的并发提示（同时处理多个请求时）使用500 MB至2 GB额外内存。运行batch=4时，将单请求VRAM乘以4并加上开销。',
            '操作系统和推理引擎框架（Ollama、vLLM、llama.cpp）的系统开销预留500 MB至1 GB。选择GPU时始终保持安全余量。',
          ],
        },
        hardwareGuide: {
          id: 'hardware-fit',
          title: '哪款本地LLM适合您的GPU？2026指南',
          content: ['使用上方交互式计算器查找精确适配。以下是常见GPU场景和推荐模型。'],
          items: [
            '**RTX 3060（12 GB）：** 最佳模型：Qwen3 8B Q5（5.7 GB）✓。备选：8B模型 Q4（4.9 GB）✓。不可用：32B及以上模型。',
            '**RTX 4070（12 GB）：** 最佳模型：Qwen3 14B Q4（8.6 GB）✓。余量充足：8B模型 Q5（5.7 GB）✓。不可用：32B模型。',
            '**RTX 4070 Ti（12 GB）：** 最佳模型：Qwen3 14B Q5 （10 GB）✓。较紧张：13B模型 Q4（8 GB）✓。不推荐：批处理。',
            '**RTX 4080（16 GB）：** 最佳模型：Qwen3 14B Q5（10 GB）✓舒适。较紧张：Qwen3 14B Q8（14.9 GB）。32B的Q4（19.6 GB）需要卸载。',
            '**RTX 4090（24 GB）：** 最佳模型：Qwen3 32B Q4（19.6 GB）✓。较紧张：32B的Q5（22.8 GB）。含卸载：Llama 3.3 70B Q4（43 GB）。',
            '**RTX 5090（32 GB）：** 最佳模型：32B的Q6（26.4 GB）✓。Llama 3.3 70B的Q4（43 GB）或Q3（34 GB）需要卸载。',
            '**计算结果超出了你的显卡？** 无需马上购买更大的显卡，可以选择[显存不足时租用GPU](/zh/power-local-llm/best-cloud-gpu-providers)。',
          ],
        },
        accuracy: {
          id: 'accuracy',
          title: '公式的精度如何？',
          image: '/images/vram-calculator-local-llm-accuracy-en.svg',
          imageCaption: 'VRAM公式精度±5%：变化来源于量化格式（GGUF对比GPTQ对比AWQ）、模型架构（Transformer对比MoE）和推理引擎（vLLM对比llama.cpp对比Ollama）。',
          content: [
            '使用精确参数量时，该公式与我们比对的GGUF文件大小（bartowski版本，3B至70B）相差约±5%以内。',
            '变化来源包括：不同量化格式（GGUF对比safetensors对比AWQ）、模型架构（Transformer对比非Transformer）以及推理引擎专属优化（vLLM、llama.cpp、Ollama）。',
            '截至2026年4月，将该公式视为估算值。购买GPU时始终添加25%安全余量，以考虑上下文开销、批处理和系统进程。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'VRAM计算中的常见错误',
          image: '/images/vram-calculator-local-llm-mistakes-zh.svg',
          imageCaption: '4个常见VRAM错误：忘记上下文开销（增加1.5-3 GB）、将70B参数误解为70 GB VRAM、忽略1-2 GB系统开销、购买刚好达到计算大小的GPU而没有25%余量。',
          items: [
            '**忘记上下文开销。** Q4的7B模型是4.3 GB，但4k上下文需要总计6–7 GB。',
            '**不考虑量化直接使用HuggingFace的模型大小。** 70B表示700亿参数，而非70 GB VRAM。',
            '**不考虑系统开销。** 模型永远无法使用GPU VRAM的全部容量。为操作系统和推理引擎预留1-2 GB。',
            '**购买刚好达到计算大小的GPU。** 始终多购买25%。计算需要18 GB = 购买24 GB GPU。',
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: '区域合规部署注意事项',
          content: [
            '**中国（数据安全法）：** 中国通过2021年《数据安全法》等法规管理数据安全与跨境传输。在境内服务器上进行本地推理可避免该环节的数据出境，但其他合规义务依然适用。公式同样适用于Qwen3等模型的部署规模估算。',
            '**亚太地区（数据跨境）：** 新加坡（PDPA）、韩国（PIPA）、日本（APPI）、澳大利亚（Privacy Act）等对数据处理均有要求。本地推理可避免该环节的跨境传输，但并不免除其他义务。',
            '**企业部署（金融、医疗、法律）：** 受监管行业对数据保护要求严格。本地推理可让推理数据留在组织内部，但仍需单独进行合规评估。本文不构成法律建议。',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '常见问题：VRAM和GPU需求',
          faqs: [
            { q: '该公式适用于所有模型类型吗？', a: '适用。公式（模型十亿参数 × 有效位数）÷ 8适用于所有基于Transformer的模型（Llama、Qwen、Mistral等）。非Transformer架构（如RNN）较为罕见，可能需要调整。' },
            { q: '应该使用哪种量化级别？', a: '大多数场景：Q5提供最佳平衡（95%质量，64%体积缩减）。消费级GPU：Q4是标准选择（90-95%质量，69%缩减）。生产环境：VRAM允许时使用Q8（99%质量）。除非别无选择，否则避免Q3及以下。质量百分比只是粗略的经验值，并非实测结果。' },
            { q: '需要多少系统内存？', a: '卸载至少需要16 GB。使用VRAM卸载（CPU溢出）时，系统内存作为后备。批处理需在模型卸载基础上额外增加8-16 GB系统内存。单用户聊天16 GB已足够。' },
            { q: '批次大小影响VRAM计算吗？', a: '影响。该公式计算单请求VRAM。批次大小线性增加VRAM：每个并发请求根据上下文长度增加约500 MB至2 GB。运行batch=4时，在计算量基础上再加2-8 GB。' },
            { q: '12 GB GPU能运行70B模型吗？', a: '仅在极端量化（Q2，质量损失明显）和CPU卸载（非常慢，每秒1-3个token）的条件下可行，实用性差。更好的选择：使用Q4的13B模型（相同VRAM，速度更快，质量更好）。' },
            { q: '实际VRAM用量低于计算值怎么办？', a: '该公式只计算模型权重，因此实际用量通常更高。实际用量低意味着批处理、更长上下文或安全余量有更多空间。使用nvidia-smi测量实际用量，然后对模型进行基准测试以确认性能。' },
            { q: '应该购买刚好达到计算VRAM大小的GPU吗？', a: '不应该。始终购买比计算值多25%的VRAM。如果需要18 GB，购买24 GB GPU。此安全余量考虑到上下文增长、批处理和系统进程。刚好匹配的购买没有余量，会导致内存不足错误。' },
            { q: '2026年13B模型的最佳GPU是什么？', a: 'Q4-Q5单用户聊天推荐RTX 4070 Ti（12 GB）。需要Q8质量或批处理时选RTX 4080（16 GB）。使用Mac时选M5 Max（36 GB）。三者均可轻松运行Qwen3 14B模型。' },
            { q: 'RTX 4090能运行70B模型吗？', a: '仅能以Q4量化（43 GB）+CPU卸载（慢，每秒3-5个token）运行，实用性差。更好方案：在RTX 4090上使用Q5的32B模型（22.8 GB）获得快速高质量响应；或升级到RTX 5090（32 GB）无需卸载运行Q4的70B。' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) -- 针对您预算的完整GPU和CPU推荐。',
            '[本地LLM最佳GPU](/zh/local-llms/best-gpus-for-local-llms) -- RTX 4090、4080、4070 Ti基准测试和成本分析。',
            '[在24GB VRAM上运行70B模型](/zh/local-llms/run-70b-models-24gb-vram) -- 大型模型的量化和卸载技术。',
            '[LLM量化详解](/zh/local-llms/llm-quantization-explained) -- Q4、Q5、Q8格式和质量权衡深度解析。',
            '[本地LLM功耗分析](/zh/local-llms/local-llm-power-consumption) -- 电源、散热和电费分析。',
            '[多GPU本地LLM](/zh/local-llms/multi-gpu-local-llms) -- 70B及以上模型的层分割和分布式推理。',
            '[显存不足时租用GPU](/zh/power-local-llm/best-cloud-gpu-providers) -- 显卡显存不足时的租用选项。',
          ],
        },
        sources: {
          id: 'sources',
          title: '参考来源',
          items: [
            '[GGUF规范](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- ggerganov/ggml量化文件格式文档。',
            '[Transformers量化文档](https://huggingface.co/docs/transformers/quantization) -- Hugging Face量化方法官方指南。',
            '[Ollama文档](https://ollama.ai) -- Ollama官方模型管理指南。',
            '[vLLM性能指南](https://docs.vllm.ai) -- vLLM框架优化文档。',
          ],
        },
      },
    },
  ko: {
      freshness_tier: 'semi_annual',
      designSkin: 'hub',
      theme: 'Hardware & Performance',
      title: 'VRAM 계산기 2026: 7B/13B/70B LLM GPU 요구 사항 (Q4, Q5, Q8)',
    heroImage: '/images/vram-calculator-local-llm-overview-hero-ko.webp',
      seoTitle: 'VRAM 계산기 2026: 7B/13B/70B LLM GPU 요구 사항 (Q4, Q5, Q8)',
      intro: '로컬 LLM을 위한 인터랙티브 VRAM 계산기입니다. 모델 크기, 양자화, 컨텍스트 길이, 배치 크기를 입력하면 정확한 GPU VRAM 요구량을 계산합니다. FP16, Q8, Q5, Q4 양자화 방식으로 1B~405B 모델을 지원합니다. RTX 4090, 4080, 3060 적합성 분석 및 오버헤드 계산이 2026년 4월 기준으로 업데이트되었습니다.',
      metaDescription: '인터랙티브 VRAM 계산기: 7B(Q4 4.3GB), 13B(8GB), 70B(43GB) LLM GPU 요구 사항 계산. RTX 4090/4080/4070 Ti 적합 여부와 Q4/Q5/Q8 양자화 포함.',
      publishDate: '2026-04-04',
      dateModified: '2026-12-13',
      leadAnswerBlock: '이 가이드는 모든 모델과 하드웨어 조합에 대한 정확한 VRAM 요구 사항을 계산하는 방법을 설명합니다. 공식은 간단합니다: (파라미터 수(10억) × 가중치당 유효 비트) ÷ 8 = 필요 VRAM.',
      audience: '소비자용 하드웨어에서 처음으로 로컬 LLM을 실행하는 초보자',
      readTime: '10분 소요',
      educationalLevel: '초급~중급',
      primaryTerm: 'VRAM 계산기',
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: '로컬 LLM의 VRAM 요구 사항을 계산하는 방법',
        description: '공식 (모델 파라미터 수(B) × 유효 비트) ÷ 8을 사용하여 모든 로컬 LLM 모델에 필요한 정확한 VRAM을 계산합니다. 컨텍스트, 배치, 시스템 오버헤드를 포함합니다.',
        inLanguage: 'ko',
        step: [
          { '@type': 'HowToStep', position: 1, name: '모델 크기 확인하기', text: '파라미터 수를 십억 단위(B)로 확인하십시오(예: 7B = 70억 파라미터, 13B = 130억). 일반적인 모델: Llama 3.1 (8B, 70B), Qwen3 (8B, 14B, 32B), Mistral 7B.' },
          { '@type': 'HowToStep', position: 2, name: '양자화 수준 선택하기', text: '양자화 비트를 선택하십시오: FP16(품질 100%, 최대 용량), Q8(99%), Q5(95%, 권장 균형), Q4(90~95%, 소비자용 기본값), Q3(80~85%, 극단적 압축), Q2(70%, 엣지 기기용). 품질 백분율은 대략적인 경험치이며 측정값이 아닙니다.' },
          { '@type': 'HowToStep', position: 3, name: '공식 적용하기', text: '계산: VRAM(GB) = (모델 크기(B) × 유효 비트) ÷ 8. 예시: 13B 모델을 Q4로 실행 = (13 × 4.9) ÷ 8 = 8 GB 기본 모델 가중치.' },
          { '@type': 'HowToStep', position: 4, name: '오버헤드 반영하기', text: '컨텍스트(4K 토큰 기준 1~3 GB), 배치 처리(×배치 크기), 시스템(1~2 GB) 오버헤드를 더하십시오. 총합 = 기본 + 오버헤드.' },
          { '@type': 'HowToStep', position: 5, name: '25% 안전 마진 적용하기', text: '총합에 1.25를 곱해 권장 VRAM을 구하십시오. 예시: 계산값 10 GB = 12~16 GB GPU를 구매하십시오. 이는 실행 시 변동과 여유 공간을 반영합니다.' },
          { '@type': 'HowToStep', position: 6, name: 'GPU 호환성 확인하기', text: '권장 VRAM을 사용 가능한 GPU와 비교하십시오. RTX 4090(24 GB), RTX 4080(16 GB), RTX 4070 Ti(12 GB), RTX 3060(12 GB), M5 Max(36 GB). 실시간 매칭에는 인터랙티브 계산기를 사용하십시오.' }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': '로컬 LLM용 VRAM 계산기',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': '기본 VRAM 계산하기', 'description': '공식 사용: (파라미터 수(B) × 유효 비트) ÷ 8. Q4 ≈ 4.9비트, Q8 ≈ 8.5비트.' },
          { '@type': 'ListItem', 'position': 2, 'name': '컨텍스트 및 배치 오버헤드 추가하기', 'description': '컨텍스트(4K 토큰): +2~3 GB. 배치: 요청당 +(배치 크기−1) × 1~2 GB.' },
          { '@type': 'ListItem', 'position': 3, 'name': '25% 안전 마진 적용하기', 'description': '총합에 1.25를 곱하십시오. 예시: 계산값 10 GB → 12~16 GB GPU를 구매하십시오.' },
        ]
      },
      toc: [
        { label: '핵심 요점', anchor: '#key-takeaways' },
        { label: '빠른 사실', anchor: '#quick-facts' },
        { label: '한 문장 요약', anchor: '#in-one-sentence' },
        { label: '쉬운 설명', anchor: '#in-plain-terms' },
        { label: 'VRAM 공식', anchor: '#vram-formula' },
        { label: '인터랙티브 계산기', anchor: '#interactive-calculator' },
        { label: '양자화 수준 설명', anchor: '#quantization-levels' },
        { label: '빠른 참조 표', anchor: '#quick-reference' },
        { label: '실제 사례', anchor: '#real-world-examples' },
        { label: '내 모델에 맞는 GPU는?', anchor: '#hardware-fit' },
        { label: '숨겨진 VRAM 오버헤드', anchor: '#hidden-overhead' },
        { label: '정확도와 오차 범위', anchor: '#accuracy' },
        { label: '흔한 실수', anchor: '#common-mistakes' },
        { label: '지역별 배포', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: '관련 읽기', anchor: '#related-reading' },
      ],
      gammaEmbedUrl: '/presentations/vram-calculator-local-llm-static.html',
      gammaDescription: '아래 슬라이드 덱은 다음 내용을 다룹니다: VRAM 공식 (모델 파라미터 수(B) × 유효 비트) ÷ 8, Q2~FP16 양자화 수준과 품질 절충점, 빠른 참조 표(3B~70B 모델), 실제 GPU 시나리오(RTX 4090, 4080, M5 Max), 지역 규정 준수(EU GDPR, 일본 APPI, 중국 데이터보안법). PDF를 VRAM 계산기 참조 카드로 다운로드하십시오.',
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          items: [
            'VRAM = (모델 크기 × 유효 비트) ÷ 8',
            'FP16 = 16비트, Q8 ≈ 8.5비트, Q5 ≈ 5.7비트, Q4 ≈ 4.9비트',
            '예시: 13B 모델 Q4 = (13 × 4.9) ÷ 8 = 8 GB',
            '컨텍스트, 시스템 오버헤드, 안전 마진을 위해 항상 25% 버퍼를 추가하십시오',
            '정확한 파라미터 수를 사용하면 공식 결과는 비교한 GGUF 파일 크기(bartowski 배포판, 3B~70B)와 약 ±5% 이내입니다.',
          ],
        },
        quickFacts: {
          id: 'quick-facts',
          title: '빠른 사실: GPU별 VRAM 요구 사항',
          items: [
            '**RTX 4090 (24 GB):** 7B 모델(Q4, 4.3 GB), 13B(Q5, 9.3 GB), 70B는 오프로딩 사용 시 Q4로 가능',
            '**RTX 4080 (16 GB):** 7B 모델(Q4, 4.3 GB), 13B(Q5, 9.3 GB). 32B(Q4, 19.6 GB)는 오프로딩 필요',
            '**RTX 4070 Ti (12 GB):** 7B 모델(Q4, 4.3 GB), 13B(Q5, 9.3 GB, 여유 공간 부족)',
            '**M5 Max Mac (36 GB 통합 메모리):** 13B 모델(FP16, 26 GB), 70B는 극단적 양자화 없이 불가',
            '**경험 법칙:** 컨텍스트, 배칭, 시스템 오버헤드를 위해 항상 공식 결과보다 25~40% 추가 VRAM을 확보하십시오',
          ],
        },
        inOneSentence: {
          id: 'in-one-sentence',
          title: '한 문장 요약',
          content: '필요한 VRAM(GB)은 모델 파라미터 수(B)에 양자화 비트(FP16의 경우 16, Q8은 8.5, Q4는 4.9 등)를 곱한 뒤 8로 나눈 값입니다.',
        },
        inPlainTerms: {
          id: 'in-plain-terms',
          title: '쉬운 설명',
          content: 'VRAM을 책장 공간으로 생각하십시오. 두꺼운 책(70B처럼 파라미터가 많은 모델)은 더 많은 공간을 차지하고, 얇은 책(Q4 양자화)은 두꺼운 책(FP16)보다 공간을 덜 차지합니다. 공식은 필요한 "책장 칸 수(GB)"를 정확히 알려줍니다. 대화, 동시 요청 처리, 시스템 소프트웨어를 위해 항상 여분의 공간을 남겨 두십시오.',
        },
        formula: {
          id: 'vram-formula',
          title: 'VRAM 공식이란 무엇입니까?',
          image: '/images/vram-calculator-local-llm-formula-en.svg',
          imageCaption: 'VRAM 공식과 3가지 계산 예시: 7B 모델 Q4 = 4.3 GB, 13B Q5 = 9.3 GB, 70B Q8 = 74.4 GB. 컨텍스트, 배칭, 시스템 오버헤드를 위해 항상 25~40% 버퍼를 추가하십시오.',
          content: [
            'VRAM 요구량 공식은 놀랍도록 단순합니다:',
            '💡 **프로 팁:** 이 공식은 모델 가중치만 계산합니다. 컨텍스트, 배칭, 시스템 오버헤드로 인해 실제 VRAM 사용량은 25~40% 더 높습니다. 항상 안전 마진을 추가하십시오.', '여기서 비트는 이름의 숫자가 아니라 GGUF 파일의 가중치당 실효 비트입니다: Q8 ≈ 8.5, Q6 ≈ 6.6, Q5 ≈ 5.7, Q4 ≈ 4.9, Q3 ≈ 3.9, Q2 ≈ 3.1, FP16 = 16.',
          ],
          codeBlock: 'VRAM (GB) = (모델 크기(B) × 유효 비트) ÷ 8\n\n예시:\n- 7B 모델, Q4 양자화\n- (7 × 4.9) ÷ 8 = 4.3 GB\n\n- 13B 모델, Q5 양자화\n- (13 × 5.7) ÷ 8 = 9.26 GB\n\n- 70B 모델, Q8 양자화\n- (70 × 8.5) ÷ 8 = 74.4 GB',
          codeLanguage: 'bash',
        },
        calculator: {
          id: 'interactive-calculator',
          title: '인터랙티브 VRAM 계산기',
          content: '이 계산기를 사용하면 모델, 양자화, 컨텍스트, 배치 크기의 모든 조합에 대해 정확한 VRAM 요구량을 계산할 수 있습니다. 구성을 선택하면 어떤 GPU에 적합한지 확인할 수 있습니다.',
          component: 'VramCalculator',
        },
        quantization: {
          id: 'quantization-levels',
          title: '양자화 수준이란 무엇입니까?',
          image: '/images/vram-calculator-local-llm-quant-levels-en.svg',
          imageCaption: '양자화 수준 비교: FP16(품질 100%), Q8(99%), Q5(95%, 권장), Q4(90~95%), Q3(80~85%), Q2(70%). Q5는 7B 모델을 14 GB에서 5 GB로 줄이면서 품질 손실은 5%에 불과합니다. 품질 백분율은 대략적인 경험치이며 측정값이 아닙니다.',
          content: '🔍 **핵심 인사이트:** 양자화는 파일 크기와 품질을 맞바꿉니다. Q5가 최적의 균형점입니다(품질 95%, 크기 64% 감소). Q4는 대부분의 사용자에게 적합합니다. Q3 이하는 엣지 디바이스나 VRAM이 심각하게 부족한 경우에만 사용하십시오. 품질 백분율은 대략적인 경험치이며 측정값이 아닙니다.',
          rows: [
            { '양자화': 'FP16 (16비트)', '크기 감소': '없음 (기준)', '품질': '100% (완벽)', '속도': '기준', '사용 사례': '연구, 파인튜닝' },
            { '양자화': 'Q8 (8비트)', '크기 감소': '47%', '품질': '99% (차이 없음)', '속도': '기준', '사용 사례': '프로덕션, 로컬 서버' },
            { '양자화': 'Q6 (6비트)', '크기 감소': '59%', '품질': '99% (미미한 차이)', '속도': '기준', '사용 사례': '균형 사용' },
            { '양자화': 'Q5 (5비트)', '크기 감소': '64%', '품질': '95% (약간의 손실)', '속도': '기준', '사용 사례': '좋은 압축, 소비자용' },
            { '양자화': 'Q4 (4비트)', '크기 감소': '69%', '품질': '90~95% (허용 가능)', '속도': '기준', '사용 사례': '최대 압축' },
            { '양자화': 'Q3 (3비트)', '크기 감소': '76%', '품질': '80~85% (눈에 띄는 손실)', '속도': '더 빠름', '사용 사례': '극단적 압축, CPU용' },
            { '양자화': 'Q2 (2비트)', '크기 감소': '76%', '품질': '70% (가시적 손실)', '속도': '가장 빠름', '사용 사례': '소형 모델, 엣지 디바이스' },
          ],
          columns: ['양자화', '크기 감소', '품질', '속도', '사용 사례'],
        },
        quickRef: {
          id: 'quick-reference',
          title: '빠른 참조 표: 모델 및 양자화별 VRAM',
          image: '/images/vram-calculator-local-llm-quick-ref-en.svg',
          imageCaption: 'VRAM 빠른 참조 매트릭스: FP16, Q8, Q5, Q4 양자화에서 3B~70B 모델. 초록색 = 12 GB GPU에 적합. 황색 = 16~24 GB 필요. 빨간색 = 40 GB 이상 또는 멀티 GPU 필요.',
          rows: [
            { '모델': '3B', 'FP16': '6 GB', 'Q8': '3.2 GB', 'Q5': '2.1 GB', 'Q4': '1.8 GB' },
            { '모델': '7B', 'FP16': '14 GB', 'Q8': '7.4 GB', 'Q5': '5 GB', 'Q4': '4.3 GB' },
            { '모델': '13B', 'FP16': '26 GB', 'Q8': '13.8 GB', 'Q5': '9.3 GB', 'Q4': '8 GB' },
            { '모델': '32B', 'FP16': '64 GB', 'Q8': '34 GB', 'Q5': '22.8 GB', 'Q4': '19.6 GB' },
            { '모델': '70B', 'FP16': '140 GB', 'Q8': '74.4 GB', 'Q5': '49.9 GB', 'Q4': '43 GB' },
          ],
          columns: ['모델', 'FP16', 'Q8', 'Q5', 'Q4'],
        },
        realWorld: {
          id: 'real-world-examples',
          title: '실제 사례',
          image: '/images/vram-calculator-local-llm-gpu-scenarios-en.svg',
          imageCaption: '실제 GPU 시나리오: RTX 4090(24 GB), RTX 4080(16 GB), RTX 4070 Ti(12 GB), M5 Max Mac(36 GB), RTX 3060(12 GB) — 각 GPU에서 다양한 양자화 수준으로 실행 가능한 Llama 3.3 모델.',
          content: [
            '일반적인 시나리오에 대한 실용적인 VRAM 계산:',
            '⚠️ **주의:** 이 계산은 모델 가중치만을 대상으로 합니다. 컨텍스트, 배치 처리, 시스템 오버헤드를 위해 25~40%를 추가하십시오. 예: 13B Q5 = 9.3 GB 모델 + 2~3 GB 오버헤드 = 실제 10~11 GB.',
          ],
          items: [
            '**RTX 4070 Ti (12 GB)**: 7B 모델 Q4 = 4.3 GB ✓(여유 충분). 13B 모델 Q5 = 9.3 GB ✓(컨텍스트/배칭 없이 작동).',
            '**RTX 4090 (24 GB)**: Llama 3.3 70B Q5 = 49.9 GB ✗(너무 큼). Llama 3.3 70B Q4 = 43 GB ✗(여전히 초과). Llama 3.3 70B Q4 + 오프로딩 = 작동(느림, 3~5 tok/sec).',
            '**M5 Max Mac (36 GB)**: 13B 모델 FP16 = 26 GB ✓(작동). 70B 모델은 실용적이지 않습니다. Q2_K GGUF 파일만으로도 컨텍스트를 제외하고 약 26.4 GB이며 품질 저하가 뚜렷합니다.',
          ],
        },
        overhead: {
          id: 'hidden-overhead',
          title: '숨겨진 VRAM 오버헤드를 어떻게 고려해야 합니까?',
          image: '/images/vram-calculator-local-llm-overhead-en.svg',
          imageCaption: '숨겨진 VRAM 오버헤드 분석: 컨텍스트 윈도우(4k 토큰 기준 2~3 GB), 배치 처리(batch=4 시 ×4), 시스템 오버헤드(500 MB~1 GB), 총 안전 마진 25~40%.',
          content: [
            '**공식은 모델 가중치만 계산합니다.** 실제 VRAM 사용량은 여러 요소로 인해 더 높습니다. 계산된 양 이상으로 25~40%를 추가로 확보하십시오.',
            '컨텍스트 윈도우(키-값 캐시)는 추론 중 대화 기록을 저장합니다. 7B 모델에서 4k 토큰 컨텍스트는 약 2~3 GB를 사용합니다.',
            '📌 **핵심 포인트:** 배치 처리는 VRAM 사용량을 선형으로 증가시킵니다. 동시 프롬프트가 추가될 때마다(여러 요청을 동시에 처리할 때) 컨텍스트 길이에 따라 500 MB~2 GB의 추가 메모리가 사용됩니다. batch=4로 실행하면 단일 요청 VRAM에 4를 곱하고 오버헤드를 추가하십시오.',
            '운영 체제와 추론 엔진 프레임워크(Ollama, vLLM, llama.cpp)의 시스템 오버헤드로 500 MB~1 GB가 예약됩니다. GPU를 선택할 때는 항상 안전 마진을 유지하십시오.',
          ],
        },
        hardwareGuide: {
          id: 'hardware-fit',
          title: '내 GPU에 맞는 로컬 LLM은? 2026 가이드',
          content: [
            '위의 인터랙티브 계산기를 사용하여 정확한 적합 여부를 확인하십시오. 아래는 일반적인 GPU 시나리오와 권장 모델입니다.',
          ],
          items: [
            '**RTX 3060 (12 GB):** 최선의 모델: Qwen3 8B Q5(5.7 GB) ✓. 대안: 8B 모델 Q4(4.9 GB) ✓. 불가: 32B 이상 모델.',
            '**RTX 4070 (12 GB):** 최선의 모델: Qwen3 14B Q4(8.6 GB) ✓. 여유 있는 옵션: 8B 모델 Q5(5.7 GB) ✓. 불가: 32B 모델.',
            '**RTX 4070 Ti (12 GB):** 최선의 모델: Qwen3 14B Q5 (10 GB) ✓. 빡빡한 적합: 13B 모델 Q4(8 GB) ✓. 비권장: 배치 처리.',
            '**RTX 4080 (16 GB):** 최선의 모델: Qwen3 14B Q5(10 GB) ✓ 여유. 빡빡: Qwen3 14B Q8(14.9 GB). 32B Q4(19.6 GB)는 오프로딩이 필요합니다.',
            '**RTX 4090 (24 GB):** 최선의 모델: Qwen3 32B Q4(19.6 GB) ✓. 빡빡: 32B Q5(22.8 GB). 오프로딩 사용: Llama 3.3 70B Q4(43 GB).',
            '**RTX 5090 (32 GB):** 최선의 모델: 32B Q6(26.4 GB) ✓. Llama 3.3 70B Q4(43 GB)나 Q3(34 GB)는 오프로딩이 필요합니다.',
            '**계산 결과가 카드 용량을 넘습니까?** 더 큰 카드를 바로 구매하는 대신 [VRAM이 부족할 때 GPU 대여](/ko/power-local-llm/best-cloud-gpu-providers)를 이용할 수 있습니다.',
          ],
        },
        accuracy: {
          id: 'accuracy',
          title: '공식은 얼마나 정확합니까?',
          image: '/images/vram-calculator-local-llm-accuracy-en.svg',
          imageCaption: 'VRAM 공식 정확도 ±5%: 양자화 형식(GGUF vs GPTQ vs AWQ), 모델 아키텍처(Transformer vs MoE), 추론 엔진(vLLM vs llama.cpp vs Ollama)에 따른 차이.',
          content: [
            '정확한 파라미터 수를 사용하면 공식 결과는 비교한 GGUF 파일 크기(bartowski 배포판, 3B~70B)와 약 ±5% 이내입니다.',
            '변동 요인에는 다음이 포함됩니다: 다양한 양자화 형식(GGUF vs safetensors vs AWQ), 모델 아키텍처(Transformer vs 비-Transformer), 추론 엔진별 최적화(vLLM, llama.cpp, Ollama).',
            '2026년 4월 기준, 공식을 추정값으로 사용하십시오. GPU 구매 시 컨텍스트 오버헤드, 배칭, 시스템 프로세스를 고려하여 항상 25% 안전 마진을 추가하십시오.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'VRAM 계산에서 흔히 저지르는 실수',
          image: '/images/vram-calculator-local-llm-mistakes-en.svg',
          imageCaption: '4가지 흔한 VRAM 실수: 컨텍스트 오버헤드 간과(1.5~3 GB 추가), 70B 파라미터를 70 GB VRAM으로 혼동, 시스템 오버헤드 1~2 GB 무시, 계산된 크기 그대로의 GPU 구매(25% 마진 없음).',
          items: [
            '**컨텍스트 오버헤드를 잊어버리는 것.** 7B 모델 Q4는 4.3 GB이지만, 4k 컨텍스트가 추가되면 총 5~6 GB가 필요합니다.',
            '**양자화를 고려하지 않고 HuggingFace에서 모델 크기를 사용하는 것.** 70B는 700억 파라미터를 의미하며 70 GB VRAM이 아닙니다.',
            '**시스템 오버헤드를 고려하지 않는 것.** 모델이 GPU VRAM을 100% 사용하지는 않습니다. OS와 추론 엔진을 위해 1~2 GB를 확보하십시오.',
            '**계산된 크기와 딱 맞는 GPU를 구매하는 것.** 항상 25% 이상 여유 있는 GPU를 구매하십시오. 계산 결과가 18 GB라면 24 GB GPU를 선택하십시오.',
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: '지역별 배포 시 고려 사항',
          content: [
            '**유럽 연합 (GDPR):** 자체 하드웨어에서 로컬 추론을 하면 프롬프트와 출력이 자체 시스템에 남아 이 단계에서는 제3국 이전이 없습니다. 그것만으로 처리가 GDPR을 준수하게 되는 것은 아닙니다.',
            '**일본 (APPI):** 개인정보 보호에 관한 법률(APPI)은 신중한 데이터 처리를 요구합니다. 디바이스 내 LLM 추론은 일본 외부로의 데이터 전송 및 처리를 줄입니다. 이 계산기를 사용하여 일본 기업 배포 시스템의 크기를 산정하십시오.',
            '**중국 (데이터보안법):** 중국은 2021년 데이터보안법 등으로 데이터 보안과 국경 간 이전을 규율합니다. 국내 서버에서의 로컬 추론은 이 단계의 국외 전송을 피하지만 다른 의무는 남습니다. 이 공식은 Qwen3 같은 모델 배포에도 적용됩니다.',
            '모든 지역에서 로컬 추론은 클라우드 API보다 제3자에게 보내는 데이터를 줄입니다. 규정 준수 평가를 대신하지 않으며, 법률 자문이 아닙니다.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'FAQ: VRAM 및 GPU 요구 사항',
          faqs: [
            { q: '이 공식은 모든 모델 유형에 적용됩니까?', a: '예. (모델 파라미터 수(B) × 유효 비트) ÷ 8 공식은 모든 Transformer 기반 모델(Llama, Qwen, Mistral 등)에 적용됩니다. 비-Transformer 아키텍처(RNN 등)는 드물며 조정이 필요할 수 있습니다.' },
            { q: '어떤 양자화 수준을 사용해야 합니까?', a: '대부분의 용도에서: Q5가 최적의 균형을 제공합니다(품질 95%, 크기 64% 감소). 소비자용 GPU: Q4가 표준입니다(품질 90~95%, 75% 감소). 프로덕션용: VRAM이 허용한다면 Q8(품질 99%). 다른 선택이 없는 경우를 제외하고 Q3 이하는 피하십시오. 품질 백분율은 대략적인 경험치이며 측정값이 아닙니다.' },
            { q: '시스템 RAM은 얼마나 필요합니까?', a: '오프로딩을 위해 최소 16 GB가 필요합니다. VRAM 오프로딩(CPU 유출)을 사용하는 경우 시스템 RAM이 대체 저장소가 됩니다. 배치 처리의 경우 모델 오프로드 요구 사항 외에 8~16 GB의 시스템 RAM을 추가하십시오. 단일 사용자 채팅의 경우 16 GB로 충분합니다.' },
            { q: '배치 크기가 VRAM 계산에 영향을 줍니까?', a: '예. 공식은 단일 요청에 대한 VRAM을 계산합니다. 배치 크기는 VRAM을 선형으로 증가시킵니다: 동시 요청이 추가될 때마다 컨텍스트 길이에 따라 약 500 MB~2 GB가 추가됩니다. batch=4로 실행하는 경우 계산된 양에 2~8 GB를 추가하십시오.' },
            { q: '12 GB GPU에서 70B 모델을 실행할 수 있습니까?', a: '극단적 양자화(Q2, 눈에 띄는 품질 손실)와 CPU 오프로딩(매우 느림, 1~3 tokens/sec)을 사용해야만 가능합니다. 실용적이지 않습니다. 더 나은 옵션: 13B 모델 Q4(동일한 VRAM, 훨씬 빠르고 품질도 우수)를 사용하십시오.' },
            { q: '실제 VRAM 사용량이 계산된 값보다 낮으면 어떻게 됩니까?', a: '공식은 모델 가중치만 계산하므로 실제 사용량은 보통 더 많습니다. 실제 사용량이 낮다는 것은 배치 처리, 긴 컨텍스트, 또는 안전 마진을 위한 여유 공간이 더 있다는 의미입니다. nvidia-smi를 사용하여 실제 사용량을 측정한 다음 모델을 벤치마크하여 성능을 확인하십시오.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 읽기',
          items: [
            '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) -- 예산에 맞는 완전한 GPU 및 CPU 권장 사항.',
            '[로컬 LLM 최고의 GPU](/ko/local-llms/best-gpus-for-local-llms) -- RTX 4090, 4080, 4070 Ti 벤치마크 및 비용 분석.',
            '[24 GB VRAM에서 70B 모델 실행하기](/ko/local-llms/run-70b-models-24gb-vram) -- 대형 모델을 위한 양자화 및 오프로딩 기법.',
            '[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) -- Q4, Q5, Q8 형식과 품질 절충점에 대한 심층 분석.',
            '[로컬 LLM 전력 소비](/ko/local-llms/local-llm-power-consumption) -- PSU, 냉각 및 전기 비용 분석.',
            '[멀티 GPU 로컬 LLM](/ko/local-llms/multi-gpu-local-llms) -- 70B 이상 모델을 위한 레이어 분할 및 분산 추론.',
            '[VRAM이 부족할 때 GPU 대여](/ko/power-local-llm/best-cloud-gpu-providers) -- 카드의 VRAM이 부족할 때의 대여 옵션.',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[GGUF 명세](https://github.com/ggerganov/ggml/blob/master/docs/gguf.md) -- ggerganov/ggml의 양자화 파일 형식 문서.',
            '[Transformers 양자화 문서](https://huggingface.co/docs/transformers/quantization) -- Hugging Face 공식 양자화 방법 가이드.',
            '[Ollama 문서](https://ollama.ai) -- 모델 관리를 위한 공식 Ollama 가이드.',
            '[vLLM 성능 가이드](https://docs.vllm.ai) -- vLLM 프레임워크 최적화 문서.',
            'VRAM이 모델 크기를 제한하지만, 모델 크기만이 출력 품질의 유일한 제한 요소는 아닙니다. 더 큰 컨텍스트 윈도우는 더 나은 응답을 가능하게 합니다: [컨텍스트 윈도우 설명](https://www.promptquorum.com/prompt-engineering/context-windows-explained-why-ai-forgets)에서 제한 안에서 작동하는 방법을 확인하십시오.',
          ],
        },
      },
    },
  };
