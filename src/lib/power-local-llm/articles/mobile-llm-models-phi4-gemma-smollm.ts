// Power Local LLM — Best Mobile LLM Models in 2026: Phi-4 Mini vs Gemma 3 vs SmolLM
// Slug: mobile-llm-models-phi4-gemma-smollm
// All 9 languages (en, es, pt, de, fr, ja, zh, ar, ko) have full content blocks.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: 'Best Mobile LLM Models for Phones in 2026: Phi-4 Mini vs Gemma 3 vs SmolLM',
    seoTitle: 'Best Mobile LLM Models for Phones 2026: 6 Compared',
    intro:
      'Six small language models cover almost every mobile use case in 2026: Phi-4 Mini (3.8B), Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, and Llama 3.2 3B. They differ on tokens-per-second, memory footprint, and quality on chat, summarisation, translation, and short-form drafting. This guide compares them with indicative speed estimates for iPhone 17 Pro and Galaxy S25 Ultra (not PromptQuorum measurements), gives a per-tier verdict (flagship / mid-range / budget), shows which phone to buy or keep for local AI, lists download sizes in MB, covers newer models (SmolLM 3, Gemma 3n) and on-device image captioning, and explains why Q4_K_M quantisation is the default for mobile.',
    metaDescription:
      'Best LLM for phones in 2026: Phi-4 Mini on 8 GB+ RAM, SmolLM 2 for speed, Qwen3 for languages. Six mobile models compared by speed, size and RAM.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-en.webp',
    twitterDescription:
      'Best mobile LLMs in 2026: Phi-4 Mini (smartest), SmolLM 2 (speed), Qwen3 (multilingual), Gemma 3 1B (older phones), Gemma 3 4B (balanced), Llama 3.2 3B (workhorse).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Mobile users picking a local LLM model for iPhone or Android — including travellers, privacy-focused users, and developers building offline mobile AI features.',
    readTime: '12 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'best mobile LLM model',
    targetKeywords: [
      'best mobile llm model',
      'phi-4 mini vs gemma 3',
      'smollm 2 mobile',
      'qwen 3 1.7b mobile',
      'llama 3.2 3b mobile',
      'small llm for phone',
      'best on-device llm 2026',
      'mobile llm models',
      'best llm for phone',
      'best phone for local llm',
      'smollm 3',
      'gemma 3n',
      'on-device multimodal model',
    ],
    leadAnswerBlock:
      '**For most flagship phones (8 GB+ RAM) in 2026, Phi-4 Mini (3.8B) at Q4_K_M quantisation is the smartest model that runs at usable speed (~13–18 tokens/sec on iPhone 17 Pro).** For older 6 GB phones, Qwen3 1.7B or SmolLM 2 1.7B fit comfortably and produce coherent short-form responses. SmolLM 2 1.7B is the fastest of the 1.7B–4B models on every reference phone; Gemma 3 1B is faster still. Qwen3 1.7B is the strongest multilingual option (its model card states 100+ languages and dialects, without naming them). Gemma 3 4B is the balanced default if Phi-4 Mini is unavailable in your app. Gemma 3 1B is the lightweight pick for very old phones (4 GB RAM). Llama 3.2 3B is the most widely supported 3B workhorse with the broadest tool support. The best phone for local LLMs is the one with the most RAM and the newest flagship chip — 8 GB RAM is the practical minimum for the 3B–4B models, 12 GB for Q5_K_M.',
    quickAnswerTop: {
      question: 'What is the best local LLM model for mobile in 2026?',
      answer:
        'Phi-4 Mini (3.8B) is the smartest model that runs at usable speed on flagship phones (8 GB+ RAM) — ~13–18 tokens/sec on iPhone 17 Pro. SmolLM 2 1.7B is the fastest of the 1.7B–4B models on every reference phone; Gemma 3 1B is faster. Qwen3 1.7B is the best multilingual choice. Gemma 3 4B is the balanced default. Gemma 3 1B works on very old phones (4 GB RAM). Llama 3.2 3B is the best 3B workhorse. All six should be downloaded as Q4_K_M GGUF — the standard mobile quantisation that preserves ~95% of original quality at one-quarter the size.',
      bullets: [
        'Phi-4 Mini (3.8B) — smartest small model. Best on 8 GB+ phones (iPhone 17 Pro: ~13–18 tok/sec).',
        'Gemma 3 4B — balanced default. Solid quality but slower than Phi-4 Mini on the same hardware.',
        'Gemma 3 1B — for older phones (4 GB RAM). Fast but limited reasoning depth.',
        'SmolLM 2 1.7B — fastest tokens/sec of the 1.7B–4B models on every reference phone. Best for snappy chat on mid-range devices.',
        'Qwen3 1.7B — strongest multilingual mobile model (100+ languages). Best for translation, non-English chat.',
        'Llama 3.2 3B — most widely supported 3B workhorse. Best 3B for tool calling, RAG, and broadly compatible apps.',
        'Quantisation: download Q4_K_M GGUF for all six. Q5/Q6 only if your phone has 12 GB+ RAM and the app supports it.',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'Which Mobile Model Should You Pick?', anchor: '#which-model' },
      { label: 'Mobile Model Comparison Table', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini: Smartest Small Model', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B: Balanced Default', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B: Lightweight Pick for Older Phones', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B: Fastest Tokens per Second', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B: Strongest Multilingual Mobile Model', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B: Reliable 3B Workhorse', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3 and Gemma 3n: Newer Small Models', anchor: '#newer-models' },
      { label: 'Gemma 4, Qwen3.5, Granite 4.2 and Ministral 3: Newest Small Models', anchor: '#latest-small-models' },
      { label: 'Quantisation for Mobile: Q4_K_M Is the Default', anchor: '#quantization' },
      { label: 'Model Download Sizes in MB', anchor: '#download-sizes' },
      { label: 'Per-Tier Verdict: Flagship vs Mid-Range vs Budget', anchor: '#per-tier-verdict' },
      { label: 'Best Phones for Running Local LLMs', anchor: '#best-phones' },
      { label: 'Multimodal on Phones: Image Captions and Alt Text', anchor: '#on-device-vision' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini (3.8B) is the smartest small model in 2026.** Best for flagship phones with 8 GB+ RAM — runs at ~13–18 tokens/sec on iPhone 17 Pro and ~10–15 on iPhone 16 Pro. Strongest reasoning per parameter of any sub-4B model.',
          '**SmolLM 2 1.7B is the fastest of the 1.7B–4B models on every reference phone; Gemma 3 1B is faster still.** ~26–32 tok/sec on iPhone 17 Pro, ~20–28 on Galaxy S25 Ultra. Best when responsiveness matters more than answer depth (snappy chat, autocomplete-style tasks).',
          '**Qwen3 1.7B is the strongest multilingual mobile model.** Its model card states support for 100+ languages and dialects but does not name them, so check your language before relying on it. Best choice for translation, non-English drafting, and travel use.',
          '**Gemma 3 4B is the balanced default.** Slightly slower than Phi-4 Mini on the same hardware but matches it on chat and summarisation. Best when Phi-4 Mini is unavailable in your app or you want Google\'s training-data mix.',
          '**Gemma 3 1B is the lightweight pick for older phones.** Fits in 4 GB RAM (iPhone SE 3rd gen, older Android). Limited multi-step reasoning but produces coherent 1–2 paragraph responses faster than any other model on weak hardware.',
          '**Llama 3.2 3B is the most widely supported 3B workhorse.** Best tool-calling support among the six, broadest app compatibility, strongest community fine-tunes. Slightly behind Phi-4 Mini on raw quality but more reliable in edge cases.',
          '**Q4_K_M is the standard mobile quantisation in 2026.** Preserves ~95% of original quality at one-quarter the file size. Use Q5_K_M or Q6_K only on 12 GB+ phones (iPhone 17 Pro / Pro Max) and only if the app supports it.',
          '**The best phone for local AI is decided by RAM first, chip second.** 8 GB RAM is the practical minimum for 3B–4B models; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) adds Q5_K_M headroom. Sustained generation heats the phone, so a smaller model is the fix for long sessions, not a bigger one.',
          '**Only Gemma 3 4B among the six accepts images.** The other five are text-only. SmolLM 3 (3B) and Gemma 3n (E2B/E4B) are newer models worth knowing but are not in the speed comparison because no verified on-device speed numbers exist for them yet.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Models compared:** Phi-4 Mini 3.8B, Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B (all Q4_K_M GGUF).',
          '**Reference devices:** iPhone 17 Pro (A19 Pro), iPhone 16 Pro (A18 Pro, 8 GB), Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G4), OnePlus 13 (Snapdragon 8 Elite). Speed figures on this page are indicative estimates, not measurements made by PromptQuorum; real speed varies with the app, runtime, quantisation, phone temperature and settings.',
          '**Inference engines:** llama.cpp via PocketPal AI (default), MLC LLM via MLC Chat (Metal-accelerated on iPhone), Ollama via Termux (Android).',
          '**Memory footprint (Q4_K_M):** Phi-4 Mini ~2.7 GB, Gemma 3 4B ~2.9 GB, Llama 3.2 3B ~2.2 GB, Qwen3 1.7B ~1.1 GB, SmolLM 2 1.7B ~1.1 GB, Gemma 3 1B ~720 MB.',
          '**Minimum RAM (active):** 6 GB phone for 1.7B models; 8 GB phone for 3B–4B models; 4 GB phone for Gemma 3 1B only.',
          '**Fastest tokens/sec on iPhone 17 Pro:** Gemma 3 1B ~35–45, SmolLM 2 ~26–32, Qwen3 1.7B ~24–32, Llama 3.2 3B ~16–22, Phi-4 Mini ~13–18, Gemma 3 4B ~10–13.',
          '**Source quantisation:** all six available as Q4_K_M GGUF on Hugging Face and via PocketPal AI / MLC Chat / LM Studio.',
          '**Download size (Q4_K_M, MB):** Gemma 3 1B ~720, Qwen3 1.7B ~1,100, SmolLM 2 ~1,100, Llama 3.2 3B ~2,200, Phi-4 Mini ~2,700, Gemma 3 4B ~2,900 — see the size table below.',
          '**Newer models not in the speed comparison:** SmolLM 3 (3B, Hugging Face, July 2025) and Gemma 3n (E2B / E4B, Google). Image input: Gemma 3 4B only among the six.',
          '**Newest small models (Ollama library, not tested by PromptQuorum):** Gemma 4 E2B/E4B (from 4.6 / 6.6 GB), Qwen3.5 0.8B/2B/4B (from 1.2 / 2.7 / 3.3 GB), Granite 4.2 3B (2.2 GB), Ministral 3 3B (3.0 GB).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: 'Which Mobile Model Should You Pick?',
        content:
          '**For most flagship phones (iPhone 16 Pro / 17 Pro, Galaxy S25 Ultra, OnePlus 13), pick Phi-4 Mini (3.8B Q4_K_M).** It is the smartest sub-4B model and runs at usable conversational speed. Pick a different model only when you have a specific need it does not cover — speed (SmolLM 2), multilingual (Qwen3), or older-phone compatibility (Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pick Phi-4 Mini for flagship 8 GB+ phones (smartest), SmolLM 2 1.7B for speed, Qwen3 1.7B for multilingual, Gemma 3 1B for 4 GB phones, Llama 3.2 3B for tool calling, and Gemma 3 4B as the balanced default when Phi-4 Mini is unavailable.',
          },
          {
            type: 'plain-terms',
            text: 'There is no single best mobile model — the right pick depends on your phone and what you do with it. If your phone is from the last two years and has 8 GB or more RAM, install Phi-4 Mini. If you mostly chat in a non-English language, install Qwen3. If you want quicker replies even at the cost of some quality, install SmolLM 2. If your phone is older or has only 4 GB RAM, install Gemma 3 1B. The differences are real but small enough that any of these will produce coherent answers — none are cloud-quality.',
          },
        ],
        decisionBlock: {
          title: 'Decision: Which Mobile Model?',
          localIf: [
            'Flagship phone with 8 GB+ RAM (iPhone 16 Pro/17 Pro, Galaxy S25 Ultra, OnePlus 13) → Phi-4 Mini 3.8B',
            'Need quick replies from a model larger than 1B → SmolLM 2 1.7B',
            'Non-English use (translation, multilingual chat) → Qwen3 1.7B',
            'Need broad app compatibility, tool calling, or RAG → Llama 3.2 3B',
            'Older phone with 4 GB RAM → Gemma 3 1B',
            'Phi-4 Mini unavailable in your app, need 4B-class quality → Gemma 3 4B',
          ],
          cloudIf: [
            'Multi-step reasoning, complex code generation, or long-document analysis → use cloud or remote-connect to a home machine running 70B+',
            'Dense OCR or accuracy-critical image analysis → cloud apps; simple image captions can run on-device with Gemma 3 4B (see Multimodal on Phones below)',
            'Long-form creative writing where coherence over 3,000+ tokens matters → cloud or 8B+ on a desktop',
          ],
          quick: [
            'Default for most users: Phi-4 Mini 3.8B',
            'Fastest of the 1.7B–4B models: SmolLM 2 1.7B',
            'Best multilingual: Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'If unsure, start with Phi-4 Mini on a flagship phone or SmolLM 2 1.7B on a mid-range phone — both download in under 5 minutes on a fast connection and are reversible. Try one prompt you actually care about (a real email to summarise, a real question to answer). If the quality feels acceptable, you have your default. If not, swap to a sibling model in 30 seconds via PocketPal AI or LM Studio.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-en.svg',
        imageCaption: '4-step model selection guide for mobile LLMs: check phone RAM, match phone tier (4 GB to 8 GB+), pick use case (speed, multilingual, or quality), then install Q4_K_M GGUF via PocketPal AI or LM Studio.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Mobile Model Comparison Table',
        content:
          '**The four-column table below is the fast extraction layer — pick a row by phone tier or use case.** Tokens/sec figures are indicative estimates (not PromptQuorum measurements) that assume Q4_K_M quantisation on iPhone 17 Pro using PocketPal AI (llama.cpp). Numbers are 15–25% lower on iPhone 16 Pro and roughly 10–20% lower on Galaxy S25 Ultra running the same Q4_K_M GGUF via MLC Chat or Termux+Ollama.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini is the smartest, SmolLM 2 1.7B the fastest of the 1.7B–4B models, Qwen3 1.7B is the best multilingual, Gemma 3 1B is the smallest viable, Llama 3.2 3B is the strongest 3B workhorse, and Gemma 3 4B is the balanced default.',
          },
          {
            type: 'plain-terms',
            text: 'Read this table top-to-bottom in size order, or jump to the row that matches your phone tier. The "Best for" column is what to optimise for — pick the row whose strength matters most to you and ignore the others.',
          },
        ],
        columns: ['Model', 'Size', 'Tokens/sec (17 Pro)', 'Best for'],
        rows: [
          { 'Model': 'Phi-4 Mini', 'Size': '3.8B', 'Tokens/sec (17 Pro)': '~13–18', 'Best for': 'Smartest small model — flagship default' },
          { 'Model': 'Gemma 3 4B', 'Size': '4B', 'Tokens/sec (17 Pro)': '~10–13', 'Best for': 'Balanced default when Phi-4 Mini unavailable' },
          { 'Model': 'Gemma 3 1B', 'Size': '1B', 'Tokens/sec (17 Pro)': '~35–45', 'Best for': 'Older phones (4 GB RAM)' },
          { 'Model': 'SmolLM 2', 'Size': '1.7B', 'Tokens/sec (17 Pro)': '~26–32', 'Best for': 'Fastest of the 1.7B–4B models, snappy chat' },
          { 'Model': 'Qwen3', 'Size': '1.7B', 'Tokens/sec (17 Pro)': '~24–32', 'Best for': 'Best multilingual (100+ languages)' },
          { 'Model': 'Llama 3.2', 'Size': '3B', 'Tokens/sec (17 Pro)': '~16–22', 'Best for': 'Strongest 3B option, tool calling, RAG' },
        ],
        note:
          '**Note on speed-quality trade-off:** Tokens/sec scales inversely with parameter count when running on the same chip — a 1B model is roughly 2.5–3× faster than a 3.8B model on identical hardware. Quality scales with parameters but not linearly: Phi-4 Mini (3.8B) reasoning quality is closer to a 7B model than a 1.7B model thanks to Microsoft\'s training-data mix. Use the table to balance: faster model = quicker reply, smarter model = better answer for hard questions.',
        callouts: [
          {
            type: 'tip',
            text: 'iPhone 16 Pro tokens/sec is roughly 15–25% lower than iPhone 17 Pro for every model in this table — A18 Pro vs A19 Pro chip difference. Galaxy S25 Ultra (Snapdragon 8 Elite) is roughly 10–20% lower than iPhone 17 Pro on the same Q4_K_M GGUF, mostly because Termux+Ollama on Android does not yet leverage the Snapdragon Hexagon NPU the way MLC Chat leverages Apple Metal.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-en.webp',
        imageCaption: 'Six mobile LLM models compared at Q4_K_M, with indicative speeds for iPhone 17 Pro: Phi-4 Mini (3.8B, ~13–18 tok/sec) is the smartest; SmolLM 2 (1.7B, ~26–32 tok/sec) is the fastest of the 1.7B–4B models; Qwen3 (1.7B) is the best multilingual; Gemma 3 1B (~35–45 tok/sec) works on 4 GB phones.',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini: Smartest Small Model',
        content:
          '**Phi-4 Mini (3.8B parameters, Microsoft, February 2025) is the smartest sub-4B model in 2026 thanks to a training-data mix optimised for reasoning over breadth.** It outperforms Gemma 3 4B and Llama 3.2 3B on chain-of-thought tasks despite being a similar size. Use it as the default on any phone with 8 GB+ RAM.',
        items: [
          '**Parameters and training:** 3.8B parameters; trained on a Microsoft-curated mix of high-quality web text, synthetic reasoning chains, and academic content. Architecture is a Transformer with grouped-query attention.',
          '**Memory footprint:** ~2.7 GB at Q4_K_M, ~3.5 GB at Q5_K_M. Fits comfortably on iPhone 16 Pro / 17 Pro (8 GB) and Galaxy S25 Ultra (12 GB) with room for the OS.',
          '**Speed (tokens/sec):** iPhone 17 Pro ~13–18, iPhone 16 Pro ~10–15, Galaxy S25 Ultra ~10–15 (Termux+Ollama), iPhone 14 Pro ~6–10 (slow but functional).',
          '**Quality strengths:** chain-of-thought reasoning, summarisation, factual Q&A, basic code generation. Outperforms similarly-sized open models on standard benchmarks (MMLU, GSM8K).',
          '**Quality weaknesses:** narrower world knowledge than Llama 3.2 3B (less Common Crawl exposure); shorter natural creative writing than Gemma 3 4B; weaker multilingual than Qwen3 1.7B outside English.',
          '**Best for:** users with a flagship phone who want the smartest single-model default for English-language chat, summarisation, and reasoning.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Mini benefits from a system prompt that explicitly invokes step-by-step reasoning ("Think through this carefully before answering"). The training data was heavy on reasoning chains, so prompting in that style consistently produces better answers than terse instructions. For quick chat, no system prompt is needed; the default behaviour is already conversational.',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B: Balanced Default',
        content:
          '**Gemma 3 4B (Google DeepMind, 2025) is the balanced default when Phi-4 Mini is unavailable in your app or you prefer Google\'s training-data mix.** Slightly slower than Phi-4 Mini on identical hardware but matches it on chat and summarisation, with broader natural-language coverage.',
        items: [
          '**Parameters and training:** 4B parameters; trained on Google\'s curated mix of web text, code, and multilingual data. Same architecture family as Gemma 2 with extended context.',
          '**Memory footprint:** ~2.9 GB at Q4_K_M, ~3.7 GB at Q5_K_M. Fits on 8 GB+ phones; tight on 6 GB phones (use Phi-4 Mini or smaller instead).',
          '**Speed (tokens/sec):** iPhone 17 Pro ~10–13, iPhone 16 Pro ~7–10, Galaxy S25 Ultra ~7–10 (slightly slower than Phi-4 Mini despite similar size due to architecture differences).',
          '**Quality strengths:** natural conversational tone, strong summarisation, broader world knowledge than Phi-4 Mini (Common Crawl exposure), decent multilingual.',
          '**Quality weaknesses:** weaker chain-of-thought reasoning than Phi-4 Mini; slower tokens/sec on the same hardware; not always the first model added to mobile apps (lags Phi-4 Mini in PocketPal AI release timing).',
          '**Best for:** flagship phone users who want a Google-trained model as a Phi-4 Mini alternative, particularly for everyday chat, summarisation, and short drafting.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4B uses a different chat template than Phi-4 Mini — verify your app uses the correct Gemma template (with `<start_of_turn>` markers). Wrong template produces broken or repetitive output. PocketPal AI, MLC Chat, and LM Studio detect this automatically; LLM Farm requires manual selection of the Gemma template under Model Settings.',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B: Lightweight Pick for Older Phones',
        content:
          '**Gemma 3 1B (Google DeepMind, 2025) is the smallest viable mobile model in 2026 — ~720 MB at Q4_K_M and runs on 4 GB phones.** Quality is limited to short coherent responses (1–2 paragraphs) but at ~720 MB it is the one model of the six in this guide below 1 GB at Q4_K_M, which makes it this guide\'s pick for weak hardware.',
        items: [
          '**Parameters and training:** 1B parameters; same Gemma 3 family architecture as the 4B model but with reduced training compute. Trained for efficient inference on edge devices.',
          '**Memory footprint:** ~720 MB at Q4_K_M, ~900 MB at Q5_K_M. Runs on iPhone SE 3rd gen, iPhone 12 / 13, older Android (4 GB RAM minimum).',
          '**Speed (tokens/sec):** iPhone 17 Pro ~35–45, iPhone 16 Pro ~28–38, iPhone 14 ~20–28, older Android (4 GB) ~10–15. Fastest model in this lineup on every device.',
          '**Quality strengths:** speed, low memory footprint, coherent short-form responses, low battery drain.',
          '**Quality weaknesses:** weak multi-step reasoning, frequent factual errors on niche topics, repetitive on long generations (>500 tokens), shallow conversational depth.',
          '**Best for:** users with phones below the 6 GB RAM threshold who still want on-device AI, or anyone optimising for battery life on long flights or in low-power scenarios.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Use Gemma 3 1B for short, focused tasks — single-sentence summarisation, one-paragraph drafts, quick definitions, simple translation between major language pairs. Avoid asking it for multi-paragraph explanations, multi-step reasoning, or anything where accuracy on niche facts matters. The model knows it is small; prompting it to "be concise" plays to its strengths.',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B: Fastest Tokens per Second',
        content:
          '**SmolLM 2 1.7B (Hugging Face, 2024) is the fastest of the 1.7B–4B models in this lineup on every reference phone (Gemma 3 1B is faster).** ~26–32 tok/sec on iPhone 17 Pro and ~20–28 on Galaxy S25 Ultra. Best when responsiveness matters more than answer depth.',
        items: [
          '**Parameters and training:** 1.7B parameters; trained on a Hugging Face-curated mix optimised for small-model efficiency. Architecture tuned for low-latency inference on consumer hardware.',
          '**Memory footprint:** ~1.1 GB at Q4_K_M. Fits on any phone with 6 GB+ RAM with substantial OS headroom.',
          '**Speed (tokens/sec):** iPhone 17 Pro ~26–32, iPhone 16 Pro ~22–28, Galaxy S25 Ultra ~20–28, iPhone 14 Pro ~15–22. Roughly 2× faster than Phi-4 Mini on the same chip.',
          '**Quality strengths:** snappy conversational responses, simple Q&A, autocomplete-style continuation, English-language drafting.',
          '**Quality weaknesses:** weaker reasoning than Phi-4 Mini, narrower world knowledge than Llama 3.2 3B, weaker multilingual than Qwen3 1.7B, occasional hallucination on factual queries.',
          '**Best for:** mid-range phones where latency matters (text-input autocomplete, voice assistant turn-taking, real-time chat), or older flagships where larger models feel sluggish.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7B is the strongest pairing for an offline voice assistant stack on mobile — see [Build a Local Voice Assistant on Your Phone](/power-local-llm/voice-assistant-local-mobile-offline) for the Whisper + LLM + TTS pipeline. The high tokens/sec keeps voice turn-taking under the ~1.5-second perceptual threshold even on mid-range hardware.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-en.webp',
        imageCaption: 'Indicative tokens-per-second comparison for 6 mobile LLM models at Q4_K_M (reference devices, not measured by PromptQuorum): Gemma 3 1B (~35–45 on iPhone 17 Pro) and SmolLM 2 1.7B (~26–32) lead on speed; Phi-4 Mini (~13–18) and Gemma 3 4B (~10–13) are slower but smarter.',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B: Strongest Multilingual Mobile Model',
        content:
          '**Qwen3 1.7B (Alibaba, 2025) is the strongest multilingual mobile model in 2026 — its model card states support for 100+ languages and dialects, without naming them.** Best choice for translation, non-English chat, and travel use where the user switches languages mid-conversation.',
        items: [
          '**Parameters and training:** 1.7B parameters; trained on Alibaba\'s multilingual corpus with strong representation of CJK languages, Arabic, and major European languages. Architecture optimised for multilingual reasoning.',
          '**Memory footprint:** ~1.1 GB at Q4_K_M. Fits on any phone with 6 GB+ RAM.',
          '**Speed (tokens/sec):** iPhone 17 Pro ~24–32, iPhone 16 Pro ~20–28, Galaxy S25 Ultra ~18–26, iPhone 14 Pro ~14–20. Comparable speed to SmolLM 2.',
          '**Quality strengths:** its model card lists 100+ languages and dialects and states strong multilingual instruction following and translation. This guide reports no measured quality comparison with Phi-4 Mini or Llama 3.2.',
          '**Quality weaknesses:** English-only reasoning slightly weaker than Phi-4 Mini, shorter natural creative writing than Gemma 3 4B, weaker tool-calling than Llama 3.2 3B.',
          '**Best for:** non-English users (especially Chinese, Japanese, German, Spanish, French speakers), travellers needing offline translation, or developers building multilingual mobile features.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For one-shot translation between two specific languages, this guide\'s pick is Qwen3 1.7B, because its model card names translation as a strength. This guide has not measured it against Phi-4 Mini or larger models, so test both with your own text. The right rule: check that your primary language is supported instead of picking the model with the most parameters.',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B: Reliable 3B Workhorse',
        content:
          '**Llama 3.2 3B (Meta, 2024) is the most widely supported 3B model in 2026 — broadest app compatibility, strongest tool-calling support among the six, and the largest community fine-tune ecosystem.** Slightly behind Phi-4 Mini on raw quality but more reliable in edge cases and better-supported by mobile apps.',
        items: [
          '**Parameters and training:** 3B parameters; trained on Meta\'s large pretraining corpus with instruction-tuning for chat and tool use. Same Llama 3 architecture as the 8B and 70B siblings.',
          '**Memory footprint:** ~2.2 GB at Q4_K_M, ~2.8 GB at Q5_K_M. Fits on 8 GB+ phones with comfortable OS headroom; works on tight 6 GB phones if other apps are closed.',
          '**Speed (tokens/sec):** iPhone 17 Pro ~16–22, iPhone 16 Pro ~12–18, Galaxy S25 Ultra ~12–18, iPhone 14 Pro ~7–11.',
          '**Quality strengths:** broad world knowledge, robust tool-calling and function-calling support (best-in-class among sub-4B models), reliable chat behaviour, mature ecosystem of fine-tunes for specific tasks (medical, legal, coding).',
          '**Quality weaknesses:** weaker chain-of-thought reasoning than Phi-4 Mini, slightly lower MMLU scores at similar size, less natural conversational tone than Gemma 3 4B.',
          '**Best for:** mobile apps that need tool calling or function calling (RAG over local documents, on-device agent workflows), or users who want the model with the largest community fine-tune library.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For on-device agent workflows, this guide\'s pick is Llama 3.2 3B: the [Ollama library](https://ollama.com/library/llama3.2) tags it for tools and lists tool use among its tasks — see [Local AI Agents with MCP 2026](/power-local-llm/local-ai-agents-with-mcp) for the agent layer. Phi-4 Mini and SmolLM 2 can also tool-call; this guide reports no measured comparison of tool-calling reliability.',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3 and Gemma 3n: Newer Small Models',
        content:
          '**SmolLM 3 (Hugging Face, July 2025) and Gemma 3n (Google) are the two newer small models readers ask about most. Neither is in the six-model speed comparison above, because no verified on-device tokens/sec numbers exist for them at publication time.** There is no SmolLM 4 as of this page\'s last update: Hugging Face had not published one, and SmolLM 3 was the newest generation in its SmolLM family.',
        items: [
          '**SmolLM 3 (3B):** a 3B-parameter model trained on about 11 trillion tokens, with a thinking and a non-thinking mode. It was trained with a 64k context and can handle up to 128k at inference using YaRN extrapolation. Official language support: English, French, Spanish, German, Italian and Portuguese. Hugging Face reports it as competitive with the larger Qwen3 4B and Gemma 3 4B on its base-model benchmarks, while noting that Qwen3 4B generally scores highest.',
          '**SmolLM 3 on a phone:** at 3B parameters it sits in the Llama 3.2 3B size class, so expect a Q4_K_M file of roughly 2 GB and the 8 GB-RAM tier from the per-tier table. That is an estimate from parameter count, not a measurement.',
          '**Gemma 3n (E2B and E4B):** the "E" stands for effective parameters. E2B loads over 5 billion raw parameters but, with parameter skipping and per-layer-embedding caching, can run with a memory load of just under 2 billion (1.91B). Gemma 3n accepts text, image and audio input, was trained on over 140 languages, and has a 32K-token context window.',
          '**Which one to choose:** SmolLM 3 if you want a thinking-mode 3B model for English or a major European language. Gemma 3n if your app supports image or audio input. Otherwise the six models above remain the default of this comparison. Google has since released Gemma 4 E2B/E4B for the same use; see the next section.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Judge any new small model by RAM first, speed second. Find its Q4_K_M file size, match it to the per-tier table, and only then read the benchmark claims. App support also lags model releases — if a model is missing from your app\'s curated list, sideload the GGUF from Hugging Face.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4, Qwen3.5, Granite 4.2 and Ministral 3: Newest Small Models',
        content:
          '**Four newer small-model families can run on phones and laptops: Gemma 4 (E2B, E4B), Qwen3.5 (0.8B, 2B, 4B), Granite 4.2 (3B) and Ministral 3 (3B). PromptQuorum has not tested any of them, and none is in the six-model speed comparison, because no verified on-device tokens/sec numbers exist for them.** The table lists what the vendors and the Ollama library publish, so you can match the download size to your phone\'s RAM.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B, Qwen3.5 0.8B/2B/4B, Granite 4.2 3B and Ministral 3 3B are the newest small models that can reach phones; all four families list an Apache 2.0 licence, and PromptQuorum has not tested any of them.',
          },
          {
            type: 'plain-terms',
            text: 'These models are newer than the six in the comparison, so there are no verified speed numbers for them on a phone. What you can check today is the download size, which is roughly the RAM the model needs. Compare the file size with your phone\'s RAM first, then test one model at a time in your own app.',
          },
        ],
        items: [
          '**Gemma 4 (Google):** the launch post lists Effective 2B (E2B) and Effective 4B (E4B) models built for phones and other edge devices, with image and audio input, a 128K context window and an Apache 2.0 licence. Google describes them by the effective parameters active during inference; the Ollama downloads are larger than that number suggests, so compare the file size, not the name, with your RAM.',
          '**Qwen3.5 (Alibaba Qwen):** natively multimodal (text and image), with 201 languages and dialects according to the model card and a 256K context window according to Ollama. The model card says that, given their parameter scale, the small models are intended for prototyping, task-specific fine-tuning and other research or development purposes.',
          '**Granite 4.2 3B (IBM):** a text-only 3B model with a built-in thinking mode, 128K native context and an Apache 2.0 licence. The model card lists 12 tested languages, including English, German, Spanish, French, Japanese, Portuguese, Arabic, Korean and Chinese. In Ollama use `granite4.2:3b`; the plain `granite4` tag is the older Granite 4.0 family.',
          '**Ministral 3 3B (Mistral AI):** a 3.4B language model plus a 0.4B vision encoder, with image input, a 256K context window and an Apache 2.0 licence. The model card lists English, French, Spanish, German, Italian, Portuguese, Dutch, Chinese, Japanese, Korean and Arabic.',
          '**Fit to your phone:** none of these is in the per-tier table above. By file size alone, Qwen3.5 0.8B (about 1.2 GB) belongs in the 6 GB-RAM tier, and the 2.2 GB to 3.3 GB downloads (Granite 4.2 3B, Qwen3.5 2B and 4B, Ministral 3 3B) in the 8 GB-RAM tier. Gemma 4 E2B (from 4.6 GB) and E4B (from 6.6 GB) leave little room on an 8 GB phone, so 12 GB-RAM phones are the safer match. These are estimates from file size, not measurements.',
        ],
        columns: ['Model', 'Sizes', 'Context', 'Input', 'Licence', 'Ollama download'],
        rows: [
          { 'Model': 'Gemma 4', 'Sizes': 'E2B, E4B (also 12B, 26B, 31B)', 'Context': '128K (E2B, E4B)', 'Input': 'Text, image, audio (E2B, E4B)', 'Licence': 'Apache 2.0', 'Ollama download': 'e2b from 4.6 GB, e4b from 6.6 GB' },
          { 'Model': 'Qwen3.5', 'Sizes': '0.8B, 2B, 4B (also 9B to 122B)', 'Context': '256K', 'Input': 'Text, image', 'Licence': 'Apache 2.0', 'Ollama download': '0.8b from 1.2 GB, 2b from 2.7 GB, 4b from 3.3 GB' },
          { 'Model': 'Granite 4.2', 'Sizes': '3B (also 8B, 30B)', 'Context': '128K', 'Input': 'Text', 'Licence': 'Apache 2.0', 'Ollama download': '3b: 2.2 GB' },
          { 'Model': 'Ministral 3', 'Sizes': '3B (also 8B, 14B)', 'Context': '256K', 'Input': 'Text, image', 'Licence': 'Apache 2.0', 'Ollama download': '3b: 3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'The sizes in the table are the lowest size Ollama lists for each short tag such as e2b or 2b; separately named quantised tags can be smaller. Models with image or audio input can be larger than a text-only model of the same parameter count, so always check the file size before you download.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'Quantisation for Mobile: Q4_K_M Is the Default',
        content:
          '**Q4_K_M is the standard quantisation for mobile LLM inference in 2026 — preserves ~95% of the original model\'s quality at one-quarter the file size.** Use Q5_K_M or Q6_K only on 12 GB+ phones (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) where the extra memory headroom is genuinely free.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M is the mobile default — ~95% quality at one-quarter size. Q5_K_M / Q6_K are only worth it on 12 GB+ phones.',
          },
          {
            type: 'plain-terms',
            text: 'Models on Hugging Face are published at full precision (each parameter stored as a 16-bit number). On phones, you download a quantised version where each parameter is squeezed into 4 bits — making the file four times smaller and inference roughly four times faster, with a small quality cost. Q4_K_M is the variant that everyone in 2026 settled on as the right balance for phones. Higher Q numbers (Q5, Q6, Q8) mean less squeezing and better quality but bigger files; Q4 is the sweet spot for phone constraints.',
          },
        ],
        items: [
          '**Q4_K_M (recommended default):** 4-bit quantisation with K-quants and "M" mixed precision. ~95% of original quality. Standard for mobile in 2026. All six models available in this format on Hugging Face.',
          '**Q5_K_M (for 12 GB+ phones):** 5-bit quantisation. ~98% of original quality. ~25% larger files. Worth it on iPhone 17 Pro / Pro Max (12 GB) or Galaxy S25 Ultra (12 GB) for Phi-4 Mini and Llama 3.2 3B; not worth the RAM cost on 8 GB phones.',
          '**Q6_K (rarely needed):** 6-bit quantisation. ~99% of original quality. ~50% larger files. Only worth it for memory-rich phones running models you genuinely care about quality on (e.g., long-form drafting where every percentage point of quality matters).',
          '**Q8_0 (avoid on mobile):** 8-bit quantisation. ~99.5% of original quality. Roughly 2× the size of Q4_K_M. Not worth the RAM cost on phones; reserve for desktop/laptop use.',
          '**Q3_K_M / Q2_K (only for very constrained phones):** 3-bit and 2-bit quantisation. Quality drops to ~85–90%. Use only if Gemma 3 1B at Q4_K_M still does not fit (rare in 2026).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Do not download the same model in multiple quantisations expecting to "test which is best" on a phone. The quality differences between Q4_K_M and Q5_K_M are real but small, and you will burn 5+ GB of phone storage hosting redundant variants. Pick Q4_K_M, run it for a week of real use, and only upgrade to Q5_K_M if you have specific evidence the quality is insufficient.',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-en.svg',
        imageCaption: 'GGUF quantisation levels for mobile: Q4_K_M is the default for 6 GB+ phones (~95% quality, about 0.3× the FP16 file size); Q5_K_M and Q6_K only for 12 GB+ phones; Q8_0 is desktop-only; Q3_K_M is the last resort for 4 GB phones.',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'Model Download Sizes in MB',
        content:
          '**At Q4_K_M, the six models range from ~720 MB (Gemma 3 1B) to ~2,900 MB (Gemma 3 4B).** Budget roughly 500 MB of extra RAM for inference overhead on top of the file size, and keep at least 3 GB of free storage per 3B–4B model you plan to keep.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M file sizes: Gemma 3 1B ~720 MB, Qwen3 1.7B and SmolLM 2 ~1,100 MB, Llama 3.2 3B ~2,200 MB, Phi-4 Mini ~2,700 MB, Gemma 3 4B ~2,900 MB.',
          },
          {
            type: 'plain-terms',
            text: 'The file you download is also roughly the amount of RAM the model occupies while it runs, plus a little overhead. That is why file size, not parameter count, is the number to check against your phone. If a model plus the operating system does not fit in your RAM, the phone will close it mid-answer.',
          },
        ],
        columns: ['Model', 'Q4_K_M size (MB)', 'Minimum phone RAM', 'Size-to-quality note'],
        rows: [
          { 'Model': 'Gemma 3 1B', 'Q4_K_M size (MB)': '~720', 'Minimum phone RAM': '4 GB', 'Size-to-quality note': 'Smallest viable model; short answers only' },
          { 'Model': 'Qwen3 1.7B', 'Q4_K_M size (MB)': '~1,100', 'Minimum phone RAM': '6 GB', 'Size-to-quality note': 'Best multilingual output per MB' },
          { 'Model': 'SmolLM 2 1.7B', 'Q4_K_M size (MB)': '~1,100', 'Minimum phone RAM': '6 GB', 'Size-to-quality note': 'Quick replies; light reasoning' },
          { 'Model': 'Llama 3.2 3B', 'Q4_K_M size (MB)': '~2,200', 'Minimum phone RAM': '8 GB (6 GB is tight)', 'Size-to-quality note': 'Smaller than the 4B models; best tool calling' },
          { 'Model': 'Phi-4 Mini', 'Q4_K_M size (MB)': '~2,700', 'Minimum phone RAM': '8 GB', 'Size-to-quality note': 'Strongest reasoning per parameter' },
          { 'Model': 'Gemma 3 4B', 'Q4_K_M size (MB)': '~2,900', 'Minimum phone RAM': '8 GB', 'Size-to-quality note': 'Largest file; natural summarisation; accepts images' },
        ],
        note:
          '**On accuracy per byte:** this article reports no accuracy benchmark of its own, so treat the last column as a qualitative guide. For offline summarisation, the 1.1 GB models (Qwen3 1.7B, SmolLM 2) are the efficient middle; Phi-4 Mini is the quality ceiling if you can spare 2.7 GB.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'Per-Tier Verdict: Flagship vs Mid-Range vs Budget',
        content:
          '**Phone tier dictates the model ceiling — chip generation and RAM matter more than brand.** A flagship phone (8 GB+ RAM, A18 Pro / A19 Pro / Snapdragon 8 Elite) runs 3.8B–4B models comfortably; a mid-range phone (6–8 GB RAM, older flagship chip) runs 1.7B–3B; a budget or older phone (4–6 GB RAM) runs 1B–1.7B.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Flagship phones (8 GB+) → Phi-4 Mini 3.8B; mid-range (6–8 GB) → SmolLM 2 1.7B or Llama 3.2 3B; budget or older (4–6 GB) → Gemma 3 1B (4 GB) or Qwen3 1.7B (6 GB).',
          },
          {
            type: 'plain-terms',
            text: 'Match the model to your phone, not your aspirations. A 3.8B model on a 6 GB phone produces frustrating 3-second pauses and crashes when other apps need memory. A 1B model on a flagship phone leaves capability on the table. Pick the largest model your phone can run comfortably with the OS and at least one other app open.',
          },
        ],
        columns: ['Phone Tier', 'Examples', 'Recommended Model', 'Why'],
        rows: [
          { 'Phone Tier': 'Flagship (8–16 GB RAM)', 'Examples': 'iPhone 17 Pro / Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13, Galaxy S24 Ultra, Pixel 9 Pro, Pixel 9', 'Recommended Model': 'Phi-4 Mini (3.8B Q4_K_M)', 'Why': 'Smartest model the chip sustains at usable speed' },
          { 'Phone Tier': 'Older flagship (8 GB RAM)', 'Examples': 'iPhone 15 Pro, iPhone 16', 'Recommended Model': 'Llama 3.2 3B or Phi-4 Mini', 'Why': 'Llama 3.2 3B for tool calling; Phi-4 Mini for raw quality' },
          { 'Phone Tier': 'Mid-range (6–8 GB RAM)', 'Examples': 'iPhone 14 Pro, Snapdragon 8 Gen 2 phones', 'Recommended Model': 'SmolLM 2 1.7B or Qwen3 1.7B', 'Why': 'Snappy speed; fits with OS headroom' },
          { 'Phone Tier': 'Budget / older (4–6 GB RAM)', 'Examples': 'iPhone 14, mid Snapdragon 7-series, older Android', 'Recommended Model': 'Gemma 3 1B (4 GB) or Qwen3 1.7B (6 GB)', 'Why': 'Smallest viable models that still produce coherent output' },
          { 'Phone Tier': 'Very old (4 GB RAM)', 'Examples': 'iPhone SE 3rd gen, older 4 GB Android', 'Recommended Model': 'Gemma 3 1B', 'Why': 'Only model that fits; limited reasoning, fast tokens/sec' },
          { 'Phone Tier': 'Unsupported (<4 GB)', 'Examples': 'iPhone SE 2nd gen, ancient Android', 'Recommended Model': 'Remote-connect to home machine instead', 'Why': 'On-device LLM not practical; use a tablet/phone as a UI for a home Ollama server' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For the app side of the equation, see the iPhone and Android sister guides — they cover which apps actually expose each of these models on each platform. App availability sometimes lags model availability. If a model is missing from your app\'s curated list, it can usually be sideloaded as a GGUF from Hugging Face.',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-en.svg',
        imageCaption: 'Mobile LLM recommendations by phone tier: flagship phones (8–16 GB RAM) → Phi-4 Mini 3.8B; older flagship (8 GB) → Llama 3.2 3B; mid-range (6–8 GB) → SmolLM 2 1.7B; budget (6 GB) → Qwen3 1.7B; very old (4 GB) → Gemma 3 1B.',
      },
      bestPhones: {
        id: 'best-phones',
        title: 'Best Phones for Running Local LLMs',
        content:
          '**The best phone for local AI is the one with the most RAM and the newest flagship chip.** In this article\'s indicative figures iPhone 17 Pro (A19 Pro) is the fastest, with Galaxy S25 Ultra (Snapdragon 8 Elite) roughly 10–20% slower on the same Q4_K_M files. RAM decides which models fit; the chip decides how fast they run.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pick a phone with 8 GB+ RAM for 3B–4B models and 12 GB for Q5_K_M — iPhone 17 Pro / 17 Pro Max, iPhone 16 Pro, Galaxy S25 Ultra and OnePlus 13 are the phones used in this article.',
          },
          {
            type: 'plain-terms',
            text: 'Check your phone\'s RAM before anything else; it sets the largest model you can run. Chip generation is the second factor and decides speed. You do not need to buy a new phone for local AI: a phone you already own runs the 1B–1.7B models at full speed, and only the 3B–4B models need a recent flagship.',
          },
        ],
        items: [
          '**RAM first:** 4 GB runs Gemma 3 1B only; 6 GB runs the 1.7B models; 8 GB runs the 3B–4B models; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) adds Q5_K_M headroom. Find your RAM in the phone\'s specifications, because some Android models ship in several RAM variants.',
          '**Chip second:** A19 Pro and A18 Pro (iPhone) and Snapdragon 8 Elite (Android flagships) are the chips behind the speeds in this article. Older flagship chips run the same models, only slower — iPhone 14 Pro runs Phi-4 Mini at ~6–10 tok/sec.',
          '**iPhone vs Android:** on identical Q4_K_M files iPhone is 10–20% faster in this article\'s figures, mostly because Termux+Ollama on Android runs CPU-only and does not use the Snapdragon NPU the way MLC Chat uses Apple Metal. A better Android runtime closes that gap; the hardware is not the limit.',
          '**Heat and battery:** sustained generation keeps the chip under load, and phones lower their clock speed when they get hot, so tokens/sec drops in long sessions. This article has no measured throttling figures. The practical levers are a smaller model (Gemma 3 1B draws far less power than the 3B–4B models, which use 2–3× more per response), shorter outputs, and not charging while the model runs.',
          '**Storage:** each 3B–4B model takes 2.2–2.9 GB; leave room for one or two models, not a library of variants.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mid-range Android phone (Samsung Galaxy A-series and similar)? Look up the RAM variant of your exact model, then use the per-tier table: 8 GB runs SmolLM 2 1.7B or Llama 3.2 3B, 6 GB runs the 1.7B models, 4 GB runs Gemma 3 1B. The chip matters less than the RAM figure.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'Multimodal on Phones: Image Captions and Alt Text',
        content:
          '**Of the six core models, only Gemma 3 4B accepts images; Gemma 3 1B, Phi-4 Mini, Llama 3.2 3B, Qwen3 1.7B and SmolLM 2 are text-only.** Google lists the 4B, 12B and 27B Gemma 3 models as vision-capable. Gemma 3n (E2B / E4B) adds image and audio input, and Hugging Face\'s SmolVLM2 family (256M, 500M and 2.2B parameters) is built for vision and video from the start.',
        items: [
          '**Best pick for image captions on a flagship phone:** Gemma 3 4B (~2.9 GB at Q4_K_M, 8 GB+ RAM). It is the only one of the six that can read a photo and write a caption or alt text.',
          '**Budget or CPU-only Android:** SmolVLM2 256M or 500M are the smallest vision models in the Hugging Face family and the realistic starting point for weak hardware. This article has no verified speed figures for them.',
          '**App support is the real limit:** in llama.cpp-based apps, image input needs a separate vision projector file next to the model. If your app does not expose image input for the model, a vision-capable model will still only chat in text. Check the app before downloading.',
          '**Alt-text workflow:** ask for one or two plain sentences describing what is visible, then read the result before publishing it. Small vision models can misread text inside images and mislabel people or objects, so keep a human check on anything meant for accessibility or social posts.',
          '**Latency expectations:** token generation alone takes ~55–77 ms per token for Phi-4 Mini (13–18 tok/sec) and ~22–29 ms per token for Gemma 3 1B (35–45 tok/sec), before any image encoding. Sub-100 ms end-to-end responses are therefore not a realistic target for captioning on a phone.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For dense documents, receipts or screenshots full of small text, use a cloud model or a desktop vision model instead. On-device captioning is best for short descriptions of photos, where an occasional miss is cheap to correct.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Picking a model larger than the phone\'s RAM allows.** Phi-4 Mini on a 6 GB phone runs at ~6–10 tok/sec and crashes when iOS / Android reclaims memory for another app. Match the model to your tier (see the per-tier table above).',
          '**Downloading multiple quantisation variants of the same model.** Pick Q4_K_M and stop. Five GB of redundant Q5/Q6 variants on a 256 GB phone is wasted space, and the quality differences are not perceptible in everyday chat.',
          '**Using SmolLM 2 1.7B for multi-step reasoning.** It is quick but not the smartest. For chain-of-thought tasks (math, planning, complex reasoning), use Phi-4 Mini even if the slower tokens/sec feels frustrating. Speed without quality is just a faster wrong answer.',
          '**Asking Phi-4 Mini for non-English output without a multilingual prompt prefix.** Output quality can differ by language, and this guide reports no measured comparison. State the output language in the prompt, and if the result is weak, try Qwen3 1.7B.',
          '**Expecting cloud-AI quality from any of these models.** All six are 1B–4B, so expect clearly weaker results than from large cloud models, especially on complex reasoning. Use them for what they are good at (private chat, summarisation, drafting, translation) and use cloud or remote-connect for what requires a 70B+ model.',
          '**Confusing Phi-4 Mini (3.8B) with the older Phi-3 Mini (3.8B).** They share a parameter count but Phi-4 Mini\'s training data and chat template are different. Always confirm the model identifier in the GGUF filename — `phi-4-mini-instruct` not `phi-3-mini-4k-instruct`.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Phi-4 Mini technical report — [Microsoft Research](https://arxiv.org/abs/2503.01743) (February 2025).',
          'Gemma 3 technical report — [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'SmolLM 2 model card — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'Qwen3 technical report — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'Llama 3.2 model card — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'SmolLM3 announcement — [Hugging Face blog](https://huggingface.co/blog/smollm3) (July 2025).',
          'Gemma 3n model overview — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'Gemma 3 vision support (4B, 12B, 27B) — [Google blog](https://blog.google/technology/developers/gemma-3/).',
          'SmolLM and SmolVLM2 model families — [Hugging Face TB organization](https://huggingface.co/HuggingFaceTB).',
          'Q4_K_M quantisation reference — [llama.cpp documentation](https://github.com/ggerganov/llama.cpp).',
          'Gemma 4 launch post — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'Qwen3.5 model card (Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'Granite 4.2 3B model card — [IBM on Hugging Face](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'Ministral 3 3B model card — [Mistral AI on Hugging Face](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          'Download sizes and context windows — [Ollama library](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which mobile model is fastest on iPhone?',
            a: 'Gemma 3 1B is the absolute fastest at ~35–45 tokens/sec on iPhone 17 Pro, but it is the smallest model in this lineup. Among 1.7B models (where speed and quality are balanced), SmolLM 2 1.7B is the fastest at ~26–32 tokens/sec. Among models that produce flagship-quality output, Phi-4 Mini at ~13–18 tokens/sec is the fastest "smart" option. Pick by use case: if responsiveness matters more than depth, SmolLM 2; if depth matters more, Phi-4 Mini.',
          },
          {
            q: 'Is there a Gemma 3 2B or Gemma 3 7B model?',
            a: 'No. Gemma 3 officially ships in five sizes: 270M, 1B, 4B, 12B, and 27B — there is no Gemma 3 2B or Gemma 3 7B. The confusion usually comes from Gemma 2, which did ship a 2B model (Google DeepMind, July 2024) alongside 9B and 27B. If you are looking for the closest match to "Gemma 3 2B," the two real options are Gemma 3 1B (smaller, faster) and Gemma 3 4B (larger, smarter) — both are compared in this article. In April 2026, Google also released Gemma 4, with a different size lineup (Effective 2B and Effective 4B, plus 26B MoE and 31B dense variants). Gemma 4 is a separate model family from Gemma 3 and is not yet covered in this mobile comparison, since no verified on-device tokens/sec numbers exist for it at publication time.',
          },
          {
            q: 'Do these models need a GPU, or do they run CPU-only?',
            a: 'All six models run without a discrete GPU. On iPhone, MLC Chat uses Apple\'s Metal API to accelerate inference on the GPU, but PocketPal AI and LLM Farm (llama.cpp) run primarily on CPU. On Android, Termux+Ollama is CPU-only today — it does not yet leverage the Snapdragon Hexagon NPU, which is why Android tokens/sec trails iPhone by roughly 10–20% on identical Q4_K_M files (see the comparison table above). In practice: Phi-4 Mini on Galaxy S25 Ultra runs CPU-only at ~10–15 tokens/sec, and no model in this lineup requires a dedicated GPU to produce usable output.',
          },
          {
            q: 'Does Phi-4 Mini really beat 7B models on phone?',
            a: 'The answer depends on which 7B model you compare with, and this guide has not measured Phi-4 Mini against any of them. Microsoft’s technical report on the Phi-4 family reports strong reasoning results for its size, thanks to a training mix heavy in synthetic data. Newer 7B–8B models may still be ahead on broad knowledge. On a phone, 7B models are usually too slow to be practical, so test Phi-4 Mini with your own prompts.',
          },
          {
            q: 'Can SmolLM 2 run on a 4-year-old phone?',
            a: 'Yes, on most 4-year-old flagships. SmolLM 2 1.7B at Q4_K_M needs ~1.1 GB RAM for the model plus ~500 MB for inference overhead — fits on iPhone 13 Pro (6 GB), iPhone 12 Pro Max (6 GB), and equivalent Android (6 GB+). On 4 GB phones from 2021 (iPhone 12, base Android), it technically loads but is unstable under any other memory pressure; use Gemma 3 1B instead.',
          },
          {
            q: 'Which model handles translation best on mobile?',
            a: 'Qwen3 1.7B for any pair involving Chinese, Japanese, Korean, Arabic, German, French, Spanish, or Russian. Its model card states strong multilingual instruction following and translation across 100+ languages and dialects; this guide reports no measured comparison with Phi-4 Mini or Llama 3.2 3B, so test your language pair. For European-language pairs only, Gemma 3 4B is a viable second choice. For one-off translations between English and one specific language, an installed translation app (Google Translate, DeepL) is often better than any local LLM — local models shine when you need translation chained with chat or summarisation in the same conversation.',
          },
          {
            q: 'Do I need a flagship phone to run these well?',
            a: 'No, only for the largest models (Phi-4 Mini 3.8B, Gemma 3 4B, Llama 3.2 3B). Mid-range phones with 6–8 GB RAM run SmolLM 2 1.7B and Qwen3 1.7B at usable speed (~14–22 tokens/sec on an iPhone 14 Pro, up to ~20–28 on faster chips). Budget 4 GB phones run Gemma 3 1B at ~10–15 tokens/sec. The honest answer: if you do not already own a flagship phone, do not buy one for local AI — the smaller models on your existing phone are good enough for most use cases.',
          },
          {
            q: 'Which model has the smallest battery drain?',
            a: 'Gemma 3 1B by a wide margin — smallest model means fewest computations per token, which means lower CPU/GPU load and lower power draw. SmolLM 2 1.7B and Qwen3 1.7B are next. The 3B–4B models (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B) draw 2–3× more power per response. For long flights or extended off-grid use where battery matters most, Gemma 3 1B is the right pick despite the quality cost.',
          },
          {
            q: 'Can mobile models handle multi-turn conversations?',
            a: 'Yes for short conversations (5–10 turns), with quality degrading after that. Model cards and the Ollama library list context windows from 8K (SmolLM 2) to 128K (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B), with 32K–40K for Gemma 3 1B and Qwen3 1.7B, but a longer context also uses more phone RAM, so check your app\'s context setting. Once a conversation exceeds the window, the model loses track of earlier turns. For ongoing chat that needs memory beyond a session, the practical pattern is: summarise the conversation periodically, store the summary, and feed it back as context. Most mobile apps (PocketPal AI, Private LLM) do this automatically; LLM Farm requires manual configuration.',
          },
          {
            q: 'Do these models work with voice input?',
            a: 'Yes, when paired with a Whisper speech-to-text layer. The standard offline mobile voice stack in 2026 is: Whisper (small or tiny model) for speech-to-text → Phi-4 Mini or SmolLM 2 for response generation → Apple TTS or Android TTS for speech synthesis. SmolLM 2 1.7B is the best LLM choice for voice because the high tokens/sec keeps voice turn-taking responsive — see [Build a Local Voice Assistant on Your Phone](/power-local-llm/voice-assistant-local-mobile-offline) for the full pipeline.',
          },
          {
            q: 'Which is best for offline travel use?',
            a: 'For travel where you switch languages and need translation: Qwen3 1.7B. For travel where you mostly need an English-language reference (questions, summarising travel docs, drafting emails): Phi-4 Mini on a flagship phone, SmolLM 2 1.7B on a mid-range phone. Travel use is the strongest case for local AI overall — no roaming data needed, no cloud-API costs, and no risk of cloud dependencies failing in low-connectivity areas. Download the model before the trip; it works for the whole journey on a single charge if used moderately.',
          },
          {
            q: 'What is the best phone for running a local LLM?',
            a: 'The phone with the most RAM and the newest flagship chip. In this article\'s indicative figures iPhone 17 Pro (A19 Pro) is the fastest, and Galaxy S25 Ultra (Snapdragon 8 Elite) is roughly 10–20% slower on the same Q4_K_M files. For 3B–4B models like Phi-4 Mini you need 8 GB RAM or more; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) adds headroom for Q5_K_M. If you already own a phone with 6 GB RAM, you can run the 1.7B models at full speed, so do not buy a new phone just for local AI.',
          },
          {
            q: 'Will running a local LLM overheat my phone?',
            a: 'Sustained generation keeps the chip under heavy load, so the phone warms up and may lower its clock speed, which reduces tokens/sec in long sessions. This article has no measured throttling figures. To keep temperatures down, use a smaller model (Gemma 3 1B draws far less power than the 3B–4B models, which use 2–3× more power per response), keep answers short, and avoid charging while the model runs.',
          },
          {
            q: 'Can a mid-range Samsung Galaxy or other Android phone run these models?',
            a: 'Yes, if the RAM is enough. Look up the RAM variant of your exact model, then match it: 8 GB runs SmolLM 2 1.7B or Llama 3.2 3B, 6 GB runs Qwen3 1.7B or SmolLM 2 1.7B, 4 GB runs Gemma 3 1B only. RAM matters more than the chip; the chip mainly changes speed. Android tokens/sec is about 10–20% below iPhone on the same file in this article\'s figures.',
          },
          {
            q: 'How big are these models in megabytes?',
            a: 'At Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B ~1,100 MB, SmolLM 2 1.7B ~1,100 MB, Llama 3.2 3B ~2,200 MB, Phi-4 Mini ~2,700 MB and Gemma 3 4B ~2,900 MB. The file is also roughly the RAM the model occupies while running, plus about 500 MB of inference overhead. Q5_K_M files are about 25% larger.',
          },
          {
            q: 'Is there a SmolLM 3 or SmolLM 4?',
            a: 'SmolLM 3 exists: Hugging Face released it in July 2025 as a 3B-parameter model with thinking and non-thinking modes, a 64k training context (up to 128k with YaRN) and support for English, French, Spanish, German, Italian and Portuguese. As of this page\'s last update there is no SmolLM 4; Hugging Face had not published one. SmolLM 3 is not in this article\'s speed comparison because no verified on-device numbers exist for it, but at 3B it sits in the Llama 3.2 3B size class.',
          },
          {
            q: 'What is Gemma 3n and is it better for phones than Gemma 3?',
            a: 'Gemma 3n is a Google model family built for on-device use, in E2B and E4B sizes. The "E" means effective parameters: E2B loads over 5 billion raw parameters but can run with a memory load of just under 2 billion (1.91B). It accepts text, image and audio input and covers over 140 languages. It is a different trade-off from Gemma 3 4B, not a drop-in upgrade, and it is not in this article\'s speed comparison because no verified numbers exist yet.',
          },
          {
            q: 'Can a phone LLM write image captions and alt text?',
            a: 'Only with a vision-capable model. Of the six models here, only Gemma 3 4B accepts images; the other five are text-only. Gemma 3n and SmolVLM2 (256M, 500M, 2.2B) also handle images. Your app must expose image input for the model, because llama.cpp-based apps need a separate vision projector file. Review every caption before publishing — small vision models can misread text and mislabel objects.',
          },
          {
            q: 'Is there a 2.5B-parameter model for phones?',
            a: 'Not among the mainstream phone models covered here. The nearest sizes are the 1.7B tier (SmolLM 2, Qwen3) and the 3B tier (Llama 3.2 3B, SmolLM 3). Gemma 3n E2B is the closest in spirit: it loads over 5 billion raw parameters but runs with an effective memory load of just under 2 billion.',
          },
          {
            q: 'Which model gives the best accuracy per megabyte for offline summarisation?',
            a: 'This article reports no accuracy benchmark of its own, so the answer is qualitative. The 1.1 GB models (Qwen3 1.7B, SmolLM 2 1.7B) are the efficient middle for short summaries, Qwen3 for non-English text. Phi-4 Mini (~2.7 GB) is the quality ceiling among the six if you can spare the memory, and Gemma 3 1B (~720 MB) is the smallest model that still produces coherent short summaries.',
          },
          {
            q: 'Can a phone LLM respond in under 100 milliseconds?',
            a: 'Not for a full answer. Token generation alone takes ~55–77 ms per token for Phi-4 Mini (13–18 tok/sec) and ~22–29 ms per token for Gemma 3 1B (35–45 tok/sec) on iPhone 17 Pro, so even a 20-token reply takes around half a second with the fastest model. Sub-100 ms is realistic only for a handful of tokens, such as a very short classification output, not for chat or captioning.',
          },
          {
            q: 'Are mobile models still useful in 2027?',
            a: 'Yes, but the specific model names will change. Newer small families such as Gemma 4, Qwen3.5, Granite 4.2 and Ministral 3 are already listed on this page; PromptQuorum has not tested them. The category does not become obsolete; specific picks rotate.',
          },
          { q: "Is there a newer Gemma than Gemma 3 for phones?", a: "Yes. According to [Google's announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), Google released Gemma 4, which includes the small E2B and E4B models built for phones and other edge devices. This page compares Gemma 3, and PromptQuorum has not tested Gemma 4 E2B or E4B." },
          {
            q: 'Which newer small models are worth trying on a phone?',
            a: 'Four families are the main candidates beyond the six core models: Gemma 4 E2B and E4B, Qwen3.5 0.8B, 2B and 4B, Granite 4.2 3B and Ministral 3 3B. According to their model cards or launch posts, all four are published under the Apache 2.0 licence. PromptQuorum has not tested them, so this article gives no speed figures; compare the Ollama download size with your phone\'s RAM first.',
          },
          {
            q: 'Which of the newer small models accept images or audio?',
            a: 'Gemma 4 E2B and E4B accept text, image and audio input. Qwen3.5 and Ministral 3 3B accept text and images. Granite 4.2 3B is text-only. Your app must expose image or audio input for the model, otherwise it will only chat in text.',
          },
          {
            q: 'Why is Gemma 4 E2B a 4.6 GB download if it is a "2B" model?',
            a: 'The "E" stands for effective parameters: Google describes E2B and E4B by the parameters active during inference, not by the size of the file. The Ollama library lists gemma4:e2b from 4.6 GB and gemma4:e4b from 6.6 GB, so compare the file size, not the name, with your phone\'s RAM.',
          },
          {
            q: 'Which small models are an alternative to Liquid AI on a phone?',
            a: 'Liquid AI publishes [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B), a text-only model that its model card says takes about 1 GB of memory at 4-bit and uses the LFM Open License v1.0. Alternatives of similar size on this page are Qwen3 1.7B and SmolLM 2 1.7B. PromptQuorum has not tested LFM3.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Apps for iPhone in 2026 (Run AI Without WiFi)](/power-local-llm/best-local-llm-apps-iphone) — sister Cat 6 guide on the iPhone apps that load these models.',
          '[Best Local LLM Apps for Android in 2026: 6 Apps Compared](/power-local-llm/best-local-llm-apps-android) — sister Cat 6 guide on the Android apps that load these models.',
          '[Build a Local Voice Assistant on Your Phone: Whisper + Local LLM](/power-local-llm/voice-assistant-local-mobile-offline) — niche application of these mobile models in an offline voice pipeline.',
          '[Run Local AI on Your Tablet: iPad Pro M4, Galaxy Tab S10, OnePlus Pad 2 (2026)](/power-local-llm/run-ai-on-tablet-ipad-android) — adjacent platform guide for tablet readers using the same model lineup.',
          '[LLM Quantization Explained: Q4_K_M, Q5_K_M, GGUF Formats](/local-llms/llm-quantization-explained) — quantisation authority for the Q4_K_M default referenced throughout this article.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms) — broader model authority covering all hardware tiers, not just mobile.',
          '[Local LLM Software Directory 2026](/directory) — directory of every local-LLM tool worth knowing across all platforms.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: 'Mejores modelos LLM para teléfonos móviles en 2026: Phi-4 Mini vs Gemma 3 vs SmolLM',
    seoTitle: 'Mejores LLM para móvil 2026: 6 modelos comparados',
    intro:
      'Seis modelos de lenguaje pequeños cubren casi todos los casos de uso móvil en 2026: Phi-4 Mini (3.8B), Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B y Llama 3.2 3B. Difieren en tokens por segundo, consumo de memoria y calidad en chat, resumen, traducción y redacción breve. Esta guía los compara con estimaciones indicativas de velocidad para iPhone 17 Pro y Galaxy S25 Ultra (no son mediciones de PromptQuorum), ofrece un veredicto por gama (gama alta / gama media / económico), muestra qué teléfono comprar o conservar para IA local, incluye los tamaños de descarga en MB, cubre los modelos más recientes (SmolLM 3, Gemma 3n) y los subtítulos de imágenes en el dispositivo, y explica por qué la cuantización Q4_K_M es el estándar para móviles.',
    metaDescription:
      'Mejor LLM para móvil en 2026: Phi-4 Mini con 8 GB+ de RAM, SmolLM 2 por velocidad, Qwen3 por idiomas. Seis modelos comparados en velocidad, tamaño y RAM.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-es.webp',
    twitterDescription:
      'Mejores LLMs móviles en 2026: Phi-4 Mini (el más inteligente), SmolLM 2 (velocidad), Qwen3 (multilingüe), Gemma 3 1B (teléfonos antiguos), Gemma 3 4B (equilibrado), Llama 3.2 3B (todoterreno).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Usuarios de móviles que eligen un modelo LLM local para iPhone o Android — incluyendo viajeros, usuarios preocupados por la privacidad y desarrolladores que crean funciones de IA móvil sin conexión.',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'mejor modelo LLM para móviles',
    targetKeywords: [
      'mejor modelo LLM para móviles',
      'phi-4 mini vs gemma 3',
      'smollm 2 móvil',
      'qwen 3 1.7b móvil',
      'llama 3.2 3b móvil',
      'LLM pequeño para teléfono',
      'mejor LLM en dispositivo 2026',
      'modelos LLM para móvil',
      'mejor LLM para móvil',
      'mejor teléfono para LLM local',
      'smollm 3',
      'gemma 3n',
      'modelo multimodal en el dispositivo',
    ],
    leadAnswerBlock:
      '**Para la mayoría de los teléfonos gama alta (8 GB+ de RAM) en 2026, Phi-4 Mini (3.8B) con cuantización Q4_K_M es el modelo más inteligente que funciona a una velocidad utilizable (~13–18 tokens/seg en iPhone 17 Pro).** En teléfonos más antiguos de 6 GB, Qwen3 1.7B o SmolLM 2 1.7B caben cómodamente y producen respuestas cortas coherentes. SmolLM 2 1.7B es el más rápido de los modelos de 1,7B–4B en todos los teléfonos de referencia; Gemma 3 1B es aún más rápido. Qwen3 1.7B es la mejor opción multilingüe (su ficha de modelo declara más de 100 idiomas y dialectos, sin enumerarlos). Gemma 3 4B es el estándar equilibrado cuando Phi-4 Mini no está disponible en tu app. Gemma 3 1B es la opción ligera para teléfonos muy antiguos (4 GB de RAM). Llama 3.2 3B es el todoterreno 3B con más soporte con el soporte de herramientas más amplio. El mejor teléfono para LLM locales es el que tiene más RAM y el chip insignia más reciente: 8 GB de RAM es el mínimo práctico para los modelos de 3B–4B, y 12 GB para Q5_K_M.',
    quickAnswerTop: {
      question: '¿Cuál es el mejor modelo LLM local para móviles en 2026?',
      answer:
        'Phi-4 Mini (3.8B) es el modelo más inteligente que funciona a velocidad utilizable en teléfonos gama alta (8 GB+ de RAM) — ~13–18 tokens/seg en iPhone 17 Pro. SmolLM 2 1.7B es el más rápido de los modelos de 1,7B–4B en todos los teléfonos de referencia; Gemma 3 1B es más rápido. Qwen3 1.7B es la mejor opción multilingüe. Gemma 3 4B es la opción equilibrada predeterminada. Gemma 3 1B funciona en teléfonos muy antiguos (4 GB de RAM). Llama 3.2 3B es el mejor todoterreno 3B. Los seis deben descargarse en formato Q4_K_M GGUF — la cuantización estándar para móviles que conserva ~95% de la calidad original a una cuarta parte del tamaño.',
      bullets: [
        'Phi-4 Mini (3.8B) — el modelo pequeño más inteligente. El mejor en teléfonos de 8 GB+ (iPhone 17 Pro: ~13–18 tok/seg).',
        'Gemma 3 4B — opción equilibrada predeterminada. Buena calidad pero más lento que Phi-4 Mini en el mismo hardware.',
        'Gemma 3 1B — para teléfonos antiguos (4 GB de RAM). Rápido pero con razonamiento limitado.',
        'SmolLM 2 1.7B — el más rápido en tokens/seg de los modelos de 1,7B–4B en todos los teléfonos de referencia. El mejor para chat ágil en dispositivos de gama media.',
        'Qwen3 1.7B — el mejor modelo móvil multilingüe (más de 100 idiomas). El mejor para traducción y chat en idiomas distintos al inglés.',
        'Llama 3.2 3B — el todoterreno 3B con más soporte. El mejor 3B para tool calling, RAG y apps con mayor compatibilidad.',
        'Cuantización: descarga Q4_K_M GGUF para los seis. Q5/Q6 solo si tu teléfono tiene 12 GB+ de RAM y la app lo soporta.',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: '¿Qué modelo móvil deberías elegir?', anchor: '#which-model' },
      { label: 'Tabla comparativa de modelos móviles', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini: el modelo pequeño más inteligente', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B: opción equilibrada', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B: opción ligera para teléfonos antiguos', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B: el más rápido en tokens por segundo', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B: el mejor modelo móvil multilingüe', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B: el todoterreno 3B de confianza', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3 y Gemma 3n: modelos pequeños más recientes', anchor: '#newer-models' },
      { label: 'Gemma 4, Qwen3.5, Granite 4.2 y Ministral 3: los modelos pequeños más recientes', anchor: '#latest-small-models' },
      { label: 'Cuantización para móviles: Q4_K_M como estándar', anchor: '#quantization' },
      { label: 'Tamaños de descarga de los modelos en MB', anchor: '#download-sizes' },
      { label: 'Veredicto por gama: alta vs media vs económica', anchor: '#per-tier-verdict' },
      { label: 'Mejores teléfonos para ejecutar LLM locales', anchor: '#best-phones' },
      { label: 'Multimodal en el móvil: descripciones de imágenes y texto alternativo', anchor: '#on-device-vision' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini (3.8B) es el modelo pequeño más inteligente en 2026.** El mejor para teléfonos gama alta con 8 GB+ de RAM — funciona a ~13–18 tokens/seg en iPhone 17 Pro y ~10–15 en iPhone 16 Pro. El mayor razonamiento por parámetro de cualquier modelo sub-4B.',
          '**SmolLM 2 1.7B es el más rápido de los modelos de 1,7B–4B en todos los teléfonos de referencia; Gemma 3 1B es aún más rápido.** ~26–32 tok/seg en iPhone 17 Pro, ~20–28 en Galaxy S25 Ultra. El mejor cuando la velocidad de respuesta importa más que la profundidad (chat ágil, tareas de autocompletado).',
          '**Qwen3 1.7B es el mejor modelo móvil multilingüe.** Su ficha de modelo declara más de 100 idiomas y dialectos, pero no los enumera, así que comprueba tu idioma antes de depender de él. La mejor opción para traducción, redacción en otros idiomas y uso en viajes.',
          '**Gemma 3 4B es la opción equilibrada predeterminada.** Ligeramente más lento que Phi-4 Mini en el mismo hardware, pero equiparable en chat y resumen. El mejor cuando Phi-4 Mini no está disponible en tu app o prefieres la mezcla de datos de entrenamiento de Google.',
          '**Gemma 3 1B es la opción ligera para teléfonos antiguos.** Cabe en 4 GB de RAM (iPhone SE 3.ª gen, Android antiguo). Razonamiento multi-paso limitado, pero produce respuestas coherentes de 1–2 párrafos más rápido que cualquier otro modelo en hardware débil.',
          '**Llama 3.2 3B es el todoterreno 3B con más soporte.** El mejor soporte de tool calling entre los seis, la mayor compatibilidad con apps y el mayor ecosistema comunitario de fine-tunes. Ligeramente por detrás de Phi-4 Mini en calidad bruta pero más fiable en casos límite.',
          '**Q4_K_M es la cuantización estándar para móviles en 2026.** Conserva ~95% de la calidad original a una cuarta parte del tamaño de archivo. Usa Q5_K_M o Q6_K solo en teléfonos con 12 GB+ de RAM (iPhone 17 Pro / Pro Max) y solo si la app lo soporta.',
          '**El mejor teléfono para IA local se decide primero por la RAM y después por el chip.** 8 GB de RAM es el mínimo práctico para modelos de 3B–4B; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) añaden margen para Q5_K_M. La generación sostenida calienta el teléfono, así que la solución para sesiones largas es un modelo más pequeño, no uno más grande.',
          '**De los seis, solo Gemma 3 4B acepta imágenes.** Los otros cinco solo procesan texto. SmolLM 3 (3B) y Gemma 3n (E2B/E4B) son modelos más recientes que conviene conocer, pero no están en la comparación de velocidad porque todavía no existen cifras verificadas de velocidad en dispositivo real.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Modelos comparados:** Phi-4 Mini 3.8B, Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B (todos Q4_K_M GGUF).',
          '**Dispositivos de referencia:** iPhone 17 Pro (A19 Pro), iPhone 16 Pro (A18 Pro, 8 GB), Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G4), OnePlus 13 (Snapdragon 8 Elite). Las cifras de velocidad de esta página son estimaciones indicativas, no mediciones realizadas por PromptQuorum; la velocidad real varía según la app, el entorno de ejecución, la cuantización, la temperatura del teléfono y los ajustes.',
          '**Motores de inferencia:** llama.cpp vía PocketPal AI (predeterminado), MLC LLM vía MLC Chat (acelerado por Metal en iPhone), Ollama vía Termux (Android).',
          '**Huella de memoria (Q4_K_M):** Phi-4 Mini ~2,7 GB, Gemma 3 4B ~2,9 GB, Llama 3.2 3B ~2,2 GB, Qwen3 1.7B ~1,1 GB, SmolLM 2 1.7B ~1,1 GB, Gemma 3 1B ~720 MB.',
          '**RAM mínima (activa):** teléfono de 6 GB para modelos de 1,7B; 8 GB para modelos de 3B–4B; 4 GB solo para Gemma 3 1B.',
          '**Tokens/seg más rápidos en iPhone 17 Pro:** Gemma 3 1B ~35–45, SmolLM 2 ~26–32, Qwen3 ~24–32, Llama 3.2 3B ~16–22, Phi-4 Mini ~13–18, Gemma 3 4B ~10–13.',
          '**Fuente de cuantización:** los seis disponibles como Q4_K_M GGUF en Hugging Face y vía PocketPal AI / MLC Chat / LM Studio.',
          '**Tamaño de descarga (Q4_K_M, MB):** Gemma 3 1B ~720, Qwen3 1.7B ~1.100, SmolLM 2 ~1.100, Llama 3.2 3B ~2.200, Phi-4 Mini ~2.700, Gemma 3 4B ~2.900 — consulta la tabla de tamaños más abajo.',
          '**Modelos más recientes fuera de la comparación de velocidad:** SmolLM 3 (3B, Hugging Face, julio de 2025) y Gemma 3n (E2B / E4B, Google). Entrada de imágenes: solo Gemma 3 4B entre los seis.',
          '**Modelos pequeños más recientes (biblioteca de Ollama, no probados por PromptQuorum):** Gemma 4 E2B/E4B (desde 4.6 / 6.6 GB), Qwen3.5 0.8B/2B/4B (desde 1.2 / 2.7 / 3.3 GB), Granite 4.2 3B (2.2 GB), Ministral 3 3B (3.0 GB).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: '¿Qué modelo móvil deberías elegir?',
        content:
          '**Para la mayoría de los teléfonos gama alta (iPhone 16 Pro / 17 Pro, Galaxy S25 Ultra, OnePlus 13), elige Phi-4 Mini (3.8B Q4_K_M).** Es el modelo más inteligente sub-4B y funciona a una velocidad conversacional utilizable. Elige otro modelo solo cuando tengas una necesidad específica que este no cubre — velocidad (SmolLM 2), multilingüe (Qwen3) o compatibilidad con teléfonos antiguos (Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Elige Phi-4 Mini para gama alta con 8 GB+ (el más inteligente), SmolLM 2 1.7B para velocidad, Qwen3 1.7B para multilingüe, Gemma 3 1B para teléfonos de 4 GB, Llama 3.2 3B para tool calling y Gemma 3 4B como opción equilibrada cuando Phi-4 Mini no esté disponible.',
          },
          {
            type: 'plain-terms',
            text: 'No existe un único mejor modelo móvil — la elección correcta depende de tu teléfono y de lo que hagas con él. Si tu teléfono es de los últimos dos años y tiene 8 GB o más de RAM, instala Phi-4 Mini. Si chateas principalmente en un idioma distinto al inglés, instala Qwen3. Si quieres respuestas más rápidas aunque sacrifiques algo de calidad, instala SmolLM 2. Si tu teléfono es antiguo o tiene solo 4 GB de RAM, instala Gemma 3 1B. Las diferencias son reales pero lo suficientemente pequeñas como para que cualquiera de estos modelos produzca respuestas coherentes — ninguno tiene calidad de nube.',
          },
        ],
        decisionBlock: {
          title: 'Decisión: ¿qué modelo móvil?',
          localIf: [
            'Teléfono gama alta con 8 GB+ de RAM (iPhone 16 Pro/17 Pro, Galaxy S25 Ultra, OnePlus 13) → Phi-4 Mini 3.8B',
            'Necesitas respuestas rápidas con un modelo mayor que 1B → SmolLM 2 1.7B',
            'Uso en idiomas distintos al inglés (traducción, chat multilingüe) → Qwen3 1.7B',
            'Necesitas amplia compatibilidad con apps, tool calling o RAG → Llama 3.2 3B',
            'Teléfono antiguo con 4 GB de RAM → Gemma 3 1B',
            'Phi-4 Mini no disponible en tu app, necesitas calidad de clase 4B → Gemma 3 4B',
          ],
          cloudIf: [
            'Razonamiento multi-paso, generación de código complejo o análisis de documentos largos → usa la nube o conéctate remotamente a un equipo doméstico con 70B+',
            'OCR denso o análisis de imágenes donde la precisión es crítica → apps en la nube; las descripciones sencillas de imágenes pueden ejecutarse en el dispositivo con Gemma 3 4B (consulta Multimodal en el móvil más abajo)',
            'Escritura creativa larga donde la coherencia en más de 3.000+ tokens importa → nube o 8B+ en escritorio',
          ],
          quick: [
            'Opción predeterminada para la mayoría: Phi-4 Mini 3.8B',
            'El más rápido de los modelos de 1,7B–4B: SmolLM 2 1.7B',
            'El mejor multilingüe: Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Si no estás seguro, empieza con Phi-4 Mini en un teléfono gama alta o SmolLM 2 1.7B en uno de gama media — ambos se descargan en menos de 5 minutos con una conexión rápida y son reversibles. Prueba con una tarea que realmente te importe (un correo real para resumir, una pregunta real que responder). Si la calidad es aceptable, tienes tu modelo predeterminado. Si no, cámbialo en 30 segundos vía PocketPal AI o LM Studio.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-es.svg',
        imageCaption: 'Guía de selección de LLMs móviles en 4 pasos: comprobar la RAM del teléfono, elegir la gama (4 GB a 8 GB+), seleccionar el caso de uso (velocidad, multilingüe o calidad) y luego instalar el GGUF Q4_K_M vía PocketPal AI o LM Studio.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa de modelos móviles',
        content:
          '**La tabla de cuatro columnas a continuación es la capa de extracción rápida — elige una fila por gama de dispositivo o caso de uso.** Las cifras de tokens/seg son estimaciones indicativas (no mediciones de PromptQuorum) que asumen cuantización Q4_K_M en iPhone 17 Pro con PocketPal AI (llama.cpp). Los números son un 15–25% menores en iPhone 16 Pro y aproximadamente un 10–20% menores en Galaxy S25 Ultra con MLC Chat o Termux+Ollama.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini es el más inteligente, SmolLM 2 1.7B el más rápido de los de 1,7B–4B, Qwen3 1.7B el mejor multilingüe, Gemma 3 1B el más pequeño viable, Llama 3.2 3B el mejor todoterreno 3B y Gemma 3 4B la opción equilibrada predeterminada.',
          },
          {
            type: 'plain-terms',
            text: 'Lee esta tabla de arriba a abajo en orden de tamaño, o ve directamente a la fila que corresponde a tu gama de dispositivo. La columna "Mejor para" indica qué optimiza el modelo — elige la fila cuya fortaleza más te importe e ignora las demás.',
          },
        ],
        columns: ['Modelo', 'Tamaño', 'Tokens/seg (17 Pro)', 'Mejor para'],
        rows: [
          { 'Modelo': 'Phi-4 Mini', 'Tamaño': '3,8B', 'Tokens/seg (17 Pro)': '~13–18', 'Mejor para': 'Modelo pequeño más inteligente — predeterminado para gama alta' },
          { 'Modelo': 'Gemma 3 4B', 'Tamaño': '4B', 'Tokens/seg (17 Pro)': '~10–13', 'Mejor para': 'Opción equilibrada cuando Phi-4 Mini no está disponible' },
          { 'Modelo': 'Gemma 3 1B', 'Tamaño': '1B', 'Tokens/seg (17 Pro)': '~35–45', 'Mejor para': 'Teléfonos antiguos (4 GB de RAM)' },
          { 'Modelo': 'SmolLM 2', 'Tamaño': '1,7B', 'Tokens/seg (17 Pro)': '~26–32', 'Mejor para': 'El más rápido de 1,7B–4B, chat ágil' },
          { 'Modelo': 'Qwen3', 'Tamaño': '1,7B', 'Tokens/seg (17 Pro)': '~24–32', 'Mejor para': 'El mejor multilingüe (más de 100 idiomas)' },
          { 'Modelo': 'Llama 3.2', 'Tamaño': '3B', 'Tokens/seg (17 Pro)': '~16–22', 'Mejor para': 'La mejor opción 3B, tool calling, RAG' },
        ],
        note:
          '**Nota sobre la compensación velocidad-calidad:** los tokens/seg escalan inversamente al número de parámetros en el mismo chip — un modelo de 1B es aproximadamente 2,5–3× más rápido que uno de 3,8B en hardware idéntico. La calidad escala con los parámetros pero no linealmente: la calidad de razonamiento de Phi-4 Mini (3,8B) está más cerca de un modelo de 7B que de uno de 1,7B gracias a la mezcla de datos de entrenamiento de Microsoft. Usa la tabla para equilibrar: modelo más rápido = respuesta más rápida, modelo más inteligente = mejor respuesta para preguntas difíciles.',
        callouts: [
          {
            type: 'tip',
            text: 'Los tokens/seg del iPhone 16 Pro son aproximadamente un 15–25% menores que los del iPhone 17 Pro para todos los modelos de esta tabla — diferencia entre los chips A18 Pro y A19 Pro. El Galaxy S25 Ultra (Snapdragon 8 Elite) es aproximadamente un 10–20% menor que el iPhone 17 Pro con el mismo GGUF Q4_K_M, principalmente porque Termux+Ollama en Android aún no aprovecha el NPU Hexagon de Snapdragon del mismo modo que MLC Chat aprovecha Apple Metal.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-es.webp',
        imageCaption: 'Seis modelos LLM móviles comparados con Q4_K_M, con velocidades indicativas para iPhone 17 Pro: Phi-4 Mini (3,8B, ~13–18 tok/seg) es el más inteligente; SmolLM 2 (1,7B, ~26–32 tok/seg) es el más rápido de los de 1,7B–4B; Qwen3 (1,7B) es el mejor multilingüe; Gemma 3 1B (~35–45 tok/seg) funciona en teléfonos de 4 GB.',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini: el modelo pequeño más inteligente',
        content:
          '**Phi-4 Mini (3,8B parámetros, Microsoft, febrero de 2025) es el modelo sub-4B más inteligente en 2026 gracias a una mezcla de datos de entrenamiento optimizada para el razonamiento.** Supera a Gemma 3 4B y Llama 3.2 3B en tareas chain-of-thought a pesar de un tamaño similar. Úsalo como predeterminado en cualquier teléfono con 8 GB+ de RAM.',
        items: [
          '**Parámetros y entrenamiento:** 3,8B parámetros; entrenado con una mezcla curada por Microsoft de texto web de alta calidad, cadenas de razonamiento sintéticas y contenido académico. La arquitectura es un Transformer con grouped-query attention.',
          '**Huella de memoria:** ~2,7 GB en Q4_K_M, ~3,5 GB en Q5_K_M. Cabe cómodamente en iPhone 16 Pro / 17 Pro (8 GB) y Galaxy S25 Ultra (12 GB) con margen para el sistema operativo.',
          '**Velocidad (tokens/seg):** iPhone 17 Pro ~13–18, iPhone 16 Pro ~10–15, Galaxy S25 Ultra ~10–15 (Termux+Ollama), iPhone 14 Pro ~6–10 (lento pero funcional).',
          '**Fortalezas de calidad:** razonamiento chain-of-thought, resumen, preguntas y respuestas factuales, generación básica de código. Supera a modelos de código abierto de tamaño similar en benchmarks estándar (MMLU, GSM8K).',
          '**Debilidades de calidad:** conocimiento del mundo más limitado que Llama 3.2 3B (menor exposición a Common Crawl); escritura creativa natural más corta que Gemma 3 4B; multilingüe más débil que Qwen3 1.7B fuera del inglés.',
          '**El mejor para:** usuarios con un teléfono gama alta que quieren el mejor modelo predeterminado único para chat en inglés, resumen y razonamiento.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Mini se beneficia de un system prompt que invoca explícitamente el razonamiento paso a paso ("Piensa esto detenidamente antes de responder"). Los datos de entrenamiento estaban cargados de cadenas de razonamiento, por lo que usar ese estilo de instrucción produce sistemáticamente mejores respuestas que instrucciones escuetas. Para chat rápido no se necesita system prompt; el comportamiento predeterminado ya es conversacional.',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B: opción equilibrada',
        content:
          '**Gemma 3 4B (Google DeepMind, 2025) es la opción equilibrada predeterminada cuando Phi-4 Mini no está disponible en tu app o prefieres la mezcla de datos de entrenamiento de Google.** Ligeramente más lento que Phi-4 Mini en hardware idéntico, pero equiparable en chat y resumen, con mayor cobertura de lenguaje natural.',
        items: [
          '**Parámetros y entrenamiento:** 4B parámetros; entrenado con la mezcla curada por Google de texto web, código y datos multilingües. La misma familia de arquitectura que Gemma 2 con contexto extendido.',
          '**Huella de memoria:** ~2,9 GB en Q4_K_M, ~3,7 GB en Q5_K_M. Cabe en teléfonos de 8 GB+; ajustado en teléfonos de 6 GB (usa Phi-4 Mini o un modelo más pequeño en su lugar).',
          '**Velocidad (tokens/seg):** iPhone 17 Pro ~10–13, iPhone 16 Pro ~7–10, Galaxy S25 Ultra ~7–10 (ligeramente más lento que Phi-4 Mini a pesar de un tamaño similar por diferencias de arquitectura).',
          '**Fortalezas de calidad:** tono conversacional natural, resumen sólido, conocimiento del mundo más amplio que Phi-4 Mini (exposición a Common Crawl), multilingüe decente.',
          '**Debilidades de calidad:** razonamiento chain-of-thought más débil que Phi-4 Mini; tokens/seg más lentos en el mismo hardware; no siempre el primero en añadirse a apps móviles.',
          '**El mejor para:** usuarios de gama alta que quieren un modelo entrenado por Google como alternativa a Phi-4 Mini, especialmente para chat diario, resumen y redacción breve.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4B usa una plantilla de chat diferente a Phi-4 Mini — verifica que tu app use la plantilla Gemma correcta (con marcadores `<start_of_turn>`). Una plantilla incorrecta produce salida rota o repetitiva. PocketPal AI, MLC Chat y LM Studio lo detectan automáticamente; LLM Farm requiere selección manual de la plantilla Gemma en Ajustes del modelo.',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B: opción ligera para teléfonos antiguos',
        content:
          '**Gemma 3 1B (Google DeepMind, 2025) es el modelo móvil viable más pequeño en 2026 — ~720 MB en Q4_K_M y funciona en teléfonos de 4 GB.** La calidad se limita a respuestas cortas coherentes (1–2 párrafos), pero con ~720 MB es el único de los seis modelos de esta guía por debajo de 1 GB en Q4_K_M, por eso es la elección de la guía para hardware débil.',
        items: [
          '**Parámetros y entrenamiento:** 1B parámetros; la misma arquitectura de la familia Gemma 3 que el modelo de 4B pero con menor cómputo de entrenamiento. Entrenado para inferencia eficiente en dispositivos edge.',
          '**Huella de memoria:** ~720 MB en Q4_K_M, ~900 MB en Q5_K_M. Funciona en iPhone SE 3.ª gen, iPhone 12/13, Android antiguo (mínimo 4 GB de RAM).',
          '**Velocidad (tokens/seg):** iPhone 17 Pro ~35–45, iPhone 16 Pro ~28–38, iPhone 14 ~20–28, Android antiguo (4 GB) ~10–15. El modelo más rápido de este grupo en todos los dispositivos.',
          '**Fortalezas de calidad:** velocidad, baja huella de memoria, respuestas cortas coherentes, bajo consumo de batería.',
          '**Debilidades de calidad:** razonamiento multi-paso débil, errores factuales frecuentes en temas específicos, repetición en generaciones largas (>500 tokens), poca profundidad conversacional.',
          '**El mejor para:** usuarios con teléfonos por debajo del umbral de 6 GB de RAM que aún quieren IA en el dispositivo, o cualquiera que optimice la duración de la batería en vuelos largos o escenarios de bajo consumo.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Usa Gemma 3 1B para tareas cortas y enfocadas — resúmenes de una frase, borradores de un párrafo, definiciones rápidas, traducción simple entre pares de idiomas principales. Evita pedirle explicaciones de varios párrafos, razonamiento multi-paso o cualquier cosa donde la precisión en hechos específicos importe. El modelo conoce sus límites; indicarle que "sea conciso" juega a sus fortalezas.',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B: el más rápido en tokens por segundo',
        content:
          '**SmolLM 2 1.7B (Hugging Face, 2024) es el más rápido de los modelos de 1,7B–4B de este grupo en todos los teléfonos de referencia (Gemma 3 1B es más rápido).** ~26–32 tok/seg en iPhone 17 Pro y ~20–28 en Galaxy S25 Ultra. El mejor cuando la velocidad de respuesta importa más que la profundidad.',
        items: [
          '**Parámetros y entrenamiento:** 1,7B parámetros; entrenado con una mezcla curada por Hugging Face optimizada para la eficiencia de modelos pequeños. Arquitectura ajustada para inferencia de baja latencia en hardware de consumo.',
          '**Huella de memoria:** ~1,1 GB en Q4_K_M. Cabe en cualquier teléfono con 6 GB+ de RAM con amplio margen para el SO.',
          '**Velocidad (tokens/seg):** iPhone 17 Pro ~26–32, iPhone 16 Pro ~22–28, Galaxy S25 Ultra ~20–28, iPhone 14 Pro ~15–22. Aproximadamente 2× más rápido que Phi-4 Mini en el mismo chip.',
          '**Fortalezas de calidad:** respuestas conversacionales ágiles, preguntas y respuestas simples, continuación de tipo autocompletado, redacción en inglés.',
          '**Debilidades de calidad:** razonamiento más débil que Phi-4 Mini, conocimiento del mundo más limitado que Llama 3.2 3B, multilingüe más débil que Qwen3 1.7B, alucinaciones ocasionales en consultas factuales.',
          '**El mejor para:** teléfonos de gama media donde la latencia importa (autocompletado de texto, turnos de asistente de voz, chat en tiempo real), o gama alta antigua donde los modelos grandes se sienten lentos.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7B es la mejor combinación para un asistente de voz sin conexión en móvil — consulta [Crea un asistente de voz local en tu teléfono](/es/power-local-llm/voice-assistant-local-mobile-offline) para el pipeline Whisper + LLM + TTS. Los altos tokens/seg mantienen el tiempo de respuesta de voz por debajo del umbral de percepción de ~1,5 segundos incluso en hardware de gama media.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-es.webp',
        imageCaption: 'Comparación indicativa de tokens por segundo para 6 modelos LLM móviles con Q4_K_M (dispositivos de referencia, no medidos por PromptQuorum): Gemma 3 1B (~35–45 en iPhone 17 Pro) y SmolLM 2 1.7B (~26–32) lideran en velocidad; Phi-4 Mini (~13–18) y Gemma 3 4B (~10–13) son más lentos pero más inteligentes.',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B: el mejor modelo móvil multilingüe',
        content:
          '**Qwen3 1.7B (Alibaba, 2025) es el mejor modelo móvil multilingüe en 2026 — su ficha de modelo declara más de 100 idiomas y dialectos, sin enumerarlos.** La mejor opción para traducción, chat en idiomas distintos al inglés y uso en viajes donde el usuario cambia de idioma a mitad de conversación.',
        items: [
          '**Parámetros y entrenamiento:** 1,7B parámetros; entrenado en el corpus multilingüe de Alibaba con fuerte representación de idiomas CJK, árabe y las principales lenguas europeas. Arquitectura optimizada para razonamiento multilingüe.',
          '**Huella de memoria:** ~1,1 GB en Q4_K_M. Cabe en cualquier teléfono con 6 GB+ de RAM.',
          '**Velocidad (tokens/seg):** iPhone 17 Pro ~24–32, iPhone 16 Pro ~20–28, Galaxy S25 Ultra ~18–26, iPhone 14 Pro ~14–20. Velocidad comparable a SmolLM 2.',
          '**Fortalezas de calidad:** su ficha de modelo indica más de 100 idiomas y dialectos y declara buen seguimiento de instrucciones multilingües y traducción. Esta guía no ofrece una comparación medida de calidad con Phi-4 Mini ni Llama 3.2.',
          '**Debilidades de calidad:** razonamiento solo en inglés ligeramente más débil que Phi-4 Mini, escritura creativa natural más corta que Gemma 3 4B, tool calling más débil que Llama 3.2 3B.',
          '**El mejor para:** usuarios no angloparlantes (especialmente hablantes de chino, japonés, alemán, español y francés), viajeros que necesitan traducción sin conexión, o desarrolladores que crean funciones móviles multilingüe.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para una traducción de un solo paso entre dos idiomas concretos, la elección de esta guía es Qwen3 1.7B, porque su ficha de modelo cita la traducción como punto fuerte. Esta guía no lo ha medido frente a Phi-4 Mini ni a modelos más grandes, así que prueba ambos con tu propio texto. La regla básica: comprueba que tu idioma principal esté admitido en lugar de elegir el modelo con más parámetros.',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B: el todoterreno 3B de confianza',
        content:
          '**Llama 3.2 3B (Meta, 2024) es el modelo 3B con más soporte en 2026 — mayor compatibilidad con apps, mejor soporte de tool calling entre los seis y el mayor ecosistema comunitario de fine-tunes.** Ligeramente por detrás de Phi-4 Mini en calidad bruta pero más fiable en casos límite y con mejor soporte en apps móviles.',
        items: [
          '**Parámetros y entrenamiento:** 3B parámetros; entrenado en el gran corpus de preentrenamiento de Meta con instruction-tuning para chat y uso de herramientas. La misma arquitectura Llama 3 que los modelos de 8B y 70B.',
          '**Huella de memoria:** ~2,2 GB en Q4_K_M, ~2,8 GB en Q5_K_M. Cabe en teléfonos de 8 GB+ con margen cómodo para el SO; funciona en teléfonos ajustados de 6 GB si se cierran otras apps.',
          '**Velocidad (tokens/seg):** iPhone 17 Pro ~16–22, iPhone 16 Pro ~12–18, Galaxy S25 Ultra ~12–18, iPhone 14 Pro ~7–11.',
          '**Fortalezas de calidad:** amplio conocimiento del mundo, soporte robusto de tool calling y function calling (el mejor entre los modelos sub-4B), comportamiento de chat fiable, ecosistema maduro de fine-tunes para tareas específicas (medicina, derecho, programación).',
          '**Debilidades de calidad:** razonamiento chain-of-thought más débil que Phi-4 Mini, puntuaciones MMLU ligeramente menores a tamaño similar, tono conversacional menos natural que Gemma 3 4B.',
          '**El mejor para:** apps móviles que necesitan tool calling o function calling (RAG sobre documentos locales, flujos de trabajo de agentes en el dispositivo), o usuarios que quieren el modelo con la mayor biblioteca de fine-tunes comunitarios.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para flujos de agentes en el dispositivo, la elección de esta guía es Llama 3.2 3B: la [biblioteca de Ollama](https://ollama.com/library/llama3.2) lo etiqueta para herramientas y cita el uso de herramientas entre sus tareas — consulta [Agentes de IA locales con MCP 2026](/es/power-local-llm/local-ai-agents-with-mcp). Phi-4 Mini y SmolLM 2 también pueden hacer tool calling; esta guía no ofrece una comparación medida de su fiabilidad.',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3 y Gemma 3n: modelos pequeños más recientes',
        content:
          '**SmolLM 3 (Hugging Face, julio de 2025) y Gemma 3n (Google) son los dos modelos pequeños más recientes por los que más preguntan los lectores. Ninguno está en la comparación de velocidad de seis modelos anterior, porque no existen cifras verificadas de tokens/seg en dispositivo real en el momento de la publicación.** A fecha de la última actualización de esta página no existe SmolLM 4: Hugging Face no había publicado ninguno, y SmolLM 3 era la generación más reciente de la familia SmolLM.',
        items: [
          '**SmolLM 3 (3B):** un modelo de 3B parámetros entrenado con unos 11 billones de tokens (11 trillion en la escala anglosajona), con modo de razonamiento y modo sin razonamiento. Se entrenó con un contexto de 64k y puede manejar hasta 128k en inferencia mediante extrapolación YaRN. Idiomas oficiales: inglés, francés, español, alemán, italiano y portugués. Hugging Face lo presenta como competitivo frente a los más grandes Qwen3 4B y Gemma 3 4B en sus benchmarks de modelo base, aunque señala que Qwen3 4B suele obtener la puntuación más alta.',
          '**SmolLM 3 en un teléfono:** con 3B parámetros está en la misma clase de tamaño que Llama 3.2 3B, así que cabe esperar un archivo Q4_K_M de unos 2 GB y el nivel de 8 GB de RAM de la tabla por gama. Es una estimación a partir del número de parámetros, no una medición.',
          '**Gemma 3n (E2B y E4B):** la "E" significa parámetros efectivos. E2B carga más de 5.000 millones de parámetros brutos pero, con omisión de parámetros y caché de embeddings por capa, puede funcionar con una carga de memoria de algo menos de 2.000 millones (1,91B). Gemma 3n acepta entrada de texto, imagen y audio, se entrenó en más de 140 idiomas y tiene una ventana de contexto de 32K tokens.',
          '**Cuál elegir:** SmolLM 3 si quieres un modelo de 3B con modo de razonamiento para inglés o un idioma europeo principal. Gemma 3n si tu app admite entrada de imagen o audio. En cualquier otro caso, los seis modelos anteriores siguen siendo la opción predeterminada. Google ha publicado después Gemma 4 E2B/E4B para el mismo uso; consulta la sección siguiente.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Evalúa cualquier modelo pequeño nuevo primero por la RAM y después por la velocidad. Busca el tamaño de su archivo Q4_K_M, compáralo con la tabla por gama y solo entonces lee las afirmaciones de los benchmarks. El soporte en las apps también va por detrás de los lanzamientos de modelos: si un modelo no aparece en la lista curada de tu app, carga el GGUF desde Hugging Face.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4, Qwen3.5, Granite 4.2 y Ministral 3: los modelos pequeños más recientes',
        content:
          '**Cuatro familias recientes de modelos pequeños pueden ejecutarse en móviles y portátiles: Gemma 4 (E2B, E4B), Qwen3.5 (0.8B, 2B, 4B), Granite 4.2 (3B) y Ministral 3 (3B). PromptQuorum no ha probado ninguna de ellas y ninguna está en la comparación de velocidad de los seis modelos, porque no existen cifras verificadas de tokens/seg en el dispositivo.** La tabla recoge lo que publican los fabricantes y la biblioteca de Ollama, para que ajustes el tamaño de descarga a la RAM de tu móvil.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B, Qwen3.5 0.8B/2B/4B, Granite 4.2 3B y Ministral 3 3B son los modelos pequeños más recientes que pueden llegar al móvil; las cuatro familias indican una licencia Apache 2.0 y PromptQuorum no ha probado ninguna.',
          },
          {
            type: 'plain-terms',
            text: 'Estos modelos son más recientes que los seis de la comparación, así que no hay cifras de velocidad verificadas en un móvil. Lo que sí puedes comprobar hoy es el tamaño de descarga, que equivale aproximadamente a la RAM que necesita el modelo. Compara primero el tamaño del archivo con la RAM de tu móvil y prueba después un modelo cada vez en tu propia app.',
          },
        ],
        items: [
          '**Gemma 4 (Google):** la entrada de lanzamiento presenta los modelos Effective 2B (E2B) y Effective 4B (E4B), pensados para móviles y otros dispositivos edge, con entrada de imagen y audio, ventana de contexto de 128K y licencia Apache 2.0. Google los describe por los parámetros efectivos activos durante la inferencia; las descargas de Ollama son mayores de lo que sugiere esa cifra, así que compara con tu RAM el tamaño del archivo, no el nombre.',
          '**Qwen3.5 (Alibaba Qwen):** multimodal de forma nativa (texto e imagen), con 201 idiomas y dialectos según la ficha del modelo y una ventana de contexto de 256K según Ollama. La ficha indica que, por su escala de parámetros, los modelos pequeños están pensados para prototipado, ajuste fino para tareas concretas y otros fines de investigación o desarrollo.',
          '**Granite 4.2 3B (IBM):** un modelo de 3B solo de texto, con modo de razonamiento integrado, 128K de contexto nativo y licencia Apache 2.0. La ficha enumera 12 idiomas probados, entre ellos inglés, alemán, español, francés, japonés, portugués, árabe, coreano y chino. En Ollama usa `granite4.2:3b`; la etiqueta simple `granite4` corresponde a la familia anterior, Granite 4.0.',
          '**Ministral 3 3B (Mistral AI):** un modelo de lenguaje de 3.4B más un codificador de visión de 0.4B, con entrada de imagen, ventana de contexto de 256K y licencia Apache 2.0. La ficha enumera inglés, francés, español, alemán, italiano, portugués, neerlandés, chino, japonés, coreano y árabe.',
          '**Encaje en tu móvil:** ninguno de ellos está en la tabla por gamas de arriba. Solo por tamaño de archivo, Qwen3.5 0.8B (unos 1.2 GB) corresponde a la gama de 6 GB de RAM, y las descargas de 2.2 GB a 3.3 GB (Granite 4.2 3B, Qwen3.5 2B y 4B, Ministral 3 3B) a la de 8 GB de RAM. Gemma 4 E2B (desde 4.6 GB) y E4B (desde 6.6 GB) dejan poco margen en un móvil de 8 GB, por lo que los móviles de 12 GB de RAM son la opción más segura. Son estimaciones a partir del tamaño del archivo, no mediciones.',
        ],
        columns: ['Modelo', 'Tamaños', 'Contexto', 'Entrada', 'Licencia', 'Descarga en Ollama'],
        rows: [
          { 'Modelo': 'Gemma 4', 'Tamaños': 'E2B, E4B (también 12B, 26B, 31B)', 'Contexto': '128K (E2B, E4B)', 'Entrada': 'Texto, imagen, audio (E2B, E4B)', 'Licencia': 'Apache 2.0', 'Descarga en Ollama': 'e2b desde 4.6 GB, e4b desde 6.6 GB' },
          { 'Modelo': 'Qwen3.5', 'Tamaños': '0.8B, 2B, 4B (también de 9B a 122B)', 'Contexto': '256K', 'Entrada': 'Texto, imagen', 'Licencia': 'Apache 2.0', 'Descarga en Ollama': '0.8b desde 1.2 GB, 2b desde 2.7 GB, 4b desde 3.3 GB' },
          { 'Modelo': 'Granite 4.2', 'Tamaños': '3B (también 8B, 30B)', 'Contexto': '128K', 'Entrada': 'Texto', 'Licencia': 'Apache 2.0', 'Descarga en Ollama': '3b: 2.2 GB' },
          { 'Modelo': 'Ministral 3', 'Tamaños': '3B (también 8B, 14B)', 'Contexto': '256K', 'Entrada': 'Texto, imagen', 'Licencia': 'Apache 2.0', 'Descarga en Ollama': '3b: 3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Los tamaños de la tabla son el tamaño más bajo que Ollama lista para cada etiqueta corta, como e2b o 2b; las etiquetas cuantizadas con nombre propio pueden ser menores. Los modelos con entrada de imagen o audio pueden ser mayores que un modelo solo de texto con el mismo número de parámetros, así que comprueba siempre el tamaño del archivo antes de descargar.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'Cuantización para móviles: Q4_K_M como estándar',
        content:
          '**Q4_K_M es la cuantización estándar para inferencia LLM en móviles en 2026 — conserva ~95% de la calidad original del modelo a una cuarta parte del tamaño del archivo.** Usa Q5_K_M o Q6_K solo en teléfonos con 12 GB+ de RAM (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) donde el margen de memoria adicional está genuinamente disponible.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M es el estándar móvil — ~95% de calidad a una cuarta parte del tamaño. Q5_K_M / Q6_K solo valen en teléfonos con 12 GB+ de RAM.',
          },
          {
            type: 'plain-terms',
            text: 'Los modelos en Hugging Face se publican en precisión completa (cada parámetro almacenado como un número de 16 bits). En teléfonos, descargas una versión cuantizada donde cada parámetro se comprime a 4 bits — haciendo el archivo cuatro veces más pequeño y la inferencia aproximadamente cuatro veces más rápida, con un pequeño costo en calidad. Q4_K_M es la variante en la que todos en 2026 acordaron como el equilibrio correcto para teléfonos. Los números Q más altos (Q5, Q6, Q8) significan menos compresión y mejor calidad pero archivos más grandes; Q4 es el punto óptimo para las restricciones del teléfono.',
          },
        ],
        items: [
          '**Q4_K_M (estándar recomendado):** cuantización de 4 bits con K-quants y precisión mixta "M". ~95% de la calidad original. Estándar para móviles en 2026. Los seis modelos disponibles en este formato en Hugging Face.',
          '**Q5_K_M (para teléfonos con 12 GB+ de RAM):** cuantización de 5 bits. ~98% de la calidad original. Archivos ~25% más grandes. Vale la pena en iPhone 17 Pro / Pro Max (12 GB) o Galaxy S25 Ultra (12 GB) para Phi-4 Mini y Llama 3.2 3B; el costo de RAM no se justifica en teléfonos de 8 GB.',
          '**Q6_K (raramente necesaria):** cuantización de 6 bits. ~99% de la calidad original. Archivos ~50% más grandes. Solo vale para teléfonos con mucha memoria ejecutando modelos donde cada punto porcentual de calidad importa (p. ej., redacción larga donde cada porcentaje de calidad cuenta).',
          '**Q8_0 (evitar en móviles):** cuantización de 8 bits. ~99,5% de la calidad original. Aproximadamente 2× el tamaño de Q4_K_M. El costo de RAM en teléfonos no se justifica; reservar para escritorio/portátil.',
          '**Q3_K_M / Q2_K (solo para teléfonos muy limitados):** cuantización de 3 bits y 2 bits. La calidad cae a ~85–90%. Usar solo si Gemma 3 1B en Q4_K_M todavía no cabe (raro en 2026).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No descargues el mismo modelo en múltiples cuantizaciones esperando "probar cuál es mejor" en el teléfono. Las diferencias de calidad entre Q4_K_M y Q5_K_M son reales pero pequeñas, y desperdiciarás 5+ GB de almacenamiento del teléfono con variantes redundantes. Elige Q4_K_M, úsalo durante una semana de uso real, y solo actualiza a Q5_K_M si tienes evidencia específica de que la calidad es insuficiente.',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-es.svg',
        imageCaption: 'Niveles de cuantización GGUF para móviles: Q4_K_M es el estándar para teléfonos con 6 GB+ (~95% de calidad, aprox. 0,3× el tamaño del archivo FP16); Q5_K_M y Q6_K solo para 12 GB+; Q8_0 es solo para escritorio; Q3_K_M es el último recurso para teléfonos de 4 GB.',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'Tamaños de descarga de los modelos en MB',
        content:
          '**Con Q4_K_M, los seis modelos van de ~720 MB (Gemma 3 1B) a ~2.900 MB (Gemma 3 4B).** Calcula unos 500 MB extra de RAM de sobrecarga de inferencia además del tamaño del archivo, y reserva al menos 3 GB de almacenamiento libre por cada modelo de 3B–4B que quieras conservar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tamaños de archivo Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B y SmolLM 2 ~1.100 MB, Llama 3.2 3B ~2.200 MB, Phi-4 Mini ~2.700 MB, Gemma 3 4B ~2.900 MB.',
          },
          {
            type: 'plain-terms',
            text: 'El archivo que descargas equivale aproximadamente a la RAM que el modelo ocupa mientras funciona, más un pequeño margen. Por eso el tamaño del archivo, y no el número de parámetros, es la cifra que debes comparar con tu teléfono. Si el modelo más el sistema operativo no caben en tu RAM, el teléfono lo cerrará a mitad de una respuesta.',
          },
        ],
        columns: ['Modelo', 'Tamaño Q4_K_M (MB)', 'RAM mínima del teléfono', 'Nota de tamaño frente a calidad'],
        rows: [
          { 'Modelo': 'Gemma 3 1B', 'Tamaño Q4_K_M (MB)': '~720', 'RAM mínima del teléfono': '4 GB', 'Nota de tamaño frente a calidad': 'El modelo viable más pequeño; solo respuestas cortas' },
          { 'Modelo': 'Qwen3 1.7B', 'Tamaño Q4_K_M (MB)': '~1.100', 'RAM mínima del teléfono': '6 GB', 'Nota de tamaño frente a calidad': 'La mejor salida multilingüe por MB' },
          { 'Modelo': 'SmolLM 2 1.7B', 'Tamaño Q4_K_M (MB)': '~1.100', 'RAM mínima del teléfono': '6 GB', 'Nota de tamaño frente a calidad': 'Respuestas rápidas; razonamiento ligero' },
          { 'Modelo': 'Llama 3.2 3B', 'Tamaño Q4_K_M (MB)': '~2.200', 'RAM mínima del teléfono': '8 GB (6 GB es justo)', 'Nota de tamaño frente a calidad': 'Más pequeño que los modelos de 4B; el mejor tool calling' },
          { 'Modelo': 'Phi-4 Mini', 'Tamaño Q4_K_M (MB)': '~2.700', 'RAM mínima del teléfono': '8 GB', 'Nota de tamaño frente a calidad': 'El mayor razonamiento por parámetro' },
          { 'Modelo': 'Gemma 3 4B', 'Tamaño Q4_K_M (MB)': '~2.900', 'RAM mínima del teléfono': '8 GB', 'Nota de tamaño frente a calidad': 'El archivo más grande; resumen natural; acepta imágenes' },
        ],
        note:
          '**Sobre la precisión por byte:** este artículo no presenta ningún benchmark de precisión propio, así que trata la última columna como una guía cualitativa. Para resumir sin conexión, los modelos de 1,1 GB (Qwen3 1.7B, SmolLM 2) son el punto medio eficiente; Phi-4 Mini es el techo de calidad si puedes dedicar 2,7 GB.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'Veredicto por gama: alta vs media vs económica',
        content:
          '**La gama del teléfono determina el límite del modelo — la generación del chip y la RAM importan más que la marca.** Un teléfono gama alta (8 GB+ de RAM, A18 Pro / A19 Pro / Snapdragon 8 Elite) ejecuta modelos de 3,8B–4B cómodamente; uno de gama media (6–8 GB de RAM, chip gama alta antiguo) ejecuta 1,7B–3B; uno económico o antiguo (4–6 GB de RAM) ejecuta 1B–1,7B.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gama alta (8 GB+) → Phi-4 Mini 3.8B; gama media (6–8 GB) → SmolLM 2 1.7B o Llama 3.2 3B; económico o antiguo (4–6 GB) → Gemma 3 1B (4 GB) o Qwen3 1.7B (6 GB).',
          },
          {
            type: 'plain-terms',
            text: 'Adapta el modelo a tu teléfono, no a tus aspiraciones. Un modelo de 3,8B en un teléfono de 6 GB produce pausas frustrantes de 3 segundos y cierres cuando otras apps necesitan memoria. Un modelo de 1B en un gama alta desaprovecha la capacidad disponible. Elige el modelo más grande que tu teléfono pueda ejecutar cómodamente con el SO y al menos otra app abierta.',
          },
        ],
        columns: ['Gama del teléfono', 'Ejemplos', 'Modelo recomendado', 'Por qué'],
        rows: [
          { 'Gama del teléfono': 'Gama alta (8–16 GB RAM)', 'Ejemplos': 'iPhone 17 Pro / Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13, Galaxy S24 Ultra, Pixel 9 Pro, Pixel 9', 'Modelo recomendado': 'Phi-4 Mini (3.8B Q4_K_M)', 'Por qué': 'El modelo más inteligente que el chip sostiene a velocidad utilizable' },
          { 'Gama del teléfono': 'Gama alta antigua (8 GB RAM)', 'Ejemplos': 'iPhone 15 Pro, iPhone 16', 'Modelo recomendado': 'Llama 3.2 3B o Phi-4 Mini', 'Por qué': 'Llama 3.2 3B para tool calling; Phi-4 Mini para calidad bruta' },
          { 'Gama del teléfono': 'Gama media (6–8 GB RAM)', 'Ejemplos': 'iPhone 14 Pro, teléfonos Snapdragon 8 Gen 2', 'Modelo recomendado': 'SmolLM 2 1.7B o Qwen3 1.7B', 'Por qué': 'Velocidad ágil; cabe con margen para el SO' },
          { 'Gama del teléfono': 'Económico / antiguo (4–6 GB RAM)', 'Ejemplos': 'iPhone 14, Snapdragon serie 7 gama media, Android antiguo', 'Modelo recomendado': 'Gemma 3 1B (4 GB) o Qwen3 1.7B (6 GB)', 'Por qué': 'Los modelos viables más pequeños que aún producen salida coherente' },
          { 'Gama del teléfono': 'Muy antiguo (4 GB RAM)', 'Ejemplos': 'iPhone SE 3.ª gen, Android antiguo de 4 GB', 'Modelo recomendado': 'Gemma 3 1B', 'Por qué': 'El único modelo que cabe; razonamiento limitado, tokens/seg rápidos' },
          { 'Gama del teléfono': 'No soportado (<4 GB)', 'Ejemplos': 'iPhone SE 2.ª gen, Android antiguo', 'Modelo recomendado': 'Conéctate remotamente a un equipo doméstico', 'Por qué': 'LLM en dispositivo no es práctico; usa tablet/teléfono como interfaz para un servidor Ollama en casa' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para la parte de la app, consulta las guías hermanas de iPhone y Android — cubren qué apps exponen cada uno de estos modelos en cada plataforma. La disponibilidad de apps a veces va por detrás de la disponibilidad del modelo. Si un modelo no está en la lista curada de tu app, normalmente se puede cargar como GGUF desde Hugging Face.',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-es.svg',
        imageCaption: 'Recomendaciones de LLM móvil por gama: gama alta (8–16 GB RAM) → Phi-4 Mini 3.8B; gama alta antigua (8 GB) → Llama 3.2 3B; gama media (6–8 GB) → SmolLM 2 1.7B; económico (6 GB) → Qwen3 1.7B; muy antiguo (4 GB) → Gemma 3 1B.',
      },
      bestPhones: {
        id: 'best-phones',
        title: 'Mejores teléfonos para ejecutar LLM locales',
        content:
          '**El mejor teléfono para IA local es el que tiene más RAM y el chip insignia más reciente.** Según las cifras indicativas de este artículo, el iPhone 17 Pro (A19 Pro) es el más rápido, y el Galaxy S25 Ultra (Snapdragon 8 Elite) es aproximadamente un 10–20% más lento con los mismos archivos Q4_K_M. La RAM decide qué modelos caben; el chip decide a qué velocidad funcionan.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Elige un teléfono con 8 GB+ de RAM para modelos de 3B–4B y 12 GB para Q5_K_M — iPhone 17 Pro / 17 Pro Max, iPhone 16 Pro, Galaxy S25 Ultra y OnePlus 13 son los teléfonos usados en este artículo.',
          },
          {
            type: 'plain-terms',
            text: 'Comprueba primero la RAM de tu teléfono; fija el modelo más grande que puedes ejecutar. La generación del chip es el segundo factor y determina la velocidad. No necesitas comprar un teléfono nuevo para usar IA local: el que ya tienes ejecuta los modelos de 1B–1,7B a plena velocidad, y solo los de 3B–4B requieren un gama alta reciente.',
          },
        ],
        items: [
          '**Primero la RAM:** 4 GB ejecutan solo Gemma 3 1B; 6 GB ejecutan los modelos de 1,7B; 8 GB ejecutan los de 3B–4B; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) añaden margen para Q5_K_M. Consulta la RAM en las especificaciones del teléfono, porque algunos modelos Android se venden en varias variantes de RAM.',
          '**Después el chip:** A19 Pro y A18 Pro (iPhone) y Snapdragon 8 Elite (insignias Android) son los chips detrás de las velocidades de este artículo. Los chips insignia más antiguos ejecutan los mismos modelos, solo que más despacio — el iPhone 14 Pro ejecuta Phi-4 Mini a ~6–10 tok/seg.',
          '**iPhone frente a Android:** con archivos Q4_K_M idénticos, el iPhone es un 10–20% más rápido según las cifras indicativas de este artículo, sobre todo porque Termux+Ollama en Android funciona solo con CPU y no usa la NPU de Snapdragon como MLC Chat usa Apple Metal. Un mejor entorno de ejecución en Android cierra esa brecha; el hardware no es el límite.',
          '**Calor y batería:** la generación sostenida mantiene el chip bajo carga, y los teléfonos reducen su velocidad de reloj cuando se calientan, por lo que los tokens/seg bajan en sesiones largas. Este artículo no incluye cifras medidas de throttling. Las palancas prácticas son un modelo más pequeño (Gemma 3 1B consume mucha menos energía que los modelos de 3B–4B, que usan 2–3× más por respuesta), salidas más cortas y no cargar el teléfono mientras el modelo funciona.',
          '**Almacenamiento:** cada modelo de 3B–4B ocupa 2,2–2,9 GB; deja espacio para uno o dos modelos, no para una biblioteca de variantes.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '¿Tienes un Android de gama media (Samsung Galaxy serie A y similares)? Busca la variante de RAM de tu modelo exacto y usa la tabla por gama: 8 GB ejecutan SmolLM 2 1.7B o Llama 3.2 3B, 6 GB ejecutan los modelos de 1,7B, 4 GB ejecutan Gemma 3 1B. El chip importa menos que la cifra de RAM.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'Multimodal en el móvil: descripciones de imágenes y texto alternativo',
        content:
          '**De los seis modelos principales, solo Gemma 3 4B acepta imágenes; Gemma 3 1B, Phi-4 Mini, Llama 3.2 3B, Qwen3 1.7B y SmolLM 2 solo procesan texto.** Google indica que los modelos Gemma 3 de 4B, 12B y 27B tienen capacidad de visión. Gemma 3n (E2B / E4B) añade entrada de imagen y audio, y la familia SmolVLM2 de Hugging Face (256M, 500M y 2.2B parámetros) está diseñada para visión y vídeo desde el principio.',
        items: [
          '**La mejor opción para descripciones de imágenes en un gama alta:** Gemma 3 4B (~2,9 GB en Q4_K_M, 8 GB+ de RAM). Es el único de los seis que puede leer una foto y escribir una descripción o texto alternativo.',
          '**Android económico o solo CPU:** SmolVLM2 256M o 500M son los modelos de visión más pequeños de la familia de Hugging Face y el punto de partida realista para hardware débil. Este artículo no tiene cifras de velocidad verificadas para ellos.',
          '**El soporte de las apps es el límite real:** en las apps basadas en llama.cpp, la entrada de imágenes requiere un archivo proyector de visión aparte junto al modelo. Si tu app no expone la entrada de imágenes para el modelo, un modelo con capacidad de visión seguirá chateando solo con texto. Comprueba la app antes de descargar.',
          '**Flujo para texto alternativo:** pide una o dos frases sencillas que describan lo visible y lee el resultado antes de publicarlo. Los modelos de visión pequeños pueden leer mal el texto dentro de las imágenes y etiquetar mal personas u objetos, así que mantén una revisión humana en todo lo destinado a accesibilidad o redes sociales.',
          '**Expectativas de latencia:** solo la generación de tokens tarda ~55–77 ms por token con Phi-4 Mini (13–18 tok/seg) y ~22–29 ms por token con Gemma 3 1B (35–45 tok/seg), antes de cualquier codificación de imagen. Por tanto, respuestas de extremo a extremo por debajo de 100 ms no son un objetivo realista para describir imágenes en un teléfono.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para documentos densos, recibos o capturas de pantalla llenas de texto pequeño, usa un modelo en la nube o un modelo de visión de escritorio. Las descripciones en el dispositivo funcionan mejor para descripciones breves de fotos, donde un fallo ocasional es fácil de corregir.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Elegir un modelo más grande de lo que permite la RAM del teléfono.** Phi-4 Mini en un teléfono de 6 GB funciona a ~6–10 tok/seg y se cierra cuando iOS / Android recupera memoria para otra app. Adapta el modelo a tu gama (consulta la tabla de veredictos arriba).',
          '**Descargar múltiples variantes de cuantización del mismo modelo.** Elige Q4_K_M y para ahí. Cinco GB de variantes redundantes de Q5/Q6 en un teléfono de 256 GB es espacio desperdiciado, y las diferencias de calidad no son perceptibles en chat diario.',
          '**Usar SmolLM 2 1.7B para razonamiento multi-paso.** Es rápido, pero no el más inteligente. Para tareas chain-of-thought (matemáticas, planificación, razonamiento complejo), usa Phi-4 Mini aunque los tokens/seg más lentos resulten frustrantes. Velocidad sin calidad es solo una respuesta incorrecta más rápida.',
          '**Pedir a Phi-4 Mini salida en otro idioma sin un prefijo de prompt multilingüe.** La calidad puede variar según el idioma y esta guía no ofrece una comparación medida. Indica el idioma de salida en el prompt y, si el resultado es flojo, prueba Qwen3 1.7B.',
          '**Esperar calidad de IA en la nube de estos modelos.** Los seis son de 1B–4B, así que espera resultados claramente inferiores a los de los grandes modelos en la nube, sobre todo en razonamiento complejo. Úsalos para lo que hacen bien (chat privado, resumen, redacción, traducción) y usa la nube o conexión remota para lo que requiere un modelo de 70B+.',
          '**Confundir Phi-4 Mini (3,8B) con el antiguo Phi-3 Mini (3,8B).** Comparten un recuento de parámetros pero los datos de entrenamiento y la plantilla de chat de Phi-4 Mini son diferentes. Siempre confirma el identificador del modelo en el nombre del archivo GGUF — `phi-4-mini-instruct` y no `phi-3-mini-4k-instruct`.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Informe técnico de Phi-4 Mini — [Microsoft Research](https://arxiv.org/abs/2503.01743) (febrero de 2025).',
          'Informe técnico de Gemma 3 — [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'Ficha del modelo SmolLM 2 — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'Informe técnico de Qwen3 — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'Ficha del modelo Llama 3.2 — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'Anuncio de SmolLM3 — [blog de Hugging Face](https://huggingface.co/blog/smollm3) (julio de 2025).',
          'Descripción general de Gemma 3n — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'Soporte de visión de Gemma 3 (4B, 12B, 27B) — [blog de Google](https://blog.google/technology/developers/gemma-3/).',
          'Familias de modelos SmolLM y SmolVLM2 — [organización Hugging Face TB](https://huggingface.co/HuggingFaceTB).',
          'Referencia de cuantización Q4_K_M — [documentación de llama.cpp](https://github.com/ggerganov/llama.cpp).',
          'Entrada de lanzamiento de Gemma 4 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'Ficha del modelo Qwen3.5 (Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'Ficha del modelo Granite 4.2 3B — [IBM en Hugging Face](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'Ficha del modelo Ministral 3 3B — [Mistral AI en Hugging Face](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          'Tamaños de descarga y ventanas de contexto — [biblioteca de Ollama](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué modelo móvil es el más rápido en iPhone?',
            a: 'Gemma 3 1B es el más rápido en términos absolutos con ~35–45 tokens/seg en iPhone 17 Pro, pero es el modelo más pequeño de este grupo. Entre los modelos de 1,7B (donde la velocidad y la calidad están equilibradas), SmolLM 2 1.7B es el más rápido con ~26–32 tokens/seg. Entre los modelos que producen salida de calidad gama alta, Phi-4 Mini a ~13–18 tokens/seg es la opción "inteligente" más rápida. Elige según tu caso de uso: si la velocidad de respuesta importa más que la profundidad, SmolLM 2; si la profundidad importa más, Phi-4 Mini.',
          },
          {
            q: '¿Existe un modelo Gemma 3 2B o Gemma 3 7B?',
            a: 'No. Gemma 3 se distribuye oficialmente en cinco tamaños: 270M, 1B, 4B, 12B y 27B — no existe un Gemma 3 2B ni un Gemma 3 7B. La confusión suele venir de Gemma 2, que sí incluía un modelo de 2B (Google DeepMind, julio de 2024) junto con 9B y 27B. Si buscas lo más parecido a un "Gemma 3 2B", las dos opciones reales son Gemma 3 1B (más pequeño y rápido) y Gemma 3 4B (más grande e inteligente) — ambos comparados en este artículo. En abril de 2026, Google también lanzó Gemma 4, con una gama de tamaños distinta (Effective 2B y Effective 4B, además de variantes 26B MoE y 31B densa). Gemma 4 es una familia de modelos separada de Gemma 3 y todavía no está cubierta en esta comparación móvil, ya que no existen cifras verificadas de tokens/seg en dispositivo real al momento de esta actualización.',
          },
          {
            q: '¿Estos modelos necesitan GPU o funcionan solo con CPU?',
            a: 'Los seis modelos funcionan sin una GPU dedicada. En iPhone, MLC Chat usa la API Metal de Apple para acelerar la inferencia en la GPU, pero PocketPal AI y LLM Farm (llama.cpp) funcionan principalmente en CPU. En Android, Termux+Ollama funciona hoy solo con CPU — todavía no aprovecha la NPU Hexagon de Snapdragon, por eso los tokens/seg en Android quedan entre un 10–20 % por debajo de iPhone con el mismo archivo Q4_K_M (ver la tabla comparativa anterior). En la práctica: Phi-4 Mini en el Galaxy S25 Ultra funciona solo con CPU a ~10–15 tokens/seg, y ningún modelo de esta lista necesita una GPU dedicada para producir resultados utilizables.',
          },
          {
            q: '¿Phi-4 Mini realmente supera a los modelos de 7B en el teléfono?',
            a: 'Depende del modelo de 7B con el que lo compares, y esta guía no ha medido Phi-4 Mini frente a ninguno. El informe técnico de Microsoft sobre la familia Phi-4 presenta buenos resultados de razonamiento para su tamaño, gracias a una mezcla de entrenamiento con muchos datos sintéticos. Los modelos más recientes de 7B–8B aún pueden ir por delante en conocimiento general. En un teléfono, los modelos de 7B suelen ser demasiado lentos para ser prácticos, así que prueba Phi-4 Mini con tus propias peticiones.',
          },
          {
            q: '¿Puede SmolLM 2 ejecutarse en un teléfono de hace 4 años?',
            a: 'Sí, en la mayoría de los gama alta de hace 4 años. SmolLM 2 1.7B en Q4_K_M necesita ~1,1 GB de RAM para el modelo más ~500 MB de sobrecarga de inferencia — cabe en iPhone 13 Pro (6 GB), iPhone 12 Pro Max (6 GB) y Android equivalente (6 GB+). En teléfonos de 4 GB de 2021 (iPhone 12, Android básico), técnicamente carga pero es inestable bajo cualquier presión de memoria; usa Gemma 3 1B en su lugar.',
          },
          {
            q: '¿Qué modelo maneja mejor la traducción en móviles?',
            a: 'Qwen3 1.7B para cualquier par que involucre chino, japonés, coreano, árabe, alemán, francés, español o ruso. Su ficha de modelo declara buen seguimiento de instrucciones multilingües y traducción en más de 100 idiomas y dialectos; esta guía no ofrece una comparación medida con Phi-4 Mini ni Llama 3.2 3B, así que prueba tu par de idiomas. Solo para pares de idiomas europeos, Gemma 3 4B es una segunda opción viable. Para traducciones puntuales entre inglés y un idioma específico, una app de traducción instalada (Google Translate, DeepL) suele ser mejor que cualquier LLM local — los modelos locales brillan cuando necesitas combinar traducción con chat o resumen en la misma conversación.',
          },
          {
            q: '¿Necesito un teléfono gama alta para usarlos bien?',
            a: 'No, solo para los modelos más grandes (Phi-4 Mini 3,8B, Gemma 3 4B, Llama 3.2 3B). Los teléfonos de gama media con 6–8 GB de RAM ejecutan SmolLM 2 1.7B y Qwen3 1.7B a una velocidad utilizable (~14–22 tokens/seg en un iPhone 14 Pro, hasta ~20–28 en chips más rápidos). Los teléfonos económicos con 4 GB de RAM ejecutan Gemma 3 1B a ~10–15 tokens/seg. La respuesta honesta: si aún no tienes un teléfono gama alta, no compres uno para IA local — los modelos más pequeños en tu teléfono actual son suficientes para la mayoría de casos de uso.',
          },
          {
            q: '¿Qué modelo consume menos batería?',
            a: 'Gemma 3 1B por mucho — el modelo más pequeño significa menos cálculos por token, lo que implica menor carga de CPU/GPU y menor consumo de energía. SmolLM 2 1.7B y Qwen3 1.7B le siguen. Los modelos de 3B–4B (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B) consumen 2–3× más energía por respuesta. Para vuelos largos o uso prolongado sin acceso a carga donde la batería importa más, Gemma 3 1B es la opción correcta a pesar del costo en calidad.',
          },
          {
            q: '¿Pueden los modelos móviles manejar conversaciones de varios turnos?',
            a: 'Sí para conversaciones cortas (5–10 turnos), con calidad que se degrada después. Las fichas de modelo y la biblioteca de Ollama indican ventanas de contexto de 8K (SmolLM 2) a 128K (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B), con 32K–40K en Gemma 3 1B y Qwen3 1.7B, pero un contexto más largo también consume más RAM del móvil, así que revisa el ajuste de contexto de tu app. Cuando una conversación supera la ventana, el modelo pierde el hilo de los turnos anteriores. Para chat continuo que necesita memoria más allá de una sesión, el patrón práctico es: resumir la conversación periódicamente, almacenar el resumen y volver a proporcionarlo como contexto. La mayoría de las apps móviles (PocketPal AI, Private LLM) hacen esto automáticamente; LLM Farm requiere configuración manual.',
          },
          {
            q: '¿Funcionan estos modelos con entrada de voz?',
            a: 'Sí, cuando se combinan con una capa de Whisper de voz a texto. La pila estándar de voz sin conexión en móvil en 2026 es: Whisper (modelo small o tiny) para voz a texto → Phi-4 Mini o SmolLM 2 para generación de respuesta → Apple TTS o Android TTS para síntesis de voz. SmolLM 2 1.7B es la mejor opción de LLM para voz porque los altos tokens/seg mantienen los turnos de voz por debajo del umbral de percepción de ~1,5 segundos — consulta [Crea un asistente de voz local en tu teléfono](/es/power-local-llm/voice-assistant-local-mobile-offline) para el pipeline completo.',
          },
          {
            q: '¿Cuál es el mejor para uso sin conexión en viajes?',
            a: 'Para viajes donde cambias de idioma y necesitas traducción: Qwen3 1.7B. Para viajes donde principalmente necesitas referencia en inglés (preguntas, resumir documentos de viaje, redactar correos): Phi-4 Mini en un teléfono gama alta, SmolLM 2 1.7B en uno de gama media. El viaje es el caso de uso más sólido para la IA local en general — no se necesitan datos de roaming, sin costos de API en la nube, y sin riesgo de que las dependencias de la nube fallen en zonas de baja conectividad. Descarga el modelo antes del viaje; funciona durante todo el trayecto con una sola carga si se usa con moderación.',
          },
          {
            q: '¿Cuál es el mejor teléfono para ejecutar un LLM local?',
            a: 'El que tiene más RAM y el chip insignia más reciente. Según las cifras indicativas de este artículo, el iPhone 17 Pro (A19 Pro) es el más rápido, y el Galaxy S25 Ultra (Snapdragon 8 Elite) es aproximadamente un 10–20% más lento con los mismos archivos Q4_K_M. Para modelos de 3B–4B como Phi-4 Mini necesitas 8 GB de RAM o más; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) añaden margen para Q5_K_M. Si ya tienes un teléfono con 6 GB de RAM, puedes ejecutar los modelos de 1,7B a plena velocidad, así que no compres un teléfono nuevo solo para IA local.',
          },
          {
            q: '¿Ejecutar un LLM local sobrecalentará mi teléfono?',
            a: 'La generación sostenida mantiene el chip bajo mucha carga, por lo que el teléfono se calienta y puede reducir su velocidad de reloj, lo que baja los tokens/seg en sesiones largas. Este artículo no incluye cifras medidas de throttling. Para mantener las temperaturas bajas, usa un modelo más pequeño (Gemma 3 1B consume mucha menos energía que los modelos de 3B–4B, que usan 2–3× más energía por respuesta), mantén las respuestas cortas y evita cargar el teléfono mientras el modelo funciona.',
          },
          {
            q: '¿Puede un Samsung Galaxy de gama media u otro Android ejecutar estos modelos?',
            a: 'Sí, si la RAM es suficiente. Busca la variante de RAM de tu modelo exacto y compárala: 8 GB ejecutan SmolLM 2 1.7B o Llama 3.2 3B, 6 GB ejecutan Qwen3 1.7B o SmolLM 2 1.7B, 4 GB ejecutan solo Gemma 3 1B. La RAM importa más que el chip; el chip cambia sobre todo la velocidad. Los tokens/seg en Android son aproximadamente un 10–20% menores que en iPhone con el mismo archivo según las cifras indicativas de este artículo.',
          },
          {
            q: '¿Cuántos megabytes ocupan estos modelos?',
            a: 'Con Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B ~1.100 MB, SmolLM 2 1.7B ~1.100 MB, Llama 3.2 3B ~2.200 MB, Phi-4 Mini ~2.700 MB y Gemma 3 4B ~2.900 MB. El archivo equivale también aproximadamente a la RAM que el modelo ocupa mientras funciona, más unos 500 MB de sobrecarga de inferencia. Los archivos Q5_K_M son un 25% más grandes.',
          },
          {
            q: '¿Existe SmolLM 3 o SmolLM 4?',
            a: 'SmolLM 3 existe: Hugging Face lo lanzó en julio de 2025 como un modelo de 3B parámetros con modo de razonamiento y modo sin razonamiento, un contexto de entrenamiento de 64k (hasta 128k con YaRN) y soporte para inglés, francés, español, alemán, italiano y portugués. A fecha de la última actualización de esta página no existe SmolLM 4; Hugging Face no había publicado ninguno. SmolLM 3 no está en la comparación de velocidad de este artículo porque no existen cifras verificadas en dispositivo real, pero con 3B está en la misma clase de tamaño que Llama 3.2 3B.',
          },
          {
            q: '¿Qué es Gemma 3n y es mejor para móviles que Gemma 3?',
            a: 'Gemma 3n es una familia de modelos de Google creada para uso en el dispositivo, en tamaños E2B y E4B. La "E" significa parámetros efectivos: E2B carga más de 5.000 millones de parámetros brutos pero puede funcionar con una carga de memoria de algo menos de 2.000 millones (1,91B). Acepta entrada de texto, imagen y audio y cubre más de 140 idiomas. Es un equilibrio distinto al de Gemma 3 4B, no una mejora directa, y no está en la comparación de velocidad de este artículo porque todavía no existen cifras verificadas.',
          },
          {
            q: '¿Puede un LLM del teléfono escribir descripciones de imágenes y texto alternativo?',
            a: 'Solo con un modelo con capacidad de visión. De los seis modelos de aquí, solo Gemma 3 4B acepta imágenes; los otros cinco solo procesan texto. Gemma 3n y SmolVLM2 (256M, 500M, 2.2B) también manejan imágenes. Tu app debe exponer la entrada de imágenes para el modelo, porque las apps basadas en llama.cpp necesitan un archivo proyector de visión aparte. Revisa cada descripción antes de publicarla: los modelos de visión pequeños pueden leer mal el texto y etiquetar mal los objetos.',
          },
          {
            q: '¿Existe un modelo de 2,5B parámetros para teléfonos?',
            a: 'No entre los modelos móviles habituales que se cubren aquí. Los tamaños más cercanos son el nivel de 1,7B (SmolLM 2, Qwen3) y el de 3B (Llama 3.2 3B, SmolLM 3). Gemma 3n E2B es el más parecido en espíritu: carga más de 5.000 millones de parámetros brutos pero funciona con una carga de memoria efectiva de algo menos de 2.000 millones.',
          },
          {
            q: '¿Qué modelo ofrece la mejor precisión por megabyte para resumir sin conexión?',
            a: 'Este artículo no presenta ningún benchmark de precisión propio, así que la respuesta es cualitativa. Los modelos de 1,1 GB (Qwen3 1.7B, SmolLM 2 1.7B) son el punto medio eficiente para resúmenes cortos, con Qwen3 para texto que no esté en inglés. Phi-4 Mini (~2,7 GB) es el techo de calidad entre los seis si puedes dedicar la memoria, y Gemma 3 1B (~720 MB) es el modelo más pequeño que aún produce resúmenes cortos coherentes.',
          },
          {
            q: '¿Puede un LLM del teléfono responder en menos de 100 milisegundos?',
            a: 'No una respuesta completa. Solo la generación de tokens tarda ~55–77 ms por token con Phi-4 Mini (13–18 tok/seg) y ~22–29 ms por token con Gemma 3 1B (35–45 tok/seg) en iPhone 17 Pro, así que incluso una respuesta de 20 tokens tarda alrededor de medio segundo con el modelo más rápido. Menos de 100 ms solo es realista para un puñado de tokens, como una salida de clasificación muy corta, no para chat ni para describir imágenes.',
          },
          {
            q: '¿Seguirán siendo útiles los modelos móviles en 2027?',
            a: 'Sí, pero los nombres de modelos específicos cambiarán. Esta página ya recoge familias pequeñas más recientes como Gemma 4, Qwen3.5, Granite 4.2 y Ministral 3; PromptQuorum no las ha probado. La categoría no queda obsoleta; las recomendaciones específicas rotan.',
          },
          { q: "¿Hay un Gemma más reciente que Gemma 3 para teléfonos?", a: "Sí. Según [el anuncio de Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), Google lanzó Gemma 4, que incluye los modelos pequeños E2B y E4B diseñados para teléfonos y otros dispositivos de borde. Esta página compara Gemma 3, y PromptQuorum no ha probado Gemma 4 E2B ni E4B." },
          {
            q: '¿Qué modelos pequeños más recientes merece la pena probar en el móvil?',
            a: 'Cuatro familias son las candidatas principales además de los seis modelos centrales: Gemma 4 E2B y E4B, Qwen3.5 0.8B, 2B y 4B, Granite 4.2 3B y Ministral 3 3B. Según sus fichas de modelo o sus entradas de lanzamiento, las cuatro se publican con licencia Apache 2.0. PromptQuorum no las ha probado, por lo que este artículo no ofrece cifras de velocidad; compara primero el tamaño de descarga de Ollama con la RAM de tu móvil.',
          },
          {
            q: '¿Cuáles de los modelos pequeños más recientes aceptan imágenes o audio?',
            a: 'Gemma 4 E2B y E4B aceptan entrada de texto, imagen y audio. Qwen3.5 y Ministral 3 3B aceptan texto e imágenes. Granite 4.2 3B es solo de texto. Tu app debe ofrecer la entrada de imagen o audio para el modelo; si no, solo chateará con texto.',
          },
          {
            q: '¿Por qué Gemma 4 E2B es una descarga de 4.6 GB si es un modelo «2B»?',
            a: 'La «E» significa parámetros efectivos: Google describe E2B y E4B por los parámetros activos durante la inferencia, no por el tamaño del archivo. La biblioteca de Ollama lista gemma4:e2b desde 4.6 GB y gemma4:e4b desde 6.6 GB, así que compara con la RAM de tu móvil el tamaño del archivo, no el nombre.',
          },
          {
            q: '¿Qué modelos pequeños son una alternativa a Liquid AI en el móvil?',
            a: 'Liquid AI publica [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B), un modelo solo de texto que, según su ficha, ocupa cerca de 1 GB de memoria en 4 bits y usa la licencia LFM Open License v1.0. Las alternativas de tamaño similar en esta página son Qwen3 1.7B y SmolLM 2 1.7B. PromptQuorum no ha probado LFM3.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores apps LLM locales para iPhone en 2026 (usa IA sin WiFi)](/es/power-local-llm/best-local-llm-apps-iphone) — guía hermana sobre las apps de iPhone que cargan estos modelos.',
          '[Mejores apps LLM locales para Android en 2026: 6 apps comparadas](/es/power-local-llm/best-local-llm-apps-android) — guía hermana sobre las apps de Android que cargan estos modelos.',
          '[Crea un asistente de voz local en tu teléfono: Whisper + LLM local](/es/power-local-llm/voice-assistant-local-mobile-offline) — aplicación específica de estos modelos móviles en un pipeline de voz sin conexión.',
          '[Ejecuta IA local en tu tablet: iPad Pro M4, Galaxy Tab S10, OnePlus Pad 2 (2026)](/es/power-local-llm/run-ai-on-tablet-ipad-android) — guía de plataforma adyacente para lectores de tablets que usan el mismo conjunto de modelos.',
          '[Cuantización de LLMs explicada: Q4_K_M, Q5_K_M, formatos GGUF](/es/local-llms/llm-quantization-explained) — referencia de cuantización para el estándar Q4_K_M mencionado en este artículo.',
          '[Mejores LLMs locales en 2026](/es/local-llms/best-local-llms) — referencia más amplia de modelos que cubre todas las gamas de hardware, no solo móviles.',
          '[Directorio de software LLM local 2026](/es/directory) — directorio de todas las herramientas LLM locales relevantes en todas las plataformas.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mejores modelos LLM para teléfonos móviles en 2026: Phi-4 Mini vs Gemma 3 vs SmolLM',
      description: 'Mejor LLM para móvil en 2026: Phi-4 Mini con 8 GB+ de RAM, SmolLM 2 por velocidad, Qwen3 por idiomas. Seis modelos comparados en velocidad, tamaño y RAM.',
      url: 'https://www.promptquorum.com/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm',
      inLanguage: 'es',
      datePublished: '2026-05-24',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: 'Melhores modelos de LLM para celulares em 2026: Phi-4 Mini vs Gemma 3 vs SmolLM',
    seoTitle: 'Melhor LLM para celular em 2026: 6 modelos comparados',
    intro:
      'Seis modelos de linguagem pequenos cobrem quase todos os casos de uso em celular em 2026: Phi-4 Mini (3.8B), Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B e Llama 3.2 3B. Eles diferem em tokens por segundo, consumo de memória e qualidade em chat, resumo, tradução e redação curta. Este guia os compara com estimativas indicativas de velocidade para iPhone 17 Pro e Galaxy S25 Ultra (não são medições da PromptQuorum), oferece um veredicto por gama (premium / intermediária / econômica), mostra qual celular comprar ou manter para IA local, lista os tamanhos de download em MB, cobre modelos mais novos (SmolLM 3, Gemma 3n) e a geração de legendas de imagem no próprio dispositivo, e explica por que a quantização Q4_K_M é o padrão para celular.',
    metaDescription:
      'Melhor LLM para celular em 2026: Phi-4 Mini com 8 GB+ de RAM, SmolLM 2 pela velocidade, Qwen3 para idiomas. Seis modelos comparados em velocidade e RAM.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-pt.webp',
    twitterDescription:
      'Melhores LLMs de celular em 2026: Phi-4 Mini (o mais inteligente), SmolLM 2 (velocidade), Qwen3 (multilíngue), Gemma 3 1B (celulares antigos), Gemma 3 4B (equilibrado), Llama 3.2 3B (todo-terreno).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Usuários de celular que escolhem um modelo LLM local para iPhone ou Android — incluindo viajantes, usuários preocupados com privacidade e desenvolvedores que criam recursos de IA móvel offline.',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'melhor modelo LLM para celular',
    targetKeywords: [
      'melhor modelo LLM para celular',
      'phi-4 mini vs gemma 3',
      'smollm 2 celular',
      'qwen 3 1.7b celular',
      'llama 3.2 3b celular',
      'LLM pequeno para celular',
      'melhor LLM no dispositivo 2026',
      'modelos de LLM para celular',
      'melhor LLM para celular',
      'melhor celular para rodar LLM local',
      'smollm 3',
      'gemma 3n',
      'modelo multimodal no dispositivo',
    ],
    leadAnswerBlock:
      '**Para a maioria dos celulares premium (8 GB+ de RAM) em 2026, o Phi-4 Mini (3.8B) com quantização Q4_K_M é o modelo mais inteligente que roda a uma velocidade utilizável (~13–18 tokens/seg no iPhone 17 Pro).** Em celulares mais antigos de 6 GB, o Qwen3 1.7B ou o SmolLM 2 1.7B cabem confortavelmente e produzem respostas curtas coerentes. O SmolLM 2 1.7B é o mais rápido entre os modelos de 1,7B–4B em todos os celulares de referência; o Gemma 3 1B é ainda mais rápido. O Qwen3 1.7B é a melhor opção multilíngue (mais de 100 idiomas, incluindo chinês, japonês e árabe). O Gemma 3 4B é o padrão equilibrado quando o Phi-4 Mini não está disponível no seu app. O Gemma 3 1B é a opção leve para celulares muito antigos (4 GB de RAM). O Llama 3.2 3B é o todo-terreno 3B mais amplamente suportado com o suporte de ferramentas mais amplo. O melhor celular para LLMs locais é o que tem mais RAM e o chip premium mais recente — 8 GB de RAM é o mínimo prático para os modelos de 3B–4B e 12 GB para Q5_K_M.',
    quickAnswerTop: {
      question: 'Qual é o melhor modelo LLM local para celular em 2026?',
      answer:
        'O Phi-4 Mini (3.8B) é o modelo mais inteligente que roda a velocidade utilizável em celulares premium (8 GB+ de RAM) — ~13–18 tokens/seg no iPhone 17 Pro. O SmolLM 2 1.7B é o mais rápido em todos os celulares de referência. O Qwen3 1.7B é a melhor opção multilíngue. O Gemma 3 4B é a opção equilibrada padrão. O Gemma 3 1B funciona em celulares muito antigos (4 GB de RAM). O Llama 3.2 3B é o melhor todo-terreno 3B. Os seis devem ser baixados no formato Q4_K_M GGUF — a quantização padrão para celular que conserva ~95% da qualidade original a um quarto do tamanho.',
      bullets: [
        'Phi-4 Mini (3.8B) — o modelo pequeno mais inteligente. O melhor em celulares de 8 GB+ (iPhone 17 Pro: ~13–18 tok/seg).',
        'Gemma 3 4B — opção equilibrada padrão. Boa qualidade, mas mais lento que o Phi-4 Mini no mesmo hardware.',
        'Gemma 3 1B — para celulares antigos (4 GB de RAM). Rápido, mas com raciocínio limitado.',
        'SmolLM 2 1.7B — o mais rápido em tokens/seg entre os modelos de 1,7B–4B em todos os celulares de referência. O melhor para chat ágil em dispositivos intermediários.',
        'Qwen3 1.7B — o melhor modelo de celular multilíngue (mais de 100 idiomas). O melhor para tradução e chat em idiomas diferentes do inglês.',
        'Llama 3.2 3B — o todo-terreno 3B mais amplamente suportado. O melhor 3B para tool calling, RAG e apps com maior compatibilidade.',
        'Quantização: baixe Q4_K_M GGUF para os seis. Q5/Q6 apenas se o seu celular tiver 12 GB+ de RAM e o app suportar.',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Dados rápidos', anchor: '#quick-facts' },
      { label: 'Qual modelo de celular você deve escolher?', anchor: '#which-model' },
      { label: 'Tabela comparativa de modelos de celular', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini: o modelo pequeno mais inteligente', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B: opção equilibrada', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B: opção leve para celulares antigos', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B: o mais rápido em tokens por segundo', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B: o melhor modelo de celular multilíngue', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B: o todo-terreno 3B de confiança', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3 e Gemma 3n: novos modelos pequenos', anchor: '#newer-models' },
      { label: 'Gemma 4, Qwen3.5, Granite 4.2 e Ministral 3: os modelos pequenos mais recentes', anchor: '#latest-small-models' },
      { label: 'Quantização para celular: Q4_K_M como padrão', anchor: '#quantization' },
      { label: 'Tamanhos de download dos modelos em MB', anchor: '#download-sizes' },
      { label: 'Veredicto por gama: premium vs intermediária vs econômica', anchor: '#per-tier-verdict' },
      { label: 'Melhores celulares para rodar LLMs locais', anchor: '#best-phones' },
      { label: 'Multimodal no celular: legendas de imagem e texto alternativo', anchor: '#on-device-vision' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O Phi-4 Mini (3.8B) é o modelo pequeno mais inteligente em 2026.** O melhor para celulares premium com 8 GB+ de RAM — roda a ~13–18 tokens/seg no iPhone 17 Pro e ~10–15 no iPhone 16 Pro. O maior raciocínio por parâmetro de qualquer modelo sub-4B.',
          '**O SmolLM 2 1.7B é o mais rápido entre os modelos de 1,7B–4B em todos os celulares de referência; o Gemma 3 1B é ainda mais rápido.** ~26–32 tok/seg no iPhone 17 Pro, ~20–28 no Galaxy S25 Ultra. O melhor quando a velocidade de resposta importa mais que a profundidade (chat ágil, tarefas de autocompletar).',
          '**O Qwen3 1.7B é o melhor modelo de celular multilíngue.** Sua ficha de modelo indica suporte a mais de 100 idiomas e dialetos, incluindo chinês, japonês, árabe e alemão. A melhor opção para tradução, redação em outros idiomas e uso em viagens.',
          '**O Gemma 3 4B é a opção equilibrada padrão.** Ligeiramente mais lento que o Phi-4 Mini no mesmo hardware, mas equiparável em chat e resumo. O melhor quando o Phi-4 Mini não está disponível no seu app ou você prefere a mistura de dados de treinamento do Google.',
          '**O Gemma 3 1B é a opção leve para celulares antigos.** Cabe em 4 GB de RAM (iPhone SE 3ª geração, Android antigo). Raciocínio multietapas limitado, mas produz respostas coerentes de 1–2 parágrafos mais rápido que qualquer outro modelo em hardware fraco.',
          '**O Llama 3.2 3B é o todo-terreno 3B mais amplamente suportado.** O melhor suporte de tool calling entre os seis, a maior compatibilidade com apps e o maior ecossistema comunitário de fine-tunes. Ligeiramente atrás do Phi-4 Mini em qualidade bruta, mas mais confiável em casos limite.',
          '**Q4_K_M é a quantização padrão para celular em 2026.** Conserva ~95% da qualidade original a um quarto do tamanho do arquivo. Use Q5_K_M ou Q6_K apenas em celulares com 12 GB+ de RAM (iPhone 17 Pro / Pro Max) e apenas se o app suportar.',
          '**O melhor celular para IA local se decide primeiro pela RAM, depois pelo chip.** 8 GB de RAM é o mínimo prático para modelos de 3B–4B; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) dá folga para Q5_K_M. A geração contínua esquenta o celular, então a solução para sessões longas é um modelo menor, não um maior.',
          '**Entre os seis, só o Gemma 3 4B aceita imagens.** Os outros cinco são só de texto. O SmolLM 3 (3B) e o Gemma 3n (E2B/E4B) são modelos mais novos que vale conhecer, mas não entram na comparação de velocidade porque ainda não existem números verificados de velocidade em dispositivo para eles.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Modelos comparados:** Phi-4 Mini 3.8B, Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B (todos Q4_K_M GGUF).',
          '**Dispositivos de referência:** iPhone 17 Pro (A19 Pro), iPhone 16 Pro (A18 Pro, 8 GB), Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G4), OnePlus 13 (Snapdragon 8 Elite). Os números de velocidade desta página são estimativas indicativas, não medições feitas pela PromptQuorum; a velocidade real varia conforme o app, o runtime, a quantização, a temperatura do celular e as configurações.',
          '**Motores de inferência:** llama.cpp via PocketPal AI (padrão), MLC LLM via MLC Chat (acelerado por Metal no iPhone), Ollama via Termux (Android).',
          '**Consumo de memória (Q4_K_M):** Phi-4 Mini ~2,7 GB, Gemma 3 4B ~2,9 GB, Llama 3.2 3B ~2,2 GB, Qwen3 1.7B ~1,1 GB, SmolLM 2 1.7B ~1,1 GB, Gemma 3 1B ~720 MB.',
          '**RAM mínima (ativa):** celular de 6 GB para modelos de 1,7B; 8 GB para modelos de 3B–4B; 4 GB apenas para o Gemma 3 1B.',
          '**Tokens/seg mais rápidos no iPhone 17 Pro:** Gemma 3 1B ~35–45, SmolLM 2 ~26–32, Qwen3 1.7B ~24–32, Llama 3.2 3B ~16–22, Phi-4 Mini ~13–18, Gemma 3 4B ~10–13.',
          '**Fonte de quantização:** os seis disponíveis como Q4_K_M GGUF no Hugging Face e via PocketPal AI / MLC Chat / LM Studio.',
          '**Tamanho de download (Q4_K_M, MB):** Gemma 3 1B ~720, Qwen3 1.7B ~1.100, SmolLM 2 ~1.100, Llama 3.2 3B ~2.200, Phi-4 Mini ~2.700, Gemma 3 4B ~2.900 — veja a tabela de tamanhos abaixo.',
          '**Modelos mais novos fora da comparação de velocidade:** SmolLM 3 (3B, Hugging Face, julho de 2025) e Gemma 3n (E2B / E4B, Google). Entrada de imagem: só o Gemma 3 4B entre os seis.',
          '**Modelos pequenos mais recentes (biblioteca do Ollama, não testados pela PromptQuorum):** Gemma 4 E2B/E4B (a partir de 4.6 / 6.6 GB), Qwen3.5 0.8B/2B/4B (a partir de 1.2 / 2.7 / 3.3 GB), Granite 4.2 3B (2.2 GB), Ministral 3 3B (3.0 GB).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: 'Qual modelo de celular você deve escolher?',
        content:
          '**Para a maioria dos celulares premium (iPhone 16 Pro / 17 Pro, Galaxy S25 Ultra, OnePlus 13), escolha o Phi-4 Mini (3.8B Q4_K_M).** É o modelo sub-4B mais inteligente e roda a uma velocidade conversacional utilizável. Escolha outro modelo apenas quando você tiver uma necessidade específica que ele não atenda — velocidade (SmolLM 2), multilíngue (Qwen3) ou compatibilidade com celulares antigos (Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Escolha o Phi-4 Mini para premium com 8 GB+ (o mais inteligente), o SmolLM 2 1.7B para velocidade, o Qwen3 1.7B para multilíngue, o Gemma 3 1B para celulares de 4 GB, o Llama 3.2 3B para tool calling e o Gemma 3 4B como opção equilibrada quando o Phi-4 Mini não estiver disponível.',
          },
          {
            type: 'plain-terms',
            text: 'Não existe um único melhor modelo de celular — a escolha certa depende do seu celular e do que você faz com ele. Se o seu celular é dos últimos dois anos e tem 8 GB ou mais de RAM, instale o Phi-4 Mini. Se você conversa principalmente em um idioma diferente do inglês, instale o Qwen3. Se você quer respostas mais rápidas mesmo sacrificando um pouco de qualidade, instale o SmolLM 2. Se o seu celular é antigo ou tem apenas 4 GB de RAM, instale o Gemma 3 1B. As diferenças são reais, mas pequenas o suficiente para que qualquer um desses modelos produza respostas coerentes — nenhum tem qualidade de nuvem.',
          },
        ],
        decisionBlock: {
          title: 'Decisão: qual modelo de celular?',
          localIf: [
            'Celular premium com 8 GB+ de RAM (iPhone 16 Pro/17 Pro, Galaxy S25 Ultra, OnePlus 13) → Phi-4 Mini 3.8B',
            'Você precisa dos tokens/seg mais rápidos em qualquer celular → SmolLM 2 1.7B',
            'Uso em idiomas diferentes do inglês (tradução, chat multilíngue) → Qwen3 1.7B',
            'Você precisa de ampla compatibilidade com apps, tool calling ou RAG → Llama 3.2 3B',
            'Celular antigo com 4 GB de RAM → Gemma 3 1B',
            'Phi-4 Mini indisponível no seu app, você precisa de qualidade de classe 4B → Gemma 3 4B',
          ],
          cloudIf: [
            'Raciocínio multietapas, geração de código complexa ou análise de documentos longos → use a nuvem ou conecte-se remotamente a uma máquina doméstica com 70B+',
            'OCR denso ou análise de imagens em que a precisão é crítica → apps na nuvem; legendas simples de imagem podem rodar no dispositivo com o Gemma 3 4B (veja Multimodal no celular abaixo)',
            'Escrita criativa longa onde a coerência em mais de 3.000+ tokens importa → nuvem ou 8B+ no desktop',
          ],
          quick: [
            'Opção padrão para a maioria: Phi-4 Mini 3.8B',
            'O mais rápido entre os modelos de 1,7B–4B: SmolLM 2 1.7B',
            'O melhor multilíngue: Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Se não tiver certeza, comece com o Phi-4 Mini em um celular premium ou o SmolLM 2 1.7B em um intermediário — ambos baixam em menos de 5 minutos com uma conexão rápida e são reversíveis. Teste com uma tarefa que realmente importa para você (um e-mail real para resumir, uma pergunta real a responder). Se a qualidade for aceitável, você tem o seu modelo padrão. Se não, troque-o em 30 segundos via PocketPal AI ou LM Studio.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-en.svg',
        imageCaption: 'Guia de seleção de LLMs de celular em 4 passos: verificar a RAM do celular, escolher a gama (4 GB a 8 GB+), selecionar o caso de uso (velocidade, multilíngue ou qualidade) e então instalar o GGUF Q4_K_M via PocketPal AI ou LM Studio.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa de modelos de celular',
        content:
          '**A tabela de quatro colunas abaixo é a camada de extração rápida — escolha uma linha por gama de dispositivo ou caso de uso.** Os números de tokens/seg são estimativas indicativas (não medições da PromptQuorum) e assumem quantização Q4_K_M no iPhone 17 Pro com PocketPal AI (llama.cpp). Os números são 15–25% menores no iPhone 16 Pro e aproximadamente 10–20% menores no Galaxy S25 Ultra rodando o mesmo Q4_K_M GGUF via MLC Chat ou Termux+Ollama.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Phi-4 Mini é o mais inteligente, o SmolLM 2 1.7B o mais rápido entre os de 1,7B–4B, o Qwen3 1.7B o melhor multilíngue, o Gemma 3 1B o menor viável, o Llama 3.2 3B o melhor todo-terreno 3B e o Gemma 3 4B a opção equilibrada padrão.',
          },
          {
            type: 'plain-terms',
            text: 'Leia esta tabela de cima para baixo em ordem de tamanho, ou vá direto para a linha que corresponde à sua gama de dispositivo. A coluna "Melhor para" indica o que o modelo otimiza — escolha a linha cuja força mais importa para você e ignore as demais.',
          },
        ],
        columns: ['Modelo', 'Tamanho', 'Tokens/seg (17 Pro)', 'Melhor para'],
        rows: [
          { 'Modelo': 'Phi-4 Mini', 'Tamanho': '3.8B', 'Tokens/seg (17 Pro)': '~13–18', 'Melhor para': 'Modelo pequeno mais inteligente — padrão para premium' },
          { 'Modelo': 'Gemma 3 4B', 'Tamanho': '4B', 'Tokens/seg (17 Pro)': '~10–13', 'Melhor para': 'Opção equilibrada quando o Phi-4 Mini não está disponível' },
          { 'Modelo': 'Gemma 3 1B', 'Tamanho': '1B', 'Tokens/seg (17 Pro)': '~35–45', 'Melhor para': 'Celulares antigos (4 GB de RAM)' },
          { 'Modelo': 'SmolLM 2', 'Tamanho': '1.7B', 'Tokens/seg (17 Pro)': '~26–32', 'Melhor para': 'O mais rápido de 1,7B–4B, chat ágil' },
          { 'Modelo': 'Qwen3', 'Tamanho': '1.7B', 'Tokens/seg (17 Pro)': '~24–32', 'Melhor para': 'O melhor multilíngue (mais de 100 idiomas)' },
          { 'Modelo': 'Llama 3.2', 'Tamanho': '3B', 'Tokens/seg (17 Pro)': '~16–22', 'Melhor para': 'A melhor opção 3B, tool calling, RAG' },
        ],
        note:
          '**Nota sobre a compensação velocidade-qualidade:** os tokens/seg escalam inversamente ao número de parâmetros no mesmo chip — um modelo de 1B é aproximadamente 2,5–3× mais rápido que um de 3,8B em hardware idêntico. A qualidade escala com os parâmetros, mas não linearmente: a qualidade de raciocínio do Phi-4 Mini (3,8B) está mais próxima de um modelo de 7B do que de um de 1,7B graças à mistura de dados de treinamento da Microsoft. Use a tabela para equilibrar: modelo mais rápido = resposta mais rápida, modelo mais inteligente = melhor resposta para perguntas difíceis.',
        callouts: [
          {
            type: 'tip',
            text: 'Os tokens/seg do iPhone 16 Pro são aproximadamente 15–25% menores que os do iPhone 17 Pro para todos os modelos desta tabela — diferença entre os chips A18 Pro e A19 Pro. O Galaxy S25 Ultra (Snapdragon 8 Elite) é aproximadamente 10–20% menor que o iPhone 17 Pro com o mesmo GGUF Q4_K_M, principalmente porque o Termux+Ollama no Android ainda não aproveita o NPU Hexagon do Snapdragon do mesmo modo que o MLC Chat aproveita o Apple Metal.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-pt.webp',
        imageCaption: 'Seis modelos LLM de celular comparados com Q4_K_M, com velocidades indicativas para o iPhone 17 Pro: Phi-4 Mini (3,8B, ~13–18 tok/seg) é o mais inteligente; SmolLM 2 (1,7B, ~26–32 tok/seg) é o mais rápido entre os de 1,7B–4B; Qwen3 (1,7B) é o melhor multilíngue; Gemma 3 1B (~35–45 tok/seg) funciona em celulares de 4 GB.',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini: o modelo pequeno mais inteligente',
        content:
          '**O Phi-4 Mini (3,8B parâmetros, Microsoft, fevereiro de 2025) é o modelo sub-4B mais inteligente em 2026 graças a uma mistura de dados de treinamento otimizada para o raciocínio em vez da amplitude.** Ele supera o Gemma 3 4B e o Llama 3.2 3B em tarefas chain-of-thought apesar de um tamanho similar. Use-o como padrão em qualquer celular com 8 GB+ de RAM.',
        items: [
          '**Parâmetros e treinamento:** 3,8B parâmetros; treinado com uma mistura curada pela Microsoft de texto web de alta qualidade, cadeias de raciocínio sintéticas e conteúdo acadêmico. A arquitetura é um Transformer com grouped-query attention.',
          '**Consumo de memória:** ~2,7 GB em Q4_K_M, ~3,5 GB em Q5_K_M. Cabe confortavelmente em iPhone 16 Pro / 17 Pro (8 GB) e Galaxy S25 Ultra (12 GB) com margem para o sistema operacional.',
          '**Velocidade (tokens/seg):** iPhone 17 Pro ~13–18, iPhone 16 Pro ~10–15, Galaxy S25 Ultra ~10–15 (Termux+Ollama), iPhone 14 Pro ~6–10 (lento, mas funcional).',
          '**Pontos fortes de qualidade:** raciocínio chain-of-thought, resumo, perguntas e respostas factuais, geração básica de código. Supera modelos de código aberto de tamanho similar em benchmarks padrão (MMLU, GSM8K).',
          '**Pontos fracos de qualidade:** conhecimento do mundo mais limitado que o Llama 3.2 3B (menor exposição ao Common Crawl); escrita criativa natural mais curta que o Gemma 3 4B; multilíngue mais fraco que o Qwen3 1.7B fora do inglês.',
          '**O melhor para:** usuários com um celular premium que querem o melhor modelo padrão único para chat em inglês, resumo e raciocínio.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O Phi-4 Mini se beneficia de um system prompt que invoca explicitamente o raciocínio passo a passo ("Pense nisto com cuidado antes de responder"). Os dados de treinamento eram carregados de cadeias de raciocínio, então usar esse estilo de instrução produz sistematicamente melhores respostas que instruções curtas. Para chat rápido não é necessário system prompt; o comportamento padrão já é conversacional.',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B: opção equilibrada',
        content:
          '**O Gemma 3 4B (Google DeepMind, 2025) é a opção equilibrada padrão quando o Phi-4 Mini não está disponível no seu app ou você prefere a mistura de dados de treinamento do Google.** Ligeiramente mais lento que o Phi-4 Mini em hardware idêntico, mas equiparável em chat e resumo, com maior cobertura de linguagem natural.',
        items: [
          '**Parâmetros e treinamento:** 4B parâmetros; treinado com a mistura curada pelo Google de texto web, código e dados multilíngues. A mesma família de arquitetura que o Gemma 2 com contexto estendido.',
          '**Consumo de memória:** ~2,9 GB em Q4_K_M, ~3,7 GB em Q5_K_M. Cabe em celulares de 8 GB+; apertado em celulares de 6 GB (use o Phi-4 Mini ou um modelo menor no lugar).',
          '**Velocidade (tokens/seg):** iPhone 17 Pro ~10–13, iPhone 16 Pro ~7–10, Galaxy S25 Ultra ~7–10 (ligeiramente mais lento que o Phi-4 Mini apesar de um tamanho similar por diferenças de arquitetura).',
          '**Pontos fortes de qualidade:** tom conversacional natural, resumo sólido, conhecimento do mundo mais amplo que o Phi-4 Mini (exposição ao Common Crawl), multilíngue decente.',
          '**Pontos fracos de qualidade:** raciocínio chain-of-thought mais fraco que o Phi-4 Mini; tokens/seg mais lentos no mesmo hardware; nem sempre o primeiro a ser adicionado a apps de celular (fica atrás do Phi-4 Mini no timing de lançamento no PocketPal AI).',
          '**O melhor para:** usuários de premium que querem um modelo treinado pelo Google como alternativa ao Phi-4 Mini, especialmente para chat diário, resumo e redação curta.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O Gemma 3 4B usa um modelo de chat diferente do Phi-4 Mini — verifique se o seu app usa o template Gemma correto (com marcadores `<start_of_turn>`). Um template incorreto produz saída quebrada ou repetitiva. PocketPal AI, MLC Chat e LM Studio detectam isso automaticamente; o LLM Farm requer seleção manual do template Gemma nas Configurações do modelo.',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B: opção leve para celulares antigos',
        content:
          '**O Gemma 3 1B (Google DeepMind, 2025) é o modelo de celular viável mais pequeno em 2026 — ~720 MB em Q4_K_M e roda em celulares de 4 GB.** A qualidade limita-se a respostas curtas coerentes (1–2 parágrafos), mas, com ~720 MB, é o único dos seis modelos deste guia abaixo de 1 GB em Q4_K_M, por isso é a escolha do guia para hardware fraco.',
        items: [
          '**Parâmetros e treinamento:** 1B parâmetros; a mesma arquitetura da família Gemma 3 que o modelo de 4B, mas com menor computação de treinamento. Treinado para inferência eficiente em dispositivos edge.',
          '**Consumo de memória:** ~720 MB em Q4_K_M, ~900 MB em Q5_K_M. Funciona em iPhone SE 3ª geração, iPhone 12/13, Android antigo (mínimo 4 GB de RAM).',
          '**Velocidade (tokens/seg):** iPhone 17 Pro ~35–45, iPhone 16 Pro ~28–38, iPhone 14 ~20–28, Android antigo (4 GB) ~10–15. O modelo mais rápido deste grupo em todos os dispositivos.',
          '**Pontos fortes de qualidade:** velocidade, baixo consumo de memória, respostas curtas coerentes, baixo consumo de bateria.',
          '**Pontos fracos de qualidade:** raciocínio multietapas fraco, erros factuais frequentes em temas específicos, repetição em gerações longas (>500 tokens), pouca profundidade conversacional.',
          '**O melhor para:** usuários com celulares abaixo do limite de 6 GB de RAM que ainda querem IA no dispositivo, ou qualquer um que otimize a duração da bateria em voos longos ou cenários de baixo consumo.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Use o Gemma 3 1B para tarefas curtas e focadas — resumos de uma frase, rascunhos de um parágrafo, definições rápidas, tradução simples entre pares de idiomas principais. Evite pedir explicações de vários parágrafos, raciocínio multietapas ou qualquer coisa onde a precisão em fatos específicos importe. O modelo conhece seus limites; pedir que "seja conciso" joga a favor de suas forças.',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B: o mais rápido em tokens por segundo',
        content:
          '**O SmolLM 2 1.7B (Hugging Face, 2024) é o mais rápido entre os modelos de 1,7B–4B deste grupo em todos os celulares de referência (o Gemma 3 1B é mais rápido).** ~26–32 tok/seg no iPhone 17 Pro e ~20–28 no Galaxy S25 Ultra. O melhor quando a velocidade de resposta importa mais que a profundidade.',
        items: [
          '**Parâmetros e treinamento:** 1,7B parâmetros; treinado com uma mistura curada pelo Hugging Face otimizada para a eficiência de modelos pequenos. Arquitetura ajustada para inferência de baixa latência em hardware de consumo.',
          '**Consumo de memória:** ~1,1 GB em Q4_K_M. Cabe em qualquer celular com 6 GB+ de RAM com ampla margem para o SO.',
          '**Velocidade (tokens/seg):** iPhone 17 Pro ~26–32, iPhone 16 Pro ~22–28, Galaxy S25 Ultra ~20–28, iPhone 14 Pro ~15–22. Aproximadamente 2× mais rápido que o Phi-4 Mini no mesmo chip.',
          '**Pontos fortes de qualidade:** respostas conversacionais ágeis, perguntas e respostas simples, continuação do tipo autocompletar, redação em inglês.',
          '**Pontos fracos de qualidade:** raciocínio mais fraco que o Phi-4 Mini, conhecimento do mundo mais limitado que o Llama 3.2 3B, multilíngue mais fraco que o Qwen3 1.7B, alucinações ocasionais em consultas factuais.',
          '**O melhor para:** celulares intermediários onde a latência importa (autocompletar de texto, turnos de assistente de voz, chat em tempo real), ou premium antigo onde os modelos grandes ficam lentos.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O SmolLM 2 1.7B é a melhor combinação para um assistente de voz offline no celular — veja [Crie um assistente de voz local no seu celular](/pt/power-local-llm/voice-assistant-local-mobile-offline) para o pipeline Whisper + LLM + TTS. Os altos tokens/seg mantêm o tempo de resposta de voz abaixo do limiar de percepção de ~1,5 segundo mesmo em hardware intermediário.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-pt.webp',
        imageCaption: 'Comparação indicativa de tokens por segundo para 6 modelos LLM de celular com Q4_K_M (dispositivos de referência, não medidos pela PromptQuorum): Gemma 3 1B (~35–45 no iPhone 17 Pro) e SmolLM 2 1.7B (~26–32) lideram em velocidade; Phi-4 Mini (~13–18) e Gemma 3 4B (~10–13) são mais lentos, mas mais inteligentes.',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B: o melhor modelo de celular multilíngue',
        content:
          '**O Qwen3 1.7B (Alibaba, 2025) é o melhor modelo de celular multilíngue em 2026 — sua ficha de modelo indica suporte a mais de 100 idiomas e dialetos, incluindo chinês, japonês, coreano, árabe, alemão, francês, espanhol e russo.** A melhor opção para tradução, chat em idiomas diferentes do inglês e uso em viagens onde o usuário troca de idioma no meio da conversa.',
        items: [
          '**Parâmetros e treinamento:** 1,7B parâmetros; treinado no corpus multilíngue da Alibaba com forte representação de idiomas CJK, árabe e as principais línguas europeias. Arquitetura otimizada para raciocínio multilíngue.',
          '**Consumo de memória:** ~1,1 GB em Q4_K_M. Cabe em qualquer celular com 6 GB+ de RAM.',
          '**Velocidade (tokens/seg):** iPhone 17 Pro ~24–32, iPhone 16 Pro ~20–28, Galaxy S25 Ultra ~18–26, iPhone 14 Pro ~14–20. Velocidade comparável ao SmolLM 2.',
          '**Pontos fortes de qualidade:** a ficha do modelo lista mais de 100 idiomas e dialetos e declara bom seguimento de instruções multilíngues e tradução. Este guia não traz uma comparação medida de qualidade com o Phi-4 Mini ou o Llama 3.2.',
          '**Pontos fracos de qualidade:** raciocínio só em inglês ligeiramente mais fraco que o Phi-4 Mini, escrita criativa natural mais curta que o Gemma 3 4B, tool calling mais fraco que o Llama 3.2 3B.',
          '**O melhor para:** usuários não anglófonos (especialmente falantes de chinês, japonês, alemão, espanhol e francês), viajantes que precisam de tradução offline, ou desenvolvedores que criam recursos de celular multilíngues.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para uma tradução de um único passo entre dois idiomas específicos, a escolha deste guia é o Qwen3 1.7B, porque a ficha do modelo aponta a tradução como ponto forte. Este guia não o mediu contra o Phi-4 Mini ou modelos maiores, então teste ambos com o seu próprio texto. A regra básica: confira se o seu idioma principal é suportado em vez de escolher o modelo com mais parâmetros.',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B: o todo-terreno 3B de confiança',
        content:
          '**O Llama 3.2 3B (Meta, 2024) é o modelo 3B mais amplamente suportado em 2026 — maior compatibilidade com apps, melhor suporte de tool calling entre os seis e o maior ecossistema comunitário de fine-tunes.** Ligeiramente atrás do Phi-4 Mini em qualidade bruta, mas mais confiável em casos limite e com melhor suporte em apps de celular.',
        items: [
          '**Parâmetros e treinamento:** 3B parâmetros; treinado no grande corpus de pré-treinamento da Meta com instruction-tuning para chat e uso de ferramentas. A mesma arquitetura Llama 3 que os modelos de 8B e 70B.',
          '**Consumo de memória:** ~2,2 GB em Q4_K_M, ~2,8 GB em Q5_K_M. Cabe em celulares de 8 GB+ com margem confortável para o SO; funciona em celulares apertados de 6 GB se outros apps forem fechados.',
          '**Velocidade (tokens/seg):** iPhone 17 Pro ~16–22, iPhone 16 Pro ~12–18, Galaxy S25 Ultra ~12–18, iPhone 14 Pro ~7–11.',
          '**Pontos fortes de qualidade:** amplo conhecimento do mundo, suporte robusto de tool calling e function calling (o melhor entre os modelos sub-4B), comportamento de chat confiável, ecossistema maduro de fine-tunes para tarefas específicas (medicina, direito, programação).',
          '**Pontos fracos de qualidade:** raciocínio chain-of-thought mais fraco que o Phi-4 Mini, pontuações MMLU ligeiramente menores a tamanho similar, tom conversacional menos natural que o Gemma 3 4B.',
          '**O melhor para:** apps de celular que precisam de tool calling ou function calling (RAG sobre documentos locais, fluxos de trabalho de agentes no dispositivo), ou usuários que querem o modelo com a maior biblioteca de fine-tunes comunitários.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para fluxos de agentes no dispositivo, a escolha deste guia é o Llama 3.2 3B: a [biblioteca do Ollama](https://ollama.com/library/llama3.2) o marca para ferramentas e cita o uso de ferramentas entre suas tarefas — veja [Agentes de IA locais com MCP 2026](/pt/power-local-llm/local-ai-agents-with-mcp). O Phi-4 Mini e o SmolLM 2 também fazem tool calling; este guia não traz uma comparação medida de confiabilidade.',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3 e Gemma 3n: novos modelos pequenos',
        content:
          '**O SmolLM 3 (Hugging Face, julho de 2025) e o Gemma 3n (Google) são os dois modelos pequenos mais novos sobre os quais os leitores mais perguntam. Nenhum dos dois está na comparação de velocidade dos seis modelos acima, porque não existem números verificados de tokens/seg em dispositivo para eles no momento da publicação.** Não existe SmolLM 4 até a última atualização desta página: o Hugging Face não havia publicado nenhum, e o SmolLM 3 era a geração mais recente da família SmolLM.',
        items: [
          '**SmolLM 3 (3B):** modelo de 3B parâmetros treinado com cerca de 11 trilhões de tokens, com modo de raciocínio (thinking) e modo sem raciocínio. Foi treinado com contexto de 64k e consegue chegar a 128k na inferência com extrapolação YaRN. Idiomas oficiais: inglês, francês, espanhol, alemão, italiano e português. O Hugging Face o apresenta como competitivo com o Qwen3 4B e o Gemma 3 4B, maiores, nos benchmarks de modelo base, ressalvando que o Qwen3 4B costuma ter a pontuação mais alta.',
          '**SmolLM 3 no celular:** com 3B parâmetros, ele fica na mesma classe de tamanho do Llama 3.2 3B, então espere um arquivo Q4_K_M de cerca de 2 GB e a faixa de 8 GB de RAM da tabela por gama. É uma estimativa a partir da contagem de parâmetros, não uma medição.',
          '**Gemma 3n (E2B e E4B):** o "E" significa parâmetros efetivos. O E2B carrega mais de 5 bilhões de parâmetros brutos, mas, com parameter skipping e cache de per-layer embeddings, pode rodar com uma carga de memória de pouco menos de 2 bilhões (1,91B). O Gemma 3n aceita entrada de texto, imagem e áudio, foi treinado em mais de 140 idiomas e tem janela de contexto de 32K tokens.',
          '**Qual escolher:** SmolLM 3 se você quer um modelo 3B com modo de raciocínio para inglês ou um grande idioma europeu. Gemma 3n se o seu app aceita entrada de imagem ou áudio. Fora isso, os seis modelos acima continuam sendo o padrão recomendado. Depois disso, o Google lançou o Gemma 4 E2B/E4B para o mesmo uso; veja a próxima seção.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Avalie qualquer modelo pequeno novo primeiro pela RAM e depois pela velocidade. Encontre o tamanho do arquivo Q4_K_M, compare com a tabela por gama e só então leia as alegações de benchmark. O suporte nos apps também demora a acompanhar os lançamentos — se um modelo não estiver na lista curada do seu app, carregue o GGUF do Hugging Face manualmente.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4, Qwen3.5, Granite 4.2 e Ministral 3: os modelos pequenos mais recentes',
        content:
          '**Quatro famílias recentes de modelos pequenos podem rodar em celulares e notebooks: Gemma 4 (E2B, E4B), Qwen3.5 (0.8B, 2B, 4B), Granite 4.2 (3B) e Ministral 3 (3B). A PromptQuorum não testou nenhuma delas e nenhuma está na comparação de velocidade dos seis modelos, porque não existem números verificados de tokens/s no aparelho.** A tabela mostra o que os fabricantes e a biblioteca do Ollama publicam, para que você compare o tamanho do download com a RAM do seu celular.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B, Qwen3.5 0.8B/2B/4B, Granite 4.2 3B e Ministral 3 3B são os modelos pequenos mais recentes que podem chegar ao celular; as quatro famílias indicam licença Apache 2.0 e a PromptQuorum não testou nenhuma.',
          },
          {
            type: 'plain-terms',
            text: 'Esses modelos são mais novos que os seis da comparação, então não há números de velocidade verificados em celular. O que você pode conferir hoje é o tamanho do download, que equivale aproximadamente à RAM de que o modelo precisa. Compare primeiro o tamanho do arquivo com a RAM do seu celular e depois teste um modelo de cada vez no seu próprio app.',
          },
        ],
        items: [
          '**Gemma 4 (Google):** o post de lançamento apresenta os modelos Effective 2B (E2B) e Effective 4B (E4B), feitos para celulares e outros dispositivos de borda, com entrada de imagem e áudio, janela de contexto de 128K e licença Apache 2.0. O Google os descreve pelos parâmetros efetivos ativos durante a inferência; os downloads do Ollama são maiores do que esse número sugere, então compare com a sua RAM o tamanho do arquivo, não o nome.',
          '**Qwen3.5 (Alibaba Qwen):** multimodal de forma nativa (texto e imagem), com 201 idiomas e dialetos segundo a ficha do modelo e janela de contexto de 256K segundo o Ollama. A ficha informa que, dada a escala de parâmetros, os modelos pequenos se destinam a prototipagem, ajuste fino para tarefas específicas e outros fins de pesquisa ou desenvolvimento.',
          '**Granite 4.2 3B (IBM):** um modelo de 3B somente de texto, com modo de raciocínio integrado, 128K de contexto nativo e licença Apache 2.0. A ficha lista 12 idiomas testados, entre eles inglês, alemão, espanhol, francês, japonês, português, árabe, coreano e chinês. No Ollama use `granite4.2:3b`; a tag simples `granite4` é a família anterior, Granite 4.0.',
          '**Ministral 3 3B (Mistral AI):** um modelo de linguagem de 3.4B mais um codificador de visão de 0.4B, com entrada de imagem, janela de contexto de 256K e licença Apache 2.0. A ficha lista inglês, francês, espanhol, alemão, italiano, português, holandês, chinês, japonês, coreano e árabe.',
          '**Cabe no seu celular?** Nenhum deles está na tabela por faixa acima. Só pelo tamanho do arquivo, o Qwen3.5 0.8B (cerca de 1.2 GB) pertence à faixa de 6 GB de RAM, e os downloads de 2.2 GB a 3.3 GB (Granite 4.2 3B, Qwen3.5 2B e 4B, Ministral 3 3B) à faixa de 8 GB de RAM. O Gemma 4 E2B (a partir de 4.6 GB) e o E4B (a partir de 6.6 GB) deixam pouca folga num celular de 8 GB, então celulares com 12 GB de RAM são a escolha mais segura. São estimativas a partir do tamanho do arquivo, não medições.',
        ],
        columns: ['Modelo', 'Tamanhos', 'Contexto', 'Entrada', 'Licença', 'Download no Ollama'],
        rows: [
          { 'Modelo': 'Gemma 4', 'Tamanhos': 'E2B, E4B (também 12B, 26B, 31B)', 'Contexto': '128K (E2B, E4B)', 'Entrada': 'Texto, imagem, áudio (E2B, E4B)', 'Licença': 'Apache 2.0', 'Download no Ollama': 'e2b a partir de 4.6 GB, e4b a partir de 6.6 GB' },
          { 'Modelo': 'Qwen3.5', 'Tamanhos': '0.8B, 2B, 4B (também de 9B a 122B)', 'Contexto': '256K', 'Entrada': 'Texto, imagem', 'Licença': 'Apache 2.0', 'Download no Ollama': '0.8b a partir de 1.2 GB, 2b de 2.7 GB, 4b de 3.3 GB' },
          { 'Modelo': 'Granite 4.2', 'Tamanhos': '3B (também 8B, 30B)', 'Contexto': '128K', 'Entrada': 'Texto', 'Licença': 'Apache 2.0', 'Download no Ollama': '3b: 2.2 GB' },
          { 'Modelo': 'Ministral 3', 'Tamanhos': '3B (também 8B, 14B)', 'Contexto': '256K', 'Entrada': 'Texto, imagem', 'Licença': 'Apache 2.0', 'Download no Ollama': '3b: 3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Os tamanhos da tabela são o menor tamanho que o Ollama lista para cada tag curta, como e2b ou 2b; tags quantizadas com nome próprio podem ser menores. Modelos com entrada de imagem ou áudio podem ser maiores que um modelo somente de texto com o mesmo número de parâmetros, então confira sempre o tamanho do arquivo antes de baixar.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'Quantização para celular: Q4_K_M como padrão',
        content:
          '**Q4_K_M é a quantização padrão para inferência de LLM em celular em 2026 — conserva ~95% da qualidade original do modelo a um quarto do tamanho do arquivo.** Use Q5_K_M ou Q6_K apenas em celulares com 12 GB+ de RAM (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) onde a margem de memória adicional está genuinamente disponível.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M é o padrão de celular — ~95% de qualidade a um quarto do tamanho. Q5_K_M / Q6_K só valem em celulares com 12 GB+ de RAM.',
          },
          {
            type: 'plain-terms',
            text: 'Os modelos no Hugging Face são publicados em precisão completa (cada parâmetro armazenado como um número de 16 bits). Em celulares, você baixa uma versão quantizada onde cada parâmetro é comprimido para 4 bits — tornando o arquivo quatro vezes menor e a inferência aproximadamente quatro vezes mais rápida, com um pequeno custo de qualidade. Q4_K_M é a variante na qual todos em 2026 concordaram como o equilíbrio certo para celulares. Os números Q mais altos (Q5, Q6, Q8) significam menos compressão e melhor qualidade, mas arquivos maiores; Q4 é o ponto ideal para as restrições do celular.',
          },
        ],
        items: [
          '**Q4_K_M (padrão recomendado):** quantização de 4 bits com K-quants e precisão mista "M". ~95% da qualidade original. Padrão para celular em 2026. Os seis modelos disponíveis neste formato no Hugging Face.',
          '**Q5_K_M (para celulares com 12 GB+ de RAM):** quantização de 5 bits. ~98% da qualidade original. Arquivos ~25% maiores. Vale a pena no iPhone 17 Pro / Pro Max (12 GB) ou Galaxy S25 Ultra (12 GB) para o Phi-4 Mini e o Llama 3.2 3B; o custo de RAM não se justifica em celulares de 8 GB.',
          '**Q6_K (raramente necessária):** quantização de 6 bits. ~99% da qualidade original. Arquivos ~50% maiores. Só vale para celulares com muita memória rodando modelos onde cada ponto percentual de qualidade importa (p. ex., redação longa onde cada porcentagem de qualidade conta).',
          '**Q8_0 (evitar em celular):** quantização de 8 bits. ~99,5% da qualidade original. Aproximadamente 2× o tamanho do Q4_K_M. O custo de RAM em celulares não se justifica; reserve para desktop/notebook.',
          '**Q3_K_M / Q2_K (só para celulares muito limitados):** quantização de 3 bits e 2 bits. A qualidade cai para ~85–90%. Use apenas se o Gemma 3 1B em Q4_K_M ainda não couber (raro em 2026).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não baixe o mesmo modelo em múltiplas quantizações esperando "testar qual é melhor" no celular. As diferenças de qualidade entre Q4_K_M e Q5_K_M são reais, mas pequenas, e você desperdiçará 5+ GB de armazenamento do celular com variantes redundantes. Escolha Q4_K_M, use-o durante uma semana de uso real, e só atualize para Q5_K_M se você tiver evidência específica de que a qualidade é insuficiente.',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-en.svg',
        imageCaption: 'Níveis de quantização GGUF para celular: Q4_K_M é o padrão para celulares com 6 GB+ (~95% de qualidade, cerca de 0,3× o tamanho do arquivo FP16); Q5_K_M e Q6_K só para 12 GB+; Q8_0 é só para desktop; Q3_K_M é o último recurso para celulares de 4 GB.',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'Tamanhos de download dos modelos em MB',
        content:
          '**Em Q4_K_M, os seis modelos vão de ~720 MB (Gemma 3 1B) a ~2.900 MB (Gemma 3 4B).** Conte com cerca de 500 MB extras de RAM de sobrecarga de inferência além do tamanho do arquivo e mantenha pelo menos 3 GB de armazenamento livre para cada modelo de 3B–4B que pretende guardar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tamanhos dos arquivos Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B e SmolLM 2 ~1.100 MB, Llama 3.2 3B ~2.200 MB, Phi-4 Mini ~2.700 MB, Gemma 3 4B ~2.900 MB.',
          },
          {
            type: 'plain-terms',
            text: 'O arquivo que você baixa é também, aproximadamente, a quantidade de RAM que o modelo ocupa enquanto roda, mais uma pequena sobrecarga. Por isso o tamanho do arquivo, e não a contagem de parâmetros, é o número a conferir no seu celular. Se o modelo somado ao sistema operacional não couber na sua RAM, o celular o fecha no meio da resposta.',
          },
        ],
        columns: ['Modelo', 'Tamanho Q4_K_M (MB)', 'RAM mínima do celular', 'Nota de tamanho vs. qualidade'],
        rows: [
          { 'Modelo': 'Gemma 3 1B', 'Tamanho Q4_K_M (MB)': '~720', 'RAM mínima do celular': '4 GB', 'Nota de tamanho vs. qualidade': 'O menor modelo viável; só respostas curtas' },
          { 'Modelo': 'Qwen3 1.7B', 'Tamanho Q4_K_M (MB)': '~1.100', 'RAM mínima do celular': '6 GB', 'Nota de tamanho vs. qualidade': 'Melhor saída multilíngue por MB' },
          { 'Modelo': 'SmolLM 2 1.7B', 'Tamanho Q4_K_M (MB)': '~1.100', 'RAM mínima do celular': '6 GB', 'Nota de tamanho vs. qualidade': 'Respostas rápidas; raciocínio leve' },
          { 'Modelo': 'Llama 3.2 3B', 'Tamanho Q4_K_M (MB)': '~2.200', 'RAM mínima do celular': '8 GB (6 GB fica apertado)', 'Nota de tamanho vs. qualidade': 'Menor que os modelos de 4B; melhor tool calling' },
          { 'Modelo': 'Phi-4 Mini', 'Tamanho Q4_K_M (MB)': '~2.700', 'RAM mínima do celular': '8 GB', 'Nota de tamanho vs. qualidade': 'O raciocínio mais forte por parâmetro' },
          { 'Modelo': 'Gemma 3 4B', 'Tamanho Q4_K_M (MB)': '~2.900', 'RAM mínima do celular': '8 GB', 'Nota de tamanho vs. qualidade': 'O maior arquivo; resumos naturais; aceita imagens' },
        ],
        note:
          '**Sobre precisão por byte:** este artigo não apresenta nenhum benchmark de precisão próprio, então trate a última coluna como um guia qualitativo. Para resumos offline, os modelos de 1,1 GB (Qwen3 1.7B, SmolLM 2) são o meio-termo eficiente; o Phi-4 Mini é o teto de qualidade se você puder dispensar 2,7 GB.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'Veredicto por gama: premium vs intermediária vs econômica',
        content:
          '**A gama do celular determina o limite do modelo — a geração do chip e a RAM importam mais que a marca.** Um celular premium (8 GB+ de RAM, A18 Pro / A19 Pro / Snapdragon 8 Elite) roda modelos de 3,8B–4B confortavelmente; um intermediário (6–8 GB de RAM, chip premium antigo) roda 1,7B–3B; um econômico ou antigo (4–6 GB de RAM) roda 1B–1,7B.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Premium (8 GB+) → Phi-4 Mini 3.8B; intermediária (6–8 GB) → SmolLM 2 1.7B ou Llama 3.2 3B; econômica ou antiga (4–6 GB) → Gemma 3 1B (4 GB) ou Qwen3 1.7B (6 GB).',
          },
          {
            type: 'plain-terms',
            text: 'Adapte o modelo ao seu celular, não às suas aspirações. Um modelo de 3,8B em um celular de 6 GB produz pausas frustrantes de 3 segundos e fechamentos quando outros apps precisam de memória. Um modelo de 1B em um premium desperdiça a capacidade disponível. Escolha o maior modelo que o seu celular consiga rodar confortavelmente com o SO e pelo menos outro app aberto.',
          },
        ],
        columns: ['Gama do celular', 'Exemplos', 'Modelo recomendado', 'Por quê'],
        rows: [
          { 'Gama do celular': 'Premium (8–16 GB RAM)', 'Exemplos': 'iPhone 17 Pro / Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13, Galaxy S24 Ultra, Pixel 9 Pro, Pixel 9', 'Modelo recomendado': 'Phi-4 Mini (3.8B Q4_K_M)', 'Por quê': 'O modelo mais inteligente que o chip sustenta a velocidade utilizável' },
          { 'Gama do celular': 'Premium antigo (8 GB RAM)', 'Exemplos': 'iPhone 15 Pro, iPhone 16', 'Modelo recomendado': 'Llama 3.2 3B ou Phi-4 Mini', 'Por quê': 'Llama 3.2 3B para tool calling; Phi-4 Mini para qualidade bruta' },
          { 'Gama do celular': 'Intermediária (6–8 GB RAM)', 'Exemplos': 'iPhone 14 Pro, celulares Snapdragon 8 Gen 2', 'Modelo recomendado': 'SmolLM 2 1.7B ou Qwen3 1.7B', 'Por quê': 'Velocidade ágil; cabe com margem para o SO' },
          { 'Gama do celular': 'Econômico / antigo (4–6 GB RAM)', 'Exemplos': 'iPhone 14, Snapdragon série 7 intermediário, Android antigo', 'Modelo recomendado': 'Gemma 3 1B (4 GB) ou Qwen3 1.7B (6 GB)', 'Por quê': 'Os modelos viáveis mais pequenos que ainda produzem saída coerente' },
          { 'Gama do celular': 'Muito antigo (4 GB RAM)', 'Exemplos': 'iPhone SE 3ª geração, Android antigo de 4 GB', 'Modelo recomendado': 'Gemma 3 1B', 'Por quê': 'O único modelo que cabe; raciocínio limitado, tokens/seg rápidos' },
          { 'Gama do celular': 'Não suportado (<4 GB)', 'Exemplos': 'iPhone SE 2ª geração, Android antigo', 'Modelo recomendado': 'Conecte-se remotamente a uma máquina doméstica', 'Por quê': 'LLM no dispositivo não é prático; use tablet/celular como interface para um servidor Ollama em casa' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para a parte do app, veja os guias irmãos de iPhone e Android — eles cobrem quais apps expõem cada um desses modelos em cada plataforma. A disponibilidade de apps às vezes fica atrás da disponibilidade do modelo. Se um modelo não estiver na lista curada do seu app, normalmente pode ser carregado como GGUF do Hugging Face.',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-en.svg',
        imageCaption: 'Recomendações de LLM de celular por gama: premium (8–16 GB RAM) → Phi-4 Mini 3.8B; premium antigo (8 GB) → Llama 3.2 3B; intermediária (6–8 GB) → SmolLM 2 1.7B; econômica (6 GB) → Qwen3 1.7B; muito antigo (4 GB) → Gemma 3 1B.',
      },
      bestPhones: {
        id: 'best-phones',
        title: 'Melhores celulares para rodar LLMs locais',
        content:
          '**O melhor celular para IA local é o que tem mais RAM e o chip premium mais recente.** Nos números indicativos deste artigo, o iPhone 17 Pro (A19 Pro) é o mais rápido, com o Galaxy S25 Ultra (Snapdragon 8 Elite) cerca de 10–20% mais lento nos mesmos arquivos Q4_K_M. A RAM decide quais modelos cabem; o chip decide a velocidade deles.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Escolha um celular com 8 GB+ de RAM para modelos de 3B–4B e 12 GB para Q5_K_M — iPhone 17 Pro / 17 Pro Max, iPhone 16 Pro, Galaxy S25 Ultra e OnePlus 13 são os celulares usados neste artigo.',
          },
          {
            type: 'plain-terms',
            text: 'Confira a RAM do seu celular antes de qualquer outra coisa; ela define o maior modelo que você consegue rodar. A geração do chip é o segundo fator e decide a velocidade. Você não precisa comprar um celular novo para usar IA local: um celular que você já tem roda os modelos de 1B–1,7B na velocidade total, e só os modelos de 3B–4B pedem um premium recente.',
          },
        ],
        items: [
          '**Primeiro a RAM:** 4 GB roda só o Gemma 3 1B; 6 GB roda os modelos de 1,7B; 8 GB roda os modelos de 3B–4B; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) dá folga para Q5_K_M. Veja a RAM nas especificações do celular, porque alguns modelos Android são vendidos em várias versões de RAM.',
          '**Depois o chip:** A19 Pro e A18 Pro (iPhone) e Snapdragon 8 Elite (premium Android) são os chips por trás das velocidades deste artigo. Chips premium mais antigos rodam os mesmos modelos, só que mais devagar — o iPhone 14 Pro roda o Phi-4 Mini a ~6–10 tok/seg.',
          '**iPhone vs Android:** em arquivos Q4_K_M idênticos, o iPhone é 10–20% mais rápido nos números deste artigo, principalmente porque o Termux+Ollama no Android roda só na CPU e não usa o NPU do Snapdragon do jeito que o MLC Chat usa o Apple Metal. Um runtime melhor no Android fecha essa diferença; o hardware não é o limite.',
          '**Calor e bateria:** a geração contínua mantém o chip sob carga, e os celulares reduzem a velocidade do clock quando esquentam, então os tokens/seg caem em sessões longas. Este artigo não tem números medidos de throttling. As alavancas práticas são um modelo menor (o Gemma 3 1B consome bem menos energia que os modelos de 3B–4B, que gastam 2–3× mais por resposta), respostas mais curtas e não carregar o celular enquanto o modelo roda.',
          '**Armazenamento:** cada modelo de 3B–4B ocupa 2,2–2,9 GB; deixe espaço para um ou dois modelos, não para uma biblioteca de variantes.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Tem um Android intermediário (Samsung Galaxy série A e similares)? Procure a versão de RAM do seu modelo exato e use a tabela por gama: 8 GB roda o SmolLM 2 1.7B ou o Llama 3.2 3B, 6 GB roda os modelos de 1,7B, 4 GB roda o Gemma 3 1B. O chip importa menos que o número da RAM.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'Multimodal no celular: legendas de imagem e texto alternativo',
        content:
          '**Entre os seis modelos principais, só o Gemma 3 4B aceita imagens; Gemma 3 1B, Phi-4 Mini, Llama 3.2 3B, Qwen3 1.7B e SmolLM 2 são só de texto.** O Google lista os modelos Gemma 3 de 4B, 12B e 27B como capazes de visão. O Gemma 3n (E2B / E4B) acrescenta entrada de imagem e áudio, e a família SmolVLM2 do Hugging Face (256M, 500M e 2,2B parâmetros) foi criada para visão e vídeo desde o início.',
        items: [
          '**Melhor escolha para legendas de imagem em um celular premium:** Gemma 3 4B (~2,9 GB em Q4_K_M, 8 GB+ de RAM). É o único dos seis que consegue ler uma foto e escrever uma legenda ou texto alternativo.',
          '**Android econômico ou só com CPU:** SmolVLM2 256M ou 500M são os menores modelos de visão da família Hugging Face e o ponto de partida realista para hardware fraco. Este artigo não tem números verificados de velocidade para eles.',
          '**O suporte do app é o limite real:** em apps baseados em llama.cpp, a entrada de imagem precisa de um arquivo separado de vision projector ao lado do modelo. Se o seu app não expõe a entrada de imagem para o modelo, um modelo com visão continuará conversando só em texto. Confira o app antes de baixar.',
          '**Fluxo para texto alternativo:** peça uma ou duas frases simples descrevendo o que está visível e leia o resultado antes de publicar. Modelos de visão pequenos podem ler errado o texto dentro de imagens e rotular errado pessoas ou objetos, então mantenha uma checagem humana em tudo que se destina a acessibilidade ou redes sociais.',
          '**Expectativa de latência:** só a geração de tokens leva ~55–77 ms por token no Phi-4 Mini (13–18 tok/seg) e ~22–29 ms por token no Gemma 3 1B (35–45 tok/seg), antes de qualquer codificação de imagem. Respostas de ponta a ponta abaixo de 100 ms não são, portanto, uma meta realista para legendas no celular.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para documentos densos, recibos ou capturas de tela cheias de texto pequeno, use um modelo na nuvem ou um modelo de visão no desktop. A legenda no dispositivo funciona melhor para descrições curtas de fotos, onde um erro ocasional é barato de corrigir.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Escolher um modelo maior do que a RAM do celular permite.** O Phi-4 Mini em um celular de 6 GB roda a ~6–10 tok/seg e fecha quando o iOS / Android recupera memória para outro app. Adapte o modelo à sua gama (consulte a tabela de veredictos acima).',
          '**Baixar múltiplas variantes de quantização do mesmo modelo.** Escolha Q4_K_M e pare aí. Cinco GB de variantes redundantes de Q5/Q6 em um celular de 256 GB é espaço desperdiçado, e as diferenças de qualidade não são perceptíveis em chat diário.',
          '**Usar o SmolLM 2 1.7B para raciocínio multietapas.** É rápido, mas não o mais inteligente. Para tarefas chain-of-thought (matemática, planejamento, raciocínio complexo), use o Phi-4 Mini mesmo que os tokens/seg mais lentos sejam frustrantes. Velocidade sem qualidade é só uma resposta errada mais rápida.',
          '**Pedir ao Phi-4 Mini saída em outro idioma sem um prefixo de prompt multilíngue.** A qualidade pode variar conforme o idioma, e este guia não traz uma comparação medida. Indique o idioma de saída no prompt e, se o resultado for fraco, teste o Qwen3 1.7B.',
          '**Esperar qualidade de IA na nuvem desses modelos.** Os seis são de 1B–4B, então espere resultados claramente inferiores aos dos grandes modelos na nuvem, principalmente em raciocínio complexo. Use-os para o que fazem bem (chat privado, resumo, redação, tradução) e use a nuvem ou conexão remota para o que requer um modelo de 70B+.',
          '**Confundir o Phi-4 Mini (3,8B) com o antigo Phi-3 Mini (3,8B).** Eles compartilham uma contagem de parâmetros, mas os dados de treinamento e o template de chat do Phi-4 Mini são diferentes. Sempre confirme o identificador do modelo no nome do arquivo GGUF — `phi-4-mini-instruct` e não `phi-3-mini-4k-instruct`.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Relatório técnico do Phi-4 Mini — [Microsoft Research](https://arxiv.org/abs/2503.01743) (fevereiro de 2025).',
          'Relatório técnico do Gemma 3 — [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'Ficha do modelo SmolLM 2 — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'Relatório técnico do Qwen3 — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'Ficha do modelo Llama 3.2 — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'Anúncio do SmolLM3 — [blog do Hugging Face](https://huggingface.co/blog/smollm3) (julho de 2025).',
          'Visão geral do Gemma 3n — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'Suporte a visão do Gemma 3 (4B, 12B, 27B) — [blog do Google](https://blog.google/technology/developers/gemma-3/).',
          'Famílias de modelos SmolLM e SmolVLM2 — [organização Hugging Face TB](https://huggingface.co/HuggingFaceTB).',
          'Referência de quantização Q4_K_M — [documentação do llama.cpp](https://github.com/ggerganov/llama.cpp).',
          'Post de lançamento do Gemma 4 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'Ficha do modelo Qwen3.5 (Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'Ficha do modelo Granite 4.2 3B — [IBM no Hugging Face](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'Ficha do modelo Ministral 3 3B — [Mistral AI no Hugging Face](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          'Tamanhos de download e janelas de contexto — [biblioteca do Ollama](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual modelo de celular é o mais rápido no iPhone?',
            a: 'O Gemma 3 1B é o mais rápido em termos absolutos com ~35–45 tokens/seg no iPhone 17 Pro, mas é o modelo mais pequeno deste grupo. Entre os modelos de 1,7B (onde a velocidade e a qualidade estão equilibradas), o SmolLM 2 1.7B é o mais rápido com ~26–32 tokens/seg. Entre os modelos que produzem saída de qualidade premium, o Phi-4 Mini a ~13–18 tokens/seg é a opção "inteligente" mais rápida. Escolha conforme o seu caso de uso: se a velocidade de resposta importa mais que a profundidade, SmolLM 2; se a profundidade importa mais, Phi-4 Mini.',
          },
          {
            q: 'Existe um modelo Gemma 3 2B ou Gemma 3 7B?',
            a: 'Não. O Gemma 3 é lançado oficialmente em cinco tamanhos: 270M, 1B, 4B, 12B e 27B — não existe um Gemma 3 2B nem um Gemma 3 7B. A confusão geralmente vem do Gemma 2, que tinha sim um modelo de 2B (Google DeepMind, julho de 2024) ao lado do 9B e do 27B. Se você está procurando o mais próximo de um "Gemma 3 2B", as duas opções reais são o Gemma 3 1B (menor e mais rápido) e o Gemma 3 4B (maior e mais inteligente) — ambos comparados neste artigo. Em abril de 2026, o Google também lançou o Gemma 4, com uma linha de tamanhos diferente (Effective 2B e Effective 4B, além de variantes 26B MoE e 31B densa). O Gemma 4 é uma família de modelos separada do Gemma 3 e ainda não está coberta nesta comparação para celular, já que não existem números verificados de tokens/seg em dispositivo no momento desta atualização.',
          },
          {
            q: 'Esses modelos precisam de GPU ou rodam apenas na CPU?',
            a: 'Os seis modelos rodam sem uma GPU dedicada. No iPhone, o MLC Chat usa a API Metal da Apple para acelerar a inferência na GPU, mas o PocketPal AI e o LLM Farm (llama.cpp) rodam principalmente na CPU. No Android, o Termux+Ollama roda apenas na CPU hoje — ainda não aproveita a NPU Hexagon da Snapdragon, e é por isso que os tokens/seg no Android ficam de 10–20% abaixo do iPhone no mesmo arquivo Q4_K_M (veja a tabela comparativa acima). Na prática: o Phi-4 Mini no Galaxy S25 Ultra roda apenas na CPU a ~10–15 tokens/seg, e nenhum modelo desta lista precisa de GPU dedicada para gerar respostas utilizáveis.',
          },
          {
            q: 'O Phi-4 Mini realmente supera os modelos de 7B no celular?',
            a: 'Depende do modelo de 7B com o qual você compara, e este guia não mediu o Phi-4 Mini contra nenhum deles. O relatório técnico da Microsoft sobre a família Phi-4 apresenta bons resultados de raciocínio para o tamanho, graças a uma mistura de treinamento rica em dados sintéticos. Modelos mais novos de 7B–8B ainda podem estar à frente em conhecimento geral. No celular, modelos de 7B costumam ser lentos demais para serem práticos, então teste o Phi-4 Mini com seus próprios prompts.',
          },
          {
            q: 'O SmolLM 2 consegue rodar em um celular de 4 anos atrás?',
            a: 'Sim, na maioria dos premium de 4 anos atrás. O SmolLM 2 1.7B em Q4_K_M precisa de ~1,1 GB de RAM para o modelo mais ~500 MB de sobrecarga de inferência — cabe em iPhone 13 Pro (6 GB), iPhone 12 Pro Max (6 GB) e Android equivalente (6 GB+). Em celulares de 4 GB de 2021 (iPhone 12, Android básico), ele tecnicamente carrega, mas é instável sob qualquer pressão de memória; use o Gemma 3 1B no lugar.',
          },
          {
            q: 'Qual modelo lida melhor com a tradução em celular?',
            a: 'O Qwen3 1.7B para qualquer par que envolva chinês, japonês, coreano, árabe, alemão, francês, espanhol ou russo. A ficha do modelo declara bom seguimento de instruções multilíngues e tradução em mais de 100 idiomas e dialetos; este guia não traz uma comparação medida com o Phi-4 Mini ou o Llama 3.2 3B, então teste o seu par de idiomas. Apenas para pares de idiomas europeus, o Gemma 3 4B é uma segunda opção viável. Para traduções pontuais entre inglês e um idioma específico, um app de tradução instalado (Google Translate, DeepL) costuma ser melhor que qualquer LLM local — os modelos locais brilham quando você precisa combinar tradução com chat ou resumo na mesma conversa.',
          },
          {
            q: 'Preciso de um celular premium para usá-los bem?',
            a: 'Não, apenas para os modelos maiores (Phi-4 Mini 3,8B, Gemma 3 4B, Llama 3.2 3B). Os celulares intermediários com 6–8 GB de RAM rodam o SmolLM 2 1.7B e o Qwen3 1.7B em velocidade utilizável (~14–22 tokens/seg em um iPhone 14 Pro, até ~20–28 em chips mais rápidos). Os celulares econômicos com 4 GB de RAM rodam o Gemma 3 1B a ~10–15 tokens/seg. A resposta honesta: se você ainda não tem um celular premium, não compre um para IA local — os modelos mais pequenos no seu celular atual são suficientes para a maioria dos casos de uso.',
          },
          {
            q: 'Qual modelo consome menos bateria?',
            a: 'O Gemma 3 1B por muito — o modelo mais pequeno significa menos cálculos por token, o que implica menor carga de CPU/GPU e menor consumo de energia. O SmolLM 2 1.7B e o Qwen3 1.7B vêm em seguida. Os modelos de 3B–4B (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B) consomem 2–3× mais energia por resposta. Para voos longos ou uso prolongado sem acesso a carga onde a bateria importa mais, o Gemma 3 1B é a opção certa apesar do custo de qualidade.',
          },
          {
            q: 'Os modelos de celular conseguem lidar com conversas de vários turnos?',
            a: 'Sim para conversas curtas (5–10 turnos), com qualidade que se degrada depois. As fichas dos modelos e a biblioteca do Ollama listam janelas de contexto de 8K (SmolLM 2) a 128K (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B), com 32K–40K no Gemma 3 1B e no Qwen3 1.7B, mas um contexto maior também consome mais RAM do celular, então confira a configuração de contexto do seu app. Quando a conversa excede a janela, o modelo perde o fio dos turnos anteriores. Para chat contínuo que precisa de memória além de uma sessão, o padrão prático é: resumir a conversa periodicamente, armazenar o resumo e fornecê-lo novamente como contexto. A maioria dos apps de celular (PocketPal AI, Private LLM) faz isso automaticamente; o LLM Farm requer configuração manual.',
          },
          {
            q: 'Esses modelos funcionam com entrada de voz?',
            a: 'Sim, quando combinados com uma camada de Whisper de voz para texto. A pilha padrão de voz offline no celular em 2026 é: Whisper (modelo small ou tiny) para voz para texto → Phi-4 Mini ou SmolLM 2 para geração de resposta → Apple TTS ou Android TTS para síntese de voz. O SmolLM 2 1.7B é a melhor opção de LLM para voz porque os altos tokens/seg mantêm os turnos de voz abaixo do limiar de percepção de ~1,5 segundo — veja [Crie um assistente de voz local no seu celular](/pt/power-local-llm/voice-assistant-local-mobile-offline) para o pipeline completo.',
          },
          {
            q: 'Qual é o melhor para uso offline em viagens?',
            a: 'Para viagens onde você troca de idioma e precisa de tradução: Qwen3 1.7B. Para viagens onde você principalmente precisa de referência em inglês (perguntas, resumir documentos de viagem, redigir e-mails): Phi-4 Mini em um celular premium, SmolLM 2 1.7B em um intermediário. A viagem é o caso de uso mais sólido para a IA local em geral — não precisa de dados de roaming, sem custos de API na nuvem, e sem risco de as dependências da nuvem falharem em zonas de baixa conectividade. Baixe o modelo antes da viagem; ele funciona durante todo o trajeto com uma única carga se usado com moderação.',
          },
          {
            q: 'Qual é o melhor celular para rodar um LLM local?',
            a: 'O celular com mais RAM e o chip premium mais recente. Nos números indicativos deste artigo, o iPhone 17 Pro (A19 Pro) é o mais rápido, e o Galaxy S25 Ultra (Snapdragon 8 Elite) fica cerca de 10–20% mais lento nos mesmos arquivos Q4_K_M. Para modelos de 3B–4B como o Phi-4 Mini você precisa de 8 GB de RAM ou mais; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) dá folga para Q5_K_M. Se você já tem um celular com 6 GB de RAM, ele roda os modelos de 1,7B na velocidade total, então não compre um celular novo só para IA local.',
          },
          {
            q: 'Rodar um LLM local faz o celular superaquecer?',
            a: 'A geração contínua mantém o chip sob carga pesada, então o celular esquenta e pode reduzir a velocidade do clock, o que diminui os tokens/seg em sessões longas. Este artigo não tem números medidos de throttling. Para manter a temperatura baixa, use um modelo menor (o Gemma 3 1B consome bem menos energia que os modelos de 3B–4B, que gastam 2–3× mais energia por resposta), mantenha as respostas curtas e evite carregar o celular enquanto o modelo roda.',
          },
          {
            q: 'Um Samsung Galaxy intermediário ou outro Android roda esses modelos?',
            a: 'Roda, se a RAM for suficiente. Procure a versão de RAM do seu modelo exato e compare: 8 GB roda o SmolLM 2 1.7B ou o Llama 3.2 3B, 6 GB roda o Qwen3 1.7B ou o SmolLM 2 1.7B, 4 GB roda só o Gemma 3 1B. A RAM importa mais que o chip; o chip muda principalmente a velocidade. Os tokens/seg no Android ficam cerca de 10–20% abaixo do iPhone no mesmo arquivo, nos números deste artigo.',
          },
          {
            q: 'Qual é o tamanho desses modelos em megabytes?',
            a: 'Em Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B ~1.100 MB, SmolLM 2 1.7B ~1.100 MB, Llama 3.2 3B ~2.200 MB, Phi-4 Mini ~2.700 MB e Gemma 3 4B ~2.900 MB. O arquivo é também, aproximadamente, a RAM que o modelo ocupa enquanto roda, mais cerca de 500 MB de sobrecarga de inferência. Os arquivos Q5_K_M são cerca de 25% maiores.',
          },
          {
            q: 'Existe um SmolLM 3 ou um SmolLM 4?',
            a: 'O SmolLM 3 existe: o Hugging Face o lançou em julho de 2025 como um modelo de 3B parâmetros com modos de raciocínio e sem raciocínio, contexto de treinamento de 64k (até 128k com YaRN) e suporte a inglês, francês, espanhol, alemão, italiano e português. Até a última atualização desta página, não existe SmolLM 4; o Hugging Face não havia publicado nenhum. O SmolLM 3 não está na comparação de velocidade deste artigo porque não existem números verificados em dispositivo para ele, mas, com 3B, ele fica na mesma classe de tamanho do Llama 3.2 3B.',
          },
          {
            q: 'O que é o Gemma 3n e ele é melhor para celular que o Gemma 3?',
            a: 'O Gemma 3n é uma família de modelos do Google criada para uso no dispositivo, nos tamanhos E2B e E4B. O "E" significa parâmetros efetivos: o E2B carrega mais de 5 bilhões de parâmetros brutos, mas pode rodar com uma carga de memória de pouco menos de 2 bilhões (1,91B). Ele aceita entrada de texto, imagem e áudio e cobre mais de 140 idiomas. É um equilíbrio diferente do Gemma 3 4B, não uma atualização direta, e não está na comparação de velocidade deste artigo porque ainda não existem números verificados.',
          },
          {
            q: 'Um LLM de celular consegue escrever legendas de imagem e texto alternativo?',
            a: 'Só com um modelo capaz de visão. Dos seis modelos daqui, só o Gemma 3 4B aceita imagens; os outros cinco são só de texto. O Gemma 3n e o SmolVLM2 (256M, 500M, 2,2B) também lidam com imagens. O seu app precisa expor a entrada de imagem para o modelo, porque apps baseados em llama.cpp precisam de um arquivo separado de vision projector. Revise toda legenda antes de publicar — modelos de visão pequenos podem ler errado o texto e rotular errado os objetos.',
          },
          {
            q: 'Existe um modelo de 2,5B parâmetros para celular?',
            a: 'Não entre os modelos de celular mais comuns cobertos aqui. Os tamanhos mais próximos são a faixa de 1,7B (SmolLM 2, Qwen3) e a de 3B (Llama 3.2 3B, SmolLM 3). O Gemma 3n E2B é o mais próximo em espírito: ele carrega mais de 5 bilhões de parâmetros brutos, mas roda com uma carga efetiva de memória de pouco menos de 2 bilhões.',
          },
          {
            q: 'Qual modelo dá a melhor precisão por megabyte para resumos offline?',
            a: 'Este artigo não apresenta nenhum benchmark de precisão próprio, então a resposta é qualitativa. Os modelos de 1,1 GB (Qwen3 1.7B, SmolLM 2 1.7B) são o meio-termo eficiente para resumos curtos, com o Qwen3 para textos em outros idiomas. O Phi-4 Mini (~2,7 GB) é o teto de qualidade entre os seis se você puder dispensar a memória, e o Gemma 3 1B (~720 MB) é o menor modelo que ainda produz resumos curtos coerentes.',
          },
          {
            q: 'Um LLM de celular consegue responder em menos de 100 milissegundos?',
            a: 'Não para uma resposta completa. Só a geração de tokens leva ~55–77 ms por token no Phi-4 Mini (13–18 tok/seg) e ~22–29 ms por token no Gemma 3 1B (35–45 tok/seg) no iPhone 17 Pro, então até uma resposta de 20 tokens leva cerca de meio segundo com o modelo mais rápido. Abaixo de 100 ms só é realista para um punhado de tokens, como uma saída de classificação muito curta, não para chat ou legendas.',
          },
          {
            q: 'Os modelos de celular ainda serão úteis em 2027?',
            a: 'Sim, mas os nomes de modelos específicos vão mudar. Esta página já lista famílias pequenas mais recentes como Gemma 4, Qwen3.5, Granite 4.2 e Ministral 3; a PromptQuorum não as testou. A categoria não fica obsoleta; as recomendações específicas rotacionam.',
          },
          { q: "Existe um Gemma mais recente que o Gemma 3 para celulares?", a: "Sim. Segundo [o anúncio do Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), o Google lançou o Gemma 4, que inclui os modelos pequenos E2B e E4B criados para celulares e outros dispositivos de borda. Esta página compara o Gemma 3, e a PromptQuorum não testou o Gemma 4 E2B nem o E4B." },
          {
            q: 'Quais modelos pequenos mais recentes vale a pena testar no celular?',
            a: 'Quatro famílias são os principais candidatos além dos seis modelos centrais: Gemma 4 E2B e E4B, Qwen3.5 0.8B, 2B e 4B, Granite 4.2 3B e Ministral 3 3B. Segundo as fichas dos modelos ou os posts de lançamento, as quatro são publicadas com licença Apache 2.0. A PromptQuorum não as testou, por isso este artigo não traz números de velocidade; compare primeiro o tamanho do download no Ollama com a RAM do seu celular.',
          },
          {
            q: 'Quais dos modelos pequenos mais recentes aceitam imagens ou áudio?',
            a: 'O Gemma 4 E2B e o E4B aceitam texto, imagem e áudio. O Qwen3.5 e o Ministral 3 3B aceitam texto e imagens. O Granite 4.2 3B é somente de texto. Seu app precisa oferecer a entrada de imagem ou áudio para o modelo; caso contrário, ele só conversa em texto.',
          },
          {
            q: 'Por que o Gemma 4 E2B é um download de 4.6 GB se é um modelo "2B"?',
            a: 'O "E" significa parâmetros efetivos: o Google descreve o E2B e o E4B pelos parâmetros ativos durante a inferência, não pelo tamanho do arquivo. A biblioteca do Ollama lista gemma4:e2b a partir de 4.6 GB e gemma4:e4b a partir de 6.6 GB, então compare com a RAM do seu celular o tamanho do arquivo, não o nome.',
          },
          {
            q: 'Quais modelos pequenos são uma alternativa à Liquid AI no celular?',
            a: 'A Liquid AI publica o [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B), um modelo somente de texto que, segundo a ficha, ocupa cerca de 1 GB de memória em 4 bits e usa a licença LFM Open License v1.0. As alternativas de tamanho parecido nesta página são o Qwen3 1.7B e o SmolLM 2 1.7B. A PromptQuorum não testou o LFM3.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Melhores apps de LLM local para iPhone em 2026 (use IA sem WiFi)](/pt/power-local-llm/best-local-llm-apps-iphone) — guia irmão sobre os apps de iPhone que carregam esses modelos.',
          '[Melhores apps de LLM local para Android em 2026: 6 apps comparados](/pt/power-local-llm/best-local-llm-apps-android) — guia irmão sobre os apps de Android que carregam esses modelos.',
          '[Crie um assistente de voz local no seu celular: Whisper + LLM local](/pt/power-local-llm/voice-assistant-local-mobile-offline) — aplicação específica desses modelos de celular em um pipeline de voz offline.',
          '[Rode IA local no seu tablet: iPad Pro M4, Galaxy Tab S10, OnePlus Pad 2 (2026)](/pt/power-local-llm/run-ai-on-tablet-ipad-android) — guia de plataforma adjacente para leitores de tablets que usam o mesmo conjunto de modelos.',
          '[Quantização de LLMs explicada: Q4_K_M, Q5_K_M, formatos GGUF](/pt/local-llms/llm-quantization-explained) — referência de quantização para o padrão Q4_K_M mencionado neste artigo.',
          '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms) — referência mais ampla de modelos que cobre todas as gamas de hardware, não só celular.',
          '[Diretório de software LLM local 2026](/pt/directory) — diretório de todas as ferramentas LLM locais relevantes em todas as plataformas.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Melhores modelos de LLM para celulares em 2026: Phi-4 Mini vs Gemma 3 vs SmolLM',
      description: 'Melhor LLM para celular em 2026: Phi-4 Mini com 8 GB+ de RAM, SmolLM 2 pela velocidade, Qwen3 para idiomas. Seis modelos comparados em velocidade e RAM.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-24',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
},
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: 'Beste mobile KI-Modelle für Smartphones 2026: Phi-4 Mini vs. Gemma 3 vs. SmolLM',
    seoTitle: 'Bestes LLM fürs Smartphone 2026: 6 Modelle im Vergleich',
    intro:
      'Sechs kleine Sprachmodelle decken 2026 nahezu jeden mobilen Anwendungsfall ab: Phi-4 Mini (3.8B), Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B und Llama 3.2 3B. Sie unterscheiden sich in Tokens pro Sekunde, Speicherbedarf und Qualität bei Chat, Zusammenfassung, Übersetzung und kurzem Texterstellen. Dieser Leitfaden vergleicht die Modelle mit indikativen Geschwindigkeitsschätzungen für iPhone 17 Pro und Galaxy S25 Ultra (keine Messwerte von PromptQuorum), liefert ein Urteil je Geräteklasse (Flaggschiff / Mittelklasse / Budget), zeigt, welches Smartphone sich für lokale KI lohnt oder welches Sie behalten können, nennt Download-Größen in MB, behandelt neuere Modelle (SmolLM 3, Gemma 3n) sowie On-Device-Bildbeschreibungen und erklärt, warum Q4_K_M-Quantisierung der Standard für Mobilgeräte ist.',
    metaDescription:
      'Bestes LLM fürs Smartphone 2026: Phi-4 Mini ab 8 GB RAM, SmolLM 2 für Tempo, Qwen3 für Sprachen. Sechs Mobile LLMs nach Tempo, Größe und RAM verglichen.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-de.webp',
    twitterDescription:
      'Beste mobile LLMs 2026: Phi-4 Mini (klügster), SmolLM 2 (Tempo), Qwen3 (mehrsprachig), Gemma 3 1B (ältere Geräte), Gemma 3 4B (ausgewogen), Llama 3.2 3B (Allrounder).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Mobile Nutzerinnen und Nutzer, die ein lokales KI-Modell für iPhone oder Android auswählen – darunter Reisende, datenschutzbewusste Personen und Entwicklerinnen und Entwickler, die offline mobile KI-Funktionen entwickeln.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'bestes mobiles KI-Modell',
    targetKeywords: [
      'bestes mobiles KI-Modell',
      'phi-4 mini vs gemma 3',
      'smollm 2 mobil',
      'qwen 3 1.7b mobil',
      'llama 3.2 3b mobil',
      'kleines LLM für Smartphone',
      'bestes On-Device-LLM 2026',
      'mobile LLM Modelle',
      'bestes LLM fürs Smartphone',
      'bestes Smartphone für lokale KI',
      'bestes Smartphone für lokales LLM',
      'smollm 3',
      'gemma 3n',
      'On-Device multimodales Modell',
    ],
    leadAnswerBlock:
      '**Für die meisten Flaggschiff-Smartphones (8 GB+ RAM) in 2026 ist Phi-4 Mini (3.8B) mit Q4_K_M-Quantisierung das klügste Modell, das mit nutzbarer Geschwindigkeit läuft (~13–18 Tokens/Sek. auf dem iPhone 17 Pro).** Auf älteren 6-GB-Geräten passen Qwen3 1.7B oder SmolLM 2 1.7B problemlos und liefern kohärente Kurzantworten. SmolLM 2 1.7B ist auf jedem Referenz-Smartphone das schnellste der Modelle mit 1,7B–4B (Tokens pro Sekunde); Gemma 3 1B ist noch schneller. Qwen3 1.7B ist die stärkste mehrsprachige Option (laut Modellkarte über 100 Sprachen und Dialekte, die dort nicht einzeln genannt werden). Gemma 3 4B ist der ausgewogene Standard, wenn Phi-4 Mini in Ihrer App nicht verfügbar ist. Gemma 3 1B ist die leichte Wahl für sehr alte Geräte (4 GB RAM). Llama 3.2 3B ist der am weitesten unterstützte 3B-Allrounder mit der breitesten Tool-Unterstützung. Das beste Smartphone für lokale LLMs ist das mit dem meisten RAM und dem neuesten Flaggschiff-Chip – 8 GB RAM sind das praktische Minimum für die 3B–4B-Modelle, 12 GB für Q5_K_M.',
    quickAnswerTop: {
      question: 'Was ist das beste lokale KI-Modell für Mobilgeräte in 2026?',
      answer:
        'Phi-4 Mini (3.8B) ist das klügste Modell mit nutzbarer Geschwindigkeit auf Flaggschiff-Smartphones (8 GB+ RAM) – ~13–18 Tokens/Sek. auf dem iPhone 17 Pro. SmolLM 2 1.7B ist auf jedem Referenz-Smartphone das schnellste Modell. Qwen3 1.7B ist die beste Wahl für mehrsprachige Nutzung. Gemma 3 4B ist der ausgewogene Standard. Gemma 3 1B funktioniert auf sehr alten Geräten (4 GB RAM). Llama 3.2 3B ist der beste 3B-Allrounder. Alle sechs Modelle sollten als Q4_K_M GGUF heruntergeladen werden – die Standard-Quantisierung für Mobilgeräte, die ~95 % der ursprünglichen Qualität bei einem Viertel der Dateigröße erhält.',
      bullets: [
        'Phi-4 Mini (3.8B) – klügstes kleines Modell. Optimal auf 8-GB-Smartphones (iPhone 17 Pro: ~13–18 Tok/Sek.).',
        'Gemma 3 4B – ausgewogener Standard. Solide Qualität, aber langsamer als Phi-4 Mini auf gleicher Hardware.',
        'Gemma 3 1B – für ältere Geräte (4 GB RAM). Schnell, aber eingeschränkte Schlussfolgerngstiefe.',
        'SmolLM 2 1.7B – schnellste Tokens/Sek. unter den Modellen mit 1,7B–4B auf jedem Referenz-Smartphone. Ideal für reaktionsschnellen Chat auf Mittelklassegeräten.',
        'Qwen3 1.7B – stärkstes mehrsprachiges Mobilmodell (über 100 Sprachen). Optimal für Übersetzung, nicht-englischsprachigen Chat.',
        'Llama 3.2 3B – am weitesten unterstützter 3B-Allrounder. Bestes 3B-Modell für Tool Calling, RAG und breit kompatible Apps.',
        'Quantisierung: alle sechs als Q4_K_M GGUF herunterladen. Q5/Q6 nur bei 12 GB+ RAM und App-Unterstützung.',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Kurzfakten', anchor: '#quick-facts' },
      { label: 'Welches mobile Modell sollten Sie wählen?', anchor: '#which-model' },
      { label: 'Vergleichstabelle mobiler Modelle', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini: Intelligentestes kleines Modell', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B: Ausgewogener Standard', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B: Leichtgewicht für ältere Geräte', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1,7B: Schnell, mit 1,7B', anchor: '#smollm-2' },
      { label: 'Qwen3 1,7B: Stärkstes mehrsprachiges Mobilmodell', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B: Zuverlässiger 3B-Allrounder', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3 und Gemma 3n: Neuere kleine Modelle', anchor: '#newer-models' },
      { label: 'Gemma 4, Qwen3.5, Granite 4.2 und Ministral 3: Neueste kleine Modelle', anchor: '#latest-small-models' },
      { label: 'Quantisierung für Mobilgeräte: Q4_K_M als Standard', anchor: '#quantization' },
      { label: 'Download-Größen der Modelle in MB', anchor: '#download-sizes' },
      { label: 'Urteil nach Geräteklasse: Flaggschiff vs. Mittelklasse vs. Budget', anchor: '#per-tier-verdict' },
      { label: 'Beste Smartphones für lokale LLMs', anchor: '#best-phones' },
      { label: 'Multimodal auf Smartphones: Bildbeschreibungen und Alt-Texte', anchor: '#on-device-vision' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini (3.8B) ist das klügste kleine Modell in 2026.** Optimal für Flaggschiff-Smartphones mit 8 GB+ RAM – läuft mit ~13–18 Tokens/Sek. auf dem iPhone 17 Pro und ~10–15 auf dem iPhone 16 Pro. Stärkstes Schlussfolgerungsvermögen pro Parameter aller Modelle unter 4B.',
          '**SmolLM 2 1.7B ist auf jedem Referenz-Smartphone das schnellste der Modelle mit 1,7B–4B (Tokens pro Sekunde); Gemma 3 1B ist noch schneller.** ~26–32 Tok/Sek. auf dem iPhone 17 Pro, ~20–28 auf dem Galaxy S25 Ultra. Optimal, wenn Reaktionsschnelligkeit wichtiger ist als Antworttiefe (schneller Chat, Autovervollständigungs-Aufgaben).',
          '**Qwen3 1.7B ist das stärkste mehrsprachige Mobilmodell.** Laut Modellkarte unterstützt es über 100 Sprachen und Dialekte, nennt sie aber nicht einzeln; prüfen Sie daher Ihre Sprache, bevor Sie sich darauf verlassen. Erste Wahl für Übersetzung, nicht-englischsprachiges Verfassen und auf Reisen.',
          '**Gemma 3 4B ist der ausgewogene Standard.** Auf gleicher Hardware etwas langsamer als Phi-4 Mini, aber gleichwertig bei Chat und Zusammenfassung. Optimal, wenn Phi-4 Mini in Ihrer App nicht verfügbar ist oder Sie Googles Trainings-Datenmix bevorzugen.',
          '**Gemma 3 1B ist die leichte Wahl für ältere Geräte.** Passt in 4 GB RAM (iPhone SE 3. Generation, älteres Android). Eingeschränkte mehrstufige Schlussfolgerung, erzeugt aber auf schwächerer Hardware schneller kohärente 1–2-Absatz-Antworten als jedes andere Modell.',
          '**Llama 3.2 3B ist der am weitesten unterstützte 3B-Allrounder.** Beste Tool-Calling-Unterstützung unter den sechs Modellen, breiteste App-Kompatibilität, größtes Community-Fine-Tune-Ökosystem. Etwas hinter Phi-4 Mini bei der Rohqualität, aber zuverlässiger in Grenzfällen.',
          '**Q4_K_M ist die Standard-Quantisierung für Mobilgeräte in 2026.** Erhält ~95 % der ursprünglichen Qualität bei einem Viertel der Dateigröße. Q5_K_M oder Q6_K nur auf Geräten mit 12 GB+ RAM (iPhone 17 Pro / Pro Max) und nur wenn die App dies unterstützt.',
          '**Das beste Smartphone für lokale KI bestimmt zuerst der RAM, dann der Chip.** 8 GB RAM sind das praktische Minimum für 3B–4B-Modelle; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) bieten zusätzlichen Spielraum für Q5_K_M. Dauerhaftes Generieren erhitzt das Smartphone – bei langen Sitzungen hilft ein kleineres Modell, nicht ein größeres.',
          '**Nur Gemma 3 4B nimmt unter den sechs Modellen Bilder entgegen.** Die anderen fünf sind reine Textmodelle. SmolLM 3 (3B) und Gemma 3n (E2B/E4B) sind neuere Modelle, die man kennen sollte, fehlen aber im Geschwindigkeitsvergleich, weil für sie noch keine verifizierten On-Device-Geschwindigkeitswerte vorliegen.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**Verglichene Modelle:** Phi-4 Mini 3.8B, Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B (alle Q4_K_M GGUF).',
          '**Referenzgeräte:** iPhone 17 Pro (A19 Pro), iPhone 16 Pro (A18 Pro, 8 GB), Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G4), OnePlus 13 (Snapdragon 8 Elite). Die Geschwindigkeitsangaben auf dieser Seite sind indikative Schätzwerte, keine Messungen von PromptQuorum; die tatsächliche Geschwindigkeit hängt von App, Runtime, Quantisierung, Gerätetemperatur und Einstellungen ab.',
          '**Inferenz-Engines:** llama.cpp über PocketPal AI (Standard), MLC LLM über MLC Chat (Metal-beschleunigt auf iPhone), Ollama über Termux (Android).',
          '**Speicherbedarf (Q4_K_M):** Phi-4 Mini ~2,7 GB, Gemma 3 4B ~2,9 GB, Llama 3.2 3B ~2,2 GB, Qwen3 1.7B ~1,1 GB, SmolLM 2 1.7B ~1,1 GB, Gemma 3 1B ~720 MB.',
          '**Mindest-RAM (aktiv):** 6-GB-Gerät für 1,7B-Modelle; 8-GB-Gerät für 3B–4B-Modelle; 4-GB-Gerät nur für Gemma 3 1B.',
          '**Schnellste Tokens/Sek. auf iPhone 17 Pro:** Gemma 3 1B ~35–45, SmolLM 2 ~26–32, Qwen3 ~24–32, Llama 3.2 3B ~16–22, Phi-4 Mini ~13–18, Gemma 3 4B ~10–13.',
          '**Quelle der Quantisierung:** alle sechs als Q4_K_M GGUF auf Hugging Face und über PocketPal AI / MLC Chat / LM Studio verfügbar.',
          '**Download-Größe (Q4_K_M, MB):** Gemma 3 1B ~720, Qwen3 1.7B ~1.100, SmolLM 2 ~1.100, Llama 3.2 3B ~2.200, Phi-4 Mini ~2.700, Gemma 3 4B ~2.900 – siehe Größentabelle weiter unten.',
          '**Neuere Modelle, nicht im Geschwindigkeitsvergleich:** SmolLM 3 (3B, Hugging Face, Juli 2025) und Gemma 3n (E2B / E4B, Google). Bildeingabe: unter den sechs nur Gemma 3 4B.',
          '**Neueste kleine Modelle (Ollama-Bibliothek, von PromptQuorum nicht getestet):** Gemma 4 E2B/E4B (ab 4,6 / 6,6 GB), Qwen3.5 0.8B/2B/4B (ab 1,2 / 2,7 / 3,3 GB), Granite 4.2 3B (2,2 GB), Ministral 3 3B (3,0 GB).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: 'Welches mobile Modell sollten Sie wählen?',
        content:
          '**Für die meisten Flaggschiff-Smartphones (iPhone 16 Pro / 17 Pro, Galaxy S25 Ultra, OnePlus 13) empfehlen wir Phi-4 Mini (3.8B Q4_K_M).** Es ist das klügste Modell unter 4B und läuft mit nutzbarer Gesprächsgeschwindigkeit. Wählen Sie ein anderes Modell nur, wenn Sie einen spezifischen Bedarf haben, den es nicht abdeckt – Geschwindigkeit (SmolLM 2), Mehrsprachigkeit (Qwen3) oder Kompatibilität mit älteren Geräten (Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini für Flaggschiff-Smartphones mit 8 GB+ RAM (klügster), SmolLM 2 1.7B für Geschwindigkeit, Qwen3 1.7B für mehrsprachige Nutzung, Gemma 3 1B für 4-GB-Geräte, Llama 3.2 3B für Tool Calling und Gemma 3 4B als ausgewogener Standard, wenn Phi-4 Mini nicht verfügbar ist.',
          },
          {
            type: 'plain-terms',
            text: 'Es gibt kein einzelnes bestes Mobilmodell – die richtige Wahl hängt von Ihrem Gerät und Ihrer Nutzung ab. Wenn Ihr Smartphone aus den letzten zwei Jahren stammt und 8 GB oder mehr RAM hat, installieren Sie Phi-4 Mini. Wenn Sie hauptsächlich in einer anderen Sprache als Englisch chatten, installieren Sie Qwen3. Wenn Sie schnellere Antworten wünschen, auch auf Kosten von etwas Qualität, installieren Sie SmolLM 2. Wenn Ihr Gerät älter ist oder nur 4 GB RAM hat, installieren Sie Gemma 3 1B. Die Unterschiede sind real, aber klein genug, dass jedes dieser Modelle kohärente Antworten liefert – keines erreicht Cloud-Qualität.',
          },
        ],
        decisionBlock: {
          title: 'Entscheidung: Welches Mobilmodell?',
          localIf: [
            'Flaggschiff-Smartphone mit 8 GB+ RAM (iPhone 16 Pro/17 Pro, Galaxy S25 Ultra, OnePlus 13) → Phi-4 Mini 3.8B',
            'Schnellste Tokens/Sek. auf jedem Gerät benötigt → SmolLM 2 1.7B',
            'Nicht-englische Nutzung (Übersetzung, mehrsprachiger Chat) → Qwen3 1.7B',
            'Breite App-Kompatibilität, Tool Calling oder RAG benötigt → Llama 3.2 3B',
            'Älteres Gerät mit 4 GB RAM → Gemma 3 1B',
            'Phi-4 Mini in Ihrer App nicht verfügbar, 4B-Klasse-Qualität benötigt → Gemma 3 4B',
          ],
          cloudIf: [
            'Mehrstufige Schlussfolgerung, komplexe Code-Generierung oder Langdokumentenanalyse → Cloud oder Remote-Verbindung zu einem Heimrechner mit 70B+',
            'Dichte OCR oder genauigkeitskritische Bildanalyse → Cloud-Apps; einfache Bildbeschreibungen laufen mit Gemma 3 4B auch on-device (siehe „Multimodal auf Smartphones“ weiter unten)',
            'Längeres kreatives Schreiben, bei dem die Kohärenz über 3.000+ Token wichtig ist → Cloud oder 8B+ auf einem Desktop',
          ],
          quick: [
            'Standard für die meisten Nutzer: Phi-4 Mini 3.8B',
            'Schnellstes Modell mit 1,7B–4B: SmolLM 2 1.7B',
            'Beste Mehrsprachigkeit: Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'Wenn Sie unsicher sind, beginnen Sie mit Phi-4 Mini auf einem Flaggschiff-Gerät oder SmolLM 2 1.7B auf einem Mittelklassegerät – beide sind in unter 5 Minuten bei schneller Verbindung heruntergeladen und können rückgängig gemacht werden. Testen Sie eine Aufgabe, die Ihnen wirklich wichtig ist (eine echte E-Mail zum Zusammenfassen, eine echte Frage zu beantworten). Wenn die Qualität akzeptabel ist, haben Sie Ihren Standard. Falls nicht, wechseln Sie in 30 Sekunden über PocketPal AI oder LM Studio zum nächsten Modell.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-de.svg',
        imageCaption: '4-Schritte-Entscheidungsleitfaden für mobile LLMs: RAM prüfen, Geräteklasse wählen (4 GB bis 8 GB+), Anwendungsfall auswählen (Geschwindigkeit, Mehrsprachigkeit oder Qualität), dann Q4_K_M GGUF über PocketPal AI oder LM Studio installieren.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle mobiler Modelle',
        content:
          '**Die folgende Vier-Spalten-Tabelle ist die schnelle Übersicht – wählen Sie eine Zeile nach Ihrer Geräteklasse oder Ihrem Anwendungsfall.** Die Tokens/Sek.-Werte sind indikative Schätzwerte (keine Messungen von PromptQuorum) und gehen von Q4_K_M-Quantisierung auf dem iPhone 17 Pro mit PocketPal AI (llama.cpp) aus. Auf dem iPhone 16 Pro liegen die Werte um 15–25 % und auf dem Galaxy S25 Ultra (mit MLC Chat oder Termux+Ollama) um ca. 10–20 % niedriger.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini ist das klügste, SmolLM 2 1.7B das schnellste mit 1,7B–4B, Qwen3 1.7B das beste für Mehrsprachigkeit, Gemma 3 1B das kleinste brauchbare, Llama 3.2 3B der stärkste 3B-Allrounder und Gemma 3 4B der ausgewogene Standard.',
          },
          {
            type: 'plain-terms',
            text: 'Lesen Sie die Tabelle von oben nach unten nach Größenordnung oder springen Sie direkt zur Zeile, die Ihrer Geräteklasse entspricht. Die Spalte „Geeignet für" zeigt, worauf das Modell optimiert ist – wählen Sie die Zeile, deren Stärke für Sie am wichtigsten ist, und ignorieren Sie die anderen.',
          },
        ],
        columns: ['Modell', 'Größe', 'Tokens/Sek. (17 Pro)', 'Geeignet für'],
        rows: [
          { 'Modell': 'Phi-4 Mini', 'Größe': '3,8B', 'Tokens/Sek. (17 Pro)': '~13–18', 'Geeignet für': 'Klügstes kleines Modell – Standard für Flaggschiffgeräte' },
          { 'Modell': 'Gemma 3 4B', 'Größe': '4B', 'Tokens/Sek. (17 Pro)': '~10–13', 'Geeignet für': 'Ausgewogener Standard, wenn Phi-4 Mini nicht verfügbar' },
          { 'Modell': 'Gemma 3 1B', 'Größe': '1B', 'Tokens/Sek. (17 Pro)': '~35–45', 'Geeignet für': 'Ältere Geräte (4 GB RAM)' },
          { 'Modell': 'SmolLM 2', 'Größe': '1,7B', 'Tokens/Sek. (17 Pro)': '~26–32', 'Geeignet für': 'Schnellstes mit 1,7B–4B, reaktionsschneller Chat' },
          { 'Modell': 'Qwen3', 'Größe': '1,7B', 'Tokens/Sek. (17 Pro)': '~24–32', 'Geeignet für': 'Beste Mehrsprachigkeit (über 100 Sprachen)' },
          { 'Modell': 'Llama 3.2', 'Größe': '3B', 'Tokens/Sek. (17 Pro)': '~16–22', 'Geeignet für': 'Stärkste 3B-Option, Tool Calling, RAG' },
        ],
        note:
          '**Hinweis zum Geschwindigkeit-Qualität-Kompromiss:** Tokens/Sek. skaliert umgekehrt proportional zur Parameteranzahl auf demselben Chip – ein 1B-Modell ist auf gleicher Hardware ca. 2,5–3× schneller als ein 3,8B-Modell. Qualität skaliert mit Parametern, aber nicht linear: Phi-4 Mini (3.8B) Schlussfolgerungsqualität liegt näher an einem 7B-Modell als an einem 1,7B-Modell dank Microsofts Trainings-Datenmix. Nutzen Sie die Tabelle für die Abwägung: schnelleres Modell = schnellere Antwort, klügeres Modell = bessere Antwort bei schwierigen Fragen.',
        callouts: [
          {
            type: 'tip',
            text: 'Auf dem iPhone 16 Pro sind die Tokens/Sek.-Werte für jedes Modell in dieser Tabelle ca. 15–25 % niedriger als auf dem iPhone 17 Pro – Unterschied zwischen den Chips A18 Pro und A19 Pro. Das Galaxy S25 Ultra (Snapdragon 8 Elite) liegt ca. 10–20 % unter dem iPhone 17 Pro für dasselbe Q4_K_M GGUF, hauptsächlich weil Termux+Ollama auf Android den Snapdragon Hexagon NPU noch nicht so nutzt wie MLC Chat Apple Metal.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-de.webp',
        imageCaption: 'Sechs mobile LLM-Modelle mit Q4_K_M verglichen, mit indikativen Geschwindigkeiten für das iPhone 17 Pro: Phi-4 Mini (3,8B, ~13–18 Tok/Sek.) ist das klügste; SmolLM 2 (1,7B, ~26–32 Tok/Sek.) ist das schnellste mit 1,7B–4B; Qwen3 (1,7B) ist das beste für Mehrsprachigkeit; Gemma 3 1B (~35–45 Tok/Sek.) läuft auf 4-GB-Geräten.',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini: Intelligentestes kleines Modell',
        content:
          '**Phi-4 Mini (3,8B Parameter, Microsoft, Februar 2025) ist dank eines auf Schlussfolgerung optimierten Trainings-Datenmixes das klügste Modell unter 4B in 2026.** Es übertrifft Gemma 3 4B und Llama 3.2 3B bei Chain-of-Thought-Aufgaben, obwohl es ähnlich groß ist. Verwenden Sie es als Standard auf jedem Smartphone mit 8 GB+ RAM.',
        items: [
          '**Parameter und Training:** 3,8B Parameter; trainiert auf einem von Microsoft kuratierten Mix aus hochwertigen Webtexten, synthetischen Schlussfolgerungsketten und akademischen Inhalten. Architektur ist ein Transformer mit Grouped-Query Attention.',
          '**Speicherbedarf:** ~2,7 GB bei Q4_K_M, ~3,5 GB bei Q5_K_M. Passt problemlos auf iPhone 16 Pro / 17 Pro (8 GB) und Galaxy S25 Ultra (12 GB) mit Platz für das Betriebssystem.',
          '**Geschwindigkeit (Tokens/Sek.):** iPhone 17 Pro ~13–18, iPhone 16 Pro ~10–15, Galaxy S25 Ultra ~10–15 (Termux+Ollama), iPhone 14 Pro ~6–10 (langsam, aber funktional).',
          '**Qualitätsstärken:** Chain-of-Thought-Schlussfolgerung, Zusammenfassung, faktisches Fragen-Antworten, einfache Code-Generierung. Übertrifft ähnlich große Open-Source-Modelle auf Standardbenchmarks (MMLU, GSM8K).',
          '**Qualitätsschwächen:** geringeres Weltwissen als Llama 3.2 3B (weniger Common-Crawl-Exposition); kürzere natürliche kreative Texte als Gemma 3 4B; schwächer mehrsprachig als Qwen3 1.7B außerhalb des Englischen.',
          '**Optimal für:** Nutzerinnen und Nutzer mit Flaggschiff-Smartphone, die den klügsten Einzel-Modell-Standard für englischsprachigen Chat, Zusammenfassung und Schlussfolgerung wünschen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Mini profitiert von einem System-Prompt, der schrittweises Schlussfolgern explizit einfordert („Denken Sie dies sorgfältig durch, bevor Sie antworten"). Die Trainingsdaten waren reich an Schlussfolgerungsketten, weshalb ein entsprechend formulierter Prompt konsistent bessere Antworten liefert als knappe Anweisungen. Für schnellen Chat ist kein System-Prompt erforderlich; das Standardverhalten ist bereits konversationell.',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B: Ausgewogener Standard',
        content:
          '**Gemma 3 4B (Google DeepMind, 2025) ist der ausgewogene Standard, wenn Phi-4 Mini in Ihrer App nicht verfügbar ist oder Sie Googles Trainings-Datenmix bevorzugen.** Auf gleicher Hardware etwas langsamer als Phi-4 Mini, aber bei Chat und Zusammenfassung gleichwertig, mit breiterer natürlichsprachlicher Abdeckung.',
        items: [
          '**Parameter und Training:** 4B Parameter; trainiert auf Googles kuratierten Mix aus Webtexten, Code und mehrsprachigen Daten. Gleiche Architekturfamilie wie Gemma 2 mit erweitertem Kontext.',
          '**Speicherbedarf:** ~2,9 GB bei Q4_K_M, ~3,7 GB bei Q5_K_M. Passt auf 8-GB-Geräte; auf 6-GB-Geräten eng (stattdessen Phi-4 Mini oder kleineres Modell verwenden).',
          '**Geschwindigkeit (Tokens/Sek.):** iPhone 17 Pro ~10–13, iPhone 16 Pro ~7–10, Galaxy S25 Ultra ~7–10 (etwas langsamer als Phi-4 Mini trotz ähnlicher Größe aufgrund von Architekturunterschieden).',
          '**Qualitätsstärken:** natürlicher Gesprächston, starke Zusammenfassung, breiteres Weltwissen als Phi-4 Mini (Common-Crawl-Exposition), ordentliche Mehrsprachigkeit.',
          '**Qualitätsschwächen:** schwächere Chain-of-Thought-Schlussfolgerung als Phi-4 Mini; langsamere Tokens/Sek. auf gleicher Hardware; nicht immer das erste Modell in mobilen Apps (zeitlicher Rückstand gegenüber Phi-4 Mini in PocketPal AI).',
          '**Optimal für:** Flaggschiff-Nutzerinnen und -Nutzer, die ein von Google trainiertes Modell als Phi-4-Mini-Alternative wünschen, insbesondere für alltäglichen Chat, Zusammenfassung und kurzes Verfassen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4B verwendet ein anderes Chat-Template als Phi-4 Mini – stellen Sie sicher, dass Ihre App das korrekte Gemma-Template verwendet (mit `<start_of_turn>`-Markierungen). Ein falsches Template erzeugt fehlerhafte oder sich wiederholende Ausgabe. PocketPal AI, MLC Chat und LM Studio erkennen dies automatisch; LLM Farm erfordert die manuelle Auswahl des Gemma-Templates unter „Modelleinstellungen".',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B: Leichtgewicht für ältere Geräte',
        content:
          '**Gemma 3 1B (Google DeepMind, 2025) ist das kleinste brauchbare Mobilmodell in 2026 – ~720 MB bei Q4_K_M und läuft auf 4-GB-Geräten.** Die Qualität ist auf kurze kohärente Antworten (1–2 Absätze) beschränkt, aber mit ~720 MB ist es das einzige der sechs Modelle dieses Leitfadens unter 1 GB bei Q4_K_M und damit dessen Wahl für schwache Hardware.',
        items: [
          '**Parameter und Training:** 1B Parameter; gleiche Gemma-3-Familienarchitektur wie das 4B-Modell, aber mit reduziertem Trainingsaufwand. Für effiziente Inferenz auf Edge-Geräten trainiert.',
          '**Speicherbedarf:** ~720 MB bei Q4_K_M, ~900 MB bei Q5_K_M. Läuft auf iPhone SE 3. Generation, iPhone 12 / 13, älterem Android (mindestens 4 GB RAM).',
          '**Geschwindigkeit (Tokens/Sek.):** iPhone 17 Pro ~35–45, iPhone 16 Pro ~28–38, iPhone 14 ~20–28, älteres Android (4 GB) ~10–15. Schnellstes Modell in diesem Vergleich auf jedem Gerät.',
          '**Qualitätsstärken:** Geschwindigkeit, geringer Speicherbedarf, kohärente Kurzantworten, niedriger Akkuverbrauch.',
          '**Qualitätsschwächen:** schwache mehrstufige Schlussfolgerung, häufige Faktenfehler bei Nischenthemen, Wiederholungen bei langen Generierungen (>500 Token), geringe Gesprächstiefe.',
          '**Optimal für:** Nutzerinnen und Nutzer mit Geräten unter der 6-GB-RAM-Schwelle, die dennoch On-Device-KI wünschen, oder alle, die bei langen Flügen oder in akkuarmen Szenarien auf die Akkulaufzeit optimieren.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Verwenden Sie Gemma 3 1B für kurze, fokussierte Aufgaben – einzeilige Zusammenfassungen, Einabsatz-Entwürfe, schnelle Definitionen, einfache Übersetzungen zwischen gängigen Sprachpaaren. Vermeiden Sie mehrseitige Erklärungen, mehrstufige Schlussfolgerungen oder Aufgaben, bei denen die Genauigkeit bei Nischenfakten wichtig ist. Das Modell kennt seine Grenzen; der Prompt „Sei prägnant" spielt seinen Stärken in die Hände.',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1,7B: schnellstes Modell mit 1,7B–4B',
        content:
          '**SmolLM 2 1.7B (Hugging Face, 2024) ist auf jedem Referenz-Smartphone das schnellste Modell mit 1,7B–4B in diesem Vergleich (Gemma 3 1B ist schneller).** ~26–32 Tok/Sek. auf dem iPhone 17 Pro und ~20–28 auf dem Galaxy S25 Ultra. Optimal, wenn Reaktionsschnelligkeit wichtiger ist als Antworttiefe.',
        items: [
          '**Parameter und Training:** 1,7B Parameter; trainiert auf einem von Hugging Face kuratierten Mix, der auf Effizienz kleiner Modelle optimiert ist. Architektur auf niedrige Inferenzlatenz auf Consumer-Hardware ausgelegt.',
          '**Speicherbedarf:** ~1,1 GB bei Q4_K_M. Passt auf jedes Gerät mit 6 GB+ RAM mit erheblichem Betriebssystem-Spielraum.',
          '**Geschwindigkeit (Tokens/Sek.):** iPhone 17 Pro ~26–32, iPhone 16 Pro ~22–28, Galaxy S25 Ultra ~20–28, iPhone 14 Pro ~15–22. Ca. 2× schneller als Phi-4 Mini auf demselben Chip.',
          '**Qualitätsstärken:** reaktionsschnelle Gesprächsantworten, einfaches Fragen-Antworten, Autovervollständigungs-Fortsetzung, englischsprachiges Verfassen.',
          '**Qualitätsschwächen:** schwächere Schlussfolgerung als Phi-4 Mini, geringeres Weltwissen als Llama 3.2 3B, schwächere Mehrsprachigkeit als Qwen3 1.7B, gelegentliche Halluzinationen bei Faktenabfragen.',
          '**Optimal für:** Mittelklassegeräte, bei denen Latenz wichtig ist (Texteingabe-Autovervollständigung, Sprachassistent-Turns, Echtzeit-Chat), oder ältere Flaggschiffe, bei denen größere Modelle sich träge anfühlen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7B ist die beste Kombination für einen Offline-Sprachassistenten auf dem Smartphone – weitere Informationen finden Sie unter [Lokalen Sprachassistenten auf dem Smartphone erstellen](/de/power-local-llm/voice-assistant-local-mobile-offline) für die Whisper-+-LLM-+-TTS-Pipeline. Die hohen Tokens/Sek. halten die Sprachgesprächs-Wartezeit unter der ~1,5-Sekunden-Wahrnehmungsschwelle, selbst auf Mittelklasse-Hardware.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-de.webp',
        imageCaption: 'Indikativer Tokens-pro-Sekunde-Vergleich für 6 mobile LLM-Modelle mit Q4_K_M (Referenzgeräte, nicht von PromptQuorum gemessen): Gemma 3 1B (~35–45 auf iPhone 17 Pro) und SmolLM 2 1,7B (~26–32) führen bei der Geschwindigkeit; Phi-4 Mini (~13–18) und Gemma 3 4B (~10–13) sind langsamer, aber klüger.',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1,7B: Stärkstes mehrsprachiges Mobilmodell',
        content:
          '**Qwen3 1.7B (Alibaba, 2025) ist das stärkste mehrsprachige Mobilmodell in 2026 – laut Modellkarte unterstützt es über 100 Sprachen und Dialekte, ohne sie einzeln zu nennen.** Beste Wahl für Übersetzung, nicht-englischsprachigen Chat und Reisenutzung, bei der die Nutzerinnen und Nutzer mitten im Gespräch die Sprache wechseln.',
        items: [
          '**Parameter und Training:** 1,7B Parameter; trainiert auf Alibabas mehrsprachigem Korpus mit starker Repräsentation von CJK-Sprachen, Arabisch und den wichtigsten europäischen Sprachen. Architektur für mehrsprachiges Schlussfolgern optimiert.',
          '**Speicherbedarf:** ~1,1 GB bei Q4_K_M. Passt auf jedes Gerät mit 6 GB+ RAM.',
          '**Geschwindigkeit (Tokens/Sek.):** iPhone 17 Pro ~24–32, iPhone 16 Pro ~20–28, Galaxy S25 Ultra ~18–26, iPhone 14 Pro ~14–20. Vergleichbare Geschwindigkeit wie SmolLM 2.',
          '**Qualitätsstärken:** Die Modellkarte nennt über 100 Sprachen und Dialekte und bescheinigt dem Modell starke mehrsprachige Befolgung von Anweisungen und Übersetzung. Eine gemessene Qualitätsgegenüberstellung mit Phi-4 Mini oder Llama 3.2 enthält dieser Leitfaden nicht.',
          '**Qualitätsschwächen:** rein englische Schlussfolgerung etwas schwächer als Phi-4 Mini, kürzere natürliche kreative Texte als Gemma 3 4B, schwächeres Tool Calling als Llama 3.2 3B.',
          '**Optimal für:** nicht-englischsprachige Nutzerinnen und Nutzer (insbesondere Chinesisch-, Japanisch-, Deutsch-, Spanisch- und Französischsprechende), Reisende, die Offline-Übersetzung benötigen, oder Entwicklerinnen und Entwickler, die mehrsprachige mobile Funktionen erstellen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für die einmalige Übersetzung zwischen zwei bestimmten Sprachen wählt dieser Leitfaden Qwen3 1.7B, weil die Modellkarte Übersetzung als Stärke nennt. Gegen Phi-4 Mini oder größere Modelle wurde es hier nicht gemessen; testen Sie daher beide mit eigenem Text. Die einfache Regel: Prüfen Sie, ob Ihre Hauptsprache unterstützt wird, statt das Modell mit den meisten Parametern zu wählen.',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B: Zuverlässiger 3B-Allrounder',
        content:
          '**Llama 3.2 3B (Meta, 2024) ist das am weitesten unterstützte 3B-Modell in 2026 – breiteste App-Kompatibilität, stärkste Tool-Calling-Unterstützung unter den sechs Modellen und das größte Community-Fine-Tune-Ökosystem.** Etwas hinter Phi-4 Mini bei der Rohqualität, aber zuverlässiger in Grenzfällen und besser von mobilen Apps unterstützt.',
        items: [
          '**Parameter und Training:** 3B Parameter; trainiert auf Metas großem Pretraining-Korpus mit Instruction-Tuning für Chat und Tool-Nutzung. Gleiche Llama-3-Architektur wie die 8B- und 70B-Geschwister.',
          '**Speicherbedarf:** ~2,2 GB bei Q4_K_M, ~2,8 GB bei Q5_K_M. Passt auf 8-GB-Geräte mit ausreichend Betriebssystem-Spielraum; funktioniert auf engen 6-GB-Geräten, wenn andere Apps geschlossen sind.',
          '**Geschwindigkeit (Tokens/Sek.):** iPhone 17 Pro ~16–22, iPhone 16 Pro ~12–18, Galaxy S25 Ultra ~12–18, iPhone 14 Pro ~7–11.',
          '**Qualitätsstärken:** breites Weltwissen, robuste Tool-Calling- und Function-Calling-Unterstützung (beste in seiner Klasse unter Modellen unter 4B), zuverlässiges Chat-Verhalten, reifes Ökosystem an Fine-Tunes für spezifische Aufgaben (Medizin, Recht, Code).',
          '**Qualitätsschwächen:** schwächere Chain-of-Thought-Schlussfolgerung als Phi-4 Mini, etwas niedrigere MMLU-Werte bei ähnlicher Größe, weniger natürlicher Gesprächston als Gemma 3 4B.',
          '**Optimal für:** mobile Apps, die Tool Calling oder Function Calling benötigen (RAG über lokale Dokumente, On-Device-Agent-Workflows), oder Nutzerinnen und Nutzer, die das Modell mit der größten Community-Fine-Tune-Bibliothek wünschen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für On-Device-Agent-Workflows wählt dieser Leitfaden Llama 3.2 3B: Die [Ollama-Bibliothek](https://ollama.com/library/llama3.2) kennzeichnet das Modell für Tools und nennt Tool-Nutzung unter seinen Aufgaben – weitere Informationen unter [Lokale KI-Agenten mit MCP 2026](/de/power-local-llm/local-ai-agents-with-mcp). Phi-4 Mini und SmolLM 2 können ebenfalls Tool Calls ausführen; eine gemessene Vergleichswertung der Zuverlässigkeit enthält dieser Leitfaden nicht.',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3 und Gemma 3n: Neuere kleine Modelle',
        content:
          '**SmolLM 3 (Hugging Face, Juli 2025) und Gemma 3n (Google) sind die beiden neueren kleinen Modelle, nach denen Leserinnen und Leser am häufigsten fragen. Keines von beiden steckt im Sechs-Modelle-Geschwindigkeitsvergleich oben, weil zum Zeitpunkt der Veröffentlichung keine verifizierten On-Device-Werte für Tokens/Sek. vorliegen.** Stand der letzten Aktualisierung dieser Seite gibt es kein SmolLM 4: Hugging Face hatte keines veröffentlicht, und SmolLM 3 war die neueste Generation der SmolLM-Familie.',
        items: [
          '**SmolLM 3 (3B):** ein Modell mit 3B Parametern, trainiert auf etwa 11 Billionen Tokens, mit Thinking- und Non-Thinking-Modus. Es wurde mit 64k Kontext trainiert und kann bei der Inferenz per YaRN-Extrapolation bis zu 128k verarbeiten. Offiziell unterstützte Sprachen: Englisch, Französisch, Spanisch, Deutsch, Italienisch und Portugiesisch. Hugging Face beschreibt es bei den Base-Model-Benchmarks als konkurrenzfähig zu den größeren Modellen Qwen3 4B und Gemma 3 4B und weist darauf hin, dass Qwen3 4B insgesamt am besten abschneidet.',
          '**SmolLM 3 auf dem Smartphone:** mit 3B Parametern liegt es in der Größenklasse von Llama 3.2 3B – erwarten Sie eine Q4_K_M-Datei von grob 2 GB und die 8-GB-RAM-Stufe aus der Tabelle nach Geräteklasse. Das ist eine Schätzung anhand der Parameterzahl, keine Messung.',
          '**Gemma 3n (E2B und E4B):** das „E“ steht für effektive Parameter. E2B lädt über 5 Milliarden Roh-Parameter, kann aber dank Parameter-Skipping und Per-Layer-Embedding-Caching mit einer Speicherlast von knapp unter 2 Milliarden (1,91B) laufen. Gemma 3n nimmt Text-, Bild- und Audioeingabe entgegen, wurde auf über 140 Sprachen trainiert und hat ein Kontextfenster von 32K Tokens.',
          '**Welches wählen:** SmolLM 3, wenn Sie ein 3B-Modell mit Thinking-Modus für Englisch oder eine große europäische Sprache wollen. Gemma 3n, wenn Ihre App Bild- oder Audioeingabe unterstützt. Ansonsten bleiben die sechs Modelle oben der Standard dieses Vergleichs. Google hat inzwischen Gemma 4 E2B/E4B für denselben Zweck veröffentlicht; siehe den nächsten Abschnitt.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Bewerten Sie jedes neue kleine Modell zuerst nach RAM, dann nach Geschwindigkeit. Suchen Sie die Dateigröße der Q4_K_M-Variante, ordnen Sie sie der Tabelle nach Geräteklasse zu und lesen Sie erst danach die Benchmark-Angaben. Die App-Unterstützung hinkt Modellveröffentlichungen außerdem hinterher – fehlt ein Modell in der kuratierten Liste Ihrer App, laden Sie das GGUF per Sideloading von Hugging Face.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4, Qwen3.5, Granite 4.2 und Ministral 3: Neueste kleine Modelle',
        content:
          '**Vier neuere Familien kleiner Modelle laufen auf Smartphones und Laptops: Gemma 4 (E2B, E4B), Qwen3.5 (0.8B, 2B, 4B), Granite 4.2 (3B) und Ministral 3 (3B). PromptQuorum hat keines davon getestet, und keines gehört zum Geschwindigkeitsvergleich der sechs Modelle, weil keine geprüften Token/s-Werte auf dem Gerät vorliegen.** Die Tabelle zeigt, was die Hersteller und die Ollama-Bibliothek veröffentlichen, damit Sie die Downloadgröße mit dem Arbeitsspeicher Ihres Smartphones abgleichen können.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B, Qwen3.5 0.8B/2B/4B, Granite 4.2 3B und Ministral 3 3B sind die neuesten kleinen Modelle, die aufs Smartphone gelangen können; alle vier Familien nennen eine Apache-2.0-Lizenz, und PromptQuorum hat keines davon getestet.',
          },
          {
            type: 'plain-terms',
            text: 'Diese Modelle sind neuer als die sechs im Vergleich, deshalb gibt es keine geprüften Geschwindigkeitswerte für das Smartphone. Prüfen können Sie heute die Downloadgröße, die ungefähr dem benötigten Arbeitsspeicher entspricht. Vergleichen Sie zuerst die Dateigröße mit dem Arbeitsspeicher Ihres Smartphones und testen Sie dann in Ihrer eigenen App ein Modell nach dem anderen.',
          },
        ],
        items: [
          '**Gemma 4 (Google):** Der Launch-Beitrag nennt die Modelle Effective 2B (E2B) und Effective 4B (E4B) für Smartphones und andere Edge-Geräte, mit Bild- und Audioeingabe, 128K Kontextfenster und Apache-2.0-Lizenz. Google beschreibt sie über die effektiven Parameter, die bei der Inferenz aktiv sind; die Ollama-Downloads sind größer, als diese Zahl vermuten lässt. Vergleichen Sie also die Dateigröße, nicht den Namen, mit Ihrem Arbeitsspeicher.',
          '**Qwen3.5 (Alibaba Qwen):** nativ multimodal (Text und Bild), laut Modellkarte mit 201 Sprachen und Dialekten und laut Ollama mit 256K Kontextfenster. Der Modellkarte zufolge sind die kleinen Modelle angesichts ihrer Parameterzahl für Prototyping, aufgabenspezifisches Fine-Tuning sowie Forschungs- und Entwicklungszwecke gedacht.',
          '**Granite 4.2 3B (IBM):** ein reines Text-Modell mit 3B Parametern, eingebautem Denkmodus, 128K nativem Kontext und Apache-2.0-Lizenz. Die Modellkarte nennt 12 getestete Sprachen, darunter Englisch, Deutsch, Spanisch, Französisch, Japanisch, Portugiesisch, Arabisch, Koreanisch und Chinesisch. In Ollama verwenden Sie `granite4.2:3b`; der einfache Tag `granite4` bezeichnet die ältere Familie Granite 4.0.',
          '**Ministral 3 3B (Mistral AI):** ein Sprachmodell mit 3,4B Parametern plus ein Vision-Encoder mit 0,4B, mit Bildeingabe, 256K Kontextfenster und Apache-2.0-Lizenz. Die Modellkarte nennt Englisch, Französisch, Spanisch, Deutsch, Italienisch, Portugiesisch, Niederländisch, Chinesisch, Japanisch, Koreanisch und Arabisch.',
          '**Passt es auf Ihr Smartphone?** Keines dieser Modelle steht in der Stufentabelle oben. Allein nach Dateigröße gehört Qwen3.5 0.8B (rund 1,2 GB) in die Stufe mit 6 GB RAM und die Downloads von 2,2 GB bis 3,3 GB (Granite 4.2 3B, Qwen3.5 2B und 4B, Ministral 3 3B) in die Stufe mit 8 GB RAM. Gemma 4 E2B (ab 4,6 GB) und E4B (ab 6,6 GB) lassen auf einem Smartphone mit 8 GB wenig Spielraum, daher passen Geräte mit 12 GB RAM sicherer. Das sind Schätzungen aus der Dateigröße, keine Messungen.',
        ],
        columns: ['Modell', 'Größen', 'Kontext', 'Eingabe', 'Lizenz', 'Ollama-Download'],
        rows: [
          { 'Modell': 'Gemma 4', 'Größen': 'E2B, E4B (auch 12B, 26B, 31B)', 'Kontext': '128K (E2B, E4B)', 'Eingabe': 'Text, Bild, Audio (E2B, E4B)', 'Lizenz': 'Apache 2.0', 'Ollama-Download': 'e2b ab 4,6 GB, e4b ab 6,6 GB' },
          { 'Modell': 'Qwen3.5', 'Größen': '0.8B, 2B, 4B (auch 9B bis 122B)', 'Kontext': '256K', 'Eingabe': 'Text, Bild', 'Lizenz': 'Apache 2.0', 'Ollama-Download': '0.8b ab 1,2 GB, 2b ab 2,7 GB, 4b ab 3,3 GB' },
          { 'Modell': 'Granite 4.2', 'Größen': '3B (auch 8B, 30B)', 'Kontext': '128K', 'Eingabe': 'Text', 'Lizenz': 'Apache 2.0', 'Ollama-Download': '3b: 2,2 GB' },
          { 'Modell': 'Ministral 3', 'Größen': '3B (auch 8B, 14B)', 'Kontext': '256K', 'Eingabe': 'Text, Bild', 'Lizenz': 'Apache 2.0', 'Ollama-Download': '3b: 3,0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Die Größen in der Tabelle sind die niedrigste Größe, die Ollama für das jeweilige Kurz-Tag wie e2b oder 2b listet; separat benannte quantisierte Tags können kleiner sein. Modelle mit Bild- oder Audioeingabe können größer sein als ein reines Text-Modell mit gleicher Parameterzahl. Prüfen Sie deshalb vor dem Download immer die Dateigröße.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'Quantisierung für Mobilgeräte: Q4_K_M als Standard',
        content:
          '**Q4_K_M ist die Standard-Quantisierung für mobile LLM-Inferenz in 2026 – erhält ~95 % der ursprünglichen Modellqualität bei einem Viertel der Dateigröße.** Verwenden Sie Q5_K_M oder Q6_K nur auf Geräten mit 12 GB+ RAM (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra), wo der zusätzliche Speicher tatsächlich frei verfügbar ist.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M ist der mobile Standard – ~95 % Qualität bei einem Viertel der Größe. Q5_K_M / Q6_K lohnen sich nur auf Geräten mit 12 GB+ RAM.',
          },
          {
            type: 'plain-terms',
            text: 'Modelle auf Hugging Face werden in voller Präzision veröffentlicht (jeder Parameter als 16-Bit-Zahl gespeichert). Auf Smartphones laden Sie eine quantisierte Version herunter, bei der jeder Parameter auf 4 Bit komprimiert wird – die Datei wird viermal kleiner und die Inferenz ca. viermal schneller, bei leichtem Qualitätsverlust. Q4_K_M ist die Variante, auf die sich alle 2026 als richtige Balance für Smartphones geeinigt haben. Höhere Q-Zahlen (Q5, Q6, Q8) bedeuten weniger Komprimierung und bessere Qualität, aber größere Dateien; Q4 ist der Sweet Spot für Smartphone-Beschränkungen.',
          },
        ],
        items: [
          '**Q4_K_M (empfohlener Standard):** 4-Bit-Quantisierung mit K-Quants und gemischter „M"-Präzision. ~95 % der ursprünglichen Qualität. Standard für Mobilgeräte in 2026. Alle sechs Modelle in diesem Format auf Hugging Face verfügbar.',
          '**Q5_K_M (für Geräte mit 12 GB+ RAM):** 5-Bit-Quantisierung. ~98 % der ursprünglichen Qualität. ~25 % größere Dateien. Lohnt sich auf iPhone 17 Pro / Pro Max (12 GB) oder Galaxy S25 Ultra (12 GB) für Phi-4 Mini und Llama 3.2 3B; der RAM-Aufpreis ist auf 8-GB-Geräten nicht gerechtfertigt.',
          '**Q6_K (selten benötigt):** 6-Bit-Quantisierung. ~99 % der ursprünglichen Qualität. ~50 % größere Dateien. Lohnt sich nur für speicherreiche Smartphones mit Modellen, bei denen Qualität wirklich wichtig ist (z. B. langer Textentwurf, bei dem jeder Qualitätsprozentpunkt zählt).',
          '**Q8_0 (auf Mobilgeräten vermeiden):** 8-Bit-Quantisierung. ~99,5 % der ursprünglichen Qualität. Ca. 2× die Größe von Q4_K_M. Der RAM-Aufpreis auf Smartphones lohnt sich nicht; für Desktop-/Laptop-Nutzung reservieren.',
          '**Q3_K_M / Q2_K (nur für sehr eingeschränkte Geräte):** 3-Bit- und 2-Bit-Quantisierung. Qualität sinkt auf ~85–90 %. Nur verwenden, wenn Gemma 3 1B bei Q4_K_M immer noch nicht passt (in 2026 selten).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Laden Sie nicht dasselbe Modell in mehreren Quantisierungen herunter, um zu „testen, welche besser ist". Die Qualitätsunterschiede zwischen Q4_K_M und Q5_K_M sind real, aber gering, und Sie verbrauchen 5+ GB Smartphone-Speicher für redundante Varianten. Wählen Sie Q4_K_M, nutzen Sie es eine Woche lang real, und steigen Sie auf Q5_K_M nur um, wenn Sie konkrete Hinweise haben, dass die Qualität unzureichend ist.',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-de.svg',
        imageCaption: 'GGUF-Quantisierungsstufen für Mobilgeräte: Q4_K_M ist der Standard für 6-GB-Geräte (~95 % Qualität, ca. 0,3× der FP16-Dateigröße); Q5_K_M und Q6_K nur für 12-GB-Geräte; Q8_0 nur für Desktop; Q3_K_M ist der letzte Ausweg für 4-GB-Geräte.',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'Download-Größen der Modelle in MB',
        content:
          '**Bei Q4_K_M reichen die sechs Modelle von ~720 MB (Gemma 3 1B) bis ~2.900 MB (Gemma 3 4B).** Rechnen Sie zusätzlich zur Dateigröße mit etwa 500 MB RAM Overhead für die Inferenz und halten Sie pro 3B–4B-Modell, das Sie behalten möchten, mindestens 3 GB freien Speicher bereit.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Dateigrößen bei Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B und SmolLM 2 ~1.100 MB, Llama 3.2 3B ~2.200 MB, Phi-4 Mini ~2.700 MB, Gemma 3 4B ~2.900 MB.',
          },
          {
            type: 'plain-terms',
            text: 'Die heruntergeladene Datei entspricht grob dem Arbeitsspeicher, den das Modell beim Laufen belegt, plus etwas Overhead. Deshalb ist die Dateigröße – nicht die Parameterzahl – der Wert, den Sie mit Ihrem Smartphone abgleichen sollten. Passen Modell und Betriebssystem zusammen nicht in Ihren RAM, beendet das Smartphone das Modell mitten in der Antwort.',
          },
        ],
        columns: ['Modell', 'Größe Q4_K_M (MB)', 'Mindest-RAM des Smartphones', 'Hinweis zu Größe und Qualität'],
        rows: [
          { 'Modell': 'Gemma 3 1B', 'Größe Q4_K_M (MB)': '~720', 'Mindest-RAM des Smartphones': '4 GB', 'Hinweis zu Größe und Qualität': 'Kleinstes brauchbares Modell; nur kurze Antworten' },
          { 'Modell': 'Qwen3 1.7B', 'Größe Q4_K_M (MB)': '~1.100', 'Mindest-RAM des Smartphones': '6 GB', 'Hinweis zu Größe und Qualität': 'Beste mehrsprachige Ausgabe pro MB' },
          { 'Modell': 'SmolLM 2 1.7B', 'Größe Q4_K_M (MB)': '~1.100', 'Mindest-RAM des Smartphones': '6 GB', 'Hinweis zu Größe und Qualität': 'Schnelle Antworten; einfache Schlussfolgerung' },
          { 'Modell': 'Llama 3.2 3B', 'Größe Q4_K_M (MB)': '~2.200', 'Mindest-RAM des Smartphones': '8 GB (6 GB sind knapp)', 'Hinweis zu Größe und Qualität': 'Kleiner als die 4B-Modelle; bestes Tool Calling' },
          { 'Modell': 'Phi-4 Mini', 'Größe Q4_K_M (MB)': '~2.700', 'Mindest-RAM des Smartphones': '8 GB', 'Hinweis zu Größe und Qualität': 'Stärkste Schlussfolgerung pro Parameter' },
          { 'Modell': 'Gemma 3 4B', 'Größe Q4_K_M (MB)': '~2.900', 'Mindest-RAM des Smartphones': '8 GB', 'Hinweis zu Größe und Qualität': 'Größte Datei; natürliche Zusammenfassungen; nimmt Bilder entgegen' },
        ],
        note:
          '**Zur Genauigkeit pro Byte:** Dieser Artikel enthält keinen eigenen Genauigkeits-Benchmark – verstehen Sie die letzte Spalte daher als qualitative Orientierung. Für Offline-Zusammenfassungen sind die 1,1-GB-Modelle (Qwen3 1.7B, SmolLM 2) die effiziente Mitte; Phi-4 Mini ist die Qualitätsobergrenze, wenn Sie 2,7 GB entbehren können.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'Urteil nach Geräteklasse: Flaggschiff vs. Mittelklasse vs. Budget',
        content:
          '**Die Geräteklasse bestimmt die Modellobergrenze – Chip-Generation und RAM sind wichtiger als die Marke.** Ein Flaggschiff-Smartphone (8 GB+ RAM, A18 Pro / A19 Pro / Snapdragon 8 Elite) läuft mit 3,8B–4B-Modellen komfortabel; ein Mittelklassegerät (6–8 GB RAM, älterer Flaggschiff-Chip) mit 1,7B–3B; ein Budget- oder älteres Gerät (4–6 GB RAM) mit 1B–1,7B.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Flaggschiff-Smartphones (8 GB+) → Phi-4 Mini 3.8B; Mittelklasse (6–8 GB) → SmolLM 2 1.7B oder Llama 3.2 3B; Budget oder älter (4–6 GB) → Gemma 3 1B (4 GB) oder Qwen3 1.7B (6 GB).',
          },
          {
            type: 'plain-terms',
            text: 'Passen Sie das Modell an Ihr Gerät an, nicht an Ihre Wünsche. Ein 3,8B-Modell auf einem 6-GB-Gerät führt zu frustrierenden 3-Sekunden-Pausen und Abstürzen, wenn andere Apps Speicher benötigen. Ein 1B-Modell auf einem Flaggschiff verschenkt Leistungspotenzial. Wählen Sie das größte Modell, das Ihr Gerät komfortabel mit dem Betriebssystem und mindestens einer weiteren offenen App ausführen kann.',
          },
        ],
        columns: ['Geräteklasse', 'Beispiele', 'Empfohlenes Modell', 'Warum'],
        rows: [
          { 'Geräteklasse': 'Flaggschiff (8–16 GB RAM)', 'Beispiele': 'iPhone 17 Pro / Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13, Galaxy S24 Ultra, Pixel 9 Pro, Pixel 9', 'Empfohlenes Modell': 'Phi-4 Mini (3.8B Q4_K_M)', 'Warum': 'Klügstes Modell, das der Chip mit nutzbarer Geschwindigkeit unterstützt' },
          { 'Geräteklasse': 'Älteres Flaggschiff (8 GB RAM)', 'Beispiele': 'iPhone 15 Pro, iPhone 16', 'Empfohlenes Modell': 'Llama 3.2 3B oder Phi-4 Mini', 'Warum': 'Llama 3.2 3B für Tool Calling; Phi-4 Mini für Rohqualität' },
          { 'Geräteklasse': 'Mittelklasse (6–8 GB RAM)', 'Beispiele': 'iPhone 14 Pro, Snapdragon-8-Gen-2-Geräte', 'Empfohlenes Modell': 'SmolLM 2 1.7B oder Qwen3 1.7B', 'Warum': 'Reaktionsschnelle Geschwindigkeit; passt mit Betriebssystem-Spielraum' },
          { 'Geräteklasse': 'Budget / älter (4–6 GB RAM)', 'Beispiele': 'iPhone 14, mittlere Snapdragon-7-Serie, älteres Android', 'Empfohlenes Modell': 'Gemma 3 1B (4 GB) oder Qwen3 1.7B (6 GB)', 'Warum': 'Kleinste brauchbare Modelle, die noch kohärente Ausgabe liefern' },
          { 'Geräteklasse': 'Sehr alt (4 GB RAM)', 'Beispiele': 'iPhone SE 3. Gen, älteres 4-GB-Android', 'Empfohlenes Modell': 'Gemma 3 1B', 'Warum': 'Einziges passendes Modell; begrenzte Schlussfolgerung, schnelle Tokens/Sek.' },
          { 'Geräteklasse': 'Nicht unterstützt (<4 GB)', 'Beispiele': 'iPhone SE 2. Gen, altes Android', 'Empfohlenes Modell': 'Stattdessen Remote-Verbindung zum Heimrechner', 'Warum': 'On-Device-LLM nicht praktikabel; Tablet/Smartphone als UI für einen Heimserver mit Ollama verwenden' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für die App-Seite lesen Sie die iPhone- und Android-Parallelführer – sie zeigen, welche Apps diese Modelle auf welcher Plattform tatsächlich anbieten. App-Verfügbarkeit hinkt der Modellverfügbarkeit manchmal hinterher. Wenn ein Modell nicht in der kuratierten Liste Ihrer App aufgeführt ist, kann es in der Regel als GGUF von Hugging Face sideloadet werden.',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-de.svg',
        imageCaption: 'Mobile LLM-Empfehlungen nach Geräteklasse: Flaggschiff (8–16 GB RAM) → Phi-4 Mini 3.8B; älteres Flaggschiff (8 GB) → Llama 3.2 3B; Mittelklasse (6–8 GB) → SmolLM 2 1.7B; Budget (6 GB) → Qwen3 1.7B; sehr altes Gerät (4 GB) → Gemma 3 1B.',
      },
      bestPhones: {
        id: 'best-phones',
        title: 'Beste Smartphones für lokale LLMs',
        content:
          '**Das beste Smartphone für lokale KI ist das mit dem meisten RAM und dem neuesten Flaggschiff-Chip.** In den indikativen Werten dieses Artikels ist das iPhone 17 Pro (A19 Pro) am schnellsten; das Galaxy S25 Ultra (Snapdragon 8 Elite) ist bei denselben Q4_K_M-Dateien etwa 10–20 % langsamer. Der RAM entscheidet, welche Modelle passen; der Chip, wie schnell sie laufen.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wählen Sie ein Smartphone mit 8 GB+ RAM für 3B–4B-Modelle und 12 GB für Q5_K_M – iPhone 17 Pro / 17 Pro Max, iPhone 16 Pro, Galaxy S25 Ultra und OnePlus 13 sind die in diesem Artikel verwendeten Geräte.',
          },
          {
            type: 'plain-terms',
            text: 'Prüfen Sie zuerst den RAM Ihres Smartphones; er bestimmt das größte Modell, das Sie ausführen können. Die Chip-Generation ist der zweite Faktor und bestimmt die Geschwindigkeit. Für lokale KI müssen Sie kein neues Smartphone kaufen: Ein Gerät, das Sie bereits besitzen, führt die 1B–1,7B-Modelle mit voller Geschwindigkeit aus, und nur die 3B–4B-Modelle brauchen ein aktuelles Flaggschiff.',
          },
        ],
        items: [
          '**Zuerst der RAM:** 4 GB reichen nur für Gemma 3 1B; 6 GB für die 1,7B-Modelle; 8 GB für die 3B–4B-Modelle; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) bieten zusätzlichen Spielraum für Q5_K_M. Den RAM finden Sie in den technischen Daten des Geräts, denn manche Android-Modelle gibt es in mehreren RAM-Varianten.',
          '**Dann der Chip:** A19 Pro und A18 Pro (iPhone) sowie Snapdragon 8 Elite (Android-Flaggschiffe) sind die Chips hinter den Geschwindigkeiten in diesem Artikel. Ältere Flaggschiff-Chips führen dieselben Modelle aus, nur langsamer – das iPhone 14 Pro schafft mit Phi-4 Mini ~6–10 Tok/Sek.',
          '**iPhone vs. Android:** Bei identischen Q4_K_M-Dateien ist das iPhone in den Werten dieses Artikels 10–20 % schneller, vor allem weil Termux+Ollama unter Android nur die CPU nutzt und die Snapdragon-NPU nicht so einsetzt, wie MLC Chat Apple Metal nutzt. Eine bessere Android-Runtime schließt diese Lücke; die Hardware ist nicht die Grenze.',
          '**Hitze und Akku:** Dauerhaftes Generieren hält den Chip unter Last, und Smartphones senken bei Hitze die Taktrate – die Tokens/Sek. sinken daher in langen Sitzungen. Dieser Artikel enthält keine gemessenen Drosselungswerte. Praktische Stellschrauben sind ein kleineres Modell (Gemma 3 1B verbraucht deutlich weniger Strom als die 3B–4B-Modelle, die pro Antwort 2–3× mehr benötigen), kürzere Ausgaben und kein Laden, während das Modell läuft.',
          '**Speicherplatz:** Jedes 3B–4B-Modell belegt 2,2–2,9 GB; planen Sie Platz für ein oder zwei Modelle ein, nicht für eine Bibliothek aus Varianten.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mittelklasse-Android-Smartphone (Samsung Galaxy A-Serie und ähnliche)? Suchen Sie die RAM-Variante Ihres genauen Modells heraus und nutzen Sie dann die Tabelle nach Geräteklasse: 8 GB führen SmolLM 2 1.7B oder Llama 3.2 3B aus, 6 GB die 1,7B-Modelle, 4 GB Gemma 3 1B. Der Chip spielt eine kleinere Rolle als der RAM-Wert.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'Multimodal auf Smartphones: Bildbeschreibungen und Alt-Texte',
        content:
          '**Von den sechs Kernmodellen nimmt nur Gemma 3 4B Bilder entgegen; Gemma 3 1B, Phi-4 Mini, Llama 3.2 3B, Qwen3 1.7B und SmolLM 2 sind reine Textmodelle.** Google führt die Gemma-3-Modelle mit 4B, 12B und 27B als vision-fähig auf. Gemma 3n (E2B / E4B) ergänzt Bild- und Audioeingabe, und die SmolVLM2-Familie von Hugging Face (256M, 500M und 2.2B Parameter) ist von Grund auf für Bild und Video gebaut.',
        items: [
          '**Beste Wahl für Bildbeschreibungen auf einem Flaggschiff-Smartphone:** Gemma 3 4B (~2,9 GB bei Q4_K_M, 8 GB+ RAM). Es ist das einzige der sechs Modelle, das ein Foto lesen und eine Beschreibung oder einen Alt-Text schreiben kann.',
          '**Budget- oder reine CPU-Android-Geräte:** SmolVLM2 256M oder 500M sind die kleinsten Vision-Modelle der Hugging-Face-Familie und der realistische Ausgangspunkt für schwache Hardware. Für sie liegen in diesem Artikel keine verifizierten Geschwindigkeitswerte vor.',
          '**Die App-Unterstützung ist die eigentliche Grenze:** In llama.cpp-basierten Apps braucht die Bildeingabe eine separate Vision-Projector-Datei neben dem Modell. Stellt Ihre App für das Modell keine Bildeingabe bereit, chattet auch ein vision-fähiges Modell nur mit Text. Prüfen Sie die App, bevor Sie herunterladen.',
          '**Alt-Text-Workflow:** Bitten Sie um ein bis zwei schlichte Sätze, die beschreiben, was zu sehen ist, und lesen Sie das Ergebnis, bevor Sie es veröffentlichen. Kleine Vision-Modelle können Text in Bildern falsch lesen und Personen oder Objekte falsch benennen – behalten Sie daher bei allem, was für Barrierefreiheit oder Social-Media-Beiträge gedacht ist, eine menschliche Kontrolle.',
          '**Latenz-Erwartungen:** Allein die Token-Generierung dauert ~55–77 ms pro Token bei Phi-4 Mini (13–18 Tok/Sek.) und ~22–29 ms pro Token bei Gemma 3 1B (35–45 Tok/Sek.) – noch vor jeder Bildkodierung. Antworten unter 100 ms Ende-zu-Ende sind für Bildbeschreibungen auf dem Smartphone daher kein realistisches Ziel.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für dichte Dokumente, Belege oder Screenshots voller kleiner Schrift nutzen Sie stattdessen ein Cloud-Modell oder ein Desktop-Vision-Modell. On-Device-Bildbeschreibungen eignen sich am besten für kurze Beschreibungen von Fotos, bei denen ein gelegentlicher Fehler leicht zu korrigieren ist.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Ein Modell wählen, das größer ist als der Smartphone-RAM erlaubt.** Phi-4 Mini auf einem 6-GB-Gerät läuft mit ~6–10 Tok/Sek. und stürzt ab, wenn iOS / Android Speicher für eine andere App zurückfordert. Passen Sie das Modell an Ihre Geräteklasse an (siehe Urteilstabelle oben).',
          '**Mehrere Quantisierungsvarianten desselben Modells herunterladen.** Wählen Sie Q4_K_M und hören Sie auf. Fünf GB redundanter Q5/Q6-Varianten auf einem 256-GB-Smartphone sind verschwendeter Speicherplatz, und die Qualitätsunterschiede sind im alltäglichen Chat nicht wahrnehmbar.',
          '**SmolLM 2 1.7B für mehrstufige Schlussfolgerung verwenden.** Es ist schnell, aber nicht das klügste. Für Chain-of-Thought-Aufgaben (Mathematik, Planung, komplexe Schlussfolgerung) verwenden Sie Phi-4 Mini, auch wenn die langsameren Tokens/Sek. frustrierend wirken. Geschwindigkeit ohne Qualität ist nur eine schnellere falsche Antwort.',
          '**Phi-4 Mini für nicht-englische Ausgabe ohne mehrsprachigen Prompt-Präfix verwenden.** Die Qualität kann je nach Sprache abweichen, und dieser Leitfaden enthält dazu keine Messung. Nennen Sie die Ausgabesprache im Prompt und probieren Sie bei schwachem Ergebnis Qwen3 1.7B.',
          '**Cloud-KI-Qualität von diesen Modellen erwarten.** Alle sechs sind 1B–4B, erwarten Sie daher deutlich schwächere Ergebnisse als von großen Cloud-Modellen, besonders bei komplexen Schlussfolgerungen. Nutzen Sie sie wofür sie geeignet sind (privater Chat, Zusammenfassung, Textentwurf, Übersetzung) und verwenden Sie Cloud oder Remote-Verbindung für alles, was ein 70B+-Modell erfordert.',
          '**Phi-4 Mini (3.8B) mit dem älteren Phi-3 Mini (3.8B) verwechseln.** Sie teilen sich eine Parameteranzahl, aber Phi-4 Minis Trainingsdaten und Chat-Template sind anders. Bestätigen Sie immer die Modell-ID im GGUF-Dateinamen – `phi-4-mini-instruct`, nicht `phi-3-mini-4k-instruct`.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Technischer Bericht zu Phi-4 Mini – [Microsoft Research](https://arxiv.org/abs/2503.01743) (Februar 2025).',
          'Technischer Bericht zu Gemma 3 – [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'Modellkarte SmolLM 2 – [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'Technischer Bericht zu Qwen3 – [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'Modellkarte Llama 3.2 – [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'SmolLM3-Ankündigung – [Hugging Face Blog](https://huggingface.co/blog/smollm3) (Juli 2025).',
          'Übersicht zu Gemma 3n – [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'Vision-Unterstützung von Gemma 3 (4B, 12B, 27B) – [Google Blog](https://blog.google/technology/developers/gemma-3/).',
          'SmolLM- und SmolVLM2-Modellfamilien – [Hugging Face TB organization](https://huggingface.co/HuggingFaceTB).',
          'Q4_K_M-Quantisierungsreferenz – [llama.cpp-Dokumentation](https://github.com/ggerganov/llama.cpp).',
          'Gemma 4 Launch-Beitrag — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'Qwen3.5 Modellkarte (Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'Granite 4.2 3B Modellkarte — [IBM auf Hugging Face](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'Ministral 3 3B Modellkarte — [Mistral AI auf Hugging Face](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          'Downloadgrößen und Kontextfenster — [Ollama-Bibliothek](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welches Mobilmodell ist auf dem iPhone am schnellsten?',
            a: 'Gemma 3 1B ist das absolut schnellste mit ~35–45 Tokens/Sek. auf dem iPhone 17 Pro, ist aber das kleinste Modell in diesem Vergleich. Unter den 1,7B-Modellen (wo Geschwindigkeit und Qualität ausgewogen sind) ist SmolLM 2 1.7B mit ~26–32 Tokens/Sek. am schnellsten. Unter den Modellen, die Flaggschiff-Qualität liefern, ist Phi-4 Mini mit ~13–18 Tokens/Sek. die schnellste „kluge" Option. Wählen Sie nach Anwendungsfall: Wenn Reaktionsschnelligkeit wichtiger als Tiefe ist, SmolLM 2; wenn Tiefe wichtiger ist, Phi-4 Mini.',
          },
          {
            q: 'Gibt es ein Gemma 3 2B- oder Gemma 3 7B-Modell?',
            a: 'Nein. Gemma 3 erscheint offiziell in fünf Größen: 270M, 1B, 4B, 12B und 27B – ein Gemma 3 2B oder Gemma 3 7B gibt es nicht. Die Verwechslung kommt meist von Gemma 2, das tatsächlich ein 2B-Modell hatte (Google DeepMind, Juli 2024) neben 9B und 27B. Wer die nächstliegende Entsprechung zu „Gemma 3 2B" sucht: Die beiden echten Optionen sind Gemma 3 1B (kleiner, schneller) und Gemma 3 4B (größer, klüger) – beide werden in diesem Artikel verglichen. Im April 2026 hat Google außerdem Gemma 4 veröffentlicht, mit einer anderen Größenreihe (Effective 2B und Effective 4B sowie 26B-MoE- und 31B-Dense-Varianten). Gemma 4 ist eine eigene Modellfamilie getrennt von Gemma 3 und wird in diesem mobilen Vergleich noch nicht behandelt, da zum Zeitpunkt dieser Aktualisierung keine verifizierten On-Device-Tokens/Sek.-Zahlen vorliegen.',
          },
          {
            q: 'Brauchen diese Modelle eine GPU, oder laufen sie nur mit CPU?',
            a: 'Alle sechs Modelle laufen ohne dedizierte GPU. Auf dem iPhone nutzt MLC Chat Apples Metal-API, um die Inferenz auf der GPU zu beschleunigen, aber PocketPal AI und LLM Farm (llama.cpp) laufen primär auf der CPU. Auf Android läuft Termux+Ollama heute nur auf der CPU – es nutzt die Snapdragon-Hexagon-NPU noch nicht, weshalb die Tokens/Sek.-Werte auf Android bei identischen Q4_K_M-Dateien etwa 10–20 % unter denen des iPhone liegen (siehe Vergleichstabelle oben). In der Praxis: Phi-4 Mini läuft auf dem Galaxy S25 Ultra CPU-only mit ~10–15 Tokens/Sek., und kein Modell in dieser Übersicht benötigt eine dedizierte GPU für brauchbare Ergebnisse.',
          },
          {
            q: 'Übertrifft Phi-4 Mini wirklich 7B-Modelle auf dem Smartphone?',
            a: 'Das hängt davon ab, mit welchem 7B-Modell Sie vergleichen, und dieser Leitfaden hat Phi-4 Mini gegen keines gemessen. Der technische Bericht von Microsoft zur Phi-4-Familie berichtet starke Schlussfolgerungsergebnisse für diese Größe, dank eines Trainingsmixes mit vielen synthetischen Daten. Neuere 7B–8B-Modelle können beim breiten Wissen weiterhin vorne liegen. Auf Smartphones sind 7B-Modelle meist zu langsam für die Praxis, testen Sie Phi-4 Mini daher mit Ihren eigenen Prompts.',
          },
          {
            q: 'Läuft SmolLM 2 auf einem 4 Jahre alten Smartphone?',
            a: 'Ja, auf den meisten 4 Jahre alten Flaggschiff-Geräten. SmolLM 2 1.7B bei Q4_K_M benötigt ~1,1 GB RAM für das Modell plus ~500 MB Inferenz-Overhead – passt auf iPhone 13 Pro (6 GB), iPhone 12 Pro Max (6 GB) und gleichwertiges Android (6 GB+). Auf 4-GB-Geräten von 2021 (iPhone 12, Android-Basismodell) lädt es technisch, ist aber unter Speicherdruck instabil; verwenden Sie stattdessen Gemma 3 1B.',
          },
          {
            q: 'Welches Modell eignet sich am besten für Übersetzung auf dem Smartphone?',
            a: 'Qwen3 1.7B für alle Sprachpaare mit Chinesisch, Japanisch, Koreanisch, Arabisch, Deutsch, Französisch, Spanisch oder Russisch. Die Modellkarte bescheinigt starke mehrsprachige Befolgung von Anweisungen und Übersetzung in über 100 Sprachen und Dialekten; eine gemessene Gegenüberstellung mit Phi-4 Mini oder Llama 3.2 3B enthält dieser Leitfaden nicht, testen Sie daher Ihr Sprachpaar. Nur für europäische Sprachpaare ist Gemma 3 4B eine praktikable zweite Wahl. Für einmalige Übersetzungen zwischen Englisch und einer bestimmten Sprache ist eine installierte Übersetzungs-App (Google Translate, DeepL) oft besser als jedes lokale LLM – lokale Modelle glänzen, wenn Übersetzung mit Chat oder Zusammenfassung in derselben Konversation verknüpft wird.',
          },
          {
            q: 'Brauche ich ein Flaggschiff-Smartphone, um diese Modelle gut zu nutzen?',
            a: 'Nein, nur für die größten Modelle (Phi-4 Mini 3.8B, Gemma 3 4B, Llama 3.2 3B). Mittelklassegeräte mit 6–8 GB RAM laufen SmolLM 2 1.7B und Qwen3 1.7B mit brauchbarer Geschwindigkeit (~14–22 Tokens/Sek. auf einem iPhone 14 Pro, bis ~20–28 auf schnelleren Chips). Budget-Smartphones mit 4 GB RAM laufen Gemma 3 1B mit ~10–15 Tokens/Sek. Die ehrliche Antwort: Wenn Sie noch kein Flaggschiff-Gerät besitzen, kaufen Sie es nicht für lokale KI – die kleineren Modelle auf Ihrem vorhandenen Gerät sind für die meisten Anwendungsfälle gut genug.',
          },
          {
            q: 'Welches Modell verbraucht am wenigsten Akku?',
            a: 'Gemma 3 1B mit großem Abstand – kleinste Modell bedeutet wenigste Berechnungen pro Token, was niedrigere CPU/GPU-Last und niedrigeren Stromverbrauch bedeutet. SmolLM 2 1.7B und Qwen3 1.7B folgen. Die 3B–4B-Modelle (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B) verbrauchen 2–3× mehr Strom pro Antwort. Für lange Flüge oder ausgedehnte Offline-Nutzung, wo der Akku am wichtigsten ist, ist Gemma 3 1B die richtige Wahl trotz des Qualitätsabstrichs.',
          },
          {
            q: 'Können Mobilmodelle mehrstufige Gespräche führen?',
            a: 'Ja für kurze Gespräche (5–10 Turns), mit abnehmender Qualität danach. Modellkarten und die Ollama-Bibliothek nennen Kontextfenster von 8K (SmolLM 2) bis 128K (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B), bei Gemma 3 1B und Qwen3 1.7B 32K–40K; ein längerer Kontext belegt aber auch mehr Arbeitsspeicher, prüfen Sie daher die Kontexteinstellung Ihrer App. Überschreitet ein Gespräch das Fenster, verliert das Modell frühere Turns aus dem Blick. Für laufende Chats, die Speicher über eine Sitzung hinaus benötigen, ist das praktische Muster: Gespräch periodisch zusammenfassen, die Zusammenfassung speichern und als Kontext zurückgeben. Die meisten mobilen Apps (PocketPal AI, Private LLM) machen dies automatisch; LLM Farm erfordert manuelle Konfiguration.',
          },
          {
            q: 'Funktionieren diese Modelle mit Spracheingabe?',
            a: 'Ja, in Kombination mit einer Whisper-Sprache-zu-Text-Schicht. Der Standard-Offline-Sprachassistent-Stack für Mobilgeräte in 2026 ist: Whisper (kleines oder winziges Modell) für Sprache-zu-Text → Phi-4 Mini oder SmolLM 2 für Antwortgenerierung → Apple TTS oder Android TTS für Sprachsynthese. SmolLM 2 1.7B ist die beste LLM-Wahl für Sprachassistenz, weil die hohen Tokens/Sek. die Sprach-Turn-Wartezeit reaktionsschnell halten – siehe [Lokalen Sprachassistenten auf dem Smartphone erstellen](/de/power-local-llm/voice-assistant-local-mobile-offline) für die vollständige Pipeline.',
          },
          {
            q: 'Welches ist am besten für die Offline-Nutzung auf Reisen?',
            a: 'Für Reisen, bei denen Sie die Sprache wechseln und Übersetzung benötigen: Qwen3 1.7B. Für Reisen, bei denen Sie hauptsächlich englischsprachige Referenz benötigen (Fragen, Reisedokumente zusammenfassen, E-Mails verfassen): Phi-4 Mini auf einem Flaggschiff-Gerät, SmolLM 2 1.7B auf einem Mittelklassegerät. Reisen ist der stärkste Anwendungsfall für lokale KI insgesamt – keine Roaming-Daten nötig, keine Cloud-API-Kosten und kein Risiko, dass Cloud-Abhängigkeiten in Bereichen mit schlechter Verbindung versagen. Laden Sie das Modell vor der Reise herunter; es funktioniert bei moderatem Einsatz die gesamte Reise auf einer einzigen Ladung.',
          },
          {
            q: 'Welches ist das beste Smartphone, um ein lokales LLM auszuführen?',
            a: 'Das Smartphone mit dem meisten RAM und dem neuesten Flaggschiff-Chip. In den indikativen Werten dieses Artikels ist das iPhone 17 Pro (A19 Pro) am schnellsten, und das Galaxy S25 Ultra (Snapdragon 8 Elite) ist bei denselben Q4_K_M-Dateien etwa 10–20 % langsamer. Für 3B–4B-Modelle wie Phi-4 Mini brauchen Sie 8 GB RAM oder mehr; 12 GB (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) bieten zusätzlichen Spielraum für Q5_K_M. Besitzen Sie bereits ein Smartphone mit 6 GB RAM, führt es die 1,7B-Modelle mit voller Geschwindigkeit aus – kaufen Sie also nicht allein für lokale KI ein neues Gerät.',
          },
          {
            q: 'Überhitzt mein Smartphone, wenn ich ein lokales LLM ausführe?',
            a: 'Dauerhaftes Generieren hält den Chip unter hoher Last, sodass sich das Smartphone erwärmt und womöglich die Taktrate senkt, was die Tokens/Sek. in langen Sitzungen verringert. Dieser Artikel enthält keine gemessenen Drosselungswerte. Um die Temperatur niedrig zu halten, nutzen Sie ein kleineres Modell (Gemma 3 1B verbraucht deutlich weniger Strom als die 3B–4B-Modelle, die pro Antwort 2–3× mehr Strom benötigen), halten Sie die Antworten kurz und laden Sie das Gerät nicht, während das Modell läuft.',
          },
          {
            q: 'Kann ein Samsung Galaxy der Mittelklasse oder ein anderes Android-Smartphone diese Modelle ausführen?',
            a: 'Ja, wenn der RAM ausreicht. Suchen Sie die RAM-Variante Ihres genauen Modells heraus und ordnen Sie sie zu: 8 GB führen SmolLM 2 1.7B oder Llama 3.2 3B aus, 6 GB Qwen3 1.7B oder SmolLM 2 1.7B, 4 GB nur Gemma 3 1B. Der RAM ist wichtiger als der Chip; der Chip verändert vor allem die Geschwindigkeit. Die Tokens/Sek. unter Android liegen in den Werten dieses Artikels bei derselben Datei etwa 10–20 % unter dem iPhone.',
          },
          {
            q: 'Wie groß sind diese Modelle in Megabyte?',
            a: 'Bei Q4_K_M: Gemma 3 1B ~720 MB, Qwen3 1.7B ~1.100 MB, SmolLM 2 1.7B ~1.100 MB, Llama 3.2 3B ~2.200 MB, Phi-4 Mini ~2.700 MB und Gemma 3 4B ~2.900 MB. Die Datei entspricht außerdem grob dem RAM, den das Modell beim Laufen belegt, plus etwa 500 MB Inferenz-Overhead. Q5_K_M-Dateien sind etwa 25 % größer.',
          },
          {
            q: 'Gibt es SmolLM 3 oder SmolLM 4?',
            a: 'SmolLM 3 gibt es: Hugging Face hat es im Juli 2025 als Modell mit 3B Parametern veröffentlicht, mit Thinking- und Non-Thinking-Modus, 64k Trainingskontext (bis zu 128k mit YaRN) und Unterstützung für Englisch, Französisch, Spanisch, Deutsch, Italienisch und Portugiesisch. Stand der letzten Aktualisierung dieser Seite gibt es kein SmolLM 4; Hugging Face hatte keines veröffentlicht. SmolLM 3 fehlt im Geschwindigkeitsvergleich dieses Artikels, weil keine verifizierten On-Device-Werte vorliegen, liegt mit 3B aber in der Größenklasse von Llama 3.2 3B.',
          },
          {
            q: 'Was ist Gemma 3n, und ist es für Smartphones besser als Gemma 3?',
            a: 'Gemma 3n ist eine Modellfamilie von Google für den On-Device-Einsatz in den Größen E2B und E4B. Das „E“ steht für effektive Parameter: E2B lädt über 5 Milliarden Roh-Parameter, kann aber mit einer Speicherlast von knapp unter 2 Milliarden (1,91B) laufen. Es nimmt Text-, Bild- und Audioeingabe entgegen und deckt über 140 Sprachen ab. Es ist ein anderer Kompromiss als Gemma 3 4B, kein direktes Upgrade, und fehlt im Geschwindigkeitsvergleich dieses Artikels, weil noch keine verifizierten Werte vorliegen.',
          },
          {
            q: 'Kann ein Smartphone-LLM Bildbeschreibungen und Alt-Texte schreiben?',
            a: 'Nur mit einem vision-fähigen Modell. Von den sechs Modellen hier nimmt nur Gemma 3 4B Bilder entgegen; die anderen fünf sind reine Textmodelle. Auch Gemma 3n und SmolVLM2 (256M, 500M, 2.2B) verarbeiten Bilder. Ihre App muss die Bildeingabe für das Modell bereitstellen, denn llama.cpp-basierte Apps brauchen eine separate Vision-Projector-Datei. Prüfen Sie jede Beschreibung vor der Veröffentlichung – kleine Vision-Modelle können Text falsch lesen und Objekte falsch benennen.',
          },
          {
            q: 'Gibt es ein Modell mit 2,5B Parametern für Smartphones?',
            a: 'Nicht unter den hier behandelten gängigen Smartphone-Modellen. Die nächstliegenden Größen sind die 1,7B-Klasse (SmolLM 2, Qwen3) und die 3B-Klasse (Llama 3.2 3B, SmolLM 3). Gemma 3n E2B kommt dem im Geiste am nächsten: Es lädt über 5 Milliarden Roh-Parameter, läuft aber mit einer effektiven Speicherlast von knapp unter 2 Milliarden.',
          },
          {
            q: 'Welches Modell bietet die beste Genauigkeit pro Megabyte für Offline-Zusammenfassungen?',
            a: 'Dieser Artikel enthält keinen eigenen Genauigkeits-Benchmark, die Antwort ist daher qualitativ. Die 1,1-GB-Modelle (Qwen3 1.7B, SmolLM 2 1.7B) sind die effiziente Mitte für kurze Zusammenfassungen, Qwen3 für nicht-englische Texte. Phi-4 Mini (~2,7 GB) ist unter den sechs die Qualitätsobergrenze, wenn Sie den Speicher entbehren können, und Gemma 3 1B (~720 MB) ist das kleinste Modell, das noch kohärente kurze Zusammenfassungen liefert.',
          },
          {
            q: 'Kann ein Smartphone-LLM in unter 100 Millisekunden antworten?',
            a: 'Nicht für eine vollständige Antwort. Allein die Token-Generierung dauert auf dem iPhone 17 Pro ~55–77 ms pro Token bei Phi-4 Mini (13–18 Tok/Sek.) und ~22–29 ms pro Token bei Gemma 3 1B (35–45 Tok/Sek.) – selbst eine Antwort mit 20 Tokens braucht mit dem schnellsten Modell also rund eine halbe Sekunde. Unter 100 ms ist nur bei einer Handvoll Tokens realistisch, etwa bei einer sehr kurzen Klassifikationsausgabe, nicht für Chat oder Bildbeschreibungen.',
          },
          {
            q: 'Sind Mobilmodelle in 2027 noch nützlich?',
            a: 'Ja, aber die spezifischen Modellnamen werden sich ändern. Neuere kleine Familien wie Gemma 4, Qwen3.5, Granite 4.2 und Ministral 3 sind auf dieser Seite bereits aufgeführt; PromptQuorum hat sie nicht getestet. Die Kategorie veraltet nicht; die spezifischen Empfehlungen wechseln.',
          },
          {
            q: 'Muss ich bei der Nutzung lokaler LLM-Modelle auf dem Smartphone die DSGVO beachten?',
            a: 'Das hängt von Ihrer Nutzung ab. Rein private oder familiäre Tätigkeiten fallen in der Regel unter die Haushaltsausnahme der DSGVO (Art. 2 Abs. 2 lit. c); dies ist keine Rechtsberatung. Alle sechs Modelle können vollständig On-Device laufen; sofern auch die App selbst keine Daten überträgt, verlassen die Eingaben das Gerät nicht. Für gewerbliche oder berufliche Anwendungen – etwa wenn Sie Kundendaten oder Mitarbeiterdokumente durch das Modell verarbeiten – gelten die Pflichten der DSGVO weiterhin, etwa zu Rechtsgrundlage und Datensicherheit. Findet die Inferenz ausschließlich lokal statt, ist für diesen Schritt in der Regel kein Auftragsverarbeitungsvertrag (Artikel 28) mit einem Cloud-Anbieter nötig. Klären Sie Ihren Fall mit Ihrem Datenschutzbeauftragten.',
          },
          {
            q: 'Sind diese mobilen KI-Modelle für den deutschen Mittelstand geeignet?',
            a: 'Ja, insbesondere für Anwendungsfälle, bei denen Datenschutz, Offline-Verfügbarkeit und Unabhängigkeit von Cloud-Diensten wichtig sind. Mittelständische Unternehmen in Deutschland, die mit sensiblen Kundendaten, Betriebsgeheimnissen oder branchenspezifischen Vorschriften (z. B. im Gesundheitswesen oder bei Rechtsanwaltskanzleien) arbeiten, profitieren davon, dass die Inferenz vollständig On-Device stattfindet. Phi-4 Mini eignet sich für interne Zusammenfassungen und Chat-Anwendungen auf Firmen-Smartphones; Qwen3 1.7B deckt den mehrsprachigen Bedarf im internationalen Mittelstand ab. IT-Sicherheitsverantwortliche sollten zusätzlich die verwendete App und das Gerätemanagement prüfen.',
          },
          { q: "Gibt es für Smartphones ein neueres Gemma als Gemma 3?", a: "Ja. Laut [Googles Ankündigung](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) hat Google Gemma 4 veröffentlicht, das die kleinen Modelle E2B und E4B für Smartphones und andere Edge-Geräte enthält. Diese Seite vergleicht Gemma 3, und PromptQuorum hat Gemma 4 E2B und E4B nicht getestet." },
          {
            q: 'Welche neueren kleinen Modelle lohnen einen Versuch auf dem Smartphone?',
            a: 'Vier Familien sind neben den sechs Kernmodellen die wichtigsten Kandidaten: Gemma 4 E2B und E4B, Qwen3.5 0.8B, 2B und 4B, Granite 4.2 3B sowie Ministral 3 3B. Laut ihren Modellkarten oder Launch-Beiträgen stehen alle vier unter der Apache-2.0-Lizenz. PromptQuorum hat sie nicht getestet, deshalb nennt dieser Artikel keine Geschwindigkeitswerte; vergleichen Sie zuerst die Ollama-Downloadgröße mit dem Arbeitsspeicher Ihres Smartphones.',
          },
          {
            q: 'Welche der neueren kleinen Modelle nehmen Bilder oder Audio an?',
            a: 'Gemma 4 E2B und E4B nehmen Text, Bild und Audio an. Qwen3.5 und Ministral 3 3B nehmen Text und Bilder an. Granite 4.2 3B verarbeitet nur Text. Ihre App muss die Bild- oder Audioeingabe für das Modell anbieten, sonst chattet das Modell nur mit Text.',
          },
          {
            q: 'Warum ist Gemma 4 E2B ein 4,6-GB-Download, obwohl es ein „2B“-Modell ist?',
            a: 'Das „E“ steht für effektive Parameter: Google beschreibt E2B und E4B über die bei der Inferenz aktiven Parameter, nicht über die Dateigröße. Die Ollama-Bibliothek listet gemma4:e2b ab 4,6 GB und gemma4:e4b ab 6,6 GB. Vergleichen Sie daher die Dateigröße, nicht den Namen, mit dem Arbeitsspeicher Ihres Smartphones.',
          },
          {
            q: 'Welche kleinen Modelle sind auf dem Smartphone eine Alternative zu Liquid AI?',
            a: 'Liquid AI veröffentlicht [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B), ein reines Text-Modell, das laut Modellkarte in 4 Bit rund 1 GB Speicher belegt und unter der LFM Open License v1.0 steht. Ähnlich große Alternativen auf dieser Seite sind Qwen3 1.7B und SmolLM 2 1.7B. PromptQuorum hat LFM3 nicht getestet.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste lokale KI-Apps für iPhone in 2026 (KI ohne WLAN nutzen)](/de/power-local-llm/best-local-llm-apps-iphone) – Schwesterführer (Kat. 6) zu den iPhone-Apps, die diese Modelle laden.',
          '[Beste lokale KI-Apps für Android in 2026: 6 Apps im Vergleich](/de/power-local-llm/best-local-llm-apps-android) – Schwesterführer (Kat. 6) zu den Android-Apps, die diese Modelle laden.',
          '[Lokalen Sprachassistenten auf dem Smartphone erstellen: Whisper + Lokales LLM](/de/power-local-llm/voice-assistant-local-mobile-offline) – Nischenanwendung dieser Mobilmodelle in einer Offline-Sprachpipeline.',
          '[Lokale KI auf dem Tablet nutzen: iPad Pro M4, Galaxy Tab S10, OnePlus Pad 2 (2026)](/de/power-local-llm/run-ai-on-tablet-ipad-android) – benachbarter Plattformführer für Tablet-Nutzerinnen und -Nutzer mit denselben Modellen.',
          '[LLM-Quantisierung erklärt: Q4_K_M, Q5_K_M, GGUF-Formate](/de/local-llms/llm-quantization-explained) – Quantisierungsreferenz für den in diesem Artikel beschriebenen Q4_K_M-Standard.',
          '[Beste lokale LLMs in 2026](/de/local-llms/best-local-llms) – breiter Modellführer für alle Hardware-Klassen, nicht nur Mobilgeräte.',
          '[Lokales KI-Software-Verzeichnis 2026](/de/directory) – Verzeichnis aller relevanten lokalen KI-Tools plattformübergreifend.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: 'Meilleurs modèles LLM pour smartphone en 2026 : Phi-4 Mini vs Gemma 3 vs SmolLM',
    seoTitle: 'Meilleurs LLM pour smartphone 2026 : 6 modèles comparés',
    intro:
      'Six petits modèles de langage couvrent presque tous les usages mobiles en 2026 : Phi-4 Mini (3.8B), Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B et Llama 3.2 3B. Ils diffèrent par leur vitesse en tokens par seconde, leur empreinte mémoire et leur qualité en chat, résumé, traduction et rédaction. Ce guide les compare avec des estimations de vitesse indicatives pour iPhone 17 Pro et Galaxy S25 Ultra (pas des mesures de PromptQuorum), donne un verdict par gamme (haut de gamme / milieu de gamme / entrée de gamme) indique quel téléphone acheter ou garder pour l\'IA locale, liste les tailles de téléchargement en Mo, présente les modèles plus récents (SmolLM 3, Gemma 3n) et la description d\'images sur l\'appareil, et explique pourquoi la quantisation Q4_K_M est le standard mobile.',
    metaDescription:
      'Meilleur LLM pour smartphone en 2026 : Phi-4 Mini dès 8 Go de RAM, SmolLM 2 pour la vitesse, Qwen3 pour les langues. Six modèles comparés en taille et RAM.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-fr.webp',
    twitterDescription:
      'Meilleurs LLMs mobiles 2026 : Phi-4 Mini (le plus intelligent), SmolLM 2 (vitesse), Qwen3 (multilingue), Gemma 3 1B (anciens téléphones), Gemma 3 4B (équilibré), Llama 3.2 3B (polyvalent).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'Utilisateurs mobiles choisissant un modèle LLM local pour iPhone ou Android — voyageurs, utilisateurs soucieux de leur vie privée et développeurs d\'applications IA mobiles hors ligne.',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'meilleur modèle LLM mobile',
    targetKeywords: [
      'meilleur modèle LLM mobile',
      'phi-4 mini vs gemma 3',
      'smollm 2 mobile',
      'qwen 3 1.7b mobile',
      'llama 3.2 3b mobile',
      'petit LLM pour smartphone',
      'meilleur LLM on-device 2026',
      'modèles LLM mobiles',
      'meilleur LLM pour smartphone',
      'meilleur téléphone pour LLM local',
      'smollm 3',
      'gemma 3n',
      'modèle multimodal on-device',
    ],
    leadAnswerBlock:
      '**Pour la plupart des téléphones haut de gamme (8 Go+ de RAM) en 2026, Phi-4 Mini (3.8B) en quantisation Q4_K_M est le modèle le plus intelligent fonctionnant à une vitesse utilisable (~13–18 tokens/sec sur iPhone 17 Pro).** Sur les téléphones plus anciens à 6 Go, Qwen3 1.7B ou SmolLM 2 1.7B s\'intègrent confortablement. SmolLM 2 1.7B est le plus rapide des modèles de 1,7B à 4B sur chaque téléphone de référence ; Gemma 3 1B est encore plus rapide. Qwen3 1.7B est la meilleure option multilingue (plus de 100 langues). Gemma 3 4B est le choix équilibré par défaut si Phi-4 Mini n\'est pas disponible dans votre application. Gemma 3 1B convient aux téléphones très anciens (4 Go de RAM). Llama 3.2 3B est le modèle 3B polyvalent le plus largement pris en charge. Le meilleur téléphone pour les LLM locaux est celui qui offre le plus de RAM et la puce haut de gamme la plus récente — 8 Go de RAM est le minimum pratique pour les modèles 3B–4B, 12 Go pour Q5_K_M.',
    quickAnswerTop: {
      question: 'Quel est le meilleur modèle LLM local pour mobile en 2026 ?',
      answer:
        'Phi-4 Mini (3.8B) est le modèle le plus intelligent fonctionnant à une vitesse utilisable sur les téléphones haut de gamme (8 Go+ de RAM) — ~13–18 tokens/sec sur iPhone 17 Pro. SmolLM 2 1.7B est le plus rapide des modèles de 1,7B à 4B sur chaque téléphone de référence ; Gemma 3 1B est plus rapide. Qwen3 1.7B est le meilleur choix multilingue. Gemma 3 4B est le choix par défaut équilibré. Gemma 3 1B fonctionne sur les très anciens téléphones (4 Go de RAM). Llama 3.2 3B est le meilleur modèle 3B polyvalent. Les six doivent être téléchargés en Q4_K_M GGUF — la quantisation mobile standard qui préserve ~95 % de la qualité originale à un quart de la taille.',
      bullets: [
        'Phi-4 Mini (3.8B) — modèle le plus intelligent. Optimal sur 8 Go+ (iPhone 17 Pro : ~13–18 tok/sec).',
        'Gemma 3 4B — choix équilibré par défaut. Bonne qualité mais plus lent que Phi-4 Mini sur le même matériel.',
        'Gemma 3 1B — pour les anciens téléphones (4 Go de RAM). Rapide mais raisonnement limité.',
        'SmolLM 2 1.7B — le plus rapide en tokens/sec des modèles de 1,7B à 4B sur chaque téléphone de référence. Idéal pour le chat réactif sur appareils milieu de gamme.',
        'Qwen3 1.7B — meilleur modèle mobile multilingue (plus de 100 langues). Optimal pour la traduction et le chat non-anglophone.',
        'Llama 3.2 3B — le modèle 3B polyvalent le plus largement pris en charge. Meilleur 3B pour le tool calling, RAG et les applications les plus compatibles.',
        'Quantisation : téléchargez Q4_K_M GGUF pour les six. Q5/Q6 uniquement si votre téléphone dispose de 12 Go+ de RAM.',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Quel modèle mobile choisir ?', anchor: '#which-model' },
      { label: 'Tableau comparatif des modèles mobiles', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini : modèle le plus intelligent', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B : choix équilibré', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B : option légère pour anciens téléphones', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B : le plus rapide en tokens par seconde', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B : meilleur modèle mobile multilingue', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B : modèle 3B fiable et polyvalent', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3 et Gemma 3n : les nouveaux petits modèles', anchor: '#newer-models' },
      { label: 'Gemma 4, Qwen3.5, Granite 4.2 et Ministral 3 : les plus récents petits modèles', anchor: '#latest-small-models' },
      { label: 'Quantisation mobile : Q4_K_M comme standard', anchor: '#quantization' },
      { label: 'Tailles de téléchargement des modèles en Mo', anchor: '#download-sizes' },
      { label: 'Verdict par gamme : haut de gamme vs milieu de gamme vs entrée de gamme', anchor: '#per-tier-verdict' },
      { label: 'Meilleurs téléphones pour faire tourner des LLM locaux', anchor: '#best-phones' },
      { label: 'Multimodal sur téléphone : légendes d\'images et texte alternatif', anchor: '#on-device-vision' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini (3.8B) est le modèle compact le plus intelligent en 2026.** Optimal sur les téléphones haut de gamme avec 8 Go+ de RAM — ~13–18 tokens/sec sur iPhone 17 Pro, ~10–15 sur iPhone 16 Pro. Meilleur raisonnement par paramètre parmi tous les modèles sous 4B.',
          '**SmolLM 2 1.7B est le plus rapide des modèles de 1,7B à 4B sur chaque téléphone de référence ; Gemma 3 1B est encore plus rapide.** ~26–32 tok/sec sur iPhone 17 Pro, ~20–28 sur Galaxy S25 Ultra. Idéal quand la réactivité prime sur la profondeur de réponse.',
          '**Qwen3 1.7B est le meilleur modèle mobile multilingue.** Sa fiche de modèle annonce plus de 100 langues et dialectes sans les énumérer ; vérifiez donc votre langue avant de vous y fier. Premier choix pour la traduction et la rédaction en langues étrangères.',
          '**Gemma 3 4B est le choix équilibré par défaut.** Légèrement plus lent que Phi-4 Mini sur le même matériel, mais équivalent en chat et résumé. Idéal quand Phi-4 Mini n\'est pas disponible dans votre application.',
          '**Gemma 3 1B est l\'option légère pour les anciens téléphones.** Tient dans 4 Go de RAM (iPhone SE 3e génération, Android ancien). Raisonnement multi-étapes limité, mais produit des réponses cohérentes de 1–2 paragraphes plus rapidement que tout autre modèle sur matériel faible.',
          '**Llama 3.2 3B est le modèle 3B polyvalent le plus largement pris en charge.** Meilleur support du tool calling parmi les six, compatibilité applicative la plus large, plus grand écosystème de fine-tunes communautaires. Légèrement derrière Phi-4 Mini en qualité brute mais plus fiable dans les cas limites.',
          '**Q4_K_M est la quantisation mobile standard en 2026.** Préserve ~95 % de la qualité originale à un quart de la taille du fichier. Utilisez Q5_K_M ou Q6_K uniquement sur les téléphones à 12 Go+ de RAM et si l\'application le supporte.',
          '**Le meilleur téléphone pour l\'IA locale se choisit d\'abord à la RAM, ensuite à la puce.** 8 Go de RAM est le minimum pratique pour les modèles 3B–4B ; 12 Go (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) ajoute de la marge pour Q5_K_M. Une génération prolongée fait chauffer le téléphone : pour les longues sessions, la solution est un modèle plus petit, pas un plus grand.',
          '**Parmi les six, seul Gemma 3 4B accepte les images.** Les cinq autres sont limités au texte. SmolLM 3 (3B) et Gemma 3n (E2B/E4B) sont des modèles récents à connaître, mais ils ne figurent pas dans le comparatif faute de chiffres de vitesse vérifiés sur appareil.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Modèles comparés :** Phi-4 Mini 3.8B, Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B (tous en Q4_K_M GGUF).',
          '**Appareils de référence :** iPhone 17 Pro (A19 Pro), iPhone 16 Pro (A18 Pro, 8 Go), Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G4), OnePlus 13 (Snapdragon 8 Elite). Les chiffres de vitesse de cette page sont des estimations indicatives, pas des mesures réalisées par PromptQuorum ; la vitesse réelle varie selon l\'application, le runtime, la quantisation, la température du téléphone et les réglages.',
          '**Moteurs d\'inférence :** llama.cpp via PocketPal AI (par défaut), MLC LLM via MLC Chat (accéléré Metal sur iPhone), Ollama via Termux (Android).',
          '**Empreinte mémoire (Q4_K_M) :** Phi-4 Mini ~2.7 Go, Gemma 3 4B ~2.9 Go, Llama 3.2 3B ~2.2 Go, Qwen3 1.7B ~1.1 Go, SmolLM 2 1.7B ~1.1 Go, Gemma 3 1B ~720 Mo.',
          '**RAM minimale (active) :** 6 Go pour les modèles 1.7B ; 8 Go pour les modèles 3B–4B ; 4 Go uniquement pour Gemma 3 1B.',
          '**Tokens/sec les plus rapides sur iPhone 17 Pro :** Gemma 3 1B ~35–45, SmolLM 2 ~26–32, Qwen3 ~24–32, Llama 3.2 3B ~16–22, Phi-4 Mini ~13–18, Gemma 3 4B ~10–13.',
          '**Source de quantisation :** les six disponibles en Q4_K_M GGUF sur Hugging Face et via PocketPal AI / MLC Chat / LM Studio.',
          '**Taille de téléchargement (Q4_K_M, Mo) :** Gemma 3 1B ~720, Qwen3 1.7B ~1 100, SmolLM 2 ~1 100, Llama 3.2 3B ~2 200, Phi-4 Mini ~2 700, Gemma 3 4B ~2 900 — voir le tableau des tailles ci-dessous.',
          '**Modèles récents hors du comparatif de vitesse :** SmolLM 3 (3B, Hugging Face, juillet 2025) et Gemma 3n (E2B / E4B, Google). Entrée image : Gemma 3 4B uniquement parmi les six.',
          '**Plus récents petits modèles (bibliothèque Ollama, non testés par PromptQuorum) :** Gemma 4 E2B/E4B (dès 4.6 / 6.6 Go), Qwen3.5 0.8B/2B/4B (dès 1.2 / 2.7 / 3.3 Go), Granite 4.2 3B (2.2 Go), Ministral 3 3B (3.0 Go).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: 'Quel modèle mobile choisir ?',
        content:
          '**Pour la plupart des téléphones haut de gamme (iPhone 16 Pro / 17 Pro, Galaxy S25 Ultra, OnePlus 13), choisissez Phi-4 Mini (3.8B Q4_K_M).** C\'est le modèle le plus intelligent sous 4B et il fonctionne à une vitesse conversationnelle utilisable. Optez pour un autre modèle uniquement si vous avez un besoin spécifique qu\'il ne couvre pas — vitesse (SmolLM 2), multilingue (Qwen3) ou compatibilité avec un ancien téléphone (Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini pour les téléphones haut de gamme à 8 Go+ (le plus intelligent), SmolLM 2 1.7B pour la vitesse, Qwen3 1.7B pour le multilingue, Gemma 3 1B pour les téléphones à 4 Go, Llama 3.2 3B pour le tool calling, et Gemma 3 4B comme choix équilibré par défaut.',
          },
          {
            type: 'plain-terms',
            text: 'Il n\'existe pas de meilleur modèle mobile universel — le bon choix dépend de votre téléphone et de votre usage. Si votre smartphone date de moins de deux ans et dispose de 8 Go ou plus de RAM, installez Phi-4 Mini. Si vous chattez principalement dans une langue autre que l\'anglais, installez Qwen3. Si vous voulez des réponses plus rapides, même au prix d\'un peu de qualité, installez SmolLM 2. Si votre téléphone est ancien ou ne dispose que de 4 Go de RAM, installez Gemma 3 1B.',
          },
        ],
        decisionBlock: {
          title: 'Décision : quel modèle mobile ?',
          localIf: [
            'Téléphone haut de gamme avec 8 Go+ de RAM (iPhone 16 Pro/17 Pro, Galaxy S25 Ultra, OnePlus 13) → Phi-4 Mini 3.8B',
            'Besoin de réponses rapides avec un modèle plus grand que 1B → SmolLM 2 1.7B',
            'Usage non-anglophone (traduction, chat multilingue) → Qwen3 1.7B',
            'Besoin de large compatibilité applicative, tool calling ou RAG → Llama 3.2 3B',
            'Ancien téléphone avec 4 Go de RAM → Gemma 3 1B',
            'Phi-4 Mini indisponible dans votre application, besoin de qualité 4B → Gemma 3 4B',
          ],
          cloudIf: [
            'Raisonnement multi-étapes, génération de code complexe ou analyse de longs documents → cloud ou connexion distante à une machine domestique sous 70B+',
            'OCR dense ou analyse d\'images exigeant une grande précision → applications cloud ; les légendes d\'images simples peuvent tourner sur l\'appareil avec Gemma 3 4B (voir Multimodal sur téléphone ci-dessous)',
            'Rédaction créative longue nécessitant une cohérence sur 3 000+ tokens → cloud ou 8B+ sur ordinateur de bureau',
          ],
          quick: [
            'Choix par défaut pour la plupart : Phi-4 Mini 3.8B',
            'Le plus rapide des modèles de 1,7B à 4B : SmolLM 2 1.7B',
            'Meilleur multilingue : Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'En cas de doute, commencez par Phi-4 Mini sur un téléphone haut de gamme ou SmolLM 2 1.7B sur un appareil milieu de gamme — les deux se téléchargent en moins de 5 minutes avec une connexion rapide et sont réversibles. Testez une invite réelle (un e-mail à résumer, une vraie question). Si la qualité est acceptable, vous avez votre modèle par défaut. Sinon, changez en 30 secondes via PocketPal AI ou LM Studio.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-fr.svg',
        imageCaption: 'Guide de sélection en 4 étapes pour les LLM mobiles : vérifier la RAM, choisir la gamme (4 Go à 8 Go+), choisir l\'usage (vitesse, multilingue ou qualité), puis installer le fichier Q4_K_M GGUF via PocketPal AI ou LM Studio.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif des modèles mobiles',
        content:
          '**Le tableau à quatre colonnes ci-dessous est la couche d\'extraction rapide — choisissez une ligne par gamme d\'appareil ou cas d\'usage.** Les chiffres de tokens/sec sont des estimations indicatives (pas des mesures de PromptQuorum) qui supposent une quantisation Q4_K_M sur iPhone 17 Pro avec PocketPal AI (llama.cpp). Ces valeurs sont 15–25 % inférieures sur iPhone 16 Pro et environ 10–20 % inférieures sur Galaxy S25 Ultra avec MLC Chat ou Termux+Ollama.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini est le plus intelligent, SmolLM 2 1.7B le plus rapide des 1,7B à 4B, Qwen3 1.7B le meilleur multilingue, Gemma 3 1B le plus petit viable, Llama 3.2 3B le meilleur 3B polyvalent, et Gemma 3 4B le choix équilibré par défaut.',
          },
          {
            type: 'plain-terms',
            text: 'Lisez ce tableau de haut en bas par ordre de taille, ou allez directement à la ligne correspondant à votre gamme d\'appareil. La colonne « Idéal pour » indique ce que le modèle optimise — choisissez la ligne dont la force vous importe le plus.',
          },
        ],
        columns: ['Modèle', 'Taille', 'Tokens/sec (17 Pro)', 'Idéal pour'],
        rows: [
          { 'Modèle': 'Phi-4 Mini', 'Taille': '3.8B', 'Tokens/sec (17 Pro)': '~13–18', 'Idéal pour': 'Modèle compact le plus intelligent — choix par défaut haut de gamme' },
          { 'Modèle': 'Gemma 3 4B', 'Taille': '4B', 'Tokens/sec (17 Pro)': '~10–13', 'Idéal pour': 'Choix équilibré quand Phi-4 Mini est indisponible' },
          { 'Modèle': 'Gemma 3 1B', 'Taille': '1B', 'Tokens/sec (17 Pro)': '~35–45', 'Idéal pour': 'Anciens téléphones (4 Go de RAM)' },
          { 'Modèle': 'SmolLM 2', 'Taille': '1.7B', 'Tokens/sec (17 Pro)': '~26–32', 'Idéal pour': 'Le plus rapide des 1,7B à 4B, chat réactif' },
          { 'Modèle': 'Qwen3', 'Taille': '1.7B', 'Tokens/sec (17 Pro)': '~24–32', 'Idéal pour': 'Meilleur multilingue (plus de 100 langues)' },
          { 'Modèle': 'Llama 3.2', 'Taille': '3B', 'Tokens/sec (17 Pro)': '~16–22', 'Idéal pour': 'Meilleure option 3B, tool calling, RAG' },
        ],
        note:
          '**Note sur le compromis vitesse-qualité :** les tokens/sec évoluent inversement au nombre de paramètres sur la même puce — un modèle 1B est environ 2,5–3× plus rapide qu\'un modèle 3.8B sur matériel identique. La qualité augmente avec les paramètres mais pas linéairement : la qualité de raisonnement de Phi-4 Mini (3.8B) est plus proche d\'un modèle 7B que d\'un 1.7B grâce au mix de données d\'entraînement de Microsoft.',
        callouts: [
          {
            type: 'tip',
            text: 'Les tokens/sec de l\'iPhone 16 Pro sont environ 15–25 % inférieurs à ceux de l\'iPhone 17 Pro pour chaque modèle — différence entre les puces A18 Pro et A19 Pro. Le Galaxy S25 Ultra (Snapdragon 8 Elite) est environ 10–20 % sous l\'iPhone 17 Pro sur le même Q4_K_M GGUF, principalement parce que Termux+Ollama sur Android n\'exploite pas encore le NPU Hexagon de Snapdragon comme MLC Chat exploite Apple Metal.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-fr.webp',
        imageCaption: 'Six modèles LLM mobiles comparés en Q4_K_M, avec des vitesses indicatives pour iPhone 17 Pro : Phi-4 Mini (3.8B, ~13–18 tok/sec) est le plus intelligent ; SmolLM 2 (1.7B, ~26–32 tok/sec) est le plus rapide des 1,7B à 4B ; Qwen3 (1.7B) est le meilleur multilingue ; Gemma 3 1B (~35–45 tok/sec) fonctionne sur 4 Go de RAM.',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini : modèle le plus intelligent',
        content:
          '**Phi-4 Mini (3.8B paramètres, Microsoft, février 2025) est le modèle le plus intelligent sous 4B en 2026 grâce à un mix de données d\'entraînement optimisé pour le raisonnement.** Il surpasse Gemma 3 4B et Llama 3.2 3B sur les tâches chain-of-thought malgré une taille similaire. Utilisez-le par défaut sur tout téléphone disposant de 8 Go+ de RAM.',
        items: [
          '**Paramètres et entraînement :** 3.8B paramètres ; entraîné sur un mix Microsoft combinant textes web de haute qualité, chaînes de raisonnement synthétiques et contenu académique. Architecture Transformer avec grouped-query attention.',
          '**Empreinte mémoire :** ~2.7 Go en Q4_K_M, ~3.5 Go en Q5_K_M. S\'intègre confortablement sur iPhone 16 Pro / 17 Pro (8 Go) et Galaxy S25 Ultra (12 Go).',
          '**Vitesse (tokens/sec) :** iPhone 17 Pro ~13–18, iPhone 16 Pro ~10–15, Galaxy S25 Ultra ~10–15 (Termux+Ollama), iPhone 14 Pro ~6–10 (lent mais fonctionnel).',
          '**Points forts qualité :** raisonnement chain-of-thought, résumé, Q&A factuel, génération de code basique. Surpasse les modèles open source de taille similaire sur les benchmarks standard (MMLU, GSM8K).',
          '**Points faibles qualité :** connaissances du monde moins larges que Llama 3.2 3B ; rédaction créative plus courte que Gemma 3 4B ; multilingue plus faible que Qwen3 1.7B hors anglais.',
          '**Idéal pour :** utilisateurs disposant d\'un téléphone haut de gamme qui souhaitent le meilleur modèle par défaut pour le chat, le résumé et le raisonnement en anglais.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Mini bénéficie d\'un prompt système invitant explicitement au raisonnement étape par étape (« Réfléchissez soigneusement avant de répondre »). Les données d\'entraînement étant riches en chaînes de raisonnement, ce style de prompt produit systématiquement de meilleures réponses. Pour le chat rapide, aucun prompt système n\'est nécessaire.',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B : choix équilibré',
        content:
          '**Gemma 3 4B (Google DeepMind, 2025) est le choix équilibré par défaut quand Phi-4 Mini n\'est pas disponible dans votre application ou si vous préférez le mix de données Google.** Légèrement plus lent que Phi-4 Mini sur matériel identique, mais équivalent en chat et résumé, avec une couverture du langage naturel plus large.',
        items: [
          '**Paramètres et entraînement :** 4B paramètres ; entraîné sur le mix Google de textes web, code et données multilingues. Même famille d\'architecture que Gemma 2 avec un contexte étendu.',
          '**Empreinte mémoire :** ~2.9 Go en Q4_K_M, ~3.7 Go en Q5_K_M. Convient aux téléphones 8 Go+ ; à l\'étroit sur les 6 Go.',
          '**Vitesse (tokens/sec) :** iPhone 17 Pro ~10–13, iPhone 16 Pro ~7–10, Galaxy S25 Ultra ~7–10 (légèrement plus lent que Phi-4 Mini malgré une taille similaire).',
          '**Points forts qualité :** ton conversationnel naturel, résumé solide, connaissances du monde plus larges que Phi-4 Mini, multilingue correct.',
          '**Points faibles qualité :** raisonnement chain-of-thought plus faible que Phi-4 Mini ; tokens/sec plus lents ; pas toujours le premier modèle ajouté aux applications mobiles.',
          '**Idéal pour :** utilisateurs haut de gamme souhaitant une alternative Google à Phi-4 Mini pour le chat quotidien, le résumé et la rédaction courte.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4B utilise un chat template différent de Phi-4 Mini — vérifiez que votre application utilise le bon template Gemma (avec les marqueurs `<start_of_turn>`). Un mauvais template produit une sortie cassée ou répétitive. PocketPal AI, MLC Chat et LM Studio le détectent automatiquement ; LLM Farm nécessite une sélection manuelle du template Gemma dans les paramètres du modèle.',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B : option légère pour anciens téléphones',
        content:
          '**Gemma 3 1B (Google DeepMind, 2025) est le plus petit modèle mobile viable en 2026 — ~720 Mo en Q4_K_M et fonctionne sur les téléphones à 4 Go.** La qualité se limite à des réponses courtes et cohérentes (1–2 paragraphes), mais avec ~720 Mo, c\'est le seul des six modèles de ce guide sous 1 Go en Q4_K_M, d\'où son choix pour le matériel faible.',
        items: [
          '**Paramètres et entraînement :** 1B paramètres ; même architecture Gemma 3 que le 4B mais avec moins de compute d\'entraînement. Conçu pour une inférence efficace sur appareils edge.',
          '**Empreinte mémoire :** ~720 Mo en Q4_K_M, ~900 Mo en Q5_K_M. Fonctionne sur iPhone SE 3e génération, iPhone 12/13, Android ancien (4 Go de RAM minimum).',
          '**Vitesse (tokens/sec) :** iPhone 17 Pro ~35–45, iPhone 16 Pro ~28–38, iPhone 14 ~20–28, ancien Android (4 Go) ~10–15. Modèle le plus rapide de cette sélection sur chaque appareil.',
          '**Points forts qualité :** vitesse, faible empreinte mémoire, réponses courtes cohérentes, faible consommation batterie.',
          '**Points faibles qualité :** raisonnement multi-étapes faible, erreurs factuelles fréquentes sur les sujets de niche, répétitions sur les longues générations (>500 tokens).',
          '**Idéal pour :** utilisateurs disposant de téléphones sous le seuil des 6 Go de RAM, ou toute personne optimisant pour l\'autonomie sur de longs trajets.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Utilisez Gemma 3 1B pour des tâches courtes et ciblées — résumés en une phrase, brouillons d\'un paragraphe, définitions rapides, traduction simple entre paires de langues courantes. Évitez les explications multi-paragraphes et le raisonnement multi-étapes.',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B : le plus rapide en tokens par seconde',
        content:
          '**SmolLM 2 1.7B (Hugging Face, 2024) est le plus rapide des modèles de 1,7B à 4B de cette sélection sur chaque téléphone de référence (Gemma 3 1B est plus rapide).** ~26–32 tok/sec sur iPhone 17 Pro et ~20–28 sur Galaxy S25 Ultra. Idéal quand la réactivité prime sur la profondeur de réponse.',
        items: [
          '**Paramètres et entraînement :** 1.7B paramètres ; entraîné sur un mix Hugging Face optimisé pour l\'efficacité des petits modèles. Architecture conçue pour une inférence à faible latence.',
          '**Empreinte mémoire :** ~1.1 Go en Q4_K_M. Convient à tout téléphone avec 6 Go+ de RAM avec une large marge pour l\'OS.',
          '**Vitesse (tokens/sec) :** iPhone 17 Pro ~26–32, iPhone 16 Pro ~22–28, Galaxy S25 Ultra ~20–28, iPhone 14 Pro ~15–22. Environ 2× plus rapide que Phi-4 Mini sur la même puce.',
          '**Points forts qualité :** réponses conversationnelles réactives, Q&A simple, continuation de type autocomplétion, rédaction en anglais.',
          '**Points faibles qualité :** raisonnement plus faible que Phi-4 Mini, connaissances plus limitées que Llama 3.2 3B, multilingue plus faible que Qwen3 1.7B, hallucinations occasionnelles.',
          '**Idéal pour :** appareils milieu de gamme où la latence importe (autocomplétion de saisie, assistant vocal, chat en temps réel), ou anciens flagships où les grands modèles semblent lents.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7B est le meilleur choix pour un assistant vocal hors ligne sur mobile — voir [Créer un assistant vocal local sur votre téléphone](/fr/power-local-llm/voice-assistant-local-mobile-offline) pour le pipeline Whisper + LLM + TTS. Les tokens/sec élevés maintiennent le temps de réponse vocale sous le seuil perceptif de ~1.5 seconde.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-fr.webp',
        imageCaption: 'Comparaison indicative des tokens/sec pour 6 modèles LLM mobiles en Q4_K_M (appareils de référence, non mesurés par PromptQuorum) : Gemma 3 1B (~35–45 sur iPhone 17 Pro) et SmolLM 2 1.7B (~26–32) mènent en vitesse ; Phi-4 Mini (~13–18) et Gemma 3 4B (~10–13) sont plus lents mais plus intelligents.',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B : meilleur modèle mobile multilingue',
        content:
          '**Qwen3 1.7B (Alibaba, 2025) est le meilleur modèle mobile multilingue en 2026 — sa fiche de modèle annonce plus de 100 langues et dialectes, sans les énumérer.** Premier choix pour la traduction, le chat non-anglophone et les usages de voyage.',
        items: [
          '**Paramètres et entraînement :** 1.7B paramètres ; entraîné sur le corpus multilingue d\'Alibaba avec une forte représentation des langues CJK, de l\'arabe et des principales langues européennes.',
          '**Empreinte mémoire :** ~1.1 Go en Q4_K_M. Convient à tout téléphone avec 6 Go+ de RAM.',
          '**Vitesse (tokens/sec) :** iPhone 17 Pro ~24–32, iPhone 16 Pro ~20–28, Galaxy S25 Ultra ~18–26, iPhone 14 Pro ~14–20. Vitesse comparable à SmolLM 2.',
          '**Points forts qualité :** sa fiche de modèle annonce plus de 100 langues et dialectes ainsi qu\'un bon suivi d\'instructions multilingues et de bonnes capacités de traduction. Ce guide ne présente aucune comparaison de qualité mesurée avec Phi-4 Mini ou Llama 3.2.',
          '**Points faibles qualité :** raisonnement en anglais seul légèrement plus faible que Phi-4 Mini, rédaction créative plus courte que Gemma 3 4B, tool calling plus faible que Llama 3.2 3B.',
          '**Idéal pour :** utilisateurs non-anglophones (notamment francophones, sinophones, japonophones, hispanophones), voyageurs nécessitant une traduction hors ligne, développeurs d\'applications mobiles multilingues.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour la traduction en une seule passe entre deux langues précises, ce guide retient Qwen3 1.7B, car sa fiche de modèle cite la traduction parmi ses points forts. Ce guide ne l\'a pas mesuré face à Phi-4 Mini ou à des modèles plus grands ; testez donc les deux avec vos propres textes. La règle : vérifiez que votre langue principale est prise en charge plutôt que de choisir le modèle qui a le plus de paramètres.',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B : modèle 3B fiable et polyvalent',
        content:
          '**Llama 3.2 3B (Meta, 2024) est le modèle 3B le plus largement pris en charge en 2026 — compatibilité applicative la plus large, meilleur support du tool calling parmi les six, et plus grand écosystème de fine-tunes communautaires.** Légèrement derrière Phi-4 Mini en qualité brute mais plus fiable dans les cas limites.',
        items: [
          '**Paramètres et entraînement :** 3B paramètres ; entraîné sur le large corpus de préentraînement de Meta avec instruction-tuning pour le chat et l\'utilisation d\'outils. Même architecture Llama 3 que les versions 8B et 70B.',
          '**Empreinte mémoire :** ~2.2 Go en Q4_K_M, ~2.8 Go en Q5_K_M. Convient aux téléphones 8 Go+ ; fonctionne sur les 6 Go si les autres applications sont fermées.',
          '**Vitesse (tokens/sec) :** iPhone 17 Pro ~16–22, iPhone 16 Pro ~12–18, Galaxy S25 Ultra ~12–18, iPhone 14 Pro ~7–11.',
          '**Points forts qualité :** connaissances larges, support robuste du tool calling et function calling (meilleur parmi les modèles sous 4B), comportement de chat fiable, écosystème mature de fine-tunes spécialisés.',
          '**Points faibles qualité :** raisonnement chain-of-thought plus faible que Phi-4 Mini, scores MMLU légèrement inférieurs à taille similaire, ton conversationnel moins naturel que Gemma 3 4B.',
          '**Idéal pour :** applications mobiles nécessitant du tool calling ou function calling (RAG sur documents locaux, workflows d\'agents on-device), ou utilisateurs souhaitant la plus grande bibliothèque de fine-tunes.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour les workflows d\'agents on-device, ce guide retient Llama 3.2 3B : la [bibliothèque Ollama](https://ollama.com/library/llama3.2) l\'étiquette pour les outils et cite l\'usage d\'outils parmi ses tâches — voir [Agents IA locaux avec MCP 2026](/fr/power-local-llm/local-ai-agents-with-mcp). Phi-4 Mini et SmolLM 2 peuvent aussi faire du tool calling ; ce guide ne présente aucune comparaison mesurée de fiabilité.',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3 et Gemma 3n : les nouveaux petits modèles',
        content:
          '**SmolLM 3 (Hugging Face, juillet 2025) et Gemma 3n (Google) sont les deux petits modèles récents sur lesquels les lecteurs posent le plus de questions. Aucun des deux ne figure dans le comparatif de vitesse des six modèles ci-dessus, car aucun chiffre vérifié de tokens/sec sur appareil n\'existe pour eux à la date de publication.** Il n\'existe pas de SmolLM 4 à la date de dernière mise à jour de cette page : Hugging Face n\'en avait pas publié, et SmolLM 3 était la génération la plus récente de la famille SmolLM.',
        items: [
          '**SmolLM 3 (3B) :** un modèle de 3 milliards de paramètres entraîné sur environ 11 billions de tokens, avec un mode réflexion et un mode sans réflexion. Il a été entraîné avec un contexte de 64k et peut aller jusqu\'à 128k à l\'inférence grâce à l\'extrapolation YaRN. Langues officiellement prises en charge : anglais, français, espagnol, allemand, italien et portugais. Hugging Face le présente comme compétitif face aux Qwen3 4B et Gemma 3 4B, plus grands, sur ses benchmarks de modèle de base, tout en précisant que Qwen3 4B obtient en général le meilleur score.',
          '**SmolLM 3 sur téléphone :** avec 3B paramètres, il appartient à la classe de taille de Llama 3.2 3B ; attendez-vous donc à un fichier Q4_K_M d\'environ 2 Go et à la gamme à 8 Go de RAM du tableau par gamme. Il s\'agit d\'une estimation à partir du nombre de paramètres, pas d\'une mesure.',
          '**Gemma 3n (E2B et E4B) :** le « E » signifie paramètres effectifs. E2B charge plus de 5 milliards de paramètres bruts mais, grâce au saut de paramètres et à la mise en cache des embeddings par couche, peut fonctionner avec une charge mémoire d\'un peu moins de 2 milliards (1.91B). Gemma 3n accepte du texte, des images et de l\'audio en entrée, a été entraîné sur plus de 140 langues et dispose d\'une fenêtre de contexte de 32K tokens.',
          '**Lequel choisir :** SmolLM 3 si vous voulez un modèle 3B à mode réflexion pour l\'anglais ou une grande langue européenne. Gemma 3n si votre application gère l\'entrée image ou audio. Sinon, les six modèles ci-dessus restent le choix éprouvé par défaut. Google a depuis publié Gemma 4 E2B/E4B pour le même usage ; voir la section suivante.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Jugez tout nouveau petit modèle d\'abord à sa RAM, ensuite à sa vitesse. Trouvez la taille de son fichier Q4_K_M, comparez-la au tableau par gamme, et ne lisez les benchmarks qu\'ensuite. Le support applicatif retarde aussi les sorties de modèles — si un modèle manque dans la liste de votre application, chargez manuellement le GGUF depuis Hugging Face.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4, Qwen3.5, Granite 4.2 et Ministral 3 : les plus récents petits modèles',
        content:
          '**Quatre familles récentes de petits modèles peuvent tourner sur smartphone et sur portable : Gemma 4 (E2B, E4B), Qwen3.5 (0.8B, 2B, 4B), Granite 4.2 (3B) et Ministral 3 (3B). PromptQuorum n\'en a testé aucune, et aucune ne figure dans la comparaison de vitesse des six modèles, faute de chiffres de tokens/s vérifiés sur l\'appareil.** Le tableau reprend ce que publient les éditeurs et la bibliothèque Ollama, afin que vous puissiez comparer la taille de téléchargement à la RAM de votre téléphone.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B, Qwen3.5 0.8B/2B/4B, Granite 4.2 3B et Ministral 3 3B sont les plus récents petits modèles susceptibles de tourner sur un téléphone ; les quatre familles annoncent une licence Apache 2.0, et PromptQuorum n\'en a testé aucune.',
          },
          {
            type: 'plain-terms',
            text: 'Ces modèles sont plus récents que les six de la comparaison, il n\'existe donc pas de chiffres de vitesse vérifiés sur téléphone. Ce que vous pouvez vérifier dès aujourd\'hui, c\'est la taille de téléchargement, qui correspond à peu près à la RAM nécessaire. Comparez d\'abord la taille du fichier à la RAM de votre téléphone, puis testez un modèle à la fois dans votre propre application.',
          },
        ],
        items: [
          '**Gemma 4 (Google) :** l\'annonce de lancement présente les modèles Effective 2B (E2B) et Effective 4B (E4B), conçus pour les téléphones et autres appareils embarqués, avec entrée image et audio, une fenêtre de contexte de 128K et une licence Apache 2.0. Google les décrit par les paramètres effectifs actifs pendant l\'inférence ; les téléchargements Ollama sont plus gros que ce chiffre ne le laisse penser, comparez donc à votre RAM la taille du fichier, pas le nom.',
          '**Qwen3.5 (Alibaba Qwen) :** nativement multimodal (texte et image), avec 201 langues et dialectes selon la fiche du modèle et une fenêtre de contexte de 256K selon Ollama. La fiche précise que, vu leur nombre de paramètres, les petits modèles sont destinés au prototypage, au fine-tuning pour une tâche précise et à d\'autres usages de recherche ou de développement.',
          '**Granite 4.2 3B (IBM) :** un modèle de 3B uniquement texte, avec mode de réflexion intégré, 128K de contexte natif et une licence Apache 2.0. La fiche liste 12 langues testées, dont l\'anglais, l\'allemand, l\'espagnol, le français, le japonais, le portugais, l\'arabe, le coréen et le chinois. Dans Ollama, utilisez `granite4.2:3b` ; le tag simple `granite4` désigne l\'ancienne famille Granite 4.0.',
          '**Ministral 3 3B (Mistral AI) :** un modèle de langage de 3.4B plus un encodeur de vision de 0.4B, avec entrée image, une fenêtre de contexte de 256K et une licence Apache 2.0. La fiche liste l\'anglais, le français, l\'espagnol, l\'allemand, l\'italien, le portugais, le néerlandais, le chinois, le japonais, le coréen et l\'arabe.',
          '**Compatibilité avec votre téléphone :** aucun d\'eux ne figure dans le tableau par palier ci-dessus. D\'après la seule taille de fichier, Qwen3.5 0.8B (environ 1.2 Go) relève du palier de 6 Go de RAM, et les téléchargements de 2.2 Go à 3.3 Go (Granite 4.2 3B, Qwen3.5 2B et 4B, Ministral 3 3B) du palier de 8 Go de RAM. Gemma 4 E2B (dès 4.6 Go) et E4B (dès 6.6 Go) laissent peu de marge sur un téléphone de 8 Go ; les téléphones de 12 Go de RAM sont donc plus sûrs. Ce sont des estimations tirées de la taille des fichiers, pas des mesures.',
        ],
        columns: ['Modèle', 'Tailles', 'Contexte', 'Entrée', 'Licence', 'Téléchargement Ollama'],
        rows: [
          { 'Modèle': 'Gemma 4', 'Tailles': 'E2B, E4B (aussi 12B, 26B, 31B)', 'Contexte': '128K (E2B, E4B)', 'Entrée': 'Texte, image, audio (E2B, E4B)', 'Licence': 'Apache 2.0', 'Téléchargement Ollama': 'e2b dès 4.6 Go, e4b dès 6.6 Go' },
          { 'Modèle': 'Qwen3.5', 'Tailles': '0.8B, 2B, 4B (aussi de 9B à 122B)', 'Contexte': '256K', 'Entrée': 'Texte, image', 'Licence': 'Apache 2.0', 'Téléchargement Ollama': '0.8b dès 1.2 Go, 2b dès 2.7 Go, 4b dès 3.3 Go' },
          { 'Modèle': 'Granite 4.2', 'Tailles': '3B (aussi 8B, 30B)', 'Contexte': '128K', 'Entrée': 'Texte', 'Licence': 'Apache 2.0', 'Téléchargement Ollama': '3b : 2.2 Go' },
          { 'Modèle': 'Ministral 3', 'Tailles': '3B (aussi 8B, 14B)', 'Contexte': '256K', 'Entrée': 'Texte, image', 'Licence': 'Apache 2.0', 'Téléchargement Ollama': '3b : 3.0 Go' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les tailles du tableau correspondent à la plus petite taille qu\'Ollama liste pour chaque tag court, comme e2b ou 2b ; des tags quantifiés nommés séparément peuvent être plus petits. Les modèles avec entrée image ou audio peuvent être plus gros qu\'un modèle texte seul du même nombre de paramètres ; vérifiez donc toujours la taille du fichier avant de télécharger.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'Quantisation mobile : Q4_K_M comme standard',
        content:
          '**Q4_K_M est la quantisation standard pour l\'inférence LLM mobile en 2026 — préserve ~95 % de la qualité originale à un quart de la taille du fichier.** Utilisez Q5_K_M ou Q6_K uniquement sur les téléphones à 12 Go+ de RAM (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) où la mémoire supplémentaire est réellement disponible.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M est le standard mobile — ~95 % de qualité à un quart de la taille. Q5_K_M / Q6_K ne valent le coup que sur les téléphones à 12 Go+ de RAM.',
          },
          {
            type: 'plain-terms',
            text: 'Les modèles sur Hugging Face sont publiés en pleine précision (chaque paramètre stocké sur 16 bits). Sur téléphone, vous téléchargez une version quantisée où chaque paramètre est compressé sur 4 bits — le fichier est quatre fois plus petit et l\'inférence environ quatre fois plus rapide, avec un léger coût en qualité. Q4_K_M est la variante sur laquelle la communauté s\'est accordée en 2026 comme le bon équilibre pour smartphones.',
          },
        ],
        items: [
          '**Q4_K_M (recommandé par défaut) :** quantisation 4 bits avec K-quants et précision mixte « M ». ~95 % de la qualité originale. Standard mobile en 2026. Les six modèles disponibles dans ce format sur Hugging Face.',
          '**Q5_K_M (pour téléphones 12 Go+) :** quantisation 5 bits. ~98 % de la qualité originale. Fichiers ~25 % plus grands. Vaut le coup sur iPhone 17 Pro / Pro Max (12 Go) ou Galaxy S25 Ultra (12 Go) pour Phi-4 Mini et Llama 3.2 3B.',
          '**Q6_K (rarement nécessaire) :** quantisation 6 bits. ~99 % de la qualité originale. Fichiers ~50 % plus grands. Uniquement pour les téléphones riches en mémoire sur des modèles où chaque point de qualité compte.',
          '**Q8_0 (à éviter sur mobile) :** quantisation 8 bits. ~99.5 % de la qualité originale. Environ 2× la taille de Q4_K_M. Le surcoût en RAM ne se justifie pas sur smartphone.',
          '**Q3_K_M / Q2_K (uniquement pour appareils très contraints) :** quantisation 3 bits et 2 bits. La qualité chute à ~85–90 %. À utiliser seulement si Gemma 3 1B en Q4_K_M ne tient pas encore (rare en 2026).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ne téléchargez pas le même modèle en plusieurs quantisations pour « tester laquelle est meilleure ». Les différences de qualité entre Q4_K_M et Q5_K_M sont réelles mais faibles, et vous gaspillerez 5+ Go de stockage. Choisissez Q4_K_M, utilisez-le une semaine en conditions réelles, et passez à Q5_K_M uniquement si vous avez des preuves concrètes que la qualité est insuffisante.',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-fr.svg',
        imageCaption: 'Niveaux de quantisation GGUF pour mobile : Q4_K_M est le standard pour les téléphones à 6 Go+ (~95 % de qualité, environ 0,3× la taille du fichier FP16) ; Q5_K_M et Q6_K uniquement pour 12 Go+ ; Q8_0 réservé au bureau ; Q3_K_M en dernier recours pour 4 Go.',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'Tailles de téléchargement des modèles en Mo',
        content:
          '**En Q4_K_M, les six modèles vont de ~720 Mo (Gemma 3 1B) à ~2 900 Mo (Gemma 3 4B).** Prévoyez environ 500 Mo de RAM supplémentaires pour le surcoût d\'inférence en plus de la taille du fichier, et gardez au moins 3 Go de stockage libre par modèle 3B–4B que vous comptez conserver.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tailles des fichiers Q4_K_M : Gemma 3 1B ~720 Mo, Qwen3 1.7B et SmolLM 2 ~1 100 Mo, Llama 3.2 3B ~2 200 Mo, Phi-4 Mini ~2 700 Mo, Gemma 3 4B ~2 900 Mo.',
          },
          {
            type: 'plain-terms',
            text: 'Le fichier que vous téléchargez correspond aussi à peu près à la RAM que le modèle occupe pendant son exécution, plus un petit surcoût. C\'est pourquoi la taille du fichier, et non le nombre de paramètres, est le chiffre à comparer à votre téléphone. Si le modèle et le système d\'exploitation ne tiennent pas ensemble dans votre RAM, le téléphone fermera le modèle en pleine réponse.',
          },
        ],
        columns: ['Modèle', 'Taille Q4_K_M (Mo)', 'RAM minimale du téléphone', 'Rapport taille/qualité'],
        rows: [
          { 'Modèle': 'Gemma 3 1B', 'Taille Q4_K_M (Mo)': '~720', 'RAM minimale du téléphone': '4 Go', 'Rapport taille/qualité': 'Plus petit modèle viable ; réponses courtes uniquement' },
          { 'Modèle': 'Qwen3 1.7B', 'Taille Q4_K_M (Mo)': '~1 100', 'RAM minimale du téléphone': '6 Go', 'Rapport taille/qualité': 'Meilleure sortie multilingue par Mo' },
          { 'Modèle': 'SmolLM 2 1.7B', 'Taille Q4_K_M (Mo)': '~1 100', 'RAM minimale du téléphone': '6 Go', 'Rapport taille/qualité': 'Réponses rapides ; raisonnement léger' },
          { 'Modèle': 'Llama 3.2 3B', 'Taille Q4_K_M (Mo)': '~2 200', 'RAM minimale du téléphone': '8 Go (6 Go est juste)', 'Rapport taille/qualité': 'Plus petit que les modèles 4B ; meilleur tool calling' },
          { 'Modèle': 'Phi-4 Mini', 'Taille Q4_K_M (Mo)': '~2 700', 'RAM minimale du téléphone': '8 Go', 'Rapport taille/qualité': 'Meilleur raisonnement par paramètre' },
          { 'Modèle': 'Gemma 3 4B', 'Taille Q4_K_M (Mo)': '~2 900', 'RAM minimale du téléphone': '8 Go', 'Rapport taille/qualité': 'Fichier le plus volumineux ; résumés naturels ; accepte les images' },
        ],
        note:
          '**Sur la précision par octet :** cet article ne rapporte aucun benchmark de précision propre, donc considérez la dernière colonne comme un repère qualitatif. Pour le résumé hors ligne, les modèles de 1.1 Go (Qwen3 1.7B, SmolLM 2) constituent le juste milieu efficace ; Phi-4 Mini est le plafond de qualité si vous pouvez consacrer 2.7 Go.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'Verdict par gamme : haut de gamme vs milieu de gamme vs entrée de gamme',
        content:
          '**La gamme du téléphone détermine le plafond de modèle — la génération de puce et la RAM comptent plus que la marque.** Un téléphone haut de gamme (8 Go+ de RAM, A18 Pro / A19 Pro / Snapdragon 8 Elite) supporte confortablement des modèles 3.8B–4B ; un milieu de gamme (6–8 Go de RAM, ancienne puce haut de gamme) supporte 1.7B–3B ; un entrée de gamme ou ancien (4–6 Go de RAM) supporte 1B–1.7B.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Téléphones haut de gamme (8 Go+) → Phi-4 Mini 3.8B ; milieu de gamme (6–8 Go) → SmolLM 2 1.7B ou Llama 3.2 3B ; entrée de gamme ou ancien (4–6 Go) → Gemma 3 1B (4 Go) ou Qwen3 1.7B (6 Go).',
          },
          {
            type: 'plain-terms',
            text: 'Adaptez le modèle à votre téléphone, pas à vos aspirations. Un modèle 3.8B sur un téléphone à 6 Go produit des pauses frustrantes de 3 secondes et des plantages. Un modèle 1B sur un haut de gamme laisse des capacités inexploitées. Choisissez le plus grand modèle que votre téléphone peut faire tourner confortablement avec l\'OS et au moins une autre application ouverte.',
          },
        ],
        columns: ['Gamme', 'Exemples', 'Modèle recommandé', 'Pourquoi'],
        rows: [
          { 'Gamme': 'Haut de gamme (8–16 Go RAM)', 'Exemples': 'iPhone 17 Pro / Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13, Galaxy S24 Ultra, Pixel 9 Pro, Pixel 9', 'Modèle recommandé': 'Phi-4 Mini (3.8B Q4_K_M)', 'Pourquoi': 'Modèle le plus intelligent que la puce supporte à vitesse utilisable' },
          { 'Gamme': 'Ancien haut de gamme (8 Go RAM)', 'Exemples': 'iPhone 15 Pro, iPhone 16', 'Modèle recommandé': 'Llama 3.2 3B ou Phi-4 Mini', 'Pourquoi': 'Llama 3.2 3B pour le tool calling ; Phi-4 Mini pour la qualité brute' },
          { 'Gamme': 'Milieu de gamme (6–8 Go RAM)', 'Exemples': 'iPhone 14 Pro, téléphones Snapdragon 8 Gen 2', 'Modèle recommandé': 'SmolLM 2 1.7B ou Qwen3 1.7B', 'Pourquoi': 'Vitesse réactive ; s\'intègre avec marge pour l\'OS' },
          { 'Gamme': 'Entrée de gamme / ancien (4–6 Go RAM)', 'Exemples': 'iPhone 14, Snapdragon série 7 milieu, ancien Android', 'Modèle recommandé': 'Gemma 3 1B (4 Go) ou Qwen3 1.7B (6 Go)', 'Pourquoi': 'Plus petits modèles viables produisant encore une sortie cohérente' },
          { 'Gamme': 'Très ancien (4 Go RAM)', 'Exemples': 'iPhone SE 3e génération, ancien Android 4 Go', 'Modèle recommandé': 'Gemma 3 1B', 'Pourquoi': 'Seul modèle qui tient ; raisonnement limité, tokens/sec rapides' },
          { 'Gamme': 'Non supporté (<4 Go)', 'Exemples': 'iPhone SE 2e génération, ancien Android', 'Modèle recommandé': 'Connexion distante à une machine domestique', 'Pourquoi': 'LLM on-device non pratique ; utiliser tablette/téléphone comme interface pour un serveur Ollama domestique' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour le choix d\'application, consultez les guides iPhone et Android — ils couvrent quelles applications exposent ces modèles sur chaque plateforme. La disponibilité applicative retarde parfois la disponibilité du modèle. Si un modèle est absent de la liste de votre application, il peut généralement être chargé manuellement en GGUF depuis Hugging Face.',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-fr.svg',
        imageCaption: 'Recommandations LLM mobile par gamme : haut de gamme (8–16 Go RAM) → Phi-4 Mini 3.8B ; ancien haut de gamme (8 Go) → Llama 3.2 3B ; milieu de gamme (6–8 Go) → SmolLM 2 1.7B ; entrée de gamme (6 Go) → Qwen3 1.7B ; très ancien (4 Go) → Gemma 3 1B.',
      },
      bestPhones: {
        id: 'best-phones',
        title: 'Meilleurs téléphones pour faire tourner des LLM locaux',
        content:
          '**Le meilleur téléphone pour l\'IA locale est celui qui offre le plus de RAM et la puce haut de gamme la plus récente.** D\'après les chiffres indicatifs de cet article, l\'iPhone 17 Pro (A19 Pro) est le plus rapide, le Galaxy S25 Ultra (Snapdragon 8 Elite) étant environ 10–20 % plus lent sur les mêmes fichiers Q4_K_M. La RAM détermine quels modèles tiennent ; la puce détermine leur vitesse.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choisissez un téléphone avec 8 Go+ de RAM pour les modèles 3B–4B et 12 Go pour Q5_K_M — iPhone 17 Pro / 17 Pro Max, iPhone 16 Pro, Galaxy S25 Ultra et OnePlus 13 sont les téléphones utilisés dans cet article.',
          },
          {
            type: 'plain-terms',
            text: 'Vérifiez d\'abord la RAM de votre téléphone : elle fixe la taille maximale du modèle utilisable. La génération de la puce vient en second et détermine la vitesse. Inutile d\'acheter un nouveau téléphone pour l\'IA locale : un téléphone que vous possédez déjà fait tourner les modèles 1B–1.7B à pleine vitesse, et seuls les modèles 3B–4B demandent un haut de gamme récent.',
          },
        ],
        items: [
          '**La RAM d\'abord :** 4 Go fait tourner Gemma 3 1B uniquement ; 6 Go les modèles 1.7B ; 8 Go les modèles 3B–4B ; 12 Go (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) ajoute de la marge pour Q5_K_M. Trouvez la RAM dans la fiche technique du téléphone, car certains modèles Android existent en plusieurs variantes de RAM.',
          '**La puce ensuite :** A19 Pro et A18 Pro (iPhone) et Snapdragon 8 Elite (Android haut de gamme) sont les puces derrière les vitesses de cet article. Les puces haut de gamme plus anciennes font tourner les mêmes modèles, simplement plus lentement — l\'iPhone 14 Pro fait tourner Phi-4 Mini à ~6–10 tok/sec.',
          '**iPhone vs Android :** sur des fichiers Q4_K_M identiques, l\'iPhone est 10–20 % plus rapide d\'après les chiffres indicatifs de cet article, surtout parce que Termux+Ollama sur Android fonctionne uniquement sur CPU et n\'utilise pas le NPU du Snapdragon comme MLC Chat utilise Apple Metal. Un meilleur runtime Android comble cet écart ; le matériel n\'est pas la limite.',
          '**Chaleur et batterie :** une génération prolongée maintient la puce sous charge, et les téléphones réduisent leur fréquence quand ils chauffent, si bien que les tokens/sec baissent lors des longues sessions. Cet article ne contient aucun chiffre mesuré de limitation thermique. Les leviers pratiques sont un modèle plus petit (Gemma 3 1B consomme bien moins que les modèles 3B–4B, qui consomment 2–3× plus par réponse), des sorties plus courtes, et ne pas charger le téléphone pendant que le modèle tourne.',
          '**Stockage :** chaque modèle 3B–4B occupe 2.2–2.9 Go ; prévoyez la place pour un ou deux modèles, pas pour une bibliothèque de variantes.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Un Android milieu de gamme (Samsung Galaxy série A et similaires) ? Cherchez la variante de RAM de votre modèle exact, puis appuyez-vous sur le tableau par gamme : 8 Go fait tourner SmolLM 2 1.7B ou Llama 3.2 3B, 6 Go les modèles 1.7B, 4 Go Gemma 3 1B. La puce compte moins que la RAM.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'Multimodal sur téléphone : légendes d\'images et texte alternatif',
        content:
          '**Parmi les six modèles de base, seul Gemma 3 4B accepte les images ; Gemma 3 1B, Phi-4 Mini, Llama 3.2 3B, Qwen3 1.7B et SmolLM 2 sont limités au texte.** Google indique que les modèles Gemma 3 4B, 12B et 27B gèrent la vision. Gemma 3n (E2B / E4B) ajoute l\'entrée image et audio, et la famille SmolVLM2 de Hugging Face (256M, 500M et 2.2B paramètres) est conçue dès l\'origine pour la vision et la vidéo.',
        items: [
          '**Meilleur choix pour les légendes d\'images sur un téléphone haut de gamme :** Gemma 3 4B (~2.9 Go en Q4_K_M, 8 Go+ de RAM). C\'est le seul des six capable de lire une photo et d\'écrire une légende ou un texte alternatif.',
          '**Android d\'entrée de gamme ou CPU seul :** SmolVLM2 256M ou 500M sont les plus petits modèles de vision de la famille Hugging Face et le point de départ réaliste pour un matériel faible. Cet article ne fournit aucun chiffre de vitesse vérifié pour eux.',
          '**Le vrai facteur limitant est le support applicatif :** dans les applications basées sur llama.cpp, l\'entrée image nécessite un fichier de projecteur de vision distinct à côté du modèle. Si votre application n\'expose pas l\'entrée image pour le modèle, un modèle capable de vision ne fera que chatter en texte. Vérifiez l\'application avant de télécharger.',
          '**Workflow pour le texte alternatif :** demandez une ou deux phrases simples décrivant ce qui est visible, puis relisez le résultat avant de le publier. Les petits modèles de vision peuvent mal lire le texte présent dans les images et mal étiqueter personnes ou objets : gardez donc une vérification humaine pour tout contenu destiné à l\'accessibilité ou aux réseaux sociaux.',
          '**Latence attendue :** la seule génération de tokens prend ~55–77 ms par token pour Phi-4 Mini (13–18 tok/sec) et ~22–29 ms par token pour Gemma 3 1B (35–45 tok/sec), avant tout encodage d\'image. Des réponses de bout en bout en moins de 100 ms ne sont donc pas un objectif réaliste pour la description d\'images sur téléphone.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour des documents denses, des reçus ou des captures d\'écran remplies de petits caractères, utilisez plutôt un modèle cloud ou un modèle de vision sur ordinateur de bureau. La description d\'images sur l\'appareil convient surtout aux courtes descriptions de photos, où une erreur occasionnelle se corrige facilement.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Choisir un modèle plus grand que la RAM du téléphone ne le permet.** Phi-4 Mini sur un téléphone à 6 Go tourne à ~6–10 tok/sec et plante quand iOS/Android réclame de la mémoire pour une autre application. Adaptez le modèle à votre gamme (voir tableau ci-dessus).',
          '**Télécharger plusieurs variantes de quantisation du même modèle.** Choisissez Q4_K_M et arrêtez-vous là. Cinq Go de variantes Q5/Q6 redondantes sont du stockage gaspillé, et les différences de qualité sont imperceptibles en chat quotidien.',
          '**Utiliser SmolLM 2 1.7B pour le raisonnement multi-étapes.** C\'est un modèle rapide, pas le plus intelligent. Pour les tâches chain-of-thought (maths, planification, raisonnement complexe), utilisez Phi-4 Mini même si les tokens/sec plus lents semblent frustrants.',
          '**Demander une sortie non-anglophone à Phi-4 Mini sans préfixe multilingue.** La qualité peut varier selon la langue, et ce guide ne présente aucune comparaison mesurée. Indiquez la langue de sortie dans le prompt et, si le résultat est faible, essayez Qwen3 1.7B.',
          '**Attendre une qualité cloud de ces modèles.** Les six sont des modèles 1B–4B, attendez-vous donc à des résultats nettement inférieurs à ceux des grands modèles cloud, surtout en raisonnement complexe. Utilisez-les pour ce qu\'ils font bien (chat privé, résumé, rédaction, traduction) et le cloud pour ce qui nécessite un modèle 70B+.',
          '**Confondre Phi-4 Mini (3.8B) avec l\'ancien Phi-3 Mini (3.8B).** Ils partagent un nombre de paramètres mais le mix de données et le chat template de Phi-4 Mini sont différents. Vérifiez toujours l\'identifiant du modèle dans le nom de fichier GGUF — `phi-4-mini-instruct` et non `phi-3-mini-4k-instruct`.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Rapport technique Phi-4 Mini — [Microsoft Research](https://arxiv.org/abs/2503.01743) (février 2025).',
          'Rapport technique Gemma 3 — [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'Fiche modèle SmolLM 2 — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'Rapport technique Qwen3 — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'Fiche modèle Llama 3.2 — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'Annonce de SmolLM3 — [blog Hugging Face](https://huggingface.co/blog/smollm3) (juillet 2025).',
          'Présentation du modèle Gemma 3n — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'Prise en charge de la vision par Gemma 3 (4B, 12B, 27B) — [blog Google](https://blog.google/technology/developers/gemma-3/).',
          'Familles de modèles SmolLM et SmolVLM2 — [organisation Hugging Face TB](https://huggingface.co/HuggingFaceTB).',
          'Référence quantisation Q4_K_M — [documentation llama.cpp](https://github.com/ggerganov/llama.cpp).',
          'Annonce de lancement de Gemma 4 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'Fiche du modèle Qwen3.5 (Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'Fiche du modèle Granite 4.2 3B — [IBM sur Hugging Face](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'Fiche du modèle Ministral 3 3B — [Mistral AI sur Hugging Face](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          'Tailles de téléchargement et fenêtres de contexte — [bibliothèque Ollama](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quel modèle mobile est le plus rapide sur iPhone ?',
            a: 'Gemma 3 1B est le plus rapide en absolu à ~35–45 tokens/sec sur iPhone 17 Pro, mais c\'est le plus petit modèle de cette sélection. Parmi les modèles 1.7B (où vitesse et qualité sont équilibrées), SmolLM 2 1.7B est le plus rapide à ~26–32 tokens/sec. Parmi les modèles produisant une sortie de qualité haut de gamme, Phi-4 Mini à ~13–18 tokens/sec est l\'option « intelligente » la plus rapide. Choisissez selon votre usage : si la réactivité prime sur la profondeur, SmolLM 2 ; si la profondeur prime, Phi-4 Mini.',
          },
          {
            q: 'Existe-t-il un modèle Gemma 3 2B ou Gemma 3 7B ?',
            a: 'Non. Gemma 3 est officiellement disponible en cinq tailles : 270M, 1B, 4B, 12B et 27B — il n\'existe pas de Gemma 3 2B ni de Gemma 3 7B. La confusion vient généralement de Gemma 2, qui proposait bien un modèle 2B (Google DeepMind, juillet 2024) aux côtés des versions 9B et 27B. Si vous cherchez l\'équivalent le plus proche d\'un « Gemma 3 2B », les deux vraies options sont Gemma 3 1B (plus petit, plus rapide) et Gemma 3 4B (plus grand, plus intelligent) — tous deux comparés dans cet article. En avril 2026, Google a aussi lancé Gemma 4, avec une gamme de tailles différente (Effective 2B et Effective 4B, ainsi que des variantes 26B MoE et 31B dense). Gemma 4 est une famille de modèles distincte de Gemma 3 et n\'est pas encore couverte dans ce comparatif mobile, faute de chiffres tokens/sec vérifiés sur appareil à la date de cette mise à jour.',
          },
          {
            q: 'Ces modèles ont-ils besoin d\'un GPU, ou fonctionnent-ils uniquement sur CPU ?',
            a: 'Les six modèles fonctionnent sans GPU dédié. Sur iPhone, MLC Chat utilise l\'API Metal d\'Apple pour accélérer l\'inférence sur le GPU, mais PocketPal AI et LLM Farm (llama.cpp) tournent principalement sur CPU. Sur Android, Termux+Ollama fonctionne aujourd\'hui uniquement sur CPU — il n\'exploite pas encore le NPU Hexagon de Snapdragon, ce qui explique pourquoi les tokens/sec sur Android sont environ 10–20 % inférieurs à iPhone sur un même fichier Q4_K_M (voir le tableau comparatif ci-dessus). En pratique : Phi-4 Mini sur Galaxy S25 Ultra tourne uniquement sur CPU à ~10–15 tokens/sec, et aucun modèle de cette sélection n\'a besoin d\'un GPU dédié pour produire une sortie utilisable.',
          },
          {
            q: 'Phi-4 Mini surpasse-t-il vraiment les modèles 7B sur smartphone ?',
            a: 'Cela dépend du modèle 7B auquel vous le comparez, et ce guide n’a mesuré Phi-4 Mini face à aucun d’eux. Le rapport technique de Microsoft sur la famille Phi-4 fait état de bons résultats de raisonnement pour sa taille, grâce à un mélange d’entraînement riche en données synthétiques. Des modèles 7B–8B plus récents peuvent rester devant sur les connaissances générales. Sur smartphone, les modèles 7B sont généralement trop lents pour être pratiques : testez Phi-4 Mini avec vos propres requêtes.',
          },
          {
            q: 'SmolLM 2 peut-il tourner sur un téléphone de 4 ans ?',
            a: 'Oui, sur la plupart des anciens flagships. SmolLM 2 1.7B en Q4_K_M nécessite ~1.1 Go de RAM pour le modèle plus ~500 Mo d\'overhead — convient à l\'iPhone 13 Pro (6 Go), l\'iPhone 12 Pro Max (6 Go) et l\'Android équivalent (6 Go+). Sur les téléphones à 4 Go de 2021 (iPhone 12, Android de base), il se charge techniquement mais est instable sous pression mémoire ; utilisez Gemma 3 1B à la place.',
          },
          {
            q: 'Quel modèle gère le mieux la traduction sur mobile ?',
            a: 'Qwen3 1.7B pour toute paire impliquant le chinois, le japonais, le coréen, l\'arabe, l\'allemand, le français, l\'espagnol ou le russe. Sa fiche de modèle annonce un bon suivi d\'instructions multilingues et de bonnes capacités de traduction dans plus de 100 langues et dialectes ; ce guide ne présente aucune comparaison mesurée avec Phi-4 Mini ou Llama 3.2 3B, testez donc votre paire de langues. Pour les paires de langues européennes uniquement, Gemma 3 4B est un deuxième choix viable. Pour des traductions ponctuelles entre l\'anglais et une langue spécifique, une application de traduction dédiée (Google Traduction, DeepL) est souvent meilleure.',
          },
          {
            q: 'Faut-il un téléphone haut de gamme pour bien utiliser ces modèles ?',
            a: 'Non, uniquement pour les plus grands modèles (Phi-4 Mini 3.8B, Gemma 3 4B, Llama 3.2 3B). Les téléphones milieu de gamme avec 6–8 Go de RAM font tourner SmolLM 2 1.7B et Qwen3 1.7B à une vitesse utilisable (~14–22 tokens/sec sur un iPhone 14 Pro, jusqu’à ~20–28 sur des puces plus rapides). Les téléphones entrée de gamme avec 4 Go font tourner Gemma 3 1B à ~10–15 tokens/sec. La réponse honnête : si vous ne disposez pas déjà d\'un haut de gamme, n\'en achetez pas pour l\'IA locale.',
          },
          {
            q: 'Quel modèle consomme le moins de batterie ?',
            a: 'Gemma 3 1B de loin — moins de paramètres signifie moins de calculs par token, donc une charge CPU/GPU plus faible. SmolLM 2 1.7B et Qwen3 1.7B suivent. Les modèles 3B–4B (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B) consomment 2–3× plus d\'énergie par réponse. Pour les longs trajets ou l\'usage hors réseau prolongé, Gemma 3 1B est le bon choix malgré le coût en qualité.',
          },
          {
            q: 'Ces modèles gèrent-ils les conversations multi-tours ?',
            a: 'Oui pour les conversations courtes (5–10 tours), avec une qualité dégradée au-delà. Les fiches de modèle et la bibliothèque Ollama indiquent des fenêtres de contexte de 8K (SmolLM 2) à 128K (Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B), avec 32K–40K pour Gemma 3 1B et Qwen3 1.7B, mais un contexte plus long consomme aussi plus de RAM sur le téléphone ; vérifiez donc le réglage de contexte de votre application. Quand une conversation dépasse la fenêtre, le modèle perd le fil des tours précédents. Pour un chat continu nécessitant une mémoire entre sessions, le schéma pratique est : résumer périodiquement la conversation, stocker le résumé et le réinjecter comme contexte. La plupart des applications mobiles (PocketPal AI, Private LLM) font cela automatiquement ; LLM Farm nécessite une configuration manuelle.',
          },
          {
            q: 'Ces modèles fonctionnent-ils avec la saisie vocale ?',
            a: 'Oui, couplés à une couche Whisper de speech-to-text. La stack vocale hors ligne standard en 2026 est : Whisper (modèle small ou tiny) pour la transcription → Phi-4 Mini ou SmolLM 2 pour la génération de réponse → Apple TTS ou Android TTS pour la synthèse vocale. SmolLM 2 1.7B est le meilleur choix LLM pour la voix car les tokens/sec élevés maintiennent le temps de réponse réactif — voir [Créer un assistant vocal local sur votre téléphone](/fr/power-local-llm/voice-assistant-local-mobile-offline).',
          },
          {
            q: 'Quel modèle est le meilleur pour un usage hors ligne en voyage ?',
            a: 'Pour les voyages où vous changez de langue et avez besoin de traduction : Qwen3 1.7B. Pour les voyages où vous avez principalement besoin d\'une référence en anglais (questions, résumé de documents de voyage, rédaction d\'e-mails) : Phi-4 Mini sur un haut de gamme, SmolLM 2 1.7B sur un milieu de gamme. Le voyage est le cas d\'usage le plus fort pour l\'IA locale — pas de données en itinérance, pas de coûts API cloud, et pas de risque de dépendance cloud dans les zones à faible connectivité.',
          },
          {
            q: 'Quel est le meilleur téléphone pour faire tourner un LLM local ?',
            a: 'Celui qui offre le plus de RAM et la puce haut de gamme la plus récente. D\'après les chiffres indicatifs de cet article, l\'iPhone 17 Pro (A19 Pro) est le plus rapide, et le Galaxy S25 Ultra (Snapdragon 8 Elite) est environ 10–20 % plus lent sur les mêmes fichiers Q4_K_M. Pour les modèles 3B–4B comme Phi-4 Mini, il faut 8 Go de RAM ou plus ; 12 Go (iPhone 17 Pro / Pro Max, Galaxy S25 Ultra) ajoute de la marge pour Q5_K_M. Si vous possédez déjà un téléphone à 6 Go de RAM, vous pouvez faire tourner les modèles 1.7B à pleine vitesse : n\'achetez donc pas un nouveau téléphone uniquement pour l\'IA locale.',
          },
          {
            q: 'Un LLM local fait-il surchauffer mon téléphone ?',
            a: 'Une génération prolongée maintient la puce sous forte charge : le téléphone chauffe et peut réduire sa fréquence, ce qui diminue les tokens/sec lors des longues sessions. Cet article ne contient aucun chiffre mesuré de limitation thermique. Pour limiter la chauffe, utilisez un modèle plus petit (Gemma 3 1B consomme bien moins que les modèles 3B–4B, qui consomment 2–3× plus par réponse), gardez des réponses courtes et évitez de charger le téléphone pendant que le modèle tourne.',
          },
          {
            q: 'Un Samsung Galaxy milieu de gamme ou un autre Android peut-il faire tourner ces modèles ?',
            a: 'Oui, si la RAM suffit. Cherchez la variante de RAM de votre modèle exact, puis faites la correspondance : 8 Go fait tourner SmolLM 2 1.7B ou Llama 3.2 3B, 6 Go Qwen3 1.7B ou SmolLM 2 1.7B, 4 Go Gemma 3 1B uniquement. La RAM compte plus que la puce ; la puce change surtout la vitesse. Les tokens/sec sur Android sont environ 10–20 % inférieurs à ceux de l\'iPhone sur le même fichier, d\'après les chiffres indicatifs de cet article.',
          },
          {
            q: 'Quelle est la taille de ces modèles en mégaoctets ?',
            a: 'En Q4_K_M : Gemma 3 1B ~720 Mo, Qwen3 1.7B ~1 100 Mo, SmolLM 2 1.7B ~1 100 Mo, Llama 3.2 3B ~2 200 Mo, Phi-4 Mini ~2 700 Mo et Gemma 3 4B ~2 900 Mo. Le fichier correspond aussi à peu près à la RAM que le modèle occupe pendant son exécution, plus environ 500 Mo de surcoût d\'inférence. Les fichiers Q5_K_M sont environ 25 % plus volumineux.',
          },
          {
            q: 'Existe-t-il un SmolLM 3 ou un SmolLM 4 ?',
            a: 'SmolLM 3 existe : Hugging Face l\'a publié en juillet 2025 sous la forme d\'un modèle de 3 milliards de paramètres avec modes réflexion et sans réflexion, un contexte d\'entraînement de 64k (jusqu\'à 128k avec YaRN) et la prise en charge de l\'anglais, du français, de l\'espagnol, de l\'allemand, de l\'italien et du portugais. À la date de dernière mise à jour de cette page, il n\'existe pas de SmolLM 4 ; Hugging Face n\'en avait pas publié. SmolLM 3 ne figure pas dans le comparatif de vitesse de cet article faute de chiffres vérifiés sur appareil, mais avec 3B il appartient à la classe de taille de Llama 3.2 3B.',
          },
          {
            q: 'Qu\'est-ce que Gemma 3n, et est-il meilleur que Gemma 3 pour les téléphones ?',
            a: 'Gemma 3n est une famille de modèles Google conçue pour l\'usage sur appareil, en tailles E2B et E4B. Le « E » signifie paramètres effectifs : E2B charge plus de 5 milliards de paramètres bruts mais peut fonctionner avec une charge mémoire d\'un peu moins de 2 milliards (1.91B). Il accepte du texte, des images et de l\'audio en entrée et couvre plus de 140 langues. C\'est un compromis différent de Gemma 3 4B, pas une mise à niveau directe, et il ne figure pas dans le comparatif de vitesse de cet article faute de chiffres vérifiés.',
          },
          {
            q: 'Un LLM sur téléphone peut-il rédiger des légendes d\'images et du texte alternatif ?',
            a: 'Uniquement avec un modèle capable de vision. Parmi les six modèles de cet article, seul Gemma 3 4B accepte les images ; les cinq autres sont limités au texte. Gemma 3n et SmolVLM2 (256M, 500M, 2.2B) gèrent aussi les images. Votre application doit exposer l\'entrée image pour le modèle, car les applications basées sur llama.cpp ont besoin d\'un fichier de projecteur de vision distinct. Relisez chaque légende avant publication — les petits modèles de vision peuvent mal lire le texte et mal étiqueter les objets.',
          },
          {
            q: 'Existe-t-il un modèle de 2.5 milliards de paramètres pour téléphone ?',
            a: 'Pas parmi les modèles mobiles courants traités ici. Les tailles les plus proches sont la classe 1.7B (SmolLM 2, Qwen3) et la classe 3B (Llama 3.2 3B, SmolLM 3). Gemma 3n E2B s\'en rapproche le plus dans l\'esprit : il charge plus de 5 milliards de paramètres bruts mais fonctionne avec une charge mémoire effective d\'un peu moins de 2 milliards.',
          },
          {
            q: 'Quel modèle offre la meilleure précision par mégaoctet pour le résumé hors ligne ?',
            a: 'Cet article ne rapporte aucun benchmark de précision propre ; la réponse est donc qualitative. Les modèles de 1.1 Go (Qwen3 1.7B, SmolLM 2 1.7B) constituent le juste milieu efficace pour les résumés courts, Qwen3 pour les textes non anglophones. Phi-4 Mini (~2.7 Go) est le plafond de qualité parmi les six si vous pouvez consacrer la mémoire, et Gemma 3 1B (~720 Mo) est le plus petit modèle qui produit encore des résumés courts cohérents.',
          },
          {
            q: 'Un LLM sur téléphone peut-il répondre en moins de 100 millisecondes ?',
            a: 'Pas pour une réponse complète. La seule génération de tokens prend ~55–77 ms par token pour Phi-4 Mini (13–18 tok/sec) et ~22–29 ms par token pour Gemma 3 1B (35–45 tok/sec) sur iPhone 17 Pro ; même une réponse de 20 tokens prend donc environ une demi-seconde avec le modèle le plus rapide. Moins de 100 ms n\'est réaliste que pour quelques tokens, comme une sortie de classification très courte, pas pour le chat ni la description d\'images.',
          },
          {
            q: 'Les modèles mobiles seront-ils encore utiles en 2027 ?',
            a: 'Oui, mais les noms de modèles spécifiques changeront. Des familles plus récentes comme Gemma 4, Qwen3.5, Granite 4.2 et Ministral 3 figurent déjà sur cette page ; PromptQuorum ne les a pas testées. La catégorie ne devient pas obsolète ; les recommandations spécifiques changent.',
          },
          { q: "Existe-t-il un Gemma plus récent que Gemma 3 pour les téléphones ?", a: "Oui. Selon [l'annonce de Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/), Google a publié Gemma 4, qui comprend les petits modèles E2B et E4B conçus pour les téléphones et autres appareils embarqués. Cette page compare Gemma 3, et PromptQuorum n'a pas testé Gemma 4 E2B ni E4B." },
          {
            q: 'Quels petits modèles récents valent la peine d\'être essayés sur téléphone ?',
            a: 'Quatre familles sont les principaux candidats en plus des six modèles centraux : Gemma 4 E2B et E4B, Qwen3.5 0.8B, 2B et 4B, Granite 4.2 3B et Ministral 3 3B. D\'après leurs fiches de modèle ou leurs annonces de lancement, les quatre sont publiées sous licence Apache 2.0. PromptQuorum ne les a pas testées ; cet article ne donne donc aucun chiffre de vitesse. Comparez d\'abord la taille de téléchargement Ollama à la RAM de votre téléphone.',
          },
          {
            q: 'Lesquels de ces petits modèles récents acceptent les images ou l\'audio ?',
            a: 'Gemma 4 E2B et E4B acceptent le texte, l\'image et l\'audio. Qwen3.5 et Ministral 3 3B acceptent le texte et les images. Granite 4.2 3B ne traite que le texte. Votre application doit proposer l\'entrée image ou audio pour le modèle, sinon il ne dialoguera qu\'en texte.',
          },
          {
            q: 'Pourquoi Gemma 4 E2B pèse-t-il 4.6 Go alors que c\'est un modèle « 2B » ?',
            a: 'Le « E » signifie paramètres effectifs : Google décrit E2B et E4B par les paramètres actifs pendant l\'inférence, pas par la taille du fichier. La bibliothèque Ollama liste gemma4:e2b dès 4.6 Go et gemma4:e4b dès 6.6 Go ; comparez donc à la RAM de votre téléphone la taille du fichier, pas le nom.',
          },
          {
            q: 'Quels petits modèles remplacent ceux de Liquid AI sur un téléphone ?',
            a: 'Liquid AI publie [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B), un modèle uniquement texte qui, selon sa fiche, occupe environ 1 Go de mémoire en 4 bits et utilise la licence LFM Open License v1.0. Les alternatives de taille proche sur cette page sont Qwen3 1.7B et SmolLM 2 1.7B. PromptQuorum n\'a pas testé LFM3.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleures applications LLM locales pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone) — guide complémentaire sur les applications iPhone chargeant ces modèles.',
          '[Meilleures applications LLM locales pour Android en 2026](/fr/power-local-llm/best-local-llm-apps-android) — guide complémentaire sur les applications Android chargeant ces modèles.',
          '[Créer un assistant vocal local sur votre téléphone : Whisper + LLM local](/fr/power-local-llm/voice-assistant-local-mobile-offline) — application de niche de ces modèles mobiles dans un pipeline vocal hors ligne.',
          '[IA locale sur tablette : iPad Pro M4, Galaxy Tab S10, OnePlus Pad 2 (2026)](/fr/power-local-llm/run-ai-on-tablet-ipad-android) — guide de plateforme adjacente pour les lecteurs utilisant les mêmes modèles sur tablette.',
          '[Quantisation LLM expliquée : Q4_K_M, Q5_K_M, formats GGUF](/fr/local-llms/llm-quantization-explained) — référence de quantisation pour le standard Q4_K_M décrit dans cet article.',
          '[Meilleurs LLMs locaux en 2026](/fr/local-llms/best-local-llms) — guide plus large couvrant toutes les gammes matérielles, pas seulement mobile.',
          '[Répertoire de logiciels LLM locaux 2026](/fr/directory) — répertoire de tous les outils LLM locaux pertinents sur toutes les plateformes.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: '2026年スマートフォン向けLLMモデル比較：Phi-4 Mini vs Gemma 3 vs SmolLM',
    seoTitle: 'スマホ向けLLMモデル2026年：6モデルを速度・RAMで比較',
    intro:
      '2026年、6つの小型言語モデルがほぼすべてのモバイル用途をカバーします：Phi-4 Mini（3.8B）、Gemma 3 4B、Gemma 3 1B、SmolLM 2 1.7B、Qwen3 1.7B、Llama 3.2 3B。これらはtokens/sec、メモリ使用量、チャット・要約・翻訳・短文作成の品質において異なります。このガイドではiPhone 17 ProとGalaxy S25 Ultraの目安となる速度推定（PromptQuorumの測定値ではありません）による比較、端末クラス別（ハイエンド／ミッドレンジ／エントリー）の判定、ローカルAI向けに買うべき（または使い続けるべき）スマートフォン、MB単位のダウンロードサイズ、新しいモデル（SmolLM 3、Gemma 3n）とオンデバイスの画像キャプションを紹介し、Q4_K_M量子化がモバイルの標準となった理由も解説します。',
    metaDescription:
      '2026年のスマホ向けLLMはRAM 8GB以上ならPhi-4 Mini、速度ならSmolLM 2、多言語ならQwen3。6つのモバイルモデルを速度・サイズ・RAMで比較。',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-ja.webp',
    twitterDescription:
      '2026年モバイルLLM比較：Phi-4 Mini（最高精度）、SmolLM 2（高速）、Qwen3（多言語）、Gemma 3 1B（旧端末向け）、Gemma 3 4B（バランス型）、Llama 3.2 3B（汎用）。',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'iPhoneまたはAndroid向けのローカルLLMモデルを選ぶモバイルユーザー。旅行者、プライバシーを重視するユーザー、オフラインモバイルAI機能を開発するデベロッパーを含みます。',
    readTime: '12分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'モバイル向けLLMモデル',
    targetKeywords: [
      'モバイル向けLLMモデル',
      'phi-4 mini vs gemma 3',
      'smollm 2 モバイル',
      'qwen 3 1.7b スマートフォン',
      'llama 3.2 3b モバイル',
      'スマートフォン向け小型LLM',
      'オンデバイスLLM 2026',
      'モバイルLLMモデル',
      'スマホ向けLLM',
      'スマホ ローカルLLM おすすめ',
      'smollm 3',
      'gemma 3n',
      'オンデバイス マルチモーダルモデル',
    ],
    leadAnswerBlock:
      '**2026年、ほとんどのハイエンドスマートフォン（RAM 8GB以上）では、Q4_K_M量子化のPhi-4 Mini（3.8B）が使用可能な速度で動作する最も高精度なモデルです（iPhone 17 Proで~13〜18 tokens/sec）。** 6GBの旧端末ではQwen3 1.7BまたはSmolLM 2 1.7Bが快適に動作し、一貫性のある短文回答を生成します。SmolLM 2 1.7Bはすべての基準端末で1.7B〜4Bモデルの中では最速です（Gemma 3 1Bはさらに高速です）。Qwen3 1.7Bは最強の多言語対応モデルです（モデルカードは100以上の言語と方言への対応を記載していますが、言語名は列挙していません）。Gemma 3 4BはPhi-4 Miniがアプリで利用できない場合のバランス型デフォルトです。Gemma 3 1Bは非常に古い端末（RAM 4GB）向けの軽量な選択肢です。Llama 3.2 3Bは最も広くサポートされている3Bの汎用モデルで、最も広いツールサポートを持ちます。ローカルLLMに最適なスマートフォンは、RAMが最も多く、最新のフラッグシップチップを搭載した端末です — 3B〜4Bモデルには8GB RAMが実用上の最低ライン、Q5_K_Mには12GBが目安です。',
    quickAnswerTop: {
      question: '2026年、モバイルで使うベストなローカルLLMモデルは？',
      answer:
        'Phi-4 Mini（3.8B）はハイエンドスマートフォン（RAM 8GB以上）で使用可能な速度で動作する最も高精度なモデルです — iPhone 17 Proで~13〜18 tokens/sec。SmolLM 2 1.7Bはすべての基準端末で1.7B〜4Bモデルの中では最速です（Gemma 3 1Bはより高速です）。Qwen3 1.7Bは多言語使用に最適です。Gemma 3 4Bはバランス型のデフォルトです。Gemma 3 1Bは非常に古い端末（RAM 4GB）で動作します。Llama 3.2 3Bは最良の3B汎用モデルです。6つすべてQ4_K_M GGUFでダウンロードしてください — これは元の品質の~95%を4分の1のファイルサイズで保持するモバイル標準の量子化です。',
      bullets: [
        'Phi-4 Mini（3.8B）— 最も高精度な小型モデル。RAM 8GB以上のスマートフォンに最適（iPhone 17 Pro：~13〜18 tok/sec）。',
        'Gemma 3 4B — バランス型デフォルト。品質は高いが同じハードウェアでPhi-4 Miniより遅い。',
        'Gemma 3 1B — 旧端末向け（RAM 4GB）。高速だが推論の深さが限られる。',
        'SmolLM 2 1.7B — すべての基準端末で1.7B〜4Bモデル中最速のtokens/sec。ミッドレンジ端末での高速チャットに最適。',
        'Qwen3 1.7B — 最強の多言語モバイルモデル（100以上の言語）。翻訳や非英語チャットに最適。',
        'Llama 3.2 3B — 最も広くサポートされている3B汎用モデル。tool calling、RAG、幅広い互換アプリに最適な3B。',
        '量子化：6つすべてQ4_K_M GGUFでダウンロード。Q5/Q6はRAM 12GB以上でアプリが対応している場合のみ。',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'どのモバイルモデルを選ぶべきか？', anchor: '#which-model' },
      { label: 'モバイルモデル比較表', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini：最も高精度な小型モデル', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B：バランス型デフォルト', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B：旧端末向け軽量モデル', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B：最速tokens/sec', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B：最強の多言語モバイルモデル', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B：信頼性の高い3B汎用モデル', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3とGemma 3n：新しい小型モデル', anchor: '#newer-models' },
      { label: 'Gemma 4・Qwen3.5・Granite 4.2・Ministral 3：最新の小型モデル', anchor: '#latest-small-models' },
      { label: 'モバイル向け量子化：Q4_K_Mがデフォルト', anchor: '#quantization' },
      { label: 'モデルのダウンロードサイズ（MB）', anchor: '#download-sizes' },
      { label: 'クラス別判定：ハイエンド vs ミッドレンジ vs エントリー', anchor: '#per-tier-verdict' },
      { label: 'ローカルLLMに向くスマートフォン', anchor: '#best-phones' },
      { label: 'スマートフォンのマルチモーダル：画像キャプションと代替テキスト', anchor: '#on-device-vision' },
      { label: 'よくある失敗', anchor: '#common-mistakes' },
      { label: '情報源', anchor: '#sources' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini（3.8B）は2026年で最も高精度な小型モデルです。** RAM 8GB以上のハイエンド端末に最適 — iPhone 17 Proで~13〜18 tokens/sec、iPhone 16 Proで~10〜15。4B未満のモデル中、パラメータあたりの推論能力が最高です。',
          '**SmolLM 2 1.7Bはすべての基準端末で1.7B〜4Bモデルの中では最速です（Gemma 3 1Bはさらに高速です）。** iPhone 17 Proで~26〜32 tok/sec、Galaxy S25 Ultraで~20〜28。回答の深さよりも応答速度が重要な場合（高速チャット、オートコンプリート系タスク）に最適です。',
          '**Qwen3 1.7Bは最強の多言語モバイルモデルです。** モデルカードには100以上の言語と方言への対応が記載されていますが、言語名は列挙されていないため、使う言語を事前に確認してください。翻訳、非英語の文章作成、旅行での使用に最適です。',
          '**Gemma 3 4Bはバランス型デフォルトです。** 同じハードウェアでPhi-4 Miniよりわずかに遅いですが、チャットと要約では同等の品質です。アプリでPhi-4 Miniが利用できない場合やGoogleの学習データミックスを好む場合に最適です。',
          '**Gemma 3 1Bは旧端末向け軽量モデルです。** RAM 4GB（iPhone SE 第3世代、旧Android）に収まります。多段階推論は限られますが、弱いハードウェアで他のどのモデルよりも速く1〜2段落の一貫した回答を生成します。',
          '**Llama 3.2 3Bは最も広くサポートされている3B汎用モデルです。** 6モデル中最良のtool calling対応、最広のアプリ互換性、最大のコミュニティfine-tuneエコシステム。品質ではPhi-4 Miniにわずかに劣りますが、エッジケースでより信頼性が高いです。',
          '**Q4_K_Mは2026年のモバイルLLM推論の標準量子化です。** ファイルサイズを4分の1にしながら元の品質の~95%を保持します。Q5_K_MまたはQ6_KはRAM 12GB以上の端末（iPhone 17 Pro / Pro Max）でアプリが対応している場合のみ使用してください。',
          '**ローカルAIに向くスマートフォンは、チップよりRAMで決まります。** 3B〜4Bモデルには8GB RAMが実用上の最低ライン、12GB（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）ならQ5_K_Mにも余裕があります。長時間の生成では端末が熱を持つため、長いセッションでは大きなモデルではなく小さなモデルが対策になります。',
          '**6モデルのうち画像を扱えるのはGemma 3 4Bだけです。** 残りの5つはテキスト専用です。SmolLM 3（3B）とGemma 3n（E2B/E4B）は知っておく価値のある新しいモデルですが、実機で検証されたtokens/secの数値がまだないため、速度比較には含めていません。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**比較したモデル：** Phi-4 Mini 3.8B、Gemma 3 4B、Gemma 3 1B、SmolLM 2 1.7B、Qwen3 1.7B、Llama 3.2 3B（すべてQ4_K_M GGUF）。',
          '**基準端末：** iPhone 17 Pro（A19 Pro）、iPhone 16 Pro（A18 Pro、8GB）、Galaxy S25 Ultra（Snapdragon 8 Elite）、Pixel 9 Pro（Tensor G4）、OnePlus 13（Snapdragon 8 Elite）。本ページの速度の数値は目安となる推定値であり、PromptQuorumが測定したものではありません。実際の速度はアプリ、ランタイム、量子化、端末温度、設定によって変わります。',
          '**推論エンジン：** PocketPal AI / LLM Farm経由のllama.cpp（デフォルト）、MLC Chat経由のMLC LLM（iPhoneでMetal加速）、Termux経由のOllama（Android）。',
          '**メモリ使用量（Q4_K_M）：** Phi-4 Mini ~2.7 GB、Gemma 3 4B ~2.9 GB、Llama 3.2 3B ~2.2 GB、Qwen3 1.7B ~1.1 GB、SmolLM 2 1.7B ~1.1 GB、Gemma 3 1B ~720 MB。',
          '**最小RAM（アクティブ時）：** 1.7B〜1.7Bモデルは6GB端末；3B〜4Bモデルは8GB端末；Gemma 3 1Bのみ4GB端末。',
          '**iPhone 17 Proでの最速tokens/sec：** Gemma 3 1B ~35〜45、SmolLM 2 ~26〜32、Qwen3 ~24〜32、Llama 3.2 3B ~16〜22、Phi-4 Mini ~13〜18、Gemma 3 4B ~10〜13。',
          '**量子化ソース：** Hugging FaceおよびPocketPal AI / MLC Chat / LM Studio経由で6つすべてQ4_K_M GGUFで入手可能。',
          '**ダウンロードサイズ（Q4_K_M、MB）：** Gemma 3 1B ~720、Qwen3 1.7B ~1,100、SmolLM 2 ~1,100、Llama 3.2 3B ~2,200、Phi-4 Mini ~2,700、Gemma 3 4B ~2,900 — 下のサイズ表を参照。',
          '**速度比較に含めていない新しいモデル：** SmolLM 3（3B、Hugging Face、2025年7月）とGemma 3n（E2B / E4B、Google）。画像入力に対応するのは6モデル中Gemma 3 4Bのみ。',
          '**最新の小型モデル（Ollamaライブラリ、PromptQuorumは未テスト）：** Gemma 4 E2B/E4B（4.6 / 6.6 GB〜）、Qwen3.5 0.8B/2B/4B（1.2 / 2.7 / 3.3 GB〜）、Granite 4.2 3B（2.2 GB）、Ministral 3 3B（3.0 GB）。',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: 'どのモバイルモデルを選ぶべきか？',
        content:
          '**ほとんどのハイエンドスマートフォン（iPhone 16 Pro / 17 Pro、Galaxy S25 Ultra、OnePlus 13）では、Phi-4 Mini（3.8B Q4_K_M）を選んでください。** 4B未満で最も高精度なモデルであり、使用可能な会話速度で動作します。速度（SmolLM 2）、多言語対応（Qwen3）、旧端末互換性（Gemma 3 1B）など、特定のニーズがある場合のみ別のモデルを選択してください。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'RAM 8GB以上のハイエンド端末にはPhi-4 Mini（最高精度）、速度重視にはSmolLM 2 1.7B、多言語使用にはQwen3 1.7B、RAM 4GB端末にはGemma 3 1B、tool callingにはLlama 3.2 3B、Phi-4 Miniが利用できない場合のバランス型デフォルトにはGemma 3 4B。',
          },
          {
            type: 'plain-terms',
            text: '単一のベストモバイルモデルは存在しません — 正しい選択はあなたの端末と使用目的によります。スマートフォンが過去2年以内のモデルでRAM 8GB以上あれば、Phi-4 Miniをインストールしてください。主に英語以外の言語でチャットする場合はQwen 3を、品質を多少犠牲にしてもより速い返答が欲しい場合はSmolLM 2を、端末が古いかRAM 4GBのみの場合はGemma 3 1Bをインストールしてください。',
          },
        ],
        decisionBlock: {
          title: 'どのモバイルモデルを選ぶか',
          localIf: [
            'RAM 8GB以上のハイエンド端末（iPhone 16 Pro/17 Pro、Galaxy S25 Ultra、OnePlus 13）→ Phi-4 Mini 3.8B',
            '1Bより大きいモデルで素早い返答が必要 → SmolLM 2 1.7B',
            '非英語使用（翻訳、多言語チャット） → Qwen3 1.7B',
            '幅広いアプリ互換性、tool calling、またはRAGが必要 → Llama 3.2 3B',
            'RAM 4GBの旧端末 → Gemma 3 1B',
            'アプリでPhi-4 Miniが利用不可、4Bクラスの品質が必要 → Gemma 3 4B',
          ],
          cloudIf: [
            '多段階推論、複雑なコード生成、長文書分析 → クラウドまたは70B以上を搭載したホームマシンへのリモート接続',
            '高密度なOCRや精度が重要な画像分析 → クラウドアプリ；簡単な画像キャプションならGemma 3 4Bでオンデバイスでも動作可能（下の「スマートフォンのマルチモーダル」を参照）',
            '3,000トークン以上の一貫性が必要な長文クリエイティブライティング → クラウドまたはデスクトップの8B以上',
          ],
          quick: [
            'ほとんどのユーザーのデフォルト：Phi-4 Mini 3.8B',
            '1.7B〜4Bモデル中最速：SmolLM 2 1.7B',
            '最良の多言語対応：Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '迷った場合は、ハイエンド端末ではPhi-4 Mini、ミッドレンジ端末ではSmolLM 2 1.7Bから始めてみてください — 両方とも高速接続で5分以内にダウンロードでき、元に戻すことも可能です。実際に重要な作業（要約したいメール、答えを知りたい質問など）でテストしてみてください。品質が許容できれば、それがあなたのデフォルトです。そうでなければ、PocketPal AIやLM Studioで30秒以内に別のモデルに切り替えられます。',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-ja.svg',
        imageCaption: 'モバイルLLM選択のための4ステップガイド：スマートフォンのRAMを確認し、端末クラスを選択（4GBから8GB以上）、用途を選択（速度・多言語・品質）、Q4_K_M GGUFをPocketPal AIまたはLM Studio経由でインストール。',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'モバイルモデル比較表',
        content:
          '**以下の4列の表は素早く選択するための概要です — 端末クラスや用途に応じて行を選んでください。** Tokens/secの値は、iPhone 17 ProでPocketPal AI（llama.cpp）を使用したQ4_K_M量子化を前提とした目安の推定値です（PromptQuorumの測定値ではありません）。iPhone 16 Proでは15〜25%低く、Galaxy S25 UltraでMLC ChatまたはTermux+Ollamaを使用した場合は約10〜20%低くなります。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Miniが最高精度、SmolLM 2 1.7Bが1.7B〜4Bで最速、Qwen3 1.7Bが多言語最強、Gemma 3 1Bが最小の実用モデル、Llama 3.2 3Bが最強の3B汎用モデル、Gemma 3 4Bがバランス型デフォルト。',
          },
          {
            type: 'plain-terms',
            text: 'この表をサイズ順に上から下に読むか、お使いの端末クラスに該当する行に直接ジャンプしてください。「最適用途」列は各モデルが最適化されている点を示しています — 最も重要な強みを持つ行を選んでください。',
          },
        ],
        columns: ['モデル', 'サイズ', 'tokens/sec（17 Pro）', '最適用途'],
        rows: [
          { 'モデル': 'Phi-4 Mini', 'サイズ': '3.8B', 'tokens/sec（17 Pro）': '~13〜18', '最適用途': '最高精度の小型モデル — ハイエンドのデフォルト' },
          { 'モデル': 'Gemma 3 4B', 'サイズ': '4B', 'tokens/sec（17 Pro）': '~10〜13', '最適用途': 'Phi-4 Mini未対応時のバランス型デフォルト' },
          { 'モデル': 'Gemma 3 1B', 'サイズ': '1B', 'tokens/sec（17 Pro）': '~35〜45', '最適用途': '旧端末（RAM 4GB）向け' },
          { 'モデル': 'SmolLM 2', 'サイズ': '1.7B', 'tokens/sec（17 Pro）': '~26〜32', '最適用途': '1.7B〜4B中最速、高速チャット' },
          { 'モデル': 'Qwen3', 'サイズ': '1.7B', 'tokens/sec（17 Pro）': '~24〜32', '最適用途': '最強の多言語対応（100以上の言語）' },
          { 'モデル': 'Llama 3.2', 'サイズ': '3B', 'tokens/sec（17 Pro）': '~16〜22', '最適用途': '最強の3Bオプション、tool calling、RAG' },
        ],
        note:
          '**速度と品質のトレードオフについて：** 同一チップ上では、パラメータ数に反比例してtokens/secが変化します — 1Bモデルは同じハードウェアの3.8Bモデルより約2.5〜3倍速いです。品質はパラメータ数とともに向上しますが線形ではありません：Phi-4 Mini（3.8B）の推論品質は、Microsoftの学習データミックスのおかげで1.7Bモデルよりも7Bモデルに近いです。',
        callouts: [
          {
            type: 'tip',
            text: 'iPhone 16 Proのtokens/secはこの表のすべてのモデルでiPhone 17 Proより約15〜25%低くなります — A18 ProとA19 Proのチップの差です。Galaxy S25 Ultra（Snapdragon 8 Elite）は同じQ4_K_M GGUFでiPhone 17 Proより約10〜20%低く、主にTermux+OllamaがAndroidでSnapdragon HexagonのNPUをMLC ChatがApple Metalを活用するほど利用できていないためです。',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-ja.webp',
        imageCaption: 'Q4_K_Mで6つのモバイルLLMモデルを比較（iPhone 17 Proの目安速度）：Phi-4 Mini（3.8B、~13–18トークン/秒）が最高精度；SmolLM 2（1.7B、~26–32トークン/秒）が1.7B〜4B中最速；Qwen3（1.7B）が多言語最強；Gemma 3 1B（~35–45トークン/秒）が4GBの旧端末で動作。',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini：最も高精度な小型モデル',
        content:
          '**Phi-4 Mini（3.8Bパラメータ、Microsoft、2025年2月）は、推論に最適化された学習データミックスにより、2026年における4B未満で最も高精度なモデルです。** 同程度のサイズにもかかわらず、chain-of-thoughtタスクでGemma 3 4BとLlama 3.2 3Bを上回ります。RAM 8GB以上のスマートフォンでのデフォルトとして使用してください。',
        items: [
          '**パラメータと学習：** 3.8Bパラメータ；高品質なウェブテキスト、合成推論チェーン、学術コンテンツのMicoftキュレーションミックスで学習。アーキテクチャはgrouped-query attentionを持つTransformer。',
          '**メモリ使用量：** Q4_K_Mで~2.7 GB、Q5_K_Mで~3.5 GB。iPhone 16 Pro / 17 Pro（8 GB）とGalaxy S25 Ultra（12 GB）でOSの余裕を持って快適に動作。',
          '**速度（tokens/sec）：** iPhone 17 Pro ~13〜18、iPhone 16 Pro ~10〜15、Galaxy S25 Ultra ~10〜15（Termux+Ollama）、iPhone 14 Pro ~6〜10（低速だが機能的）。',
          '**品質の強み：** chain-of-thought推論、要約、ファクトQ&A、基本的なコード生成。MMLU、GSM8Kなどの標準ベンチマークで同サイズのオープンソースモデルを上回ります。',
          '**品質の弱み：** Llama 3.2 3Bより世界知識が狭い（Common Crawlの露出が少ない）；Gemma 3 4Bより自然なクリエイティブライティングが短い；英語以外ではQwen3 1.7Bより多言語対応が弱い。',
          '**最適用途：** 英語のチャット、要約、推論に最も高精度な単一モデルのデフォルトを求めるハイエンドスマートフォンユーザー。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Miniはステップバイステップの推論を明示的に呼び出すシステムプロンプト（「回答する前にこれを慎重に考えてください」）から恩恵を受けます。学習データが推論チェーンで豊富であるため、このスタイルのプロンプトは簡潔な指示よりも一貫して良い回答を生成します。素早いチャットにはシステムプロンプトは不要です。',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B：バランス型デフォルト',
        content:
          '**Gemma 3 4B（Google DeepMind、2025年）は、アプリでPhi-4 Miniが利用できない場合や、Googleの学習データミックスを好む場合のバランス型デフォルトです。** 同じハードウェアでPhi-4 Miniよりわずかに遅いですが、チャットと要約では同等の品質で、より幅広い自然言語カバレッジを持ちます。',
        items: [
          '**パラメータと学習：** 4Bパラメータ；ウェブテキスト、コード、多言語データのGoogleキュレーションミックスで学習。拡張コンテキストを持つGemma 2と同じアーキテクチャファミリー。',
          '**メモリ使用量：** Q4_K_Mで~2.9 GB、Q5_K_Mで~3.7 GB。8GB以上の端末に対応；6GB端末では厳しい（代わりにPhi-4 Miniまたは小型モデルを使用）。',
          '**速度（tokens/sec）：** iPhone 17 Pro ~10〜13、iPhone 16 Pro ~7〜10、Galaxy S25 Ultra ~7〜10（アーキテクチャの違いにより、同サイズにもかかわらずPhi-4 Miniよりわずかに遅い）。',
          '**品質の強み：** 自然な会話トーン、強力な要約、Phi-4 Miniより広い世界知識（Common Crawlの露出）、まずまずの多言語対応。',
          '**品質の弱み：** Phi-4 Miniよりchain-of-thought推論が弱い；同じハードウェアでtokens/secが遅い；モバイルアプリへの追加が常に最初ではない。',
          '**最適用途：** 日常のチャット、要約、短文作成にPhi-4 Miniの代替としてGoogleのモデルを求めるハイエンドユーザー。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4BはPhi-4 Miniとは異なるchat templateを使用しています — アプリが正しいGemmaテンプレート（`<start_of_turn>`マーカー付き）を使用していることを確認してください。間違ったテンプレートは壊れた出力や繰り返しの出力を生成します。PocketPal AI、MLC Chat、LM Studioは自動的にこれを検出します；LLM FarmではモデルSettings下でGemmaテンプレートを手動で選択する必要があります。',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B：旧端末向け軽量モデル',
        content:
          '**Gemma 3 1B（Google DeepMind、2025年）は2026年で最小の実用的なモバイルモデルです — Q4_K_Mで~720 MBでRAM 4GB端末で動作します。** 品質は短い一貫した回答（1〜2段落）に限られます。ただし約720 MBで、このガイドの6モデルのうちQ4_K_Mで1 GB未満なのはこのモデルだけのため、性能の低い端末にはこのモデルを選びます。',
        items: [
          '**パラメータと学習：** 1Bパラメータ；4Bモデルと同じGemma 3ファミリーアーキテクチャだが、学習コンピュートを削減。エッジデバイスでの効率的な推論のために学習。',
          '**メモリ使用量：** Q4_K_Mで~720 MB、Q5_K_Mで~900 MB。iPhone SE 第3世代、iPhone 12/13、旧Android（最低RAM 4GB）で動作。',
          '**速度（tokens/sec）：** iPhone 17 Pro ~35〜45、iPhone 16 Pro ~28〜38、iPhone 14 ~20〜28、旧Android（4GB）~10〜15。このラインナップで最速のモデル。',
          '**品質の強み：** 速度、低メモリ使用量、一貫した短文回答、低バッテリー消費。',
          '**品質の弱み：** 多段階推論が弱い、ニッチなトピックでの事実誤りが頻繁、長い生成（500トークン以上）での繰り返し、会話の深さが浅い。',
          '**最適用途：** RAM 6GBのしきい値を下回る端末でオンデバイスAIを使いたいユーザー、または長距離フライトや低電力シナリオでバッテリー寿命を最適化したいユーザー。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 1Bは短く焦点を絞ったタスクに使用してください — 一文要約、一段落の下書き、簡単な定義、主要言語ペア間の簡単な翻訳。多段落の説明、多段階推論、またはニッチな事実の正確さが重要なタスクは避けてください。「簡潔に」というプロンプトがこのモデルの強みを活かします。',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B：最速tokens/sec',
        content:
          '**SmolLM 2 1.7B（Hugging Face、2024年）は、すべての基準端末でこのラインナップの1.7B〜4Bモデル中最速です（Gemma 3 1Bはより高速です）。** iPhone 17 Proで~26〜32 tok/sec、Galaxy S25 Ultraで~20〜28。回答の深さよりも応答速度が重要な場合に最適です。',
        items: [
          '**パラメータと学習：** 1.7Bパラメータ；小型モデルの効率性に最適化されたHugging Faceキュレーションミックスで学習。コンシューマーハードウェアでの低レイテンシ推論のためのアーキテクチャ。',
          '**メモリ使用量：** Q4_K_Mで~1.1 GB。RAM 6GB以上のすべての端末にOSの大きな余裕を持って収まります。',
          '**速度（tokens/sec）：** iPhone 17 Pro ~26〜32、iPhone 16 Pro ~22〜28、Galaxy S25 Ultra ~20〜28、iPhone 14 Pro ~15〜22。同じチップでPhi-4 Miniの約2倍速い。',
          '**品質の強み：** 素早い会話応答、シンプルなQ&A、オートコンプリートスタイルの続き、英語の文章作成。',
          '**品質の弱み：** Phi-4 Miniより推論が弱い、Llama 3.2 3Bより世界知識が狭い、Qwen3 1.7Bより多言語対応が弱い、事実クエリでの時折の幻覚。',
          '**最適用途：** レイテンシが重要なミッドレンジ端末（テキスト入力オートコンプリート、音声アシスタントターン、リアルタイムチャット）、または大型モデルが重く感じられる旧ハイエンド端末。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7Bはモバイルでのオフライン音声アシスタントスタック向けに最適です — Whisper + LLM + TTS パイプラインについては[スマートフォンでローカル音声アシスタントを構築する](/ja/power-local-llm/voice-assistant-local-mobile-offline)を参照してください。高いtokens/secにより、ミッドレンジハードウェアでも音声ターンテイキングが~1.5秒の知覚しきい値を下回ります。',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-ja.webp',
        imageCaption: 'Q4_K_Mでの6モバイルLLMモデルの目安のトークン/秒比較（基準端末、PromptQuorumによる測定ではありません）：Gemma 3 1B（iPhone 17 Proで~35–45）とSmolLM 2 1.7B（~26–32）が速度で先行；Phi-4 Mini（~13–18）とGemma 3 4B（~10–13）は遅いが高精度。',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B：最強の多言語モバイルモデル',
        content:
          '**Qwen3 1.7B（Alibaba、2025年）は2026年で最強の多言語モバイルモデルです — モデルカードには100以上の言語と方言への対応が記載されていますが、言語名は列挙されていません。** 翻訳、非英語チャット、会話の途中で言語を切り替えるような旅行での使用に最適です。',
        items: [
          '**パラメータと学習：** 1.7Bパラメータ；CJK言語、アラビア語、主要欧州言語が強く表現されたAlibabaの多言語コーパスで学習。多言語推論に最適化されたアーキテクチャ。',
          '**メモリ使用量：** Q4_K_Mで~1.0 GB。RAM 6GB以上のすべての端末に収まります。',
          '**速度（tokens/sec）：** iPhone 17 Pro ~24〜32、iPhone 16 Pro ~20〜28、Galaxy S25 Ultra ~18〜26、iPhone 14 Pro ~14〜20。SmolLM 2と同等の速度。',
          '**品質の強み：** モデルカードには100以上の言語と方言への対応、多言語の指示追従と翻訳の強さが記載されています。このガイドには、Phi-4 MiniやLlama 3.2との品質を実測して比較した結果はありません。',
          '**品質の弱み：** 英語のみの推論がPhi-4 Miniよりわずかに弱い、Gemma 3 4Bより自然なクリエイティブライティングが短い、Llama 3.2 3Bよりtool callingが弱い。',
          '**最適用途：** 非英語ユーザー（特に中国語、日本語、ドイツ語、スペイン語、フランス語話者）、オフライン翻訳が必要な旅行者、多言語モバイル機能を構築するデベロッパー。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '特定の2言語間の1回限りの翻訳には、このガイドではQwen3 1.7Bを選びます。モデルカードが翻訳を強みに挙げているためです。Phi-4 Miniやより大きなモデルと実測して比較してはいないので、ご自身の文章で両方を試してください。基本的なルール：パラメータが最も多いモデルを選ぶのではなく、主に使う言語に対応しているかを確認してください。',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B：信頼性の高い3B汎用モデル',
        content:
          '**Llama 3.2 3B（Meta、2024年）は2026年で最も広くサポートされている3Bモデルです — 最広のアプリ互換性、6モデル中最強のtool calling対応、最大のコミュニティfine-tuneエコシステム。** 品質ではPhi-4 Miniにわずかに劣りますが、エッジケースでより信頼性が高く、モバイルアプリのサポートが充実しています。',
        items: [
          '**パラメータと学習：** 3Bパラメータ；チャットとツール使用のためのinstruction-tuningを持つMetaの大規模事前学習コーパスで学習。8Bおよび70B版と同じLlama 3アーキテクチャ。',
          '**メモリ使用量：** Q4_K_Mで~2.2 GB、Q5_K_Mで~2.8 GB。8GB以上の端末にOS余裕を持って収まる；他のアプリを閉じれば6GB端末でも動作。',
          '**速度（tokens/sec）：** iPhone 17 Pro ~16〜22、iPhone 16 Pro ~12〜18、Galaxy S25 Ultra ~12〜18、iPhone 14 Pro ~7〜11。',
          '**品質の強み：** 幅広い世界知識、堅牢なtool callingおよびfunction calling対応（4B未満のモデル中クラス最高）、信頼性の高いチャット動作、特定タスク（医療、法律、コーディング）向けのfine-tuneの成熟したエコシステム。',
          '**品質の弱み：** Phi-4 Miniよりchain-of-thought推論が弱い、同サイズでわずかに低いMMULスコア、Gemma 3 4Bより自然な会話トーンが少ない。',
          '**最適用途：** tool callingまたはfunction callingが必要なモバイルアプリ（ローカル文書上のRAG、オンデバイスエージェントワークフロー）、または最大のコミュニティfine-tuneライブラリを持つモデルを求めるユーザー。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'オンデバイスのエージェントワークフローには、このガイドではLlama 3.2 3Bを選びます。[Ollamaライブラリ](https://ollama.com/library/llama3.2)はこのモデルにtoolsタグを付け、得意なタスクにツール利用を挙げています。エージェント層は[ローカルAIエージェントとMCP 2026](/ja/power-local-llm/local-ai-agents-with-mcp)を参照してください。Phi-4 MiniとSmolLM 2もtool callが可能です。このガイドには、tool callingの信頼性を実測して比較した結果はありません。',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3とGemma 3n：新しい小型モデル',
        content:
          '**SmolLM 3（Hugging Face、2025年7月）とGemma 3n（Google）は、読者から最もよく質問される2つの新しい小型モデルです。どちらも、公開時点で実機で検証されたtokens/secの数値がないため、上記の6モデルの速度比較には含まれていません。** このページの最終更新時点でSmolLM 4は存在しません：Hugging Faceは公開しておらず、SmolLM 3がSmolLMファミリーの最新世代でした。',
        items: [
          '**SmolLM 3（3B）：** 約11兆トークンで学習された3Bパラメータのモデルで、思考モードと非思考モードを備えています。学習時のコンテキストは64kで、推論時にはYaRNによる外挿で最大128kまで扱えます。公式の対応言語は英語、フランス語、スペイン語、ドイツ語、イタリア語、ポルトガル語です。Hugging Faceは、ベースモデルのベンチマークでより大きなQwen3 4BやGemma 3 4Bと競合する性能だと報告しつつ、Qwen3 4Bが総じて最高スコアだとも述べています。',
          '**スマートフォンでのSmolLM 3：** 3BパラメータはLlama 3.2 3Bと同じサイズクラスなので、Q4_K_Mのファイルは約2 GB、クラス別表の8GB RAM帯が目安になります。これはパラメータ数からの推定であり、実測値ではありません。',
          '**Gemma 3n（E2BとE4B）：** 「E」はeffective parameters（実効パラメータ）を表します。E2Bは50億を超える生のパラメータを読み込みますが、パラメータのスキップとper-layer-embeddingのキャッシュにより、メモリ負荷が20億弱（1.91B）で動作できます。Gemma 3nはテキスト、画像、音声の入力に対応し、140以上の言語で学習され、コンテキストウィンドウは32Kトークンです。',
          '**どちらを選ぶか：** 英語または主要なヨーロッパ言語で、思考モードのある3Bモデルが欲しいならSmolLM 3。アプリが画像や音声の入力に対応しているならGemma 3n。それ以外は、上記の6モデルが引き続き定番のデフォルトです。なお、Googleはその後、同じ用途向けのGemma 4 E2B/E4Bを公開しています。次のセクションをご覧ください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '新しい小型モデルは、速度より先にRAMで判断してください。まずQ4_K_Mのファイルサイズを調べ、クラス別表と照らし合わせてから、ベンチマークの主張を読みます。アプリの対応はモデルの公開に遅れることもあります — アプリのキュレーションリストにモデルがない場合は、Hugging FaceからGGUFをサイドロードしてください。',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4・Qwen3.5・Granite 4.2・Ministral 3：最新の小型モデル',
        content:
          '**スマートフォンやノートPCで動かせる新しい小型モデルの系列が4つあります。Gemma 4（E2B、E4B）、Qwen3.5（0.8B、2B、4B）、Granite 4.2（3B）、Ministral 3（3B）です。PromptQuorumはいずれもテストしておらず、端末上のtokens/secの検証済みの数値がないため、6モデルの速度比較にも含めていません。** 下の表は、各社とOllamaライブラリが公開している情報をまとめたものです。ダウンロードサイズをお使いのスマートフォンのRAMと照らし合わせてください。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B、Qwen3.5 0.8B/2B/4B、Granite 4.2 3B、Ministral 3 3Bは、スマートフォンで動かせる可能性のある最新の小型モデルです。4系列ともApache 2.0ライセンスと記載されており、PromptQuorumはいずれもテストしていません。',
          },
          {
            type: 'plain-terms',
            text: 'これらのモデルは比較対象の6モデルより新しいため、スマートフォン上の検証済みの速度の数値がありません。今日確認できるのはダウンロードサイズで、これはモデルが必要とするRAMのおおよその目安になります。まずファイルサイズをスマートフォンのRAMと比べ、次にお使いのアプリで1つずつ試してください。',
          },
        ],
        items: [
          '**Gemma 4（Google）：** 公開時の発表記事では、スマートフォンなどのエッジ端末向けのEffective 2B（E2B）とEffective 4B（E4B）が紹介されています。画像と音声の入力、128Kのコンテキストウィンドウ、Apache 2.0ライセンスに対応します。Googleは、推論時に有効になる実効パラメータ数でこれらを説明しています。Ollamaのダウンロードはその数字から想像されるサイズより大きいため、名前ではなくファイルサイズをRAMと比べてください。',
          '**Qwen3.5（Alibaba Qwen）：** ネイティブのマルチモーダル（テキストと画像）で、モデルカードによれば201の言語と方言に対応し、Ollamaによれば256Kのコンテキストウィンドウを持ちます。モデルカードには、パラメータ規模を踏まえ、小型モデルはプロトタイピング、タスク特化のファインチューニング、その他の研究・開発用途を想定していると記載されています。',
          '**Granite 4.2 3B（IBM）：** テキスト専用の3Bモデルで、思考モードを内蔵し、ネイティブで128Kのコンテキストに対応し、Apache 2.0ライセンスです。モデルカードには、英語、ドイツ語、スペイン語、フランス語、日本語、ポルトガル語、アラビア語、韓国語、中国語など12言語がテスト済みと記載されています。Ollamaでは`granite4.2:3b`を使います。タグだけの`granite4`は旧世代のGranite 4.0です。',
          '**Ministral 3 3B（Mistral AI）：** 3.4Bの言語モデルと0.4Bのビジョンエンコーダーで構成され、画像入力、256Kのコンテキストウィンドウ、Apache 2.0ライセンスに対応します。モデルカードには、英語、フランス語、スペイン語、ドイツ語、イタリア語、ポルトガル語、オランダ語、中国語、日本語、韓国語、アラビア語が記載されています。',
          '**お使いのスマートフォンに合うか：** いずれも上のティア別の表には含まれていません。ファイルサイズだけで見ると、Qwen3.5 0.8B（約1.2 GB）はRAM 6 GBのティア、2.2 GB〜3.3 GBのダウンロード（Granite 4.2 3B、Qwen3.5 2Bと4B、Ministral 3 3B）はRAM 8 GBのティアに当たります。Gemma 4 E2B（4.6 GB〜）とE4B（6.6 GB〜）は8 GBのスマートフォンでは余裕が少ないため、RAM 12 GBの機種のほうが無難です。これらはファイルサイズからの推定で、実測ではありません。',
        ],
        columns: ['モデル', 'サイズ', 'コンテキスト', '入力', 'ライセンス', 'Ollamaのダウンロード'],
        rows: [
          { 'モデル': 'Gemma 4', 'サイズ': 'E2B、E4B（ほかに12B、26B、31B）', 'コンテキスト': '128K（E2B、E4B）', '入力': 'テキスト、画像、音声（E2B、E4B）', 'ライセンス': 'Apache 2.0', 'Ollamaのダウンロード': 'e2bは4.6 GB〜、e4bは6.6 GB〜' },
          { 'モデル': 'Qwen3.5', 'サイズ': '0.8B、2B、4B（ほかに9B〜122B）', 'コンテキスト': '256K', '入力': 'テキスト、画像', 'ライセンス': 'Apache 2.0', 'Ollamaのダウンロード': '0.8bは1.2 GB〜、2bは2.7 GB〜、4bは3.3 GB〜' },
          { 'モデル': 'Granite 4.2', 'サイズ': '3B（ほかに8B、30B）', 'コンテキスト': '128K', '入力': 'テキスト', 'ライセンス': 'Apache 2.0', 'Ollamaのダウンロード': '3b：2.2 GB' },
          { 'モデル': 'Ministral 3', 'サイズ': '3B（ほかに8B、14B）', 'コンテキスト': '256K', '入力': 'テキスト、画像', 'ライセンス': 'Apache 2.0', 'Ollamaのダウンロード': '3b：3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '表のサイズは、e2bや2bのような短いタグについてOllamaが掲載している最小値です。量子化の種類を指定した別名のタグは、これより小さい場合があります。画像や音声の入力に対応するモデルは、同じパラメータ数のテキスト専用モデルより大きくなる場合があります。ダウンロードする前に必ずファイルサイズを確認してください。',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'モバイル向け量子化：Q4_K_Mがデフォルト',
        content:
          '**Q4_K_Mは2026年のモバイルLLM推論の標準量子化です — ファイルサイズを4分の1にしながら元のモデル品質の~95%を保持します。** Q5_K_MまたはQ6_Kは、RAM 12GB以上の端末（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）で余分なメモリが本当に空いている場合のみ使用してください。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_Mがモバイルのデフォルト — 4分の1のサイズで~95%の品質。Q5_K_M / Q6_KはRAM 12GB以上の端末でのみ価値があります。',
          },
          {
            type: 'plain-terms',
            text: 'Hugging Faceのモデルはフル精度で公開されています（各パラメータが16ビット数として保存）。スマートフォンでは量子化バージョンをダウンロードします。各パラメータが4ビットに圧縮され、ファイルが4倍小さくなり推論が約4倍速くなり、わずかな品質コストが発生します。Q4_K_Mは2026年にスマートフォンのための適切なバランスとしてコミュニティが定着した変種です。Q数値が高いほど（Q5、Q6、Q8）圧縮が少なく品質が高いですが、ファイルが大きくなります；Q4がスマートフォンの制約に対するスイートスポットです。',
          },
        ],
        items: [
          '**Q4_K_M（推奨デフォルト）：** K-quantsと「M」混合精度を持つ4ビット量子化。元の品質の~95%。2026年のモバイル標準。6つすべてのモデルがHugging FaceでこのフォーマットでAvailable。',
          '**Q5_K_M（RAM 12GB以上の端末向け）：** 5ビット量子化。元の品質の~98%。ファイルが~25%大きい。iPhone 17 Pro / Pro Max（12 GB）またはGalaxy S25 Ultra（12 GB）でPhi-4 MiniとLlama 3.2 3Bに価値がある；8GB端末ではRAMコストに見合わない。',
          '**Q6_K（めったに必要ない）：** 6ビット量子化。元の品質の~99%。ファイルが~50%大きい。品質がどうしても重要なモデルを実行するメモリが豊富な端末のみ（例：長文の下書きで各品質ポイントが重要な場合）。',
          '**Q8_0（モバイルでは避ける）：** 8ビット量子化。元の品質の~99.5%。Q4_K_Mの約2倍のサイズ。スマートフォンではRAMコストに見合わない；デスクトップ/ラップトップ用に。',
          '**Q3_K_M / Q2_K（非常に制約された端末のみ）：** 3ビットおよび2ビット量子化。品質が~85〜90%に低下。Q4_K_MのGemma 3 1Bでも収まらない場合のみ使用（2026年ではまれ）。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '「どちらが良いかテストする」ために同じモデルを複数の量子化でダウンロードしないでください。Q4_K_MとQ5_K_Mの品質差は実在しますが小さく、256GBのスマートフォンに5GB以上の冗長な変種を保存することになります。Q4_K_Mを選び、1週間実際に使用してから、品質が不十分だという具体的な証拠がある場合のみQ5_K_Mにアップグレードしてください。',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-ja.svg',
        imageCaption: 'モバイル向けGGUF量子化レベル：Q4_K_Mは6GB以上のスマートフォンのデフォルト（~95%品質、ファイルサイズはFP16の約0.3倍）；Q5_K_MとQ6_Kは12GB以上のみ；Q8_0はデスクトップのみ；Q3_K_Mは4GBの最終手段。',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'モデルのダウンロードサイズ（MB）',
        content:
          '**Q4_K_Mでは、6モデルのサイズは~720 MB（Gemma 3 1B）から~2,900 MB（Gemma 3 4B）までです。** 推論のオーバーヘッドとして、ファイルサイズに加えて約500 MBの余分なRAMを見込み、保存する3B〜4Bモデル1つにつき最低3 GBの空きストレージを確保してください。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_Mのファイルサイズ：Gemma 3 1B ~720 MB、Qwen3 1.7BとSmolLM 2 ~1,100 MB、Llama 3.2 3B ~2,200 MB、Phi-4 Mini ~2,700 MB、Gemma 3 4B ~2,900 MB。',
          },
          {
            type: 'plain-terms',
            text: 'ダウンロードするファイルのサイズは、モデルの実行中に占有するRAMの量とほぼ同じで、そこに少しのオーバーヘッドが加わります。だからこそ、端末と照らし合わせるべき数値はパラメータ数ではなくファイルサイズです。モデルとOSを合わせてRAMに収まらないと、回答の途中で端末がアプリを終了させてしまいます。',
          },
        ],
        columns: ['モデル', 'Q4_K_Mサイズ（MB）', '最小スマホRAM', 'サイズと品質のメモ'],
        rows: [
          { 'モデル': 'Gemma 3 1B', 'Q4_K_Mサイズ（MB）': '~720', '最小スマホRAM': '4 GB', 'サイズと品質のメモ': '実用になる最小のモデル；短い回答向け' },
          { 'モデル': 'Qwen3 1.7B', 'Q4_K_Mサイズ（MB）': '~1,100', '最小スマホRAM': '6 GB', 'サイズと品質のメモ': 'MBあたりの多言語出力が最良' },
          { 'モデル': 'SmolLM 2 1.7B', 'Q4_K_Mサイズ（MB）': '~1,100', '最小スマホRAM': '6 GB', 'サイズと品質のメモ': '返答が速い；軽い推論向け' },
          { 'モデル': 'Llama 3.2 3B', 'Q4_K_Mサイズ（MB）': '~2,200', '最小スマホRAM': '8 GB（6 GBはぎりぎり）', 'サイズと品質のメモ': '4Bモデルより小さい；tool callingが最良' },
          { 'モデル': 'Phi-4 Mini', 'Q4_K_Mサイズ（MB）': '~2,700', '最小スマホRAM': '8 GB', 'サイズと品質のメモ': 'パラメータあたりの推論能力が最強' },
          { 'モデル': 'Gemma 3 4B', 'Q4_K_Mサイズ（MB）': '~2,900', '最小スマホRAM': '8 GB', 'サイズと品質のメモ': '最大のファイル；自然な要約；画像入力に対応' },
        ],
        note:
          '**バイトあたりの精度について：** この記事には独自の精度ベンチマークがないため、最後の列は定性的な目安として扱ってください。オフラインの要約では、1.1 GBのモデル（Qwen3 1.7B、SmolLM 2）が効率の良い中間点で、2.7 GBを割けるならPhi-4 Miniが品質の上限です。',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'クラス別判定：ハイエンド vs ミッドレンジ vs エントリー',
        content:
          '**端末クラスがモデルの上限を決定します — チップの世代とRAMはブランドより重要です。** ハイエンドスマートフォン（RAM 8GB以上、A18 Pro / A19 Pro / Snapdragon 8 Elite）は3.8B〜4Bモデルを快適に動作させます；ミッドレンジ（RAM 6〜8GB、旧ハイエンドチップ）は1.7B〜3B；バジェットまたは旧端末（RAM 4〜6GB）は1B〜1.7Bです。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ハイエンド端末（8GB以上）→ Phi-4 Mini 3.8B；ミッドレンジ（6〜8GB）→ SmolLM 2 1.7BまたはLlama 3.2 3B；バジェットまたは旧端末（4〜6GB）→ Gemma 3 1B（4GB）またはQwen3 1.7B（6GB）。',
          },
          {
            type: 'plain-terms',
            text: '願望ではなく端末にモデルを合わせてください。6GB端末の3.8Bモデルは他のアプリがメモリを必要とするときに3秒のポーズとクラッシュを引き起こします。ハイエンド端末の1Bモデルは能力を無駄にします。OSと少なくとも1つの他のアプリを開いた状態で快適に動作する最大のモデルを選んでください。',
          },
        ],
        columns: ['端末クラス', '代表機種', '推奨モデル', '理由'],
        rows: [
          { '端末クラス': 'ハイエンド（RAM 8〜16GB）', '代表機種': 'iPhone 17 Pro / Pro Max、iPhone 16 Pro、Galaxy S25 Ultra、OnePlus 13、Galaxy S24 Ultra、Pixel 9 Pro、Pixel 9', '推奨モデル': 'Phi-4 Mini（3.8B Q4_K_M）', '理由': '使用可能な速度でチップが維持できる最も高精度なモデル' },
          { '端末クラス': '旧ハイエンド（RAM 8GB）', '代表機種': 'iPhone 15 Pro、iPhone 16', '推奨モデル': 'Llama 3.2 3BまたはPhi-4 Mini', '理由': 'tool calling向けにLlama 3.2 3B；品質向けにPhi-4 Mini' },
          { '端末クラス': 'ミッドレンジ（RAM 6〜8GB）', '代表機種': 'iPhone 14 Pro、Snapdragon 8 Gen 2端末', '推奨モデル': 'SmolLM 2 1.7BまたはQwen3 1.7B', '理由': '素早い速度；OSの余裕を持って収まる' },
          { '端末クラス': 'バジェット / 旧端末（RAM 4〜6GB）', '代表機種': 'iPhone 14、Snapdragon 7シリーズ中位、旧Android', '推奨モデル': 'Gemma 3 1B（4GB）またはQwen3 1.7B（6GB）', '理由': '一貫した出力を生成する最小の実用モデル' },
          { '端末クラス': '非常に古い（RAM 4GB）', '代表機種': 'iPhone SE 第3世代、旧4GB Android', '推奨モデル': 'Gemma 3 1B', '理由': '収まる唯一のモデル；推論は限られるが tokens/sec は速い' },
          { '端末クラス': '非対応（4GB未満）', '代表機種': 'iPhone SE 第2世代、旧Android', '推奨モデル': '代わりにホームマシンへのリモート接続', '理由': 'オンデバイスLLMは実用的でない；ホームOllamaサーバーのUIとしてタブレット/スマートフォンを使用' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'アプリ側については、iPhoneとAndroidの姉妹ガイドを参照してください — 各プラットフォームでこれらのモデルを実際に公開しているアプリを紹介しています。アプリの可用性がモデルの可用性に遅れる場合があります。モデルがアプリのキュレーションリストにない場合、Hugging FaceからGGUFとしてサイドロードできることが多いです。',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-ja.svg',
        imageCaption: 'スマートフォンランク別モバイルLLM推奨：ハイエンド（RAM 8–16GB）→ Phi-4 Mini 3.8B；旧ハイエンド（8GB）→ Llama 3.2 3B；ミッドレンジ（6–8GB）→ SmolLM 2 1.7B；バジェット（6GB）→ Qwen3 1.7B；旧機種（4GB）→ Gemma 3 1B。',
      },
      bestPhones: {
        id: 'best-phones',
        title: 'ローカルLLMに向くスマートフォン',
        content:
          '**ローカルAIに最適なスマートフォンは、RAMが最も多く、最新のフラッグシップチップを搭載した端末です。** この記事の目安の数値では、iPhone 17 Pro（A19 Pro）が最速で、Galaxy S25 Ultra（Snapdragon 8 Elite）は同じQ4_K_Mファイルでおよそ10〜20%遅くなります。RAMが収まるモデルを決め、チップがその速さを決めます。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '3B〜4Bモデルには8GB以上のRAM、Q5_K_Mには12GBを備えた端末を選んでください — この記事で使用した端末は、iPhone 17 Pro / 17 Pro Max、iPhone 16 Pro、Galaxy S25 Ultra、OnePlus 13です。',
          },
          {
            type: 'plain-terms',
            text: 'まず端末のRAMを確認してください。それが動かせる最大のモデルを決めます。次に重要なのがチップの世代で、こちらは速度を左右します。ローカルAIのために新しい端末を買う必要はありません：今お持ちの端末でも1B〜1.7Bのモデルはフル速度で動き、最近のフラッグシップが必要になるのは3B〜4Bモデルだけです。',
          },
        ],
        items: [
          '**まずRAM：** 4GBで動くのはGemma 3 1Bのみ；6GBで1.7Bモデル；8GBで3B〜4Bモデル；12GB（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）ならQ5_K_Mにも余裕があります。Androidには同じ機種でRAMの異なるモデルが複数あるため、端末の仕様でRAMを確認してください。',
          '**次にチップ：** この記事の速度の元になっているのは、A19 ProとA18 Pro（iPhone）、Snapdragon 8 Elite（Androidのフラッグシップ）です。古いフラッグシップのチップでも同じモデルは動きますが、速度は落ちます — iPhone 14 ProでのPhi-4 Miniは~6〜10 tok/secです。',
          '**iPhoneとAndroidの違い：** 同じQ4_K_Mファイルでは、この記事の数値でiPhoneが10〜20%速くなります。主な理由は、MLC ChatがApple Metalを使うのに対し、Android上のTermux+OllamaはCPUのみで動作し、Snapdragon NPUを使わないことです。より良いAndroid向けランタイムがあればこの差は縮まります；限界はハードウェアではありません。',
          '**発熱とバッテリー：** 生成を続けるとチップに負荷がかかり続け、端末は熱を持つとクロック速度を下げるため、長いセッションではtokens/secが低下します。この記事には、スロットリングの実測値はありません。現実的な対策は、より小さなモデルを使うこと（Gemma 3 1Bは消費電力が3B〜4Bモデルよりはるかに少なく、3B〜4Bモデルは回答あたり2〜3倍の電力を消費します）、出力を短くすること、モデルの実行中は充電しないことです。',
          '**ストレージ：** 3B〜4Bモデルは1つあたり2.2〜2.9 GBを占めます。バリアントを大量に並べるのではなく、1〜2モデル分の空きを確保してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ミッドレンジのAndroid端末（Samsung Galaxy Aシリーズなど）をお使いですか？ お使いの機種のRAMバリアントを調べ、クラス別表を参照してください：8GBならSmolLM 2 1.7BまたはLlama 3.2 3B、6GBなら1.7Bモデル、4GBならGemma 3 1Bが動きます。チップよりRAMの数値のほうが重要です。',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'スマートフォンのマルチモーダル：画像キャプションと代替テキスト',
        content:
          '**6つの主要モデルのうち、画像を扱えるのはGemma 3 4Bだけです；Gemma 3 1B、Phi-4 Mini、Llama 3.2 3B、Qwen3 1.7B、SmolLM 2はテキスト専用です。** Googleは、Gemma 3の4B、12B、27Bをビジョン対応としています。Gemma 3n（E2B / E4B）は画像と音声の入力に対応し、Hugging FaceのSmolVLM2ファミリー（256M、500M、2.2Bパラメータ）は最初からビジョンと動画向けに作られています。',
        items: [
          '**フラッグシップ端末での画像キャプションのおすすめ：** Gemma 3 4B（Q4_K_Mで~2.9 GB、RAM 8GB以上）。6つのうち、写真を読み取ってキャプションや代替テキストを書けるのはこれだけです。',
          '**エントリー端末またはCPUのみのAndroid：** SmolVLM2 256Mまたは500Mは、Hugging Faceファミリーで最小のビジョンモデルであり、非力なハードウェアでの現実的な出発点です。この記事には、これらの検証済みの速度データはありません。',
          '**本当の制約はアプリの対応：** llama.cppベースのアプリでは、画像入力にモデルとは別のビジョンプロジェクターファイルが必要です。アプリがそのモデルの画像入力を提供していなければ、ビジョン対応モデルでもテキストでしかチャットできません。ダウンロードする前にアプリを確認してください。',
          '**代替テキストのワークフロー：** 見えているものを1〜2文の平易な文章で説明するよう依頼し、公開する前に結果を読んで確認してください。小型のビジョンモデルは画像内の文字を読み間違えたり、人物や物を誤ってラベル付けしたりすることがあるため、アクセシビリティやSNS投稿向けのものには必ず人の目によるチェックを入れてください。',
          '**レイテンシの目安：** 画像のエンコードを含める前の、トークン生成だけで、Phi-4 Miniは1トークンあたり~55〜77 ms（13〜18 tok/sec）、Gemma 3 1Bは1トークンあたり~22〜29 ms（35〜45 tok/sec）かかります。したがって、スマートフォンでのキャプション生成で100 ms未満のエンドツーエンド応答を目指すのは現実的ではありません。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '細かい文字だらけの文書、レシート、スクリーンショットには、クラウドモデルかデスクトップのビジョンモデルを使ってください。オンデバイスのキャプションは、たまに外しても直しやすい写真の短い説明に最適です。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある失敗',
        items: [
          '**スマートフォンのRAMが許容する以上に大きいモデルを選ぶ。** 6GB端末のPhi-4 Miniは~6〜10 tok/secで動作し、iOS/Androidが他のアプリのためにメモリを回収するとクラッシュします。クラス別表に従ってモデルを端末クラスに合わせてください。',
          '**同じモデルの複数の量子化バリアントをダウンロードする。** Q4_K_Mを選んで止めてください。256GBのスマートフォンに5GB以上の冗長なQ5/Q6バリアントは無駄なストレージであり、品質の差は日常のチャットでは知覚できません。',
          '**多段階推論にSmolLM 2 1.7Bを使用する。** 高速ですが、最も賢いわけではありません。chain-of-thoughtタスク（数学、計画、複雑な推論）では、遅いtokens/secが気になっても、Phi-4 Miniを使用してください。品質のない速度はただ速い間違いの答えです。',
          '**多言語プロンプトプレフィックスなしでPhi-4 Miniに英語以外の出力を求める。** 品質は言語によって異なる可能性があり、このガイドには実測した比較結果がありません。プロンプトで出力言語を指定し、結果が弱い場合はQwen3 1.7Bを試してください。',
          '**これらのモデルにクラウドAI品質を期待する。** 6つすべてが1B〜4Bであり、大型のクラウドモデルに比べて明らかに劣る結果を想定してください。特に複雑な推論で差が出ます。得意なこと（プライベートチャット、要約、下書き、翻訳）に使用し、70B以上のモデルが必要なことにはクラウドまたはリモート接続を使用してください。',
          '**Phi-4 Mini（3.8B）を古いPhi-3 Mini（3.8B）と混同する。** パラメータ数は共有していますが、Phi-4 Miniの学習データとchat templateは異なります。GGUFファイル名のモデル識別子を常に確認してください — `phi-3-mini-4k-instruct`ではなく`phi-4-mini-instruct`。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          'Phi-4 Mini技術レポート — [Microsoft Research](https://arxiv.org/abs/2503.01743)（2025年2月）。',
          'Gemma 3技術レポート — [Google DeepMind](https://blog.google/technology/developers/gemma-3/)（2025年）。',
          'SmolLM 2モデルカード — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct)（2024年）。',
          'Qwen 3技術レポート — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/)（2025年）。',
          'Llama 3.2モデルカード — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/)（2024年）。',
          'SmolLM3の発表 — [Hugging Face blog](https://huggingface.co/blog/smollm3)（2025年7月）。',
          'Gemma 3nのモデル概要 — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n)。',
          'Gemma 3のビジョン対応（4B、12B、27B） — [Google blog](https://blog.google/technology/developers/gemma-3/)。',
          'SmolLMとSmolVLM2のモデルファミリー — [Hugging Face TB organization](https://huggingface.co/HuggingFaceTB)。',
          'Q4_K_M量子化リファレンス — [llama.cppドキュメント](https://github.com/ggerganov/llama.cpp)。',
          'Gemma 4の発表記事 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)。',
          'Qwen3.5のモデルカード（Qwen3.5-2B） — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B)。',
          'Granite 4.2 3Bのモデルカード — [IBM（Hugging Face）](https://huggingface.co/ibm-granite/granite-4.2-3b)。',
          'Ministral 3 3Bのモデルカード — [Mistral AI（Hugging Face）](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512)。',
          'ダウンロードサイズとコンテキストウィンドウ — [Ollamaライブラリ](https://ollama.com/library)。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'iPhoneで最速のモバイルモデルはどれですか？',
            a: 'Gemma 3 1BはiPhone 17 Proで~35〜45 tokens/secと絶対的に最速ですが、このラインナップで最小のモデルです。1.7B〜1.7Bモデル（速度と品質のバランスが取れている）の中では、SmolLM 2 1.7Bが~26〜32 tokens/secで最速です。ハイエンド品質の出力を生成するモデルの中では、Phi-4 Miniが~13〜18 tokens/secで最速の「賢い」オプションです。用途に応じて選んでください：応答速度が深さより重要ならSmolLM 2；深さが重要ならPhi-4 Mini。',
          },
          {
            q: 'Gemma 3 2BやGemma 3 7Bというモデルは存在しますか？',
            a: 'いいえ。Gemma 3は公式に270M、1B、4B、12B、27Bの5サイズで提供されており、Gemma 3 2BやGemma 3 7Bは存在しません。この混同はGemma 2に由来することが多く、Gemma 2には実際に2Bモデル（Google DeepMind、2024年7月）が9B・27Bと共に存在していました。「Gemma 3 2B」に最も近いものを探しているなら、実在する選択肢はGemma 3 1B（より小型・高速）とGemma 3 4B（より大型・高精度）の2つで、どちらも本記事で比較しています。2026年4月にはGoogleがGemma 4も発表しており、こちらは異なるサイズ構成（Effective 2BとEffective 4B、26B MoEおよび31B denseバリアント）を採用しています。Gemma 4はGemma 3とは別のモデルファミリーであり、この更新時点では実機でのtokens/sec検証データが存在しないため、本記事のモバイル速度比較にはまだ含まれていません。',
          },
          {
            q: 'これらのモデルはGPUが必要ですか、それともCPUのみで動作しますか？',
            a: '6つのモデルすべてが専用GPUなしで動作します。iPhoneではMLC ChatがAppleのMetal APIを使ってGPU上で推論を高速化しますが、PocketPal AIとLLM Farm（llama.cpp）は主にCPU上で動作します。AndroidではTermux+Ollamaは現在CPUのみで動作しており、Snapdragon Hexagon NPUをまだ活用していません。これが同じQ4_K_MファイルでもAndroidのtokens/secがiPhoneよりおよそ10〜20%低い理由です（上記の比較表を参照）。実際には、Galaxy S25 Ultra上のPhi-4 MiniはCPUのみで約10〜15 tokens/secで動作しており、このラインナップのどのモデルも実用的な出力を得るために専用GPUを必要としません。',
          },
          {
            q: 'Phi-4 MiniはiPhone上で7Bモデルを本当に上回りますか？',
            a: '比較する7Bモデルによって異なり、本ガイドではPhi-4 Miniをいずれのモデルとも実測比較していません。MicrosoftのPhi-4ファミリーの技術報告書は、合成データを多く含む学習データにより、サイズの割に高い推論性能を報告しています。新しい7B〜8Bモデルは幅広い知識では依然として上回る可能性があります。スマートフォンでは7Bモデルは通常遅すぎて実用的でないため、Phi-4 Miniを自分のプロンプトで試してください。',
          },
          {
            q: 'SmolLM 2は4年前のスマートフォンで動作しますか？',
            a: 'はい、ほとんどの4年前のハイエンド端末で動作します。SmolLM 2 1.7BのQ4_K_Mにはモデル用に~1.1 GB RAMと推論オーバーヘッドに~500 MBが必要です — iPhone 13 Pro（6 GB）、iPhone 12 Pro Max（6 GB）、同等のAndroid（6 GB以上）に収まります。2021年の4GB端末（iPhone 12、Androidベース）では技術的にはロードしますが、他のメモリ負荷の下で不安定です；代わりにGemma 3 1Bを使用してください。',
          },
          {
            q: 'モバイルで翻訳に最適なモデルはどれですか？',
            a: '中国語、日本語、韓国語、アラビア語、ドイツ語、フランス語、スペイン語、ロシア語を含むペアにはQwen3 1.7B。モデルカードには100以上の言語と方言での多言語の指示追従と翻訳の強さが記載されています。このガイドにはPhi-4 MiniやLlama 3.2 3Bと実測して比較した結果はないため、使う言語ペアで試してください。ヨーロッパ言語ペアのみにはGemma 3 4Bが実用的な第2の選択肢です。英語と特定の言語間の一回限りの翻訳には、インストールされた翻訳アプリ（Google翻訳、DeepL）の方がローカルLLMより優れていることが多いです — ローカルモデルは翻訳を同じ会話内のチャットや要約と組み合わせる必要がある場合に輝きます。',
          },
          {
            q: 'これらのモデルをうまく使うにはハイエンドスマートフォンが必要ですか？',
            a: 'いいえ、最大のモデル（Phi-4 Mini 3.8B、Gemma 3 4B、Llama 3.2 3B）のみです。RAM 6〜8GBのミッドレンジ端末はSmolLM 2 1.7BとQwen3 1.7Bを実用的な速度で動作させます（iPhone 14 Proで~14〜22 tokens/sec、より高速なチップでは~20〜28）。RAM 4GBのバジェット端末はGemma 3 1Bを~10〜15 tokens/secで動作させます。正直な答え：まだハイエンド端末を持っていない場合、ローカルAIのために購入しないでください — 既存端末の小型モデルはほとんどの用途で十分です。',
          },
          {
            q: 'バッテリー消費が最も少ないモデルはどれですか？',
            a: 'Gemma 3 1Bが圧倒的に少なく — 最小のモデルはトークンあたりの計算が最少であり、CPU/GPU負荷が低く消費電力が低いことを意味します。SmolLM 2 1.7BとQwen3 1.7Bが続きます。3B〜4Bモデル（Phi-4 Mini、Llama 3.2 3B、Gemma 3 4B）は回答あたり2〜3倍の電力を消費します。バッテリーが最も重要な長距離フライトや長時間オフグリッド使用では、品質コストにもかかわらずGemma 3 1Bが正しい選択です。',
          },
          {
            q: 'モバイルモデルはマルチターンの会話に対応できますか？',
            a: '短い会話（5〜10ターン）なら対応できますが、それ以降は品質が低下します。モデルカードとOllamaライブラリには、SmolLM 2の8KからPhi-4 Mini、Llama 3.2 3B、Gemma 3 4Bの128Kまで、Gemma 3 1BとQwen3 1.7Bは32K〜40Kのコンテキストウィンドウが記載されています。ただしコンテキストが長いほどスマートフォンのRAMも多く使うため、アプリのコンテキスト設定を確認してください。会話がウィンドウを超えると、モデルは以前のターンを見失います。セッションを超えたメモリが必要な継続的なチャットのための実用的なパターンは：定期的に会話を要約し、要約を保存し、コンテキストとして返すことです。ほとんどのモバイルアプリ（PocketPal AI、Private LLM）はこれを自動的に行います；LLM Farmは手動設定が必要です。',
          },
          {
            q: 'これらのモデルは音声入力で使えますか？',
            a: 'はい、Whisperの音声テキスト変換レイヤーと組み合わせると使えます。2026年のモバイル向け標準オフライン音声スタックは：Whisper（smallまたはtinyモデル）による音声テキスト変換 → Phi-4 MiniまたはSmolLM 2による回答生成 → Apple TTSまたはAndroid TTSによる音声合成です。SmolLM 2 1.7Bは高いtokens/secにより音声ターンテイキングの応答性を維持するため、音声の最良のLLM選択です — 完全なパイプラインについては[スマートフォンでローカル音声アシスタントを構築する](/ja/power-local-llm/voice-assistant-local-mobile-offline)を参照してください。',
          },
          {
            q: '旅行でのオフライン使用に最適なモデルはどれですか？',
            a: '言語を切り替えて翻訳が必要な旅行には：Qwen3 1.7B。主に英語のリファレンスが必要な旅行（質問、旅行書類の要約、メールの下書き）には：ハイエンド端末のPhi-4 Mini、ミッドレンジ端末のSmolLM 2 1.7B。旅行はローカルAIの最強のユースケース全体です — ローミングデータ不要、クラウドAPIコスト不要、低接続エリアでのクラウド依存のリスクなし。旅行前にモデルをダウンロードしてください；適度な使用で1回の充電でフライト全体を通じて動作します。',
          },
          {
            q: 'ローカルLLMを動かすのに最適なスマートフォンは何ですか？',
            a: 'RAMが最も多く、最新のフラッグシップチップを搭載した端末です。この記事の目安の数値では、iPhone 17 Pro（A19 Pro）が最速で、Galaxy S25 Ultra（Snapdragon 8 Elite）は同じQ4_K_Mファイルでおよそ10〜20%遅くなります。Phi-4 Miniのような3B〜4Bモデルには8GB以上のRAMが必要で、12GB（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）ならQ5_K_Mにも余裕があります。すでにRAM 6GBの端末をお持ちなら、1.7Bモデルをフル速度で動かせるので、ローカルAIのためだけに新しい端末を買う必要はありません。',
          },
          {
            q: 'ローカルLLMを動かすとスマートフォンは熱くなりますか？',
            a: '生成を続けるとチップに高い負荷がかかり続けるため、端末が温まり、クロック速度が下がることがあります。その場合、長いセッションではtokens/secが低下します。この記事には、スロットリングの実測値はありません。温度を抑えるには、より小さなモデルを使い（Gemma 3 1Bは消費電力が3B〜4Bモデルよりはるかに少なく、3B〜4Bモデルは回答あたり2〜3倍の電力を消費します）、回答を短くし、モデルの実行中は充電しないようにしてください。',
          },
          {
            q: 'ミッドレンジのSamsung Galaxyなど、Android端末でもこれらのモデルは動きますか？',
            a: 'RAMが足りていれば動きます。お使いの機種のRAMバリアントを調べ、次のように照らし合わせてください：8GBならSmolLM 2 1.7BまたはLlama 3.2 3B、6GBならQwen3 1.7BまたはSmolLM 2 1.7B、4GBならGemma 3 1Bのみです。チップよりRAMのほうが重要で、チップが主に変えるのは速度です。この記事の目安の数値では、同じファイルでのAndroidのtokens/secはiPhoneより約10〜20%低くなります。',
          },
          {
            q: 'これらのモデルは何メガバイトありますか？',
            a: 'Q4_K_Mでは、Gemma 3 1B ~720 MB、Qwen3 1.7B ~1,100 MB、SmolLM 2 1.7B ~1,100 MB、Llama 3.2 3B ~2,200 MB、Phi-4 Mini ~2,700 MB、Gemma 3 4B ~2,900 MBです。ファイルのサイズは、モデルが実行中に占有するRAMにもほぼ等しく、そこに推論のオーバーヘッドとして約500 MBが加わります。Q5_K_Mのファイルは約25%大きくなります。',
          },
          {
            q: 'SmolLM 3やSmolLM 4はありますか？',
            a: 'SmolLM 3は存在します：Hugging Faceが2025年7月に公開した3Bパラメータのモデルで、思考モードと非思考モード、64kの学習コンテキスト（YaRNで最大128k）、英語・フランス語・スペイン語・ドイツ語・イタリア語・ポルトガル語への対応を備えています。このページの最終更新時点ではSmolLM 4は存在せず、Hugging Faceは公開していませんでした。SmolLM 3は、実機で検証された数値がないため、この記事の速度比較には含まれていませんが、3BなのでLlama 3.2 3Bと同じサイズクラスに入ります。',
          },
          {
            q: 'Gemma 3nとは何ですか？ スマートフォンではGemma 3より優れていますか？',
            a: 'Gemma 3nは、E2BとE4Bのサイズで提供される、オンデバイス利用のために作られたGoogleのモデルファミリーです。「E」はeffective parameters（実効パラメータ）を意味し、E2Bは50億を超える生のパラメータを読み込みますが、メモリ負荷が20億弱（1.91B）で動作できます。テキスト、画像、音声の入力に対応し、140以上の言語をカバーします。Gemma 3 4Bとはトレードオフが異なり、単純な上位互換ではありません。また、検証済みの数値がまだないため、この記事の速度比較には含まれていません。',
          },
          {
            q: 'スマートフォンのLLMで画像キャプションや代替テキストは書けますか？',
            a: 'ビジョン対応のモデルであれば可能です。ここで扱う6モデルのうち、画像を扱えるのはGemma 3 4Bだけで、残りの5つはテキスト専用です。Gemma 3nとSmolVLM2（256M、500M、2.2B）も画像を扱えます。llama.cppベースのアプリは別のビジョンプロジェクターファイルを必要とするため、アプリがそのモデルの画像入力を提供している必要があります。小型のビジョンモデルは文字を読み間違えたり物を誤ってラベル付けしたりすることがあるので、公開する前にすべてのキャプションを確認してください。',
          },
          {
            q: 'スマートフォン向けに2.5Bパラメータのモデルはありますか？',
            a: 'ここで扱う主流のスマートフォン向けモデルにはありません。最も近いサイズは、1.7Bクラス（SmolLM 2、Qwen3）と3Bクラス（Llama 3.2 3B、SmolLM 3）です。Gemma 3n E2Bが考え方として最も近く、50億を超える生のパラメータを読み込みますが、実効的なメモリ負荷は20億弱で動作します。',
          },
          {
            q: 'オフラインの要約で、MBあたりの精度が最も高いモデルはどれですか？',
            a: 'この記事には独自の精度ベンチマークがないため、答えは定性的なものになります。短い要約では、1.1 GBのモデル（Qwen3 1.7B、SmolLM 2 1.7B）が効率の良い中間点で、英語以外の文章ならQwen3です。メモリを割けるなら、6モデルのうち品質の上限はPhi-4 Mini（~2.7 GB）で、Gemma 3 1B（~720 MB）は、まとまった短い要約を作れる最小のモデルです。',
          },
          {
            q: 'スマートフォンのLLMは100ミリ秒未満で応答できますか？',
            a: '完全な回答では無理です。iPhone 17 Proでは、トークン生成だけでPhi-4 Miniは1トークンあたり~55〜77 ms（13〜18 tok/sec）、Gemma 3 1Bは~22〜29 ms（35〜45 tok/sec）かかるため、最速のモデルでも20トークンの返答におよそ0.5秒かかります。100 ms未満が現実的なのは、非常に短い分類出力のようなごく数トークンの場合だけで、チャットやキャプション生成では実現できません。',
          },
          {
            q: 'モバイルモデルは2027年でもまだ有用ですか？',
            a: 'はい、ただし具体的なモデル名は変わります。Gemma 4、Qwen3.5、Granite 4.2、Ministral 3などの新しい小型モデル系列は、このページですでに紹介しています。PromptQuorumはこれらをテストしていません。このカテゴリーは廃れません。具体的な選択が入れ替わります。',
          },
          { q: "スマートフォン向けにGemma 3より新しいGemmaはありますか？", a: "はい。[Googleの発表](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)によれば、GoogleはGemma 4を公開しており、スマートフォンなどのエッジデバイス向けの小型モデルE2BとE4Bが含まれています。このページはGemma 3を比較したもので、PromptQuorumはGemma 4のE2BとE4Bをテストしていません。" },
          {
            q: 'スマートフォンで試す価値のある新しい小型モデルはどれですか？',
            a: '6つの中核モデルのほかに、主な候補は4系列です。Gemma 4 E2BとE4B、Qwen3.5 0.8B・2B・4B、Granite 4.2 3B、Ministral 3 3Bです。モデルカードや発表記事によれば、4系列ともApache 2.0ライセンスで公開されています。PromptQuorumはいずれもテストしていないため、この記事に速度の数値はありません。まずOllamaのダウンロードサイズをスマートフォンのRAMと比べてください。',
          },
          {
            q: '新しい小型モデルのうち、画像や音声を扱えるのはどれですか？',
            a: 'Gemma 4 E2BとE4Bは、テキスト、画像、音声の入力に対応します。Qwen3.5とMinistral 3 3Bは、テキストと画像に対応します。Granite 4.2 3Bはテキスト専用です。お使いのアプリがそのモデルの画像や音声の入力に対応していないと、テキストでしかチャットできません。',
          },
          {
            q: 'Gemma 4 E2Bは「2B」モデルなのに、なぜダウンロードが4.6 GBなのですか？',
            a: '「E」はeffective（実効）パラメータの意味です。GoogleはE2BとE4Bを、ファイルサイズではなく推論時に有効になるパラメータ数で説明しています。Ollamaライブラリではgemma4:e2bが4.6 GB〜、gemma4:e4bが6.6 GB〜と掲載されています。名前ではなくファイルサイズをスマートフォンのRAMと比べてください。',
          },
          {
            q: 'スマートフォンでLiquid AIの代わりになる小型モデルはありますか？',
            a: 'Liquid AIは[LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B)を公開しています。モデルカードによると、テキスト専用で、4ビットでは約1 GBのメモリを使い、ライセンスはLFM Open License v1.0です。このページで同程度の大きさの代替候補はQwen3 1.7BとSmolLM 2 1.7Bです。PromptQuorumはLFM3をテストしていません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[2026年iPhoneのベストローカルLLMアプリ（WiFiなしでAIを動かす）](/ja/power-local-llm/best-local-llm-apps-iphone) — これらのモデルを読み込むiPhoneアプリについての姉妹ガイド。',
          '[2026年Androidのベストローカルモデルアプリ：6アプリを比較](/ja/power-local-llm/best-local-llm-apps-android) — これらのモデルを読み込むAndroidアプリについての姉妹ガイド。',
          '[スマートフォンでローカル音声アシスタントを構築する：Whisper + ローカルLLM](/ja/power-local-llm/voice-assistant-local-mobile-offline) — オフライン音声パイプラインでこれらのモバイルモデルを活用するニッチな用途。',
          '[タブレットでローカルAIを動かす：iPad Pro M4、Galaxy Tab S10、OnePlus Pad 2（2026年）](/ja/power-local-llm/run-ai-on-tablet-ipad-android) — 同じモデルラインナップを使うタブレット読者向けのプラットフォームガイド。',
          '[LLM量子化解説：Q4_K_M、Q5_K_M、GGUFフォーマット](/ja/local-llms/llm-quantization-explained) — この記事で言及されているQ4_K_Mデフォルトの量子化リファレンス。',
          '[2026年のベストローカルLLM](/ja/local-llms/best-local-llms) — モバイルだけでなく、すべてのハードウェアクラスをカバーする広範なモデルリファレンス。',
          '[ローカルLLMソフトウェアディレクトリ2026](/ja/directory) — すべてのプラットフォームにわたる注目すべきローカルLLMツールのディレクトリ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: '2026年手机端最佳LLM模型：Phi-4 Mini vs Gemma 3 vs SmolLM对比',
    seoTitle: '2026年手机端最佳LLM模型：6款本地大模型对比',
    intro:
      '2026年，六款小型语言模型几乎覆盖了所有移动端使用场景：Phi-4 Mini（3.8B）、Gemma 3 4B、Gemma 3 1B、SmolLM 2 1.7B、Qwen3 1.7B和Llama 3.2 3B。它们在tokens/sec速度、内存占用以及聊天、摘要、翻译和短文写作质量上各有不同。本指南对它们做对比，并给出iPhone 17 Pro和Galaxy S25 Ultra的参考速度估算（非PromptQuorum实测），按机型档次（旗舰/中端/入门）给出推荐，说明购买或继续使用哪款手机来跑本地AI，列出以MB为单位的下载大小，介绍较新的模型（SmolLM 3、Gemma 3n）和端侧图像描述，并解释为何Q4_K_M量化是移动端的标准选择。',
    metaDescription:
      '2026年手机最佳LLM：RAM 8GB以上选Phi-4 Mini，求快选SmolLM 2，多语言选Qwen3。六款手机端模型的速度、体积与RAM全面对比。',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-zh.webp',
    twitterDescription:
      '2026年移动LLM推荐：Phi-4 Mini（最智能）、SmolLM 2（高速）、Qwen3（多语言）、Gemma 3 1B（旧机型）、Gemma 3 4B（均衡）、Llama 3.2 3B（全能）。',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      '为iPhone或Android选择本地LLM模型的移动用户——包括旅行者、注重隐私的用户以及开发离线移动AI功能的开发者。',
    readTime: '阅读约12分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '移动端最佳LLM模型',
    targetKeywords: [
      '移动端最佳LLM模型',
      'phi-4 mini vs gemma 3',
      'smollm 2 手机',
      'qwen 3 1.7b 移动端',
      'llama 3.2 3b 手机',
      '手机端小型LLM',
      '最佳本地LLM 2026',
      '手机端LLM模型',
      '手机本地大模型',
      '最适合本地LLM的手机',
      'smollm 3',
      'gemma 3n',
      '端侧多模态模型',
    ],
    leadAnswerBlock:
      '**2026年，对于大多数旗舰手机（RAM 8GB以上），Q4_K_M量化的Phi-4 Mini（3.8B）是以可用速度运行的最智能模型（iPhone 17 Pro约13–18 tokens/sec）。** 对于6GB的旧款手机，Qwen3 1.7B或SmolLM 2 1.7B可以轻松运行并生成连贯的短文回答。在所有参考手机上，SmolLM 2 1.7B是1.7B–4B模型中tokens/sec最快的（Gemma 3 1B更快）。Qwen3 1.7B是最强的多语言选择（模型卡称支持100多种语言和方言，但未逐一列出）。当应用中无法使用Phi-4 Mini时，Gemma 3 4B是均衡的默认选择。Gemma 3 1B适合非常老旧的设备（RAM 4GB）。Llama 3.2 3B是应用支持最广泛的3B全能模型，工具支持最广泛。本地运行LLM的最佳手机，就是RAM最大、芯片最新的旗舰机——8GB RAM是运行3B–4B模型的实际下限，Q5_K_M则需要12GB。',
    quickAnswerTop: {
      question: '2026年移动端最佳本地LLM模型是哪款？',
      answer:
        'Phi-4 Mini（3.8B）是旗舰手机（RAM 8GB以上）上以可用速度运行的最智能模型——iPhone 17 Pro约13–18 tokens/sec。在所有参考手机上，SmolLM 2 1.7B是1.7B–4B模型中最快的（Gemma 3 1B更快）。Qwen3 1.7B是最佳多语言选择。Gemma 3 4B是均衡的默认选择。Gemma 3 1B可在非常旧的设备（RAM 4GB）上运行。Llama 3.2 3B是最佳3B全能模型。六款模型均应下载Q4_K_M GGUF格式——这是移动端标准量化，以四分之一的文件大小保留约95%的原始质量。',
      bullets: [
        'Phi-4 Mini（3.8B）——最智能的小型模型。最适合RAM 8GB以上手机（iPhone 17 Pro：约13–18 tok/sec）。',
        'Gemma 3 4B——均衡默认选择。质量不错，但在相同硬件上比Phi-4 Mini慢。',
        'Gemma 3 1B——适合旧机型（RAM 4GB）。速度快但推理深度有限。',
        'SmolLM 2 1.7B——在所有参考手机上是1.7B–4B模型中tokens/sec最快的。最适合中端设备上的快速聊天。',
        'Qwen3 1.7B——最强的多语言移动模型（100多种语言）。最适合翻译和非英语聊天。',
        'Llama 3.2 3B——应用支持最广泛的3B全能模型。tool calling、RAG和广泛兼容应用的最佳3B选择。',
        '量化：六款模型均下载Q4_K_M GGUF。仅在RAM 12GB以上且应用支持时使用Q5/Q6。',
      ],
      updatedDate: '2026-12-12',
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '如何选择移动端模型？', anchor: '#which-model' },
      { label: '移动端模型对比表', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini：最智能的小型模型', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B：均衡默认选择', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B：旧机型轻量选择', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B：tokens/sec最快', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B：最强多语言移动模型', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B：可靠的3B全能模型', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3与Gemma 3n：较新的小型模型', anchor: '#newer-models' },
      { label: 'Gemma 4、Qwen3.5、Granite 4.2 与 Ministral 3：最新的小型模型', anchor: '#latest-small-models' },
      { label: '移动端量化：Q4_K_M是默认标准', anchor: '#quantization' },
      { label: '模型下载大小（MB）', anchor: '#download-sizes' },
      { label: '档次判断：旗舰 vs 中端 vs 入门', anchor: '#per-tier-verdict' },
      { label: '适合运行本地LLM的手机', anchor: '#best-phones' },
      { label: '手机端多模态：图像描述与替代文本', anchor: '#on-device-vision' },
      { label: '常见误区', anchor: '#common-mistakes' },
      { label: '参考来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '延伸阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini（3.8B）是2026年最智能的小型模型。** 最适合RAM 8GB以上的旗舰手机——iPhone 17 Pro约13–18 tokens/sec，iPhone 16 Pro约10–15。在4B以下所有模型中，每参数推理能力最强。',
          '**在所有参考手机上，SmolLM 2 1.7B是1.7B–4B模型中tokens/sec最快的（Gemma 3 1B更快）。** iPhone 17 Pro约26–32 tok/sec，Galaxy S25 Ultra约20–28。当响应速度比回答深度更重要时（快速聊天、自动补全类任务）是最佳选择。',
          '**Qwen3 1.7B是最强的多语言移动模型。** 模型卡称支持100多种语言和方言，但没有逐一列出，使用前请先确认您需要的语言。翻译、非英语写作和旅行使用的首选。',
          '**Gemma 3 4B是均衡的默认选择。** 在相同硬件上比Phi-4 Mini略慢，但在聊天和摘要上质量相当。当应用中Phi-4 Mini不可用或偏好Google训练数据组合时的最佳选择。',
          '**Gemma 3 1B是旧机型的轻量选择。** 适合RAM 4GB（iPhone SE第3代、旧款Android）。多步推理有限，但在弱硬件上比其他任何模型都更快地生成连贯的1–2段回答。',
          '**Llama 3.2 3B是应用支持最广泛的3B全能模型。** 六款模型中tool calling支持最佳、应用兼容性最广、社区微调生态最丰富。在原始质量上略逊于Phi-4 Mini，但在边缘情况下更可靠。',
          '**Q4_K_M是2026年移动LLM推理的标准量化。** 以四分之一的文件大小保留约95%的原始质量。仅在RAM 12GB以上手机（iPhone 17 Pro / Pro Max）上且应用支持时使用Q5_K_M或Q6_K。',
          '**手机本地AI的首要决定因素是RAM，其次才是芯片。** RAM 8GB是运行3B–4B模型的实际下限；12GB（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）可为Q5_K_M留出余量。持续生成会使手机发热，长时间使用的解决办法是换更小的模型，而不是更大的。',
          '**六款模型中只有Gemma 3 4B支持图像输入。** 其余五款均为纯文本模型。SmolLM 3（3B）和Gemma 3n（E2B / E4B）是值得了解的较新模型，但目前尚无经过验证的端侧速度数据，因此未纳入本文的速度对比。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**对比模型：** Phi-4 Mini 3.8B、Gemma 3 4B、Gemma 3 1B、SmolLM 2 1.7B、Qwen3 1.7B、Llama 3.2 3B（均为Q4_K_M GGUF）。',
          '**参考设备：** iPhone 17 Pro（A19 Pro）、iPhone 16 Pro（A18 Pro，8GB）、Galaxy S25 Ultra（Snapdragon 8 Elite）、Pixel 9 Pro（Tensor G4）、OnePlus 13（Snapdragon 8 Elite）。本页的速度数据为参考估算，并非PromptQuorum实测；实际速度会因应用、运行时、量化方式、手机温度和设置而异。',
          '**推理引擎：** PocketPal AI / LLM Farm的llama.cpp（默认）、MLC Chat的MLC LLM（iPhone上Metal加速）、Termux的Ollama（Android）。',
          '**内存占用（Q4_K_M）：** Phi-4 Mini约2.7 GB、Gemma 3 4B约2.9 GB、Llama 3.2 3B约2.2 GB、Qwen3 1.7B约1.1 GB、SmolLM 2 1.7B约1.1 GB、Gemma 3 1B约720 MB。',
          '**最低RAM（运行时）：** 1.7B模型需6GB设备；3B–4B模型需8GB设备；仅Gemma 3 1B可在4GB设备上运行。',
          '**iPhone 17 Pro最快tokens/sec：** Gemma 3 1B约35–45、SmolLM 2约26–32、Qwen 3约24–32、Llama 3.2 3B约16–22、Phi-4 Mini约13–18、Gemma 3 4B约10–13。',
          '**量化来源：** 六款模型均可在Hugging Face以及PocketPal AI / MLC Chat / LM Studio上获取Q4_K_M GGUF格式。',
          '**下载大小（Q4_K_M，MB）：** Gemma 3 1B约720、Qwen3 1.7B约1,100、SmolLM 2约1,100、Llama 3.2 3B约2,200、Phi-4 Mini约2,700、Gemma 3 4B约2,900——见下方大小对照表。',
          '**未纳入速度对比的较新模型：** SmolLM 3（3B，Hugging Face，2025年7月）和Gemma 3n（E2B / E4B，Google）。图像输入：六款模型中仅Gemma 3 4B支持。',
          '**最新的小型模型（Ollama 模型库，PromptQuorum 未测试）：** Gemma 4 E2B/E4B（4.6 / 6.6 GB 起）、Qwen3.5 0.8B/2B/4B（1.2 / 2.7 / 3.3 GB 起）、Granite 4.2 3B（2.2 GB）、Ministral 3 3B（3.0 GB）。',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: '如何选择移动端模型？',
        content:
          '**对于大多数旗舰手机（iPhone 16 Pro / 17 Pro、Galaxy S25 Ultra、OnePlus 13），选择Phi-4 Mini（3.8B Q4_K_M）。** 它是4B以下最智能的模型，以可用的对话速度运行。仅在有特定需求时选择其他模型——速度（SmolLM 2）、多语言（Qwen3）或旧机型兼容（Gemma 3 1B）。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '旗舰机（RAM 8GB以上）选Phi-4 Mini（最智能），速度优先选SmolLM 2 1.7B，多语言选Qwen3 1.7B，4GB旧机选Gemma 3 1B，tool calling选Llama 3.2 3B，Phi-4 Mini不可用时的均衡默认选Gemma 3 4B。',
          },
          {
            type: 'plain-terms',
            text: '没有单一的最佳移动模型——正确的选择取决于你的设备和使用场景。如果手机是近两年的机型且有8GB以上RAM，安装Phi-4 Mini。如果主要用非英语聊天，安装Qwen3。如果想要更快的回复速度哪怕牺牲一些质量，安装SmolLM 2。如果手机较旧或只有4GB RAM，安装Gemma 3 1B。六款模型的差异真实存在，但足够小，任何一款都能给出连贯的回答——没有一款达到云端质量。',
          },
        ],
        decisionBlock: {
          title: '如何选择移动端模型',
          localIf: [
            'RAM 8GB以上旗舰机（iPhone 16 Pro/17 Pro、Galaxy S25 Ultra、OnePlus 13）→ Phi-4 Mini 3.8B',
            '需要比1B更大的模型且回复要快 → SmolLM 2 1.7B',
            '非英语使用（翻译、多语言聊天）→ Qwen3 1.7B',
            '需要广泛应用兼容性、tool calling或RAG → Llama 3.2 3B',
            'RAM 4GB的旧机型 → Gemma 3 1B',
            'Phi-4 Mini在你的应用中不可用，需要4B级质量 → Gemma 3 4B',
          ],
          cloudIf: [
            '多步推理、复杂代码生成或长文档分析 → 使用云端或远程连接到运行70B以上模型的本地机器',
            '密集文档OCR或对准确度要求高的图像分析 → 云端应用；简单的图像描述可在端侧用Gemma 3 4B完成（见下文手机端多模态一节）',
            '需要3000+token连贯性的长篇创意写作 → 云端或桌面端8B以上模型',
          ],
          quick: [
            '大多数用户的默认选择：Phi-4 Mini 3.8B',
            '1.7B–4B模型中最快：SmolLM 2 1.7B',
            '最佳多语言：Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '如果不确定，在旗舰机上先用Phi-4 Mini，在中端机上先用SmolLM 2 1.7B——两款都能在快速连接下5分钟内下载完成且可随时切换。用你真正关心的任务测试（一封需要摘要的真实邮件、一个真正想得到答案的问题）。如果质量可以接受，就定下来。如果不满意，通过PocketPal AI或LM Studio在30秒内切换到其他模型。',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-zh.svg',
        imageCaption: '移动端LLM选择4步指南：检查手机RAM，确定手机档次（4GB至8GB以上），选择使用场景（速度、多语言或质量），然后通过PocketPal AI或LM Studio安装Q4_K_M GGUF。',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '移动端模型对比表',
        content:
          '**下方四列表格是快速筛选层——按机型档次或使用场景选择对应行。** Tokens/sec数据为参考估算（非PromptQuorum实测），假设在iPhone 17 Pro上使用PocketPal AI（llama.cpp）运行Q4_K_M量化。iPhone 16 Pro上数据约低15–25%，Galaxy S25 Ultra上使用MLC Chat或Termux+Ollama约低10–20%。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini最智能、SmolLM 2 1.7B在1.7B–4B中最快、Qwen3 1.7B多语言最强、Gemma 3 1B最小可用、Llama 3.2 3B最强3B全能、Gemma 3 4B均衡默认。',
          },
          {
            type: 'plain-terms',
            text: '按大小从上到下阅读此表，或直接跳到与你机型档次对应的行。"适用场景"列显示该模型的优化方向——选择对你最重要的优势对应的行，忽略其他行。',
          },
        ],
        columns: ['模型', '参数量', 'tokens/sec（17 Pro）', '适用场景'],
        rows: [
          { '模型': 'Phi-4 Mini', '参数量': '3.8B', 'tokens/sec（17 Pro）': '约13–18', '适用场景': '最智能小型模型——旗舰机默认' },
          { '模型': 'Gemma 3 4B', '参数量': '4B', 'tokens/sec（17 Pro）': '约10–13', '适用场景': 'Phi-4 Mini不可用时的均衡默认' },
          { '模型': 'Gemma 3 1B', '参数量': '1B', 'tokens/sec（17 Pro）': '约35–45', '适用场景': '旧机型（RAM 4GB）' },
          { '模型': 'SmolLM 2', '参数量': '1.7B', 'tokens/sec（17 Pro）': '约26–32', '适用场景': '1.7B–4B中最快，高响应聊天' },
          { '模型': 'Qwen3', '参数量': '1.7B', 'tokens/sec（17 Pro）': '约24–32', '适用场景': '最佳多语言（100多种语言）' },
          { '模型': 'Llama 3.2', '参数量': '3B', 'tokens/sec（17 Pro）': '约16–22', '适用场景': '最强3B选项、tool calling、RAG' },
        ],
        note:
          '**速度与质量权衡说明：** 在同一芯片上，tokens/sec与参数量成反比——1B模型在相同硬件上比3.8B模型快约2.5–3倍。质量随参数量提升但非线性：得益于微软的训练数据组合，Phi-4 Mini（3.8B）的推理质量更接近7B模型而非1.7B模型。用此表做权衡：模型越快=回复越快，模型越智能=难题回答越好。',
        callouts: [
          {
            type: 'tip',
            text: 'iPhone 16 Pro的tokens/sec比此表中iPhone 17 Pro的数据约低15–25%——A18 Pro与A19 Pro芯片的差距。Galaxy S25 Ultra（Snapdragon 8 Elite）在相同Q4_K_M GGUF下比iPhone 17 Pro约低10–20%，主要因为Termux+Ollama在Android上还未能像MLC Chat利用Apple Metal那样充分利用Snapdragon Hexagon NPU。',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-zh.webp',
        imageCaption: '以Q4_K_M量化对比6款移动端LLM，并给出iPhone 17 Pro的参考速度：Phi-4 Mini（3.8B，约13–18词元/秒）最智能；SmolLM 2（1.7B，约26–32词元/秒）在1.7B–4B中最快；Qwen3（1.7B）多语言最强；Gemma 3 1B（约35–45词元/秒）适用于4GB旧机。',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini：最智能的小型模型',
        content:
          '**Phi-4 Mini（3.8B参数，微软，2025年2月）凭借针对推理优化的训练数据组合，成为2026年4B以下最智能的模型。** 尽管体量相似，在chain-of-thought任务上超越Gemma 3 4B和Llama 3.2 3B。在任何RAM 8GB以上手机上将其作为默认模型使用。',
        items: [
          '**参数与训练：** 3.8B参数；在微软精心策划的高质量网络文本、合成推理链和学术内容混合数据上训练。架构为带grouped-query attention的Transformer。',
          '**内存占用：** Q4_K_M约2.7 GB，Q5_K_M约3.5 GB。在iPhone 16 Pro / 17 Pro（8 GB）和Galaxy S25 Ultra（12 GB）上留有足够系统空间。',
          '**速度（tokens/sec）：** iPhone 17 Pro约13–18，iPhone 16 Pro约10–15，Galaxy S25 Ultra约10–15（Termux+Ollama），iPhone 14 Pro约6–10（慢但可用）。',
          '**质量优势：** chain-of-thought推理、摘要、事实问答、基础代码生成。在MMLU、GSM8K等标准基准测试中超越同等大小的开源模型。',
          '**质量短板：** 世界知识不如Llama 3.2 3B（Common Crawl数据较少）；创意写作不如Gemma 3 4B自然；英语以外的多语言不如Qwen3 1.7B。',
          '**最适合：** 希望在英语聊天、摘要和推理上使用最智能单一默认模型的旗舰机用户。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Mini从明确调用逐步推理的系统提示词中受益（"在回答之前请仔细思考"）。训练数据中推理链丰富，因此这种风格的提示词始终产生比简短指令更好的回答。对于快速聊天，不需要系统提示词；默认行为已经是对话式的。',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B：均衡默认选择',
        content:
          '**当应用中Phi-4 Mini不可用或偏好Google训练数据组合时，Gemma 3 4B（Google DeepMind，2025年）是均衡的默认选择。** 在相同硬件上比Phi-4 Mini略慢，但在聊天和摘要上质量相当，自然语言覆盖更广。',
        items: [
          '**参数与训练：** 4B参数；在Google精心策划的网络文本、代码和多语言数据混合上训练。与Gemma 2同一架构系列，支持更长上下文。',
          '**内存占用：** Q4_K_M约2.9 GB，Q5_K_M约3.7 GB。适合8GB以上手机；6GB手机上较紧张（改用Phi-4 Mini或更小模型）。',
          '**速度（tokens/sec）：** iPhone 17 Pro约10–13，iPhone 16 Pro约7–10，Galaxy S25 Ultra约7–10（架构差异导致尽管大小相近，但比Phi-4 Mini略慢）。',
          '**质量优势：** 自然的对话语气、强大的摘要能力、比Phi-4 Mini更广的世界知识（Common Crawl数据）、不错的多语言能力。',
          '**质量短板：** chain-of-thought推理弱于Phi-4 Mini；相同硬件上tokens/sec更慢；不总是移动应用中最先支持的模型。',
          '**最适合：** 希望以Phi-4 Mini替代选择使用Google训练模型的旗舰机用户，特别适合日常聊天、摘要和短文写作。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4B使用与Phi-4 Mini不同的chat template——确认你的应用使用正确的Gemma模板（带`<start_of_turn>`标记）。错误的模板会产生混乱或重复的输出。PocketPal AI、MLC Chat和LM Studio会自动检测；LLM Farm需要在模型设置中手动选择Gemma模板。',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B：旧机型轻量选择',
        content:
          '**Gemma 3 1B（Google DeepMind，2025年）是2026年最小的可用移动模型——Q4_K_M约720 MB，可在4GB RAM设备上运行。** 质量限于短篇连贯回答（1–2段），但它约720 MB，是本指南六款模型中唯一在Q4_K_M下小于1 GB的，因此本指南在弱硬件上选用它。',
        items: [
          '**参数与训练：** 1B参数；与4B模型相同的Gemma 3家族架构，但训练计算量更少。为边缘设备高效推理而训练。',
          '**内存占用：** Q4_K_M约720 MB，Q5_K_M约900 MB。可在iPhone SE第3代、iPhone 12/13、旧款Android（最低4GB RAM）上运行。',
          '**速度（tokens/sec）：** iPhone 17 Pro约35–45，iPhone 16 Pro约28–38，iPhone 14约20–28，旧款Android（4GB）约10–15。此列表中所有设备上最快的模型。',
          '**质量优势：** 速度快、内存占用低、短篇回答连贯、耗电少。',
          '**质量短板：** 多步推理弱、偏僻主题频繁出现事实错误、长篇生成（500+ tokens）重复、对话深度浅。',
          '**最适合：** 拥有低于6GB RAM门槛设备但仍想使用端侧AI的用户，或在长途飞行或低电量场景下优化续航的用户。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '将Gemma 3 1B用于短小精准的任务——单句摘要、一段式草稿、快速释义、主要语言对之间的简单翻译。避免要求它进行多段解释、多步推理或对偏僻事实精确度有要求的任务。提示词中加"简洁"二字能发挥它的优势。',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B：tokens/sec最快',
        content:
          '**SmolLM 2 1.7B（Hugging Face，2024年）是此列表中所有参考手机上1.7B–4B模型里tokens/sec最快的（Gemma 3 1B更快）。** iPhone 17 Pro约26–32 tok/sec，Galaxy S25 Ultra约20–28。当响应速度比回答深度更重要时是最佳选择。',
        items: [
          '**参数与训练：** 1.7B参数；在Hugging Face精心策划的针对小模型效率优化的混合数据上训练。架构专为消费级硬件低延迟推理调优。',
          '**内存占用：** Q4_K_M约1.1 GB。在任何6GB以上RAM设备上运行，为系统留出充足空间。',
          '**速度（tokens/sec）：** iPhone 17 Pro约26–32，iPhone 16 Pro约22–28，Galaxy S25 Ultra约20–28，iPhone 14 Pro约15–22。在同一芯片上比Phi-4 Mini快约2倍。',
          '**质量优势：** 快速对话回复、简单问答、自动补全风格的续写、英文写作。',
          '**质量短板：** 推理弱于Phi-4 Mini，世界知识不如Llama 3.2 3B，多语言弱于Qwen3 1.7B，事实查询偶有幻觉。',
          '**最适合：** 延迟敏感的中端设备（文本输入自动补全、语音助手轮换、实时聊天），或大型模型体验迟缓的旧旗舰机。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7B是手机端离线语音助手的最佳搭档——Whisper + LLM + TTS完整流程请参考[在手机上构建本地语音助手](/zh/power-local-llm/voice-assistant-local-mobile-offline)。高tokens/sec让语音对话响应保持在约1.5秒的感知门槛以下，即便在中端硬件上也如此。',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-zh.webp',
        imageCaption: '6款移动端LLM在Q4_K_M量化下的词元/秒参考对比（参考设备，非PromptQuorum实测）：Gemma 3 1B（iPhone 17 Pro约35–45）和SmolLM 2 1.7B（约26–32）速度领先；Phi-4 Mini（约13–18）和Gemma 3 4B（约10–13）较慢但更智能。',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B：最强多语言移动模型',
        content:
          '**Qwen3 1.7B（阿里巴巴，2025年）是2026年最强的多语言移动模型——模型卡称支持100多种语言和方言，但没有逐一列出。** 翻译、非英语聊天和对话途中切换语言的旅行场景的最佳选择。',
        items: [
          '**参数与训练：** 1.7B参数；在阿里巴巴多语言语料库上训练，CJK语言、阿拉伯语和主要欧洲语言占比高。架构针对多语言推理优化。',
          '**内存占用：** Q4_K_M约1.1 GB。适合任何6GB以上RAM设备。',
          '**速度（tokens/sec）：** iPhone 17 Pro约24–32，iPhone 16 Pro约20–28，Galaxy S25 Ultra约18–26，iPhone 14 Pro约14–20。速度与SmolLM 2相当。',
          '**质量优势：** 模型卡列出100多种语言和方言，并称其在多语言指令遵循和翻译方面能力较强。本指南没有提供与 Phi-4 Mini 或 Llama 3.2 的实测质量对比。',
          '**质量短板：** 纯英语推理略弱于Phi-4 Mini，创意写作不如Gemma 3 4B自然，tool calling弱于Llama 3.2 3B。',
          '**最适合：** 非英语用户（尤其是中文、日文、德文、西班牙文、法文使用者）、需要离线翻译的旅行者、构建多语言移动功能的开发者。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于两种特定语言之间的单次翻译，本指南选用 Qwen3 1.7B，因为模型卡把翻译列为其强项。本指南没有将它与 Phi-4 Mini 或更大的模型做实测对比，请用您自己的文本分别试用。基本规则：先确认您的主要语言受支持，而不是只挑参数最多的模型。',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B：可靠的3B全能模型',
        content:
          '**Llama 3.2 3B（Meta，2024年）是2026年应用支持最广泛的3B模型——应用兼容性最广、六款模型中tool calling支持最强、社区微调生态最丰富。** 在原始质量上略逊于Phi-4 Mini，但在边缘情况下更可靠，移动应用支持更好。',
        items: [
          '**参数与训练：** 3B参数；在Meta大规模预训练语料库上训练，并经过聊天和工具使用的instruction-tuning。与8B和70B版本相同的Llama 3架构。',
          '**内存占用：** Q4_K_M约2.2 GB，Q5_K_M约2.8 GB。在8GB以上手机上运行留有系统空间；关闭其他应用后可在紧张的6GB手机上工作。',
          '**速度（tokens/sec）：** iPhone 17 Pro约16–22，iPhone 16 Pro约12–18，Galaxy S25 Ultra约12–18，iPhone 14 Pro约7–11。',
          '**质量优势：** 广泛的世界知识、强大的tool calling和function calling支持（4B以下模型中同类最强）、稳定的聊天行为、特定任务（医疗、法律、编程）微调的成熟生态。',
          '**质量短板：** chain-of-thought推理弱于Phi-4 Mini，相似大小下MMLU分数略低，对话语气不如Gemma 3 4B自然。',
          '**最适合：** 需要tool calling或function calling的移动应用（本地文档RAG、端侧Agent工作流），或希望使用社区微调库最丰富模型的用户。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '端侧 Agent 工作流方面，本指南选用 Llama 3.2 3B：[Ollama 模型库](https://ollama.com/library/llama3.2)为它标注了 tools 标签，并把工具使用列为其擅长的任务——参考[本地AI Agent与MCP 2026](/zh/power-local-llm/local-ai-agents-with-mcp)。Phi-4 Mini 和 SmolLM 2 同样支持 tool call；本指南没有提供实测的可靠性对比。',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3与Gemma 3n：较新的小型模型',
        content:
          '**SmolLM 3（Hugging Face，2025年7月）和Gemma 3n（Google）是读者最常问到的两款较新小型模型。两者都不在上述六模型速度对比中，因为截至发稿时尚无经过验证的端侧tokens/sec数据。** 截至本页最近一次更新，尚无SmolLM 4：Hugging Face当时尚未发布，SmolLM 3是SmolLM系列的最新一代。',
        items: [
          '**SmolLM 3（3B）：** 3B参数模型，在约11万亿tokens上训练，具备思考与非思考两种模式。训练上下文为64k，推理时借助YaRN外推可处理最长128k。官方支持语言：英语、法语、西班牙语、德语、意大利语和葡萄牙语。Hugging Face称其在基础模型基准测试中可与更大的Qwen3 4B和Gemma 3 4B相竞争，同时指出Qwen3 4B整体得分通常最高。',
          '**SmolLM 3在手机上：** 3B参数与Llama 3.2 3B属同一体量，因此Q4_K_M文件预计约2 GB，对应档次表中的8GB RAM档。这是根据参数量做出的估算，并非实测。',
          '**Gemma 3n（E2B和E4B）：** "E"代表有效参数（effective parameters）。E2B加载超过50亿原始参数，但借助参数跳过和逐层嵌入缓存，内存占用可低于20亿（1.91B）。Gemma 3n支持文本、图像和音频输入，训练覆盖140多种语言，上下文窗口为32K tokens。',
          '**如何选择：** 想要用于英语或主要欧洲语言的思考模式3B模型，选SmolLM 3；应用支持图像或音频输入，选Gemma 3n。否则，上述六款模型仍是稳妥的默认选择。Google此后发布了面向同类用途的Gemma 4 E2B/E4B，见下一节。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '评判任何新的小型模型，先看RAM，再看速度。先找到它的Q4_K_M文件大小，对照档次表，最后再看基准测试宣传。应用支持也往往滞后于模型发布——如果模型不在应用的精选列表中，可以从Hugging Face旁加载GGUF。',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4、Qwen3.5、Granite 4.2 与 Ministral 3：最新的小型模型',
        content:
          '**有四个较新的小型模型系列可以在手机和笔记本电脑上运行：Gemma 4（E2B、E4B）、Qwen3.5（0.8B、2B、4B）、Granite 4.2（3B）和 Ministral 3（3B）。PromptQuorum 没有测试过其中任何一个；由于没有经过验证的设备端 tokens/sec 数据，它们也不在六款模型的速度对比之内。** 下表列出了厂商和 Ollama 模型库公布的信息，方便您把下载大小与手机的 RAM 对照。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B、Qwen3.5 0.8B/2B/4B、Granite 4.2 3B 和 Ministral 3 3B 是最新、可能在手机上运行的小型模型；四个系列均标明 Apache 2.0 许可证，PromptQuorum 没有测试过其中任何一个。',
          },
          {
            type: 'plain-terms',
            text: '这些模型比对比中的六款更新，因此没有经过验证的手机速度数据。您现在可以核对的是下载大小，它大致相当于模型所需的 RAM。请先把文件大小与手机 RAM 对照，再在自己的应用中逐个试用。',
          },
        ],
        items: [
          '**Gemma 4（Google）：** 发布文章介绍了面向手机等边缘设备的 Effective 2B（E2B）和 Effective 4B（E4B）模型，支持图像和音频输入，上下文窗口为 128K，采用 Apache 2.0 许可证。Google 按推理时激活的有效参数来描述它们；Ollama 的下载文件比这个数字所暗示的要大，因此请用文件大小而不是名称去对照 RAM。',
          '**Qwen3.5（Alibaba Qwen）：** 原生多模态（文本和图像），模型卡称支持 201 种语言和方言，Ollama 标明上下文窗口为 256K。模型卡说明，鉴于参数规模，小型模型主要用于原型开发、针对特定任务的微调以及其他研究或开发用途。',
          '**Granite 4.2 3B（IBM）：** 仅支持文本的 3B 模型，内置思考模式，原生上下文为 128K，采用 Apache 2.0 许可证。模型卡列出了 12 种经过测试的语言，包括英语、德语、西班牙语、法语、日语、葡萄牙语、阿拉伯语、韩语和中文。在 Ollama 中请使用 `granite4.2:3b`；不带版本的 `granite4` 标签对应较早的 Granite 4.0 系列。',
          '**Ministral 3 3B（Mistral AI）：** 由 3.4B 语言模型和 0.4B 视觉编码器组成，支持图像输入，上下文窗口为 256K，采用 Apache 2.0 许可证。模型卡列出的语言有英语、法语、西班牙语、德语、意大利语、葡萄牙语、荷兰语、中文、日语、韩语和阿拉伯语。',
          '**能否装进您的手机：** 它们都不在上面的分档表中。仅按文件大小估算，Qwen3.5 0.8B（约 1.2 GB）属于 6 GB RAM 档，2.2 GB 至 3.3 GB 的下载（Granite 4.2 3B、Qwen3.5 2B 和 4B、Ministral 3 3B）属于 8 GB RAM 档。Gemma 4 E2B（4.6 GB 起）和 E4B（6.6 GB 起）在 8 GB 手机上余量很小，12 GB RAM 的手机更稳妥。这些是根据文件大小做出的估计，不是实测。',
        ],
        columns: ['模型', '规格', '上下文', '输入', '许可证', 'Ollama 下载'],
        rows: [
          { '模型': 'Gemma 4', '规格': 'E2B、E4B（另有 12B、26B、31B）', '上下文': '128K（E2B、E4B）', '输入': '文本、图像、音频（E2B、E4B）', '许可证': 'Apache 2.0', 'Ollama 下载': 'e2b 4.6 GB 起，e4b 6.6 GB 起' },
          { '模型': 'Qwen3.5', '规格': '0.8B、2B、4B（另有 9B 至 122B）', '上下文': '256K', '输入': '文本、图像', '许可证': 'Apache 2.0', 'Ollama 下载': '0.8b 1.2 GB 起，2b 2.7 GB 起，4b 3.3 GB 起' },
          { '模型': 'Granite 4.2', '规格': '3B（另有 8B、30B）', '上下文': '128K', '输入': '文本', '许可证': 'Apache 2.0', 'Ollama 下载': '3b：2.2 GB' },
          { '模型': 'Ministral 3', '规格': '3B（另有 8B、14B）', '上下文': '256K', '输入': '文本、图像', '许可证': 'Apache 2.0', 'Ollama 下载': '3b：3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '表中的大小是 Ollama 为 e2b、2b 这类短标签列出的最小值；单独命名的量化标签可能更小。支持图像或音频输入的模型，可能比参数量相同的纯文本模型更大，因此下载前请务必先查看文件大小。',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: '移动端量化：Q4_K_M是默认标准',
        content:
          '**Q4_K_M是2026年移动LLM推理的标准量化——以四分之一的文件大小保留约95%的原始模型质量。** 仅在RAM 12GB以上手机（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）上有真正可用的额外内存时才使用Q5_K_M或Q6_K。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M是移动端默认——四分之一大小保留约95%质量。Q5_K_M / Q6_K仅在RAM 12GB以上手机上值得使用。',
          },
          {
            type: 'plain-terms',
            text: 'Hugging Face上的模型以全精度发布（每个参数以16位数存储）。在手机上下载量化版本，每个参数压缩到4位——文件缩小四倍，推理速度约快四倍，质量损失轻微。Q4_K_M是2026年社区公认的手机端最佳平衡方案。Q数字越高（Q5、Q6、Q8）压缩越少、质量越高，但文件越大；Q4是手机限制下的最优解。',
          },
        ],
        items: [
          '**Q4_K_M（推荐默认）：** 带K-quants和"M"混合精度的4位量化。约95%原始质量。2026年移动标准。六款模型均在Hugging Face上提供此格式。',
          '**Q5_K_M（RAM 12GB以上设备）：** 5位量化。约98%原始质量。文件约大25%。在iPhone 17 Pro / Pro Max（12 GB）或Galaxy S25 Ultra（12 GB）上对Phi-4 Mini和Llama 3.2 3B值得使用；8GB手机上RAM代价不值得。',
          '**Q6_K（很少需要）：** 6位量化。约99%原始质量。文件约大50%。仅适合内存充裕且对模型质量要求极高的手机（如长篇写作每个百分点都重要的场景）。',
          '**Q8_0（移动端避免使用）：** 8位量化。约99.5%原始质量。约为Q4_K_M的2倍大小。手机上RAM代价不值得；留给桌面端/笔记本使用。',
          '**Q3_K_M / Q2_K（仅极度受限设备）：** 3位和2位量化。质量降至约85–90%。仅在Q4_K_M的Gemma 3 1B仍然无法运行时使用（2026年罕见）。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '不要以"测试哪个更好"为由下载同一模型的多个量化版本。Q4_K_M和Q5_K_M之间的质量差异真实存在但很小，却会消耗256GB手机5GB以上的冗余存储。选择Q4_K_M，使用一周，只有在有具体证据证明质量不足时才升级到Q5_K_M。',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-zh.svg',
        imageCaption: '移动端GGUF量化级别：Q4_K_M是6GB以上手机的默认选择（约95%质量，文件大小约为FP16的0.3倍）；Q5_K_M和Q6_K仅用于12GB以上；Q8_0仅适用于桌面；Q3_K_M是4GB手机的最后选择。',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: '模型下载大小（MB）',
        content:
          '**在Q4_K_M下，六款模型的大小从约720 MB（Gemma 3 1B）到约2,900 MB（Gemma 3 4B）不等。** 除文件大小外，推理还需预留约500 MB额外RAM，并且每个打算保留的3B–4B模型至少留出3 GB可用存储空间。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M文件大小：Gemma 3 1B约720 MB，Qwen3 1.7B和SmolLM 2约1,100 MB，Llama 3.2 3B约2,200 MB，Phi-4 Mini约2,700 MB，Gemma 3 4B约2,900 MB。',
          },
          {
            type: 'plain-terms',
            text: '下载的文件大小，大致也就是模型运行时占用的RAM，再加一点开销。因此要对照手机的是文件大小，而不是参数量。如果模型加操作系统超出了你的RAM，手机会在回答中途把它关掉。',
          },
        ],
        columns: ['模型', 'Q4_K_M大小（MB）', '手机最低RAM', '大小与质量说明'],
        rows: [
          { '模型': 'Gemma 3 1B', 'Q4_K_M大小（MB）': '约720', '手机最低RAM': '4GB', '大小与质量说明': '最小的可用模型；仅适合简短回答' },
          { '模型': 'Qwen3 1.7B', 'Q4_K_M大小（MB）': '约1,100', '手机最低RAM': '6GB', '大小与质量说明': '每MB多语言输出最佳' },
          { '模型': 'SmolLM 2 1.7B', 'Q4_K_M大小（MB）': '约1,100', '手机最低RAM': '6GB', '大小与质量说明': '回复快；轻度推理' },
          { '模型': 'Llama 3.2 3B', 'Q4_K_M大小（MB）': '约2,200', '手机最低RAM': '8GB（6GB较紧张）', '大小与质量说明': '比4B模型小；tool calling最佳' },
          { '模型': 'Phi-4 Mini', 'Q4_K_M大小（MB）': '约2,700', '手机最低RAM': '8GB', '大小与质量说明': '每参数推理能力最强' },
          { '模型': 'Gemma 3 4B', 'Q4_K_M大小（MB）': '约2,900', '手机最低RAM': '8GB', '大小与质量说明': '文件最大；摘要自然；支持图像输入' },
        ],
        note:
          '**关于每字节的准确度：** 本文没有自己的准确度基准测试，因此请将最后一列仅视为定性参考。对于离线摘要，1.1 GB的模型（Qwen3 1.7B、SmolLM 2）是高效的中间选择；如果能腾出2.7 GB，Phi-4 Mini是质量上限。',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: '档次判断：旗舰 vs 中端 vs 入门',
        content:
          '**手机档次决定模型上限——芯片代次和RAM比品牌更重要。** 旗舰手机（RAM 8GB以上，A18 Pro / A19 Pro / Snapdragon 8 Elite）可轻松运行3.8B–4B模型；中端手机（6–8GB RAM，旧旗舰芯片）运行1.7B–3B；入门或旧款手机（4–6GB RAM）运行1B–1.7B。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '旗舰机（8GB以上）→ Phi-4 Mini 3.8B；中端机（6–8GB）→ SmolLM 2 1.7B或Llama 3.2 3B；入门或旧款（4–6GB）→ Gemma 3 1B（4GB）或Qwen3 1.7B（6GB）。',
          },
          {
            type: 'plain-terms',
            text: '让模型匹配你的设备，而非你的期望。6GB手机上的3.8B模型在其他应用需要内存时会产生令人沮丧的3秒停顿和崩溃。旗舰机上的1B模型浪费了硬件能力。选择在系统和至少另一个应用同时打开的情况下能舒适运行的最大模型。',
          },
        ],
        columns: ['手机档次', '代表机型', '推荐模型', '原因'],
        rows: [
          { '手机档次': '旗舰（RAM 8–16GB）', '代表机型': 'iPhone 17 Pro / Pro Max、iPhone 16 Pro、Galaxy S25 Ultra、OnePlus 13、Galaxy S24 Ultra、Pixel 9 Pro、Pixel 9', '推荐模型': 'Phi-4 Mini（3.8B Q4_K_M）', '原因': '芯片以可用速度支持的最智能模型' },
          { '手机档次': '旧款旗舰（RAM 8GB）', '代表机型': 'iPhone 15 Pro、iPhone 16', '推荐模型': 'Llama 3.2 3B或Phi-4 Mini', '原因': 'tool calling用Llama 3.2 3B；原始质量用Phi-4 Mini' },
          { '手机档次': '中端（RAM 6–8GB）', '代表机型': 'iPhone 14 Pro、Snapdragon 8 Gen 2手机', '推荐模型': 'SmolLM 2 1.7B或Qwen3 1.7B', '原因': '速度响应快；为系统留有余量' },
          { '手机档次': '入门/旧款（RAM 4–6GB）', '代表机型': 'iPhone 14、Snapdragon 7系列中端、旧款Android', '推荐模型': 'Gemma 3 1B（4GB）或Qwen3 1.7B（6GB）', '原因': '仍能产生连贯输出的最小可用模型' },
          { '手机档次': '非常旧（RAM 4GB）', '代表机型': 'iPhone SE第3代、旧款4GB Android', '推荐模型': 'Gemma 3 1B', '原因': '唯一能放下的模型；推理有限但tokens/sec快' },
          { '手机档次': '不支持（<4GB）', '代表机型': 'iPhone SE第2代、旧款Android', '推荐模型': '改为远程连接到本地机器', '原因': '端侧LLM不实际；将平板/手机作为家用Ollama服务器的UI使用' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '关于应用侧，请查阅iPhone和Android姐妹指南——它们介绍了哪些应用实际上在每个平台上支持这些模型。应用可用性有时滞后于模型可用性。如果模型不在应用的精选列表中，通常可以从Hugging Face以GGUF格式旁加载。',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-zh.svg',
        imageCaption: '按手机档次的移动端LLM推荐：旗舰机（RAM 8–16GB）→ Phi-4 Mini 3.8B；旧旗舰（8GB）→ Llama 3.2 3B；中端（6–8GB）→ SmolLM 2 1.7B；低端（6GB）→ Qwen3 1.7B；超旧机型（4GB）→ Gemma 3 1B。',
      },
      bestPhones: {
        id: 'best-phones',
        title: '适合运行本地LLM的手机',
        content:
          '**适合跑本地AI的最佳手机，就是RAM最大、芯片最新的旗舰机。** 按本文的参考数据，iPhone 17 Pro（A19 Pro）最快，Galaxy S25 Ultra（Snapdragon 8 Elite）在相同Q4_K_M文件下约慢10–20%。RAM决定能放下哪些模型，芯片决定跑得多快。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '3B–4B模型选RAM 8GB以上的手机，Q5_K_M则需12GB——iPhone 17 Pro / 17 Pro Max、iPhone 16 Pro、Galaxy S25 Ultra和OnePlus 13就是本文使用的机型。',
          },
          {
            type: 'plain-terms',
            text: '先查手机的RAM，它决定你能运行的最大模型。芯片代次是第二因素，决定速度。跑本地AI不必换新手机：现有手机即可全速运行1B–1.7B模型，只有3B–4B模型才需要近年的旗舰机。',
          },
        ],
        items: [
          '**先看RAM：** 4GB只能运行Gemma 3 1B；6GB可运行1.7B模型；8GB可运行3B–4B模型；12GB（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）可为Q5_K_M留出余量。请在手机规格中查看RAM，因为部分Android机型有多种RAM版本。',
          '**再看芯片：** A19 Pro和A18 Pro（iPhone）以及Snapdragon 8 Elite（Android旗舰）是本文各项速度数据背后的芯片。更老的旗舰芯片同样能运行这些模型，只是更慢——iPhone 14 Pro运行Phi-4 Mini约6–10 tok/sec。',
          '**iPhone与Android：** 在相同Q4_K_M文件下，按本文数据iPhone快10–20%，主要因为Android上的Termux+Ollama仅靠CPU运行，没有像MLC Chat利用Apple Metal那样利用Snapdragon NPU。更好的Android运行时可以缩小这一差距；硬件本身并不是瓶颈。',
          '**发热与电池：** 持续生成会让芯片长时间处于负载下，手机过热时会降低时钟频率，因此长时间使用时tokens/sec会下降。本文没有实测的降频数据。实用的办法是换更小的模型（Gemma 3 1B的功耗远低于3B–4B模型，后者每次回答耗电约多2–3倍）、缩短输出，以及模型运行时不要充电。',
          '**存储：** 每个3B–4B模型占用2.2–2.9 GB；留出一两个模型的空间即可，不要囤积各种版本。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '使用中端Android手机（三星Galaxy A系列等）？先查清你具体机型的RAM版本，再对照档次表：8GB可运行SmolLM 2 1.7B或Llama 3.2 3B，6GB可运行1.7B模型，4GB可运行Gemma 3 1B。RAM数据比芯片更重要。',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: '手机端多模态：图像描述与替代文本',
        content:
          '**六款核心模型中，只有Gemma 3 4B支持图像输入；Gemma 3 1B、Phi-4 Mini、Llama 3.2 3B、Qwen3 1.7B和SmolLM 2均为纯文本模型。** Google将Gemma 3的4B、12B和27B模型列为具备视觉能力。Gemma 3n（E2B / E4B）增加了图像和音频输入，Hugging Face的SmolVLM2系列（256M、500M和2.2B参数）则从一开始就是为视觉和视频而设计的。',
        items: [
          '**旗舰手机上生成图像描述的最佳选择：** Gemma 3 4B（Q4_K_M约2.9 GB，RAM 8GB以上）。它是六款模型中唯一能读取照片并撰写描述或替代文本的模型。',
          '**入门机型或仅CPU的Android：** SmolVLM2 256M或500M是Hugging Face系列中最小的视觉模型，也是弱硬件上现实的起点。本文没有它们经过验证的速度数据。',
          '**应用支持才是真正的限制：** 在基于llama.cpp的应用中，图像输入需要在模型旁放置单独的视觉投影器（vision projector）文件。如果应用没有为该模型开放图像输入，具备视觉能力的模型也只能以文本聊天。下载前请先确认应用支持。',
          '**替代文本工作流：** 让模型用一两句平实的话描述可见内容，发布前先自己读一遍。小型视觉模型可能误读图像中的文字，并错误标注人物或物体，因此凡是用于无障碍或社交媒体发布的内容，都要保留人工检查。',
          '**延迟预期：** 仅token生成，Phi-4 Mini每token约55–77 ms（13–18 tok/sec），Gemma 3 1B每token约22–29 ms（35–45 tok/sec），这还不包括任何图像编码。因此在手机上为图像描述实现100 ms以内的端到端响应并不现实。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '对于密集文档、收据或满是小字的截图，请改用云端模型或桌面端视觉模型。端侧图像描述最适合照片的简短描述，偶尔出错也容易纠正。',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见误区',
        items: [
          '**选择超出手机RAM限制的更大模型。** 6GB手机上的Phi-4 Mini以~6–10 tok/sec运行，当iOS / Android为其他应用回收内存时会崩溃。按档次表匹配模型和设备。',
          '**下载同一模型的多个量化版本。** 选择Q4_K_M就停手。256GB手机上5GB以上的冗余Q5/Q6版本是浪费空间，日常聊天中质量差异根本感知不到。',
          '**用SmolLM 2 1.7B进行多步推理。** 它速度快，但不是最智能的。对于chain-of-thought任务（数学、规划、复杂推理），即使较慢的tokens/sec让人沮丧也要使用Phi-4 Mini。没有质量的速度只是更快地给出错误答案。',
          '**不加多语言提示前缀就让Phi-4 Mini输出非英语内容。** 输出质量可能因语言而异，本指南没有提供实测对比。请在提示词中指明输出语言；如果结果较弱，可以试试 Qwen3 1.7B。',
          '**期望这些模型达到云端AI质量。** 六款模型都是1B–4B，其效果应明显弱于大型云端模型，复杂推理上尤其如此。将它们用于擅长的场景（私人聊天、摘要、写作、翻译），需要70B以上模型的任务使用云端或远程连接。',
          '**将Phi-4 Mini（3.8B）与旧款Phi-3 Mini（3.8B）混淆。** 两者参数量相同，但Phi-4 Mini的训练数据和chat template不同。始终确认GGUF文件名中的模型标识符——是`phi-4-mini-instruct`而非`phi-3-mini-4k-instruct`。',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          'Phi-4 Mini技术报告 — [Microsoft Research](https://arxiv.org/abs/2503.01743)（2025年2月）。',
          'Gemma 3技术报告 — [Google DeepMind](https://blog.google/technology/developers/gemma-3/)（2025年）。',
          'SmolLM 2模型卡 — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct)（2024年）。',
          'Qwen 3技术报告 — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/)（2025年）。',
          'Llama 3.2模型卡 — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/)（2024年）。',
          'SmolLM3发布公告 — [Hugging Face blog](https://huggingface.co/blog/smollm3)（2025年7月）。',
          'Gemma 3n模型概览 — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n)。',
          'Gemma 3视觉支持（4B、12B、27B）— [Google blog](https://blog.google/technology/developers/gemma-3/)。',
          'SmolLM与SmolVLM2模型系列 — [Hugging Face TB organization](https://huggingface.co/HuggingFaceTB)。',
          'Q4_K_M量化参考 — [llama.cpp文档](https://github.com/ggerganov/llama.cpp)。',
          'Gemma 4 发布文章 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)。',
          'Qwen3.5 模型卡（Qwen3.5-2B） — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B)。',
          'Granite 4.2 3B 模型卡 — [IBM（Hugging Face）](https://huggingface.co/ibm-granite/granite-4.2-3b)。',
          'Ministral 3 3B 模型卡 — [Mistral AI（Hugging Face）](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512)。',
          '下载大小与上下文窗口 — [Ollama 模型库](https://ollama.com/library)。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'iPhone上哪款移动模型最快？',
            a: 'Gemma 3 1B在iPhone 17 Pro上约35–45 tokens/sec，绝对最快，但是此列表中最小的模型。在1.7B模型（速度与质量平衡）中，SmolLM 2 1.7B以约26–32 tokens/sec最快。在产生旗舰级输出质量的模型中，Phi-4 Mini约13–18 tokens/sec是最快的"智能"选项。按使用场景选择：如果响应速度比深度更重要，选SmolLM 2；如果深度更重要，选Phi-4 Mini。',
          },
          {
            q: '有Gemma 3 2B或Gemma 3 7B模型吗？',
            a: '没有。Gemma 3官方提供五种规模：270M、1B、4B、12B和27B——不存在Gemma 3 2B或Gemma 3 7B。这种混淆通常源于Gemma 2，它确实有一个2B模型（Google DeepMind，2024年7月发布），与9B和27B并列。如果你想找最接近"Gemma 3 2B"的选择，真正存在的两个选项是Gemma 3 1B（更小、更快）和Gemma 3 4B（更大、更智能）——本文对两者都做了对比。2026年4月，谷歌还发布了Gemma 4，尺寸阵容不同（Effective 2B和Effective 4B，以及26B MoE和31B密集型变体）。Gemma 4是与Gemma 3不同的独立模型系列，由于截至本次更新尚无经过验证的端侧tokens/sec数据，本移动端对比暂未涵盖。',
          },
          {
            q: '这些模型需要GPU吗，还是仅靠CPU运行？',
            a: '六款模型均可在没有独立GPU的情况下运行。在iPhone上，MLC Chat使用苹果的Metal API在GPU上加速推理，但PocketPal AI和LLM Farm（llama.cpp）主要在CPU上运行。在Android上，Termux+Ollama目前仅靠CPU运行——尚未利用骁龙Hexagon NPU，这就是为什么在相同Q4_K_M文件下Android的tokens/sec比iPhone低约10–20%（见上方对比表）。实际情况是：Phi-4 Mini在三星Galaxy S25 Ultra上仅靠CPU运行，速度约10–15 tokens/sec，本榜单中没有任何模型需要独立GPU才能产生可用输出。',
          },
          {
            q: 'Phi-4 Mini真的能在手机上超越7B模型吗？',
            a: '这取决于你拿哪款7B模型来比较，本指南没有将Phi-4 Mini与任何7B模型进行实测对比。微软关于Phi-4系列的技术报告称，得益于以合成数据为主的训练组合，其推理成绩相对于体量表现出色。较新的7B–8B模型在知识广度上仍可能领先。在手机上，7B模型通常太慢而不实用，建议用你自己的提示词测试Phi-4 Mini。',
          },
          {
            q: 'SmolLM 2能在4年前的手机上运行吗？',
            a: '可以，在大多数4年前的旗舰机上可以。SmolLM 2 1.7B在Q4_K_M下需要约1.1 GB RAM用于模型加约500 MB推理开销——适合iPhone 13 Pro（6 GB）、iPhone 12 Pro Max（6 GB）和同等Android（6 GB以上）。在2021年的4GB设备（iPhone 12、基础款Android）上技术上能加载，但在其他内存压力下不稳定；改用Gemma 3 1B。',
          },
          {
            q: '手机上翻译哪款模型最好？',
            a: '涉及中文、日文、韩文、阿拉伯文、德文、法文、西班牙文或俄文的语言对选Qwen3 1.7B。模型卡称其在100多种语言和方言上具备较强的多语言指令遵循和翻译能力；本指南没有提供与 Phi-4 Mini 或 Llama 3.2 3B 的实测对比，请用您的语言对自行测试。仅欧洲语言对可以考虑Gemma 3 4B作为次选。英语与特定语言之间的一次性翻译，安装的翻译应用（Google翻译、DeepL）通常优于任何本地LLM——本地模型在同一对话中需要将翻译与聊天或摘要结合时才真正发光。',
          },
          {
            q: '使用这些模型需要旗舰手机吗？',
            a: '不需要，只有最大的模型（Phi-4 Mini 3.8B、Gemma 3 4B、Llama 3.2 3B）才需要。6–8GB RAM的中端手机以可用速度运行SmolLM 2 1.7B和Qwen3 1.7B（iPhone 14 Pro约14–22 tokens/sec，更快的芯片可达约20–28）。4GB RAM的入门手机以约10–15 tokens/sec运行Gemma 3 1B。诚实的回答：如果还没有旗舰机，不要为了本地AI去买——现有手机上的小型模型对大多数使用场景已经足够。',
          },
          {
            q: '哪款模型耗电最少？',
            a: 'Gemma 3 1B遥遥领先——最小的模型意味着每个token计算最少，CPU/GPU负载更低，功耗更低。SmolLM 2 1.7B和Qwen3 1.7B次之。3B–4B模型（Phi-4 Mini、Llama 3.2 3B、Gemma 3 4B）每次回答耗电约多2–3倍。在电量最为重要的长途飞行或长时间离网使用中，尽管有质量代价，Gemma 3 1B是正确选择。',
          },
          {
            q: '移动模型能处理多轮对话吗？',
            a: '短对话（5–10轮）可以，之后质量下降。模型卡和 Ollama 模型库列出的上下文窗口从 8K（SmolLM 2）到 128K（Phi-4 Mini、Llama 3.2 3B、Gemma 3 4B）不等，Gemma 3 1B 和 Qwen3 1.7B 为 32K–40K；但上下文越长，也会占用越多手机 RAM，请检查应用中的上下文设置。对话超出窗口后，模型会丢失早期轮次。对于需要跨会话记忆的持续聊天，实用的做法是：定期摘要对话，保存摘要，然后作为上下文输入回去。大多数移动应用（PocketPal AI、Private LLM）会自动完成此操作；LLM Farm需要手动配置。',
          },
          {
            q: '这些模型支持语音输入吗？',
            a: '支持，与Whisper语音转文字层结合使用。2026年移动端标准离线语音方案是：Whisper（small或tiny模型）语音转文字 → Phi-4 Mini或SmolLM 2生成回答 → Apple TTS或Android TTS语音合成。SmolLM 2 1.7B是语音的最佳LLM选择，因为高tokens/sec使语音对话响应保持在约1.5秒感知门槛以下——完整流程请参考[在手机上构建本地语音助手](/zh/power-local-llm/voice-assistant-local-mobile-offline)。',
          },
          {
            q: '旅行离线使用哪款最好？',
            a: '需要切换语言和翻译的旅行：Qwen3 1.7B。主要需要英语参考（问问题、摘要旅行文件、起草邮件）的旅行：旗舰机用Phi-4 Mini，中端机用SmolLM 2 1.7B。旅行是本地AI最强的整体使用场景——无需漫游数据、无云端API费用，也不用担心网络差的地区云依赖失效。旅行前下载模型；适度使用可以在单次充电下撑过整段旅程。',
          },
          {
            q: '适合运行本地LLM的最佳手机是哪款？',
            a: 'RAM最大、芯片最新的旗舰机。按本文的参考数据，iPhone 17 Pro（A19 Pro）最快，Galaxy S25 Ultra（Snapdragon 8 Elite）在相同Q4_K_M文件下约慢10–20%。运行Phi-4 Mini这类3B–4B模型需要8GB以上RAM；12GB（iPhone 17 Pro / Pro Max、Galaxy S25 Ultra）可为Q5_K_M留出余量。如果你已有6GB RAM的手机，就能全速运行1.7B模型，因此不必只为本地AI去买新手机。',
          },
          {
            q: '运行本地LLM会让手机过热吗？',
            a: '持续生成会让芯片长时间处于高负载，手机会发热并可能降低时钟频率，从而使长时间使用时的tokens/sec下降。本文没有实测的降频数据。要控制温度，可以换更小的模型（Gemma 3 1B的功耗远低于3B–4B模型，后者每次回答耗电约多2–3倍）、让回答保持简短，并避免在模型运行时充电。',
          },
          {
            q: '中端三星Galaxy或其他Android手机能运行这些模型吗？',
            a: '可以，只要RAM足够。先查清你具体机型的RAM版本，再对照：8GB可运行SmolLM 2 1.7B或Llama 3.2 3B，6GB可运行Qwen3 1.7B或SmolLM 2 1.7B，4GB只能运行Gemma 3 1B。RAM比芯片更重要；芯片主要影响速度。按本文的数据，在相同文件下Android的tokens/sec约比iPhone低10–20%。',
          },
          {
            q: '这些模型的体积是多少MB？',
            a: 'Q4_K_M下：Gemma 3 1B约720 MB，Qwen3 1.7B约1,100 MB，SmolLM 2 1.7B约1,100 MB，Llama 3.2 3B约2,200 MB，Phi-4 Mini约2,700 MB，Gemma 3 4B约2,900 MB。文件大小也大致相当于模型运行时占用的RAM，另加约500 MB推理开销。Q5_K_M文件约大25%。',
          },
          {
            q: '有SmolLM 3或SmolLM 4吗？',
            a: 'SmolLM 3存在：Hugging Face于2025年7月发布，是一款3B参数模型，具备思考与非思考模式、64k训练上下文（借助YaRN最高可达128k），支持英语、法语、西班牙语、德语、意大利语和葡萄牙语。截至本页最近一次更新，尚无SmolLM 4；Hugging Face当时尚未发布。由于没有经过验证的端侧数据，SmolLM 3未纳入本文的速度对比，但3B参数使它与Llama 3.2 3B属同一体量。',
          },
          {
            q: 'Gemma 3n是什么？它比Gemma 3更适合手机吗？',
            a: 'Gemma 3n是Google为端侧使用打造的模型系列，分E2B和E4B两种规格。"E"表示有效参数：E2B加载超过50亿原始参数，但内存占用可低于20亿（1.91B）。它支持文本、图像和音频输入，覆盖140多种语言。它与Gemma 3 4B是不同的取舍，而不是直接替代的升级版；由于目前尚无经过验证的数据，本文的速度对比也未涵盖它。',
          },
          {
            q: '手机端LLM能生成图像描述和替代文本吗？',
            a: '只有具备视觉能力的模型才行。本文的六款模型中，只有Gemma 3 4B支持图像输入，其余五款均为纯文本模型。Gemma 3n和SmolVLM2（256M、500M、2.2B）同样可处理图像。你的应用必须为该模型开放图像输入，因为基于llama.cpp的应用需要单独的视觉投影器文件。发布前务必检查每条描述——小型视觉模型可能误读文字、错误标注物体。',
          },
          {
            q: '有适合手机的2.5B参数模型吗？',
            a: '本文涵盖的主流手机模型中没有。最接近的规格是1.7B档（SmolLM 2、Qwen3）和3B档（Llama 3.2 3B、SmolLM 3）。Gemma 3n E2B在思路上最接近：它加载超过50亿原始参数，但有效内存占用低于20亿。',
          },
          {
            q: '离线摘要场景下，哪款模型的每MB准确度最高？',
            a: '本文没有自己的准确度基准测试，因此答案只是定性的。1.1 GB的模型（Qwen3 1.7B、SmolLM 2 1.7B）是短摘要的高效中间选择，非英语文本用Qwen3。如果能腾出内存，Phi-4 Mini（约2.7 GB）是六款中的质量上限；Gemma 3 1B（约720 MB）则是仍能生成连贯短摘要的最小模型。',
          },
          {
            q: '手机LLM的响应能在100毫秒以内吗？',
            a: '完整回答做不到。在iPhone 17 Pro上，仅token生成，Phi-4 Mini每token约55–77 ms（13–18 tok/sec），Gemma 3 1B每token约22–29 ms（35–45 tok/sec），因此即使用最快的模型，一条20个token的回复也要约半秒。100 ms以内只对寥寥几个token现实可行，例如极短的分类输出，不适用于聊天或图像描述。',
          },
          {
            q: '移动端模型在2027年还有用吗？',
            a: '有用，但具体型号名称会变化。本页已经列出 Gemma 4、Qwen3.5、Granite 4.2 和 Ministral 3 等较新的小型模型系列；PromptQuorum 没有测试过它们。这个类别不会过时；具体推荐会更新。',
          },
          { q: "手机上有比Gemma 3更新的Gemma吗？", a: "有。根据[Google的发布公告](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)，Google发布了Gemma 4，其中包含面向手机和其他边缘设备的小型模型E2B和E4B。本页对比的是Gemma 3，PromptQuorum未测试Gemma 4的E2B和E4B。" },
          {
            q: '手机上值得尝试哪些较新的小型模型？',
            a: '除六款核心模型之外，主要候选有四个系列：Gemma 4 E2B 和 E4B、Qwen3.5 0.8B、2B 和 4B、Granite 4.2 3B 以及 Ministral 3 3B。根据模型卡或发布文章，这四个系列均以 Apache 2.0 许可证发布。PromptQuorum 没有测试过它们，所以本文不提供速度数据；请先把 Ollama 的下载大小与手机 RAM 对照。',
          },
          {
            q: '较新的小型模型中，哪些支持图像或音频输入？',
            a: 'Gemma 4 E2B 和 E4B 支持文本、图像和音频输入。Qwen3.5 和 Ministral 3 3B 支持文本和图像。Granite 4.2 3B 仅支持文本。您的应用必须为该模型开放图像或音频输入，否则只能用文本聊天。',
          },
          {
            q: 'Gemma 4 E2B 是“2B”模型，为什么下载文件有 4.6 GB？',
            a: '“E”代表有效参数：Google 按推理时激活的参数来描述 E2B 和 E4B，而不是按文件大小。Ollama 模型库列出 gemma4:e2b 4.6 GB 起、gemma4:e4b 6.6 GB 起，因此请用文件大小而不是名称去对照手机 RAM。',
          },
          {
            q: '手机上有哪些小型模型可以替代 Liquid AI 的模型？',
            a: 'Liquid AI 发布了 [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B)。模型卡称它是纯文本模型，4 位量化时约占用 1 GB 内存，采用 LFM Open License v1.0。本页中大小相近的替代选择是 Qwen3 1.7B 和 SmolLM 2 1.7B。PromptQuorum 没有测试过 LFM3。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[2026年iPhone最佳本地LLM应用（无需WiFi运行AI）](/zh/power-local-llm/best-local-llm-apps-iphone) — 加载这些模型的iPhone应用姐妹指南。',
          '[2026年Android最佳本地模型应用：6款应用对比](/zh/power-local-llm/best-local-llm-apps-android) — 加载这些模型的Android应用姐妹指南。',
          '[在手机上构建本地语音助手：Whisper + 本地LLM](/zh/power-local-llm/voice-assistant-local-mobile-offline) — 在离线语音流程中应用这些移动模型的细分场景。',
          '[在平板上运行本地AI：iPad Pro M4、Galaxy Tab S10、OnePlus Pad 2（2026年）](/zh/power-local-llm/run-ai-on-tablet-ipad-android) — 使用相同模型阵容的平板读者的相邻平台指南。',
          '[LLM量化详解：Q4_K_M、Q5_K_M、GGUF格式](/zh/local-llms/llm-quantization-explained) — 本文中Q4_K_M默认的量化参考权威。',
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms) — 覆盖所有硬件档次的更广泛模型参考，不限于移动端。',
          '[本地LLM软件目录2026](/zh/directory) — 涵盖所有平台值得关注的本地LLM工具目录。',
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: 'أفضل نماذج ⁨LLM⁩ للهاتف المحمول في ⁨2026⁩: ⁨Phi-4 Mini⁩ مقابل ⁨Gemma 3⁩ مقابل ⁨SmolLM⁩',
    seoTitle: 'أفضل نماذج ⁨LLM⁩ للهاتف ⁨2026⁩: مقارنة ⁨6⁩ نماذج',
    intro:
      'ستة نماذج لغوية صغيرة تغطي تقريبًا جميع حالات الاستخدام على الهاتف في 2026: Phi-4 Mini (3.8B) وGemma 3 4B وGemma 3 1B وSmolLM 2 1.7B وQwen3 1.7B وLlama 3.2 3B. تتباين في الرموز في الثانية واستهلاك الذاكرة وجودة الدردشة والتلخيص والترجمة وكتابة النصوص القصيرة. يقارن هذا الدليل هذه النماذج بتقديرات سرعة إرشادية لهاتفي iPhone 17 Pro وGalaxy S25 Ultra (وليست قياسات أجرتها PromptQuorum)، ويقدم حكمًا لكل فئة (راقية / متوسطة / اقتصادية)، ويبيّن أي هاتف تشتريه أو تحتفظ به للذكاء الاصطناعي المحلي، ويعرض أحجام التنزيل بالميجابايت، ويغطي النماذج الأحدث (SmolLM 3 وGemma 3n) ووصف الصور على الجهاز، ويشرح لماذا يُعد التكميم Q4_K_M هو المعيار على الهاتف.',
    metaDescription:
      'أفضل LLM للهاتف في 2026: Phi-4 Mini لهواتف 8 جيجابايت أو أكثر، وSmolLM 2 للسرعة، وQwen3 للغات. ستة نماذج مقارنة بالسرعة والحجم والذاكرة RAM والجودة.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-ar.webp',
    twitterDescription:
      'أفضل نماذج LLM للهاتف في 2026: Phi-4 Mini (الأذكى)، SmolLM 2 (للسرعة)، Qwen3 (متعدد اللغات)، Gemma 3 1B (للهواتف القديمة)، Gemma 3 4B (متوازن)، Llama 3.2 3B (الأكثر تنوعًا).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'مستخدمو الهواتف الذين يختارون نموذج LLM محليًا لـ iPhone أو Android — بما فيهم المسافرون والمهتمون بالخصوصية والمطورون الذين يبنون ميزات ذكاء اصطناعي للهاتف دون اتصال.',
    readTime: '12 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'أفضل نموذج LLM للهاتف',
    targetKeywords: [
      'أفضل نموذج LLM للهاتف',
      'phi-4 mini مقابل gemma 3',
      'smollm 2 هاتف',
      'qwen 3 1.7b هاتف',
      'llama 3.2 3b هاتف',
      'نموذج LLM صغير للهاتف',
      'أفضل LLM على الجهاز 2026',
      'نماذج LLM للجوال',
      'أفضل نموذج ذكاء اصطناعي للهاتف',
      'أفضل هاتف لتشغيل LLM محليًا',
      'smollm 3',
      'gemma 3n',
      'نموذج متعدد الوسائط على الجهاز',
    ],
    leadAnswerBlock:
      '**لمعظم هواتف الفئة الراقية (ذاكرة RAM 8 جيجابايت أو أكثر) في 2026، يُعد Phi-4 Mini (3.8B) بتكميم Q4_K_M النموذجَ الأذكى الذي يعمل بسرعة مقبولة (~13–18 رمزًا/ثانية على iPhone 17 Pro).** على الهواتف القديمة بذاكرة 6 جيجابايت، يناسب Qwen3 1.7B أو SmolLM 2 1.7B المتطلبات ويُنتجان ردودًا متسقة قصيرة. SmolLM 2 1.7B هو الأسرع بين نماذج 1.7B–4B على كل هاتف مرجعي، أما Gemma 3 1B فأسرع منه. Qwen3 1.7B هو الخيار الأفضل لتعدد اللغات (تذكر بطاقة النموذج أكثر من 100 لغة ولهجة دون تسميتها). Gemma 3 4B هو الخيار المتوازن حين لا يتوفر Phi-4 Mini في التطبيق. Gemma 3 1B هو الخيار الخفيف للهواتف القديمة جدًا (ذاكرة RAM 4 جيجابايت). Llama 3.2 3B هو نموذج 3B الأساسي الأوسع دعمًا، مع أفضل دعم للأدوات. أفضل هاتف لتشغيل نماذج LLM محليًا هو الذي يملك أكبر ذاكرة RAM وأحدث رقاقة من الفئة الراقية — ذاكرة 8 جيجابايت هي الحد الأدنى العملي لنماذج 3B–4B، و12 جيجابايت لـ Q5_K_M.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل نموذج LLM محلي للهاتف في 2026؟',
        answer:
          'Phi-4 Mini (3.8B) هو أذكى نموذج يعمل بسرعة مقبولة على هواتف الفئة الراقية (ذاكرة RAM 8 جيجابايت أو أكثر) — حوالي 13–18 رمزًا/ثانية على iPhone 17 Pro. SmolLM 2 1.7B هو الأسرع بين نماذج 1.7B–4B على كل هاتف مرجعي، أما Gemma 3 1B فأسرع منه. Qwen3 1.7B هو الأفضل لتعدد اللغات. Gemma 3 4B هو الخيار المتوازن الافتراضي. Gemma 3 1B يعمل على الهواتف القديمة جدًا (ذاكرة RAM 4 جيجابايت). Llama 3.2 3B هو الأفضل بين نماذج 3B للاستخدام العام. ينبغي تنزيل النماذج الستة بتنسيق Q4_K_M GGUF — وهو المعيار للهاتف الذي يحافظ على ~95% من الجودة الأصلية بربع الحجم.',
        bullets: [
          'Phi-4 Mini (3.8B) — أذكى نموذج صغير. الأفضل على هواتف 8 جيجابايت أو أكثر (iPhone 17 Pro: ~13–18 رمز/ثانية).',
          'Gemma 3 4B — الخيار المتوازن الافتراضي. جودة جيدة لكنه أبطأ من Phi-4 Mini على نفس الجهاز.',
          'Gemma 3 1B — للهواتف القديمة (ذاكرة RAM 4 جيجابايت). سريع لكن قدرات الاستدلال محدودة.',
          'SmolLM 2 1.7B — الأسرع في الرموز/الثانية بين نماذج 1.7B–4B على كل هاتف مرجعي. الأفضل للدردشة السريعة على الهواتف المتوسطة.',
          'Qwen3 1.7B — أفضل نموذج هاتف متعدد اللغات (أكثر من 100 لغة ولهجة وفق بطاقة النموذج دون تسميتها). الأفضل للترجمة والدردشة بغير الإنجليزية.',
          'Llama 3.2 3B — نموذج 3B الأساسي الأوسع دعمًا. الأفضل في tool calling وRAG والتطبيقات التي تحتاج أوسع توافق.',
          'التكميم: نزّل Q4_K_M GGUF للنماذج الستة. استخدم Q5/Q6 فقط إن كان هاتفك يملك ذاكرة 12 جيجابايت أو أكثر وإذا كان التطبيق يدعمها.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'أي نموذج هاتف تختار؟', anchor: '#which-model' },
      { label: 'جدول مقارنة نماذج الهاتف', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini: أذكى نموذج صغير', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B: الخيار المتوازن', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B: الخيار الخفيف للهواتف القديمة', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B: سريع بحجم 1.7B', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B: أفضل نموذج هاتف متعدد اللغات', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B: الأكثر موثوقية بين نماذج 3B', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3 وGemma 3n: نماذج صغيرة أحدث', anchor: '#newer-models' },
      { label: 'Gemma 4 وQwen3.5 وGranite 4.2 وMinistral 3: أحدث النماذج الصغيرة', anchor: '#latest-small-models' },
      { label: 'التكميم للهاتف: Q4_K_M كمعيار', anchor: '#quantization' },
      { label: 'أحجام تنزيل النماذج بالميجابايت', anchor: '#download-sizes' },
      { label: 'الحكم حسب الفئة: راقية مقابل متوسطة مقابل اقتصادية', anchor: '#per-tier-verdict' },
      { label: 'أفضل الهواتف لتشغيل نماذج LLM محليًا', anchor: '#best-phones' },
      { label: 'الوسائط المتعددة على الهاتف: وصف الصور والنص البديل', anchor: '#on-device-vision' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini (3.8B) هو أذكى نموذج صغير في 2026.** الأفضل على هواتف الفئة الراقية بذاكرة RAM 8 جيجابايت أو أكثر — يعمل بـ ~13–18 رمزًا/ثانية على iPhone 17 Pro و~10–15 على iPhone 16 Pro. الأعلى استدلالًا لكل معامل بين جميع النماذج دون حجم 4B.',
          '**SmolLM 2 1.7B هو الأسرع بين نماذج 1.7B–4B على كل هاتف مرجعي، أما Gemma 3 1B فأسرع منه.** ~26–32 رمزًا/ثانية على iPhone 17 Pro، و~20–28 على Galaxy S25 Ultra. الأفضل حين تهم سرعة الاستجابة أكثر من عمق المحتوى (دردشة سريعة، مهام الإكمال التلقائي).',
          '**Qwen3 1.7B هو أفضل نموذج هاتف متعدد اللغات.** تذكر بطاقة النموذج دعمه لأكثر من 100 لغة ولهجة لكنها لا تسمّيها، فتحقق من لغتك قبل الاعتماد عليه. الأفضل للترجمة والكتابة بلغات أخرى والاستخدام في السفر.',
          '**Gemma 3 4B هو الخيار المتوازن الافتراضي.** أبطأ قليلًا من Phi-4 Mini على نفس الجهاز، لكنه مماثل في الدردشة والتلخيص. الأفضل حين لا يتوفر Phi-4 Mini في التطبيق أو تفضّل مزيج بيانات التدريب من Google.',
          '**Gemma 3 1B هو الخيار الخفيف للهواتف القديمة.** يعمل في ذاكرة RAM 4 جيجابايت (iPhone SE الجيل الثالث، Android القديم). قدرات الاستدلال متعدد الخطوات محدودة، لكنه يُنتج ردودًا متسقة من فقرة إلى فقرتين أسرع من أي نموذج آخر على الجهاز الضعيف.',
          '**Llama 3.2 3B هو نموذج 3B الأساسي الأوسع دعمًا.** أفضل دعم لـ tool calling بين النماذج الستة، وأوسع توافق مع التطبيقات، وأكبر نظام بيئي من الضبط الدقيق المجتمعي. أقل قليلًا من Phi-4 Mini في الجودة الخام لكنه أكثر موثوقية في الحالات الحدية.',
          '**Q4_K_M هو معيار التكميم للهاتف في 2026.** يحافظ على ~95% من الجودة الأصلية بربع حجم الملف. استخدم Q5_K_M أو Q6_K فقط على الهواتف بذاكرة RAM 12 جيجابايت أو أكثر (iPhone 17 Pro / Pro Max) وفقط إذا كان التطبيق يدعمها.',
          '**أفضل هاتف للذكاء الاصطناعي المحلي تحسمه ذاكرة RAM أولًا ثم الرقاقة.** ذاكرة 8 جيجابايت هي الحد الأدنى العملي لنماذج 3B–4B؛ و12 جيجابايت (iPhone 17 Pro / Pro Max وGalaxy S25 Ultra) تضيف هامشًا لـ Q5_K_M. التوليد المتواصل يُسخّن الهاتف، لذا فالحل في الجلسات الطويلة نموذج أصغر لا أكبر.',
          '**Gemma 3 4B وحده بين النماذج الستة يقبل الصور.** النماذج الخمسة الأخرى نصية فقط. يستحق SmolLM 3 (3B) وGemma 3n (E2B/E4B) أن تعرفهما لأنهما أحدث، لكنهما خارج مقارنة السرعة لعدم توفر أرقام سرعة موثّقة على الجهاز لهما بعد.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**النماذج المقارَنة:** Phi-4 Mini 3.8B وGemma 3 4B وGemma 3 1B وSmolLM 2 1.7B وQwen3 1.7B وLlama 3.2 3B (جميعها Q4_K_M GGUF).',
          '**الأجهزة المرجعية:** iPhone 17 Pro (A19 Pro) وiPhone 16 Pro (A18 Pro، 8 جيجابايت) وGalaxy S25 Ultra (Snapdragon 8 Elite) وPixel 9 Pro (Tensor G4) وOnePlus 13 (Snapdragon 8 Elite). أرقام السرعة في هذه الصفحة تقديرات إرشادية وليست قياسات أجرتها PromptQuorum؛ وتختلف السرعة الفعلية بحسب التطبيق ومحرك التشغيل والتكميم وحرارة الهاتف والإعدادات.',
          '**محركات الاستدلال:** llama.cpp عبر PocketPal AI (افتراضي)، وMLC LLM عبر MLC Chat (مُسرَّع بـ Metal على iPhone)، وOllama عبر Termux (Android).',
          '**مساحة الذاكرة (Q4_K_M):** Phi-4 Mini ~2.7 جيجابايت، Gemma 3 4B ~2.9 جيجابايت، Llama 3.2 3B ~2.2 جيجابايت، Qwen3 1.7B ~1.1 جيجابايت، SmolLM 2 1.7B ~1.1 جيجابايت، Gemma 3 1B ~720 ميجابايت.',
          '**الحد الأدنى من RAM (نشط):** هاتف بـ 6 جيجابايت للنماذج 1.7B؛ 8 جيجابايت للنماذج 3B–4B؛ 4 جيجابايت لـ Gemma 3 1B فقط.',
          '**أسرع رموز/ثانية على iPhone 17 Pro:** Gemma 3 1B ~35–45، SmolLM 2 ~26–32، Qwen3 ~24–32، Llama 3.2 3B ~16–22، Phi-4 Mini ~13–18، Gemma 3 4B ~10–13.',
          '**مصدر التكميم:** النماذج الستة متاحة كـ Q4_K_M GGUF على Hugging Face وعبر PocketPal AI / MLC Chat / LM Studio.',
          '**حجم التنزيل (Q4_K_M، بالميجابايت):** Gemma 3 1B ~720، Qwen3 1.7B ~1,100، SmolLM 2 ~1,100، Llama 3.2 3B ~2,200، Phi-4 Mini ~2,700، Gemma 3 4B ~2,900 — راجع جدول الأحجام أدناه.',
          '**نماذج أحدث غير مشمولة في مقارنة السرعة هنا:** SmolLM 3 (3B، Hugging Face، يوليو 2025) وGemma 3n (E2B / E4B، من Google). إدخال الصور: Gemma 3 4B فقط بين النماذج الستة.',
          '**أحدث النماذج الصغيرة (مكتبة Ollama، لم تختبرها PromptQuorum):** Gemma 4 E2B/E4B (من 4.6 / 6.6 GB)، وQwen3.5 0.8B/2B/4B (من 1.2 / 2.7 / 3.3 GB)، وGranite 4.2 3B (2.2 GB)، وMinistral 3 3B (3.0 GB).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: 'أي نموذج هاتف تختار؟',
        content:
          '**لمعظم هواتف الفئة الراقية (iPhone 16 Pro / 17 Pro، Galaxy S25 Ultra، OnePlus 13)، اختر Phi-4 Mini (3.8B Q4_K_M).** هو أذكى نموذج دون حجم 4B ويعمل بسرعة محادثة مقبولة. اختر نموذجًا آخر فقط حين تكون لديك حاجة محددة لا يُغطيها — السرعة (SmolLM 2)، أو تعدد اللغات (Qwen3)، أو توافق الهواتف القديمة (Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اختر Phi-4 Mini للفئة الراقية بذاكرة 8 جيجابايت أو أكثر (الأذكى)، وSmolLM 2 1.7B للسرعة، وQwen3 1.7B لتعدد اللغات، وGemma 3 1B لهواتف ذاكرة 4 جيجابايت، وLlama 3.2 3B لـ tool calling، وGemma 3 4B كخيار متوازن حين لا يتوفر Phi-4 Mini.',
          },
          {
            type: 'plain-terms',
            text: 'لا يوجد أفضل نموذج هاتف واحد للجميع — الاختيار الصحيح يعتمد على هاتفك وما تفعله به. إذا كان هاتفك من آخر سنتين ويملك 8 جيجابايت من ذاكرة RAM أو أكثر، ثبّت Phi-4 Mini. إذا كنت تتحدث بلغة أخرى غير الإنجليزية، ثبّت Qwen3. إذا أردت ردودًا أسرع ولو مع تراجع طفيف في الجودة، ثبّت SmolLM 2. إذا كان هاتفك قديمًا أو يملك فقط 4 جيجابايت من ذاكرة RAM، ثبّت Gemma 3 1B. الفوارق حقيقية لكنها صغيرة بما يكفي لكي تُنتج أي من هذه النماذج ردودًا متسقة — لا شيء منها يرقى إلى جودة السحابة.',
          },
        ],
        decisionBlock: {
          title: 'القرار: أي نموذج هاتف؟',
          localIf: [
            'هاتف فئة راقية بذاكرة RAM 8 جيجابايت أو أكثر (iPhone 16 Pro/17 Pro، Galaxy S25 Ultra، OnePlus 13) → Phi-4 Mini 3.8B',
            'تحتاج ردودًا سريعة من نموذج أكبر من 1B → SmolLM 2 1.7B',
            'استخدام بلغات غير الإنجليزية (ترجمة، دردشة متعددة اللغات) → Qwen3 1.7B',
            'تحتاج توافقًا واسعًا مع التطبيقات أو tool calling أو RAG → Llama 3.2 3B',
            'هاتف قديم بذاكرة RAM 4 جيجابايت → Gemma 3 1B',
            'Phi-4 Mini غير متوفر في تطبيقك، تحتاج جودة فئة 4B → Gemma 3 4B',
          ],
          cloudIf: [
            'استدلال متعدد الخطوات، توليد كود معقد، أو تحليل مستندات طويلة → استخدم السحابة أو اتصل عن بُعد بجهاز منزلي بـ 70B أو أكثر',
            'OCR الكثيف أو تحليل الصور الذي تتطلب دقته الصرامة → تطبيقات السحابة؛ أما وصف الصور البسيط فيمكن تشغيله على الجهاز بـ Gemma 3 4B (راجع «الوسائط المتعددة على الهاتف» أدناه)',
            'كتابة إبداعية طويلة تحتاج اتساقًا فوق 3000 رمز → السحابة أو نماذج 8B أو أكبر على سطح المكتب',
          ],
          quick: [
            'الخيار الافتراضي للغالبية: Phi-4 Mini 3.8B',
            'الأسرع بين نماذج 1.7B–4B: SmolLM 2 1.7B',
            'الأفضل متعدد اللغات: Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: 'إن لم تكن متأكدًا، ابدأ بـ Phi-4 Mini على هاتف فئة راقية أو SmolLM 2 1.7B على هاتف متوسط — كلاهما يُنزَّل في أقل من 5 دقائق باتصال سريع ويمكن التراجع عنه. جرّبه على مهمة تهمك فعلًا (بريد إلكتروني حقيقي لتلخيصه، سؤال حقيقي للإجابة عنه). إذا كانت الجودة مقبولة، فهذا نموذجك الافتراضي. إذا لم تكن، بدّله في 30 ثانية عبر PocketPal AI أو LM Studio.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-es.svg',
        imageCaption: 'دليل اختيار نماذج LLM للهاتف في 4 خطوات: التحقق من ذاكرة RAM، واختيار الفئة (4 جيجابايت إلى 8 جيجابايت أو أكثر)، وتحديد حالة الاستخدام (سرعة أو تعدد لغات أو جودة)، ثم تثبيت Q4_K_M GGUF عبر PocketPal AI أو LM Studio.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول مقارنة نماذج الهاتف',
        content:
          '**الجدول الرباعي الأعمدة أدناه هو طبقة الاستخراج السريع — اختر صفًا حسب فئة جهازك أو حالة الاستخدام.** أرقام الرموز/الثانية تقديرات إرشادية (وليست قياسات أجرتها PromptQuorum) تفترض تكميم Q4_K_M على iPhone 17 Pro مع PocketPal AI (llama.cpp). الأرقام أقل بـ 15–25% على iPhone 16 Pro، وأقل بـ 10–20% تقريبًا على Galaxy S25 Ultra مع MLC Chat أو Termux+Ollama.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini هو الأذكى، وSmolLM 2 1.7B هو الأسرع بين نماذج 1.7B–4B، وQwen3 1.7B هو الأفضل متعدد اللغات، وGemma 3 1B هو الأصغر الصالح، وLlama 3.2 3B هو الأفضل شاملًا بين نماذج 3B، وGemma 3 4B هو الخيار المتوازن الافتراضي.',
          },
          {
            type: 'plain-terms',
            text: 'اقرأ هذا الجدول من الأعلى إلى الأسفل بحسب الحجم، أو اذهب مباشرةً إلى الصف الذي يناسب فئة جهازك. عمود "الأفضل في" يوضح ما يُحسّنه النموذج — اختر الصف الذي تهمك ميزته الأساسية وتجاهل الباقي.',
          },
        ],
        columns: ['النموذج', 'الحجم', 'رموز/ثانية (17 Pro)', 'الأفضل في'],
        rows: [
          { 'النموذج': 'Phi-4 Mini', 'الحجم': '3.8B', 'رموز/ثانية (17 Pro)': '~13–18', 'الأفضل في': 'أذكى نموذج صغير — افتراضي للفئة الراقية' },
          { 'النموذج': 'Gemma 3 4B', 'الحجم': '4B', 'رموز/ثانية (17 Pro)': '~10–13', 'الأفضل في': 'خيار متوازن حين لا يتوفر Phi-4 Mini' },
          { 'النموذج': 'Gemma 3 1B', 'الحجم': '1B', 'رموز/ثانية (17 Pro)': '~35–45', 'الأفضل في': 'هواتف قديمة (ذاكرة RAM 4 جيجابايت)' },
          { 'النموذج': 'SmolLM 2', 'الحجم': '1.7B', 'رموز/ثانية (17 Pro)': '~26–32', 'الأفضل في': 'الأسرع بين 1.7B–4B، دردشة سريعة' },
          { 'النموذج': 'Qwen3', 'الحجم': '1.7B', 'رموز/ثانية (17 Pro)': '~24–32', 'الأفضل في': 'الأفضل متعدد اللغات (أكثر من 100 لغة)' },
          { 'النموذج': 'Llama 3.2', 'الحجم': '3B', 'رموز/ثانية (17 Pro)': '~16–22', 'الأفضل في': 'الأفضل شاملًا 3B، tool calling، RAG' },
        ],
        note:
          '**ملاحظة حول مقايضة السرعة والجودة:** يتناسب الرموز/الثانية عكسيًا مع عدد المعاملات على نفس الرقاقة — نموذج 1B أسرع بـ 2.5–3 أضعاف من نموذج 3.8B على جهاز مماثل. تتناسب الجودة مع المعاملات لكن ليس خطيًا: جودة استدلال Phi-4 Mini (3.8B) أقرب إلى نموذج 7B من نموذج 1.7B بفضل مزيج بيانات التدريب من Microsoft. استخدم الجدول للموازنة: نموذج أسرع = استجابة أسرع، نموذج أذكى = إجابة أفضل للأسئلة الصعبة.',
        callouts: [
          {
            type: 'warning',
            text: 'هذه الأرقام تقديرات إرشادية وليست قياسات أجرتها PromptQuorum. قد تتباين السرعة الفعلية بنحو ±15% بحسب التطبيق وحرارة الجهاز وخلفية التطبيقات والحمل المتزامن على الرقاقة. شغّل اختبارًا خاصًا بك بعد تثبيت النموذج لمعرفة سرعتك الفعلية.',
          },
        ],
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini: أذكى نموذج صغير',
        content: [
          'Phi-4 Mini من Microsoft هو نموذج 3.8B مُحسَّن للحجم: يتفوق على نماذج 7B أقدم في المعايير القياسية بنصف عدد المعاملات، وذلك بفضل مزيج بيانات التدريب من Microsoft الغني بسلاسل التفكير الاصطناعية والنصوص عالية الجودة.',
          '**الأداء:** ~13–18 رمزًا/ثانية على iPhone 17 Pro، و~10–15 على iPhone 16 Pro. الأبطأ بين النماذج الستة في الرموز/الثانية، لكنه يُنتج أجودة ردود.',
          '**حجم الذاكرة (Q4_K_M):** ~2.7 جيجابايت لتحميل النموذج + ~500 ميجابايت لعبء الاستدلال. الحد الأدنى: هاتف بذاكرة RAM 8 جيجابايت. قد يعمل على هواتف 6 جيجابايت لكن بعدم استقرار عند ضغط الذاكرة.',
          '**الأفضل في:** الاستدلال متعدد الخطوات، وصياغة الكود، والتفسيرات التحليلية، وأسئلة الأسلوب الموسوعي. الأقل ملاءمةً للنصوص متعددة اللغات بغير الإنجليزية.',
          '**التثبيت:** أسهل طريقة هي PocketPal AI (iOS/Android) → ابحث عن "Phi-4-mini-instruct-Q4_K_M". تأكد من وجود "instruct" في اسم النموذج — النسخ الأساسية لا تُجري محادثات.',
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B: الخيار المتوازن',
        content: [
          'تُنتج Gemma 3 4B من Google جودة مماثلة لـ Phi-4 Mini في مهام الدردشة والتلخيص على نفس الجهاز، لكنها أبطأ بـ ~20–30% في الرموز/الثانية. الخيار الافتراضي حين لا يتوفر Phi-4 Mini في تطبيقك أو تفضل بيانات التدريب من Google (تُقلل التحيزات لبعض المواضيع).',
          '**الأداء:** ~10–13 رمزًا/ثانية على iPhone 17 Pro. في حدود الاستجابة الحوارية المقبولة لكن أبطأ بشكل ملحوظ من Phi-4 Mini.',
          '**حجم الذاكرة (Q4_K_M):** ~2.9 جيجابايت — أكبر قليلًا من Phi-4 Mini. يحتاج ذاكرة RAM 8 جيجابايت للعمل المستقر.',
          '**الأفضل في:** الكتابة الإبداعية ومهام التلخيص العامة حيث يتوافق نهج التدريب من Google بشكل أفضل. توافق واسع مع تطبيقات الاستدلال بفضل موقع Google الواسع.',
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B: الخيار الخفيف للهواتف القديمة',
        content: [
          'Gemma 3 1B هو النموذج الأصغر ضمن الستة: الأسرع بفارق كبير (~35–45 رمزًا/ثانية على iPhone 17 Pro) والوحيد بين الستة الذي يقل حجمه عن 1 GB بتكميم Q4_K_M، ولذلك يختاره هذا الدليل لهواتف بذاكرة RAM 4 جيجابايت.',
          '**حجم الذاكرة (Q4_K_M):** ~720 ميجابايت فقط. يعمل على iPhone SE الجيل الثالث وأندرويد القديم بـ 4 جيجابايت.',
          '**القيود:** قدرات الاستدلال متعدد الخطوات ضعيفة مقارنةً بالنماذج الأكبر. الأفضل في الردود المختصرة من فقرة إلى فقرتين. لا يُنصح به للكود المعقد أو التحليل أو الأسئلة الموسوعية الطويلة.',
          '**التثبيت:** متاح على PocketPal AI وMLC Chat وLLM Farm. ابحث عن "gemma-3-1b-it-Q4_K_M" — الـ "it" يعني instruct-tuned (ضروري للمحادثة).',
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B: الأسرع بين نماذج 1.7B–4B',
        content: [
          'يُنتج تطبيق SmolLM 2 1.7B من Hugging Face أسرع رموز/الثانية بين نماذج 1.7B–4B على كل هاتف مرجعي (Gemma 3 1B أسرع منه) — ~26–32 رمزًا/ثانية على iPhone 17 Pro. الخيار الأول لجلسات الدردشة السريعة حيث تهم الاستجابة الآنية أكثر من عمق التحليل.',
          '**حجم الذاكرة (Q4_K_M):** ~1.1 جيجابايت. يعمل على هواتف بذاكرة RAM 6 جيجابايت بهامش كافٍ.',
          '**الأفضل في:** الدردشة سريعة المحادثة، والإكمال التلقائي، والتلخيص السريع، وإدخال الأوامر الصوتية (الرموز/الثانية المرتفعة تُبقي الاستجابة الصوتية دون عتبة الإدراك ~1.5 ثانية).',
          '**القيود:** أضعف من Phi-4 Mini في التفكير المعمّق والكود والأسئلة التحليلية الطويلة. استخدمه حين تحتاج السرعة وتقبل جودة أقل بقليل.',
        ],
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B: أفضل نموذج هاتف متعدد اللغات',
        content: [
          'تذكر بطاقة نموذج Qwen3 1.7B من Alibaba دعمه لأكثر من 100 لغة ولهجة دون تسميتها. وتذكر البطاقة قدرات قوية في اتباع التعليمات متعددة اللغات والترجمة، ولا يقدّم هذا الدليل مقارنة جودة مقاسة مع نماذج أخرى.',
          '**حجم الذاكرة (Q4_K_M):** ~1.1 جيجابايت. يعمل بشكل مريح على هواتف بذاكرة RAM 6 جيجابايت.',
          '**الأداء:** ~24–32 رمزًا/ثانية على iPhone 17 Pro — من بين الأسرع في الستة.',
          '**الأفضل في:** الترجمة، والدردشة بالعربية أو لغات آسيوية، والسفر حيث تتنقل بين لغات، وإنتاج محتوى متعدد اللغات. أقل تفوقًا من Phi-4 Mini في الاستدلال المعمق باللغة الإنجليزية.',
          '**التثبيت:** `ollama pull qwen3:1.7b` أو ابحث عن "Qwen3-1.7B-Instruct-Q4_K_M" في PocketPal AI.',
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B: الأكثر موثوقية بين نماذج 3B',
        content: [
          'Llama 3.2 3B من Meta هو أوسع نماذج 3B دعمًا وتوثيقًا: الأوسع نظامًا بيئيًا من الضبط الدقيق المجتمعي، وأفضل دعم لـ tool calling بين الستة، وأوسع توافق مع تطبيقات الاستدلال (LM Studio، PocketPal AI، Ollama، LLM Farm).',
          '**حجم الذاكرة (Q4_K_M):** ~2.2 جيجابايت. يحتاج هاتفًا بذاكرة RAM 6–8 جيجابايت للعمل المستقر.',
          '**الأداء:** ~16–22 رمزًا/ثانية على iPhone 17 Pro. أبطأ من SmolLM 2 وQwen3 لكن أذكى بشكل ملحوظ.',
          '**الأفضل في:** تطبيقات tool calling، وسير عمل RAG على الجهاز، والحالات التي تحتاج فيها أوسع توافق مع تطبيقات الطرف الثالث. كذلك الخيار الأفضل إذا كنت تختبر ميزات ذكاء اصطناعي للهاتف.',
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3 وGemma 3n: نماذج صغيرة أحدث',
        content:
          '**SmolLM 3 (من Hugging Face، يوليو 2025) وGemma 3n (من Google) هما أحدث نموذجين صغيرين يسأل عنهما القراء أكثر. لا يدخل أي منهما في مقارنة السرعة بين النماذج الستة أعلاه، لأنه لا توجد أرقام رموز/ثانية موثّقة على الجهاز لهما وقت النشر.** لا يوجد SmolLM 4 حتى آخر تحديث لهذه الصفحة: لم تكن Hugging Face قد نشرت نموذجًا بهذا الاسم، وكان SmolLM 3 أحدث جيل في عائلة SmolLM.',
        items: [
          '**SmolLM 3 (3B):** نموذج بثلاثة مليارات معامل دُرّب على نحو 11 تريليون رمز، بوضعين: تفكير وبلا تفكير. دُرّب بسياق 64k ويستطيع التعامل مع ما يصل إلى 128k عند الاستدلال باستخدام استقراء YaRN. اللغات المدعومة رسميًا: الإنجليزية والفرنسية والإسبانية والألمانية والإيطالية والبرتغالية. تذكر Hugging Face أنه منافس لنموذجي Qwen3 4B وGemma 3 4B الأكبر في معايير النموذج الأساسي، مع الإشارة إلى أن Qwen3 4B يحقق عمومًا أعلى الدرجات.',
          '**SmolLM 3 على الهاتف:** بثلاثة مليارات معامل يقع في فئة حجم Llama 3.2 3B، فتوقّع ملف Q4_K_M بنحو 2 جيجابايت وفئة ذاكرة 8 جيجابايت من جدول الفئات. هذا تقدير من عدد المعاملات وليس قياسًا.',
          '**Gemma 3n (E2B وE4B):** الحرف "E" يعني المعاملات الفعّالة. يحمّل E2B أكثر من 5 مليارات معامل خام، لكنه بفضل تخطي المعاملات وتخزين تضمينات الطبقات مؤقتًا يستطيع العمل بحمل ذاكرة أقل بقليل من مليارَي معامل (1.91B). يقبل Gemma 3n إدخال النص والصورة والصوت، ودُرّب على أكثر من 140 لغة، وله نافذة سياق 32K رمز.',
          '**أيهما تختار:** SmolLM 3 إن أردت نموذج 3B بوضع تفكير للإنجليزية أو لغة أوروبية رئيسية. Gemma 3n إن كان تطبيقك يدعم إدخال الصور أو الصوت. وفيما عدا ذلك تبقى النماذج الستة أعلاه الخيار الافتراضي لهذه المقارنة. وقد أصدرت Google لاحقًا Gemma 4 E2B/E4B للاستخدام نفسه؛ راجع القسم التالي.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'احكم على أي نموذج صغير جديد بالذاكرة RAM أولًا ثم بالسرعة. ابحث عن حجم ملف Q4_K_M الخاص به، وطابقه مع جدول الفئات، ثم اقرأ ادعاءات المعايير. كما أن دعم التطبيقات يتأخر عن إصدار النماذج — إن لم يكن النموذج في القائمة المنتقاة بتطبيقك، فثبّت ملف GGUF يدويًا من Hugging Face.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4 وQwen3.5 وGranite 4.2 وMinistral 3: أحدث النماذج الصغيرة',
        content:
          '**أربع عائلات حديثة من النماذج الصغيرة يمكن تشغيلها على الهواتف والحواسيب المحمولة: Gemma 4 (E2B وE4B) وQwen3.5 (0.8B و2B و4B) وGranite 4.2 (3B) وMinistral 3 (3B). لم تختبر PromptQuorum أيًّا منها، ولا يوجد أي منها في مقارنة السرعة للنماذج الستة، لأنه لا توجد أرقام موثّقة لعدد الرموز في الثانية على الجهاز.** يعرض الجدول ما تنشره الجهات المطوّرة ومكتبة Ollama، لتقارن حجم التنزيل بذاكرة RAM في هاتفك.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B وQwen3.5 0.8B/2B/4B وGranite 4.2 3B وMinistral 3 3B هي أحدث النماذج الصغيرة التي قد تعمل على الهاتف؛ وتذكر العائلات الأربع ترخيص Apache 2.0، ولم تختبر PromptQuorum أيًّا منها.',
          },
          {
            type: 'plain-terms',
            text: 'هذه النماذج أحدث من النماذج الستة في المقارنة، لذا لا توجد أرقام سرعة موثّقة لها على الهاتف. ما يمكنك التحقق منه اليوم هو حجم التنزيل، وهو يقارب ذاكرة RAM التي يحتاجها النموذج. قارن أولًا حجم الملف بذاكرة RAM في هاتفك، ثم جرّب نموذجًا واحدًا في كل مرة داخل تطبيقك.',
          },
        ],
        items: [
          '**Gemma 4 (Google):** تعرض مقالة الإطلاق النموذجين Effective 2B (E2B) وEffective 4B (E4B) المصمَّمين للهواتف وأجهزة الحافة الأخرى، مع إدخال الصور والصوت ونافذة سياق 128K وترخيص Apache 2.0. تصفهما Google بالمعاملات الفعّالة النشطة أثناء الاستدلال؛ وتنزيلات Ollama أكبر مما يوحي به هذا الرقم، فقارن بذاكرة RAM حجم الملف لا الاسم.',
          '**Qwen3.5 (Alibaba Qwen):** متعدد الوسائط أصلًا (نص وصورة)، ويدعم 201 لغة ولهجة وفق بطاقة النموذج، ونافذة سياق 256K وفق Ollama. تذكر بطاقة النموذج أن النماذج الصغيرة مخصصة، بحكم حجم معاملاتها، للنمذجة الأولية والضبط الدقيق لمهام محددة وأغراض البحث والتطوير الأخرى.',
          '**Granite 4.2 3B (IBM):** نموذج بحجم 3B للنص فقط، مزوّد بوضع تفكير مدمج وسياق أصلي 128K وترخيص Apache 2.0. تذكر بطاقة النموذج 12 لغة جرى اختبارها، منها الإنجليزية والألمانية والإسبانية والفرنسية واليابانية والبرتغالية والعربية والكورية والصينية. في Ollama استخدم `granite4.2:3b`؛ أما الوسم المجرد `granite4` فيشير إلى العائلة الأقدم Granite 4.0.',
          '**Ministral 3 3B (Mistral AI):** نموذج لغوي بحجم 3.4B مع مرمّز رؤية بحجم 0.4B، يدعم إدخال الصور ونافذة سياق 256K وترخيص Apache 2.0. تذكر بطاقة النموذج الإنجليزية والفرنسية والإسبانية والألمانية والإيطالية والبرتغالية والهولندية والصينية واليابانية والكورية والعربية.',
          '**هل يناسب هاتفك؟** لا يوجد أي منها في جدول الفئات أعلاه. بالاعتماد على حجم الملف وحده، ينتمي Qwen3.5 0.8B (نحو 1.2 GB) إلى فئة 6 GB من RAM، وتنزيلات 2.2 GB إلى 3.3 GB (Granite 4.2 3B وQwen3.5 2B وكذلك 4B وMinistral 3 3B) إلى فئة 8 GB من RAM. يترك Gemma 4 E2B (من 4.6 GB) وE4B (من 6.6 GB) هامشًا ضيقًا في هاتف بذاكرة 8 GB، لذا فالهواتف ذات 12 GB من RAM أكثر أمانًا. هذه تقديرات مبنية على حجم الملف وليست قياسات.',
        ],
        columns: ['النموذج', 'الأحجام', 'السياق', 'المُدخلات', 'الترخيص', 'تنزيل Ollama'],
        rows: [
          { 'النموذج': 'Gemma 4', 'الأحجام': 'E2B وE4B (وأيضًا 12B و26B و31B)', 'السياق': '128K (E2B وE4B)', 'المُدخلات': 'نص وصورة وصوت (E2B وE4B)', 'الترخيص': 'Apache 2.0', 'تنزيل Ollama': 'e2b من 4.6 GB وe4b من 6.6 GB' },
          { 'النموذج': 'Qwen3.5', 'الأحجام': '0.8B و2B و4B (وأيضًا 9B حتى 122B)', 'السياق': '256K', 'المُدخلات': 'نص وصورة', 'الترخيص': 'Apache 2.0', 'تنزيل Ollama': '0.8b من 1.2 GB و2b من 2.7 GB و4b من 3.3 GB' },
          { 'النموذج': 'Granite 4.2', 'الأحجام': '3B (وأيضًا 8B و30B)', 'السياق': '128K', 'المُدخلات': 'نص', 'الترخيص': 'Apache 2.0', 'تنزيل Ollama': '3b: ‏2.2 GB' },
          { 'النموذج': 'Ministral 3', 'الأحجام': '3B (وأيضًا 8B و14B)', 'السياق': '256K', 'المُدخلات': 'نص وصورة', 'الترخيص': 'Apache 2.0', 'تنزيل Ollama': '3b: ‏3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'الأحجام في الجدول هي أصغر حجم تعرضه Ollama لكل وسم قصير مثل e2b أو 2b؛ وقد تكون الوسوم المكمّمة المسمّاة بشكل منفصل أصغر. قد تكون النماذج التي تدعم إدخال الصور أو الصوت أكبر من نموذج نصي فقط بعدد المعاملات نفسه، لذا تحقق دائمًا من حجم الملف قبل التنزيل.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: 'التكميم للهاتف: Q4_K_M كمعيار',
        content: [
          '**Q4_K_M هو إعداد الهاتف الافتراضي في 2026.** "Q4" تعني بت 4 لكل وزن (أصغر بـ 4 أضعاف من الدقة العائمة الكاملة)؛ "_K_M" تعني كتل k لكل طبقة بحجم متوسط — مجدي أكثر من "Q4_0" البسيط. الجودة: ~95% من النموذج الأصلي غير المُكمَّم، الحجم: ~25% من ملف الدقة الكاملة.',
          '**Q5_K_M:** جودة أعلى (~97% من الأصل)، أكبر بـ ~25%. مناسب فقط لهواتف 12 جيجابايت أو أكثر (iPhone 17 Pro / Pro Max، Galaxy S25 Ultra بذاكرة 12 جيجابايت).',
          '**Q6_K:** أعلى جودة قبل الدقة الكاملة (~99% من الأصل)، أكبر بـ ~50% من Q4_K_M. شبه مستحيل على الهواتف بذاكرة أقل من 16 جيجابايت.',
          '**توصية:** ابدأ دائمًا بـ Q4_K_M. لن تلاحظ فرقًا في جودة الدردشة أو التلخيص أو الترجمة بين Q4_K_M وQ5_K_M إلا إذا قارنت تحليلات متعمقة. وفّر مساحة التخزين.',
        ],
      },
      downloadSizes: {
        id: 'download-sizes',
        title: 'أحجام تنزيل النماذج بالميجابايت',
        content:
          '**بتكميم Q4_K_M تتراوح النماذج الستة من ~720 ميجابايت (Gemma 3 1B) إلى ~2,900 ميجابايت (Gemma 3 4B).** احسب نحو 500 ميجابايت إضافية من الذاكرة RAM لعبء الاستدلال فوق حجم الملف، واترك 3 جيجابايت على الأقل من المساحة الحرة لكل نموذج 3B–4B تنوي الاحتفاظ به.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'أحجام ملفات Q4_K_M: Gemma 3 1B ~720 ميجابايت، وQwen3 1.7B وSmolLM 2 ~1,100 ميجابايت، وLlama 3.2 3B ~2,200 ميجابايت، وPhi-4 Mini ~2,700 ميجابايت، وGemma 3 4B ~2,900 ميجابايت.',
          },
          {
            type: 'plain-terms',
            text: 'الملف الذي تنزّله هو أيضًا تقريبًا مقدار الذاكرة RAM التي يشغلها النموذج أثناء عمله، مع عبء بسيط. لذلك فحجم الملف، لا عدد المعاملات، هو الرقم الذي ينبغي مطابقته مع هاتفك. وإذا لم يتسع النموذج مع نظام التشغيل في ذاكرتك، فسيغلقه الهاتف في منتصف الإجابة.',
          },
        ],
        columns: ['النموذج', 'حجم Q4_K_M (ميجابايت)', 'الحد الأدنى لذاكرة الهاتف', 'ملاحظة الحجم مقابل الجودة'],
        rows: [
          { 'النموذج': 'Gemma 3 1B', 'حجم Q4_K_M (ميجابايت)': '~720', 'الحد الأدنى لذاكرة الهاتف': '4 جيجابايت', 'ملاحظة الحجم مقابل الجودة': 'أصغر نموذج صالح؛ ردود قصيرة فقط' },
          { 'النموذج': 'Qwen3 1.7B', 'حجم Q4_K_M (ميجابايت)': '~1,100', 'الحد الأدنى لذاكرة الهاتف': '6 جيجابايت', 'ملاحظة الحجم مقابل الجودة': 'أفضل مخرجات متعددة اللغات لكل ميجابايت' },
          { 'النموذج': 'SmolLM 2 1.7B', 'حجم Q4_K_M (ميجابايت)': '~1,100', 'الحد الأدنى لذاكرة الهاتف': '6 جيجابايت', 'ملاحظة الحجم مقابل الجودة': 'ردود سريعة؛ استدلال خفيف' },
          { 'النموذج': 'Llama 3.2 3B', 'حجم Q4_K_M (ميجابايت)': '~2,200', 'الحد الأدنى لذاكرة الهاتف': '8 جيجابايت (6 جيجابايت ضيقة)', 'ملاحظة الحجم مقابل الجودة': 'أصغر من نماذج 4B؛ أفضل tool calling' },
          { 'النموذج': 'Phi-4 Mini', 'حجم Q4_K_M (ميجابايت)': '~2,700', 'الحد الأدنى لذاكرة الهاتف': '8 جيجابايت', 'ملاحظة الحجم مقابل الجودة': 'أقوى استدلال لكل معامل' },
          { 'النموذج': 'Gemma 3 4B', 'حجم Q4_K_M (ميجابايت)': '~2,900', 'الحد الأدنى لذاكرة الهاتف': '8 جيجابايت', 'ملاحظة الحجم مقابل الجودة': 'أكبر ملف؛ تلخيص طبيعي؛ يقبل الصور' },
        ],
        note:
          '**عن الدقة لكل بايت:** لا يورد هذا المقال معيار دقة خاصًا به، فاعتبر العمود الأخير دليلًا نوعيًا. للتلخيص دون اتصال، تمثل النماذج بحجم 1.1 جيجابايت (Qwen3 1.7B وSmolLM 2) الخيار الوسط الكفء؛ أما Phi-4 Mini فهو سقف الجودة إن استطعت تخصيص 2.7 جيجابايت.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: 'الحكم حسب الفئة: راقية مقابل متوسطة مقابل اقتصادية',
        content: [
          '**فئة راقية (8 جيجابايت أو أكثر من RAM، iPhone 17 Pro / Galaxy S25 Ultra / OnePlus 13):** Phi-4 Mini Q4_K_M. لا يوجد نموذج آخر في هذا الحجم يُنتج جودة مماثلة على هذا الجهاز. إذا كان Phi-4 Mini غير متاح في تطبيقك الأفضل، استخدم Gemma 3 4B كبديل مباشر.',
          '**فئة متوسطة (6 جيجابايت RAM، iPhone 14 Pro):** SmolLM 2 1.7B أو Qwen3 1.7B. كلاهما يعمل بشكل مريح في ذاكرة 6 جيجابايت. اختر SmolLM 2 للإنجليزية، وQwen3 للعربية ولغات أخرى.',
          '**فئة اقتصادية (4 جيجابايت RAM أو iPhone 12 القديم):** Gemma 3 1B فقط. هو النموذج الوحيد بين الستة الذي يقل حجمه عن 1 GB بتكميم Q4_K_M. جودته محدودة وتقتصر على ردود متسقة قصيرة.',
        ],
      },
      bestPhones: {
        id: 'best-phones',
        title: 'أفضل الهواتف لتشغيل نماذج LLM محليًا',
        content:
          '**أفضل هاتف للذكاء الاصطناعي المحلي هو الذي يملك أكبر ذاكرة RAM وأحدث رقاقة من الفئة الراقية.** في الأرقام الإرشادية لهذا المقال يأتي iPhone 17 Pro (A19 Pro) الأسرع، بينما يتأخر Galaxy S25 Ultra (Snapdragon 8 Elite) بنحو 10–20% على ملفات Q4_K_M نفسها. الذاكرة RAM تحدد النماذج التي تتسع، والرقاقة تحدد سرعة تشغيلها.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اختر هاتفًا بذاكرة 8 جيجابايت أو أكثر لنماذج 3B–4B و12 جيجابايت لـ Q5_K_M — iPhone 17 Pro / 17 Pro Max وiPhone 16 Pro وGalaxy S25 Ultra وOnePlus 13 هي الهواتف المستخدمة في هذا المقال.',
          },
          {
            type: 'plain-terms',
            text: 'افحص ذاكرة RAM في هاتفك قبل أي شيء آخر؛ فهي تحدد أكبر نموذج تستطيع تشغيله. جيل الرقاقة عامل ثانٍ ويحدد السرعة. لا تحتاج إلى شراء هاتف جديد للذكاء الاصطناعي المحلي: الهاتف الذي تملكه يشغّل نماذج 1B–1.7B بالسرعة الكاملة، ولا تحتاج إلى هاتف راقٍ حديث إلا نماذج 3B–4B.',
          },
        ],
        items: [
          '**الذاكرة RAM أولًا:** 4 جيجابايت تشغّل Gemma 3 1B فقط؛ و6 جيجابايت تشغّل نماذج 1.7B؛ و8 جيجابايت تشغّل نماذج 3B–4B؛ و12 جيجابايت (iPhone 17 Pro / Pro Max وGalaxy S25 Ultra) تضيف هامشًا لـ Q5_K_M. ابحث عن ذاكرة RAM في مواصفات الهاتف، لأن بعض طرازات Android تُباع بعدة فئات من الذاكرة.',
          '**الرقاقة ثانيًا:** A19 Pro وA18 Pro (iPhone) وSnapdragon 8 Elite (هواتف Android الراقية) هي الرقاقات وراء السرعات المذكورة في هذا المقال. الرقاقات الراقية الأقدم تشغّل النماذج نفسها لكن بسرعة أقل — يشغّل iPhone 14 Pro نموذج Phi-4 Mini بنحو 6–10 رموز/ثانية.',
          '**iPhone مقابل Android:** على ملفات Q4_K_M المتطابقة يكون iPhone أسرع بنسبة 10–20% في الأرقام الإرشادية لهذا المقال، ويعود ذلك أساسًا إلى أن Termux+Ollama على Android يعمل بالمعالج CPU فقط ولا يستخدم وحدة NPU في Snapdragon كما يستخدم MLC Chat واجهة Metal من Apple. تطبيق تشغيل أفضل على Android يسد هذه الفجوة؛ فالعتاد ليس هو الحد.',
          '**الحرارة والبطارية:** التوليد المتواصل يُبقي الرقاقة تحت الحمل، وتخفض الهواتف سرعة ساعتها حين ترتفع حرارتها، فتنخفض الرموز/الثانية في الجلسات الطويلة. لا يتضمن هذا المقال أرقامًا مقاسة لخفض الأداء بسبب الحرارة. الوسائل العملية هي نموذج أصغر (يستهلك Gemma 3 1B طاقة أقل بكثير من نماذج 3B–4B التي تستهلك ~2–3 أضعاف لكل رد)، ومخرجات أقصر، وعدم الشحن أثناء تشغيل النموذج.',
          '**التخزين:** يشغل كل نموذج 3B–4B ما بين 2.2 و2.9 جيجابايت؛ اترك مساحة لنموذج أو اثنين، لا لمكتبة من النسخ المتعددة.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'هل لديك هاتف Android متوسط (من فئة Samsung Galaxy A ونحوها)؟ ابحث عن فئة الذاكرة RAM في طرازك بالتحديد، ثم استعن بجدول الفئات: 8 جيجابايت تشغّل SmolLM 2 1.7B أو Llama 3.2 3B، و6 جيجابايت تشغّل نماذج 1.7B، و4 جيجابايت تشغّل Gemma 3 1B. الرقاقة أقل أهمية من رقم الذاكرة RAM.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: 'الوسائط المتعددة على الهاتف: وصف الصور والنص البديل',
        content:
          '**من بين النماذج الستة الأساسية، يقبل Gemma 3 4B وحده الصور؛ أما Gemma 3 1B وPhi-4 Mini وLlama 3.2 3B وQwen3 1.7B وSmolLM 2 فهي نصية فقط.** تُدرج Google نماذج Gemma 3 بأحجام 4B و12B و27B ضمن القادرة على الرؤية. ويضيف Gemma 3n (E2B / E4B) إدخال الصور والصوت، وعائلة SmolVLM2 من Hugging Face (256M و500M و2.2B معامل) مبنية للرؤية والفيديو منذ البداية.',
        items: [
          '**الأفضل لوصف الصور على هاتف راقٍ:** Gemma 3 4B (~2.9 جيجابايت بتكميم Q4_K_M، وذاكرة 8 جيجابايت أو أكثر). هو النموذج الوحيد بين الستة القادر على قراءة صورة وكتابة وصف أو نص بديل لها.',
          '**هاتف اقتصادي أو Android يعمل بالمعالج فقط:** SmolVLM2 256M أو 500M هما أصغر نماذج الرؤية في عائلة Hugging Face ونقطة البداية الواقعية للعتاد الضعيف. لا يملك هذا المقال أرقام سرعة موثّقة لهما.',
          '**دعم التطبيق هو الحد الحقيقي:** في التطبيقات المبنية على llama.cpp يحتاج إدخال الصور إلى ملف مسقط رؤية (vision projector) منفصل بجانب النموذج. فإن لم يتيح تطبيقك إدخال الصور لهذا النموذج، فسيظل النموذج القادر على الرؤية يتحدث نصًا فقط. تحقق من التطبيق قبل التنزيل.',
          '**سير عمل النص البديل:** اطلب جملة أو جملتين بسيطتين تصفان ما هو مرئي، ثم اقرأ النتيجة قبل نشرها. قد تخطئ نماذج الرؤية الصغيرة في قراءة النصوص داخل الصور وتصف الأشخاص أو الأشياء بتسميات خاطئة، فأبقِ مراجعة بشرية على كل ما يُقصد به إتاحة الوصول أو المنشورات الاجتماعية.',
          '**توقعات زمن الاستجابة:** توليد الرموز وحده يستغرق ~55–77 ملّي ثانية لكل رمز في Phi-4 Mini (13–18 رمزًا/ثانية) و~22–29 ملّي ثانية لكل رمز في Gemma 3 1B (35–45 رمزًا/ثانية)، قبل أي ترميز للصورة. لذلك فالاستجابة الكاملة دون 100 ملّي ثانية ليست هدفًا واقعيًا لوصف الصور على الهاتف.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'للمستندات الكثيفة أو الإيصالات أو لقطات الشاشة المليئة بالنص الصغير، استخدم نموذجًا سحابيًا أو نموذج رؤية على سطح المكتب بدلًا من ذلك. وصف الصور على الجهاز الأنسب هو الأوصاف القصيرة للصور الفوتوغرافية، حيث يسهل تصحيح الخطأ العرضي.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        items: [
          '**تنزيل نسخ تكميم متعددة من نفس النموذج.** اختر Q4_K_M وتوقف. نسخ Q5/Q6 الزائدة على هاتف بذاكرة 256 جيجابايت تُضيّع المساحة، والفرق في الجودة لا يُلاحَظ في محادثة عادية.',
          '**استخدام SmolLM 2 1.7B في الاستدلال متعدد الخطوات.** هو سريع لكنه ليس الأذكى. للمهام التي تستلزم التفكير بسلاسل المنطق (الرياضيات، التخطيط، الاستدلال المعقد)، استخدم Phi-4 Mini حتى لو كانت الرموز/الثانية أبطأ. السرعة بلا جودة تعني الوصول إلى إجابات خاطئة بسرعة أكبر فحسب.',
          '**توقع إخراج غير إنجليزي من Phi-4 Mini بدون بادئة متعددة اللغات.** Phi-4 Mini يتعامل مع اللغات الأوروبية الشائعة بصعوبة، لكن إخراجه باللغة العربية أو الصينية أو اليابانية متقطع. للاستخدام متعدد اللغات، ثبّت Qwen3 1.7B جنبًا إلى جنب مع Phi-4 Mini وبدّل بحسب اللغة.',
          '**توقع جودة ذكاء اصطناعي سحابي من هذه النماذج.** النماذج الستة كلها 1B–4B، لذا توقّع نتائج أضعف بوضوح من نتائج النماذج السحابية الكبيرة، خاصةً في الاستدلال المعقد. استخدمها فيما تُتقنه (دردشة خاصة، تلخيص، كتابة، ترجمة)، واستخدم السحابة أو الاتصال عن بُعد للمهام التي تتطلب نماذج 70B أو أكبر.',
          '**الخلط بين Phi-4 Mini (3.8B) وPhi-3 Mini القديم (3.8B).** حجم المعاملات متطابق لكن بيانات التدريب وقالب الدردشة مختلفان. تأكد دائمًا من معرف النموذج في اسم ملف GGUF — "phi-4-mini-instruct" وليس "phi-3-mini-4k-instruct".',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'تقرير Phi-4 Mini التقني — [Microsoft Research](https://arxiv.org/abs/2503.01743) (فبراير 2025).',
          'تقرير Gemma 3 التقني — [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'بطاقة نموذج SmolLM 2 — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'تقرير Qwen3 التقني — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'بطاقة نموذج Llama 3.2 — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'إعلان SmolLM3 — [مدونة Hugging Face](https://huggingface.co/blog/smollm3) (يوليو 2025).',
          'نظرة عامة على نموذج Gemma 3n — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'دعم الرؤية في Gemma 3 (4B و12B و27B) — [مدونة Google](https://blog.google/technology/developers/gemma-3/).',
          'عائلتا النماذج SmolLM وSmolVLM2 — [منظمة Hugging Face TB](https://huggingface.co/HuggingFaceTB).',
          'مرجع تكميم Q4_K_M — [وثائق llama.cpp](https://github.com/ggerganov/llama.cpp).',
          'مقالة إطلاق Gemma 4 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'بطاقة نموذج Qwen3.5 (Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'بطاقة نموذج Granite 4.2 3B — [IBM على Hugging Face](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'بطاقة نموذج Ministral 3 3B — [Mistral AI على Hugging Face](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          'أحجام التنزيل ونوافذ السياق — [مكتبة Ollama](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'أي نموذج هاتف هو الأسرع على iPhone؟',
            a: 'Gemma 3 1B هو الأسرع بفارق كبير على iPhone 17 Pro بـ ~35–45 رمزًا/ثانية، لكنه الأصغر في هذه القائمة. بين نماذج 1.7B (السرعة مقابل الجودة)، SmolLM 2 1.7B هو الأسرع بـ ~26–32 رمزًا/ثانية. بين النماذج ذات الجودة الراقية، Phi-4 Mini بـ ~13–18 رمزًا/ثانية هو أسرع خيار "ذكي". اختر حسب حالة الاستخدام: إذا كانت الاستجابة الآنية أهم من العمق، اختر SmolLM 2؛ إذا كان العمق أهم، اختر Phi-4 Mini.',
          },
          {
            q: 'هل يوجد نموذج Gemma 3 2B أو Gemma 3 7B؟',
            a: 'لا. يصدر Gemma 3 رسميًا بخمسة أحجام: 270M و1B و4B و12B و27B — لا يوجد Gemma 3 2B ولا Gemma 3 7B. غالبًا ما يأتي هذا الالتباس من Gemma 2، الذي كان يضم بالفعل نموذج 2B (من Google DeepMind، يوليو 2024) إلى جانب 9B و27B. إذا كنت تبحث عن أقرب مكافئ لـ"Gemma 3 2B"، فالخياران الحقيقيان هما Gemma 3 1B (أصغر وأسرع) وGemma 3 4B (أكبر وأذكى) — وكلاهما مُقارَن في هذا المقال. في أبريل 2026، أطلقت Google أيضًا Gemma 4، بمجموعة أحجام مختلفة (Effective 2B وEffective 4B، إضافة إلى إصدارات 26B MoE و31B Dense). يُعد Gemma 4 عائلة نماذج منفصلة عن Gemma 3 ولم يُدرَج بعد في مقارنة السرعة هذه للهواتف، إذ لا تتوفر حتى تاريخ هذا التحديث أرقام تُوكِن/ثانية موثّقة على أجهزة فعلية.',
          },
          {
            q: 'هل تحتاج هذه النماذج إلى GPU، أم أنها تعمل بالمعالج (CPU) فقط؟',
            a: 'تعمل النماذج الستة جميعًا دون الحاجة إلى GPU مخصص. على iPhone، يستخدم MLC Chat واجهة Metal من Apple لتسريع الاستدلال على وحدة GPU، لكن PocketPal AI وLLM Farm (llama.cpp) يعملان بشكل أساسي على المعالج (CPU). على أندرويد، يعمل Termux+Ollama اليوم بالمعالج فقط — إذ لا يستفيد بعد من وحدة Hexagon NPU الخاصة بـ Snapdragon، وهذا سبب تراجع سرعة توكِن/ثانية على أندرويد بنسبة 10–20% تقريبًا مقارنة بـ iPhone على نفس ملف Q4_K_M (راجع جدول المقارنة أعلاه). عمليًا: يعمل Phi-4 Mini على Galaxy S25 Ultra بالمعالج فقط بسرعة ~10–15 توكِن/ثانية، ولا يحتاج أي نموذج في هذه القائمة إلى GPU مخصص لإنتاج مخرجات قابلة للاستخدام.',
          },
          {
            q: 'هل يتفوق Phi-4 Mini فعلًا على نماذج 7B على الهاتف؟',
            a: 'يعتمد ذلك على نموذج 7B الذي تقارن به، ولم يقِس هذا الدليل أداء Phi-4 Mini مقابل أيٍّ منها. يفيد التقرير التقني من Microsoft عن عائلة Phi-4 بنتائج قوية في الاستدلال قياساً إلى الحجم، بفضل مزيج تدريب غني بالبيانات الاصطناعية. وقد تظل نماذج 7B–8B الأحدث متقدمة في المعرفة العامة. على الهاتف تكون نماذج 7B عادةً أبطأ من أن تكون عملية، لذا جرّب Phi-4 Mini بموجّهاتك الخاصة.',
          },
          {
            q: 'هل يعمل SmolLM 2 على هاتف عمره 4 سنوات؟',
            a: 'نعم، على معظم هواتف الفئة الراقية قبل 4 سنوات. يحتاج SmolLM 2 1.7B بـ Q4_K_M حوالي 1.1 جيجابايت RAM للنموذج و~500 ميجابايت لعبء الاستدلال — يناسب iPhone 13 Pro (6 جيجابايت) وiPhone 12 Pro Max (6 جيجابايت) وأندرويد مماثل (6 جيجابايت أو أكثر). على أجهزة 4 جيجابايت من 2021 (iPhone 12 الأساسي، أندرويد البداية)، يُحمَّل تقنيًا لكن يكون غير مستقر عند ضغط الذاكرة؛ استخدم Gemma 3 1B بدلًا منه.',
          },
          {
            q: 'أي نموذج يُترجم أفضل على الهاتف؟',
            a: 'Qwen3 1.7B لأي زوج لغات يتضمن العربية أو الصينية أو اليابانية أو الكورية أو الألمانية أو الفرنسية أو الإسبانية أو الروسية. تذكر بطاقة النموذج قدرات قوية في اتباع التعليمات متعددة اللغات والترجمة عبر أكثر من 100 لغة ولهجة، ولا يقدّم هذا الدليل مقارنة مقاسة مع Phi-4 Mini أو Llama 3.2 3B، فجرّب زوج اللغات الذي تحتاجه. للأزواج الأوروبية فقط، Gemma 3 4B خيار ثانوي مقبول. لترجمات فردية بين الإنجليزية ولغة معينة، تطبيقات الترجمة المثبتة (Google Translate وDeepL) تفوق في الغالب أي نموذج LLM محلي — النماذج المحلية تتألق حين تحتاج دمج الترجمة مع الدردشة أو التلخيص في نفس المحادثة.',
          },
          {
            q: 'هل أحتاج هاتفًا من الفئة الراقية لاستخدامها؟',
            a: 'لا، فقط النماذج الأكبر (Phi-4 Mini 3.8B وGemma 3 4B وLlama 3.2 3B). الهواتف المتوسطة بـ 6–8 جيجابايت من RAM تُشغّل SmolLM 2 1.7B وQwen3 1.7B بسرعة مقبولة (~14–22 رمزًا/ثانية على iPhone 14 Pro، وحتى ~20–28 على الرقاقات الأسرع). الهواتف الاقتصادية بـ 4 جيجابايت تُشغّل Gemma 3 1B بـ ~10–15 رمزًا/ثانية. الجواب الصادق: إذا لم تكن تملك هاتفًا راقيًا بعد، لا تشتر واحدًا خصيصًا للذكاء الاصطناعي المحلي — النماذج الأصغر على هاتفك الحالي كافية لمعظم حالات الاستخدام.',
          },
          {
            q: 'أي نموذج يستهلك بطارية أقل؟',
            a: 'Gemma 3 1B بفارق كبير — أصغر النماذج يعني أقل حسابات لكل رمز، وأدنى حمل على المعالج والرسومات، وأقل استهلاك للطاقة. SmolLM 2 1.7B وQwen3 1.7B يأتيان بعده. نماذج 3B–4B (Phi-4 Mini وLlama 3.2 3B وGemma 3 4B) تستهلك ~2–3 أضعاف الطاقة لكل رد. في الرحلات الطويلة أو الاستخدام الممتد بعيدًا عن الشحن، Gemma 3 1B هو الخيار الصحيح رغم تراجع الجودة.',
          },
          {
            q: 'هل تتعامل هذه النماذج مع المحادثات متعددة الأدوار؟',
            a: 'نعم للمحادثات القصيرة (5–10 أدوار)، مع تراجع الجودة بعد ذلك. تذكر بطاقات النماذج ومكتبة Ollama نوافذ سياق من 8K (SmolLM 2) إلى 128K (Phi-4 Mini وLlama 3.2 3B وGemma 3 4B)، و32K–40K لـ Gemma 3 1B وQwen3 1.7B، لكن السياق الأطول يستهلك مزيدًا من ذاكرة RAM في الهاتف، فتحقق من إعداد السياق في تطبيقك. وعندما تتجاوز المحادثة النافذة يفقد النموذج الأدوار السابقة. للدردشة المستمرة التي تحتاج ذاكرة أطول من جلسة واحدة، النهج العملي هو: تلخيص المحادثة دوريًا وحفظ الملخص ثم تقديمه كسياق. معظم تطبيقات الهاتف (PocketPal AI وPrivate LLM) تفعل ذلك تلقائيًا؛ LLM Farm يحتاج إعدادًا يدويًا.',
          },
          {
            q: 'هل تعمل هذه النماذج مع الإدخال الصوتي؟',
            a: 'نعم، عند الجمع مع طبقة Whisper لتحويل الصوت إلى نص. الحزمة القياسية للصوت دون اتصال على الهاتف في 2026: Whisper (النموذج small أو tiny) لتحويل الصوت → Phi-4 Mini أو SmolLM 2 لتوليد الرد → Apple TTS أو Android TTS لتوليف الصوت. SmolLM 2 1.7B هو أفضل نموذج LLM للصوت لأن الرموز/الثانية المرتفعة تُبقي دور المحادثة الصوتية دون عتبة الإدراك ~1.5 ثانية — راجع [أنشئ مساعدًا صوتيًا محليًا على هاتفك](/ar/power-local-llm/voice-assistant-local-mobile-offline) للحزمة الكاملة.',
          },
          {
            q: 'أيهما أفضل للاستخدام دون اتصال في السفر؟',
            a: 'للسفر الذي يتطلب تغيير اللغات والترجمة: Qwen3 1.7B. للسفر حيث تحتاج مرجعًا بالإنجليزية (أسئلة، تلخيص وثائق السفر، صياغة رسائل): Phi-4 Mini على هاتف الفئة الراقية، وSmolLM 2 1.7B على الهاتف المتوسط. السفر هو حالة الاستخدام الشاملة الأقوى للذكاء الاصطناعي المحلي — لا بيانات تجوال، ولا رسوم API سحابية، ولا خطر فشل اعتمادية السحابة في مناطق ضعيفة الاتصال. نزّل النموذج قبل السفر؛ يعمل طوال الرحلة بشحنة واحدة عند الاستخدام المعتدل.',
          },
          {
            q: 'ما أفضل هاتف لتشغيل نموذج LLM محلي؟',
            a: 'الهاتف الذي يملك أكبر ذاكرة RAM وأحدث رقاقة من الفئة الراقية. في الأرقام الإرشادية لهذا المقال يأتي iPhone 17 Pro (A19 Pro) الأسرع، ويتأخر Galaxy S25 Ultra (Snapdragon 8 Elite) بنحو 10–20% على ملفات Q4_K_M نفسها. لنماذج 3B–4B مثل Phi-4 Mini تحتاج إلى ذاكرة 8 جيجابايت أو أكثر؛ و12 جيجابايت (iPhone 17 Pro / Pro Max وGalaxy S25 Ultra) تضيف هامشًا لـ Q5_K_M. وإن كان لديك هاتف بذاكرة 6 جيجابايت فهو يشغّل نماذج 1.7B بالسرعة الكاملة، فلا تشترِ هاتفًا جديدًا لمجرد الذكاء الاصطناعي المحلي.',
          },
          {
            q: 'هل يُسخّن تشغيل نموذج LLM محلي هاتفي؟',
            a: 'التوليد المتواصل يُبقي الرقاقة تحت حمل ثقيل، فيسخن الهاتف وقد يخفض سرعة ساعته، مما يقلل الرموز/الثانية في الجلسات الطويلة. لا يتضمن هذا المقال أرقامًا مقاسة لخفض الأداء بسبب الحرارة. لإبقاء الحرارة منخفضة استخدم نموذجًا أصغر (يستهلك Gemma 3 1B طاقة أقل بكثير من نماذج 3B–4B التي تستهلك ~2–3 أضعاف الطاقة لكل رد)، وأبقِ الإجابات قصيرة، وتجنّب الشحن أثناء تشغيل النموذج.',
          },
          {
            q: 'هل يستطيع هاتف Samsung Galaxy متوسط أو أي هاتف Android آخر تشغيل هذه النماذج؟',
            a: 'نعم، إذا كانت الذاكرة RAM كافية. ابحث عن فئة الذاكرة في طرازك بالتحديد ثم طابقها: 8 جيجابايت تشغّل SmolLM 2 1.7B أو Llama 3.2 3B، و6 جيجابايت تشغّل Qwen3 1.7B أو SmolLM 2 1.7B، و4 جيجابايت تشغّل Gemma 3 1B فقط. الذاكرة RAM أهم من الرقاقة؛ فالرقاقة تغيّر السرعة أساسًا. رموز/ثانية على Android أقل بنحو 10–20% من iPhone على الملف نفسه في الأرقام الإرشادية لهذا المقال.',
          },
          {
            q: 'ما أحجام هذه النماذج بالميجابايت؟',
            a: 'بتكميم Q4_K_M: Gemma 3 1B ~720 ميجابايت، وQwen3 1.7B ~1,100 ميجابايت، وSmolLM 2 1.7B ~1,100 ميجابايت، وLlama 3.2 3B ~2,200 ميجابايت، وPhi-4 Mini ~2,700 ميجابايت، وGemma 3 4B ~2,900 ميجابايت. والملف هو أيضًا تقريبًا مقدار الذاكرة RAM التي يشغلها النموذج أثناء عمله، إضافة إلى نحو 500 ميجابايت لعبء الاستدلال. وملفات Q5_K_M أكبر بنحو 25%.',
          },
          {
            q: 'هل يوجد SmolLM 3 أو SmolLM 4؟',
            a: 'SmolLM 3 موجود: أصدرته Hugging Face في يوليو 2025 كنموذج بثلاثة مليارات معامل بوضعي التفكير وعدمه، وسياق تدريب 64k (حتى 128k مع YaRN)، ودعم للإنجليزية والفرنسية والإسبانية والألمانية والإيطالية والبرتغالية. أما SmolLM 4 فحتى آخر تحديث لهذه الصفحة لا وجود له؛ لم تكن Hugging Face قد نشرت نموذجًا بهذا الاسم. لا يدخل SmolLM 3 في مقارنة السرعة في هذا المقال لعدم وجود أرقام موثّقة على الجهاز له، لكنه بحجم 3B يقع في فئة حجم Llama 3.2 3B.',
          },
          {
            q: 'ما Gemma 3n وهل هو أفضل للهواتف من Gemma 3؟',
            a: 'Gemma 3n عائلة نماذج من Google مبنية للاستخدام على الجهاز، بحجمي E2B وE4B. الحرف "E" يعني المعاملات الفعّالة: يحمّل E2B أكثر من 5 مليارات معامل خام لكنه يستطيع العمل بحمل ذاكرة أقل بقليل من مليارَي معامل (1.91B). يقبل إدخال النص والصورة والصوت ويغطي أكثر من 140 لغة. وهو مفاضلة مختلفة عن Gemma 3 4B وليس ترقية مباشرة تحل محله، ولا يدخل في مقارنة السرعة في هذا المقال لعدم توفر أرقام موثّقة له بعد.',
          },
          {
            q: 'هل يستطيع نموذج على الهاتف كتابة وصف للصور ونص بديل؟',
            a: 'فقط مع نموذج قادر على الرؤية. من بين النماذج الستة هنا يقبل Gemma 3 4B وحده الصور؛ أما الخمسة الأخرى فنصية فقط. كما يتعامل Gemma 3n وSmolVLM2 (256M و500M و2.2B) مع الصور. يجب أن يتيح تطبيقك إدخال الصور لهذا النموذج، لأن التطبيقات المبنية على llama.cpp تحتاج إلى ملف مسقط رؤية منفصل. راجع كل وصف قبل نشره — فقد تخطئ نماذج الرؤية الصغيرة في قراءة النصوص وتسمّي الأشياء تسميات خاطئة.',
          },
          {
            q: 'هل يوجد نموذج بحجم 2.5B معامل للهواتف؟',
            a: 'ليس بين نماذج الهواتف الشائعة التي يغطيها هذا المقال. أقرب الأحجام هي فئة 1.7B (SmolLM 2 وQwen3) وفئة 3B (Llama 3.2 3B وSmolLM 3). ويعد Gemma 3n E2B الأقرب في الروح: يحمّل أكثر من 5 مليارات معامل خام لكنه يعمل بحمل ذاكرة فعّال أقل بقليل من مليارَي معامل.',
          },
          {
            q: 'أي نموذج يعطي أفضل دقة لكل ميجابايت في التلخيص دون اتصال؟',
            a: 'لا يورد هذا المقال معيار دقة خاصًا به، لذا فالجواب نوعي. النماذج بحجم 1.1 جيجابايت (Qwen3 1.7B وSmolLM 2 1.7B) هي الخيار الوسط الكفء للملخصات القصيرة، وQwen3 للنصوص غير الإنجليزية. أما Phi-4 Mini (~2.7 جيجابايت) فهو سقف الجودة بين الستة إن استطعت تخصيص الذاكرة، وGemma 3 1B (~720 ميجابايت) هو أصغر نموذج لا يزال يُنتج ملخصات قصيرة متسقة.',
          },
          {
            q: 'هل يستطيع نموذج على الهاتف الرد في أقل من 100 ملّي ثانية؟',
            a: 'ليس لإجابة كاملة. توليد الرموز وحده يستغرق ~55–77 ملّي ثانية لكل رمز في Phi-4 Mini (13–18 رمزًا/ثانية) و~22–29 ملّي ثانية لكل رمز في Gemma 3 1B (35–45 رمزًا/ثانية) على iPhone 17 Pro، فحتى رد من 20 رمزًا يستغرق نحو نصف ثانية مع أسرع نموذج. أما أقل من 100 ملّي ثانية فواقعي فقط لحفنة من الرموز، مثل مخرجات تصنيف قصيرة جدًا، لا للدردشة ولا لوصف الصور.',
          },
          {
            q: 'هل ستبقى نماذج الهاتف مفيدة في 2027؟',
            a: 'نعم، لكن الأسماء المحددة ستتغير. تعرض هذه الصفحة بالفعل عائلات صغيرة أحدث مثل Gemma 4 وQwen3.5 وGranite 4.2 وMinistral 3، ولم تختبرها PromptQuorum. هذه الفئة لن تصبح متقادمة؛ التوصيات المحددة ستتجدد.',
          },
          { q: "هل يوجد Gemma أحدث من Gemma 3 للهواتف؟", a: "نعم. وفقًا لـ[إعلان Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)، أصدرت Google نموذج Gemma 4 الذي يتضمن النموذجين الصغيرين E2B وE4B المصمَّمين للهواتف والأجهزة الطرفية الأخرى. تقارن هذه الصفحة Gemma 3، ولم تختبر PromptQuorum النموذجين Gemma 4 E2B وE4B." },
          {
            q: 'ما النماذج الصغيرة الأحدث التي تستحق التجربة على الهاتف؟',
            a: 'بالإضافة إلى النماذج الستة الأساسية، هناك أربع عائلات هي المرشحة الرئيسية: Gemma 4 E2B وE4B، وQwen3.5 0.8B و2B و4B، وGranite 4.2 3B، وMinistral 3 3B. وفق بطاقات النماذج أو مقالات الإطلاق، تُنشر العائلات الأربع بترخيص Apache 2.0. لم تختبرها PromptQuorum، لذلك لا يقدّم هذا المقال أرقام سرعة؛ قارن أولًا حجم تنزيل Ollama بذاكرة RAM في هاتفك.',
          },
          {
            q: 'أي النماذج الصغيرة الأحدث يقبل الصور أو الصوت؟',
            a: 'يقبل Gemma 4 E2B وE4B إدخال النص والصورة والصوت. ويقبل Qwen3.5 وMinistral 3 3B النص والصور. أما Granite 4.2 3B فهو للنص فقط. يجب أن يتيح تطبيقك إدخال الصور أو الصوت لهذا النموذج، وإلا فسيدردش بالنص فقط.',
          },
          {
            q: 'لماذا يبلغ تنزيل Gemma 4 E2B حجم 4.6 GB رغم أنه نموذج «2B»؟',
            a: 'يرمز الحرف «E» إلى المعاملات الفعّالة: تصف Google النموذجين E2B وE4B بالمعاملات النشطة أثناء الاستدلال لا بحجم الملف. تعرض مكتبة Ollama النموذج gemma4:e2b من 4.6 GB وgemma4:e4b من 6.6 GB، فقارن بذاكرة RAM في هاتفك حجم الملف لا الاسم.',
          },
          {
            q: 'ما النماذج الصغيرة البديلة عن نماذج Liquid AI على الهاتف؟',
            a: 'تنشر Liquid AI نموذج [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B)، وهو نموذج نصي فقط تذكر بطاقته أنه يستهلك نحو 1 GB من الذاكرة بدقة 4 بت ويخضع لترخيص LFM Open License v1.0. البدائل المقاربة في الحجم في هذه الصفحة هي Qwen3 1.7B وSmolLM 2 1.7B. لم تختبر PromptQuorum نموذج LFM3.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026 (استخدم الذكاء الاصطناعي بدون WiFi)](/ar/power-local-llm/best-local-llm-apps-iphone) — دليل شقيق عن تطبيقات iPhone التي تُحمّل هذه النماذج.',
          '[أفضل تطبيقات LLM المحلية لـ Android في 2026: 6 تطبيقات مقارنة](/ar/power-local-llm/best-local-llm-apps-android) — دليل شقيق عن تطبيقات Android التي تُحمّل هذه النماذج.',
          '[أنشئ مساعدًا صوتيًا محليًا على هاتفك: Whisper + LLM محلي](/ar/power-local-llm/voice-assistant-local-mobile-offline) — تطبيق محدد لهذه النماذج في حزمة صوتية دون اتصال.',
          '[شغّل الذكاء الاصطناعي على اللوحي: iPad Pro M4 وGalaxy Tab S10 وOnePlus Pad 2 (2026)](/ar/power-local-llm/run-ai-on-tablet-ipad-android) — دليل المنصات الأخرى لقراء الألواح الذين يستخدمون نفس مجموعة النماذج.',
          '[تكميم LLM موضحًا: Q4_K_M وQ5_K_M وتنسيقات GGUF](/ar/local-llms/llm-quantization-explained) — مرجع التكميم للمعيار Q4_K_M المذكور في هذا المقال.',
          '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms) — مرجع نماذج أوسع يغطي جميع فئات الأجهزة وليس الهاتف فقط.',
          '[دليل برامج LLM المحلية 2026](/ar/directory) — دليل لجميع أدوات LLM المحلية الجديرة بالاهتمام على جميع المنصات.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'أفضل نماذج LLM للهاتف المحمول في 2026: Phi-4 Mini مقابل Gemma 3 مقابل SmolLM',
      description: 'أفضل LLM للهاتف في 2026: Phi-4 Mini لهواتف 8 جيجابايت أو أكثر، وSmolLM 2 للسرعة، وQwen3 للغات. ستة نماذج مقارنة بالسرعة والحجم والذاكرة RAM والجودة.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm',
      inLanguage: 'ar',
      datePublished: '2026-05-08',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-08',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-06-12',
    theme: 'Mobile & Edge LLMs',
    title: '2026년 스마트폰용 최고 모바일 LLM 모델: Phi-4 Mini vs Gemma 3 vs SmolLM 비교',
    seoTitle: '스마트폰 LLM 추천 2026: 모바일 모델 6종 비교',
    intro:
      '2026년 모바일 사용 사례 대부분을 커버하는 소형 언어 모델 6종을 소개합니다: Phi-4 Mini (3.8B), Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B. 각 모델은 초당 토큰 수, 메모리 소모량, 채팅·요약·번역·단문 작성 품질에서 차이를 보입니다. 이 가이드에서는 iPhone 17 Pro와 Galaxy S25 Ultra의 참고용 속도 추정치(PromptQuorum이 측정한 값이 아님)로 비교하고, 기기 등급별(고사양·중급·보급형) 추천 모델을 제시하며, 어떤 폰을 사거나 계속 쓰면 로컬 AI에 적합한지 알려 드리고, 다운로드 크기를 MB 단위로 정리하며, 최신 모델(SmolLM 3, Gemma 3n)과 온디바이스 이미지 캡션을 다루고, 모바일 표준 양자화 방식인 Q4_K_M이 왜 최선인지 설명합니다.',
    metaDescription:
      '2026년 폰 LLM 추천: RAM 8GB 이상은 Phi-4 Mini, 속도는 SmolLM 2, 다국어는 Qwen3. 모바일 모델 6종을 속도·용량·RAM으로 비교합니다.',
    heroImage: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-ko.webp',
    twitterDescription:
      '2026년 최고 모바일 LLM: Phi-4 Mini(가장 스마트), SmolLM 2(빠른 속도), Qwen3(다국어), Gemma 3 1B(구형 폰), Gemma 3 4B(균형형), Llama 3.2 3B(만능형).',
    current_models_mentioned: [
      'Phi-4 Mini 3.8B',
      'Gemma 3 4B',
      'Gemma 3 1B',
      'SmolLM 2 1.7B',
      'Qwen3 1.7B',
      'Llama 3.2 3B',
      'SmolLM 3 3B',
      'Gemma 3n E2B / E4B',
    ],
    current_hardware_mentioned: [
      'iPhone 17 Pro (A19 Pro)',
      'iPhone 16 Pro (A18 Pro, 8 GB RAM)',
      'iPhone 14 Pro (A16, 6 GB RAM)',
      'Samsung Galaxy S25 Ultra (Snapdragon 8 Elite)',
      'Pixel 9 Pro (Tensor G4)',
      'OnePlus 13 (Snapdragon 8 Elite)',
    ],
    audience:
      'iPhone 또는 Android에서 로컬 LLM 모델을 선택하려는 모바일 사용자 — 여행자, 프라이버시를 중시하는 사용자, 오프라인 모바일 AI 기능을 개발하는 개발자 포함.',
    readTime: '12분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '모바일 최고 LLM 모델',
    targetKeywords: [
      '모바일 최고 LLM 모델',
      'phi-4 mini vs gemma 3',
      'smollm 2 모바일',
      'qwen 3 1.5b 스마트폰',
      'llama 3.2 3b 모바일',
      '스마트폰용 소형 LLM',
      '온디바이스 최고 LLM 2026',
      '모바일 LLM 모델',
      '폰 LLM 추천',
      '로컬 LLM 폰 추천',
      'smollm 3',
      'gemma 3n',
      '온디바이스 멀티모달 모델',
    ],
    leadAnswerBlock:
      '**2026년 고사양 스마트폰(RAM 8GB 이상) 대부분에서 Q4_K_M 양자화의 Phi-4 Mini (3.8B)가 실용적인 속도로 구동되는 가장 스마트한 모델입니다(iPhone 17 Pro 기준 ~13–18 토큰/초).** RAM 6GB 구형 폰에서는 Qwen3 1.7B 또는 SmolLM 2 1.7B가 편안하게 구동되며 짧고 일관된 응답을 생성합니다. SmolLM 2 1.7B는 모든 기준 폰에서 1.7B–4B 모델 중 초당 토큰 수가 가장 빠르며, Gemma 3 1B는 더 빠릅니다. Qwen3 1.7B는 최고의 다국어 모델입니다(모델 카드는 100개 이상의 언어와 방언을 명시하지만 언어명은 나열하지 않습니다). Gemma 3 4B는 앱에서 Phi-4 Mini를 사용할 수 없을 때의 균형 잡힌 표준 모델입니다. Gemma 3 1B는 매우 구형 폰(RAM 4GB)을 위한 경량 옵션입니다. Llama 3.2 3B는 가장 광범위한 도구 지원을 갖춘, 가장 폭넓게 지원되는 만능 3B 모델입니다. 로컬 LLM에 가장 좋은 폰은 RAM이 가장 많고 최신 플래그십 칩을 탑재한 폰입니다 — 3B–4B 모델에는 RAM 8GB가 사실상 최소 사양이고, Q5_K_M에는 12GB가 필요합니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 모바일에서 최고의 로컬 LLM 모델은 무엇입니까?',
        answer:
          'Phi-4 Mini (3.8B)는 고사양 폰(RAM 8GB 이상)에서 실용적인 속도로 구동되는 가장 스마트한 모델입니다(iPhone 17 Pro 기준 ~13–18 토큰/초). SmolLM 2 1.7B는 모든 기준 폰에서 1.7B–4B 모델 중 가장 빠르며, Gemma 3 1B는 더 빠릅니다. Qwen3 1.7B는 최고의 다국어 모델입니다. Gemma 3 4B는 균형 잡힌 기본 선택입니다. Gemma 3 1B는 매우 구형 폰(RAM 4GB)에서도 작동합니다. Llama 3.2 3B는 최고의 만능 3B 모델입니다. 6종 모두 Q4_K_M GGUF 형식으로 다운로드해야 합니다.',
        bullets: [
          'Phi-4 Mini (3.8B) — 가장 스마트한 소형 모델. 8GB 이상 폰에서 최고(iPhone 17 Pro: ~13–18 토큰/초).',
          'Gemma 3 4B — 균형 잡힌 기본 선택. 품질은 우수하지만 동일 하드웨어에서 Phi-4 Mini보다 느림.',
          'Gemma 3 1B — 구형 폰(RAM 4GB)용. 빠르지만 추론 능력이 제한적.',
          'SmolLM 2 1.7B — 모든 기준 폰에서 1.7B–4B 모델 중 토큰/초 가장 빠름. 중급 기기에서 빠른 채팅에 최적.',
          'Qwen3 1.7B — 최고의 모바일 다국어 모델(100개 이상 언어). 영어 외 언어 번역 및 채팅에 최적.',
          'Llama 3.2 3B — 가장 폭넓게 지원되는 만능 3B 모델. 도구 호출, RAG, 호환성이 높은 앱에 최적.',
          '양자화: 6종 모두 Q4_K_M GGUF로 다운로드. Q5/Q6는 RAM 12GB 이상이고 앱이 지원하는 경우에만.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 팩트', anchor: '#quick-facts' },
      { label: '어떤 모바일 모델을 선택해야 합니까?', anchor: '#which-model' },
      { label: '모바일 모델 비교 표', anchor: '#comparison-table' },
      { label: 'Phi-4 Mini: 가장 스마트한 소형 모델', anchor: '#phi-4-mini' },
      { label: 'Gemma 3 4B: 균형 잡힌 선택', anchor: '#gemma-3-4b' },
      { label: 'Gemma 3 1B: 구형 폰용 경량 선택', anchor: '#gemma-3-1b' },
      { label: 'SmolLM 2 1.7B: 빠른 1.7B 모델', anchor: '#smollm-2' },
      { label: 'Qwen3 1.7B: 최고의 모바일 다국어 모델', anchor: '#qwen-2-5' },
      { label: 'Llama 3.2 3B: 믿을 만한 만능 3B 모델', anchor: '#llama-3-2-3b' },
      { label: 'SmolLM 3와 Gemma 3n: 새로운 소형 모델', anchor: '#newer-models' },
      { label: 'Gemma 4, Qwen3.5, Granite 4.2, Ministral 3: 최신 소형 모델', anchor: '#latest-small-models' },
      { label: '모바일 양자화: Q4_K_M 표준', anchor: '#quantization' },
      { label: '모델 다운로드 크기 (MB)', anchor: '#download-sizes' },
      { label: '등급별 판정: 고사양 vs 중급 vs 보급형', anchor: '#per-tier-verdict' },
      { label: '로컬 LLM 실행에 적합한 폰', anchor: '#best-phones' },
      { label: '폰에서의 멀티모달: 이미지 캡션과 대체 텍스트', anchor: '#on-device-vision' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽기', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Phi-4 Mini (3.8B)는 2026년 가장 스마트한 소형 모델입니다.** RAM 8GB 이상 고사양 폰에 최적 — iPhone 17 Pro에서 ~13–18 토큰/초, iPhone 16 Pro에서 ~10–15 토큰/초로 구동됩니다. 4B 미만 모델 중 파라미터당 추론 능력이 가장 뛰어납니다.',
          '**SmolLM 2 1.7B는 모든 기준 폰에서 1.7B–4B 모델 중 초당 토큰 수가 가장 빠르며, Gemma 3 1B는 더 빠릅니다.** iPhone 17 Pro에서 ~26–32 토큰/초, Galaxy S25 Ultra에서 ~20–28 토큰/초. 응답 깊이보다 속도가 중요할 때(빠른 채팅, 자동완성 작업) 최적입니다.',
          '**Qwen3 1.7B는 최고의 모바일 다국어 모델입니다.** 모델 카드에는 100개 이상의 언어와 방언 지원이 기재되어 있지만 언어명은 나열되어 있지 않으므로, 사용할 언어를 먼저 확인하십시오. 번역, 다른 언어 작성, 여행 시 사용에 최적입니다.',
          '**Gemma 3 4B는 균형 잡힌 기본 선택입니다.** 동일 하드웨어에서 Phi-4 Mini보다 약간 느리지만 채팅 및 요약에서 비슷한 성능을 보입니다. 앱에서 Phi-4 Mini를 사용할 수 없거나 Google 훈련 데이터 조합을 선호할 때 최적입니다.',
          '**Gemma 3 1B는 구형 폰을 위한 경량 선택입니다.** RAM 4GB에서 구동됩니다(iPhone SE 3세대, 구형 Android). 다단계 추론은 제한적이지만, 약한 하드웨어에서 다른 모델보다 빠르게 1–2문단의 일관된 응답을 생성합니다.',
          '**Llama 3.2 3B는 가장 폭넓게 지원되는 만능 3B 모델입니다.** 6종 중 도구 호출 지원이 가장 우수하고, 앱 호환성이 높으며, 커뮤니티 파인튜닝 생태계가 가장 큽니다. 순수 품질에서는 Phi-4 Mini에 약간 뒤지지만 엣지 케이스에서 더 안정적입니다.',
          '**Q4_K_M은 2026년 모바일 LLM 추론의 표준 양자화 방식입니다.** 파일 크기를 1/4로 줄이면서 원본 품질의 ~95%를 유지합니다. Q5_K_M이나 Q6_K는 RAM 12GB 이상 폰(iPhone 17 Pro / Pro Max)에서 앱이 지원하는 경우에만 사용합니다.',
          '**폰에 맞는 로컬 AI는 RAM이 먼저, 칩이 그다음입니다.** 3B–4B 모델에는 RAM 8GB가 사실상 최소 사양이며, RAM 12GB(iPhone 17 Pro / Pro Max, Galaxy S25 Ultra)는 Q5_K_M까지 여유를 더해 줍니다. 장시간 생성하면 폰이 뜨거워지므로, 긴 세션에서는 더 큰 모델이 아니라 더 작은 모델이 해법입니다.',
          '**6종 중 이미지를 입력받는 모델은 Gemma 3 4B뿐입니다.** 나머지 다섯 종은 텍스트 전용입니다. SmolLM 3 (3B)와 Gemma 3n (E2B/E4B)은 알아 둘 만한 최신 모델이지만, 검증된 온디바이스 속도 수치가 아직 없어 속도 비교에는 포함하지 않았습니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 팩트',
        items: [
          '**비교한 모델:** Phi-4 Mini 3.8B, Gemma 3 4B, Gemma 3 1B, SmolLM 2 1.7B, Qwen3 1.7B, Llama 3.2 3B (모두 Q4_K_M GGUF).',
          '**기준 기기:** iPhone 17 Pro (A19 Pro), iPhone 16 Pro (A18 Pro, 8 GB), Galaxy S25 Ultra (Snapdragon 8 Elite), Pixel 9 Pro (Tensor G4), OnePlus 13 (Snapdragon 8 Elite). 이 페이지의 속도 수치는 PromptQuorum이 측정한 값이 아니라 참고용 추정치이며, 실제 속도는 앱, 런타임, 양자화, 폰 온도, 설정에 따라 달라집니다.',
          '**추론 엔진:** llama.cpp via PocketPal AI (기본값), MLC LLM via MLC Chat (iPhone Metal 가속), Ollama via Termux (Android).',
          '**메모리 사용량 (Q4_K_M):** Phi-4 Mini ~2.7 GB, Gemma 3 4B ~2.9 GB, Llama 3.2 3B ~2.2 GB, Qwen3 1.7B ~1.1 GB, SmolLM 2 1.7B ~1.1 GB, Gemma 3 1B ~720 MB.',
          '**최소 RAM (활성):** 1.7B 모델은 6GB 폰; 3B–4B 모델은 8GB; Gemma 3 1B만 4GB 가능.',
          '**iPhone 17 Pro 최고 토큰/초:** Gemma 3 1B ~35–45, SmolLM 2 ~26–32, Qwen3 ~24–32, Llama 3.2 3B ~16–22, Phi-4 Mini ~13–18, Gemma 3 4B ~10–13.',
          '**양자화 소스:** 6종 모두 Hugging Face에서 Q4_K_M GGUF로 제공되며 PocketPal AI / MLC Chat / LM Studio를 통해서도 사용 가능합니다.',
          '**다운로드 크기 (Q4_K_M, MB):** Gemma 3 1B ~720, Qwen3 1.7B ~1,100, SmolLM 2 ~1,100, Llama 3.2 3B ~2,200, Phi-4 Mini ~2,700, Gemma 3 4B ~2,900 — 아래 크기 표를 참고하십시오.',
          '**속도 비교에 없는 최신 모델:** SmolLM 3 (3B, Hugging Face, 2025년 7월)와 Gemma 3n (E2B / E4B, Google). 이미지 입력: 6종 중 Gemma 3 4B만 가능.',
          '**최신 소형 모델(Ollama 라이브러리, PromptQuorum 미테스트):** Gemma 4 E2B/E4B(4.6 / 6.6 GB부터), Qwen3.5 0.8B/2B/4B(1.2 / 2.7 / 3.3 GB부터), Granite 4.2 3B(2.2 GB), Ministral 3 3B(3.0 GB).',
        ],
      },
      whichModel: {
        id: 'which-model',
        title: '어떤 모바일 모델을 선택해야 합니까?',
        content:
          '**대부분의 고사양 폰(iPhone 16 Pro / 17 Pro, Galaxy S25 Ultra, OnePlus 13)에서는 Phi-4 Mini (3.8B Q4_K_M)를 선택하십시오.** 4B 미만 중 가장 스마트한 모델이며 실용적인 대화 속도로 구동됩니다. 특정 필요에 해당하는 경우에만 다른 모델을 선택하십시오 — 속도(SmolLM 2), 다국어(Qwen3), 구형 폰 호환성(Gemma 3 1B).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '8GB 이상 고사양에는 Phi-4 Mini(가장 스마트), 속도에는 SmolLM 2 1.7B, 다국어에는 Qwen3 1.7B, 4GB 폰에는 Gemma 3 1B, 도구 호출에는 Llama 3.2 3B, Phi-4 Mini를 사용할 수 없을 때 균형 선택으로 Gemma 3 4B를 사용하십시오.',
          },
          {
            type: 'plain-terms',
            text: '모바일에서 단 하나의 최고 모델은 없습니다 — 올바른 선택은 폰과 사용 목적에 따라 다릅니다. 최근 2년 이내 폰이고 RAM이 8GB 이상이라면 Phi-4 Mini를 설치하십시오. 영어 외 언어로 주로 채팅한다면 Qwen 3를 설치하십시오. 품질을 약간 희생하더라도 더 빠른 응답을 원한다면 SmolLM 2를 설치하십시오. 폰이 구형이거나 RAM이 4GB뿐이라면 Gemma 3 1B를 설치하십시오. 모델 간 차이는 실제로 존재하지만 어떤 모델이든 일관된 응답을 생성합니다.',
          },
        ],
        decisionBlock: {
          title: '결정: 어떤 모바일 모델을 선택합니까?',
          localIf: [
            'RAM 8GB 이상 고사양 폰 (iPhone 16 Pro/17 Pro, Galaxy S25 Ultra, OnePlus 13) → Phi-4 Mini 3.8B',
            '1B보다 큰 모델로 빠른 응답이 필요한 경우 → SmolLM 2 1.7B',
            '영어 외 언어 사용 (번역, 다국어 채팅) → Qwen3 1.7B',
            '광범위한 앱 호환성, 도구 호출 또는 RAG가 필요한 경우 → Llama 3.2 3B',
            'RAM 4GB 구형 폰 → Gemma 3 1B',
            '앱에서 Phi-4 Mini를 사용할 수 없고 4B급 품질이 필요한 경우 → Gemma 3 4B',
          ],
          cloudIf: [
            '다단계 추론, 복잡한 코드 생성, 긴 문서 분석 → 클라우드 사용 또는 70B 이상 모델을 갖춘 홈 PC에 원격 연결',
            '정밀한 OCR이나 정확도가 중요한 이미지 분석 → 클라우드 앱; 간단한 이미지 캡션은 Gemma 3 4B로 온디바이스 실행 가능 (아래 "폰에서의 멀티모달" 참고)',
            '3,000 토큰 이상에서 일관성이 중요한 긴 창작 글쓰기 → 클라우드 또는 데스크톱의 8B 이상',
          ],
          quick: [
            '대부분의 기본 선택: Phi-4 Mini 3.8B',
            '1.7B–4B 모델 중 가장 빠름: SmolLM 2 1.7B',
            '최고의 다국어: Qwen3 1.7B',
          ],
        },
        callouts: [
          {
            type: 'tip',
            text: '확실하지 않다면 고사양 폰에서는 Phi-4 Mini, 중급 폰에서는 SmolLM 2 1.7B로 시작하십시오 — 빠른 연결로 5분 이내에 다운로드할 수 있으며 되돌릴 수 있습니다. 실제로 중요한 작업으로 테스트해 보십시오. 품질이 수용 가능하다면 기본 모델이 결정됩니다. PocketPal AI나 LM Studio를 통해 30초 만에 변경할 수 있습니다.',
          },
        ],
        image: '/images/mobile-llm-models-decision-flow-ko.svg',
        imageCaption: '4단계 모바일 LLM 선택 가이드: 폰 RAM 확인, 등급 선택(4GB~8GB 이상), 사용 사례 선택(속도·다국어·품질), 그런 다음 PocketPal AI 또는 LM Studio를 통해 Q4_K_M GGUF 설치.',
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '모바일 모델 비교 표',
        content:
          '**아래 4열 표는 빠른 선택을 위한 레이어입니다 — 기기 등급이나 사용 사례에 맞는 행을 하나 선택하십시오.** 토큰/초 수치는 PromptQuorum이 측정한 값이 아닌 참고용 추정치이며, PocketPal AI (llama.cpp)로 iPhone 17 Pro에서 Q4_K_M 양자화를 사용하는 경우를 가정한 것입니다. iPhone 16 Pro에서는 15–25% 낮고, Galaxy S25 Ultra에서 MLC Chat 또는 Termux+Ollama 사용 시 약 10–20% 낮습니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Phi-4 Mini는 가장 스마트, SmolLM 2 1.7B는 1.7B–4B 중 가장 빠름, Qwen3 1.7B는 최고 다국어, Gemma 3 1B는 가장 작은 실용 모델, Llama 3.2 3B는 최고 만능 3B, Gemma 3 4B는 균형 잡힌 기본 선택입니다.',
          },
          {
            type: 'plain-terms',
            text: '이 표를 위에서 아래로 크기 순으로 읽거나 기기 등급에 해당하는 행으로 바로 이동하십시오. 최적 용도 열은 모델이 최적화하는 것을 나타냅니다 — 가장 중요한 강점이 있는 행을 선택하고 나머지는 무시하십시오.',
          },
        ],
        columns: ['모델', '크기', '토큰/초 (17 Pro)', '최적 용도'],
        rows: [
          { '모델': 'Phi-4 Mini', '크기': '3.8B', '토큰/초 (17 Pro)': '~13–18', '최적 용도': '가장 스마트한 소형 모델 — 고사양 기본 선택' },
          { '모델': 'Gemma 3 4B', '크기': '4B', '토큰/초 (17 Pro)': '~10–13', '최적 용도': 'Phi-4 Mini를 사용할 수 없을 때 균형 선택' },
          { '모델': 'Gemma 3 1B', '크기': '1B', '토큰/초 (17 Pro)': '~35–45', '최적 용도': '구형 폰 (RAM 4GB)' },
          { '모델': 'SmolLM 2', '크기': '1.7B', '토큰/초 (17 Pro)': '~26–32', '최적 용도': '1.7B–4B 중 가장 빠름, 빠른 채팅' },
          { '모델': 'Qwen3', '크기': '1.7B', '토큰/초 (17 Pro)': '~24–32', '최적 용도': '최고 다국어 (100개 이상 언어)' },
          { '모델': 'Llama 3.2', '크기': '3B', '토큰/초 (17 Pro)': '~16–22', '최적 용도': '최고의 만능 3B 선택, 도구 호출, RAG' },
        ],
        note:
          '**속도-품질 트레이드오프:** 동일 칩에서 토큰/초는 파라미터 수에 반비례합니다. Microsoft 훈련 데이터 조합 덕분에 Phi-4 Mini (3.8B)의 추론 품질은 1.7B보다 7B 모델에 가깝습니다.',
        callouts: [
          {
            type: 'tip',
            text: 'iPhone 16 Pro의 토큰/초는 모든 모델에서 iPhone 17 Pro보다 약 15–25% 낮습니다. Galaxy S25 Ultra (Snapdragon 8 Elite)는 동일 Q4_K_M GGUF에서 iPhone 17 Pro보다 약 10–20% 낮습니다.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-comparison-table-hero-ko.webp',
        imageCaption: 'Q4_K_M으로 비교한 모바일 LLM 6종(iPhone 17 Pro 참고용 속도 기준): Phi-4 Mini (3.8B, ~13–18 토큰/초)가 가장 스마트; SmolLM 2 (1.7B, ~26–32 토큰/초)가 1.7B–4B 중 가장 빠름; Qwen3 (1.7B)가 최고 다국어; Gemma 3 1B (~35–45 토큰/초)는 4GB 폰에서도 작동.',
      },
      phi4Mini: {
        id: 'phi-4-mini',
        title: 'Phi-4 Mini: 가장 스마트한 소형 모델',
        content:
          '**Phi-4 Mini (파라미터 3.8B, Microsoft, 2025년 2월)는 최적화된 훈련 데이터 조합 덕분에 2026년 4B 미만 중 가장 스마트한 모델입니다.** 비슷한 크기에도 불구하고 chain-of-thought 작업에서 Gemma 3 4B와 Llama 3.2 3B를 능가합니다. RAM 8GB 이상 모든 폰에서 기본 모델로 사용하십시오.',
        items: [
          '**파라미터 및 훈련:** 파라미터 3.8B; 고품질 웹 텍스트, 합성 추론 체인, 학술 콘텐츠로 구성된 Microsoft 큐레이션 조합으로 훈련됨. 아키텍처는 grouped-query attention을 갖춘 Transformer.',
          '**메모리 사용량:** Q4_K_M에서 ~2.7 GB, Q5_K_M에서 ~3.5 GB. iPhone 16 Pro / 17 Pro (8 GB)와 Galaxy S25 Ultra (12 GB)에서 OS 여유 공간을 충분히 남기고 편안하게 구동됩니다.',
          '**속도 (토큰/초):** iPhone 17 Pro ~13–18, iPhone 16 Pro ~10–15, Galaxy S25 Ultra ~10–15 (Termux+Ollama), iPhone 14 Pro ~6–10 (느리지만 작동 가능).',
          '**품질 강점:** chain-of-thought 추론, 요약, 사실 기반 Q&A, 기본 코드 생성. 표준 벤치마크(MMLU, GSM8K)에서 비슷한 크기의 오픈소스 모델을 능가합니다.',
          '**품질 약점:** Llama 3.2 3B보다 제한적인 세계 지식; Gemma 3 4B보다 짧은 자연스러운 창작 문체; 영어 외에서 Qwen3 1.7B보다 약한 다국어 성능.',
          '**최적 용도:** 영어 채팅, 요약, 추론에서 최고의 단일 기본 모델을 원하는 고사양 폰 사용자.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Phi-4 Mini는 단계별 추론을 명시적으로 요청하는 시스템 프롬프트의 이점을 받습니다. 훈련 데이터에 추론 체인이 많이 포함되어 있기 때문에 이러한 스타일의 지시를 사용하면 간결한 프롬프트보다 체계적으로 더 나은 응답이 나옵니다. 빠른 채팅에는 시스템 프롬프트가 필요하지 않습니다; 기본 동작이 이미 대화형입니다.',
          },
        ],
      },
      gemma3_4b: {
        id: 'gemma-3-4b',
        title: 'Gemma 3 4B: 균형 잡힌 선택',
        content:
          '**Gemma 3 4B (Google DeepMind, 2025)는 앱에서 Phi-4 Mini를 사용할 수 없거나 Google 훈련 데이터 조합을 선호할 때 균형 잡힌 기본 선택입니다.** 동일 하드웨어에서 Phi-4 Mini보다 약간 느리지만 채팅과 요약에서 비슷한 성능을 보이며 더 넓은 자연어 범위를 갖습니다.',
        items: [
          '**파라미터 및 훈련:** 파라미터 4B; Google 큐레이션 웹 텍스트, 코드, 다국어 데이터 조합으로 훈련됨. 확장된 컨텍스트를 갖춘 Gemma 2와 같은 계열 아키텍처.',
          '**메모리 사용량:** Q4_K_M에서 ~2.9 GB, Q5_K_M에서 ~3.7 GB. 8GB 이상 폰에 적합; 6GB 폰에서는 빠듯합니다.',
          '**속도 (토큰/초):** iPhone 17 Pro ~10–13, iPhone 16 Pro ~7–10, Galaxy S25 Ultra ~7–10.',
          '**품질 강점:** 자연스러운 대화 톤, 탄탄한 요약, Phi-4 Mini보다 넓은 세계 지식, 무난한 다국어 성능.',
          '**품질 약점:** Phi-4 Mini보다 약한 chain-of-thought 추론; 동일 하드웨어에서 더 느린 토큰/초.',
          '**최적 용도:** 일상 채팅, 요약, 단문 작성에서 Phi-4 Mini 대안으로 Google 훈련 모델을 원하는 고사양 사용자.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 4B는 Phi-4 Mini와 다른 채팅 템플릿을 사용합니다 — 앱이 올바른 Gemma 템플릿(`<start_of_turn>` 마커 포함)을 사용하는지 확인하십시오. 잘못된 템플릿은 깨지거나 반복되는 출력을 생성합니다. PocketPal AI, MLC Chat, LM Studio는 자동으로 감지합니다; LLM Farm은 수동으로 선택해야 합니다.',
          },
        ],
      },
      gemma3_1b: {
        id: 'gemma-3-1b',
        title: 'Gemma 3 1B: 구형 폰용 경량 선택',
        content:
          '**Gemma 3 1B (Google DeepMind, 2025)는 2026년 가장 작은 실용적인 모바일 모델입니다 — Q4_K_M에서 ~720 MB이며 4GB 폰에서 구동됩니다.** 품질은 짧고 일관된 응답(1–2문단)으로 제한됩니다. 다만 약 720 MB로, 이 가이드의 6개 모델 가운데 Q4_K_M에서 1GB 미만인 유일한 모델이어서 저사양 기기용으로 선택합니다.',
        items: [
          '**파라미터 및 훈련:** 파라미터 1B; 4B 모델과 같은 Gemma 3 계열 아키텍처. 엣지 기기에서의 효율적인 추론을 위해 훈련됨.',
          '**메모리 사용량:** Q4_K_M에서 ~720 MB, Q5_K_M에서 ~900 MB. iPhone SE 3세대, iPhone 12/13, 구형 Android(최소 RAM 4GB)에서 작동합니다.',
          '**속도 (토큰/초):** iPhone 17 Pro ~35–45, iPhone 16 Pro ~28–38, iPhone 14 ~20–28, 구형 Android (4 GB) ~10–15. 이 그룹에서 모든 기기에서 가장 빠른 모델.',
          '**품질 강점:** 속도, 낮은 메모리 사용량, 짧고 일관된 응답, 낮은 배터리 소모.',
          '**품질 약점:** 약한 다단계 추론, 특정 주제에서 빈번한 사실 오류, 긴 생성에서 반복, 얕은 대화 깊이.',
          '**최적 용도:** RAM 6GB 임계값 이하 폰에서도 온디바이스 AI를 원하는 사용자, 또는 배터리 수명을 최적화하는 사용자.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Gemma 3 1B는 짧고 집중된 작업에 사용하십시오 — 한 문장 요약, 한 문단 초안, 빠른 정의, 간단한 번역. 여러 문단 설명, 다단계 추론, 특정 사실의 정확도가 중요한 것은 피하십시오.',
          },
        ],
      },
      smollm2: {
        id: 'smollm-2',
        title: 'SmolLM 2 1.7B: 1.7B–4B 중 가장 빠름',
        content:
          '**SmolLM 2 1.7B (Hugging Face, 2024)는 모든 기준 폰에서 이 그룹의 1.7B–4B 모델 중 초당 토큰 수가 가장 빠릅니다(Gemma 3 1B는 더 빠릅니다).** iPhone 17 Pro에서 ~26–32 토큰/초, Galaxy S25 Ultra에서 ~20–28 토큰/초. 응답 깊이보다 속도가 중요할 때 최적입니다.',
        items: [
          '**파라미터 및 훈련:** 파라미터 1.7B; 소형 모델 효율성에 최적화된 Hugging Face 큐레이션 조합으로 훈련됨. 소비자 하드웨어에서의 저지연 추론을 위해 조정됨.',
          '**메모리 사용량:** Q4_K_M에서 ~1.1 GB. OS를 위한 충분한 여유 공간을 남기며 RAM 6GB 이상 모든 폰에 적합합니다.',
          '**속도 (토큰/초):** iPhone 17 Pro ~26–32, iPhone 16 Pro ~22–28, Galaxy S25 Ultra ~20–28, iPhone 14 Pro ~15–22. 동일 칩에서 Phi-4 Mini보다 약 2배 빠릅니다.',
          '**품질 강점:** 빠른 대화 응답, 간단한 Q&A, 자동완성 스타일 지속, 영어 작성.',
          '**품질 약점:** Phi-4 Mini보다 약한 추론, Llama 3.2 3B보다 제한적인 세계 지식, Qwen3 1.7B보다 약한 다국어 성능.',
          '**최적 용도:** 지연 시간이 중요한 중급 폰(텍스트 자동완성, 음성 어시스턴트 턴, 실시간 채팅).',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'SmolLM 2 1.7B는 모바일 오프라인 음성 어시스턴트에 가장 적합한 조합입니다. 높은 토큰/초는 중급 하드웨어에서도 음성 응답 시간을 ~1.5초 지각 임계값 이하로 유지합니다. 전체 구성은 [스마트폰에서 로컬 음성 어시스턴트 만들기](/ko/power-local-llm/voice-assistant-local-mobile-offline)를 참고하십시오.',
          },
        ],
        image: '/images/mobile-llm-models-phi4-gemma-smollm-speed-chart-hero-ko.webp',
        imageCaption: 'Q4_K_M 기준 모바일 LLM 6종의 참고용 초당 토큰 수 비교(기준 기기, PromptQuorum이 측정한 값 아님): Gemma 3 1B (~35–45 iPhone 17 Pro)와 SmolLM 2 1.7B (~26–32)가 속도를 리드; Phi-4 Mini (~13–18)와 Gemma 3 4B (~10–13)는 느리지만 더 스마트합니다.',
      },
      qwen25: {
        id: 'qwen-2-5',
        title: 'Qwen3 1.7B: 최고의 모바일 다국어 모델',
        content:
          '**Qwen3 1.7B (Alibaba, 2025)는 2026년 최고의 모바일 다국어 모델입니다 — 모델 카드에는 100개 이상의 언어와 방언 지원이 기재되어 있지만 언어명은 나열되어 있지 않습니다.** 번역, 영어 외 언어 채팅, 대화 중간에 언어를 전환하는 여행 시 사용에 최적입니다.',
        items: [
          '**파라미터 및 훈련:** 파라미터 1.7B; CJK 언어, 아랍어, 주요 유럽 언어가 강력하게 대표되는 Alibaba 다국어 코퍼스로 훈련됨. 다국어 추론에 최적화된 아키텍처.',
          '**메모리 사용량:** Q4_K_M에서 ~1.1 GB. RAM 6GB 이상 모든 폰에 적합합니다.',
          '**속도 (토큰/초):** iPhone 17 Pro ~24–32, iPhone 16 Pro ~20–28, Galaxy S25 Ultra ~18–26, iPhone 14 Pro ~14–20. SmolLM 2와 비슷한 속도.',
          '**품질 강점:** 모델 카드에는 100개 이상의 언어와 방언, 그리고 강력한 다국어 지시 수행과 번역 능력이 기재되어 있습니다. 이 가이드에는 Phi-4 Mini나 Llama 3.2와 품질을 실측해 비교한 결과가 없습니다.',
          '**품질 약점:** 영어만 사용 시 Phi-4 Mini보다 약간 약한 추론, Gemma 3 4B보다 짧은 자연스러운 창작 문체, Llama 3.2 3B보다 약한 도구 호출.',
          '**최적 용도:** 비영어권 사용자(특히 중국어, 일본어, 독일어, 스페인어, 프랑스어 사용자), 오프라인 번역이 필요한 여행자, 모바일 다국어 기능을 개발하는 개발자.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '특정 두 언어 사이의 일회성 번역에는 이 가이드가 Qwen3 1.7B를 선택합니다. 모델 카드가 번역을 강점으로 꼽기 때문입니다. Phi-4 Mini나 더 큰 모델과 실측해 비교하지는 않았으므로 직접 사용하는 문장으로 둘 다 시험해 보십시오. 기본 원칙: 파라미터가 가장 많은 모델을 고르기보다 주로 쓰는 언어가 지원되는지 확인하십시오.',
          },
        ],
      },
      llama32_3b: {
        id: 'llama-3-2-3b',
        title: 'Llama 3.2 3B: 믿을 만한 만능 3B 모델',
        content:
          '**Llama 3.2 3B (Meta, 2024)는 2026년 가장 폭넓게 지원되는 3B 모델입니다 — 더 넓은 앱 호환성, 6종 중 최고의 도구 호출 지원, 가장 큰 커뮤니티 파인튜닝 생태계.** 순수 품질에서는 Phi-4 Mini에 약간 뒤지지만 엣지 케이스에서 더 안정적이고 모바일 앱 지원이 더 우수합니다.',
        items: [
          '**파라미터 및 훈련:** 파라미터 3B; 채팅 및 도구 사용을 위한 instruction-tuning이 적용된 Meta 대규모 사전훈련 코퍼스로 훈련됨. 8B 및 70B 모델과 같은 Llama 3 아키텍처.',
          '**메모리 사용량:** Q4_K_M에서 ~2.2 GB, Q5_K_M에서 ~2.8 GB. 8GB 이상 폰에서 편안한 여유 공간을 남기며 구동.',
          '**속도 (토큰/초):** iPhone 17 Pro ~16–22, iPhone 16 Pro ~12–18, Galaxy S25 Ultra ~12–18, iPhone 14 Pro ~7–11.',
          '**품질 강점:** 넓은 세계 지식, 강력한 도구 호출 및 함수 호출 지원(4B 미만 모델 중 최고), 안정적인 채팅 동작, 성숙한 파인튜닝 생태계.',
          '**품질 약점:** Phi-4 Mini보다 약한 chain-of-thought 추론, 비슷한 크기에서 약간 낮은 MMLU 점수, Gemma 3 4B보다 덜 자연스러운 대화 톤.',
          '**최적 용도:** 도구 호출 또는 함수 호출이 필요한 모바일 앱(로컬 문서에 대한 RAG, 온디바이스 에이전트 워크플로우).',
        ],
        callouts: [
          {
            type: 'tip',
            text: '온디바이스 에이전트 워크플로우에는 이 가이드가 Llama 3.2 3B를 선택합니다. [Ollama 라이브러리](https://ollama.com/library/llama3.2)는 이 모델에 tools 태그를 표시하고 도구 사용을 주요 작업으로 꼽습니다. Phi-4 Mini와 SmolLM 2도 도구 호출이 가능하며, 이 가이드에는 신뢰성을 실측해 비교한 결과가 없습니다. 에이전트 계층은 [MCP를 사용하는 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp)를 참고하십시오.',
          },
        ],
      },
      newerModels: {
        id: 'newer-models',
        title: 'SmolLM 3와 Gemma 3n: 새로운 소형 모델',
        content:
          '**SmolLM 3 (Hugging Face, 2025년 7월)와 Gemma 3n (Google)은 독자들이 가장 자주 묻는 두 가지 최신 소형 모델입니다. 두 모델 모두 게시 시점에 검증된 온디바이스 토큰/초 수치가 없어 위 6종 속도 비교에는 포함하지 않았습니다.** 이 페이지의 마지막 업데이트 시점 기준으로 SmolLM 4는 없습니다. Hugging Face가 공개하지 않았으며, SmolLM 3가 SmolLM 계열의 최신 세대였습니다.',
        items: [
          '**SmolLM 3 (3B):** 약 11조 토큰으로 훈련된 3B 파라미터 모델로, 사고(thinking) 모드와 비사고 모드를 지원합니다. 64k 컨텍스트로 훈련되었고, 추론 시 YaRN 외삽을 통해 최대 128k까지 처리할 수 있습니다. 공식 지원 언어는 영어, 프랑스어, 스페인어, 독일어, 이탈리아어, 포르투갈어입니다. Hugging Face는 베이스 모델 벤치마크에서 더 큰 Qwen3 4B 및 Gemma 3 4B와 경쟁력 있는 수준이라고 밝히면서, 전반적으로는 Qwen3 4B가 가장 높은 점수를 받는다고 설명합니다.',
          '**폰에서의 SmolLM 3:** 3B 파라미터이므로 Llama 3.2 3B와 같은 크기급에 속합니다. Q4_K_M 파일은 약 2 GB, 등급별 표의 RAM 8GB 구간으로 예상하십시오. 이는 실측이 아니라 파라미터 수에서 추정한 값입니다.',
          '**Gemma 3n (E2B와 E4B):** “E”는 effective(유효) 파라미터를 뜻합니다. E2B는 원시 파라미터 50억 개 이상을 로드하지만, 파라미터 건너뛰기와 레이어별 임베딩 캐싱을 통해 메모리 부하를 20억 개 미만(1.91B)으로 줄여 구동할 수 있습니다. Gemma 3n은 텍스트, 이미지, 오디오 입력을 받고, 140개 이상 언어로 훈련되었으며, 컨텍스트 윈도우는 32K 토큰입니다.',
          '**어느 것을 선택할까:** 영어나 주요 유럽 언어용 사고 모드 3B 모델을 원하면 SmolLM 3를, 앱이 이미지나 오디오 입력을 지원하면 Gemma 3n을 선택하십시오. 그렇지 않다면 위의 6종이 여전히 안정적인 기본 선택입니다. 이후 Google은 같은 용도의 Gemma 4 E2B/E4B를 출시했습니다. 다음 섹션을 참고하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '새로운 소형 모델은 속도보다 RAM을 먼저 보고 판단하십시오. Q4_K_M 파일 크기를 확인하고 등급별 표와 대조한 다음에 벤치마크 주장을 읽으십시오. 앱 지원은 모델 출시보다 늦기도 합니다 — 앱의 큐레이션 목록에 모델이 없다면 Hugging Face에서 GGUF를 직접 설치(sideload)하십시오.',
          },
        ],
      },
      latestSmallModels: {
        id: 'latest-small-models',
        title: 'Gemma 4, Qwen3.5, Granite 4.2, Ministral 3: 최신 소형 모델',
        content:
          '**스마트폰과 노트북에서 실행할 수 있는 최신 소형 모델 계열이 네 가지 있습니다. Gemma 4(E2B, E4B), Qwen3.5(0.8B, 2B, 4B), Granite 4.2(3B), Ministral 3(3B)입니다. PromptQuorum은 이 가운데 어느 것도 테스트하지 않았으며, 기기에서 검증된 tokens/sec 수치가 없어 6개 모델의 속도 비교에도 포함하지 않았습니다.** 아래 표는 각 개발사와 Ollama 라이브러리가 공개한 정보를 정리한 것입니다. 다운로드 크기를 스마트폰의 RAM과 비교해 보십시오.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 E2B/E4B, Qwen3.5 0.8B/2B/4B, Granite 4.2 3B, Ministral 3 3B는 스마트폰에서 실행할 수 있는 최신 소형 모델입니다. 네 계열 모두 Apache 2.0 라이선스로 표기되어 있으며 PromptQuorum은 어느 것도 테스트하지 않았습니다.',
          },
          {
            type: 'plain-terms',
            text: '이 모델들은 비교에 포함된 6개 모델보다 최신이어서 스마트폰에서 검증된 속도 수치가 없습니다. 지금 확인할 수 있는 것은 다운로드 크기이며, 이는 모델에 필요한 RAM의 대략적인 기준입니다. 먼저 파일 크기를 스마트폰 RAM과 비교한 뒤, 사용하는 앱에서 모델을 하나씩 시험해 보십시오.',
          },
        ],
        items: [
          '**Gemma 4(Google):** 출시 글에서는 스마트폰 등 엣지 기기를 위한 Effective 2B(E2B)와 Effective 4B(E4B) 모델을 소개하며, 이미지와 오디오 입력, 128K 컨텍스트 윈도우, Apache 2.0 라이선스를 갖춥니다. Google은 추론 중 활성화되는 유효 파라미터 수로 이 모델들을 설명합니다. Ollama 다운로드는 그 숫자에서 짐작하는 것보다 크므로, 이름이 아니라 파일 크기를 RAM과 비교하십시오.',
          '**Qwen3.5(Alibaba Qwen):** 기본적으로 멀티모달(텍스트와 이미지)이며, 모델 카드에 따르면 201개 언어와 방언을 지원하고 Ollama에 따르면 컨텍스트 윈도우는 256K입니다. 모델 카드는 파라미터 규모를 고려할 때 소형 모델이 프로토타이핑, 특정 작업용 파인튜닝, 기타 연구·개발 용도를 위한 것이라고 밝힙니다.',
          '**Granite 4.2 3B(IBM):** 텍스트 전용 3B 모델로, 내장 사고 모드와 128K 기본 컨텍스트, Apache 2.0 라이선스를 갖춥니다. 모델 카드에는 영어, 독일어, 스페인어, 프랑스어, 일본어, 포르투갈어, 아랍어, 한국어, 중국어 등 테스트된 12개 언어가 나열되어 있습니다. Ollama에서는 `granite4.2:3b`를 사용하십시오. 태그만 쓴 `granite4`는 이전 세대인 Granite 4.0입니다.',
          '**Ministral 3 3B(Mistral AI):** 3.4B 언어 모델과 0.4B 비전 인코더로 구성되며, 이미지 입력, 256K 컨텍스트 윈도우, Apache 2.0 라이선스를 갖춥니다. 모델 카드에는 영어, 프랑스어, 스페인어, 독일어, 이탈리아어, 포르투갈어, 네덜란드어, 중국어, 일본어, 한국어, 아랍어가 나열되어 있습니다.',
          '**내 스마트폰에 맞는지:** 이 모델들은 위의 등급별 표에 없습니다. 파일 크기만 보면 Qwen3.5 0.8B(약 1.2 GB)는 RAM 6 GB 등급에, 2.2 GB~3.3 GB 다운로드(Granite 4.2 3B, Qwen3.5 2B와 4B, Ministral 3 3B)는 RAM 8 GB 등급에 해당합니다. Gemma 4 E2B(4.6 GB부터)와 E4B(6.6 GB부터)는 8 GB 스마트폰에서 여유가 적으므로 RAM 12 GB 기기가 더 안전합니다. 이는 파일 크기에서 낸 추정치이며 실측이 아닙니다.',
        ],
        columns: ['모델', '크기', '컨텍스트', '입력', '라이선스', 'Ollama 다운로드'],
        rows: [
          { '모델': 'Gemma 4', '크기': 'E2B, E4B (그 밖에 12B, 26B, 31B)', '컨텍스트': '128K (E2B, E4B)', '입력': '텍스트, 이미지, 오디오 (E2B, E4B)', '라이선스': 'Apache 2.0', 'Ollama 다운로드': 'e2b 4.6 GB부터, e4b 6.6 GB부터' },
          { '모델': 'Qwen3.5', '크기': '0.8B, 2B, 4B (그 밖에 9B~122B)', '컨텍스트': '256K', '입력': '텍스트, 이미지', '라이선스': 'Apache 2.0', 'Ollama 다운로드': '0.8b 1.2 GB부터, 2b 2.7 GB부터, 4b 3.3 GB부터' },
          { '모델': 'Granite 4.2', '크기': '3B (그 밖에 8B, 30B)', '컨텍스트': '128K', '입력': '텍스트', '라이선스': 'Apache 2.0', 'Ollama 다운로드': '3b: 2.2 GB' },
          { '모델': 'Ministral 3', '크기': '3B (그 밖에 8B, 14B)', '컨텍스트': '256K', '입력': '텍스트, 이미지', '라이선스': 'Apache 2.0', 'Ollama 다운로드': '3b: 3.0 GB' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '표의 크기는 e2b, 2b 같은 짧은 태그에 대해 Ollama가 표시하는 가장 작은 값입니다. 별도로 이름 붙은 양자화 태그는 이보다 작을 수 있습니다. 이미지나 오디오 입력을 지원하는 모델은 파라미터 수가 같은 텍스트 전용 모델보다 클 수 있으므로, 다운로드하기 전에 항상 파일 크기를 확인하십시오.',
          },
        ],
      },
      quantization: {
        id: 'quantization',
        title: '모바일 양자화: Q4_K_M 표준',
        content:
          '**Q4_K_M은 2026년 모바일 LLM 추론의 표준 양자화 방식입니다 — 파일 크기를 1/4로 줄이면서 원본 모델 품질의 ~95%를 유지합니다.** Q5_K_M이나 Q6_K는 추가 메모리 여유가 실제로 있는 RAM 12GB 이상 폰에서만 사용하십시오.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M이 모바일 표준입니다 — 크기의 1/4로 품질 ~95% 유지. Q5_K_M / Q6_K는 RAM 12GB 이상 폰에서만 가치 있습니다.',
          },
          {
            type: 'plain-terms',
            text: 'Hugging Face의 모델은 전체 정밀도로 게시됩니다(각 파라미터는 16비트 숫자로 저장됨). 스마트폰에서는 각 파라미터가 4비트로 압축된 양자화 버전을 다운로드합니다 — 파일을 4배 작게 만들고 추론을 약 4배 빠르게 하며 품질 손실은 작습니다. Q4_K_M은 2026년 스마트폰에 올바른 균형으로 합의된 변형입니다. 더 높은 Q 숫자는 압축이 적고 품질이 더 좋지만 파일이 더 큽니다.',
          },
        ],
        items: [
          '**Q4_K_M (권장 표준):** K-퀀트와 혼합 정밀도 "M"을 갖춘 4비트 양자화. 원본 품질의 ~95%. 2026년 모바일 표준. 6종 모두 Hugging Face에서 이 형식으로 제공됩니다.',
          '**Q5_K_M (RAM 12GB 이상 폰용):** 5비트 양자화. 원본 품질의 ~98%. 파일 크기 ~25% 증가. iPhone 17 Pro / Pro Max (12 GB) 또는 Galaxy S25 Ultra (12 GB)에서 Phi-4 Mini와 Llama 3.2 3B에 가치 있음.',
          '**Q6_K (드물게 필요):** 6비트 양자화. 원본 품질의 ~99%. 파일 크기 ~50% 증가. 품질의 모든 퍼센트 포인트가 중요한 경우에만 사용.',
          '**Q8_0 (모바일에서 피할 것):** 8비트 양자화. Q4_K_M의 약 2배 크기. 폰에서 RAM 비용이 정당화되지 않음; 데스크톱/노트북용.',
          '**Q3_K_M / Q2_K (매우 제한된 폰에서만):** 품질이 ~85–90%로 떨어집니다. Q4_K_M에서도 Gemma 3 1B가 맞지 않는 경우에만 사용하십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '어느 것이 더 나은지 테스트하기 위해 같은 모델의 여러 양자화 변형을 다운로드하지 마십시오. Q4_K_M과 Q5_K_M의 품질 차이는 실재하지만 작으며, 중복 변형으로 5GB 이상의 공간을 낭비하게 됩니다. Q4_K_M을 선택하고 일주일간 실제 사용 후 필요한 경우에만 업그레이드하십시오.',
          },
        ],
        image: '/images/mobile-llm-models-quantization-guide-ko.svg',
        imageCaption: '모바일용 GGUF 양자화 수준: Q4_K_M은 6GB 이상 폰의 표준(품질 ~95%, 파일 크기 FP16의 약 0.3배); Q5_K_M과 Q6_K는 12GB 이상에서만; Q8_0은 데스크톱 전용; Q3_K_M은 4GB 폰에서 최후 수단.',
      },
      downloadSizes: {
        id: 'download-sizes',
        title: '모델 다운로드 크기 (MB)',
        content:
          '**Q4_K_M 기준으로 6종의 크기는 ~720 MB(Gemma 3 1B)부터 ~2,900 MB(Gemma 3 4B)까지입니다.** 추론 오버헤드로 파일 크기에 더해 RAM을 약 500 MB 더 잡고, 보관할 3B–4B 모델 하나당 최소 3 GB의 여유 저장 공간을 확보하십시오.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M 파일 크기: Gemma 3 1B ~720 MB, Qwen3 1.7B와 SmolLM 2 ~1,100 MB, Llama 3.2 3B ~2,200 MB, Phi-4 Mini ~2,700 MB, Gemma 3 4B ~2,900 MB.',
          },
          {
            type: 'plain-terms',
            text: '다운로드하는 파일 크기는 모델이 실행되는 동안 차지하는 RAM 용량과 대략 같고, 거기에 약간의 오버헤드가 더해집니다. 그래서 폰과 비교해야 할 숫자는 파라미터 수가 아니라 파일 크기입니다. 모델과 운영체제가 RAM에 함께 들어가지 않으면 폰이 답변 도중에 앱을 종료합니다.',
          },
        ],
        columns: ['모델', 'Q4_K_M 크기 (MB)', '최소 폰 RAM', '크기 대비 품질 메모'],
        rows: [
          { '모델': 'Gemma 3 1B', 'Q4_K_M 크기 (MB)': '~720', '최소 폰 RAM': '4 GB', '크기 대비 품질 메모': '실용 가능한 가장 작은 모델; 짧은 답변 전용' },
          { '모델': 'Qwen3 1.7B', 'Q4_K_M 크기 (MB)': '~1,100', '최소 폰 RAM': '6 GB', '크기 대비 품질 메모': 'MB당 다국어 출력이 가장 우수' },
          { '모델': 'SmolLM 2 1.7B', 'Q4_K_M 크기 (MB)': '~1,100', '최소 폰 RAM': '6 GB', '크기 대비 품질 메모': '빠른 응답; 가벼운 추론' },
          { '모델': 'Llama 3.2 3B', 'Q4_K_M 크기 (MB)': '~2,200', '최소 폰 RAM': '8 GB (6 GB는 빠듯함)', '크기 대비 품질 메모': '4B 모델보다 작음; 도구 호출이 가장 우수' },
          { '모델': 'Phi-4 Mini', 'Q4_K_M 크기 (MB)': '~2,700', '최소 폰 RAM': '8 GB', '크기 대비 품질 메모': '파라미터당 추론 능력이 가장 강함' },
          { '모델': 'Gemma 3 4B', 'Q4_K_M 크기 (MB)': '~2,900', '최소 폰 RAM': '8 GB', '크기 대비 품질 메모': '가장 큰 파일; 자연스러운 요약; 이미지 입력 가능' },
        ],
        note:
          '**바이트당 정확도에 대하여:** 이 글은 자체 정확도 벤치마크를 제시하지 않으므로 마지막 열은 정성적 가이드로 활용하십시오. 오프라인 요약에는 1.1 GB급 모델(Qwen3 1.7B, SmolLM 2)이 효율적인 중간 선택이며, 2.7 GB를 쓸 수 있다면 Phi-4 Mini가 품질의 상한선입니다.',
      },
      perTierVerdict: {
        id: 'per-tier-verdict',
        title: '등급별 판정: 고사양 vs 중급 vs 보급형',
        content:
          '**폰 등급이 모델 한계를 결정합니다 — 브랜드보다 칩 세대와 RAM이 더 중요합니다.** 고사양 폰(RAM 8GB 이상, A18 Pro / A19 Pro / Snapdragon 8 Elite)은 3.8B–4B 모델을 편안하게 실행합니다; 중급(RAM 6–8GB)은 1.7B–3B; 보급형 또는 구형(RAM 4–6GB)은 1B–1.7B를 실행합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '고사양 (8GB 이상) → Phi-4 Mini 3.8B; 중급 (6–8GB) → SmolLM 2 1.7B 또는 Llama 3.2 3B; 보급형 또는 구형 (4–6GB) → Gemma 3 1B (4 GB) 또는 Qwen3 1.7B (6 GB).',
          },
          {
            type: 'plain-terms',
            text: '열망이 아닌 폰에 맞는 모델을 선택하십시오. 6GB 폰에서의 3.8B 모델은 좌절스러운 지연과 강제 종료를 일으킵니다. 고사양 기기에서 1B 모델은 가용 용량을 낭비합니다. OS와 다른 앱 하나가 열린 상태에서 폰이 편안하게 실행할 수 있는 가장 큰 모델을 선택하십시오.',
          },
        ],
        columns: ['폰 등급', '예시', '권장 모델', '이유'],
        rows: [
          { '폰 등급': '고사양 (8–16 GB RAM)', '예시': 'iPhone 17 Pro / Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13, Galaxy S24 Ultra, Pixel 9 Pro, Pixel 9', '권장 모델': 'Phi-4 Mini (3.8B Q4_K_M)', '이유': '칩이 실용적인 속도로 지원하는 가장 스마트한 모델' },
          { '폰 등급': '구형 고사양 (8 GB RAM)', '예시': 'iPhone 15 Pro, iPhone 16', '권장 모델': 'Llama 3.2 3B 또는 Phi-4 Mini', '이유': '도구 호출에는 Llama 3.2 3B; 순수 품질에는 Phi-4 Mini' },
          { '폰 등급': '중급 (6–8 GB RAM)', '예시': 'iPhone 14 Pro, Snapdragon 8 Gen 2 폰', '권장 모델': 'SmolLM 2 1.7B 또는 Qwen3 1.7B', '이유': '빠른 속도; OS를 위한 여유 공간 확보' },
          { '폰 등급': '보급형 / 구형 (4–6 GB RAM)', '예시': 'iPhone 14, Snapdragon 7 시리즈 중급, 구형 Android', '권장 모델': 'Gemma 3 1B (4 GB) 또는 Qwen3 1.7B (6 GB)', '이유': '일관된 출력을 생성하는 가장 작은 실용 모델' },
          { '폰 등급': '매우 구형 (4 GB RAM)', '예시': 'iPhone SE 3세대, 구형 4GB Android', '권장 모델': 'Gemma 3 1B', '이유': '맞는 유일한 모델; 제한적인 추론, 빠른 토큰/초' },
          { '폰 등급': '지원 불가 (4GB 미만)', '예시': 'iPhone SE 2세대, 구형 Android', '권장 모델': '홈 PC에 원격 연결', '이유': '온디바이스 LLM은 실용적이지 않음; 홈 Ollama 서버의 인터페이스로 태블릿/폰 사용' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '앱 부분에 대해서는 iPhone 및 Android 가이드를 참조하십시오. 앱 가용성이 모델 가용성보다 늦을 때가 있습니다. 앱의 큐레이션 목록에 모델이 없다면 대개 Hugging Face에서 GGUF로 로드할 수 있습니다.',
          },
        ],
        image: '/images/mobile-llm-models-per-tier-verdict-ko.svg',
        imageCaption: '등급별 모바일 LLM 권장 사항: 고사양 (8–16 GB RAM) → Phi-4 Mini 3.8B; 구형 고사양 (8 GB) → Llama 3.2 3B; 중급 (6–8 GB) → SmolLM 2 1.7B; 보급형 (6 GB) → Qwen3 1.7B; 매우 구형 (4 GB) → Gemma 3 1B.',
      },
      bestPhones: {
        id: 'best-phones',
        title: '로컬 LLM 실행에 적합한 폰',
        content:
          '**로컬 AI에 가장 좋은 폰은 RAM이 가장 많고 최신 플래그십 칩을 탑재한 폰입니다.** 이 글의 참고용 수치에서는 iPhone 17 Pro (A19 Pro)가 가장 빠르고, 같은 Q4_K_M 파일 기준으로 Galaxy S25 Ultra (Snapdragon 8 Elite)는 약 10–20% 느립니다. RAM이 구동 가능한 모델을 결정하고, 칩이 실행 속도를 결정합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '3B–4B 모델에는 RAM 8GB 이상, Q5_K_M에는 12GB 폰을 고르십시오 — 이 글에서 사용한 폰은 iPhone 17 Pro / 17 Pro Max, iPhone 16 Pro, Galaxy S25 Ultra, OnePlus 13입니다.',
          },
          {
            type: 'plain-terms',
            text: '무엇보다 먼저 폰의 RAM을 확인하십시오. RAM이 실행할 수 있는 가장 큰 모델을 정합니다. 칩 세대는 두 번째 요소이며 속도를 좌우합니다. 로컬 AI를 위해 새 폰을 살 필요는 없습니다. 이미 가진 폰에서도 1B–1.7B 모델은 전속력으로 돌아가며, 최신 플래그십이 필요한 것은 3B–4B 모델뿐입니다.',
          },
        ],
        items: [
          '**RAM이 먼저:** 4GB는 Gemma 3 1B만, 6GB는 1.7B 모델, 8GB는 3B–4B 모델을 실행합니다. 12GB(iPhone 17 Pro / Pro Max, Galaxy S25 Ultra)는 Q5_K_M까지 여유를 더해 줍니다. 일부 Android 모델은 RAM 사양이 여러 가지로 출시되므로, 폰의 사양표에서 RAM을 확인하십시오.',
          '**칩은 두 번째:** 이 글의 속도 수치는 A19 Pro와 A18 Pro(iPhone), Snapdragon 8 Elite(Android 플래그십) 칩 기준입니다. 이전 세대 플래그십 칩도 같은 모델을 실행하지만 더 느릴 뿐입니다 — iPhone 14 Pro에서 Phi-4 Mini는 ~6–10 토큰/초로 구동됩니다.',
          '**iPhone vs Android:** 동일한 Q4_K_M 파일 기준으로 이 글의 수치에서는 iPhone이 10–20% 더 빠릅니다. 주된 이유는 MLC Chat이 Apple Metal을 활용하는 것과 달리, Android의 Termux+Ollama는 CPU만으로 구동되어 Snapdragon NPU를 사용하지 않기 때문입니다. 더 나은 Android 런타임이 이 격차를 줄이며, 하드웨어가 한계는 아닙니다.',
          '**발열과 배터리:** 장시간 생성하면 칩에 부하가 계속 걸리고, 폰은 뜨거워지면 클럭 속도를 낮추기 때문에 긴 세션에서는 토큰/초가 떨어집니다. 이 글에는 스로틀링을 실측한 수치가 없습니다. 실용적인 대처법은 더 작은 모델을 쓰는 것(Gemma 3 1B는 응답당 2–3배 더 많은 에너지를 쓰는 3B–4B 모델보다 전력 소모가 훨씬 적음), 출력을 짧게 하는 것, 모델을 돌리는 동안 충전하지 않는 것입니다.',
          '**저장 공간:** 3B–4B 모델은 각각 2.2–2.9 GB를 차지합니다. 변형 모델을 모아 두기보다 한두 개만 설치할 여유를 확보하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '중급 Android 폰(Samsung Galaxy A 시리즈 등)을 쓰고 있습니까? 사용 중인 정확한 모델의 RAM 사양을 찾은 다음 등급별 표를 따르십시오: 8GB는 SmolLM 2 1.7B 또는 Llama 3.2 3B, 6GB는 1.7B 모델, 4GB는 Gemma 3 1B를 실행합니다. 칩보다 RAM 수치가 더 중요합니다.',
          },
        ],
      },
      onDeviceVision: {
        id: 'on-device-vision',
        title: '폰에서의 멀티모달: 이미지 캡션과 대체 텍스트',
        content:
          '**핵심 6종 중 이미지를 입력받는 모델은 Gemma 3 4B뿐입니다. Gemma 3 1B, Phi-4 Mini, Llama 3.2 3B, Qwen3 1.7B, SmolLM 2는 텍스트 전용입니다.** Google은 Gemma 3의 4B, 12B, 27B 모델을 비전 지원 모델로 명시하고 있습니다. Gemma 3n (E2B / E4B)은 이미지와 오디오 입력을 추가로 지원하며, Hugging Face의 SmolVLM2 계열(256M, 500M, 2.2B 파라미터)은 처음부터 비전과 영상을 위해 만들어졌습니다.',
        items: [
          '**플래그십 폰에서 이미지 캡션용 최고 선택:** Gemma 3 4B (Q4_K_M에서 ~2.9 GB, RAM 8GB 이상). 6종 중 사진을 읽고 캡션이나 대체 텍스트를 쓸 수 있는 유일한 모델입니다.',
          '**보급형 또는 CPU 전용 Android:** SmolVLM2 256M 또는 500M은 Hugging Face 계열에서 가장 작은 비전 모델이며, 약한 하드웨어에서 현실적인 출발점입니다. 이 글에는 이 모델들의 검증된 속도 수치가 없습니다.',
          '**실제 한계는 앱 지원입니다:** llama.cpp 기반 앱에서 이미지 입력을 쓰려면 모델 옆에 별도의 비전 프로젝터 파일이 필요합니다. 앱이 해당 모델의 이미지 입력을 지원하지 않으면, 비전 지원 모델도 텍스트로만 대화합니다. 다운로드하기 전에 앱을 확인하십시오.',
          '**대체 텍스트 작업 흐름:** 보이는 내용을 한두 문장으로 평이하게 설명해 달라고 요청한 다음, 게시하기 전에 결과를 직접 읽어 보십시오. 소형 비전 모델은 이미지 속 글자를 잘못 읽거나 사람과 사물을 잘못 분류할 수 있으므로, 접근성이나 소셜 게시물용 결과물은 반드시 사람이 확인하십시오.',
          '**지연 시간 기대치:** 이미지 인코딩 전의 토큰 생성만으로도 Phi-4 Mini는 토큰당 ~55–77 ms (13–18 토큰/초), Gemma 3 1B는 토큰당 ~22–29 ms (35–45 토큰/초)가 걸립니다. 따라서 폰에서 캡션 생성 시 100 ms 미만의 종단 간 응답은 현실적인 목표가 아닙니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '작은 글자가 가득한 문서, 영수증, 스크린샷에는 클라우드 모델이나 데스크톱 비전 모델을 사용하십시오. 온디바이스 캡션 생성은 가끔 틀려도 수정 비용이 적은 사진의 짧은 설명에 가장 적합합니다.',
          },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**폰 RAM이 허용하는 것보다 큰 모델 선택.** 6GB 폰에서 Phi-4 Mini는 ~6–10 토큰/초로 구동되며 강제 종료됩니다. 모델을 등급에 맞추십시오.',
          '**같은 모델의 여러 양자화 변형 다운로드.** Q4_K_M을 선택하고 거기서 멈추십시오. 일상 채팅에서 품질 차이는 인지되지 않습니다.',
          '**다단계 추론에 SmolLM 2 1.7B 사용.** 빠르지만 가장 스마트한 모델은 아닙니다. 복잡한 추론에는 Phi-4 Mini를 사용하십시오. 품질 없는 속도는 그냥 더 빠른 오답일 뿐입니다.',
          '**다국어 프리픽스 없이 Phi-4 Mini에 다른 언어 출력 요청.** 품질은 언어에 따라 다를 수 있으며 이 가이드에는 실측 비교가 없습니다. 프롬프트에 출력 언어를 지정하고, 결과가 약하면 Qwen3 1.7B를 시험해 보십시오.',
          '**이 모델들에서 클라우드 AI 수준의 품질 기대.** 대형 클라우드 모델보다 결과가 눈에 띄게 떨어질 수 있으며, 특히 복잡한 추론에서 그렇습니다. 잘하는 것(비공개 채팅, 요약, 작성, 번역)에 사용하고 70B 이상이 필요한 것에는 클라우드를 사용하십시오.',
          '**Phi-4 Mini (3.8B)를 구형 Phi-3 Mini (3.8B)와 혼동.** 파라미터 수는 같지만 훈련 데이터와 채팅 템플릿이 다릅니다. GGUF 파일 이름에서 모델 식별자를 항상 확인하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Phi-4 Mini 기술 보고서 — [Microsoft Research](https://arxiv.org/abs/2503.01743) (2025년 2월).',
          'Gemma 3 기술 보고서 — [Google DeepMind](https://blog.google/technology/developers/gemma-3/) (2025).',
          'SmolLM 2 모델 카드 — [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct) (2024).',
          'Qwen3 기술 보고서 — [Alibaba Cloud](https://qwenlm.github.io/blog/qwen3/) (2025).',
          'Llama 3.2 모델 카드 — [Meta AI](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) (2024).',
          'SmolLM3 발표 — [Hugging Face blog](https://huggingface.co/blog/smollm3) (2025년 7월).',
          'Gemma 3n 모델 개요 — [Google AI for Developers](https://ai.google.dev/gemma/docs/gemma-3n).',
          'Gemma 3 비전 지원 (4B, 12B, 27B) — [Google blog](https://blog.google/technology/developers/gemma-3/).',
          'SmolLM 및 SmolVLM2 모델 계열 — [Hugging Face TB organization](https://huggingface.co/HuggingFaceTB).',
          'Q4_K_M 양자화 참조 — [llama.cpp 문서](https://github.com/ggerganov/llama.cpp).',
          'Gemma 4 출시 글 — [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/).',
          'Qwen3.5 모델 카드(Qwen3.5-2B) — [Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B).',
          'Granite 4.2 3B 모델 카드 — [IBM(Hugging Face)](https://huggingface.co/ibm-granite/granite-4.2-3b).',
          'Ministral 3 3B 모델 카드 — [Mistral AI(Hugging Face)](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512).',
          '다운로드 크기와 컨텍스트 윈도우 — [Ollama 라이브러리](https://ollama.com/library).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'iPhone에서 가장 빠른 모바일 모델은 무엇입니까?',
            a: 'Gemma 3 1B는 iPhone 17 Pro에서 ~35–45 토큰/초로 절대적으로 가장 빠릅니다. 1.7B 모델 중에서는 SmolLM 2 1.7B가 ~26–32 토큰/초로 가장 빠릅니다. 고품질 출력을 생성하는 모델 중에서는 Phi-4 Mini가 ~13–18 토큰/초로 가장 빠른 "스마트" 선택입니다.',
          },
          {
            q: 'Gemma 3 2B나 Gemma 3 7B 모델이 있나요?',
            a: '아니요. Gemma 3는 공식적으로 270M, 1B, 4B, 12B, 27B의 다섯 가지 크기로만 출시되었습니다 — Gemma 3 2B나 Gemma 3 7B는 존재하지 않습니다. 이런 혼동은 보통 Gemma 2에서 비롯되는데, Gemma 2에는 실제로 2B 모델(Google DeepMind, 2024년 7월)이 9B, 27B와 함께 존재했습니다. "Gemma 3 2B"에 가장 가까운 것을 찾는다면, 실제로 존재하는 두 옵션은 Gemma 3 1B(더 작고 빠름)와 Gemma 3 4B(더 크고 똑똑함)이며, 둘 다 이 글에서 비교합니다. 2026년 4월에는 Google이 Gemma 4도 출시했는데, 다른 크기 라인업(Effective 2B, Effective 4B, 그리고 26B MoE 및 31B dense 변형)을 갖추고 있습니다. Gemma 4는 Gemma 3와는 별개의 모델 계열이며, 이번 업데이트 시점에는 실기기 tokens/sec 검증 수치가 없어 이 모바일 속도 비교에는 아직 포함되지 않았습니다.',
          },
          {
            q: '이 모델들은 GPU가 필요한가요, 아니면 CPU만으로 동작하나요?',
            a: '여섯 모델 모두 전용 GPU 없이 동작합니다. iPhone에서는 MLC Chat이 Apple의 Metal API를 사용해 GPU에서 추론을 가속하지만, PocketPal AI와 LLM Farm(llama.cpp)은 주로 CPU에서 동작합니다. Android에서는 Termux+Ollama가 현재 CPU만으로 동작하며 — 아직 Snapdragon Hexagon NPU를 활용하지 않기 때문에, 동일한 Q4_K_M 파일 기준으로 Android의 tokens/sec가 iPhone보다 약 10~20% 낮습니다(위 비교 표 참고). 실제로 Galaxy S25 Ultra에서 Phi-4 Mini는 CPU만으로 약 10~15 tokens/sec로 동작하며, 이 목록의 어떤 모델도 사용 가능한 출력을 내기 위해 전용 GPU가 필요하지 않습니다.',
          },
          {
            q: 'Phi-4 Mini가 정말 폰에서 7B 모델을 능가합니까?',
            a: '어떤 7B 모델과 비교하느냐에 따라 다르며, 이 가이드는 Phi-4 Mini를 어떤 7B 모델과도 직접 측정 비교하지 않았습니다. Microsoft의 Phi-4 제품군 기술 보고서는 합성 데이터가 많은 학습 구성 덕분에 크기에 비해 추론 성능이 우수하다고 보고합니다. 최신 7B–8B 모델은 폭넓은 지식에서 여전히 앞설 수 있습니다. 스마트폰에서 7B 모델은 대체로 너무 느려 실용적이지 않으므로, 자신의 프롬프트로 Phi-4 Mini를 시험해 보십시오.',
          },
          {
            q: 'SmolLM 2가 4년 된 폰에서 구동됩니까?',
            a: '네, 대부분의 4년 된 고사양 폰에서 구동됩니다. Q4_K_M의 SmolLM 2 1.7B는 모델에 ~1.1 GB RAM이 필요합니다 — iPhone 13 Pro (6 GB), iPhone 12 Pro Max (6 GB), 동급 Android (6 GB 이상)에 맞습니다. 2021년 4GB 폰에서는 불안정합니다; 대신 Gemma 3 1B를 사용하십시오.',
          },
          {
            q: '모바일에서 번역에 가장 적합한 모델은 무엇입니까?',
            a: '중국어, 일본어, 한국어, 아랍어, 독일어, 프랑스어, 스페인어 또는 러시아어가 포함된 모든 언어 쌍에는 Qwen3 1.7B. 유럽 언어 쌍만의 경우 Gemma 3 4B가 두 번째 선택입니다. 일회성 번역에는 설치된 번역 앱이 종종 로컬 LLM보다 낫습니다 — 로컬 모델은 같은 대화에서 번역과 채팅을 결합해야 할 때 빛납니다.',
          },
          {
            q: '잘 사용하려면 고사양 폰이 필요합니까?',
            a: '아니요, 더 큰 모델에만 해당됩니다. RAM 6–8GB의 중급 폰은 SmolLM 2 1.7B와 Qwen3 1.7B를 실용적인 속도로 실행합니다(iPhone 14 Pro에서 ~14–22 토큰/초, 더 빠른 칩에서는 ~20–28까지). RAM 4GB의 보급형 폰은 Gemma 3 1B를 ~10–15 토큰/초로 실행합니다.',
          },
          {
            q: '배터리를 가장 적게 소모하는 모델은 무엇입니까?',
            a: 'Gemma 3 1B가 압도적으로 적습니다. SmolLM 2 1.7B와 Qwen3 1.7B가 그 뒤를 따릅니다. 3B–4B 모델은 응답당 2–3배 더 많은 에너지를 소비합니다. 배터리가 가장 중요하다면 Gemma 3 1B가 올바른 선택입니다.',
          },
          {
            q: '모바일 모델이 다회전 대화를 처리할 수 있습니까?',
            a: '네, 짧은 대화(5–10 턴)에는 가능하며 이후 품질이 저하됩니다. 모델 카드와 Ollama 라이브러리에는 SmolLM 2의 8K부터 Phi-4 Mini, Llama 3.2 3B, Gemma 3 4B의 128K까지, Gemma 3 1B와 Qwen3 1.7B는 32K~40K의 컨텍스트 윈도우가 표시되어 있습니다. 다만 컨텍스트가 길수록 스마트폰 RAM도 더 쓰므로 앱의 컨텍스트 설정을 확인하십시오. 대화가 윈도우를 넘으면 모델은 이전 턴을 놓칩니다. 세션을 넘는 기억이 필요하면 대화를 주기적으로 요약해 저장한 뒤 컨텍스트로 다시 전달하십시오. 대부분의 모바일 앱(PocketPal AI, Private LLM)은 이를 자동으로 수행하며, LLM Farm은 수동 설정이 필요합니다.',
          },
          {
            q: '이 모델들이 음성 입력과 함께 작동합니까?',
            a: '네, Whisper 음성-텍스트 레이어와 결합할 때 작동합니다. 2026년 모바일 오프라인 음성 표준 스택은: Whisper (small 또는 tiny 모델) 음성-텍스트 → Phi-4 Mini 또는 SmolLM 2 응답 생성 → Apple TTS 또는 Android TTS 음성 합성. SmolLM 2 1.7B는 높은 토큰/초로 음성 턴을 ~1.5초 임계값 이하로 유지하기 때문에 음성용 LLM으로 최고 선택입니다.',
          },
          {
            q: '여행 시 오프라인 사용에 가장 좋은 모델은 무엇입니까?',
            a: '언어를 전환하고 번역이 필요한 여행에는 Qwen3 1.7B. 영어 참조가 주로 필요한 여행에는 고사양 폰에서 Phi-4 Mini, 중급 폰에서 SmolLM 2 1.7B. 여행은 로컬 AI의 가장 강력한 사용 사례입니다 — 로밍 데이터가 필요 없고, 클라우드 API 비용이 없습니다.',
          },
          {
            q: '로컬 LLM을 돌리기에 가장 좋은 폰은 무엇입니까?',
            a: 'RAM이 가장 많고 최신 플래그십 칩을 탑재한 폰입니다. 이 글의 참고용 수치에서는 iPhone 17 Pro (A19 Pro)가 가장 빠르고, 같은 Q4_K_M 파일 기준으로 Galaxy S25 Ultra (Snapdragon 8 Elite)는 약 10–20% 느립니다. Phi-4 Mini 같은 3B–4B 모델에는 RAM 8GB 이상이 필요하며, RAM 12GB(iPhone 17 Pro / Pro Max, Galaxy S25 Ultra)는 Q5_K_M까지 여유를 더해 줍니다. 이미 RAM 6GB 폰을 갖고 있다면 1.7B 모델을 전속력으로 실행할 수 있으니, 로컬 AI만을 위해 새 폰을 살 필요는 없습니다.',
          },
          {
            q: '로컬 LLM을 돌리면 폰이 과열됩니까?',
            a: '장시간 생성하면 칩에 높은 부하가 계속 걸리므로 폰이 따뜻해지고 클럭 속도가 낮아질 수 있으며, 그 결과 긴 세션에서 토큰/초가 떨어집니다. 이 글에는 스로틀링을 실측한 수치가 없습니다. 온도를 낮추려면 더 작은 모델을 쓰고(Gemma 3 1B는 응답당 2–3배 더 많은 전력을 쓰는 3B–4B 모델보다 전력 소모가 훨씬 적음), 답변을 짧게 유지하고, 모델을 돌리는 동안에는 충전하지 마십시오.',
          },
          {
            q: '중급 Samsung Galaxy나 다른 Android 폰에서도 이 모델들을 돌릴 수 있습니까?',
            a: 'RAM이 충분하다면 가능합니다. 사용 중인 정확한 모델의 RAM 사양을 찾아 맞춰 보십시오: 8GB는 SmolLM 2 1.7B 또는 Llama 3.2 3B, 6GB는 Qwen3 1.7B 또는 SmolLM 2 1.7B, 4GB는 Gemma 3 1B만 실행합니다. 칩보다 RAM이 더 중요하며, 칩은 주로 속도를 바꿉니다. 이 글의 수치에서 Android의 토큰/초는 같은 파일 기준으로 iPhone보다 약 10–20% 낮습니다.',
          },
          {
            q: '이 모델들은 용량이 몇 메가바이트입니까?',
            a: 'Q4_K_M 기준으로 Gemma 3 1B ~720 MB, Qwen3 1.7B ~1,100 MB, SmolLM 2 1.7B ~1,100 MB, Llama 3.2 3B ~2,200 MB, Phi-4 Mini ~2,700 MB, Gemma 3 4B ~2,900 MB입니다. 파일 크기는 모델이 실행되는 동안 차지하는 RAM과 대략 같고, 거기에 추론 오버헤드 약 500 MB가 더해집니다. Q5_K_M 파일은 약 25% 더 큽니다.',
          },
          {
            q: 'SmolLM 3나 SmolLM 4가 있습니까?',
            a: 'SmolLM 3는 존재합니다. Hugging Face가 2025년 7월에 3B 파라미터 모델로 공개했으며, 사고 모드와 비사고 모드, 64k 훈련 컨텍스트(YaRN으로 최대 128k), 영어·프랑스어·스페인어·독일어·이탈리아어·포르투갈어 지원을 갖추고 있습니다. 이 페이지의 마지막 업데이트 시점 기준으로 SmolLM 4는 없습니다. Hugging Face가 공개하지 않았습니다. SmolLM 3는 검증된 온디바이스 수치가 없어 이 글의 속도 비교에는 포함하지 않았지만, 3B이므로 Llama 3.2 3B와 같은 크기급에 속합니다.',
          },
          {
            q: 'Gemma 3n은 무엇이며 폰에서는 Gemma 3보다 낫습니까?',
            a: 'Gemma 3n은 온디바이스 사용을 위해 만든 Google 모델 계열로, E2B와 E4B 크기가 있습니다. “E”는 effective(유효) 파라미터를 뜻합니다. E2B는 원시 파라미터 50억 개 이상을 로드하지만 메모리 부하를 20억 개 미만(1.91B)으로 줄여 구동할 수 있습니다. 텍스트, 이미지, 오디오 입력을 받고 140개 이상 언어를 지원합니다. Gemma 3 4B와는 다른 트레이드오프이며 단순한 상위 호환이 아닙니다. 검증된 수치가 아직 없어 이 글의 속도 비교에는 포함하지 않았습니다.',
          },
          {
            q: '폰 LLM으로 이미지 캡션과 대체 텍스트를 쓸 수 있습니까?',
            a: '비전을 지원하는 모델이어야만 가능합니다. 여기 소개한 6종 중 이미지를 입력받는 모델은 Gemma 3 4B뿐이고, 나머지 다섯 종은 텍스트 전용입니다. Gemma 3n과 SmolVLM2(256M, 500M, 2.2B)도 이미지를 처리합니다. llama.cpp 기반 앱은 별도의 비전 프로젝터 파일이 필요하므로, 앱이 해당 모델의 이미지 입력을 지원해야 합니다. 소형 비전 모델은 글자를 잘못 읽거나 사물을 잘못 분류할 수 있으니, 게시하기 전에 모든 캡션을 검토하십시오.',
          },
          {
            q: '폰용 2.5B 파라미터 모델이 있습니까?',
            a: '여기서 다룬 주요 폰용 모델 중에는 없습니다. 가장 가까운 크기는 1.7B급(SmolLM 2, Qwen3)과 3B급(Llama 3.2 3B, SmolLM 3)입니다. 취지가 가장 비슷한 것은 Gemma 3n E2B로, 원시 파라미터 50억 개 이상을 로드하지만 유효 메모리 부하는 20억 개 미만으로 구동됩니다.',
          },
          {
            q: '오프라인 요약에서 메가바이트당 정확도가 가장 좋은 모델은 무엇입니까?',
            a: '이 글은 자체 정확도 벤치마크를 제시하지 않으므로 답은 정성적입니다. 짧은 요약에는 1.1 GB급 모델(Qwen3 1.7B, SmolLM 2 1.7B)이 효율적인 중간 선택이며, 영어 외 텍스트에는 Qwen3가 낫습니다. 메모리를 쓸 수 있다면 Phi-4 Mini (~2.7 GB)가 6종 중 품질의 상한선이고, Gemma 3 1B (~720 MB)는 일관된 짧은 요약을 만들 수 있는 가장 작은 모델입니다.',
          },
          {
            q: '폰 LLM이 100밀리초 안에 응답할 수 있습니까?',
            a: '완전한 답변은 불가능합니다. iPhone 17 Pro에서 토큰 생성만으로도 Phi-4 Mini는 토큰당 ~55–77 ms (13–18 토큰/초), Gemma 3 1B는 토큰당 ~22–29 ms (35–45 토큰/초)가 걸리므로, 가장 빠른 모델로도 20토큰짜리 답변에 약 0.5초가 듭니다. 100 ms 미만은 아주 짧은 분류 출력처럼 몇 개 안 되는 토큰에서만 현실적이며, 채팅이나 캡션 생성에는 해당하지 않습니다.',
          },
          {
            q: '모바일 모델이 2027년에도 유용하겠습니까?',
            a: '네, 하지만 특정 모델 이름은 바뀔 것입니다. Gemma 4, Qwen3.5, Granite 4.2, Ministral 3 같은 최신 소형 모델 계열은 이 페이지에 이미 정리되어 있으며, PromptQuorum은 이들을 테스트하지 않았습니다. 카테고리는 구식이 되지 않으며 특정 추천이 바뀝니다.',
          },
          { q: "스마트폰용으로 Gemma 3보다 새로운 Gemma가 있나요?", a: "네. [Google의 발표](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)에 따르면 Google은 스마트폰과 기타 엣지 기기를 위한 소형 모델 E2B와 E4B가 포함된 Gemma 4를 출시했습니다. 이 페이지는 Gemma 3를 비교한 것이며, PromptQuorum은 Gemma 4 E2B와 E4B를 테스트하지 않았습니다." },
          {
            q: '스마트폰에서 시험해 볼 만한 최신 소형 모델은 무엇입니까?',
            a: '핵심 모델 6종 외에 주요 후보는 네 계열입니다. Gemma 4 E2B와 E4B, Qwen3.5 0.8B·2B·4B, Granite 4.2 3B, Ministral 3 3B입니다. 모델 카드나 출시 글에 따르면 네 계열 모두 Apache 2.0 라이선스로 공개되어 있습니다. PromptQuorum은 이 모델들을 테스트하지 않았으므로 이 글에는 속도 수치가 없습니다. 먼저 Ollama 다운로드 크기를 스마트폰 RAM과 비교하십시오.',
          },
          {
            q: '최신 소형 모델 중 이미지나 오디오를 받는 모델은 무엇입니까?',
            a: 'Gemma 4 E2B와 E4B는 텍스트, 이미지, 오디오 입력을 받습니다. Qwen3.5와 Ministral 3 3B는 텍스트와 이미지를 받습니다. Granite 4.2 3B는 텍스트 전용입니다. 사용하는 앱이 해당 모델의 이미지나 오디오 입력을 지원해야 하며, 그렇지 않으면 텍스트로만 대화합니다.',
          },
          {
            q: 'Gemma 4 E2B는 "2B" 모델인데 왜 다운로드가 4.6 GB입니까?',
            a: '"E"는 유효(effective) 파라미터를 뜻합니다. Google은 E2B와 E4B를 파일 크기가 아니라 추론 중 활성화되는 파라미터로 설명합니다. Ollama 라이브러리는 gemma4:e2b를 4.6 GB부터, gemma4:e4b를 6.6 GB부터 표시합니다. 이름이 아니라 파일 크기를 스마트폰 RAM과 비교하십시오.',
          },
          {
            q: '스마트폰에서 Liquid AI 모델을 대신할 소형 모델은 무엇입니까?',
            a: 'Liquid AI는 [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B)를 공개합니다. 모델 카드에 따르면 텍스트 전용 모델로, 4비트에서 약 1 GB의 메모리를 사용하며 LFM Open License v1.0을 적용합니다. 이 페이지에서 크기가 비슷한 대안은 Qwen3 1.7B와 SmolLM 2 1.7B입니다. PromptQuorum은 LFM3를 테스트하지 않았습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[2026년 iPhone 최고 로컬 LLM 앱 (WiFi 없이 AI 사용)](/ko/power-local-llm/best-local-llm-apps-iphone) — 이 모델들을 로드하는 iPhone 앱에 대한 가이드.',
          '[2026년 Android 최고 로컬 LLM 앱: 6개 앱 비교](/ko/power-local-llm/best-local-llm-apps-android) — 이 모델들을 로드하는 Android 앱에 대한 가이드.',
          '[스마트폰에서 로컬 음성 어시스턴트 만들기: Whisper + 로컬 LLM](/ko/power-local-llm/voice-assistant-local-mobile-offline) — 오프라인 음성 파이프라인에서 이 모바일 모델들의 특정 응용.',
          '[태블릿에서 로컬 AI 실행: iPad Pro M4, Galaxy Tab S10, OnePlus Pad 2 (2026)](/ko/power-local-llm/run-ai-on-tablet-ipad-android) — 같은 모델 세트를 사용하는 태블릿 독자를 위한 인접 플랫폼 가이드.',
          '[LLM 양자화 설명: Q4_K_M, Q5_K_M, GGUF 형식](/ko/local-llms/llm-quantization-explained) — 이 기사에서 언급된 Q4_K_M 표준에 대한 양자화 참조.',
          '[2026년 최고 로컬 LLM](/ko/local-llms/best-local-llms) — 모바일뿐만 아니라 모든 하드웨어 등급을 아우르는 더 광범위한 모델 참조.',
          '[2026년 로컬 LLM 소프트웨어 디렉토리](/ko/directory) — 모든 플랫폼의 관련 로컬 LLM 도구 디렉토리.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026년 스마트폰용 최고 모바일 LLM 모델: Phi-4 Mini vs Gemma 3 vs SmolLM 비교',
      description: '2026년 폰 LLM 추천: RAM 8GB 이상은 Phi-4 Mini, 속도는 SmolLM 2, 다국어는 Qwen3. 모바일 모델 6종을 속도·용량·RAM으로 비교합니다.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm',
      inLanguage: 'ko',
      datePublished: '2026-05-08',
      dateModified: '2026-12-13',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com/ko' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: '2026년 모바일 LLM 최고 모델', item: 'https://www.promptquorum.com/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm' },
      ],
    },
  },
}
